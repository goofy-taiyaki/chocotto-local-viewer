const ASSET_ATTRIBUTE = 'data-local-asset';
const TRANSPARENT_PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const MAX_CACHE = 192;
const MAX_CONCURRENT = 6;
const GAME_ICONS = new Map([
  ['home-weapon', 'I_010707'], ['home-shield', 'I_020456'],
  ['home-head', 'I_030821'], ['home-clothes', 'I_080644'],
  ['home-boots', 'I_050324'], ['home-hand', 'I_060502'],
]);
// Sources and crop positions verified by tools/extract_archive_ui_assets.py.
const UI_CROPS = new Map([
  ['window-close', ['w_popup', 118, 0, 13, 13]],
  ['window-body', ['w_popup', 50, 50, 16, 16]],
  ['window-titlebar', ['w_popup', 50, 0, 32, 13]],
  ['inventory-slot', ['Icon_panel', 0, 4, 40, 41]],
  ['title-item', ['w_Item', 3, 0, 23, 13]],
  ['title-popup', ['w_item_popup', 3, 0, 38, 13]],
  ['title-character', ['w_CharacterAvaterPanel', 3, 0, 62, 13]],
  ['button-disarmament', ['b_Disarmament', 0, 0, 46, 45]],
  ['button-param-detail', ['b_ParamDetail', 0, 0, 89, 43]],
  ['menu-character', ['w_buttonA', 0, 10, 36, 30]],
  ['menu-equipment', ['w_buttonB', 0, 10, 36, 30]],
  ['menu-skills', ['w_buttonC', 0, 10, 36, 30]],
  ['menu-monsters', ['w_buttonJ', 0, 10, 36, 30]],
  ['menu-cores', ['i_enchant_core_multi', 0, 0, 32, 32]],
]);
const ELEMENT_ICONS = new Map([
  ['fire', ['icon_A', 22]], ['water', ['icon_D', 55]], ['wood', ['icon_B', 33]],
  ['light', ['icon_C', 44]], ['dark', ['icon_E', 66]],
]);

