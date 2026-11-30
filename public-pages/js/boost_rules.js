/* Catalogue-to-formula correspondence, 2026-11-06.
 * Numerical model: wagowa5/chocoCalculator, MIT, commit
 * 02b7dfab5213b8baf41ae229536c5d34848d4922 (see boost_engine.js).
 * Item names, descriptions and aliases: original-derived boost_catalog.json.
 * Extra skills: calculator-skill-original-match.json, SkillList records.
 * This layer does not promote the third-party model to a verified game rule.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ChocBoostRules = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const source = Object.freeze({
    kind: 'third-party-calculator',
    repository: 'https://github.com/wagowa5/chocoCalculator',
    commit: '02b7dfab5213b8baf41ae229536c5d34848d4922',
    analysis: 'docs/verification/evidence/boosts-20261106/calculator-analysis.md',
    originalMatch: 'docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json'
  });
  const liquidStats = Object.freeze({200060:'atk',200061:'def',200102:'mat',200103:'mdf'});
  const arenaStats = Object.freeze({350214:'atk',350215:'def',350216:'mat',350217:'mdf'});
  const vitaminStats = Object.freeze({200039:'pow',200040:'spd',200041:'int',200042:'vit',200043:'luk',200044:'all'});
  // The five seals have canonical food equivalents in the original-derived
  // aliases (350309..350313 -> 350321..350325). No arbitrary food extrapolation.
  const transfers = Object.freeze({350242:'canA',350243:'canB',350321:'spdSeal',350322:'powSeal',350323:'intSeal',350324:'vitSeal',350325:'lukSeal'});
  const specials = Object.freeze({907001:'wing',907017:'curse',907018:'shield',907019:'fairyPhysical',907020:'fairyMagic'});
  const scrollSeries = Object.freeze({14011:'pow',14021:'int',14031:'vit',14041:'spd',14051:'luk',14081:'hp',14091:'sp',14101:'atk',14111:'def',14161:'mat',14171:'mdf'});
  const subSlots = ['weapon','head','back','neck','arms','shield','clothes','boots'];
  const scraperModifierItems = new Set([91787,91792,91797,92069]);
  const transferDirections = new Set(['food:transfer:int:pow','food:transfer:pow:int','food:transfer:vit:int','food:transfer:spd:vit','food:transfer:luk:spd','food:transfer:vit:luk']);

  function result(supported, effect, group, reason, limitations = []) {
    return {supported, effect, group, reason, limitations, source};
  }
  function unknown(reason, group = null, limitations = []) {
    return result(false,{type:'unknown',reason,group},group,reason,limitations);
  }
  function describe(entry, step = {}) {
    if (!entry || typeof entry !== 'object') return unknown('項目が見つかりません。');
    const id = Number(entry.id), isSkill = step.kind === 'skill' || entry.category === 'skill';
    if (isSkill) {
      if (specials[id]) {
        const limitations = ['公開計算機が扱う表示ステータスの効果を反映します。効果時間・発動条件は判定しません。'];
        if (id === 907001) limitations.push('HP/SP・基本5能力・ATK/DEF/MAT/MDFに対応。HPR/SPRと状態異常への効果は未計算です。');
        if (id === 907017) limitations.push('LUK上昇に対応。攻撃回数による表示外ATK/MAT加算は未計算です。');
        if (id === 907018) limitations.push('VIT上昇に対応。被弾回数による表示外DEF/MDF・回復効果は未計算です。');
        if (id === 907019 || id === 907020) limitations.push('能力上昇に対応。ゾーン・回避などの効果は未計算です。');
        return result(true,{type:'special',variant:specials[id]},'special','特殊5種は共通枠で上書きします。',limitations);
      }
      if (id === 640105) {
        const sub = step.context?.subEquip;
        const subCount = sub && typeof sub === 'object' ? subSlots.filter(k=>Number(sub[k]) > 0).length : null;
        const modifiers = Object.values(step.context?.equips || {}).some(x=>scraperModifierItems.has(Number(x)));
        if (modifiers) return unknown('装備によるブラッドスクレイパー効果値の加算は未対応です。','scraper');
        if (subCount !== 8) return unknown('ブラッドスクレイパーは使用時のサブ装備8点が確認できる場合のみ計算できます。','scraper');
        return result(true,{type:'scraper',subCount:8},'scraper','サブ装備8点時のPOW+9を反映します。',[
          '公開計算機のサブ8点モデルです。HP/SPの時間消費、持続時間、装備による効果値加算は未計算です。'
        ]);
      }
      if (entry.scope === 'pet') return unknown('ペット・霊獣への効果はプレイヤー能力値の計算対象外です。');
      if (entry.scope === 'passive') return unknown('常時・条件発動の数値と条件は未対応です。');
      return unknown('このスキルの計算式・優先度は公開計算機に収録されていません。');
    }
    if (liquidStats[id]) {
      const stat = liquidStats[id];
      return result(true,{type:'liquid',stat},`liquid:${stat}`,'使用時の能力から増加量を計算し、同じ薬の旧効果を上書きします。');
    }
    if (arenaStats[id]) return unknown('アリーナ版の倍率・使用場所による変化は未計算です。',`liquid:${arenaStats[id]}`);
    if (vitaminStats[id]) {
      const stat = vitaminStats[id];
      return result(true,{type:'vitamin',stat},`vitamin:${stat}`,
        stat === 'all' ? '素の5能力の10%を使用時に計算します。単種ビタとは別枠です。' : '素の能力の20%を使用時に計算し、同種ビタを上書きします。');
    }
    if (transfers[id]) return result(true,{type:'transfer',variant:transfers[id]},'transfer','缶・シールと同効果の食品は共通枠で上書きします。',[
      '公開計算機と同じ最大量（缶10・シール相当15）の固定増減です。元の能力が少ない場合の下限処理は未確認です。'
    ]);
    if (entry.category === 'scroll') {
      const stat = scrollSeries[Math.floor(id / 1000)], rank = id % 1000;
      if (stat && rank >= 1 && rank <= 10) {
        // Cross-check the exact original-description amount. MP is the
        // catalogue's internal key for the original MAXSP label.
        const expected = rank * (['hp','sp'].includes(stat) ? 200 : ['atk','def','mat','mdf'].includes(stat) ? 20 : 1);
        const stated = entry.statedEffects || [];
        if (stated.length === 1 && stated[0].unit === 'flat'
          && (stated[0].stat === 'mp' ? 'sp' : stated[0].stat) === stat
          && Number(stated[0].amount) === expected) {
          return result(true,{type:'scroll',stat,amount:expected},'scroll','対応する巻物11系統は共通枠で上書きします。');
        }
        return unknown('巻物の原本説明と計算用の効果量が一致しません。','scroll');
      }
      return unknown('移動速度の巻物は公開計算機の対応範囲外です。',entry.effectFamily || null);
    }
    if (transferDirections.has(entry.effectFamily)) return unknown('この食品の効果量・下限処理は公開計算機の対応範囲外です。','transfer');
    return unknown('このアイテムの計算式は公開計算機の対応範囲外です。',entry.effectFamily || null);
  }

  // Original SkillList text, with physical/magical labels added only to
  // distinguish the two original records both named 妖精王の祝福.
  const extraSkills = [
  {
    "id": 907001,
    "name": "大天使の加護",
    "category": "skill",
    "scope": "player",
    "description": "大天使の加護により\n各種ステータスアップ及び\n付加効果が得られる。\n※再使用間隔15分\n・対象ステータス\nMAXHP/MAXSP/POW/INT/SPD/VIT/LUK/\nATK/DEF/MAT/MDF/HPR/SPR\n・付加効果\n\nノックバック無効/状態異常防止・無効・解除\n・スキル効果時間\n各職業のレベル合計値が高いほど長く持続\n・スキル再使用間隔\n15分固定、再使用間隔に影響するアビリティ\nスキル、装備アイテムなどの影響は受けない",
    "details": "",
    "recordedLevels": [],
    "formulaStatus": "external_model",
    "source_offset": 4473074,
    "source_sha256": "f4cd11f8ce16de8ffa16efcd1249ebf327d687b16aac94f0a0e32fbd4c2d5a0d",
    "sourceEvidence": "docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json",
    "notes": [
      "公開計算機の表示ステータスモデルで計算します。"
    ]
  },
  {
    "id": 907017,
    "name": "邪神の呪詛",
    "category": "skill",
    "scope": "player",
    "description": "邪神の呪いにより\n敵を攻撃する使い魔と\n付加効果が得られる。\n※再使用間隔15分\nプレイヤーと使い魔の攻撃HIT数をスタックし\nスタック数に応じてATK/MATが加算される\n（ステータス表示には反映されない）\nスタック数は時間の経過で徐々に減少する\n敵をスキルで攻撃した際に追撃を行い\n敵の通常攻撃を回避した際に反撃を行う\nLUK上昇\n状態異常解除/防止（呪い含む）\n \n・使い魔\n召喚されるとプレイヤーが攻撃した敵か\nプレイヤーを攻撃している敵を攻撃する\n（敵を倒すことはできず、対象のHPが1に\nなった時点で対象を切り替えるか、\n対象がいない場合攻撃を中断する）\n \n・スキル効果時間\n各職業のレベル合計値が高いほど長く持続\n \n・スキル再使用時間\n15分固定、再使用間隔に影響するアビリティ\nスキル、装備アイテムなどの影響は受けない",
    "details": "",
    "recordedLevels": [],
    "formulaStatus": "external_model",
    "source_offset": 4521042,
    "source_sha256": "78b0b195da74586ea07e767b0f2028eacad900c689f31db95dd259fa0f44d286",
    "sourceEvidence": "docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json",
    "notes": [
      "公開計算機の表示ステータスモデルで計算します。"
    ]
  },
  {
    "id": 907018,
    "name": "祝福の蒼盾",
    "category": "skill",
    "scope": "player",
    "description": "精霊の加護により\n敵弱体化、味方強化と\n付加効果が得られる。\n※再使用間隔15分\n・付加効果\nVIT上昇\n \n敵にダメージを与えた際\nATK/MATを一時的に減少させる\n \n敵に攻撃された回数をスタックし\nスタック数に応じてマップ内モンスターの\nDEF/MDFを減少させ、マップ内\nプレイヤーのDEF/MDFを上昇させる\n（ステータス表示には反映されない）\n（祝福の蒼盾が複数発動している場合\n効果の高い方が優先される）\n \n使用した回復アイテムの効果が3倍になる\n（倍加効果は上昇値の高い方が優先される）\n \n自身がHP/SPを回復した場合\n一定範囲内にいるプレイヤーも\n回復効果の50％分回復する\n（元々範囲回復のもの\n他者の祝福の蒼盾による回復効果\n回復量が表示されないものは対象外）\n \n状態異常解除/防止 (呪い含む)\n \n・スキル効果時間\n各職業のレベル合計値が高いほど長く持続\n \n・スキル再使用間隔\n15分固定、再使用間隔に影響するアビリティ\nスキル、装備アイテムなどの影響は受けない",
    "details": "",
    "recordedLevels": [],
    "formulaStatus": "external_model",
    "source_offset": 4524040,
    "source_sha256": "c59eef3140cbf65f53fc83b37593c14108fb5129d1a4a912b0fb94e89ed0036f",
    "sourceEvidence": "docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json",
    "notes": [
      "公開計算機の表示ステータスモデルで計算します。"
    ]
  },
  {
    "id": 907019,
    "name": "妖精王の祝福（物理）",
    "category": "skill",
    "scope": "player",
    "description": "妖精王の祝福により\n自身の戦闘力向上と\n付加効果が得られる。\n※再使用間隔15分\n・付加効果\nPOW/ATK上昇\n \n敵からダメージを受けた際\n一定確率で回避して無効化する\n（無効化が発動したのち10秒間は\n再発動しない）\n \n状態異常解除/防止（呪い含む）\n \n・ゾーン\n自身を中心にゾーンを生成し\n内側にいる敵に、\n2秒ごとにダメージを与える\nさらにDEF/MDFをダウンさせ\nスロウとスキル封印の効果を与える\n（ゾーンを複数発動している場合\nダメージのみ重複する）\n \n・スキル効果時間\n各職業のレベル合計値が高いほど長く持続\n \n・スキル再使用間隔\n15分固定、再使用間隔に影響するアビリティ\nスキル、装備アイテムなどの影響は受けない",
    "details": "",
    "recordedLevels": [],
    "formulaStatus": "external_model",
    "source_offset": 4527038,
    "source_sha256": "836e482c737af627b749073fb35f6c51fde0530fa0ee8fa9f2d276b477adacc1",
    "sourceEvidence": "docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json",
    "notes": [
      "公開計算機の表示ステータスモデルで計算します。"
    ]
  },
  {
    "id": 907020,
    "name": "妖精王の祝福（魔法）",
    "category": "skill",
    "scope": "player",
    "description": "妖精王の祝福により\n自身の魔力向上と\n付加効果が得られる。\n※再使用間隔15分\n・付加効果\nINT/MAT上昇\n \n敵からダメージを受けた際\n一定確率で回避して無効化する\n（無効化が発動したのち10秒間は\n再発動しない）\n \n状態異常解除/防止（呪い含む）\n \n・ゾーン\n自身を中心にゾーンを生成し\n内側にいる敵に、\n2秒ごとにダメージを与える\nさらにDEF/MDFをダウンさせ\nスロウとスキル封印の効果を与える\n（ゾーンを複数発動している場合\nダメージのみ重複する）\n \n・スキル効果時間\n各職業のレベル合計値が高いほど長く持続\n \n・スキル再使用間隔\n15分固定、再使用間隔に影響するアビリティ\nスキル、装備アイテムなどの影響は受けない",
    "details": "",
    "recordedLevels": [],
    "formulaStatus": "external_model",
    "source_offset": 4530036,
    "source_sha256": "764c3031696fba45d6e8f2407ea3d00dc917306f79647f1fd2fad8d2fa760ca8",
    "sourceEvidence": "docs/verification/evidence/boosts-20261106/calculator-skill-original-match.json",
    "notes": [
      "公開計算機の表示ステータスモデルで計算します。"
    ]
  }
];
  return {describe, extraSkills, source};
});
