import { drawOutfitEffects, loadOutfitEffectLayers } from './simulator-effects.js?v=1fedc907e7a9';

const ARCHIVE = 'image_avatar.pak';
const PREFIX = 'image_avatar/';
const BODY_WIDTH = 144;
const BODY_HEIGHT = 120;
const FOOT_X = 72;
const FOOT_Y = 110;
const MAX_SHEET_PIXELS = 16_000_000;
const MAX_STRIP_WIDTH = 16_384;
const avatarIndexes = new WeakMap();
const nameOrder = new Intl.Collator('en', {numeric: true});

// Match tools/avatar_motion.py and the verified adventurer sprite definitions.
const frontMotions = {
  stand: [[0, 1, 2, 0, 1, 2, 0, 1, 3], Array(9).fill(200)],
  walk: [[8, 9, 10, 11], Array(4).fill(150)],
  sit: [[7], [200]],
  attack: [[24, 25, 26, 27], [150, 80, 80, 150]],
};
const backMotions = {
  stand: [[4, 5, 6], Array(3).fill(200)],
  walk: [[12, 13, 14, 15], Array(4).fill(150)],
  sit: frontMotions.sit,
  attack: [[28, 29, 30, 31], frontMotions.attack[1]],
};
const equipmentPatterns = {
  weapon: /^(?:arms_(?:big_)?|transform_)[0-9]+$/i,
  neck: /^transform_[0-9]+$/i,
  clothes: /^PC_[MW][0-9]+$/i,
  head: /^cap_[0-9]+$/i,
  back: /^back_[0-9]+$/i,
  shield: /^shield_[0-9]+$/i,
};

async function avatarIndex(game, signal) {
  signal?.throwIfAborted();
  if (!avatarIndexes.has(game)) {
    avatarIndexes.set(game, game.list(ARCHIVE).then(entries => {
      const index = new Map();
      for (const entry of entries) {
        const key = entry.toLowerCase();
        if (key.startsWith(PREFIX) && key.endsWith('.png')) {
          index.set(key.slice(PREFIX.length, -4), entry);
        }
      }
      return index;
    }));
  }
  const index = await avatarIndexes.get(game);
  signal?.throwIfAborted();
  return index;
}

export async function listAvatarStyles(game, {signal} = {}) {
  const index = await avatarIndex(game, signal);
  const groups = {M: {hair: new Set(), face: new Set()}, W: {hair: new Set(), face: new Set()}};
  for (const path of index.keys()) {
    const match = /^(hair|face)\/\1_([mw])([0-9]{3,4})(?:[bf])?$/.exec(path);
    if (match) groups[match[2].toUpperCase()][match[1]].add(match[3]);
  }
  return Object.fromEntries(Object.entries(groups).map(([gender, values]) => [
    gender,
    Object.fromEntries(Object.entries(values).map(([part, ids]) => [
      part, [...ids].sort(nameOrder.compare),
    ])),
  ]));
}

export async function listAvatarEquipment(game, {signal} = {}) {
  const index = await avatarIndex(game, signal);
  const slots = {
    arms: 'weapon', transform: 'neck', body: 'clothes', cap: 'head', back: 'back', shield: 'shield',
  };
  const groups = Object.fromEntries(Object.keys(equipmentPatterns).map(slot => [slot, new Set()]));
  for (const path of index.keys()) {
    const [directory, resource] = path.split('/');
    if (!Object.hasOwn(slots, directory) || !resource) continue;
    const slot = slots[directory];
    const sprite = /^(cap|back|shield)_/.test(resource) ? resource.replace(/[bf]$/, '') : resource;
    if (equipmentPatterns[slot].test(sprite) && !/^pc_[mw]000$/.test(sprite)) {
      groups[slot].add(sprite);
    }
  }
  for (const sprite of groups.neck) groups.weapon.add(sprite);
  return Object.fromEntries(Object.entries(groups).map(([slot, sprites]) => [
    slot, [...sprites].sort(nameOrder.compare),
  ]));
}

