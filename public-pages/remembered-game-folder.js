const DATABASE = 'chocotto-local-viewer-folders';
const STORE = 'directories';
const GAME = 'game';
const ARCHIVE = /^(?:choco\.exe|.+\.pak)$/i;
const AUDIO = /\.(?:aac|flac|m4a|mp3|oga|ogg|opus|wav)$/i;
const READ = { mode: 'read' };
const REQUIRED_FILES = ['choco.exe', 'data.pak'];

export function canRememberGameFolder() {
  return isSecureContext && typeof window.showDirectoryPicker === 'function' &&
    typeof window.indexedDB !== 'undefined';
}

export function chooseGameFolder() {
  return window.showDirectoryPicker({ id: 'chocotto-game', ...READ });
}

function openFolderDatabase(create) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);
    let missing = false;
    request.onupgradeneeded = () => {
      if (create) {
        request.result.createObjectStore(STORE);
      } else {
        // A check for a saved folder shouldn't create a database for new visitors.
        missing = true;
        request.transaction.abort();
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      if (missing) resolve(null);
      else reject(request.error);
    };
  });
}

async function useFolderStore(mode, create, run) {
  const database = await openFolderDatabase(create);
  if (!database) return null;
  try {
    return await new Promise((resolve, reject) => {
      const transaction = database.transaction(STORE, mode);
      transaction.onabort = () => reject(transaction.error);
      const request = run(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
    });
  } finally {
    database.close();
  }
}

export async function getRememberedGameFolder() {
  const handle = await useFolderStore('readonly', false, store => store.get(GAME));
  return handle?.kind === 'directory' ? handle : null;
}

export function rememberGameFolder(handle) {
  return useFolderStore('readwrite', true, store => store.put(handle, GAME));
}

export function forgetGameFolder() {
  return useFolderStore('readwrite', false, store => store.delete(GAME));
}

async function folderFiles(folder, path, matches, signal) {
  const files = [];
  for await (const [name, handle] of folder.entries()) {
    signal?.throwIfAborted();
    if (handle.kind !== 'file' || !matches.test(name)) continue;
    const file = await handle.getFile();
    Object.defineProperty(file, 'webkitRelativePath', { value: path + '/' + name });
    files.push(file);
  }
  signal?.throwIfAborted();
  return files;
}

export async function readGameFolderFiles(folder, { signal, requiredFiles = REQUIRED_FILES } = {}) {
  signal?.throwIfAborted();
  const files = await folderFiles(folder, folder.name, ARCHIVE, signal);
  const names = new Set(files.map(file => file.name.toLowerCase()));
  if (requiredFiles.some(name => !names.has(name))) {
    throw new Error(requiredFiles.join('、') + ' があるゲームフォルダを選んでください。');
  }
  let music;
  try {
    const sound = await folder.getDirectoryHandle('sound');
    music = await sound.getDirectoryHandle('music');
  } catch (error) {
    if (error.name !== 'NotFoundError') throw error;
  }
  if (music) files.push(...await folderFiles(music, folder.name + '/sound/music', AUDIO, signal));
  signal?.throwIfAborted();
  return files;
}

export function bindRememberedGameFolder({ root, picker, onFiles, onForget, autoLoad = true, requiredFiles }) {
  if (!root || !canRememberGameFolder()) return { cancel() {}, restore() {} };

  const choose = root.querySelector('[data-folder-choose]');
  const resume = root.querySelector('[data-folder-resume]');
  const forget = root.querySelector('[data-folder-forget]');
  const status = root.querySelector('[data-folder-status]');
  let remembered = null;
  let resumeAvailable = false;
  let operation;
  let writes = Promise.resolve();
  root.hidden = false;
  choose.hidden = false;

  function render() {
    choose.disabled = Boolean(operation);
    resume.hidden = !remembered || !resumeAvailable;
    resume.disabled = Boolean(operation);
    forget.hidden = !remembered;
  }

  function message(text) {
    status.textContent = text;
  }

  async function run(work) {
    operation?.abort();
    const controller = new AbortController();
    operation = controller;
    render();
    try {
      await work(controller.signal);
    } catch (error) {
      if (!controller.signal.aborted && error.name !== 'AbortError') {
        resumeAvailable = Boolean(remembered);
        message(error.name === 'NotAllowedError' || error.name === 'SecurityError'
          ? 'フォルダの読み取り許可を確認するか、フォルダを選び直してください。'
          : error.message || 'ゲームフォルダを読み込めませんでした。');
      }
    } finally {
      if (operation === controller) {
        operation = null;
        render();
      }
    }
  }

  function save(change, signal) {
    const task = writes.then(() => {
      signal.throwIfAborted();
      return change();
    });
    writes = task.catch(() => {});
    return task;
  }

  function cancel() {
    operation?.abort();
    operation = null;
    resumeAvailable = Boolean(remembered);
    message(remembered ? '記憶したフォルダをボタンから読み込めます。' : '');
    render();
  }

  async function display(files, reason, signal) {
    signal.throwIfAborted();
    await onFiles(files, { reason, signal });
    signal.throwIfAborted();
    resumeAvailable = false;
    message('ゲームフォルダ「' + remembered.name + '」を記憶しています。');
  }

  function restore(load = true) {
    return run(async signal => {
      const handle = await getRememberedGameFolder();
      signal.throwIfAborted();
      remembered = handle;
      resumeAvailable = Boolean(remembered);
      if (!handle) {
        message('');
        return;
      }
      if (!load) {
        message('記憶したフォルダをボタンから読み込めます。');
        return;
      }
      const permission = await handle.queryPermission(READ);
      signal.throwIfAborted();
      if (permission !== 'granted') {
        message('記憶したフォルダを読むには、ブラウザで読み取りを許可してください。');
        return;
      }
      message('記憶したゲームフォルダを読み込んでいます。');
      const files = await readGameFolderFiles(handle, { signal, requiredFiles });
      await display(files, 'restore', signal);
    });
  }

  picker.addEventListener('change', () => {
    if (picker.files?.length) cancel();
  }, { capture: true });

  choose.addEventListener('click', () => run(async signal => {
    const handle = await chooseGameFolder();
    signal.throwIfAborted();
    message('選んだゲームフォルダを確認しています。');
    const files = await readGameFolderFiles(handle, { signal, requiredFiles });
    await save(() => rememberGameFolder(handle), signal);
    signal.throwIfAborted();
    remembered = handle;
    resumeAvailable = true;
    await display(files, 'choose', signal);
  }));

  resume.addEventListener('click', () => run(async signal => {
    const handle = remembered;
    if (await handle.requestPermission(READ) !== 'granted') {
      signal.throwIfAborted();
      message('フォルダの読み取りを許可するか、別のフォルダを選んでください。');
      return;
    }
    signal.throwIfAborted();
    message('記憶したゲームフォルダを読み込んでいます。');
    const files = await readGameFolderFiles(handle, { signal, requiredFiles });
    await display(files, 'resume', signal);
  }));

  forget.addEventListener('click', () => run(async signal => {
    await save(forgetGameFolder, signal);
    signal.throwIfAborted();
    remembered = null;
    resumeAvailable = false;
    onForget?.();
    message('ゲームフォルダの記憶を解除しました。');
  }));

  restore(autoLoad);
  return { cancel, restore };
}
