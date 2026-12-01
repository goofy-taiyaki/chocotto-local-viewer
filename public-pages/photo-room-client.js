const pollInterval = 300;
const requestTimeout = 5000;
const avatarFields = ['gender', 'hair', 'face', 'weapon', 'clothes', 'back', 'head', 'shield', 'neck'];
const effectItemIds = /^[1-9][0-9]{0,9}(?:,[1-9][0-9]{0,9}){0,7}$/;

async function post(url, body, { signal, keepalive = false, credentials, redirect }) {
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, requestTimeout);
  signal?.addEventListener('abort', abort, { once: true });
  if (signal?.aborted) abort();
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials,
      redirect,
      cache: 'no-store',
      body: JSON.stringify(body),
      signal: controller.signal,
      keepalive,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data) {
      const error = new Error(data?.error || '撮影ルームに接続できません。');
      error.status = response.status;
      throw error;
    }
    return data;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

function avatarAppearance(appearance, syncEffects) {
  const values = appearance instanceof URLSearchParams ? Object.fromEntries(appearance) : appearance;
  const result = Object.fromEntries(avatarFields
    .filter(field => typeof values?.[field] === 'string')
    .map(field => [field, values[field]]));
  if (syncEffects) {
    if (values?.refineAura === '8') result.refineAura = values.refineAura;
    if (typeof values?.effectItems === 'string' && effectItemIds.test(values.effectItems) &&
        values.effectItems.split(',').every(id => Number(id) <= 0xffffffff)) {
      result.effectItems = values.effectItems;
    }
  }
  return result;
}

function mapPosition(position, mapId) {
  if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y)) return null;
  const { x, y, facing, motion } = position;
  return { x: Math.round(x), y: Math.round(y), facing, motion,
    flipped: position.flipped === true, map: position.map || mapId };
}

function toSnapshot(response) {
  return {
    roomId: response.room,
    participantId: response.playerId,
    hostId: response.hostId,
    mapId: response.map,
    participants: response.players.map(player => ({ ...player, ...player.position })),
    ...(response.messages && { messages: response.messages }),
  };
}

export function createPhotoRoomClient({ apiOrigin, onSnapshot, onError, onLeave, getUpdate, chatEnabled = false } = {}) {
  const endpoint = apiOrigin ? new URL('/api/photo-rooms', apiOrigin).href : '/api/photo-rooms';
  const readAppearance = appearance => avatarAppearance(appearance, chatEnabled || !apiOrigin);
  const request = (path, body, options) => post(endpoint + path, body, {
    credentials: apiOrigin ? 'omit' : 'same-origin',
    redirect: apiOrigin ? 'error' : 'follow',
    ...options,
  });
  let generation = 0;
  let active = null;

  function detach() {
    const room = active;
    active = null;
    if (room) {
      clearTimeout(room.timer);
      room.controller.abort();
    }
    return room;
  }

  function notifyLeave(roomId, token, keepalive) {
    return request('/' + encodeURIComponent(roomId) + '/leave', { token }, { keepalive }).catch(() => {});
  }

  async function enter(path, body) {
    const attempt = ++generation;
    const response = await request(path, body);
    const snapshot = toSnapshot(response);
    if (attempt !== generation) {
      await notifyLeave(snapshot.roomId, response.token);
      return null;
    }
    const old = detach();
    if (old) void notifyLeave(old.snapshot.roomId, old.token);
    const room = {
      snapshot,
      token: response.token,
      messageId: snapshot.messages?.at(-1)?.id ?? 0,
      controller: new AbortController(),
      buffered: {},
      failures: 0,
    };
    active = room;
    room.timer = setTimeout(() => sync(room), pollInterval);
    onSnapshot?.(snapshot);
    return snapshot;
  }

  async function sync(room) {
    const buffered = room.buffered;
    room.buffered = {};
    try {
      const latest = { ...buffered, ...getUpdate?.() };
      const payload = { token: room.token };
      if (chatEnabled) payload.chatAfter = room.messageId;
      if (latest.mapId && room.snapshot.hostId === room.snapshot.participantId) {
        payload.map = latest.mapId;
      }
      if (latest.appearance !== undefined) payload.appearance = readAppearance(latest.appearance);
      if (latest.position !== undefined) {
        payload.position = mapPosition(latest.position, latest.mapId || room.snapshot.mapId);
      }
      const response = await request('/' + encodeURIComponent(room.snapshot.roomId) + '/sync',
        payload, { signal: room.controller.signal });
      if (active !== room) return;
      room.snapshot = toSnapshot(response);
      room.messageId = room.snapshot.messages?.at(-1)?.id ?? room.messageId;
      room.failures = 0;
      onSnapshot?.(room.snapshot);
    } catch (error) {
      if (active !== room) return;
      if ([403, 404, 410].includes(error.status)) {
        ++generation;
        detach();
        onLeave?.(error);
        return;
      }
      if (!error.status || error.status >= 500 || [408, 429].includes(error.status)) {
        room.buffered = { ...buffered, ...room.buffered };
      }
      if (++room.failures === 1) onError?.(error);
    } finally {
      if (active === room) {
        const delay = Math.min(2000, pollInterval * 2 ** Math.min(room.failures, 3));
        room.timer = setTimeout(() => sync(room), delay);
      }
    }
  }

  return {
    get roomId() { return active?.snapshot.roomId ?? null; },
    get snapshot() { return active?.snapshot ?? null; },
    get isHost() {
      return Boolean(active && active.snapshot.hostId === active.snapshot.participantId);
    },
    create({ mapId, name, appearance, position } = {}) {
      return enter('', { map: mapId, name, appearance: readAppearance(appearance),
        position: mapPosition(position, mapId) });
    },
    join(roomId, { name, appearance } = {}) {
      return enter('/' + encodeURIComponent(roomId) + '/join', { name, appearance: readAppearance(appearance) });
    },
    update(state) {
      if (active) Object.assign(active.buffered, state);
    },
    async sendMessage(text) {
      if (!chatEnabled || !active) throw new Error('ルームに参加してください。');
      const { snapshot, token, controller } = active;
      await request('/' + encodeURIComponent(snapshot.roomId) + '/chat', { token, text }, { signal: controller.signal });
    },
    leave({ keepalive = false } = {}) {
      ++generation;
      const room = detach();
      if (!room) return Promise.resolve();
      onLeave?.();
      return notifyLeave(room.snapshot.roomId, room.token, keepalive);
    },
  };
}
