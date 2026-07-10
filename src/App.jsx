import { useState, useEffect, useRef } from "react";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const NUMBERS  = Array.from({ length: 10 }, (_, i) => i);
const SHAPES = [
  { name:"Circle",emoji:"⭕"},{name:"Square",emoji:"🟥"},{name:"Triangle",emoji:"🔺"},
  {name:"Rectangle",emoji:"▬"},{name:"Star",emoji:"⭐"},{name:"Heart",emoji:"❤️"},
  {name:"Diamond",emoji:"💎"},{name:"Oval",emoji:"🥚"},{name:"Pentagon",emoji:"⬠"},{name:"Hexagon",emoji:"⬡"},
];
const COLORS = [
  {name:"Red",hex:"#FF4444"},{name:"Blue",hex:"#4488FF"},{name:"Yellow",hex:"#FFDD00"},
  {name:"Green",hex:"#44BB44"},{name:"Orange",hex:"#FF8800"},{name:"Purple",hex:"#9944CC"},
  {name:"Pink",hex:"#FF77AA"},{name:"Brown",hex:"#885533"},{name:"Black",hex:"#222222"},{name:"White",hex:"#EEEEEE"},
];
const CATEGORIES = [
  {id:"alphabets",label:"Alphabets",emoji:"🔤",color1:"#FF0080",color2:"#7B00D4",mascot:"🦄",glow:"#FF0080"},
  {id:"numbers",label:"Numbers",emoji:"🔢",color1:"#00D4FF",color2:"#0047AB",mascot:"🐙",glow:"#00D4FF"},
  {id:"shapes",label:"Shapes",emoji:"🔷",color1:"#FFD700",color2:"#FF6B00",mascot:"🦁",glow:"#FFD700"},
  {id:"colors",label:"Colors",emoji:"🎨",color1:"#00FF88",color2:"#007744",mascot:"🦋",glow:"#00FF88"},
];
const EMOJIS={A:"🍎",B:"⚽",C:"🐱",D:"🐶",E:"🐘",F:"🐟",G:"🐐",H:"🎩",I:"🏔️",J:"🫙",K:"🪁",L:"🦁",M:"🌙",N:"🪺",O:"🍊",P:"✏️",Q:"👑",R:"🌧️",S:"☀️",T:"🌲",U:"☂️",V:"🚐",W:"💧",X:"🩻",Y:"🧶",Z:"🦓"};
const NUM_EMOJI=["0️⃣","1️⃣","2️⃣","3️⃣","4️⃣","5️⃣","6️⃣","7️⃣","8️⃣","9️⃣"];

const AVATARS=[
  {id:"unicorn",emoji:"🦄",label:"Unicorn",bg:"linear-gradient(135deg,#FF77DD,#AA00FF)"},
  {id:"dragon",emoji:"🐲",label:"Dragon",bg:"linear-gradient(135deg,#00CC44,#006622)"},
  {id:"rocket",emoji:"🚀",label:"Rocket",bg:"linear-gradient(135deg,#FF6600,#CC0000)"},
  {id:"star",emoji:"⭐",label:"Star",bg:"linear-gradient(135deg,#FFD700,#FF8800)"},
  {id:"rainbow",emoji:"🌈",label:"Rainbow",bg:"linear-gradient(135deg,#FF0080,#00D4FF)"},
  {id:"penguin",emoji:"🐧",label:"Penguin",bg:"linear-gradient(135deg,#4488FF,#002266)"},
  {id:"fox",emoji:"🦊",label:"Fox",bg:"linear-gradient(135deg,#FF6600,#882200)"},
  {id:"panda",emoji:"🐼",label:"Panda",bg:"linear-gradient(135deg,#888888,#222222)"},
  {id:"cat",emoji:"🐱",label:"Cat",bg:"linear-gradient(135deg,#FF99CC,#CC4488)"},
  {id:"dino",emoji:"🦕",label:"Dino",bg:"linear-gradient(135deg,#66DD00,#226600)"},
  {id:"owl",emoji:"🦉",label:"Owl",bg:"linear-gradient(135deg,#CC8800,#664400)"},
  {id:"butterfly",emoji:"🦋",label:"Butterfly",bg:"linear-gradient(135deg,#FF00FF,#6600AA)"},
  {id:"lion",emoji:"🦁",label:"Lion",bg:"linear-gradient(135deg,#FFAA00,#885500)"},
  {id:"dolphin",emoji:"🐬",label:"Dolphin",bg:"linear-gradient(135deg,#00AAFF,#003366)"},
  {id:"koala",emoji:"🐨",label:"Koala",bg:"linear-gradient(135deg,#AAAAAA,#444444)"},
  {id:"monkey",emoji:"🐵",label:"Monkey",bg:"linear-gradient(135deg,#CC7722,#663300)"},
];

const CORRECT_COMPLIMENTS=[
  "Wow, you are SO smart!","That is amazing! You got it right!","You are a superstar!",
  "Fantastic job! Keep going!","Yes! That is correct! Great job!","Oh my goodness, you are so brilliant!",
  "Incredible! You are so clever!","Perfect! You are doing amazing!","Woohoo! You are on fire!",
  "That is wonderful! I am so proud of you!",
];
const WRONG_COMPLIMENTS=[
  "Good try! You can do it, keep going!","Almost there! Try one more time!",
  "Don't give up! You are so close!","Nice try! You are learning so well!",
  "That is okay! Every try makes you smarter!","Keep going! You are doing great!",
  "Oops! But you are still a superstar!","Try again! I believe in you!",
];

function shuffle(arr){return [...arr].sort(()=>Math.random()-0.5);}
function randomOf(arr){return arr[Math.floor(Math.random()*arr.length)];}

// ─── SPEAK ─────────────────────────────────────────────────────────────────
function speak(text, rate = 0.9) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  
  const u = new SpeechSynthesisUtterance(text);
  u.rate = rate; 
  u.pitch = 1.35; // Slightly increased pitch for a bright, kid-friendly feminine tone

  // Get all voices available on the current device/browser
  const voices = window.speechSynthesis.getVoices();
  
  // Look for common female voice identifiers across different platforms
  const femaleVoice = voices.find(voice => {
    const name = voice.name.toLowerCase();
    return name.includes("female") || 
           name.includes("woman") || 
           name.includes("zira") ||     // Windows default clear female voice
           name.includes("samantha") || // Apple/macOS/iOS default clear female voice
           name.includes("hazel") ||    // Microsoft UK female
           name.includes("susan") ||    // Chrome OS female
           name.includes("google uk english female");
  });

  // If a matching female voice is found, assign it!
  if (femaleVoice) {
    u.voice = femaleVoice;
  }

  window.speechSynthesis.speak(u);
}

// Optional: Ensure voices are fully loaded in Chrome/Edge on initial boot
if (typeof window !== "undefined" && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    // This warms up the system voice cache so getVoices() isn't empty on the first tap
    window.speechSynthesis.getVoices();
  };
}


// ─── SOUND ENGINE ──────────────────────────────────────────────────────────
let _ctx=null;
function getCtx(){if(!_ctx)_ctx=new(window.AudioContext||window.webkitAudioContext)();return _ctx;}
function playTone(freq,type="sine",duration=0.18,vol=0.3,delay=0){
  try{
    const ctx=getCtx();
    const osc=ctx.createOscillator(),gain=ctx.createGain();
    osc.connect(gain);gain.connect(ctx.destination);
    osc.type=type;osc.frequency.value=freq;
    const t=ctx.currentTime+delay;
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(vol,t+0.02);
    gain.gain.linearRampToValueAtTime(0,t+duration);
    osc.start(t);osc.stop(t+duration+0.05);
  }catch(_){}
}
function playSplashJingle(){
  [{f:523,d:0.15,v:0.35},{f:659,d:0.15,v:0.35},{f:784,d:0.15,v:0.35},
   {f:1047,d:0.2,v:0.4},{f:784,d:0.1,v:0.3},{f:1047,d:0.1,v:0.3},{f:1319,d:0.35,v:0.45}]
  .reduce((t,n)=>{playTone(n.f,"sine",n.d,n.v,t);return t+n.d+0.03;},0);
  setTimeout(()=>speak("Welcome to B L A S T! Let's learn and play!",0.85),1500);
}
function playPop(){playTone(880,"sine",0.1,0.3);setTimeout(()=>playTone(1100,"sine",0.08,0.2),60);}
function playCorrect(){[523,659,784,1047].forEach((f,i)=>playTone(f,"sine",0.15,0.35,i*0.1));}
function playWrong(){playTone(220,"sawtooth",0.2,0.25);setTimeout(()=>playTone(180,"sawtooth",0.2,0.2),150);}
function playTimeout(){[440,330,220].forEach((f,i)=>playTone(f,"triangle",0.18,0.3,i*0.15));}
function playTick(){playTone(1200,"sine",0.06,0.15);}
function playFlip(){playTone(660,"sine",0.08,0.2);setTimeout(()=>playTone(880,"sine",0.1,0.25),60);}
function playAvatarPop(){[880,1047,1319].forEach((f,i)=>playTone(f,"sine",0.1,0.25,i*0.08));}

// ─── BACKGROUND MUSIC (energetic kids soundtrack) ──────────────────────────
let _bgOn = true;
let _bgNodes = [];
let _bgLoopTimeout = null;
let _currentMusicType = null;

function stopBgMusic() {
  if (_bgLoopTimeout) { clearTimeout(_bgLoopTimeout); _bgLoopTimeout = null; }
  _bgNodes.forEach(n => { try { n.stop(0); } catch(_){} });
  _bgNodes = [];
  _currentMusicType = null;
}

function toggleMusic() {
  _bgOn = !_bgOn;
  if (!_bgOn) stopBgMusic();
  return _bgOn;
}

// Play a single note with attack/decay envelope
// LOWERED DEFAULT VOLUME FROM 0.12 TO 0.04 FOR SOFTER BACKGROUND MUSIC
function note(ctx, freq, start, dur, vol=0.04, type="square", detune=0) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = freq;
    osc.detune.value = detune;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(vol, start + 0.01);
    gain.gain.setValueAtTime(vol, start + dur * 0.6);
    gain.gain.linearRampToValueAtTime(0, start + dur);
    osc.start(start);
    osc.stop(start + dur + 0.02);
    _bgNodes.push(osc);
  } catch(_) {}
}

