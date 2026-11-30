const spritePattern = /^MON_[A-Za-z0-9_]{1,27}$/;
const xmlResource = /^sprite\/MON\/(MON_[A-Za-z0-9_]{1,27})\.xml$/i;
const encoder = new TextEncoder();
const decoder = new TextDecoder();
const standTag = encoder.encode('Stand_F');

export async function listSprites(game, {signal} = {}) {
  const [definitions, textures] = await Promise.all([
    game.list('data.pak'),
    game.list('image.pak'),
  ]);
  signal?.throwIfAborted();
  const images = new Set(textures.map(path => path.toLowerCase()));
  const sprites = new Map();
  for (const path of definitions) {
    const match = xmlResource.exec(path);
    if (!match) continue;
    const id = match[1];
    if (images.has(`image/mon/${id.toLowerCase()}.png`)) {
      sprites.set(id, {id, label: id});
    }
  }
  return [...sprites.values()].sort((a, b) => a.id.localeCompare(b.id, 'en', {numeric: true}));
}

function matches(bytes, offset, fragment) {
  return fragment.every((byte, index) => bytes[offset + index] === byte);
}

function spriteGeometry(bytes, data, spriteId, sheetWidth, sheetHeight) {
  const texture = encoder.encode(`image/MON/${spriteId}.png`);
  for (let offset = bytes.indexOf(texture[0]); offset >= 0; offset = bytes.indexOf(texture[0], offset + 1)) {
    if (offset + 180 > bytes.length || !matches(bytes, offset, texture)) continue;
    // The texture record stores dimensions as little-endian uint32s.
    const width = data.getUint32(offset + 172, true);
    const height = data.getUint32(offset + 176, true);
    if (width < 8 || height < 8 || width > 1400 || height > 1400 ||
        sheetWidth % width || sheetHeight % height) continue;
    return {width, height, columns: sheetWidth / width, rows: sheetHeight / height};
  }
  throw new Error('スプライト定義と原画のコマ寸法が一致しません。');
}

function frameSequence(bytes, data, spriteId, cellCount) {
  const frames = [];
  for (let offset = bytes.indexOf(standTag[0]); offset >= 0; offset = bytes.indexOf(standTag[0], offset + 1)) {
    if (offset < 2 || offset + 92 > bytes.length ||
        bytes[offset - 2] !== 0x0b || bytes[offset - 1] !== 0x01 ||
        !matches(bytes, offset, standTag) || bytes[offset + standTag.length] !== 0) continue;
    const owner = decoder.decode(bytes.subarray(offset + 32, offset + 64)).split('\0')[0];
    if (owner !== spriteId) continue;
    if (frames.length) throw new Error('同じスプライトに複数の Stand_F が見つかりました。');
    const field = shift => data.getUint32(offset + shift, true);
    const [first, last, duration, explicitCount] = [72, 76, 80, 88].map(field);
    if (field(64) !== 0 || field(68) !== 1 || first > last ||
        last >= cellCount || !duration || duration > 3000) {
      throw new Error('Stand_F のコマ範囲または時間が不正です。');
    }
    if (explicitCount) {
      if (explicitCount > 64 || offset + 96 + explicitCount * 12 > bytes.length ||
          bytes[offset + 92] !== 0x0e || bytes[offset + 93] !== 0x01 ||
          data.getUint16(offset + 94, true) !== explicitCount) {
        throw new Error('Stand_F のコマ一覧を読み取れません。');
      }
      for (let index = 0; index < explicitCount; index++) {
        const frame = field(96 + index * 12);
        const delay = field(100 + index * 12);
        if (frame >= cellCount || !delay || delay > 5000) throw new Error('Stand_F のコマ指定が不正です。');
        frames.push({index: frame, delay});
      }
    } else {
      if (last - first >= 64) throw new Error('Stand_F のコマ数が多すぎます。');
      for (let index = first; index <= last; index++) frames.push({index, delay: duration});
    }
  }
  if (!frames.length) throw new Error('このスプライトに Stand_F が見つかりません。');
  return frames;
}

function transparent(pixels, offset) {
  return pixels[offset + 3] < 128 ||
    (pixels[offset] === 0 && pixels[offset + 1] === 0 && pixels[offset + 2] === 255);
}

function packedColor(red, green, blue) {
  return (red << 16) | (green << 8) | blue;
}

function colorBin(red, green, blue) {
  return ((red >> 3) << 10) | ((green >> 3) << 5) | (blue >> 3);
}

