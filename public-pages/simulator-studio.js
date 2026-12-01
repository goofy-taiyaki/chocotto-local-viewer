import { listMaps, renderMap } from './map-preview.js?v=289bb4b55c7d';
import { mapNames } from './simulator-map-labels.js';
import musicTitles from './music-titles.js';

// The original simulator's verified starting positions for featured maps.
const featured = new Map([
  ['M_T_01_Re_HW', ['ウィステラの街', 1690, 1078]],
  ['M_F_01', ['ポドックの森１', 1150, 825]],
  ['M_F_07', ['モリッコキャンプ', 480, 285]],
  ['M_P_01', ['オダリムの草原１', 993, 627]],
  ['M_LACOWL_001_01', ['レイコールの塔１Ｆ 入口', 660, 606]],
  ['M_VOLCAN_001', ['ヴォルケの洞窟 入口', 883, 486]],
  ['M_GRANGAN_001', ['グランガンの谷　原始の谷入口', 847, 365]],
  ['M_F_08', ['モリッコ広場', 450, 503]],
  ['M_T_02_Renewal', ['工房内', 755, 382]],
  ['M_W_02', ['テンペスト号　甲板', 504, 431]],
  ['M_MDS_01', ['魔断層 人間界入口前', 671, 594]],
  ['M_P_76', ['ノーザンライトヒル 神狼の報復', 766, 371]],
  ['M_EG_415', ['神獄', 774, 607]],
  ['M_H_04', ['ポルターアイランド　船着場', 630, 583]],
]);
const maxResults = 80;
const portraitWidth = 288;
const portraitHeight = 240;
const normalize = value => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '');

function findFocalPoint(map, image) {
  const known = featured.get(map.id);
  if (known && known[1] < image.width && known[2] < image.height) {
    return { x: known[1], y: known[2] };
  }
  const sample = document.createElement('canvas');
  sample.width = 64;
  sample.height = 48;
  const context = sample.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, sample.width, sample.height);
  const pixels = context.getImageData(0, 0, sample.width, sample.height).data;
  const dx = Math.max(1, Math.round(portraitWidth / 2 * sample.width / image.width));
  const dy = Math.max(1, Math.round(portraitHeight / 2 * sample.height / image.height));
  let result = { x: image.width / 2, y: image.height / 2 };
  let bestScore = -Infinity;
  for (let y = dy; y < sample.height - dy; y += 2) {
    for (let x = dx; x < sample.width - dx; x += 2) {
      let visible = 0;
      let contrast = 0;
      for (let row = y - dy; row <= y + dy; row++) {
        for (let col = x - dx; col <= x + dx; col++) {
          const index = (row * sample.width + col) * 4;
          const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
          if (pixels[index + 3] < 200 || (r < 12 && g < 12 && (b < 12 || b > 240))) continue;
          visible++;
          if (col > x - dx) contrast += Math.min(45, Math.abs(r - pixels[index - 4]) + Math.abs(g - pixels[index - 3]));
        }
      }
      const area = (2 * dx + 1) * (2 * dy + 1);
      const score = (visible + contrast / 200) / area - Math.hypot(x - sample.width / 2, y - sample.height / 2) / 160;
      if (score > bestScore) {
        bestScore = score;
        result = { x: x * image.width / sample.width, y: y * image.height / sample.height };
      }
    }
  }
  sample.width = sample.height = 0;
  return result;
}

function createPicker(readCatalog, select, search, notice, allowNone, changeMap) {
  let maps = [];
  let display = [];
  let selection = null;
  let version = 0;
  let searchNotice = '';
  let renderNotice = '';
  const report = () => { notice.textContent = [searchNotice, renderNotice].filter(Boolean).join(' '); };

  function filter() {
    const query = normalize(search.value);
    const matched = query ? maps.filter(map => map.terms.some(term => term.includes(query))) : maps;
    display = matched.slice(0, maxResults);
    const exact = query && matched.find(map => normalize(map.id) === query);
    if (exact && !display.includes(exact)) display.unshift(exact);
    if (selection && !display.includes(selection)) display.unshift(selection);
    const choices = display.map(map => new Option(map.name === map.id ? map.id : `${map.name}（${map.id}）`, map.id));
    if (allowNone) choices.unshift(new Option('背景なし', ''));
    select.replaceChildren(...choices);
    select.value = selection?.id || '';
    searchNotice = query && (!matched.length ? '一致するマップがありません。' :
      matched.length > maxResults ? `${matched.length}件中、先頭の${maxResults}件を表示しています。` : '') || '';
    report();
  }

  select.addEventListener('change', () => {
    selection = display.find(map => map.id === select.value) || null;
    renderNotice = '';
    report();
    changeMap(selection);
  });
  search.addEventListener('input', filter);

  return {
    selectMap(id) {
      const next = maps.find(map => map.id === id);
      if (!next) return false;
      if (selection !== next) {
        selection = next;
        search.value = '';
        renderNotice = '';
        filter();
        changeMap(selection);
      }
      return true;
    },
    setMapLocked(locked) {
      search.disabled = select.disabled = locked || !maps.length;
    },
    async open(preferred) {
      const current = ++version;
      selection = null;
      maps = display = [];
      search.value = '';
      search.disabled = select.disabled = true;
      renderNotice = '';
      filter();
      changeMap(null);
      try {
        const catalog = await readCatalog();
        if (current !== version) return;
        if (!catalog.length) {
          renderNotice = 'マップが入ったゲームフォルダを選んでください。';
          report();
          return;
        }
        maps = catalog;
        selection = preferred === '' && allowNone ? null :
          maps.find(map => map.id === preferred) || maps[0];
        search.disabled = select.disabled = false;
        filter();
        changeMap(selection);
      } catch (error) {
        if (current !== version) return;
        renderNotice = error.message;
        report();
      }
    },
    setImageMessage(message) {
      renderNotice = message;
      report();
    },
    close() {
      version++;
      maps = display = [];
      selection = null;
      search.disabled = select.disabled = true;
      select.replaceChildren();
    },
  };
}

