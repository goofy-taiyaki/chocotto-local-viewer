const ARCHIVE = 'datam.pak';
const shiftJis = new TextDecoder('shift_jis');
const ascii = new TextDecoder('utf-8');
const EQUIP_TYPES = new Map([
  [1, { part: '武器', slot: 'weapon', order: 1 }],
  [2, { part: '盾', slot: 'shield', order: 2 }],
  [3, { part: '頭', slot: 'head', order: 3 }],
  [4, { part: '背中', slot: 'back', order: 4 }],
  [9, { part: '服', slot: 'clothes', order: 5 }],
  [5, { part: '靴', slot: 'boots', order: 6 }],
  [6, { part: '手', slot: 'arms', order: 7 }],
  [8, { part: '首', slot: 'neck', order: 8 }],
]);
const ATTRIBUTE_NAMES = ['無', '火', '水', '木', '光', '闇'];
const SEX_NAMES = ['共用', '男性用', '女性用'];
const REFINEMENT_TYPES = new Map([
  [101, { name: '武器ATK錬成', stat: 'atk', target: 'weapon' }],
  [102, { name: '防具DEF錬成', stat: 'def', target: 'armor' }],
  [103, { name: '特殊錬成', stat: 'special', target: 'special' }],
  [201, { name: '武器ATK錬成(上位)', stat: 'atk', target: 'weapon' }],
  [202, { name: '防具DEF錬成(上位)', stat: 'def', target: 'armor' }],
  [203, { name: '特殊錬成(上位)', stat: 'special', target: 'special' }],
]);

function text(bytes, decoder = shiftJis) {
  const zero = bytes.indexOf(0);
  return decoder.decode(zero < 0 ? bytes : bytes.subarray(0, zero));
}

function base64Text(bytes) {
  try {
    const raw = atob(text(bytes, ascii).replace(/[^A-Za-z0-9+/=]/g, ''));
    return shiftJis.decode(Uint8Array.from(raw, char => char.charCodeAt(0)));
  } catch {
    return '';
  }
}

// Binary layout and field offsets follow the project's build_equipment_database.py
// and build_job_reinforce_database.py extractors. Browser reads are from datam.pak.
function* records(bytes, stride, table) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let first = 8;
  while (first + 1 < bytes.length && (bytes[first] !== 5 || bytes[first + 1] !== 1)) first++;
  if (first + stride > bytes.length) throw new Error(`${table} のレコード形式に対応していません。`);
  let count = 0;
  for (let offset = first; offset + stride <= bytes.length; offset += stride) {
    if (bytes[offset] !== 5 || bytes[offset + 1] !== 1) {
      throw new Error(`${table} のレコード境界を確認できません。`);
    }
    const start = offset + 2;
    count++;
    yield {
      uint: index => view.getUint32(start + index, true),
      int: index => view.getInt32(start + index, true),
      bytes: (from, to) => bytes.subarray(start + from, start + to),
    };
  }
  if (!count) throw new Error(`${table} のレコードが見つかりません。`);
}

function abilityText(abilityId, first, second, template) {
  if (!template || template === '-') {
    return abilityId === 2 ? `EXP+${first}%` : `特殊効果(ID:${abilityId}, 値:${first})`;
  }
  if (template.includes('{:.1f}')) {
    const value = first > 10 ? first / 10 : first;
    const format = template.replace('{:.1f}', value.toFixed(1));
    return /[{}]/.test(format) ? `${template}: ${value}` : format;
  }
  const fields = template.match(/\{\}/g) || [];
  if (fields.length === 1 || fields.length === 2) {
    let index = 0;
    const format = template.replaceAll('{}', () => [first, second][index++]);
    if (!/[{}]/.test(format)) return format;
  }
  return first === 0 ? template : `${template} +${first}`;
}

function parseAbilities(definitions, links) {
  const templates = new Map();
  for (const row of records(definitions, 78, 'ItemAbilityList.XML')) {
    templates.set(row.uint(0), text(row.bytes(4, 36)));
  }
  const abilities = new Map();
  for (const row of records(links, 18, 'ItemAbility.XML')) {
    const itemId = row.uint(0);
    const abilityId = row.uint(4);
    const first = row.int(8);
    const second = row.int(12);
    const entries = abilities.get(itemId) || [];
    entries.push({
      ability_id: abilityId,
      val1: first,
      val2: second,
      text: abilityText(abilityId, first, second, templates.get(abilityId)),
    });
    abilities.set(itemId, entries);
  }
  return abilities;
}