// Kick drum (Lowered master gain from 0.5 to 0.2)
function kick(ctx, start) {
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = "sine";
    osc.frequency.setValueAtTime(160, start);
    osc.frequency.exponentialRampToValueAtTime(30, start + 0.18);
    gain.gain.setValueAtTime(0.2, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
    osc.start(start); osc.stop(start + 0.25);
    _bgNodes.push(osc);
  } catch(_) {}
}

// Hi-hat click (Lowered master volume from 0.06 to 0.02)
function hihat(ctx, start, vol=0.02) {
  try {
    const buf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1);
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    filter.type = "highpass"; filter.frequency.value = 7000;
    src.buffer = buf;
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.04);
    src.start(start);
    _bgNodes.push(src);
  } catch(_) {}
}

// ── MENU MUSIC: cheerful, bouncy, child-friendly ──────────────────────────
function playMenuLoop() {
  if (!_bgOn || _currentMusicType !== "menu") return;
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;
    const BPM = 120;
    const B = 60 / BPM; 

    // Melody (Lowered from 0.14 to 0.05)
    const melody = [
      {f:523,t:0},{f:587,t:0.5},{f:659,t:1},{f:784,t:1.5},
      {f:659,t:2},{f:587,t:2.5},{f:523,t:3},{f:659,t:3.5},
      {f:880,t:4},{f:784,t:4.5},{f:698,t:5},{f:659,t:5.5},
      {f:587,t:6},{f:523,t:6.5},{f:587,t:7},{f:659,t:7.5},
      {f:523,t:8},{f:659,t:8.5},{f:784,t:9},{f:1047,t:9.5},
      {f:784,t:10},{f:659,t:10.5},{f:523,t:11},{f:784,t:11.5},
      {f:698,t:12},{f:659,t:12.5},{f:587,t:13},{f:523,t:13.5},
      {f:587,t:14},{f:659,t:14.5},{f:784,t:15},{f:523,t:15.5},
    ];
    melody.forEach(({f,t}) => note(ctx, f, now + t*B, B*0.45, 0.05, "triangle"));

    // Counter melody (Lowered from 0.07 to 0.02)
    const bells = [
      {f:1047,t:1},{f:1175,t:3},{f:1047,t:5},{f:880,t:7},
      {f:1319,t:9},{f:1047,t:11},{f:880,t:13},{f:1047,t:15},
    ];
    bells.forEach(({f,t}) => note(ctx, f, now + t*B, B*0.35, 0.02, "sine"));

    // Bass line (Lowered from 0.1 to 0.03)
    const bass = [
      {f:131,t:0},{f:131,t:2},{f:110,t:4},{f:110,t:6},
      {f:131,t:8},{f:131,t:10},{f:175,t:12},{f:131,t:14},
    ];
    bass.forEach(({f,t}) => note(ctx, f, now + t*B, B*1.8, 0.03, "sawtooth"));

    // Chords (Lowered from 0.04 to 0.015)
    const chords = [
      [523,659,784], [523,659,784],
      [440,554,659], [440,554,659],
      [523,659,784], [523,659,784],
      [349,440,523], [523,659,784],
    ];
    chords.forEach((chord, i) => {
      chord.forEach(f => note(ctx, f, now + i*2*B, B*1.9, 0.015, "sine", 5));
    });

    // Drums (Lowered from 0.05 to 0.02)
    for (let i = 0; i < 16; i++) {
      if (i % 4 === 0) kick(ctx, now + i*B);
      if (i % 2 !== 0) hihat(ctx, now + i*B, 0.02);
    }

    const loopDur = 16 * B * 1000;
    _bgLoopTimeout = setTimeout(playMenuLoop, loopDur - 50);
  } catch(_) {}
}


// ── GAME MUSIC: fast, hype, exciting energy ────────────────────────────────
// Key of A minor, 150 BPM — energetic and urgent
function playGameLoop() {
  if (!_bgOn || _currentMusicType !== "game") return;
  try {
    const ctx = getCtx();
    const now = ctx.currentTime;
    const BPM = 150;
    const B = 60 / BPM;

    // Ultra-low melody volume (0.015 instead of 0.04)
    const melody = [
      {f:880,t:0},{f:988,t:0.5},{f:1047,t:1},{f:880,t:1.5},
      {f:784,t:2},{f:880,t:2.5},{f:988,t:3},{f:1047,t:3.5},
      {f:1175,t:4},{f:1047,t:4.5},{f:988,t:5},{f:880,t:5.5},
      {f:784,t:6},{f:698,t:6.5},{f:784,t:7},{f:880,t:7.5},
      {f:1319,t:8},{f:1175,t:8.5},{f:1047,t:9},{f:988,t:9.5},
      {f:880,t:10},{f:784,t:10.5},{f:698,t:11},{f:784,t:11.5},
      {f:880,t:12},{f:988,t:12.5},{f:1047,t:13},{f:1175,t:13.5},
      {f:1319,t:14},{f:1175,t:14.5},{f:1047,t:15},{f:880,t:15.5},
    ];
    melody.forEach(({f,t}) => note(ctx, f, now + t*B, B*0.4, 0.015, "square"));

    // Quieter counter melody (0.008)
    const counter = [
      {f:659,t:1},{f:698,t:3},{f:784,t:5},{f:659,t:7},
      {f:880,t:9},{f:784,t:11},{f:698,t:13},{f:784,t:15},
    ];
    counter.forEach(({f,t}) => note(ctx, f, now + t*B, B*0.5, 0.008, "sawtooth"));

    // Subtle bass line (0.01)
    const bass = [
      {f:110,t:0},{f:110,t:0.5},{f:110,t:1},{f:98,t:1.5},
      {f:110,t:2},{f:110,t:2.5},{f:123,t:3},{f:110,t:3.5},
      {f:110,t:4},{f:110,t:4.5},{f:110,t:5},{f:98,t:5.5},
      {f:110,t:6},{f:123,t:6.5},{f:110,t:7},{f:123,t:7.5},
      {f:146,t:8},{f:146,t:8.5},{f:131,t:9},{f:131,t:9.5},
      {f:123,t:10},{f:123,t:10.5},{f:110,t:11},{f:110,t:11.5},
      {f:110,t:12},{f:110,t:12.5},{f:123,t:13},{f:123,t:13.5},
      {f:131,t:14},{f:146,t:14.5},{f:165,t:15},{f:146,t:15.5},
    ];
    bass.forEach(({f,t}) => note(ctx, f, now + t*B, B*0.8, 0.01, "sawtooth"));

    // Softened background percussion mix
    for (let i = 0; i < 16; i++) {
      kick(ctx, now + i*B); // Kick function handles its own internal envelope
      hihat(ctx, now + i*B, 0.005);
      hihat(ctx, now + (i + 0.5)*B, 0.008);
      if (i % 4 === 2) hihat(ctx, now + (i + 0.25)*B, 0.004);
    }

    // Quieter accent stabs (0.008)
    [0, 4, 8, 12].forEach(t => {
      [220, 277, 330].forEach(f => note(ctx, f, now + t*B, B*0.15, 0.008, "square"));
    });

    const loopDur = 16 * B * 1000;
    _bgLoopTimeout = setTimeout(playGameLoop, loopDur - 50);
  } catch(_) {}
}

