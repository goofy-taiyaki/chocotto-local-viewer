import { createLocalGameFiles } from './local-game-files.js';
import musicTitles from './music-titles.js';
import { bindRememberedGameFolder } from './remembered-game-folder.js?v=d30982669f30';
import { listMaps, renderMap } from './map-preview.js?v=289bb4b55c7d';
import { generateSpriteGif, listSprites } from './gif-preview.js';

const audioTypes = new Map([
  ['aac', 'audio/aac'],
  ['flac', 'audio/flac'],
  ['m4a', 'audio/mp4'],
  ['mp3', 'audio/mpeg'],
  ['oga', 'audio/ogg'],
  ['ogg', 'audio/ogg'],
  ['opus', 'audio/ogg'],
  ['wav', 'audio/wav'],
]);

const byId = id => document.getElementById(id);
const gamePicker = byId('game-picker');
const musicPicker = byId('music-picker');
const gameStatus = byId('game-status');
const musicSourceStatus = byId('music-source-status');
const clear = byId('clear');
const audio = byId('audio');
const audioStatus = byId('audio-status');
const mapPreview = byId('map-preview');
const gifPreview = byId('gif-preview');

let game = null;
let gameLoad = null;
let mapRender = null;
let gifRender = null;
let audioUrl = null;
let gifUrl = null;
let musicFiles = new Map();

function status(element, message, error = false) {
  element.textContent = message;
  element.dataset.error = String(error);
}

function selector(name, actionId, onActivate) {
  const filter = byId(name + '-filter');
  const select = byId(name + '-list');
  const action = byId(actionId);
  let rows = [];

  function updateSelection() {
    action.disabled = !select.value;
  }

  function populate() {
    const selectedId = select.value;
    const query = filter.value.trim().toLowerCase();
    const found = rows.filter(row => (row.searchText || row.label).toLowerCase().includes(query));
    const options = found.map(row => new Option(row.label, row.id));
    if (!options.length) options.push(new Option(rows.length ? '該当なし' : '未読み込み', ''));
    select.replaceChildren(...options);
    filter.disabled = !rows.length;
    select.disabled = !found.length;
    select.value = found.some(row => row.id === selectedId) ? selectedId : options[0].value;
    updateSelection();
  }

  filter.addEventListener('input', populate);
  select.addEventListener('change', updateSelection);
  action.addEventListener('click', () => onActivate(select.value, select.selectedOptions[0].textContent));
  populate();
  return {
    set(nextRows) {
      rows = nextRows;
      filter.value = '';
      populate();
    },
  };
}

const tracks = selector('track', 'play-track', playTrack);
const maps = selector('map', 'show-map', showMap);
const sprites = selector('sprite', 'show-gif', showGif);

function clearAudio() {
  if (!audioUrl) return;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  URL.revokeObjectURL(audioUrl);
  audioUrl = null;
}

function loadMusic(files) {
  clearAudio();
  status(audioStatus, '');
  musicFiles = new Map(files.map((file, index) => [String(index), file]));
  tracks.set([...musicFiles].map(([id, file]) => {
    const label = musicTitles[file.name.toLowerCase()] || file.name;
    return { id, label, searchText: label + ' ' + file.name };
  }));
  clear.disabled = !gameLoad && !musicFiles.size;
  status(musicSourceStatus, files.length ? files.length + 'ファイルを読み込みました。' : '対応する音源が見つかりません。', !files.length);
}

