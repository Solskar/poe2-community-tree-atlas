/* Conservative jewel effect preview. Unsupported lines remain visible and are never applied. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasJewelEffects=api})(typeof globalThis==='object'?globalThis:this,()=>{
'use strict';
const attributes=['Strength','Dexterity','Intelligence'];
const types=['Physical Damage','Cold Damage','Lightning Damage','Fire Damage','Chaos Damage','Elemental Damage','Life','Mana','Energy Shield','Armour'];
const title=s=>[...attributes,...types].find(x=>x.toLowerCase()===s.toLowerCase());
function parse(text){
 const rules=[],unsupported=[];
 for(const raw of String(text||'').split(/\r?\n/)){const line=raw.trim();if(!line)continue;let m;
  if((m=line.match(/^(Small|Notable) Passive Skills in Radius also grant (.+)$/i)))rules.push({kind:'add',target:m[1].toLowerCase(),text:m[2],line});
  else if((m=line.match(/^(\d+(?:\.\d+)?)% increased Effect of (Small|Notable) Passive Skills in Radius$/i)))rules.push({kind:'scale',target:m[2].toLowerCase(),value:Number(m[1]),line});
  else if((m=line.match(/^(Strength|Dexterity|Intelligence) from Passives in Radius is Transformed to (Strength|Dexterity|Intelligence)$/i))&&title(m[1])!==title(m[2]))rules.push({kind:'attribute',from:title(m[1]),to:title(m[2]),factor:1,line});
  else if((m=line.match(/^Increases and Reductions to (Life|Energy Shield|Physical Damage|Cold Damage|other Damage Types) in Radius are Transformed to apply to (Energy Shield|Armour|Mana|Cold Damage|Physical Damage|Fire Damage)(?: at (\d+(?:\.\d+)?)% of their value)?$/i))){
   const from=m[1].toLowerCase(),to=m[2].toLowerCase(),pair=from+'>'+to,allowed=['life>energy shield','energy shield>armour','life>mana','physical damage>cold damage','cold damage>physical damage','other damage types>fire damage'];
   if(allowed.includes(pair))rules.push({kind:'convert',from:from==='other damage types'?['Physical Damage','Cold Damage','Lightning Damage','Chaos Damage','Elemental Damage']:[title(m[1])],to:title(m[2]),factor:m[3]===undefined?1:Number(m[3])/100,line});else unsupported.push(line);
  }else if(/^Notable Passive Skills in Radius grant nothing$/i.test(line))rules.push({kind:'remove',target:'notable',line});
  else if((m=line.match(/^Notable Passive Skills in Radius are Transformed to instead grant:\s*(.+)$/i)))rules.push({kind:'replace',target:'notable',text:m[1],line});
  else unsupported.push(line);
 }
 return {rules,unsupported};
}
const applies=(r,kind)=>r.target===kind;
const number=n=>String(Math.round(n*10000)/10000);
function evaluate(kind,lines,rules){
 const base=[...lines],changes=[],added=[],notes=[];
 const scales=rules.filter(r=>r.kind==='scale'&&applies(r,kind));
 const adds=rules.filter(r=>r.kind==='add'&&applies(r,kind));
 const repl=rules.filter(r=>['remove','replace'].includes(r.kind)&&applies(r,kind));
 const conv=rules.filter(r=>['attribute','convert'].includes(r.kind));
 if(repl.length){
  if(repl.length!==1||scales.length||adds.length||conv.length){notes.push('Overlapping replacement rules: manual review');return {changes,added,notes,affected:false}}
  changes.push({before:base.join(' · ')||'Unknown',after:repl[0].kind==='remove'?'No effect':repl[0].text,kind:'replace'});
 }else{
  for(const r of adds)added.push(r.text);
  const factor=1+scales.reduce((s,r)=>s+r.value,0)/100;
  for(const line of base){
   let m,choices=[];
   for(const r of conv){
    if(r.kind==='attribute'&&(m=line.match(/^([+-]?\d+(?:\.\d+)?) to (Strength|Dexterity|Intelligence)$/i))&&title(m[2])===r.from)choices.push({after:(Number(m[1])>=0?'+':'')+number(Number(m[1])*r.factor)+' to '+r.to,kind:'conversion'});
    if(r.kind==='convert'&&(m=line.match(/^(\d+(?:\.\d+)?)% (increased|reduced) (.+)$/i))){
     const suffix=m[3].replace(/^maximum /i,'');if(r.from.some(v=>v.toLowerCase()===suffix.toLowerCase()))choices.push({after:number(Number(m[1])*r.factor)+'% '+m[2]+' '+(r.to==='Life'||r.to==='Mana'||r.to==='Energy Shield'?'maximum ':'')+r.to,kind:'conversion'});
    }
   }
   if(choices.length>1){notes.push('Overlapping conversions: '+line);continue}
   if(choices.length&&scales.length){notes.push('Conversion plus increased effect: '+line+' (manual review)');continue}
   if(choices.length){changes.push({before:line,...choices[0]});continue}
   if(scales.length){
    // Only simple single-number additive/flat stats; never infer rounding or scale conditional text.
    if((m=line.match(/^([+-]?\d+(?:\.\d+)?)(% (?:increased|reduced) [^0-9]+| to [^0-9]+)$/i))&&!/\b(?:if|when|while|per|for each|against|during|recently|nearby|with|without)\b/i.test(m[2])){
     changes.push({before:line,after:(m[1].startsWith('+')?'+':'')+number(Number(m[1])*factor)+m[2],kind:'scale'});
    }else notes.push('Effect requires manual review: '+line)
   }
  }
  if(scales.length&&!base.length)notes.push('Original modifiers unknown');
 }
 return {changes,added,notes,affected:changes.length>0||added.length>0||scales.length>0||repl.length>0};
}
// Deliberately narrow additive ledger, not a character-stat engine.
const statNames=['Damage','Physical Damage','Cold Damage','Fire Damage','Lightning Damage','Chaos Damage','Elemental Damage','Attack Damage','Spell Damage','Melee Damage','Projectile Damage','Attack Speed','Cast Speed','Movement Speed','maximum Life','maximum Mana','maximum Energy Shield','Armour','Evasion Rating','Accuracy Rating','Area of Effect','Critical Hit Chance','Mana Regeneration Rate','Life Regeneration Rate'];
function additive(line){
 let m=line.match(/^(\d+(?:\.\d+)?)% (increased|reduced) (.+)$/i);
 if(m){const name=statNames.find(x=>x.toLowerCase()===m[3].toLowerCase());if(name)return {key:'% '+name,value:Number(m[1])*(m[2].toLowerCase()==='reduced'?-1:1)}}
 m=line.match(/^([+-]\d+(?:\.\d+)?) to (Strength|Dexterity|Intelligence|maximum Life|maximum Mana|maximum Energy Shield)$/i);
 if(m){const name=[...attributes,'maximum Life','maximum Mana','maximum Energy Shield'].find(x=>x.toLowerCase()===m[2].toLowerCase());return {key:name,value:Number(m[1])}}
 return null;
}
function delta(effect,base){
 const values=new Map(),unresolved=[];
 const bump=(line,sign)=>{const a=additive(line);if(!a){unresolved.push((sign>0?'+ ':'− ')+line);return}values.set(a.key,(values.get(a.key)||0)+sign*a.value)};
 for(const line of effect.added)bump(line,1);
 for(const c of effect.changes){
  if(c.kind==='replace'){if(!base.length){unresolved.push('Unknown original: '+c.after);continue}const parts=c.after==='No effect'?[]:[c.after];if(!base.every(additive)||!parts.every(additive)){unresolved.push(c.before+' → '+c.after);continue}base.forEach(l=>bump(l,-1));parts.forEach(l=>bump(l,1));continue}
  if(!additive(c.before)||!additive(c.after)){unresolved.push(c.before+' → '+c.after);continue}
  bump(c.before,-1);bump(c.after,1);
 }
 unresolved.push(...effect.notes);return {values,unresolved};
}
function roll(text,which){return text.replace(/\((-?\d+(?:\.\d+)?)-(-?\d+(?:\.\d+)?)\)/g,(_,lo,hi)=>which==='min'?lo:hi)}
// Build-wide ledger: preserve evidence buckets, never merge overlapping jewel effects.
function summarizeBuild(nodes){
 const totals=new Map(),unresolved=[],coverage={nodes:nodes.length,known:0,overlap:0};
 function put(key,bucket,value){if(!totals.has(key))totals.set(key,Object.create(null));const row=totals.get(key);row[bucket]=(row[bucket]||0)+value}
 for(const n of nodes){
  const lines=Array.isArray(n.lines)?n.lines:[],bucket=n.bucket;
  if(lines.length)coverage.known++;
  else unresolved.push({id:n.id,name:n.name,bucket,text:'Unknown original modifiers'});
  for(const line of lines){const v=additive(line);if(v)put(v.key,bucket,v.value);else unresolved.push({id:n.id,name:n.name,bucket,text:line})}
  const effects=(n.effects||[]).filter(e=>e.affected||e.notes.length||e.added.length||e.changes.length);
  if(effects.length>1){coverage.overlap++;unresolved.push({id:n.id,name:n.name,bucket,text:'Overlapping jewel effects — excluded from jewel totals'});continue}
  if(effects.length===1){const d=delta(effects[0],lines);for(const [key,value] of d.values)put(key,'jewel:'+bucket,value);for(const text of d.unresolved)unresolved.push({id:n.id,name:n.name,bucket:'jewel:'+bucket,text})}
 }
 return {totals,unresolved,coverage};
}
return {parse,evaluate,delta,roll,summarizeBuild};
});