function startBgMusic(type = "menu") {
  stopBgMusic();
  if (!_bgOn) return;
  _currentMusicType = type;
  if (type === "game") playGameLoop();
  else playMenuLoop();
}

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────
function GlobalStyles(){return(
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Lilita+One&family=Baloo+2:wght@600;700;800;900&display=swap');
    *{box-sizing:border-box;}body{margin:0;background:#050010;}
    @keyframes bounce-in{0%{transform:scale(0.1) rotate(-20deg);opacity:0}55%{transform:scale(1.18) rotate(6deg);opacity:1}75%{transform:scale(0.95)}100%{transform:scale(1) rotate(0)}}
    @keyframes float{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-20px) rotate(3deg)}}
    @keyframes wiggle{0%,100%{transform:rotate(-6deg) scale(1)}50%{transform:rotate(6deg) scale(1.1)}}
    @keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.35)}70%{transform:scale(0.92)}100%{transform:scale(1)}}
    @keyframes fall{to{top:115%;transform:rotate(720deg) scale(0.5)}}
    @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-14px) rotate(-3deg)}40%,80%{transform:translateX(14px) rotate(3deg)}}
    @keyframes glow-pulse{0%,100%{text-shadow:0 0 20px #FFD700,0 0 40px #FF6B9D}50%{text-shadow:0 0 50px #FFD700,0 0 90px #00BCD4}}
    @keyframes neon-border{0%,100%{box-shadow:0 0 10px #FF0080,0 0 30px #FF0080}50%{box-shadow:0 0 20px #7B00D4,0 0 60px #7B00D4}}
    @keyframes spin-in{0%{transform:rotate(-180deg) scale(0);opacity:0}100%{transform:rotate(0) scale(1);opacity:1}}
    @keyframes pulse-btn{0%,100%{box-shadow:0 8px 30px rgba(255,0,128,0.6)}50%{box-shadow:0 12px 50px rgba(255,0,128,0.9)}}
    @keyframes timer-warn{0%,100%{background:linear-gradient(135deg,#FF4444,#CC0000)}50%{background:linear-gradient(135deg,#FF0000,#880000)}}
    @keyframes slide-up{0%{transform:translateY(60px) scale(0.9);opacity:0}100%{transform:translateY(0) scale(1);opacity:1}}
    @keyframes compliment-pop{0%{transform:scale(0) translateY(10px);opacity:0}60%{transform:scale(1.12) translateY(-4px);opacity:1}100%{transform:scale(1) translateY(0);opacity:1}}
    @keyframes avatar-sel{0%{transform:scale(1)}50%{transform:scale(1.25) rotate(8deg)}100%{transform:scale(1) rotate(0)}}
    @keyframes rainbow{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}
    .b-float{animation:float 3s ease-in-out infinite;}
    .b-wiggle{animation:wiggle 1.2s ease-in-out infinite;}
    .b-bounce{animation:bounce-in 0.6s cubic-bezier(.34,1.56,.64,1) both;}
    .b-btn{transition:transform 0.1s,box-shadow 0.1s,filter 0.1s;cursor:pointer;}
    .b-btn:active{transform:scale(0.85)!important;filter:brightness(1.3);}
    .b-btn:hover{transform:scale(1.08) translateY(-4px);}
    .b-pop{animation:pop 0.4s cubic-bezier(.34,1.56,.64,1);}
    .b-shake{animation:shake 0.5s ease;}
    .b-glow{animation:glow-pulse 2s ease-in-out infinite;}
    .b-rainbow{animation:rainbow 3s linear infinite;}
    .b-slide{animation:slide-up 0.4s cubic-bezier(.34,1.56,.64,1) both;}
    .b-spin{animation:spin-in 0.5s cubic-bezier(.34,1.56,.64,1) both;}
    .b-compliment{animation:compliment-pop 0.5s cubic-bezier(.34,1.56,.64,1) both;}
    .b-avatar-sel{animation:avatar-sel 0.4s cubic-bezier(.34,1.56,.64,1);}
    ::-webkit-scrollbar{width:8px;}
    ::-webkit-scrollbar-thumb{background:linear-gradient(#FF0080,#7B00D4);border-radius:8px;}
  `}</style>
);}

// ─── CONFETTI ──────────────────────────────────────────────────────────────
function Confetti(){
  const items=["🎉","⭐","🌟","✨","🎊","💫","🥳","🏆","💥","🔥","🌈","💎","🎈","🦄","🎀"];
  return(
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9999,overflow:"hidden"}}>
      {Array.from({length:45}).map((_,i)=>(
        <div key={i} style={{position:"absolute",left:`${Math.random()*100}%`,top:"-60px",
          fontSize:`${1+Math.random()*2.5}rem`,
          animation:`fall ${0.8+Math.random()*2}s linear forwards`,
          animationDelay:`${Math.random()*0.8}s`}}>{items[i%items.length]}</div>
      ))}
    </div>
  );
}

// ─── BG SPACE ──────────────────────────────────────────────────────────────
function BgSpace(){
  return(
    <div style={{position:"fixed",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0}}>
      <div style={{position:"absolute",top:"-20%",left:"-10%",width:"60%",height:"60%",background:"radial-gradient(circle,rgba(123,0,212,0.15),transparent 70%)",borderRadius:"50%"}}/>
      <div style={{position:"absolute",bottom:"-20%",right:"-10%",width:"60%",height:"60%",background:"radial-gradient(circle,rgba(255,0,128,0.12),transparent 70%)",borderRadius:"50%"}}/>
      {Array.from({length:20}).map((_,i)=>(
        <div key={i} className="b-float" style={{position:"absolute",left:`${3+i*5}%`,top:`${5+(i%7)*14}%`,
          fontSize:`${0.5+Math.random()}rem`,opacity:0.2+Math.random()*0.3,
          animationDelay:`${Math.random()*4}s`,animationDuration:`${2+Math.random()*3}s`,
          color:["#FFD700","#FF0080","#00D4FF","#FF6B00","#00FF88"][i%5]
        }}>{"⭐✨💫🌟"[i%4]}</div>
      ))}
    </div>
  );
}

// ─── MUSIC BUTTON ──────────────────────────────────────────────────────────
function MusicBtn({type="menu"}){
  const [on,setOn]=useState(true);
  function toggle(){
    const nowOn=toggleMusic();
    setOn(nowOn);
    if(nowOn)startBgMusic(type);
    playTick();
  }
  return(
    <button className="b-btn" onClick={toggle} style={{
      position:"fixed",bottom:16,right:16,zIndex:50,
      background:"rgba(0,0,0,0.6)",border:"2px solid rgba(255,215,0,0.5)",
      borderRadius:14,padding:"8px 14px",cursor:"pointer",
      fontFamily:"'Baloo 2',cursive",color:"#FFD700",fontWeight:800,fontSize:"1.3rem",
      backdropFilter:"blur(5px)",boxShadow:"0 4px 16px rgba(0,0,0,0.4)",
    }}>{on?"🎵":"🔇"}</button>
  );
}

// ─── AVATAR PICKER ─────────────────────────────────────────────────────────
function AvatarPicker({selected,onSelect}){
  return(
    <div>
      <p style={{fontWeight:800,color:"#FFD700",fontFamily:"'Baloo 2',cursive",fontSize:"1rem",marginBottom:10,textAlign:"center",textShadow:"0 0 10px #FFD700"}}>
        🎨 Pick your avatar!
      </p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,maxHeight:280,overflowY:"auto",padding:"4px 2px"}}>
        {AVATARS.map(av=>(
          <button key={av.id} className="b-btn" onClick={()=>{playAvatarPop();onSelect(av.id);}} style={{
            background:av.bg,borderRadius:18,padding:"12px 6px",
            border:`4px solid ${selected===av.id?"#FFD700":"rgba(255,255,255,0.15)"}`,
            cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,
            boxShadow:selected===av.id?"0 0 28px #FFD700,0 6px 20px rgba(0,0,0,0.5)":"0 4px 12px rgba(0,0,0,0.4)",
            transform:selected===av.id?"scale(1.14)":"scale(1)",
            transition:"all 0.15s",
          }}>
            <div className={selected===av.id?"b-avatar-sel":""} style={{fontSize:"2.2rem"}}>{av.emoji}</div>
            <div style={{fontSize:"0.6rem",fontWeight:800,color:"#fff",fontFamily:"'Baloo 2',cursive",textShadow:"0 1px 4px rgba(0,0,0,0.6)",textAlign:"center"}}>{av.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── AVATAR DISPLAY ────────────────────────────────────────────────────────
function AvatarDisplay({avatarId,size="md"}){
  const av=AVATARS.find(a=>a.id===avatarId)||AVATARS[0];
  const sz=size==="sm"?38:size==="lg"?72:52;
  const fs=size==="sm"?"1.3rem":size==="lg"?"2.6rem":"1.9rem";
  return(
    <div style={{width:sz,height:sz,borderRadius:sz/3,background:av.bg,display:"flex",alignItems:"center",justifyContent:"center",
      fontSize:fs,boxShadow:"0 4px 16px rgba(0,0,0,0.5)",border:"3px solid rgba(255,255,255,0.3)",flexShrink:0}}>
      {av.emoji}
    </div>
  );
}

// ─── COUNTDOWN TIMER ───────────────────────────────────────────────────────
function CountdownTimer({seconds,onDone,speed}){
  const [timeLeft,setTimeLeft]=useState(seconds);
  const ref=useRef(null);
  const warned=useRef(false);
  useEffect(()=>{
    setTimeLeft(seconds);warned.current=false;
    clearInterval(ref.current);
    ref.current=setInterval(()=>{
      setTimeLeft(t=>{
        if(t<=1){clearInterval(ref.current);onDone();return 0;}
        if(t===6&&!warned.current){warned.current=true;playTimeout();}
        return t-1;
      });
    },1000);
    return()=>clearInterval(ref.current);
  },[seconds]);
  const pct=timeLeft/seconds;
  const col=pct>0.5?"#00FF88":pct>0.25?"#FFD700":"#FF4444";
  const warn=timeLeft<=5;
  return(
    <div style={{textAlign:"center",marginBottom:12}}>
      <div style={{display:"inline-flex",alignItems:"center",gap:10,
        background:warn?"linear-gradient(135deg,#FF4444,#CC0000)":"rgba(0,0,0,0.6)",
        border:`4px solid ${col}`,borderRadius:20,padding:"7px 22px",
        boxShadow:`0 0 20px ${col}66`,animation:warn?"timer-warn 0.5s ease infinite":"none"}}>
        <span style={{fontSize:"1.5rem"}}>⏱️</span>
        <span style={{fontSize:"2.2rem",fontWeight:900,fontFamily:"'Lilita One',cursive",color:col}}>{timeLeft}s</span>
        <span style={{fontSize:"0.75rem",color:"#aaa",fontWeight:700}}>{speed==="fast"?"⚡FAST":"🐢SLOW"}</span>
      </div>
      <div style={{height:12,background:"rgba(255,255,255,0.1)",borderRadius:10,margin:"8px auto",maxWidth:300,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${pct*100}%`,background:`linear-gradient(90deg,${col},#FFD700)`,borderRadius:10,transition:"width 0.9s linear",boxShadow:`0 0 14px ${col}`}}/>
      </div>
    </div>
  );
}

// ─── SPEED SELECTOR ────────────────────────────────────────────────────────
function SpeedSelector({speed,onSelect}){
  return(
    <div style={{display:"flex",gap:14,justifyContent:"center",margin:"10px 0 16px"}}>
      {[
        {id:"slow",icon:"🐢",label:"SLOW",sub:"3 sec voice",g:"linear-gradient(135deg,#006400,#00CC44)",glow:"#00FF88"},
        {id:"fast",icon:"⚡",label:"FAST",sub:"1 sec voice",g:"linear-gradient(135deg,#8B0000,#FF2222)",glow:"#FF4444"},
      ].map(s=>(
        <button key={s.id} className="b-btn" onClick={()=>{playTick();onSelect(s.id);}} style={{
          background:speed===s.id?s.g:"rgba(255,255,255,0.05)",
          border:`4px solid ${speed===s.id?s.glow:"rgba(255,255,255,0.15)"}`,
          borderRadius:20,padding:"14px 22px",color:"#fff",fontFamily:"'Baloo 2',cursive",cursor:"pointer",
          minWidth:120,textAlign:"center",
          boxShadow:speed===s.id?`0 0 28px ${s.glow}88,0 8px 24px rgba(0,0,0,0.4)`:"0 4px 14px rgba(0,0,0,0.3)",
          transform:speed===s.id?"scale(1.1)":"scale(1)",transition:"all 0.2s",
        }}>
          <div style={{fontSize:"2.2rem"}}>{s.icon}</div>
          <div style={{fontWeight:800,fontSize:"1rem"}}>{s.label}</div>
          <div style={{fontSize:"0.72rem",opacity:0.85}}>{s.sub}</div>
        </button>
      ))}
    </div>
  );
}

// ─── SPLASH SCREEN ─────────────────────────────────────────────────────────
function SplashScreen({onDone}){
  const [fading,setFading]=useState(false);
  const [step,setStep]=useState(0);
  useEffect(()=>{
    playSplashJingle();
    const t1=setTimeout(()=>setStep(1),600);
    const t2=setTimeout(()=>setStep(2),1100);
    const t3=setTimeout(()=>setFading(true),3200);
    const t4=setTimeout(()=>{startBgMusic("menu");onDone();},3900);
    return()=>[t1,t2,t3,t4].forEach(clearTimeout);
  },[]);
  return(
    <div style={{position:"fixed",inset:0,zIndex:9999,background:"linear-gradient(160deg,#050010,#1a0040,#000820)",
      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
      transition:"opacity 0.7s ease",opacity:fading?0:1,overflow:"hidden"}}>
      <GlobalStyles/><BgSpace/>
      <div style={{position:"absolute",width:340,height:340,borderRadius:"50%",border:"3px solid rgba(255,0,128,0.3)",animation:"neon-border 2s ease-in-out infinite"}}/>
      <div style={{textAlign:"center",position:"relative",zIndex:1,padding:24}}>
        <div className="b-rainbow b-float" style={{fontSize:"7rem",display:"block",marginBottom:8,filter:"drop-shadow(0 0 20px rgba(255,215,0,0.7))"}}>🚀</div>
        <h1 style={{fontFamily:"'Lilita One',cursive",fontSize:"4rem",margin:"0 0 2px",
          background:"linear-gradient(135deg,#FFD700 0%,#FF0080 33%,#00D4FF 66%,#00FF88 100%)",
          WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
          animation:"glow-pulse 2s ease-in-out infinite"}}>B.L.A.S.T.</h1>
        <p style={{color:"#FFD700",fontWeight:700,fontSize:"0.7rem",letterSpacing:3,margin:"0 0 20px",fontFamily:"'Baloo 2',cursive",textShadow:"0 0 10px #FFD700"}}>BASIC LEARNING APPLICATION SOFTWARE FOR TYKES</p>
        <div style={{display:"flex",gap:10,justifyContent:"center",marginBottom:24}}>
          {["B","L","A","S","T"].map((l,i)=>(
            <div key={l} className={step>=1?"b-bounce b-wiggle":""} style={{
              width:50,height:50,background:`linear-gradient(135deg,hsl(${i*60},90%,55%),hsl(${i*60+30},90%,40%))`,
              borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",
              fontFamily:"'Lilita One',cursive",fontSize:"1.8rem",color:"#fff",
              boxShadow:`0 6px 20px hsl(${i*60},90%,40%)`,border:"3px solid rgba(255,255,255,0.4)",
              animationDelay:`${i*0.12}s`,opacity:step>=1?1:0,transition:"opacity 0.3s"}}>
              {l}
            </div>
          ))}
        </div>
        {step>=2&&(
          <div style={{display:"flex",gap:12,justifyContent:"center"}}>
            {[0,1,2,3].map(i=>(
              <div key={i} style={{width:14,height:14,borderRadius:"50%",
                background:`hsl(${i*80+20},90%,60%)`,
                animation:`float ${0.7+i*0.15}s ease-in-out infinite`,
                animationDelay:`${i*0.18}s`,boxShadow:`0 0 12px hsl(${i*80+20},90%,60%)`}}/>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── HOME SCREEN ───────────────────────────────────────────────────────────
function HomeScreen({students,currentStudent,onLogin,onSwitchAccount,onStart,onTeacher}){
  const [step,setStep]=useState("login");
  const [nameInput,setNameInput]=useState("");
  const [pin,setPin]=useState("");
  const [selectedAvatar,setSelectedAvatar]=useState("unicorn");

  useEffect(()=>{startBgMusic("menu");},[]);

  function handleNext(){
    if(!nameInput.trim())return;
    const isExisting=students.some(s=>s.name.toLowerCase()===nameInput.trim().toLowerCase());
    if(isExisting){playCorrect();onLogin(nameInput.trim(),pin,null);setNameInput("");setPin("");}
    else setStep("avatar");
  }

  function handleCreate(){
    playCorrect();
    onLogin(nameInput.trim(),pin,selectedAvatar);
    setNameInput("");setPin("");setStep("login");
  }

  const isExisting=students.some(s=>s.name.toLowerCase()===nameInput.trim().toLowerCase());

  return(
    <div style={S.home}>
      <GlobalStyles/><BgSpace/><MusicBtn type="menu"/>
      <button className="b-btn" style={S.teacherBtn} onClick={()=>{playTick();onTeacher();}}>🍎 Teacher's Corner</button>
      <div className="b-bounce" style={S.homeCard}>
        <div style={{position:"relative",marginBottom:6}}>
          <div style={{position:"absolute",inset:-20,borderRadius:"50%",border:"2px solid rgba(255,0,128,0.3)",animation:"neon-border 2s infinite"}}/>
          <div className="b-rainbow b-float" style={{fontSize:"5.5rem",position:"relative",zIndex:1,filter:"drop-shadow(0 0 20px rgba(255,215,0,0.7))"}}>🚀</div>
        </div>
        <h1 className="b-glow" style={S.title}>B.L.A.S.T.</h1>
        <p style={{color:"#FFD700",fontWeight:700,fontSize:"0.68rem",letterSpacing:3,margin:"2px 0 12px",fontFamily:"'Baloo 2',cursive",textShadow:"0 0 8px #FFD700"}}>BASIC LEARNING APPLICATION SOFTWARE FOR TYKES</p>
        <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:16}}>
          {["B","L","A","S","T"].map((l,i)=>(
            <div key={l} className="b-wiggle" style={{width:40,height:40,background:`linear-gradient(135deg,hsl(${i*60},90%,55%),hsl(${i*60+30},80%,40%))`,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Lilita One',cursive",fontSize:"1.4rem",color:"#fff",boxShadow:`0 4px 16px hsl(${i*60},80%,40%)`,animationDelay:`${i*0.15}s`}}>{l}</div>
          ))}
        </div>

        {currentStudent?(
          <div style={{textAlign:"center",width:"100%"}}>
            <div className="b-pop" style={S.loggedInBadge}>
              <AvatarDisplay avatarId={currentStudent.avatar} size="lg"/>
              <div>
                <div style={{fontWeight:800,fontSize:"1.3rem",color:"#FFD700",textShadow:"0 0 10px #FFD700"}}>{currentStudent.name}</div>
                <div style={{color:"#FF8800",fontWeight:700,fontSize:"0.95rem"}}>⭐ {currentStudent.stars} stars</div>
              </div>
            </div>
            <button className="b-btn b-wiggle" style={S.btnStart} onClick={()=>{playPop();onStart();}}>🚀 START PLAYING!</button>
            <button className="b-btn" style={{...S.btnSec,marginTop:10}} onClick={()=>{playTick();onSwitchAccount();}}>🔄 Switch Account</button>
          </div>
        ):step==="login"?(
          <div style={{width:"100%"}}>
            <p style={{fontWeight:800,marginBottom:8,color:"#FFD700",fontFamily:"'Baloo 2',cursive",fontSize:"1rem"}}>✏️ Type your name:</p>
            <input style={S.input} placeholder="Your name here..." value={nameInput} onChange={e=>setNameInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleNext()}/>
            {isExisting&&<>
              <p style={{fontSize:"0.88rem",color:"#aaa",margin:"4px 0 8px",fontWeight:700}}>👋 Welcome back! PIN (optional):</p>
              <input style={S.input} placeholder="PIN" type="password" value={pin} onChange={e=>setPin(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleNext()} maxLength={4}/>
            </>}
            {students.length>0&&(
              <div style={{marginBottom:12}}>
                <p style={{fontSize:"0.82rem",color:"#aaa",marginBottom:6,fontWeight:700}}>👇 Or tap your name:</p>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,justifyContent:"center"}}>
                  {students.map(s=>(
                    <button key={s.name} className="b-btn" style={{...S.namePill,display:"flex",alignItems:"center",gap:6}} onClick={()=>{playTick();setNameInput(s.name);}}>
                      <AvatarDisplay avatarId={s.avatar} size="sm"/>{s.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <button className="b-btn" style={S.btnStart} onClick={handleNext} disabled={!nameInput.trim()}>
              {isExisting?"🎈 Let's Go!":"➡️ Next: Pick Avatar!"}
            </button>
          </div>
        ):(
          <div style={{width:"100%"}}>
            <p style={{fontWeight:800,color:"#FF77FF",fontSize:"1rem",textAlign:"center",marginBottom:8,fontFamily:"'Baloo 2',cursive"}}>
              👋 Hi <span style={{color:"#FFD700"}}>{nameInput}</span>! Choose your character!
            </p>
            <AvatarPicker selected={selectedAvatar} onSelect={setSelectedAvatar}/>
            <button className="b-btn" style={{...S.btnStart,marginTop:14}} onClick={handleCreate}>🚀 Start Adventure!</button>
            <button className="b-btn" style={{...S.btnSec,marginTop:8}} onClick={()=>setStep("login")}>← Back</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CATEGORY PICKER ───────────────────────────────────────────────────────
function CategoryPicker({student,onPick,onHome}){
  const [pressed,setPressed]=useState(null);
  useEffect(()=>{startBgMusic("menu");},[]);
  function handlePick(cat){
    playPop();setPressed(cat.id);
    setTimeout(()=>{setPressed(null);stopBgMusic();startBgMusic("game");onPick(cat);},200);
  }
  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="menu"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onHome();}}>🏠 Home</button>
        <div className="b-bounce" style={{textAlign:"center",marginBottom:16}}>
          <AvatarDisplay avatarId={student.avatar} size="lg"/>
          <h2 className="b-glow" style={{...S.title,fontSize:"1.9rem",margin:"6px 0 2px"}}>Hi, {student.name}! 🎉</h2>
          <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"rgba(0,0,0,0.5)",borderRadius:20,padding:"6px 20px",border:"3px solid #FFD700",boxShadow:"0 0 20px rgba(255,215,0,0.3)"}}>
            <span style={{color:"#FFD700",fontWeight:800,fontFamily:"'Baloo 2',cursive",fontSize:"1.1rem",textShadow:"0 0 10px #FFD700"}}>⭐ {student.stars} Stars</span>
          </div>
        </div>
        <p style={{textAlign:"center",fontWeight:800,color:"#FF77FF",fontSize:"1.1rem",marginBottom:16,fontFamily:"'Baloo 2',cursive",textShadow:"0 0 10px #FF77FF"}}>🌟 Pick a category to start!</p>
        <div style={S.catGrid}>
          {CATEGORIES.map((cat,i)=>(
            <button key={cat.id} className="b-btn b-bounce" style={{...S.catCard,background:`linear-gradient(160deg,${cat.color1},${cat.color2})`,boxShadow:`0 10px 40px ${cat.glow}66,0 4px 14px rgba(0,0,0,0.5)`,border:`4px solid ${cat.glow}88`,transform:pressed===cat.id?"scale(0.88)":"scale(1)",animationDelay:`${i*0.1}s`}} onClick={()=>handlePick(cat)}>
              <div className="b-float" style={{fontSize:"3rem",animationDelay:`${i*0.3}s`,filter:"drop-shadow(0 0 10px rgba(255,255,255,0.5))"}}>{cat.mascot}</div>
              <div style={{fontSize:"2.5rem"}}>{cat.emoji}</div>
              <div style={{fontWeight:800,fontSize:"1.1rem",color:"#fff",textShadow:"0 2px 8px rgba(0,0,0,0.6)",fontFamily:"'Baloo 2',cursive"}}>{cat.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── MODE PICKER ───────────────────────────────────────────────────────────
function ModePicker({category,student,onMode,onBack}){
  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="game"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onBack();}}>← Back</button>
        <div className="b-bounce" style={{textAlign:"center",marginBottom:28}}>
          <div className="b-float" style={{fontSize:"5rem",filter:`drop-shadow(0 0 20px ${category.glow})`}}>{category.mascot}</div>
          <h2 style={{...S.title,fontSize:"2rem",margin:"6px 0"}}>{category.label}</h2>
          <div style={{display:"inline-flex",alignItems:"center",gap:10,background:"rgba(0,0,0,0.5)",borderRadius:14,padding:"6px 18px",border:"3px solid #FFD700"}}>
            <AvatarDisplay avatarId={student.avatar} size="sm"/>
            <span style={{color:"#FFD700",fontWeight:800,fontFamily:"'Baloo 2',cursive",textShadow:"0 0 8px #FFD700"}}>⭐ {student.stars}</span>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:18,maxWidth:360,margin:"0 auto"}}>
          <button className="b-btn" style={{...S.modeBtn,background:"linear-gradient(135deg,#4B0082,#9400D3)"}} onClick={()=>{playPop();onMode("module");}}>
            <span className="b-wiggle" style={{fontSize:"3rem",filter:"drop-shadow(0 0 10px rgba(255,0,255,0.5))"}}>📖</span>
            <div><div style={{fontWeight:800,fontSize:"1.3rem"}}>LEARN!</div><div style={{fontSize:"0.85rem",opacity:0.9}}>Sounds and pictures — pick your speed!</div></div>
          </button>
          <button className="b-btn" style={{...S.modeBtn,background:"linear-gradient(135deg,#8B0000,#CC0044)"}} onClick={()=>{playPop();onMode("activity");}}>
            <span className="b-wiggle" style={{fontSize:"3rem",animationDelay:"0.3s",filter:"drop-shadow(0 0 10px rgba(255,0,100,0.5))"}}>🎮</span>
            <div><div style={{fontWeight:800,fontSize:"1.3rem"}}>PLAY GAMES!</div><div style={{fontSize:"0.85rem",opacity:0.9}}>Voice and matching — win stars!</div></div>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MODULE HELPER ─────────────────────────────────────────────────────────
function ModuleShell({title,onBack,speed,onSpeedChange,navRow,children}){
  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="game"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onBack();}}>← Back</button>
        <h2 style={{...S.title,fontSize:"1.7rem",textAlign:"center",margin:"4px 0 8px"}}>{title}</h2>
        <SpeedSelector speed={speed} onSelect={onSpeedChange}/>
        {children}
        {navRow}
      </div>
    </div>
  );
}

// ─── ALPHABET MODULE ───────────────────────────────────────────────────────
function AlphabetModule({onBack}){
  const [idx,setIdx]=useState(0);
  const [speed,setSpeed]=useState("slow");
  const letter=ALPHABET[idx];
  useEffect(()=>{playFlip();speak(letter,speed==="slow"?0.18:1.0);},[letter,speed]);
  return(
    <ModuleShell title="🔤 Alphabets" onBack={onBack} speed={speed} onSpeedChange={setSpeed}
      navRow={
        <div style={S.navRow}>
          <button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.max(0,i-1));}} disabled={idx===0}>◀ Prev</button>
          <div style={S.navPill}>{idx+1} / 26</div>
          <button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.min(25,i+1));}} disabled={idx===25}>Next ▶</button>
        </div>
      }>
      <div key={letter+speed} className="b-spin" style={{...S.moduleCard,background:"linear-gradient(160deg,#1a0040,#0d0028)"}}>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:8,marginBottom:10}}>
          <div style={{fontSize:"8rem",lineHeight:1,fontFamily:"'Lilita One',cursive",background:"linear-gradient(135deg,#FF0080,#FFD700)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 16px rgba(255,0,128,0.6))"}}>{letter}</div>
          <div style={{width:5,height:100,background:"linear-gradient(#FFD700,#FF0080,#00D4FF)",borderRadius:4,boxShadow:"0 0 12px #FF0080",margin:"0 6px"}}/>
          <div style={{fontSize:"8rem",lineHeight:1,fontFamily:"'Lilita One',cursive",background:"linear-gradient(135deg,#00D4FF,#00FF88)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",filter:"drop-shadow(0 0 16px rgba(0,212,255,0.6))"}}>{letter.toLowerCase()}</div>
        </div>
        <div className="b-wiggle" style={{fontSize:"4rem",margin:"6px 0"}}>{EMOJIS[letter]}</div>
        <button className="b-btn" style={S.soundBtn} onClick={()=>speak(letter,speed==="slow"?0.18:1.0)}>🔊 Hear it!</button>
      </div>
    </ModuleShell>
  );
}

// ─── NUMBER MODULE ─────────────────────────────────────────────────────────
function NumberModule({onBack}){
  const [idx,setIdx]=useState(0);
  const [speed,setSpeed]=useState("slow");
  const num=NUMBERS[idx];
  useEffect(()=>{playFlip();speak(String(num),speed==="slow"?0.18:1.0);},[num,speed]);
  return(
    <ModuleShell title="🔢 Numbers" onBack={onBack} speed={speed} onSpeedChange={setSpeed}
      navRow={<div style={S.navRow}><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.max(0,i-1));}} disabled={idx===0}>◀ Prev</button><div style={S.navPill}>{idx+1} / 10</div><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.min(9,i+1));}} disabled={idx===9}>Next ▶</button></div>}>
      <div key={num+speed} className="b-spin" style={{...S.moduleCard,background:"linear-gradient(160deg,#000D2E,#001840)"}}>
        <div style={{fontSize:"10rem",lineHeight:1,background:"linear-gradient(135deg,#00D4FF,#00FF88)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontFamily:"'Lilita One',cursive",filter:"drop-shadow(0 0 20px rgba(0,212,255,0.5))"}}>{num}</div>
        <div className="b-wiggle" style={{fontSize:"3.5rem",margin:"6px 0"}}>{NUM_EMOJI[num]}</div>
        {num>0&&<div style={{fontSize:"1.6rem",marginBottom:8}}>{"⭐".repeat(Math.min(num,10))}</div>}
        <button className="b-btn" style={{...S.soundBtn,background:"linear-gradient(135deg,#006064,#00BCD4)"}} onClick={()=>speak(String(num),speed==="slow"?0.18:1.0)}>🔊 Hear it!</button>
      </div>
    </ModuleShell>
  );
}

// ─── SHAPE MODULE ──────────────────────────────────────────────────────────
function ShapeModule({onBack}){
  const [idx,setIdx]=useState(0);
  const [speed,setSpeed]=useState("slow");
  const shape=SHAPES[idx];
  useEffect(()=>{playFlip();speak(shape.name,speed==="slow"?0.18:1.0);},[shape,speed]);
  return(
    <ModuleShell title="🔷 Shapes" onBack={onBack} speed={speed} onSpeedChange={setSpeed}
      navRow={<div style={S.navRow}><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.max(0,i-1));}} disabled={idx===0}>◀ Prev</button><div style={S.navPill}>{idx+1} / 10</div><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.min(9,i+1));}} disabled={idx===9}>Next ▶</button></div>}>
      <div key={shape.name+speed} className="b-spin" style={{...S.moduleCard,background:"linear-gradient(160deg,#1A0E00,#2E1800)"}}>
        <div className="b-float" style={{fontSize:"9rem",filter:"drop-shadow(0 0 20px rgba(255,193,7,0.4))"}}>{shape.emoji}</div>
        <button className="b-btn" style={{...S.soundBtn,background:"linear-gradient(135deg,#E65100,#FFC107)",marginTop:16}} onClick={()=>speak(shape.name,speed==="slow"?0.18:1.0)}>🔊 Hear it!</button>
      </div>
    </ModuleShell>
  );
}

