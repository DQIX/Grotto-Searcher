let _dq9Pool=null;
let _dq9PoolFailed=false;
let _dq9PreflightDone=false;
let _dq9Gen=0;
let _dq9Active=null;
let searchCancel=false;
let screeningPool=null;
let poolHooks=null;
function pickChunkSize(kind,totalUnits,workerCount){
const hi=kind==='scan'?1024:2048;
const want=Math.ceil(totalUnits/Math.max(1,workerCount*12));
return Math.max(hi/16,Math.min(hi,want));
}
function getWorkerCount(){
try{const n=parseInt(new URLSearchParams(window.location.search).get('workers'),10);if(n>=1)return Math.min(n,256);}catch(err){}
return Math.max(1,Math.min(navigator.hardwareConcurrency||4,256));
}
function getWorkerBlobURL(){return '6.js';}
let firstPoolWorker=null;
let poolFeatures=null;
const poolReady=new Promise(function runWorkerPreflight(ready){
let url,w,timeout;
const end=(reason,detail)=>{
if(_dq9PreflightDone)return;
clearTimeout(timeout);
if(w)w.onmessage=w.onerror=null;
if(reason){
if(w)w.terminate();

const msg='[DQ9] Worker preflight '+reason+' — disabling Workers';
if(detail===undefined)console.warn(msg);else console.warn(msg,detail);
}else{
firstPoolWorker=w;
console.info('[DQ9] Worker preflight OK');
}

_dq9PoolFailed=!!reason;_dq9PreflightDone=true;ready();
};
if(typeof Worker==='undefined')return end('unsupported');
try{
url=getWorkerBlobURL();w=new Worker(url);
timeout=setTimeout(()=>end('timeout'),10000);
w.onmessage=e=>{
if(e.data&&e.data.type==='ok')poolFeatures=e.data;
if(e.data==='ok'||poolFeatures)end();else end('unexpected reply',e.data);
};
w.onerror=e=>end('error',e.message||e);
w.postMessage({type:'preflight'});
}catch(e){end('exception',e);}
});
function createPoolWorker(blobURL,onmessage,onerror){
const w=firstPoolWorker||new Worker(blobURL);
firstPoolWorker=null;
w.onmessage=onmessage;
w.onerror=onerror;
return w;
}
function releasePoolWorker(wi){const p=_dq9Pool||screeningPool;if(p&&!p.idle.includes(wi))p.idle.push(wi);}
function broadcastToPool(msg){
if(_dq9Pool)for(const w of _dq9Pool.workers)w.postMessage(msg);
}
function dispatchPoolJobs(){
const a=_dq9Active,p=_dq9Pool;
if(a&&p&&!a.finished){
while(a.queue.length>0&&p.idle.length>0){
const chunkId=a.queue.shift();
const wi=p.idle.pop();
a.inFlight.set(chunkId,0);
p.workers[wi].postMessage(Object.assign({type:'chunk',gen:a.gen},a.chunks[chunkId]));
}
}
if(poolHooks)poolHooks.dispatch();
}
(function(){
if(typeof document==='undefined'||!document.createElement||!document.body||!document.body.appendChild||!document.body.removeChild||!document.body.querySelectorAll||typeof MutationObserver!=='function')return;
function supportsFlexGap(){
var probe=document.createElement('div');
probe.style.cssText='position:absolute;visibility:hidden;display:flex;flex-direction:column;row-gap:1px';
probe.innerHTML='<i style="height:1px"></i><i style="height:1px"></i>';
document.body.appendChild(probe);
var supported=probe.scrollHeight===3;
document.body.removeChild(probe);
return supported;
}
function start(){
if(supportsFlexGap())return;
var selector='.header,.flex-row,.dwrow,.dwf,.checkbox-field,.cb-pair,.chest-count-row,.si-grid,.si-field,#solverPanel .sv-row,#solverPanel .sv-hdr,.mrt-topbar,.mrt-tbg,.gap2,.gap4,.gap6,.gap8,.chest-count-row>label,[style*="gap:"]';
var states=new WeakMap(),bases=new WeakMap(),applied=new WeakMap(),ownedStyle=new WeakMap();
function base(child){
var saved=bases.get(child);
if(!saved){
var css=getComputedStyle(child);
saved=[css.marginTop,css.marginRight,css.marginBottom,css.marginLeft];
saved.paddingTop=css.paddingTop;
saved.paddingLeft=css.paddingLeft;
bases.set(child,saved);
}
return saved;
}
function setStyle(el,key,value){
var changes=applied.get(el);
if(!changes){changes={};applied.set(el,changes);}
var prior=changes[key];
if(prior&&prior[0]===value&&el.style[key]===prior[1])return;
if(el.style[key]!==value){el.style[key]=value;ownedStyle.set(el,el.getAttribute('style'));}
changes[key]=[value,el.style[key]];
}
function setMargin(child,values){['marginTop','marginRight','marginBottom','marginLeft'].forEach(function(key,i){setStyle(child,key,values[i]);});}
function add(value,gap){return gap?'calc('+value+' + '+gap+'px)':value;}
function update(el){
var state=states.get(el),css=getComputedStyle(el);
if(css.display!=='flex'&&css.display!=='inline-flex')return;
var row=parseFloat(css.rowGap)||0,col=parseFloat(css.columnGap)||0;
if(!row&&!col)return;
if(css.flexWrap!=='nowrap'){if(!state){state={paddingTop:css.paddingTop,paddingLeft:css.paddingLeft,marginTop:css.marginTop,marginLeft:css.marginLeft,width:el.style.width};states.set(el,state);}
if(parseFloat(state.paddingLeft)>=col)setStyle(el,'paddingLeft','calc('+state.paddingLeft+' - '+col+'px)');
else{setStyle(el,'marginLeft','calc('+state.marginLeft+' - '+col+'px)');if(state.width==='100%')setStyle(el,'width','calc(100% + '+col+'px)');
}
if(parseFloat(state.paddingTop)>=row)setStyle(el,'paddingTop','calc('+state.paddingTop+' - '+row+'px)');
else setStyle(el,'marginTop','calc('+state.marginTop+' - '+row+'px)');
Array.prototype.forEach.call(el.children,function(child){
var margins=base(child);
setMargin(child,[margins[0]==='auto'?'auto':add(margins[0],row),
margins[1],margins[2],margins[3]==='auto'?'auto':add(margins[3],col)]);
if(margins[0]==='auto'&&row)setStyle(child,'paddingTop',add(margins.paddingTop,row));
if(margins[3]==='auto'&&col)setStyle(child,'paddingLeft',add(margins.paddingLeft,col));
});
}else{
var previous=false,vertical=css.flexDirection.indexOf('column')===0;
Array.prototype.forEach.call(el.childNodes,function(child){
if(child.nodeType===3){if(child.textContent.trim())previous=true;return;}
if(child.nodeType!==1)return;
var margins=base(child),visible=getComputedStyle(child).display!=='none';
setMargin(child,[add(margins[0],vertical&&previous&&visible?row:0),margins[1],margins[2],add(margins[3],!vertical&&previous&&visible?col:0)]);
if(visible)previous=true;
});
}
}
function scan(root,visit){if(root.nodeType!==1)return;if(root.matches(selector))visit(root);Array.prototype.forEach.call(root.querySelectorAll(selector),visit);}
scan(document.body,update);
var scheduled=false,pending=new Set();
function schedule(el){
pending.add(el);
if(scheduled)return;
scheduled=true;
setTimeout(function(){
scheduled=false;
var changed=pending;
pending=new Set();
changed.forEach(function(node){if(document.body.contains(node))update(node);});
},0);
}
new MutationObserver(function(records){
for(var i=0;i<records.length;i++){
var record=records[i],target=record.target;
if(record.type==='attributes'){
if(record.attributeName==='style'&&ownedStyle.get(target)===target.getAttribute('style'))continue;
var parent=target.parentElement;
if(parent&&parent.matches(selector))schedule(parent);
scan(target,schedule);
}else if(record.type==='childList'){
if(target.nodeType===1&&target.matches(selector))schedule(target);
Array.prototype.forEach.call(record.addedNodes,function(node){scan(node,schedule);});
}
}
}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style']});
window.addEventListener('resize',function(){scan(document.body,schedule);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);
else start();
})();
function flushReadyResults(a){
const{slots,callbacks}=a;
while(a.nextFlush<slots.length){
const items=slots[a.nextFlush];
if(!items&&!a.finished)return;
slots[a.nextFlush++]=undefined;
if(!items||!items.length)continue;
if(a.rankBatches&&callbacks.onRank)items.forEach((list,i)=>{if(list.length)callbacks.onRank(list,i);});
else callbacks.onBatch(items);
}
}
function updatePoolProgress(a){
if(a.finished)return;
let processed=a.unitsDone;
for(const entry of a.inFlight)processed+=a.chunks[entry[0]].units*entry[1];
a.callbacks.onProgress({processed,total:a.totalUnits,hits:a.hits,rStr:a.lastRStr,seedHex:a.lastSeedHex});
}
async function runSearchOnMainThread(job,callbacks){
const io={
cancelled:()=>searchCancel,
progress:callbacks.onProgress,
batch:(items)=>{if(callbacks.onBatch)callbacks.onBatch(items);},
onRank:callbacks.onRank,
yield:()=>new Promise(r=>setTimeout(r,0)),
};
try{
const hits=await getCoreSearchRunner(job.kind)(job,io);
callbacks.onDone({hits});
}catch(err){
console.error(err);
callbacks.onError(''+(err&&err.message||err));
}
}
function clearPoolWatchdog(a){
if(a._watchdog){clearTimeout(a._watchdog);a._watchdog=null;}
}
function finishPoolRun(a,stop,errMsg){
if(!a||a.finished)return;
a.finished=true;
if(stop)broadcastToPool({type:'cancel'});
clearPoolWatchdog(a);
if(a.slots)flushReadyResults(a);
if(_dq9Active===a)_dq9Active=null;
if(errMsg==='_RETRY_MAIN_THREAD_'){
console.info('[DQ9] Retrying search on main thread...');
runSearchOnMainThread(a._retryJob,a.callbacks);
_dq9PoolFailed=false;
return;
}
if(errMsg!==undefined)a.callbacks.onError(errMsg);
else a.callbacks.onDone({hits:a.hits});
if(poolHooks)setTimeout(poolHooks.dispatch,0);
}
function handlePoolMessage(workerIdx,m){
if(!m)return;
if(poolHooks&&poolHooks.message(workerIdx,m))return;
if(m.type==='chunkDone'||m.type==='error')releasePoolWorker(workerIdx);
const a=_dq9Active;
if(!a||m.gen!==a.gen||a.finished){dispatchPoolJobs();return;}
clearPoolWatchdog(a);
if(m.type==='tick'){
if(a.inFlight.has(m.chunkId))a.inFlight.set(m.chunkId,m.frac);
if(m.rStr!==undefined&&m.rStr!==null)a.lastRStr=m.rStr;
if(m.seedHex!==undefined&&m.seedHex!==null)a.lastSeedHex=m.seedHex;
updatePoolProgress(a);
return;
}
if(m.type==='chunkDone'){
a.inFlight.delete(m.chunkId);
a.hits+=m.hits;
a.unitsDone+=a.chunks[m.chunkId].units;
a.doneCount++;
if(a.slots){
if(a.rankBatches&&!a.callbacks.onRank){
let i=m.chunkId;
for(const items of m.items){
a.slots[i]=items;
i+=a.chunks.length;
}
}else a.slots[m.chunkId]=m.items;
flushReadyResults(a);
}else if(a.callbacks.onBatch&&m.items.length)a.callbacks.onBatch(m.items);
updatePoolProgress(a);
if(a.doneCount===a.chunks.length)finishPoolRun(a);
else{dispatchPoolJobs();}
return;
}
if(m.type==='error'){
console.error('Worker chunk error:',m.message);
finishPoolRun(a,true,m.message);
}
}
function startPoolWatchdog(a){
a._watchdog=setTimeout(()=>{
if(a.doneCount===0&&!a.finished){
console.warn('[DQ9] Workers unresponsive — falling back to main thread');
if(poolHooks)poolHooks.abort('Workers unresponsive');
for(const w of _dq9Pool.workers)w.terminate();
_dq9Pool=null;
_dq9PoolFailed=true;
finishPoolRun(a,false,'_RETRY_MAIN_THREAD_');
}
},3000);
}
function handlePoolFatalError(workerIdx,e){
const msg=(e&&e.message)||'Worker error';
console.error('Search worker fatal error:',e&&(e.message||e));
const pool=_dq9Pool||screeningPool,worker=pool&&pool.workers[workerIdx];
if(poolHooks)poolHooks.error(workerIdx,msg);
if(worker){
worker.onmessage=worker.onerror=null;
worker.terminate();
const at=pool.idle.indexOf(workerIdx);
if(at>=0)pool.idle.splice(at,1);
pool.failed=true;
}
finishPoolRun(_dq9Active,true,msg);
}
function getSearchWorkerPool(screenOnly=false){
if(!_dq9PreflightDone||_dq9PoolFailed)return null;
if(_dq9Pool&&!_dq9Pool.failed)return _dq9Pool;
const pool=_dq9Pool||screeningPool||{workers:[],idle:[]};
if(!_dq9Pool&&!screeningPool&&poolHooks)poolHooks.init(pool);
try{

const url=getWorkerBlobURL(),count=screenOnly&&(firstPoolWorker||screeningPool)?1:getWorkerCount();
for(let i=pool.failed?0:pool.workers.length;i<count;i++){
if(pool.workers[i]&&pool.workers[i].onerror)continue;
pool.workers[i]=createPoolWorker(url,e=>handlePoolMessage(i,e.data),e=>handlePoolFatalError(i,e));
pool.idle.unshift(i);
}
pool.failed=false;
if(!_dq9Pool&&screenOnly&&count===1)return screeningPool=pool;
console.info('[DQ9] Search worker pool ready: '+count+' workers (override with ?workers=N)');
}catch(err){
console.warn('Web Worker 無法建立。',err);
if(!pool.workers.some(w=>w.onerror)){_dq9PoolFailed=true;return null;}
}
screeningPool=null;
return _dq9Pool=pool;
}
function runSearchJob(job,callbacks){
if(job.kind==='scan'&&callbacks.unordered)job=Object.assign({},job,{tagOrder:true});
const pool=getSearchWorkerPool();
if(pool){
if(poolHooks)poolHooks.requeue();
const gen=++_dq9Gen;
const rankCount=job.kind==='scan'?job.ranks.length:1;
const totalUnits=(job.endSeed-job.startSeed+1)*rankCount;
const rankBatches=rankCount>1&&!callbacks.unordered&&!job.bySeed?rankCount:0;
const step=Math.ceil(pickChunkSize(job.kind,totalUnits,pool.workers.length)/rankCount),chunks=[];
for(let s=job.startSeed;s<=job.endSeed;s+=step){
const e=Math.min(s+step-1,job.endSeed);
chunks.push({chunkId:chunks.length,startSeed:s,endSeed:e,units:(e-s+1)*rankCount});
}
if(chunks.length===0){
callbacks.onDone({hits:0});
return;
}
_dq9Active={
gen,callbacks,chunks,totalUnits,
unitsDone:0,hits:0,doneCount:0,
queue:chunks.map(c=>c.chunkId),
rankBatches,
slots:!callbacks.unordered&&callbacks.onBatch?new Array(chunks.length*(callbacks.onRank?1:rankBatches||1)):null,
nextFlush:0,inFlight:new Map(),
lastRStr:job.kind==='scan'&&rankCount===1?hex2(job.ranks[0]):'',
lastSeedHex:hex4(job.startSeed),
finished:false,
_retryJob:job,
};
broadcastToPool({type:'job',gen,job:rankBatches?{...job,rankBatches}:job});
dispatchPoolJobs();
startPoolWatchdog(_dq9Active);
return;
}
runSearchOnMainThread(job,callbacks);
}
function requestSearchCancel(){
searchCancel=true;
finishPoolRun(_dq9Active,true);
}
let _siSolveGen=0,_siDtlGen=0;
let _siSolveSeq=0;
const _siSolveQueue=[];
const _siSolveBusy=new Map();
let solveHooks=null;
let detailSpeed=null;
function solverRewriteComboIds(html,comboFn,bucketFn){return html.replace(/expandCombo\((\d+)\)/g,(_,n)=>'expandCombo('+comboFn(n)+')').replace(/combo_detail_(\d+)/g,(_,n)=>'combo_detail_'+comboFn(n)).replace(/\bsb(\d+)(?=[_'"\s]|$)/g,(_,n)=>'sb'+bucketFn(n));}
function takeIdlePoolWorker(p,t){
const at=solveHooks?solveHooks.pick(p,t):p.idle.length-1;
return at<0?at:p.idle.splice(at,1)[0];
}
function solverSendTask(pool,wi,t){
const worker=pool.workers[wi];
worker.postMessage(solveHooks?solveHooks.payload(pool,wi,t,worker):t.msg);
}
function dispatchSolveQueue(){
const pool=_dq9Pool||screeningPool,a=_dq9Active;
if(!pool)return;
if(solveHooks)solveHooks.prepare(pool);
if(a&&!a.finished&&a.queue.length)return;
for(let i=0;i<_siSolveQueue.length&&pool.idle.length;){
const t=_siSolveQueue[i],wi=takeIdlePoolWorker(pool,t);
if(wi<0){i++;continue;}
_siSolveQueue.splice(i,1);
_siSolveBusy.set(wi,t);
solverSendTask(pool,wi,t);
}
}
function handleSolveMessage(workerIdx,m){
if(!/^solve/.test(m.type))return false;
const t=_siSolveBusy.get(workerIdx);
if(!t||m.solveId!==t.solveId)return true;
_siSolveBusy.delete(workerIdx);
const delay=solveHooks&&solveHooks.receive(workerIdx,m,t);
releasePoolWorker(workerIdx);
if(m.type===t.msg.type+'Done')t.resolve(Object.assign(m,{worker:workerIdx}));
else t.reject(new Error(m.message||'Solver Worker error'));
if(delay)setTimeout(dispatchPoolJobs,0);
else dispatchPoolJobs();
return true;
}
function queueSolverWorkerMessage(msg,front,owner,prefer,route){
const solveId=++_siSolveSeq;
return new Promise((resolve,reject)=>{
const task={solveId,resolve,reject,owner,prefer,route,msg:{...msg,solveId}};
if(front)_siSolveQueue.unshift(task);else _siSolveQueue.push(task);
if(solveHooks)solveHooks.start(task);
else dispatchSolveQueue();
});
}
function solverRejectQueued(err,keep){
solverKeep(_siSolveQueue,task=>keep&&keep(task)||task.reject(err));
}
function abortAllSolveTasks(reason){
const err=new Error(reason);
if(solveHooks)solveHooks.abort(err);
solverRejectQueued(err);
for(const t of _siSolveBusy.values())t.reject(err);
_siSolveBusy.clear();
}
const solverTimes=[],solverTimeMark={gen:-1,at:0};
function noteSolverTime(render,options,operation,began){
const now=performance.now();
if(solverTimeMark.gen!==operation.gen){solverTimeMark.gen=operation.gen;solverTimeMark.at=began;}
const diff=Math.round(now-Math.max(solverTimeMark.at,began));
solverTimeMark.at=Math.max(solverTimeMark.at,now);
const row={diff,enemy:render.monGroups.map(g=>g.hex+'x'+g.count).join('+'),bat:render.bat,round2:!!render.canRound2,owner:operation.owner,cancelled:operation.cancelled||operation.gen!==_siSolveGen};
row.task={render,options:{useStats:!!options.useStats,multiPlayer:!!options.multiPlayer,chars:options.chars,blockFallback:!!options.blockFallback,metalGate:!!options.metalGate}};
solverTimes.push(row);
if(solverTimes.length>5000)solverTimes.splice(0,1000);
if(row.diff>=1000&&!row.cancelled)console.log('[Solver] +'+row.diff+'ms '+row.enemy+' AT'+row.bat+(row.round2?' R2':'')+' '+row.owner+' #'+(solverTimes.length-1));
}
function solverSlowest(n=20){console.table(solverTimes.map((r,i)=>({i,diff:r.diff,enemy:r.enemy,bat:r.bat,round2:r.round2,owner:r.owner,cancelled:r.cancelled})).sort((a,b)=>b.diff-a.diff).slice(0,n));}
async function copySolverTask(i){
const r=i===undefined?solverTimes.slice().sort((a,b)=>b.diff-a.diff)[0]:solverTimes[i];
if(!r)return;
const text=JSON.stringify(r.task);
let copied=false;
try{
if(navigator.clipboard&&navigator.clipboard.writeText){
await navigator.clipboard.writeText(text);
copied=true;
}else{
const field=document.createElement('textarea');
field.readOnly=true;
field.value=text;
field.style.cssText='position:fixed;top:0;left:0;opacity:0';
document.body.appendChild(field);
try{
field.select();
field.setSelectionRange(0,text.length);
copied=document.execCommand('copy');
}finally{field.remove();}
}
}catch(err){}
console.log(copied?'[Solver] copied +'+r.diff+'ms '+r.enemy+' AT'+r.bat:text);
}
function queueSolveTask(render,options,idBase,bucketBase,owner,key){
if(!_dq9PreflightDone){
const gen=_siSolveGen;
return poolReady.then(()=>{
if(gen!==_siSolveGen)throw new Error('Solver generation changed');
return queueSolveTask(render,options,idBase,bucketBase,owner);
});
}
const dispatch=launch=>{
if(!options.metalGate&&render.metal!==false&&solverMetalCompanionGated(render.monGroups,render.monId,options.chars))return Promise.resolve(solverDashResult(null,{needsMetalGate:true}));
const pool=getSearchWorkerPool(!!launch);
if(!pool)return Promise.reject(new Error('Worker pool unavailable'));
const common={lang:DISPLAY_LANG,dom:{si_useStats:!!options.useStats,si_multiPlayer:!!options.multiPlayer,si_blockFallback:!!options.blockFallback},chars:options.chars};
const msg={...common,type:'solve',render,idBase,bucketBase};
const operation={gen:_siSolveGen,owner:owner==='probe'?'probe':'view',cancelled:false};
const shared=!!solveHooks&&solveHooks.join(pool,render,options,operation);
const began=performance.now();
const finish=()=>{
noteSolverTime(render,options,operation,began);
if(shared)solveHooks.leave(operation);
};
if(launch)return launch(pool,common,msg,operation,finish);
if(!shared)return queueSolverWorkerMessage(msg).finally(finish);
return Promise.resolve().then(()=>{
if(operation.gen!==_siSolveGen)throw new Error('Solver generation changed');
return queueSolverWorkerMessage(msg,false,operation);
}).finally(finish);
};
if(solveHooks&&poolFeatures&&poolFeatures.solver)return solveHooks.solve(render,options,idBase,bucketBase,owner,key,dispatch);
return dispatch();
}
function replaceSolveWorker(wi,err){
const task=_siSolveBusy.get(wi);
_siSolveBusy.delete(wi);
if(err)task.reject(err);else _siSolveQueue.unshift(task);
const p=_dq9Pool||screeningPool;
if(!p)return;
if(p.parked)p.parked.delete(wi);
const old=p.workers[wi],{onmessage,onerror}=old;
try{old.onmessage=null;old.onerror=null;old.terminate();}catch(e){}
const w=p.workers[wi]=createPoolWorker(getWorkerBlobURL(),onmessage,onerror),a=_dq9Active;
if(a&&!a.finished&&a._retryJob)w.postMessage({type:'job',gen:a.gen,job:a._retryJob});
releasePoolWorker(wi);
}
function cancelAllSolveTasks(reason,keepKeys,owner){
_siSolveGen++;_siDtlGen++;
const err=new Error(reason),keep=solveHooks&&solveHooks.cancel(err,keepKeys,owner);
solverRejectQueued(err,keep);
for(const[wi,task]of _siSolveBusy)if(!keep||!keep(task))replaceSolveWorker(wi,err);
dispatchPoolJobs();
}
function requeueBusySolveTasks(){for(const wi of _siSolveBusy.keys())replaceSolveWorker(wi);}
poolHooks={
init(pool){if(solveHooks)solveHooks.init(pool);},
dispatch:dispatchSolveQueue,requeue:requeueBusySolveTasks,message:handleSolveMessage,abort:abortAllSolveTasks,
error(workerIdx,msg){
if(!_siSolveBusy.has(workerIdx))return;
replaceSolveWorker(workerIdx,new Error(msg));
if(_siSolveQueue.length&&!_dq9Active)setTimeout(dispatchPoolJobs,0);
}
};
const workerPending=new Map();
let workerProbes;
function solverAdmitTasks(pool,queue){
let available;
if(pool.reserved<pool.workers.length||!queue.length&&pool.idle.length>pool.waking)for(const[op,start]of[...pool.waiting].sort((a,b)=>(a[0].owner==='probe')-(b[0].owner==='probe')||b[0].size-a[0].size||b[0].priority-a[0].priority)){
if(pool.reserved+op.slots<=pool.workers.length){pool.reserved+=op.slots;op.admitted=true;start();}
else{
if(op.slots>1||queue.length||pool.idle.length<=pool.waking)break;
if(available===undefined){available=pool.idle.length;for(const w of pool.idle)if(pool.parked.has(w))available--;}
if(available<=pool.waking)break;
start();
}
}
}
function solverIdleWorkers(except,taken,parallelOnly){return Math.max(0,(_dq9Pool?_dq9Pool.idle.length-_dq9Pool.idle.includes(except)-(!(parallelOnly&&_dq9Pool.workers.length>8)&&_dq9Pool.waiting?_dq9Pool.waiting.size:0):0)-(parallelOnly?0:_siSolveQueue.length)-taken);}
function solverSpareWorkers(pool,operation,except){
let count=-pool.waiting.size-(pool.workers.length>>1)+1;
for(const wi of pool.idle)if(wi!==except&&!pool.parked.has(wi))count++;
for(const task of _siSolveBusy.values())if(task.owner===operation&&task.msg.type==='solveProve')count++;
for(const task of _siSolveQueue)if(task.owner!==operation)count--;
return Math.max(0,count);
}
function solverSolo(pool,operation){return!!(operation.gold&&operation.longProof)&&Math.max(workerPending.size,pool.parked.size)*4<=pool.workers.length;}
function solverParkWorker(pool,wi,task){
if(task)pool.workers[wi].solverPausedKey=task.msg.proveKey;
if(pool.parked.size<pool.workers.length-1)pool.parked.add(wi);
}
async function runParallelSolverShards({kind,spec,roots,progress,grouped},common,pool,operation,ensureCurrent,parallelOnly){
const type=kind==='kmc'?'solveKmcShard':'solveKillAllShard';
const waveWidth=2*(operation.slots+pool.workers.length-pool.reserved),pending=new Map();
const batch=grouped?Math.max(1,Math.floor(roots.length/waveWidth)):1;
const lead=kind==='killAll'&&spec.walk.splitKill&&!spec.ranked&&spec.spaces.length>1&&roots.length>1&&
spec.spaces.every(s=>s.roots[roots[0]]&&s.depths.length)?spec.spaces.map(space=>({...spec,spaces:[space]})):null;
let next=0;
const send=()=>{
const width=parallelOnly?Math.max(waveWidth,pending.size+pool.idle.length):waveWidth;
while(pending.size<width&&next<roots.length){
const group=roots.slice(next,next+batch);
next+=batch;
pending.set(group[0],queueSolverWorkerMessage({...common,type,spec,roots:group},false,operation).then(value=>({value}),error=>({error})));
}
};
try{
if(lead){
const first=await Promise.all(lead.map(part=>queueSolverWorkerMessage({...common,type,spec:part,roots:[roots[0]]},false,operation)));
ensureCurrent();
for(const item of first)solverReceiveBatch(progress,item.payload);
if(!progress.open)return progress;
next=1;
}
send();
for(let i=lead?1:0;i<roots.length;i+=batch){
const root=roots[i],item=await pending.get(root);
pending.delete(root);
ensureCurrent();
if(item.error)throw item.error;
if(solverReceiveBatch(progress,item.value.payload))break;
send();
}
}finally{
solverRejectQueued(new Error('Solver shards filled'),task=>task.msg.spec!==spec&&(!lead||!lead.includes(task.msg.spec)));
}
return progress;
}
function solverReleaseWork(pool,keys){
if(!pool||pool!==_dq9Pool)return;
const idle=!pool.reserved&&!(pool.waiting&&pool.waiting.size);
if(!idle&&!(keys&&keys.size))return;
if(keys)for(const wi of pool.parked)if(keys.has(pool.workers[wi].solverPausedKey))pool.parked.delete(wi);
const msg={type:'solveProveDrop',keys:Array.from(keys||[]),idle};
for(const w of pool.workers){w.solverSpec=null;w.postMessage(msg);}
}
async function solverParallelStages(msg,options,operation,pool,ensureCurrent,common){
const{render}=msg;
const work=operation.work;
let screen=operation.stages.get('screen');
if(screen===undefined){
if(!pool.screen){
const batch=pool.screen={checks:[],owners:[]};
batch.done=queueSolverWorkerMessage({type:'solveScreen',checks:batch.checks},true,batch);
}
const batch=pool.screen,index=batch.checks.length;
batch.owners.push(operation);
batch.checks.push({render,chars:options.useStats?options.chars:null,size:operation.size});
const reply=await batch.done;
ensureCurrent();
screen=reply.flags[index];
if(screen<0)return null;
operation.stages.set('screen',screen);
}
if(!_dq9Pool)getSearchWorkerPool();
const parallelOnly=screen===1;
if(screen===2)operation.priority=1;
if(parallelOnly)operation.family=null;
if(!pool.waiting){pool.waiting=new Map();pool.reserved=pool.waking=0;}
operation.slots=parallelOnly&&pool.workers.length>8?Math.floor(pool.workers.length/2):1;
await new Promise(resolve=>{
operation.wake=()=>{pool.waiting.delete(operation);operation.wake=null;pool.waking++;resolve();};
pool.waiting.set(operation,operation.wake);
dispatchSolveQueue();
});
pool.waking--;
ensureCurrent();
const proving={owner:new Map(),pending:new Map(),done:new Map(),shut:new Map()};
const shutLog=ctx=>solverMapEntry(proving.shut,ctx,()=>({log:[],sent:new Map()}));
const shutFor=(ctx,w)=>{
const s=proving.shut.get(ctx);
if(!s)return;
let i=s.sent.get(w)||0;
if(i===s.log.length)return;
const out=[];
for(;i<s.log.length;i++)if(s.log[i][0]!==w)out.push(...s.log[i][1]);
s.sent.set(w,i);
if(out.length)return out;
};
const proofs=async(msg,worker)=>{
let result=await queueSolverWorkerMessage(msg,true,operation,worker);
if(!msg.proveKey&&result.resumeKey)(operation.proveKeys||(operation.proveKeys=new Set())).add(result.resumeKey);
ensureCurrent();
const chain=msg.proveKey&&solverMapEntry(operation.chains||(operation.chains=new Map()),msg.proveKey,()=>[]);
if(chain&&!chain.includes(msg))chain.push(msg);
let wave=0;
let since=performance.now(),count=0,busy=0,alone=0;
for(;;){
if(result.confirmed){
const holders=new Set(proving.owner.values());holders.add(result.worker);
for(const t of _siSolveQueue)if(t.owner===operation&&t.msg.task){
if(t.msg.batch)for(const item of t.msg.batch)item.confirmed=result.confirmed;
else t.msg.task.confirmed=result.confirmed;
}
for(const w of holders)pool.workers[w].postMessage({type:'solveProveDrop',confirmed:msg.proveKey,below:result.confirmed==='B'});
delete result.confirmed;operation.gold=true;
}
if(!result.needsProofs)break;
busy+=result.took;
solverParkWorker(pool,result.worker);
for(const[ctx,events]of result.learned)shutLog(ctx).log.push([result.worker,events]);
const fresh=result.needsProofs.filter(t=>!proving.done.has(t.id)&&!proving.pending.has(t.id));
const dense=fresh.length>1&&fresh.every(t=>t.ctx===fresh[0].ctx&&t.tag[0]==='P'&&t.hist&&!t.hist.length&&!t.carry&&!proving.owner.has(t.ctx+'\x1e'+t.key));
const lanes=Math.max(1,pool.idle.length-(!!result.more&&proving.pending.size>0&&pool.parked.has(result.worker)&&pool.idle.includes(result.worker)));
const carry=(operation.size===1||parallelOnly||render.metal)&&fresh.length>=2*pool.workers.length&&fresh.every(t=>t.ctx===fresh[0].ctx&&(t.tag[0]==='D'||t.tag[0]==='O'&&parallelOnly)&&t.carry&&t.hist.length<=1&&!proving.owner.has(t.ctx+'\x1e'+t.key+'\x1ec'));
const size=dense||carry?Math.max(1,Math.min(carry&&render.metal&&operation.size>1?2:4,Math.floor(fresh.length/(carry?pool.workers.length:lanes)))):1;
if(!result.more)wave=0;
else if(dense)wave=Math.max(wave,4*lanes);
if(options.useStats)fresh.reverse();
for(let end=fresh.length;end>0;){
const i=Math.max(0,end-size),t=fresh[i],batch=end-i>1?fresh.slice(i,end):null;
const route={key:t.ctx+'\x1e'+t.key+(t.carry?'\x1ec':''),owners:proving.owner,shutFor};
if(batch)route.keys=batch.map(item=>item.ctx+'\x1e'+item.key+(carry?'\x1ec':''));
const p=queueSolverWorkerMessage({...common,type:'solveProve',task:t,batch},!options.useStats,operation,undefined,route).then(r=>{
busy+=r.took;count+=batch?batch.length:1;
for(let j=0;j<(batch?batch.length:1);j++){
const item=batch?r.results[j]:r.result,learned=item.learned;
delete item.learned;
if(item.released){proving.owner.delete(batch?route.keys[j]:route.key);delete item.released;}
if(learned.length)shutLog(t.ctx).log.push([r.worker,learned]);
proving.done.set(item.id,item);proving.pending.delete(item.id);
}
if(proving.wake)proving.wake();
});
p.catch(err=>{if(proving.pending.get(t.id)===p){proving.error=err;if(proving.wake)proving.wake();}});
for(let j=i;j<end;j++)proving.pending.set(fresh[j].id,p);
end=i;
}
if(fresh.length)dispatchSolveQueue();
const first=!options.useStats&&result.needsProofs.length&&result.needsProofs[0].id;
if(result.waitAll)await Promise.all(result.needsProofs.map(t=>proving.pending.get(t.id)));
else while(first&&!proving.done.has(first)&&!proving.error){
if(proving.done.size&&!_siSolveQueue.length&&(solverSolo(pool,operation)||result.more&&solverIdleWorkers(result.worker,0,parallelOnly)>=result.more)&&pool.idle.some(w=>!pool.parked.has(w)))break;
await new Promise(resolve=>{proving.wake=resolve;});
proving.wake=null;
}
if(proving.error)throw proving.error;
ensureCurrent();
const delivered=[...proving.done.values()],solo=solverSolo(pool,operation);proving.done.clear();
const now=performance.now();
if(now>=alone&&(alone||count>=64)){
alone=!alone&&busy<now-since?now+500:0;
since=now;count=busy=0;
}
const rerun={type:'solve',rerun:true,proveKey:msg.proveKey,proveWidth:Math.max(msg.proveWidth,wave),proofs:delivered,proveIdle:alone?0:options.useStats?solverSpareWorkers(pool,operation,result.worker):Math.max(+(operation.size===1||solo),solverIdleWorkers(result.worker,0,parallelOnly)),proveSolo:solo};
for(const ctx of proving.shut.keys()){const events=shutFor(ctx,result.worker);if(events)(rerun.shut||(rerun.shut=[])).push([ctx,events]);}
result=await queueSolverWorkerMessage(rerun,true,operation,result.worker).catch(err=>{
if(!/proof run lost/.test(err&&err.message))throw err;
ensureCurrent();
return queueSolverWorkerMessage(Object.assign(rerun,{restore:chain,inFlight:[...proving.pending.keys(),...proving.done.keys()]}),true,operation,result.worker);
});
ensureCurrent();
}
if(proving.pending.size)solverRejectQueued(new Error('Solver proofs settled'),task=>{
if(task.owner!==operation||task.msg.type!=='solveProve')return true;
if(task.msg.batch)for(const item of task.msg.batch)proving.pending.delete(item.id);
else proving.pending.delete(task.msg.task.id);
});
return result;
};
const round2=async(msg,result)=>{
while(result.needsKillAll&&result.resumeKey){
ensureCurrent();
const{key}=result.shard;
let pending=operation.stages.get(key);
if(!pending){
const spec=result.shard.spec;
const batch=spec.common&&operation.family;
const stage=batch&&key+'|'+spec.walk.killTargets[0].count;
if(batch){
if(!batch.stages)batch.stages=new Map();
pending=batch.stages.get(stage);
if(pending){
try{await pending;}
catch(error){ensureCurrent();pending=null;}
}
}
if(!pending){
pending=runParallelSolverShards(result.shard,common,pool,operation,ensureCurrent,parallelOnly);
if(batch)batch.stages.set(stage,pending);
}
operation.stages.set(key,pending);
}
const shards=await pending;
ensureCurrent();
msg={...msg,resume:result.resumeKey,resumeKey:result.resumeKey,round2:true,shards};
result=await proofs(msg,result.worker);
}
return result;
};
msg.batChecked=true;msg.deferKillAll=pool.workers.length>1;
msg.localKmc=options.useStats&&pool.waiting.size>0;
const resume=work&&work.stopped;
if(resume){Object.assign(msg,{resume:resume.key,proveKey:resume.proveKey,proveWidth:resume.proveWidth});if(resume.chain)(operation.chains||(operation.chains=new Map())).set(resume.proveKey,resume.chain.slice());if(resume.owners)for(const[k,w]of resume.owners)proving.owner.set(k,w);}
else{
if(operation.owner==='probe')Object.assign(msg,{verdict:true,resumeKey:'r#'+(++_siSolveSeq)});
if(pool.workers.length>1)Object.assign(msg,{proveKey:'p#'+(++_siSolveSeq),proveWidth:Math.max(operation.slots+pool.workers.length-pool.reserved,solverIdleWorkers(-1,0,parallelOnly))*(operation.size===1?8:parallelOnly?1:2)});
}
if(msg.proveKey){(operation.proveKeys||(operation.proveKeys=new Set())).add(msg.proveKey);msg.proveIdle=options.useStats?0:Math.max(+(operation.size===1),solverIdleWorkers(-1,1,parallelOnly));}
let result=await round2(msg,await proofs(msg,resume?resume.worker:undefined));
if(result.verdictOnly&&operation.owner!=='probe'){
const take={...msg,verdict:false,resume:msg.resumeKey};
result=await round2(take,await proofs(take,result.worker));
}
if(result.verdictOnly)operation.stopped={key:msg.resumeKey,worker:result.worker,proveKey:msg.proveKey,proveWidth:msg.proveWidth,chain:operation.chains&&operation.chains.get(msg.proveKey),owners:proving.owner};
return result;
}
function solverBeginOperation(cacheKey,render,options,operation){
const probeWork=workerProbes||(workerProbes=new Map()),work=operation.owner==='probe'?null:probeWork.get(cacheKey);
if(work)probeWork.delete(cacheKey);
Object.assign(operation,{work,stages:work?work.stages:options.blockStages||new Map(),promise:null,stopped:null,size:groupTotal(render.monGroups)});
const groups=render.monGroups;
const repeated=!options.useStats&&!render.metal&&groups.find((g,i)=>i&&!g.death&&g.count>1);
operation.priority=repeated&&groups.some(g=>g.death)?MONSTER_DB[repeated.hex].s[0]:0;
if(work&&work.stopped)operation.proveKeys=new Set([work.stopped.proveKey||work.stopped.key]);
workerPending.set(cacheKey,operation);
}
function solverDiscardProbes(keys,owner){
const paused=workerProbes;
if(owner==='probe'&&paused&&paused.size){
const drop=new Set();
for(const[key,work]of paused)if(!keys.has(key)){
if(work.stopped)drop.add(work.stopped.proveKey||work.stopped.key);
paused.delete(key);
}
if(drop.size)solverReleaseWork(_dq9Pool,drop);
}
if(detailSpeed)detailSpeed.fleePending.clear();
}
function solverRetainProbe(cacheKey,operation){
const key=workerProbes.size<192||workerProbes.has(cacheKey)?cacheKey:workerProbes.keys().next().value;
const prior=workerProbes.get(key);
if(prior&&prior.stopped)(operation.proveKeys||(operation.proveKeys=new Set())).add(prior.stopped.proveKey||prior.stopped.key);
if(key!==cacheKey)workerProbes.delete(key);
workerProbes.set(cacheKey,{stages:operation.stages,stopped:operation.stopped});
if(operation.proveKeys&&operation.stopped)operation.proveKeys.delete(operation.stopped.proveKey||operation.stopped.key);
}
function cancelSolverOperation(operation,err){
operation.cancelled=true;
operation.error=err;
if(operation.wake)operation.wake();
}
solveHooks={
join(pool,render,options,operation){
const species=render.bat>0&&solverGroupCanonical(null,render.monGroups);
if(!species)return false;
const batch=pool.encounters||(pool.encounters=new Map());
if(!batch.size)Promise.resolve().then(()=>{pool.encounters=null;});
const layout=[operation.gen,DISPLAY_LANG,render.monId,render.bat,render.mapDeft,render.userDeft,render.canRound2,render.metal,species].join('|');
const family=operation.family=solverMapEntry(solverMapEntry(batch,options),layout,()=>({pending:0}));
if(++family.pending===2){family.id=++_siSolveSeq;family.workers=new Set();}
return true;
},
leave({family}){
if(family&&family.id&&!--family.pending)for(const worker of family.workers)worker.postMessage({type:'solveFamilyDrop',family:family.id});
},
pick(p,t){
const family=t.owner&&t.owner.family;
if(family&&family.worker!==undefined&&t.msg.type==='solve'&&t.prefer===undefined){
const slot=p.idle.indexOf(family.worker);
if(slot>=0&&!p.parked.has(family.worker))return slot;
if(p.waiting&&p.waiting.size&&!p.parked.has(family.worker))return-1;
}
const{route,msg}=t,prefer=route?route.owners.get(route.key):t.prefer;
if(!(prefer>=0&&prefer<p.workers.length)){
if(msg.task){
if(msg.task.lists&&solverIndicesOf([..._siSolveBusy.values()],b=>b.msg.task&&b.msg.task.lists).length>=p.workers.length>>1)return-2;
let same=p.idle.findIndex(w=>!p.parked.has(w)&&p.workers[w].solverProofCtx===msg.task.ctx);
if(same<0)same=p.idle.findIndex(w=>!p.parked.has(w));
return same<0?msg.task.lists||solverSolo(p,t.owner)&&_siSolveQueue.length<p.workers.length?-2:0:same;
}
const free=i=>msg.type!=='solve'||!p.parked.has(p.idle[i]);
for(let i=p.idle.length-1;i>=0;i--){
const w=p.workers[p.idle[i]];
if(free(i)&&(msg.spec?w.solverSpec===msg.spec:w.solverType===msg.type))return i;
}
for(let i=p.idle.length-1;i>=0;i--)if(free(i))return i;
return-2;
}
const at=p.idle.indexOf(prefer);
return at<0?-2:at;
},
payload(pool,wi,t,worker){
const route=t.route,family=t.owner&&t.owner.family;
if(family&&family.id&&t.msg.type!=='solveKmcShard'){
if(t.msg.type==='solve'&&family.worker===undefined)family.worker=wi;
t.msg.family=family.id;
family.workers.add(worker);
}
if(t.msg.type==='solveScreen'){
const owners=t.owner.owners;
for(let i=0;i<owners.length;i++)if(owners[i].cancelled)t.msg.checks[i]=null;
}else pool.parked.delete(wi);
if(route){
t.sentAt=Date.now();
if(route.keys)for(const key of route.keys)route.owners.set(key,wi);
else route.owners.set(route.key,wi);
const events=route.shutFor(t.msg.task.ctx,wi);if(events)t.msg.task.shut=events;
}
const spec=t.msg.spec;
const payload=spec&&spec===worker.solverSpec?{...t.msg,spec:null}:t.msg;
if(t.msg.type!=='solveScreen'){
worker.solverSpec=spec;worker.solverType=t.msg.type;if(t.msg.task)worker.solverProofCtx=t.msg.task.ctx;
}
return payload;
},
init(pool){pool.parked=new Set();},
prepare(pool){
if(pool.screen)pool.screen=null;
if(pool.waiting&&pool.waiting.size)solverAdmitTasks(pool,_siSolveQueue);
},
receive(workerIdx,m,t){
if(m.needsProofs)solverParkWorker(_dq9Pool,workerIdx,t);
if(t.sentAt&&Date.now()-t.sentAt>=200)t.owner.longProof=true;
return m.resumeKey;
},
start(task){
if(task.msg.type==='solveScreen')Promise.resolve().then(dispatchSolveQueue);
else if(!task.route)dispatchSolveQueue();
},
abort(err){
for(const op of workerPending.values())cancelSolverOperation(op,err);
workerPending.clear();
if(workerProbes)workerProbes.clear();
},
cancel(err,keepKeys,owner){
const keys=new Set(keepKeys||[]),retained=new Set(),keep=task=>retained.has(task.owner)||task.owner&&task.owner.owners&&task.owner.owners.some(op=>retained.has(op));
for(const[key,operation]of workerPending){
if(keys.has(key)&&!operation.cancelled){operation.gen=_siSolveGen;operation.owner=owner==='probe'?'probe':'view';retained.add(operation);}
else{workerPending.delete(key);cancelSolverOperation(operation,err);}
}
if(keys.size===1&&owner!=='probe'&&screeningPool){
const screen=_siSolveBusy.get(0);
if(screen&&screen.msg.type==='solveScreen')retained.add(screen.owner);
}
solverDiscardProbes(keys,owner);
return keep;
},
solve(render,options,idBase,bucketBase,owner,key,dispatch){
const{solverResultCacheKey,getCachedSolverResult,setCachedSolverResult,rebaseSolverCachedResult}=solveHooks;
const cacheKey=key===undefined?solverResultCacheKey(render,options):key;
const cached=getCachedSolverResult(cacheKey);
if(cached)return Promise.resolve(rebaseSolverCachedResult(cached,idBase,bucketBase));
const oldPending=workerPending.get(cacheKey);
if(oldPending&&!oldPending.cancelled&&oldPending.gen===_siSolveGen){
if(owner!=='probe')oldPending.owner='view';
return oldPending.promise.then(entry=>entry.result.verdictOnly&&owner!=='probe'?queueSolveTask(render,options,idBase,bucketBase,owner):rebaseSolverCachedResult(entry,idBase,bucketBase));
}
if(oldPending)workerPending.delete(cacheKey);
return dispatch((pool,common,msg,operation,finish)=>{
solverBeginOperation(cacheKey,render,options,operation);
const ensureCurrent=()=>{
if(operation.cancelled||operation.gen!==_siSolveGen||workerPending.get(cacheKey)!==operation)
throw operation.error||new Error('Solver generation changed');
};
operation.promise=solverParallelStages(msg,options,operation,pool,ensureCurrent,common).then(result=>{
ensureCurrent();
if(!result)return setCachedSolverResult(cacheKey,solverDashResult(false),idBase,bucketBase);
if(result.verdictOnly)solverRetainProbe(cacheKey,operation);
else if(result.needsBlockFallback)result.blockStages=operation.stages;
return setCachedSolverResult(cacheKey,result,idBase,bucketBase);
},err=>{
solverRejectQueued(err,task=>task.owner!==operation);
throw err;
}).finally(()=>{
finish();
if(operation.admitted)pool.reserved-=operation.slots;
if(workerPending.get(cacheKey)===operation)workerPending.delete(cacheKey);
if(operation.stages.has('screen'))solverReleaseWork(pool,operation.proveKeys);
dispatchSolveQueue();
});
return operation.promise.then(entry=>rebaseSolverCachedResult(entry,idBase,bucketBase));
});
}
};
const uiVal=(id)=>byId(id).value;
function debounce(fn,ms){
return function schedule(...args){
clearTimeout(schedule.timer);
schedule.timer=setTimeout(()=>fn.apply(this,args),ms);
};
}
function readMapSeed(text){
if(!/^[0-9A-Fa-f]{1,4}$/.test(text)||parseInt(text,16)>0x7FFF)return NaN;
let seed=0;
for(const digit of text)seed=(seed*16+parseInt(digit,16))%0xF00000000;
return seed;
}
const readDetailSeed=text=>/^0*[0-9A-Fa-f]{1,4}$/.test(text)?parseInt(text,16):NaN;
const shortSeed=text=>text.trim().replace(/^0+(?=.{4}$)/,'');
function seedCapForConds(conds){
return 0x7FFF;
}
const uiChecked=id=>byId(id).checked;
const readRanksToSearch=()=>byId('searchAllRanks').checked?MAP_RANK:[parseInt(uiVal('rank'))];
const hasUltimateConds=conds=>conds.hasBoxCond||Object.keys(conds).some(k=>k!=='reqBox'&&k!=='hasBoxCond'&&conds[k]!=="");
function getValidatedSeedRange(startSeed,endSeed,digits=4){
const minEl=byId('cond_seed_min'),maxEl=byId('cond_seed_max');
if(startSeed===undefined){
startSeed=parseInt(minEl.value,16);
endSeed=parseInt(maxEl.value,16);
if(isNaN(startSeed)||startSeed<0)startSeed=0;
if(isNaN(endSeed)||endSeed>0x7FFF)endSeed=0x7FFF;
}
if(startSeed>endSeed){
[startSeed,endSeed]=[endSeed,startSeed];
minEl.value=hex4(startSeed,digits);
maxEl.value=hex4(endSeed,digits);
}
const searchFilterLoc=true;
if(searchFilterLoc)endSeed=Math.min(endSeed,0x7FFF);
if(startSeed>endSeed){alert(A08);return null;}
return{startSeed,endSeed,searchFilterLoc};
}
function validateHex(id,minVal,maxVal,padLen,errMsg){
const el=byId(id);
if(!el.value)return;
const v=el.value.trim().toUpperCase();
const n=/^[0-9A-F]+$/.test(v)?parseInt(v,16):NaN;
if(isNaN(n)||n<minVal||n>maxVal){alert(errMsg);el.value='';return;}
if(padLen)el.value=v.padStart(padLen,'0');
}
const COND_FIELDS={
prefix:'cond_prefix',suffix:'cond_suffix',locale:'cond_locale',
lv:'cond_lv',location:'cond_location',bq:'cond_bq',bqCount:'cond_bq_count',
env:'cond_env',monster:'cond_monster',depth:'cond_depth',boss:'cond_boss',
seedMin:'cond_seed_min',seedMax:'cond_seed_max',elist:'cond_elist',
onlyMon:'cond_only_mon',anomaly:'cond_anomaly'
};
const BOX_RANK_CHARS=Array.from({length:10},(_,i)=>CHEST_RANK[i+1]);
function getUltimateConds(empty=false){
const getV=id=>{const el=!empty&&byId(id);return el?el.value.trim():"";};
const reqBox={};
BOX_RANK_CHARS.forEach((ch,i)=>{reqBox[i+1]=parseInt(getV('cond_box_'+ch),10)||0;});
const conds={};
for(const[key,id]of Object.entries(COND_FIELDS))conds[key]=getV(id);
conds.reqBox=reqBox;
conds.hasBoxCond=Object.values(reqBox).some(v=>v>0);
return conds;
}
let isSearching=false;
const AT_COLORS=window.CSS&&CSS.highlights?['at-head','at-dim']:null;
function initSearchResultArea(headerHtml,progressText){
if(AT_COLORS)CSS.highlights.clear();
byId('searchResults').innerHTML=`<div style="color:#aaa;font-size:13px;margin-bottom:8px;">${headerHtml||''}${B01} <span id="searchProgress" style="color:#fff;font-weight:bold">${progressText||'0%'}</span></div><div id="searchGrid" class="search-grid"></div>`;
return{grid:byId('searchGrid'),progressSpan:byId('searchProgress')};
}
function setStopButton(btn,text=btn.textContent){
const bg=btn.style.background,color=btn.style.color,onclick=btn.onclick;
btn.textContent='STOP';btn.style.background='#f44';btn.style.color='#fff';
btn.onclick=requestSearchCancel;
return()=>{btn.textContent=text;btn.style.background=bg;btn.style.color=color;btn.onclick=onclick;};
}
function showConditionConflictResult(){
initSearchResultArea('','100% ('+B07+')');
}
function searchProgressMsg(p,kind){
const head=Math.floor((p.processed/p.total)*100)+'% ',tail='['+B04+p.hits+' '+B03+']';
if(kind==='at')return head+tail;
return head+'('+(kind!=='fastest'&&p.rStr?B02+' '+p.rStr+', ':'')+'Seed '+p.seedHex+') '+tail;
}
function searchDoneMsg(hitCount){return searchCancel?`${B05} (${B04}${hitCount} ${B03})`:`100% (${(''+B06)?B06+' ':''}${hitCount} ${B03})`;}
function restoreSearchUI(restoreBtn){isSearching=false;restoreBtn();}
function handleSearchError(errorLabel,msg,restoreBtn,progressSpan,hitCount){
console.error(errorLabel,msg);
alert(A02);
searchCancel=true;
restoreSearchUI(restoreBtn);
progressSpan.textContent=searchDoneMsg(hitCount);
}
function materializeResultItem(item){
const node=document.createElement('div');
node.className='search-result-item';
node.dataset.seed=item.seed;
if(item.rStr)node.dataset.rank=item.rStr;
if((typeof item.jumpFloor==='number'&&item.jumpFloor%1===0))node.dataset.jf=item.jumpFloor;
if(item.hasD)node.dataset.hasD="true";
if(item.specialStyle)node.style.border=item.specialStyle;
if(item.title)node.title=item.title;
node.innerHTML=item.html;
return node;
}
const mkHdr=(txt)=>{const h=document.createElement('div');
h.style.cssText='width:100%;color:#fc6;font-weight:bold;font-size:13px;margin:12px 0 4px;border-bottom:1px solid #555;padding-bottom:2px;';
h.textContent=txt;return h;};
const addItems=(list,fr=document.createDocumentFragment())=>{
for(const it of list)fr.appendChild(materializeResultItem(it));
return fr;
};
function newSeedCard(seed){
const node=document.createElement('div');
node.className='search-result-item srs';
node.dataset.seed=seed;
node.innerHTML=`<div class="srs-seed">${hex4(seed)}</div><div class="srs-lines"></div><div class="srs-ranks"></div>`;
return{seed,node,lines:node.children[1],ranks:node.children[2],fc:0};
}
function addSeedCardRank(card,it){
if(it.fc>card.fc){
card.fc=it.fc;
card.lines.innerHTML=it.ghost.map(([f,at])=>ghostLineHtml(f,at)).join('');
}
const b=document.createElement('button');
b.textContent=it.rStr;
b.title=`${it.name} (B1F~B${it.fc}F)`;
b.dataset.fc=it.fc;b.dataset.jf=it.jumpFloor;
if(it.hasD)b.dataset.hasD="true";
if(!it.box&&!it.sp.length){card.ranks.appendChild(b);return;}
const row=document.createElement('div');
row.className='srs-rr';
row.appendChild(b);
row.insertAdjacentHTML('beforeend',[it.box,...it.sp.map(specialTagHtml)].filter(Boolean).join('<br>'));
card.ranks.appendChild(row);
}
const USP_FAST_MODES={
'usp_map':{i18n:'TKB4_1',mode:'map'},
'usp_map_d':{i18n:'TKB4_2',mode:'map',showFloors:true},
'usp_floor':{i18n:'TKB4_3',mode:'floor'},
'usp_floor_d':{i18n:'TKB4_4',mode:'floor',showFloors:true},
'usp_slow':{i18n:'TKB4_5',mode:'map',slowest:true},
'usp_slow_d':{i18n:'TKB4_6',mode:'map',slowest:true,showFloors:true},
'usp_maxtile':{i18n:'TKB4_7',mode:'maxtile',metric:'maxtile'},
'usp_mintile':{i18n:'TKB4_8',mode:'maxtile',metric:'mintile'},
'usp_maxwalk':{i18n:'TKB4_9',mode:'maxtile',metric:'maxwalk'},
'usp_maxflag0':{i18n:'TKB4_12',mode:'maxtile',metric:'maxflag0'},
'usp_maxelist':{i18n:'TKB4_13',mode:'maxtile',metric:'maxelist'},
'usp_minelist':{i18n:'TKB4_14',mode:'maxtile',metric:'minelist'},
'usp_maxiso':{i18n:'TKB4_10',mode:'maxtile',metric:'maxiso'},
'usp_maxghost':{i18n:'TKB4_11',mode:'maxtile',metric:'maxghost'}
};
function isBetterMetricResult(cand,cur){
if(cand.fc!==cur.fc)return cand.fc>cur.fc;
const cD=(cand.rStr==='DD'),uD=(cur.rStr==='DD');
if(cD!==uD)return cD;
return cand.sortCost<cur.sortCost;
}
function executeSharedSearch(config){
if(isSearching){requestSearchCancel();return;}
const conds=config.conds||getUltimateConds();
if(!getLocationBQFilters(conds).valid){
showConditionConflictResult();
return;
}
if(config.validateConds&&!config.validateConds(conds)){return;}
const rangeData=getValidatedSeedRange();
if(!rangeData)return;
let{startSeed,endSeed,searchFilterLoc}=rangeData;
endSeed=Math.min(endSeed,seedCapForConds(conds));
isSearching=true;searchCancel=false;
const restoreBtn=setStopButton(byId(config.btnId),config.btnText);
const ranksToSearch=config.filterRanks(readRanksToSearch(),conds);
const{grid,progressSpan}=initSearchResultArea(config.headerHtml);
grid.classList.add(config.processor==='at'?'at-results':'map-results');
if(config.processor==='item')grid.dataset.searchItem=uiVal('searchItem');
if(config.processor==='at')grid.dataset.pattern=uiVal('at_pattern');
if(ranksToSearch.length===0){
progressSpan.textContent="100% ("+(config.processor==='item'?B08:B07)+")";
return restoreSearchUI(restoreBtn);
}
let hitCount=0;
const bySeed=!!config.bySeed;
let seedCard=null,seedCount=0;
const sortTopN=config.collectAll?Infinity:config.sortTopN;
const sortDesc=!!config.sortDesc;
const dedupBySeed=!!config.dedupBySeed;
const dedupMap=dedupBySeed?new Map():null;
const dedupBetter=config.dedupBetter||isBetterMetricResult;
const dedupKeyFn=config.dedupKeyFn||(it=>it.seed);
const sortBucket=(sortTopN!==undefined&&!dedupBySeed)?[]:null;
const costCmp=(a,b)=>sortDesc?(b.sortCost-a.sortCost):(a.sortCost-b.sortCost);
const ordCmp=(a,b)=>a._ord-b._ord;
const sortCmp=(a,b)=>costCmp(a,b)||ordCmp(a,b);
const dedupFirst=dedupBySeed?new Map():null;
const pruneCap=(sortTopN!==undefined&&sortTopN!==Infinity)?Math.max(sortTopN*4,200):Infinity;
const jobParams={...config.params};
if(config.metricEdgeFromEndSeed)jobParams.metricEdgeSeed=endSeed;
const job={
kind:config.kind||'scan',
processor:config.processor,
params:jobParams,
conds,searchFilterLoc,
ranks:ranksToSearch,
startSeed,endSeed,
lang:DISPLAY_LANG,
bySeed,
};
const first=[];
runSearchJob(job,{
onRank:(items,i)=>{
const nodes=addItems(items);
if(!first[i])first[i]=nodes.firstChild;
grid.insertBefore(nodes,first.find((node,k)=>k>i&&node)||null);
},
unordered:(sortBucket!==null)||dedupBySeed,
onProgress:(p)=>{
hitCount=p.hits;
progressSpan.textContent=searchProgressMsg(p,config.processor);
},
onBatch:(items)=>{
if(config.onBatch)return config.onBatch(items);
if(dedupMap){
for(const it of items){
const key=dedupKeyFn(it);
const cur=dedupMap.get(key);
if(!cur||dedupBetter(it,cur)||(!dedupBetter(cur,it)&&ordCmp(it,cur)<0))dedupMap.set(key,it);
const first=dedupFirst.get(key);
if(first===undefined||it._ord<first)dedupFirst.set(key,it._ord);
}
return;
}
if(sortBucket){
for(const it of items)sortBucket.push(it);
if(sortBucket.length>pruneCap){sortBucket.sort(sortCmp);sortBucket.length=sortTopN;}
return;
}
if(!bySeed)return grid.appendChild(addItems(items));
const fragment=document.createDocumentFragment();
for(const it of items){
if(!seedCard||seedCard.seed!==it.seed){seedCard=newSeedCard(it.seed);fragment.appendChild(seedCard.node);seedCount++;}
addSeedCardRank(seedCard,it);
}
if(fragment.firstChild)grid.appendChild(fragment);
},
onDone:(d)=>{
hitCount=d.hits;
restoreSearchUI(restoreBtn);
let shownCount=bySeed?seedCount:hitCount;
let shown,tail;
if(config.onDone)config.onDone(grid);
else if(dedupMap){
const entries=[...dedupMap.entries()];
entries.sort((a,b)=>dedupFirst.get(a[0])-dedupFirst.get(b[0]));
const arr=entries.map(e=>e[1]);
if(config.renderFinal){
config.renderFinal(arr,costCmp,grid);
}else shown=arr.sort(costCmp);
shownCount=arr.length;
}else if(sortBucket){
shown=(config.preSort?config.preSort(sortBucket.sort(ordCmp)):sortBucket).sort(sortCmp);
}
if(shown){
if(shown.length>sortTopN)shown.length=sortTopN;
if(sortBucket)shownCount=shown.length;
if(sortBucket&&config.groupTail)shown=shown.filter(it=>{
if(!it.isX3)return true;
if(!tail)tail=[];
tail.push(it);
return false;
});
const fragment=addItems(shown);
if(tail){
fragment.appendChild(mkHdr(config.groupTail));
addItems(tail,fragment);
}
if(fragment.firstChild)grid.appendChild(fragment);
}
progressSpan.textContent=searchDoneMsg(hitCount)+(shownCount!==hitCount?' · '+shownCount:'');
},
onError:(msg)=>{
handleSearchError("搜尋過程發生錯誤：",msg,restoreBtn,progressSpan,hitCount);
}
});
}
function renderMetricSearchResults(metric,cut){
const cutTies=(g,n)=>{let c=Math.min(n,g.length);
if(c>0&&c<g.length){const thr=g[c-1].sortCost;while(c<g.length&&g[c].sortCost===thr)c++;}
return g.slice(0,c);};
return(arr,sortCmp,grid)=>{
const fr=document.createDocumentFragment();
if(cut)arr.sort((a,b)=>a.seed-b.seed||a.jumpFloor-b.jumpFloor);
let shown=0;
const appendGroup=(heading,items)=>{
shown+=items.length;
fr.appendChild(mkHdr(heading));
addItems(items,fr);
};
if(metric==='maxghost'){
const top=cutTies(arr.sort(sortCmp),50);
appendGroup('Top '+top.length,top);
}else{
const iso=metric==='maxiso',groups=new Map();
for(const it of arr){
const key=iso?it.sortCost:it._dimLabel;
if(!groups.has(key))groups.set(key,[]);
groups.get(key).push(it);
}
const keys=iso?[...groups.keys()].sort((a,b)=>b-a):MAXTILE_DIMS.map(d=>d+'x'+d);
for(const key of keys){
const group=groups.get(key);
if(!group)continue;
if(iso)appendGroup(key+' '+T('tiles','格','マス')+' — '+group.length,group);
else{
const top=cutTies(group.sort(sortCmp),10);
appendGroup(key+' — Top '+top.length,top);
}
}
}
grid.appendChild(fr);
if(cut)arr.length=shown;
};
}
function startFastestSearch(conds,{mode,slowest,showFloors,metric:metricType}){
if(mode==='floor'&&!(conds.elist||conds.onlyMon||conds.depth)){alert(A16);return;}
const useDepth2=mode==='floor'&&!(conds.elist||conds.onlyMon);
const allRanksOn=byId('searchAllRanks').checked;
const isMaxTile=(mode==='maxtile');
const dedupBySeed=isMaxTile||(useDepth2&&parseInt(conds.depth,10)>=15&&allRanksOn);
const searchOnlyWithD=uiChecked('searchOnlyWithD');
const byElist=isMaxTile&&isElistMetric(metricType),smallest=isMaxTile&&isMinMetric(metricType);
const metricConds=isMaxTile;
conds.anomaly='';
if(useDepth2){conds.depth2=conds.depth;conds.depth='';}
executeSharedSearch({
conds,
btnId:'searchBtnSpecific',
btnText:'Search',
sortTopN:isMaxTile?undefined:((mode==='floor'&&!useDepth2)?Infinity:50),
sortDesc:slowest||(isMaxTile&&!smallest),
dedupBySeed,
dedupBetter:isMaxTile?((cand,cur)=>(smallest?cand.sortCost<cur.sortCost:cand.sortCost>cur.sortCost)||(cand.sortCost===cur.sortCost&&cand.jumpFloor<cur.jumpFloor)):undefined,
dedupKeyFn:isMaxTile?(it=>(it._dimLabel||'')+':'+(it.seed+it.jumpFloor+1)):undefined,
renderFinal:isMaxTile?renderMetricSearchResults(metricType,byElist||metricConds):undefined,
metricEdgeFromEndSeed:isMaxTile,
filterRanks:(ranksToSearch,conds)=>{
if(isMaxTile)return metricConds?sharedRankFilter(ranksToSearch,conds,false):[0xDD];
const rankBound=conds.prefix||conds.suffix||conds.locale||conds.lv||conds.monster||conds.boss||conds.location||hasConditionValue(conds.bq)||conds.bqCount||conds.hasBoxCond;
const ranks=(allRanksOn&&!rankBound&&conds.depth2&&parseInt(conds.depth2,10)<=14)?[0xDD]:ranksToSearch;
return sharedRankFilter(ranks,conds,false);
},
processor:'fastest',
params:{searchOnlyWithD,fastestMode:mode,showFloors,slowest,metricType,metricConds,metricRanks:byElist&&!metricConds?readRanksToSearch():undefined},
});
}
function validateElistOnlyMonCombo(conds){
if(conds.onlyMon&&conds.elist&&!isCombinedElistMonsterSearch(conds)){alert(A11);return false;}
return true;
}
function startUltimateSearch(){
const conds=getUltimateConds();
if(!validateElistOnlyMonCombo(conds))return;
const fastMode=USP_FAST_MODES[conds.anomaly];
if(fastMode){startFastestSearch(conds,fastMode);return;}
const searchOnlyWithD=uiChecked('searchOnlyWithD');
executeSharedSearch({
conds,
btnId:'searchBtnSpecific',
btnText:'Search',
validateConds:conds=>{
if(!hasUltimateConds(conds)){alert(A01);return false;}
return true;
},
filterRanks:sharedRankFilter,
processor:'ultimate',
params:{searchOnlyWithD},
bySeed:conds.anomaly==='ghost',
});
}
function MultibugSearch(){
const conds=getUltimateConds();
if(!validateElistOnlyMonCombo(conds))return;
const fm=USP_FAST_MODES[conds.anomaly];
const fastFloor=!!fm&&fm.mode==='floor';
if(fm&&!fastFloor){alert(A15);return;}
if(conds.anomaly&&!fastFloor){alert(A12);return;}
const isCombinedSearch=isCombinedElistMonsterSearch(conds);
const searchOnlyWithD=uiChecked('searchOnlyWithD');
const requireFloorIncrease=uiChecked('requireFloorIncrease');
const requireBugFloorHit=uiChecked('requireBugFloorHit');
let effectiveElistCond=conds.elist;
if(!conds.elist&&!conds.onlyMon&&(fastFloor||(!requireBugFloorHit&&!searchOnlyWithD&&!conds.hasBoxCond)))effectiveElistCond='ONLY';
if(fastFloor)conds.anomaly='';
executeSharedSearch({
conds,
btnId:'searchBtnBug',
btnText:H07,
sortTopN:Infinity,
filterRanks:(ranks,c)=>sharedRankFilter(ranks,c,true),
processor:'multibug',
params:{searchOnlyWithD,requireFloorIncrease,requireBugFloorHit,effectiveElistCond,isCombinedSearch,fastFloor:fastFloor?{showFloors:!!fm.showFloors}:null},
});
}
function clearUltimateSearch(){
const inputIds=Object.values(COND_FIELDS).concat(BOX_RANK_CHARS.map(ch=>'cond_box_'+ch));
inputIds.forEach(id=>{
byId(id).value='';
});
const checkboxIds=['searchAllRanks','searchOnlyWithD','requireFloorIncrease','requireBugFloorHit'];
checkboxIds.forEach(id=>{
const el=byId(id);
el.checked=el.defaultChecked;
});
}
function executeItemSearch({checker,checkerParams,chestGroups,...config}){
executeSharedSearch({
...config,
filterRanks:(ranks,conds)=>sharedRankFilter(ranks,conds,false,chestGroups),
validateConds:conds=>{
if(USP_FAST_MODES[conds.anomaly]){alert(A15);return false;}
return validateElistOnlyMonCombo(conds);
},
processor:'item',
params:{checker,searchOnlyWithD:uiChecked('searchOnlyWithD'),...checkerParams},
});
}
function FreeSearch(){
const groups=[],chestGroups=[];
let reqFloorCount=0;
for(let i=1;i<=3;i++){
const f=parseInt(uiVal(`fs_f_${i}`),10);
const b=parseInt(uiVal(`fs_b_${i}`),10);
const r=parseInt(uiVal(`fs_r_${i}`),10);
const itm=uiVal(`fs_i_${i}`);
const t_str=uiVal(`fs_t_${i}`).trim();
if(b===-1&&r===0&&itm==="ANY")continue;
if(f===0){
alert(T('Please specify a floor.','請指定目標樓層！','階層を指定してください！'));
return;
}
let t_val=t_str===""?-1:parseInt(t_str,10);
if(t_val!==-1&&t_val<5)t_val=5;
const items=itm==="ANY"?null:expandItemGroup(itm);
const ranks=r>0?[r]:items?getChestRanksForItems(items):[];
if(ranks.length)chestGroups.push({ranks,offset:floorMRAt(0,f-1)});
reqFloorCount=Math.max(reqFloorCount,f);
groups.push({floor:f,boxIdx:b,rank:r,items,timerVal:t_val});
}
if(groups.length===0){alert(A01);return;}
executeItemSearch({
btnId:'btnFreeSearch',btnText:'Free',
chestGroups:chestGroups.length?chestGroups:null,
checker:'free',
checkerParams:{reqFloorCount,groups}
});
}
function searchItemGroup(){const o=byId('searchItem').selectedOptions[0];return o?o.parentElement.id:'';}
function readQuickloadMode(){
const mode=uiVal('ql_mode');
return{
multiFloor:mode==='A'||mode==='5A'||mode==='9A',
wantAstar:mode==='D'||mode==='5D'||mode==='9D',
qlSec:mode.startsWith('5')?0:mode.startsWith('9')?4:null
};
}
const preSortB10Rows=arr=>{
const base=[],b10=[];
for(const it of arr)(it.isB10||it.isJfireB10?b10:base).push(it);
return base.concat(b10.sort((a,b)=>a.sortCost-b.sortCost).slice(0,5));
};
function astarPresetConfig(wantAstar,opts){
if(!wantAstar)return{};
const o=opts||{};
const cfg={sortTopN:Infinity};
if(o.b9Rows||o.jfire)cfg.preSort=preSortB10Rows;
if(o.x3Count!==undefined)cfg.groupTail='x'+o.x3Count;
return cfg;
}
function startSearch(){
const group=searchItemGroup();
if(group==='og5'){alert(A03);return;}
const targetItem=uiVal('searchItem'),isB9F=group==='ogS';
const checkItems=expandItemGroup(targetItem),chestRanks=getChestRanksForItems(checkItems);
const{multiFloor,qlSec,wantAstar}=readQuickloadMode();
const button={btnId:'searchBtn',btnText:H01};
if(multiFloor){
let anchorFloors,anchorThreshold,otherThreshold,filterOffset;
if(isB9F){
anchorFloors=[];anchorThreshold=2;otherThreshold=1;filterOffset=null;
}else if(targetItem==='Mini medal'){
anchorFloors=[2];anchorThreshold=3;otherThreshold=2;filterOffset=0;
}else{
anchorFloors=[];anchorThreshold=2;otherThreshold=2;filterOffset=null;
}
const needOneWith=(anchorFloors.length===0&&otherThreshold<2)?2:0;
executeItemSearch({
...button,
chestGroups:[{ranks:chestRanks,offset:filterOffset}],
checker:'quickload9all',collectAll:true,
checkerParams:{checkItems,anchorFloors,anchorThreshold,otherThreshold,needOneWith,qlSec}
});
return;
}
const isThree=b3fThreeItems.includes(targetItem);
const reqCount=isB9F?2:isThree?3:2,targetFloors=isB9F?(wantAstar?[8,9]:[8]):isThree?[2]:[2,3];
executeItemSearch({
...button,
chestGroups:[{ranks:chestRanks,offset:isB9F?2:0}],
checker:qlSec==null?'quickload':'quickload9',
...astarPresetConfig(wantAstar,{b9Rows:isB9F,x3Count:reqCount+1}),
checkerParams:{targetFloors,checkItems,reqCount,isB9F,qlSec,wantAstar}
});
}
function Box3Search(){
const{multiFloor,wantAstar}=readQuickloadMode();
const targetItem=uiVal('searchItem');
const supportedForBox3=['Ethereal stone','Lucida shard','Orichalcum',SOMA,'Hephaestus\' flame','Millionaire'];
if(multiFloor||!supportedForBox3.includes(targetItem)){alert(A05);return;}
const isS3=targetItem===SOMA;
const checkItems=isS3?S3_ITEMS:targetItem==='Millionaire'?ITEMS_MILLIONAIRE_BOX3:[targetItem];
const chestRanks=isS3?[10]:getChestRanksForItems(checkItems);
const targetFloors=isS3?[12,13]:[2,3],colorStyle=isS3?'#F0F0aa':'#11F514';
executeItemSearch({
btnId:'searchBtnBox3',btnText:H03,
chestGroups:[{ranks:chestRanks,offset:isS3?3:0}],
checker:'third',
...astarPresetConfig(wantAstar),
checkerParams:{targetFloors,checkItems,isS3,colorStyle,wantAstar}
});
}
function JFireSearch(qlSec,wantAstar){
executeItemSearch({
btnId:'BtnTK',btnText:H02,
chestGroups:[{ranks:[10],offset:2}],
checker:'jfire',
...astarPresetConfig(wantAstar,{jfire:true}),
checkerParams:{qlSec,wantAstar}
});
}
const TK_MATERIALS=new Map([['Dangerous bustier','Aggressence'],['Fuddle bow','Mirrorstone'],['Slime shield','Iron ore'],["Sorcerer's stone",'670G']]);
function TKSearch(){
const{multiFloor,qlSec,wantAstar}=readQuickloadMode();
if(multiFloor){alert(A05);return;}
const targetItem=uiVal('searchItem');
if(targetItem===SOMA){JFireSearch(qlSec,wantAstar);return;}
const isMillionaire=targetItem==='Millionaire',isMonsterBox=searchItemGroup()==='og5';
if(!isMillionaire&&!isMonsterBox&&!TK_MATERIALS.has(targetItem)){alert(A05);return;}
const wpTargets=isMillionaire?ITEMS_MILLIONAIRE:[targetItem];
const strictMatTargets=isMillionaire?["Gold bar","Orichalcum"]:isMonsterBox?wpTargets:[TK_MATERIALS.get(targetItem)];
const broadMatTargets=isMillionaire?ITEMS_MILLIONAIRE_BOX3.concat(strictMatTargets):strictMatTargets;
const minSec=targetItem==="Pandora's box"?25:20;
const maxSec=minSec+10;
executeItemSearch({
btnId:'BtnTK',btnText:H02,
chestGroups:[{ranks:getChestRanksForItems(wpTargets),offset:0},{ranks:getChestRanksForItems(broadMatTargets),offset:0}],
checker:'tk',
...astarPresetConfig(wantAstar),
checkerParams:{targetItem,wpTargets,strictMatTargets,broadMatTargets,isMillionaire,isMonsterBox,minSec,maxSec,qlSec,wantAstar}
});
}
function appendSpawnMonsterOptions(select,spawnList,lang){
for(const entry of spawnList){
if(entry.length<3)continue;
const md=MONSTER_DB[entry[0]];
const opt=document.createElement('option');
opt.value=entry[0];
opt.textContent=lang?md[lang]:`${md.jp} (${md.en})`;
select.appendChild(opt);
}
}
const readAtEnvMR=()=>({envType:parseInt(uiVal('at_env'),10),floorMR:parseInt(uiVal('at_mr'),10)});
const readAtZoomDeft=()=>{
const n=uiVal('at_n_input'),d=uiVal('at_deft'),zoom=n===''?0:parseInt(n,10),deft=d===''?-1:parseInt(d,10);
if(!(zoom>=0)||d!==''&&!(deft>=0)){alert(A17);return null;}
return{zoom,N:atPopIndex(zoom),deftMax:deft,userDeft:d===''?999:deft};
};
function readAtMaxSteps(minSteps){
const el=byId('at_maxSteps'),v=parseInt(el.value,10);
return Math.max(minSteps,isNaN(v)||v<1?parseInt(el.defaultValue,10):v);
}
function getMonsterIdByAT(atVal,envType,floorMR){
const spawnList=getSpawnList(envType,floorMR);
for(const entry of spawnList)if(entry.length>=3&&atVal>=entry[1]&&atVal<=entry[2])return entry[0];
}
function getMonsterNameByAT(atVal,envType,floorMR,id=getMonsterIdByAT(atVal,envType,floorMR)){
return getMonsterDisplayName(id);
}
let shownZoomDeft=null;
let shownDrops=null;
function atMonsterColumns(el,atVal,envType,floorMR){
const drop=shownDrops&&shownDrops[el.dataset.drop];
if(!drop)return[''+getMonsterNameByAT(atVal,envType,floorMR)];
const places=dropPlacesAt(drop,atVal);
return places.length?alignRows(places.map(p=>[ENV_NAMES[p.env]+' ',p.mr+' ',getMonsterDisplayName(p.id)+(drop.rate?'':' 1/'+p.rate)]),2):[''+C16];
}
function getAtCardPlace(card,{target,clientX,clientY}){
const infos=[...card.querySelectorAll('.at-m-card')],{envType,floorMR}=readAtEnvMR();
const info=infos.find(el=>el.contains(target)||el.previousElementSibling.contains(target))||infos[0];
const el=info.querySelector('.at-dynamic-mon'),drop=shownDrops&&shownDrops[el.dataset.drop];
if(!drop)return{env:envType,mr:floorMR};
const places=dropPlacesAt(drop,+el.dataset.at);
if(el.contains(target)){
const caret=document.caretPositionFromPoint?document.caretPositionFromPoint(clientX,clientY):document.caretRangeFromPoint(clientX,clientY);
const node=caret&&(caret.offsetNode||caret.startContainer),at=caret&&(caret.offsetNode?caret.offset:caret.startOffset);
if(node&&node.nodeType===3&&el.contains(node))return places[node.data.slice(0,at).split('\n').length-1];
}
return places.find(p=>+p.env===envType&&+p.mr===floorMR)||places[0];
}
const AT_PART=24,atLists=new WeakMap();
const getAtList=()=>atLists.get(byId('searchGrid'));
const setText=(el,text)=>{if(el.textContent!==text)el.textContent=text;};
function setColumns(el,columns){
if(columns.length===el.children.length)columns.forEach((text,i)=>setText(el.children[i],text));
else el.innerHTML=columnsHtml(columns);
}
function readTags(html,write){
let text='',at=0;
for(let open;(open=html.indexOf('<',at))>=0;){
const end=html.indexOf('>',open);
text+=html.slice(at,open);
if(end<0)return text;
text+=write(html.slice(open,end+1));
at=end+1;
}
return text+html.slice(at);
}
const slimAtHtml=html=>html.replace(/\n(?=<(?:div|br))|("at-m-card"[^>]*>)\n/g,'$1')
.replace(/<span class="at-offset">AT \+.*?<\/span><\/span>(?=<\/div>)/g,run=>'<span class="at-lines">'+readTags(run,tag=>tag==='<br>'?'\n':tag==='</strong>'?'</b>':tag.startsWith('<strong')?'<b>':'')+'</span>');
function atCardText(card){
let text='';
(function read(node){
const name=node.className,pre=name==='at-lines',column=name==='an-list',battles=name==='at-battles';
if(battles||name==='at-dynamic-mon'){
text+=columnLines([...node.children].map(column=>column.textContent)).join('\n'+(battles?node.previousSibling.data:''));
return;
}
for(const child of node.childNodes){
if(child.nodeType===3)text+=pre?child.data:child.data.replace(/\s+/g,' ');
else if(child.tagName==='BR')text+='\n';
else{
const line=column||child.tagName==='DIV'?'\n':'';
text+=line;
read(child);
text+=line;
}
}
})(card);
return text.replace(/ {2,}/g,' ');
}
function createAtList(grid,cards){
const parts=[],sizes=[],jobs=[],shown=new Map(),progress=byId('searchProgress'),{port1,port2}=new MessageChannel();
const colors=AT_COLORS&&AT_COLORS.map(name=>{const color=new Highlight();CSS.highlights.set(name,color);return color;});
let known=0,at=0,width=0,waiting=false,ending='';
function run(){
if(waiting)return;
waiting=true;
port2.postMessage(0);
}
function restart(){known=at=0;run();}
function fill(job,i){
const lang=DISPLAY_LANG;
if(job.lang!==lang)setDisplayLang(job.lang);
job.write(cards[i]);
if(job.lang!==lang)setDisplayLang(lang);
}
port1.onmessage=()=>{
waiting=false;
if(!document.body.contains(grid))return;
work();
const placed=parts.length?parts[parts.length-1].to:0;
if(placed<cards.length){
if(!ending)ending=progress.textContent;
progress.textContent=searchProgressMsg({processed:placed,total:cards.length,hits:cards.length},'at');
}else if(ending){progress.textContent=ending;ending='';}
};
function work(){
const until=performance.now()+12;
const left=()=>known<cards.length||at<parts.length;
while(left()&&performance.now()<until){measure();pack();}
if(left())run();else jobs.length=0;
show();
}
function measure(){
let p=at;
while(p<parts.length&&parts[p].to<=known)p++;
if(p===parts.length){
const box=document.createElement('div'),to=Math.min(known+AT_PART,cards.length);
box.className='at-part';
box.append(...cards.slice(known,to));
grid.append(box);
parts.push({box,to});
}
const part=parts[p],{box,to}=part,skipped=!shown.has(part);
for(const job of jobs)while(job.next<to)fill(job,job.next++);
if(skipped)box.style.contentVisibility='visible';
box.classList.add('at-measure');
const now=box.getBoundingClientRect().width;
if(now!==width){width=now;known=at=0;}
else for(;known<to;known++){
const size=cards[known].getBoundingClientRect();
sizes[known]=[size.width+10,size.height+10];
}
box.classList.remove('at-measure');
if(skipped)box.style.contentVisibility='';
}
function pack(){
for(;at<parts.length;at++){
const part=parts[at],from=at?parts[at-1].to:0,enough=Math.max(part.to,from+AT_PART);
if(from===cards.length)return void parts.splice(at).forEach(({box})=>box.remove());
let i=from,x=0,row=0,height=0;
for(;i<known;i++){
const[w,h]=sizes[i];
if(x&&x+w>width+.01){
height+=row;
x=row=0;
if(i>=enough)break;
}
x+=w;
row=Math.max(row,h);
}
part.box.style.containIntrinsicSize='1px '+(height+row)+'px';
if(i===known&&known<cards.length)return;
if(i>part.to)hide(part);
for(let k=Math.max(part.to,from);k<i;k++)part.box.append(cards[k]);
part.to=i;
}
}
function inView(){
const base=parts[0].box.offsetTop,top=grid.scrollTop,bottom=top+grid.clientHeight;
let a=0,b=parts.length;
while(a<b){
const m=(a+b)>>1,{box}=parts[m];
if(box.offsetTop-base+box.offsetHeight<=top)a=m+1;else b=m;
}
while(b<parts.length&&parts[b].box.offsetTop-base<bottom)b++;
return parts.slice(a,b);
}
function hide(part){
const marks=shown.get(part);
if(marks)for(const[color,range]of marks)color.delete(range);
shown.delete(part);
}
function show(){
if(!parts.length)return;
const seen=inView();
shown.forEach((marks,part)=>{if(!seen.includes(part))hide(part);});
for(const part of seen){
if(shown.has(part))continue;
const p=parts.indexOf(part),marks=[];
for(let i=p?parts[p-1].to:0;i<part.to;i++)for(const job of jobs)if(i>=job.next)fill(job,i);
shown.set(part,marks);
if(!colors)continue;
const mark=(color,node,start,length)=>{
const range=new StaticRange({startContainer:node,startOffset:start,endContainer:node,endOffset:start+length});
color.add(range);
marks.push([color,range]);
};
const[head,dim]=colors;
for(const lines of part.box.querySelectorAll('.at-lines'))for(const node of lines.childNodes){
if(node.nodeType===3)node.data.replace(/(AT \+\d+ )|\d+/g,(all,start,i)=>{mark(start?head:dim,node,i,all.length);});
}
}
}
grid.classList.add('at-list');
grid.addEventListener('scroll',show);
if(window.ResizeObserver)new ResizeObserver(()=>{
const now=parts.length&&parts[0].box.getBoundingClientRect().width;
if(now&&now!==width)restart();
}).observe(grid);
run();
atLists.set(grid,{
refresh(write,only){
for(let i=jobs.length;i--;)if(!only||jobs[i].only)jobs.splice(i,1);
jobs.push({write,only,lang:DISPLAY_LANG,next:0});
shown.forEach((marks,part)=>hide(part));
if(!parts.length)return work();
show();
restart();
},
texts(){
for(const job of jobs)while(job.next<cards.length)fill(job,job.next++);
return cards.map(card=>({classList:card.classList,dataset:card.dataset,innerText:atCardText(card),closest:()=>grid}));
},
});
}
function atUpd(){
const{envType,floorMR}=readAtEnvMR();
const sel=byId('at_mon');
sel.innerHTML='';
appendSpawnMonsterOptions(sel,getSpawnList(envType,floorMR));
const list=getAtList(),write=area=>area.querySelectorAll('.at-dynamic-mon').forEach(el=>{
setColumns(el,atMonsterColumns(el,parseInt(el.getAttribute('data-at'),10),envType,floorMR));
});
if(list)list.refresh(write,true);else write(document);
}
function appendPatternOptions(sel,li){AT_O.forEach(([key,label])=>sel.add(new Option(li===undefined?label:label[li],key)));}
getDropItems().forEach((name,en)=>{i18nDict['I_'+en]=name;});
function fillDropItems(){
const items=getDropItems(),rest=new Set(items.keys());
for(const opt of byId('at_threshold').querySelectorAll('optgroup>option')){
if(items.has(opt.value))rest.delete(opt.value);
else{opt.disabled=true;opt.text=opt.value;}
}
for(const en of rest){
const opt=new Option(items.get(en),en);
opt.dataset.i18n='I_'+en;
byId('ogRest').appendChild(opt);
}
}
function atinit(){atUpd();appendPatternOptions(byId('at_pattern'));fillDropItems();}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',atinit);}else{setTimeout(atinit,0);}
function updateBattleAT(){
const zd=readAtZoomDeft();
if(!zd)return;
shownZoomDeft=zd;
const{userDeft,N:cN}=zd;
const{envType,floorMR}=readAtEnvMR();
const list=getAtList(),write=area=>area.querySelectorAll('.at-m-card').forEach(card=>{
const seed=parseInt(card.getAttribute('data-seed'),10);
const{atN,atN1}=getATPair(seed,cN);
const{deft,color:deftColor,label:deftLabel}=formatDeftness(atN1);
const frame=battleATContext(cN,deft,userDeft);
setText(card.querySelector('.at-m-atn-label'),`AT[${cN}]: `);
setText(card.querySelector('.at-m-atval'),''+atN);
const monStrong=card.querySelector('.at-dynamic-mon');
monStrong.setAttribute('data-at',atN);
setColumns(monStrong,atMonsterColumns(monStrong,atN,envType,floorMR));
const deftSpan=card.querySelector('.at-m-deft');
deftSpan.style.color=deftColor;
setText(deftSpan,`${G18} ${deftLabel}`);
const battles=card.querySelector('.at-battles');
if(battles)setColumns(battles,battleAtColumns(frame,battles.dataset.targets.split(',')));
});
if(list)list.refresh(write);else write(document);
}
const debouncedUpdateBattleAT=debounce(updateBattleAT,100);
function readAtPatternUI(monster){
const patSel=byId('at_pattern'),prob=byId('at_threshold').selectedOptions[0],pType=AT_PAT[patSel.value]||0;
const{envType,floorMR}=readAtEnvMR(),monId=uiVal('at_mon');
const isWanted=place=>!monster||+place.env===envType&&+place.mr===floorMR&&place.id===monId;
const drops=prob.parentElement.tagName==='OPTGROUP'?getDropGroups(prob.value,pType?!!AT_O[pType-1][3]:undefined,isWanted):undefined;
return{threshold:parseInt(prob.value,10),pType,drops,
patternName:patSel.options[patSel.selectedIndex].text,probText:prob.text};
}
function runAtResultSearch(monster){
if(isSearching){requestSearchCancel();return;}
const{threshold,pType,drops,patternName,probText}=readAtPatternUI(monster);
if(!monster&&pType===0){alert(A01);return;}
if(drops&&!drops.length){alert(monster?A20:A19);return;}
const zd=readAtZoomDeft();
if(!zd)return;
const{zoom,N,deftMax,userDeft}=zd,maxSteps=readAtMaxSteps(atPopIndex(0));
if(pType>0&&atScanSkip(maxSteps)&&N>maxSteps){alert(A18);return;}
const params={N,userDeft,pType,threshold,drops,maxSteps,patternName,probText};
let header,conds={};
if(monster){
conds=getUltimateConds();
if(USP_FAST_MODES[conds.anomaly]){alert(A15);return;}
const{envType,floorMR}=readAtEnvMR(),monId=uiVal('at_mon');
const[id,atmin,atmax]=getSpawnList(envType,floorMR).find(e=>e[0]===monId&&e.length>=3),md=MONSTER_DB[id];
Object.assign(params,{atmin,atmax,deftMax,searchOnlyWithD:uiChecked('searchOnlyWithD')});
const dropText=drops?`${probText} 1/${drops[0].places[0].rate}`:probText;
let headerExtra='';
if(deftMax>=0)headerExtra+=` ｜ ${G18} ${deftMax}`;
if(pType>0)headerExtra+=` ｜ ${patternName} (${dropText})`;
else if(drops)headerExtra+=` ｜ ${dropText}`;
header=`${ENV_NAMES[envType][2]} Rank ${floorMR} ｜ ${md.jp} (${md.en}) ｜ POP=${N} (Zoom=${zoom}) ｜ AT: ${atmin}～${atmax} ${headerExtra}`;
}else header=`${patternName} ｜ ${probText} ｜ N=${N} (n=${zoom}) ｜ Rank ${hex2(parseInt(uiVal('rank')))}`;
const cards=[];
executeSharedSearch({
conds,
btnId:monster?'atMSearchBtn':'atPtnSchBtn',
btnText:monster?'M':'AT',
headerHtml:`<div style="color:${monster?'#0ca':'#f80'};font-size:12px;margin-bottom:6px;">${header}</div>`,
validateConds:validateElistOnlyMonCombo,
filterRanks:ranks=>hasUltimateConds(conds)?sharedRankFilter(ranks,conds):[parseInt(uiVal('rank'))],
kind:monster?'atMonster':'atPattern',
processor:'at',
params,
onBatch:items=>{for(const it of items)cards.push({node:materializeResultItem(AT_COLORS?{...it,html:slimAtHtml(it.html)}:it),pop:it.pop});},
onDone:grid=>{
if(byId('at_sortPOP').checked)cards.sort((a,b)=>a.pop-b.pop);
if(cards.length)createAtList(grid,cards.map(card=>card.node));
shownDrops=monster?null:drops;
updateBattleAT();
},
});
}
const GC=[[['#f44','#888'],['#FFAEC9','#888']],[['#4c4','#888'],['#fa0','#888']],[['#00A2E8','#888'],['#B5E61D','#888']]];
function siBuildSeqHtml(seqArray){
const items=seqArray.map((item,i)=>{
const color=GC[item.gIdx][item.isR?0:1][item.red?0:1];
const fw=item.red?'bold':'normal';
const sep=!i?'':seqArray[i-1].bk===item.bk?', ':'<span style="display:inline-block;height:1.4em;border-left:1px dashed #aaa;margin:0 6px;vertical-align:middle;"></span>';
return sep+`<span style="color:${color};font-weight:${fw};" title="${item.type}">${item.val}</span>`;
});
return`<div style="margin-top:6px;font-size:11px;color:#aaa;line-height:1.6;">`+C24+`: [ ${items.join('')} ]</div>`;
}
function fillSupportSelects(sels,model,envType,floorMR,nameOf,empty){
const alone=!!(model&&model.isAlone),pool=alone?null:(model||getEncounterSupportPool(envType,floorMR)).supportPool.map(s=>s.hex),vals=pool&&(empty?[''].concat(pool):pool);
for(const sel of sels){
if(!sel)continue;
if(empty||alone)sel.disabled=alone;
if(alone)sel.innerHTML='<option disabled selected>Alone</option>';
else if(sel.options.length!==vals.length||vals.some((v,i)=>sel.options[i].value!==v)){sel.innerHTML='';for(const v of vals)sel.options.add(new Option(v?nameOf(v):'—',v));}
}
return pool;
}
let jumpGroup=null;
const readDetailGroup=()=>['si_group_size','si_sup1','si_sup2'].map(uiVal);
function keepDetailGroup(){
const now=readDetailGroup(),last=jumpGroup;
if(last&&!last.shown)return;
jumpGroup={keep:last&&last.shown.join()===now.join()?last.keep:now,shown:null};
}
function fillDetailGroup(supports,model,envType,floorMR){
const pool=fillSupportSelects(supports,model,envType,floorMR,getMonsterShieldName);
if(jumpGroup&&!jumpGroup.shown){
const[size,...hexes]=jumpGroup.keep;
byId('si_group_size').value=pool?size:'1';
if(pool)supports.forEach((sel,i)=>{sel.value=!hexes[i]||pool.includes(hexes[i])?hexes[i]:pool[0];});
jumpGroup.shown=readDetailGroup();
}
return pool;
}
function solverEncounterLabel(row,base,label,pTag,state){
const tag=state==='pending'?' <span style="color:#888;font-size:9px;" title="solver judging">…</span>':state===null?' <span style="color:#fa0;font-size:9px;">'+SOLVER_UNKNOWN_LABEL+'</span>':'';
row.desc=base+(state==='fallback'?'':label)+tag+pTag;
row.killAllDesc=label&&state!=='fallback'?base+tag+pTag:undefined;
}
window._solverComboMap={};
window._solverComboId=0;
window._solverBucketId=0;
function solverBucketTask(b,bat,monGroups){return{bat,monGroups,monId:b.monId,mapDeft:b.mapDeft,userDeft:b.userDeft,canRound2:b.canRound2,metal:b.metal&&monGroups.some(g=>isMetalHex(g.hex))};}
const makeD1SolveTask=b=>b.singleEncounter?solverBucketTask(b,b.d1,b.singleEncounter.monGroups):null;
function solverFleeHTML(){return'<div style="font-size:9px;margin-left:16px;"><span style="color:#f44;">'+L44+'</span></div>';}
function solverFleeItemsHTML(items){return items.sort((a,b)=>a.order-b.order).map(v=>v.desc).join(' · ');}
function buildSolverLegendHtml(){
const legends=[
['🛡️',T('Shield block','盾格擋','盾ガード')],
['⚔',T('Falcon Blade','隼劍','はやぶさの剣')],
['🪡',T('Poison Needle','毒針','どくばり')],
[T('(weapon)','(武器)'),'×1.1'],
['🗡',T('Metal Slime Sword/Spear','金屬史萊姆劍／槍','メタスラの剣／やり')],
['🌀',T('Attribeauty','風林火山')],
['💨',T('Miss (AT consumed)','Miss (AT 照常消耗)','ミス (AT消費あり)')],
['👉',T('Target Support Monster but not Metal','瞄跟班、不瞄金屬','メタルでなくお供を撃つ')],
['🔱',T('Poker','鬼神槍','きしんのまそう')],
];
return'<div style="font-size:9px;color:#666;margin:4px 0 2px 0;line-height:1.6;">'+legends.map(([e,n])=>e+'<span style="color:#888;">'+n+'</span>').join('')+'</div>';
}
function initSolverStatInputs(){
for(let i=1;i<=4;i++){
for(const f of SOLVER_INPUT_FIELDS){const input=byId('si_'+f.dom+i);if(input)Object.assign(input,{min:f.min,max:999,step:1});}
const atk=byId('si_atk'+i);
if(!atk)continue;
Object.assign(atk,{min:0,max:999,step:1,placeholder:T('Auto','自動'),
title:T('Final ATK override (0–999); leave blank to use STR plus equipment.','最終 ATK 覆寫（0–999）；空白時依 STR＋裝備自動計算。','最終攻撃力を指定（0–999）。空欄なら STR＋装備から自動計算。')});
atk.setAttribute('aria-label','ATK '+i);
}
}
function initATDetailUI(){
for(let b=1;b<=4;b++){
const tSel=byId(`si_t${b}`);
tSel.options.add(new Option('--',0));
for(let i=1;i<=99;i++)tSel.options.add(new Option(i,i));
tSel.value=99;
}
const patSel=byId('si_pattern');
patSel.options.add(new Option('----','none'));
appendPatternOptions(patSel);
}
function expandCombo(id){
if(id&&typeof id==='object'){
const body=id.lastElementChild;
if(!id.open||!body||body.innerHTML)return;
const root=id.closest('[id^="combo_detail_"]'),parents=[];
for(let node=id;node&&node!==root;node=node.parentElement)if(node.dataset&&node.dataset.solverVariantKind)parents.push(node);
let data=root&&window._solverComboMap[root.id.replace('combo_detail_','')];
for(const node of parents.reverse()){const list=data&&data[node.dataset.solverVariantKind];data=list&&list[+node.dataset.solverVariantIndex];}
if(data&&(data.neutralConditions&&data.neutralConditions.proof||data.battleProof))body.innerHTML=renderSolverSimTrace(data);
return;
}
const el=byId('combo_detail_'+id);
if(!el)return;
if(el.innerHTML){el.style.display=el.style.display==='none'?'block':'none';return;}
const data=window._solverComboMap[id];
if(!data)return;
el.innerHTML=el.solverPatterns?el.solverPatterns.map((m,n)=>{
const cid=m.comboIds[el.solverColumn],trace=renderSolverSimTrace(window._solverComboMap[cid]);
return'<div style="font-size:9px;margin:4px 0 0 24px;">'+m.desc+'</div>'+(n?'<div id="combo_detail_'+cid+'">'+trace+'</div>':trace);
}).join(''):renderSolverSimTrace(data);
el.style.display='block';
}
function solverBucketState(id){return window._solverBuckets&&window._solverBuckets[id];}
function solverRevealRows(bucketId,from,to){const rows=document.getElementsByClassName(bucketId+'_row');for(let i=from;i<to;i++)if(rows[i])rows[i].style.display='';}
async function showBlockFallback(bucketId){
const st=solverBucketState(bucketId);
if(!st||!st.blocked)return;
if(!st.request){
solverRevealRows(bucketId,0,st.init);
st.shown=st.init;
st.blocked=false;
const blkEl=byId(bucketId+'_blk'),moreEl=byId(bucketId+'_more');
if(blkEl)blkEl.style.display='none';
if(moreEl&&st.shown<st.total)moreEl.style.display='';
return;
}
if(st.loading)return;
const request=st.request,gen=_siSolveGen,el=byId(request.elementId),prompt=byId(bucketId+'_blk');
if(!el||!prompt)return;
const current=()=>gen===_siSolveGen&&byId(request.elementId)===el;
st.loading=true;
prompt.textContent=L43;
try{
const result=await queueSolveTask(request.render,{...request.options,blockFallback:true,blockStages:request.stages},request.idBase,request.bucketBase);
if(!current())return;
const verdict=solverResultVerdict(result);
if(verdict!==true&&verdict!==false){
prompt.textContent=verdict==='limit'?SOLVER_LIMIT_LABEL:T('Result unknown — click to retry alternatives','結果未知，點擊重試替代方案','結果は不明です — クリックして代替案を再計算');
return;
}
request.complete(result,request.options);
st.blocked=false;
delete st.request;
for(const id of Object.keys(result.buckets||{}))showBlockFallback(id);
if(detailSpeed)detailSpeed.block(request,result);
}catch(e){
if(current())prompt.textContent=T('Calculation failed — click to retry alternatives','計算失敗，點擊重試替代方案','計算に失敗しました — クリックして代替案を再計算');
}finally{st.loading=false;}
}
function showMoreCombos(bucketId){
const st=solverBucketState(bucketId);
if(!st)return;
const next=Math.min(st.shown+10,st.total);
solverRevealRows(bucketId,st.shown,next);
st.shown=next;
const moreEl=byId(bucketId+'_more');
if(!moreEl)return;
if(st.shown>=st.total)moreEl.style.display='none';
else moreEl.textContent='+'+(st.total-st.shown)+L09;
}
function closeSolverBucket(){
cancelAllSolveTasks('Solver view closed');
if(detailSpeed)detailSpeed.refresh();
window._solverRunMetalGate=null;
window._solverComboMap={};window._solverBuckets={};
const ov=byId('si_submodal');
if(!ov)return;
ov.style.display='none';
const body=byId('si_submodal_body');
if(body)body.innerHTML='';
}
function ensureSolverSubmodal(title,html){
let ov=byId('si_submodal');
if(!ov){
ov=document.createElement('div');
ov.id='si_submodal';
ov.style.cssText='display:none;position:fixed;top:0;right:0;bottom:0;left:0;inset:0;z-index:10001;background:rgba(0,0,0,0.78);align-items:flex-start;justify-content:center;padding:18px;overflow:auto;';
ov.onclick=(e)=>{if(e.target===ov)closeSolverBucket();};
ov.innerHTML='<div onclick="event.stopPropagation()" style="background:#0a0a1a;border:1px solid #0ff;border-radius:12px;max-width:920px;width:100%;max-height:90vh;overflow:auto;padding:14px;box-shadow:0 0 24px rgba(0,255,255,0.25);">'+'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;position:-webkit-sticky;position:sticky;top:0;background:#0a0a1a;padding-bottom:6px;border-bottom:1px solid #224;">'+'<span id="si_submodal_title" style="color:#0ff;font-size:14px;font-weight:bold;"></span>'+'<span onclick="closeSolverBucket()" style="cursor:pointer;color:#999;font-size:22px;line-height:1;padding:0 4px;">&times;</span>'+'</div><div id="si_submodal_body"></div></div>';
document.body.appendChild(ov);
}
byId('si_submodal_title').textContent=title;
byId('si_submodal_body').innerHTML=html;
ov.style.display='flex';
}
function buildSolverBucketView(b,bucket,viewGen){
const d2=bucket==='d2',label=bucket==='d1'?'1':d2?'2-3':'4-5';
const title=[hex4(b.seed),ENV_NAMES[b.envType]+' '+b.floorMR,b.pTypeStr,H06+' '+siFormatAT(b[bucket]),L40+'x '+label].join(' | ');
const view={html:buildSolverLegendHtml(),title,tasks:[],elementIds:[],meta:[],flee:new Map()};
const none='<div style="color:#666;font-size:11px;margin-left:16px;">'+L45+'</div>';
const header=(bat,label)=>'<div style="margin:6px 0 2px 0;">'+H06+' <span style="color:#fa0;font-weight:bold;font-size:14px;">'+siFormatAT(bat)+'</span> <span style="color:#888;font-size:10px;">'+label+'</span></div>';
const queue=(task,meta)=>{
const id='si_solver_task_'+viewGen+'_'+view.tasks.length;
view.tasks.push(task);view.elementIds.push(id);view.meta.push(meta||null);
view.html+='<div id="'+id+'"><div style="color:#39C5BB;font-size:10px;margin-left:16px;">'+L43+'</div></div>';
};
if(bucket==='d1'){
view.html+=header(b.d1,'×1');
const task=makeD1SolveTask(b);
if(task)queue(task);else view.html+=none;
return view;
}
let any=false;
for(const count of d2?[2,3]:[4,5]){
const entry=b.resultsByT&&b.resultsByT.get(count);
if(!entry||!entry.mixes.length&&!entry.flee.length)continue;
any=true;
const bat=battleATForCount(b,count),section='T'+count;
view.html+=header(bat,'×'+count);
for(const m of entry.mixes){
const rowId='si_solver_pattern_'+viewGen+'_'+view.tasks.length,descId=rowId+'_desc';
view.html+='<div id="'+rowId+'"><div id="'+descId+'" style="font-size:9px;margin-left:16px;color:#888;line-height:1.4;margin-bottom:1px;">'+m.desc+'</div>';
queue(solverBucketTask(b,bat,m.monGroups),{
section,rowId,descId,desc:m.desc,fleeDesc:m.fleeDesc,fleeOrder:m.order,killAllDesc:m.killAllDesc,byCaster:m.byCaster});
view.html+='</div>';
}
const rowId='si_solver_flee_'+viewGen+'_'+section,itemsId=rowId+'_items',items=entry.flee.slice();
view.flee.set(section,{rowId,itemsId,items});
view.html+='<div id="'+rowId+'" style="'+(items.length?'':'display:none;')+'font-size:9px;margin-left:16px;"><span style="color:#f44;">'+L44+'</span> <span id="'+itemsId+'">'+solverFleeItemsHTML(items)+'</span></div>';
}
if(!any)view.html+=none;
return view;
}
function solverComboIds(html){return(html.match(/expandCombo\(\d+\)/g)||[]).map(x=>x.slice(12,-1));}
function solverTaskOutputSignature(comboIds,useStats){
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().map(k=>[k,stable(v[k])])):v;
const json=v=>JSON.stringify(stable(v||null));
const rowSig=r=>{
const proof=!useStats&&r.neutralConditions&&r.neutralConditions.proof;
return[r.actionSig,json(r.eggAssign),json(r.assign),proof?json([proof.statBounds,proof.conditionalBounds]):''].join('\x1d');
};
return comboIds.map(id=>{
const e=window._solverComboMap&&window._solverComboMap[id];
return e?[rowSig(e),...(e.planVariants||[]).map(rowSig),'\x1f',...(e.skillVariants||[]).map(rowSig)].join('\x1e'):'missing:'+id;
}).join('\x1c');
}
function solverMatchingRows(patterns,m,i,html,useStats){
m.index=i;m.comboIds=solverComboIds(html);
const key=m.section+'\x1a'+solverRewriteComboIds(html,()=>'#',()=>'#');
const matches=patterns.get(key);
if(!matches){patterns.set(key,{first:m});return;}
const groups=matches.groups||(matches.groups=new Map([[solverTaskOutputSignature(matches.first.comboIds,useStats),[matches.first]]]));
const detail=solverTaskOutputSignature(m.comboIds,useStats),rows=groups.get(detail);
if(!rows){groups.set(detail,[m]);return;}
return rows;
}
function solverEncounterVerdict(result){
if(result&&!result.renderError&&result.needsBlockFallback)return'block-pending';
const verdict=solverResultVerdict(result);
return verdict===true&&result.fallback?'fallback':verdict;
}
function runSolverBucketTasks(view,options,viewGen,keys){
const{tasks,elementIds,meta}=view,patterns=new Map(),metalGates=new Set();
const fill=(i,html)=>{const el=byId(elementIds[i]);if(el)el.innerHTML=html||SOLVER_DASH;};
const mergePattern=(i,html)=>{
const m=meta[i];
if(!m)return;
const rows=solverMatchingRows(patterns,m,i,html,options.useStats);
if(!rows)return;
const previous=rows[0],at=rows.findIndex(row=>row.index>i);
if(at<0)rows.push(m);else rows.splice(at,0,m);
const keep=rows[0],drop=keep===m?previous:m;
const opened=previous.comboIds.map(id=>{const el=byId('combo_detail_'+id);return el&&el.style.display==='block';});
const dup=byId(drop.rowId);
if(dup)dup.remove();
const desc=byId(keep.descId);
if(desc)desc.innerHTML=rows.map(row=>row.desc).join('<br>');
keep.comboIds.forEach((id,k)=>{
const el=byId('combo_detail_'+id);
if(!el)return;
el.solverPatterns=rows;el.solverColumn=k;
el.innerHTML='';el.style.display='none';
if(opened[k])expandCombo(+id);
});
};
const complete=(i,result,opt=options)=>{
if(viewGen!==_siSolveGen)return;
if(result.comboMap)Object.assign(window._solverComboMap,result.comboMap);
if(result.buckets)Object.assign(window._solverBuckets,result.buckets);
const verdict=solverEncounterVerdict(result),m=meta[i];
if(detailSpeed)detailSpeed.remember(tasks[i],opt,verdict,opt===options?keys[i]:undefined);
if(result.needsMetalGate){
if(!metalGates.size)window._solverRunMetalGate=i=>{
const prompt=byId(elementIds[i]+'_mg');
if(viewGen!==_siSolveGen||!metalGates.has(i)||!prompt||prompt.dataset.running)return;
prompt.dataset.running='1';
prompt.textContent=L43;
const runOptions={...options,metalGate:true};
queueSolveTask(tasks[i],runOptions,i*100000,i*1000).then(m=>{
if(viewGen!==_siSolveGen)return;
complete(i,m,runOptions);
}).catch(e=>{
if(viewGen!==_siSolveGen)return;
console.warn('[Solver] 金屬點擊計算失敗:',e&&e.message);
const again=byId(elementIds[i]+'_mg');
if(again){again.textContent=SOLVER_METAL_GATE_LABEL;delete again.dataset.running;}
});
};
metalGates.add(i);
return fill(i,solverMetalGatePromptHTML(elementIds[i],i));
}
if(metalGates.delete(i)&&!metalGates.size)window._solverRunMetalGate=null;
if(result.needsBlockFallback){
const bucketId='sb'+i*1000;
const request={render:tasks[i],options:opt,stages:result.blockStages,idBase:i*100000,bucketBase:i*1000,
elementId:elementIds[i],complete:complete.bind(null,i)};
window._solverBuckets[bucketId]={blocked:true,request};
return fill(i,solverBlockPromptHTML(bucketId));
}
if(verdict===false&&m){
const section=view.flee.get(m.section);
if(section){
section.items.push({order:m.fleeOrder,desc:m.fleeDesc});
const itemsEl=byId(section.itemsId),rowEl=byId(section.rowId);
if(itemsEl)itemsEl.innerHTML=solverFleeItemsHTML(section.items);
if(rowEl)rowEl.style.display='';
}
const row=byId(m.rowId);
if(row)row.remove();
return;
}
const html=verdict===false?solverFleeHTML():verdict==='limit'||verdict===null?'<div style="font-size:9px;margin-left:16px;color:#fa0;">'+(verdict?SOLVER_LIMIT_LABEL:SOLVER_UNKNOWN_LABEL)+'</div>':result&&result.html!==undefined?result.html:'';
if(m&&m.byCaster&&verdict===true&&result.comboMap){
const{base,pTag,names}=m.byCaster,used=new Set();
for(const head of Object.values(result.comboMap))for(const row of[head,...head.planVariants||[],...head.skillVariants||[]]){
const ci=solverMercyIndex(row.combo),proof=row.battleProof;
if(ci>=0&&proof)used.add(names.get(actorLv(proof.party,proof.assign,ci)));
}
solverEncounterLabel(m,base,Array.from(used).join(' / '),pTag,verdict);
}else if(verdict==='fallback'&&m&&m.killAllDesc)m.desc=m.killAllDesc;
if(m&&(m.byCaster||verdict==='fallback'&&m.killAllDesc)){const el=byId(m.descId);if(el)el.innerHTML=m.desc;}
fill(i,html);mergePattern(i,html||SOLVER_DASH);
};
tasks.forEach((task,i)=>{
queueSolveTask(task,options,i*100000,i*1000,'view',keys[i]).then(m=>complete(i,m)).catch(e=>{
if(viewGen!==_siSolveGen)return;
console.warn('[Solver] Worker solve 失敗:',e&&e.message);
fill(i,'<div style="font-size:9px;margin-left:16px;"><span style="color:#fa0;">'+T('Worker failed. Result unknown.','Worker 失敗，結果未知。','Worker が失敗したため結果は不明です。')+'</span></div>');
});
});
}
function snapshotSolverOptions(target){
try{return{chars:readCharStatsFromDom(),useStats:solverUseStatsEnabled(),multiPlayer:solverMultiPlayerEnabled()};}
catch(e){
if(!target)throw e;
window._siBuckets=null;
if(target==='detail'&&detailSpeed)detailSpeed.reset();
cancelAllSolveTasks('Invalid character stats',[],'probe');
const html='<div style="color:#f44;">'+e.message+'</div>';
if(target==='bucket')ensureSolverSubmodal('Solver',html);
else{
const box=byId('si_at_results');if(box)box.innerHTML=html;
const results=byId('si_target_results');if(results)results.innerHTML='';
const body=byId('si_submodal_body');if(body)body.textContent=e.message;
}
return null;
}
}
function showSolverBucket(bucket){
const b=window._siBuckets;
if(!b)return;
const options=snapshotSolverOptions('bucket');
if(!options)return;
const viewGen=_siSolveGen+1;
Object.assign(window,{_solverComboMap:{},_solverComboId:0,_solverBucketId:0,_solverBuckets:{},_solverRunMetalGate:null});
const view=buildSolverBucketView(b,bucket,viewGen);
const keys=detailSpeed?detailSpeed.keys(view.tasks,options):[];
cancelAllSolveTasks('Superseded by a new Solver view',keys);
ensureSolverSubmodal(view.title,view.html);
if(view.tasks.length)runSolverBucketTasks(view,options,viewGen,keys);
}
let debUpdATDetail;
function updATDetail(){
clearTimeout(debUpdATDetail.timer);
window._siBuckets=null;
if(detailSpeed)detailSpeed.begin();
const options=snapshotSolverOptions('detail');
if(!options)return;
const seed=readDetailSeed(uiVal('si_seed').trim());
const envType=parseInt(uiVal('si_env'),10);
const floorMR=parseInt(uiVal('si_mr'),10);
const userDeft=parseInt(uiVal('si_deft'),10)||0;
const n=parseInt(uiVal('si_n'),10)||0;
const supports=[byId('si_sup1'),byId('si_sup2')];
const tLvs=[1,2,3,4].map(i=>parseInt(uiVal('si_t'+i),10)||0);
const scanMax=parseInt(uiVal('si_scan_max'),10)||0;
const targetTotalStep=parseInt(uiVal('si_target_step'),10)||atPopIndex(0);
const pSelect=byId('si_pattern');
const pTypeStr=pSelect.value;
const pType=AT_PAT[pTypeStr]||0;
if(Number.isNaN(seed)){
fillDetailGroup(supports,null,envType,floorMR);
if(detailSpeed)detailSpeed.reset();
closeSolverBucket();
byId('si_at_results').innerHTML='<div style="color:#f44;">'+C17+'</div>';
byId('si_target_results').innerHTML='';
return;
}
const N=atPopIndex(n);
const{atN:atN_val,atN1:atN1_val}=getATPair(seed,N);
const monId=getMonsterIdByAT(atN_val,envType,floorMR);
const monName=getMonsterNameByAT(atN_val,envType,floorMR,monId);
const encounterModel=getEncounterModel(envType,floorMR,monId);
const supPool=fillDetailGroup(supports,encounterModel,envType,floorMR);
const grpSel=byId('si_group_size');
grpSel.disabled=!supPool;
if(!supPool)grpSel.value='1';
const groupSize=parseInt(grpSel.value,10)||1,dropHexes=[monId];
if(supPool)for(let i=0;i<supports.length;i++){
const sel=supports[i];
if((sel.disabled=groupSize<=i+1)){sel.value='';continue;}
if(!sel.value&&supPool.length)sel.value=supPool[0];
dropHexes.push(sel.value||monId);
}
const{rare:rareRarity,norm:normRarity}=dropRarities(dropHexes);
const dropHtml=dropHexes.map((hx,i)=>{const d=MONSTER_DB[hx].d,item=(k,r)=>`<span style="color:${GC[i][r][0]};white-space:nowrap;">${getDispItem(typeof d[k]==='number'?TableR[d[k]][0]:d[k])} (1/${[rareRarity,normRarity][r][i]})</span>`;return`<div style="font-size:max(9px,min(11px,calc((95vw - 68px)/32)));color:#aaa;padding-left:2em;text-indent:-2em;">${[G27,G28,G29][i]}: ${item(2,0)+' '+item(0,1)}</div>`;}).join('');
const mapDeft=calcDeftness(atN1_val);
const atContext=battleATContext(N,mapDeft,userDeft);
const{canRound2}=atContext;
const[abs_1,abs_2,abs_4]=atContext.firstUnused;
let patternMsg="";
let foundOffset=-1;
let foundSequence=null;
let anchorEnd=-1;
const dropSlots=buildDropSlots(groupSize,rareRarity,normRarity,tLvs);
if(pType>0&&scanMax>0){
const founds=scanDropPatternStarts(seed,pTypeStr,dropSlots,Math.max(38,abs_1),N+scanMax,3);
const found=founds[0];
if(found){
foundOffset=found.start;
foundSequence=found.simulation.seq;
anchorEnd=found.start;
for(let i=1;i<founds.length&&founds[i].start===anchorEnd+1;i++)anchorEnd=founds[i].start;
}
patternMsg=foundOffset!==-1?
C20+` <span class="si-highlight" style="color:#0f0;">AT +${foundOffset}</span>`:`<span style="color:#888;">${scanMax}`+C21+`</span>`;
}
let battleStr="";
const probes=detailSpeed&&detailSpeed.prepare(options);
let seqHtml;
if(foundOffset!==-1){
const budgets=battleATBudgetsForRun(atContext,foundOffset,anchorEnd);
const{d1,d2,d4}=budgets;
seqHtml=siBuildSeqHtml(foundSequence);
const showCombos=d1>=0&&d1<=970;
if(showCombos){
const encounters=enumerateEncounterOutcomes(encounterModel);
const resultsByT=new Map();
const _pFmt=(p)=>{
if(!(p>0))return'';
const pc=p*100;
const txt=pc>=10?pc.toFixed(0):pc>=1?pc.toFixed(1):pc>=0.01?pc.toFixed(2):'<0.01';
return` <span style="color:#6a6;font-size:9px;">p≈${txt}%</span>`;
};
const mercyLv=maxCharLv(options.chars);
const levels=new Set(options.chars.map(c=>c.lv||99));
const buckets={seed,envType,floorMR,pTypeStr,d1,d2,d4,monId,mapDeft,userDeft,canRound2,metal:encounterModel.metal,resultsByT};
for(const encounter of encounters){
const{total:T,monGroups:mg,probability}=encounter;
if(T===1){
buckets.singleEncounter=encounter;
if(probes)probes.key(makeD1SolveTask(buckets));
continue;
}
const atDtlTask=solverBucketTask(buckets,battleATForCount(budgets,T),mg);
const key=probes&&atDtlTask.bat>=0?probes.key(atDtlTask):null;
const labels=mg.slice(1).map(s=>mergedSpeciesLabel(s));
const base=`<span style="color:#f9c">${mergedSpeciesLabel(mg[0])}</span>`+(labels.length?` <span style="color:#a8f">+${labels.join('+')}</span>`:'');
const bucket=solverMapEntry(resultsByT,T,()=>({mixes:[],flee:[],nextOrder:0}));
const order=bucket.nextOrder++,pTag=_pFmt(probability),fleeDesc=base+pTag;
const known=atDtlTask.bat<0?false:probes?detailSpeed.peek(key):undefined;
if(known===false){bucket.flee.push({order,desc:fleeDesc});continue;}
const plan=known!=='fallback'&&solverBattleSummary(mg,monId,mercyLv,atDtlTask.bat===0,atDtlTask.metal);
const row={monGroups:mg,fleeDesc,order};
let label='';
if(plan&&plan.planType!=='kill_all'){
const names=levels.size>1&&new Map();
for(const lv of levels){
const p=lv===mercyLv?plan:solverBattleSummary(mg,monId,lv,false,atDtlTask.metal);
if(p.planType==='kill_all')continue;
const name=!labels.length?L36:p.planType==='mercy_first'?L39:p.postAlive>0?L38:L37;
label=`<span style="color:#0f0"> ${name}→×${p.effMon}</span>`;
if(names)names.set(lv,label);
}
if(names&&new Set(names.values()).size>1){
row.byCaster={base,pTag,names};
label='';
}
}
const pending=probes&&!known&&probes.add(atDtlTask,key,bucket,row,base,label,pTag,plan);
solverEncounterLabel(row,base,label,pTag,pending?'pending':known===null?'metal-gate':known);
bucket.mixes.push(row);
}
window._siBuckets=buckets;
const _batBtn=(val,bk,lbl)=>`<span onclick="showSolverBucket('${bk}')" title="${L40}${lbl}${L41}" style="color:#fa0;font-weight:bold;font-size:15px;cursor:pointer;text-decoration:underline dotted;padding:0 3px;">${siFormatAT(val)}</span>`;
battleStr=`<div style="margin:2px 0;">${H06} ${_batBtn(d1,'d1','×1')} / ${_batBtn(d2,'d2','×2-3')} / ${_batBtn(d4,'d4','×4-5')}</div>`+`<div style="color:#0aa;font-size:9px;margin:1px 0 0 0;">${L42}</div>`;
}
}else{
const currentRng=advanceATRng(seed,abs_1-1);
const defaultSim=simulateDropSlots(currentRng,dropSlots,true);
seqHtml=siBuildSeqHtml(defaultSim.seq);
battleStr=[[abs_1,'×1'],[abs_2,'×2-3'],[abs_4,'×4-5']].map(([at,label])=>`<div style="margin:2px 0;">${H06} <span style="color:#fa0;font-weight:bold;font-size:14px;">${at}</span> <span style="color:#888;font-size:10px;">${label}</span></div>`).join('');
}
battleStr+=`<div style="color:#888;font-size:11px;margin-top:3px;">${foundOffset!==-1?C22:C23}</div><div style="margin-top:3px;">${seqHtml}</div>`;
if(probes)probes.run();
const s_target=advanceATRng(seed,targetTotalStep);
const atTarget_val=atFromRng(s_target);
const _mainRR=rareRarity[0];
const DropThreshold=dropATThreshold(_mainRR);
let firstThiefLv=tLvs[0]>0?tLvs[0]:99;
const ThiefThreshold=thiefATThreshold(_mainRR,firstThiefLv);
const resBox=byId('si_at_results');
resBox.innerHTML=`<div style="display:flex;flex-wrap:wrap;justify-content:space-between;word-break:keep-all;">
<span>AT ${N}: <span class="si-highlight">${atN_val}</span> → ${monName}</span>
<span style="font-size:11px;">${patternMsg}</span></div>
<div>AT ${N+1}: <span style="color:#39C5BB;">${atN1_val}</span> ➔ `+G26+`: <span class="si-highlight">${mapDeft}</span></div>${dropHtml}
<div style="margin-top:5px;padding-top:5px;border-top:1px dashed #335;">${battleStr}</div>`;
const targetBox=byId('si_target_results');
targetBox.innerHTML=`<div>AT <span style="color:#fff;">${targetTotalStep}</span>: <span class="si-highlight" style="color:#f44;font-size:15px;">${atTarget_val}</span></div><div style="font-size:11px;margin-top:5px;color:#ccc;">`+C25+` (≤${DropThreshold}): ${atTarget_val<=DropThreshold?'✅ '+L46:'❌ '+L47}<br>`+C26+` (Lv${firstThiefLv} ≤${ThiefThreshold}): ${atTarget_val<=ThiefThreshold?'✅ '+L46:'❌ '+L47}</div>`;
}
function openATDetail(){byId('atDetailModal').style.display='flex';updATDetail();}
function closeATDetail(e){
if(e&&e.target.className!=='modal-close')return;
clearTimeout(debUpdATDetail.timer);
if(detailSpeed)detailSpeed.reset();
cancelAllSolveTasks('AT Detail closed',[],'probe');
byId('atDetailModal').style.display='none';
}
debUpdATDetail=debounce(updATDetail,100);
document.addEventListener('input',e=>{if(e.target.classList.contains('sv-stat'))debUpdATDetail();});
function applyJobStats(charNum){
const sel=byId('si_job'+charNum),job=sel&&sel.value!==''&&VOC_STATS[parseInt(sel.value,10)];
if(!sel)return;
if(job)for(const f of SOLVER_INPUT_FIELDS){const el=byId('si_'+f.dom+charNum);if(el)el.value=job.s[f.preset];}
updATDetail();
}
const _solverResultCache=new Map();
function solverResultCachePut(key,entry){
_solverResultCache.delete(key);
_solverResultCache.set(key,entry);
if(_solverResultCache.size>192)_solverResultCache.delete(_solverResultCache.keys().next().value);
}
function rebaseSolverCachedResult(entry,idBase,bucketBase){
const src=entry.result,idDelta=(idBase||0)-(entry.idBase||0),bucketDelta=(bucketBase||0)-(entry.bucketBase||0);
const html=idDelta||bucketDelta?solverRewriteComboIds(src.html||'',n=>+n+idDelta,n=>+n+bucketDelta):src.html||'';
const comboMap={},buckets={};
for(const[id,value]of Object.entries(src.comboMap||{}))comboMap[+id+idDelta]={...value};
for(const[id,value]of Object.entries(src.buckets||{})){const m=/^sb(\d+)$/.exec(id);buckets[m?'sb'+(+m[1]+bucketDelta):id]={...value};}
return{...src,html,comboMap,buckets};
}
function solverResultCacheKey(render,options){return[DISPLAY_LANG,render.monId,render.bat,render.canRound2?1:0,render.userDeft,render.mapDeft,options.useStats?1:0,options.multiPlayer?1:0,options.blockFallback?1:0,options.metalGate?1:0,options.useStats?JSON.stringify(options.chars):'neutral',(render.monGroups||[]).map(g=>[g.hex,g.count||1,g.death||0,g.isMain?1:0].join(':')).join(',')].join('|');}
function getCachedSolverResult(key){
const entry=_solverResultCache.get(key);
if(entry)solverResultCachePut(key,entry);
return entry;
}
function setCachedSolverResult(key,result,idBase,bucketBase){
const entry={result,idBase:idBase||0,bucketBase:bucketBase||0};
if(result.verdictOnly||result.renderError||!result.needsBlockFallback&&solverResultVerdict(result)===null)return entry;
solverResultCachePut(key,entry);
return entry;
}
if(solveHooks)Object.assign(solveHooks,{solverResultCacheKey,getCachedSolverResult,setCachedSolverResult,rebaseSolverCachedResult});
const _fleeVerdict=new Map();
const _fleePending=new Map();
let _fleeProbeSeq=0;
function peekFleeVerdict(k){
if(_fleeVerdict.has(k))return _fleeVerdict.get(k);
const cached=_solverResultCache.get(k);
const state=!cached?null:cached.result.needsBlockFallback?'block-pending':solverResultVerdict(cached.result)==='limit'?'limit':null;
if(state)solverResultCachePut(k,cached);
return state;
}
function cacheFleeVerdictResult(task,opt,verdict,key){
if(verdict===true||verdict===false||verdict==='fallback')_fleeVerdict.set(key||solverResultCacheKey(task,opt),verdict);
return verdict;
}
function requestFleeVerdict(task,opt,k){
if(_fleeVerdict.has(k))return Promise.resolve(_fleeVerdict.get(k));
if(_fleePending.has(k))return _fleePending.get(k);
const solveGen=_siSolveGen,n=++_fleeProbeSeq;
const p=queueSolveTask(task,opt,900000+n*100,9000+n,'probe',k).then(m=>solveGen!==_siSolveGen?null:cacheFleeVerdictResult(task,opt,solverEncounterVerdict(m),k)).catch(()=>null).finally(()=>{if(_fleePending.get(k)===p)_fleePending.delete(k);});
_fleePending.set(k,p);
return p;
}
let atDetailKey=null;
if(solveHooks)detailSpeed={
fleePending:_fleePending,peek:peekFleeVerdict,remember:cacheFleeVerdictResult,
begin(){_siDtlGen++;},
reset(){atDetailKey=null;},
refresh(){if(atDetailKey!==null)updATDetail();},
keys(tasks,options){return tasks.map(task=>solverResultCacheKey(task,options));},
block(request,result){
setCachedSolverResult(solverResultCacheKey(request.render,request.options),result,request.idBase,request.bucketBase);
},
prepare(options){
const keys=new Set(),waiting=[];
return{
key(task){
const key=solverResultCacheKey(task,options);
keys.add(key);
return key;
},
add(task,key,bucket,row,base,label,pTag,plan){
if(task.metal&&solverMetalCompanionGated(task.monGroups,task.monId,options.chars,plan))return false;
waiting.push({task,key,bucket,row,base,label,pTag});
return true;
},
run(){
const active=Array.from(keys).sort(),signature=JSON.stringify(active);
if(signature!==atDetailKey){
atDetailKey=signature;
cancelAllSolveTasks('AT Detail inputs changed',active,'probe');
}
if(!waiting.length)return;
const gen=_siDtlGen;
Promise.all(waiting.map(p=>requestFleeVerdict(p.task,options,p.key))).then(verdicts=>{
if(gen!==_siDtlGen)return;
const changed=new Set();
waiting.forEach(({bucket,row,base,label,pTag},i)=>{
if(verdicts[i]!==false)return solverEncounterLabel(row,base,label,pTag,verdicts[i]);
bucket.flee.push({order:row.order,desc:row.fleeDesc});
row.fled=true;
changed.add(bucket);
});
for(const bucket of changed)solverKeep(bucket.mixes,row=>!row.fled);
});
dispatchSolveQueue();
}
};
}
};
function onUiReady(init){
if(document.readyState==='loading')window.addEventListener('DOMContentLoaded',init,{once:true});
else init();
}