function colorBox(colors) {
  const minimum = [255, 255, 255];
  const maximum = [0, 0, 0];
  let total = 0;
  for (const {red, green, blue, count} of colors) {
    [red, green, blue].forEach((value, channel) => {
      minimum[channel] = Math.min(minimum[channel], value);
      maximum[channel] = Math.max(maximum[channel], value);
    });
    total += count;
  }
  const ranges = maximum.map((value, index) => value - minimum[index]);
  const range = Math.max(...ranges);
  return {colors, total, channel: ['red', 'green', 'blue'][ranges.indexOf(range)], score: range * total};
}

function quantizedPalette(colors) {
  const boxes = [colorBox(colors)];
  // Split along the widest channel at each weighted midpoint.
  while (boxes.length < 255) {
    let largest = 0;
    for (let index = 1; index < boxes.length; index++) {
      if (boxes[index].score > boxes[largest].score) largest = index;
    }
    const {colors: group, total, channel, score} = boxes[largest];
    if (!score) break;
    group.sort((a, b) => a[channel] - b[channel]);
    let count = group[0].count;
    let midpoint = 1;
    while (count < total / 2 && midpoint < group.length - 1) count += group[midpoint++].count;
    boxes.splice(largest, 1, colorBox(group.slice(0, midpoint)), colorBox(group.slice(midpoint)));
  }
  return boxes.map(({colors: group, total}) => {
    const sums = group.reduce((sum, color) => {
      sum[0] += color.red * color.count;
      sum[1] += color.green * color.count;
      sum[2] += color.blue * color.count;
      return sum;
    }, [0, 0, 0]);
    return sums.map(sum => Math.round(sum / total));
  });
}

function paletteFor(bins, exact) {
  if (exact.size <= 255) {
    const colors = [...exact].map(color => [color >> 16, (color >> 8) & 255, color & 255]);
    const indices = new Map([...exact].map((color, index) => [color, index + 1]));
    return {colors, lookup: (r, g, b) => indices.get(packedColor(r, g, b))};
  }
  const samples = [];
  for (const [index, {red, green, blue, count}] of bins) {
    samples.push({index, count, red: red / count, green: green / count, blue: blue / count});
  }
  const colors = quantizedPalette(samples);
  const indices = new Uint8Array(32768);
  for (const sample of samples) {
    let minimum = Infinity;
    colors.forEach(([red, green, blue], index) => {
      const distance = 2 * (red - sample.red) ** 2 +
        3 * (green - sample.green) ** 2 + (blue - sample.blue) ** 2;
      if (distance < minimum) {
        indices[sample.index] = index + 1;
        minimum = distance;
      }
    });
  }
  return {colors, lookup: (r, g, b) => indices[colorBin(r, g, b)]};
}

function gifData(pixels) {
  const clear = 256;
  const end = 257;
  const bytes = new Uint8Array(Math.ceil(pixels.length * 1.5) + 64);
  const dictionary = new Map();
  let size = 9;
  let nextCode = 258;
  let cursor = 0;
  let buffer = 0;
  let bits = 0;
  function write(code) {
    buffer |= code << bits;
    bits += size;
    while (bits >= 8) {
      bytes[cursor++] = buffer & 255;
      buffer >>>= 8;
      bits -= 8;
    }
    // The decoder adds a dictionary entry one code behind the encoder.
    if (size < 12 && nextCode >= (1 << size)) size++;
  }
  write(clear);
  let prefix = pixels[0];
  for (let index = 1; index < pixels.length; index++) {
    const value = pixels[index];
    const key = prefix * 256 + value;
    const combined = dictionary.get(key);
    if (combined !== undefined) {
      prefix = combined;
      continue;
    }
    write(prefix);
    if (nextCode < 4096) {
      dictionary.set(key, nextCode++);
    } else {
      write(clear);
      dictionary.clear();
      nextCode = 258;
      size = 9;
    }
    prefix = value;
  }
  write(prefix);
  write(end);
  if (bits) bytes[cursor++] = buffer;
  const blocks = new Uint8Array(cursor + Math.ceil(cursor / 255) + 1);
  let output = 0;
  for (let start = 0; start < cursor; start += 255) {
    const data = bytes.subarray(start, Math.min(start + 255, cursor));
    blocks[output++] = data.length;
    blocks.set(data, output);
    output += data.length;
  }
  return blocks;
}

function gifHeader(width, height, colors) {
  const palette = new Uint8Array(768);
  colors.forEach((color, index) => palette.set(color, (index + 1) * 3));
  return [
    encoder.encode('GIF89a'),
    Uint8Array.of(width & 255, width >> 8, height & 255, height >> 8, 247, 0, 0),
    palette,
    Uint8Array.of(0x21, 0xff, 11),
    encoder.encode('NETSCAPE2.0'),
    Uint8Array.of(3, 1, 0, 0, 0),
  ];
}

