const decoder = new TextDecoder();
const encoder = new TextEncoder();
const catalogs = new WeakMap();
const spritePath = /^sprite\/EFF\/[A-Za-z0-9_]+\.xml$/i;
const imagePath = /^image\/EFF\/[A-Za-z0-9_]+\.png$/i;
const auraKey = encoder.encode('ReinforceAura8\0');
const motionNames = {stand: [10, 11], walk: [7, 8], sit: [9, 9], attack: [0, 1]};
const maxSheetPixels = 16_000_000;

function viewOf(bytes) {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

function text(bytes, start, size) {
  const field = bytes.subarray(start, start + size);
  const nul = field.indexOf(0);
  return decoder.decode(nul < 0 ? field : field.subarray(0, nul));
}

function sections(bytes, offset) {
  const result = new Map();
  const data = viewOf(bytes);
  while (offset + 6 <= bytes.length) {
    const start = offset + 6;
    const end = start + data.getUint32(offset + 2, true);
    if (end > bytes.length) break;
    result.set(data.getUint16(offset, true), [start, end]);
    offset = end;
  }
  return result;
}

function* table(range, data, stride, marker) {
  if (!range || (range[1] - range[0]) % stride) return;
  for (let at = range[0]; at < range[1]; at += stride) {
    if (data.getUint16(at, true) !== marker) return;
    yield at;
  }
}

function readItemEffects(bytes) {
  const data = viewOf(bytes);
  const blocks = sections(bytes, 52);
  const background = new Map();
  const attached = new Map();
  const items = new Map();
  for (const at of table(blocks.get(0x103), data, 118, 0x117)) {
    const path = text(bytes, at + 10, 64);
    if (spritePath.test(path)) {
      background.set(data.getUint32(at + 2, true), {
        path, name: text(bytes, at + 86, 32),
        x: data.getInt32(at + 74, true), y: data.getInt32(at + 78, true),
      });
    }
  }
  for (const at of table(blocks.get(0x109), data, 454, 0x11d)) {
    const path = text(bytes, at + 6, 64);
    if (spritePath.test(path)) {
      attached.set(data.getUint32(at + 2, true), {
        path, motions: Array.from({length: 12}, (_, i) => text(bytes, at + 70 + i * 32, 32)),
      });
    }
  }
  for (const at of table(blocks.get(0x101), data, 14, 0x115)) {
    const kind = data.getUint32(at + 10, true);
    const group = kind === 1 ? background : kind === 7 ? attached : null;
    const effect = group?.get(data.getUint32(at + 6, true));
    if (!effect) continue;
    const item = data.getUint32(at + 2, true);
    if (!items.has(item)) items.set(item, []);
    items.get(item).push(effect);
  }
  return items;
}

function readAura(bytes) {
  for (let at = bytes.indexOf(auraKey[0], 66); at >= 0; at = bytes.indexOf(auraKey[0], at + 1)) {
    if (!auraKey.every((byte, i) => bytes[at + i] === byte) || bytes[at - 66] !== 10 || bytes[at - 65] !== 1) continue;
    const path = text(bytes, at - 64, 64);
    if (spritePath.test(path)) return {path, name: path.slice(11, -4)};
  }
  return null;
}

export async function prepareOutfitEffects(game, signal) {
  const [items, resource] = await Promise.allSettled(['ItemEffect', 'Resource'].map(name =>
    game.read('datam.pak', `data/${name}.XML`, {signal})));
  signal?.throwIfAborted();
  const equipment = items.status === 'fulfilled' ? readItemEffects(items.value) : new Map();
  const aura = resource.status === 'fulfilled' ? readAura(resource.value) : null;
  catalogs.set(game, {equipment, aura, sprites: new Map(), images: new Map()});
  return {equipment, hasAura: Boolean(aura)};
}

function readSprite(bytes) {
  const data = viewOf(bytes);
  const blocks = sections(bytes, 128);
  const textures = new Map();
  for (const at of table(blocks.get(0x101), data, 214, 0x10a)) {
    const path = text(bytes, at + 34, 128);
    const [columns, rows, mode, opacity, width, height] = [162, 166, 186, 190, 206, 210].map(n => data.getUint32(at + n, true));
    if (imagePath.test(path) && columns && rows && width && height && columns * rows * width * height <= maxSheetPixels) {
      textures.set(text(bytes, at + 2, 32), {path, columns, rows, width, height, mode, opacity: Math.min(255, opacity) / 255});
    }
  }
  const motions = [];
  const range = blocks.get(0x102);
  for (let at = range?.[0]; at + 94 <= range?.[1];) {
    if (data.getUint16(at, true) !== 0x10b) break;
    const name = text(bytes, at + 2, 32).toLowerCase();
    const texture = textures.get(text(bytes, at + 34, 32));
    const [layer, first, last, duration, length] = [66, 74, 78, 82, 90].map(n => data.getUint32(at + n, true));
    const end = at + 94 + (length ? 4 + length * 12 : 0);
    if (end > range[1] || length > 512) break;
    const frames = [];
    if (texture && length && data.getUint16(at + 94, true) === 0x10e && data.getUint16(at + 96, true) === length) {
      for (let i = at + 98; i < end; i += 12) {
        frames.push([data.getUint32(i, true), data.getUint32(i + 4, true)]);
      }
    } else if (texture && !length && first <= last && last < texture.columns * texture.rows) {
      for (let i = first; i <= last; i++) frames.push([i, duration]);
    }
    if (frames.length && frames.every(([i, ms]) => i < texture.columns * texture.rows && ms > 0 && ms <= 5000)) {
      motions.push({name, texture, front: layer > 0, frames, period: frames.reduce((sum, [, ms]) => sum + ms, 0)});
    }
    at = end;
  }
  return {motions, x: -data.getInt32(108, true), y: -data.getInt32(112, true)};
}

function cache(map, key, load) {
  if (!map.has(key)) {
    const pending = load();
    map.set(key, pending);
    pending.catch(() => { if (map.get(key) === pending) map.delete(key); });
    if (map.size > 40) map.delete(map.keys().next().value);
  }
  return map.get(key);
}

async function readTexture(game, texture) {
  const bytes = await game.read('image.pak', texture.path);
  const data = viewOf(bytes);
  const width = data.getUint32(16);
  const height = data.getUint32(20);
  if (!width || !height || width * height > maxSheetPixels) throw new Error('エフェクト原画が大きすぎます。');
  const image = await createImageBitmap(new Blob([bytes], {type: 'image/png'}));
  const luminous = texture.mode === 2 || texture.mode === 3;
  // Some normal-blend legacy effects use an opaque blue color key.
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  try {
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, width, height);
    const rgba = pixels.data;
    for (let p = 0; p < rgba.length; p += 4) {
      const red = rgba[p], green = rgba[p + 1], blue = rgba[p + 2];
      if (luminous) {
        // Preserve each channel's light intensity on a transparent portrait canvas.
        const intensity = Math.max(red, green, blue);
        rgba[p + 3] *= intensity / 255;
        if (intensity > 0) {
          rgba[p] = red * 255 / intensity;
          rgba[p + 1] = green * 255 / intensity;
          rgba[p + 2] = blue * 255 / intensity;
        }
      } else if (red === 0 && green === 0 && blue === 255) {
        rgba[p + 3] = 0;
      }
    }
    context.putImageData(pixels, 0, 0);
    return canvas;
  } finally {
    image.close();
  }
}

