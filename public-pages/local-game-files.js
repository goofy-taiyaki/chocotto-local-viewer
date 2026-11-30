import { createBlowfish } from './blowfish.js';

const MAX_NPAK_INDEX = 16 * 1024 * 1024;
const MAX_PNG_BYTES = 16_000_000;
const MAX_NOGE_RESOURCE = 64_000_000;
const NOGE_RECORD_SIZE = 144;
const shiftJis = new TextDecoder('shift_jis', { fatal: true });
const crcTable = Uint32Array.from({ length: 256 }, (_, byte) => {
  let crc = byte;
  for (let bit = 0; bit < 8; bit += 1) {
    crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return crc;
});

// Windows client instructions surrounding format constants. Immediate data and
// relative branch addresses are wildcards. Constants come from the selected EXE.
const NPAK_SIGNATURE =
  'e8 ? ? ? ? 68 ? ? ? ? 68 ? ? ? ? 68 ? ? ? ? 68 ? ? ? ? 8b c8 e8 ? ? ? ? e8 ? ? ? ? 8b c8 8b 10 ff 12 8b 4e 74';
const NOGE_SIGNATURE =
  '68 84 01 00 00 c7 45 e0 ? ? ? ? c7 45 e4 ? ? ? ? c7 45 e8 ? ? ? ? c7 45 ec ? ? ? ? e8 ? ? ? ? 83 c4 04 89 45 94 c7 45 fc 00 00 00 00 85 c0 74 ? 8d 4d e0 51 8b c8 e8 ? ? ? ? eb ?';

function pathKey(path) {
  return String(path).replaceAll('\\', '/').toLowerCase();
}

function uniqueIndex(files, keyFor) {
  const index = new Map();
  for (const file of files) {
    const key = keyFor(file);
    if (key) index.set(key, index.has(key) ? null : file);
  }
  return index;
}

function viewOf(bytes) {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

function hasText(bytes, offset, text) {
  return [...text].every((char, index) => bytes[offset + index] === char.charCodeAt(0));
}

async function readRange(file, offset, length, signal) {
  signal?.throwIfAborted();
  if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length)
      || offset < 0 || length < 0 || length > file.size - offset) {
    throw new Error(`${file.name} の読み込み位置が範囲外です。`);
  }
  const bytes = new Uint8Array(await file.slice(offset, offset + length).arrayBuffer());
  signal?.throwIfAborted();
  if (bytes.length !== length) throw new Error(`${file.name} の読み込みが途中で終了しました。`);
  return bytes;
}

async function executableText(file) {
  const dos = await readRange(file, 0, 64);
  if (!hasText(dos, 0, 'MZ')) throw new Error('choco.exe の形式を確認できません。');
  const headerOffset = viewOf(dos).getUint32(60, true);
  const pe = await readRange(file, headerOffset, 24);
  const view = viewOf(pe);
  if (!hasText(pe, 0, 'PE\0\0') || view.getUint16(4, true) !== 0x014c) {
    throw new Error('対応するWindows版の choco.exe を選んでください。');
  }
  const sectionCount = view.getUint16(6, true);
  const optionalSize = view.getUint16(20, true);
  if (!sectionCount || sectionCount > 96) throw new Error('choco.exe のセクション表が不正です。');
  const sections = await readRange(file, headerOffset + 24 + optionalSize, sectionCount * 40);
  const table = viewOf(sections);
  for (let cursor = 0; cursor < sections.length; cursor += 40) {
    if (!hasText(sections, cursor, '.text\0\0\0')) continue;
    const size = table.getUint32(cursor + 16, true);
    const offset = table.getUint32(cursor + 20, true);
    if (size > 0 && size <= 32 * 1024 * 1024) return readRange(file, offset, size);
    break;
  }
  throw new Error('choco.exe の実行コードを確認できません。');
}

function findInstruction(text, signature) {
  const parts = signature.split(' ');
  const expected = parts
    .flatMap((part, index) => part === '?' ? [] : [[index, Number.parseInt(part, 16)]]);
  let found = -1;
  for (let offset = 0; offset <= text.length - parts.length; offset += 1) {
    if (text[offset] !== expected[0][1]) continue;
    if (!expected.every(([index, byte]) => text[offset + index] === byte)) continue;
    if (found !== -1) return -1;
    found = offset;
  }
  return found;
}

async function clientFormat(file) {
  const code = await executableText(file);
  const teaStart = findInstruction(code, NPAK_SIGNATURE);
  const blowfishStart = findInstruction(code, NOGE_SIGNATURE);
  const view = viewOf(code);
  return {
    teaKey: teaStart < 0 ? null : [21, 16, 11, 6].map(offset => view.getUint32(teaStart + offset, true)),
    blowfishKey: blowfishStart < 0 ? null : Uint8Array.from(
      { length: 16 },
      (_, index) => code[blowfishStart + 8 + Math.floor(index / 4) * 7 + index % 4],
    ),
  };
}

