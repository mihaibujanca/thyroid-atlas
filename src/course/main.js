'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const icons={
 menu:'M3 5h18M3 12h18M3 19h18', book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14', map:'M9 2h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 7v5M6 16v-4h12v4',library:'M4 3v18M8 3v18m4-16v16m3-17 5 16',right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',down:'M6 9l6 6 6-6', close:'M5 5l14 14M19 5 5 19',out:'M5 19 18 6M6 6h12v12',grid:'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',reset:'M4 5v6h6M4 11a8.3 8.3 0 1 1 1 6',thyroid:'M12 13C9 13 9 21 6 20S1 4 4 3Q9 2 10 9H14Q15 2 20 3C23 4 21 19 18 20S15 13 12 13Z',cell:'M21 13C24 0 6 0 3 9S17 28 21 13ZM15 11a3 3 0 1 0-6 0 3 3 0 1 0 6 0',membrane:'M2 7h6m8 0h6M2 17h6m8 0h6M8 5h3v14H8zM14 5h3v14h-3zM4 9v6m16-6v6',bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',check:'M4 12l5 5L20 6',arrow:'M9 5l7 7-7 7',idea:'M9 21h6M10 18c0-5-5-4-5-10a7 7 0 0 1 14 0c0 6-5 5-5 10Z',dot:'M12 4v16M4 12h16'};