export function installSimulatorStudio({ getGame, subscribeGameChange, loadFrames }) {
  const catalogByGame = new WeakMap();
  const sharedStudio = window.PhotoStudio;
  const photoOverview = document.getElementById('photoOverviewMap');
  if (photoOverview instanceof HTMLImageElement) {
    const canvas = document.createElement('canvas');
    canvas.id = photoOverview.id;
    canvas.width = canvas.height = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', photoOverview.alt);
    photoOverview.replaceWith(canvas);
  }

  async function readCatalog() {
    const game = getGame();
    if (!game) return [];
    if (!catalogByGame.has(game)) {
      catalogByGame.set(game, listMaps(game).then(rows => {
        const items = rows.map(({ id: resource, label: id }) => {
          const aliases = mapNames.get(id) || [];
          const name = featured.get(id)?.[0] || aliases[0] || id;
          return { id, name, resource, terms: [id, name, ...aliases].map(normalize) };
        });
        const byId = new Map(items.map(map => [map.id, map]));
        return [...Array.from(featured.keys(), id => byId.get(id)).filter(Boolean),
          ...items.filter(map => !featured.has(map.id))];
      }));
    }
    return catalogByGame.get(game);
  }

  async function readMap(map, signal) {
    const game = getGame();
    if (!game) throw new Error('ゲームフォルダを選んでください。');
    const canvas = document.createElement('canvas');
    await renderMap(game, map.resource, canvas, { signal, nativeSize: true });
    return canvas;
  }

  function bindBackdrop(select, surface, search, notice) {
    const background = document.createElement('canvas');
    background.className = 'simulator-map-backdrop';
    background.width = background.height = 0;
    background.setAttribute('aria-hidden', 'true');
    surface.prepend(background);
    let controller = null;

    function clear() {
      controller?.abort();
      controller = null;
      background.width = background.height = 0;
    }

    const picker = createPicker(readCatalog, select, search, notice, true, async map => {
      clear();
      if (!map) return;
      const request = new AbortController();
      controller = request;
      picker.setImageMessage('背景を読み込み中…');
      try {
        const image = await readMap(map, request.signal);
        try {
          if (request.signal.aborted) return;
          const point = findFocalPoint(map, image);
          background.width = portraitWidth;
          background.height = portraitHeight;
          const context = background.getContext('2d');
          context.imageSmoothingEnabled = false;
          context.drawImage(image, Math.round(portraitWidth / 2 - point.x), Math.round(portraitHeight / 2 - point.y));
          picker.setImageMessage('');
        } finally {
          image.width = image.height = 0;
        }
      } catch (error) {
        if (!request.signal.aborted) picker.setImageMessage(error.message);
      } finally {
        if (controller === request) controller = null;
      }
    });
    subscribeGameChange?.(() => picker.open());
    window.addEventListener('pagehide', () => {
      clear();
      picker.close();
    });
    picker.open();
  }

  window.CharacterBackdrops = Object.freeze({
    bind: bindBackdrop,
    bindPhotoPicker: (select, search, notice, change) => createPicker(readCatalog, select, search, notice, false, change),
    getFocalPoint: findFocalPoint,
  });
  window.PhotoStudio = Object.freeze({
    bind: outfit => sharedStudio.bind(outfit, {
      readMap,
      readFrames: loadFrames,
      getMusicFiles: () => (getGame()?.files || []).filter(file =>
        /(?:^|\/)sound\/music\//i.test(file.webkitRelativePath)),
      getMusicTitle: filename => musicTitles[filename.toLowerCase()],
      bindRoom: window.ChocPhotoRoom?.bind,
      onSourceChange: subscribeGameChange,
      previewOnly: true,
    }),
  });
}
