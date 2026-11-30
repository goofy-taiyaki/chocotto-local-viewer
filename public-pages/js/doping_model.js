/* Per-liquid/HP loadouts. Uses the existing reference engine; never user storage. */
(function(root,factory){
  const api=factory(root||{});
  if(typeof module==='object'&&module.exports)module.exports=api;
  if(root)root.ChocDopingModel=api;
})(typeof window!=='undefined'?window:globalThis,function(root){
  'use strict';
  const targets=['atk','def','mat','mdf','hp'];
  const labels={atk:'アタリキ',def:'マモリキ',mat:'マジアタリキ',mdf:'マジマモリキ',hp:'HP'};
  const slots=['weapon','head','back','neck','arms','shield','clothes','boots'];
  const vitamins={pow:200039,spd:200040,int:200041,vit:200042,luk:200043};
  const liquids={atk:200060,def:200061,mat:200102,mdf:200103};
  const petEquipmentStats={atk:['atk','pow'],def:['vit','def'],mat:['mat','int'],mdf:['def','int']};
  function petEquipmentForTarget(target,catalog){
    const stats=petEquipmentStats[target],items=catalog?.equipment||[];
    return stats?items.filter(item=>stats.some(k=>Number.isFinite(item.ownerStats?.[k])&&item.ownerStats[k]!==0)):items;
  }
  const effectStats={atk:['pow','atk'],def:['vit','def'],mat:['int','mat'],mdf:['int','vit','mdf'],hp:['hp']};
  function scrollsForTarget(target,items){
    return [...items.values()].filter(x=>x.category==='scroll'&&x.statedEffects?.some(e=>(effectStats[target]||[]).includes(e.stat)&&Number(e.amount)!==0));
  }
  function skillsForTarget(target,skills){
    // Source descriptions: scraper raises POW; Baidain raises VIT and lowers INT.
    return [...skills.values()].filter(x=>(x.id===640105&&target==='atk')||(x.id===810437&&['def','mat','mdf'].includes(target)));
  }
  // Both records exist in the original JobList (see formula-audit-v5.json).
  const petCount=shared=>[405,847].includes(Number(shared?.job?.id))?2:1;
  const clone=x=>JSON.parse(JSON.stringify(x));
  const record=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
  const id=x=>Number.isSafeInteger(Number(x))&&Number(x)>0?Number(x):null;
  const zero=()=>Object.fromEntries(targets.map(k=>[k,0]));
  const unique=a=>[...new Set(a)];
  function gearContext(value={},seed={}){
    value=record(value);seed=record(seed);
    const out={};
    for(const field of ['equips','subEquip'])out[field]=Object.fromEntries(slots.map(s=>[s,id(Object.hasOwn(value[field]||{},s)?value[field][s]:seed[field]?.[s])]));
    for(const field of ['reinforce','subReinforce'])out[field]=Object.fromEntries(slots.map(s=>[s,Math.max(0,Math.min(20,Math.trunc(Number(value[field]?.[s]??seed[field]?.[s])||0)))]));
    out.specialCore=Object.fromEntries(slots.filter(s=>(value.specialCore||seed.specialCore)?.[s]).map(s=>[s,clone((value.specialCore||seed.specialCore)[s])]));
    out.slate=clone(value.slate||seed.slate||{boardId:null,gems:{}});
    return out;
  }
  function normalizeTab(value={},seed={},defaultPet={}){
    value=record(value);seed=record(seed);
    const effects=record(value.effects),pet=record(value.pet||defaultPet);
    return {context:gearContext(value.context,seed),effects:{
      skillIds:unique((Array.isArray(effects.skillIds)?effects.skillIds:[]).map(id).filter(Boolean)).slice(0,16),
      canId:id(effects.canId),allVitamin:effects.allVitamin===true,
      vitamins:unique((Array.isArray(effects.vitamins)?effects.vitamins:[]).filter(k=>Object.hasOwn(vitamins,k))),
      scrollId:id(effects.scrollId),wingEnabled:effects.wingEnabled===true,
      wingId:typeof effects.wingId==='string'?effects.wingId.slice(0,80):null,
      liquidPlusLevel:[1,2,3,4,5].includes(Number(effects.liquidPlusLevel))?Number(effects.liquidPlusLevel):0,
      liquidPlusElapsed:Number.isSafeInteger(effects.liquidPlusElapsed)&&effects.liquidPlusElapsed>=0?effects.liquidPlusElapsed:0,
      liquidEnabled:effects.liquidEnabled===true},
      secondPet:normalizePet(value.secondPet||{...record(defaultPet),enabled:false}),
      pet:{enabled:pet.enabled===true,profileId:typeof pet.profileId==='string'?pet.profileId.slice(0,100):null,
        equipmentIds:Array.from({length:3},(_,i)=>id(Array.isArray(pet.equipmentIds)?pet.equipmentIds[i]:null))}};
  }
  function normalizePet(value){
    const pet=record(value);
    return {enabled:pet.enabled===true,profileId:typeof pet.profileId==='string'?pet.profileId.slice(0,100):null,
      equipmentIds:Array.from({length:3},(_,i)=>id(Array.isArray(pet.equipmentIds)?pet.equipmentIds[i]:null))};
  }
  function mannequinGear(set){
    return gearContext({equips:set.equips||set.character?.equips||{},reinforce:set.reinforces||set.character?.reinforce||{},
      subEquip:set.character?.subEquip||{},subReinforce:set.character?.subReinforce||{},
      specialCore:set.specialCores||set.character?.specialCore||{},slate:set.slate||set.character?.slate});
  }
  function normalize(value,seed={},options={}){
    value=record(value);seed=record(seed);options=record(options);
    return {version:1,activeTab:targets.includes(value?.activeTab)?value.activeTab:'atk',
      tabs:Object.fromEntries(targets.map(k=>[k,normalizeTab(value?.tabs?.[k],seed,options.defaultPet)]))};
  }
  function wingList(wings){return Array.isArray(wings)?wings:wings?.wings||[];}
  function validateTabs(value,wings){
    const errors=[],used=new Map();
    for(const key of targets){const e=value?.tabs?.[key]?.effects;if(!e?.wingEnabled)continue;
      const wing=wingList(wings).find(w=>w.id===e.wingId);
      if(!wing||wing.selectable===false||!wing.targets?.includes(key)){
        errors.push({code:'wing-unavailable',tabs:[key],message:`${labels[key]}で使用できる羽を選択してください。`});continue;
      }
      const family=String(wing.family||wing.skillId||wing.id),previous=used.get(family);
      if(previous)errors.push({code:'duplicate-wing',wingId:wing.id,tabs:[previous,key],message:`${wing.label||wing.name}が重複しています。${labels[previous]}と${labels[key]}のどちらか一方を解除してください。`});
      else used.set(family,key);
    }
    return errors;
  }
  function buildPlan(key,value,shared,adapters={}){
    if(!targets.includes(key))throw Error('Unknown doping target');
    shared=record(shared);
    const tab=normalizeTab(value,shared),boost=adapters.boost||root.ChocBoost;
    const errors=[],limitations=[],plan=[];
    const baseContext={...clone(shared),...tab.context};
    // Doping loadouts cannot replace allocation, job, gender, level or avatar.
    baseContext.boostSettings={...baseContext.boostSettings,mode:'equipment',manual:null};
    delete baseContext.boostBaseline;
    const baselineFn=adapters.baseline||((c)=>root.chocottoApp?.getBoostBaseline(c));
    function contextFor(gear){
      const c=clone(gear);
      try{
        c.boostBaseline=baselineFn(c);
        if(!c.boostBaseline)throw Error('装備の参照値を計算できません。');
        c.petOwnerStats={};let petsComplete=true;
        for(const pet of [tab.pet,tab.secondPet].slice(0,petCount(shared)).filter(p=>p.enabled)){
          const petAdapter=adapters.applyPet||((b,p)=>applyPet(b,p,adapters.pets||root.CHOC_DOPING_PETS,adapters));
          const p=petAdapter(clone(c.boostBaseline),clone(pet),c);
          if(!p||p.complete!==true){petsComplete=false;errors.push(...(p?.errors?.length?p.errors:['ペット補正の適用範囲が未確認です。']));}
          else for(const [k,n]of Object.entries(p.ownerStats||{}))c.petOwnerStats[k]=(c.petOwnerStats[k]||0)+n;
          if(p?.baseline)c.boostBaseline=p.baseline;
          limitations.push(...(p?.limitations||[]));
        }
        if(!petsComplete)c.petOwnerStats=null;
        errors.push(...(adapters.validateContext?.(c)||[]));
      }catch(e){errors.push(String(e.message||e));}
      return c;
    }
    const context=contextFor(baseContext),baseline=context.boostBaseline;
    function add(kind,entryId,c=context){plan.push({kind,id:entryId,skillLevel:null,context:clone(c)});}
    tab.effects.skillIds.forEach(n=>{
      if(n===640105&&![401,841].includes(Number(shared.job?.id)))errors.push('ブラッドスクレイパーはアラミカグラでのみ計算できます。');
      if(wingList(adapters.wings).some(w=>w.skillId===n))errors.push('羽のスキルは「使用する羽」で選択してください。');
      add('skill',n);
    });
    if(tab.effects.canId){
      if(boost?.items?.get(tab.effects.canId)?.category!=='food')errors.push('餌缶・食品の欄に別の種類のアイテムが選択されています。');
      add('item',tab.effects.canId);
    }
    if(tab.effects.allVitamin)add('item',200044);
    for(const k of tab.effects.vitamins)add('item',vitamins[k]);
    if(tab.effects.scrollId){
      if(boost?.items?.get(tab.effects.scrollId)?.category!=='scroll')errors.push('巻物の欄に別の種類のアイテムが選択されています。');
      add('item',tab.effects.scrollId);
    }
    if(tab.effects.wingEnabled){
      const wing=wingList(adapters.wings).find(w=>w.id===tab.effects.wingId);
      if(!wing||wing.selectable===false||!wing.targets?.includes(key))errors.push('対象の羽が確認できません。');
      else{
        const cast=contextFor({...baseContext,equips:{...baseContext.equips,back:wing.equipId}});
        add('skill',wing.skillId,cast);
      }
    }
    if(key!=='hp'&&tab.effects.liquidEnabled)add('item',liquids[key]);
    // normalize() filters unknown entries; detect rather than silently dropping them.
    for(const s of plan){
      const entry=(s.kind==='skill'?boost?.skills:boost?.items)?.get(s.id);
      if(!entry)errors.push(`未対応の${s.kind==='skill'?'スキル':'アイテム'}です（${s.id}）。`);
    }
    return {plan,context,baseline,errors:unique(errors.map(e=>typeof e==='string'?e:e.message)),limitations:unique(limitations),tab};
  }
  function evaluateTab(key,tab,shared,adapters={}){
    const built=buildPlan(key,tab,shared,adapters),boost=adapters.boost||root.ChocBoost;
    let result=null;const errors=[...built.errors];
    if(!errors.length){
      try{result=boost.evaluate(built.plan,built.context);}
      catch(e){errors.push(String(e.message||e));}
      if(result&&!result.complete){
        const reasons=(result.unknowns||[]).map(x=>x.reason||x.message||'未対応の効果があります。');
        errors.push(...(reasons.length?reasons:['未対応の効果があるため計算を完了できません。']));
      }
      if(!result&&!errors.length)errors.push('計算結果を取得できません。');
    }
    const increase=!errors.length&&result?.complete===true?zero():null;
    let special=null,liquidPlus=null;
    if(increase){
      if(key==='hp'){
        const step=result.steps.find(s=>s.rule?.effect?.type==='special'&&s.status==='applied');
        special=step?.captured?clone(step.captured):null;
        increase.hp=special?.hp||0;
      }else{
        const step=result.steps.find(s=>s.rule?.effect?.type==='liquid'&&s.rule.effect.stat===key&&s.status==='applied');
        increase[key]=step?.captured?.[key]||0;
        const {liquidPlusLevel:level,liquidPlusElapsed:elapsed}=built.tab.effects;
        if(step&&level){
          const skill=(adapters.liquidPlus||root.CHOC_LIQUID_PLUS)?.[key];
          if(skill?.liquidId!==step.id || !Number.isInteger(skill.rates?.[level]) || !(skill.activeSeconds>0)){
            errors.push('対応するリキッドプラスの原本データを読み込めません。');
          }else{
            const active=elapsed<skill.activeSeconds;
            const rate=active?skill.rates[level]:0;
            const base=increase[key];
            // The archive supplies a percentage of the liquid boost. Keep the
            // unrounded projection separate from the base engine's integer snapshot.
            const enhanced=base*(100+rate)/100;
            liquidPlus={name:skill.name,level,elapsed,active,rate,base,enhanced};
            increase[key]=enhanced;
          }
        }
      }
    }
    const complete=!!increase&&!errors.length;
    return {complete,increase:complete?increase:null,liquidPlus,special,result,errors:unique(errors),plan:built.plan,baseline:built.baseline,context:built.context,
      limitations:unique([...built.limitations,...(result?.limitations||[])])};
  }
  function evaluateAll(value,shared,adapters={}){
    const normalized=normalize(value,shared),errors=validateTabs(normalized,adapters.wings);
    const results=Object.fromEntries(targets.map(k=>[k,evaluateTab(k,normalized.tabs[k],shared,adapters)]));
    for(const k of targets)for(const message of results[k].errors)errors.push({code:'tab-incomplete',tabs:[k],message:`${labels[k]}: ${message}`});
    return {complete:errors.length===0,results,errors};
  }
  function combineCaptured(baseline,evaluation,adapters={}){
    if(!evaluation?.complete)return {complete:false,errors:evaluation?.errors||['全タブの設定を確認してください。'],finalStats:null};
    const engine=adapters.engine||root.ChocBoostEngine;
    const liquid=Object.fromEntries(Object.keys(liquids).map(k=>[k,evaluation.results[k].liquidPlus?.base??evaluation.results[k].increase[k]]));
    const special=evaluation.results.hp.special||{};
    // Only liquid snapshots and the final HP wing survive. Other tabs' temporary
    // vitamins, cans, skills and special effects must not be summed again.
    const result=engine.applyCaptured(baseline,{liquid,special});
    if(result.complete)for(const k of Object.keys(liquids)){
      result.finalStats[k]+=evaluation.results[k].increase[k]-liquid[k];
    }
    return {...result,increase:Object.fromEntries(targets.map(k=>[k,k==='hp'?(special.hp||0):evaluation.results[k].increase[k]])),
      limitations:['各リキッドの保存増加量とHPタブの最終羽効果だけを反映します。使用前のビタ・缶・スキル等の一時効果は合算しません。','装備変更後の効果維持と割合合成は既存の参考モデルです。']};
  }
  function calculateTab(key,tab,shared,adapters={}){
    const input=normalizeTab(tab,shared);
    if(key!=='hp')input.effects.liquidEnabled=true;
    return evaluateTab(key,input,shared,adapters);
  }
  function selectedIncreases(value,shared,selected,adapters={}){
    const normalized=normalize(value,shared),results={},errors=[],increase=zero();
    for(const key of targets){
      if(selected?.[key]!==true){normalized.tabs[key].effects.wingEnabled=false;continue;}
      const result=calculateTab(key,normalized.tabs[key],shared,adapters);results[key]=result;
      if(result.complete)increase[key]=result.increase[key];
      else for(const message of result.errors)errors.push({tabs:[key],message:`${labels[key]}: ${message}`});
    }
    errors.push(...validateTabs(normalized,adapters.wings));
    return {complete:!errors.length,results,errors,increase};
  }
  function addIncreases(baseline,evaluation,adapters={}){
    const engine=adapters.engine||root.ChocBoostEngine,base=engine.applyCaptured(baseline,{});
    if(!evaluation.complete||!base.complete)return {complete:false,finalStats:null,errors:[...(evaluation.errors||[]),...(base.errors||[])]};
    const finalStats={...base.finalStats};
    for(const key of targets)finalStats[key]+=evaluation.increase[key]||0;
    return {complete:true,finalStats,errors:[]};
  }
  function applyPet(baseline,pet,catalog,adapters={}){
    const errors=[],out=clone(baseline),ownerStats={},engine=adapters.engine||root.ChocBoostEngine;
    if(!pet?.enabled)return {baseline:out,complete:true,errors,ownerStats,limitations:[]};
    const profile=catalog?.profiles?.find(p=>p.id===pet.profileId);
    if(!profile||!Number.isFinite(profile.multiplier)||profile.multiplier<=0)errors.push('ペットの倍率を確認できません。');
    if(profile?.multiplierScope&&profile.multiplierScope!=='pet_equipment_owner_stats')errors.push('このペットの倍率適用範囲には未対応です。');
    const ids=pet.equipmentIds||[];
    if(ids.length>3)errors.push('ペット装備は3枠までです。');
    // Each occupied slot contributes, including identical items (user specification).
    // Selected equipment is assumed usable; pet level is not a calculation input.
    for(const itemId of ids.filter(Boolean)){
      const item=catalog?.equipment?.find(x=>x.id===Number(itemId));
      if(!item){errors.push('ペット装備が原本台帳に見つかりません。');continue;}
      if(item.selectable===false||item.ownerStatsComplete===false){errors.push(`${item.name}の主人補正は未確認です。`);continue;}
      for(const [k,n]of Object.entries(item.ownerStats||{})){
        if(!engine?.stats?.includes(k)||!Number.isFinite(n)){errors.push(`${item.name}の主人補正に未対応の値があります。`);continue;}
        const amount=n*(profile?.multiplier||1);
        if(!Number.isSafeInteger(amount)){errors.push(`${item.name}の${k.toUpperCase()}補正は倍率適用後の丸めが未確認です。`);continue;}
        ownerStats[k]=(ownerStats[k]||0)+amount;
      }
    }
    if(!errors.length){
      const before=engine.applyCaptured(out,{}),after=engine.applyCaptured(out,{special:ownerStats});
      if(!before.complete||!after.complete)errors.push(...before.errors,...after.errors);
      else for(const k of engine.stats)out.input[k]+=after.finalStats[k]-before.finalStats[k];
    }
    return {baseline:out,complete:errors.length===0,errors:unique(errors),ownerStats,
      limitations:['ペット倍率はヌシステ装備の主人補正だけに適用し、プレイヤー装備全体やペット自身の能力には掛けません。','ペット補正は装備から算出した参考基準値へ加算します。プレイヤー装備の割合効果との厳密な合成順序は現行原本未照合です。']};
  }
  function applyPets(baseline,tab,shared,catalog,adapters={}){
    let out=clone(baseline);const errors=[],limitations=[];
    for(const pet of [tab?.pet,tab?.secondPet].slice(0,petCount(shared))){
      const r=applyPet(out,pet,catalog,adapters);out=r.baseline;errors.push(...r.errors);limitations.push(...r.limitations);
    }
    return {baseline:out,complete:!errors.length,errors:unique(errors),limitations:unique(limitations)};
  }
  return Object.freeze({targets,labels,slots,liquids,vitamins,petEquipmentForTarget,scrollsForTarget,skillsForTarget,petCount,mannequinGear,normalize,normalizeTab,gearContext,validateTabs,buildPlan,evaluateTab,evaluateAll,combineCaptured,calculateTab,selectedIncreases,addIncreases,applyPet,applyPets});
});
