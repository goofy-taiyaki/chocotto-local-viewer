"""Serve a built photo-room preview and in-memory room state on loopback."""

import argparse
from collections import deque
from dataclasses import dataclass, field
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import math
from pathlib import Path
import re
import secrets
from threading import Lock
from tempfile import TemporaryDirectory
from time import monotonic
from unicodedata import category
from urllib.parse import urlsplit


ROOM_ROUTE = re.compile(r"/api/photo-rooms(?:/([A-Za-z0-9_-]{12})/(join|sync|leave|chat))?/?")
MAP_ID = re.compile(r"[A-Za-z0-9_-]{1,80}")
EFFECT_ITEM_IDS = re.compile(r"[1-9][0-9]{0,9}(?:,[1-9][0-9]{0,9}){0,7}")
EQUIPMENT = {
    "weapon": r"(?:arms_(?:big_)?|transform_)[0-9]+",
    "neck": r"transform_[0-9]+",
    "clothes": r"pc_[mw][0-9]+",
    "head": r"cap_[0-9]+",
    "back": r"back_[0-9]+",
    "shield": r"shield_[0-9]+",
}
TIMEOUT = 25
MAX_PLAYERS = 8
MAX_ROOMS = 64
MAX_BODY_BYTES = 4096
MAX_CHAT_LENGTH = 240
MAX_CHAT_HISTORY = 50
CHAT_SEND_INTERVAL = 0.4
STATIC_EXTENSIONS = {".html", ".css", ".js"}


class RoomError(Exception):
    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


def read_map(value):
    if not isinstance(value, str) or not MAP_ID.fullmatch(value):
        raise RoomError(400, "撮影マップを選んでください。")
    return value


def read_appearance(value):
    if not isinstance(value, dict):
        raise RoomError(400, "キャラクターの設定を確認してください。")
    result = {key: value.get(key) for key in ("gender", "hair", "face")}
    if result["gender"] not in ("M", "W") or any(
        not isinstance(result[key], str) or not re.fullmatch(r"[0-9]{3,4}", result[key])
        for key in ("hair", "face")
    ):
        raise RoomError(400, "キャラクターの設定を確認してください。")
    for slot, pattern in EQUIPMENT.items():
        sprite = value.get(slot)
        if not sprite:
            continue
        if not isinstance(sprite, str) or len(sprite) > 32 or not re.fullmatch(pattern, sprite, re.I):
            raise RoomError(400, "装備の見た目を確認してください。")
        result[slot] = sprite.lower()
    if "refineAura" in value:
        if value["refineAura"] != "8":
            raise RoomError(400, "錬成オーラの設定が正しくありません。")
        result["refineAura"] = "8"
    if "effectItems" in value:
        items = value["effectItems"]
        if not isinstance(items, str) or not EFFECT_ITEM_IDS.fullmatch(items) or any(
            int(item) > 0xffffffff for item in items.split(",")
        ):
            raise RoomError(400, "装備エフェクトの設定が正しくありません。")
        result["effectItems"] = items
    return result


def read_position(value):
    if value is None:
        return None
    if not isinstance(value, dict):
        raise RoomError(400, "マップ上の位置が正しくありません。")
    x, y = value.get("x"), value.get("y")
    if any(type(n) not in (int, float) or not 0 <= n <= 65535 or not math.isfinite(n) for n in (x, y)):
        raise RoomError(400, "マップ上の位置が正しくありません。")
    facing = value.get("facing", "front")
    motion = value.get("motion", "stand")
    if facing not in ("front", "back") or motion not in ("stand", "walk", "sit", "attack"):
        raise RoomError(400, "キャラクターの向きやポーズが正しくありません。")
    return {
        "x": x, "y": y, "facing": facing, "motion": motion,
        **({"map": read_map(value["map"])} if "map" in value else {}),
    }


@dataclass
class Player:
    id: str
    name: str
    appearance: dict
    seen: float
    position: dict | None = None
    last_message: float = -math.inf

    def public(self):
        return {"id": self.id, "name": self.name, "appearance": self.appearance, "position": self.position}


