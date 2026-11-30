/* Ordered boost replay with saved use-time inputs and explicit effect removal. */
(() => {
  'use strict';
  const slots=['weapon','head','back','neck','arms','shield','clothes','boots'];
  const stats=['pow','int','spd','vit','luk'], allStats=[...stats,'hp','sp','atk','def','mat','mdf'];
  const items=new Map((window.CHOC_BOOST_CATALOG?.items || []).map(x=>[x.id,x]));
  const skills=new Map([...(window.CHOC_BOOST_SKILLS?.skills || []),...(window.ChocBoostRules?.extraSkills || [])].map(x=>[x.id,x]));
  const aliases=window.CHOC_BOOST_CATALOG?.aliases || {};
  const app=()=>window.chocottoApp, state=()=>app()?.state || window.__CHOCOTTO_APP_STATE__;
  const el=id=>document.getElementById(id), clone=x=>JSON.parse(JSON.stringify(x));
  const canonicalId=(kind,id)=>kind==='item'?Number(aliases[id] || id):Number(id);
  const entry=step=>(step.kind==='skill'?skills:items).get(canonicalId(step.kind,step.id));
  const integer=(n,fallback,min,max)=>n!==null && n!=='' && Number.isFinite(Number(n))?Math.max(min,Math.min(max,Math.trunc(Number(n)))):fallback;
  const validGroup=g=>/^(special|scroll|transfer|scraper|liquids|vitamins|all|liquid:(atk|def|mat|mdf)|vitamin:(pow|int|spd|vit|luk|all))$/.test(g);
  const groupName=g=>({special:'特殊効果',scroll:'巻物',transfer:'缶・シール',scraper:'ブラッドスクレイパー',all:'全効果'}[g] || g.replace('liquid:','リキッド ').replace('vitamin:','ビタ ').toUpperCase());
  function normalizeBaseline(value) {
    if (!value || typeof value!=='object') return null;
    const read=(v,min=-2147483648,max=2147483647)=>['number','string'].includes(typeof v) && String(v).trim()!=='' && Number.isInteger(Number(v)) && Number(v)>=min && Number(v)<=max?Number(v):null;
    const out={level:read(value.level,1,99),base:{},input:{},card:{}};
    for (const [group,keys] of [['base',stats],['input',allStats],['card',stats]])
      for (const k of keys) out[group][k]=read(value[group]?.[k] ?? (group==='card'?0:null));
    return out.level && ['base','input','card'].every(g=>Object.values(out[g]).every(x=>x!==null))?out:null;
  }
  function normalizeSettings(value) {
    const manual=normalizeBaseline(value?.manual);
    return {mode:value?.mode==='manual' && manual?'manual':'equipment',manual,excludeUnverifiedSets:value?.excludeUnverifiedSets===true};
  }
  function normalizeContext(value) {
    if (!value || typeof value!=='object' || Array.isArray(value)) return null;
    const result={job:{id:integer(value.job?.id,1,1,10000),name:String(value.job?.name || '').slice(0,80),rank:integer(value.job?.rank,0,0,4)},
      charLevel:integer(value.charLevel,99,1,99),charGender:value.charGender==='♀'?'♀':'♂',
      charStats:Object.fromEntries(stats.map(k=>[k,integer(value.charStats?.[k],1,0,100000)])),
      equips:{},subEquip:{},reinforce:{},subReinforce:{},specialCore:{},avatarEquip:{},
      setCatalogVersion:window.CHOCOTTO_SET_CATALOG?.syncId || null,
      slate:window.ChocSlate?.normalize(value.slate) || {boardId:null,gems:{}},
      boostSettings:normalizeSettings(value.boostSettings),boostBaseline:normalizeBaseline(value.boostBaseline)};
    for (const slot of slots) {
      result.equips[slot]=integer(value.equips?.[slot],0,0,100000000) || null;
      result.subEquip[slot]=integer(value.subEquip?.[slot],0,0,100000000) || null;
      result.reinforce[slot]=integer(value.reinforce?.[slot],0,0,20);
      result.subReinforce[slot]=integer(value.subReinforce?.[slot],0,0,20);
      const core=value.specialCore?.[slot];
      if (typeof core==='string' || (core && typeof core==='object' && !Array.isArray(core))) result.specialCore[slot]=clone(core);
    }
    let obsoleteAvatar=false;
    for (const [key,id] of Object.entries(value.avatarEquip || {}).slice(0,30)) {
      if (typeof id!=='string' || ['__proto__','constructor','prototype'].includes(key)) continue;
      const options=window.CHOC_AVATAR_PARTS_DATA?.[key];
      if (!window.CHOC_AVATAR_CATALOG_META || options?.some(option=>option.id===id)) result.avatarEquip[key]=id.slice(0,160);
      else if (!id.endsWith('_none')) obsoleteAvatar=true;
    }
    if (window.ChocAvatarCatalog) {
      const legal=window.ChocAvatarCatalog.normalize(result.avatarEquip,result.charGender);
      if (Object.entries(result.avatarEquip).some(([part,id])=>!id.endsWith('_none') && legal[part]!==id)) obsoleteAvatar=true;
      result.avatarEquip=legal;
    }
    // An old aggregate can contain unsupported, synthetic avatar bonuses.
    // Recalculate equipment snapshots; preserve explicitly entered manual values.
    if (obsoleteAvatar && result.boostSettings.mode!=='manual') result.boostBaseline=null;
    // Recompute saved equipment inputs after replacing the old unsupported set
    // bonuses. Use-time gear is retained; explicitly entered manual values stay.
    if (result.setCatalogVersion && value.setCatalogVersion!==result.setCatalogVersion
        && result.boostSettings.mode!=='manual') result.boostBaseline=null;
    if (obsoleteAvatar || value.avatarCatalogMigrated) {
      result.avatarCatalogMigrated=true;
      if (obsoleteAvatar) window.ChocAvatarCatalog?.noteMigration();
    }
    return result;
  }
  function baselineFor(context) {
    if (!context) return null;
    if (context.boostBaseline) return normalizeBaseline(context.boostBaseline);
    const settings=normalizeSettings(context.boostSettings);
    return settings.mode==='manual'?settings.manual:normalizeBaseline(app()?.getBoostBaseline(context));
  }
  function capture(s) {
    const c=normalizeContext({...s,boostBaseline:null,equips:Object.fromEntries(slots.map(k=>[k,s.currentEquip[k]?.id || null])),
      subEquip:Object.fromEntries(slots.map(k=>[k,s.subEquip[k]?.id || null]))});
    c.boostBaseline=baselineFor(c);return c;
  }
  function restoreCharacter(s,context) {
    const c=normalizeContext(context);if (!c) return;
    s.job=c.job;s.charLevel=c.charLevel;s.charGender=c.charGender;s.charStats=c.charStats;s.avatarEquip=c.avatarEquip;s.boostSettings=c.boostSettings;
    for (const slot of slots) s.subEquip[slot]=s.itemMap.get(c.subEquip[slot]) || null;
    s.subReinforce={...c.subReinforce};
  }
  function normalize(plan) {
    if (!Array.isArray(plan)) return [];
    return plan.slice(0,64).filter(x=>x && (x.kind==='input' || (x.kind==='remove' && validGroup(x.group)) || (['item','skill'].includes(x.kind) && entry(x))))
      .map(x=>x.kind==='remove'?{kind:'remove',group:x.group,context:normalizeContext(x.context)}:x.kind==='input'?{kind:'input',context:normalizeContext(x.context)}:
        {kind:x.kind,id:canonicalId(x.kind,x.id),skillLevel:x.kind==='skill' && entry(x).recordedLevels?.includes(Number(x.skillLevel))?Number(x.skillLevel):null,context:normalizeContext(x.context)});
  }
  function ruleFor(step) {
    if (step.kind==='remove') return {supported:true,group:step.group,effect:{type:'remove',group:step.group},limitations:[]};
    if (step.kind==='input') return {supported:true,effect:{type:'input'},limitations:[]};
    return window.ChocBoostRules.describe(entry(step),step);
  }
  function evaluate(plan,finalContext) {
    const normalized=normalize(plan),current=finalContext || (state() && capture(state())),finalBaseline=baselineFor(current);
    const rules=normalized.map(ruleFor);
    const actions=normalized.map((step,i)=>{
      const baseline=baselineFor(step.context);
      return {input:baseline || undefined,effect:baseline || step.kind==='remove'?rules[i].effect:{type:'unknown',group:rules[i].group,reason:'使用時の能力値が保存されていません。装備を更新してください。'}};
    });
    const result=window.ChocBoostEngine.evaluate(baselineFor(normalized[0]?.context) || finalBaseline,actions,finalBaseline);
    const steps=result.steps.map((effect,i)=>({...normalized[i],...effect,rule:rules[i],effectFamily:rules[i].group || effect.group || entry(normalized[i])?.effectFamily,
      referenceContext:normalized[i].context,value:effect.captured || null}));
    // Last-use-wins metadata also applies to known families of unsupported variants.
    const active=new Map();
    for (const step of steps) {
      if (!['item','skill'].includes(step.kind) || !step.effectFamily || validGroup(step.effectFamily)) continue;
      const old=active.get(step.effectFamily);
      if (old!==undefined) {steps[old].active=false;steps[old].replacedBy=step.index;step.replaces=old;}
      active.set(step.effectFamily,step.index);
    }
    return {...result,steps,baseline:finalBaseline,activeItems:steps.filter(x=>x.kind==='item' && x.active),limitations:[...new Set(rules.flatMap(x=>x.limitations || []))]};
  }
  const refresh=()=>app()?.renderSimulator();
  function commit(plan) {if (!app()) return;state().boostPlan=normalize(plan);app().saveState();refresh();}
  function add(kind,id,skillLevel=null) {
    if (!state() || !entry({kind,id}) || entry({kind,id}).scope==='passive' || state().boostPlan.length>=64) return;
    commit([...state().boostPlan,{kind,id,skillLevel,context:capture(state())}]);
  }
  function addRemoval(group) {
    if (state() && validGroup(group) && state().boostPlan.length<64) commit([...state().boostPlan,{kind:'remove',group,context:capture(state())}]);
  }
  function move(index,delta) {
    const plan=normalize(state()?.boostPlan),target=index+delta;
    if (!Number.isInteger(index) || index<0 || index>=plan.length || ![-1,1].includes(delta) || target<0 || target>=plan.length) return;
    [plan[index],plan[target]]=[plan[target],plan[index]];commit(plan);
    el('boostSteps')?.querySelector(`[data-step="${target}"] button`)?.focus();
  }
  function node(tag,text,className) {
    const n=document.createElement(tag);if (text!==undefined) n.textContent=text;if (className) n.className=className;return n;
  }
  function button(text,label,fn,disabled=false) {
    const b=node('button',text);b.type='button';b.setAttribute('aria-label',label);b.disabled=disabled;b.addEventListener('click',fn);return b;
  }
  function describeChoice() {
    const kind=el('boostCategory').value==='skill'?'skill':'item',selected=entry({kind,id:el('boostChoice').value});
    el('boostDescription').replaceChildren();el('boostSkillLevelLabel').hidden=kind!=='skill' || !selected?.recordedLevels?.length;
    const previousLevel=el('boostSkillLevel').value;
    el('boostSkillLevel').replaceChildren(new Option('未指定',''),...(selected?.recordedLevels || []).map(lv=>new Option(`Lv.${lv}`,String(lv))));
    el('boostSkillLevel').value=(selected?.recordedLevels || []).includes(Number(previousLevel))?previousLevel:'';
    if (selected) {
      if (selected.icon) {const img=node('img');img.src=selected.icon;img.alt='';img.width=40;img.height=40;img.className='boost-icon';el('boostDescription').append(img);}
      el('boostDescription').append(node('strong',selected.name),node('p',selected.description || ''));
      if (typeof selected.details==='string' && selected.details) el('boostDescription').append(node('p',selected.details));
      for (const note of selected.notes || []) el('boostDescription').append(node('p',note));
      const rule=ruleFor({kind,id:selected.id,skillLevel:Number(el('boostSkillLevel').value)||null,context:state() && capture(state())});
      el('boostEligibility').textContent=(rule.supported?'能力値に反映できます（公開計算機に基づく参考値）。':'数値未対応：'+(rule.reason || '計算式を確認できていません。'))+' '+(rule.limitations || []).join(' ');
    } else el('boostEligibility').textContent='該当する項目がありません。';
    if (selected?.scope==='passive') el('boostEligibility').textContent='常時・条件発動の効果です。使用手順への追加と数値反映は未対応です。';
    el('boostAdd').disabled=!selected || selected.scope==='passive' || (state()?.boostPlan?.length || 0)>=64;
  }
  function choices() {
    const category=el('boostCategory').value,q=el('boostSearch').value.normalize('NFKC').toLowerCase().trim();
    const list=[...(category==='skill'?skills:items).values()].filter(x=>(category==='all' || category==='skill' || x.category===category) && `${x.name} ${x.description}`.normalize('NFKC').toLowerCase().includes(q));
    el('boostChoice').replaceChildren(...list.map(x=>new Option(x.name,String(x.id))));describeChoice();
  }
  function showNumbers(result) {
    const v=result.knownStats,b=result.baseline;if (!v || !b) return;
    for (const k of stats) {const suffix=k[0].toUpperCase()+k.slice(1);el(`statBase${suffix}`).textContent=b.base[k].toLocaleString();el(`simTotal${suffix}`).textContent=(v[k]-b.base[k]).toLocaleString();}
    for (const [k,id] of Object.entries({hp:'Hp',sp:'Mp',atk:'Atk',def:'Def',mat:'Mat',mdf:'Mdf'})) el(`simFinal${id}`).textContent=v[k].toLocaleString();
  }
  const formattedValues=v=>allStats.filter(k=>Number.isFinite(v?.[k]) && v[k]!==0).map(k=>`${k.toUpperCase()} ${v[k]>0?'+':''}${v[k].toLocaleString()}`).join(' / ');
  function renderBaseline() {
    const s=normalizeSettings(state()?.boostSettings);el('boostBaselineMode').value=s.mode;el('boostManualFields').hidden=s.mode!=='manual';
    el('boostIncludeUnverifiedSets').checked=!s.excludeUnverifiedSets;
    el('boostBaselineHelp').textContent=s.mode==='manual'
      ?'補助効果を使う前の値を入力します。素の能力はビタ剤用、合計はカード分を除く値です。カードは別枠で加算し、合計に重ねて入力しないでください。過去の手順の参照値は変わりません。'
      :'装備・石板等の既存計算を使用します。使用前の総合計算式は未確認の部分があります。過去の手順には追加時の能力値を保存します。';
    const value=s.manual || app()?.getBoostBaseline();
    for (const input of el('boostManualFields').querySelectorAll('input')) {
      if (input===document.activeElement) continue;const [group,k]=input.dataset.field.split('.');input.value=group==='level'?value?.level ?? '':value?.[group]?.[k] ?? '';
    }
  }
  function render() {
    if (window.ChocDopingUI?.render()) return;
    if (!app()?.getBoostBaseline || !el('boostSteps')) return;
    const plan=normalize(state().boostPlan),result=evaluate(plan);state().boostResult=result;
    const manual=normalizeSettings(state().boostSettings).mode==='manual',active=plan.length>0 || manual;
    el('boostPlanCount').textContent=`${plan.length}件`;el('boostEquipmentHeading').textContent=active?'装備・効果':'装備';el('boostTotalsNotice').hidden=!active;
    el('boostTotalsNotice').textContent=!active?'':result.complete?`使用後の参考値（公開計算機の式／${manual?'使用前の値を直接入力':'装備から算出した参考値が基準'}）。`
      :'一部未計算：対応済みの効果だけを反映した参考値です。未対応効果を含む使用後の値は確定できません。';
    if (active) showNumbers(result);
    el('boostPlanStatus').textContent=plan.length?`使用順 ${plan.length}件 ／ ${result.complete?'対応する手順を計算済み':'未対応・参照値不足の手順あり'}。履歴の並べ替えで使用順を再計算します。`:'使用手順はありません。';
    el('boostResult').replaceChildren();
    if (active && result.knownStats) {
      const grid=node('dl',undefined,'boost-result-grid');for (const k of allStats) {const cell=node('div');cell.append(node('dt',k.toUpperCase()),node('dd',result.knownStats[k].toLocaleString()));grid.append(cell);}
      el('boostResult').append(node('strong',result.complete?'使用後の合計（参考）':'対応済み効果のみの合計（参考）'),grid);
    }
    for (const text of [...new Set([...result.limitations,...(result.warnings || []).map(x=>typeof x==='string'?x:x.message || x.reason).filter(Boolean)])]) el('boostResult').append(node('p',text,'boost-notice'));
    el('boostSteps').replaceChildren();
    result.steps.forEach((step,i)=>{
      const item=entry(step),name=item?.name || (step.kind==='remove'?`${groupName(step.group)}を解除`:'装備・能力値を変更');
      const row=node('li');row.dataset.step=i;row.append(node('strong',`${i+1}. ${name}${step.kind==='skill' && item.recordedLevels?.length?` Lv.${step.skillLevel || '未指定'}`:''}`));
      if (item?.scope==='pet') row.append(node('p','対象：ペット・霊獣（プレイヤーの能力値とは別）'));
      row.append(node('p',step.context?`${step.context.job.name} Lv.${baselineFor(step.context)?.level || step.context.charLevel} ／ 装備${Object.values(step.context.equips).filter(Boolean).length}点${step.context.boostSettings.mode==='manual'?' ／ 能力値を直接入力':''}`:'使用時の装備・能力値が未保存'));
      const detail=node('details');detail.append(node('summary','参照した能力値・装備・効果'));if (item?.description) detail.append(node('p',item.description,'boost-source-text'));
      if (step.context) {
        const names=slots.map(slot=>state().itemMap.get(step.context.equips[slot])?.name).filter(Boolean);detail.append(node('p',names.length?names.join(' ／ '):'未装備'));
        const b=baselineFor(step.context);if (b) detail.append(node('p',`使用前基準：${allStats.map(k=>`${k.toUpperCase()} ${b.input[k]}`).join(' / ')}`));
        if (step.before) detail.append(node('p',`直前の合計：${allStats.map(k=>`${k.toUpperCase()} ${step.before[k]}`).join(' / ')}`));
      }
      if (step.after) detail.append(node('p',`使用後の合計${step.partial?'（対応済み効果のみ）':''}：${allStats.map(k=>`${k.toUpperCase()} ${step.after[k]}`).join(' / ')}`));
      if (step.captured) detail.append(node('p',`保存した効果量：${formattedValues(step.captured) || '0'}`));
      const status=step.status==='unknown'?`未計算：${step.reason || step.rule.reason || '計算式未対応'}`:step.kind==='input'?'装備・能力値を変更。使用済み効果の増加量は保持します。':step.kind==='remove'?'この時点で効果を解除。別の効果の保存増加量は保持します。':`今回の変化：${formattedValues(step.delta) || '表示値の変化なし'}`;
      row.append(detail,node('p',status,'boost-notice'));
      if (step.partial && step.status!=='unknown') row.append(node('p','部分計算：先行する未対応効果を含めずに計算した値です。','boost-notice'));
      if (step.replacedBy!==null && step.replacedBy!==undefined) {row.classList.add('boost-superseded');row.append(node('p',`手順${step.replacedBy+1}で上書き済み・解除済み（使用履歴として保存）`,'boost-notice'));}
      const actions=node('div',undefined,'boost-actions');actions.append(button('↑',`${name}を前へ`,()=>move(i,-1),i===0),button('↓',`${name}を後へ`,()=>move(i,1),i===plan.length-1),
        button('装備を更新',`${name}の使用時装備と能力値を現在の値に更新`,()=>{plan[i].context=capture(state());commit(plan);}),button('履歴から削除',`${name}を履歴から削除`,()=>commit(plan.filter((_,j)=>i!==j))));
      const group=step.rule.group || step.group;if (['item','skill'].includes(step.kind) && validGroup(group) && step.active) actions.append(button('効果解除を末尾に追加',`${name}の効果解除を末尾に追加`,()=>addRemoval(group),plan.length>=64));
      row.append(actions);el('boostSteps').append(row);
    });
    el('boostClear').disabled=!plan.length;el('boostRecordInput').disabled=plan.length>=64;renderBaseline();if (el('boostChoice').options.length) describeChoice();
  }
  function buildManualFields() {
    for (const [group,label,keys] of [['level','レベル',['level']],['base','素の能力（ビタ剤の基準）',stats],['input','使用前の合計（カード分を除く）',allStats],['card','カード補正',stats]]) {
      const fieldset=node('fieldset');fieldset.append(node('legend',label));const grid=node('div',undefined,'boost-input-grid');
      for (const k of keys) {
        const wrap=node('label',k.toUpperCase()),input=node('input');input.type='number';input.min=group==='level'?'1':'-2147483648';input.max=group==='level'?'99':'2147483647';input.step='1';input.dataset.field=`${group}.${k}`;input.id=`boostManual_${group}_${k}`;
        input.addEventListener('change',()=>{
          const b=clone(normalizeSettings(state().boostSettings).manual || app().getBoostBaseline()),n=Number(input.value);
          if (input.value.trim()==='' || !Number.isInteger(n) || !input.validity.valid) {input.value=group==='level'?b.level:b[group][k];return;}
          if (group==='level') b.level=n;else b[group][k]=n;
          state().boostSettings={...normalizeSettings(state().boostSettings),mode:'manual',manual:normalizeBaseline(b)};app().saveState();refresh();
        });wrap.append(input);grid.append(wrap);
      }
      fieldset.append(grid);el('boostManualFields').append(fieldset);
    }
  }
  function init() {
    if (!el('boostPlanner')) return;buildManualFields();
    el('boostCategory').addEventListener('change',choices);el('boostSearch').addEventListener('input',choices);el('boostChoice').addEventListener('change',describeChoice);el('boostSkillLevel').addEventListener('change',describeChoice);
    el('boostAdd').addEventListener('click',()=>add(el('boostCategory').value==='skill'?'skill':'item',Number(el('boostChoice').value),el('boostSkillLevel').value));
    el('boostClear').addEventListener('click',()=>commit([]));el('boostRecordInput').addEventListener('click',()=>commit([...state().boostPlan,{kind:'input',context:capture(state())}]));
    el('boostBaselineMode').addEventListener('change',()=>{const s=normalizeSettings(state().boostSettings);state().boostSettings={...s,mode:el('boostBaselineMode').value,manual:s.manual || normalizeBaseline(app().getBoostBaseline())};app().saveState();refresh();});
    el('boostCopyBaseline').addEventListener('click',()=>{state().boostSettings={...normalizeSettings(state().boostSettings),mode:'manual',manual:normalizeBaseline(app().getBoostBaseline())};app().saveState();refresh();});
    el('boostIncludeUnverifiedSets').addEventListener('change',()=>{state().boostSettings={...normalizeSettings(state().boostSettings),excludeUnverifiedSets:!el('boostIncludeUnverifiedSets').checked};app().saveState();refresh();});
    choices();render();
  }
  window.ChocBoost={normalize,normalizeSettings,normalizeBaseline,capture,restoreCharacter,evaluate,add,addRemoval,move,render,items,skills};
  document.addEventListener('DOMContentLoaded',init);
})();
