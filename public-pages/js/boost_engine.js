/*
 * Ordered boost arithmetic adapted from wagowa5/chocoCalculator, Form1.cs
 * commit 02b7dfab5213b8baf41ae229536c5d34848d4922 (third-party model).
 * This is not a claim of verified current game-server arithmetic.
 *
 * MIT License
 * Copyright (c) 2021-2023 wagowa5
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.ChocBoostEngine = api;
})(typeof globalThis === 'object' ? globalThis : this, function () {
  'use strict';
  const BASIC = ['pow', 'int', 'vit', 'spd', 'luk'];
  const COMBAT = ['atk', 'def', 'mat', 'mdf'];
  const STATS = [...BASIC, ...COMBAT, 'hp', 'sp'];
  const TRANSFERS = {
    canA: ['pow', 'int', 10], canB: ['int', 'vit', 10],
    powSeal: ['pow', 'int', 15], intSeal: ['int', 'pow', 15],
    vitSeal: ['vit', 'spd', 15], spdSeal: ['spd', 'luk', 15],
    lukSeal: ['luk', 'vit', 15]
  };
  const SPECIALS = ['wing', 'curse', 'shield', 'fairyPhysical', 'fairyMagic'];
  const GROUPS = [...BASIC.map(k => `vitamin:${k}`), 'vitamin:all',
    ...COMBAT.map(k => `liquid:${k}`), 'scroll', 'transfer', 'special', 'scraper'];
  const zero = () => Object.fromEntries(STATS.map(k => [k, 0]));
  const copy = x => JSON.parse(JSON.stringify(x));
  // C# integer casts have no negative zero (JS Math.trunc does).
  const trunc = n => {const value = Math.trunc(n); return Object.is(value, -0) ? 0 : value;};
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const difference = (after, before) => Object.fromEntries(STATS.map(k => [k, after[k] - before[k]]));
  function int32(value) {
    // Reject blanks/null/objects instead of silently treating missing input as 0.
    if (!['number', 'string'].includes(typeof value) || String(value).trim() === '') return null;
    const n = Number(value);
    return Number.isInteger(n) && n >= -2147483648 && n <= 2147483647 ? n : null;
  }
  function normalizeBaseline(value) {
    const errors = [];
    const read = (v, name) => {
      const n = int32(v);
      if (n === null) errors.push(`${name} に整数の基準値が必要です。`);
      return n === null ? 0 : n;
    };
    const baseline = {level: read(value?.level, 'Lv'), base: {}, input: {}, card: {}};
    for (const k of BASIC) {
      baseline.base[k] = read(value?.base?.[k], `素の ${k.toUpperCase()}`);
      baseline.card[k] = read(value?.card?.[k] === undefined ? 0 : value.card[k], `カード ${k.toUpperCase()}`);
    }
    for (const k of STATS) baseline.input[k] = read(value?.input?.[k], k.toUpperCase());
    return {baseline, errors};
  }
  function initialState(baseline) {
    return {baseline, vitamin: zero(), allVitamin: zero(), scroll: zero(),
      transfer: zero(), special: zero(), liquid: zero(), scraper: zero()};
  }
  function totals(state) {
    const {input, card} = state.baseline;
    const result = zero();
    for (const k of BASIC) result[k] = input[k] + card[k] + state.vitamin[k]
      + state.allVitamin[k] + state.scroll[k] + state.transfer[k] + state.special[k] + state.scraper[k];
    for (const k of ['hp', 'sp']) result[k] = input[k] + state.scroll[k] + state.special[k];
    const sources = {atk: ['pow', 3], def: ['vit', 2], mat: ['int', 2], mdf: ['int', 15]};
    for (const k of COMBAT) {
      const [basic, coefficient] = sources[k];
      result[k] = input[k] + state.scroll[k] + state.special[k] + state.liquid[k]
        + (result[basic] - input[basic]) * coefficient;
    }
    return result;
  }
  function groupFor(effect) {
    if (!effect || typeof effect !== 'object') return null;
    if (effect.type === 'liquid' && COMBAT.includes(effect.stat)) return `liquid:${effect.stat}`;
    if (effect.type === 'vitamin' && [...BASIC, 'all'].includes(effect.stat)) return `vitamin:${effect.stat}`;
    if (effect.type === 'scroll' && STATS.includes(effect.stat) && int32(effect.amount) !== null) return 'scroll';
    if (effect.type === 'transfer' && own(TRANSFERS, effect.variant)) return 'transfer';
    if (effect.type === 'special' && SPECIALS.includes(effect.variant)) return 'special';
    if (effect.type === 'scraper' && effect.subCount === 8) return 'scraper';
    return null;
  }
  function groupsToRemove(group) {
    if (group === 'all') return GROUPS;
    if (group === 'liquids') return GROUPS.filter(x => x.startsWith('liquid:'));
    if (group === 'vitamins') return GROUPS.filter(x => x.startsWith('vitamin:'));
    return GROUPS.includes(group) ? [group] : [];
  }
  function clearGroup(state, group) {
    if (group.startsWith('liquid:')) state.liquid[group.slice(7)] = 0;
    else if (group === 'vitamin:all') state.allVitamin = zero();
    else if (group.startsWith('vitamin:')) state.vitamin[group.slice(8)] = 0;
    else state[group] = zero();
  }
  function capturedGroup(state, group) {
    if (group.startsWith('liquid:')) return {...zero(), [group.slice(7)]: state.liquid[group.slice(7)]};
    if (group === 'vitamin:all') return {...state.allVitamin};
    if (group.startsWith('vitamin:')) return {...zero(), [group.slice(8)]: state.vitamin[group.slice(8)]};
    return {...state[group]};
  }
  function apply(state, effect, group) {
    const {input, base, level} = state.baseline;
    if (effect.type === 'liquid') {
      const current = totals(state);
      const stat = effect.stat;
      const primary = {atk: 'pow', def: 'vit', mat: 'int', mdf: 'int'}[stat];
      const coefficient = {atk: 3, def: 2, mat: 2, mdf: 15}[stat];
      const reference = stat === 'mdf' ? Math.max(current.int, current.vit) : current[primary];
      const magnified = input[stat] + state.scroll[stat] - input[primary] * coefficient + reference * 2;
      // Preserve C# operation order: divide the multiplier before multiplication.
      state.liquid[stat] = trunc(magnified * ((reference + level - 100) / 100));
    } else if (effect.type === 'vitamin') {
      for (const k of effect.stat === 'all' ? BASIC : [effect.stat]) {
        const amount = trunc(base[k] * (effect.stat === 'all' ? 0.1 : 0.2));
        state[effect.stat === 'all' ? 'allVitamin' : 'vitamin'][k] = amount === 0 ? 1 : amount;
      }
    } else if (effect.type === 'scroll') {
      state.scroll = zero(); state.scroll[effect.stat] = int32(effect.amount);
    } else if (effect.type === 'transfer') {
      const [up, down, amount] = TRANSFERS[effect.variant];
      state.transfer = zero(); state.transfer[up] = amount; state.transfer[down] = -amount;
    } else if (effect.type === 'scraper') {
      state.scraper.pow = 9;
    } else if (effect.type === 'special') {
      clearGroup(state, group);
      const current = totals(state), special = state.special, scroll = state.scroll;
      if (effect.variant === 'wing') {
        for (const k of BASIC) special[k] = trunc(current[k] * 0.2);
        special.hp = current.hp * 4; special.sp = current.sp * 4;
        special.atk = trunc((input.atk - input.pow + scroll.atk
          + (current.pow - input.pow + special.pow) * 2) * 0.2);
        special.def = trunc((input.def + scroll.def
          + (current.vit - input.vit + special.vit) * 2) * 0.2);
        special.mat = trunc((input.mat + scroll.mat
          + (current.int - input.int + special.int) * 2) * 0.2);
        special.mdf = trunc((input.mdf - input.int * 15 + scroll.mdf
          + Math.max(current.int + special.int, current.vit + special.vit) * 2) * 0.2);
      } else if (effect.variant === 'curse') special.luk = trunc(current.luk * 0.3);
      else if (effect.variant === 'shield') special.vit = trunc(current.vit * 0.3);
      else if (effect.variant === 'fairyPhysical') {
        special.pow = trunc(current.pow * 0.3);
        special.atk = trunc((input.atk - input.pow + scroll.atk
          + (current.pow - input.pow + special.pow) * 2) * 0.3);
      } else if (effect.variant === 'fairyMagic') {
        special.int = trunc(current.int * 0.3);
        special.mat = trunc((input.mat + scroll.mat
          + (current.int - input.int + special.int) * 2) * 0.3);
      }
    }
  }
  /**
   * Replay effects in order. Per-action input and finalBaseline are complete
   * baselines, not patches. Replacing input never changes captured effect amounts.
   * complete refers only to this model's coverage; it is not official validation.
   * knownStats omits unknown effects and must be labelled a partial reference.
   */
  function evaluate(initialBaseline, actions = [], finalBaseline) {
    const initial = normalizeBaseline(initialBaseline);
    const state = initialState(initial.baseline), steps = [], unknowns = [], warnings = [];
    const active = new Map();
    const uncertain = (index, reason) => unknowns.push({index, reason});
    initial.errors.forEach(reason => uncertain(-1, reason));
    if (!Array.isArray(actions)) {
      uncertain(-1, '使用手順の形式が不正です。'); actions = [];
    }
    for (let index = 0; index < actions.length; index++) {
      const action = actions[index] || {};
      if (action.input !== undefined) {
        const normalized = normalizeBaseline(action.input);
        state.baseline = normalized.baseline;
        normalized.errors.forEach(reason => uncertain(index, reason));
      }
      const effect = action.effect || {type: 'unknown'};
      const before = totals(state), supportedGroup = groupFor(effect);
      // Even an unmodelled amount can have a known overwrite family. Remove
      // the old group's known magnitude; do not display that obsolete amount
      // as part of the partial result after the replacement was used.
      const group = supportedGroup || (effect.type === 'unknown' && GROUPS.includes(effect.group) ? effect.group : null);
      const step = {index, effect: copy(effect), group, before, after: null, delta: null,
        captured: null, reference: copy(state.baseline), status: 'unknown',
        replaces: null, replacedBy: null, active: false, reason: null};
      const replaceActive = () => {
        if (active.has(group)) {
          step.replaces = active.get(group);
          steps[step.replaces].active = false; steps[step.replaces].replacedBy = index;
        }
        active.set(group, index); step.active = true;
      };
      if (effect.type === 'input') step.status = 'input';
      else if (effect.type === 'remove' && groupsToRemove(effect.group).length) {
        step.group = effect.group; step.status = 'removed'; step.removes = [];
        for (const target of groupsToRemove(effect.group)) {
          clearGroup(state, target);
          if (active.has(target)) {
            const previous = active.get(target);
            steps[previous].active = false; steps[previous].replacedBy = index;
            step.removes.push(previous); active.delete(target);
          }
        }
      } else if (supportedGroup) {
        // A failed arithmetic range check must not commit a partial replacement.
        const saved = copy(state);
        apply(state, effect, group);
        if (Object.values(totals(state)).some(n => int32(n) === null)
            || Object.values(capturedGroup(state, group)).some(n => int32(n) === null)) {
          Object.assign(state, saved);
          clearGroup(state, group); replaceActive();
          step.reason = '計算結果が対応する整数範囲を超えました。';
          uncertain(index, step.reason);
        } else {
          step.status = 'applied'; step.active = true; step.captured = capturedGroup(state, group);
          replaceActive();
          if (['liquid', 'special'].includes(effect.type) && Object.values(step.captured).some(n => n < 0))
            warnings.push('使用前の基準値により、リキッド・特殊効果の保存増加量が負値になっています。公開計算機の式をそのまま適用した参考値です。基準の能力値・戦闘値を確認してください。');
          if (effect.type === 'scraper') warnings.push('ブラッドスクレイパーはサブ8点時のPOW+9のみを計算します。HP/SP消費等は含みません。');
          if (effect.type === 'transfer') warnings.push('缶・シールは公開計算機の固定増減モデルです。低能力時の下限処理は未確認です。');
          if (effect.type === 'special') warnings.push('特殊効果は表示能力の計算です。表示外の効果・持続時間・スタック等は含みません。');
        }
      } else {
        if (group) {clearGroup(state, group); replaceActive();}
        step.reason = typeof effect.reason === 'string' ? effect.reason : 'この効果または条件の計算には未対応です。';
        uncertain(index, step.reason);
      }
      step.partial = unknowns.length > 0;
      step.after = totals(state); step.delta = difference(step.after, before); steps.push(step);
    }
    if (finalBaseline !== undefined) {
      const normalized = normalizeBaseline(finalBaseline);
      state.baseline = normalized.baseline;
      normalized.errors.forEach(reason => uncertain(actions.length, reason));
    }
    const knownStats = totals(state);
    if (Object.values(knownStats).some(n => int32(n) === null)) uncertain(actions.length, '最終能力値が対応する整数範囲を超えました。');
    if (Object.values(knownStats).some(n => n < 0)) warnings.push('公開計算機の式では負値になる入力です。本家の下限処理は未確認です。');
    const complete = unknowns.length === 0;
    return {model: 'chocoCalculator-02b7dfab', complete, finalStats: complete ? {...knownStats} : null,
      knownStats, steps, state: copy(state), unknowns, warnings: [...new Set(warnings)]};
  }
  function applyCaptured(baseline,captured={}) {
    const normalized=normalizeBaseline(baseline),errors=[...normalized.errors];
    const state=initialState(normalized.baseline);
    for(const [field,keys] of [['liquid',COMBAT],['special',STATS]])for(const k of keys){
      const n=int32(captured[field]?.[k]??0);
      if(n===null)errors.push(`保存された ${field}.${k} が整数ではありません。`);
      else state[field][k]=n;
    }
    const values=totals(state);
    if(Object.values(values).some(n=>int32(n)===null))errors.push('保存効果の合成が整数範囲を超えました。');
    return {complete:errors.length===0,errors,finalStats:errors.length?null:values};
  }
  return Object.freeze({evaluate, applyCaptured, normalizeBaseline, groupFor, stats: Object.freeze(STATS),
    groups: Object.freeze(GROUPS), sourceCommit: '02b7dfab5213b8baf41ae229536c5d34848d4922'});
});
