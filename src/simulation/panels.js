const linkNames={case0:'Practice cases',layer0:'View body',layer3:'Inspect cell',layer2:'Inspect follicle',layer4:'View molecules',sand:'Open sandbox',labs:'Lab trends',sym:'Symptom map',sources:'Model & sources',...Object.fromEntries(labs.map(([k,n])=>[k,n]))};
function btn(k,name){return '<button class="mini" data-do="'+k+'">'+(name||linkNames[k]||articles[k][0])+ic('right')+'</button>'}
const related=keys=>'<div class="tabs">'+keys.map(k=>btn(k)).join('')+'</div>';
function citations(list){return '<div class="references"><h4>Further reading</h4>'+list.map(i=>'<a href="'+refs[i][1]+'" rel="noopener noreferrer" target="_blank">'+refs[i][0]+ic('up')+'</a>').join('')+'</div>'}
function steps(items){return '<div class="steps">'+items.map(([h,p],i)=>'<section><b>'+(i+1)+'</b><h3>'+h+'</h3><p>'+p+'</p></section>').join('')+'</div>'}
function article(key){
 let [title,lead,list,keys,refs]=articles[key];
 return ['Mechanism',title,'<p class="lead">'+lead+'</p>'+steps(list)+related(keys)+citations(refs)]
}
function readout(s){return '<div class="snapshot"><div class="line"><strong>'+stage(s)+'</strong><span>Day '+s.d+'</span></div><div class="vals">'+labs.map(([k,n,u,a,b,c])=>'<button data-do="'+k+'"><span style="color:'+c+'">'+n+'</span><b>'+fmt(s[k],k)+'</b>'+u+'</button>').join('')+'</div></div>'}
function tissueText(s){
 const [tsh,t4,t3,ab]=labFlags(s);
 const label=stage(s);
 let message;
 if(label==='Overt hypothyroidism')message='Low free T4 with high TSH supports primary hormone deficiency in this snapshot.';
 else if(label==='Subclinical hypothyroidism')message='TSH is high with free T4 in range. Symptoms may be absent and attribution is uncertain.';
 else if(label==='Thyrotoxicosis pattern')message='Low TSH with elevated free T4 or free T3 suggests excess hormone availability. These labs alone do not identify the cause.';
 else if(tsh==='Normal'&&t4==='Normal'&&t3==='Normal')message='TSH, free T4 and free T3 are within the example intervals. These results alone do not explain a symptom.';
 else message='This snapshot does not show the classic overt primary hypothyroid pattern. Check the individual results and recent changes before interpreting it.';
 return message+(ab==='High'?' A positive anti-TPO adds information about autoimmunity, not symptom intensity.':'')
}
function symPage(n){
 if(n==='')return ['Clinical connections','From labs to symptoms',readout(state)+'<p>'+tissueText(state)+'</p>'+related(['case0','labs'])+'<div class="grid">'+symptoms.map(([s,o],i)=>'<button data-do="sym'+i+'"><span><small>'+o+'</small>'+s+'</span>'+ic('right')+'</button>').join('')+'</div><p class="fine">Choose a finding to trace one possible pathway. These examples cannot diagnose a symptom or estimate a personal risk.</p>'];
 let [name,site,p,m,limit,refs]=symptoms[n];
 return [site,name,symptomScene()+steps([['From blood to tissue','Less available T4 can reduce the substrate for local T3 production. Transporters, deiodinases and receptors modify the response.'],['Inside the cell',m],['What you might notice',p]])+
 '<div class="callout"><h3>How strong is the link?</h3>'+limit+'</div>'+related(['sym','labs','nucleus'])+citations(refs)]
}
function signal(s){
 let val=Math.round(100*s.tissue);
 return '<div class="signal"><div class="line">Illustrative tissue response <strong>'+val+'% of baseline</strong></div><div class="meter"><b style="width:'+Math.min(100,val/2)+'%"></b></div><p class="fine">The marker is baseline. This shared, delayed signal illustrates a lag between blood and tissue. It is neither a measured hormone level nor a probability of symptoms.</p></div>'
}
function sourcesPage(){
 return ['Methods & references','About this model','<p class="lead">This is a fictional five-year case with a daily time step. The equations illustrate feedback and delay. They have not been fitted to patient data or validated for diagnosis, risk prediction or dosing.</p>'+
 '<div class="callout"><h3>What comes from research?</h3>Approximate hormone half-lives, the direction of feedback and the role of peripheral conversion are grounded in physiology. The time course, feedback gain, laboratory cutoffs, injury rate and tissue response are teaching choices. This is an original reduced model.</div>'+
 '<details><summary>Equations and parameter definitions</summary><p>All inputs apply during the next daily interval. X and Y represent free T4 and free T3 divided by 1.25 ng/dL and 3.2 pg/mL respectively. H is TSH in mIU/L. R is functional reserve, I is relative iodide supply, A is injury intensity, C is relative conversion, G is feedback gain, L is added T4 and B is a temporary leak. Percent controls are divided by 100.</p>'+
 '<h3>Secretory capacity</h3><code>R′ = R exp(−0.00112 A)<br>P = R I × 2.7 H / (2.72 + H)</code><p>P is normalized gland output. Stimulation saturates, so even high TSH cannot fully compensate for severe tissue loss. The iodine control only represents limited supply. Excess iodine effects are omitted.</p>'+
 '<h3>Circulating pools</h3><code>X′ = X + (1 − 2⁻¹ᐟ⁷) [P + B + L − (0.8 + 0.2 C) X]<br>Y′ = Y + 0.5 [0.18 (P + B) + 0.82 C X − Y]</code><p>At baseline, effective half-lives are seven days for T4 and one day for T3. The partition of T3 sources and the change to T4 removal with conversion are approximations. The equations omit binding proteins, absorption and explicit mass balance.</p>'+
 '<h3>Central feedback</h3><code>h = ln(H / 1.6)<br>u = clamp(G [1 − 0.82 X − 0.18 Y], −5, 4.2)<br>h′ = h + (1 − exp(−1/6)) (u − h)</code><p>G starts at 6. The logarithmic response is a simplified approximation over a limited range. Clamping avoids extreme extrapolation. The six-day time constant combines adaptation processes and is not the plasma half-life of TSH. TRH and pituitary conversion are implicit.</p>'+
 '<h3>Delayed tissue response</h3><code>S′ = S + (1 − exp(−1/18)) (0.32 X + 0.68 Y − S)</code><p>S starts at 1. The 18-day lag and weights are illustrative. No individual tissue concentration or symptom severity can be inferred. R, X and Y start at 1, and H starts at 1.6.</p></details>'+
 '<details><summary>Scenarios, controls and limitations</summary><p>In the progression case, injury rises linearly from day 180 to day 430 and remains at 100%. A separate anti-TPO curve rises from 12 toward roughly 312 IU/mL with a small sinusoidal variation. It never drives R. At day 1,600 a constant T4 input equal to 78% of healthy output begins. The untreated scenario omits this step.</p><p>Preserved function uses 11% of the injury curve. The leak case uses 57% and releases a pulse of stored hormone starting on day 396 with a 17-day exponential decay. It has no explicit storage pool. Healthy baseline disables injury and holds antibodies at 12. None of these dates describes a typical patient timeline.</p><p>A slider overrides its input from that day onward until the next edit to that variable. Reserve edits reset R once, then injury resumes. This can create deliberately artificial combinations. The sandbox Reset button removes all edits to the selected scenario.</p><p>Individual set points, pregnancy, age, acute illness, circadian variation, assay interference and other causes of abnormal labs are excluded. Both symptoms and antibody trajectories vary. Illustrations are stylized, use arbitrary colors and are not to scale.</p></details>'+
 '<details><summary>Reading the blood tests</summary><p>Adult reference intervals are illustrative. Use the reporting laboratory’s own assay-specific intervals in real practice. Flags and timeline labels use the displayed lab values, including free T3 when interpreting mixed results. The model calculates the next day using full precision. Transient changes are not a clinical diagnosis. Sparklines show history up to the current day on separate vertical scales.</p>'+labs.map(([k,n,u,a,b,c,range])=>'<h3>'+n+' · '+range+' '+u+'</h3><p>'+labText[k][1]+'</p>').join('')+'</details>'+related(['labs','sand'])+citations(refs.map((_,i)=>i))]
}
function graph(s,k){
 let [key,n,u,a,b,color]=labs.find(l=>l[0]===k);
 let lo=0,hi=Math.max(b,...data.map(x=>x[k]),...baselineForChart().map(x=>x[k]))*1.1;
 let Y=y=>216-(y-lo)/(hi-lo)*194,X=d=>54+555*d/end;
 let points=arr=>arr.map((x,i)=>X(i).toFixed(2)+','+Y(x[k]).toFixed(2)).join(' ');
 let overlayLine=sandbox&&changes.some(Boolean)?'<polyline points="'+points(baseline)+'" stroke="#92a8bd" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>':'';
 let line='<polyline points="'+points(data)+'" stroke="'+color+'" stroke-width="3" fill="none"/>';
 let tick='';
 for(let i=0;i<6;i++)tick+='<path d="M'+X(i*365)+' 22V216" stroke="#293b50"/><text x="'+X(i*365)+'" y="243" text-anchor="middle">'+(i?'Y'+i:'0')+'</text>';
 for(let i=0;i<=4;i++)tick+='<text x="44" text-anchor="end" y="'+(Y(hi*i/4)+5)+'">'+(hi*i/4).toFixed(hi>50?0:1)+'</text>';
 return '<svg class="graph" role="img" aria-label="'+n+' simulated for five years" viewBox="0 0 640 256"><rect x="54" y="'+Y(b)+'" width="555" height="'+(Y(a)-Y(b))+'" fill="#214846"/>'+tick+overlayLine+line+'<path stroke="#bce3ed" stroke-dasharray="3 4" d="M'+X(s.d)+' 12V216"/><circle fill="'+color+'" stroke="#061820" stroke-width="3" cx="'+X(s.d)+'" cy="'+Y(s[k])+'" r="7"/></svg>'
}
function baselineForChart(){return sandbox?baseline:guided}
let graphKey='tsh';
function metric(s){
 let l=labs.find(z=>z[0]===graphKey),[k,n,u,a,b,color,ref]=l;
 return '<div class="line"><div><strong style="color:'+color+'">'+fmt(s[k],k)+' '+u+'</strong> · '+flag(s[k],l)+'</div><span>Day '+s.d+'</span></div>'+graph(s,k)+'<div class="fine">Shading shows '+ref+' '+u+(sandbox&&changes.some(Boolean)?' · Dashed curve shows the unedited case ('+fmt(baseline[s.d][k],k)+' '+u+' today).':'')+'</div>'
}
function labPage(k){
 graphKey=k==='labs'?graphKey:k;let [n,p,more]=labText[graphKey];
 return ['Blood tests','Lab trends','<div class="tabs">'+labs.map(([id,n])=>'<button class="mini '+(graphKey===id?'active':'')+'" data-do="'+id+'">'+n+'</button>').join('')+'</div><div id="metric">'+metric(state)+'</div><input type="range" id="chartDay" aria-label="Inspect simulation day" min="0" max="1825" value="'+day+'"><div id="context">'+chartContext()+'</div><h3>'+n+'</h3><p>'+p+'</p><p class="fine">These example ranges vary by laboratory. Dragging the graph slider moves the simulation timeline.</p>'+related([more,'case0','sym','sources'])]
}
function chartContext(){return '<div class="note">'+stage(state)+' · '+(state.reserve<.01?'&lt;1':Math.round(state.reserve*100))+'% functional tissue</div>'+signal(state)}
function display(a){
 if(a.startsWith('case'))return casePage(a);
 if(a==='sym'||/^sym\d+$/.test(a))return symPage(a.slice(3));
 if(a==='sources')return sourcesPage();
 if(a==='labs'||labText[a])return labPage(a);
 if(a==='chapters')return ['Guided tour','Choose a chapter','<div class="chapters">'+chapters.map(([t,p,x,y,d,n],i)=>'<button data-do="ch'+i+'"><b>0'+(i+1)+'</b><span>'+t.replace('<br>',' ')+'<small>'+scales[n]+' · Day '+d+'</small></span>'+ic('right')+'</button>').join('')+'</div><p class="fine">Each chapter opens at a specific time. Drag the timeline to explore other stages and restore the snapshot to return.</p>'+related(['case0'])];
 if(a==='help')return ['Sandbox','Design an experiment',steps([['Pick a scenario','Changing the scenario clears previous edits. Your guided tour stays separate. Healthy baseline is useful for isolating a single change.'],['Change one variable','Edits start at the current day and persist until another edit to that input. Functional tissue is a one-time reset of remaining capacity. Immune injury sets the subsequent loss rate. Neither is an antibody titer.'],['Watch the response','Press play or advance 42 days. Added T4 is a fraction of healthy daily output, never a clinical dose. Compare the solid and dashed lines under Explore lab trends.'],['Try a controlled comparison','Choose Healthy baseline and set functional tissue to 45%. Advance six weeks. Reset and repeat at 25%. Which setting still allows TSH to keep free T4 within range?']])+related(['labs','sources'])];
 let result=article(aliases[a]||a);
 let focus={nis:0,tg:1,lys:3};if(focus[a]!=null){let ix=focus[a];let list=articles.synthesis[2];result[1]=({nis:'Sodium–iodide symporter',tg:'Thyroglobulin',lys:'Lysosomal release'})[a];result[2]='<p class="lead">'+list[ix][1]+'</p>'+related(['synthesis','tpo','dio'])+citations([3,17])}return result
}
let trail=[];
function page(a,push=true){
 pause();if(!panel.open)trail=[];
 if(push){if(a.startsWith('case')&&trail.at(-1)?.startsWith('case'))trail.pop();trail.push(a)}
 const [category,title,html]=display(a);
 inside.innerHTML='<div class="modalhead">'+(trail.length>1?'<button class="iconbutton" aria-label="Back" data-do="back">'+ic('left')+'</button>':'')+'<span class="eyebrow">'+category+'</span><button aria-label="Close" class="iconbutton" data-do="close">'+ic('close')+'</button></div><article><h2 tabindex="-1" id="modalTitle">'+title+'</h2>'+html+'</article>';
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('#modalTitle').focus({preventScroll:true});
 connectScene();if($('#chartDay')){
  let slider=$('#chartDay');bar(slider);$('#metric').onclick=e=>{let svg=e.target.closest('svg');if(!svg)return;let r=svg.getBoundingClientRect();slider.value=Math.round(end*((e.clientX-r.left)*640/r.width-54)/555);slider.oninput()};slider.oninput=()=>{setDay(+slider.value);bar(slider);$('#metric').innerHTML=metric(state);$('#context').innerHTML=chartContext()}
 }
}
function backPage(){trail.pop();page(trail.at(-1),false)}
$('#panel').onclick=e=>{if(e.target===panel)panel.close()};
function casePage(a){
 let [n,answer]=a.slice(4).split('-').map(Number),[preset,d,q,opts,correct,why,next]=cases[n],s=simulate(preset)[d];
 let solved=answer!==undefined;
 return ['Practice case '+(n+1)+' / '+cases.length,'Read the blood tests',
 '<div class="snapshot"><div class="line"><strong>Independent teaching case</strong><span>Example adult intervals</span></div><div class="vals">'+labs.map(([k,name,u,a,b,c,range])=>'<div><span style="color:'+c+'">'+name+'</span><b>'+fmt(s[k],k)+'</b>'+u+'<small>'+range+'</small></div>').join('')+'</div></div><h3>'+q+'</h3>'+
 '<div class="quiz">'+opts.map((opt,i)=>'<button data-do="case'+n+'-'+i+'" class="'+(solved?(i===correct?'yes':i===answer?'no':''):'')+'"><b>'+String.fromCharCode(i+65)+'</b>'+opt+'</button>').join('')+'</div>'+
 (solved?'<div class="callout" role="status"><h3>'+(answer===correct?'Correct':'Review choice '+String.fromCharCode(correct+65))+'</h3>'+why+'</div><div class="tabs">'+btn('case'+((n+1)%cases.length),n===cases.length-1?'Start again':'Next case')+btn(next,'Review mechanism')+'</div>':'<p class="fine">Choose the best explanation. Practice cases leave your timeline unchanged.</p>')]
}
function lagChart(s){
 const hi=Math.max(1.2,...data.map(x=>Math.max(x.t4/1.25,x.tissue)))*1.06;
 const Y=y=>157-y/hi*136,X=d=>42+525*d/end;
 const path=(pick,color)=>'<polyline points="'+data.map((v,i)=>X(i).toFixed(2)+','+Y(pick(v)).toFixed(2)).join(' ')+'" fill="none" stroke="'+color+'" stroke-width="3"/><circle cx="'+X(s.d)+'" cy="'+Y(pick(s))+'" r="5" stroke="#0a1828" stroke-width="1.5" fill="'+color+'"/>';
 return '<div class="line"><strong>Day '+s.d+'</strong><span>Relative to healthy baseline</span></div><div class="legend"><span>Free T4 · '+Math.round(s.t4/1.25*100)+'%</span><span>Tissue response · '+Math.round(s.tissue*100)+'%</span></div><svg viewBox="0 0 585 174" class="lag" role="img" aria-label="Free T4 and delayed tissue response as a percentage of baseline over five years"><text x="0" y="'+(Y(1)+4)+'">100%</text><path d="M42 '+Y(1)+'H567" stroke="#7894aa" stroke-dasharray="4 5"/><path d="M'+X(s.d)+' 9V157" stroke="#c3d9ec" stroke-dasharray="3 4"/>'+path(v=>v.t4/1.25,'#79b9ff')+path(v=>v.tissue,'#efaaf8')+'<text x="42" y="169">Start</text><text x="567" y="169" text-anchor="end">Year 5</text></svg>'
}
function symptomScene(){
 return '<div class="snapshot"><div id="lagChart">'+lagChart(state)+'</div><input type="range" min="0" max="1825" id="lagDay" value="'+day+'" aria-label="Symptom pathway simulation day"><p class="fine">Scrub the timeline to compare free T4 with a delayed tissue signal. This signal is shared by all pathways. It does not predict symptom severity or probability.</p></div><div id="lagRead">'+readout(state)+'<p>'+tissueText(state)+'</p></div>'
}
function connectScene(){
 let slider=$('#lagDay');if(!slider)return;
 bar(slider);slider.oninput=()=>{setDay(+slider.value);bar(slider);$('#lagChart').innerHTML=lagChart(state);$('#lagRead').innerHTML=readout(state)+'<p>'+tissueText(state)+'</p>'}
}
