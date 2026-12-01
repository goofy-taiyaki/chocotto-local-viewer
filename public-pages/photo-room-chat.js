function createPhotoRoomChat(panel, sendMessage) {
  const controls = document.createElement('div');
  controls.append(...panel.children);
  const chat = document.createElement('details');
  chat.id = 'photoRoomChat';
  chat.className = 'photo-room-chat';
  chat.hidden = true;
  chat.open = true;
  chat.innerHTML = `
    <summary>ルームチャット</summary>
    <div class="photo-room-chat-history" role="log" aria-label="メッセージ履歴" tabindex="0">
      <p>メッセージはまだありません。</p>
      <ol id="photoRoomChatMessages"></ol>
    </div>
    <form class="photo-room-chat-compose">
      <input id="photoRoomChatInput" aria-label="メッセージ" placeholder="メッセージを入力" maxlength="240" autocomplete="off" required>
      <button type="submit" disabled>送信</button>
    </form>
    <p class="photo-room-chat-status" role="status"></p>`;
  panel.append(controls, chat);
  const log = chat.querySelector('[role="log"]');
  const empty = log.querySelector('p');
  const list = log.querySelector('ol');
  const form = chat.querySelector('form');
  const input = form.querySelector('input');
  const send = form.querySelector('button');
  const status = chat.querySelector('[role="status"]');
  let lastMessage = 0;
  let room = null;

  function updateSend() {
    send.disabled = !room || Boolean(room.sending) || !input.value.trim();
  }

  function update(roomId, messages) {
    if (roomId !== (room?.id ?? null)) {
      room = roomId ? { id: roomId, sending: false } : null;
      chat.hidden = !room;
      chat.open = true;
      panel.classList.toggle('photo-room-with-chat', Boolean(room));
      list.replaceChildren();
      empty.hidden = false;
      lastMessage = 0;
      input.value = status.textContent = '';
      updateSend();
    }
    if (!room || !messages?.length) return;
    const atBottom = log.scrollHeight - log.clientHeight - log.scrollTop < 10;
    empty.hidden = true;
    for (const { id, name, text } of messages) {
      if (id <= lastMessage) continue;
      const entry = document.createElement('li');
      const sender = document.createElement('strong');
      sender.textContent = name;
      entry.append(sender, document.createTextNode(' ' + text));
      list.append(entry);
      lastMessage = id;
    }
    while (list.childElementCount > messages.length) list.firstElementChild.remove();
    if (atBottom) log.scrollTop = log.scrollHeight;
  }

  input.addEventListener('input', updateSend);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    const current = room;
    const text = input.value.trim();
    current.sending = true;
    status.textContent = '';
    updateSend();
    try {
      await sendMessage(text);
      if (room === current && input.value.trim() === text) input.value = '';
    } catch (error) {
      if (room === current) status.textContent = error.message;
    } finally {
      if (room === current) {
        current.sending = false;
        updateSend();
      }
    }
  });
  return { update };
}

window.ChocPhotoRoomChat = createPhotoRoomChat;