function clipMotions(sprite, effect, motion, facing) {
  if (!effect.motions) return sprite.motions.filter(entry => entry.name === effect.name.toLowerCase());
  const name = effect.motions[motionNames[motion][facing === 'back' ? 1 : 0]].toLowerCase();
  if (!name) return [];
  return sprite.motions.filter(entry => [entry.name, entry.name.replace(/^eff_[a-z0-9]+_/, '')].some(label =>
    label === name || label.startsWith(name + '_')));
}

export async function loadOutfitEffectLayers(game, appearance, motion, facing, signal) {
  const catalog = catalogs.get(game);
  if (!catalog || (!appearance.effectItems && !appearance.refineAura)) return [];
  const recipes = new Set((appearance.effectItems || '').split(',').flatMap(id => catalog.equipment.get(Number(id)) || []));
  if (appearance.refineAura === '8' && catalog.aura) recipes.add(catalog.aura);
  const effects = await Promise.allSettled(Array.from(recipes, async effect => {
    const sprite = await cache(catalog.sprites, effect.path, async () => readSprite(await game.read('data.pak', effect.path)));
    const x = effect.x ?? sprite.x;
    const y = effect.y ?? sprite.y;
    if (Math.abs(x) > 2048 || Math.abs(y) > 2048) return [];
    const clips = await Promise.allSettled(clipMotions(sprite, effect, motion, facing).map(async clip => {
      const image = await cache(catalog.images, clip.texture.path, () => readTexture(game, clip.texture));
      if (image.width < clip.texture.columns * clip.texture.width || image.height < clip.texture.rows * clip.texture.height) return null;
      return {...clip, image, x, y};
    }));
    return clips.flatMap(result => result.status === 'fulfilled' && result.value ? [result.value] : []);
  }));
  signal?.throwIfAborted();
  return effects.flatMap(result => result.status === 'fulfilled' ? result.value : []);
}

export function drawOutfitEffects(context, layers, elapsed, front) {
  if (!layers.length) return;
  context.save();
  for (const {texture, frames, period, image, x, y, front: layerFront} of layers) {
    if (front !== layerFront) continue;
    let phase = elapsed % period;
    let index = 0;
    while (index < frames.length - 1 && phase >= frames[index][1]) phase -= frames[index++][1];
    const cell = frames[index][0];
    const {columns, width, height, opacity, mode} = texture;
    context.globalAlpha = mode === 0 ? 1 : opacity;
    context.globalCompositeOperation = mode === 2 ? 'lighter' : mode === 3 ? 'screen' : 'source-over';
    context.drawImage(image, cell % columns * width, Math.floor(cell / columns) * height, width, height, x, y, width, height);
  }
  context.restore();
}
