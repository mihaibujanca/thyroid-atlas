const end=1825, tx=1600, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
function course(d,scenario='typical'){
 let attack=d<180?0:d<430?(d-180)/250:1;
 if(scenario==='stable') attack*=.11;
 if(scenario==='leak') attack*=.57;
 if(scenario==='healthy') attack=0;
 let ab=scenario==='healthy'?12:12+300*(1-Math.exp(-Math.max(0,d-180)/140))*(1+.09*Math.sin(d/106));
 let leak=scenario==='leak'&&d>=396?1.9*Math.exp(-(d-396)/17):0;
 return {attack,ab,leak,iodine:1,conv:1,gain:6,lt:scenario==='typical'&&d>=tx?.78:0}
}
function simulate(scenario='typical',changes=[]){
 let t4=1,t3=1,log=0,reserve=1,tissue=1,data=[],over={};
 for(let d=0;d<=end;d++){
  let event=changes[d];
  if(event){if(event.reserve!=null)reserve=event.reserve; Object.assign(over,event)}
  const inputs={...course(d,scenario),...over,reserve};
  const {attack,iodine,conv,gain,lt,ab,leak}=inputs;
  let tsh=1.6*Math.exp(log), output=reserve*iodine*2.7*tsh/(2.72+tsh);
  data.push({...inputs,tsh,t4:t4*1.25,t3:t3*3.2,tissue,output,d});
  let target=clamp(gain*(1-.82*t4-.18*t3),-5,4.2);
  tissue+=(.32*t4+.68*t3-tissue)*(1-Math.exp(-1/18));
  log+=(target-log)*(1-Math.exp(-1/6));
  t3+=(.18*(output+leak)+.82*conv*t4-t3)*.5;
  t4+=(output+leak+lt-(.8+.2*conv)*t4)*(1-Math.pow(.5,1/7));
  reserve*=Math.exp(-attack*.00112);
 }
 return data
}
