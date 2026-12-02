import { createPhotoRoomClient } from './photo-room-client.js?v=de53ad57d2fb';

const apiOrigin = document.querySelector('meta[name="photo-room-api-origin"]')?.content;
const roomPattern = /^[A-Za-z0-9_-]{8,64}$/;
const invitation = new URL(location.href).searchParams.get('photoRoom') || '';
const invitedRoom = roomPattern.test(invitation) ? invitation : '';
let openStudio;

function bind({ dialog, openStudio: open, readFrames, selectMap, setMapLocked, setGuests, getState }) {
  openStudio = open;
  const panel = document.createElement('section');
  panel.className = 'photo-room';
  panel.setAttribute('aria-label', '撮影ルーム');
  panel.innerHTML = `
    <div class="photo-room-controls">
      <label>表示名 <input id="photoRoomName" maxlength="24" autocomplete="off" placeholder="匿名"></label>
      <button id="photoRoomCreate" type="button">ルームを作る</button>
      <button id="photoRoomJoin" type="button" hidden>ルームに参加</button>
      <button id="photoRoomLeave" type="button" hidden>退出</button>
    </div>
    <div class="photo-room-controls" id="photoRoomShare" hidden>
      <label>招待URL <input id="photoRoomInvite" readonly></label>
      <button id="photoRoomCopy" type="button">URLをコピー</button>
    </div>
    <p id="photoRoomMembers" hidden></p>
    <p id="photoRoomStatus" role="status"></p>`;
  dialog.querySelector('.photo-view').before(panel);
  const byId = id => panel.querySelector('#' + id);
  const name = byId('photoRoomName');
  const create = byId('photoRoomCreate');
  const join = byId('photoRoomJoin');
  const leave = byId('photoRoomLeave');
  const share = byId('photoRoomShare');
  const invite = byId('photoRoomInvite');
  const members = byId('photoRoomMembers');
  const status = byId('photoRoomStatus');
  const initialNote = invitedRoom ? '招待されたルームに参加できます。' : '';
  let anonymous = false;
  let snapshot = null;
  let working = false;
  let connectionLost = false;
  let action = 0;
  const sprites = new Map();
  const createChat = window.ChocPhotoRoomChat;

  const client = createPhotoRoomClient({
    apiOrigin,
    chatEnabled: Boolean(createChat),
    getUpdate() {
      const state = getState();
      if (!state?.ready) return null;
      return { mapId: state.mapId, appearance: state.appearance, position: state.position };
    },
    onSnapshot(next) {
      if (!snapshot) {
        const player = next.participants.find(person => person.id === next.participantId);
        if (player) name.value = player.name;
      }
      if (!snapshot || connectionLost || snapshot.hostId !== next.hostId) {
        status.textContent = next.hostId === next.participantId
          ? 'ルームを開いています。' : 'ルームに参加しています。';
      }
      connectionLost = false;
      snapshot = next;
      chat?.update(next.roomId, next.messages);
      onStateChange();
    },
    onError(error) {
      connectionLost = true;
      status.textContent = error.message;
    },
    onLeave(error) {
      clearRoom();
      if (error) status.textContent = error.message;
    },
  });
  const chat = createChat?.(panel, text => client.sendMessage(text));
  if (apiOrigin && !chat) {
    const notice = document.createElement('p');
    notice.id = 'photoRoomChatPaused';
    notice.textContent = 'ルームチャットは現在利用不可です。';
    panel.append(notice);
  }

  function releaseSprite(entry) {
    entry.controller.abort();
    for (const frame of Object.values(entry.frames)) {
      if (frame?.image instanceof HTMLCanvasElement) frame.image.width = frame.image.height = 0;
    }
  }

  function guestFrames(person) {
    const signature = JSON.stringify(person.appearance);
    let entry = sprites.get(person.id);
    if (entry?.signature !== signature) {
      if (entry) releaseSprite(entry);
      entry = { signature, controller: new AbortController(), frames: {} };
      sprites.set(person.id, entry);
    }
    const motion = person.position.motion || 'stand';
    const facing = motion === 'sit' ? 'front' : person.position.facing || 'front';
    const key = facing === 'back' ? motion + 'Back' : motion;
    if (!(key in entry.frames)) {
      entry.frames[key] = null;
      const { signal } = entry.controller;
      readFrames(person.appearance, motion, facing, signal).then(frame => {
        if (signal.aborted) {
          if (frame.image instanceof HTMLCanvasElement) frame.image.width = frame.image.height = 0;
          return;
        }
        entry.frames = { ...entry.frames, [key]: frame };
        renderGuests();
      }).catch(() => {});
    }
    return entry.frames;
  }

  function renderGuests() {
    const state = getState();
    const others = snapshot?.participants.filter(person => person.id !== snapshot.participantId) || [];
    const present = new Set(others.map(person => person.id));
    for (const [id, entry] of sprites) {
      if (!present.has(id)) {
        releaseSprite(entry);
        sprites.delete(id);
      }
    }
    if (!state?.position || state.mapId !== snapshot?.mapId) {
      setGuests([]);
      return;
    }
    setGuests(others.filter(person => person.position).map(person => ({
      id: person.id, name: person.name, ...person.position, frames: guestFrames(person),
    })));
  }

  function onStateChange() {
    const state = getState();
    const joined = Boolean(snapshot);
    const guest = joined && snapshot.hostId !== snapshot.participantId;
    create.hidden = joined;
    leave.hidden = !joined;
    join.hidden = !invitedRoom || joined;
    share.hidden = members.hidden = !joined;
    name.disabled = working || joined;
    create.disabled = working || !state?.ready;
    join.disabled = working || !state?.ready;
    setMapLocked(guest);
    if (guest && snapshot.mapId !== state?.mapId && !selectMap(snapshot.mapId)) {
      status.textContent = 'ルームのマップを読み込めません。';
    }
    if (joined) {
      const url = new URL('equipment.html', location.href);
      url.searchParams.set('photoRoom', snapshot.roomId);
      invite.value = url.href;
      const list = snapshot.participants.map(person => person.name).join('、');
      const text = `参加者 ${snapshot.participants.length}人（${list}）`;
      if (members.textContent !== text) members.textContent = text;
    }
    renderGuests();
  }

  function clearRoom() {
    snapshot = null;
    chat?.update(null);
    if (anonymous) name.value = '';
    connectionLost = false;
    invite.value = '';
    members.textContent = '';
    status.textContent = initialNote;
    onStateChange();
  }

  async function connect(roomId) {
    const state = getState();
    if (working || snapshot || !state?.ready) return;
    const version = ++action;
    working = true;
    status.textContent = 'ルームに接続しています。';
    onStateChange();
    const displayName = name.value.trim();
    anonymous = !displayName;
    const profile = { ...state, name: displayName || '匿名' };
    try {
      if (roomId) await client.join(roomId, profile);
      else await client.create(profile);
    } catch (error) {
      if (version === action) status.textContent = error.message;
    } finally {
      if (version === action) {
        working = false;
        onStateChange();
      }
    }
  }

  function close() {
    ++action;
    working = false;
    client.leave({keepalive: true});
    clearRoom();
  }

  create.addEventListener('click', () => connect(''));
  join.addEventListener('click', () => connect(invitedRoom));
  leave.addEventListener('click', close);
  byId('photoRoomCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(invite.value);
      status.textContent = '招待URLをコピーしました。';
    } catch (_) {
      invite.select();
      status.textContent = '招待URLを選択しました。Ctrl+Cでコピーしてください。';
    }
  });
  clearRoom();
  return { onStateChange, close };
}

window.ChocPhotoRoom = Object.freeze({
  bind,
  openInvitation() {
    if (invitedRoom) openStudio?.();
  },
});
