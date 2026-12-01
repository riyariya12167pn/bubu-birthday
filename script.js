/* ===== EDIT HERE ===== */
const CONFIG={
  name:"Bubu", from:"Pranati",
  sub:"Today is all about you. Your bubu made you a tiny world 🎂",
  letter:[
    "Happy birthday Love,my {name}!",
    "I wanted to make something as cute as you are, so here is a little place just for you.",
    "Thank you for every smile, every silly moment and for being so easy to love. You make my ordinary days feel soft and warm.",
    "I hope this year is full of good food, good news and lots of cuddles. I promise to keep making memories with you.",
    "I love you, Moi Love.",
    "No matter what, I'll always be on your side."
  ],
  signature:"Forever your Bubu,\n{from} 💕",
  // Optional: your own songs. Put the file next to this page, or paste a URL.
  songs:[
    {title:"Happy Birthday tune 🎂", tune:true},
    {title:"Our song 💗 (add your file)", url:""}
  ]
};
/* ===================== */
const $=s=>document.querySelector(s), rep=t=>t.replace('{name}',CONFIG.name).replace('{from}',CONFIG.from);
$('#title').textContent='Happy Birthday, '+CONFIG.name+'!'; $('#sub').textContent=CONFIG.sub;
$('#letter').innerHTML=CONFIG.letter.map(p=>`<p>${rep(p)}</p>`).join('')+`<p class="sig">${rep(CONFIG.signature)}</p>`;
document.title='Happy Birthday '+CONFIG.name;

/* floating hearts (few, cheap) */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!reduce)setInterval(()=>{if(document.hidden)return;const e=document.createElement('div');e.className='fl';e.textContent=['🎂','🧁','🍰','🎂','🧁','💗','🎈'][Math.random()*7|0];
  e.style.left=Math.random()*95+'vw';e.style.fontSize=22+Math.random()*28+'px';e.style.animationDuration=7+Math.random()*6+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),13000)},300);

/* confetti burst of emoji */
function party(n=24){for(let i=0;i<n;i++){const e=document.createElement('div');e.className='toastc';e.textContent=['🎉','💖','🎂','✨','🧁'][i%5];
  e.style.left='50%';e.style.top='45%';e.style.setProperty('--x',(Math.random()-.5)*340+'px');e.style.setProperty('--y',(Math.random()-.8)*320+'px');document.body.appendChild(e);setTimeout(()=>e.remove(),1300)}}

/* letter */
$('#env').onclick=()=>{$('#env').style.display='none';$('#letter').classList.add('show');party(18)};
$('#env').onkeydown=e=>{if(e.key==='Enter'||e.key===' ')$('#env').click()};

/* songs: nothing autoplays. Happy Birthday is synthesised (public-domain tune). */
let ac,stopFn=null,curBtn=null;
const N={C4:261.6,D4:293.7,E4:329.6,F4:349.2,G4:392,A4:440,Bb4:466.2,C5:523.3};
const tune=[['C4',.75],['C4',.25],['D4',1],['C4',1],['F4',1],['E4',2],['C4',.75],['C4',.25],['D4',1],['C4',1],['G4',1],['F4',2],['C4',.75],['C4',.25],['C5',1],['A4',1],['F4',1],['E4',1],['D4',1],['Bb4',.75],['Bb4',.25],['A4',1],['F4',1],['G4',1],['F4',2]];
function playTune(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();let t=ac.currentTime+.05,stopped=false;const nodes=[];
  tune.forEach(([n,d])=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=N[n];o.connect(g);g.connect(ac.destination);
    const len=d*.45;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+len);o.start(t);o.stop(t+len+.05);nodes.push(o);t+=len});
  return()=>{nodes.forEach(o=>{try{o.stop()}catch(e){}})}}
const songsEl=$('#songs');
CONFIG.songs.forEach(s=>{const b=document.createElement('button');b.textContent=s.title;songsEl.appendChild(b);let audio;
  b.onclick=()=>{const was=curBtn===b;if(stopFn){stopFn();stopFn=null}if(curBtn){curBtn.classList.remove('on');curBtn=null}if(was)return;
    if(s.tune){const end=playTune();stopFn=end;const ms=tune.reduce((a,x)=>a+x[1]*450,0);setTimeout(()=>{if(curBtn===b){b.classList.remove('on');curBtn=null}},ms+200);party(10)}
    else if(s.url){audio=audio||new Audio(s.url);audio.loop=true;audio.play().catch(()=>{$('#msg').textContent='Could not load that song file.'});stopFn=()=>audio.pause()}
    else{$('#msg').textContent='Add your song file in CONFIG.songs to play it here.';return}
    curBtn=b;b.classList.add('on')}});

