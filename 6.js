importScripts('1.js','2.js','3.js');
let wkGen=-1;
let wkJob=null;
let wkCancelled=false;
let wkChain=Promise.resolve();
let workerFeatures=null;
async function runChunk(c){
const job=wkJob,done={type:'chunkDone',gen:c.gen,chunkId:c.chunkId,items:[],hits:0,aborted:true};
if(c.gen!==wkGen||!job)return self.postMessage(done);
const io={
cancelled:()=>wkCancelled||c.gen!==wkGen,
progress:(p)=>self.postMessage({type:'tick',gen:c.gen,chunkId:c.chunkId,
frac:p.total>0?p.processed/p.total:1,rStr:p.rStr,seedHex:p.seedHex}),
batch:b=>{if(!job.discard)for(const x of b)done.items.push(x);},
yield:()=>new Promise(r=>setTimeout(r,0)),
};
const chunkJob={...job,startSeed:c.startSeed,endSeed:c.endSeed};
if(job.kind==='scan'){
chunkJob.allRanks=job.ranks;
chunkJob.ranks=c.ranks||[c.rank];
if(c.ranks)chunkJob.seedMajor=true;
}
const hits=await getCoreSearchRunner(job.kind)(chunkJob,io);
if(io.cancelled())done.items.length=0;
else{done.hits=hits;done.aborted=false;}
self.postMessage(done);
}
self.addEventListener('message',(e)=>{
const m=e.data;
if(!m)return;
if(m.type==='preflight'){self.postMessage(workerFeatures||'ok');return;}
if(m.type==='cancel'){wkCancelled=true;return;}
if(m.type==='job'){wkGen=m.gen;wkJob=m.job;wkCancelled=false;setDisplayLang(m.job.lang||'EN');return;}
if(m.type==='chunk'){
wkChain=wkChain.then(()=>runChunk(m)).catch((err)=>{
console.error('Worker chunk error:',err);
self.postMessage({type:'error',gen:m.gen,message:''+(err&&err.message||err)});
});
}
});
if(typeof solverWorkerSpeed==='function')workerFeatures={type:'ok',solver:true};
const workerProgress=workerFeatures&&{runs:new Map(),stores:new Map(),resumes:new Map()};
const solverFamilies=new Map();
function setupSolverWorker(m){
solverFamily=Number.isSafeInteger(m.family)&&m.family>0?solverMapEntry(solverFamilies,m.family):null;
setDisplayLang(m.lang||'EN');
self.window=self;
const els=new Map();
for(const id of Object.keys(m.dom||{}))els.set(id,{checked:!!m.dom[id]});
self.document={getElementById:id=>els.get(id)||null};
const chars=m.chars;
readCharStatsFromDom=()=>chars||[];
window._solverFallback=false;
window._solverRenderError=null;
window._solverNeedsKillAll=null;
_solverSearchIncomplete=false;
_solverSearchLimited=false;
_solverGoldState=null;
_solverVerdictMode=!!m.verdict;
_solverResume=null;
}
function solveSolverStep(m,execute){
if(!m.batChecked&&solverBatUnreachable(m.render,m.dom&&m.dom.si_useStats?m.chars:null))return solverDashResult(false,{type:'solveDone',limited:false,renderError:false});
setupSolverWorker(m);
window._solverComboMap={};
window._solverBuckets={};
window._solverComboId=m.idBase||0;
window._solverBucketId=m.bucketBase||0;
const r=m.render,render=()=>renderSolverResult(r.bat,r.monGroups,r.monId,r.mapDeft,r.canRound2,!!m.deferKillAll,r.metal);
const out=execute?execute(render):{html:render()};
if(out.type)return out;
return{
type:'solveDone',...out,
comboMap:window._solverComboMap,buckets:window._solverBuckets,
fallback:window._solverFallback||false,solvable:window._solverSolvable,...solverSearchFlags(),renderError:!!window._solverRenderError,needsKillAll:out.shard&&out.shard.stage||null,
...(!out.shard&&solverBlockRuleEnabled()&&window._solverSolvable===false&&!_solverSearchIncomplete&&solverFieldBlock(r.monGroups,true)>0?{needsBlockFallback:true}:{})
};
}
self.addEventListener('message',(e)=>{
const m=e.data;
if(!m||!/^solve/.test(m.type))return;
if(m.type==='solveFamilyDrop'){
if(Number.isSafeInteger(m.family)&&m.family>0){
if(solverFamily===solverFamilies.get(m.family))solverFamily=null;
solverFamilies.delete(m.family);
}
return;
}
try{
if(!workerFeatures&&m.type!=='solve')throw new Error('Unsupported Solver message');
const out=workerFeatures?solverWorkerSpeed(m,setupSolverWorker,solveSolverStep,workerProgress):solveSolverStep(m);
if(out){out.solveId=m.solveId;self.postMessage(out);}
}catch(err){self.postMessage({type:m.type+'Error',solveId:m.solveId,message:''+(err&&err.stack||err)});}
finally{solverFamily=null;if(m.type==='solve')self._solverComboMap=self._solverBuckets=null;}
});
