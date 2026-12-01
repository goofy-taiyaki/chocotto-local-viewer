import { supportedMapIds } from './supported-map-ids.js?v=61b9674162f3';

const MAP_PATH = /^map\/([a-z0-9_]+)\.xml$/i;
const PNG_REFERENCE = /^([A-Za-z0-9_]+\.pak):([A-Za-z0-9_/]+\.png)$/;
const ARCHIVE = 'data.pak';
const MAX_WIDTH = 1600;
const MAX_HEIGHT = 1000;
const ALLOWED_PANEL_FLAGS = new Set([
  '0,0,0,1', '1,1,255,1', '0,1,255,1', '1,0,0,1', '0,0,255,1',
  '2,1,255,1', '3,1,255,1', '2,0,0,1', '2,0,0,0',
]);
const ascii = new TextDecoder('ascii');
const mapOrder = new Intl.Collator('en', { numeric: true });

function readNativeString(bytes, offset, length) {
  const field = bytes.subarray(offset, offset + length);
  const end = field.indexOf(0);
  if (field.length !== length || end < 0 || field.subarray(0, end).some(value => value >= 128)) {
    throw new Error('マップ内のリソース名を読み込めません。');
  }
  return ascii.decode(field.subarray(0, end));
}

function parseLayout(bytes) {
  const header = ascii.decode(bytes.subarray(0, 48));
  if (bytes.length < 138 || !header.startsWith('XDS!0300') || !header.includes('HANGAME_MAP')) {
    throw new Error('対応するマップ形式を読み込めません。');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const count = view.getUint32(108, true);
  const width = view.getUint32(124, true);
  const height = view.getUint32(128, true);
  if (count < 1 || count > 500 || width < 1 || height < 1 || width > 8192 || height > 8192 || width * height > 32_000_000) {
    throw new Error('このマップの背景サイズまたはタイル数は表示範囲外です。');
  }
  if (bytes[132] !== 1 || bytes[133] !== 1 || view.getUint32(134, true) !== count * 234 || bytes.length < 138 + count * 234) {
    throw new Error('このマップの背景レコードは表示に対応していません。');
  }

  const panels = [];
  for (let index = 0; index < count; index += 1) {
    const offset = 140 + index * 234;
    if (bytes[offset - 2] !== 11 || bytes[offset - 1] !== 1) {
      throw new Error('マップの背景レコードが途中で壊れています。');
    }
    const reference = readNativeString(bytes, offset, 128);
    const match = PNG_REFERENCE.exec(reference);
    if (!match) throw new Error('マップの背景参照を読み込めません。');
    const [, archive, resource] = match;
    const scaleX = view.getFloat32(offset + 200, true);
    const scaleY = view.getFloat32(offset + 204, true);

    // COMMON decorations and zero-scale overlays have separate rendering rules.
    if (archive === 'COMMON.pak' || (scaleX === 0 && scaleY === 0)) continue;
    const flags = [208, 212, 216, 220].map(field => view.getUint32(offset + field, true)).join(',');
    if (scaleX !== 1 || scaleY !== 1 || !ALLOWED_PANEL_FLAGS.has(flags)) {
      throw new Error('このマップの背景タイルの拡縮または描画設定は未対応です。');
    }
    const x = view.getInt32(offset + 192, true);
    const y = view.getInt32(offset + 196, true);
    const tileWidth = view.getUint32(offset + 224, true);
    const tileHeight = view.getUint32(offset + 228, true);
    if (x < 0 || y < 0 || tileWidth < 1 || tileHeight < 1 || x + tileWidth > width || y + tileHeight > height) {
      throw new Error('背景タイルの座標がマップの範囲外です。');
    }
    panels.push({ archive, resource, x, y, width: tileWidth, height: tileHeight });
  }
  if (panels.length === 0) throw new Error('このマップには表示できる静止背景がありません。');
  return { width, height, panels };
}

export async function listMaps(game, { signal } = {}) {
  signal?.throwIfAborted();
  const entries = await game.list(ARCHIVE);
  signal?.throwIfAborted();
  const maps = [];
  for (const entry of entries) {
    const match = MAP_PATH.exec(entry);
    if (match && supportedMapIds.has(match[1].toLowerCase())) {
      maps.push({ id: entry, label: match[1] });
    }
  }
  return maps.sort((left, right) => mapOrder.compare(left.label, right.label));
}

export async function renderMap(game, mapId, canvas, { signal, nativeSize = false } = {}) {
  signal?.throwIfAborted();
  if (!MAP_PATH.test(mapId)) throw new Error('表示するマップを選んでください。');
  const bytes = await game.read(ARCHIVE, mapId, { signal });
  signal?.throwIfAborted();
  const { width, height, panels } = parseLayout(bytes);
  const ratio = nativeSize ? 1 : Math.min(1, MAX_WIDTH / width, MAX_HEIGHT / height);
  const preview = nativeSize ? canvas : canvas.ownerDocument.createElement('canvas');
  preview.width = Math.max(1, Math.round(width * ratio));
  preview.height = Math.max(1, Math.round(height * ratio));
  try {
    const context = preview.getContext('2d');
    if (!context) throw new Error('マップを描画できません。');
    context.imageSmoothingEnabled = false;
    // Round shared tile edges the same way so adjacent panels have no seams.
    const previewX = x => Math.round(x / width * preview.width);
    const previewY = y => Math.round(y / height * preview.height);
    for (const panel of panels) {
      signal?.throwIfAborted();
      const tile = await game.read(panel.archive, panel.resource, { signal });
      signal?.throwIfAborted();
      const bitmap = await createImageBitmap(new Blob([tile], { type: 'image/png' }));
      try {
        signal?.throwIfAborted();
        if (bitmap.width !== panel.width || bitmap.height !== panel.height) {
          throw new Error(`背景タイルの寸法が原本の配置情報と一致しません。${panel.resource}`);
        }
        const x = previewX(panel.x);
        const y = previewY(panel.y);
        const tileWidth = previewX(panel.x + panel.width) - x;
        const tileHeight = previewY(panel.y + panel.height) - y;
        if (tileWidth && tileHeight) {
          context.clearRect(x, y, tileWidth, tileHeight);
          context.drawImage(bitmap, x, y, tileWidth, tileHeight);
        }
      } finally {
        bitmap.close();
      }
    }
    if (!nativeSize) {
      const display = canvas.getContext('2d');
      if (!display) throw new Error('マップを表示できません。');
      canvas.width = preview.width;
      canvas.height = preview.height;
      display.drawImage(preview, 0, 0);
    }
    return { width, height, panels: panels.length };
  } catch (error) {
    if (nativeSize) canvas.width = canvas.height = 0;
    throw error;
  } finally {
    if (!nativeSize) preview.width = preview.height = 0;
  }
}