function findMusic(files, gameFolder) {
  return files
    .filter(file => audioTypes.has(file.name.split('.').pop().toLowerCase()) &&
      (!gameFolder || /(?:^|\/)sound\/music\//i.test(file.webkitRelativePath)))
    .sort((first, second) => first.name.localeCompare(second.name, 'ja', { numeric: true }));
}

async function playTrack(id) {
  const file = musicFiles.get(id);
  if (!file) return;
  clearAudio();
  const type = audioTypes.get(file.name.split('.').pop().toLowerCase());
  const url = URL.createObjectURL(file.slice(0, file.size, type));
  audioUrl = url;
  audio.src = url;
  status(audioStatus, musicTitles[file.name.toLowerCase()] || file.name);
  try {
    await audio.play();
  } catch (error) {
    if (audioUrl === url && error.name !== 'AbortError') {
      status(audioStatus, 'この音源を再生できません。ほかのファイルでお試しください。', true);
    }
  }
}

audio.addEventListener('error', () => {
  if (audioUrl && audio.error) status(audioStatus, 'この音源を読み込めませんでした。', true);
});
const loopTrack = byId('loop-track');
loopTrack.addEventListener('change', () => { audio.loop = loopTrack.checked; });

function clearMap() {
  mapRender?.abort();
  mapRender = null;
  const canvas = mapPreview.firstElementChild;
  if (canvas) {
    canvas.width = 1;
    canvas.height = 1;
    canvas.remove();
  }
}

function clearGif() {
  gifRender?.abort();
  gifRender = null;
  gifPreview.replaceChildren();
  if (gifUrl) URL.revokeObjectURL(gifUrl);
  gifUrl = null;
}

async function showMap(id, label) {
  if (!game || !id) return;
  clearMap();
  const request = new AbortController();
  mapRender = request;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', label + 'のマップ背景');
  status(byId('map-status'), label + 'の背景を生成しています。');
  try {
    const result = await renderMap(game, id, canvas, { signal: request.signal });
    if (request.signal.aborted) return;
    mapPreview.append(canvas);
    status(byId('map-status'), label + ' · ' + result.width + ' × ' + result.height);
  } catch (error) {
    if (!request.signal.aborted) status(byId('map-status'), error.message, true);
  } finally {
    if (!canvas.isConnected) {
      canvas.width = 1;
      canvas.height = 1;
    }
    if (mapRender === request) mapRender = null;
  }
}

async function showGif(id, label) {
  if (!game || !id) return;
  clearGif();
  const request = new AbortController();
  gifRender = request;
  status(byId('gif-status'), label + 'の待機GIFを生成しています。');
  try {
    const result = await generateSpriteGif(game, id, { signal: request.signal });
    if (request.signal.aborted) return;
    gifUrl = URL.createObjectURL(result.blob);
    const image = new Image();
    image.src = gifUrl;
    image.alt = label + 'の待機アニメーション';
    image.width = result.width;
    image.height = result.height;
    gifPreview.append(image);
    status(byId('gif-status'), label + ' · ' + result.frameCount + 'フレーム');
  } catch (error) {
    if (!request.signal.aborted) status(byId('gif-status'), error.message, true);
  } finally {
    if (gifRender === request) gifRender = null;
  }
}

function resetGame() {
  gameLoad?.abort();
  gameLoad = null;
  game = null;
  clearMap();
  clearGif();
  maps.set([]);
  sprites.set([]);
  status(gameStatus, '');
  status(byId('map-status'), 'ゲームフォルダを選ぶとマップを探せます。');
  status(byId('gif-status'), 'ゲームフォルダを選ぶとスプライトを探せます。');
}

function clearAll() {
  resetGame();
  clearAudio();
  musicFiles.clear();
  tracks.set([]);
  gamePicker.value = '';
  musicPicker.value = '';
  status(musicSourceStatus, '');
  status(audioStatus, '');
  clear.disabled = true;
}

async function indexAssets(source, signal, list, picker, element, unit) {
  status(element, '候補を確認しています。');
  try {
    const rows = await list(source, { signal });
    if (signal.aborted) return;
    picker.set(rows);
    status(element, rows.length ? rows.length + unit + 'の候補があります。' : '表示できる候補が見つかりません。', !rows.length);
  } catch (error) {
    if (!signal.aborted) status(element, error.message, true);
  }
}

async function loadGameFolder(files, { signal: selectionSignal } = {}) {
  if (!files.length) return;
  resetGame();
  const request = new AbortController();
  gameLoad = request;
  selectionSignal?.addEventListener('abort', () => request.abort(), { once: true });
  const { signal } = request;
  clear.disabled = false;
  status(gameStatus, '選択したフォルダを確認しています。');
  const folderMusic = findMusic(files, true);
  if (folderMusic.length) loadMusic(folderMusic);
  try {
    const source = createLocalGameFiles(files);
    game = source;
    await Promise.all([
      indexAssets(source, signal, listMaps, maps, byId('map-status'), '件'),
      indexAssets(source, signal, listSprites, sprites, byId('gif-status'), '件'),
    ]);
    if (!signal.aborted) status(gameStatus, '選択したフォルダの確認が終わりました。');
  } catch (error) {
    if (!signal.aborted) status(gameStatus, error.message, true);
  }
}

gamePicker.addEventListener('change', () => {
  const files = Array.from(gamePicker.files);
  gamePicker.value = '';
  loadGameFolder(files);
});

musicPicker.addEventListener('change', () => {
  const files = Array.from(musicPicker.files);
  musicPicker.value = '';
  if (files.length) loadMusic(findMusic(files, false));
});

const rememberedFolder = bindRememberedGameFolder({
  root: document.querySelector('[data-remembered-game-folder]'),
  picker: gamePicker,
  onFiles: loadGameFolder,
  onForget: clearAll,
});

function clearCurrentGame() {
  rememberedFolder.cancel();
  clearAll();
}

clear.addEventListener('click', clearCurrentGame);
window.addEventListener('pagehide', clearCurrentGame);
window.addEventListener('pageshow', event => {
  if (event.persisted) rememberedFolder.restore();
});