function decryptTea(bytes, key) {
  const view = viewOf(bytes);
  const [first, second, third, fourth] = key;
  for (let offset = 0; offset + 8 <= bytes.length; offset += 8) {
    let left = view.getUint32(offset, true);
    let right = view.getUint32(offset + 4, true);
    let total = 0xc6ef3720;
    for (let round = 0; round < 32; round += 1) {
      right = (right - (((left << 4) + third) ^ (left + total) ^ ((left >>> 5) + fourth))) >>> 0;
      left = (left - (((right << 4) + first) ^ (right + total) ^ ((right >>> 5) + second))) >>> 0;
      total = (total - 0x9e3779b9) >>> 0;
    }
    view.setUint32(offset, left, true);
    view.setUint32(offset + 4, right, true);
  }
  return bytes;
}

function recordName(bytes, archive) {
  const name = shiftJis.decode(bytes).replaceAll('\\', '/');
  if (!name || name.includes('\0') || name.includes(':') || name.startsWith('/')
      || name.split('/').includes('..')) {
    throw new Error(`${archive.name} に不正なリソース名があります。`);
  }
  return name;
}

function addRecord(rows, record, archive) {
  const key = pathKey(record.name);
  if (rows.has(key)) {
    throw new Error(`${archive.name} に同じパスのリソースが複数あります。`);
  }
  rows.set(key, record);
}

async function indexNpak(archive, header, key) {
  if (!key) throw new Error('この choco.exe の画像形式に対応していません。');
  const view = viewOf(header);
  const count = view.getUint32(8, true);
  const indexOffset = view.getUint32(12, true);
  const indexSize = archive.size - indexOffset;
  if (view.getUint32(4, true) !== 20 || view.getUint32(16, true) !== 20
      || count > 100_000 || indexOffset < 36 || indexSize <= 0 || indexSize > MAX_NPAK_INDEX) {
    throw new Error(`${archive.name} の画像索引に対応していません。`);
  }
  const bytes = await readRange(archive, indexOffset, indexSize);
  const table = viewOf(bytes);
  const records = new Map();
  let cursor = 0;
  for (let index = 0; index < count; index += 1) {
    if (cursor + 28 > indexSize) throw new Error(`${archive.name} の画像索引が途中で終了しました。`);
    const nameLength = table.getUint16(cursor + 24, true);
    const next = cursor + 28 + nameLength;
    if (!nameLength || nameLength > 2048 || next > indexSize) {
      throw new Error(`${archive.name} の画像索引に不正なファイル名があります。`);
    }
    decryptTea(bytes.subarray(cursor, cursor + 24), key);
    const offset = table.getUint32(cursor, true);
    const length = table.getUint32(cursor + 4, true);
    const expanded = table.getUint32(cursor + 8, true);
    const name = recordName(decryptTea(bytes.subarray(cursor + 28, next), key), archive);
    if (offset < 20 || offset > archive.size || length > archive.size - offset) {
      throw new Error(`${archive.name} の画像の位置が範囲外です。`);
    }
    addRecord(records, { name, offset, length, expanded }, archive);
    cursor = next;
  }
  if (cursor !== indexSize) throw new Error(`${archive.name} の画像索引に余分なデータがあります。`);
  return { kind: 'NPAK', key, records };
}

async function indexNoge(archive, header, key) {
  if (!key) throw new Error('この choco.exe のマップ・スプライト形式に対応していません。');
  const view = viewOf(header);
  const count = view.getUint32(4, true);
  let nextOffset = 64 + count * NOGE_RECORD_SIZE;
  if (view.getUint32(8, true) !== archive.size || view.getUint32(12, true) !== 255
      || !count || count > 24_000 || nextOffset >= archive.size) {
    throw new Error(`${archive.name} のデータ索引に対応していません。`);
  }
  const bytes = await readRange(archive, 64, nextOffset - 64);
  const table = viewOf(bytes);
  const cipher = createBlowfish(key);
  const records = new Map();
  for (let cursor = 0; cursor < bytes.length; cursor += NOGE_RECORD_SIZE) {
    for (let block = cursor; block < cursor + 128; block += 8) {
      const [left, right] = cipher.decryptBlock(
        table.getUint32(block, true),
        table.getUint32(block + 4, true),
      );
      table.setUint32(block, left, true);
      table.setUint32(block + 4, right, true);
    }
    const filename = bytes.subarray(cursor, cursor + 128);
    const terminator = filename.indexOf(0);
    if (terminator < 1 || filename.subarray(terminator).some(Boolean)) {
      throw new Error(`${archive.name} のデータ索引に不正なファイル名があります。`);
    }
    const name = recordName(filename.subarray(0, terminator), archive);
    const offset = table.getUint32(cursor + 128, true);
    const expanded = table.getUint32(cursor + 132, true);
    const length = table.getUint32(cursor + 136, true);
    if (offset !== nextOffset || !expanded || length < 6 || length > archive.size - offset
        || table.getUint32(cursor + 140, true) !== 255) {
      throw new Error(`${archive.name} のデータの位置が範囲外です。`);
    }
    addRecord(records, { name, offset, length, expanded }, archive);
    nextOffset += length;
  }
  if (nextOffset !== archive.size) throw new Error(`${archive.name} のデータ索引が一致しません。`);
  return { kind: 'NOGE', records };
}