// ─── COLOR MODULE ──────────────────────────────────────────────────────────
function ColorModule({onBack}){
  const [idx,setIdx]=useState(0);
  const [speed,setSpeed]=useState("slow");
  const color=COLORS[idx];
  useEffect(()=>{playFlip();speak(color.name,speed==="slow"?0.18:1.0);},[color,speed]);
  return(
    <ModuleShell title="🎨 Colors" onBack={onBack} speed={speed} onSpeedChange={setSpeed}
      navRow={<div style={S.navRow}><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.max(0,i-1));}} disabled={idx===0}>◀ Prev</button><div style={S.navPill}>{idx+1} / 10</div><button className="b-btn" style={S.navBtn} onClick={()=>{playFlip();setIdx(i=>Math.min(9,i+1));}} disabled={idx===9}>Next ▶</button></div>}>
      <div key={color.name+speed} className="b-spin" style={{...S.moduleCard,background:"linear-gradient(160deg,#001A00,#001500)"}}>
        <div className="b-float" style={{width:180,height:180,borderRadius:"50%",background:color.hex,margin:"0 auto 16px",border:"8px solid rgba(255,255,255,0.3)",boxShadow:`0 0 50px ${color.hex},0 0 100px ${color.hex}66`}}/>
        <button className="b-btn" style={{...S.soundBtn,background:"linear-gradient(135deg,#1B5E20,#00C853)"}} onClick={()=>speak(color.name,speed==="slow"?0.18:1.0)}>🔊 Hear it!</button>
      </div>
    </ModuleShell>
  );
}

