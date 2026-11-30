/* Original rules and source addresses: data/slate_catalog.json. */
(() => {
  'use strict';
  const catalog = window.CHOC_SLATE_CATALOG;
  if (!catalog) return;
  const boards = new Map(catalog.boards.map(b => [b.id, b]));
  const gems = new Map(catalog.gems.map(g => [g.id, g]));
  const shapes = ['', '○', '△', '□', '☆'];
  const shapeImages = ['', 'circle', 'triangle', 'square', 'star'];
  const colors = ['', 'white', 'yellow', 'pink'];
  const colorNames = ['', '白', '黄', '桃'];
  const imageRoot = 'assets/images/ui/slate/';
  const specs = {};
  const spec = (id, key, label, group = 'player', divisor = 1, unit = '') => {
    specs[id] = {key, label, group, divisor, unit};
  };
  for (const [id, key, label] of [[18,'pow','POW'],[19,'int','INT'],[20,'spd','SPD'],[21,'vit','VIT'],[22,'luk','LUK'],[24,'mov','MOV'],[25,'hp','HP'],[26,'mp','SP'],[27,'atk','ATK'],[28,'def','DEF'],[42,'mat','MAT'],[43,'mdf','MDF']]) spec(id,key,label);
  spec(33,'hpr','HP自動回復','player',10,'%');
  spec(34,'spr','SP自動回復','player',10,'%');
  spec(36,'spReduction','スキルSP消費量軽減','special',10,'%');
  for (const [i, name] of ['火','木','光','水','闇'].entries()) {
    spec(318+i,`damage${i}`,`${name}属性へのダメージ率`,'special',1,'%');
    spec(323+i,`resist${i}`,`${name}属性への耐性率`,'special',1,'%');
  }
  spec(70,'naosu','ナオース対象の状態異常無効','special',10,'%');
  for (const [i, name] of ['POWDOWN','INTDOWN','VITDOWN','SPDDOWN','LUKDOWN','SKILLTABOO'].entries()) spec(340+i,`guard${i}`,`${name}無効`,'special',10,'%');
  for (const [id,key,label] of [[48,'pow','POW'],[49,'int','INT'],[50,'spd','SPD'],[51,'vit','VIT'],[52,'luk','LUK'],[54,'hp','HP'],[55,'mp','SP'],[58,'stamina','スタミナ消費']]) spec(id,key,`召喚ペット ${label}`,'pet',1000,'倍');
  for (const [i,label] of ['ATK','DEF','MAT','MDF'].entries()) spec(328+i,label.toLowerCase(),`召喚ペット ${label}`,'pet');
  spec(402,'blessing','連結した希石の効果','blessing',1,'%');
  if (catalog.gems.some(g => !specs[g.ability])) throw new Error('Unhandled slate ability');

  function compatible(slot, gem) {
    return !!slot && !!gem && slot.shape === gem.shape && gem.rarity <= slot.rarity;
  }
  function normalize(value) {
    const board = boards.get(Number(value?.boardId));
    const result = {boardId: board?.id || null, gems: {}};
    if (board) for (const slot of board.slots) {
      const gem = gems.get(Number(value?.gems?.[slot.position]));
      if (compatible(slot, gem)) result.gems[slot.position] = gem.id;
    }
    return result;
  }
  function calculate(value, level = 99) {
    const state = normalize(value);
    const board = boards.get(state.boardId);
    const totals = {}, rows = [], player = {}, special = {}, pet = {};
    if (board && level >= board.level) for (const slot of board.slots) {
      const gem = gems.get(state.gems[slot.position]);
      if (!gem || level < gem.level || gem.ability === 402) continue;
      const boost = slot.links.reduce((sum, pos) => {
        const linked = gems.get(state.gems[pos]);
        return sum + (linked?.ability === 402 && level >= linked.level ? linked.value : 0);
      }, 0);
      const effective = gem.value + (boost > 0 ? Math.trunc((gem.value * boost + 99) / 100) : 0);
      totals[gem.ability] = (totals[gem.ability] || 0) + effective;
      rows.push({position: slot.position, gemId: gem.id, ability: gem.ability, base: gem.value, boost, effective});
    }
    const effects = Object.entries(totals).map(([id, raw]) => {
      const definition = specs[id];
      const rateNeedsVerification = definition.group === 'pet' && definition.unit === '倍';
      const value = rateNeedsVerification ? null : raw / definition.divisor;
      // Raw ability sums are proven. Do not present the server's untraced pet
      // rate-composition rule as a calculated final multiplier.
      if (!rateNeedsVerification) ({player, special, pet})[definition.group][definition.key] = value;
      return {ability: Number(id), ...definition, raw, value, rateNeedsVerification};
    });
    return {state, totals, rows, effects, player, special, pet, active: !!board && level >= board.level};
  }
  function format(effect) {
    const n = Number(effect.value.toFixed(3));
    return `${effect.unit === '倍' ? '×' : '+'}${n}${effect.unit === '倍' ? '' : effect.unit}`;
  }
  let selectedPosition = null;
  const el = id => document.getElementById(id);
  const app = () => window.chocottoApp;
  const getState = () => normalize(app()?.state.slate);
  function commit(value) {
    if (!app()) return;
    app().state.slate = normalize(value);
    app().saveState();
    app().renderSimulator();
    render();
  }
  function render() {
    if (!el('slateBoardList') || !app()) return;
    const state = getState(), board = boards.get(state.boardId);
    const result = calculate(state, app().state.charLevel);
    el('slateBoardList').value = String(state.boardId || '');
    el('slateBoardDescription').textContent = board ? `${board.slots.length}枠 · Lv.${board.level}〜` : '石板を選んで、枠に希石を装着してください。';
    if (!board?.slots.some(s => s.position === selectedPosition)) selectedPosition = board?.slots[0]?.position ?? null;
    const grid = el('slateGrid'); grid.replaceChildren();
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 500 500'); svg.setAttribute('class','slate-links'); svg.setAttribute('aria-hidden','true');
    const edges = new Set();
    for (const slot of board?.slots || []) for (const pos of slot.links) {
      const key = [slot.position,pos].sort((a,b)=>a-b).join('-');
      if (edges.has(key)) continue;
      edges.add(key);
      const line = document.createElementNS(svg.namespaceURI,'line');
      for (const [suffix,position] of [['1',slot.position],['2',pos]]) {
        line.setAttribute(`x${suffix}`, ((position-1)%5)*100+50);
        line.setAttribute(`y${suffix}`, Math.floor((position-1)/5)*100+50);
      }
      svg.append(line);
    }
    grid.append(svg);
    for (let position = 1; position <= 25; position++) {
      const slot = board?.slots.find(s => s.position === position);
      if (!slot) { const blank = document.createElement('span'); blank.className='slate-cell-empty'; grid.append(blank); continue; }
      const gem = gems.get(state.gems[position]);
      const button = document.createElement('button'); button.type='button'; button.className='slate-cell';
      button.dataset.position=position; button.setAttribute('aria-pressed', String(position===selectedPosition));
      button.setAttribute('aria-label', `枠${position} ${shapes[slot.shape]} ${colorNames[slot.rarity]} ${gem?.name || '空き'}`);
      button.title=`${gem?.name || '空き枠'} · ${shapes[slot.shape]} · レア度${slot.rarity}以下`;
      button.style.backgroundImage=`url('${imageRoot}frame_${colors[slot.rarity]}.png')`;
      const img = document.createElement('img'); img.src=imageRoot+(gem?.sprite || shapeImages[slot.shape]+'_grey.png'); img.alt='';
      button.append(img);
      if(gem) { const badge=document.createElement('span'); badge.className='slate-gem-mark'; badge.textContent=`+${gem.rarity}`;button.append(badge);button.classList.add('occupied'); }
      button.addEventListener('click',()=>{selectedPosition=position;render();}); grid.append(button);
    }
    const slot = board?.slots.find(s => s.position === selectedPosition);
    el('slateSlotLabel').textContent = slot ? `枠${selectedPosition} · ${shapes[slot.shape]} · ${colorNames[slot.rarity]}（レア度${slot.rarity}以下）` : '装着する枠を選択';
    const select=el('slateGemList'), old=select.value;
    select.replaceChildren(new Option('希石を選択',''));
    for(const gem of catalog.gems.filter(g=>compatible(slot,g))) select.add(new Option(gem.name,String(gem.id)));
    select.value=String(state.gems[selectedPosition] || old || '');
    if(select.selectedIndex<0)select.value='';
    select.disabled=!slot;
    el('slateRemoveGem').disabled=!state.gems[selectedPosition];
    el('slateClearGems').disabled=!Object.keys(state.gems).length;
    el('slateLevelNotice').textContent=board&&!result.active ? `この石板はLv.${board.level}から有効です。` : '';
    updatePreview();
    const list=el('slateEffects');list.replaceChildren();
    if (!result.effects.length) list.textContent='希石を装着すると効果が表示されます。';
    for(const effect of result.effects) {
      const row=document.createElement('div'),label=document.createElement('span'),value=document.createElement('strong');
      label.textContent=effect.label; value.textContent=effect.rateNeedsVerification ? '装着済み' : format(effect);row.append(label,value);list.append(row);
    }
    el('slateCompositionNotice').textContent = app().state.slateCompositionNeedsVerification
      ? '装備の割合補正と石板を併用中：合計値は参考計算です（合成順序未確認）。' : '';
    el('slateAppliedSummary').textContent=result.effects.length ? `石板：${result.effects.filter(e=>e.group==='player').map(e=>`${e.label} ${format(e)}`).join(' / ') || '特殊効果あり'}` : '';
    el('slatePetNotice').textContent = result.effects.some(e=>e.rateNeedsVerification) ? '召喚ペットの割合補正：希石の装着内容を下に表示しています。重複・祝福時の最終倍率は未確認です。' : '';
    const details=el('slateEquippedList');details.replaceChildren();
    for(const s of board?.slots || []) {
      const g=gems.get(state.gems[s.position]);if(!g)continue;
      const row=document.createElement('li');const calc=result.rows.find(r=>r.position===s.position);
      row.textContent=`${shapes[s.shape]} 枠${s.position}：${g.name}${calc?.boost ? `（祝福 +${calc.boost}%）` : ''}`;
      if (specs[g.ability].group === 'pet') {
        const description=document.createElement('small');description.textContent=g.description.split('\n石板の')[0];row.append(document.createElement('br'),description);
      }
      details.append(row);
    }
  }
  function updatePreview() {
    const gem=gems.get(Number(el('slateGemList').value));
    el('slateGemDescription').textContent=gem?.description.split('\n石板の')[0] || '枠と希石を選び「装着する」を押してください。';
    el('slateEquipGem').disabled=!gem || app().state.charLevel<gem.level;
  }
  function init() {
    const select=el('slateBoardList'); if(!select)return;
    select.add(new Option('石板なし',''));
    for(const board of catalog.boards)select.add(new Option(board.name,String(board.id)));
    select.addEventListener('change',()=>{selectedPosition=null;commit({boardId:Number(select.value),gems:{}});});
    el('slateGemList').addEventListener('change',updatePreview);
    el('slateEquipGem').addEventListener('click',()=>{
      const state=getState(), slot=boards.get(state.boardId)?.slots.find(s=>s.position===selectedPosition),gem=gems.get(Number(el('slateGemList').value));
      if(!compatible(slot,gem) || app().state.charLevel<gem.level)return;
      state.gems[selectedPosition]=gem.id;commit(state);
    });
    el('slateRemoveGem').addEventListener('click',()=>{const state=getState();delete state.gems[selectedPosition];commit(state);});
    el('slateClearGems').addEventListener('click',()=>commit({boardId:getState().boardId,gems:{}}));
    render();
  }
  window.ChocSlate = {normalize, compatible, calculate, specs, boards, gems, render};
  document.addEventListener('DOMContentLoaded',init);
})();