function assetPath(value) {
  const path = String(value).replace(/^\.\//, '');
  return /^assets\/images\/[A-Za-z0-9_./-]+\.(?:png|gif)$/i.test(path) &&
    !path.includes('/../') ? path : null;
}

function canvas(width, height) {
  const result = document.createElement('canvas');
  result.width = width;
  result.height = height;
  return result;
}

function releaseCanvas(surface) {
  surface.width = 1;
  surface.height = 1;
}

function clearBlueKey(context, width, height) {
  const pixels = context.getImageData(0, 0, width, height);
  for (let offset = 0; offset < pixels.data.length; offset += 4) {
    if (!pixels.data[offset] && !pixels.data[offset + 1] && pixels.data[offset + 2] === 255) {
      pixels.data[offset + 3] = 0;
    }
  }
  context.putImageData(pixels, 0, 0);
}

async function encodePng(surface) {
  return new Promise(resolve => surface.toBlob(resolve, 'image/png'));
}

async function pngResource(game, archive, path, signal, crop = null, blueKey = false) {
  const bytes = await game.read(archive, path, { signal });
  const png = new Blob([bytes], { type: 'image/png' });
  if (!crop && !blueKey) return png;
  const bitmap = await createImageBitmap(png);
  const [left, top, width, height] = crop || [0, 0, bitmap.width, bitmap.height];
  const surface = canvas(width, height);
  try {
    signal.throwIfAborted();
    const context = surface.getContext('2d', { willReadFrequently: blueKey });
    context.drawImage(bitmap, left, top, width, height, 0, 0, width, height);
    if (blueKey) clearBlueKey(context, width, height);
    return await encodePng(surface);
  } finally {
    bitmap.close();
    releaseCanvas(surface);
  }
}

function iconResource(game, filename, signal) {
  return pngResource(game, 'image_icon.pak', 'image_icon/' + filename, signal, null, true);
}

function uiResource(game, filename, signal) {
  const name = filename.slice(0, -4);
  const landmark = GAME_ICONS.get(name);
  if (landmark) return iconResource(game, landmark + '.png', signal);
  const element = /^element-(fire|water|wood|light|dark)(-small)?$/.exec(name);
  if (element) {
    const [resource, x] = ELEMENT_ICONS.get(element[1]);
    return element[2]
      ? pngResource(game, 'image.pak', 'image/UI/attribute_mark.png', signal, [x, 0, 11, 11], true)
      : pngResource(game, 'image.pak', 'image/UI/' + resource + '.png', signal, [0, 0, 22, 22], true);
  }
  const crop = UI_CROPS.get(name);
  if (crop) return pngResource(game, 'image.pak', 'image/UI/' + crop[0] + '.png', signal, crop.slice(1), true);
  return pngResource(game, 'image.pak', 'image/UI/' + filename, signal);
}

function avatarPart(group, filename) {
  return 'image_avatar/' + group + '/' + filename;
}

async function optionalAvatarBitmap(game, paths, signal) {
  for (const path of paths) {
    try {
      const bytes = await game.read('image_avatar.pak', path, { signal });
      return await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
    } catch {
      signal.throwIfAborted();
    }
  }
  return null;
}

// Same layer order and 144 x 120 source cell as build_all_salon_shop_data.py.
async function salonPreview(game, match, signal) {
  const [, target, gender, id] = match;
  const hair = target === 'hair' ? id : '001';
  const face = target === 'face' ? id : '001';
  const hairLayer = layer => ['hair_' + gender + hair + layer + '.png', 'hair_M' + hair + layer + '.png']
    .map(name => avatarPart('hair', name));
  const faceLayers = ['face_' + gender + face + '.png', 'face_M' + face + '.png', 'face_M001.png']
    .map(name => avatarPart('face', name));
  const layers = [
    hairLayer('B'), [avatarPart('body', 'PC_' + gender + '000.png')], faceLayers, hairLayer('F'),
  ];
  const [left, top, width, height] = target === 'hair' ? [46, 20, 52, 56] : [48, 22, 48, 56];
  const result = canvas(width, height);
  const layer = canvas(width, height);
  const bitmaps = [];
  try {
    for (const variants of layers) {
      bitmaps.push(await optionalAvatarBitmap(game, variants, signal));
      signal.throwIfAborted();
    }
    if (!bitmaps[1] || !bitmaps[target === 'face' ? 2 : 3]) return null;
    const context = result.getContext('2d');
    const layerContext = layer.getContext('2d', { willReadFrequently: true });
    for (const bitmap of bitmaps) {
      if (!bitmap) continue;
      layerContext.clearRect(0, 0, width, height);
      layerContext.drawImage(bitmap, left, top, width, height, 0, 0, width, height);
      clearBlueKey(layerContext, width, height);
      context.drawImage(layer, 0, 0);
    }
    return await encodePng(result);
  } finally {
    bitmaps.forEach(bitmap => bitmap?.close());
    releaseCanvas(layer);
    releaseCanvas(result);
  }
}

async function readAsset(game, path, signal) {
  const filename = path.split('/').at(-1);
  if (/^(?:I|M)_[A-Za-z0-9_-]+\.png$/i.test(filename)) return iconResource(game, filename, signal);
  if (path.startsWith('assets/images/ui/slate/') && filename.endsWith('.png')) {
    return pngResource(game, 'image.pak', 'image/UI/_lithograph/' + filename, signal, null, true);
  }
  if ((path.startsWith('assets/images/ui/game/') || /^Equip_[A-Za-z]+\.png$/.test(filename)) && filename.endsWith('.png')) {
    return uiResource(game, filename, signal);
  }
  const preview = /^assets\/images\/avatar\/preview\/(hair|face)_([MW])_(\d+)\.png$/.exec(path);
  if (preview) return salonPreview(game, preview, signal);
  const avatar = /^assets\/images\/avatar\/(face|hair|base)\/([A-Za-z0-9_]+\.png)$/.exec(path);
  if (avatar) {
    const [, directory, name] = avatar;
    const group = directory === 'base' ? name.split('_')[0] : directory;
    const source = group === 'body' ? name.replace(/^body_/, 'PC_') : group === 'hair' && directory === 'base'
      ? name.replace(/\.png$/, 'F.png') : name;
    return pngResource(game, 'image_avatar.pak', avatarPart(group, source), signal, null, true);
  }
  return null;
}

// The published HTML and legacy templates put local asset names in data-local-asset
// before insertion. This bridge also captures direct legacy img.src assignments.
export function installSimulatorAssets(getGame) {
  const source = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  const setAttribute = Element.prototype.setAttribute;
  const removeAttribute = Element.prototype.removeAttribute;
  const images = new Map();
  const cache = new Map();
  let game = null;
  let controller = new AbortController();
  let running = 0;
  const queue = [];

  function schedule(work) {
    return new Promise(resolve => {
      queue.push({ work, resolve });
      pump();
    });
  }

  function pump() {
    while (running < MAX_CONCURRENT && queue.length) {
      const { work, resolve } = queue.shift();
      running++;
      Promise.resolve().then(work).then(resolve, () => resolve(null)).finally(() => {
        running--;
        pump();
      });
    }
  }

  function getAsset(path) {
    const currentGame = game;
    const signal = controller.signal;
    if (!currentGame) return Promise.resolve(null);
    if (!cache.has(path)) {
      if (cache.size >= MAX_CACHE) cache.delete(cache.keys().next().value);
      cache.set(path, schedule(() => {
        signal.throwIfAborted();
        return readAsset(currentGame, path, signal);
      }));
    }
    return cache.get(path);
  }

  function release(image) {
    const current = images.get(image);
    if (current?.url) URL.revokeObjectURL(current.url);
    images.delete(image);
  }

  function show(image) {
    const path = assetPath(image.getAttribute(ASSET_ATTRIBUTE));
    const previous = images.get(image);
    if (previous?.path === path) return;
    release(image);
    if (!path) return;
    const request = { path, url: null };
    if (game) images.set(image, request);
    source.set.call(image, TRANSPARENT_PIXEL);
    if (!game) return;
    getAsset(path).then(blob => {
      if (!blob || images.get(image) !== request) return;
      request.url = URL.createObjectURL(blob);
      source.set.call(image, request.url);
    });
  }

  function setSource(image, value) {
    const path = assetPath(value);
    if (!path) {
      if (image.hasAttribute(ASSET_ATTRIBUTE)) removeAttribute.call(image, ASSET_ATTRIBUTE);
      release(image);
      return false;
    }
    setAttribute.call(image, ASSET_ATTRIBUTE, path);
    show(image);
    return true;
  }

  Object.defineProperty(HTMLImageElement.prototype, 'src', {
    ...source,
    set(value) {
      if (!setSource(this, value)) source.set.call(this, value);
    },
  });
  Element.prototype.setAttribute = function (name, value) {
    if (this instanceof HTMLImageElement && String(name).toLowerCase() === 'src' && setSource(this, value)) return;
    setAttribute.call(this, name, value);
  };

  function visit(node, action) {
    if (node instanceof HTMLImageElement && node.hasAttribute(ASSET_ATTRIBUTE)) action(node);
    if (node instanceof Element) node.querySelectorAll('img[' + ASSET_ATTRIBUTE + ']').forEach(action);
  }

  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === 'attributes') {
        show(change.target);
        continue;
      }
      change.addedNodes.forEach(node => visit(node, show));
      change.removedNodes.forEach(node => visit(node, image => {
        if (!image.isConnected) release(image);
      }));
    }
  });
  observer.observe(document.documentElement, {
    attributes: true, attributeFilter: [ASSET_ATTRIBUTE], childList: true, subtree: true,
  });

  function clear() {
    controller.abort();
    controller = new AbortController();
    game = null;
    cache.clear();
    queue.splice(0).forEach(request => request.resolve(null));
    for (const image of images.keys()) {
      release(image);
      source.set.call(image, TRANSPARENT_PIXEL);
    }
  }

  function refresh() {
    clear();
    game = getGame() || null;
    visit(document.documentElement, show);
  }

  window.addEventListener('pagehide', clear);
  refresh();
  return { refresh, clear };
}