@dataclass
class Room:
    map: str
    host_token: str = ""
    players: dict[str, Player] = field(default_factory=dict)
    messages: deque = field(default_factory=lambda: deque(maxlen=MAX_CHAT_HISTORY))
    message_id: int = 0


class RoomRegistry:
    def __init__(self, *, chat_preview=False):
        self.rooms = {}
        self.lock = Lock()
        self.chat_preview = chat_preview

    def _sweep(self, now):
        for key, room in tuple(self.rooms.items()):
            for token, player in tuple(room.players.items()):
                if now - player.seen >= TIMEOUT:
                    del room.players[token]
            self._elect(key, room)

    def _elect(self, key, room):
        if not room.players:
            del self.rooms[key]
        elif room.host_token not in room.players:
            room.host_token = next(iter(room.players))

    @staticmethod
    def _add_player(room, body, now):
        name = body.get("name")
        if not isinstance(name, str) or not 1 <= len(name.strip()) <= 24 or any(
            category(ch).startswith("C") for ch in name
        ):
            raise RoomError(400, "表示名は1〜24文字で入力してください。")
        appearance = read_appearance(body.get("appearance"))
        position = read_position(body.get("position"))
        token = secrets.token_urlsafe(24)
        player = Player(secrets.token_urlsafe(9), name.strip(), appearance, now)
        if position is not None and position.get("map", room.map) == room.map:
            player.position = position
        room.players[token] = player
        return token

    def _snapshot(self, key, room, token, chat_after=None):
        result = {
            "room": key, "playerId": room.players[token].id,
            "hostId": room.players[room.host_token].id, "map": room.map,
            "players": [player.public() for player in room.players.values()],
        }
        if self.chat_preview and chat_after != room.message_id:
            result["messages"] = list(room.messages)
        return result

    @staticmethod
    def _send_message(room, player, value, now):
        text = value.strip() if isinstance(value, str) else ""
        if not 1 <= len(text) <= MAX_CHAT_LENGTH or any(
            category(ch) in {"Cc", "Cs", "Zl", "Zp"} for ch in text
        ):
            raise RoomError(400, "メッセージは1〜240文字の1行で入力してください。")
        if now - player.last_message < CHAT_SEND_INTERVAL:
            raise RoomError(429, "少し待ってから送信してください。")
        player.last_message = now
        room.message_id += 1
        room.messages.append({"id": room.message_id, "name": player.name, "text": text})
        return {"sent": True}

    def dispatch(self, key, action, body):
        with self.lock:
            if action == "chat" and not self.chat_preview:
                raise RoomError(404, "操作が見つかりません。")
            now = monotonic()
            self._sweep(now)
            if key is None:
                if len(self.rooms) >= MAX_ROOMS:
                    raise RoomError(409, "作成できるルームの上限に達しました。")
                room = Room(read_map(body.get("map")))
                token = self._add_player(room, body, now)
                room.host_token = token
                key = secrets.token_urlsafe(9)
                while key in self.rooms:
                    key = secrets.token_urlsafe(9)
                self.rooms[key] = room
                return {"token": token, **self._snapshot(key, room, token)}

            room = self.rooms.get(key)
            if room is None:
                raise RoomError(404, "撮影ルームが見つかりません。")
            if action == "join":
                if len(room.players) >= MAX_PLAYERS:
                    raise RoomError(409, "この撮影ルームは満員です。")
                token = self._add_player(room, body, now)
                return {"token": token, **self._snapshot(key, room, token)}

            token = body.get("token")
            if not isinstance(token, str) or token not in room.players:
                raise RoomError(403, "ルームに入り直してください。")
            if action == "leave":
                del room.players[token]
                self._elect(key, room)
                return {"left": True}

            player = room.players[token]
            if action == "chat":
                return self._send_message(room, player, body.get("text"), now)
            target_map = read_map(body["map"]) if "map" in body else room.map
            if target_map != room.map and token != room.host_token:
                raise RoomError(403, "撮影マップはホストが変更できます。")
            appearance = read_appearance(body["appearance"]) if "appearance" in body else player.appearance
            position = read_position(body.get("position")) if "position" in body else None
            if target_map != room.map:
                room.map = target_map
                for member in room.players.values():
                    member.position = None
            if "position" in body and (position is None or position.get("map", room.map) == room.map):
                player.position = position
            player.appearance = appearance
            player.seen = now
            return self._snapshot(key, room, token, body.get("chatAfter"))


