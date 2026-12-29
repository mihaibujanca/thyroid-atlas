const icons={
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',sliders:'M3 5h4m4 0h10M3 12h10m4 0h4M3 19h6m4 0h8M7 3h4v4H7zM13 10h4v4h-4zM9 17h4v4H9z',
library:'M4 3v18M8 3v18m4-16v16m3-17 5 16',up:'M5 19 18 6M6 6h12v12',right:'M4 12h16m-7-7 7 7-7 7',left:'M20 12H4m7-7-7 7 7 7',pulse:'M1 12h6l3-9 4 18 3-9h6',chart:'M3 4v16h18M6 15l4-5 4 3 6-7',plus:'M5 12h14M12 5v14',close:'M5 5l14 14M19 5 5 19',down:'M6 9l6 6 6-6',info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.4',reset:'M4 5v6h6M4 11a8.3 8.3 0 1 1 1 6',play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',pause:'M6 4h4v16H6zM14 4h4v16h-4z',body:'M14 4a2 2 0 1 1-4 0 2 2 0 1 1 4 0M3 7l7 2v5l-2 7m13-14-7 2v5l2 7m-6-7h4',gland:'M12 13C9 13 9 21 6 20S1 4 4 3Q9 2 10 9H14Q15 2 20 3C23 4 21 19 18 20S15 13 12 13Z',follicle:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 2v5m0 10v5M2 12h5m10 0h5M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3',cell:'M21 13C24 0 6 0 3 9S17 28 21 13ZM15 11a3 3 0 1 0-6 0 3 3 0 1 0 6 0',molecule:'M8 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M18 18a4 4 0 1 0-8 0 4 4 0 1 0 8 0M7 9l5 6m3-1 2-7'};
function ic(name){return '<i><svg viewBox="0 0 24 24" fill="'+(['play','pause'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[name]+'"/></svg></i>'}
document.querySelectorAll('i[i]').forEach(x=>x.outerHTML=ic(x.getAttribute('i')));
const $=s=>document.querySelector(s),ctx=$('#scene').getContext('2d'),imgs=['DATA0','DATA1','DATA2','DATA3'].map(src=>{let i=new Image;i.src=src;return i});
let seed=887,rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),dust=Array.from({length:940},()=>[rng(),rng(),rng(),rng(),rng()]);
const scales=['Body','Gland','Follicle','Cell','Molecule'];
let layer=2,showT3=false;
function labels(tags,art=''){
 let lines='',btns='';
 for(let [name,key,x,y,X,Y,c='#8bf8e1'] of tags){
  lines+='<path d="M'+x+' '+y+' L'+(x+(X-x)*.55)+' '+y+' L'+X+' '+Y+'" fill="none" stroke="'+c+'" opacity=".78" stroke-width="1.8"/><circle cx="'+X+'" cy="'+Y+'" r="13" fill="'+c+'" opacity=".24"/><circle cx="'+X+'" cy="'+Y+'" r="6" fill="'+c+'" stroke="white" stroke-width="2"/>';
  btns+='<button class="tag" style="left:'+x/10+'%;top:'+y/10+'%" data-do="'+key+'">'+name+ic(key==='toggle'?'reset':'plus')+'</button>';
 }
 $('#overlay').innerHTML='<svg viewBox="0 0 1000 1000">'+art+lines+'</svg>'+btns
}
function flowing(path,color='#ffdda5',s=1,dur=4){
 if(reduce)return '';
 return Array.from({length:3},(_,i)=>'<circle class="flow" r="'+(6*s)+'" fill="'+color+'"><animateMotion dur="'+dur+'s" begin="-'+(dur/3*i)+'s" path="'+path+'" repeatCount="indefinite"/></circle>').join('')
}
let sceneKey='';
function chooseLayer(n){
 layer=n; sceneKey='';
 $('#scales').innerHTML=scales.map((s,i)=>'<button aria-pressed="'+(i===n)+'" data-do="layer'+i+'">'+ic(s.toLowerCase())+s+'</button>').join('');
 annotations();paint(performance.now());if(!reduce)$('#overlay').animate([{opacity:0,transform:'scale(.96)'},{opacity:1,transform:'scale(1)'}],{duration:320});
}
function annotations(){
 const key=layer+'-'+showT3+'-'+(antiTpoHigh(state.ab))+'-'+(state.attack>.02);
 if(key===sceneKey)return;sceneKey=key;
 let pink='#ff8da7',violet='#caabff',gold='#ffd299';
 if(layer===2)labels([
 ...(state.attack>.02?[['CD8⁺ T cell','cd8',177,108,236,237,violet]]:[['Epithelium','cell',180,123,340,235]]),
 ['Thyrocyte','cell',817,141,584,223],
 ['Colloid','colloid',874,535,586,465,gold],
 ...(antiTpoHigh(state.ab)?[['Anti-TPO','ab',174,828,245,714,pink]]:[['Nucleus','nucleus',165,815,343,712,violet]]),
 ...(state.attack>.02?[['B cell','bcell',779,862,818,746,pink]]:[['Basal surface','nis',768,856,660,772]])
 ]);
 if(layer===0)labels([['Hypothalamus','trh',211,176,508,218],['Pituitary','tsh',788,274,516,245],['Thyroid','thyroid',180,425,480,425,pink],['Heart','sym2',824,544,563,576,pink],['Liver','sym6',170,680,416,669,gold],['Muscle','sym1',782,807,727,735]],bodyArt());
 if(layer===1)labels([['Larynx','larynx',224,129,473,223],['Right lobe','thyroid',140,362,322,421,pink],['Follicles','follicles',841,305,689,427,gold],['Isthmus','isthmus',171,748,490,585,pink],['Trachea','larynx',786,854,524,798]],glandArt());
 if(layer===3)labels([['Colloid','colloid',170,105,347,217,gold],['TPO + H₂O₂','tpo',807,131,638,320,gold],['Thyroglobulin','tg',164,430,409,272],['Lysosome','lys',846,511,667,495,violet],['NIS','nis',153,781,341,691],['T4 + T3','hormone',814,843,598,743,gold]],cellArt());
 if(layer===4){ labels([['Phenolic ring','dio',200,166,299,461],['Amino acid side chain','hormone',750,164,804,520],['Outer ring iodine','dio',219,758,224,605,gold],['Ether bond','tpo',772,755,411,460]],molArt()); $('#overlay').insertAdjacentHTML('beforeend','<button class="tag" style="left:50%;top:84%" data-do="toggle">'+ic('reset')+(showT3?'Show T4':'Convert to T3')+'</button>')}
}
const grad='<defs><radialGradient id="tint" cx="30%" cy="30%" r="74%"><stop stop-color="#f9968b"/><stop offset=".62" stop-color="#be455a"/><stop offset="1" stop-color="#5a1a39"/></radialGradient><linearGradient id="skin"><stop stop-color="#36738c"/><stop offset=".24" stop-color="#14334b"/><stop offset=".53" stop-color="#102238"/><stop offset=".86" stop-color="#193753"/><stop offset="1" stop-color="#47899a"/></linearGradient><radialGradient id="blue"><stop stop-color="#8fbbff"/><stop offset="1" stop-color="#484785"/></radialGradient></defs>';
function glandArt(){
 let lobe='M510 531C569 529 574 385 610 319C653 229 705 239 737 340C768 433 742 618 701 692C643 796 615 690 580 639Q555 610 510 618L488 616V532Z';
 let rings='',dots='';
 for(let i=0;i<13;i++)rings+='<rect x="408" y="'+(336+42*i)+'" width="184" height="37" rx="15" fill="url(#skin)" stroke="#668799" stroke-width="2"/>';
 for(let i=0;i<650;i++){let [u,v,w]=dust[i];dots+='<circle cx="'+(225+555*u)+'" cy="'+(250+500*v)+'" r="'+(w*16+3)+'" fill="url(#tint)" stroke="#ffc2a3" stroke-width="1.2"/>'}
 return grad+'<path d="M378 315L319 129Q408 128 500 181Q592 128 681 129L622 315 500 376Z" stroke="#75a3b6" fill="url(#skin)" stroke-width="3"/>'+rings+'<g id="lobes"><path id="lobe" d="'+lobe+'" fill="url(#tint)" stroke="#fe7c8e" stroke-width="3"/><use href="#lobe" transform="translate(1000 0) scale(-1 1)"/></g><clipPath id="lc"><path d="'+lobe+'"/><path d="'+lobe+'" transform="translate(1000 0) scale(-1 1)"/></clipPath><g opacity=".42" clip-path="url(#lc)">'+dots+'</g><g transform="translate(200 0)"><circle cx="466" cy="454" r="95" fill="#081727" stroke="#fdddb0" stroke-width="2"/><image href="'+imgs[0].src+'" x="341" y="329" width="250" height="250"/></g>'
}
function bodyArt(){
 return grad+'<g fill="url(#skin)" stroke="#74aabb" stroke-width="2"><path d="M354 906Q371 808 326 652L290 873 208 856Q206 605 227 536C251 462 394 478 428 413L430 342Q408 296 401 273C349 91 455 97 500 92C632 88 621 227 599 273L570 342 572 413C606 478 749 462 773 536Q794 605 792 856L710 873 674 652Q629 808 646 906Z"/></g><g fill="none" stroke="#6babc4" opacity=".58" stroke-width="4"><path d="M421 315Q499 405 579 315M286 497Q412 513 484 546M714 497Q588 513 516 546M324 547Q310 608 326 652M676 547Q690 608 674 652"/><path stroke-width="22" stroke-dasharray="4 3" d="M500 372V502"/></g><path fill="url(#blue)" d="M422 222Q402 176 443 148Q466 117 495 143Q548 117 570 176Q598 211 558 229L515 235Q493 210 465 228Z"/><path stroke="#bce3f7" fill="none" stroke-width="4" d="M442 193Q471 198 464 169Q480 148 496 174L492 209M535 160Q523 198 558 201M508 218L516 245M516 257V390" stroke-dasharray="7 7"/><g fill="#74f6d8"><circle cx="508" cy="218" r="9"/><circle cx="516" cy="245" r="9"/></g><g fill="url(#tint)" stroke="#ff9f91" stroke-width="2"><path d="M500 421Q480 378 467 395Q450 458 484 447L500 431 516 447Q550 458 533 395Q520 378 500 421Z"/><path d="M519 582Q499 529 539 550Q594 520 580 617Q545 606 519 582Z"/></g><path fill="#bc7147" d="M384 699Q361 611 519 640Q480 688 384 699Z"/><path fill="url(#tint)" d="M719 592Q782 554 752 739L713 808Q688 759 719 592Z" opacity=".82"/><path stroke="#63d3be" fill="none" stroke-width="4" stroke-dasharray="8 8" d="M476 444Q352 546 406 637M526 444Q615 482 565 539M546 445Q715 470 733 613"/><path stroke="#ffba84" stroke-width="3" stroke-dasharray="6 9" fill="none" d="M475 400Q330 256 474 225"/><g fill="#e1fff5" font-size="24"><text x="535" y="338">TSH</text><text x="302" y="308">T4</text></g>' +flowing('M516 257V390','#74f6d8',.8)+flowing('M475 400Q330 256 474 225')+flowing('M476 444Q352 546 406 637')+flowing('M526 444Q615 482 565 539')+flowing('M546 445Q715 470 733 613')
}
function cellArt(){
 let a='';
 for(let i=0;i<37;i++)a+='<path d="M'+(232+i*15)+' 333v-'+(15+dust[i][0]*18)+'" stroke="#9de9d7" stroke-width="8" stroke-linecap="round"/>';
 for(let i=0;i<58;i++){let [x,y,z]=dust[i];a+='<circle cx="'+(239+505*x)+'" cy="'+(207+y*87)+'" r="'+(3+z*6)+'" fill="#ffe1a3" opacity=".7"/>'}
 return grad+'<clipPath id="ac"><rect x="218" y="322" width="564" height="368" rx="54"/></clipPath><rect x="225" y="192" width="550" height="132" rx="36" fill="#90522c"/><image href="'+imgs[3].src+'" x="55" y="50" width="890" height="890" clip-path="url(#ac)"/><rect x="218" y="322" width="564" height="368" rx="54" fill="none" stroke="#78e0d4" stroke-width="7"/>'+a+'<ellipse cx="451" cy="554" rx="93" ry="81" fill="url(#blue)" stroke="#b0bfff" stroke-width="4"/><circle cx="476" cy="549" r="29" fill="#4a5698"/><circle cx="667" cy="495" r="45" fill="url(#blue)" stroke="#cda7ff" stroke-width="3"/><g fill="#ffca7c"><rect x="319" y="664" width="50" height="54" rx="16"/><rect x="613" y="295" width="50" height="54" rx="16"/><rect x="569" y="667" width="50" height="48" rx="16"/></g><path d="M345 791L345 441Q345 390 443 409T561 282M703 269L680 431M663 542L597 635 597 770" stroke="#ffe0a2" stroke-width="5" stroke-dasharray="8 12" fill="none"/><g text-anchor="middle" fill="#fff" font-size="29" font-weight="550"><text x="345" y="766">I⁻ ↑</text><text x="600" y="777">↓</text><text x="686" y="418">↓</text><text x="495" y="836" fill="#fb9ba9">Blood</text></g><path stroke="#ce677e" stroke-width="5" opacity=".7" d="M281 790h438M281 858h438"/>'+flowing('M345 791L345 441Q345 390 443 409T561 282','#abffe8',1.25,5)+flowing('M703 269L680 431')+flowing('M663 542L597 635 597 770')
}
function molArt(){
 let atoms=[],bonds='',nodes='';
 function atom(x,y,s,c,r=25){atoms.push([x,y,s,c,r]);return [x,y]}
 function bond(a,b){bonds+='<path d="M'+a.join(' ')+'L'+b.join(' ')+'" stroke="#8da7bd" stroke-width="9"/>'}
 for(let k=0;k<2;k++){
  let cx=299+k*229, ring=[];
  // The right ring is numbered from the side chain, the left from the ether.
  // Position 1 on each ring faces right. Removing 5′ leaves 3, 5 and 3′.
  const iodinated = k===0 && showT3 ? [2] : [2,4];
  for(let i=0;i<6;i++){
   const hasH=i!==0 && i!==3 && !iodinated.includes(i);
   ring.push(atom(cx+79*Math.cos(i*Math.PI/3),460+79*Math.sin(i*Math.PI/3),hasH?'CH':'C','#284969',hasH?24:16));
  }
  ring.forEach((v,i)=>bond(v,ring[(i+1)%6]));
  bonds+='<circle cx="'+cx+'" cy="460" r="40" fill="none" stroke="#7594af" stroke-width="5"/>';
  for(const i of iodinated)bond(ring[i],atom(cx-74,460+(i===4?-146:146),'I','#8258b1',30));
  if(!k)bond(ring[3],atom(143,460,'HO','#ae435b',30))
 }
 let ether=atom(413,460,'O','#ad4657',16);
 bond([378,460],ether);bond(ether,[449,460]);bond([607,460],[665,503]);bond(atom(665,503,'CH₂','#284969',30),atom(737,460,'CH','#284969',25));bond([737,460],atom(737,367,'NH₂','#1c779d',32));bond([737,460],atom(820,517,'COOH','#ad4657',43));
 for(let [x,y,s,c,r] of atoms)nodes+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#b9d1e5" stroke-width="2"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-size="22" fill="white">'+s+'</text>';
 return bonds+nodes+'<text x="500" y="724" text-anchor="middle" font-size="37" font-weight="600" fill="white">'+(showT3?'T3 · Triiodothyronine':'T4 · Thyroxine')+'</text>'
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function paint(now){
 const t=reduce?0:now/1300,c=ctx;
 c.setTransform(.875,0,0,.875,262.5,262.5); c.clearRect(-300,-300,1600,1600);
 const dot=(x,y,r,color,alpha=1)=>{c.fillStyle=color;c.globalAlpha=clamp(alpha,0,1);c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
 const glow=(x,y,r,col,a)=>{let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');dot(x,y,r,g,a)};
 const sprite=(k,x,y,s,a=1)=>{if(!imgs[k].naturalWidth)return;c.globalAlpha=a;c.drawImage(imgs[k],x-s/2,y-s/2,s,s)};
 for(let [x,y,z,u,v] of dust){
   let X=x*1540-270+Math.sin(t*u+v*18)*13,Y=y*1500-250+Math.cos(t*z+u*24)*14;
   let a=(1-Math.hypot(X-500,Y-500)/853)*(.24+u*.48)*(.85+.15*Math.sin(t+v*89));
   if(z>.94)glow(X,Y,7+u*19,v>.86?'#bc72cb':'#3eacda',a*.8);
   else dot(X,Y,z*2+.6,v>.86?'#ff8cbe':'#6dc8f6',a)
 }
 if(layer!==2){if(layer===4)glow(475,480,425,'#164363',.43);return}
 const {reserve,attack,ab}=state;
 glow(500,500,543,'#046c92',.63);
 const immune=attack>.02;
 for(let i=0;i<16;i++){
   let [x,y,z,u,v]=dust[i+11],a=i*2.4,r=460+x*161;
   if(immune) sprite(i%3?1:2,500+Math.sin(a+t*.008)*r,500+Math.cos(a+t*.008)*r,28+z*85,(.19+u*.3)*Math.min(1,attack*3));
 }
 sprite(0,500,500,1000);
 glow(451,436,200,'#ffc251',.18+.16*reserve);
 for(let [x,y,z,u,v] of dust){
   let a=x*6.283+t*.027*(z-.5),r=Math.sqrt(y)*205;
   let X=500+Math.cos(a)*r+Math.sin(t*.6+z*12)*3,Y=500+Math.sin(a)*r*.945+Math.cos(t*.55+u*11)*4;
   if(z>.91){glow(X,Y,u*15+4,'#ffb835',.7);dot(X,Y,1.3+u*3,'#fff6b8',.36+v*.49)}
   else dot(X,Y,z*1.9+.3,'#ffe9a7',.18+.53*u)
 }
 let lost=1-reserve;
 for(let i=0;i<21;i++){
  let a=((i*8)%21+.5)*Math.PI*2/21-Math.PI;
  let X=500+Math.cos(a)*290*.966+Math.sin(a)*263*.259,Y=500-Math.cos(a)*290*.259+Math.sin(a)*263*.966;
  let progress=clamp(lost*21-i,0,1);
  if(progress>0){
    glow(X,Y,106,'#090d1f',progress);glow(X,Y,70,'#11101c',progress);
    for(let k=0;k<23;k++){
     let [x,y,z,u,v]=dust[23*i+k];dot(X+(x-.5)*70,Y+(y-.5)*72,z*5,'#c286a8',progress*.53*u)
    }
  }
 }
 if(immune){
  let cells=[[228,234,155,1],[818,744,141,2],[735,158,71,1],[91,548,85,2],[923,364,79,1],[498,891,72,1],[361,103,54,2],[115,354,56,1],[908,665,49,1],[291,826,98,1]];
  for(let [x,y,s,k]of cells){let X=x+Math.sin(t*.52+y)*6,Y=y+Math.cos(t*.56+x)*7;glow(X,Y,s*.77,k===1?'#8a49dd':'#e55488',.55);sprite(k,X,Y,s)}
 }
 if(antiTpoHigh(ab))for(let i=0;i<Math.min(31,Math.ceil(ab/12));i++){
   let [x,y,z,u,v]=dust[i];let a=x*6.283+t*.018,r=379+y*100;
   let X=i?500+Math.sin(a)*r:245+4*Math.sin(t),Y=i?500+Math.cos(a)*r*.94:714+3*Math.cos(t);
   c.save();c.translate(X,Y);c.rotate(i?y*9+t*.17:.46);c.scale(i?z*.87+.34:1.55,i?z*.87+.34:1.55);
   c.globalAlpha=i?.54+.46*u:1;c.strokeStyle='#ff91a9';c.lineCap='round';c.lineWidth=4;c.shadowColor='#fc518c';c.shadowBlur=7;c.beginPath();c.moveTo(-8,-9);c.lineTo(0,0);c.lineTo(8,-9);c.moveTo(0,0);c.lineTo(0,11);c.stroke();c.restore()
 }
}
