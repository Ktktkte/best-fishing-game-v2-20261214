// SUNREEL synth audio: WebAudio only, no assets
let ctx = null;
let muted = false;
let musicTimer = null;
let step = 0;
const SCALE = [261.6, 293.7, 329.6, 392.0, 440.0, 523.3, 587.3, 659.3];
export function isMuted(){ return muted; }
export function setMuted(v){ muted = !!v; if (muted) stopMusic(); }
export function toggleMute(){ setMuted(!muted); return muted; }
export function ensureAudio(){
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(()=>{}); return ctx; }
  try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch(e){ ctx = null; }
  return ctx;
}
function tone(freq, dur=0.15, type='sine', vol=0.16, slideTo=null, delay=0){
  if (muted || !ensureAudio()) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator(); const g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + dur + 0.03);
}
function noise(dur=0.25, vol=0.12, freq=900){
  if (muted || !ensureAudio()) return;
  const n = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i=0;i<n;i++) d[i] = (Math.random()*2-1) * (1 - i/n);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const f = ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=freq;
  const g = ctx.createGain(); g.gain.value = vol;
  src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
}
export const sfx = {
  cast(){ tone(500,0.35,'sine',0.10,1100); noise(0.2,0.05,1400); },
  splash(){ noise(0.35,0.16,700); tone(220,0.2,'sine',0.08,90); },
  nibble(){ tone(880,0.07,'square',0.05); },
  bite(){ tone(1174,0.12,'square',0.12); tone(1568,0.16,'square',0.12,null,0.09); },
  perfect(){ [523,659,784,1046].forEach((f,i)=>tone(f,0.16,'triangle',0.16,null,i*0.07)); },
  good(){ tone(659,0.14,'triangle',0.14); tone(880,0.16,'triangle',0.14,null,0.08); },
  escape(){ tone(600,0.35,'sawtooth',0.07,180); },
  snap(){ noise(0.15,0.2,2200); tone(1200,0.2,'square',0.08,200); },
  creak(){ tone(140+Math.random()*60,0.12,'sawtooth',0.045,90); },
  reel(){ tone(340+Math.random()*80,0.05,'square',0.03); },
  coin(){ tone(1318,0.1,'square',0.1); tone(1760,0.18,'square',0.1,null,0.07); },
  buy(){ [784,988,1174].forEach((f,i)=>tone(f,0.13,'triangle',0.14,null,i*0.06)); },
  quest(){ [659,784,988,1318].forEach((f,i)=>tone(f,0.18,'triangle',0.15,null,i*0.08)); },
  fanfare(){ [523,659,784,1046,784,1046].forEach((f,i)=>tone(f,0.24,'triangle',0.17,null,i*0.11)); },
  click(){ tone(740,0.06,'triangle',0.09); },
};
export function startMusic(){
  if (muted || musicTimer || !ensureAudio()) return;
  const pattern = [0,2,4,2,5,4,2,1,0,2,4,7,5,4,2,1];
  musicTimer = setInterval(()=>{
    if (muted) return;
    tone(SCALE[pattern[step % pattern.length]], 0.32, 'triangle', 0.045);
    if (step % 4 === 0) tone(130.8, 0.6, 'sine', 0.05);
    step++;
  }, 340);
}
export function stopMusic(){ if (musicTimer){ clearInterval(musicTimer); musicTimer=null; } }
