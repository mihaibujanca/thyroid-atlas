const groups={0:'I · Foundations',3:'II · How it works',6:'III · In the body',8:'IV · Dysfunction'};
const chapters=[
 ['Purpose','Why do we need a thyroid?','If cells can already match energy supply to demand, what do thyroid hormones add? Follow one climb up the stairs to see how your legs, heart and blood vessels work together. Then ask what had to be in place before you took a step.','What local control can do|How the body directs blood flow|How thyroid hormone shapes the response'],
 ['Hormonal signaling','How can a molecule change a cell?','We saw that T3 can change the number of proteins a cell makes. Now follow the missing steps between the arrival of a signal and a new cellular response.','How a receptor recognizes T3|How binding changes gene expression|Why protein turnover creates a delay'],
 ['T3 and T4','Why supply two related hormones?','A cell can receive hormone from blood and also produce active T3 from T4. That gives different tissues some control over the signal they experience.','Compare their molecular structures|Trace activation and inactivation|Explain how local control changes the response'],
 ['Production','How does the gland make and store hormone?','Look inside a thyroid follicle. The gland concentrates iodide and incorporates it into a protein, allowing it to store a supply of hormone before release.','How iodide enters the cell|Where thyroglobulin and thyroid peroxidase act|How stored hormone reaches blood'],
 ['Distribution','How does a hormone get to its destination?','Trace the journey from blood to the inside of a cell. Most hormone travels bound to proteins, and cell entry depends on transporters.','Distinguish free and bound hormone|Follow tissue uptake and conversion|Relate clearance to hormone half-life'],
 ['Regulation','How does the body adjust production?','Connect the thyroid to the brain. As hormone availability changes, the pituitary adjusts the strength of the signal it sends to the gland.','Connect TRH, TSH and thyroid hormone|Reason through negative feedback|Predict what happens after a delay'],
 ['Organ function','Why can one hormone have so many effects?','Build on the heart and leg muscle examples. Follow a change in hormone action through to a change in physiology.','Energy expenditure and heat|Heart rate and cardiac output|Gut motility, cognition and muscle function'],
 ['Blood tests','What does each blood test actually measure?','Use the feedback loop to distinguish a signal from the pituitary, a circulating hormone level and a marker of autoimmunity. Each answers a different question.','Interpret TSH alongside free T4|Distinguish serum levels from tissue effects|Identify the limits of an antibody test'],
 ['Dysfunction','What happens when part of the system fails?','Work backward from lab patterns. Compare impaired gland output, altered central drive and a temporary release of stored hormone.','Locate the disturbance|Distinguish compensation from failure|Connect a possible mechanism to a symptom'],
 ['Hashimoto’s','How does immune injury affect the whole system?','Start with a working follicle. Follow loss of immune tolerance, tissue injury, compensation by the pituitary and the effects of adding T4.','Immune recognition and cell injury|Why antibodies and hormone levels can diverge|Explore a five-year teaching case']
];
const parts=[['local','Local energy control'],['coordination','Coordinating blood flow'],['signal','Work and capacity'],['tissues','One signal, many tissues'],['check','Check your understanding']];
const num=i=>String(i+1).padStart(2,'0');
let activePart='start';
function group(i){return groups[i]?'<div class="cap part">Part '+groups[i]+'</div>':''}
function outline(){return '<button class="overview" data-open="overview">'+icon('grid')+'Course overview</button>'+chapters.map(([name],i)=>group(i)+'<button class="chapterlink '+(i===0?'current':'')+'" '+(i?'data-open="chapter'+i+'"':'data-go="start"')+'><span>'+num(i)+'</span>'+name+'</button>'+(!i?'<div class="subnav">'+parts.map(([id,n])=>'<button data-go="'+id+'">'+n+'</button>').join('')+'</div>':'')).join('')}
$('#toc').innerHTML=outline();
const glossary={
 'ATP':'Adenosine triphosphate. Cells couple reactions that use ATP to work such as moving ions against their gradients. Cells continually regenerate ATP from ADP and inorganic phosphate.',
 'Cardiac output':'The volume of blood the heart pumps per minute. Multiply the number of beats per minute by the amount ejected per beat.',
 'Hormone':'A chemical messenger. An endocrine gland releases hormones into the circulation. Cells with the appropriate machinery can detect the signal and respond.',
 'Capacity':'The amount of work a cell could carry out in a given time under specified conditions. How much capacity the cell actually uses depends on demand and the signals it receives.',
 'Larynx':'The voice box. It sits above the trachea. Its large thyroid cartilage shares part of the gland’s name but is a separate structure.',
 'Metabolism':'The chemical reactions in cells that transform energy and matter, from breaking down nutrients to building new proteins.',
 'Mitochondria':'Structures inside cells that use energy from fuel oxidation to power ATP production. Some of the energy is released as heat.',
 'Receptor':'A protein that recognizes a particular signal and changes how the cell behaves. Here the signal is T3. Its nuclear receptors help regulate which genes the cell uses.',
 'Steady state':'A condition in which a measured quantity stays roughly constant because processes increasing and decreasing it balance. Both processes can be very active.',
 'T3':'Triiodothyronine. It contains three iodine atoms and is the form that binds most strongly to nuclear thyroid hormone receptors. Much of it is made from T4 outside the thyroid.',
 'T4':'Thyroxine. It contains four iodine atoms and is the major hormone released by the thyroid. Enzymes can remove one specific iodine to make T3.',
 'Thyroid gland':'An endocrine gland below the larynx. Its two lobes usually connect across the front of the upper trachea through a bridge called the isthmus. It releases T4 and T3 into blood.',
 'Trachea':'The windpipe, an airway supported by rings of cartilage. The thyroid sits against its front and sides. Thyroid hormones enter blood rather than the airway.',
 'TSH':'Thyroid-stimulating hormone. A signal released by the anterior pituitary that stimulates thyroid hormone synthesis and release.'
};
const refs=[
 ['Energy use in the heart','Human cardiac metabolism · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC11290709/'],
 ['Matching cardiac ATP supply to demand','Integrated functions of cardiac energetics, mechanics and purine nucleotide metabolism','https://pmc.ncbi.nlm.nih.gov/articles/PMC10956446/'],
 ['Cardiac pacemaking and T3','Thyroid hormone receptors in control of heart rate · Endocrinology','https://academic.oup.com/endo/article/165/9/bqae093/7719369'],
 ['Nerve signals and the circulation during exercise','Autonomic cardiovascular control during exercise · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC10659323/'],
 ['Energy balance and thermogenesis','Thyroid hormone regulation of metabolism · Physiological Reviews','https://pmc.ncbi.nlm.nih.gov/articles/PMC4044302/'],
 ['Tissue-specific T3 action','Deiodinases and the local control of thyroid hormone action','https://pmc.ncbi.nlm.nih.gov/articles/PMC1578599/'],
 ['Hormone feedback','Endotext · Physiology of the hypothalamic-pituitary-thyroid axis','https://www.ncbi.nlm.nih.gov/books/NBK278958/'],
 ['Cardiac calcium cycling','Oxidative stress and heart failure in altered thyroid states · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC3354657/'],
 ['LDL clearance and liver function','Endotext · The effect of endocrine disorders on lipids and lipoproteins','https://www.ncbi.nlm.nih.gov/books/NBK409608/'],
 ['Neural maturation and development','Endotext · Thyroid hormones in brain development and function','https://www.ncbi.nlm.nih.gov/books/NBK285549/'],
 ['Overview of the thyroid and blood tests','American Thyroid Association · Thyroid function tests','https://www.thyroid.org/thyroid-function-tests/'],
 ['T3 receptors and gene regulation','Endotext · Cellular action of thyroid hormone','https://www.ncbi.nlm.nih.gov/books/NBK285568/'],
 ['Conversion of T4 to T3','Endotext · Metabolism of thyroid hormone','https://www.ncbi.nlm.nih.gov/books/NBK285545/'],
 ['Hashimoto’s and hormone production','American Thyroid Association · Hashimoto’s thyroiditis','https://www.thyroid.org/hashimotos-thyroiditis/'],
 ['Muscle blood flow and arterial pressure','Regulation of increased blood flow to muscles during exercise · Physiological Reviews','https://pmc.ncbi.nlm.nih.gov/articles/PMC4551211/'],
 ['Thyroid hormone and skeletal muscle','Thyroid hormones play a role in sarcopenia and myopathies · Review','https://pmc.ncbi.nlm.nih.gov/articles/PMC5992417/']
];
const panel=$('#panel'),inside=$('#interior');
let pathStack=[],size=1;
function goTo(id){
 panel.close();
 const target=document.getElementById(id);
 if(!target)return;
 target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
function dictionary(){
 const list=Object.keys(glossary).filter(k=>(k+' '+glossary[k]).toLowerCase().includes($('#filter').value.toLowerCase().trim()));
 $('#terms').innerHTML=list.map(k=>'<div><h3>'+k+'</h3><p>'+glossary[k]+'</p></div>').join('')||'<p>No matching terms. Try “ATP” or “T3”.</p>'
}
function chapterCard(i){
 let [name,q,body,items]=chapters[i];return ['Chapter '+num(i)+' · '+name,q,'<p>'+body+'</p><div class="steps">'+items.split('|').map((x,n)=>'<div><b>'+num(n)+'</b>'+x+'</div>').join('')+'</div>'+
 (i===9?'<p>The original standalone Hashimoto’s simulation is available as a capstone. Its guided tour begins with immune injury.</p><a class="primary" href="Thyroid%20Atlas.html" target="_blank" rel="noopener">Open saved simulation '+icon('out')+'</a>':'')+
 '<p class="note">'+(i===0?'Full chapter available.':'Chapter preview · The full lesson is still to come.')+'</p><div class="actions">'+(i===0?'<button class="primary" data-go="start">Read chapter 01 '+icon('right')+'</button>':'<button class="quiet" data-open="overview">'+icon('grid')+' All chapters</button>')+(i<9?'<button class="quiet" data-open="chapter'+(i+1)+'">Next preview '+icon('right')+'</button>':'')+'</div>']
}
function sourceLink(i){let [title,detail,url]=refs[i];return '<a target="_blank" rel="noopener" class="source" href="'+url+'"><span><strong>'+title+'</strong><small>'+detail+'</small></span>'+icon('out')+'</a>'}
const mapNodes=[
 ['Hypothalamus','Sets part of the drive to the pituitary through TRH.','6'],
 ['Pituitary','Releases TSH, which stimulates the thyroid.','6'],
 ['Thyroid gland','Uses iodide to make T4 and T3.','4'],
 ['Bloodstream','Distributes hormones, mostly bound to proteins.','5'],
 ['Target cell','Can take up T4 and T3. Some cells convert T4 to T3.','3'],
 ['Nuclear receptor','T3 binding can change gene expression.','2'],
 ['Cellular work','Proteins affect how much work a cell performs and how much it could perform.','1']
];
function content(a){
 if(a.startsWith('chapter'))return chapterCard(+a.slice(7));
 if(a.startsWith('term:'))return ['Glossary',a.slice(5),'<p>'+glossary[a.slice(5)]+'</p><button class="quiet" data-open="dictionary">All definitions '+icon('right')+'</button>'];
 if(a.startsWith('ref:'))return ['Further reading','Source for this section',sourceLink(+a.slice(4))+'<button class="quiet" data-open="sources">All sources '+icon('right')+'</button>'];
 if(a==='settings')return ['Reading settings','Text size','<p>Adjust the text in the chapter.</p><div class="seg">'+['Compact','Standard','Large'].map((x,i)=>'<button data-size="'+i+'" aria-pressed="'+(i===size)+'">'+x+'</button>').join('')+'</div><p id="sample">Thyroid hormones influence how cells use energy.</p>'];
 if(a==='contents')return ['Thyroid Atlas','Contents','<div class="mobiletoc">'+outline()+'</div>'];
 if(a==='overview')return ['Thyroid Atlas','Course overview','<p>Follow normal thyroid function from the work of a single cell to the behavior of the whole system. Then use that model to reason about blood tests and disease.</p><p class="note">Chapter 01 is the full lesson. The other nine chapters open as previews. Chapter 10 also links to the original simulation.</p><div class="listing">'+chapters.map(([name,q],i)=>group(i)+'<button data-open="chapter'+i+'"><b>'+num(i)+'</b><span>'+name+'<small>'+q+'</small></span>'+icon('arrow')+'</button>').join('')+'</div>'];
 if(a==='dictionary')return ['Reference','Glossary','<input type="search" id="filter" placeholder="Find a term or concept" aria-label="Find a term or concept"><div id="terms"></div>'];
 if(a==='sources')return ['Reference','Sources','<p>Reading for this chapter and the course overview. The exercises simplify the physiology and do not estimate individual energy needs or thyroid function.</p>'+refs.map((_,i)=>sourceLink(i)).join('')];
 if(a==='map')return ['Thyroid physiology','System map','<div class="seg" role="group" aria-label="System map view"><button data-map="0" aria-pressed="true">Hormone pathway</button><button data-map="1" aria-pressed="false">Show hormone feedback loop</button></div><p id="mapintro" aria-live="polite"></p><div id="mapnodes"></div>']
}
function makeMap(full){
 $('#mapintro').textContent=full
  ? 'How does the brain regulate thyroid output? As thyroid hormone signaling rises, the pituitary usually releases less TSH. That reduces the stimulus to the thyroid.'
  : 'How does a signal from the thyroid change what a cell does? Follow the hormone from the gland to a target cell.';
 $$('[data-map]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.map===full));
 $('#mapnodes').innerHTML=mapNodes.map(([n,d,ch],i)=>i<2&&!full?'':'<button '+(full?'data-open="chapter'+(ch-1)+'"':'data-go="'+(i===2?'start':i===6?'tissues':'signal')+'"')+'><span><strong>'+n+'</strong><small>'+d+'</small></span>'+icon('arrow')+'</button>').join('')+(full?'<div class="logic"><h3>↺ Negative feedback</h3><p>Thyroid hormone also acts on the pituitary and hypothalamus. A stronger thyroid hormone signal generally reduces TRH and TSH output, lowering the stimulus to the gland.</p></div>':'<p class="note">Select a step to find it in the chapter.</p>')
}
function openPage(a,back=false){
 if(!panel.open)pathStack=[];
 if(!back)pathStack.push(a);
 const [cap,h,body]=content(a);
 inside.innerHTML='<div class="modalbar">'+(pathStack.length>1?'<button data-back aria-label="Back">'+icon('left')+'</button>':'')+'<span class="cap">'+cap+'</span><button data-x aria-label="Close">'+icon('close')+'</button></div><div class="modalbody"><h2 tabindex="-1" id="modalHeading">'+h+'</h2>'+body+'</div>';
 if(!panel.open)panel.showModal();panel.scrollTop=0;$('#modalHeading').focus({preventScroll:true});
 if(a==='dictionary'){$('#filter').oninput=dictionary;dictionary()}
 if(a==='map')makeMap(0);
 highlight()
}
panel.addEventListener('click',e=>{if(e.target===panel)panel.close()});
document.addEventListener('click',e=>{
 let button=e.target.closest('button');if(!button)return;let d=button.dataset;
 if(d.open)openPage(d.open);
 else if(d.term)openPage('term:'+d.term);
 else if(d.ref)openPage('ref:'+d.ref);
 else if(d.go)goTo(d.go);
 else if('x' in d)panel.close();
 else if('back' in d){pathStack.pop();openPage(pathStack.at(-1),true)}
 else if(d.size){size=+d.size;document.documentElement.style.setProperty('--reading',[.93,1,1.14][size]);$$('[data-size]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.size===size))}
 else if(d.map)makeMap(+d.map);
 else if(d.pump){pump=+d.pump;flow()}
 else if(d.widen){widen=+d.widen;flow()}
 else if(d.muscle)showMuscle(+d.muscle);
 else if(d.tissue)showTissue(+d.tissue);
 else if(d.q)choose(+d.q,+d.a);
});
function highlight(){
 $$('.subnav button').forEach(x=>{x.classList.toggle('here',x.dataset.go===activePart);if(x.dataset.go===activePart)x.setAttribute('aria-current','location');else x.removeAttribute('aria-current')})
}
function scrollCheck(){
 let id='start'; for(let [k] of parts)if($('#'+k).getBoundingClientRect().top<=Math.max(145,innerHeight*.32))id=k;
 if(id!==activePart){activePart=id;highlight()}
 $('#readingline').style.width=Math.max(0,Math.min(100,100*scrollY/(document.documentElement.scrollHeight-innerHeight)))+'%'
}
addEventListener('scroll',scrollCheck,{passive:true});addEventListener('resize',scrollCheck);scrollCheck();