/* background music: loops from the first tap (browsers need one tap before sound) */
let musicOn=false,loopTimer,stopLoop;
const tuneMs=tune.reduce((a,x)=>a+x[1]*450,0)+700;
function loopMusic(){stopLoop=playTune();loopTimer=setTimeout(loopMusic,tuneMs)}
function setMusic(on){musicOn=on;clearTimeout(loopTimer);if(stopLoop)stopLoop();if(on)loopMusic();$('#mute').textContent=on?'🔊':'🔇'}
$('#gate').onclick=()=>{$('#gate').remove();setMusic(true);party(20)};
$('#mute').onclick=()=>setMusic(!musicOn);

/* ===== EDIT YOUR FLASH CARDS HERE (emoji, feeling, your message) ===== */
const CARDS=[
  ["😊","When you're happy","Seeing you smile and giggle like khekhekhe is my favourite thing in the whole world."],
  ["😢","When you're sad","Come here. I'm right beside you,always baba and we'll get through it together."],
  ["😤","When you're angry","Take a deep breath. I love you even when you're grumpy, hehe cutie bubu."],
  ["😴","When you're tired","Rest, my love. You've done enough today. Sleep well. Baad me Kam kr liyo"],
  ["🥺","When you miss me","I'm missing you too. Close your eyes, Imagine I'm hugging you right now and always."],
  ["😅","When you're stressed","You are stronger than you think. I believe in you."],
  ["🤣","When you need a laugh","Remember our silliest moment. Yes, that one...how u ragebait me.. mere pagleee.. 😂"],
  ["🥰","When you need love","You are loved, always, more than you know. And I will be there always loving you so never think you are alone bubu"]
];
$('#cards').innerHTML=CARDS.map(c=>`<button class="fc"><div class="in"><div class="f"><span>${c[0]}</span>${c[1]}</div><div class="b">${c[2]}</div></div></button>`).join('');
document.querySelectorAll('.fc').forEach(b=>b.onclick=()=>{b.classList.toggle('open');if(b.classList.contains('open'))party(6)});
function show(p){$('#p1').classList.toggle('hidden',p!==1);$('#p2').classList.toggle('hidden',p!==2);scrollTo(0,0)}
$('#next').onclick=()=>show(2);$('#back').onclick=()=>show(1);

/* catch game */
const cv=$('#game'),cx=cv.getContext('2d'),W=300,H=400;
let px=W/2,items=[],score=0,left=60,run=false,last=0,spawn=0,best=0,timerId;
const kinds=[{e:'💖',p:1,w:6},{e:'🎂',p:3,w:2},{e:'🥦',p:-2,w:3}];
function pos(e){const r=cv.getBoundingClientRect();px=Math.max(28,Math.min(W-28,(e.clientX-r.left)/r.width*W))}
cv.addEventListener('pointermove',pos);cv.addEventListener('pointerdown',pos);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')px=Math.max(28,px-24);if(e.key==='ArrowRight')px=Math.min(W-28,px+24)});
function draw(){cx.clearRect(0,0,W,H);cx.textAlign='center';cx.font='30px serif';items.forEach(i=>cx.fillText(i.e,i.x,i.y));cx.font='46px serif';cx.fillText('🧺',px,H-14)}
function step(t){if(!run)return;let boom=false;const dt=Math.min((t-last)/1000,.05);last=t;spawn-=dt;
  if(spawn<=0){spawn=.55-Math.min(.3,(60-left)/160);let r=Math.random()*11,k=kinds[0];for(const q of kinds){if((r-=q.w)<0){k=q;break}}items.push({...k,x:24+Math.random()*(W-48),y:-20,v:110+Math.random()*80+(60-left)*1.5})}
  items.forEach(i=>i.y+=i.v*dt);
  items=items.filter(i=>{if(i.y>H-40&&i.y<H&&Math.abs(i.x-px)<34){if(i.p<0)boom=true;else{score+=i.p;$('#score').textContent=score}return false}return i.y<H+20});if(boom){end('boom');draw();return}
  draw();requestAnimationFrame(step)}
function end(why){run=false;clearInterval(timerId);best=Math.max(best,score);$('#best').textContent=best;$('#play').textContent='Play again';
  $('#msg').textContent=(why==='boom'?'Oops, broccoli! 🥦 Game over. ':'')+`Your score: ${score} 🎉`;if(score>=40)party(30);$('#next').classList.remove('hidden')}
$('#play').onclick=()=>{score=0;left=60;items=[];spawn=0;run=true;$('#score').textContent=0;$('#time').textContent=60;$('#msg').textContent='';$('#play').textContent='Playing…';
  clearInterval(timerId);timerId=setInterval(()=>{$('#time').textContent=--left;if(left<=0)end()},1000);last=performance.now();requestAnimationFrame(step)};
draw();
