const RANKS={
"02":{fqMin:2,fqMax:55},
"38":{fqMin:56,fqMax:60},
"3D":{fqMin:61,fqMax:75},
"4C":{fqMin:76,fqMax:80},
"51":{fqMin:81,fqMax:100},
"65":{fqMin:101,fqMax:120},
"79":{fqMin:121,fqMax:140},
"8D":{fqMin:141,fqMax:160},
"A1":{fqMin:161,fqMax:180},
"B5":{fqMin:181,fqMax:200},
"C9":{fqMin:201,fqMax:220},
"DD":{fqMin:221,fqMax:248}
};
const BQ_MIN=2,BQ_MAX=248;
const BQ_D_MIN=245;
const LOCATION_SEED_MAX=0x7FFF;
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
return(typeof value==='number'&&value%1===0)&&value>=BQ_MIN&&value<=BQ_MAX?value:NaN;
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
function getLocationMax(finalQuality){
for(const band of LOCATION_FQ_BANDS)if(finalQuality<=band.fqMax)return band.locationMax;
}
function locationFromR3(r3,finalQuality){return(r3%getLocationMax(finalQuality))+1;}
const BQ_MODULO=new Int32Array(256),BQ_TENTH=new Float64Array(256);
const BQ_FQ_LO=new Int32Array(256),BQ_FQ_HI=new Int32Array(256);
let BQ_D_FQ=BQ_MAX;
function calcFinalQuality(baseQ,r1){
const final=baseQ+Math.trunc(r1%BQ_MODULO[baseQ]-BQ_TENTH[baseQ]);
return final<BQ_MIN?BQ_MIN:final>BQ_MAX?BQ_MAX:final;
}
for(let b=BQ_MIN;b<=BQ_MAX;b++){
const m=Math.floor(b/10)*2+1;
BQ_MODULO[b]=m;
BQ_TENTH[b]=b/10;
let lo=BQ_MAX,hi=BQ_MIN;
for(let r=0;r<m;r++){
const f=calcFinalQuality(b,r);
if(f<lo)lo=f;
if(f>hi)hi=f;
}
BQ_FQ_LO[b]=lo;
BQ_FQ_HI[b]=hi;
if(b>=BQ_D_MIN&&lo<BQ_D_FQ)BQ_D_FQ=lo;
}
const bqScanRangeCache={};
function getBaseQScanRange(fqMin,fqMax){
const key=fqMin+':'+fqMax;
let r=bqScanRangeCache[key];
if(!r){
let lo=BQ_MIN,hi=BQ_MAX;
while(lo<=BQ_MAX&&BQ_FQ_HI[lo]<fqMin)lo++;
while(hi>=BQ_MIN&&BQ_FQ_LO[hi]>fqMax)hi--;
r=bqScanRangeCache[key]={lo,hi};
}
return r;
}
const R1_END=0x8000;
let bqCountFeasibility=null,bqFeasWork=null;
function advanceBqCountFeasibility(untilR1){
if(bqCountFeasibility)return true;
if(!bqFeasWork){
const keys=Object.keys(RANKS),acc={};
for(const k of keys)acc[k]={minTotal:Infinity,minGroup:Infinity,zero:false};
bqFeasWork={keys,acc,pre:new Int32Array(BQ_MAX+2),r1:0};
}
const w=bqFeasWork,pre=w.pre;
const cnt=(lo,hi)=>hi<lo?0:pre[hi]-pre[lo-1];
const end=untilR1<R1_END?untilR1:R1_END;
for(;w.r1<end;w.r1++){
pre.fill(0);
for(let bq=BQ_MIN;bq<=BQ_MAX;bq++)pre[calcFinalQuality(bq,w.r1)]++;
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
if(w.r1<R1_END)return false;
bqCountFeasibility=w.acc;
bqFeasWork=null;
return true;
}
function getBqCountFeasibility(){
if(!bqCountFeasibility)advanceBqCountFeasibility(R1_END);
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
function timerToR1R3(timer){
const x1=lcg(timer);
return{r1:atFromRng(x1),r3:atFromRng(lcg(lcg(x1)))};
}
function forEachLocation(seed,fqMin,fqMax,addLoc){
let emptyTimers=0;
const timers=getSeedTimers(seed),scan=getBaseQScanRange(fqMin,fqMax);
for(const timer of timers){
const{r1,r3}=timerToR1R3(timer);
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
const{fqMin,fqMax}=RANKS[rStr]||{fqMin:BQ_MIN,fqMax:BQ_MAX};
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
if(!(typeof seed==='number'&&seed%1===0)||seed<0||seed>LOCATION_SEED_MAX||targetRankKey==null)return null;
if(!peekLocDataCached(seed,targetRankKey)){
_cachedLocData=calcLocations(seed,targetRankKey);
_cachedLocSeed=seed;
_cachedLocRankKey=targetRankKey;
}
return _cachedLocData;
}
function matchesLocationBQ(locData,locNum,targetLocNum,targetBqNum){
const bqs=locData&&locData.seenLocations[locNum];
return!!bqs
&&(targetLocNum===null||locNum===targetLocNum)
&&(targetBqNum===null||bqs.has(targetBqNum));
}
function hex2(n){return n.toString(16).toUpperCase().padStart(2,'0');}
function hex4(n){return n.toString(16).toUpperCase().padStart(4,'0');}
function dispName(eng){return DISPLAY_LANG!=='EN'?eng.mapNameJP:eng.mapName;}
function dispBoss(eng){return DISPLAY_LANG!=='EN'?eng.bossNameJP:eng.bossName;}
function buildOnlyMonExpectedStr(conds){
if(!(conds&&conds.onlyMon))return'';
let name=conds.onlyMon;
if(DISPLAY_LANG!=='EN')for(const id in MONSTER_DB)if(MONSTER_DB[id].en===conds.onlyMon){name=MONSTER_DB[id].jp;break;}
return name+EL_ONLY;
}
function resolveRankKey(rStr,rankNum){
return RANKS[rStr]?rStr:rankNum!==undefined&&RANKS[rankNum]?rankNum:null;
}
const rankInfoList=ranks=>ranks.map(rank=>{const rStr=hex2(rank);return{rank,rStr,targetRankKey:resolveRankKey(rStr,rank)};});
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
return!!(conds&&conds.onlyMon)&&['2','3','4','PARTIAL_NONE'].includes(conds.elist);
}
function checkOnlyMonPossible(searchEngine,conds){
if(!(conds&&conds.onlyMon))return true;
const baseMR=searchEngine.monsterRank,maxFloorMR=floorMRAt(baseMR,searchEngine.floorCount-1);
for(let fMR=baseMR;fMR<=maxFloorMR;fMR++)if(matchesOnlyMonFloor(searchEngine.details[3],fMR,conds.onlyMon))return true;
return false;
}
function allBqsD(bqs){
for(const bq of bqs)if(bq<BQ_D_MIN)return false;
return true;
}
function checkLocationBQ(seed,conds,searchFilterLoc,targetRankKey){
const filters=conds.locFilters||getLocationBQFilters(conds);
const{location,baseQ,valid}=filters;
if(!valid)return false;
const bqCount=conds.bqCount||"";
if(location===null&&baseQ===null&&!searchFilterLoc&&!bqCount)return true;
if(seed>LOCATION_SEED_MAX||targetRankKey==null)return false;
const locData=getLocDataCached(seed,targetRankKey);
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
function checkUltimateCondsMatch(engine,seed,targetRankKey,conds,searchFilterLoc){
resetLocationCache();
return checkBasicConds(engine,conds)&&checkLocationBQ(seed,conds,searchFilterLoc,targetRankKey);
}
function makeDBadge(dValue){
return dValue>0?` <span class="flag-d">${dValue}</span>`:'';
}
function getElistMonsterBadge(envType,floorMR,targetCount){
const names=[];
for(const[id,at]of getSpawnList(envType,floorMR)){
if(at===undefined)continue;
if(MONSTER_DB[id])names.push(getMonsterDisplayName(id));
if(names.length===targetCount)break;
}
return names.length?`<br><span style="display:inline-block;color:#aaa;font-size:11px;">${names.join(' + ')}</span>`:'';
}
function evalElistFloorHit(searchEngine,f,info,elistCond,onlyMon,isCombinedSearch,onlyMonExpectedStr){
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
info.onlyHit=isCombinedSearch?isElistHit&&matchesOnlyMonFloor(searchEngine.details[3],info.floorMR,onlyMon):onlyMon&&info.state.includes(onlyMonExpectedStr);
return info;
}
function noteElistHit(result,info,envType){
const{floor,floorMR,targetCount,isElistHit}=info;
const monBadge=targetCount&&isElistHit?getElistMonsterBadge(envType,floorMR,targetCount):'';
result.specialHitDetails.push(`B${floor}F: ${info.state}${makeDBadge(info.dValue)}${monBadge}`);
if(result.jumpToFloor===-1)result.jumpToFloor=floor-1;
if(info.dValue>0)result.hasMatchedD=true;
}
function checkElistAndD(searchEngine,conds,searchOnlyWithD,_onlyMonExpectedStr){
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
const info=getFloorElistInfo(searchEngine,f);
if(!info.state)continue;
if(info.dValue>0)hasAnyD=true;
const{isElistHit,onlyHit}=evalElistFloorHit(searchEngine,f,info,elist,conds.onlyMon,isCombinedSearch,_onlyMonExpectedStr);
const isHit=isCombinedSearch?onlyHit:multi||isElistHit||onlyHit;
if((isHit||!elist&&!conds.onlyMon)&&(!searchOnlyWithD||info.dValue>0))result.floors.push(info);
if(!isHit)continue;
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
else if(searchOnlyWithD&&(elist||conds.onlyMon)&&!multi&&!result.hasMatchedD)result.match=false;
return result;
}
const ANOM_RULE={
__proto__:null,
tkb:{i18n:'TKB1_1',test:s=>[s.first.tkb!==-1,s.first.tkb]},
chamber:{i18n:'TKB2_1',iso:true,test:s=>[s.first.chamber!==-1,s.first.chamber]},
multi_chamber:{i18n:'TKB2_2',iso:true,test:s=>[s.chamberFloors>=2,s.first.chamber]},
multi_region:{i18n:'TKB2_3',iso:true,test:s=>[s.first.multiRegion!==-1,s.first.multiRegion]},
tkb_chamber:{i18n:'TKB1_2',iso:true,test:s=>[s.first.combo!==-1,s.first.combo]},
nochest:{i18n:'TKB1_3',test:s=>[s.first.nochest!==-1,s.first.nochest]},
stair:{i18n:'TKB3_0',test:s=>[s.first.stair!==-1,s.first.stair]},
ghost:{i18n:'TKB3_1',test:s=>[s.first.ghost!==-1,s.first.ghost]},
softlock:{i18n:'TKB3_2',test:s=>[s.first.softlock!==-1,s.first.softlock]}
};
const ghostLineHtml=(f,at)=>`<span class="an-ghost" data-f="${f}">B${f+1}F ${TKB3_1}: ${at}</span>`;
function checkAnomalies(searchEngine,conds){
const result={match:true,anomalyDetails:[],jumpToFloor:-1};
const key=conds.anomaly;
if(key==="")return result;
const rule=ANOM_RULE[key],skipIso=!(rule&&rule.iso),det=result.anomalyDetails;
const first={tkb:-1,nochest:-1,chamber:-1,stair:-1,ghost:-1,softlock:-1,multiRegion:-1,combo:-1};
const mark=(k,f)=>{if(first[k]===-1)first[k]=f;};
let chamberFloors=0;
for(let f=0;f<searchEngine.floorCount;f++){
const fl=`B${f+1}F `;
if(key==='softlock'){
if(searchEngine.isStairOverflow[f]){
det.push(`<span class="an-lock">${fl}${TKB3_2}</span>`);
mark('softlock',f);
}
continue;
}
if(key==='ghost'){
const gs=[];
scanGhostStairs(searchEngine.di[f],gs);
if(gs.length>0){
const at=gs.join(', ');
det.push(ghostLineHtml(f,at));
(result.ghost||(result.ghost=[])).push([f,at]);
mark('ghost',f);
}
continue;
}
const anom=getFloorAnomalies(searchEngine,f,skipIso);
if(anom.hasInaccessibleStair){
det.push(`<span class="an-stair">${fl}${TKB3_0}</span>`);
mark('stair',f);
}
if(anom.hasInaccessibleChest){
if(anom.totalChests===1){
det.push(`<span class="an-empty">${fl}${TKB1_3}</span>`);
mark('nochest',f);
}else{
det.push(`<span class="an-chest">${fl}${TKB1_1}</span>`);
}
mark('tkb',f);
}
if(anom.hasChamber){
chamberFloors++;
if(anom.isolatedRegions.length>=2)mark('multiRegion',f);
const countBadges=anom.isolatedRegions.map(size=>`<span class="k12">${size}</span>`).join('');
det.push(`<span class="an-chamber">${fl}${TKB2_1} ${countBadges}</span>`);
mark('chamber',f);
if(key==='tkb_chamber'&&anom.hasInaccessibleChest&&hasChestInChamber(searchEngine,f))mark('combo',f);
}
}
if(rule){
const[ok,jump]=rule.test({first,chamberFloors});
if(ok)result.jumpToFloor=jump;
else result.match=false;
}
return result;
}
function rankCanDropInMRRange(r,numMin,numMax){
for(let num=numMin;num<=numMax;num++){
if(r>=TableF[(num-1)*4+1]&&r<=TableF[(num-1)*4+2])return true;
}
return false;
}
function getRankSMRInfo(rank,conds){
const c=conds||{},outside=(v,lo,hi)=>v<lo||v>hi;
if(hasConditionValue(c.bq)){
const bq=parseBaseQuality(c.bq),rankInfo=RANKS[hex2(rank)];
if(Number.isNaN(bq)||rankInfo&&(BQ_FQ_HI[bq]<rankInfo.fqMin||BQ_FQ_LO[bq]>rankInfo.fqMax))return null;
}
const[minSMR,maxSMR]=row4(TableC,8,rank,[1,9]);
if(c.monster&&outside(parseInt(c.monster),minSMR,maxSMR))return null;
const[floorLo,floorHi]=row4(TableB,9,rank,[2,16]);
if(c.depth&&outside(parseInt(c.depth),floorLo,floorHi))return null;
if(c.depth2&&parseInt(c.depth2)>floorHi)return null;
const[minBoss,maxBoss]=row4(TableD,9,rank,[1,12]);
if(c.boss&&outside(parseInt(c.boss),minBoss,maxBoss))return null;
if(c.lv){
const pick=(v,dft)=>v?parseInt(v):dft,clampLv=v=>v<1?1:v>99?99:v;
const base=(b,d,s)=>(b+d+s-4)*3;
const lvLo=clampLv(base(pick(c.boss,minBoss),pick(c.depth,floorLo),pick(c.monster,minSMR))-5);
const lvHi=clampLv(base(pick(c.boss,maxBoss),pick(c.depth,floorHi),pick(c.monster,maxSMR))+5);
if(outside(parseInt(c.lv),lvLo,lvHi))return null;
}
return{minSMR,maxSMR,maxFloorCount:c.depth?parseInt(c.depth):floorHi,minBoss,maxBoss};
}
function isBqCountRankPossible(rank,mode){
const key=hex2(rank),info=RANKS[key];
if(!info)return true;
if(mode==='D'||mode==='Dp')return info.fqMax>=BQ_D_FQ;
if(mode==='1p'&&isQuest015InFQRange(QUEST015_EXC.seed,info.fqMin,info.fqMax))return true;
const f=getBqCountFeasibility()[key];
if(mode==='0'||mode==='0p')return f.zero;
return(mode==='1'?f.minTotal:f.minGroup)===1;
}
function sharedRankFilter(ranksToSearch,conds,isBugSearch=false){
if(!getLocationBQFilters(conds).valid)return[];
if(conds.bqCount)ranksToSearch=ranksToSearch.filter(rank=>isBqCountRankPossible(rank,conds.bqCount));
if(!conds.onlyMon&&!conds.monster&&!hasConditionValue(conds.bq)&&!conds.hasBoxCond&&!conds.prefix&&!conds.suffix&&!conds.lv&&!conds.depth&&!conds.depth2&&!conds.boss)return ranksToSearch;
return ranksToSearch.filter(rank=>{
const info=getRankSMRInfo(rank,conds);
if(!info)return false;
const{minSMR,maxSMR,maxFloorCount,minBoss,maxBoss}=info;
if(conds.prefix&&!rowsHit(TableH,5,minSMR,maxSMR,parseInt(conds.prefix)))return false;
if(conds.suffix&&!rowsHit(TableI,4,minBoss,maxBoss,parseInt(conds.suffix)))return false;
const maxFloor=isBugSearch?15:maxFloorCount-1;
if(conds.hasBoxCond){
const maxPossibleNum=floorMRAt(maxSMR,maxFloor);
for(let r=10;r>=1;r--)if(conds.reqBox[r]>0&&!rankCanDropInMRRange(r,minSMR,maxPossibleNum))return false;
}
if(!conds.onlyMon)return true;
const targetEnv=conds.env?parseInt(conds.env):0;
const smrStart=conds.monster?parseInt(conds.monster):minSMR,smrEnd=conds.monster?parseInt(conds.monster):maxSMR;
for(let env=1;env<=5;env++){
if(targetEnv&&env!==targetEnv)continue;
for(let fMR=1;fMR<=12;fMR++){
if(!matchesOnlyMonFloor(env,fMR,conds.onlyMon))continue;
for(let smr=smrStart;smr<=smrEnd;smr++)if(fMR>=smr&&fMR<=floorMRAt(smr,maxFloor))return true;
}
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
function filterMapRanksBySMRAndChest(ranksToSearch,conds,chestRankGroups,targetFloorOffset){
return ranksToSearch.filter(rank=>{
const info=getRankSMRInfo(rank,conds);
if(!info)return false;
if(!chestRankGroups||chestRankGroups.length===0)return true;
let minFloor=0,maxFloor=info.maxFloorCount-1;
if(targetFloorOffset!=null){
minFloor=maxFloor=targetFloorOffset*4;
if(info.maxFloorCount<=minFloor)return false;
}
const minNum=floorMRAt(info.minSMR,minFloor),maxNum=floorMRAt(info.maxSMR,maxFloor);
return chestRankGroups.every(group=>group.some(r=>rankCanDropInMRRange(r,minNum,maxNum)));
});
}
const chestRankFilter=(chestRanks,off)=>(ranks,conds)=>filterMapRanksBySMRAndChest(ranks,conds,[chestRanks],off);
const DEFAULT_USER_DEFT=999;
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
function getATPair(seed,N){
const s=advanceATRng(seed,N);
return{atN:atFromRng(s),atN1:atFromRng(lcg(s))};
}
const DEFAULT_RARE_RATE=256,DEFAULT_NORMAL_RATE=128;
function dropATThreshold(inverseRate){return inverseRate>0?Math.floor(32768/inverseRate):-1;}
function thiefATThreshold(inverseRate,level){if(!(inverseRate>0)||!(level>0))return-1;return Math.floor(32767/Math.floor(inverseRate*100/level))+1;}
function passesATThreshold(at,threshold){return at<=threshold;}
function LocaHtmlFromData(locData,conds){
if(!locData||locData.outputOrder.length===0)return"";
const{location,baseQ,valid,data,firstMatch}=conds&&conds.locFilters||getLocationBQFilters(conds);
if(!valid)return"";
const matchedLocs=[];
const start=data===locData?firstMatch:-1;
for(let i=Math.max(0,start);i<locData.outputOrder.length;i++){
const loc=locData.outputOrder[i].location;
if(i===start||location===null&&baseQ===null||matchesLocationBQ(locData,loc,location,baseQ)){
matchedLocs.push(hex2(loc));
if(location!==null)break;
}
}
return matchedLocs.length>0
?`<span class="loc-tag">${matchedLocs.join(' / ')}</span>`:"";
}
function getLocHtmlCached(seed,targetRankKey,conds){
return LocaHtmlFromData(getLocDataCached(seed,targetRankKey),conds);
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
(specialHitDetails.length>0?`<div class="mt4">${specialHitDetails.map(specialTagHtml).join('<br>')}</div>`:'')
+(anomalyDetails.length>0?`<div class="an-list">${anomalyDetails.join('')}</div>`:'');
function buildSeedCardHtml({searchEngine,seed,rStr,targetRankKey,conds,match,mid='',tail=''}){
const{boxHtml,elistResult,anomResult}=match;
const locHtml=getLocHtmlCached(seed,targetRankKey,conds);
return`${seedTagHtml(seed)}${rankTagHtml(rStr)}<br>
<span style="color:#0ff;font-size:11px">${dispName(searchEngine)}</span>${locHtml}${mid}
<div class="mt4">${boxHtml}</div>${matchTagsHtml(elistResult,anomResult)}${tail}`;
}
const matchJumpFloor=(elistResult,anomResult)=>elistResult.jumpToFloor!==-1?elistResult.jumpToFloor:anomResult.jumpToFloor;
function buildAtOffsetsHtml(foundOffsets){
return foundOffsets.map(o=>`<span class="at-offset">AT +${o.start} <span class="c888">[${o.valsHtml}]</span></span>`).join('<br>');
}
function formatBattleAtDiffs(context,start){
const{d1,d2,d4}=battleATBudgets(context,start);
return`${siFormatAT(d1)} / ${siFormatAT(d2)} / ${siFormatAT(d4)}`;
}
function buildBattleAtDiffsHtml(foundOffsets,context){
const lines=foundOffsets.map(o=>
`<span class="at-dynamic-battle" data-target="${o.start}" style="font-size:11px;text-shadow:0 0 2px rgba(255,170,0,0.5);">${formatBattleAtDiffs(context,o.start)}</span>`
).join(`<br><span style="color:transparent;font-size:11px;">${H06} </span>`);
return`<span style="color:#fa0;margin-left:12px;font-size:11px;">${H06} ${lines}</span>`;
}
function buildAtInfoCardHtml(seed,N,atinfo,job){
const{atN,atN1,deft,offsets,frame}=atinfo;
const diffsHtml=offsets?buildBattleAtDiffsHtml(offsets,frame):'';
const patHtml=offsets?buildAtPatternBoxHtml(job.patternName,job.probText,buildAtOffsetsHtml(offsets)):'';
const{color:deftColor,label:deftLabel}=formatDeftness(atN1,deft);
const card=`<div class="at-m-card" data-seed="${seed}" style="margin-top:4px;padding:5px 8px;background:#0a1a1a;border:1px solid #055;border-radius:3px;">
<span style="color:#4c4;font-size:11px;"><span class="at-m-atn-label">AT[${N}]: </span><span class="at-m-atval">${atN}</span></span>
<strong class="at-dynamic-mon" data-at="${atN}" style="color:#f8f;margin-left:8px;font-size:11px;text-shadow:0 0 2px rgba(255,136,255,0.5);"></strong>
<br><span class="at-m-deft" style="color:${deftColor};display:inline-block;margin-top:4px;font-size:11px;">${G18} ${deftLabel}</span>${diffsHtml}</div>`;
return job.kind==='atPattern'?patHtml+'\n'+card:card+patHtml;
}
function buildAtPatternBoxHtml(patternName,probText,offsetsHtml){return`<div style="margin-top:4px;padding:4px 8px;background:#111;border:1px solid #333;border-radius:4px;"><span style="color:#fa0;font-size:11px;font-weight:bold;">${patternName} (${probText})</span><br>${offsetsHtml}</div>`;}
const SI_PATTERN_INDICES=Object.fromEntries(AT_O.map(([k,,p])=>[k,p]));
function rollDropSlot(nextAT,rareThreshold,normalThreshold){
const rareVal=nextAT(),rareHit=passesATThreshold(rareVal,rareThreshold);
const normalVal=rareHit?null:nextAT();
return{rareVal,rareHit,normalVal,normalHit:normalVal!==null&&passesATThreshold(normalVal,normalThreshold)};
}
function forEachDropSlot(gSize,tLevels,visit){
for(let bk=0;bk<=4;bk++){
if(bk&&!(tLevels[bk-1]>0))continue;
for(let m=0;m<gSize;m++)visit(m,bk);
}
}
function dropRarities(hexes){
const mds=hexes.map(hx=>MONSTER_DB[hx]);
return{rare:mds.map(md=>md?md.d[3]:DEFAULT_RARE_RATE),norm:mds.map(md=>md?md.d[1]:DEFAULT_NORMAL_RATE)};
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
if(!i&&filter&&filter.requireFirst&&!(filter.normal?draw.normalHit:draw.rareHit))return null;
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
if(!patterns)return false;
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
for(let bits=0;bits<accept.length;bits++){
let at=0;const hits=[];
const nextAT=()=>{const pos=at++;return pos<length&&(bits&(1<<(length-1-pos)))?0:1;};
while(at<length){
const first=at+1,draw=rollDropSlot(nextAT,0,0);
if(normal?draw.normalHit:draw.rareHit)hits.push(first+(normal?1:0));
}
accept[bits]=siMatchesPattern(hits,candidates)?1:0;
}
return{length,mask:(1<<length)-1,accept};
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
function scanSeedForAtPattern(seed,maxSteps,threshold,pType,minStart){
const valsBuffer=new Int32Array(10),rows=AT_PATTERN_TABLES[pType]||[],foundByStart=new Map();
const skip=maxSteps<=50?0:37;
const effMinStart=skip?minStart:1;
let rng=advanceATRng(seed,skip),historyBits=0,validCount=0;
for(let step=skip+1;step<=maxSteps;step++){
rng=lcg(rng);
const val=atFromRng(rng);
historyBits=((historyBits<<1)|(passesATThreshold(val,threshold)?1:0))&1023;
valsBuffer[step%10]=val;
validCount++;
for(const row of rows){
if(validCount<row.length||!row.accept[historyBits&row.mask])continue;
const startStep=step-row.length+1;
if(startStep>=effMinStart&&!foundByStart.has(startStep)){
foundByStart.set(startStep,{start:startStep,valsHtml:formatATPtnHTML(row.length,step,valsBuffer,historyBits)});
}
}
}
return{foundOffsets:[...foundByStart.values()].sort((a,b)=>a.start-b.start)};
}
function scanDropPatternStarts(seed,key,slots,firstStart,lastStart,limit){
const patterns=SI_PATTERN_INDICES[key];
if(!patterns||firstStart>lastStart||limit<1)return[];
const normal=AT_O[AT_PAT[key]-1][3],out=[];
const filter={normal,patterns,draws:[],requireFirst:true};
for(const p of patterns)if(p[0]!==(normal?2:1))filter.requireFirst=false;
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
job._onlyMonExpectedStr=buildOnlyMonExpectedStr(job.conds);
if(job.processor==='multibug')return;
engine.trackOverflow=job.conds.anomaly==='softlock'||job.conds.anomaly==='ghost';
if(job.processor==='fastest')engine.force16Floors=job.params.fastestMode==='maxtile'&&!job.params.metricConds&&!isElistMetric(job.params.metricType);
}
const CHEST_TIMER_OFFSET=5;
function itemRankFits(eng,p,conds,offset){
const rank=eng.MapRank;
const cache=p.rankFits||(p.rankFits=new Map());
if(!cache.has(rank))cache.set(rank,filterMapRanksBySMRAndChest([rank],conds,[p.chestRanks],offset).length>0);
return cache.get(rank);
}
const meetsQuickloadBasicReq=(eng,p,conds)=>eng.floorCount>=(p.isB9F?9:3)&&itemRankFits(eng,p,conds,p.isB9F?2:0);
const ITEM_BASIC_REQS={
free:(eng,p)=>eng.floorCount>=p.reqFloorCount,
quickload:meetsQuickloadBasicReq,
quickload9:meetsQuickloadBasicReq,
quickload9all:(eng,p,conds)=>eng.floorCount>=2&&itemRankFits(eng,p,conds,null),
third:(eng,p,conds)=>eng.floorCount>=(p.isS3?14:4)&&itemRankFits(eng,p,conds,p.isS3?3:0),
jfire:eng=>eng.monsterRank===9&&eng.floorCount>=9,
tk:eng=>eng.floorCount>=3,
};
const QL_MARK_5={sec:0,mk:'⑤',mkColor:'#7fd4ff'},QL_MARK_9={sec:4,mk:'⑨',mkColor:'#b19cd9'};
const getQuickloadMark=(p)=>(p.qlSec===0?QL_MARK_5:QL_MARK_9);
const quickloadItemSet=p=>p.checkSet||(p.checkSet=new Set(p.checkItems));
const QL_SOLO={sec:1,mk:STR_SOLO,mkColor:'#f9b'},QL_PARTY={sec:2,mk:STR_PARTY,mkColor:'#ffd700'};
function scanQuickloadFloors(eng,p,modeA,modeB){
const checkSet=quickloadItemSet(p),hitTypes=[],multi=[];
const useB10=p.wantAstar&&p.isB9F;
let firstHitFloor=-1,astarBoxes=null;
for(const f of useB10?[8,9]:p.targetFloors){
if(f>=eng.floorCount)continue;
const prefixStr=`B${f+1}F `;
let boxes=null,fHtml='';
for(let i=0;i<2;i++){
const mode=i===0?modeA:modeB;
if(!mode)break;
const names=eng.getFloorItemNames(f,mode.sec),hitIdx=[];
for(let b=0;b<names.length;b++)if(checkSet.has(names[b]))hitIdx.push(b);
if(hitIdx.length<p.reqCount)continue;
const line=`<span style="color:${mode.mkColor};font-size:11px">${prefixStr}${mode.mk} x${hitIdx.length}</span>`;
if(useB10)fHtml=fHtml?fHtml+'<br>'+line:line;
else hitTypes.push(line);
if(boxes===null)boxes=hitIdx;
}
if(boxes===null)continue;
if(useB10){
multi.push({jumpFloor:f,displayHtml:fHtml,astar:calcSameFloorChestChainCost(eng,f,boxes),isB10:f===9,isX3:boxes.length>p.reqCount});
}else if(firstHitFloor===-1){
firstHitFloor=f;
if(p.wantAstar)astarBoxes=boxes;
}
}
if(useB10)return multi.length?multi:null;
if(hitTypes.length===0)return null;
const res={jumpFloor:firstHitFloor,displayHtml:hitTypes.join('<br>')};
if(astarBoxes){
res.astar=calcSameFloorChestChainCost(eng,firstHitFloor,astarBoxes);
if(astarBoxes.length>p.reqCount)res.isX3=true;
}
return res;
}
function scanWpFirstTwo(eng,p,fIdx,uniSec,wpSet,soloColor,hits,soloIdx,partyIdx,partyNames){
const soloNames=uniSec==null?eng.getFloorItemNames(fIdx,1):partyNames;
let found=false;
const limit=Math.min(2,soloNames.length);
for(let b=0;b<limit;b++){
const s=soloNames[b],pp=partyNames[b];
const sHit=wpSet.has(s),pHit=pp===s?sHit:wpSet.has(pp);
if(!sHit&&!pHit)continue;
const t=uniSec!=null?`${uniSec+CHEST_TIMER_OFFSET}s`:(sHit&&pHit)?STR_BOTH:(pHit?STR_PARTY:STR_SOLO);
const color=uniSec!=null?getQuickloadMark(p).mkColor:t===STR_PARTY?"#ffd700":soloColor;
const rName=CHEST_RANK[eng.getBoxInfo(fIdx,b).rank]||'?';
hits.push(`<span style="color:${color};font-size:11px">B${fIdx+1}F ${rName}${b+1}: ${getDispItem(pHit?pp:s)} (${t})</span>`);
if(sHit)soloIdx.push(b);
if(pHit)partyIdx.push(b);
found=true;
}
return found;
}
const JFIRE_WP_SET=new Set(["Sainted soma"]);
function getWpChestCases(wpPartyIdx,wpSoloIdx){
const same=wpPartyIdx.length===wpSoloIdx.length&&wpPartyIdx.every((v,i)=>v===wpSoloIdx[i]);
if(same)return wpPartyIdx.length?[wpPartyIdx]:[];
const cs=[];
if(wpPartyIdx.length)cs.push(wpPartyIdx);
if(wpSoloIdx.length)cs.push(wpSoloIdx);
return cs;
}
function setRouteCosts(result,costs){
result.astar=minAstar(costs);
if(costs.length>1)result.astarText=costs.map(fmtStepD).join(' / ');
}
function setWpTargetAstar(eng,o,wpFloor,fIdx,wpPartyIdx,wpSoloIdx){
const d=eng.di[fIdx],tgt=[{g:fIdx,gx:d[17],gy:d[18]}];
const costs=getWpChestCases(wpPartyIdx,wpSoloIdx).map(bx=>calcCrossFloorChestRouteCost(eng,wpFloor,bx,tgt));
setRouteCosts(o,costs);
}
function checkTKThirdChest(eng,floor,checkSec,laterSec,targets,laterTargets,partyNames){
let valid=false,item="",rank="";
if(eng.floorCount>floor&&eng.getBoxCount(floor)>=3){
item=partyNames?partyNames[2]:eng.getBoxItem(floor,2,checkSec)[0];
rank=CHEST_RANK[eng.getBoxInfo(floor,2).rank]||'?';
valid=targets.includes(item)&&!laterTargets.includes(eng.getBoxItem(floor,2,laterSec)[0]);
}
return{valid,item,rank};
}
const DUNGEON_CHECKERS={
free:(eng,p)=>{
const groupHits=[],used=new Map(),total=p.groups.length;
let hopeless=false;
const place=i=>{
if(i===total)return true;
const g=p.groups[i],f=g.floor-1;
let taken=false;
hopeless=f>=eng.floorCount;
if(hopeless)return false;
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
const s0=g.timerVal===-1?0:Math.max(0,g.timerVal-CHEST_TIMER_OFFSET),s1=g.timerVal===-1?255:s0;
const itemSet=g.items&&(g.itemSet||(g.itemSet=new Set(g.items)));
for(let s=s0,tries=total-i;s<=s1&&tries;s++){
if(u&&u.has(s)){taken=true;continue;}
const itemEN=eng.getBoxItem(f,b,s)[0];
if(itemSet===null||itemSet.has(itemEN)){
tries--;
if(u)u.add(s);else used.set(key,new Set([s]));
groupHits[i]=`<span class="chest-hit">B${f+1}F ${CHEST_RANK[rank]}${b+1} `+`(${s+CHEST_TIMER_OFFSET}s): ${getDispItem(itemEN)}</span>`;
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
},
quickload:(eng,p)=>scanQuickloadFloors(eng,p,QL_SOLO,QL_PARTY),
quickload9:(eng,p)=>scanQuickloadFloors(eng,p,getQuickloadMark(p)),
quickload9all:(eng,p)=>{
const{sec,mk,mkColor}=getQuickloadMark(p);
const checkSet=quickloadItemSet(p),anchorSet=p.anchorSet||(p.anchorSet=new Set(p.anchorFloors)),hitFloors=[];
let anchorHit=false;
for(let f=0;f<eng.floorCount;f++){
const names=eng.getFloorItemNames(f,sec);
let cnt=0;
for(let b=0;b<names.length;b++)if(checkSet.has(names[b]))cnt++;
const isAnchor=anchorSet.has(f);
if(cnt>=(isAnchor?p.anchorThreshold:p.otherThreshold)){
hitFloors.push({f,cnt});
if(isAnchor)anchorHit=true;
}
}
const oneOK=!p.needOneWith||hitFloors.some(h=>h.cnt>=p.needOneWith);
if(hitFloors.length<2||(anchorSet.size>0&&!anchorHit)||!oneOK)return null;
const parts=hitFloors.map(h=>`<span style="color:${mkColor};font-size:11px">B${h.f+1}F ${mk} x${h.cnt}</span>`);
return{jumpFloor:hitFloors[0].f,displayHtml:parts.join('<br>')};
},
third:(eng,p)=>{
const[f1,f2]=p.targetFloors;
if(eng.getBoxCount(f1)<3||eng.getBoxCount(f2)<3)return null;
if(p.isS3&&(eng.getBoxInfo(f1,2).rank!==10||eng.getBoxInfo(f2,2).rank!==10))return null;
const p1=eng.getBoxItem(f1,2,2)[0],p2=eng.getBoxItem(f2,2,2)[0];
const r1=CHEST_RANK[eng.getBoxInfo(f1,2).rank]||'?',r2=CHEST_RANK[eng.getBoxInfo(f2,2).rank]||'?';
if(!p.checkItems.includes(p1)||!p.checkItems.includes(p2))return null;
const res={
jumpFloor:f1,
displayHtml:`<span style="color:${p.colorStyle};font-size:11px">B${f1+1}F ${r1}3: ${getDispItem(p1)}<br>B${f2+1}F ${r2}3: ${getDispItem(p2)}</span>`
};
if(p.wantAstar){
const d1=eng.di[f1],d2=eng.di[f2];
const sumLegs=(...legs)=>legs.some(v=>v==null)?null:legs.reduce((a,b)=>a+b,0);
const prefix=calcWalkCostUpToFloor(eng,f1);
const forward=sumLegs(
prefix,
calcPointWalkCost(eng,f1,d1[4],d1[5],d1[17],d1[18]),
calcCrossFloorLegCost(eng,f1,d1[17],d1[18],f2,d2[17],d2[18])
);
const reverse=sumLegs(
prefix,
calcCrossFloorLegCost(eng,f1,d1[4],d1[5],f2,d2[17],d2[18]),
calcCrossFloorLegCost(eng,f2,d2[17],d2[18],f1,d1[17],d1[18])
);
setRouteCosts(res,[forward,reverse]);
res.astarTitle=''+T('Forward / Reverse full A* route','順走 / 逆走完整 A* 路線','順走 / 逆走の完全 A* ルート');
}
return res;
},
jfire:(eng,p)=>{
const uniSec=p.qlSec;
const checkSec=uniSec==null?2:uniSec;
const SOMA="Sainted soma",ELIXIR="Sage's elixir";
const b9=eng.getFloorItemNames(8,checkSec);
const b10=p.wantAstar&&eng.floorCount>9&&eng.getFloorItemNames(9,checkSec);
const scanWp=(wpFloor,partyNames,chooseShortest)=>{
const wpHits=[],wpSoloIdx=[],wpPartyIdx=[];
if(partyNames[2]===SOMA||!scanWpFirstTwo(eng,p,wpFloor,uniSec,JFIRE_WP_SET,"#f9d",wpHits,wpSoloIdx,wpPartyIdx,partyNames))return null;
let best=null;
for(let fIdx=8;fIdx<=wpFloor+1&&fIdx<eng.floorCount;fIdx++){
if(eng.getBoxCount(fIdx)<3||eng.getBoxInfo(fIdx,2).rank!==10)continue;
const pItem=fIdx===8?b9[2]:fIdx===9&&b10?b10[2]:eng.getBoxItem(fIdx,2,checkSec)[0];
if(pItem!==SOMA&&pItem!==ELIXIR)continue;
const target={det:`B${fIdx+1}F S3: ${getDispItem(pItem)}`};
if(p.wantAstar)setWpTargetAstar(eng,target,wpFloor,fIdx,wpPartyIdx,wpSoloIdx);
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
},
tk:(eng,p)=>{
const wpSet=p.wpSet||(p.wpSet=new Set(p.wpTargets)),wpHits=[],wpSoloIdx=[],wpPartyIdx=[];
const uniSec=p.qlSec;
const shift=uniSec==null?0:uniSec-2;
const checkWp=(fIdx,names)=>scanWpFirstTwo(eng,p,fIdx,uniSec,wpSet,"#f9b",wpHits,wpSoloIdx,wpPartyIdx,names);
const names3=eng.getFloorItemNames(2,2+shift);
const wp3=checkWp(2,names3);
if(p.isMonsterBox){
if(!wp3||names3.length<3)return null;
const b3Rank=CHEST_RANK[eng.getBoxInfo(2,2).rank]||'?';
for(let s=p.minSec+shift;s<=p.maxSec+shift;s++){
if(eng.getBoxItem(2,2,s)[0]!==p.targetItem)continue;
const matDet=`B3F ${b3Rank}3 (${s+CHEST_TIMER_OFFSET}s): ${getDispItem(p.targetItem)}`;
const res={jumpFloor:2,displayHtml:`${wpHits.join('<br>')}<br><span style="color:#f66;font-size:11px;font-weight:bold;">${matDet}</span>`,specialStyle:"1px solid #f66"};
if(p.wantAstar)setWpTargetAstar(eng,res,2,2,wpPartyIdx,wpSoloIdx);
return res;
}
return null;
}
const names4=!wp3&&eng.floorCount>3&&eng.getFloorItemNames(3,2+shift);
const wpFloor=wp3?2:names4&&checkWp(3,names4)?3:-1;
if(wpFloor===-1)return null;
const strict=p.strictMatTargets,targetsFor=fl=>p.isMillionaire&&wpFloor!==fl?p.broadMatTargets:strict;
const checkSec=(p.isMillionaire?2:8)+shift;
const labelText=p.isMillionaire?"":`(${checkSec+CHEST_TIMER_OFFSET}s)`;
const b3=checkTKThirdChest(eng,2,checkSec,20+shift,targetsFor(2),strict,p.isMillionaire&&names3);
const b4=checkTKThirdChest(eng,3,checkSec,20+shift,targetsFor(3),strict,p.isMillionaire&&names4);
if(!b3.valid&&!b4.valid)return null;
const c2Met=b3.valid&&b4.valid;
const det=(name,c)=>`${name} ${c.rank}3 ${labelText}: ${getDispItem(c.item)}`;
const matDet=c2Met?det('B3F',b3)+'<br>'+det('B4F',b4):b3.valid?det('B3F',b3):det('B4F',b4);
const res={jumpFloor:wpFloor,displayHtml:`${wpHits.join('<br>')}<br><span class="route-note">${matDet}</span>`,specialStyle:c2Met?"1px solid #fa0":""};
if(p.wantAstar){
const t3=b3.valid?{g:2,gx:eng.di[2][17],gy:eng.di[2][18]}:null;
const t4=b4.valid?{g:3,gx:eng.di[3][17],gy:eng.di[3][18]}:null;
const routes=c2Met?[[t3],[t4],[t3,t4]]:[[t3||t4]];
const cases=getWpChestCases(wpPartyIdx,wpSoloIdx);
const costs=bx=>routes.map(targets=>calcCrossFloorChestRouteCost(eng,wpFloor,bx,targets));
setRouteCosts(res,cases.length===1?costs(cases[0]):cases.map(bx=>minAstar(costs(bx))));
}
return res;
}
};
function countFloorTiles(eng,f){
const di=eng.di[f];
const W=di[2],H=di[3];
if(W<=0||H<=0)return 0;
let count=0;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(walkable(di[(y<<4)+x+792]))count++;}
return count;
}
const MAXTILE_DIMS=[16,15,14,13,12,11,10];
const MAXTILE_REP_FLOORS=[0,4,8,12];
const MAXTILE_CHEST_VARIANT_FLOORS=[2,3];
const MAXTILE_EDGE_FLOORS=[1,2,3,5,6,7,9,10,11,13,14,15];
const METRIC_TOP=10;
const GHOST_TOP=50;
function listMetricSampleFloors(eng,includeChestVariants,edgeSeed){
const floors=MAXTILE_REP_FLOORS.slice();
if(includeChestVariants)floors.push(...MAXTILE_CHEST_VARIANT_FLOORS);
if(eng.MapSeed===edgeSeed)floors.push(...MAXTILE_EDGE_FLOORS);
return[...new Set(floors)];
}
function findFloorMaxChamberArea(eng,f){
const a=getFloorAnomalies(eng,f);
let mx=0;for(const s of a.isolatedRegions)if(s>mx)mx=s;
return mx>=3?mx:null;
}
function countFloorGhostStairs(eng,f,gs){
const c=scanGhostStairs(eng.di[f],gs);
return c>0?c:null;
}
const readFloorElistOfs=(eng,f)=>parseInt(getFloorElistInfo(eng,f).hex,16);
function countFloorFlag0(eng,f){
const d=getFloorElistInfo(eng,f).dValue;
return d>0?d:null;
}
function collectMetricPerFloor(eng,metricFn,floors){
const out=[],fc=eng.floorCount;
const gs=metricFn===countFloorGhostStairs?[]:null;
for(const f of floors){
if(f>=fc)continue;
const di=eng.di[f];const W=di[2],H=di[3];
if(W<=0||H<=0||W!==H||!MAXTILE_DIMS.includes(W))continue;
if(gs)gs.length=0;
const val=metricFn(eng,f,gs);
if(val!=null)out.push({f,val,dim:W+'x'+H,at:gs?ghostLineHtml(f,gs.join(', ')):''});
}
return out;
}
const spawnBytes=rows=>rows.length*28+rows.g;
function collectElistOfsPerFloor(eng,ranks,smallest){
let deepest=null;
const maps=ranks.map(rank=>{
eng.MapRank=rank;
eng.calculateDetail(true);
const map={rank,floors:eng.floorCount,mr:eng.monsterRank};
if(!deepest||map.floors>deepest.floors)deepest=map;
return map;
});
eng.MapRank=deepest.rank;
eng.calculateDetail(true);
const env=eng.details[3],out=[];
for(let f=0;f<deepest.floors;f++){
let best=null,bytes=0;
for(const map of maps){
if(f>=map.floors)continue;
const n=spawnBytes(getSpawnList(env,floorMRAt(map.mr,f)));
if(!best||(smallest?n<bytes:n>bytes)){best=map;bytes=n;}
}
needFloor(eng,f);
eng.details[2]=best.mr;
const{hex}=getFloorElistInfo(eng,f),W=eng.getFloorWidth(f);
out.push({f,val:parseInt(hex,16),hex,rStr:hex2(best.rank),fc:best.floors,dim:W+'x'+W});
}
return out;
}
function keepTopFloors(job,seed,rows,metric){
const tops=job.metricTops||(job.metricTops={}),smallest=isMinMetric(metric),ghost=metric==='maxghost',limit=ghost?GHOST_TOP:METRIC_TOP;
const seen=job.metricSeen||(job.metricSeen={seed:-1,costs:[]});
if(seen.seed!==seed){seen.seed=seed;seen.costs.length=0;}
return rows.filter(({f,val,dim})=>{
const cost=smallest?val:-val;
if(cost>=seen.costs[f])return false;
seen.costs[f]=cost;
if(metric==='maxiso')return true;
const group=ghost?'':dim,top=tops[group]||(tops[group]={best:new Map(),last:Infinity});
const key=(seed+f+1)*32+parseInt(dim),cur=top.best.get(key);
if(cost>top.last||cost>cur)return false;
if(cost===cur)return true;
top.best.set(key,cost);
const costs=[...top.best.values()].sort((a,b)=>a-b);
if(costs.length>limit)for(const[k,c]of top.best)if(c===costs[limit]){top.best.delete(k);break;}
if(costs.length>=limit)top.last=costs[limit-1];
return true;
});
}
function buildFastestMapHtml(eng,hideFloors,upToFloor){
const fcAll=eng.floorCount;if(fcAll<=0)return null;
const hasLimit=upToFloor>=0;
const limit=hasLimit?Math.min(upToFloor,fcAll):fcAll;
const pf=hideFloors?null:new Array(limit);
const sum=calcWalkCostUpToFloor(eng,limit,pf);
if(sum===null)return null;
let html=`<div class="mt4"><span style="color:#ffc90e;font-weight:bold;font-size:14px">${fmtStep(sum)}</span></div>`;
if(pf){
const floors=pf.map((c,f)=>{const isGoal=(!hasLimit&&f===limit-1);return`<span style="color:${isGoal?'#fc6':'#9ab'}">B${f+1}F${isGoal?'✦':''}<b style="color:#cde">${fmtStep(c)}</b></span>`;}).join('<span style="color:#445"> · </span>');
html+=`<div style="margin-top:3px;font-size:11px;font-family:monospace;line-height:1.7">${floors}</div>`;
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
function evaluateMapSearchConditions(engine,seed,targetRankKey,job){
const{conds,searchFilterLoc,params}=job;
const fastest=job.processor==='fastest';
const searchOnlyWithD=params?params.searchOnlyWithD:job.searchOnlyWithD;
engine.calculateDetail(true);
if(!checkUltimateCondsMatch(engine,seed,targetRankKey,conds,searchFilterLoc))return null;
if(fastest&&params.fastestMode==='map'&&!params.slowest&&engine.details[0]===12&&parseInt(conds.boss)!==12)return null;
if(!checkOnlyMonPossible(engine,conds))return null;
if(fastest||needsMapGeneration(conds,searchOnlyWithD))engine.createDungeonDetail();
const boxHtml=ChestHtml(engine,conds);
if(boxHtml===null)return null;
const elistResult=checkElistAndD(engine,conds,searchOnlyWithD,job._onlyMonExpectedStr);
if(!elistResult.match)return null;
const anomResult=checkAnomalies(engine,conds);
if(!anomResult.match)return null;
return{boxHtml,elistResult,anomResult};
}
const SPECIAL_MIN_SIZE=14;
function needFloor(eng,f){if(!eng.floorSlot||!eng.floorSlot[f])eng.createFloor(f);}
function canFloorMatch(eng,f,elistCond,onlyMon){
const env=eng.details[3],floorMR=floorMRAt(eng.details[2],f);
if(onlyMon&&!matchesOnlyMonFloor(env,floorMR,onlyMon))return false;
if(elistCond==='SIZE_15')return eng.getFloorWidth(f)===15;
return elistCond!=='4'||getSpawnList(env,floorMR).length===8;
}
let maxSpawnBytes=0;
for(const floors of Object.values(SPAWN_DB))for(const rows of Object.values(floors))maxSpawnBytes=Math.max(maxSpawnBytes,spawnBytes(rows));
function canFloorBeSpecial(eng,f,job){
const memo=job.seedFloors||(job.seedFloors={seed:-1,able:[]});
if(memo.seed!==eng.MapSeed){
memo.seed=eng.MapSeed;
memo.able.length=0;
}
if(memo.able[f]===undefined){
needFloor(eng,f);
const slot=eng.floorSlot[f],{A,B,D}=slot.elist||(slot.elist=elistTileStats(eng.di[f]));
memo.able[f]=D>0||A+4+B*8+maxSpawnBytes>=0x2B34;
}
return memo.able[f];
}
function matchHostBoxes(eng,bugFloors,reqBox){
const baseMR=eng.details[2],counts=eng.details2;
const ranks=[],left=[];
for(let r=1;r<=10;r++){
if(!(reqBox[r]>0))continue;
let max=0;
for(let f=2;f<bugFloors;f++){
const mr=floorMRAt(baseMR,f);
if(rankCanDropInMRRange(r,mr,mr))max+=3;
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
if(rankCanDropInMRRange(r,mr,mr))left[i]-=3;
if(count>reqBox[r]||count+left[i]<reqBox[r])return null;
}
}
return matchReqBoxes(counts,reqBox);
}
const SEED_PROCESSORS={
__proto__:null,
ultimate:(searchEngine,seed,rStr,targetRankKey,job)=>{
const conds=job.conds;
const match=evaluateMapSearchConditions(searchEngine,seed,targetRankKey,job);
if(!match)return null;
const{boxHtml,elistResult,anomResult}=match;
const jumpFloor=matchJumpFloor(elistResult,anomResult);
if(job.bySeed)return{seed,rStr,hasD:elistResult.hasMatchedD,jumpFloor,
fc:searchEngine.floorCount,name:dispName(searchEngine),ghost:anomResult.ghost,box:boxHtml,sp:elistResult.specialHitDetails};
const html=buildSeedCardHtml({searchEngine,seed,rStr,targetRankKey,conds,match});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor};
},
multibug:(searchEngine,seed,rStr,targetRankKey,job)=>{
const{conds,_onlyMonExpectedStr}=job;
const{elist:cond_elist,onlyMon:cond_only_mon}=conds;
const{requireFloorIncrease,requireBugFloorHit,searchOnlyWithD,effectiveElistCond,isCombinedSearch}=job.params;
searchEngine.multibugOffset=0;
searchEngine.force16Floors=false;
searchEngine.calculateDetail(true);
if(!checkUltimateCondsMatch(searchEngine,seed,targetRankKey,conds,job.searchFilterLoc))return null;
const origFloors=searchEngine.floorCount,origBoss=dispBoss(searchEngine),origName=dispName(searchEngine);
searchEngine.multibugOffset=1;
searchEngine.calculateDetail(true);
const bugFloors=searchEngine.floorCount,bugBoss=dispBoss(searchEngine),bugName=dispName(searchEngine);
const isFloorIncreased=bugFloors>origFloors;
if((requireFloorIncrease||requireBugFloorHit)&&!isFloorIncreased)return null;
searchEngine.multibugOffset=0;
searchEngine.force16Floors=true;
searchEngine.calculateDetail(true);
try{
const wantsSpecial=effectiveElistCond||cond_only_mon;
const needsMatch=job.params.fastFloor||(wantsSpecial&&!requireBugFloorHit);
const mustHit=needsMatch||requireBugFloorHit||searchOnlyWithD;
const minHits=effectiveElistCond==='MULTI_SPECIAL'?2:1;
const floors=[],targets=[];
for(let f=requireBugFloorHit?origFloors:0,end=requireBugFloorHit?bugFloors:16;f<end;f++){
if(searchEngine.getFloorWidth(f)<SPECIAL_MIN_SIZE)continue;
floors.push(f);
if(!needsMatch||canFloorMatch(searchEngine,f,effectiveElistCond,cond_only_mon))targets.push(f);
}
if(mustHit&&targets.length<minHits)return null;
let boxHtml="";
if(conds.hasBoxCond){
const boxText=matchHostBoxes(searchEngine,bugFloors,conds.reqBox);
if(boxText===null)return null;
boxHtml=`<div class="mt4"><span class="chest-req compact">${boxText}</span></div>`;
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
if(elistInfo.dValue>0&&(!requireBugFloorHit||elistInfo.state||searchOnlyWithD))hasAnyD=true;
if(!elistInfo.state&&!(searchOnlyWithD&&elistInfo.dValue>0))continue;
if(elistInfo.state){
evalElistFloorHit(searchEngine,f,elistInfo,effectiveElistCond,cond_only_mon,isCombinedSearch,_onlyMonExpectedStr);
if(!effectiveElistCond||effectiveElistCond==='MULTI_SPECIAL')elistInfo.isElistHit=true;
elistInfo.isSpecialMatch=isCombinedSearch?elistInfo.onlyHit:elistInfo.isElistHit&&(!cond_only_mon||elistInfo.onlyHit);
if(requireBugFloorHit?elistInfo.state!==EL_NORMAL:elistInfo.isSpecialMatch)specialHitCount++;
}else{
elistInfo.floor=f+1;
elistInfo.state=EL_NORMAL;
}
foundSpecialFloors.push(elistInfo);
}
if(requireBugFloorHit&&!foundSpecialFloors.length)return null;
if(searchOnlyWithD&&!hasAnyD)return null;
if(searchOnlyWithD&&wantsSpecial&&effectiveElistCond!=='MULTI_SPECIAL'&&!foundSpecialFloors.some(info=>info.dValue>0&&info.isSpecialMatch))return null;
if(wantsSpecial&&specialHitCount<minHits)return null;
const lowFloors=Math.min(origFloors,bugFloors);
const elistHtmlStr=foundSpecialFloors.map(info=>{
const stateColor=info.state===EL_NORMAL?"#888"
:info.floor<=lowFloors?"#4f4":info.floor<=origFloors?"#00a2e8":info.floor<=bugFloors?"#fa0":"#f7f";
let line=`<span class="at-offset">B${info.floor}F: [${info.hex}] <strong style="color:${stateColor};">${info.state}</strong>${makeDBadge(info.dValue)}</span>`;
const surviveCount=info.targetCount;
if(surviveCount>0&&(cond_elist===surviveCount.toString()||isCombinedSearch||(cond_elist==='SIZE_15'&&info.isElistHit))){
line+=getElistMonsterBadge(envType,info.floorMR,surviveCount);
}
return line;
}).join('<br>');
const locHtml=LocaHtmlFromData(peekLocDataCached(seed,targetRankKey),conds);
const bugIcon=isFloorIncreased?'📈':'';
let fastHtml='',fastCost;
if(job.params.fastFloor){
const hit=foundSpecialFloors.find(info=>info.isSpecialMatch);
if(!hit)return null;
for(let f=0;f<hit.floor-1;f++)needFloor(searchEngine,f);
const fastRes=buildFastestMapHtml(searchEngine,!job.params.fastFloor.showFloors,hit.floor-1);
if(fastRes===null)return null;
fastHtml=fastRes.html;
fastCost=fastRes.cost;
}
const html=`${seedTagHtml(seed,15)}${rankTagHtml(rStr)}<br>
<div style="background:#111;padding:4px 8px;border-radius:4px;margin:4px 0;border:1px solid #333;">
<span style="color:#aaa;font-size:11px">[Source] ${origName} | B${origFloors}F | ${origBoss}</span><br>
<span style="color:#f8f;font-size:11px">[Bug] ${bugName} | B${bugFloors}F | ${bugBoss} ${bugIcon}</span>
</div>${locHtml}${boxHtml}<div style="padding-top:2px;">${elistHtmlStr}</div>${fastHtml}`;
return fastCost===undefined?{seed,rStr,html,hasD:hasAnyD}:{seed,rStr,html,hasD:hasAnyD,sortCost:fastCost};
}finally{searchEngine.force16Floors=false;}
},
item:(searchEngine,seed,rStr,targetRankKey,job)=>{
const conds=job.conds;
const p=job.params;
searchEngine.calculateDetail(true);
const basicReq=ITEM_BASIC_REQS[p.checker];
if(basicReq&&!basicReq(searchEngine,p,conds))return null;
if(!checkUltimateCondsMatch(searchEngine,seed,targetRankKey,conds,job.searchFilterLoc))return null;
if(!checkOnlyMonPossible(searchEngine,conds))return null;
searchEngine.createDungeonDetail();
const boxHtml=ChestHtml(searchEngine,conds);
if(boxHtml===null)return null;
const hitResult=DUNGEON_CHECKERS[p.checker](searchEngine,p);
if(!hitResult)return null;
const elistResult=checkElistAndD(searchEngine,conds,p.searchOnlyWithD,job._onlyMonExpectedStr);
if(!elistResult.match)return null;
const anomResult=checkAnomalies(searchEngine,conds);
if(!anomResult.match)return null;
const tagsHtml=matchTagsHtml(elistResult,anomResult);
const locHtml=getLocHtmlCached(seed,targetRankKey,conds);
const mapNameDisp=dispName(searchEngine);
const astarSpan=(text,attr='')=>` <span${attr} style="color:#ffc90e;font-size:11px;font-family:monospace;">${text}</span>`;
const buildHtml=(astarHtml,displayHtml)=>`${seedTagHtml(seed)}${rankTagHtml(rStr)}${astarHtml}<br>
<span style="color:#0ff;font-size:11px;margin-bottom:2px;display:inline-block;">${mapNameDisp}</span>${locHtml}
<div class="mt4">${boxHtml}</div><div class="mt4">${displayHtml}</div>${tagsHtml}`;
const multi=Array.isArray(hitResult);
const buildResult=row=>{
const attr=row.astarTitle?` title="${row.astarTitle}"`:'';
const astarHtml=row.astar===undefined?'':astarSpan(row.astarText===undefined?fmtStepD(row.astar):row.astarText,attr);
const html=buildHtml(astarHtml,row.displayHtml);
const result={seed,rStr,html,jumpFloor:row.jumpFloor||0,specialStyle:row.specialStyle||'',title:''+J01};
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
fastest:(searchEngine,seed,rStr,targetRankKey,job)=>{
const conds=job.conds;
const params=job.params;
const _fastMode=params.fastestMode;
if(_fastMode==='maxtile'){
const _metric=params.metricType||'maxtile',byElist=isElistMetric(_metric);
if(byElist&&!params.metricConds)
return keepTopFloors(job,seed,collectElistOfsPerFloor(searchEngine,params.metricRanks,isMinMetric(_metric)),_metric).map(r=>({
seed,rStr:r.rStr,html:metricCardHtml(seed,rankTagHtml(r.rStr),r.hex,r.f),jumpFloor:r.f,sortCost:r.val,fc:r.fc,_dimLabel:r.dim}));
let match=null,hitFloors=null,floors;
if(params.metricConds){
match=evaluateMapSearchConditions(searchEngine,seed,targetRankKey,job);
if(!match)return null;
hitFloors=match.elistResult.floors;
floors=hitFloors?hitFloors.map(info=>info.floor-1):Array.from({length:searchEngine.floorCount},(_,f)=>f);
}else{
searchEngine.calculateDetail(true);
searchEngine.createDungeonDetail();
floors=listMetricSampleFloors(searchEngine,_metric!=='maxghost',params.metricEdgeSeed===undefined?job.endSeed:params.metricEdgeSeed);
}
const metricFn=_metric==='maxiso'?findFloorMaxChamberArea:_metric==='maxghost'?countFloorGhostStairs
:_metric==='maxflag0'?countFloorFlag0:_metric==='maxwalk'?calcFloorWalkCost:byElist?readFloorElistOfs:countFloorTiles;
const showDim=_metric==='maxiso'||_metric==='maxghost';
const rows=collectMetricPerFloor(searchEngine,metricFn,floors);
if(!rows.length)return null;
return(match?keepTopFloors(job,seed,rows,_metric):rows).map(r=>{
const valHtml=_metric==='maxwalk'?fmtStep(r.val):byElist?r.val.toString(16).toUpperCase():r.val;
const tail=(showDim?` <span style="color:#678;font-size:10px">${r.dim}</span>`:'')+(r.at?'<br>'+r.at:'');
if(!match)return{seed,rStr:'DD',html:metricCardHtml(seed,'',valHtml,r.f)+tail,jumpFloor:r.f,sortCost:r.val,fc:searchEngine.floorCount,_dimLabel:r.dim};
const elistResult={specialHitDetails:[],jumpToFloor:-1,hasMatchedD:false};
if(hitFloors)noteElistHit(elistResult,hitFloors.find(info=>info.floor===r.f+1),searchEngine.details[3]);
const html=buildSeedCardHtml({searchEngine,seed,rStr,targetRankKey,conds,match:{...match,elistResult},mid:`<div class="mt4">${metricValueHtml(valHtml,r.f)}${tail}</div>`});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:r.f,sortCost:r.val,fc:searchEngine.floorCount,_dimLabel:r.dim};
});
}
const match=evaluateMapSearchConditions(searchEngine,seed,targetRankKey,job);
if(!match)return null;
const{elistResult,anomResult}=match;
let jumpToFloor=matchJumpFloor(elistResult,anomResult);
let upToFloor=-1;
if(_fastMode!=='map'){
if((conds.elist||conds.onlyMon)&&elistResult.jumpToFloor!==-1){
upToFloor=elistResult.jumpToFloor;
}else if(_fastMode==='floor'&&conds.depth2){
const _d2=parseInt(conds.depth2);
if(searchEngine.floorCount<_d2)return null;
upToFloor=_d2;
if(jumpToFloor===-1)jumpToFloor=_d2-1;
}
}
const fastestRes=buildFastestMapHtml(searchEngine,!params.showFloors,upToFloor);
if(fastestRes===null)return null;
const html=buildSeedCardHtml({searchEngine,seed,rStr,targetRankKey,conds,match,mid:fastestRes.html});
return{seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:jumpToFloor,sortCost:fastestRes.cost,fc:searchEngine.floorCount};
}
};
async function coreRunScanJob(job,io){
const totalCombos=job.ranks.length*(job.endSeed-job.startSeed+1);
let processed=0,hitCount=0;
const searchEngine=new GrottoDetail();
const proc=SEED_PROCESSORS[job.processor];
if(!proc)throw new Error('unknown processor: '+job.processor);
setupMapSearch(searchEngine,job);
const yieldStride=searchYieldStride(job.processor!=='ultimate'
||needsMapGeneration(job.conds,job.params&&job.params.searchOnlyWithD));
const allRanks=job.allRanks||job.ranks;
const tagOrder=!!job.tagOrder;
let rankOrder;
const tag=(it,rank,seed,k)=>{
if(tagOrder){
if(!rankOrder){
rankOrder=new Map();
for(let i=0;i<allRanks.length;i++){
const value=allRanks[i];
if(i in allRanks&&value===value&&!rankOrder.has(value))rankOrder.set(value,i);
}
}
const order=rankOrder.get(rank);
it._ord=((order===undefined?-1:order)*0x10000+seed)*4096+k;
}
return it;
};
const runSeed=(rank,rStr,targetRankKey,seed,list)=>{
searchEngine.MapSeed=seed;
searchEngine.MapRank=rank;
const item=proc(searchEngine,seed,rStr,targetRankKey,job);
if(item){
hitCount++;
if(Array.isArray(item))item.forEach((it,k)=>list.push(tag(it,rank,seed,k)));
else list.push(tag(item,rank,seed,0));
}
processed++;
};
if(job.seedMajor||job.bySeed){
const rankInfo=rankInfoList(job.ranks);
const byRank=rankInfo.map(()=>[]),bySeed=!!job.bySeed;
const seedStride=Math.max(1,Math.round(yieldStride/rankInfo.length));
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if(io.cancelled())break;
if(seed%seedStride===0){
io.progress({processed,total:totalCombos,hits:hitCount,seedHex:hex4(seed)});
if(bySeed&&byRank[0].length>0){io.batch(byRank[0]);byRank[0]=[];}
await io.yield();
}
for(let ri=0;ri<rankInfo.length;ri++){
const{rank,rStr,targetRankKey}=rankInfo[ri];
runSeed(rank,rStr,targetRankKey,seed,byRank[bySeed?0:ri]);
}
}
for(const list of byRank)if(list.length>0)io.batch(list);
return hitCount;
}
let batch=[];
for(const{rank,rStr,targetRankKey}of rankInfoList(job.ranks)){
if(io.cancelled())break;
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if(io.cancelled())break;
if(seed%yieldStride===0){
io.progress({processed,total:totalCombos,hits:hitCount,rStr,seedHex:hex4(seed)});
if(batch.length>0){io.batch(batch);batch=[];}
await io.yield();
}
runSeed(rank,rStr,targetRankKey,seed,batch);
}
}
if(batch.length>0)io.batch(batch);
return hitCount;
}
async function coreRunATMonsterJob(job,io){
const searchEngine=new GrottoDetail();
setupMapSearch(searchEngine,job);
const conds=job.conds;
const{N,atmin,atmax,deftMax,pType,atThreshold,atMaxSteps,searchOnlyWithD}=job;
const userDeft=job.userDeft==null?DEFAULT_USER_DEFT:job.userDeft;
const atMchSeeds=new Map();
let scanned=0;
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if((seed&8191)===0){if(io.cancelled())return 0;await io.yield();}
const pair=getATPair(seed,N);
if(pair.atN<atmin||pair.atN>atmax)continue;
if(deftMax>=0||pType>0)pair.deft=calcDeftness(pair.atN1);
if(deftMax>=0&&pair.deft>deftMax)continue;
if(pType>0){
if((++scanned&255)===0){if(io.cancelled())return 0;await io.yield();}
pair.frame=battleATContext(N,pair.deft,userDeft);
pair.offsets=scanSeedForAtPattern(seed,atMaxSteps,atThreshold,pType,pair.frame.firstUnused[0]).foundOffsets;
if(!pair.offsets.length)continue;
}
atMchSeeds.set(seed,pair);
}
const yieldStride=searchYieldStride(needsMapGeneration(conds,searchOnlyWithD));
const rankInfo=rankInfoList(job.ranks);
const totalCombos=atMchSeeds.size*rankInfo.length;
let processed=0,hitCount=0,batch=[],tailSeed=-1,tail='';
seeds:for(const[seed,atinfo]of atMchSeeds)for(const{rank,rStr,targetRankKey}of rankInfo){
if(io.cancelled())break seeds;
if(processed%yieldStride===0){
io.progress({processed,total:totalCombos,hits:hitCount});
if(batch.length>0){io.batch(batch);batch=[];}
await io.yield();
}
processed++;
searchEngine.MapSeed=seed;
searchEngine.MapRank=rank;
const match=evaluateMapSearchConditions(searchEngine,seed,targetRankKey,job);
if(!match)continue;
const{elistResult,anomResult}=match;
hitCount++;
if(tailSeed!==seed){
tailSeed=seed;
tail=buildAtInfoCardHtml(seed,N,atinfo,job);
}
const html=buildSeedCardHtml({searchEngine,seed,rStr,targetRankKey,conds,match,tail});
batch.push({seed,rStr,html,hasD:elistResult.hasMatchedD,jumpFloor:matchJumpFloor(elistResult,anomResult),pop:atinfo.atN});
}
if(batch.length>0)io.batch(batch);
return hitCount;
}
async function coreRunATPatternJob(job,io){
const totalSeeds=job.endSeed-job.startSeed+1,N=job.POPIndex;
const userDeft=job.userDeft==null?DEFAULT_USER_DEFT:job.userDeft;
let hitCount=0,processed=0,batch=[];
for(let seed=job.startSeed;seed<=job.endSeed;seed++){
if(io.cancelled())break;
if(job.searchFilterLoc&&calcLocations(seed,job.targetRankKey).outputOrder.length===0){processed++;continue;}
if(processed%1000===0){
io.progress({processed,total:totalSeeds,hits:hitCount,seedHex:hex4(seed)});
if(batch.length>0){io.batch(batch);batch=[];}
await io.yield();
}
processed++;
const pair=getATPair(seed,N);
pair.deft=calcDeftness(pair.atN1);
pair.frame=battleATContext(N,pair.deft,userDeft);
pair.offsets=scanSeedForAtPattern(seed,job.maxSteps,job.threshold,job.pType,pair.frame.firstUnused[0]).foundOffsets;
if(!pair.offsets.length)continue;
hitCount++;
const html=`${seedTagHtml(seed,13)}<br>\n${buildAtInfoCardHtml(seed,N,pair,job)}\n`;
batch.push({seed,rStr:null,html,pop:pair.atN});
}
if(batch.length>0)io.batch(batch);
return hitCount;
}
function getCoreSearchRunner(kind){
if(kind==='scan')return coreRunScanJob;
if(kind==='atMonster')return coreRunATMonsterJob;
if(kind==='atPattern')return coreRunATPatternJob;
return()=>0;
}