// ─── GAME RESULT SCREEN ────────────────────────────────────────────────────
function GameResult({score,total,emoji,title,onBack,student}){
  useEffect(()=>{
    playCorrect();
    setTimeout(()=>speak(`${title} You got ${score} out of ${total}! You earned ${score} stars!`,0.9),600);
  },[]);
  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><Confetti/><MusicBtn type="game"/>
      <div className="b-bounce" style={{textAlign:"center",padding:32,position:"relative",zIndex:1}}>
        <AvatarDisplay avatarId={student?.avatar} size="lg"/>
        <div className="b-float" style={{fontSize:"6rem",filter:"drop-shadow(0 0 30px #FFD700)",margin:"10px 0"}}>{emoji}</div>
        <h2 style={{...S.title,fontSize:"2.5rem"}}>{title}</h2>
        <p style={{fontSize:"1.4rem",fontWeight:800,color:"#fff",fontFamily:"'Baloo 2',cursive"}}>You got {score} out of {total}!</p>
        <p style={{fontSize:"2rem",fontWeight:900,color:"#FFD700",textShadow:"0 0 20px #FFD700"}}>⭐ +{score} stars!</p>
        <button className="b-btn b-wiggle" style={S.btnStart} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onBack();}}>🏠 Back</button>
      </div>
    </div>
  );
}