function playerAppearance(input) {
  const params = input?.[Symbol.iterator] ? Object.fromEntries(input) : {...input};
  const {gender, hair, face} = params;
  if (!/^[MW]$/.test(gender) || !/^[0-9]{3,4}$/.test(hair) || !/^[0-9]{3,4}$/.test(face)) {
    throw new Error('性別・髪型・顔の設定を確認してください。');
  }
  const appearance = {gender, hair, face};
  for (const [slot, pattern] of Object.entries(equipmentPatterns)) {
    if (!params[slot]) continue;
    if (!pattern.test(params[slot])) throw new Error('装備プレビュー用のスプライトIDが不正です。');
    appearance[slot] = params[slot].toLowerCase();
  }
  return appearance;
}

function layerPaths(appearance, index) {
  const {gender, hair, face, neck, weapon} = appearance;
  for (const sprite of [neck, weapon]) {
    if (sprite?.startsWith('transform_') && index.has('transform/' + sprite)) {
      return [['transform/' + sprite]];
    }
  }
  const bodyGender = gender.toLowerCase();
  const otherGender = gender === 'M' ? 'w' : 'm';
  const equipment = (slot, directory, suffix = '') =>
    appearance[slot] ? [directory + '/' + appearance[slot] + suffix] : [];
  const style = (directory, number, suffix) => [
    directory + '/' + directory + '_' + bodyGender + number + suffix,
    directory + '/' + directory + '_' + otherGender + number + suffix,
    directory + '/' + directory + '_' + bodyGender + '001' + suffix,
  ];
  return [
    [...equipment('back', 'back', 'b'), ...equipment('back', 'back')],
    equipment('shield', 'shield', 'b'),
    equipment('head', 'cap', 'b'),
    equipment('weapon', 'arms'),
    style('hair', hair, 'b'),
    ['body/pc_' + bodyGender + '000'],
    equipment('clothes', 'body'),
    equipment('back', 'back', 'f'),
    style('face', face, ''),
    style('hair', hair, 'f'),
    equipment('head', 'cap', 'f'),
    equipment('shield', 'shield', 'f'),
  ];
}

function extractCell(bitmap, canvas, context, frame) {
  const {width, height} = canvas;
  const sourceX = frame % 4 * width;
  const sourceY = Math.floor(frame / 4) * height;
  const clipWidth = Math.min(width, bitmap.width - sourceX);
  const clipHeight = Math.min(height, bitmap.height - sourceY);
  if (clipWidth <= 0 || clipHeight <= 0) return null;
  context.clearRect(0, 0, width, height);
  context.drawImage(bitmap, sourceX, sourceY, clipWidth, clipHeight, 0, 0, clipWidth, clipHeight);
  const image = context.getImageData(0, 0, width, height);
  const pixels = image.data;
  let left = width;
  let top = height;
  let right = 0;
  let bottom = 0;
  for (let offset = 0; offset < pixels.length; offset += 4) {
    if (pixels[offset] === 0 && pixels[offset + 1] === 0 && pixels[offset + 2] === 255) {
      pixels[offset + 3] = 0;
    }
    if (!pixels[offset + 3]) continue;
    const position = offset / 4;
    const x = position % width;
    const y = Math.floor(position / width);
    left = Math.min(left, x);
    right = Math.max(right, x + 1);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y + 1);
  }
  if (!right) return null;
  return {
    image,
    x: Math.floor((BODY_WIDTH - width) / 2),
    y: Math.floor((BODY_HEIGHT - height) / 2),
    left, top, right, bottom,
  };
}

