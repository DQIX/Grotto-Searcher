const RANKS={};
for(let i=0;i<MAP_RANK.length;i++){
const fqMin=MAP_RANK[i];
RANKS[hex2(fqMin)]={fqMin,fqMax:i+1<MAP_RANK.length?MAP_RANK[i+1]-1:248};
}
const LOCATION_FQ_BANDS=[
{fqMin:2,fqMax:50,locationMax:47},
{fqMin:51,fqMax:80,locationMax:131},
{fqMin:81,fqMax:248,locationMax:150}
];
const QUEST015="Quest 015";
const QUEST015_EXC={seed:0x0032,fq:0x02,loc:5,bqFill:2};
const isQuest015InFQRange=(seed,fqMin,fqMax)=>seed===QUEST015_EXC.seed&&QUEST015_EXC.fq>=fqMin&&QUEST015_EXC.fq<=fqMax;
function hasConditionValue(raw){return raw!=null&&String(raw).trim()!=="";}
function parseBaseQuality(raw){
if(!hasConditionValue(raw))return null;
const value=+String(raw).trim();
return Number.isInteger(value)&&value>=2&&value<=248?value:NaN;
}
function parseLocationCode(raw){
if(!hasConditionValue(raw))return null;
const text=String(raw).trim();
if(!/^[0-9A-Fa-f]{1,2}$/.test(text))return NaN;
const value=parseInt(text,16);
return value>=0x01&&value<=0x96?value:NaN;
}
function getLocationBQFilters(conds){
const location=parseLocationCode(conds&&conds.location);
const baseQ=parseBaseQuality(conds&&conds.bq);
return{location,baseQ,valid:!Number.isNaN(location)&&!Number.isNaN(baseQ)};
}
function locationFromR3(r3,finalQuality){
for(const band of LOCATION_FQ_BANDS)if(finalQuality<=band.fqMax)return r3%band.locationMax+1;
}
const BQ_MODULO=new Int32Array(256),BQ_TENTH=new Float64Array(256);
const BQ_FQ_LO=new Int32Array(256),BQ_FQ_HI=new Int32Array(256);
let BQ_D_FQ=248;
function calcFinalQuality(baseQ,r1){
const final=baseQ+Math.trunc(r1%BQ_MODULO[baseQ]-BQ_TENTH[baseQ]);
return final<2?2:final>248?248:final;
}
for(let b=2;b<=248;b++){
const m=Math.floor(b/10)*2+1;
BQ_MODULO[b]=m;
BQ_TENTH[b]=b/10;
const lo=calcFinalQuality(b,0);
BQ_FQ_LO[b]=lo;
BQ_FQ_HI[b]=calcFinalQuality(b,m-1);
if(b>=245&&lo<BQ_D_FQ)BQ_D_FQ=lo;
}
const bqScanRangeCache={};
function getBaseQScanRange(fqMin,fqMax){
const key=fqMin+':'+fqMax;
let r=bqScanRangeCache[key];
if(!r){
let lo=2,hi=248;
while(lo<=248&&BQ_FQ_HI[lo]<fqMin)lo++;
while(hi>=2&&BQ_FQ_LO[hi]>fqMax)hi--;
r=bqScanRangeCache[key]={lo,hi};
}
return r;
}
let bqCountFeasibility=null,bqFeasWork=null;
function advanceBqCountFeasibility(untilR1){
if(bqCountFeasibility)return true;
if(!bqFeasWork){
const keys=Object.keys(RANKS),acc={};
for(const k of keys)acc[k]={minTotal:Infinity,minGroup:Infinity,zero:false};
bqFeasWork={keys,acc,pre:new Int32Array(249),r1:0};
}
const w=bqFeasWork,pre=w.pre;
const cnt=(lo,hi)=>hi<lo?0:pre[hi]-pre[lo-1];
const end=untilR1<32768?untilR1:32768;
for(;w.r1<end;w.r1++){
pre.fill(0);
for(let bq=2;bq<=248;bq++)pre[calcFinalQuality(bq,w.r1)]++;
for(let q=1;q<pre.length;q++)pre[q]+=pre[q-1];
for(const k of w.keys){
const{fqMin,fqMax}=RANKS[k],tot=cnt(fqMin,fqMax);
const a=w.acc[k];
if(tot===0){a.zero=true;continue;}
if(tot<a.minTotal)a.minTotal=tot;
for(const band of LOCATION_FQ_BANDS){
const n=cnt(Math.max(fqMin,band.fqMin),Math.min(fqMax,band.fqMax));
if(n>0&&n<a.minGroup)a.minGroup=n;
}
}
}
if(w.r1<32768)return false;
bqCountFeasibility=w.acc;
bqFeasWork=null;
return true;
}
function getBqCountFeasibility(){
if(!bqCountFeasibility)advanceBqCountFeasibility(32768);
return bqCountFeasibility;
}
function formatRanges(nums){
if(nums.length===0)return C16;
const s=[...nums].sort((a,b)=>a-b),ranges=[];
for(let i=0,j;i<s.length;i=j){
for(j=i+1;j<s.length&&s[j]===s[j-1]+1;j++);
ranges.push(j-1>i?`${s[i]}-${s[j-1]}`:`${s[i]}`);
}
return ranges.join(',');
}
let SEED_TO_TIMERS_CACHE=null;
function getSeedTimers(seed){
if(!SEED_TO_TIMERS_CACHE){
SEED_TO_TIMERS_CACHE={};
for(let t=0;t<65536;t++){
const s=atFromRng(lcg(lcg(t)));
(SEED_TO_TIMERS_CACHE[s]||(SEED_TO_TIMERS_CACHE[s]=[])).push(t);
}
}
return SEED_TO_TIMERS_CACHE[seed]||[];
}
function forEachLocation(seed,fqMin,fqMax,addLoc){
let emptyTimers=0;
const timers=getSeedTimers(seed),scan=getBaseQScanRange(fqMin,fqMax);
for(const timer of timers){
const x1=lcg(timer),r1=atFromRng(x1),r3=atFromRng(lcg(lcg(x1)));
const locToBq={};
for(let baseQ=scan.lo;baseQ<=scan.hi;baseQ++){
const finalQ=calcFinalQuality(baseQ,r1);
if(finalQ<fqMin||finalQ>fqMax)continue;
const calcLoc=locationFromR3(r3,finalQ);
(locToBq[calcLoc]||(locToBq[calcLoc]=[])).push(baseQ);
}
let any=false;
for(const loc in locToBq){any=true;addLoc(timer,+loc,locToBq[loc]);}
if(!any)emptyTimers++;
}
if(isQuest015InFQRange(seed,fqMin,fqMax))addLoc(QUEST015,QUEST015_EXC.loc,[QUEST015_EXC.bqFill]);
return{timerCount:timers.length,emptyTimers};
}
function calcLocations(seed,rStr){
const{fqMin,fqMax}=RANKS[rStr]||{fqMin:2,fqMax:248};
const seenLocations={},outputOrder=[];
const addLoc=(timer,loc,bqs)=>{
let set=seenLocations[loc];
if(!set){
set=seenLocations[loc]=new Set();
outputOrder.push({timer,location:loc,minBq:bqs[0]});
}
for(const bq of bqs)set.add(bq);
};
const{timerCount,emptyTimers}=forEachLocation(seed,fqMin,fqMax,addLoc);
outputOrder.sort((a,b)=>{
if(a.timer===QUEST015)return 1;
if(b.timer===QUEST015)return-1;
return a.timer!==b.timer?a.timer-b.timer:a.minBq-b.minBq;
});
return{outputOrder,seenLocations,timerCount,emptyTimers};
}
let _cachedLocData=null,_cachedLocSeed=null,_cachedLocRankKey=null;
function resetLocationCache(){_cachedLocData=_cachedLocSeed=_cachedLocRankKey=null;}
function peekLocDataCached(seed,targetRankKey){
return _cachedLocData&&_cachedLocSeed===seed&&_cachedLocRankKey===targetRankKey?_cachedLocData:null;
}
function getLocDataCached(seed,targetRankKey){
if(seed>0x7FFF)return null;
if(!peekLocDataCached(seed,targetRankKey)){
_cachedLocData=calcLocations(seed,targetRankKey);
_cachedLocSeed=seed;
_cachedLocRankKey=targetRankKey;
}
return _cachedLocData;
}
function matchesLocationBQ(locData,locNum,targetLocNum,targetBqNum){
return(targetLocNum===null||locNum===targetLocNum)
&&(targetBqNum===null||locData.seenLocations[locNum].has(targetBqNum));
}
const rngMul=new Int32Array(302),rngAdd=new Int32Array(302);
const stepRng=advanceATRng;
let farSteps=0;
function readRngJump(steps,at){
rngAdd[at]=stepRng(0,steps);
rngMul[at]=stepRng(1,steps)-rngAdd[at];
}
for(let k=0;k<=300;k++)readRngJump(k,k);
advanceATRng=(seed,steps)=>{
if(!(steps>=0&&steps<=300)){
if(steps!==farSteps)readRngJump(farSteps=steps,301);
steps=301;
}
return(Math.imul(seed,rngMul[steps])+rngAdd[steps])>>>0;
};
function weightTable(pickAt,total){return Uint8Array.from({length:total},(_,at)=>pickAt(at));}
const totalWeight=(table,stride,start,end)=>{let n=0;for(let i=start;i<end;i+=stride)n+=table[i+1];return n;};
const environmentAt=weightTable(mapRoll.environment,totalWeight(TableA,4,0,TableA.length));
mapRoll.environment=at=>environmentAt[at%environmentAt.length];
const rankBounds=new Map(),readRankBounds=getRankBounds,readBoss=mapRoll.boss;
getRankBounds=rank=>{
const known=rankBounds.get(rank);
if(known)return known;
const bounds=readRankBounds(rank);
bounds.bosses=weightTable(at=>readBoss(bounds,at),totalWeight(TableE,2,(bounds.minBoss-1)*2,bounds.maxBoss*2));
rankBounds.set(rank,bounds);
return bounds;
};
mapRoll.boss=(rank,at)=>rank.bosses[at%rank.bosses.length];
const normalRoll={},hostRoll={};
function searchRoll(seed,offset){
const r=offset?hostRoll:normalRoll;
if(r.seed!==seed){
r.seed=seed;
mapRoll.land(seed,offset,r);
r.depth=r.last=null;
}
return r;
}
function rowsHit(t,lo,hi,v){
for(let i=0;i<t.length;i+=4)
if(t[i]<=hi&&t[i+1]>=lo&&v>=t[i+2]&&v<=t[i+3])return true;
return false;
}
function hex4(n,digits=4){return n.toString(16).toUpperCase().padStart(digits,'0');}
function dispName(eng){return DISPLAY_LANG!=='EN'?eng.mapNameJP:eng.mapName;}
function dispBoss(eng){return DISPLAY_LANG!=='EN'?eng.bossNameJP:eng.bossName;}
const rankInfoList=ranks=>ranks.map(rank=>({rank,rStr:hex2(rank)}));
function checkBasicConds(searchEngine,conds){
if(conds.prefix&&searchEngine.details[5]!=conds.prefix)return false;
if(conds.suffix&&searchEngine.details[6]!=conds.suffix)return false;
if(conds.locale&&searchEngine.MapLocale!=conds.locale)return false;
if(conds.lv&&searchEngine.details[4]!=conds.lv)return false;
if(conds.env&&searchEngine.details[3]!=conds.env)return false;
if(conds.monster&&searchEngine.details[2]!=conds.monster)return false;
if(conds.depth&&searchEngine.details[1]!=conds.depth)return false;
if(conds.boss&&searchEngine.details[0]!=conds.boss)return false;
return true;
}
function isCombinedElistMonsterSearch(conds){
return!!conds.onlyMon&&['2','3','4','PARTIAL_NONE'].includes(conds.elist);
}
function checkOnlyMonPossible(searchEngine,conds){
if(!conds.onlyMon)return true;
const baseMR=searchEngine.monsterRank,maxFloorMR=floorMRAt(baseMR,searchEngine.floorCount-1);
for(let fMR=baseMR;fMR<=maxFloorMR;fMR++)if(matchesOnlyMonFloor(searchEngine.details[3],fMR,conds.onlyMon))return true;
return false;
}
function allBqsD(bqs){
for(const bq of bqs)if(bq<245)return false;
return true;
}
function checkLocationBQ(seed,conds,searchFilterLoc,rStr){
const{bqCount,locFilters:filters}=conds,{location,baseQ}=filters;
if(location===null&&baseQ===null&&!searchFilterLoc&&!bqCount)return true;
const locData=getLocDataCached(seed,rStr);
if(!locData)return false;
const noLoc=locData.outputOrder.length===0;
if(bqCount==="0")return noLoc&&locData.timerCount>0;
if(noLoc&&searchFilterLoc)return false;
if(bqCount==="0p"){if(!locData.emptyTimers)return false;}
else if(noLoc)return false;
if(location!==null||baseQ!==null){
const order=locData.outputOrder;
let i=0;
while(i<order.length&&!matchesLocationBQ(locData,order[i].location,location,baseQ))i++;
if(i===order.length)return false;
filters.data=locData;
filters.firstMatch=i;
}
const sets=locData.seenLocations;
switch(bqCount){
case"1":{
const first=locData.outputOrder[0].minBq;
for(const loc in sets)if(sets[loc].size!==1||!sets[loc].has(first))return false;
return true;
}
case"D":for(const loc in sets)if(!allBqsD(sets[loc]))return false;return true;
case"Dp":for(const loc in sets)if(allBqsD(sets[loc]))return true;return false;
case"1p":for(const loc in sets)if(sets[loc].size===1)return true;return false;
}
return true;
}
function checkUltimateCondsMatch(engine,seed,rStr,conds,searchFilterLoc){
resetLocationCache();
return checkBasicConds(engine,conds)&&checkLocationBQ(seed,conds,searchFilterLoc,rStr);
}
const tagGap='<span class="tag-gap"> </span>';
function makeDBadge(dValue){
return dValue>0?`${tagGap}<span class="flag-d">${dValue}</span>`:'';
}
function getElistMonsterBadge(envType,floorMR,targetCount){
const names=[];
for(const[id,at]of getSpawnList(envType,floorMR)){
if(at===undefined)continue;
names.push(getMonsterDisplayName(id));
if(names.length===targetCount)break;
}
return`<br><span style="display:inline-block;color:#aaa;font-size:11px;">${names.join(' + ')}</span>`;
}
function evalElistFloorHit(searchEngine,f,info,elistCond,onlyMon,isCombinedSearch){
const{kind,count}=classifyElistState(info.state);
const targetCount=kind==='reduced'?count:0;
const isElistHit=targetCount>0&&elistCond===String(targetCount)
||elistCond==='PARTIAL_NONE'&&kind==='partial'
||elistCond==='ONLY'&&kind==='only'
||elistCond==='NONE'&&kind==='none'
||elistCond==='SIZE_15'&&searchEngine.di[f][2]===15;
info.floor=f+1;
info.targetCount=targetCount;
info.isElistHit=isElistHit;
info.onlyHit=!!onlyMon&&(isCombinedSearch?isElistHit:kind==='only')&&matchesOnlyMonFloor(searchEngine.details[3],info.floorMR,onlyMon);
return info;
}
function noteElistHit(result,info,envType){
const{floor,floorMR,targetCount,isElistHit}=info;
const monBadge=targetCount&&isElistHit?getElistMonsterBadge(envType,floorMR,targetCount):'';
result.specialHitDetails.push(`B${floor}F: ${info.state}${makeDBadge(info.dValue)}${monBadge}`);
if(result.jumpToFloor===-1)result.jumpToFloor=floor-1;
if(info.dValue>0)result.hasMatchedD=true;
}
const floorPlan=(()=>{
const walk=new Int32Array(18),marks=new Int32Array(18),reached=new Int32Array(18);
const pack=(a,b)=>Math.imul(a&0x01010101|(b&0x01010101)<<4,0x01020408)>>>24;
function readRows(cells,n,stairs){
const inner=(1<<(n-1))-2;
let y=1;
for(let i=4;y<n-1;y++,i+=4){
const a=cells[i],b=cells[i+1],c=cells[i+2],e=cells[i+3];
walk[y]=(pack(~a|a>>2,~b|b>>2)|pack(~c|c>>2,~e|e>>2)<<8)&inner;
if(stairs)marks[y]=(a|b|c|e)&0x04040404?pack(a>>2,b>>2)|pack(c>>2,e>>2)<<8:0;
}
for(;y<16;y++){walk[y]=0;if(stairs)marks[y]=0;}
}
function flood(rows,x,y,out){
out.fill(0);
out[y]=spread(1<<x,rows[y]);
for(let again=true;again;){
again=false;
for(let r=1;r<15;r++)if(grow(rows,r,out))again=true;
if(!again)break;
again=false;
for(let r=14;r>0;r--)if(grow(rows,r,out))again=true;
}
}
function grow(rows,y,out){
const old=out[y],seen=old|((out[y-1]|out[y+1])&rows[y]);
if(seen===old)return false;
out[y]=spread(seen,rows[y]);
return true;
}
function spread(v,row){
v|=(row^(row+(v&row)))&row;
let p=row;
v|=p&(v>>1);p&=p>>1;v|=p&(v>>2);p&=p>>2;v|=p&(v>>4);p&=p>>4;v|=p&(v>>8);
return v;
}
function count16(v){v-=(v>>1)&0x5555;v=(v&0x3333)+((v>>2)&0x3333);v=(v+(v>>4))&0x0F0F;return(v+(v>>8))&31;}
let tiles=0,pairs=0;
function countTiles(rows,n=16){
tiles=pairs=0;
for(let y=1,above=0;y<n-1;y++){const v=rows[y];if(v)tiles+=count16(v);pairs+=count16(v&(v<<1))+count16(v&above);above=v;}
plan.tiles=tiles;plan.pairs=pairs;return plan;
}
function uncovered(y,n){
for(;y<n-1;y++){
const v=walk[y];
if(marks[y]&~(v|v<<1|v>>1|walk[y-1]|walk[y+1]))break;
}
return y;
}
let first=1;
function afterErode(d,eng,floor){
const n=d[2],terrainOnly=this.terrainOnly;
readRows(eng.cells[floor],n);
first=1;
marks.fill(0);
for(let i=0,a=472;i<d[23];i++,a+=20){
const m=(2<<d[a+2])-(1<<d[a]);
for(let y=d[a+1];y<=d[a+3];y++)marks[y]|=m;
}
if(terrainOnly){
let y=1;
while(y<n-1&&!(marks[y]&~walk[y]))y++;
if(y===n-1)return false;
if(!d[1]){
first=uncovered(y,n);
if(first===n-1)return false;
}
}else{
let cols=0,rows=0,legs=0;
for(let i=0,p=216;i<d[22];i++,p+=16){
const h=d[p+12]===1,c=d[p+(h?1:0)];
const a=eng._readI32(floor,eng._readI32(floor,p+4)+8),b=472+i*20+20;
if(h){
rows|=1<<c;
legs+=(c-d[a+3]-1)*(d[a+18]?2:1)+(d[b+1]-c-1)*(d[b+14]?2:1);
}else{
cols|=1<<c;
legs+=(c-d[a+2]-1)*(d[a+10]?2:1)+(d[b]-c-1)*(d[b+6]?2:1);
}
}
const inner=(1<<(n-1))-2;
for(let y=1;y<n-1;y++)reached[y]=(rows>>y)&1?inner:(marks[y]|walk[y]|cols)&inner;
countTiles(reached,n);
return couldBeSpecial(tiles+legs,pairs+4*legs);
}
return true;
}
function afterCorridor(d,eng,floor){
const n=d[2];
readRows(eng.cells[floor],n);
if(this.terrainOnly&&uncovered(first,n)===n-1){
if(!d[1])return false;
flood(walk,d[476],d[477],reached);
let y=1;
for(;y<n-1&&walk[y]===reached[y];y++);
if(y===n-1)return false;
}
if(!this.terrainOnly){
for(let y=1;y<n-1;y++)marks[y]|=walk[y];
countTiles(marks,n);
if(!couldBeSpecial(tiles,pairs))return false;
}
return true;
}
const terrain={terrainOnly:true,afterErode,afterCorridor},special={terrainOnly:false,afterErode,afterCorridor};
const plan={walk,marks,readRows,count16,countTiles,couldBeSpecial,flood,terrain,special};
return plan;
})();
class SearchGrotto extends GrottoDetail{
constructor(){
super();
this.cells=this.di.map(d=>new Int32Array(d.buffer,d.byteOffset+792,64));
this.layouts={keys:[],pool:[],reject:[]};
this.floorSlot=null;
this.screen=null;
this.rejected=false;
}
rollMap(){
const seed=this.MapSeed,offset=this.multibugOffset===1?1:0,r=searchRoll(seed,offset);
if(r.depth===null)mapRoll.size(seed,offset,r);
if(r.last===null)mapRoll.names(seed,offset,r);
return r;
}
calculateMap(){
if(this.floorSlot)this.floorSlot.fill(null);
super.calculateMap();
}
generateFloorLayout(floor,index1,screen,u,n){
const d=this.di[floor];
if(this.floorSlot)this.floorSlot[floor]=null;
if(u!==undefined){this.MapSeed=u-index1;d[2]=d[3]=n;}
if(d[21]){d[1]=0;d.fill(0,4,792);}
this.screen=screen;
this.rejected=false;
return super.generateFloorLayout(floor,index1);
}
generateRooms(floor,index1){
super.generateRooms(floor,index1);
if(this.screen)this.rejected=!this.screen.afterErode(this.di[floor],this,floor);
}
generateCorridors(floor){
if(this.rejected)return;
super.generateCorridors(floor);
if(this.screen)this.rejected=!this.screen.afterCorridor(this.di[floor],this,floor);
}
routineJ(floor){return this.rejected?null:super.routineJ(floor);}
createFloor(floor,screen){
const index1=floor+1,{keys,pool,reject}=this.layouts;
const slots=this.floorSlot||(this.floorSlot=new Array(16).fill(null));
const d=this.di[floor];
const key=((this.MapSeed+index1)>>>0)*8+d[2]-10;
const pos=key%128;
const cls=floorChestClass(index1);
let layout;
let slot;
if(keys[pos]===key){
layout=pool[pos];
slot=layout.derived[cls];
d.set(slot?layout.placed[cls]:layout.bytes);
d[0]=index1;
if(cls?!slot:index1===this.details[1])this.seed=layout.seed;
}else{
if(screen&&keys[pos]===-key-1&&reject[pos]===screen)return false;
const overflow=this.generateFloorLayout(floor,index1,screen);
if(overflow===null){
keys[pos]=-key-1;
reject[pos]=screen;
return false;
}
layout=pool[pos];
if(!layout){
const buffer=new Uint8Array(4008);
const bytes=buffer.subarray(0,1336);
const placed=[bytes,buffer.subarray(1336,2672),buffer.subarray(2672)];
layout=pool[pos]={bytes,placed,seed:0,overflow:false,derived:[null,null,null]};
}
layout.bytes.set(d);
layout.seed=this.seed;
layout.overflow=overflow;
layout.derived.fill(null);
keys[pos]=key;
}
this.isStairOverflow[floor]=layout.overflow;
if(slot){slots[floor]=slot;return;}
if(cls){
this.routineK(floor,cls);
layout.placed[cls].set(d);
}
slots[floor]=layout.derived[cls]={};
}
}
function needFloor(eng,f,screen){
if(eng.floorSlot&&eng.floorSlot[f])return true;
return eng.createFloor(f,screen&&eng.floorScreen)!==false;
}
function canFloorMatch(eng,f,elistCond,onlyMon){
const env=eng.details[3],floorMR=floorMRAt(eng.details[2],f);
if(onlyMon&&!matchesOnlyMonFloor(env,floorMR,onlyMon))return false;
if(elistCond==='SIZE_15')return eng.getFloorWidth(f)===15;
return elistCond!=='4'||getSpawnList(env,floorMR).length===8;
}
function canFloorBeSpecial(eng,f,job){
const memo=job.seedFloors||(job.seedFloors={seed:-1,able:[]});
if(memo.seed!==eng.MapSeed){
memo.seed=eng.MapSeed;
memo.able.length=0;
}
if(memo.able[f]===undefined){
if(!needFloor(eng,f,true))return memo.able[f]=false;
const{A,B,D}=elistTileStats(eng,f);
memo.able[f]=canElistBeSpecial(A,B,D);
}
return memo.able[f];
}
function checkElistAndD(searchEngine,conds,searchOnlyWithD,lazy=false,job){
const result={match:true,specialHitDetails:[],jumpToFloor:-1,hasMatchedD:false,floors:null};
const elist=conds.elist,multi=elist==='MULTI_SPECIAL';
if(!(elist||conds.onlyMon||searchOnlyWithD))return result;
result.floors=[];
const isCombinedSearch=isCombinedElistMonsterSearch(conds);
let hasAnyD=false;
let elistMatched=!elist,onlyMatched=!conds.onlyMon;
const specials=multi?[]:null;
const envType=searchEngine.details[3];
for(let f=0;f<searchEngine.floorCount;f++){
if(lazy){
if(searchEngine.getFloorWidth(f)<14||!canFloorMatch(searchEngine,f,elist,conds.onlyMon))continue;
if(!canFloorBeSpecial(searchEngine,f,job))continue;
needFloor(searchEngine,f);
}
const info=getFloorElistInfo(searchEngine,f);
if(!info.state)continue;
if(info.dValue>0)hasAnyD=true;
const{isElistHit,onlyHit}=evalElistFloorHit(searchEngine,f,info,elist,conds.onlyMon,isCombinedSearch);
const isHit=isCombinedSearch?onlyHit:multi||isElistHit||onlyHit;
if((isHit||!elist&&!conds.onlyMon)&&(!searchOnlyWithD||info.dValue>0))result.floors.push(info);
if(!isHit||searchOnlyWithD&&!multi&&!info.dValue)continue;
if(multi)specials.push(info);
if(isElistHit&&!elistMatched||onlyHit&&!onlyMatched)noteElistHit(result,info,envType);
else if(!multi&&info.dValue>0)result.hasMatchedD=true;
if(isElistHit)elistMatched=true;
if(onlyHit)onlyMatched=true;
}
if(multi){
elistMatched=specials.length>=2;
if(elistMatched)for(const s of specials)if(s.floor-1!==result.jumpToFloor)noteElistHit(result,s,envType);
}
if((searchOnlyWithD&&!hasAnyD)||!elistMatched||!onlyMatched)result.match=false;
return result;
}
const ANOM_RULE={
__proto__:null,
tkb:{i18n:'TKB1_1'},
chamber:{i18n:'TKB2_1',iso:true},
multi_chamber:{i18n:'TKB2_2',iso:true},
multi_region:{i18n:'TKB2_3',iso:true},
tkb_chamber:{i18n:'TKB1_2',iso:true},
nochest:{i18n:'TKB1_3'},
stair:{i18n:'TKB3_0'},
ghost:{i18n:'TKB3_1'},
softlock:{i18n:'TKB3_2'}
};
const ghostLineHtml=(f,at)=>`<span class="an-ghost" data-f="${f}">B${f+1}F ${TKB3_1}: ${at}</span>`;
function checkAnomalies(searchEngine,conds,floors=searchEngine,job,lazy){
const result={match:true,anomalyDetails:[],jumpToFloor:-1};
const key=conds.anomaly;
if(key==="")return result;
const depth=searchEngine.floorCount,seed=searchEngine.MapSeed,skipIso=!ANOM_RULE[key].iso;
const memo=job.anomalyFloors||(job.anomalyFloors={seed:-1,ends:[],tags:[],ghost:[],gs:[]});
const det=memo.tags;
if(memo.seed!==seed){
memo.seed=seed;
memo.depth=det.length=memo.ghost.length=0;
memo.jump=memo.firstChamber=-1;
}
const mark=(k,f)=>{if(k===key&&memo.jump===-1){memo.jump=f;memo.at=memo.depth;}};
while(memo.depth<depth){
const f=memo.depth++;
memo.ends[f]=det.length;
if(key==='softlock'||key==='ghost'){
const ghost=key==='ghost',gs=memo.gs;
let hit;
if(lazy&&(ghost||floors===searchEngine)&&!(searchEngine.floorSlot&&searchEngine.floorSlot[f])){
const cache=memo.stairs||(memo.stairs={seed:new Float64Array(112),hit:[],engine:new SearchGrotto()});
const u=seed+f+1,n=searchEngine.getFloorWidth(f),i=(u&15)*7+n-10;
if(cache.seed[i]!==u){
const overflow=cache.engine.generateFloorLayout(0,1,null,u,n);
cache.hit[i]=ghost?scanGhostStairs(cache.engine,0,gs)&&gs.join(', '):overflow;
cache.seed[i]=u;
}
hit=cache.hit[i];
}else hit=ghost?scanGhostStairs(searchEngine,f,gs)&&gs.join(', '):floors.isStairOverflow[f];
if(hit){
if(ghost){
if(!job.bySeed||job.processor!=='ultimate')det.push(ghostLineHtml(f,hit));
memo.ghost.push([f,hit]);
}else det.push(`<span class="an-lock">B${f+1}F ${TKB3_2}</span>`);
mark(key,f);
}
continue;
}
if(lazy&&!needFloor(searchEngine,f,true))continue;
const fl=`B${f+1}F `;
const anom=getFloorAnomalies(searchEngine,f,skipIso);
if(anom.hasInaccessibleStair){
det.push(`<span class="an-stair">${fl}${TKB3_0}</span>`);
mark('stair',f);
}
if(anom.hasInaccessibleChest){
if(searchEngine.di[f][8]===1){
det.push(`<span class="an-empty">${fl}${TKB1_3}</span>`);
mark('nochest',f);
}else{
det.push(`<span class="an-chest">${fl}${TKB1_1}</span>`);
}
mark('tkb',f);
}
if(anom.isolatedRegions.length){
if(memo.firstChamber===-1)memo.firstChamber=f;
else mark('multi_chamber',memo.firstChamber);
if(anom.isolatedRegions.length>=2)mark('multi_region',f);
const countBadges=anom.isolatedRegions.map(size=>`<span class="k12">${size}</span>`).join('');
det.push(`<span class="an-chamber">${fl}${TKB2_1}${tagGap}${countBadges}</span>`);
mark('chamber',f);
if(key==='tkb_chamber'&&anom.hasInaccessibleChest&&hasChestInChamber(searchEngine,f))mark(key,f);
}
}
result.match=memo.jump!==-1&&memo.at<=depth;
if(result.match){
result.jumpToFloor=memo.jump;
if(det.length)result.anomalyDetails=det.slice(0,depth===memo.depth?det.length:memo.ends[depth]);
if(key==='ghost'){
let n=memo.ghost.length;
while(n&&memo.ghost[n-1][0]>=depth)n--;
result.ghost=memo.ghost.slice(0,n);
}
}
return result;
}
function rankCanDropInMRRange(r,numMin,numMax=numMin){
for(let num=numMin;num<=numMax;num++){
if(r>=TableF[chestRankRow(num)]&&r<=TableF[chestRankRow(num)+1])return true;
}
return false;
}
function getRankSMRInfo(rank,c){
const outside=(v,lo,hi)=>v<lo||v>hi;
if(hasConditionValue(c.bq)){
const bq=parseBaseQuality(c.bq),rankInfo=RANKS[hex2(rank)];
if(BQ_FQ_HI[bq]<rankInfo.fqMin||BQ_FQ_LO[bq]>rankInfo.fqMax)return null;
}
const{minSMR,maxSMR,floorLo,floorHi,minBoss,maxBoss}=getRankBounds(+rank);
if(c.monster&&outside(parseInt(c.monster),minSMR,maxSMR))return null;
if(c.depth&&outside(parseInt(c.depth),floorLo,floorHi))return null;
if(c.depth2&&parseInt(c.depth2)>floorHi)return null;
if(c.boss&&outside(parseInt(c.boss),minBoss,maxBoss))return null;
if(c.lv){
const bound=(b,f,m,delta)=>mapLevel(c.boss?parseInt(c.boss):b,c.depth?parseInt(c.depth):f,c.monster?parseInt(c.monster):m,delta);
const lvLo=bound(minBoss,floorLo,minSMR,-5);
const lvHi=bound(maxBoss,floorHi,maxSMR,5);
if(outside(parseInt(c.lv),lvLo,lvHi))return null;
}
return{minSMR,maxSMR,maxFloorCount:c.depth?parseInt(c.depth):floorHi,minBoss,maxBoss};
}
function isBqCountRankPossible(rank,mode){
const key=hex2(rank),info=RANKS[key];
if(mode==='D'||mode==='Dp')return info.fqMax>=BQ_D_FQ;
if(mode==='1p'&&isQuest015InFQRange(QUEST015_EXC.seed,info.fqMin,info.fqMax))return true;
const f=getBqCountFeasibility()[key];
if(mode==='0'||mode==='0p')return f.zero;
return(mode==='1'?f.minTotal:f.minGroup)===1;
}
function filterMapRanksBySMRAndChest(info,chestGroups){
return chestGroups.every(({ranks,offset})=>{
let minFloor=0,maxFloor=info.maxFloorCount-1;
if(offset!=null){
minFloor=maxFloor=offset*4;
if(info.maxFloorCount<=minFloor)return false;
}
const minNum=floorMRAt(info.minSMR,minFloor),maxNum=floorMRAt(info.maxSMR,maxFloor);
return ranks.some(r=>rankCanDropInMRRange(r,minNum,maxNum));
});
}
function sharedRankFilter(ranksToSearch,conds,isBugSearch=false,chestGroups){
if(conds.bqCount)ranksToSearch=ranksToSearch.filter(rank=>isBqCountRankPossible(rank,conds.bqCount));
if(!chestGroups&&!conds.onlyMon&&!conds.monster&&!hasConditionValue(conds.bq)&&!conds.hasBoxCond&&!conds.prefix&&!conds.suffix&&!conds.lv&&!conds.depth&&!conds.depth2&&!conds.boss)return ranksToSearch;
return ranksToSearch.filter(rank=>{
const info=getRankSMRInfo(rank,conds);
if(!info)return false;
const{minSMR,maxSMR,maxFloorCount,minBoss,maxBoss}=info;
if(conds.prefix&&!rowsHit(TableH,minSMR,maxSMR,parseInt(conds.prefix)))return false;
if(conds.suffix&&!rowsHit(TableI,minBoss,maxBoss,parseInt(conds.suffix)))return false;
if(chestGroups&&!filterMapRanksBySMRAndChest(info,chestGroups))return false;
const maxFloor=isBugSearch?15:maxFloorCount-1;
if(conds.hasBoxCond){
const maxPossibleNum=floorMRAt(maxSMR,maxFloor);
for(let r=10;r>=1;r--)if(conds.reqBox[r]>0&&!rankCanDropInMRRange(r,minSMR,maxPossibleNum))return false;
}
if(!conds.onlyMon)return true;
const targetEnv=conds.env?parseInt(conds.env):0;
const smrStart=conds.monster?parseInt(conds.monster):minSMR,smrEnd=conds.monster?smrStart:maxSMR;
const maxFloorMR=floorMRAt(smrEnd,maxFloor);
for(let env=1;env<=5;env++){
if(targetEnv&&env!==targetEnv)continue;
for(let fMR=smrStart;fMR<=maxFloorMR;fMR++)
if(matchesOnlyMonFloor(env,fMR,conds.onlyMon))return true;
}
return false;
});
}
function getDispItem(enName){let trans=i18nDict['I_'+enName];return trans?String(trans).split('(')[0]:enName;}
const ITEMS_MILLIONAIRE=["Hero spear","Pruning knife","Wyrmwand","Wizardly whip","Beast claws","Attribeauty","Heavy hatchet","Megaton hammer","Pentarang","Metal slime sword","Metal slime spear"];
const ITEMS_MILLIONAIRE_BOX3=ITEMS_MILLIONAIRE.slice(0,7);
const ITEMS_S_WEAPONS=["Stardust sword","Poker","Deft dagger","Bright staff","Gringham whip","Knockout rod","Dragonlord claws","Critical fan","Bad axe","Groundbreaker","Meteorang","Angel's bow"];
const ITEMS_METAL_SLIME=["Metal slime sword","Metal slime spear","Metal slime shield","Metal slime armour","Metal slime helm","Metal slime gauntlets","Metal slime sollerets"];
const ITEM_GROUPS=new Map([['Millionaire',ITEMS_MILLIONAIRE],['S weapon',ITEMS_S_WEAPONS],['Metasla',ITEMS_METAL_SLIME]]);
function expandItemGroup(v){return ITEM_GROUPS.get(v)||[v];}
function getChestRanksForItems(itemNames){
const ranks=[],want=new Set(itemNames);
for(let r=1;r<=10;r++){
for(let i=TableO[r-1];i<TableO[r];i++)if(want.has(TableR[TableQ[i]][0])){ranks.push(r);break;}
}
return ranks;
}
function calcDeftness(at){
const raw=Math.ceil(at/32768*100-2)*20;
return raw<=0?0:raw>999?1000:raw;
}
function formatDeftness(at,deft=calcDeftness(at)){
const color=deft>=1000?'#f44':deft<=1?'#888':'#39C5BB';
const label=deft>=1000?'1000':deft<=0?'1':deft.toString();
return{deft,color,label};
}
function siFormatAT(val){
if(val<-2)return'⊖';
if(val>970)return'⊕';
return val;
}
const atPopIndex=n=>35+29*n;
function battleATContext(N,mapDeft,userDeft){
const canRound2=userDeft>=mapDeft,first=N+(canRound2?3:4);
return{canRound2,firstUnused:[first,first+1,first+2]};
}
function getATPair(seed,N){
const s=advanceATRng(seed,N);
return{atN:atFromRng(s),atN1:atFromRng(lcg(s))};
}
function dropATThreshold(inverseRate){return inverseRate>0?Math.floor(32768/inverseRate):-1;}
function thiefATThreshold(inverseRate,level){if(!(inverseRate>0)||!(level>0))return-1;return Math.floor(32767/Math.floor(inverseRate*100/level))+1;}
function forEachDrop(visit){
const names=item=>typeof item==='number'?TableR[item]:item;
for(const[env,floors]of Object.entries(SPAWN_DB))for(const[mr,list]of Object.entries(floors))for(const[id,atmin,atmax]of list){
if(atmax===undefined)continue;
const[normItem,normRate,rareItem,rareRate]=MONSTER_DB[id].d,place={env,mr,id,atmin,atmax};
visit(place,names(rareItem),false,rareRate,rareRate);
visit(place,names(normItem),true,normRate,rareRate);
}
}
function getDropItems(){
const items=new Map();
forEachDrop((place,[en,jp])=>items.set(en,T(en,jp)));
return items;
}
function getDropGroups(item,normal,isWanted=()=>true){
const groups=new Map();
forEachDrop((place,[en],isNormal,rate,rareRate)=>{
if(en!==item||normal!==undefined&&normal!==isNormal||!isWanted(place))return;
const key=normal===undefined?'':rate+'/'+rareRate;
if(!groups.has(key))groups.set(key,{rate:key?rate:0,threshold:dropATThreshold(rate),rareThreshold:dropATThreshold(rareRate),places:[]});
groups.get(key).places.push({...place,rate});
});
return[...groups.values()];
}
const dropPlacesAt=(drop,at)=>drop.places.filter(p=>at>=p.atmin&&at<=p.atmax);
function LocaHtmlFromData(locData,conds){
if(!locData||locData.outputOrder.length===0)return"";
const{location,baseQ,data,firstMatch}=conds.locFilters;
const matchedLocs=[];
const start=data===locData?firstMatch:-1;
for(let i=Math.max(0,start);i<locData.outputOrder.length;i++){
const loc=locData.outputOrder[i].location;
if(i===start||location===null&&baseQ===null||matchesLocationBQ(locData,loc,location,baseQ)){
matchedLocs.push(hex2(loc));
if(location!==null)break;
}
}
return`<span class="loc-tag">${matchedLocs.join(' / ')}</span>`;
}
function matchReqBoxes(counts,reqBox){
const boxStr=[];
for(let r=10;r>=1;r--){
if(reqBox[r]>0){
if(counts[r-1]!==reqBox[r])return null;
boxStr.push(`${CHEST_RANK[r]}${reqBox[r]}`);
}
}
return boxStr.join(' ');
}
function ChestHtml(engine,conds){
if(!conds.hasBoxCond)return"";
const boxText=matchReqBoxes(engine.details2,conds.reqBox);
return boxText===null?null:`<span class="chest-req">${boxText}</span>`;
}
const fmtStep=v=>(typeof v==='number'&&v%1===0)?''+v:v.toFixed(1);
const fmtStepD=v=>v==null?'—':fmtStep(v);
const minAstar=arr=>{const m=Math.min(...arr.map(v=>v==null?Infinity:v));return m===Infinity?null:m;};
const specialTagHtml=s=>`<span class="sp-tag">${s}</span>`;
const seedTagHtml=(seed,size)=>`<span style="color:#ffd700;font-weight:bold${size?`;font-size:${size}px;`:''}">${hex4(seed)}</span>`;
const rankTagHtml=rStr=>`<span class="c888">(Rank ${rStr})</span>`;
const matchTagsHtml=({specialHitDetails},{anomalyDetails})=>
(specialHitDetails.length>0?`<div>${specialHitDetails.map(specialTagHtml).join('<br>')}</div>`:'')
+(anomalyDetails.length>0?`<div class="an-list">${anomalyDetails.join('')}</div>`:'');
function buildSeedCardHtml({searchEngine,seed,rStr,conds,match,astar='',mid='',item='',tail=''}){
const{boxHtml,elistResult,anomResult}=match;
const locHtml=LocaHtmlFromData(getLocDataCached(seed,rStr),conds);
return`${seedTagHtml(seed)}${rankTagHtml(rStr)}${astar}<br>
<span style="color:#0ff;font-size:11px">${dispName(searchEngine)}</span>${locHtml}${mid}
${boxHtml&&`<div>${boxHtml}</div>`}${item&&`<div>${item}</div>`}${matchTagsHtml(elistResult,anomResult)}${tail}`;
}
const matchJumpFloor=(elistResult,anomResult)=>elistResult.jumpToFloor!==-1?elistResult.jumpToFloor:anomResult.jumpToFloor;
function buildAtOffsetsHtml(foundOffsets){
return foundOffsets.map(o=>`<span class="at-offset">AT +${o.start} <span class="c888">[${o.valsHtml}]</span></span>`).join('<br>');
}
function alignRows(rows,n){
const even=rows.length<2||new Set(rows.map(row=>row.slice(0,n).join('').replace(/\d/g,'0'))).size<2;
return even?[rows.map(row=>row.join('')).join('\n')]:[0,1,2].map(i=>rows.map(row=>row[i]).join('\n'));
}
const columnsHtml=columns=>columns.map(text=>`<span>${text}</span>`).join('');
const columnLines=columns=>columns.map(text=>text.split('\n')).reduce((left,right)=>left.map((text,i)=>text+right[i]));
function battleAtColumns(context,starts){
return alignRows(starts.map(start=>{
const{d1,d2,d4}=battleATBudgets(context,start);
return[siFormatAT(d1)+' / ',siFormatAT(d2)+' / ',siFormatAT(d4)];
}),3);
}
function buildBattleAtDiffsHtml(foundOffsets,context){
const starts=foundOffsets.map(o=>o.start);
return`<span style="color:#fa0;margin-left:12px;font-size:11px;white-space:nowrap;">${H06} <span class="at-battles" data-targets="${starts}">${columnsHtml(battleAtColumns(context,starts))}</span></span>`;
}
function buildAtInfoCardHtml(seed,N,atinfo,job){
const{atN,atN1,deft,offsets,frame,drop}=atinfo,{patternName,probText,drops}=job.params;
const diffsHtml=offsets?buildBattleAtDiffsHtml(offsets,frame):'';
const patHtml=offsets?buildAtPatternBoxHtml(patternName,drop?`${probText} 1/${drop.rate}`:probText,buildAtOffsetsHtml(offsets)):'';
const{color:deftColor,label:deftLabel}=formatDeftness(atN1,deft);
const card=`<div class="at-m-card" data-seed="${seed}" style="margin-top:4px;padding:5px 8px;background:#0a1a1a;border:1px solid #055;border-radius:3px;">
<span style="color:#4c4;font-size:11px;"><span class="at-m-atn-label">AT[${N}]: </span><span class="at-m-atval">${atN}</span></span>
<strong class="at-dynamic-mon" data-at="${atN}"${drop?` data-drop="${drops.indexOf(drop)}"`:''} style="color:#f8f;margin-left:8px;font-size:11px;text-shadow:0 0 2px rgba(255,136,255,0.5);"><span></span></strong>
<br><span class="at-m-deft" style="color:${deftColor};display:inline-block;font-size:11px;">${G18} ${deftLabel}</span>${diffsHtml}</div>`;
return job.kind==='atPattern'?patHtml+'\n'+card:card+patHtml;
}
function buildAtPatternBoxHtml(patternName,probText,offsetsHtml){return`<div style="margin-top:4px;padding:4px 8px;background:#111;border:1px solid #333;border-radius:4px;"><span style="color:#fa0;font-size:11px;font-weight:bold;">${patternName} (${probText})</span><br>${offsetsHtml}</div>`;}
const SI_PATTERN_INDICES=Object.fromEntries(AT_O.map(([k,,p])=>[k,p]));
function rollDropSlot(nextAT,rareThreshold,normalThreshold){
const rareVal=nextAT(),rareHit=rareVal<=rareThreshold;
const normalVal=rareHit?null:nextAT();
return{rareVal,rareHit,normalVal,normalHit:normalVal!==null&&normalVal<=normalThreshold};
}
function forEachDropSlot(gSize,tLevels,visit){
for(let bk=0;bk<=4;bk++){
if(bk&&!(tLevels[bk-1]>0))continue;
for(let m=0;m<gSize;m++)visit(m,bk);
}
}
function dropRarities(hexes){
const mds=hexes.map(hx=>MONSTER_DB[hx]);
return{rare:mds.map(md=>md?md.d[3]:256),norm:mds.map(md=>md?md.d[1]:128)};
}
function buildDropSlots(gSize,rRarity,nRarity,tLevels){
const rate=(rates,i)=>Array.isArray(rates)?(rates[i]!==undefined?rates[i]:rates[0]):rates;
const threshold=(rates,m,bk)=>bk?thiefATThreshold(rate(rates,m),tLevels[bk-1]):dropATThreshold(rate(rates,m));
const slots=[];
forEachDropSlot(gSize,tLevels,(m,bk)=>{
slots.push({gIdx:m,bk,rareThreshold:threshold(rRarity,m,bk),normalThreshold:threshold(nRarity,m,bk)});
});
return slots;
}
function simulateDropSlots(startRng,slots,recordSeq,filter){
let rng=startRng>>>0,rngCount=0;
const seq=[],rareHits=[],normHits=[];
const draws=filter?filter.draws:recordSeq?[]:null;
const nextAT=()=>{rng=lcg(rng);rngCount++;return atFromRng(rng);};
for(let i=0;i<slots.length;i++){
const first=rngCount+1,slot=slots[i];
const draw=rollDropSlot(nextAT,slot.rareThreshold,slot.normalThreshold);
if(!i&&filter&&!(filter.normal?draw.normalHit:draw.rareHit))return null;
if(draw.rareHit)rareHits.push(first);
if(draw.normalHit)normHits.push(first+1);
if(draws)draws[i]=draw;
}
if(filter&&!siMatchesPattern(filter.normal?normHits:rareHits,filter.patterns))return null;
if(recordSeq)for(let i=0;i<slots.length;i++){
const{gIdx,bk}=slots[i],draw=draws[i];
const row=(isR,val,red)=>({val,red,gIdx,isR,bk,
type:bk?`Book${bk} Group${gIdx+1} (${isR?'R':'N'})`:`Group${gIdx+1} Drop (${isR?'R':'N'})`});
seq.push(row(true,draw.rareVal,draw.rareHit));
if(draw.normalVal!==null)seq.push(row(false,draw.normalVal,draw.normalHit));
}
return{seq,rareHits,normHits};
}
function siMatchesPattern(hits,patterns){
next:for(const p of patterns){
if(hits.length<p.length)continue;
for(let i=0;i<p.length;i++)if(hits[i]!==p[i])continue next;
return true;
}
return false;
}
function compileATPattern(patterns,normal){
return[...new Set(patterns.map(p=>p[p.length-1]))].sort((a,b)=>a-b).map(length=>{
const candidates=patterns.filter(p=>p[p.length-1]===length),accept=new Uint8Array(1<<length);
const normalSteps=new Uint16Array(1<<length);
for(let bits=0;bits<accept.length;bits++){
let at=0;const hits=[];
const nextAT=()=>{const pos=at++;return pos<length&&(bits&(1<<(length-1-pos)))?0:1;};
while(at<length){
const first=at+1,draw=rollDropSlot(nextAT,0,0);
if(normal?draw.normalHit:draw.rareHit)hits.push(first+(normal?1:0));
if(!draw.rareHit&&at<=length)normalSteps[bits]|=1<<(length-at);
}
accept[bits]=siMatchesPattern(hits,candidates)?1:0;
}
return{length,mask:(1<<length)-1,accept,normalSteps};
});
}
const AT_PATTERN_TABLES=Object.fromEntries(AT_O.map(([key,,patterns,normal])=>[AT_PAT[key],compileATPattern(patterns,normal)]));
function formatATPtnHTML(extractLen,step,valsBuffer,hb){
const out=[];
for(let i=extractLen-1;i>=0;i--){
const v=valsBuffer[(step-i)%10];
out.push((hb&(1<<i))!==0?`<strong style="color:#f44;">${v}</strong>`:`<span style="color:#666;">${v}</span>`);
}
return out.join(', ');
}
const atScanSkip=maxSteps=>maxSteps<=50?0:37;
function scanSeedForAtPattern(seed,atinfo,N,userDeft,maxSteps,threshold,pType,rareThreshold=threshold){
atinfo.frame=battleATContext(N,atinfo.deft,userDeft);
const valsBuffer=new Int32Array(10),rows=AT_PATTERN_TABLES[pType],foundByStart=new Map();
const skip=atScanSkip(maxSteps);
const effMinStart=skip?atinfo.frame.firstUnused[0]:1;
const split=rareThreshold!==threshold;
let rng=advanceATRng(seed,skip),historyBits=0,rareBits=0;
for(let step=skip+1;step<=maxSteps;step++){
rng=lcg(rng);
const val=atFromRng(rng);
historyBits=((historyBits<<1)|(val<=threshold?1:0))&1023;
if(split)rareBits=((rareBits<<1)|(val<=rareThreshold?1:0))&1023;
valsBuffer[step%10]=val;
for(const row of rows){
let bits=historyBits;
if(split){
const turn=row.normalSteps[rareBits&row.mask];
bits=rareBits&~turn|historyBits&turn;
}
if(step-skip<row.length||!row.accept[bits&row.mask])continue;
const startStep=step-row.length+1;
if(startStep>=effMinStart&&!foundByStart.has(startStep)){
foundByStart.set(startStep,{start:startStep,valsHtml:formatATPtnHTML(row.length,step,valsBuffer,bits)});
}
}
}
if(!foundByStart.size)return false;
atinfo.offsets=[...foundByStart.values()].sort((a,b)=>a.start-b.start);
return true;
}
function matchAtInfos(seed,atinfo,{N,userDeft,maxSteps,threshold,pType,drops}){
const infos=drops?drops.filter(drop=>dropPlacesAt(drop,atinfo.atN).length).map(drop=>({...atinfo,drop})):[atinfo];
if(!(pType>0))return infos;
return infos.filter(info=>{
const rates=info.drop||{threshold};
return scanSeedForAtPattern(seed,info,N,userDeft,maxSteps,rates.threshold,pType,rates.rareThreshold);
});
}
function scanDropPatternStarts(seed,key,slots,firstStart,lastStart,limit){
const patterns=SI_PATTERN_INDICES[key];
if(!patterns||firstStart>lastStart||limit<1)return[];
const normal=AT_O[AT_PAT[key]-1][3],out=[];
const filter={normal,patterns,draws:[]};
let rng=advanceATRng(seed,firstStart-1);
for(let start=firstStart;start<=lastStart;start++){
const sim=simulateDropSlots(rng,slots,true,filter);
if(sim){
out.push({start,simulation:sim});
if(out.length>=limit)break;
}
rng=lcg(rng);
}
return out;
}
TableR.forEach(pair=>{i18nDict['I_'+pair[0]]=T(pair[0],pair[1]);});
Object.assign(i18nDict,{"I_Millionaire":T("Millionaire","大富豪"),"I_S weapon":T("S weapon","S武器")});
const isElistMetric=metric=>metric==='maxelist'||metric==='minelist';
const isMinMetric=metric=>metric==='mintile'||metric==='minelist';
function setupMapSearch(engine,job){
job.conds={...job.conds,locFilters:getLocationBQFilters(job.conds)};
}
const freeChestSecond=timer=>timer===-1?-1:Math.max(0,timer-5);
const QL_MARK_5={sec:0,mk:'⑤',mkColor:'#7fd4ff'},QL_MARK_9={sec:4,mk:'⑨',mkColor:'#b19cd9'};
const QL_SOLO={sec:1,mk:STR_SOLO,mkColor:'#f9b'},QL_PARTY={sec:2,mk:STR_PARTY,mkColor:'#ffd700'};
const getQuickloadMark=p=>p.qlSec==null?null:p.qlSec===0?QL_MARK_5:QL_MARK_9;
const quickloadSecond=(p,mode)=>p.qlSec==null?mode.sec:p.qlSec;
const quickloadItemSet=p=>p.checkSet||(p.checkSet=new Set(p.checkItems));
function tkThirdSeconds(p,party){
const shift=party-2;
const from=p.isMonsterBox?p.minSec+shift:p.isMillionaire?party:8+shift;
return{from,to:p.isMonsterBox?p.maxSec+shift:from,later:20+shift};
}
function setRouteCosts(result,costs,rankCost=minAstar(costs)){
result.astar=rankCost;
if(costs.length>1)result.astarText=costs.map(fmtStepD).join(' / ');
}
function scanQuickloadFloors(eng,p,modeA,modeB){
const checkSet=quickloadItemSet(p),hitTypes=[],multi=[];
const useB10=p.wantAstar&&p.isB9F;
let firstHitFloor=-1,firstBoxes=null,costs=[];
for(const f of p.targetFloors){
if(f>=eng.floorCount||eng.di[f][8]<p.reqCount)continue;
const prefixStr=`B${f+1}F `;
let boxes=null,fHtml='';
if(useB10)costs=[];
for(let i=0;i<2;i++){
const mode=i===0?modeA:modeB;
if(!mode)break;
const names=eng.getFloorItemNames(f,mode.sec),hitIdx=[];
for(let b=0;b<names.length;b++)if(checkSet.has(names[b]))hitIdx.push(b);
if(hitIdx.length<p.reqCount)continue;
const line=`<span style="color:${mode.mkColor};font-size:11px">${prefixStr}${mode.mk} x${hitIdx.length}</span>`;
if(useB10)fHtml=fHtml?fHtml+'<br>'+line:line;
else hitTypes.push(line);
if(p.wantAstar)costs.push(calcCrossFloorChestRouteCost(eng,f,hitIdx,[]));
if(boxes===null)boxes=hitIdx;
}
if(boxes===null)continue;
if(useB10){
const row={jumpFloor:f,displayHtml:fHtml,isB10:f===9,isX3:boxes.length>p.reqCount};
setRouteCosts(row,costs);
multi.push(row);
}else if(firstHitFloor===-1){
firstHitFloor=f;
firstBoxes=boxes;
}
}
if(useB10)return multi.length?multi:null;
if(hitTypes.length===0)return null;
const res={jumpFloor:firstHitFloor,displayHtml:hitTypes.join('<br>')};
if(p.wantAstar){
setRouteCosts(res,costs);
if(firstBoxes.length>p.reqCount)res.isX3=true;
}
return res;
}
function scanWpFirstTwo(eng,p,fIdx,wpSet,soloColor,hits,soloIdx,partyIdx,partyNames){
const uniSec=p.qlSec;
const soloNames=uniSec==null?eng.getFloorItemNames(fIdx,1):partyNames;
let found=false;
const limit=Math.min(2,soloNames.length);
for(let b=0;b<limit;b++){
const s=soloNames[b],pp=partyNames[b];
const sHit=wpSet.has(s),pHit=pp===s?sHit:wpSet.has(pp);
if(!sHit&&!pHit)continue;
const t=uniSec!=null?`${uniSec+5}s`:(sHit&&pHit)?STR_BOTH:(pHit?STR_PARTY:STR_SOLO);
const color=uniSec!=null?getQuickloadMark(p).mkColor:t===STR_PARTY?QL_PARTY.mkColor:soloColor;
const rName=CHEST_RANK[eng.getBoxInfo(fIdx,b).rank];
hits.push(`<span style="color:${color};font-size:11px">B${fIdx+1}F ${rName}${b+1}: ${getDispItem(pHit?pp:s)} (${t})</span>`);
if(sHit)soloIdx.push(b);
if(pHit)partyIdx.push(b);
found=true;
}
return found;
}
const SOMA="Sainted soma",S3_ITEMS=["Sage's elixir",SOMA],JFIRE_WP_SET=new Set([SOMA]);
function setWpTargetAstar(eng,o,wpFloor,routes,wpPartyIdx,wpSoloIdx){
const cases=[wpPartyIdx,wpSoloIdx].filter((bx,i)=>bx.length&&(!i||''+bx!==''+wpPartyIdx));
const costs=bx=>routes.map(floors=>calcCrossFloorChestRouteCost(eng,wpFloor,bx,floors));
setRouteCosts(o,cases.length===1?costs(cases[0]):cases.map(bx=>minAstar(costs(bx))));
}
function checkTKThirdChest(eng,floor,checkSec,targets,partyNames,laterSec,laterTargets){
let valid=false,item="",rank="";
if(eng.floorCount>floor&&eng.getBoxCount(floor)>=3){
item=partyNames?partyNames[2]:eng.getBoxItem(floor,2,checkSec)[0];
rank=CHEST_RANK[eng.getBoxInfo(floor,2).rank];
valid=targets.includes(item)&&!(laterTargets&&laterTargets.includes(eng.getBoxItem(floor,2,laterSec)[0]));
}
return{valid,item,rank};
}
function DUNGEON_CHECKERS(eng,p,basic,mark){
const k=p.checker;
if(k==='free'){
if(basic)return eng.floorCount>=p.reqFloorCount;
const groupHits=[],used=new Map(),total=p.groups.length;
let hopeless;
const place=i=>{
if(i===total)return true;
const g=p.groups[i],f=g.floor-1;
let taken=false;
const bCount=eng.getBoxCount(f);
for(let b=0;b<bCount;b++){
if((g.boxIdx===0||g.boxIdx===1||g.boxIdx===2)?b!==g.boxIdx:g.boxIdx===3&&b>=2)continue;
const rank=eng.getBoxInfo(f,b).rank;
if(g.rank>0&&rank!==g.rank)continue;
const key=f+'_'+b,u=used.get(key);
if(u===true||u&&!g.items&&g.timerVal===-1){taken=true;continue;}
if(!g.items&&g.timerVal===-1){
used.set(key,true);
groupHits[i]=`<span class="chest-hit">B${f+1}F ${CHEST_RANK[rank]}${b+1} `+'(Any)</span>';
if(place(i+1))return true;
used.delete(key);
if(hopeless)return false;
taken=true;
continue;
}
const sec=freeChestSecond(g.timerVal),s0=sec===-1?0:sec,s1=sec===-1?255:sec;
const itemSet=g.items&&(g.itemSet||(g.itemSet=new Set(g.items)));
for(let s=s0,tries=total-i;s<=s1&&tries;s++){
if(u&&u.has(s)){taken=true;continue;}
const itemEN=eng.getBoxItem(f,b,s)[0];
if(itemSet===null||itemSet.has(itemEN)){
tries--;
if(u)u.add(s);else used.set(key,new Set([s]));
groupHits[i]=`<span class="chest-hit">B${f+1}F ${CHEST_RANK[rank]}${b+1} `+`(${s+5}s): ${getDispItem(itemEN)}</span>`;
if(place(i+1))return true;
if(u)u.delete(s);else used.delete(key);
if(hopeless)return false;
taken=true;
}
}
}
hopeless=!taken;
return false;
};
if(!place(0))return null;
return{jumpFloor:p.groups[0].floor-1,displayHtml:groupHits.join('<br>'),specialStyle:"1px solid #08c"};
}
if(k==='quickload'||k==='quickload9'){
if(basic)return eng.floorCount>p.targetFloors[0];
if(k==='quickload')return scanQuickloadFloors(eng,p,QL_SOLO,QL_PARTY);
return scanQuickloadFloors(eng,p,getQuickloadMark(p));
}
if(k==='quickload9all'){
if(basic)return eng.floorCount>=4;
const mode=mark||getQuickloadMark(p);
if(!mode){
const solo=DUNGEON_CHECKERS(eng,p,false,QL_SOLO),party=DUNGEON_CHECKERS(eng,p,false,QL_PARTY);
return solo&&party?[solo,party]:solo||party;
}
const{sec,mk,mkColor}=mode;
const checkSet=quickloadItemSet(p),anchorSet=p.anchorSet||(p.anchorSet=new Set(p.anchorFloors)),hitFloors=[];
let anchorHit=false;
for(let f=2;f<eng.floorCount;f++){
const isAnchor=anchorSet.has(f);
const threshold=isAnchor?p.anchorThreshold:p.otherThreshold;
if(eng.di[f][8]<threshold)continue;
const names=eng.getFloorItemNames(f,sec);
let cnt=0,mask=0;
for(let b=0;b<names.length;b++)if(checkSet.has(names[b])){cnt++;mask|=1<<b;}
if(cnt>=threshold){
hitFloors.push({f,cnt,mask});
if(isAnchor)anchorHit=true;
}
}
if(hitFloors.length<2||anchorSet.size&&!anchorHit||p.needOneWith&&!hitFloors.some(h=>h.cnt>=p.needOneWith))return null;
const parts=hitFloors.map(h=>`<span style="color:${mkColor};font-size:11px">B${h.f+1}F ${mk} x${h.cnt}</span>`);
return{hitFloors,jumpFloor:hitFloors[0].f,displayHtml:parts.join('<br>')};
}
if(k==='third'){
if(basic)return eng.floorCount>p.targetFloors[1];
const[f1,f2]=p.targetFloors;
const chests=[];
for(const f of p.targetFloors){
const c=checkTKThirdChest(eng,f,2,p.checkItems);
if(!c.valid||p.isS3&&c.rank!=='S')return null;
chests.push(`B${f+1}F ${c.rank}3: ${getDispItem(c.item)}`);
}
const res={
jumpFloor:f1,
displayHtml:`<span style="color:${p.colorStyle};font-size:11px">${chests.join('<br>')}</span>`
};
if(p.wantAstar){
setRouteCosts(res,[calcCrossFloorChestRouteCost(eng,f1,[2],[f2]),calcCrossFloorChestRouteCost(eng,f2,[2],[f1])]);
res.astarTitle=''+T('Forward / Reverse full A* route','順走 / 逆走完整 A* 路線','順走 / 逆走の完全 A* ルート');
}
return res;
}
if(k==='jfire'){
if(basic)return eng.monsterRank===9&&eng.floorCount>=9;
const checkSec=quickloadSecond(p,QL_PARTY);
const b9=eng.getFloorItemNames(8,checkSec);
const b10=p.wantAstar&&eng.floorCount>9&&eng.getFloorItemNames(9,checkSec);
const scanWp=(wpFloor,partyNames,chooseShortest)=>{
const wpHits=[],wpSoloIdx=[],wpPartyIdx=[];
if(partyNames[2]===SOMA||!scanWpFirstTwo(eng,p,wpFloor,JFIRE_WP_SET,"#f9d",wpHits,wpSoloIdx,wpPartyIdx,partyNames))return null;
let best=null;
for(let fIdx=8;fIdx<=wpFloor+1&&fIdx<eng.floorCount;fIdx++){
const c=checkTKThirdChest(eng,fIdx,checkSec,S3_ITEMS,fIdx===8?b9:fIdx===9&&b10);
if(!c.valid||c.rank!=='S')continue;
const target={det:`B${fIdx+1}F S3: ${getDispItem(c.item)}`};
if(p.wantAstar)setWpTargetAstar(eng,target,wpFloor,[[fIdx]],wpPartyIdx,wpSoloIdx);
if(!best||(target.astar!=null&&(best.astar==null||target.astar<best.astar)))best=target;
if(!chooseShortest)break;
}
if(!best)return null;
const res={jumpFloor:wpFloor,displayHtml:`${wpHits.join('<br>')}<br><span class="route-note">${best.det}</span>`};
if(p.wantAstar){
res.astar=best.astar;
if(best.astarText!==undefined)res.astarText=best.astarText;
}
return res;
};
const main=scanWp(8,b9,false);
if(!b10)return main;
const extra=scanWp(9,b10,true);
if(extra)extra.isJfireB10=true;
return main||extra?[main,extra].filter(Boolean):null;
}
if(k==='tk'){
if(basic)return eng.floorCount>=3;
const wpSet=p.wpSet||(p.wpSet=new Set(p.wpTargets)),wpHits=[],wpSoloIdx=[],wpPartyIdx=[];
const party=quickloadSecond(p,QL_PARTY),{from,to,later}=tkThirdSeconds(p,party);
const checkWp=(fIdx,names)=>scanWpFirstTwo(eng,p,fIdx,wpSet,QL_SOLO.mkColor,wpHits,wpSoloIdx,wpPartyIdx,names);
const names3=eng.getFloorItemNames(2,party);
const wp3=checkWp(2,names3);
if(p.isMonsterBox){
if(!wp3||names3.length<3)return null;
const b3Rank=CHEST_RANK[eng.getBoxInfo(2,2).rank];
for(let s=from;s<=to;s++){
if(eng.getBoxItem(2,2,s)[0]!==p.targetItem)continue;
const matDet=`B3F ${b3Rank}3 (${s+5}s): ${getDispItem(p.targetItem)}`;
const res={jumpFloor:2,displayHtml:`${wpHits.join('<br>')}<br><span style="color:#f66;font-size:11px;font-weight:bold;">${matDet}</span>`,specialStyle:"1px solid #f66"};
if(p.wantAstar)setWpTargetAstar(eng,res,2,[[2]],wpPartyIdx,wpSoloIdx);
return res;
}
return null;
}
const names4=(!wp3||p.isMillionaire||p.wantAstar)&&eng.floorCount>3&&eng.getFloorItemNames(3,party);
let best=null;
for(let wpFloor=wp3?2:3;wpFloor<4;wpFloor++){
if(wpFloor===3){
if(!names4||best&&!p.wantAstar)break;
if(wp3)wpHits.length=wpSoloIdx.length=wpPartyIdx.length=0;
if(!checkWp(3,names4))break;
}
const strict=p.strictMatTargets,targetsFor=fl=>p.isMillionaire&&wpFloor!==fl?p.broadMatTargets:strict;
const labelText=p.isMillionaire?"":`(${from+5}s)`;
const b3=checkTKThirdChest(eng,2,from,targetsFor(2),p.isMillionaire&&names3,later,strict);
const b4=checkTKThirdChest(eng,3,from,targetsFor(3),p.isMillionaire&&names4,later,strict);
if(!b3.valid&&!b4.valid)continue;
const c2Met=b3.valid&&b4.valid;
const det=(name,c)=>`${name} ${c.rank}3 ${labelText}: ${getDispItem(c.item)}`;
const matDet=c2Met?det('B3F',b3)+'<br>'+det('B4F',b4):b3.valid?det('B3F',b3):det('B4F',b4);
const res={jumpFloor:wpFloor,displayHtml:`${wpHits.join('<br>')}<br><span class="route-note">${matDet}</span>`,specialStyle:c2Met?"1px solid #fa0":""};
if(p.wantAstar)setWpTargetAstar(eng,res,wpFloor,c2Met?[[2],[3],[2,3]]:[[b3.valid?2:3]],wpPartyIdx,wpSoloIdx);
if(!best||res.astar!=null&&(best.astar==null||res.astar<best.astar))best=res;
}
return best;
}
}
function countFloorTiles(eng,f){
const di=eng.di[f];
const W=di[2],H=di[3];
let count=0;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(walkable(di[(y<<4)+x+792]))count++;}
return count;
}
const MAXTILE_DIMS=[16,15,14,13,12,11,10];
const SIZE_LABELS=Array.from({length:17},(_,n)=>n+'x'+n);
const MAXTILE_REP_FLOORS=[0,4,8,12];
const metricChestFloors=MAXTILE_REP_FLOORS.concat(2,3);
const MAXTILE_EDGE_FLOORS=[1,2,3,5,6,7,9,10,11,13,14,15];
function listMetricSampleFloors(eng,includeChestVariants,edgeSeed){
const floors=includeChestVariants?metricChestFloors:MAXTILE_REP_FLOORS;
if(eng.MapSeed===edgeSeed)return[...new Set(floors.concat(MAXTILE_EDGE_FLOORS))];
return eng.MapSeed===edgeSeed-1?floors.concat(15):floors;
}
function useDeepestRank(eng){
let best=eng.MapRank,most=eng.floorCount;
for(const rank of MAP_RANK){
eng.MapRank=rank;
eng.calculateMap();
if(eng.floorCount>most){best=rank;most=eng.floorCount;}
}
eng.MapRank=best;
eng.calculateMap();
}
function findFloorMaxChamberArea(eng,f){
const a=getFloorAnomalies(eng,f);
let mx=0;for(const s of a.isolatedRegions)if(s>mx)mx=s;
return mx>=3?mx:null;
}
const readFloorElistOfs=(eng,f,info)=>parseInt((info||getFloorElistInfo(eng,f)).hex,16);
function countFloorFlag0(eng,f,info){
return(info?info.dValue:elistTileStats(eng,f).D)||null;
}
function collectMetricPerFloor(eng,metricFn,floors,hitFloors){
const out=[],fc=eng.floorCount;
const n=hitFloors?hitFloors.length:floors?floors.length:fc;
const gs=metricFn===scanGhostStairs?[]:null;
for(let i=0;i<n;i++){
const info=hitFloors&&hitFloors[i];
const f=info?info.floor-1:floors?floors[i]:i;
if(f>=fc)continue;
if(metricFn===countFloorFlag0&&eng.getFloorWidth(f)<14)continue;
if(floors){
if(gs)eng.generateFloorLayout(f,f+1);
else if(!needFloor(eng,f,true))continue;
}
const val=metricFn(eng,f,gs||info);
if(val==null)continue;
out.push({f,val,info,dim:SIZE_LABELS[eng.getFloorWidth(f)],at:gs?ghostLineHtml(f,gs.join(', ')):''});
}
return out;
}
function collectElistOfsPerFloor(eng,ranks,job,checked){
const cache=checked||job.elistBase||(job.elistBase={seed:new Float64Array(336),value:new Uint16Array(336),floors:new Uint8Array(ranks.length),smr:new Uint8Array(ranks.length)});
const{floors,smr}=cache;
let deepest=0;
for(let i=0;i<ranks.length;i++){
if(!checked){
eng.MapRank=ranks[i];
eng.calculateMap();
floors[i]=eng.floorCount;
smr[i]=eng.monsterRank;
}
if(floors[i]>=floors[deepest])deepest=i;
}
if(!checked&&eng.MapRank!==ranks[deepest]){
eng.MapRank=ranks[deepest];
eng.calculateMap();
}
const terrain=checked?checked.probe:eng,env=terrain.details[3],out=[],smallest=isMinMetric(job.params.metricType);
let best=-1,bytes=0;
for(let f=0;f<floors[deepest];f++){
if(best<0||f>=floors[best]||floorMRAt(1,f)!==floorMRAt(1,f-1)){
best=-1;
for(let i=0;i<ranks.length;i++){
if(f>=floors[i])continue;
const n=getSpawnList(env,floorMRAt(smr[i],f)).fg;
if(best<0||(smallest?n<bytes:n>bytes)){best=i;bytes=n;}
}
}
const W=checked?terrain.di[f][2]:eng.getFloorWidth(f);
let base;
if(checked)base=getFloorElistInfo(terrain,f,true);
else{
const u=eng.MapSeed+f+1,at=((u&15)*7+W-10)*3+floorChestClass(f+1);
if(cache.seed[at]!==u){
needFloor(eng,f);
cache.value[at]=getFloorElistInfo(eng,f,true);
cache.seed[at]=u;
}
base=cache.value[at];
}
const val=base+bytes,dim=SIZE_LABELS[W];
if(keepTopFloors(job,eng.MapSeed,f,val,dim))out.push({f,val,rStr:hex2(ranks[best]),fc:floors[best],dim});
}
return out;
}
function keepTopFloors(job,seed,f,val,dim){
const metric=job.params.metricType,cost=isMinMetric(metric)?val:-val;
const seen=job.metricSeen||(job.metricSeen={costs:[]});
if(seen.seed!==seed){seen.seed=seed;seen.costs.length=0;}
if(cost>=seen.costs[f])return false;
seen.costs[f]=cost;
if(metric==='maxiso')return true;
const tops=job.metricTops||(job.metricTops={}),ghost=metric==='maxghost',limit=ghost?50:10;
const group=ghost?'':dim,top=tops[group]||(tops[group]={best:new Map(),last:Infinity});
if(cost>top.last)return false;
const key=(seed+f+1)*32+parseInt(dim),cur=top.best.get(key);
if(cost>cur)return false;
if(cost===cur)return true;
top.best.set(key,cost);
const costs=[...top.best.values()].sort((a,b)=>a-b);
if(costs.length>limit)for(const[k,c]of top.best)if(c===costs[limit]){top.best.delete(k);break;}
if(costs.length>=limit)top.last=costs[limit-1];
return true;
}
function buildFastestMapHtml(eng,hideFloors,upToFloor){
const hasLimit=upToFloor>=0,limit=hasLimit?upToFloor:eng.floorCount;
const pf=hideFloors?null:new Array(limit);
const sum=calcWalkCostUpToFloor(eng,limit,pf);
if(sum===null)return null;
let html=`<div><span style="color:#ffc90e;font-weight:bold;font-size:14px">${fmtStep(sum)}</span></div>`;
if(pf){
const floors=pf.map((c,f)=>{const isGoal=(!hasLimit&&f===limit-1);return`<span style="color:${isGoal?'#fc6':'#9ab'}">B${f+1}F${isGoal?'✦':''}<b style="color:#cde">${fmtStep(c)}</b></span>`;}).join('<span style="color:#445"> · </span>');
html+=`<div style="font-size:11px;font-family:monospace">${floors}</div>`;
}
return{html,cost:sum};
}
const metricValueHtml=(valHtml,f)=>`<span style="color:#ffc90e;font-weight:bold;font-size:13px">${valHtml}</span> `
+`<span style="color:#9ab;font-size:11px">B${f+1}F</span>`;
const metricCardHtml=(seed,tag,valHtml,f)=>`${seedTagHtml(seed)}${tag}<br>${metricValueHtml(valHtml,f)}`;
function needsMapGeneration(conds,searchOnlyWithD){
return!!(conds.hasBoxCond||conds.elist||conds.onlyMon||searchOnlyWithD||conds.anomaly!=="");
}
const searchYieldStride=needMap=>needMap?250:1000;
function evaluateMapSearchConditions(engine,seed,rStr,job,checked){
const{conds,searchFilterLoc,params}=job;
const fastest=job.processor==='fastest',item=job.processor==='item';
const{searchOnlyWithD}=params;
engine.calculateMap();
if(item&&!DUNGEON_CHECKERS(engine,params,true))return null;
if(!checkUltimateCondsMatch(engine,seed,rStr,conds,searchFilterLoc))return null;
if(fastest&&params.fastestMode==='map'&&!params.slowest&&engine.details[0]===12&&parseInt(conds.boss)!==12)return null;
if(!checkOnlyMonPossible(engine,conds))return null;
const full=fastest||item||!checked&&conds.hasBoxCond;
if(full)engine.createDungeonDetail();
const boxHtml=ChestHtml(checked||engine,conds);
if(boxHtml===null)return null;
const hitResult=item&&DUNGEON_CHECKERS(engine,params,false);
if(item&&!hitResult)return null;
const elistResult=checked&&checked.elistByRank?checked.elistByRank.get(engine.MapRank):checkElistAndD(engine,conds,searchOnlyWithD,!full,job);
if(!elistResult.match)return null;
const anomResult=checkAnomalies(engine,conds,checked,job,!full);
if(!anomResult.match)return null;
return{boxHtml,elistResult,anomResult,hitResult};
}
function matchHostBoxes(eng,bugFloors,reqBox){
const baseMR=eng.details[2],counts=eng.details2;
const ranks=[],left=[];
for(let r=1;r<=10;r++){
if(!(reqBox[r]>0))continue;
let max=0;
for(let f=2;f<bugFloors;f++){
const mr=floorMRAt(baseMR,f);
if(rankCanDropInMRRange(r,mr))max+=3;
}
if(max<reqBox[r])return null;
ranks.push(r);
left.push(max);
}
for(let f=bugFloors-1;f>=2;f--){
needFloor(eng,f);
eng.rollChestRanks(f);
const mr=floorMRAt(baseMR,f);
for(let i=0;i<ranks.length;i++){
const r=ranks[i],count=counts[r-1];
if(rankCanDropInMRRange(r,mr))left[i]-=3;
if(count>reqBox[r]||count+left[i]<reqBox[r])return null;
}
}
return matchReqBoxes(counts,reqBox);
}
const SEED_PROCESSORS={
__proto__:null,
ultimate:(searchEngine,seed,rStr,job,checked)=>{
const conds=job.conds;
const match=evaluateMapSearchConditions(searchEngine,seed,rStr,job,checked);
if(!match)return null;
const{boxHtml,elistResult,anomResult}=match;
const jumpFloor=matchJumpFloor(elistResult,anomResult);
if(job.bySeed)return{seed,rStr,hasD:elistResult.hasMatchedD,jumpFloor,
fc:searchEngine.floorCount,name:dispName(searchEngine),ghost:anomResult.ghost,box:boxHtml,sp:elistResult.specialHitDetails};
const html=buildSeedCardHtml({searchEngine,seed,rStr,conds,match});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor};
},
multibug:(searchEngine,seed,rStr,job)=>{
const conds=job.conds;
const{elist:cond_elist,onlyMon:cond_only_mon}=conds;
const{requireFloorIncrease,requireBugFloorHit,searchOnlyWithD,effectiveElistCond,isCombinedSearch}=job.params;
searchEngine.multibugOffset=0;
searchEngine.calculateMap();
if(!checkUltimateCondsMatch(searchEngine,seed,rStr,conds,job.searchFilterLoc))return null;
const origFloors=searchEngine.floorCount,origBoss=dispBoss(searchEngine),origName=dispName(searchEngine);
searchEngine.multibugOffset=1;
searchEngine.calculateMap();
const bugFloors=searchEngine.floorCount,bugBoss=dispBoss(searchEngine),bugName=dispName(searchEngine);
const isFloorIncreased=bugFloors>origFloors;
if((requireFloorIncrease||requireBugFloorHit)&&!isFloorIncreased)return null;
searchEngine.multibugOffset=0;
searchEngine.force16Floors=true;
searchEngine.calculateMap();
try{
const wantsSpecial=effectiveElistCond||cond_only_mon;
const mustHit=wantsSpecial||requireBugFloorHit||searchOnlyWithD;
const minHits=effectiveElistCond==='MULTI_SPECIAL'?2:1;
const floors=[],targets=[];
for(let f=requireBugFloorHit?origFloors:0,end=requireBugFloorHit?bugFloors:16;f<end;f++){
if(searchEngine.getFloorWidth(f)<14)continue;
floors.push(f);
if(!wantsSpecial||canFloorMatch(searchEngine,f,effectiveElistCond,cond_only_mon))targets.push(f);
}
if(mustHit&&targets.length<minHits)return null;
let boxHtml="";
if(conds.hasBoxCond){
const boxText=matchHostBoxes(searchEngine,bugFloors,conds.reqBox);
if(boxText===null)return null;
boxHtml=`<div><span class="chest-req">${boxText}</span></div>`;
}
const canBeSpecial=f=>canFloorBeSpecial(searchEngine,f,job);
if(mustHit&&targets.filter(canBeSpecial).length<minHits)return null;
const envType=searchEngine.details[3];
const foundSpecialFloors=[];
let specialHitCount=0;
let hasAnyD=false;
for(const f of floors){
if(!canBeSpecial(f))continue;
needFloor(searchEngine,f);
const elistInfo=getFloorElistInfo(searchEngine,f);
if(!elistInfo.state)continue;
if(elistInfo.dValue>0)hasAnyD=true;
evalElistFloorHit(searchEngine,f,elistInfo,effectiveElistCond,cond_only_mon,isCombinedSearch);
if(!effectiveElistCond||effectiveElistCond==='MULTI_SPECIAL')elistInfo.isElistHit=true;
elistInfo.isSpecialMatch=isCombinedSearch?elistInfo.onlyHit:elistInfo.isElistHit&&(!cond_only_mon||elistInfo.onlyHit);
if(elistInfo.isSpecialMatch)specialHitCount++;
foundSpecialFloors.push(elistInfo);
}
if(requireBugFloorHit&&!foundSpecialFloors.length)return null;
if(searchOnlyWithD&&!hasAnyD)return null;
const needD=searchOnlyWithD&&effectiveElistCond!=='MULTI_SPECIAL';
if(needD&&wantsSpecial&&!foundSpecialFloors.some(info=>info.dValue>0&&info.isSpecialMatch))return null;
if(wantsSpecial&&specialHitCount<minHits)return null;
const lowFloors=Math.min(origFloors,bugFloors);
const elistHtmlStr=foundSpecialFloors.map(info=>{
const stateColor=info.floor<=lowFloors?"#4f4":info.floor<=origFloors?"#00a2e8":info.floor<=bugFloors?"#fa0":"#f7f";
let line=`<span class="at-offset">B${info.floor}F: [${info.hex}] <strong style="color:${stateColor};">${info.state}</strong>${makeDBadge(info.dValue)}</span>`;
const surviveCount=info.targetCount;
if(surviveCount>0&&(cond_elist===surviveCount.toString()||isCombinedSearch||(cond_elist==='SIZE_15'&&info.isElistHit))){
line+=getElistMonsterBadge(envType,info.floorMR,surviveCount);
}
return line;
}).join('<br>');
const locHtml=LocaHtmlFromData(peekLocDataCached(seed,rStr),conds);
const bugIcon=isFloorIncreased?'📈':'';
let fastHtml='',fastCost;
if(job.params.fastFloor){
const hit=foundSpecialFloors.find(info=>info.isSpecialMatch&&(!needD||info.dValue>0));
for(let f=0;f<hit.floor-1;f++)needFloor(searchEngine,f);
const fastRes=buildFastestMapHtml(searchEngine,!job.params.fastFloor.showFloors,hit.floor-1);
if(fastRes===null)return null;
fastHtml=fastRes.html;
fastCost=fastRes.cost;
}
const html=`${seedTagHtml(seed,15)}${rankTagHtml(rStr)}<br>
<div style="background:#112;padding:4px 8px;border-radius:4px;margin:2px 0;border:1px solid #333;">
<span style="color:#aaa;font-size:11px">[Source] ${origName} | B${origFloors}F | ${origBoss}</span><br>
<span style="color:#f8f;font-size:11px">[Bug] ${bugName} | B${bugFloors}F | ${bugBoss} ${bugIcon}</span>
</div>${locHtml}${boxHtml}<div>${elistHtmlStr}</div>${fastHtml}`;
return fastCost===undefined?{seed,rStr,html,hasD:hasAnyD}:{seed,rStr,html,hasD:hasAnyD,sortCost:fastCost};
}finally{searchEngine.force16Floors=false;}
},
item:(searchEngine,seed,rStr,job)=>{
const conds=job.conds;
const match=evaluateMapSearchConditions(searchEngine,seed,rStr,job);
if(!match)return null;
const{elistResult,hitResult}=match;
const multi=Array.isArray(hitResult);
const buildResult=row=>{
if(row.hitFloors){
const floors=row.hitFloors,first=floors.find(h=>h.cnt>=2);
const boxes=[],targets=[],leg={};
let rankCost=null,all=0;
for(let f=0,i=0;i<floors.length;f++){
const hit=floors[i];
let cost;
if(f===hit.f){
boxes.length=0;
for(let b=0;b<3;b++)if(hit.mask&(1<<b))boxes.push(b);
leg.stop=null;
leg.exit=++i<floors.length;
cost=calcCrossFloorChestRouteCost(searchEngine,f,boxes,targets,leg);
if(hit===first&&leg.stop!==null){
const prefix=first===floors[0]?all:calcWalkCostUpToFloor(searchEngine,f);
if(prefix!==null)rankCost=prefix+leg.stop;
}
}else cost=calcFloorWalkCost(searchEngine,f);
if(cost===null){
all=null;
if(f<first.f)rankCost=calcCrossFloorChestRouteCost(searchEngine,first.f,[0,1,2].filter(b=>first.mask&(1<<b)),targets);
break;
}
all+=cost;
}
setRouteCosts(row,[rankCost,all],rankCost);
row.astarTitle=''+T('First floor with multiple hits / All hits','最淺複數命中層／全部命中箱','最初の複数ヒット階／全ヒット宝箱');
}
const attr=row.astarTitle?` title="${row.astarTitle}"`:'';
const astar=row.astar===undefined?'':` <span${attr} style="color:#ffc90e;font-size:11px;font-family:monospace;">${row.astarText===undefined?fmtStepD(row.astar):row.astarText}</span>`;
const html=buildSeedCardHtml({searchEngine,seed,rStr,conds,match,astar,item:row.displayHtml});
const result={seed,rStr,html,jumpFloor:row.jumpFloor,specialStyle:row.specialStyle||'',title:''+J01};
if(elistResult.hasMatchedD)result.hasD=true;
if(row.astar!==undefined)result.sortCost=row.astar==null?1e9:row.astar;
if(multi){
result.isB10=row.isB10;
result.isJfireB10=!!row.isJfireB10;
}
if(multi||row.isX3)result.isX3=!!row.isX3;
return result;
};
return multi?hitResult.map(buildResult):buildResult(hitResult);
},
fastest:(searchEngine,seed,rStr,job,checked)=>{
const conds=job.conds;
const params=job.params;
const _fastMode=params.fastestMode;
if(_fastMode==='maxtile'){
const _metric=params.metricType,byElist=isElistMetric(_metric);
if(byElist&&!params.metricConds)
return collectElistOfsPerFloor(searchEngine,params.metricRanks,job,checked).map(r=>({
seed,rStr:r.rStr,html:metricCardHtml(seed,rankTagHtml(r.rStr),r.val.toString(16).toUpperCase(),r.f),jumpFloor:r.f,sortCost:r.val,fc:r.fc,_dimLabel:r.dim}));
let match=null,hitFloors=null,floors,depth;
if(params.metricConds){
match=evaluateMapSearchConditions(searchEngine,seed,rStr,job);
if(!match)return null;
hitFloors=match.elistResult.floors;
}else{
searchEngine.calculateMap();
floors=listMetricSampleFloors(searchEngine,_metric!=='maxghost',params.metricEdgeSeed);
depth=searchEngine.floorCount;
if(seed>=params.metricEdgeSeed-1)useDeepestRank(searchEngine);
}
const metricFn=_metric==='maxiso'?findFloorMaxChamberArea:_metric==='maxghost'?scanGhostStairs
:_metric==='maxflag0'?countFloorFlag0:_metric==='maxwalk'?calcFloorWalkCost:byElist?readFloorElistOfs:countFloorTiles;
const showDim=_metric==='maxiso'||_metric==='maxghost';
const rows=collectMetricPerFloor(searchEngine,metricFn,floors,hitFloors);
if(!rows.length)return null;
return(match?rows.filter(r=>keepTopFloors(job,seed,r.f,r.val,r.dim)):rows).map(r=>{
const valHtml=_metric==='maxwalk'?fmtStep(r.val):byElist?r.val.toString(16).toUpperCase():r.val;
const tail=(showDim?` <span style="color:#678;font-size:10px">${r.dim}</span>`:'')+(r.at?'<br>'+r.at:'');
const mapRank=r.f<depth?rStr:hex2(searchEngine.MapRank);
if(!match)return{seed,rStr:mapRank,html:metricCardHtml(seed,mapRank===rStr?'':rankTagHtml(mapRank),valHtml,r.f)+tail,jumpFloor:r.f,sortCost:r.val,fc:searchEngine.floorCount,_dimLabel:r.dim};
const elistResult={specialHitDetails:[],jumpToFloor:-1,hasMatchedD:false};
if(r.info)noteElistHit(elistResult,r.info,searchEngine.details[3]);
const html=buildSeedCardHtml({searchEngine,seed,rStr,conds,match:{...match,elistResult},mid:`<div>${metricValueHtml(valHtml,r.f)}${tail}</div>`});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:r.f,sortCost:r.val,fc:searchEngine.floorCount,_dimLabel:r.dim};
});
}
const match=evaluateMapSearchConditions(searchEngine,seed,rStr,job);
if(!match)return null;
const{elistResult,anomResult}=match;
let jumpToFloor=matchJumpFloor(elistResult,anomResult);
let upToFloor=-1;
if(_fastMode==='floor'){
if(conds.elist||conds.onlyMon)upToFloor=elistResult.jumpToFloor;
else{
upToFloor=parseInt(conds.depth2);
if(searchEngine.floorCount<upToFloor)return null;
jumpToFloor=upToFloor-1;
}
}
const fastestRes=buildFastestMapHtml(searchEngine,!params.showFloors,upToFloor);
if(fastestRes===null)return null;
const html=buildSeedCardHtml({searchEngine,seed,rStr,conds,match,mid:fastestRes.html});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:jumpToFloor,sortCost:fastestRes.cost,fc:searchEngine.floorCount};
}
};
async function coreRunScanJob(job,io){
const totalCombos=job.ranks.length*(job.endSeed-job.startSeed+1);
let processed=0,hitCount=0;
const searchEngine=new SearchGrotto();
const proc=SEED_PROCESSORS[job.processor];
setupMapSearch(searchEngine,job);
const{anomaly,elist,onlyMon,hasBoxCond}=job.conds;
const metric=job.processor==='fastest'&&job.params.fastestMode==='maxtile'&&!job.params.metricConds&&job.params.metricType;
const special=job.processor==='multibug'||metric==='maxflag0'||job.processor==='ultimate'&&!anomaly&&(elist||onlyMon||job.params.searchOnlyWithD);
const terrain=metric==='maxiso'||job.processor==='ultimate'&&anomaly&&anomaly!=='ghost'&&anomaly!=='softlock'&&!elist&&!onlyMon&&!job.params.searchOnlyWithD;
if(!hasBoxCond&&(terrain||special)){
searchEngine.floorScreen=terrain?floorPlan.terrain:floorPlan.special;
}
const yieldStride=searchYieldStride(job.processor!=='ultimate'
||needsMapGeneration(job.conds,job.params.searchOnlyWithD));
const rankInfo=rankInfoList(job.ranks);
const tag=(it,rankOrder,seed,k)=>{
if(job.tagOrder)it._ord=(rankOrder*0x10000+seed)*4096+k;
return it;
};
const grouped=job.bySeed||job.tagOrder;
const byRank=grouped?[[]]:rankInfo.map(()=>[]);
const send=!grouped&&io.onRank||io.batch;
const seedStride=Math.max(1,Math.round(yieldStride/rankInfo.length));
const rStr=rankInfo.length===1?rankInfo[0].rStr:undefined;
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if(io.cancelled())break;
if(seed%seedStride===0){
io.progress({processed,total:totalCombos,hits:hitCount,rStr,seedHex:hex4(seed)});
if(!job.rankBatches)for(let i=0;i<(io.onRank?byRank.length:1);i++){
if(byRank[i].length){send(byRank[i],i);byRank[i]=[];}
}
await io.yield();
}
searchEngine.MapSeed=seed;
for(let ri=0;ri<rankInfo.length;ri++){
const{rank,rStr}=rankInfo[ri];
searchEngine.MapRank=rank;
const item=proc(searchEngine,seed,rStr,job);
processed++;
if(!item)continue;
hitCount++;
const list=byRank[grouped?0:ri];
if(Array.isArray(item))for(let k=0;k<item.length;k++)list.push(tag(item[k],ri,seed,k));
else list.push(tag(item,ri,seed,0));
}
}
if(job.rankBatches)io.batch(byRank);
else byRank.forEach((list,i)=>{if(list.length)send(list,i);});
return hitCount;
}
async function coreRunATMonsterJob(job,io,checked){
const searchEngine=new SearchGrotto(),rankInfo=rankInfoList(job.ranks);
setupMapSearch(searchEngine,job);
const conds=job.conds;
const{N,atmin,atmax,deftMax,pType,searchOnlyWithD}=job.params;
const atMchSeeds=new Map();
let scanned=0;
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if((seed&8191)===0){if(io.cancelled())return 0;await io.yield();}
const pair=getATPair(seed,N);
if(pair.atN<atmin||pair.atN>atmax)continue;
if(deftMax>=0||pType>0)pair.deft=calcDeftness(pair.atN1);
if(deftMax>=0&&pair.deft>deftMax)continue;
if(pType>0&&(++scanned&255)===0){if(io.cancelled())return 0;await io.yield();}
const infos=matchAtInfos(seed,pair,job.params);
if(infos.length)atMchSeeds.set(seed,infos);
}
const yieldStride=searchYieldStride(needsMapGeneration(conds,searchOnlyWithD));
const totalCombos=atMchSeeds.size*rankInfo.length;
let processed=0,hitCount=0,batch=[],tailSeed=-1,tail='';
seeds:for(const[seed,infos]of atMchSeeds)for(const{rank,rStr}of rankInfo){
if(io.cancelled())break seeds;
if(processed%yieldStride===0){
io.progress({processed,total:totalCombos,hits:hitCount});
if(batch.length>0){io.batch(batch);batch=[];}
await io.yield();
}
processed++;
searchEngine.MapSeed=seed;
searchEngine.MapRank=rank;
const match=evaluateMapSearchConditions(searchEngine,seed,rStr,job,checked);
if(!match)continue;
const{elistResult,anomResult}=match;
hitCount++;
if(tailSeed!==seed){
tailSeed=seed;
tail=infos.map(info=>buildAtInfoCardHtml(seed,N,info,job)).join('');
}
const html=buildSeedCardHtml({searchEngine,seed,rStr,conds,match,tail});
batch.push({seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:matchJumpFloor(elistResult,anomResult),pop:infos[0].atN});
}
if(batch.length>0)io.batch(batch);
return hitCount;
}
async function coreRunATPatternJob(job,io){
const totalSeeds=job.endSeed-job.startSeed+1,[{rStr}]=rankInfoList(job.ranks);
const{N}=job.params;
let hitCount=0,processed=0,batch=[];
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if(io.cancelled())break;
if(job.searchFilterLoc&&calcLocations(seed,rStr).outputOrder.length===0){processed++;continue;}
if(processed%1000===0){
io.progress({processed,total:totalSeeds,hits:hitCount,seedHex:hex4(seed)});
if(batch.length>0){io.batch(batch);batch=[];}
await io.yield();
}
processed++;
const pair=getATPair(seed,N);
pair.deft=calcDeftness(pair.atN1);
const infos=matchAtInfos(seed,pair,job.params);
if(!infos.length)continue;
hitCount++;
const html=`${seedTagHtml(seed,13)}<br>\n${infos.map(info=>buildAtInfoCardHtml(seed,N,info,job)).join('')}\n`;
batch.push({seed,rStr:null,html,pop:pair.atN});
}
if(batch.length>0)io.batch(batch);
return hitCount;
}
function getCoreSearchRunner(kind){
return kind==='scan'?coreRunScanJob:kind==='atMonster'?coreRunATMonsterJob:coreRunATPatternJob;
}
