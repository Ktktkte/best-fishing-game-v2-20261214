// SUNREEL — Reef Fishing Championship: game logic & state machine
import { SPECIES, SPOTS, WEATHERS, UPGRADES, QUEST_POOL, ACHIEVEMENTS, speciesById } from './data.js';
import { render, PLAY_BTN, HUD_BUTTONS, WATER_Y } from './render.js';
import { sfx, ensureAudio, startMusic, toggleMute, isMuted } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let seed = 20261214;
function rng(){ seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function rand(a,b){ return a + rng()*(b-a); }
function pick(arr){ return arr[Math.floor(rng()*arr.length)]; }

const state = {
  mode:'title', returnMode:'idle', paused:false, frozen:false,
  coins:120, day:1, clock:480, catchesToday:0, totalCatches:0, totalEarned:0,
  combo:0, bestCombo:0, spotIdx:0, weather:WEATHERS[0],
  quests:[], log:[], upgrades:{rod:0,line:0,reel:0,bait:0},
  album:{}, bests:{}, achievements:{}, bestCatch:null,
  power:0, powerDir:1, showPower:false, holding:false,
  bobber:{x:620,y:WATER_Y,visible:false}, castT:0, castFrom:{x:318,y:110}, castTo:{x:620,y:WATER_Y}, castPower:0.6,
  bitePhase:'none', waitT:0, biteAt:3, nibbleAt:1.5, biteStart:0, pendingSpecies:null, pendingKg:1,
  fish:null, tension:0.3, greenZone:[0.42,0.74], snapT:0, hookGrade:'',
  banner:null, toasts:[], message:'Hold SPACE to cast!', lastCatch:null,
  dayStats:{catches:0,kg:0,coins:0,quests:0}, ambient:[],
};
function makeAmbient(){
  const ids=['sunny','coral','lagoon','parrot','ember'];
  state.ambient = ids.map((id,i)=>({ sp:speciesById(id), x:i*150, y:292+(i%3)*52, size:92+(i%3)*22, speed:0.018+(i%3)*0.008 }));
}
function rollQuests(){
  const pool=[...QUEST_POOL]; state.quests=[];
  for(let i=0;i<3;i++){ const q=pool.splice(Math.floor(rng()*pool.length),1)[0]; state.quests.push({...q,progress:0,done:false}); }
}
function save(){
  try{ localStorage.setItem('sunreel-save-v1', JSON.stringify({
    coins:state.coins, day:state.day, upgrades:state.upgrades, album:state.album, bests:state.bests,
    totalCatches:state.totalCatches, totalEarned:state.totalEarned, bestCombo:state.bestCombo,
    achievements:state.achievements, bestCatch:state.bestCatch ? {id:state.bestCatch.sp.id,kg:state.bestCatch.kg} : null,
  })); }catch(e){}
}
function load(){
  try{ const s=JSON.parse(localStorage.getItem('sunreel-save-v1')||'null'); if(!s) return;
    Object.assign(state,{coins:s.coins??120,day:s.day??1,upgrades:{...state.upgrades,...s.upgrades},
      album:s.album||{},bests:s.bests||{},totalCatches:s.totalCatches||0,totalEarned:s.totalEarned||0,
      bestCombo:s.bestCombo||0,achievements:s.achievements||{}});
    if(s.bestCatch) state.bestCatch={sp:speciesById(s.bestCatch.id),kg:s.bestCatch.kg};
  }catch(e){}
}
function banner(text,sub='',color='#ffd60a',ms=2200){ state.banner={text,sub,color,until:performance.now()+ms}; }
function toast(text){ state.toasts.push({text,until:performance.now()+3400}); }
function greenZone(){ const r=state.upgrades.rod; return [Math.max(0.25,0.42-r*0.025), Math.min(0.9,0.74+r*0.035)]; }
function pickSpecies(power){
  const bait=state.upgrades.bait;
  const depthW = power>0.8 ? {shallow:0.5,mid:1.2,deep:2.4} : power>0.5 ? {shallow:1,mid:1.6,deep:0.8} : {shallow:2.2,mid:0.9,deep:0.25};
  const pool=SPECIES.filter(s=>s.spots.includes(state.spotIdx));
  let total=0; const weights=pool.map(s=>{
    let w=(6-s.rarity)*(6-s.rarity)*depthW[s.depth];
    w*=1+bait*0.22*(s.rarity-1);
    if(s.id==='golden') w*=0.55+bait*0.3;
    total+=w; return w;
  });
  let roll=rng()*total;
  for(let i=0;i<pool.length;i++){ roll-=weights[i]; if(roll<=0) return pool[i]; }
  return pool[0];
}
function rollKg(sp){ return +(sp.minKg+(sp.maxKg-sp.minKg)*Math.pow(rng(),1.7)).toFixed(2); }
function questProgress(kind,amount=1){
  state.quests.forEach(q=>{
    if(q.done || q.kind!==kind) return;
    q.progress = kind==='combo' ? Math.max(q.progress,amount) : q.progress+amount;
    if(q.progress>=q.target){ q.done=true; state.coins+=q.reward; state.dayStats.quests++; state.dayStats.coins+=q.reward;
      toast(`★ QUEST DONE +${q.reward} coins!`); sfx.quest(); }
  });
}
function checkAchievements(){
  ACHIEVEMENTS.forEach(a=>{ if(!state.achievements[a.id] && a.test(state)){ state.achievements[a.id]=true; toast(`🏆 ${a.name}`); } });
}
function startPower(){ if(state.mode!=='idle') return; state.mode='power'; state.power=0; state.powerDir=1; state.showPower=true; state.message='Release in the PERFECT zone!'; }
function releaseCast(){
  if(state.mode!=='power') return;
  state.castPower=state.power; state.showPower=false; state.mode='cast'; state.castT=0;
  state.castFrom={x:318,y:110};
  state.castTo={x:400+state.power*520, y:WATER_Y};
  state.bobber={x:318,y:110,visible:true};
  state.clock+=35; sfx.cast();
  state.message = state.power>=0.72&&state.power<=0.88 ? 'PERFECT CAST! Deep water!' : state.power>0.88 ? 'Huge cast!' : 'Cast away…';
}
function landBobber(){
  state.mode='wait'; state.bitePhase='waiting'; state.waitT=0;
  const biteRate=SPOTS[state.spotIdx].bite*state.weather.bite*(1+state.upgrades.bait*0.08);
  state.biteAt=rand(2.2,5.2)/biteRate; state.nibbleAt=state.biteAt*rand(0.45,0.7);
  state.pendingSpecies=pickSpecies(state.castPower); state.pendingKg=rollKg(state.pendingSpecies);
  sfx.splash(); state.message='Watch the bobber… wait for !';
}
function pressAction(){
  ensureAudio(); startMusic();
  if(state.paused) return;
  if(state.mode==='title'){ state.mode='idle'; state.message='Hold SPACE to cast!'; sfx.click(); return; }
  if(state.mode==='catch'){ dismissCatch(); return; }
  if(state.mode==='summary'){ nextDay(); return; }
  if(state.mode==='idle'){ startPower(); return; }
  if(state.mode==='wait'){
    if(state.bitePhase==='bite'){
      const dt=(performance.now()-state.biteStart)/1000;
      state.hookGrade = dt<0.24?'PERFECT HOOK':dt<0.48?'GREAT HOOK':'GOOD HOOK';
      state.combo = state.hookGrade==='PERFECT HOOK' ? state.combo+1 : Math.max(1,state.combo);
      if(state.hookGrade!=='PERFECT HOOK' && state.combo===0) state.combo=1;
      state.bestCombo=Math.max(state.bestCombo,state.combo);
      if(state.hookGrade==='PERFECT HOOK'){ questProgress('perfect'); sfx.perfect(); } else sfx.good();
      questProgress('combo',state.combo);
      startFight();
    } else {
      state.combo=0; state.mode='idle'; state.bobber.visible=false; state.bitePhase='none';
      state.message='Too early — it spooked! Cast again.'; banner('TOO EARLY!','Wait for the !','#ffb3c1',1600); sfx.escape();
    }
  }
}
function startFight(){
  const sp=state.pendingSpecies, kg=state.pendingKg;
  state.mode='fight'; state.bitePhase='none'; state.tension=0.35; state.snapT=0; state.greenZone=greenZone();
  state.fish={ sp, kg, x:state.bobber.x, y:300+ (sp.depth==='deep'?70:sp.depth==='mid'?34:0),
    dir:-1, stamina:26+kg*7*sp.fight, maxStamina:26+kg*7*sp.fight,
    displaySize:Math.min(300,150+kg*11), leap:0, runT:0, runDir:1, leaptAt:[0.72,0.42,0.18] };
  state.bobber={x:state.fish.x,y:state.fish.y,visible:true};
  banner(`${state.hookGrade}!`, state.combo>1?`COMBO x${state.combo} — hold to reel!`:'Hold to reel — stay in the GREEN!',
    state.hookGrade==='PERFECT HOOK'?'#06d6a0':'#ffd60a', 2000);
  state.message='';
}
function landFish(){
  const f=state.fish, sp=f.sp;
  const comboMult=1+Math.max(0,state.combo-1)*0.25;
  const coins=Math.round(sp.value*(0.55+f.kg/sp.maxKg)*comboMult);
  const isNew=!state.album[sp.id];
  const isBest=f.kg>(state.bests[sp.id]||0);
  state.album[sp.id]=true; if(isBest) state.bests[sp.id]=f.kg;
  state.coins+=coins; state.totalEarned+=coins; state.catchesToday++; state.totalCatches++;
  state.dayStats.catches++; state.dayStats.kg+=f.kg; state.dayStats.coins+=coins;
  state.log.unshift({name:sp.name,kg:f.kg,coins}); state.log=state.log.slice(0,6);
  state.lastCatch={sp,kg:f.kg,coins,isNew,isBest};
  if(!state.bestCatch||f.kg>state.bestCatch.kg) state.bestCatch={sp,kg:f.kg};
  questProgress('catch'); if(f.kg>=5) questProgress('big'); if(sp.rarity>=3) questProgress('rare'); questProgress('coins',coins);
  checkAchievements(); save();
  state.mode='catch'; state.fish=null; state.bobber.visible=false;
  sfx.fanfare(); setTimeout(()=>sfx.coin(),350);
}
function dismissCatch(){
  sfx.click();
  if(state.clock>=1140){ state.mode='summary'; return; }
  state.mode='idle'; state.message='Hold SPACE to cast again!';
}
function nextDay(){
  state.day++; state.clock=480; state.catchesToday=0;
  state.dayStats={catches:0,kg:0,coins:0,quests:0};
  state.weather=pick(WEATHERS); rollQuests(); state.mode='idle';
  state.message=`Day ${state.day}: ${state.weather.name} — hold SPACE to cast!`;
  banner(`DAY ${state.day}`,`${state.weather.icon} ${state.weather.name} · ${state.weather.desc}`,'#caf0f8',2400);
  save();
}
function escapeFish(reason){
  state.combo=0; state.fish=null; state.bobber.visible=false; state.mode='idle';
  state.message=reason; banner('IT GOT AWAY!',reason,'#ffb3c1',1800); sfx.escape();
}
function buyUpgrade(i){
  const u=UPGRADES[i], tier=state.upgrades[u.id];
  if(tier>=4){ toast(`${u.name} already MAX`); return; }
  const price=u.prices[tier+1];
  if(state.coins<price){ toast(`Need ${price} coins for ${u.name}`); sfx.escape(); return; }
  state.coins-=price; state.upgrades[u.id]++; state.greenZone=greenZone();
  toast(`${u.icon} ${u.name}: ${u.tiers[tier+1]}!`); sfx.buy(); save();
}
function openOverlay(mode){
  if(!['idle','title'].includes(state.mode) && state.mode!==mode) return;
  if(state.mode===mode){ state.mode=state.returnMode==='title'?'title':'idle'; return; }
  state.returnMode=state.mode; state.mode=mode; sfx.click();
}
function update(dt,t){
  if(state.paused||state.frozen) return;
  if(state.mode==='power'){
    state.power+=state.powerDir*dt*1.05;
    if(state.power>=1){ state.power=1; state.powerDir=-1; }
    if(state.power<=0){ state.power=0; state.powerDir=1; }
  }
  if(state.mode==='cast'){
    state.castT+=dt/0.75; const k=Math.min(1,state.castT);
    state.bobber.x=state.castFrom.x+(state.castTo.x-state.castFrom.x)*k;
    state.bobber.y=state.castFrom.y+(state.castTo.y-state.castFrom.y)*k-Math.sin(k*Math.PI)*130;
    if(k>=1){ state.bobber.y=WATER_Y; landBobber(); }
  }
  if(state.mode==='wait'){
    state.waitT+=dt;
    state.bobber.y=WATER_Y+Math.sin(t*0.005)*3+(state.bitePhase==='nibble'?Math.sin(t*0.03)*4:0);
    state.bobber.x+=Math.sin(t*0.001)*0.15;
    if(state.bitePhase==='waiting'&&state.waitT>=state.nibbleAt){ state.bitePhase='nibble'; sfx.nibble(); }
    if(state.bitePhase==='nibble'&&state.waitT>=state.biteAt){
      state.bitePhase='bite'; state.biteStart=performance.now(); sfx.bite(); state.message='';
    }
    if(state.bitePhase==='bite'&&(performance.now()-state.biteStart)>780){
      state.combo=0; state.mode='idle'; state.bobber.visible=false; state.bitePhase='none';
      state.message='Too late — it stole the bait!'; banner('TOO LATE!','Press faster on the !','#ffb3c1',1600); sfx.escape();
    }
  }
  if(state.mode==='fight'&&state.fish){
    const f=state.fish;
    f.runT-=dt;
    if(f.runT<=0){ f.runT=rand(0.7,1.6); f.runDir=rng()<0.55?1:-1; }
    const gz=state.greenZone, inGreen=state.tension>=gz[0]&&state.tension<=gz[1];
    if(state.holding){
      state.tension+=dt*(0.42+f.sp.fight*0.16+(f.runDir>0?0.14:0));
      if(Math.random()<dt*7) sfx.reel();
      const drain=(inGreen?15:state.tension>gz[1]?5:8)*(1+state.upgrades.reel*0.22);
      f.stamina-=drain*dt;
      f.x-=dt*(inGreen?52:26)*(1+state.upgrades.reel*0.12);
    } else {
      state.tension-=dt*0.62;
      f.stamina=Math.min(f.maxStamina,f.stamina+dt*1.6);
      f.x+=dt*34*f.sp.fight*(f.runDir>0?1:0.35);
    }
    state.tension=Math.max(0,Math.min(1.05,state.tension));
    f.x=Math.max(300,Math.min(930,f.x));
    f.dir=f.runDir>0&&!state.holding?1:-1;
    f.y+=Math.sin(t*0.004)*0.5+(f.runDir>0?0.25:-0.15);
    f.y=Math.max(248,Math.min(408,f.y));
    state.bobber.x=f.x-f.displaySize*0.45*f.dir; state.bobber.y=f.y;
    if(f.leap>0) f.leap-=dt*1.5;
    const frac=f.stamina/f.maxStamina;
    if(f.leaptAt.length&&frac<f.leaptAt[0]){ f.leaptAt.shift(); f.leap=1; sfx.splash(); }
    if(state.tension>0.9){
      state.snapT+=dt; if(Math.random()<dt*5) sfx.creak();
      if(state.snapT>0.55+state.upgrades.line*0.28){ sfx.snap(); escapeFish('Line snapped! Upgrade your LINE (B).'); return; }
    } else state.snapT=Math.max(0,state.snapT-dt*2);
    if(f.stamina<=0||f.x<=305) landFish();
  }
}
// ---- staged screenshot states (real renders of the game's own code) ----
function stageRich(){
  state.coins=1480; state.day=3; state.clock=642; state.catchesToday=7; state.totalCatches=23; state.combo=3; state.bestCombo=4;
  state.weather=WEATHERS[1]; state.spotIdx=1; state.upgrades={rod:2,line:2,reel:2,bait:2};
  state.album={sunny:true,coral:true,lagoon:true,parrot:true,tiger:true,ember:true,sail:true};
  state.bests={sunny:1.9,coral:3.1,lagoon:2.7,parrot:4.8,tiger:7.6,ember:5.2,sail:6.4};
  state.log=[{name:'Tiger Grouper',kg:7.6,coins:164},{name:'Parrot Wrasse',kg:4.8,coins:96},{name:'Ember Koi',kg:5.2,coins:188}];
  state.quests=[{text:'Catch 3 reef fish',target:3,progress:3,done:true,reward:90,kind:'catch'},
    {text:'Land a 5kg+ fish',target:1,progress:1,done:true,reward:140,kind:'big'},
    {text:'Perfect-hook twice',target:2,progress:1,done:false,reward:120,kind:'perfect'}];
  state.bestCatch={sp:speciesById('tiger'),kg:7.6};
}
function stageShot(n){
  stageRich(); state.frozen=true;
  if(n===1){ state.mode='title'; state.spotIdx=0; state.weather=WEATHERS[0]; }
  if(n===2){
    state.mode='wait'; state.bitePhase='waiting'; state.showPower=true; state.power=0.72;
    state.bobber={x:820,y:WATER_Y,visible:true}; state.message='';
    state.banner={text:'CORAL COVE',sub:'≋ BREEZY · bites +18% · quest 2/3 done',color:'#caf0f8',until:Infinity};
  }
  if(n===3){
    state.mode='fight'; state.holding=true; state.tension=0.55; state.greenZone=greenZone(); state.hookGrade='PERFECT HOOK';
    const sp=speciesById('royal');
    state.fish={sp,kg:18.4,x:700,y:300,dir:-1,stamina:58,maxStamina:110,displaySize:242,leap:0.22,runT:1,runDir:-1,leaptAt:[]};
    state.bobber={x:598,y:162,visible:true}; state.spotIdx=2; state.weather=WEATHERS[0]; state.message='';
    state.banner={text:'PERFECT HOOK!',sub:'COMBO x3 — keep tension in the GREEN!',color:'#06d6a0',until:Infinity};
  }
  if(n===4){
    state.mode='catch'; const sp=speciesById('golden');
    state.album.golden=true; state.bests.golden=21.6;
    state.lastCatch={sp,kg:21.6,coins:1240,isNew:true,isBest:true};
    state.log.unshift({name:'GOLDEN SUNREEL',kg:21.6,coins:1240});
    state.coins=2720; state.catchesToday=8;
    state.toasts=[{text:'★ QUEST DONE +140 coins!',until:Infinity}];
  }
}
// ---- input ----
function canvasPos(e){
  const r=canvas.getBoundingClientRect();
  return { x:(e.clientX-r.left)*1280/r.width, y:(e.clientY-r.top)*480/r.height };
}
function inRect(p,r){ return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h; }
canvas.addEventListener('pointerdown',e=>{
  const p=canvasPos(e); ensureAudio(); startMusic();
  const btn=HUD_BUTTONS.find(b=>inRect(p,b));
  if(btn){ openOverlay(btn.id==='shop'?'shop':btn.id==='album'?'album':'help'); return; }
  if(state.mode==='title'&&inRect(p,PLAY_BTN)){ pressAction(); return; }
  if(state.mode==='shop'){
    for(let i=0;i<4;i++){ if(p.x>=130&&p.x<=850&&p.y>=132+i*72&&p.y<=192+i*72){ buyUpgrade(i); return; } }
    return;
  }
  if(['album','help'].includes(state.mode)){ state.mode='idle'; return; }
  if(p.x<980){ state.holding=true; pressAction(); }
});
window.addEventListener('pointerup',()=>{
  if(state.mode==='power') releaseCast();
  state.holding=false;
});
window.addEventListener('keydown',e=>{
  if(e.code==='Space'){ e.preventDefault(); if(!e.repeat){ state.holding=true; pressAction(); } }
  if(e.repeat) return;
  const k=e.key.toLowerCase();
  if(k==='1'||k==='2'||k==='3'){ if(['idle','title'].includes(state.mode)){ state.spotIdx=+k-1; state.message=`${SPOTS[state.spotIdx].name} — ${SPOTS[state.spotIdx].desc}`; sfx.click(); } }
  if(k==='b') openOverlay('shop');
  if(k==='c') openOverlay('album');
  if(k==='h') openOverlay('help');
  if(k==='p'){ state.paused=!state.paused; }
  if(k==='m'){ const m=toggleMute(); toast(m?'🔇 Sound OFF':'🔊 Sound ON'); }
  if(k==='escape'&&['shop','album','help'].includes(state.mode)) state.mode='idle';
  if(state.mode==='shop'&&['4','5','6','7'].includes(k)) buyUpgrade(+k-4);
  if(k==='enter'&&state.mode==='title') pressAction();
});
window.addEventListener('keyup',e=>{
  if(e.code==='Space'){ if(state.mode==='power') releaseCast(); state.holding=false; }
});
// ---- boot ----
load(); makeAmbient(); rollQuests(); state.greenZone=greenZone();
const shotMatch=location.hash.match(/shot([1-4])/);
if(shotMatch) stageShot(+shotMatch[1]);
let last=performance.now();
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000); last=now;
  update(dt,now);
  render(ctx,state,state.frozen?1400:now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