function icon(k){return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
$$('[data-i]').forEach(x=>x.outerHTML=icon(x.dataset.i));
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const paths=['M16 7C15 2 9 2 8 7Q2 8 4 15Q0 22 7 24Q9 31 16 26Q22 31 25 24Q32 21 28 15Q30 8 24 7C23 2 17 2 16 7V26M8 7q-1 5 4 5M24 7q1 5-4 5M4 15q5-2 6 3M28 15q-5-2-6 3M7 24q0-5 5-3M25 24q0-5-5-3', 'M3 11Q10 5 18 8Q21 9 29 9Q30 14 22 17L16 18Q12 25 4 25Q2 24 3 11ZM17 8q-2 6-1 10'];
function organ(i){return '<svg viewBox="0 0 32 32" class="organ" aria-hidden="true"><path d="'+paths[i-1]+'" stroke="currentColor" fill="#e1eee7" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
const responses=[
 ['Liver','How is LDL removed from the blood?','T3 signaling in liver cells helps regulate the abundance of LDL receptors on their surface. These receptors capture particles that carry cholesterol in the bloodstream.','Changes in receptor abundance can alter how quickly the liver clears LDL particles. This is one reason thyroid function can matter when interpreting a cholesterol test.',8,2],
 ['Developing brain','Why does timing matter during development?','During sensitive periods, T3 regulates genes involved in the maturation and migration of nerve cells and the formation of myelin, the insulating sheath around many axons.','The right hormonal environment helps neural circuits form on schedule. Some effects of severe early deficiency can persist, even if hormone levels recover later.',9,1]
];
function showTissue(i){
 $$('[data-tissue]').forEach((el,n)=>el.setAttribute('aria-pressed',i===n));
 let [title,q,p,a,id,img]=responses[i];
 $('#target').innerHTML='<div>'+organ(img)+'<h4>'+q+'</h4></div><p>'+p+'</p><p>'+a+' <button data-ref="'+id+'">Source ↗</button></p>'
}
showTissue(0);
function beats(){
 const rate=+$('#rate').value, factor=rate/60, ratio=(factor.toFixed(2).replace(/0+$/,'').replace(/\.$/,''))+'×';
 $('#rateval').textContent=rate+' bpm';$('#rate').setAttribute('aria-valuetext',rate+' beats per minute');
 const path=range(rate/10,i=>'<path d="M'+i*600/(rate/10)+' 33h5l4-16 5 31 5-15h'+(600/(rate/10)-19)+'"/>');
 $('#beatmarks').innerHTML='<svg viewBox="0 0 600 60" fill="none" stroke="#226b5c" stroke-width="2.4" stroke-linejoin="round">'+path+'</svg><span>'+rate/10+' beats in 6 seconds</span>';
 for(let k of ['spent','made']){$('#'+k).style.width=(50*factor)+'%';$('#'+k+'val').textContent=ratio}
 $('#beatnote').innerHTML='<strong>ATP level stays steady.</strong> '+(rate===60?'Move the slider to 120 beats/min. Can the cell keep the same amount of ATP while using it twice as fast?':rate===120?'The heart now uses ATP twice as fast. Its cells also make ATP twice as fast. Measuring the amount present at a single instant would miss the change in workload.':'The heart uses more ATP each minute. Because replacement speeds up by the same amount, the supply in the cell holds steady.');
}
$('#rate').oninput=beats;beats();
let widen=0,pump=0;
function flow(){
 for(const [kind,value] of [['widen',widen],['pump',pump]]){
  $$('[data-'+kind+']').forEach(el=>el.setAttribute('aria-pressed',+el.dataset[kind]===value))
 }
 const total=pump?12:6,legs=total/(widen?2:6);
 const route=(name,value,need)=>{
  $('#'+name+'flow').innerHTML=range(10,i=>'<i class="'+(i<value?'delivered':i<need?'short':'')+'"></i>');
  $('#'+name+'number').textContent=value+' of '+need+' needed';
  if(value>need)$('#'+name+'number').textContent=value+' delivered · '+need+' needed';
 };
 route('leg',legs,6);route('body',total-legs,5);
 $('#flowwhy').innerHTML=[
  '<strong>The climb begins.</strong> The heart is still supplying resting flow. Only one unit reaches the legs. Widen their vessels to see where additional flow comes from.',
  '<strong>More pumping alone.</strong> The heart pumps twice as much, but the legs still receive just one sixth of it. Widening their vessels will direct a larger share toward them.',
  '<strong>A larger share of the same total.</strong> Three units now reach the legs, leaving three for the other organs. Neither group gets enough. What if the heart pumps more too?',
  '<strong>Both needs are met.</strong> The heart supplies more blood per minute and the legs receive a larger share. Switch either setting back to see why the two adjustments work together.'
 ][2*widen+pump];
}
$('#flowreset').onclick=()=>{widen=0;pump=0;flow()};flow();
const muscles=[
 ['Nerves adjust the pacemaker and the strength of contraction so the heart can pump more blood per minute.','T3 helps regulate the calcium pumps needed for rapid relaxation. When the heart speeds up, it has less time to relax and refill between beats.','If relaxation is too slow, a faster rhythm may leave less blood to pump with each beat.',7],
 ['Motor nerves recruit muscle fibers and tell them when to contract to lift you onto the next step.','T3 helps shape the mix of myosin proteins in these fibers. Myosin uses ATP to generate force. Its different forms affect how quickly a fiber shortens and how much ATP that costs. Activity and training matter too.','The same nerve command can produce different contraction speeds and energy costs depending on the proteins already in the fiber.',15]
];
function showMuscle(i){
 $$('[data-muscle]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.muscle===i));
 let [now,prior,effect,ref]=muscles[i];
 $('#muscleroles').innerHTML='<div><h4>During the climb</h4><p>'+now+'</p></div><div><h4>Before the first step</h4><p>'+prior+' <button data-ref="'+ref+'">Source ↗</button></p></div><p>'+effect+'</p>';
}
showMuscle(0);

const checks=[
 ['Two heart cells have the same ATP concentration. Could one be using ATP faster?',['No. Equal concentrations mean equal rates of use.','Yes, if it also replaces ATP faster.','Only if the thyroid has just released extra T3.'],1,['A concentration tells you how much is present at one moment. Both production and consumption can change together.','The same amount can be maintained at different rates of turnover. Local energy balance alone tells you little about workload.','Existing machinery can increase ATP production as demand rises. The heart need not wait for a new thyroid signal.'],'local'],
 ['A heart muscle cell has fewer calcium pumps than usual but plenty of ATP. What might still limit its ability to relax?',['The cell needs extra ATP before it can use any of its pumps.','The pumps must work faster because there are fewer of them.','The maximum rate at which the remaining pumps can move calcium.'],2,['ATP is already available here. The question is whether there are enough pumps to complete the work in time.','A smaller number of pumps doesn’t guarantee that each one speeds up. Each has a maximum speed.','A cell can have enough ATP and still lack the machinery to use it quickly enough. T3 helps regulate the abundance and activity of these pumps.'],'signal'],
 ['You start climbing. Blood flow to your legs rises within seconds, while circulating thyroid hormone levels stay steady. How do you explain this?',['Nerves and local signals change blood flow using machinery that thyroid hormone helped maintain.','Local ATP balance in the heart tells it exactly how much blood the legs require.','Thyroid hormone can influence the climb only if its concentration rises at that moment.'],0,['Immediate coordination and prior hormone action can both matter. The hormone can shape the response without a new surge.','The heart can balance its own ATP use at many different workloads. Signals from outside the heart help adjust blood flow to the legs.','A steady signal can maintain proteins over time. Those proteins are already available when the nerve signal arrives.'],'coordination']
];
const answers=[-1,-1,-1];
$('#questions').innerHTML=checks.map(([q,opts],j)=>'<fieldset><legend><span class="cap">Question 0'+(j+1)+'</span>'+q+'</legend>'+opts.map((a,i)=>'<button data-q="'+j+'" data-a="'+i+'" aria-pressed="false"><span>'+('ABC'[i])+'</span>'+a+'</button>').join('')+'<div role="status" id="answer'+j+'"></div></fieldset>').join('')+'<div id="score" aria-live="polite"></div>';
function choose(j,i){
 let [q,opts,right,feedback,go]=checks[j];answers[j]=i;
 $$('[data-q="'+j+'"]').forEach((el,n)=>{el.setAttribute('aria-pressed',n===i);el.className=n===i?(i===right?'yes':'again'):''});
 $('#answer'+j).innerHTML='<p><strong>'+(i===right?'Correct. ':'Try again. ')+'</strong>'+feedback[i]+' <button data-go="'+go+'">Revisit section ↑</button></p>';
 let n=checks.filter((x,t)=>answers[t]===x[2]).length;
 $('#score').innerHTML='<strong>'+(n===3?'All three explained':n+' of 3 correct')+'</strong><button class="restart" id="again">'+icon('reset')+' Try from scratch</button>';
 $('#again').onclick=()=>{answers.fill(-1);$$('[data-q]').forEach(b=>{b.className='';b.setAttribute('aria-pressed','false')});$$('fieldset [role=status]').forEach(el=>el.textContent='');$('#score').innerHTML='';goTo('questions')};
}