// ─── MATCHING ACTIVITY ─────────────────────────────────────────────────────
function MatchingActivity({category,speed,onEarn,onBack,student}){
  const [questions,setQuestions]=useState([]);
  const [qIdx,setQIdx]=useState(0);
  const [selected,setSelected]=useState(null);
  const [result,setResult]=useState(null);
  const [score,setScore]=useState(0);
  const [showConfetti,setShowConfetti]=useState(false);
  const [compliment,setCompliment]=useState("");
  const [timerKey,setTimerKey]=useState(0);
  const timeLimit=speed==="fast"?15:30;

  useEffect(()=>{ generate(); },[category]);

  function generate(){
    let pool=[];
    if(category.id==="alphabets") pool=ALPHABET.map(l=>({question:l,correct:l,distractors:shuffle(ALPHABET.filter(x=>x!==l)).slice(0,3),type:"letter"}));
    else if(category.id==="numbers") pool=NUMBERS.map(n=>({question:String(n),correct:String(n),distractors:shuffle(NUMBERS.filter(x=>x!==n).map(String)).slice(0,3),type:"number"}));
    else if(category.id==="shapes") pool=SHAPES.map(s=>({question:s.emoji,correct:s.name,distractors:shuffle(SHAPES.filter(x=>x.name!==s.name).map(x=>x.name)).slice(0,3),type:"shape"}));
    else if(category.id==="colors") pool=COLORS.map(c=>({question:c.hex,correct:c.name,distractors:shuffle(COLORS.filter(x=>x.name!==c.name).map(x=>x.name)).slice(0,3),type:"color"}));
    const qs=shuffle(pool).slice(0,6).map(q=>({...q,options:shuffle([q.correct,...q.distractors])}));
    setQuestions(qs);setQIdx(0);setSelected(null);setResult(null);setScore(0);setCompliment("");setTimerKey(k=>k+1);
  }

  function handleTimeout(){
    if(result)return;
    const msg=randomOf(WRONG_COMPLIMENTS);
    setCompliment(msg);setResult("timeout");
    playTimeout();
    setTimeout(()=>speak(msg,0.9),300);
  }

  const q=questions[qIdx];

  function pick(opt){
    if(result)return;
    setSelected(opt);
    const ok=opt===q.correct;
    if(ok){
      const msg=randomOf(CORRECT_COMPLIMENTS);
      setCompliment(msg);setResult("correct");
      setScore(s=>s+1);setShowConfetti(true);
      playCorrect();onEarn(1);
      setTimeout(()=>speak(msg,0.9),300);
      setTimeout(()=>setShowConfetti(false),2500);
    } else {
      const msg=randomOf(WRONG_COMPLIMENTS);
      setCompliment(msg);setResult("wrong");
      playWrong();
      setTimeout(()=>speak(msg,0.9),200);
    }
  }

  function next(){
    playTick();
    if(qIdx+1>=questions.length)setResult("done");
    else{setQIdx(i=>i+1);setSelected(null);setResult(null);setCompliment("");setTimerKey(k=>k+1);}
  }

  if(!q)return <div style={S.page}><GlobalStyles/><button className="b-btn" style={S.backBtn} onClick={onBack}>← Back</button></div>;
  if(result==="done")return <GameResult score={score} total={questions.length} emoji="🏆" title="AMAZING!" onBack={onBack} student={student}/>;

  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="game"/>
      {showConfetti&&<Confetti/>}
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onBack();}}>← Back</button>
        <h2 style={{...S.title,fontSize:"1.6rem",textAlign:"center",margin:"4px 0 6px"}}>🃏 Matching Game</h2>
        <p style={{textAlign:"center",color:"#aaa",fontWeight:700,marginBottom:8,fontFamily:"'Baloo 2',cursive"}}>Q{qIdx+1} of {questions.length} | ⭐{score}</p>
        {!result&&<CountdownTimer key={timerKey} seconds={timeLimit} onDone={handleTimeout} speed={speed}/>}
        <div key={qIdx} className="b-bounce" style={S.moduleCard}>
          <p style={{fontWeight:800,color:"#aaa",marginBottom:10,fontFamily:"'Baloo 2',cursive"}}>What is this?</p>
          {q.type==="color"?(<div style={{width:120,height:120,borderRadius:"50%",background:q.question,margin:"0 auto 10px",border:"6px solid rgba(255,255,255,0.3)",boxShadow:`0 0 40px ${q.question},0 0 80px ${q.question}55`}}/>)
          :q.type==="shape"?(<div className="b-float" style={{fontSize:"6rem"}}>{q.question}</div>)
          :(<div style={{fontSize:"6rem",lineHeight:1,fontFamily:"'Lilita One',cursive",background:"linear-gradient(135deg,#FF0080,#FFD700)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{q.question}</div>)}
          {compliment&&(
            <div className="b-compliment" style={{
              color:result==="correct"?"#00FF88":"#FFD700",
              fontSize:"1.05rem",fontWeight:900,margin:"10px 4px 2px",
              fontFamily:"'Baloo 2',cursive",
              textShadow:`0 0 20px ${result==="correct"?"#00FF88":"#FFD700"}`,
              lineHeight:1.3,
            }}>
              {result==="correct"?"✅ ":"💪 "}{compliment}
            </div>
          )}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,maxWidth:380,margin:"12px auto"}}>
          {q.options.map(opt=>(
            <button key={opt} className="b-btn" onClick={()=>pick(opt)} style={{
              ...S.matchOption,
              background:selected===opt?(opt===q.correct?"linear-gradient(135deg,#004400,#00AA44)":"linear-gradient(135deg,#440000,#AA0022)"):(result&&opt===q.correct?"linear-gradient(135deg,#004400,#00AA44)":"rgba(255,255,255,0.07)"),
              color:"#fff",
              border:`3px solid ${selected===opt?(opt===q.correct?"#00FF88":"#FF4444"):(result&&opt===q.correct?"#00FF88":"rgba(255,255,255,0.15)")}`,
              boxShadow:selected===opt?(opt===q.correct?"0 0 25px #00FF88":"0 0 25px #FF4444"):"none",
            }}>{opt}</button>
          ))}
        </div>
        {result&&result!=="done"&&<div style={{textAlign:"center"}}><button className="b-btn" style={S.navBtn} onClick={next}>{qIdx+1>=questions.length?"Finish 🎉":"Next ▶"}</button></div>}
      </div>
    </div>
  );
}

