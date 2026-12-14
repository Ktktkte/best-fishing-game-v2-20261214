// SUNREEL — Reef Fishing Championship: static game data
export const SPECIES = [
  { id:'sunny',    name:'Sunny Perch',     rarity:1, stars:1, minKg:0.4, maxKg:2.2,  value:14,  body:'#ffd23f', belly:'#fff3b0', fin:'#ff8c42', stripe:'#e07a1f', shape:'round',  depth:'shallow', spots:[0,1], fight:0.55, blurb:'A cheerful reef regular.' },
  { id:'coral',    name:'Coral Snapper',   rarity:1, stars:1, minKg:0.8, maxKg:3.6,  value:22,  body:'#ff5d73', belly:'#ffd6dd', fin:'#c9184a', stripe:'#ffffff', shape:'round',  depth:'shallow', spots:[0,1], fight:0.65, blurb:'Loves sunny pier shade.' },
  { id:'lagoon',   name:'Lagoon Mullet',   rarity:1, stars:2, minKg:0.6, maxKg:3.0,  value:26,  body:'#4cc9f0', belly:'#e0fbfc', fin:'#4361ee', stripe:'#ffffff', shape:'sleek',  depth:'mid',     spots:[0,1,2], fight:0.7, blurb:'Fast, flashy, silver-blue.' },
  { id:'parrot',   name:'Parrot Wrasse',   rarity:2, stars:2, minKg:1.2, maxKg:5.4,  value:48,  body:'#06d6a0', belly:'#caffbf', fin:'#118ab2', stripe:'#ffd166', shape:'round',  depth:'mid',     spots:[1], fight:0.85, blurb:'Crunchy coral gardener.' },
  { id:'tiger',    name:'Tiger Grouper',   rarity:2, stars:3, minKg:2.0, maxKg:8.5,  value:78,  body:'#f4845f', belly:'#f7ede2', fin:'#7f5539', stripe:'#3d2314', shape:'stout',  depth:'mid',     spots:[1,2], fight:1.05, blurb:'Striped reef bruiser.' },
  { id:'sail',     name:'Sailfin Runner',  rarity:2, stars:3, minKg:1.8, maxKg:7.2,  value:92,  body:'#7209b7', belly:'#e0aaff', fin:'#4cc9f0', stripe:'#ffd60a', shape:'sleek',  depth:'mid',     spots:[0,2], fight:1.15, blurb:'Leaps like it means it.' },
  { id:'ember',    name:'Ember Koi',       rarity:3, stars:3, minKg:1.5, maxKg:6.0,  value:130, body:'#ff6b35', belly:'#ffffff', fin:'#d00000', stripe:'#ffffff', shape:'round',  depth:'shallow', spots:[0,1], fight:0.95, blurb:'A living sunset.' },
  { id:'moon',     name:'Moon Moray',      rarity:3, stars:4, minKg:3.0, maxKg:11.0, value:175, body:'#5e60ce', belly:'#caf0f8', fin:'#48bfe3', stripe:'#ffffff', shape:'eel',    depth:'deep',    spots:[1,2], fight:1.25, blurb:'Long, strong, mysterious.' },
  { id:'captain',  name:'Captain Barracuda',rarity:3,stars:4, minKg:3.5, maxKg:14.0, value:210, body:'#90e0a8', belly:'#f1fa8c', fin:'#2d6a4f', stripe:'#1b4332', shape:'sleek',  depth:'deep',    spots:[2], fight:1.45, blurb:'Teeth, speed, attitude.' },
  { id:'royal',    name:'Royal Bluefin',   rarity:4, stars:5, minKg:6.0, maxKg:24.0, value:340, body:'#023e8a', belly:'#ade8f4', fin:'#0096c7', stripe:'#ffd60a', shape:'stout',  depth:'deep',    spots:[2], fight:1.7, blurb:'The deep-drop prize.' },
  { id:'crystal',  name:'Crystal Ray',     rarity:4, stars:5, minKg:5.0, maxKg:20.0, value:390, body:'#b8f2e6', belly:'#ffffff', fin:'#5e60ce', stripe:'#ff70a6', shape:'ray',    depth:'deep',    spots:[1,2], fight:1.55, blurb:'Glides like glass.' },
  { id:'golden',   name:'GOLDEN SUNREEL',  rarity:5, stars:5, minKg:8.0, maxKg:32.0, value:900, body:'#ffcf00', belly:'#fff8d6', fin:'#ff8500', stripe:'#ffffff', shape:'stout',  depth:'deep',    spots:[0,1,2], fight:2.0, blurb:'Legend of the championship!' },
];
export const RARITY_NAMES = ['','COMMON','UNCOMMON','RARE','EPIC','LEGENDARY'];
export const SPOTS = [
  { id:'pier', name:'1 SUNNY PIER', short:'Sunny Pier', sky:'#7ee7ff', sky2:'#e8fbff', sea:'#00b4d8', sea2:'#48cae4', sand:'#ffe8a3', depthLabel:'SHALLOW 2-6m', bite:1.0, desc:'Easy bites, bright reef' },
  { id:'cove', name:'2 CORAL COVE', short:'Coral Cove', sky:'#8bf5c8', sky2:'#eafff3', sea:'#00a896', sea2:'#02c39a', sand:'#fff1b8', depthLabel:'REEF 5-12m', bite:0.9, desc:'Coral giants hide here' },
  { id:'drop', name:'3 DEEP DROP', short:'Deep Drop', sky:'#a0c4ff', sky2:'#eef6ff', sea:'#0077b6', sea2:'#00b4d8', sand:'#e8e3c8', depthLabel:'DEEP 15-40m', bite:0.78, desc:'Huge fish, hard fights' },
];
export const WEATHERS = [
  { id:'sunny', name:'SUNNY', icon:'☀', bite:1.0, desc:'Perfect fishing weather' },
  { id:'breezy', name:'BREEZY', icon:'≋', bite:1.18, desc:'Wind stirs up bites +18%' },
  { id:'squall', name:'RAIN SQUALL', icon:'☂', bite:1.35, desc:'Fish feed in the rain +35%' },
];
export const UPGRADES = [
  { id:'rod', name:'ROD', icon:'🎣', tiers:['Bamboo','Carbon','Sunflex','Titan','SUNREEL X'], prices:[0,120,300,650,1200], effect:'Wider green tension zone' },
  { id:'line', name:'LINE', icon:'🧵', tiers:['Nylon','Braided','Fluoro','Kevlar','Diamond'], prices:[0,100,260,560,1000], effect:'Harder to snap' },
  { id:'reel', name:'REEL', icon:'⚙', tiers:['Hand','Spinner','Turbo','Pro Drag','Champion'], prices:[0,110,280,600,1100], effect:'Reel in faster' },
  { id:'bait', name:'BAIT', icon:'🦐', tiers:['Bread','Worms','Shrimp','Glow Lure','Golden Bait'], prices:[0,90,240,520,950], effect:'Rarer fish bite' },
];
export const QUEST_POOL = [
  { id:'reef3', text:'Catch 3 reef fish', target:3, reward:90, kind:'catch' },
  { id:'big5', text:'Land a 5kg+ fish', target:1, reward:140, kind:'big' },
  { id:'perfect2', text:'Perfect-hook twice', target:2, reward:120, kind:'perfect' },
  { id:'coins', text:'Earn 300 coins today', target:300, reward:100, kind:'coins' },
  { id:'combo3', text:'Reach x3 combo', target:3, reward:130, kind:'combo' },
  { id:'rare1', text:'Catch a RARE+ fish', target:1, reward:180, kind:'rare' },
  { id:'catch6', text:'Catch 6 fish today', target:6, reward:160, kind:'catch' },
];
export const ACHIEVEMENTS = [
  { id:'first', name:'First Catch!', test:(s)=>s.totalCatches>=1 },
  { id:'ten', name:'10 Fish Landed', test:(s)=>s.totalCatches>=10 },
  { id:'rich', name:'1000 Coins Earned', test:(s)=>s.totalEarned>=1000 },
  { id:'album6', name:'Half the Album!', test:(s)=>Object.keys(s.album).length>=6 },
  { id:'legend', name:'LEGEND FOUND', test:(s)=>!!s.album.golden },
  { id:'combo5', name:'x5 Combo Master', test:(s)=>s.bestCombo>=5 },
];
export const BAIT_NAMES = ['Bread','Worms','Shrimp','Glow Lure','Golden Bait'];
export function speciesById(id){ return SPECIES.find(s=>s.id===id) || SPECIES[0]; }
export function rarityColor(r){ return ['','#6c757d','#2a9d8f','#4361ee','#9d4edd','#ff8500'][r] || '#333'; }
