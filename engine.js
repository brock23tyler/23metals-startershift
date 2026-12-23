(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.StarterShift=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const context=(energy,minutes)=>energy+':'+(minutes<20?'short':minutes<45?'medium':'long');
function estimate(history,category,energy,minutes){const k=context(energy,minutes);let yes=0,no=0;for(const h of history){if(h.category!==category)continue;const w=h.context===k?1:.35;h.success?yes+=w:no+=w}return {p:(2+yes)/(4+yes+no),observations:yes+no}}
function rank(tasks,history,energy,minutes,now=new Date()){return tasks.filter(t=>!t.done&&Number.isFinite(t.minutes)&&t.minutes>0&&t.minutes<=minutes).map(t=>{
const e=estimate(history,t.category,energy,minutes);let urgency=.14;if(t.due){const days=Math.ceil((new Date(t.due+'T23:59:59')-now)/86400000);urgency=days<0?.42:days<=1?.36:days<=3?.24:days<=7?.17:.08}
const energyFit=t.effort===energy?.10:(energy==='low'&&t.effort==='high'?-.20:energy==='high'&&t.effort==='low'?-.04:0);
const timeFit=Math.min(t.minutes/minutes,.95)*.10;
const score=e.p*.65+urgency+energyFit+timeFit;
return {...t,score,probability:e.p,observations:e.observations,why:[t.due?('Due '+t.due):'No deadline set',energyFit>0?'Matches energy':energyFit<0?'Energy mismatch':'Flexible effort',e.observations>0?'Learning from your feedback':'Neutral starting estimate']}
}).sort((a,b)=>b.score-a.score||String(a.id).localeCompare(String(b.id)))}
function feedback(history,task,energy,minutes,success){return [...history,{category:task.category,context:context(energy,minutes),success:!!success}].slice(-300)}
return {context,estimate,rank,feedback};
});
