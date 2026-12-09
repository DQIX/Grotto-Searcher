importScripts('1.js','2.js');
let wkGen=-1;
let wkJob=null;
let wkCancelled=false;
let wkChain=Promise.resolve();
self.addEventListener('message',(e)=>{
const m=e.data;
if(!m)return;
if(m.type==='cancel'){wkCancelled=true;return;}
if(m.type==='job'){wkGen=m.gen;wkJob=m.job;wkCancelled=false;setDisplayLang(m.job.lang||'EN');initItemI18n();return;}
if(m.type==='chunk'){
wkChain=wkChain.then(()=>runChunk(m)).catch((err)=>{
console.error('Worker chunk error:',err);
self.postMessage({type:'error',gen:m.gen,chunkId:m.chunkId,message:''+(err&&err.message||err)});
});
}
});
async function runChunk(c){
if(c.gen!==wkGen||!wkJob){self.postMessage({type:'chunkDone',gen:c.gen,chunkId:c.chunkId,items:[],hits:0,aborted:true});return;}
const job=wkJob;
const items=[];
const io={
cancelled:()=>wkCancelled||c.gen!==wkGen,
progress:(p)=>self.postMessage({type:'tick',gen:c.gen,chunkId:c.chunkId,
frac:p.total>0?p.processed/p.total:1,rStr:p.rStr,seedHex:p.seedHex}),
batch:b=>{if(!job.discard)for(const x of b)items.push(x);},
yield:()=>new Promise(r=>setTimeout(r,0)),
};
const extra={startSeed:c.startSeed,endSeed:c.endSeed};
if(job.kind==='scan'){
extra.allRanks=job.ranks;
extra.ranks=c.ranks||[c.rank];
if(c.ranks)extra.seedMajor=true;
}
const chunkJob=Object.assign({},job,extra);
const runner=getCoreSearchRunner(job.kind);
const hits=runner?await runner(chunkJob,io):0;
const aborted=io.cancelled();
self.postMessage({type:'chunkDone',gen:c.gen,chunkId:c.chunkId,
items:aborted?[]:items,hits:aborted?0:hits,aborted});
}
const _solverResumeStore=new Map(),solverProofRuns=new Map(),solverProveStores=new Map();
let solverShardSpec;
function setupSolverWorker(m){
if(!('spec'in m))solverShardSpec=null;
setDisplayLang(m.lang||'EN');
self.window=self;
const els=new Map();
for(const id of Object.keys(m.dom||{}))els.set(id,{checked:!!m.dom[id]});
self.document={getElementById:id=>els.get(id)||null};
const chars=m.chars;
readCharStatsFromDom=()=>chars||[];
Object.assign(window,{
_solverComboMap:{},
_solverComboId:m.idBase||0,
_solverBucketId:m.bucketBase||0,
_solverBuckets:{},
_solverFallback:!!m.initialFallback,
_solverSolvable:null,
_solverNeedsKillAll:null
});
_solverSearchIncomplete=false;
_solverSearchLimited=false;
_solverGoldState=null;
_solverVerdictMode=!!m.verdict;
_solverResume=null;
solverProof=m.proveKey?{base:m.proveKey,width:m.proveWidth||2,need:[],wanted:new Set(),inbox:new Map(),learned:[]}:null;
}
function solverProveTask(t,chars,cache){
let st=solverProveStores.get(t.ctx);
if(!st){
const base=t.ctx.slice(0,t.ctx.lastIndexOf(':')),spec=t.spec.ctx;
let field;
for(const prior of solverProveStores.values())if(prior.base===base){field=prior;break;}
const ctx={...spec,_offTargets:field?field.ctx._offTargets:spec._offTargets,dispatched:true,mon:MONSTER_DB[spec.hexId]||null,_offProofs:new Map(),mercyTrials:new Map(),shutLog:[]};
st={base,ctx,build:t.spec.build,cache:field&&field.cache,keys:new Map(),shared:field?field.shared:Object.assign({simFields:new WeakMap(),damageOrders:new Map(),blockForms:new WeakMap()},t.spec.estimates?{estimates:solverEstimates()}:{})};
}
solverCachePut(solverProveStores,t.ctx,st,32);
if(t.shut)solverShutApply(st.ctx,t.shut);
solverApplyBuildContext(st.build);
if(cache&&!st.cache)st.cache=cache;
if(st.cache)_solverDmgCache=st.cache;else{resetSolverDamageCache(false,chars,t.spec.hex);st.cache=_solverDmgCache;}
let k=st.keys.get(t.key);
const n=t.hist.length,same=k&&k.hist.every((tag,i)=>i>=n||tag===t.hist[i]);
if(same&&k.hist[n]===t.tag)return Object.assign({id:t.id,learned:[]},k.res[n]);
if(!same||k.hist.length>n){
const c=t.carry,state=c&&{raw:c.raw,tension:c.tension,fEls:c.fEls,accept:c.mercy?solverMercyChipPrefixOK:undefined,battles:new Map(c.parties?[[c.raw.assign.join(','),new Map(c.parties)]]:[])};
st.ctx._offProofs.delete(t.key);st.keys.set(t.key,k={e:{combo:k?k.e.combo:t.combo,offKey:t.key},hist:c?t.hist.slice():[],res:[],gold:Object.assign({gold:false,mode:st.ctx.mode},st.shared),fin:new Map(c?[[t.tag.split('|')[4],{combo:c.combo,conditionState:state}]]:[])});}
const run=tag=>{const[kind,g,b,o,x]=tag.split('|'),H=k.gold;_solverGoldState=H;if(g!=='0'&&!H.gold){H.below=g==='B';solverNoteGold('gold');}
const was=H.gold;
H.below=b==='1';H.orange=o==='1';H.maybeOrange=false;
_solverSearchIncomplete=false;_solverSearchLimited=false;raceMulKills=null;
const step=k.hist.push(tag)-1;
if(kind==='P'){
solverOffProve(st.ctx,k.e,!!x);
const work=st.ctx._offProofs.get(t.key),pack=f=>{
if(!f)return f;
const p=f.proof,proof=p&&st.ctx.T>1&&!st.ctx.isMetal?{rating:p.rating,assign:p.assign,eggAssign:p.eggAssign,fallbackKind:p.fallbackKind}:p;
return{combo:p&&f.combo!==k.e.combo?f.combo:undefined,proof,kills:f.kills?[...f.kills]:[],carry:p&&solverCarryOf(f)};
};
return k.res[step]={gold:pack(work.gold),orange:pack(work.orange),below:!!work.below,trials:work.trials.length,noted:H.gold&&!was,maybeOrange:!!H.maybeOrange,...solverSearchFlags()};
}
let fin=k.fin.get(x);
if(!fin){const work=st.ctx._offProofs.get(t.key),found=x==='o'?work.orange:work.gold;fin={combo:found.combo,conditionState:found.state};k.fin.set(x,fin);}
finalizeSolverConditionProof(fin,st.ctx._offTargets,st.ctx.hexId,st.ctx.bat,kind==='O');
return k.res[step]={proof:fin.conditionProof,cleared:!fin.conditionState,...solverSearchFlags()};
};
while(k.hist.length<t.hist.length)run(t.hist[k.hist.length]);
const r=run(t.tag);
if(r.gold&&!r.gold.proof&&!r.trials&&!(r.orange&&r.orange.proof)){st.keys.delete(t.key);st.ctx._offProofs.delete(t.key);}
return Object.assign({id:t.id,learned:st.ctx.shutLog.splice(0)},r);
}
function solverProveSelf(t){
const keep=[_solverGoldState,_solverSearchIncomplete,_solverSearchLimited,raceMulKills,_solverDmgCache,solverApplyBuildContext()];
try{const r=Object.assign(solverProveTask(t,readCharStatsFromDom(),_solverDmgCache),{self:true});if(r.learned.length)solverProof.learned.push([t.ctx,r.learned]);r.learned=[];return r;}
finally{[_solverGoldState,_solverSearchIncomplete,_solverSearchLimited,raceMulKills,_solverDmgCache]=keep;solverApplyBuildContext(keep[5]);}
}
function solveSolverStep(m,inbox,live,idle){
setupSolverWorker(m);
if(solverProof){if(inbox)solverProof.inbox=inbox;if(idle>0)solverProof.width=Math.max(solverProof.width,idle+1);solverProof.idle=idle;solverProof.until=Date.now()+SOLVER_PROOF_SLICE;}
const kept=live||(m.resume?_solverResumeStore.get(m.resume):null);
let html;
if(kept){
_solverResumeStore.delete(m.resume);
_solverGoldState=kept.gold;
[_solverSearchIncomplete,_solverSearchLimited]=kept.flags;
_solverDmgCache=kept.cache;solverApplyBuildContext(kept.build);
Object.assign(window,{_solverFallback:kept.fallback,_solverSolvable:live?kept.solvable:true,_solverNeedsKillAll:m.round2&&!live?null:kept.needsKillAll});
if(!live){
if(!m.round2)kept.stop.on=false;
else{
const field=kept.needsKillAll.kind==='kmc'?'prebuiltKmc':'prebuiltKillAll';
kept.options['_'+field]=m[field];
kept.options._deferKillAll=!!m.deferKillAll;
solverSearchFlags(m[field]);
}
}
try{html=kept.finish()||'';}
catch(e){html=solverRenderFailed(e);}
finally{_solverGoldState=null;}
}else html=renderSolverResult(m.render.bat,m.render.monGroups,m.render.monId,m.render.mapDeft,m.render.canRound2,!!m.forceKillAll,
m.prebuiltKmc||null,m.prebuiltKillAll||null,!!m.deferKillAll,!!m.incomplete,!!m.limited,m.render.metal);
const stopped=_solverResume,key=m.resumeKey||'r2#'+m.solveId;_solverResume=null;
if(solverProof&&(solverProof.need.length||solverProof.pause)){solverProof.live=stopped;return{type:'solveDone',needsProofs:solverProof.need,learned:solverProof.learned,waitAll:!!solverProof.settle&&!solverProof.deferred};}
if(stopped){
_solverResumeStore.set(key,Object.assign(stopped,{proveKey:m.proveKey}));
while(_solverResumeStore.size>32){const[old,gone]=_solverResumeStore.entries().next().value;_solverResumeStore.delete(old);if(gone.proveKey)solverProofRuns.delete(gone.proveKey);}
}
const nextStage=window._solverNeedsKillAll;
return{
type:'solveDone',
html,...(stopped?{resumeKey:key,...(nextStage?{}:{verdictOnly:true})}:{}),
comboMap:window._solverComboMap,buckets:window._solverBuckets,
fallback:window._solverFallback||false,solvable:window._solverSolvable,...solverSearchFlags(),renderError:!!window._solverRenderError,needsKillAll:nextStage&&nextStage.stage||null,
...(nextStage?{stageKind:nextStage.kind}:{})
};
}
self.addEventListener('message',(e)=>{
const m=e.data;
if(!m)return;
const fail=err=>self.postMessage({type:m.type+'Error',solveId:m.solveId,message:''+(err&&err.stack||err)});
switch(m.type){
case'solve':
try{
let run=m.proveKey&&solverProofRuns.get(m.proveKey),out,at=0;
if(m.rerun?!run&&m.restore:m.proveKey&&(!run||!m.resume)){
run={chain:m.restore||[],inbox:new Map()};
}
if(run)solverCachePut(solverProofRuns,m.proveKey,run,32);
const step=(msg,live)=>solveSolverStep(msg,run&&run.inbox,live,m.proveIdle);
if(m.rerun){
if(!run)throw new Error('Solver proof run lost');
for(const r of m.proofs)if(!run.inbox.has(r.id))run.inbox.set(r.id,r);
for(const[ctx,events]of m.shut||[]){const st=solverProveStores.get(ctx);if(st)solverShutApply(st.ctx,events);}
at=run.live?run.live.at:0;
out=step(run.chain[at],run.live&&run.live.kept);
while(!out.needsProofs&&at<run.chain.length-1)out=step(run.chain[++at],null);
}else{
if(run)at=run.chain.push(m)-1;
out=step(m,null);
}
if(run)run.live=out.needsProofs&&solverProof.live?{at,kept:solverProof.live}:null;
if(out.needsProofs&&!(run&&run.live))out.waitAll=true;
out.solveId=m.solveId;
self.postMessage(out);
}catch(err){fail(err);}
return;
case'solveProve':
try{
setupSolverWorker(m);
self.postMessage({type:'solveProveDone',solveId:m.solveId,result:solverProveTask(m.task,m.chars||[])});
}catch(err){fail(err);}
finally{_solverGoldState=null;}
return;
case'solveProveDrop':{
if(m.confirmed){
for(const st of solverProveStores.values())if(st.base===m.confirmed){
for(const[key,k]of st.keys){
const work=st.ctx._offProofs.get(key);
if(work){
if(!work.gold.proof&&!(work.orange&&work.orange.proof)){st.keys.delete(key);st.ctx._offProofs.delete(key);continue;}
work.trials=[];
}
k.gold.packs=k.gold.orangeWork=k.gold.fixedOrange=null;
}
}
return;
}
const keys=new Set(m.keys);
for(const key of keys)solverProofRuns.delete(key);
if(solverProof&&keys.has(solverProof.base))solverProof=null;
for(const[key,entry]of _solverResumeStore)if(keys.has(key)||keys.has(entry.proveKey))_solverResumeStore.delete(key);
for(const[ctx,st]of solverProveStores)if(keys.has(st.base))solverProveStores.delete(ctx);
solverShardSpec=null;
if(m.idle||!solverProofRuns.size&&!solverProveStores.size&&!_solverResumeStore.size){
resetSolverDamageCache();
self._solverComboMap=self._solverBuckets=null;
}
return;
}
case'solveKmcShard':
case'solveKillAllShard':
try{
setupSolverWorker(m);
const spec=solverShardSpec=m.spec||solverShardSpec;
resetSolverDamageCache(spec.useStats,m.chars||[],spec.fieldHexes[0]);
const payload=buildSolverShardPayload(spec,m.roots);
self.postMessage({type:m.type+'Done',solveId:m.solveId,payload});
}catch(err){fail(err);}
}
});