async function collectLayers(game, index, appearance, cells, canvas, signal) {
  const context = canvas.getContext('2d', {willReadFrequently: true});
  for (const candidates of layerPaths(appearance, index)) {
    signal?.throwIfAborted();
    const path = candidates.find(candidate => index.has(candidate));
    if (!path) continue;
    const bytes = await game.read(ARCHIVE, index.get(path), {signal});
    const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const width = bytes.length >= 24 ? header.getUint32(16) : 0;
    const height = bytes.length >= 24 ? header.getUint32(20) : 0;
    if (width < 4 || height < 9 || width * height > MAX_SHEET_PIXELS) {
      throw new Error('キャラクター原画のサイズがプレビューの上限外です。');
    }
    const bitmap = await createImageBitmap(new Blob([bytes], {type: 'image/png'}));
    try {
      signal?.throwIfAborted();
      canvas.width = Math.floor(bitmap.width / 4);
      canvas.height = bitmap.width === 576 ? BODY_HEIGHT : Math.floor(bitmap.height / 9);
      for (const [frame, layers] of cells) {
        let cell = extractCell(bitmap, canvas, context, frame);
        // The blink is absent from some equipment layers, so fall back to cell 2.
        if (!cell && frame === 3 && /^(back|cap|shield|arms)\//.test(path)) {
          cell = extractCell(bitmap, canvas, context, 2);
        }
        if (cell) layers.push(cell);
      }
    } finally {
      bitmap.close();
    }
  }
}

function composeStrip(cells, sequence, durations, scratch, signal) {
  let left = 0;
  let top = 0;
  let right = BODY_WIDTH;
  let bottom = BODY_HEIGHT;
  for (const layers of cells.values()) {
    if (!layers.length) throw new Error('この動作のキャラクター画像を表示できません。');
    for (const layer of layers) {
      left = Math.min(left, layer.x + layer.left);
      right = Math.max(right, layer.x + layer.right);
      top = Math.min(top, layer.y + layer.top);
      bottom = Math.max(bottom, layer.y + layer.bottom);
    }
  }
  const width = right - left;
  const height = bottom - top;
  if (width * sequence.length > MAX_STRIP_WIDTH || width * height * sequence.length > MAX_SHEET_PIXELS) {
    throw new Error('キャラクターの動作がプレビューの上限を超えています。');
  }
  const image = document.createElement('canvas');
  image.width = width * sequence.length;
  image.height = height;
  const context = image.getContext('2d');
  const layerContext = scratch.getContext('2d', {willReadFrequently: true});
  for (const [index, frame] of sequence.entries()) {
    signal?.throwIfAborted();
    context.save();
    context.beginPath();
    context.rect(index * width, 0, width, height);
    context.clip();
    for (const layer of cells.get(frame)) {
      if (scratch.width !== layer.image.width) scratch.width = layer.image.width;
      if (scratch.height !== layer.image.height) scratch.height = layer.image.height;
      layerContext.putImageData(layer.image, 0, 0);
      context.drawImage(scratch, index * width + layer.x - left, layer.y - top);
    }
    context.restore();
  }
  return {image, width, height, anchorX: FOOT_X - left, anchorY: FOOT_Y - top, durations: durations.slice()};
}

/**
 * Compose native-resolution character frames without a file or Blob URL.
 * The returned Canvas is a horizontal strip in motion order.
 */
export async function renderAvatarFrames(game, appearance, {motion = 'stand', facing = 'front', signal} = {}) {
  const options = facing === 'back' ? backMotions : frontMotions;
  if (!Object.hasOwn(options, motion) || !['front', 'back'].includes(facing)) {
    throw new Error('このキャラクター動作には対応していません。');
  }
  const player = playerAppearance(appearance);
  const [sequence, durations] = options[motion];
  const index = await avatarIndex(game, signal);
  const cells = new Map(sequence.map(frame => [frame, []]));
  const scratch = document.createElement('canvas');
  try {
    const params = appearance instanceof URLSearchParams ? Object.fromEntries(appearance) : appearance;
    // Effects are local layers. The original avatar cells keep their own timing and size.
    const [, effects] = await Promise.all([
      collectLayers(game, index, player, cells, scratch, signal),
      loadOutfitEffectLayers(game, params, motion, facing, signal),
    ]);
    const strip = composeStrip(cells, sequence, durations, scratch, signal);
    if (effects.length) {
      strip.effects = {
        bounds: effects.map(({x, y, texture}) => [x, y, x + texture.width, y + texture.height]),
        draw: (context, elapsed, front) => drawOutfitEffects(context, effects, elapsed, front),
      };
    }
    return strip;
  } finally {
    scratch.width = 0;
    scratch.height = 0;
  }
}

export function releaseAvatarFrames(frame) {
  if (!frame?.image) return;
  frame.image.width = 0;
  frame.image.height = 0;
}
