import { createLocalGameFiles } from './local-game-files.js';
import { bindRememberedGameFolder } from './remembered-game-folder.js?v=d30982669f30';
import { releaseAvatarFrames, renderAvatarFrames } from './avatar-renderer.js';
import { installSimulatorAssets } from './simulator-assets.js';
import { loadSimulatorData } from './simulator-data.js';
import { installSimulatorStudio } from './simulator-studio.js';

const picker = document.getElementById('simulator-game');
const clear = document.getElementById('simulator-clear');
const status = document.getElementById('simulator-source-status');
const content = document.getElementById('simulator-content');
const badge = document.getElementById('avatarMotionNotice');
const requiredFiles = ['choco.exe', 'datam.pak', 'data.pak', 'image_avatar.pak'];
let game = null;
let initialize = null;
const gameListeners = new Set();
const getGame = () => game;
const assets = installSimulatorAssets(getGame);

installSimulatorStudio({
  getGame,
  subscribeGameChange(listener) {
    gameListeners.add(listener);
    return () => gameListeners.delete(listener);
  },
  loadFrames(appearance, motion, facing, signal) {
    if (!game) throw new Error('ゲームフォルダを選んでください。');
    return renderAvatarFrames(game, appearance, { motion, facing, signal });
  },
  getMusicFile(filename) {
    return game?.get('sound/music/' + filename) || null;
  },
});

function setGame(next) {
  game = next;
  assets.refresh();
  gameListeners.forEach(listener => listener(next));
}

class LocalAvatarRenderer {
  constructor(appearance) {
    this.appearance = appearance;
    this.canvas = document.getElementById('avatarCanvas');
    this.context = this.canvas.getContext('2d');
    this.motion = 'stand';
    this.hero = document.getElementById('avatarHeroImg');
    this.hero.hidden = true;
    this.canvas.style.display = 'block';
    this.update();
  }

  setMotion(motion) {
    this.motion = motion;
    this.update();
  }

  reset() {
    this.request?.abort();
    this.request = null;
    clearTimeout(this.timer);
    releaseAvatarFrames(this.frames);
    this.frames = null;
    this.canvas.width = 144;
    this.canvas.height = 120;
    delete this.canvas.dataset.motion;
    this.key = '';
  }

  async update() {
    const tab = document.getElementById('characterWindow').dataset.activeTab;
    if (!game || (tab !== 'coord' && tab !== 'status')) {
      this.reset();
      return;
    }
    const motion = tab === 'status' ? this.motion : 'stand';
    const parameters = this.appearance(motion);
    const key = parameters.toString();
    if (this.key === key) return;
    this.reset();
    this.key = key;
    badge.textContent = '';
    const request = new AbortController();
    this.request = request;
    try {
      const frames = await renderAvatarFrames(game, parameters, { motion, signal: request.signal });
      if (request.signal.aborted) {
        releaseAvatarFrames(frames);
        return;
      }
      this.frames = frames;
      this.canvas.width = frames.width;
      this.canvas.height = frames.height;
      this.canvas.dataset.motion = motion;
      this.context.imageSmoothingEnabled = false;
      this.paint(0);
    } catch (error) {
      if (!request.signal.aborted) badge.textContent = error.message;
    }
  }

  paint(frame) {
    const { image, width, height, durations } = this.frames;
    this.context.clearRect(0, 0, width, height);
    this.context.drawImage(image, frame * width, 0, width, height, 0, 0, width, height);
    this.timer = setTimeout(() => this.paint((frame + 1) % durations.length), durations[frame]);
  }
}

window.ChocPublicSimulator = {
  createAvatarRenderer: appearance => new LocalAvatarRenderer(appearance),
};

document.addEventListener('click', event => {
  const step = event.target.closest('[data-step-stat]');
  if (step) window.stepStat(step.dataset.stepStat, Number(step.dataset.statDelta));
  const max = event.target.closest('[data-max-stat]');
  if (max) window.maxOutStat(max.dataset.maxStat);
});

function loadApplication() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = './js/equipment_app.js?v=20c045a95ab1';
    script.onload = resolve;
    script.onerror = () => reject(new Error('シミュレーターを読み込めませんでした。'));
    document.head.append(script);
  });
}

async function loadGameFolder(files, { reason, signal: selectionSignal } = {}) {
  if (!files.length) return;
  if (window.chocottoApp) {
    if (reason === 'choose') location.reload();
    return;
  }
  initialize?.abort();
  const request = new AbortController();
  initialize = request;
  selectionSignal?.addEventListener('abort', () => request.abort(), { once: true });
  const { signal } = request;
  picker.disabled = true;
  status.textContent = '選択したゲーム原本から装備と職業データを読み込んでいます。';
  try {
    const source = createLocalGameFiles(files);
    if (requiredFiles.some(name => !source.get(name))) {
      throw new Error(requiredFiles.join('、') + ' が入っているゲームフォルダを選んでください。');
    }
    const catalog = await loadSimulatorData(source, { signal });
    signal.throwIfAborted();
    window.CHOC_EQUIPMENT_DATA = catalog.equipment;
    window.CHOC_JOB_REINFORCE_DATA = catalog.jobReinforce;
    setGame(source);
    await loadApplication();
    signal.throwIfAborted();
    if (!window.chocottoApp) throw new Error('シミュレーターを初期化できませんでした。');
    content.inert = false;
    document.getElementById('btnOpenMasterData').disabled = false;
    clear.hidden = false;
    status.textContent = catalog.equipment.length.toLocaleString('ja-JP') + '件の装備を読み込みました。';
  } catch (error) {
    if (signal.aborted) return;
    setGame(null);
    picker.disabled = false;
    status.textContent = error.message;
    if (selectionSignal) throw error;
  }
}

picker.addEventListener('change', () => {
  const files = Array.from(picker.files);
  picker.value = '';
  loadGameFolder(files);
});

const skipRestore = history.state?.skipGameFolderRestore === true;
if (skipRestore) {
  const state = { ...history.state };
  delete state.skipGameFolderRestore;
  history.replaceState(state, '');
}

const rememberedFolder = bindRememberedGameFolder({
  root: document.querySelector('[data-remembered-game-folder]'),
  picker,
  onFiles: loadGameFolder,
  onForget: () => location.reload(),
  autoLoad: !skipRestore,
  requiredFiles,
});

function unload() {
  rememberedFolder.cancel();
  initialize?.abort();
  window.avatarRenderer?.reset();
  setGame(null);
  assets.clear();
  delete window.CHOC_EQUIPMENT_DATA;
  delete window.CHOC_JOB_REINFORCE_DATA;
}

clear.addEventListener('click', () => {
  history.replaceState({ ...history.state, skipGameFolderRestore: true }, '');
  location.reload();
});
window.addEventListener('pagehide', unload);
window.addEventListener('pageshow', event => {
  if (event.persisted) location.reload();
});