function frameHeader(width, height, delay) {
  const centiseconds = Math.max(2, Math.round(delay / 10));
  return Uint8Array.of(
    0x21, 0xf9, 4, 9, centiseconds & 255, centiseconds >> 8, 0, 0,
    0x2c, 0, 0, 0, 0, width & 255, width >> 8, height & 255, height >> 8, 0, 8,
  );
}

function yieldFrame(signal) {
  return new Promise(resolve => setTimeout(resolve, 0)).then(() => signal?.throwIfAborted());
}

async function encodeSprite(bitmap, geometry, frames, signal) {
  const {width, height, columns} = geometry;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', {willReadFrequently: true});
  if (!context) throw new Error('このブラウザでは画像を描画できません。');
  function pixelsFor(index, x, y, w, h) {
    context.clearRect(0, 0, width, height);
    context.drawImage(bitmap, (index % columns) * width + x, Math.floor(index / columns) * height + y,
      w, h, 0, 0, w, h);
    return context.getImageData(0, 0, w, h).data;
  }
  const positions = [...new Set(frames.map(frame => frame.index))];
  const exact = new Set();
  const bins = new Map();
  let left = width;
  let top = height;
  let right = 0;
  let bottom = 0;
  for (const index of positions) {
    await yieldFrame(signal);
    const pixels = pixelsFor(index, 0, 0, width, height);
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (transparent(pixels, offset)) continue;
      const x = (offset >> 2) % width;
      const y = Math.floor((offset >> 2) / width);
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      if (exact.size <= 255) exact.add(packedColor(red, green, blue));
      const bin = colorBin(red, green, blue);
      let color = bins.get(bin);
      if (!color) {
        color = {red: 0, green: 0, blue: 0, count: 0};
        bins.set(bin, color);
      }
      color.red += red;
      color.green += green;
      color.blue += blue;
      color.count++;
    }
  }
  if (!bins.size) throw new Error('Stand_F のコマに表示可能な画素がありません。');
  const cropX = Math.max(0, left - 6);
  const cropY = Math.max(0, top - 6);
  const cropWidth = Math.min(width, right + 6) - cropX;
  const cropHeight = Math.min(height, bottom + 6) - cropY;
  const palette = paletteFor(bins, exact);
  const encoded = new Map();
  for (const index of positions) {
    await yieldFrame(signal);
    const pixels = pixelsFor(index, cropX, cropY, cropWidth, cropHeight);
    const indices = new Uint8Array(cropWidth * cropHeight);
    for (let offset = 0; offset < pixels.length; offset += 4) {
      if (!transparent(pixels, offset)) {
        indices[offset >> 2] = palette.lookup(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
      }
    }
    encoded.set(index, gifData(indices));
  }
  const parts = gifHeader(cropWidth, cropHeight, palette.colors);
  for (const {index, delay} of frames) {
    parts.push(frameHeader(cropWidth, cropHeight, delay), encoded.get(index));
  }
  parts.push(Uint8Array.of(0x3b));
  return {blob: new Blob(parts, {type: 'image/gif'}), width: cropWidth, height: cropHeight,
    frameCount: frames.length};
}

export async function generateSpriteGif(game, spriteId, {signal} = {}) {
  if (!spritePattern.test(spriteId)) throw new Error('原本の MON_ スプライトIDを指定してください。');
  const [definition, image] = await Promise.all([
    game.read('data.pak', `sprite/MON/${spriteId}.XML`, {signal}),
    game.read('image.pak', `image/MON/${spriteId}.png`, {signal}),
  ]);
  signal?.throwIfAborted();
  if (image.length < 24 || !matches(image, 0, [137, 80, 78, 71, 13, 10, 26, 10])) {
    throw new Error('スプライトの原画PNGを読み取れません。');
  }
  const png = new DataView(image.buffer, image.byteOffset, image.byteLength);
  const width = png.getUint32(16);
  const height = png.getUint32(20);
  if (!width || !height || width > 16384 || height > 16384 || width * height > 32_000_000) {
    throw new Error('スプライトの原画サイズが表示上限を超えています。');
  }
  const xds = new DataView(definition.buffer, definition.byteOffset, definition.byteLength);
  const geometry = spriteGeometry(definition, xds, spriteId, width, height);
  const frames = frameSequence(definition, xds, spriteId, geometry.rows * geometry.columns);
  const bitmap = await createImageBitmap(new Blob([image], {type: 'image/png'}));
  try {
    return await encodeSprite(bitmap, geometry, frames, signal);
  } finally {
    bitmap.close();
  }
}