class PhotoRoomHandler(SimpleHTTPRequestHandler):
    def setup(self):
        self.request.settimeout(10)
        super().setup()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def allowed_host(self):
        port = self.server.server_port
        return self.headers.get("Host") in {f"127.0.0.1:{port}", f"localhost:{port}"}

    def send_head(self):
        if not self.allowed_host():
            self.send_error(403)
            return None
        relative = urlsplit(self.path).path
        path = Path(self.translate_path(self.path)).resolve()
        target = (path / "index.html").resolve() if relative == "/" else path
        if not target.is_relative_to(Path(self.directory)) or (
            target.suffix.lower() not in STATIC_EXTENSIONS or not target.is_file()
        ):
            self.send_error(404)
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def do_POST(self):
        match = ROOM_ROUTE.fullmatch(urlsplit(self.path).path)
        try:
            if not self.allowed_host() or self.headers.get("Origin") not in (
                None, f"http://{self.headers.get('Host')}",
            ):
                raise RoomError(403, "このローカルページから操作してください。")
            if match is None:
                raise RoomError(404, "操作が見つかりません。")
            if self.headers.get_content_type() != "application/json" or self.headers.get("Transfer-Encoding"):
                raise RoomError(415, "JSONで送信してください。")
            try:
                size = int(self.headers.get("Content-Length", ""))
            except ValueError:
                size = 0
            if not 1 <= size <= MAX_BODY_BYTES:
                raise RoomError(413, "送信データのサイズが正しくありません。")
            try:
                body = json.loads(self.rfile.read(size).decode("utf-8"))
            except (UnicodeError, ValueError, TimeoutError, RecursionError):
                raise RoomError(400, "送信データが正しくありません。") from None
            if not isinstance(body, dict):
                raise RoomError(400, "送信データが正しくありません。")
            result = self.server.rooms.dispatch(*match.groups(), body)
        except RoomError as error:
            self.write_json(error.code, {"error": str(error)})
        else:
            self.write_json(200, result)

    def write_json(self, status, value):
        body = json.dumps(value, ensure_ascii=False, separators=(",", ":")).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        try:
            self.wfile.write(body)
        except ConnectionError:
            pass

    def log_request(self, code="-", size="-"):
        if not ROOM_ROUTE.fullmatch(urlsplit(self.path).path):
            super().log_request(code, size)


def create_server(site, *, port=8000, chat_preview=False):
    site = Path(site).resolve()
    if not all((site / entry).is_file() for entry in ("index.html", "equipment.html")):
        raise ValueError("公開用ビルドの public-pages フォルダを指定してください。")
    server = ThreadingHTTPServer(("127.0.0.1", port), partial(PhotoRoomHandler, directory=str(site)))
    server.rooms = RoomRegistry(chat_preview=chat_preview)
    return server


def serve(site, port, *, chat_preview=False):
    with create_server(site, port=port, chat_preview=chat_preview) as server:
        print(f"http://127.0.0.1:{server.server_port}/equipment.html", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--site", type=Path, help="Use an existing built public-pages directory")
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--chat-preview", action="store_true", help="Enable the loopback-only room chat preview")
    options = parser.parse_args()
    if options.site:
        serve(options.site, options.port, chat_preview=options.chat_preview)
        return
    from build_public_pages import build

    with TemporaryDirectory(prefix="chocotto-photo-room-") as directory:
        preview = Path(directory)
        build(preview, local_rooms=True, chat_preview=options.chat_preview)
        serve(preview / "public-pages", options.port, chat_preview=options.chat_preview)


if __name__ == "__main__":
    main()