// ─── VOICE ACTIVITY ────────────────────────────────────────────────────────
function VoiceActivity({category,speed,onEarn,onBack,student}){
  const [items,setItems]=useState([]);
  const [currentIdx,setCurrentIdx]=useState(0);
  const [listening,setListening]=useState(false);
  const [result,setResult]=useState(null);
  const [showConfetti,setShowConfetti]=useState(false);
  const [score,setScore]=useState(0);
  const [compliment,setCompliment]=useState("");
  const [timerKey,setTimerKey]=useState(0);
  const recogRef=useRef(null);
  const timeLimit=speed==="fast"?15:30;

  useEffect(()=>{
    let arr=[];
    if(category.id==="alphabets") arr=ALPHABET.map(l=>({label:l,say:l}));
    else if(category.id==="numbers") arr=NUMBERS.map(n=>({label:String(n),say:String(n)}));
    else if(category.id==="shapes") arr=SHAPES.map(s=>({label:s.name,say:s.name}));
    else if(category.id==="colors") arr=COLORS.map(c=>({label:c.name,say:c.name}));
    setItems(shuffle(arr).slice(0,8));
    setCurrentIdx(0);setResult(null);setScore(0);setCompliment("");setTimerKey(k=>k+1);
  },[category]);

  const current=items[currentIdx];

  function handleTimeout(){
    if(result)return;
    const msg=randomOf(WRONG_COMPLIMENTS);
    setCompliment(msg);setResult("timeout");
    playTimeout();setTimeout(()=>speak(msg,0.9),300);
  }

  function startListening(){
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!SR){alert("Try Chrome for voice recognition!");return;}
    playTick();
    const r=new SR();r.lang="en-US";r.maxAlternatives=3;
    r.onstart=()=>setListening(true);
    r.onend=()=>setListening(false);
    r.onresult=(e)=>{
      const heard=Array.from(e.results[0]).map(x=>x.transcript.trim().toLowerCase());
      const target=current.say.toLowerCase();
      const ok=heard.some(h=>h.includes(target)||target.includes(h)||lev(h,target)<=2);
      if(ok){
        const msg=randomOf(CORRECT_COMPLIMENTS);
        setCompliment(msg);setResult("correct");
        setScore(s=>s+1);setShowConfetti(true);
        playCorrect();onEarn(1);
        setTimeout(()=>speak(msg,0.9),300);
        setTimeout(()=>setShowConfetti(false),2500);
      } else {
        const msg=randomOf(WRONG_COMPLIMENTS);
        setCompliment(msg);setResult("wrong");
        playWrong();setTimeout(()=>speak(msg,0.9),200);
      }
    };
    recogRef.current=r;r.start();
  }

  function lev(a,b){
    const dp=Array.from({length:a.length+1},(_,i)=>[i]);
    for(let j=0;j<=b.length;j++)dp[0][j]=j;
    for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)
      dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
    return dp[a.length][b.length];
  }

  function next(){playTick();if(currentIdx+1>=items.length)setResult("done");else{setCurrentIdx(i=>i+1);setResult(null);setCompliment("");setTimerKey(k=>k+1);}}

  if(!current)return <div style={S.page}><GlobalStyles/><button className="b-btn" style={S.backBtn} onClick={onBack}>← Back</button></div>;
  if(result==="done")return <GameResult score={score} total={items.length} emoji="🎤" title="SUPERSTAR!" onBack={onBack} student={student}/>;

  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="game"/>
      {showConfetti&&<Confetti/>}
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();stopBgMusic();startBgMusic("menu");onBack();}}>← Back</button>
        <h2 style={{...S.title,fontSize:"1.6rem",textAlign:"center",margin:"4px 0 6px"}}>🎤 Voice Activity</h2>
        <p style={{textAlign:"center",color:"#aaa",fontWeight:700,marginBottom:8,fontFamily:"'Baloo 2',cursive"}}>Q{currentIdx+1} of {items.length} | ⭐{score}</p>
        {!result&&<CountdownTimer key={timerKey} seconds={timeLimit} onDone={handleTimeout} speed={speed}/>}
        <div key={currentIdx} className="b-bounce" style={S.moduleCard}>
          <p style={{fontWeight:800,color:"#aaa",marginBottom:8,fontFamily:"'Baloo 2',cursive"}}>Say this out loud! 🎤</p>
          {category.id==="colors"?(<div style={{width:130,height:130,borderRadius:"50%",background:COLORS.find(c=>c.name===current.label)?.hex||"#ccc",margin:"0 auto 10px",border:"6px solid rgba(255,255,255,0.3)",boxShadow:`0 0 50px ${COLORS.find(c=>c.name===current.label)?.hex}`}}/>)
          :category.id==="shapes"?(<div className="b-float" style={{fontSize:"6.5rem"}}>{SHAPES.find(s=>s.name===current.label)?.emoji}</div>)
          :(<div style={{fontSize:"6.5rem",lineHeight:1,fontFamily:"'Lilita One',cursive",background:"linear-gradient(135deg,#FF0080,#FFD700,#00D4FF)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{current.label}</div>)}
          {compliment&&(
            <div className="b-compliment" style={{
              color:result==="correct"?"#00FF88":"#FFD700",
              fontSize:"1.05rem",fontWeight:900,margin:"10px 4px 2px",
              fontFamily:"'Baloo 2',cursive",
              textShadow:`0 0 20px ${result==="correct"?"#00FF88":"#FFD700"}`,
              lineHeight:1.3,
            }}>
              {result==="correct"?"✅ ":"💪 "}{compliment}
            </div>
          )}
        </div>
        <div style={{display:"flex",gap:14,justifyContent:"center",marginTop:14,flexWrap:"wrap"}}>
          <button className={`b-btn ${listening?"b-pop":"b-wiggle"}`} style={{...S.soundBtn,background:listening?"linear-gradient(135deg,#8B0000,#FF2222)":"linear-gradient(135deg,#4B0082,#FF0080)",boxShadow:listening?"0 0 30px #FF4444":"0 0 20px #FF0080",fontSize:"1.1rem"}} onClick={startListening} disabled={listening}>
            {listening?"🎙️ Listening...":"🎤 Speak Now!"}
          </button>
          {result&&<button className="b-btn" style={S.navBtn} onClick={next}>{currentIdx+1>=items.length?"Finish 🎉":"Next ▶"}</button>}
        </div>
      </div>
    </div>
  );
}

// ─── ACTIVITY PICKER ───────────────────────────────────────────────────────
function ActivityPicker({category,student,onPick,onBack}){
  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="game"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();onBack();}}>← Back</button>
        <div className="b-bounce" style={{textAlign:"center",marginBottom:24}}>
          <div className="b-float" style={{fontSize:"4.5rem",filter:`drop-shadow(0 0 20px ${category.glow})`}}>{category.emoji}</div>
          <h2 style={{...S.title,fontSize:"1.9rem",margin:"4px 0"}}>{category.label} Games</h2>
          <p style={{color:"#FFD700",fontWeight:800,fontFamily:"'Baloo 2',cursive",textShadow:"0 0 8px #FFD700"}}>⭐ {student.stars} stars</p>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:18,maxWidth:360,margin:"0 auto"}}>
          <button className="b-btn" style={{...S.modeBtn,background:"linear-gradient(135deg,#7B3F00,#FF6B00)"}} onClick={()=>{playPop();onPick("voice");}}>
            <span className="b-wiggle" style={{fontSize:"3rem",filter:"drop-shadow(0 0 10px rgba(255,107,0,0.6))"}}>🎤</span>
            <div><div style={{fontWeight:800,fontSize:"1.3rem"}}>TALK TO WIN!</div><div style={{fontSize:"0.85rem",opacity:0.9}}>Say the answer aloud</div></div>
          </button>
          <button className="b-btn" style={{...S.modeBtn,background:"linear-gradient(135deg,#2E0060,#8800FF)"}} onClick={()=>{playPop();onPick("matching");}}>
            <span className="b-wiggle" style={{fontSize:"3rem",animationDelay:"0.3s",filter:"drop-shadow(0 0 10px rgba(136,0,255,0.6))"}}>🃏</span>
            <div><div style={{fontWeight:800,fontSize:"1.3rem"}}>TAP AND MATCH!</div><div style={{fontSize:"0.85rem",opacity:0.9}}>Tap the right answer</div></div>
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── TEACHER DASHBOARD — only teacher sees leaderboard ─────────────────────
function TeacherDashboard({students,onDeleteStudent,onBack}){
  const [pin,setPin]=useState("");
  const [unlocked,setUnlocked]=useState(false);
  const [tab,setTab]=useState("students");
  const TEACHER_PIN="1234";
  const sorted=[...students].sort((a,b)=>b.stars-a.stars);
  const medals=["🥇","🥈","🥉"];
  const borders=["#FFD700","#C0C0C0","#CD7F32"];

  if(!unlocked)return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="menu"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();onBack();}}>← Back</button>
        <div className="b-bounce" style={{textAlign:"center",maxWidth:340,margin:"40px auto"}}>
          <div style={{fontSize:"4rem"}}>🍎</div>
          <h2 style={{...S.title,fontSize:"1.9rem",margin:"8px 0"}}>Teacher's Corner</h2>
          <p style={{color:"#aaa",marginBottom:16,fontWeight:700,fontFamily:"'Baloo 2',cursive"}}>Enter PIN to access dashboard</p>
          <input style={S.input} type="password" placeholder="PIN (default: 1234)" value={pin} onChange={e=>setPin(e.target.value)} maxLength={4}/>
          <button className="b-btn" style={S.btnStart} onClick={()=>{if(pin===TEACHER_PIN){playCorrect();setUnlocked(true);}else{playWrong();alert("Wrong PIN!");}}}>🔓 Unlock</button>
        </div>
      </div>
    </div>
  );

  return(
    <div style={S.page}><GlobalStyles/><BgSpace/><MusicBtn type="menu"/>
      <div style={{position:"relative",zIndex:1}}>
        <button className="b-btn" style={S.backBtn} onClick={()=>{playTick();onBack();}}>← Back</button>
        <div style={{textAlign:"center",marginBottom:16}}>
          <div style={{fontSize:"3rem"}}>🍎</div>
          <h2 style={{...S.title,fontSize:"1.9rem",margin:"4px 0"}}>Teacher Dashboard</h2>
          <p style={{color:"#aaa",fontWeight:700,fontFamily:"'Baloo 2',cursive"}}>{students.length} students registered</p>
        </div>
        {/* TABS */}
        <div style={{display:"flex",gap:10,maxWidth:480,margin:"0 auto 16px",padding:"0 4px"}}>
          {[{id:"students",label:"👨‍🎓 Students"},{id:"leaderboard",label:"🏆 Leaderboard"}].map(t=>(
            <button key={t.id} className="b-btn" onClick={()=>{playTick();setTab(t.id);}} style={{
              flex:1,padding:"10px 0",borderRadius:14,fontWeight:800,fontFamily:"'Baloo 2',cursive",fontSize:"0.9rem",cursor:"pointer",
              background:tab===t.id?"linear-gradient(135deg,#FF0080,#7B00D4)":"rgba(255,255,255,0.06)",
              color:"#fff",border:`2px solid ${tab===t.id?"#FF0080":"rgba(255,255,255,0.15)"}`,
              boxShadow:tab===t.id?"0 0 20px rgba(255,0,128,0.4)":"none",
            }}>{t.label}</button>
          ))}
        </div>

        <div style={{maxWidth:480,margin:"0 auto"}}>
          {tab==="students"?(
            sorted.length===0?<p style={{textAlign:"center",color:"#555",fontWeight:700,fontFamily:"'Baloo 2',cursive"}}>No students yet!</p>
            :sorted.map((s,i)=>(
              <div key={s.name} style={{background:"rgba(255,255,255,0.04)",borderRadius:18,padding:"12px 18px",marginBottom:10,display:"flex",alignItems:"center",gap:12,boxShadow:"0 4px 14px rgba(0,0,0,0.3)",border:"2px solid rgba(255,255,255,0.08)"}}>
                <div style={{fontSize:"1.8rem",minWidth:40,textAlign:"center"}}>{medals[i]||`#${i+1}`}</div>
                <AvatarDisplay avatarId={s.avatar} size="sm"/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:"1rem",color:"#fff",fontFamily:"'Baloo 2',cursive"}}>{s.name}</div>
                  <div style={{color:"#aaa",fontSize:"0.78rem"}}>Joined: {s.joined||"Today"}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontWeight:900,fontSize:"1.2rem",color:"#FFD700",textShadow:"0 0 8px #FFD700"}}>⭐ {s.stars}</div>
                  <button className="b-btn" style={{background:"rgba(255,0,0,0.2)",color:"#FF6666",border:"2px solid rgba(255,0,0,0.4)",borderRadius:10,padding:"3px 10px",cursor:"pointer",fontSize:"0.72rem",fontFamily:"'Baloo 2',cursive",fontWeight:700,marginTop:4}} onClick={()=>{if(window.confirm(`Remove ${s.name}?`))onDeleteStudent(s.name);}}>🗑️ Remove</button>
                </div>
              </div>
            ))
          ):(
            sorted.length===0?<p style={{textAlign:"center",color:"#aaa",fontWeight:700,fontFamily:"'Baloo 2',cursive"}}>No players yet!</p>
            :sorted.map((s,i)=>(
              <div key={s.name} className="b-slide" style={{
                background:i===0?"linear-gradient(135deg,#3D1A00,#8B4500)":i===1?"linear-gradient(135deg,#1a1a1a,#2d2d2d)":i===2?"linear-gradient(135deg,#1a1500,#3d3000)":"rgba(255,255,255,0.04)",
                border:`3px solid ${borders[i]||"rgba(255,255,255,0.1)"}`,
                borderRadius:20,padding:"14px 18px",marginBottom:12,
                display:"flex",alignItems:"center",gap:14,
                boxShadow:i===0?"0 0 30px rgba(255,215,0,0.4)":"none",
                animationDelay:`${i*0.08}s`,
              }}>
                <div style={{fontSize:"2.2rem",minWidth:44,textAlign:"center"}}>{medals[i]||`#${i+1}`}</div>
                <AvatarDisplay avatarId={s.avatar} size="sm"/>
                <div style={{flex:1}}>
                  <div style={{fontWeight:800,fontSize:"1.1rem",color:"#fff",fontFamily:"'Baloo 2',cursive"}}>{s.name}</div>
                  <div style={{color:"#888",fontSize:"0.78rem"}}>Joined: {s.joined||"Today"}</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontWeight:900,fontSize:"1.5rem",color:"#FFD700",textShadow:"0 0 10px #FFD700"}}>⭐ {s.stars}</div>
                  <div style={{fontSize:"0.7rem",color:"#888"}}>stars</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────
export default function App(){
  const [showSplash,setShowSplash]=useState(true);
  const [screen,setScreen]=useState("home");
  const [students,setStudents]=useState(()=>{try{return JSON.parse(localStorage.getItem("blast_students")||"[]");}catch{return[];}});
  const [currentStudent,setCurrentStudent]=useState(()=>{try{return JSON.parse(localStorage.getItem("blast_current")||"null");}catch{return null;}});
  const [selectedCategory,setSelectedCategory]=useState(null);
  const [speed,setSpeed]=useState("slow");

  function saveStudents(list){setStudents(list);localStorage.setItem("blast_students",JSON.stringify(list));}

  function login(name,pin,avatar){
    let ex=students.find(s=>s.name.toLowerCase()===name.toLowerCase());
    if(!ex){ex={name,stars:0,pin:pin||"",avatar:avatar||"unicorn",joined:new Date().toLocaleDateString()};saveStudents([...students,ex]);}
    setCurrentStudent(ex);localStorage.setItem("blast_current",JSON.stringify(ex));
    setScreen("categories");
  }

  function earnStar(n=1){
    if(!currentStudent)return;
    const up={...currentStudent,stars:currentStudent.stars+n};
    setCurrentStudent(up);localStorage.setItem("blast_current",JSON.stringify(up));
    saveStudents(students.map(s=>s.name===up.name?up:s));
  }

  function switchAccount(){setCurrentStudent(null);localStorage.removeItem("blast_current");stopBgMusic();startBgMusic("menu");setScreen("home");}
  function deleteStudent(name){saveStudents(students.filter(s=>s.name!==name));if(currentStudent?.name===name)switchAccount();}

  if(showSplash)return <SplashScreen onDone={()=>setShowSplash(false)}/>;
  if(screen==="home") return <HomeScreen students={students} currentStudent={currentStudent} onLogin={login} onSwitchAccount={switchAccount} onStart={()=>setScreen("categories")} onTeacher={()=>setScreen("teacher")}/>;
  if(screen==="teacher") return <TeacherDashboard students={students} onDeleteStudent={deleteStudent} onBack={()=>setScreen("home")}/>;
  if(screen==="categories") return <CategoryPicker student={currentStudent} onPick={cat=>{setSelectedCategory(cat);setScreen("mode");}} onHome={()=>setScreen("home")}/>;
  if(screen==="mode") return <ModePicker category={selectedCategory} student={currentStudent} onMode={m=>setScreen(m==="module"?"module":"activity_pick")} onBack={()=>setScreen("categories")}/>;
  if(screen==="activity_pick") return <ActivityPicker category={selectedCategory} student={currentStudent} onPick={t=>setScreen(t==="voice"?"voice":"matching")} onBack={()=>setScreen("mode")}/>;
  if(screen==="voice") return <VoiceActivity category={selectedCategory} speed={speed} onEarn={earnStar} onBack={()=>setScreen("categories")} student={currentStudent}/>;
  if(screen==="matching") return <MatchingActivity category={selectedCategory} speed={speed} onEarn={earnStar} onBack={()=>setScreen("categories")} student={currentStudent}/>;
  if(screen==="module"){
    if(selectedCategory.id==="alphabets")return <AlphabetModule onBack={()=>setScreen("mode")}/>;
    if(selectedCategory.id==="numbers")return <NumberModule onBack={()=>setScreen("mode")}/>;
    if(selectedCategory.id==="shapes")return <ShapeModule onBack={()=>setScreen("mode")}/>;
    if(selectedCategory.id==="colors")return <ColorModule onBack={()=>setScreen("mode")}/>;
  }
  return null;
}

// ─── STYLES ────────────────────────────────────────────────────────────────
const FONT="'Baloo 2','Lilita One',cursive";
const S={
  home:{minHeight:"100vh",background:"linear-gradient(160deg,#050010 0%,#0D0030 40%,#000820 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:16,fontFamily:FONT,position:"relative",overflow:"hidden"},
  homeCard:{background:"linear-gradient(160deg,rgba(30,0,80,0.97),rgba(5,0,20,0.99))",borderRadius:32,padding:"28px 24px",maxWidth:410,width:"100%",textAlign:"center",boxShadow:"0 0 80px rgba(255,0,128,0.3),0 0 160px rgba(123,0,212,0.2)",border:"3px solid rgba(255,0,128,0.4)",position:"relative",zIndex:1,backdropFilter:"blur(10px)"},
  title:{fontFamily:"'Lilita One',cursive",fontSize:"3rem",fontWeight:900,background:"linear-gradient(135deg,#FFD700 0%,#FF0080 33%,#00D4FF 66%,#00FF88 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",margin:"4px 0"},
  loggedInBadge:{display:"flex",alignItems:"center",gap:14,background:"rgba(255,215,0,0.08)",borderRadius:22,padding:"14px 20px",marginBottom:14,textAlign:"left",border:"3px solid rgba(255,215,0,0.4)"},
  page:{minHeight:"100vh",background:"linear-gradient(160deg,#050010 0%,#0D0030 60%,#000820 100%)",padding:"14px",fontFamily:FONT,position:"relative",overflow:"hidden"},
  moduleCard:{borderRadius:28,padding:"28px 20px",textAlign:"center",boxShadow:"0 0 60px rgba(255,0,128,0.15)",maxWidth:390,margin:"0 auto 14px",border:"3px solid rgba(255,0,128,0.3)",backdropFilter:"blur(10px)"},
  catGrid:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,maxWidth:430,margin:"0 auto"},
  catCard:{borderRadius:26,padding:"26px 14px",cursor:"pointer",fontFamily:FONT,textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",gap:6,transition:"all 0.15s"},
  modeBtn:{display:"flex",alignItems:"center",gap:18,padding:"22px 24px",borderRadius:24,border:"3px solid rgba(255,255,255,0.15)",color:"#fff",cursor:"pointer",fontFamily:FONT,textAlign:"left",boxShadow:"0 8px 30px rgba(0,0,0,0.4)"},
  navRow:{display:"flex",alignItems:"center",justifyContent:"center",gap:14,maxWidth:390,margin:"0 auto",padding:"8px 0"},
  navBtn:{background:"linear-gradient(135deg,#4B0082,#FF0080)",color:"#fff",border:"none",borderRadius:16,padding:"11px 26px",fontWeight:800,cursor:"pointer",fontFamily:FONT,fontSize:"1rem",boxShadow:"0 6px 20px rgba(255,0,128,0.4)"},
  navPill:{background:"rgba(255,215,0,0.1)",border:"2px solid rgba(255,215,0,0.4)",borderRadius:20,padding:"6px 18px",color:"#FFD700",fontWeight:800,fontSize:"1rem"},
  soundBtn:{background:"linear-gradient(135deg,#4B0082,#FF0080)",color:"#fff",border:"none",borderRadius:18,padding:"13px 30px",fontWeight:800,cursor:"pointer",fontFamily:FONT,fontSize:"1.05rem",marginTop:12,boxShadow:"0 6px 24px rgba(255,0,128,0.5)"},
  input:{width:"100%",padding:"13px 18px",borderRadius:16,border:"3px solid rgba(255,0,128,0.4)",fontSize:"1rem",marginBottom:10,boxSizing:"border-box",fontFamily:FONT,outline:"none",fontWeight:700,background:"rgba(255,255,255,0.05)",color:"#fff"},
  btnStart:{background:"linear-gradient(135deg,#FF0080,#FF6B00,#FFD700)",color:"#fff",border:"none",borderRadius:20,padding:"16px 28px",fontWeight:900,fontSize:"1.2rem",cursor:"pointer",width:"100%",marginBottom:8,fontFamily:FONT,boxShadow:"0 8px 30px rgba(255,0,128,0.5)",animation:"pulse-btn 2s ease infinite"},
  btnSec:{background:"rgba(255,0,128,0.1)",color:"#FF0080",border:"3px solid rgba(255,0,128,0.4)",borderRadius:16,padding:"10px 18px",fontWeight:800,cursor:"pointer",width:"100%",fontFamily:FONT},
  backBtn:{background:"rgba(255,255,255,0.05)",border:"2px solid rgba(255,215,0,0.4)",borderRadius:12,padding:"7px 18px",cursor:"pointer",fontFamily:FONT,color:"#FFD700",fontWeight:700,marginBottom:12,display:"block",backdropFilter:"blur(5px)"},
  teacherBtn:{position:"fixed",top:16,right:16,zIndex:50,background:"rgba(255,0,128,0.1)",color:"#FF77AA",border:"3px solid rgba(255,0,128,0.4)",borderRadius:16,padding:"8px 16px",fontWeight:800,fontSize:"0.82rem",cursor:"pointer",fontFamily:FONT,boxShadow:"0 4px 20px rgba(255,0,128,0.2)",whiteSpace:"nowrap",backdropFilter:"blur(5px)"},
  namePill:{background:"rgba(255,0,128,0.1)",border:"2px solid rgba(255,0,128,0.4)",borderRadius:20,padding:"5px 14px",color:"#FF77AA",fontWeight:700,cursor:"pointer",fontFamily:FONT,fontSize:"0.88rem"},
  matchOption:{padding:"18px 10px",borderRadius:18,cursor:"pointer",fontWeight:800,fontSize:"1.05rem",fontFamily:FONT,boxShadow:"0 4px 14px rgba(0,0,0,0.3)",color:"#fff"},
};
