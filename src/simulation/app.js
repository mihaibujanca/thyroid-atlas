const chapters=[
 ['Hashimoto’s<br>thyroiditis','Immune cells target the thyroid. Why can antibodies be high while hormone levels are still normal?','Explore the immune attack','immune',410,2],
 ['Inside a<br>thyroid cell','A single layer of cells turns iodide into thyroid hormone. Follow the journey from blood to colloid and back.','Follow hormone synthesis','synthesis',535,3],
 ['A shrinking<br>reserve','Damaged cells make less hormone. The surviving follicles can work harder, keeping free T4 within range.','See how cells are lost','cd8',755,2],
 ['The feedback<br>loop','TSH has climbed above range, yet free T4 is still normal. How does the pituitary detect such a small change?','Trace the feedback loop','feedback',1035,1],
 ['From labs to<br>symptoms','Even strong TSH stimulation can no longer sustain free T4. What might this mean for the heart, muscles and brain?','Trace a symptom','sym',1500,0],
 ['Replacing<br>thyroxine','In this case, adding T4 restores feedback. Antibodies remain high. What changes in tissues, and what might persist?','Explore replacement','tx',1660,4]
];
const labs=[
 ['tsh','TSH','mIU/L',.4,4,'#67ead3','0.4 – 4.0'],
 ['t4','Free T4','ng/dL',.9,1.7,'#79b9ff','0.9 – 1.7'],
 ['t3','Free T3','pg/mL',2,4.4,'#b59aff','2.0 – 4.4'],
 ['ab','Anti-TPO','IU/mL',0,34,'#ffb075','< 34']
];
const knobs=[['reserve','Functional tissue',1,100,1,100,'%'],['attack','Immune injury',0,150,1,100,'%'],['iodine','Iodide supply',30,100,1,100,'%'],['conv','T4 → T3 conversion',40,140,1,100,'%'],['gain','Feedback gain',2,9,.1,1,''],['lt','Added T4',0,140,1,100,'%']];
const presets={typical:'Progression + treatment',untreated:'Without treatment',stable:'Preserved function',leak:'Transient hormone leak',healthy:'Healthy baseline'};
let guided=simulate(),changes=[],scenario='typical',baseline=guided,custom=guided,sandbox=false,chapter=0,guideDay=410,sandDay=null,day=410,data=guided,state=guided[day],playing=false,speed=1,last=0,frac=0,guideLayer=2,sandLayer=null;
const panel=$('#panel'),inside=$('#inside');
function fmt(v,k){return k==='ab'?Math.round(v):v.toFixed(2)}
// Lab flags, summaries and narratives must refer to the same reported precision.
// The underlying concentrations used for the next time step stay unrounded.
function flag(val,l){
 const [key,,,min,max]=l,reported=Number(fmt(val,key));
 return reported<min?'Low':(key==='ab'?reported>=max:reported>max)?'High':'Normal'
}
function antiTpoHigh(v){return flag(v,labs[3])==='High'}
function labFlags(s){return labs.map(l=>flag(s[l[0]],l))}
function stage(s){
 const [tsh,t4,t3,ab]=labFlags(s);
 if(tsh==='High'&&t4==='Low'&&t3!=='High')return 'Overt hypothyroidism';
 if(tsh==='High'&&t4==='Normal'&&t3==='Normal')return 'Subclinical hypothyroidism';
 if(tsh==='Low'&&((t4==='High'&&t3!=='Low')||(t4==='Normal'&&t3==='High')))return 'Thyrotoxicosis pattern';
 if(tsh==='Normal'&&t4==='Normal'&&t3==='Normal'){
  if(s.lt>0)return 'TSH & T4 in range on T4';
  return ab==='High'?'Euthyroid autoimmunity':'Normal thyroid function'
 }
 // Report discordant values directly. An isolated abnormality is not a diagnosis.
 return [tsh,t4,t3].map((x,i)=>x==='Normal'?'':['TSH','FT4','FT3'][i]+' '+x.toLowerCase()).filter(Boolean).join(' · ')
}
function bar(el){el.style.setProperty('--pc',100*(el.value-el.min)/(el.max-el.min)+'%')}
function chapterView(){
 let [title,p,action,to]=chapters[chapter];
 $('#left').innerHTML='<button data-do="chapters" class="kicker">Chapter 0'+(chapter+1)+' / 06 '+ic('down')+'</button><div class="chapterbars">'+chapters.map((a,i)=>'<button data-do="ch'+i+'" title="'+a[0].replace('<br>',' ')+'" class="'+(i<=chapter?'filled':'')+'"></button>').join('')+'</div><h1>'+title.replace('<br>',' <br>')+'</h1><p class="intro">'+p+'</p><button class="learn" data-do="'+to+'">'+action+ic('up')+'</button><div class="actions"><button aria-label="Previous chapter" class="prev" data-do="ch'+(chapter-1)+'" '+(chapter?'':'disabled')+'>'+ic('left')+'</button><button class="primary" data-do="'+(chapter===5?'sand':'ch'+(chapter+1))+'">'+(chapter===5?'Try sandbox':'Next chapter')+ic('right')+'</button></div><div id="backscene"></div>'
}
function controls(){
 $('#left').innerHTML='<div class="preset"><span class="eyebrow">Experiment</span><button data-do="help">'+ic('info')+' How to use</button></div><select aria-label="Scenario" id="preset">'+Object.entries(presets).map(([v,n])=>'<option value="'+v+'" '+(v===scenario?'selected':'')+'>'+n+'</option>').join('')+'</select><div id="knobs">'+knobs.map(([k,n,min,max,step])=>'<label class="knob"><span class="pair">'+n+'<output id="v'+k+'"></output></span><input type="range" aria-label="'+n+'" min="'+min+'" max="'+max+'" step="'+step+'" id="k'+k+'"></label>').join('')+'</div><div class="actions"><button class="secondary" data-do="clear">Reset</button><button class="primary" id="step" data-do="step">Run 6 weeks '+ic('right')+'</button></div><div class="note" id="edited"></div>';
 $('#preset').onchange=e=>{pause();scenario=e.target.value;changes=[];baseline=custom=data=simulate(scenario);setDay(({typical:410,untreated:1500,stable:1500,leak:409,healthy:0})[scenario])};
 knobs.forEach(([k,n,min,max,step,scale])=>$('#k'+k).oninput=e=>{
  pause();if(day===end)setDay(end-42);
  changes[day]={...changes[day],[k]:Number(e.target.value)/scale};data=custom=simulate(scenario,changes);setDay(day)
 })
}
function updateKnobs(){
 for(let [k,n,min,max,step,scale,unit] of knobs){
  let el=$('#k'+k),val=state[k]*scale;el.value=val;bar(el);
  $('#v'+k).textContent=(k==='reserve'&&val>0&&val<1?'<1':step===1?Math.round(val):val.toFixed(1))+unit;
  el.disabled=day===end
 }
 $('#step').disabled=day===end;
 $('#edited').textContent=day===end?'Rewind to change the inputs.':changes.some(Boolean)?'Inputs edited · Open lab trends to compare.':'Change an input, then advance time.'
}
function mode(s,force=false){
 pause();if(sandbox===s&&!force)return;
 if(sandbox){sandDay=day;sandLayer=layer}else{guideDay=day;guideLayer=layer}
 sandbox=s;data=s?custom:guided;
 $('#tour').setAttribute('aria-pressed',!s);$('#sand').setAttribute('aria-pressed',s);
 $('#left').classList.toggle('sandbox',s);
 s?controls():chapterView();
 setDay(s?(sandDay??guideDay):guideDay); chooseLayer(s?(sandLayer??guideLayer):guideLayer)
}
function jump(n){
 pause();if(sandbox)mode(false);
 chapter=n;chapterView();showT3=false;setDay(chapters[n][4]);chooseLayer(chapters[n][5])
}
function setDay(d){
 day=clamp(Math.round(d),0,end);state=data[day];$('#time').value=day;bar($('#time'));$('#stage').textContent=stage(state);
 $('#clock').textContent='Year '+Math.floor(day/365)+' · Day '+day%365;
 if(sandbox)updateKnobs();
 else {
  const snapshot=chapters[chapter][4],onSnapshot=day===snapshot;
  $('#left .intro').textContent=(onSnapshot?'':'At day '+snapshot+' · ')+chapters[chapter][1];
  $('#backscene').innerHTML=onSnapshot?'':'<button data-do="ch'+chapter+'">'+ic('reset')+' Restore chapter snapshot</button>';
 }
 updateLabs();annotations();if(reduce)paint(0)
}
function initLabs(){
 $('#rows').innerHTML=labs.map(([k,name,unit,min,max,col,ref])=>'<button class="lab" data-do="'+k+'"><span class="labname">'+name+ic('info')+'<span class="flag" id="f'+k+'"></span></span><span class="reading"><b id="r'+k+'"></b>'+unit+'<svg viewBox="0 0 94 32" id="g'+k+'"></svg></span><span class="ref">Ref. '+ref+' '+unit+'</span></button>').join('')
}
function updateLabs(){
 for(let l of labs){
  let [k,name,unit,min,max,col]=l,v=state[k],f=flag(v,l);
  $('#r'+k).textContent=fmt(v,k);$('#f'+k).textContent=f;$('#f'+k).className='flag'+(f==='Normal'?'':' warn');
  const vals=Array.from({length:73},(_,i)=>data[Math.round(day*i/72)][k]);
  const low=Math.min(...vals),high=Math.max(...vals),span=Math.max(high-low,(max-min)*.21);
  const pts=vals.map((y,i)=>(i*1.25+1).toFixed(1)+','+(16-23*(y-(low+high)*.5)/span).toFixed(1));
  $('#g'+k).innerHTML='<defs><linearGradient id="lg'+k+'" x2="0" y2="1"><stop stop-color="'+col+'" stop-opacity=".24"/><stop offset="1" stop-color="'+col+'" stop-opacity="0"/></linearGradient></defs><path d="M'+pts.join(' ')+'V32H1Z" fill="url(#lg'+k+')"/><path d="M'+pts.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="2"/><circle cx="'+pts.at(-1).replace(',','" cy="')+'" r="3" fill="'+col+'"/>'
 }
}
function pause(){playing=false;$('#play').innerHTML=ic('play');$('#play').setAttribute('aria-label','Play simulation')}
function run(){
 if(playing)return pause(); if(day>=end)setDay(0);
 playing=true;frac=0;last=performance.now();$('#play').innerHTML=ic('pause');$('#play').setAttribute('aria-label','Pause simulation')
}
let frame=-100;
function animate(t){
 if(t-frame>(reduce?120:42)){
  frame=t;
  if(playing){
   frac+=Math.min(200,t-last)*speed*.033;last=t;
   if(frac>=1){setDay(day+Math.floor(frac));frac%=1}
   if(day>=end)pause()
  }
  if(!reduce&&!panel.open)paint(t)
 }
 requestAnimationFrame(animate)
}
$('#time').oninput=e=>{pause();setDay(+e.target.value)};
$('#ticks').innerHTML='<b></b>'.repeat(21);
$('#years').innerHTML=Array.from({length:6},(_,i)=>'<button style="left:'+i*20+'%" data-do="year'+i+'">'+(i?'Year '+i:'Start')+'</button>').join('');
document.addEventListener('click',e=>{
 let button=e.target.closest('button[data-do]');if(!button)return;
 let a=button.dataset.do;
 if(a==='close')panel.close();
 else if(a==='back')backPage();
 else if(a==='play')run();
 else if(a==='speed'){speed=({1:2,2:4,4:.25,.25:1})[speed];button.textContent=speed+'×'}
 else if(a==='reset'){pause();setDay(0)}
 else if(a.startsWith('year')){pause();setDay(+a.slice(4)*365)}
 else if(a==='step'){pause();setDay(day+42)}
 else if(a==='clear'){pause();changes=[];custom=data=baseline;setDay(day)}
 else if(a==='sand'||a==='tour'){panel.close();mode(a==='sand')}
 else if(/^ch\d/.test(a)){panel.close();jump(+a.slice(2))}
 else if(a.startsWith('layer')){panel.close();chooseLayer(+a.slice(5))}
 else if(a==='toggle'){showT3=!showT3;annotations()}
 else page(a)
});
initLabs();mode(false,true);pause();requestAnimationFrame(animate);
imgs.forEach(im=>im.onload=()=>paint(performance.now()));
