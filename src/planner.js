/* Independent, experimental point planner; never writes contribution records. */
(()=>{
'use strict';
const words={
modePlanner:['6 · Simuler un build','6 · Build planner','6 · Build-Planer'],
plannerTitle:['Répartition des points · aperçu','Preview point allocation','Vorschau-Punkteverteilung'],
plannerHelp:['Clique sur un repère de départ à droite (supposé gratuit), puis sur un passif pour ajouter le chemin le plus court. Reclique sur un passif alloué pour le retirer si le reste reste connecté. Les valeurs 1.0 et le vrai départ ne sont pas garantis.','Click a starting marker on the right (assumed free), then a passive to add the shortest route. Click an allocated node to remove it if the rest stays connected. Final stats and actual class starts are not guaranteed.','Wähle rechts einen Startpunkt (als kostenlos angenommen), dann einen Knoten für den kürzesten Pfad. Erneut klicken entfernt ihn, wenn der Rest verbunden bleibt. Werte und Klassenstarts sind nicht bestätigt.'],
plannerBudget:['Budget de points','Point budget','Punktebudget'],plannerPolicy:['Connexions','Connections','Verbindungen'],plannerConfirmed:['Confirmées uniquement','Confirmed only','Nur bestätigte'],plannerProjected:['Inclure les projections historiques','Include historical projections','Historische Projektionen einbeziehen'],plannerStart:['Repère de départ','Starting marker','Startmarkierung'],plannerUsed:['Points utilisés / budget','Points used / budget','Punkte / Budget'],plannerJewels:['Joyaux candidats','Jewel candidates','Juwelenkandidaten'],plannerRisk:['Liens projetés utilisés','Projected links used','Verwendete projizierte Verbindungen'],plannerReset:['Réinitialiser le build','Reset build','Build zurücksetzen'],plannerExport:['Exporter le build JSON','Export build JSON','Build-JSON exportieren'],ascClass:['Classe d’ascendance','Ascendancy class','Aufstiegsklasse'],ascTree:['Ascendance historique 0.5','Historical ascendancy 0.5','Historischer Aufstieg 0.5'],ascBudget:['Budget d’ascendance','Ascendancy budget','Aufstiegspunkte'],ascCenter:['Centrer l’ascendance','Center ascendancy','Aufstieg zentrieren'],ascReset:['Réinitialiser l’ascendance','Reset ascendancy','Aufstieg zurücksetzen'],ascHelp:['Disque central : arbre historique 0.5 uniquement. Cliquez pour allouer les chemins ; les choix exclusifs et variantes nécessitent une vérification manuelle. Aucun point d’ascendance ne consomme le budget principal.','Central disc: historical 0.5 tree only. Click to allocate paths; exclusive choices and variants require manual review. Ascendancy points do not consume the main budget.','Mittlerer Kreis: nur historischer Baum 0.5. Pfade per Klick wählen; exklusive Optionen und Varianten manuell prüfen. Separates Punktebudget.']};
Object.assign(words,{
modePlanner:['Ouvrir le simulateur ↗','Open build planner ↗','Build-Planer öffnen ↗'],
modeReview:['3 · Vérifier les correspondances incertaines','3 · Verify uncertain matches','3 · Unsichere Zuordnungen prüfen'],
arbTitle:['Modérer les contributions importées','Moderate imported contributions','Importierte Beiträge moderieren'],
plannerTitle:['Simulateur de build','Build planner','Build-Planer'],
plannerVersion:['Version de l’arbre','Tree version','Baumversion'],
plannerHistorical:['0.5 · Historique','0.5 · Historical','0.5 · Historisch'],
plannerPreview:['1.0 · Aperçu','1.0 · Preview','1.0 · Vorschau'],
plannerHelp:['Clique sur le premier passif : il coûte 1 point. Puis clique sur une cible pour allouer le chemin le plus court. Le départ de classe et les règles 1.0 restent à vérifier.','Click your first passive: it costs 1 point. Then click a target to allocate the shortest route. Class-start connectivity and 1.0 rules remain unverified.','Wähle den ersten Passivknoten: Er kostet 1 Punkt. Wähle dann ein Ziel für den kürzesten Pfad. Klassenstart und 1.0-Regeln sind nicht bestätigt.'],
plannerBack:['Retour à l’Atlas','Back to Atlas','Zurück zum Atlas'],
plannerJewels:['Joyaux alloués (candidats en 1.0)','Allocated jewels (candidates in 1.0)','Gewählte Juwelen (1.0-Kandidaten)']
});
Object.assign(words,{
radiusEnabled:['Rayon des joyaux','Jewel radius tool','Juwelenradius'],
radiusHelp:['Active cet outil puis clique sur un socket pour afficher ou retirer son cercle, sans allouer de points.','Enable and click a jewel socket to toggle its circle without allocating points.','Aktivieren und einen Juwelensockel anklicken, ohne Punkte zu vergeben.'],
radiusPreset:['Taille','Radius','Radius'],radiusSmall:['Petit · 1000','Small · 1000','Klein · 1000'],radiusMedium:['Moyen · 1150','Medium · 1150','Mittel · 1150'],radiusLarge:['Grand · 1300','Large · 1300','Groß · 1300'],radiusVeryLarge:['Très grand · 1500','Very large · 1500','Sehr groß · 1500'],radiusCustom:['Personnalisé / anneau','Custom / annulus','Benutzerdefiniert / Ring'],radiusOuter:['Rayon extérieur','Outer radius','Außenradius'],radiusInner:['Rayon intérieur','Inner radius','Innenradius'],radiusIncrease:['Rayon augmenté (%)','Increased radius (%)','Erhöhter Radius (%)'],radiusClear:['Effacer les cercles','Clear circles','Kreise löschen']
});
Object.assign(words,{
uiData:['Données et sauvegardes','Data & backups','Daten und Sicherungen'],
uiView:['Options d’affichage','View options','Ansichtsoptionen'],
uiMapping:['Cartographie','Mapping','Kartierung'],
uiAsc:['Ascendance · référence historique','Ascendancy · historical reference','Aufstieg · historische Referenz'],
uiQuickSettings:['Réglages','Settings','Einstellungen'],
uiQuickJewels:['Rayons des joyaux','Jewel radii','Juwelenradien'],
uiQuickPoints:['Points','Points','Punkte'],
uiQuickAsc:['Ascendance','Ascendancy','Aufstieg'],
uiQuickRisk:['Projections','Projections','Projektionen']
});
Object.assign(words,{
jewelEffectTitle:['Effets du joyau · simulation','Jewel effects · preview','Juweleneffekte · Vorschau'],
jewelEffectHelp:['Colle les affixes anglais du joyau pour ce socket. Les ajouts, augmentations d’effet et conversions reconnues sont distingués ; les valeurs inconnues et les interactions complexes restent à vérifier.','Paste English jewel modifier lines for this socket. Recognized additions, effect increases and conversions are shown separately; unknown values and complex interactions require review.','Englische Juwelenmodifikatoren für diesen Sockel einfügen. Erkannte Zusätze, Effektsteigerungen und Umwandlungen werden getrennt angezeigt.'],
jewelEffectTarget:['Socket à configurer','Socket to configure','Sockel auswählen'],jewelEffectExample:['Exemple fictif Time-Lost','Sample Time-Lost (illustrative)','Time-Lost-Beispiel (fiktiv)'],jewelEffectClear:['Effacer les affixes','Clear modifiers','Modifikatoren löschen'],jewelEffectLines:['Affixes du joyau (anglais)','Jewel modifiers (English)','Juwelenmodifikatoren (Englisch)']
});
Object.assign(words,{
uiQuickJewels:['Analyse des joyaux','Jewel analysis','Juwelenanalyse'],
radiusEnabled:['Activer le rayon des joyaux','Enable jewel radius preview','Juwelenradius aktivieren'],
poolBase:['Pool Time-Lost historique','Historical Time-Lost pool','Historischer Time-Lost-Pool'],
poolAll:['Toutes les bases','All bases','Alle Basen'],
poolCandidate:['Tester un affixe alternatif','Preview one alternative','Alternative testen'],
poolRoll:['Valeur du roll','Roll value','Wurfwert'],
poolHelp:['Pool PoB historique : les options sont alternatives, non cumulées. Le filtre indique les bases compatibles d’après les poids positifs exportés, pas les combinaisons garanties en 1.0.','Historical PoB pool: options are alternatives, not cumulative. Base filter uses exported positive weights; combinations and 1.0 availability are not guaranteed.','Historischer PoB-Pool: Alternativen, nicht kumulativ. Basen nach positiven Gewichten; 1.0 nicht bestätigt.'],
poolCustom:['Autres transformations possibles (une alternative par ligne, non cumulées)','Other possible outcomes (one alternative per line; not summed)','Andere mögliche Ergebnisse (eine Alternative pro Zeile, nicht addiert)']
});
Object.assign(words,{
jewelCoverageJump:['Voir les passifs couverts','View coverage','Abgedeckte Knoten anzeigen'],
radiusSmall:['Petit','Small','Klein'],radiusMedium:['Moyen','Medium','Mittel'],radiusLarge:['Grand','Large','Groß'],radiusVeryLarge:['Très grand','Very large','Sehr groß'],
jewelVisualHint:['Clique sur un socket de l’arbre. Sélectionne ensuite un affixe pour explorer ses effets.','Click a socket on the tree, then choose a modifier to explore its effects.','Wähle einen Sockel im Baum und danach einen Modifikator.'],
jewelAdvancedRadius:['Rayon personnalisé','Custom radius','Benutzerdefinierter Radius'],
jewelCompareCircles:['Autres cercles','Other circles','Andere Kreise'],
jewelConfiguredLabel:['Affixes du joyau (facultatif)','Enter jewel modifiers (optional)','Juwelenmodifikatoren (optional)'],
jewelPoolNote:['Pool historique, non confirmé pour la 1.0.','Historical pool, not confirmed for 1.0.','Historischer Pool, für 1.0 nicht bestätigt.'],
jewelAffixSearch:['Chercher un affixe','Find an affix','Modifikator suchen'],
jewelAffixSearchPh:['Chaos, attack speed…','Chaos, attack speed…','Chaos, attack speed…'],
jewelEffectTarget:['Socket sélectionné','Selected socket','Gewählter Sockel'],
poolBase:['Base Time-Lost','Time-Lost base','Time-Lost-Basis'],
poolCandidate:['Affixe à visualiser','Modifier to preview','Modifikator zur Vorschau']
});
for(const [k,v] of Object.entries(words)){I[k]=v.slice(0,2);DE_UI[k]=v[2]}
const msg=(fr,en,de)=>lang==='fr'?fr:lang==='de'?de:en;
let root=null,chosen=new Set(),past=[],ascChosen=new Set(),ascTree=null,ascNodes=[],cache=null;
const dedicated=new URLSearchParams(location.search).get('view')==='planner';
const activeSide=()=>$('plannerVersion').value==='0.5'?0:1;
const mainCost=set=>set.size;
// Historical GGG coordinates: pixel = world * .077 + translation.
// PoB Data.lua radii are multiplied by PassiveTreeJewelDistanceMultiplier (1.2).
// The same registration is only an approximation on the 1.0 preview.
const radiusScale=.077*1.2,radiusCenters=new Set(),radiusColors=['#78cfff','#c8a0ff','#82e4b7','#ffab75','#f4e47f','#f38fb7'];
function radiusValues(){
 const outer=Number($('radiusOuter').value),inner=Number($('radiusInner').value),increase=Number($('radiusIncrease').value);
 if(!Number.isFinite(outer)||!Number.isFinite(inner)||!Number.isFinite(increase)||outer<=0||outer>5000||inner<0||inner>=outer||increase< -99||increase>300)return null;
 const scale=radiusScale*(1+increase/100);
 return {inner,outer,increase,innerPx:inner*scale,outerPx:outer*scale};
}
function covered(center,n,r){const dx=n.x-center.x,dy=n.y-center.y,d=dx*dx+dy*dy;return n.id!==center.id&&d>=r.innerPx*r.innerPx-1e-8&&d<=r.outerPx*r.outerPx+1e-8}
function radiusCandidates(center,r){return [...cache.nodes.values()].filter(n=>covered(center,n,r)&&n.kind!=='decorative'&&n.kind!=='class_start')}
const jewelEffects=new Map(),poolSettings=new Map();
const poolDefault=()=>({base:'all',candidate:'',roll:'max',custom:''});
function selectedPool(id){return poolSettings.get(id)||poolDefault()}
function poolEntries(base){return JEWEL_POOL.entries.filter(e=>base==='all'||e.bases.includes('radius_jewel')||e.bases.includes(base))}
function syncOptions(select,options,value){const same=select.options.length===options.length&&options.every((o,i)=>select.options[i].value===o[0]&&select.options[i].text===o[1]);if(!same)select.replaceChildren(...options.map(([v,t])=>new Option(t,v)));if(select.value!==value)select.value=value}
function effectConfig(){
 const select=$('jewelEffectSocket'),prev=select.value,ids=[...radiusCenters].filter(id=>cache?.nodes.get(id)?.kind==='jewel'),id=ids.includes(prev)?prev:ids[0]||'';
 syncOptions(select,ids.map(id=>[id,id]),id);
 const input=$('jewelEffectLines'),value=jewelEffects.get(id)||'';if(input.value!==value)input.value=value;
 $('jewelEffectControls').hidden=!$('radiusEnabled').checked||!id;
 const parsed=AtlasJewelEffects.parse(value);$('jewelEffectStatus').textContent=parsed.rules.length+' '+msg('affixes reconnus','recognized modifiers','erkannte Modifikatoren')+(parsed.unsupported.length?' · '+msg('Non simulés : ','Not simulated: ','Nicht simuliert: ')+parsed.unsupported.join(' | '):'');
 const p=selectedPool(id);$('jewelPoolBase').value=p.base;$('jewelPoolRoll').value=p.roll;const custom=$('jewelCustomPool');if(custom.value!==p.custom)custom.value=p.custom;
 const query=$('jewelAffixSearch').value.trim().toLowerCase();
 const entries=poolEntries(p.base).filter(e=>e.id===p.candidate||!query||e.text.toLowerCase().includes(query)).sort((a,b)=>Number(b.target==='notable')-Number(a.target==='notable')||a.text.localeCompare(b.text));
 const options=[['',msg('Choisir un affixe…','Choose a modifier…','Modifikator auswählen…')],...entries.map(e=>[e.id,e.text])];syncOptions($('jewelPoolCandidate'),options,options.some(o=>o[0]===p.candidate)?p.candidate:'');
 $('jewelPoolRoll').closest('label').hidden=!$('jewelPoolCandidate').value;
 $('jewelCompareCircles').closest('label').hidden=ids.length<2;$('jewelCoverageJump').disabled=!id;
}
$('jewelEffectSocket').onchange=()=>{radiusSummary();requestDraw()};
$('jewelCompareCircles').onchange=requestDraw;
$('jewelCoverageJump').onclick=()=>$('jewelRadiusPanel').scrollIntoView({block:'start'});
$('jewelAffixSearch').oninput=effectConfig;
$('jewelEffectLines').oninput=()=>{const id=$('jewelEffectSocket').value;if(id)jewelEffects.set(id,$('jewelEffectLines').value);radiusSummary()};
$('jewelEffectExample').onclick=()=>{const id=$('jewelEffectSocket').value;if(id){jewelEffects.set(id,'Notable Passive Skills in Radius also grant 5% increased Chaos Damage');radiusSummary()}};
$('jewelEffectClear').onclick=()=>{jewelEffects.delete($('jewelEffectSocket').value);radiusSummary()};
for(const [id,field] of [['jewelPoolBase','base'],['jewelPoolCandidate','candidate'],['jewelPoolRoll','roll'],['jewelCustomPool','custom']]){
 $(id)[field==='custom'?'oninput':'onchange']=()=>{const socket=$('jewelEffectSocket').value;if(!socket)return;const p={...selectedPool(socket),[field]:$(id).value};if(field==='base')p.candidate='';poolSettings.set(socket,p);radiusSummary()}
}
function radiusSummary(){
 const out=$('radiusResults'),openGroups=new Set([...out.querySelectorAll('details[open][data-group]')].map(e=>e.dataset.group));out.replaceChildren();effectConfig();
 if(!$('radiusEnabled').checked||!cache)return;
 const r=radiusValues(),L=msg;
 const el=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e};

 if(!r){out.textContent=L('Rayons invalides : 0 ≤ intérieur < extérieur.','Invalid radii: 0 ≤ inner < outer.','Ungültige Radien: 0 ≤ innen < außen.');return}
 out.append(el('p',activeSide()===0?L('Géométrie et valeurs historiques 0.5.','Historical 0.5 geometry and values.','Historische Geometrie und Werte 0.5.'):L('Aperçu 1.0 : couverture approximative, valeurs historiques non confirmées.','1.0 preview: approximate coverage, unconfirmed historical values.','1.0-Vorschau: ungefähre Abdeckung, historische Werte nicht bestätigt.'),'muted'));
 const kinds=['small','attribute','notable','keystone','jewel','other'],labels=[L('Petits','Small','Klein'),L('Attributs','Attributes','Attribute'),L('Notables','Notables','Notables'),L('Keystones','Keystones','Keystones'),L('Joyaux','Sockets','Sockel'),L('Autres / inconnus','Other / unknown','Andere / unbekannt')];
 const kind=n=>{if(n.kind==='small'){const old=activeSide()===0?n:(n.oldId&&OLD[n.oldId.slice(1)]);if(old&&/^(attribute|strength|dexterity|intelligence)$/i.test(old.name||'')&&old.stats?.length===1&&/^\+\d+ to (?:any )?(?:Attribute|Strength|Dexterity|Intelligence)$/i.test(clean(old.stats[0])))return 'attribute'}return kinds.slice(0,-1).includes(n.kind)?n.kind:'other'};
 const category=n=>labels[kinds.indexOf(kind(n))];
 const sourceLabels={historical:'0.5',observed:L('Tooltip rapporté 1.0','Reported 1.0 tooltip','Gemeldeter 1.0-Tooltip'),reported:L('Source officielle rapportée','Reported official source','Gemeldete offizielle Quelle'),estimated:L('Estimation','Estimate','Schätzung'),projected:L('Projection 0.5','0.5 projection','0.5-Projektion')};
 function stats(n){
  const groups=activeSide()===0?[['historical',n.stats]]:[['observed',n.observedStats],['reported',n.reportedOfficialStats],['estimated',n.estimatedStats],['projected',n.projectedHistoricalStats]];
  for(const [source,lines] of groups)if(Array.isArray(lines)&&lines.some(x=>typeof x==='string'&&x.trim()))return {source,lines:[...new Set(lines.filter(x=>typeof x==='string'&&x.trim()).map(clean))]};
  return {source:null,lines:[]};
 }
 const records=[...radiusCenters].map((id,i)=>({id,i,center:cache.nodes.get(id)})).filter(x=>x.center?.kind==='jewel').map(x=>({...x,ns:radiusCandidates(x.center,r),parsed:AtlasJewelEffects.parse(jewelEffects.get(x.id)||'')}));
 if(!records.length){out.append(el('p',L('Clique sur un socket pour analyser sa couverture.','Click a socket to analyze its coverage.','Sockel anklicken, um die Abdeckung zu analysieren.')));return}
 const x=records.find(x=>x.id===$('jewelEffectSocket').value)||records[0],p=selectedPool(x.id),pool=poolEntries(p.base);
 const candidate=pool.find(e=>e.id===p.candidate),candidateText=candidate?AtlasJewelEffects.roll(candidate.text,p.roll):'',alternative=AtlasJewelEffects.parse(candidateText);
 const rows=x.ns.map(n=>{const st=stats(n),k=kind(n);return {n,...st,effect:AtlasJewelEffects.evaluate(k,st.lines,x.parsed.rules),alternative:AtlasJewelEffects.evaluate(k,st.lines,alternative.rules)}}).sort((a,b)=>Number(chosen.has(b.n.id))-Number(chosen.has(a.n.id))||(a.n.name||a.n.id).localeCompare(b.n.name||b.n.id));
 const section=el('section',undefined,'radiusSocketDetails');
 const heading=el('h3',x.id+' · '+L('Couverture du joyau','Jewel coverage','Juwelenabdeckung'));heading.style.borderLeft='3px solid '+radiusColors[x.i%radiusColors.length];heading.style.paddingLeft='8px';section.append(heading);
 const strip=el('div',undefined,'jewelSummaryStrip');
 for(const [label,value] of [[L('Notables','Notables','Notables'),rows.filter(q=>kind(q.n)==='notable').length],[L('Petits et attributs','Small & attributes','Kleine Knoten und Attribute'),rows.filter(q=>['small','attribute'].includes(kind(q.n))).length],[L('Total couverts','Total covered','Gesamt erfasst'),rows.length],[L('Alloués','Allocated','Gewählt'),rows.filter(q=>chosen.has(q.n.id)).length]]){const box=el('div');box.append(el('small',label),el('strong',String(value)));strip.append(box)}section.append(strip);
 section.append(el('p',(chosen.has(x.id)?L('Socket alloué','Socket allocated','Sockel gewählt'):L('Socket non alloué — aucun gain actuel','Socket not allocated — no current gains','Sockel nicht gewählt — kein aktueller Gewinn'))+' · '+rows.filter(q=>q.lines.length).length+' / '+rows.length+' '+L('passifs renseignés','passives with known modifiers','Knoten mit bekannten Modifikatoren'),'muted'));
 const grid=el('div',undefined,'jewelAnalysisGrid'),left=el('div'),right=el('aside',undefined,'jewelTotals');grid.append(left,right);section.append(grid);
 const activeField=candidate?'alternative':'effect',hasScenario=!!candidate||!!(jewelEffects.get(x.id)||'').trim();
 const scenarioName=candidate?candidateText:L('Affixes saisis','Entered modifiers','Eingegebene Modifikatoren');
 if(hasScenario)left.append(el('p',scenarioName,'muted'));else left.append(el('p',L('Choisis un affixe dans la barre au-dessus de l’arbre pour voir les transformations.','Choose a modifier above the tree to see potential transformations.','Wähle einen Modifikator über dem Baum, um mögliche Umwandlungen zu sehen.'),'muted'));
 function effectCell(effect){const e=el('div');for(const line of effect.added)e.append(el('div','+ '+line,'radiusEffect'));for(const c of effect.changes)e.append(el('div',c.before+' → '+c.after,c.kind==='conversion'||c.kind==='replace'?'radiusConversion':'radiusEffect'));for(const note of effect.notes)e.append(el('small',note,'radiusEvidence'));return e}
 function pairGroup(title,subset,group){
  if(!subset.length)return;
  const container=group==='notable'?left:el('details',undefined,'jewelGroup');
  const label=title+' · '+subset.length;
  if(group==='notable')left.append(el('h3',label));else {container.dataset.group=group;container.open=openGroups.has(group);container.append(el('summary',label));left.append(container)}
  const list=el('div',undefined,'jewelPairList'),head=el('div',undefined,'jewelPair jewelPairHead');head.append(el('div',L('Passifs · stats d’origine','Passives · original stats','Knoten · Basiswerte')),el('div',L('Effet possible du joyau','Potential jewel effect','Möglicher Juweleneffekt')));list.append(head);
  for(const q of subset){
   const pair=el('div',undefined,'jewelPair'),a=el('div'),b=el('div');
   a.append(el('strong',q.n.name||q.n.id));if(chosen.has(q.n.id))a.append(el('small',L(' · Alloué',' · Allocated',' · Gewählt'),'allocatedLabel'));
   if(q.lines.length)q.lines.forEach(line=>a.append(el('div',line)));else a.append(el('div',L('Stats inconnues','Unknown stats','Unbekannte Werte'),'muted'));
   a.append(el('small',sourceLabels[q.source]||'—','radiusEvidence'));
   const known=effectCell(q[activeField]);if(known.childNodes.length)b.append(known);else b.append(el('span','—','muted'));
   pair.append(a,b);list.append(pair);
  }
  container.append(list);
 }
 pairGroup(L('Notables','Notables','Notables'),rows.filter(q=>kind(q.n)==='notable'),'notable');
 pairGroup(L('Petits passifs et attributs','Small passives and attributes','Kleine Knoten und Attribute'),rows.filter(q=>['small','attribute'].includes(kind(q.n))),'small');
 pairGroup(L('Autres passifs','Other passives','Andere Knoten'),rows.filter(q=>!['notable','small','attribute'].includes(kind(q.n))),'other');
 function totals(title,field){
  right.append(el('h3',title));const sum=new Map(),notes=new Set();
  for(const q of rows){const result=AtlasJewelEffects.delta(q[field],q.lines);for(const [key,value] of result.values){if(!sum.has(key))sum.set(key,{current:0,potential:0});const v=sum.get(key);v.potential+=value;if(chosen.has(x.id)&&chosen.has(q.n.id))v.current+=value}for(const n of result.unresolved)notes.add(n)}
  const fmt=(v,key)=>{const n=Math.round(v*10000)/10000;return (n>0?'+':'')+n+(key.startsWith('% ')?'%':'')};
  if(sum.size){const t=el('table'),h=el('thead'),tr=el('tr');[L('Stat','Stat','Wert'),L('Actuel','Current','Aktuell'),L('Potentiel','Potential','Potenzial')].forEach(t=>tr.append(el('th',t)));h.append(tr);t.append(h);const body=el('tbody');for(const [key,v] of [...sum].sort((a,b)=>a[0].localeCompare(b[0]))){if(!v.current&&!v.potential)continue;const row=el('tr');row.append(el('td',key.replace(/^% /,'')),el('td',fmt(v.current,key)),el('td',fmt(v.potential,key)));body.append(row)}t.append(body);right.append(t)}else right.append(el('p',L('Aucun gain chiffrable reconnu.','No recognized numeric gain.','Kein berechenbarer Gewinn.'),'muted'));
  if(notes.size){const d=el('details',undefined,'jewelPoolList');d.append(el('summary',notes.size+' '+L('effets non totalisés','effects not totalled','nicht summierte Effekte')));const ul=el('ul');[...notes].forEach(n=>ul.append(el('li',n)));d.append(ul);right.append(d)}
 }
 right.append(el('h3',L('Gains potentiels du joyau','Potential jewel gains','Mögliche Juwelengewinne')));
 if(hasScenario){
  totals(candidate?L('Affixe sélectionné','Selected modifier','Gewählter Modifikator'):L('Affixes saisis','Entered modifiers','Eingegebene Modifikatoren'),activeField);
  right.append(el('p',L('Actuel : socket et passifs alloués. Potentiel : tous les passifs couverts. Sommes additives partielles.','Current: allocated socket and passives. Potential: all covered passives. Partial additive sums.','Aktuell: gewählter Sockel und Knoten. Potenzial: alle erfassten Knoten. Partielle additive Summen.'),'muted'));
 }else right.append(el('p',L('Sélectionne un affixe pour visualiser les gains.','Select a modifier to visualize gains.','Wähle einen Modifikator für die Gewinnvorschau.'),'muted'));
 if(!candidate&&x.parsed.unsupported.length)right.append(el('p',L('Affixes non simulés : ','Unsupported affixes: ','Nicht simulierte Affixe: ')+x.parsed.unsupported.join(' · '),'radiusEvidence'));
 out.append(section);
}
function radiusPick(id){
 const n=cache?.nodes.get(id);if(!n||n.kind!=='jewel'){$('jewelModeHint').textContent=msg('Sélectionne un emplacement de joyau sur l’arbre.','Select a jewel socket on the tree.','Wähle einen Juwelensockel im Baum.');return}
 if(!radiusCenters.has(id)){radiusCenters.add(id);$('jewelEffectSocket').append(new Option(id,id))}$('jewelEffectSocket').value=id;
 $('jewelModeHint').textContent=tr('jewelVisualHint');say('','','');radiusSummary();requestDraw();
}
$('radiusPreset').onchange=()=>{const v=$('radiusPreset').value;if(v!=='custom'){$('radiusOuter').value=[1000,1150,1300,1500][Number(v)];$('radiusInner').value=0}else $('radiusAdvanced').open=true;radiusSummary();requestDraw()};
for(const id of ['radiusOuter','radiusInner','radiusIncrease'])$(id).oninput=()=>{if(id!=='radiusIncrease')$('radiusPreset').value='custom';radiusSummary();requestDraw()};
$('radiusEnabled').onchange=()=>{radiusSummary();requestDraw()};
$('radiusClear').onclick=()=>{radiusCenters.clear();radiusSummary();requestDraw()};
const key=(a,b)=>JSON.stringify([a,b].sort());
const budget=id=>Math.max(0,Math.min(id==='ascBudget'?20:500,Math.floor(Number($(id).value)||0)));
function topology(){
 if(activeSide()===0){
  const nodes=new Map(Object.entries(OLD).map(([id,n])=>['O'+id,{...n,id:'O'+id,kind:n.type}]));
  const adj=new Map([...nodes.keys()].map(id=>[id,[]])),edges=[],seen=new Set();
  for(const [a0,b0] of EDGES){const a='O'+a0,b='O'+b0,k=key(a,b);if(a===b||!nodes.has(a)||!nodes.has(b)||seen.has(k))continue;seen.add(k);edges.push({a,b,projected:false});adj.get(a).push({to:b,projected:false});adj.get(b).push({to:a,projected:false})}
  return {nodes,adj,edges};
 }
 const g=buildGraph(),blocked=new Set(),bad=new Set();
 for(const c of g.unresolvedNodeConflicts||[])for(const r of [c.incoming,c.local])if(r)for(const id of [r.beta,r.old])if(id)blocked.add(id);
 for(const c of g.unresolvedEdgeConflicts||[])for(const e of [c.incoming,c.local])if(e?.a&&e?.b)bad.add(key(e.a,e.b));
 const nodes=new Map(g.nodes.filter(n=>n.kind!=='decorative'&&!blocked.has(n.id)&&!blocked.has(n.oldId)).map(n=>[n.id,n]));
 const adj=new Map([...nodes.keys()].map(id=>[id,[]])),records=new Map(),edges=[];
 for(const e of g.edges){const k=key(e.a,e.b);if(!records.has(k))records.set(k,[]);records.get(k).push(e)}
 function add(e,projected){if(e.a===e.b||!nodes.has(e.a)||!nodes.has(e.b))return;const x={a:e.a,b:e.b,projected};edges.push(x);adj.get(e.a).push({to:e.b,projected});adj.get(e.b).push({to:e.a,projected})}
 for(const [k,es] of records){if(bad.has(k)||es.some(e=>e.conflictPending||e.status!=='confirmed'))continue;const e=es[0];if(g.adjacencyConfirmed[e.a]?.includes(e.b)&&g.adjacencyConfirmed[e.b]?.includes(e.a))add(e,false)}
 if($('plannerPolicy').value==='projected'){const seen=new Set();for(const e of g.projectedEdges){const k=key(e.a,e.b);if(records.has(k)||bad.has(k)||seen.has(k))continue;seen.add(k);add(e,true)}}
 return {nodes,adj,edges};
}
function connected(adj,start,allowed){const seen=new Set();if(!allowed.has(start)||!adj.has(start))return seen;const q=[start];seen.add(start);for(let i=0;i<q.length;i++)for(const e of adj.get(q[i])||[])if(allowed.has(e.to)&&!seen.has(e.to)){seen.add(e.to);q.push(e.to)}return seen}
function route(adj,seeds,target){const prev=new Map(),q=[...seeds],seen=new Set(q);for(let i=0;i<q.length;i++){const a=q[i];if(a===target){const path=[a];while(prev.has(path[0]))path.unshift(prev.get(path[0]));return path}for(const e of [...(adj.get(a)||[])].sort((a,b)=>Number(a.projected)-Number(b.projected)))if(!seen.has(e.to)){seen.add(e.to);prev.set(e.to,a);q.push(e.to)}}return null}
function snapshot(){past.push({root,chosen:[...chosen],asc:[...ascChosen]});if(past.length>100)past.shift()}
function say(fr,en,de){$('plannerStatus').textContent=msg(fr,en,de)}
function ascGraph(){const adj=new Map(ascNodes.map(n=>[n.id,[]]));for(const n of ascNodes)for(const b of n.edges)if(adj.has(b)){if(!adj.get(n.id).some(e=>e.to===b))adj.get(n.id).push({to:b});if(!adj.get(b).some(e=>e.to===n.id))adj.get(b).push({to:n.id})}return adj}
function ascCost(set){return ascNodes.filter(n=>set.has(n.id)&&!n.start&&!n.free&&!n.choice).length}
const ASC_X=982,ASC_Y=1015,ASC_R=93;
function ascLayout(){if(!ascNodes.length)return [];const xs=ascNodes.map(n=>n.x),ys=ascNodes.map(n=>n.y),loX=Math.min(...xs),hiX=Math.max(...xs),loY=Math.min(...ys),hiY=Math.max(...ys),scale=116/Math.max(hiX-loX,hiY-loY,1);return ascNodes.map(n=>({...n,px:ASC_X+(n.x-(loX+hiX)/2)*scale,py:ASC_Y+(n.y-(loY+hiY)/2)*scale}))}
function refresh(){
 if(mode!=='planner')return;
 cache=topology();
 const linked=connected(cache.adj,root,chosen),strictAdj=new Map([...cache.adj].map(([id,es])=>[id,es.filter(e=>!e.projected)])),strict=connected(strictAdj,root,chosen);
 $('plannerRoot').textContent=root||'—';$('plannerCount').textContent=Math.max(0,mainCost(chosen))+' / '+budget('plannerBudget');
 $('plannerJewels').textContent=[...chosen].filter(id=>cache.nodes.get(id)?.kind==='jewel').length;
 // Count the minimum projected edges in a spanning forest of the selected confirmed components.
 const remain=new Set(linked);let components=0;while(remain.size){const a=remain.values().next().value;for(const b of connected(strictAdj,a,remain))remain.delete(b);components++}
 $('plannerRisk').textContent=Math.max(0,components-1);
 $('plannerUndo').disabled=!past.length;
 $('plannerExport').disabled=!root||linked.size!==chosen.size||mainCost(chosen)>budget('plannerBudget')||ascCost(ascChosen)>budget('ascBudget');
 $('ascCount').textContent=ascCost(ascChosen)+' / '+budget('ascBudget');
 if(root&&linked.size!==chosen.size)say('Allocation déconnectée : réinitialise ou rétablis la politique précédente.','Disconnected allocation: reset or restore the previous policy.','Nicht verbundene Auswahl: zurücksetzen oder frühere Richtlinie wiederherstellen.');
 radiusSummary();requestDraw();
}
function pickMain(id){
 if($('radiusEnabled').checked){radiusPick(id);return}
 if(!cache?.nodes.has(id)){say('Repère non documenté ou exclu.','Unknown or excluded marker.','Unbekannte oder ausgeschlossene Markierung.');return}
 if(!root){if(budget('plannerBudget')<1){say('Budget dépassé.','Point budget exceeded.','Punktebudget überschritten.');return}snapshot();root=id;chosen=new Set([id]);say('','','');refresh();return}
 if(chosen.has(id)){
  if(id===root){say('Utilise Réinitialiser pour changer le départ.','Use Reset to change the start.','Startpunkt über Zurücksetzen ändern.');return}
  const next=new Set(chosen);next.delete(id);if(connected(cache.adj,root,next).size!==next.size){say('Ce retrait couperait le parcours.','Removing this node would disconnect the build.','Dieser Knoten würde den Pfad trennen.');return}snapshot();chosen=next;
 }else{
  const path=route(cache.adj,connected(cache.adj,root,chosen),id);if(!path){say('Aucun chemin selon cette politique.','No route under this policy.','Kein Pfad unter dieser Richtlinie.');return}
  const next=new Set([...chosen,...path]);if(mainCost(next)>budget('plannerBudget')){say('Budget dépassé.','Point budget exceeded.','Punktebudget überschritten.');return}snapshot();chosen=next;
 }
 say('','', '');refresh();
}
function pickAsc(n){
 const start=ascNodes.find(n=>n.start)?.id;if(!start)return;
 if(n.choice){say('Choix exclusif : allocation désactivée dans cette version.','Exclusive choice: allocation disabled in this version.','Exklusive Option: Auswahl hier deaktiviert.');return}
 const adj=ascGraph();if(n.id===start)return;let next=new Set(ascChosen);
 if(next.has(n.id)){next.delete(n.id);if(connected(adj,start,next).size!==next.size)return}
 else{const path=route(adj,next,n.id);if(!path||path.some(id=>ascNodes.find(q=>q.id===id)?.choice))return;path.forEach(id=>next.add(id));if(ascCost(next)>budget('ascBudget')){say('Budget d’ascendance dépassé.','Ascendancy budget exceeded.','Aufstiegspunkte überschritten.');return}}
 snapshot();ascChosen=next;refresh();
}
function fillAsc(){
 const cls=$('ascClass').value,old=$('ascTree').value,trees=HIST_ASC.classes[cls]||[];
 $('ascTree').replaceChildren(new Option(msg('Aucune','None','Keine'),''),...trees.map(a=>new Option(a.name,a.id)));
 if(trees.some(a=>a.id===old))$('ascTree').value=old;
}
function changeAsc(){ascTree=(HIST_ASC.classes[$('ascClass').value]||[]).find(a=>a.id===$('ascTree').value)||null;ascNodes=ascTree?.nodes||[];ascChosen=new Set(ascNodes.filter(n=>n.start).map(n=>n.id));past=[];refresh()}
const oldClassHandler=$('classArea').onchange;
$('classArea').onchange=function(){const cls=this.value;oldClassHandler.call(this);if(cls&&$('ascClass').value!==cls){$('ascClass').value=cls;fillAsc();changeAsc()}};
function classOptions(){const old=$('ascClass').value||'monk';$('ascClass').replaceChildren(...['witch','sorceress','monk','shadow','ranger','huntress','mercenary','duelist','warrior','druid'].map(c=>new Option(tr('class'+c[0].toUpperCase()+c.slice(1)),c)));$('ascClass').value=old;fillAsc()}
classOptions();
$('ascClass').onchange=()=>{fillAsc();changeAsc()};$('ascTree').onchange=changeAsc;$('ascBudget').oninput=refresh;
$('ascCenter').onclick=()=>{views[activeSide()]={x:ASC_X,y:ASC_Y,z:2.5};$('sync').checked=false;requestDraw()};
$('ascReset').onclick=()=>{snapshot();ascChosen=new Set(ascNodes.filter(n=>n.start).map(n=>n.id));refresh()};
$('plannerBudget').oninput=refresh;$('plannerPolicy').onchange=refresh;
let lastVersion=$('plannerVersion').value;
function showVersion(){const side=activeSide();cv[0].closest('.map').hidden=side!==0;cv[1].closest('.map').hidden=side!==1;$('plannerPolicy').disabled=side===0;$('sync').checked=false;lastSide=side;const z=Math.min(cv[side].clientWidth/2030,cv[side].clientHeight/2070);views[side]={x:1002,y:1024,z:Math.max(.18,z)};refresh()}
$('plannerVersion').onchange=()=>{if(chosen.size&&!confirm(msg('Changer de version réinitialise les passifs principaux. Continuer ?','Changing version resets main passives. Continue?','Versionswechsel setzt Hauptpassive zurück. Fortfahren?'))){$('plannerVersion').value=lastVersion;return}root=null;chosen.clear();radiusCenters.clear();jewelEffects.clear();poolSettings.clear();past=[];lastVersion=$('plannerVersion').value;say('','','');showVersion()};
$('plannerReset').onclick=()=>{snapshot();root=null;chosen.clear();say('','','');refresh()};
$('plannerUndo').onclick=()=>{const p=past.pop();if(!p)return;root=p.root;chosen=new Set(p.chosen);ascChosen=new Set(p.asc);refresh()};
$('plannerExport').onclick=()=>{refresh();if($('plannerExport').disabled)return;const data={schema:'poe2-atlas-preview-build-v1',baseline:BASE_ID,treeVersion:$('plannerVersion').value,root,allocated:[...chosen],pointsUsed:mainCost(chosen),jewelRadiusPreview:{centers:[...radiusCenters],settings:radiusValues(),modifiers:Object.fromEntries([...jewelEffects].filter(([id])=>radiusCenters.has(id))),poolScenarios:Object.fromEntries([...poolSettings].filter(([id])=>radiusCenters.has(id))),historicalScale:radiusScale,approximate:activeSide()===1},budget:budget('plannerBudget'),policy:activeSide()===0?'historical':$('plannerPolicy').value,ascendancy:{source:HIST_ASC.source,id:ascTree?.id||null,allocated:[...ascChosen],budget:budget('ascBudget')},disclaimer:'Experimental preview, historical ascendancy only; not a game or PoB build code.'};const a=document.createElement('a'),u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.href=u;a.download='PoE2_preview_build.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1200)};
const prevRender=renderAll;renderAll=function(){prevRender();$('plannerPanel').hidden=mode!=='planner';$('modePlanner').classList.toggle('active',mode==='planner');refresh()};
const prevLanguage=setLanguage;setLanguage=function(l){prevLanguage(l);classOptions();refresh()};
$('modePlanner').onclick=()=>{const u=new URL(location.href);u.searchParams.set('view','planner');u.hash='';window.open(u.href,'_blank','noopener')};
const prevSelect=selectNode;selectNode=function(side,h){if(mode!=='planner'){prevSelect(side,h);return}if(side===activeSide())pickMain(h.code)};
for(const side of [0,1]){const oldUp=cv[side].onpointerup;cv[side].onpointerup=function(e){if(mode==='planner'&&side===activeSide()&&drag&&!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<=4&&ascNodes.length){const p=point(side,e);if(Math.hypot(p.x-ASC_X,p.y-ASC_Y)<=ASC_R){drag=null;const n=ascLayout().map(n=>({n,d:Math.hypot(n.px-p.x,n.py-p.y)})).sort((a,b)=>a.d-b.d)[0];if(n&&n.d<=Math.max(5,9/views[side].z))pickAsc(n.n);return}}oldUp.call(this,e)}};
const prevDraw=draw;draw=function(side){if(dedicated&&side!==activeSide())return;prevDraw(side);if(side!==activeSide()||mode!=='planner'||!cache)return;const c=cv[side],{w,h,d}=dims(c),v=views[side],g=c.getContext('2d');g.save();g.translate(w/2-v.x*v.z*d,h/2-v.y*v.z*d);g.scale(v.z*d,v.z*d);const z=v.z;
 if($('radiusEnabled').checked){const r=radiusValues();if(r){for(const [i,id] of [...radiusCenters].entries()){if(!$('jewelCompareCircles').checked&&id!==$('jewelEffectSocket').value)continue;const center=cache.nodes.get(id);if(!center)continue;const col=radiusColors[i%radiusColors.length];g.save();g.beginPath();g.arc(center.x,center.y,r.outerPx,0,Math.PI*2);if(r.innerPx>0){g.moveTo(center.x+r.innerPx,center.y);g.arc(center.x,center.y,r.innerPx,0,Math.PI*2,true)}g.fillStyle=col+'22';g.fill('evenodd');g.strokeStyle=col;g.lineWidth=2/z;g.setLineDash(activeSide()===1?[6/z,4/z]:[]);g.stroke();g.setLineDash([]);for(const n of radiusCandidates(center,r)){g.beginPath();g.arc(n.x,n.y,Math.max(3,3/z),0,Math.PI*2);g.strokeStyle=col;g.lineWidth=1.2/z;g.stroke()}g.restore()}}}
 for(const e of cache.edges){if(!chosen.has(e.a)||!chosen.has(e.b))continue;const a=cache.nodes.get(e.a),b=cache.nodes.get(e.b);g.strokeStyle=e.projected?'#f5b46b':'#f9db79';g.lineWidth=3/z;g.setLineDash(e.projected?[5/z,3/z]:[]);g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}g.setLineDash([]);
 for(const id of chosen){const n=cache.nodes.get(id);if(!n)continue;g.beginPath();g.arc(n.x,n.y,Math.max(id===root?8:5,5/z),0,Math.PI*2);g.strokeStyle='#ffdc70';g.lineWidth=3/z;g.stroke()}
 if(ascNodes.length){const ns=ascLayout(),by=new Map(ns.map(n=>[n.id,n]));g.beginPath();g.arc(ASC_X,ASC_Y,ASC_R,0,Math.PI*2);g.fillStyle='#10151df5';g.fill();g.strokeStyle='#c0a9fb';g.lineWidth=2/z;g.stroke();const seen=new Set();for(const n of ns)for(const id of n.edges){const b=by.get(id),k=key(n.id,id);if(!b||seen.has(k))continue;seen.add(k);g.strokeStyle=ascChosen.has(n.id)&&ascChosen.has(id)?'#ffdc70':'#68778a';g.lineWidth=1.6/z;g.beginPath();g.moveTo(n.px,n.py);g.lineTo(b.px,b.py);g.stroke()}for(const n of ns){g.beginPath();g.arc(n.px,n.py,n.start?5:n.notable?4:2.6,0,Math.PI*2);g.fillStyle=ascChosen.has(n.id)?'#ffdc70':n.choice?'#556070':'#97a9be';g.fill()}g.fillStyle='#e7edf6';g.font='8px system-ui';g.textAlign='center';g.fillText(ascTree.name+' · 0.5',ASC_X,ASC_Y+ASC_R-7)}
 g.restore()};
const prevTip=showTip;showTip=function(side,h,e){if(mode==='planner'&&side===activeSide()&&ascNodes.length){const p=point(side,e);if(Math.hypot(p.x-ASC_X,p.y-ASC_Y)<=ASC_R){const nearest=ascLayout().map(n=>({n,d:Math.hypot(n.px-p.x,n.py-p.y)})).sort((a,b)=>a.d-b.d)[0],tip=$('tip');if(nearest&&nearest.d<=Math.max(5,9/views[side].z)){tip.textContent=nearest.n.name+' · 0.5\n'+nearest.n.stats.join('\n');tip.style.display='block';tip.style.left=Math.max(6,Math.min(e.clientX+14,innerWidth-tip.offsetWidth-8))+'px';tip.style.top=Math.max(6,Math.min(e.clientY+14,innerHeight-tip.offsetHeight-8))+'px'}else tip.style.display='none';return}}prevTip(side,h,e)};
if(dedicated){
 document.body.classList.add('planner-window');
 const quick=document.createElement('div');quick.id='plannerQuick';quick.setAttribute('role','region');
 function quickMetric(label,cls,id){const item=document.createElement('span'),caption=document.createElement('span'),value=document.createElement('strong');caption.dataset.i=label;value.id=id;value.className='quickMetric '+cls;item.append(caption,document.createTextNode(' : '),value);return item}
 quick.append(quickMetric('uiQuickPoints','','quickPoints'),quickMetric('uiQuickAsc','asc','quickAsc'),quickMetric('uiQuickRisk','risk','quickRisk'));
 const actions=document.createElement('div');actions.className='quickTools';
 function jump(label,target){const b=document.createElement('button');b.dataset.i=label;b.onclick=()=>$(target).scrollIntoView({block:'start'});return b}
 actions.append(jump('uiQuickSettings','plannerPanel'));const toggle=document.createElement('button');toggle.id='quickRadius';toggle.dataset.i='uiQuickJewels';toggle.onclick=()=>{$('radiusEnabled').checked=!$('radiusEnabled').checked;$('radiusEnabled').dispatchEvent(new Event('change'));if($('radiusEnabled').checked)$('jewelToolBar').scrollIntoView({block:'nearest'})};actions.append(toggle);const undo=document.createElement('button');undo.id='quickUndo';undo.dataset.i='undo';undo.onclick=()=>$('plannerUndo').click();actions.append(undo);quick.append(actions);document.querySelector('.maps').before(quick);
 const oldRefresh=refresh;refresh=function(){oldRefresh();$('quickPoints').textContent=$('plannerCount').textContent;$('quickAsc').textContent=$('ascCount').textContent;$('quickRisk').textContent=$('plannerRisk').textContent;$('quickUndo').disabled=$('plannerUndo').disabled};
 const oldRadiusChange=$('radiusEnabled').onchange;
 function radiusUI(){const on=$('radiusEnabled').checked;$('radiusControls').hidden=!on;$('jewelRadiusPanel').hidden=!on;$('jewelToolBar').hidden=!on;toggle.setAttribute('aria-pressed',String(on));toggle.classList.toggle('active',on);toggle.title=on?msg('Rayon actif','Radius active','Radius aktiv'):msg('Rayon inactif','Radius inactive','Radius inaktiv')}
 $('radiusEnabled').onchange=()=>{radiusUI();oldRadiusChange()};radiusUI();
 function locatePlanner(){const query=$('search').value.trim().toLowerCase();if(!query||!cache)return;const ns=[...cache.nodes.values()];const n=ns.find(n=>n.id.toLowerCase()===query||(activeSide()===0&&n.id.toLowerCase()==='o'+query))||ns.find(n=>n.name?.toLowerCase()===query)||ns.find(n=>n.name?.toLowerCase().includes(query));if(!n){say('Aucun résultat sur cet arbre.','No result on this tree.','Kein Ergebnis in diesem Baum.');return}views[activeSide()]={x:n.x,y:n.y,z:4};lastSide=activeSide();requestDraw();say('','', '')}
 $('find').onclick=locatePlanner;$('search').onkeydown=e=>{if(e.key==='Enter')locatePlanner()};

 document.title='PoE2 · Build Planner';
 const back=document.createElement('button');back.id='plannerBack';back.dataset.i='plannerBack';back.onclick=()=>{const u=new URL(location.href);u.searchParams.delete('view');location.href=u.href};document.querySelector('header .actions').append(back);
 switchMode('planner');showVersion();
}
const dataMenu=$('dataMenu');
dataMenu.addEventListener('click',e=>{if(e.target.closest('button'))dataMenu.open=false});
document.addEventListener('pointerdown',e=>{if(dataMenu.open&&!dataMenu.contains(e.target))dataMenu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dataMenu.open){dataMenu.open=false;dataMenu.querySelector('summary').focus()}});
if(dedicated){
 const panel=$('plannerPanel'),map=document.querySelector('.maps');
 panel.style.scrollMarginTop='64px';$('jewelRadiusPanel').style.scrollMarginTop='64px';
 const settings=document.querySelector('.plannerControls');
 map.before(settings);settings.classList.add('plannerTopControls');map.before($('jewelToolBar'));map.after($('jewelRadiusPanel'));$('jewelToolBar').style.scrollMarginTop='64px';
 const side=activeSide();const heading=document.querySelector('header h1');heading.textContent='PoE2 · Build Planner';
 const subtitle=document.querySelector('header [data-i="subtitle"]');subtitle.dataset.i='uiPlannerSubtitle';
 I.uiPlannerSubtitle=['Simulation expérimentale · valeurs historiques et aperçu 1.0','Experimental planning · historical and 1.0 preview data'];DE_UI.uiPlannerSubtitle='Experimentelle Planung · historische Daten und 1.0-Vorschau';
 const versionTitle=()=>{const v=activeSide()===0;document.body.classList.toggle('planner-historical',v)};const versionHandler=$('plannerVersion').onchange;$('plannerVersion').onchange=()=>{versionHandler();versionTitle()};versionTitle();
}
setLanguage(lang);
})();
