// SUNREEL renderer: bright, big, high-contrast canvas art (1280x480)
import { SPECIES, SPOTS, UPGRADES, RARITY_NAMES, rarityColor } from './data.js';
export const W = 1280, H = 480, SCENE_W = 980, HUD_X = 980, WATER_Y = 208;
export const PLAY_BTN = { x: 300, y: 356, w: 380, h: 76, label: '▶  PLAY' };
export const HUD_BUTTONS = [
  { id:'shop', x:996, y:414, w:82, h:48, label:'SHOP B' },
  { id:'album', x:1086, y:414, w:82, h:48, label:'ALBUM C' },
  { id:'help', x:1176, y:414, w:88, h:48, label:'HELP H' },
];
export function rr(ctx,x,y,w,h,r){ ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
export function panel(ctx,x,y,w,h,fill='#ffffff',stroke='#073b4c',lw=4){ rr(ctx,x,y,w,h,16); ctx.fillStyle=fill; ctx.fill(); ctx.lineWidth=lw; ctx.strokeStyle=stroke; ctx.stroke(); }
export function txt(ctx,s,x,y,size=24,color='#073b4c',align='left',weight=900){
  ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`; ctx.textAlign=align; ctx.textBaseline='middle';
  ctx.fillStyle=color; ctx.fillText(String(s),x,y);
}
export function outlineTxt(ctx,s,x,y,size=40,color='#ffffff',align='center',stroke='#073b4c'){
  ctx.font=`900 ${size}px Arial, Helvetica, sans-serif`; ctx.textAlign=align; ctx.textBaseline='middle';
  ctx.lineWidth=Math.max(4,size/7); ctx.strokeStyle=stroke; ctx.lineJoin='round';
  ctx.strokeText(String(s),x,y); ctx.fillStyle=color; ctx.fillText(String(s),x,y);
}
export function bar(ctx,x,y,w,h,frac,fill,bg='#e9ecef',stroke='#073b4c'){
  rr(ctx,x,y,w,h,h/2); ctx.fillStyle=bg; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle=stroke; ctx.stroke();
  const fw=Math.max(0,Math.min(1,frac))*(w-6);
  if(fw>4){ rr(ctx,x+3,y+3,fw,h-6,(h-6)/2); ctx.fillStyle=fill; ctx.fill(); }
}
export function stars(ctx,n,x,y,size=26,align='center'){
  let s=''; for(let i=0;i<5;i++) s += i<n ? '★' : '☆';
  txt(ctx,s,x,y,size,'#ff8500',align);
}
export function drawFish(ctx,x,y,size,sp,dir=1,opts={}){
  const alpha = opts.alpha ?? 1;
  ctx.save(); ctx.translate(x,y); ctx.scale(dir,1); ctx.globalAlpha=alpha;
  if(opts.rotate) ctx.rotate(opts.rotate);
  const L=size, B=size*0.46;
  // tail
  ctx.fillStyle=sp.fin; ctx.beginPath();
  ctx.moveTo(-L*0.38,0); ctx.lineTo(-L*0.62,-B*0.72); ctx.lineTo(-L*0.56,0); ctx.lineTo(-L*0.62,B*0.72); ctx.closePath(); ctx.fill();
  ctx.lineWidth=4; ctx.strokeStyle='rgba(7,59,76,.55)'; ctx.stroke();
  // body
  const grad=ctx.createLinearGradient(0,-B,0,B); grad.addColorStop(0,sp.body); grad.addColorStop(0.62,sp.body); grad.addColorStop(1,sp.belly);
  ctx.fillStyle=grad; ctx.beginPath();
  if(sp.shape==='eel'){ ctx.ellipse(0,0,L*0.55,B*0.42,0,0,Math.PI*2); }
  else if(sp.shape==='ray'){ ctx.ellipse(0,0,L*0.58,B*0.78,0,0,Math.PI*2); }
  else if(sp.shape==='sleek'){ ctx.ellipse(0,0,L*0.52,B*0.52,0,0,Math.PI*2); }
  else if(sp.shape==='stout'){ ctx.ellipse(0,0,L*0.48,B*0.78,0,0,Math.PI*2); }
  else { ctx.ellipse(0,0,L*0.5,B*0.72,0,0,Math.PI*2); }
  ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='#073b4c'; ctx.stroke();
  // stripes clipped-ish
  ctx.save(); ctx.clip(); ctx.fillStyle=sp.stripe; ctx.globalAlpha=alpha*0.85;
  for(let i=0;i<3;i++){ const sx=-L*0.18+i*L*0.2; ctx.beginPath(); ctx.ellipse(sx,0,L*0.055,B*0.85,0.25,0,Math.PI*2); ctx.fill(); }
  ctx.restore();
  // dorsal + side fin
  ctx.fillStyle=sp.fin; ctx.beginPath(); ctx.moveTo(-L*0.08,-B*0.62); ctx.quadraticCurveTo(L*0.08,-B*1.15,L*0.24,-B*0.55); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(L*0.0,B*0.3,L*0.1,B*0.2,0.7,0,Math.PI*2); ctx.fill(); ctx.stroke();
  // gill, eye, mouth
  ctx.strokeStyle='rgba(7,59,76,.7)'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(L*0.22,0,B*0.52,-1.1,1.1); ctx.stroke();
  ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(L*0.34,-B*0.22,B*0.2,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle='#073b4c'; ctx.beginPath(); ctx.arc(L*0.38,-B*0.22,B*0.1,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(L*0.41,-B*0.27,B*0.035,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle='#073b4c'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(L*0.44,B*0.14,B*0.16,0.2,2.4); ctx.stroke();
  if(sp.id==='golden'){ ctx.fillStyle='#fff3b0'; for(let i=0;i<6;i++){ const a=i*1.05; txt(ctx,'✦',Math.cos(a)*L*0.45,Math.sin(a)*B*0.9,26,'#ffffff','center'); } }
  ctx.restore();
}
function cloud(ctx,x,y,s=1){
  ctx.fillStyle='#ffffff'; ctx.beginPath();
  ctx.ellipse(x,y,58*s,26*s,0,0,Math.PI*2); ctx.ellipse(x+42*s,y+4*s,44*s,22*s,0,0,Math.PI*2); ctx.ellipse(x-44*s,y+6*s,40*s,20*s,0,0,Math.PI*2); ctx.fill();
}
export function drawSky(ctx,state,t){
  const spot=SPOTS[state.spotIdx];
  const late = state.clock>1020;
  const g=ctx.createLinearGradient(0,0,0,WATER_Y);
  g.addColorStop(0, late?'#ff9e6b':spot.sky); g.addColorStop(1, late?'#ffe5b4':spot.sky2);
  ctx.fillStyle=g; ctx.fillRect(0,0,SCENE_W,WATER_Y);
  // sun with rays
  const sx=862, sy=62;
  ctx.save(); ctx.translate(sx,sy); ctx.rotate(t*0.00008); ctx.fillStyle='rgba(255,214,10,.55)';
  for(let i=0;i<12;i++){ ctx.rotate(Math.PI/6); ctx.beginPath(); ctx.moveTo(44,-9); ctx.lineTo(76,0); ctx.lineTo(44,9); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  ctx.fillStyle='#ffd60a'; ctx.beginPath(); ctx.arc(sx,sy,42,0,Math.PI*2); ctx.fill();
  ctx.lineWidth=5; ctx.strokeStyle='#ff8500'; ctx.stroke();
  txt(ctx,'☺',sx,sy+2,44,'#9a5b00','center');
  cloud(ctx,150+Math.sin(t*0.0002)*8,52,1); cloud(ctx,470,38,0.8); cloud(ctx,700,86,0.7);
  // birds
  ctx.strokeStyle='#073b4c'; ctx.lineWidth=3;
  [[350,70],[410,54],[600,66]].forEach(([x,y],i)=>{ const f=Math.sin(t*0.006+i)*5; ctx.beginPath(); ctx.moveTo(x-14,y+f); ctx.quadraticCurveTo(x,y-8,x+2,y+f); ctx.quadraticCurveTo(x+8,y-8,x+20,y+f); ctx.stroke(); });
  // island + palm
  ctx.fillStyle='#2a9d8f'; ctx.beginPath(); ctx.ellipse(735,WATER_Y+4,150,42,0,Math.PI,0); ctx.fill();
  ctx.fillStyle='#ffe8a3'; ctx.beginPath(); ctx.ellipse(735,WATER_Y+6,165,24,0,Math.PI,0); ctx.fill();
  ctx.strokeStyle='#7f5539'; ctx.lineWidth=9; ctx.beginPath(); ctx.moveTo(700,WATER_Y-18); ctx.quadraticCurveTo(712,WATER_Y-78,738,WATER_Y-96); ctx.stroke();
  ctx.strokeStyle='#06d6a0'; ctx.lineWidth=8;
  for(let i=0;i<6;i++){ const a=-2.7+i*0.5; ctx.beginPath(); ctx.moveTo(738,WATER_Y-96); ctx.quadraticCurveTo(738+Math.cos(a)*52,WATER_Y-96+Math.sin(a)*34-12,738+Math.cos(a)*82,WATER_Y-96+Math.sin(a)*44+16); ctx.stroke(); }
  if(state.weather.id==='squall'){
    ctx.strokeStyle='rgba(255,255,255,.85)'; ctx.lineWidth=3;
    for(let i=0;i<46;i++){ const x=((i*97+t*0.35)%SCENE_W); const y=((i*61+t*0.55)%230); ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-10,y+24); ctx.stroke(); }
  }
}
export function drawSea(ctx,state,t){
  const spot=SPOTS[state.spotIdx];
  const g=ctx.createLinearGradient(0,WATER_Y,0,H);
  g.addColorStop(0,spot.sea2); g.addColorStop(0.45,spot.sea); g.addColorStop(1,'#0353a4');
  ctx.fillStyle=g; ctx.fillRect(0,WATER_Y,SCENE_W,H-WATER_Y);
  // surface sparkle bands
  ctx.fillStyle='rgba(255,255,255,.9)'; ctx.fillRect(0,WATER_Y,SCENE_W,7);
  for(let i=0;i<26;i++){ const x=(i*83+Math.sin(t*0.002+i)*16)%SCENE_W; ctx.fillStyle='rgba(255,255,255,.55)'; rr(ctx,x,WATER_Y+14+(i%4)*13,44,6,3); ctx.fill(); }
  // caustic arcs
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=4;
  for(let i=0;i<14;i++){ const x=80+(i*71)%880, y=290+(i*37)%120; ctx.beginPath(); ctx.arc(x,y,26+((i*13)%22),0.15*Math.PI,0.85*Math.PI); ctx.stroke(); }
  // depth labels
  txt(ctx,'SHALLOW',905,252,19,'rgba(255,255,255,.95)','right');
  txt(ctx,'REEF',905,348,19,'rgba(255,255,255,.95)','right');
  txt(ctx,'DEEP',905,438,19,'rgba(255,255,255,.95)','right');
  ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.setLineDash([8,8]); ctx.lineWidth=2;
  [300,395].forEach(y=>{ ctx.beginPath(); ctx.moveTo(270,y); ctx.lineTo(960,y); ctx.stroke(); }); ctx.setLineDash([]);
  // sand
  ctx.fillStyle=spot.sand; ctx.beginPath(); ctx.ellipse(560,H+28,620,78,0,Math.PI,0); ctx.fill();
  drawCoral(ctx,330,452,'#ff5d73',1); drawCoral(ctx,560,460,'#ff8c42',0.85); drawCoral(ctx,800,450,'#c77dff',1.1); drawCoral(ctx,920,462,'#ff70a6',0.8);
  drawSeaweed(ctx,430,470,t); drawSeaweed(ctx,680,472,t+900); drawSeaweed(ctx,880,470,t+400);
  // starfish + shells
  txt(ctx,'★',500,456,34,'#ff6b35','center'); txt(ctx,'★',740,462,28,'#ff5d73','center');
}
function drawCoral(ctx,x,y,color,s=1){
  ctx.save(); ctx.translate(x,y); ctx.scale(s,s); ctx.strokeStyle=color; ctx.lineCap='round';
  [[0,0,0,-52,13],[-4,-24,-30,-58,10],[4,-30,30,-64,10],[-18,-40,-42,-66,8],[20,-44,46,-70,8]].forEach(([x1,y1,x2,y2,w])=>{
    ctx.lineWidth=w; ctx.beginPath(); ctx.moveTo(x1,y1); ctx.quadraticCurveTo((x1+x2)/2,y1-18,x2,y2); ctx.stroke();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(x2,y2,6,0,Math.PI*2); ctx.fill();
  }); ctx.restore();
}
function drawSeaweed(ctx,x,y,t){
  ctx.strokeStyle='#06d6a0'; ctx.lineWidth=9; ctx.lineCap='round';
  for(let i=-1;i<=1;i++){ ctx.beginPath(); ctx.moveTo(x+i*16,y); ctx.bezierCurveTo(x+i*16+Math.sin(t*0.002+i)*14,y-34,x+i*16-Math.sin(t*0.002+i)*14,y-66,x+i*16+Math.sin(t*0.003+i)*10,y-92); ctx.stroke(); }
}
export function rodTip(state){
  const bend = state.mode==='fight' ? 52 + state.tension*36 : state.mode==='power' ? state.power*34 : 16;
  return { x: 318 - bend*0.35, y: 96 + bend*0.55 };
}
export function drawPierAngler(ctx,state,t){
  // red-white boat behind pier
  ctx.save(); ctx.translate(96,196);
  ctx.fillStyle='#e63946'; ctx.beginPath(); ctx.moveTo(-72,0); ctx.lineTo(78,0); ctx.lineTo(54,30); ctx.lineTo(-48,30); ctx.closePath(); ctx.fill();
  ctx.fillStyle='#ffffff'; ctx.fillRect(-72,-12,150,13); ctx.lineWidth=4; ctx.strokeStyle='#073b4c'; ctx.strokeRect(-72,-12,150,13);
  txt(ctx,'SUNREEL',2,13,19,'#ffffff','center'); ctx.restore();
  // pier deck + posts
  ctx.fillStyle='#b08968'; ctx.fillRect(0,196,285,20);
  ctx.fillStyle='#7f5539'; for(let x=8;x<285;x+=34) ctx.fillRect(x,196,5,20);
  ctx.fillRect(28,214,16,86); ctx.fillRect(128,214,16,86); ctx.fillRect(238,214,16,86);
  ctx.lineWidth=4; ctx.strokeStyle='#5e3a1e'; ctx.strokeRect(0,196,285,20);
  // bucket + tackle box
  ctx.fillStyle='#4361ee'; rr(ctx,52,158,52,40,6); ctx.fill(); ctx.strokeStyle='#073b4c'; ctx.stroke();
  txt(ctx,'🐟',78,178,26,'#fff','center');
  ctx.fillStyle='#e63946'; rr(ctx,116,170,58,28,6); ctx.fill(); ctx.stroke(); txt(ctx,'TACKLE',145,184,15,'#fff','center');
  // angler (big cartoon)
  const ax=205, ay=196, bob=Math.sin(t*0.004)*2;
  ctx.strokeStyle='#073b4c'; ctx.lineCap='round';
  ctx.lineWidth=15; ctx.beginPath(); ctx.moveTo(ax,ay-58+bob); ctx.lineTo(ax-18,ay-2); ctx.moveTo(ax,ay-58+bob); ctx.lineTo(ax+24,ay-2); ctx.stroke(); // legs base color overwritten below
  ctx.strokeStyle='#073b8a'; ctx.lineWidth=14; ctx.beginPath(); ctx.moveTo(ax,ay-62+bob); ctx.lineTo(ax-18,ay-4); ctx.moveTo(ax,ay-62+bob); ctx.lineTo(ax+24,ay-4); ctx.stroke();
  ctx.fillStyle='#ffcf00'; rr(ctx,ax-30,ay-118+bob,62,62,16); ctx.fill(); ctx.lineWidth=4; ctx.strokeStyle='#073b4c'; ctx.stroke(); // jacket
  txt(ctx,'★',ax,ay-86+bob,30,'#e63946','center');
  ctx.fillStyle='#ffcf9f'; ctx.beginPath(); ctx.arc(ax+2,ay-140+bob,27,0,Math.PI*2); ctx.fill(); ctx.stroke(); // head
  ctx.fillStyle='#e63946'; ctx.beginPath(); ctx.arc(ax+2,ay-148+bob,28,Math.PI,0); ctx.fill(); ctx.fillRect(ax+8,ay-152+bob,42,9); ctx.strokeRect(ax+8,ay-152+bob,42,9); // cap
  txt(ctx,'☺',ax+8,ay-136+bob,30,'#073b4c','center');
  const tip=rodTip(state);
  ctx.strokeStyle='#ffcf9f'; ctx.lineWidth=13; ctx.beginPath(); ctx.moveTo(ax+20,ay-102+bob); ctx.lineTo(ax+58,ay-82+bob); ctx.stroke(); // arm
  // rod
  ctx.strokeStyle='#5e3a1e'; ctx.lineWidth=7; ctx.beginPath(); ctx.moveTo(ax+42,ay-70+bob);
  ctx.quadraticCurveTo(300,120,tip.x,tip.y); ctx.stroke();
  ctx.fillStyle='#e63946'; ctx.beginPath(); ctx.arc(ax+58,ay-80+bob,11,0,Math.PI*2); ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#073b4c'; ctx.stroke();
  return tip;
}
export function drawAmbientFish(ctx,state,t){
  const list = state.ambient || [];
  list.forEach((f,i)=>{
    const x = ((f.x + t*f.speed) % 760) + 250;
    const y = f.y + Math.sin(t*0.002+i*1.7)*9;
    drawFish(ctx,x,y,f.size,f.sp,1,{alpha:0.88});
  });
}
export function drawLineBobber(ctx,state,tip,t){
  if(!state.bobber || !state.bobber.visible) return;
  const b=state.bobber;
  ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(tip.x,tip.y);
  const sag = state.mode==='fight' ? 6 : 42;
  ctx.quadraticCurveTo((tip.x+b.x)/2, Math.max(tip.y,b.y)+sag, b.x,b.y); ctx.stroke();
  if(state.mode!=='fight'){
    // splash rings
    ctx.strokeStyle='rgba(255,255,255,.9)'; ctx.lineWidth=4;
    for(let i=0;i<3;i++){ const r=18+i*16+Math.sin(t*0.008+i)*4; ctx.beginPath(); ctx.ellipse(b.x,WATER_Y+8,r,r*0.28,0,0,Math.PI*2); ctx.stroke(); }
    ctx.fillStyle='#e63946'; ctx.beginPath(); ctx.arc(b.x,b.y,13,Math.PI,0); ctx.fill();
    ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(b.x,b.y,13,0,Math.PI); ctx.fill();
    ctx.lineWidth=3; ctx.strokeStyle='#073b4c'; ctx.beginPath(); ctx.arc(b.x,b.y,13,0,Math.PI*2); ctx.stroke();
    ctx.fillStyle='#ffd60a'; ctx.fillRect(b.x-3,b.y-26,6,15);
  }
  if(state.bitePhase==='bite'){
    outlineTxt(ctx,'!',b.x,b.y-58,64,'#ffd60a','center','#c1121f');
    panel(ctx,b.x-105,b.y-118,210,42,'#ffd60a'); txt(ctx,'PRESS NOW!',b.x,b.y-97,26,'#7f1d1d','center');
  } else if(state.bitePhase==='nibble'){
    txt(ctx,'··· nibble ···',b.x,b.y-44,22,'#ffffff','center');
  }
}
export function drawFightFish(ctx,state,t){
  if(state.mode!=='fight' || !state.fish) return;
  const f=state.fish;
  const leaping = f.leap>0;
  const y = leaping ? WATER_Y-34-Math.sin(Math.min(1,f.leap)*Math.PI)*38 : f.y;
  if(leaping){
    ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=5;
    for(let i=0;i<3;i++){ ctx.beginPath(); ctx.ellipse(f.x,WATER_Y+8,34+i*24,(34+i*24)*0.28,0,0,Math.PI*2); ctx.stroke(); }
    for(let i=0;i<12;i++){ ctx.fillStyle='#ffffff'; ctx.beginPath(); ctx.arc(f.x-70+i*13,WATER_Y-8-((i*29)%42),5,0,Math.PI*2); ctx.fill(); }
  }
  drawFish(ctx,f.x,y,f.displaySize,f.sp,f.dir,{rotate:leaping?-0.35*f.dir:Math.sin(t*0.01)*0.08});
  // name tag (below a leaping fish so it never hides behind the banner)
  const tagY = leaping ? y+f.displaySize*0.34 : y-86;
  panel(ctx,f.x-128,tagY,256,40,'#ffffff');
  txt(ctx,`${f.sp.name}  ${f.kg.toFixed(1)}kg`,f.x,tagY+20,21,rarityColor(f.sp.rarity),'center');
}
export function drawPowerMeter(ctx,state){
  if(state.mode!=='power' && !state.showPower) return;
  panel(ctx,300,392,560,70,'#ffffff');
  txt(ctx,'CAST POWER',322,414,22,'#073b4c','left');
  txt(ctx,'release in the green!',838,414,20,'#2a9d8f','right');
  // track with perfect zone 0.72-0.88
  rr(ctx,322,430,516,22,11); ctx.fillStyle='#e9ecef'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#073b4c'; ctx.stroke();
  ctx.fillStyle='#06d6a0'; ctx.fillRect(322+516*0.72,432,516*0.16,18);
  const px=322+516*Math.max(0,Math.min(1,state.power));
  ctx.fillStyle='#e63946'; rr(ctx,px-7,424,14,34,6); ctx.fill(); ctx.strokeStyle='#073b4c'; ctx.stroke();
  txt(ctx,'PERFECT',322+516*0.8,441,16,'#073b4c','center');
}
export function drawFightMeters(ctx,state){
  if(state.mode!=='fight' || !state.fish) return;
  panel(ctx,285,378,620,88,'#ffffff');
  txt(ctx,'LINE TENSION',305,398,21,'#073b4c','left');
  txt(ctx,state.holding?'REELING… ease off in red!':'HOLD SPACE / MOUSE TO REEL',885,398,20,state.holding?'#2a9d8f':'#e63946','right');
  const x=305,y=414,w=580;
  rr(ctx,x,y,w,22,11); ctx.fillStyle='#e9ecef'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#073b4c'; ctx.stroke();
  const gz=state.greenZone||[0.45,0.78];
  ctx.fillStyle='#06d6a0'; ctx.fillRect(x+w*gz[0],y+2,w*(gz[1]-gz[0]),18);
  ctx.fillStyle='#e63946'; ctx.fillRect(x+w*0.9,y+2,w*0.1-2,18);
  const px=x+w*Math.max(0,Math.min(1,state.tension));
  ctx.fillStyle=state.tension>0.9?'#e63946':'#073b4c'; rr(ctx,px-7,y-6,14,34,6); ctx.fill();
  txt(ctx,'GREEN = FAST',x+w*Math.min(0.7,gz[1]-0.1),y+11,16,'#073b4c','center');
  txt(ctx,'FISH STAMINA',305,452,19,'#073b4c','left');
  bar(ctx,450,442,435,20,state.fish.stamina/state.fish.maxStamina,'#ff8500');
}
export function clockLabel(mins){ const h=Math.floor(mins/60), m=Math.floor(mins%60); return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}`; }
export function drawHUD(ctx,state,t){
  ctx.fillStyle='#073b4c'; ctx.fillRect(HUD_X,0,300,H);
  ctx.fillStyle='#ffd60a'; ctx.fillRect(HUD_X,0,6,H);
  txt(ctx,'SUNREEL',1132,30,38,'#ffd60a','center');
  txt(ctx,'REEF CHAMPIONSHIP',1132,58,17,'#ffffff','center');
  // coins / day row
  panel(ctx,996,74,128,54,'#fff3b0'); txt(ctx,'🪙 COINS',1060,92,17,'#7f5539','center'); txt(ctx,state.coins,1060,114,28,'#073b4c','center');
  panel(ctx,1132,74,132,54,'#caf0f8'); txt(ctx,`DAY ${state.day}  ${clockLabel(state.clock)}`,1198,92,17,'#073b4c','center');
  txt(ctx,`${state.weather.icon} ${state.weather.name}`,1198,114,19,'#0077b6','center');
  txt(ctx,`🎣 CATCHES ${state.catchesToday}   COMBO x${Math.max(1,state.combo)}`,1132,146,20,'#ffffff','center');
  // spot tabs
  SPOTS.forEach((s,i)=>{
    const x=996+i*90;
    rr(ctx,x,160,84,40,10); ctx.fillStyle=i===state.spotIdx?'#ffd60a':'#118ab2'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#ffffff'; ctx.stroke();
    txt(ctx,`${i+1} ${s.short.split(' ')[1]||s.short}`,x+42,180,17,i===state.spotIdx?'#073b4c':'#ffffff','center');
  });
  txt(ctx,`${SPOTS[state.spotIdx].short} · ${SPOTS[state.spotIdx].depthLabel}`,1132,216,18,'#caf0f8','center');
  // quests
  panel(ctx,996,230,268,92,'#ffffff');
  txt(ctx,'★ DAILY QUESTS',1010,248,20,'#e63946','left');
  state.quests.forEach((q,i)=>{
    const y=272+i*18;
    txt(ctx,`${q.done?'✓':'•'} ${q.text}`,1010,y,16,q.done?'#2a9d8f':'#073b4c','left');
    txt(ctx,`${Math.min(q.progress,q.target)}/${q.target}`,1252,y,16,'#073b4c','right');
  });
  // catch log
  panel(ctx,996,330,268,76,'#e0fbfc');
  txt(ctx,'RECENT CATCHES',1010,346,18,'#0077b6','left');
  if(!state.log.length) txt(ctx,'No fish yet — cast!',1010,372,18,'#073b4c','left');
  state.log.slice(0,3).forEach((e,i)=>{
    const label=e.name.length>15?e.name.slice(0,15)+'…':e.name;
    txt(ctx,`${label} ${e.kg.toFixed(1)}kg`,1010,366+i*17,14,'#073b4c','left');
    txt(ctx,`+${e.coins}🪙`,1252,366+i*17,14,'#e07a1f','right');
  });
  HUD_BUTTONS.forEach(b=>{
    rr(ctx,b.x,b.y,b.w,b.h,12); ctx.fillStyle='#ffd60a'; ctx.fill(); ctx.lineWidth=3; ctx.strokeStyle='#ffffff'; ctx.stroke();
    txt(ctx,b.label,b.x+b.w/2,b.y+b.h/2,17,'#073b4c','center');
  });
}
export function drawBanner(ctx,state,t){
  if(!state.banner || t>state.banner.until) return;
  const b=state.banner;
  panel(ctx,240,18,500,74,b.color||'#ffd60a');
  txt(ctx,b.text,490,46,36,'#073b4c','center');
  if(b.sub) txt(ctx,b.sub,490,76,21,'#073b4c','center');
}
export function drawToasts(ctx,state,t){
  (state.toasts||[]).filter(x=>t<x.until).slice(0,2).forEach((toast,i)=>{
    panel(ctx,600,104+i*54,360,46,'#06d6a0');
    txt(ctx,toast.text,780,127+i*54,22,'#073b4c','center');
  });
}
export function drawTitle(ctx,state,t){
  ctx.fillStyle='rgba(7,59,76,.28)'; ctx.fillRect(0,0,SCENE_W,H);
  outlineTxt(ctx,'SUNREEL',552,92,100,'#ffd60a','center','#073b4c');
  panel(ctx,252,140,600,48,'#e63946'); txt(ctx,'★ REEF FISHING CHAMPIONSHIP ★',552,164,30,'#ffffff','center');
  panel(ctx,150,202,680,138,'rgba(255,255,255,.96)');
  txt(ctx,'HOLD SPACE to cast  ·  press on  !  to hook',490,230,25,'#073b4c','center');
  txt(ctx,'Hold to reel — keep tension in the GREEN',490,264,25,'#0077b6','center');
  txt(ctx,'12 species · 3 spots · quests · shop · golden legend',490,298,23,'#2a9d8f','center');
  txt(ctx,'Keys: 1/2/3 spot · B shop · C album · H help · M mute',490,326,20,'#555555','center');
  rr(ctx,PLAY_BTN.x,PLAY_BTN.y,PLAY_BTN.w,PLAY_BTN.h,20); ctx.fillStyle='#06d6a0'; ctx.fill(); ctx.lineWidth=5; ctx.strokeStyle='#073b4c'; ctx.stroke();
  txt(ctx,PLAY_BTN.label,490,PLAY_BTN.y+38,44,'#073b4c','center');
  if(state.bestCatch) txt(ctx,`Best: ${state.bestCatch.sp.name} ${state.bestCatch.kg.toFixed(1)}kg`,490,452,21,'#ffffff','center');
}
export function drawCatchCard(ctx,state,t){
  const c=state.lastCatch; if(!c) return;
  ctx.fillStyle='rgba(7,59,76,.35)'; ctx.fillRect(0,0,SCENE_W,H);
  panel(ctx,205,40,570,400,'#ffffff');
  panel(ctx,205,40,570,56,rarityColor(c.sp.rarity));
  txt(ctx,c.isNew?'★ NEW SPECIES! ★':'CATCH!',490,68,34,'#ffffff','center');
  drawFish(ctx,490,188,252,c.sp,1,{rotate:Math.sin(t*0.004)*0.04});
  txt(ctx,c.sp.name,490,282,42,'#073b4c','center');
  stars(ctx,c.sp.stars,490,314,32);
  txt(ctx,`${c.kg.toFixed(2)} kg`,350,350,36,'#0077b6','center');
  txt(ctx,`+${c.coins} 🪙`,630,350,36,'#e07a1f','center');
  txt(ctx,`${RARITY_NAMES[c.sp.rarity]}${c.isBest?' · PERSONAL BEST!':''} · combo x${Math.max(1,state.combo)}`,490,384,21,'#555555','center');
  // album strip
  SPECIES.forEach((sp,i)=>{
    const x=252+i*42, caught=!!state.album[sp.id];
    ctx.fillStyle=caught?'#caf0f8':'#e9ecef'; rr(ctx,x-18,416-14,36,28,8); ctx.fill();
    if(caught) drawFish(ctx,x,416,34,sp,1); else txt(ctx,'?',x,416,20,'#999999','center');
  });
}
export function drawShop(ctx,state){
  ctx.fillStyle='rgba(7,59,76,.55)'; ctx.fillRect(0,0,SCENE_W,H);
  panel(ctx,90,36,800,408,'#ffffff');
  txt(ctx,'🛒 TACKLE SHOP',490,72,40,'#073b4c','center');
  txt(ctx,`Coins: ${state.coins} 🪙   ·   click a row or press 4-7   ·   B / ESC close`,490,106,21,'#555555','center');
  UPGRADES.forEach((u,i)=>{
    const tier=state.upgrades[u.id], y=132+i*72, maxed=tier>=4, price=maxed?null:u.prices[tier+1];
    panel(ctx,130,y,720,60, maxed?'#e9ecef':'#fff8d6');
    txt(ctx,`${u.icon} ${u.name}`,152,y+30,27,'#073b4c','left');
    txt(ctx,`${u.tiers[tier]}${maxed?' (MAX)':' → '+u.tiers[tier+1]}`,360,y+22,21,'#0077b6','left');
    txt(ctx,u.effect,360,y+44,18,'#666666','left');
    for(let k=0;k<5;k++){ ctx.fillStyle=k<=tier?'#06d6a0':'#dee2e6'; rr(ctx,640+k*26,y+18,20,24,5); ctx.fill(); }
    txt(ctx,maxed?'MAX':`${price} 🪙`,828,y+30,25,(!maxed&&state.coins>=price)?'#2a9d8f':'#c1121f','right');
  });
}
export function drawAlbum(ctx,state){
  ctx.fillStyle='rgba(7,59,76,.55)'; ctx.fillRect(0,0,SCENE_W,H);
  panel(ctx,60,30,860,420,'#ffffff');
  const got=Object.keys(state.album).length;
  txt(ctx,`📖 SPECIES ALBUM  ${got}/12`,490,66,38,'#073b4c','center');
  SPECIES.forEach((sp,i)=>{
    const col=i%4, row=Math.floor(i/4), x=92+col*212, y=96+row*112, caught=!!state.album[sp.id];
    panel(ctx,x,y,196,100,caught?'#e0fbfc':'#f1f3f5');
    if(caught){ drawFish(ctx,x+98,y+36,120,sp,1); txt(ctx,sp.name,x+98,y+72,18,'#073b4c','center'); txt(ctx,`best ${(state.bests[sp.id]||0).toFixed(1)}kg`,x+98,y+90,16,'#0077b6','center'); }
    else { txt(ctx,'?',x+98,y+36,44,'#adb5bd','center'); txt(ctx,'???',x+98,y+74,20,'#868e96','center'); txt(ctx,RARITY_NAMES[sp.rarity],x+98,y+92,15,rarityColor(sp.rarity),'center'); }
  });
  txt(ctx,'C / ESC close',490,434,20,'#666666','center');
}
export function drawHelp(ctx,state){
  ctx.fillStyle='rgba(7,59,76,.6)'; ctx.fillRect(0,0,SCENE_W,H);
  panel(ctx,170,48,640,384,'#ffffff');
  txt(ctx,'HOW TO PLAY',490,88,42,'#073b4c','center');
  const lines=[
    'HOLD SPACE / MOUSE — charge cast, release in PERFECT',
    'Farther casts reach deeper, rarer fish',
    'Wait for the bobber… press fast on the  !',
    'PERFECT / GREAT / GOOD hooks build your combo',
    'FIGHT: hold to reel, release before the RED zone',
    'Green tension drains fish stamina fastest',
    '1/2/3 spots · B shop · C album · P pause · M mute',
    'Finish quests, fill the album, find the GOLDEN SUNREEL!',
  ];
  lines.forEach((s,i)=>txt(ctx,s,490,140+i*36,23,i%2?'#0077b6':'#073b4c','center'));
}
export function drawDaySummary(ctx,state){
  ctx.fillStyle='rgba(7,59,76,.55)'; ctx.fillRect(0,0,SCENE_W,H);
  panel(ctx,230,66,520,348,'#ffffff');
  txt(ctx,`🌅 DAY ${state.day} DONE!`,490,112,44,'#e07a1f','center');
  const d=state.dayStats||{catches:0,kg:0,coins:0,quests:0};
  txt(ctx,`Catches: ${d.catches}`,490,172,30,'#073b4c','center');
  txt(ctx,`Total weight: ${d.kg.toFixed(1)} kg`,490,216,30,'#0077b6','center');
  txt(ctx,`Coins earned: ${d.coins} 🪙`,490,260,30,'#e07a1f','center');
  txt(ctx,`Quests done: ${d.quests}/3`,490,304,30,'#2a9d8f','center');
  panel(ctx,340,338,300,56,'#06d6a0'); txt(ctx,'NEXT DAY ▶',490,366,30,'#073b4c','center');
}
export function drawMessage(ctx,state){
  if(state.mode==='title'||state.mode==='catch'||state.mode==='shop'||state.mode==='album'||state.mode==='help'||state.mode==='summary') return;
  if(state.message) { panel(ctx,250,18,480,46,'rgba(255,255,255,.95)'); txt(ctx,state.message,490,41,24,'#073b4c','center'); }
}
export function render(ctx,state,t){
  ctx.clearRect(0,0,W,H);
  drawSky(ctx,state,t);
  drawSea(ctx,state,t);
  drawAmbientFish(ctx,state,t);
  const tip=drawPierAngler(ctx,state,t);
  drawFightFish(ctx,state,t);
  drawLineBobber(ctx,state,tip,t);
  drawPowerMeter(ctx,state);
  drawFightMeters(ctx,state);
  drawMessage(ctx,state);
  drawBanner(ctx,state,t);
  if(state.mode==='title') drawTitle(ctx,state,t);
  if(state.mode==='catch') drawCatchCard(ctx,state,t);
  if(state.mode==='shop') drawShop(ctx,state);
  if(state.mode==='album') drawAlbum(ctx,state);
  if(state.mode==='help') drawHelp(ctx,state);
  if(state.mode==='summary') drawDaySummary(ctx,state);
  if(state.paused){ ctx.fillStyle='rgba(7,59,76,.5)'; ctx.fillRect(0,0,SCENE_W,H); outlineTxt(ctx,'⏸ PAUSED',490,240,64,'#ffffff'); }
  drawToasts(ctx,state,t);
  drawHUD(ctx,state,t);
}