function verifyPng(bytes) {
  const view = viewOf(bytes);
  if (bytes.length < 20 || view.getUint32(0) !== 0x89504e47
      || view.getUint32(4) !== 0x0d0a1a0a || !hasText(bytes, 12, 'IHDR')) {
    throw new Error('元画像が有効なPNGではありません。');
  }
  for (let cursor = 8; cursor + 12 <= bytes.length;) {
    const length = view.getUint32(cursor);
    const end = cursor + 12 + length;
    if (end > bytes.length) break;
    let crc = 0xffffffff;
    for (let index = cursor + 4; index < end - 4; index += 1) {
      crc = (crc >>> 8) ^ crcTable[(crc ^ bytes[index]) & 0xff];
    }
    if ((~crc >>> 0) !== view.getUint32(end - 4)) throw new Error('元画像のPNG検査に失敗しました。');
    if (hasText(bytes, cursor + 4, 'IEND')) {
      if (length === 0 && end === bytes.length) return bytes;
      break;
    }
    cursor = end;
  }
  throw new Error('元画像のPNGが途中で終了しました。');
}

async function inflateNoge(bytes, expanded, signal) {
  for (let i = 0; i < 4; i += 1) bytes[i] ^= 'NOGE'.charCodeAt(i);
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate')).getReader();
  const result = new Uint8Array(expanded);
  let offset = 0;
  let finished = false;
  try {
    while (!finished) {
      signal?.throwIfAborted();
      const { done, value } = await reader.read();
      finished = done;
      if (done) break;
      if (value.length > expanded - offset) throw new Error('展開したデータが元の記録より大きくなりました。');
      result.set(value, offset);
      offset += value.length;
    }
    signal?.throwIfAborted();
  } finally {
    if (!finished) await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (offset !== expanded || !hasText(result, 0, 'XDS!0300')) {
    throw new Error('展開したマップ・スプライトデータの形式が一致しません。');
  }
  return result;
}

/**
 * Index files selected by the user. Browser File slices, indexes and decoded
 * records live only in this instance and are never uploaded or saved.
 */
export function createLocalGameFiles(selection) {
  const files = Object.freeze(Array.from(selection));
  const exact = uniqueIndex(files, file => pathKey(file.webkitRelativePath || file.name));
  const relative = uniqueIndex(files, file => {
    const path = pathKey(file.webkitRelativePath || '');
    return path.includes('/') ? path.slice(path.indexOf('/') + 1) : '';
  });
  const basenames = uniqueIndex(files, file => pathKey(file.name));
  const indexes = new Map();
  let format;

  function get(path) {
    const key = pathKey(path);
    return exact.get(key) || relative.get(key) || basenames.get(key) || null;
  }

  async function client() {
    if (!format) {
      const executable = get('choco.exe');
      if (!executable) throw new Error('choco.exe が入ったゲームフォルダを選んでください。');
      format = clientFormat(executable);
    }
    return format;
  }

  async function getIndex(archive) {
    if (!indexes.has(archive)) {
      const promise = (async () => {
        const header = await readRange(archive, 0, Math.min(archive.size, 64));
        const keys = await client();
        if (header.length >= 36 && hasText(header, 0, 'NPAK')) return indexNpak(archive, header, keys.teaKey);
        if (header.length >= 64 && hasText(header, 0, 'NOGE')) return indexNoge(archive, header, keys.blowfishKey);
        throw new Error(`${archive.name} のアーカイブ形式に対応していません。`);
      })();
      indexes.set(archive, promise);
    }
    return indexes.get(archive);
  }

  function getArchive(path) {
    const archive = get(path);
    if (!archive) throw new Error(`${path} が選択したフォルダにありません。`);
    return archive;
  }

  return {
    files,
    get,
    async list(archivePath) {
      const index = await getIndex(getArchive(archivePath));
      return Array.from(index.records.values(), record => record.name);
    },
    async read(archivePath, resource, { signal } = {}) {
      signal?.throwIfAborted();
      const archive = getArchive(archivePath);
      const index = await getIndex(archive);
      signal?.throwIfAborted();
      const record = index.records.get(pathKey(resource));
      if (!record) throw new Error(`${archive.name} に ${resource} がありません。`);
      if (index.kind === 'NPAK') {
        if (!/\.png$/i.test(record.name) || !record.length || record.length > MAX_PNG_BYTES
            || record.length !== record.expanded) {
          throw new Error(`${record.name} の画像形式に対応していません。`);
        }
        const bytes = await readRange(archive, record.offset, record.length, signal);
        return verifyPng(decryptTea(bytes, index.key));
      }
      if (record.length > MAX_NOGE_RESOURCE || record.expanded > MAX_NOGE_RESOURCE) {
        throw new Error(`${record.name} が読み込み上限を超えています。`);
      }
      const bytes = await readRange(archive, record.offset, record.length, signal);
      return inflateNoge(bytes, record.expanded, signal);
    },
  };
}