function parseEquipment(itemList, abilities) {
  const equipment = [];
  for (const row of records(itemList, 906, 'ItemList.XML')) {
    const type = row.int(164);
    const slot = EQUIP_TYPES.get(type);
    if (!slot) continue;
    const name = base64Text(row.bytes(4, 68));
    if (!name || name === '欠番' || name === '削除') continue;
    const id = row.uint(0);
    const sprite = text(row.bytes(808, 824), ascii).trim();
    const icon = text(row.bytes(824, 840), ascii).trim();
    const sex = row.int(184);
    const attr = row.int(188);
    const effects = abilities.get(id) || [];
    let capture = 0;
    let exp = 0;
    let mov = row.int(856);
    for (const effect of effects) {
      const value = effect.val1;
      if (effect.ability_id === 35) capture = value > 10 ? value / 10 : value;
      if (effect.ability_id === 1) exp = value >= 100 ? value - 100 : value;
      if (effect.ability_id === 24) mov += value;
      if (effect.ability_id === 95) mov -= value;
    }
    equipment.push({
      id, name, kana: base64Text(row.bytes(68, 164)), type, ...slot,
      sprite: sprite === '0' ? '' : sprite,
      lv: row.int(176), lv_to: row.int(180),
      sex, sex_name: SEX_NAMES[sex] ?? '共用', attr, attr_name: ATTRIBUTE_NAMES[attr] ?? '無',
      pow: row.int(192), int: row.int(196), spd: row.int(204), vit: row.int(200), luk: row.int(208),
      atk: row.int(244), def: row.int(248), mat: row.int(252), mdf: row.int(256),
      hp: row.int(212), mp: row.int(220), mov, capture, exp,
      price: row.int(260), cp_price: row.int(264), sell: row.int(268),
      icon: icon ? `I_${icon}.png` : '', desc: base64Text(row.bytes(296, 808)),
      abilities: effects,
    });
  }
  if (!equipment.length) throw new Error('装備品のデータが見つかりません。');
  return equipment.sort((first, second) =>
    first.order - second.order || second.lv - first.lv || first.id - second.id);
}

function parseJobReinforce(jobList, refinement) {
  const jobs = [];
  const seen = new Set();
  for (const row of records(jobList, 158, 'JobList.XML')) {
    const id = row.uint(0);
    const name = text(row.bytes(8, 40)).trim();
    const key = `${id}:${name}`;
    if (!name || seen.has(key)) continue;
    seen.add(key);
    jobs.push({ id, rank: row.uint(4), name });
  }
  jobs.sort((first, second) => first.rank - second.rank || first.id - second.id);

  const tableRows = new Map();
  for (const row of records(refinement, 18, 'ReinforceItem.XML')) {
    const type = row.uint(0);
    const entries = tableRows.get(type) || [];
    entries.push({ level: row.uint(4), rate_permille: row.int(8), value: row.int(12) });
    tableRows.set(type, entries);
  }
  const reinforce = Object.fromEntries(Array.from(tableRows, ([type, rows]) => {
    rows.sort((first, second) => first.level - second.level);
    const info = REFINEMENT_TYPES.get(type) || { name: `錬成Type${type}`, stat: 'unknown', target: 'all' };
    const levels = Object.fromEntries(rows.map(({ level, value }) => [level, value]));
    return [type, { type_id: type, ...info, levels, rows }];
  }));
  if (!jobs.length) throw new Error('職業のデータが見つかりません。');
  return {
    metadata: {
      source: 'game/datam.pak (JobList.XML, ReinforceItem.XML)',
      total_jobs: jobs.length,
      reinforce_types: Object.keys(reinforce),
    },
    jobs, reinforce,
  };
}

export async function loadSimulatorData(game, { signal } = {}) {
  signal?.throwIfAborted();
  const names = ['ItemList.XML', 'ItemAbilityList.XML', 'ItemAbility.XML', 'JobList.XML', 'ReinforceItem.XML'];
  const [items, definitions, links, jobs, refinement] = await Promise.all(
    names.map(name => game.read(ARCHIVE, `data/${name}`, { signal })),
  );
  signal?.throwIfAborted();
  return {
    equipment: parseEquipment(items, parseAbilities(definitions, links)),
    jobReinforce: parseJobReinforce(jobs, refinement),
  };
}
