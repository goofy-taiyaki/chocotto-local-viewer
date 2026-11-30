/* Character-only loadout editor. Inventory/Pop-up use their existing handlers. */
(() => {
  'use strict';
  const KEY='choc_doping_workspace_v1',clone=x=>JSON.parse(JSON.stringify(x));
  const labels={atk:'アタリキ',def:'マモリキ',mat:'マジアタリキ',mdf:'マジマモリキ',hp:'HP'};
  const defaults={atk:'rena',def:'bene',mat:'mana',mdf:'bene',hp:'el'};
  const byId=id=>document.getElementById(id),app=()=>window.chocottoApp,model=()=>window.ChocDopingModel;
  let workspace,normalGear,current=null,view='status',ready=false,selected={};
  function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
  function button(text,fn,cls){const e=node('button',text,cls);e.type='button';e.addEventListener('click',fn);return e;}
  function icon(src){if(!src)return null;const i=node('img',undefined,'doping-icon');i.src=src;i.alt='';return i;}
  function capture(){return window.ChocBoost.capture(app().state);}
  function gear(){return model().gearContext(capture());}
  function restore(g){const s=app().state;for(const k of model().slots){s.currentEquip[k]=s.itemMap.get(g.equips[k])||null;s.subEquip[k]=s.itemMap.get(g.subEquip[k])||null;}
    s.reinforce=clone(g.reinforce);s.subReinforce=clone(g.subReinforce);s.specialCore=clone(g.specialCore);s.slate=clone(g.slate);s.popupSelectionKey=null;
  }
  function stash(){if(current)workspace.tabs[current].context=gear();}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify({workspace,selected}));}catch(e){byId('dopingStatus').textContent='保存容量が不足しています。設定を保存できません。';}}
  function change(fn){stash();fn(workspace.tabs[current]);persist();controls();app().renderSimulator();}
  function check(text,on,fn,img){const label=node('label',undefined,'doping-check'),input=node('input');input.type='checkbox';input.checked=on;input.addEventListener('change',()=>change(t=>fn(t,input.checked)));label.append(input);if(img){const i=icon(img);if(i)label.append(i);}label.append(document.createTextNode(text));return label;}
  function select(values,value,fn,label){const e=node('select');e.setAttribute('aria-label',label);for(const [v,t]of values)e.add(new Option(t,String(v)));e.value=String(value??'');e.addEventListener('change',()=>change(t=>fn(t,e.value)));return e;}
  function field(title){const f=node('fieldset');f.append(node('legend',title));return f;}
  function init(){
    if(ready||!app()||!model())return;ready=true;let saved;
    try{saved=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){saved=null;}
    const pet={enabled:true,profileId:window.CHOC_DOPING_PETS?.defaultProfileId||'kurimaro-s',equipmentIds:[null,null,null]};
    workspace=model().normalize(saved?.workspace,capture(),{defaultPet:pet});
    selected=Object.fromEntries(model().targets.map(k=>[k,saved?.selected? saved.selected[k]===true : saved?.applied===true && (k==='hp'?workspace.tabs.hp.effects.wingEnabled:workspace.tabs[k].effects.liquidEnabled)]));
    if(window.CHOC_DOPING_PETS)for(const key of ['atk','def','mat','mdf']){
      const allowed=new Set(model().petEquipmentForTarget(key,window.CHOC_DOPING_PETS).map(item=>item.id));
      for(const field of ['pet','secondPet'])workspace.tabs[key][field].equipmentIds=workspace.tabs[key][field].equipmentIds.map(id=>{
        if(id&&!allowed.has(id)){return null;}return id;
      });
    }
    for(const key of model().targets){
      const effects=workspace.tabs[key].effects;
      const skills=new Set(model().skillsForTarget(key,window.ChocBoost.skills).map(x=>x.id));
      const kept=effects.skillIds.filter(id=>skills.has(id));if(kept.length!==effects.skillIds.length)effects.skillIds=kept;
      if(effects.scrollId&&!model().scrollsForTarget(key,window.ChocBoost.items).some(x=>x.id===effects.scrollId)){effects.scrollId=null;}
    }
    for(const k of model().targets)if(!workspace.tabs[k].effects.wingId)workspace.tabs[k].effects.wingId=defaults[k];
    const mid=document.querySelector('.simulator-panel .chocotto-mid-section');
    const heading=node('section',undefined,'doping-heading');heading.id='dopingHeading';heading.hidden=true;
    const title=node('div');title.append(node('h3','', 'doping-title'));const toggle=node('div',undefined,'doping-toggle');
    for(const [v,l]of [['status','メイン装備'],['sub','サブ装備']]){const b=button(l,()=>{view=v;app().switchCharTab(v,true);render();});b.dataset.view=v;toggle.append(b);}
    title.append(toggle);heading.append(title,button('現在の装備をコピー',()=>change(t=>{t.context=clone(normalGear);restore(t.context);})));mid.before(heading);
    const effects=node('section',undefined,'doping-box doping-effects');effects.id='dopingEffects';effects.hidden=true;mid.append(effects);
    const pets=node('section',undefined,'doping-box doping-pet');pets.id='dopingPet';pets.hidden=true;mid.append(pets);
    const footer=node('section',undefined,'doping-footer');footer.id='dopingFooter';footer.hidden=true;
    const increases=node('div',undefined,'doping-increases');increases.id='dopingIncreases';
    const error=node('div',undefined,'doping-error');error.id='dopingErrors';error.setAttribute('role','alert');
    const status=node('p',undefined,'doping-help');status.id='dopingStatus';status.setAttribute('role','status');
    const details=node('details');details.id='dopingDetails';details.append(node('summary','計算の詳細・使用時装備'));
    const actions=node('div',undefined,'doping-row');const save=button('この装備・設定を保存',()=>{stash();persist();byId('dopingStatus').textContent='このタブの装備と設定を保存しました。';},'doping-primary');save.id='dopingSave';
    actions.append(save);footer.append(error,increases,status,details,actions);byId('dopingStatusControls').before(footer);

  }
  function open(key){if(!ready)init();if(!labels[key])return;stash();if(!current)normalGear=gear();current=key;workspace.activeTab=key;view='status';restore(workspace.tabs[key].context);app().switchCharTab(view,true);controls();app().renderSimulator();window.avatarRenderer?.update();}
  function leave(){if(!current)return;stash();persist();current=null;restore(normalGear);normalGear=null;document.querySelector('.simulator-panel').classList.remove('doping-active');document.body.classList.remove('has-doping-workspace');
    for(const id of ['dopingHeading','dopingEffects','dopingPet','dopingFooter'])byId(id).hidden=true;
    app().switchCharTab('status',true);app().renderSimulator();window.avatarRenderer?.update();
  }
  function controls(){
    if(!current)return;const t=workspace.tabs[current],e=t.effects,box=byId('dopingEffects');box.replaceChildren(node('h3','使用する効果'));
    const skills=field('強化スキル');
    const candidates=model().skillsForTarget(current,window.ChocBoost.skills);
    for(const x of candidates)skills.append(check(x.name+(x.id===810437?'（係数未確認）':''),e.skillIds.includes(x.id),(t,on)=>{t.effects.skillIds=on?[...t.effects.skillIds,x.id]:t.effects.skillIds.filter(id=>id!==x.id);},x.icon));
    if(candidates.length)box.append(skills);
    const plus=window.CHOC_LIQUID_PLUS?.[current];
    if(plus){
      const group=field(plus.name);
      if(plus.icon)group.querySelector('legend').prepend(icon(plus.icon));
      const choices=plus.rates.map((rate,level)=>[level,level?`発動済み SLv${level}（＋${rate}％）`:'使用しない']);
      group.append(select(choices,e.liquidPlusLevel,(t,v)=>{t.effects.liquidPlusLevel=Number(v);},plus.name));
      if(e.liquidPlusLevel){
        const timing=node('label','発動から飲むまで（秒）','doping-row');
        const seconds=node('input');
        seconds.type='number';seconds.min='0';seconds.step='1';seconds.value=String(e.liquidPlusElapsed);
        seconds.addEventListener('change',()=>{
          const value=seconds.valueAsNumber;
          if(Number.isSafeInteger(value)&&value>=0)change(t=>{t.effects.liquidPlusElapsed=value;});
          else seconds.value=String(e.liquidPlusElapsed);
        });
        timing.append(seconds);
        group.append(timing,node('p',`発動時の消費SPは${plus.consumeSp}。発動後3分間に飲むと、リキッドの効果終了まで強化されます。`,'doping-help'));
      }
      box.append(group);
    }
    const food=field('魔獣缶・食品');const foods=[...window.ChocBoost.items.values()].filter(x=>x.category==='food');
    food.append(select([['','使用しない'],...foods.map(x=>[x.id,x.name])],e.canId,(t,v)=>t.effects.canId=Number(v)||null,'使用する魔獣缶・食品'));box.append(food);
    const vitamins=field('ビタ');vitamins.append(check('ALLビタ',e.allVitamin,(t,on)=>t.effects.allVitamin=on));
    const vitaminRow=node('div',undefined,'doping-row');for(const k of ['pow','int','spd','vit','luk'])vitaminRow.append(check(k.toUpperCase(),e.vitamins.includes(k),(t,on)=>{t.effects.vitamins=on?[...t.effects.vitamins,k]:t.effects.vitamins.filter(v=>v!==k);}));vitamins.append(vitaminRow);box.append(vitamins);
    const scroll=field('巻物');scroll.append(select([['','使用しない'],...model().scrollsForTarget(current,window.ChocBoost.items).map(x=>[x.id,x.name])],e.scrollId,(t,v)=>t.effects.scrollId=Number(v)||null,'使用する巻物'));box.append(scroll);
    const wingBox=field('使用する羽');wingBox.classList.add('doping-wide');wingBox.append(check(current==='hp'?'エル羽を使用する':'羽を使用する',e.wingEnabled,(t,on)=>t.effects.wingEnabled=on));
    const wings=(window.CHOC_DOPING_WINGS?.wings||[]).filter(w=>w.selectable&&w.targets.includes(current));
    for(const w of wings){const label=node('label',undefined,'doping-check'),radio=node('input');radio.type='radio';radio.name='dopingWing';radio.value=w.id;radio.checked=w.id===e.wingId;radio.disabled=!e.wingEnabled;radio.addEventListener('change',()=>change(t=>t.effects.wingId=w.id));label.append(radio,document.createTextNode(current==='hp'?w.label:`${w.label} → リキッド`));wingBox.append(label);}
    const wing=wings.find(w=>w.id===e.wingId);if(wing){const card=node('div',undefined,'doping-wing doping-row');card.append(icon(wing.icon),node('strong',wing.name),node('span',wing.skillName));wingBox.append(card);}
    wingBox.append(node('p','同じ羽は全タブで1回まで。発動時は対応する背中装備へ持ち替えます。','doping-help'));box.append(wingBox);
    if(current!=='hp')box.append(node('p','リキッド使用時の上昇量を計算します。使用のON/OFFはステータスタブで切り替えます。','doping-help'));
    renderPetControls();
  }
  function renderPetControls(){
    const t=workspace.tabs[current],box=byId('dopingPet'),catalog=window.CHOC_DOPING_PETS;
    const expanded=new Set([...box.querySelectorAll('[data-pet-field]')].filter(x=>x.querySelector('details')?.open).map(x=>x.dataset.petField));
    box.replaceChildren(node('h3','ペット（ヌシステ）'));
    const total=node('p',undefined,'doping-help');total.id='dopingPetTotal';total.setAttribute('aria-live','polite');box.append(total);
    if(!catalog){box.append(node('p','ペット台帳を読み込めません。','doping-error'));return;}
    const cards=node('div',undefined,'doping-pet-cards');box.append(cards);
    for(const [petIndex,petField] of ['pet','secondPet'].slice(0,model().petCount(capture())).entries()){
    const pet=t[petField],card=field(`${petIndex+1}匹目`);card.dataset.petField=petField;cards.append(card);
    card.append(check('召喚して補正を反映',pet.enabled,(t,on)=>t[petField].enabled=on));
    const profiles=catalog.profiles||[],profile=profiles.find(p=>p.id===pet.profileId);
    const row=node('div',undefined,'doping-row');if(profile?.icon)row.append(icon(profile.icon));
    row.append(select(profiles.map(p=>[p.id,p.label||p.name]),pet.profileId,(t,v)=>t[petField].profileId=v,`召喚するペット ${petIndex+1}`));card.append(row);
    const details=node('details');details.open=expanded.has(petField);details.append(node('summary',`ペット装備を選択（${pet.equipmentIds.filter(Boolean).length}/3）`));
    const list=node('div',undefined,'doping-pet-list');
    const equipment=model().petEquipmentForTarget(current,catalog);
    for(let index=0;index<3;index++){const row=node('div',undefined,'doping-row');row.append(node('label',`装備枠 ${index+1}`));
      const choices=[['','未装備'],...equipment.map(item=>[item.id,item.name])];
      row.append(select(choices,pet.equipmentIds[index],(t,v)=>t[petField].equipmentIds[index]=Number(v)||null,`ペット${petIndex+1} 装備 ${index+1}`));
      const item=(catalog.equipment||[]).find(x=>x.id===pet.equipmentIds[index]);if(item?.icon)row.append(icon(item.icon));
      if(item)row.append(node('span','主人補正：'+(Object.entries(item.ownerStats||{}).map(([k,n])=>`${k.toUpperCase()} ${n} × ${profile?.multiplier??'—'} = ${profile?n*profile.multiplier:'—'}`).join(' / ')||'なし'),'doping-help'));list.append(row);
    }
    details.append(list);card.append(details);
    }
    box.append(node('p','同じ装備も3枠分を加算。2匹目はオルタリエのみ。ビタは素の能力値を参照します。','doping-help'));
  }
  function validateContext(c){
    const errors=[],constraints=window.CHOC_BOOST_OPTIMIZER_CONSTRAINTS;if(!constraints)return ['装着条件の原本台帳を読み込めません。'];
    for(const field of ['equips','subEquip'])for(const slot of model().slots){const id=c[field][slot];if(!id)continue;const item=app().state.itemMap.get(id);
      if(!item){errors.push('保存した装備が現在の台帳にありません。');continue;}
      const jobs=constraints.jobAllowedByItem[id];if(item.slot!==slot||item.lv>c.charLevel||item.lv_to<c.charLevel||(item.sex!==-1&&item.sex!==(c.charGender==='♀'?1:0))||(jobs&&!jobs.includes(c.job.id)))errors.push(`${item.name}は現在の職業・性別・レベルでは装着できません。`);
      if(field==='subEquip'&&c.job.rank!==4)errors.push('サブ装備には4次職が必要です。');
    }return [...new Set(errors)];
  }
  function adapters(){return {boost:window.ChocBoost,baseline:c=>app().getBoostBaseline(c),wings:window.CHOC_DOPING_WINGS?.wings||[],validateContext,pets:window.CHOC_DOPING_PETS,engine:window.ChocBoostEngine};}
  function showStats(v){for(const [k,id]of Object.entries({hp:'Hp',sp:'Mp',atk:'Atk',def:'Def',mat:'Mat',mdf:'Mdf'}))byId('simFinal'+id).textContent=v[k].toLocaleString();
    for(const k of ['pow','int','spd','vit','luk'])byId('simTotal'+k[0].toUpperCase()+k.slice(1)).textContent=(v[k]-app().state.charStats[k]).toLocaleString();
  }
  function render(){
    if(!ready)return false;
    if(!current){
      byId('dopingCharacterHeading').textContent='キャラ';
      for(const k of ['pow','int','spd','vit','luk']){
        const cell=byId('statBase'+k[0].toUpperCase()+k.slice(1));
        cell.textContent=app().state.charStats[k].toLocaleString();cell.removeAttribute('title');
      }
      const bar=byId('dopingStatusControls');bar.hidden=app().state.activeCharTab!=='status';
      const evaluation=model().selectedIncreases(workspace,capture(),selected,adapters());
      const result=model().addIncreases(app().getBoostBaseline(),evaluation,adapters());
      bar.replaceChildren(node('h3','使用するドーピング'));
      const row=node('div',undefined,'doping-status-checks');
      for(const key of model().targets){
        const label=node('label',undefined,'doping-check'),input=node('input');input.type='checkbox';input.checked=selected[key];input.dataset.target=key;
        input.addEventListener('change',()=>{selected[key]=input.checked;persist();app().renderSimulator();});
        const title=key==='hp'?'HP（エル羽）':labels[key];input.setAttribute('aria-label',title+'を使用');label.append(input);
        const item=key==='hp'?window.CHOC_DOPING_WINGS?.wings.find(w=>w.id==='el'):window.ChocBoost.items.get(model().liquids[key]);if(item?.icon)label.append(icon(item.icon));
        label.append(node('span',title));if(selected[key])label.append(node('strong',evaluation.results[key]?.complete?'+'+evaluation.increase[key].toLocaleString():'計算エラー'));row.append(label);
      }
      bar.append(row,node('p','チェックしたタブの上昇量だけを、現在の装備ステータスへ加算します。','doping-help'));
      if(Object.values(evaluation.results).some(r=>r.liquidPlus?.active))bar.append(node('p','リキッドプラスは通常の上昇量に倍率を掛けた参考値です。端数は丸める前の値を表示します。','doping-help'));
      if(!result.complete)bar.append(node('p','計算エラーのため、チェックした上昇量は反映していません。','doping-error'),...result.errors.map(e=>node('p',e.message||String(e),'doping-error')));
      else showStats(result.finalStats);
      byId('boostTotalsNotice').hidden=true;byId('boostEquipmentHeading').textContent='装備';
      persist();return true;
    }
    stash();const panel=document.querySelector('.simulator-panel');panel.classList.add('doping-active');document.body.classList.add('has-doping-workspace');
    if(byId('dopingPet').querySelectorAll('[data-pet-field]').length!==model().petCount(capture()))renderPetControls();
    for(const id of ['dopingHeading','dopingEffects','dopingPet','dopingFooter'])byId(id).hidden=false;byId('dopingStatusControls').hidden=true;
    byId('dopingHeading').querySelector('h3').textContent=labels[current]+'専用装備';
    byId('dopingHeading').querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===view)));
    document.querySelectorAll('#charTabsBar .choc-tab-btn').forEach(b=>b.classList.toggle('active',b.dataset.tab==='doping-'+current));
    byId('boostEquipmentHeading').textContent='装備';byId('boostTotalsNotice').hidden=true;
    const r=model().calculateTab(current,workspace.tabs[current],capture(),adapters());
    const owner=r.context?.petOwnerStats;
    if(owner&&r.baseline?.input)for(const [k,suffix]of Object.entries({hp:'Hp',sp:'Mp',atk:'Atk',def:'Def',mat:'Mat',mdf:'Mdf'}))byId('simFinal'+suffix).textContent=r.baseline.input[k].toLocaleString();
    byId('dopingCharacterHeading').textContent='キャラ＋ヌシ';
    for(const k of ['pow','int','spd','vit','luk']){
      const cell=byId('statBase'+k[0].toUpperCase()+k.slice(1)),base=app().state.charStats[k];
      cell.textContent=owner?(base+(owner[k]||0)).toLocaleString():'—';
      cell.title=`素の能力値（ビタの参照元）：${base} / ヌシステ：${owner?(owner[k]||0):'未確定'}`;
    }
    byId('dopingPetTotal').textContent=owner?'ヌシステ合計：'+(Object.entries(owner).filter(([,n])=>n!==0).map(([k,n])=>`${k.toUpperCase()} ${n>=0?'+':''}${n.toLocaleString()}`).join(' / ')||'補正なし'):'ヌシステ合計：設定を確認してください';
    const errors=[...r.errors,...model().validateTabs(workspace,window.CHOC_DOPING_WINGS?.wings||[])];
    byId('dopingErrors').hidden=errors.length===0;byId('dopingErrors').replaceChildren(...errors.map(e=>node('p',e.message||String(e))));
    byId('dopingSave').disabled=errors.length>0;
    const strip=byId('dopingIncreases');strip.replaceChildren(node('strong','ドーピング上昇値'));
    for(const k of model().targets){const n=r.increase?.[k];strip.append(node('span',`${k.toUpperCase()} ${n===undefined?'—':(n>=0?'+':'')+n.toLocaleString()}`));}
    if(r.liquidPlus){
      const plus=r.liquidPlus;
      const detail=plus.active
        ? `${plus.name} SLv${plus.level}：通常 ${plus.base.toLocaleString()} × ${100+plus.rate}％ ＝ ${plus.enhanced.toLocaleString()}（丸め前の参考値）`
        : `${plus.name}：飲む時点で3分経過済み（強化なし）`;
      strip.append(node('small',detail,'doping-help'));
    }
    byId('dopingStatus').textContent='編集内容は自動保存します。ステータスタブのチェックで上昇量を加算します。倍率・効果維持は参考計算です。';
    const details=byId('dopingDetails');const wasOpen=details.open;details.replaceChildren(node('summary','計算の詳細・使用時装備'));
    const ol=node('ol');for(const [index,step] of (r.plan||[]).entries()){const entry=(step.kind==='skill'?window.ChocBoost.skills:window.ChocBoost.items).get(step.id);const back=app().state.itemMap.get(step.context?.equips?.back);const result=r.result?.steps[index];
      const captured=result?.captured?Object.entries(result.captured).filter(([,n])=>n!==0).map(([k,n])=>`${k.toUpperCase()} ${n>=0?'+':''}${n.toLocaleString()}`).join(' / '):'';
      const reference=step.id===907019&&result?` / 発動前POW ${result.before.pow.toLocaleString()} → POW加算 ${result.captured?.pow??'—'}（参考式30%）`:'';
      const amountLabel=r.liquidPlus?.active&&result?.effect?.type==='liquid'?'通常の上昇量':'保存上昇量';
      ol.append(node('li',`${entry?.name||'未対応'}（背中：${back?.name||'未装備'}）${reference}${captured?' / '+amountLabel+'：'+captured:''}`));}details.append(ol,...(r.limitations||[]).map(x=>node('p',x)));details.open=wasOpen;
    persist();return true;
  }
  function normalStateData(data){if(!ready)return data;stash();persist();if(!current)return data;return {...data,currentEquip:clone(normalGear.equips),subEquip:clone(normalGear.subEquip),reinforce:clone(normalGear.reinforce),subReinforce:clone(normalGear.subReinforce),specialCore:clone(normalGear.specialCore),slate:clone(normalGear.slate)};}
  function disableApplied(){selected=Object.fromEntries(model().targets.map(k=>[k,false]));if(ready)persist();}
  function applyMannequin(set){if(!current)return false;workspace.tabs[current].context=model().mannequinGear(set);restore(workspace.tabs[current].context);persist();controls();app().renderSimulator();window.avatarRenderer?.update();return true;}
  window.ChocDopingUI={init,open,leave,render,normalStateData,disableApplied,applyMannequin,active:()=>current,isApplied:()=>Object.values(selected).some(Boolean)};
})();
