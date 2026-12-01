/* Cantinho de Paz | audio.js
   Sons e músicas são GERADOS AO VIVO no navegador (Web Audio): nenhum arquivo, nenhum link, nenhum direito autoral.
   Nada toca sozinho. Para usar gravações suas, coloque-as em assets/audio/ e preencha
   CUSTOM_SOUNDS (sons) e o campo `file` de TRACKS (músicas). */
(()=>{'use strict';
const CUSTOM_SOUNDS={rain:null,forest:null,water:null,birds:null}; // ex.: rain:'assets/audio/chuva.mp3'
const TRACKS=[ // chords: notas MIDI | scale: notas da melodia | file: arquivo próprio (opcional)
 {title:'entardecer na lavanda',file:null,chords:[[48,55,64,71],[45,55,60,64],[41,57,60,64],[43,59,62,64]],scale:[72,74,76,79,81,84]},
 {title:'chuva na janela',file:null,chords:[[45,57,64,67],[41,57,60,64],[48,55,59,64],[40,55,59,62]],scale:[64,67,69,71,74,76]},
 {title:'jardim de manhã',file:null,chords:[[41,57,60,64],[43,57,62,69],[45,60,64,67],[48,62,64,67]],scale:[77,79,81,84,86,89]}];
const AC=window.AudioContext||window.webkitAudioContext,DUR=9;
let cx,master,rev,mbus,an,nbuf;
const hz=m=>440*2**((m-69)/12),cv=v=>(v/100)**1.6,rand=(a,b)=>a+Math.random()*(b-a);
function init(){
 if(!AC)return false;
 if(!cx){cx=new AC();master=cx.createGain();master.gain.value=.9;master.connect(cx.destination);
  rev=cx.createConvolver();const n=cx.sampleRate*3,b=cx.createBuffer(2,n,cx.sampleRate); // reverb de ruído que some
  for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3}
  rev.buffer=b;rev.connect(master);
  nbuf=cx.createBuffer(1,cx.sampleRate*3,cx.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  mbus=cx.createGain();an=cx.createAnalyser();an.fftSize=128;an.smoothingTimeConstant=.88;mbus.connect(an);an.connect(master);mbus.connect(rev);mbus.gain.value=cv(mus.vol)}
 cx.resume();return true}
const F=(t,f,q)=>{const b=cx.createBiquadFilter();b.type=t;b.frequency.value=f;if(q)b.Q.value=q;return b};
const G=v=>{const g=cx.createGain();g.gain.value=v;return g};
function tone(dst,t,f0,f1,dur,v,type){const o=cx.createOscillator(),g=G(.0001);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(dst);o.start(t);o.stop(t+dur+.05)}

/* ---- A. sons da natureza ---- */
const LEVEL={rain:1.2,forest:1.5,water:1.2,birds:1.5},S={};
function build(k){
 const out=G(0),nodes=[],timers=[];out.connect(master);
 const N=()=>{const s=cx.createBufferSource();s.buffer=nbuf;s.loop=true;s.start(0,Math.random()*2);nodes.push(s);return s};
 const lfo=(h,d,p)=>{const o=cx.createOscillator(),g=G(d);o.frequency.value=h;o.connect(g);g.connect(p);o.start();nodes.push(o)};
 const every=(fn,a,b)=>{const L={};const tick=()=>{fn();L.id=setTimeout(tick,rand(a,b))};L.id=setTimeout(tick,60);timers.push(L)};
 const now=()=>cx.currentTime;
 if(k=='rain'){const g=G(.45);N().connect(F('highpass',500)).connect(F('lowpass',7000)).connect(g);g.connect(out);lfo(.07,.08,g.gain);
  every(()=>tone(out,now(),rand(2200,4200),rand(900,1500),rand(.04,.1),rand(.01,.04)),40,160)}
 if(k=='forest'){const g=G(.6),f=F('bandpass',420,.6);N().connect(f).connect(g);g.connect(out);lfo(.06,140,f.frequency);lfo(.09,.2,g.gain);
  every(()=>{const t=now(),x=rand(2600,3300);tone(out,t,x,x*1.25,.1,.02);tone(out,t+.14,x*1.1,x*1.3,.1,.015)},6000,14000)}
 if(k=='water'){const g=G(.7),f=F('bandpass',800,1),h=G(.06);N().connect(f).connect(g);g.connect(out);N().connect(F('highpass',3000)).connect(h);h.connect(out);lfo(.2,300,f.frequency);
  every(()=>{const x=rand(300,1000);tone(out,now(),x,x*1.9,rand(.06,.13),rand(.02,.05))},70,260)}
 if(k=='birds'){const g=G(.015);N().connect(F('lowpass',900)).connect(g);g.connect(out);
  every(()=>{const t=now(),n=2+Math.floor(Math.random()*4);let x=rand(2400,3500);for(let i=0;i<n;i++){tone(out,t+i*.11,x,x*1.3,.09,.045);x*=1.04}},1300,4200)}
 return{out,stop(){timers.forEach(L=>clearTimeout(L.id));out.gain.setTargetAtTime(0,cx.currentTime,.3);
  setTimeout(()=>{nodes.forEach(n=>{try{n.stop()}catch(e){}});out.disconnect()},1800)}}}
const st=k=>S[k]||(S[k]={on:false,vol:.6,rig:null,el:null});
function start(k){const s=st(k);if(s.on)return;
 if(CUSTOM_SOUNDS[k]){s.el=new Audio(CUSTOM_SOUNDS[k]);s.el.loop=true;s.el.volume=cv(s.vol*100);s.el.play().catch(()=>{});s.on=true;return}
 if(!init())return;s.rig=build(k);s.rig.out.gain.setTargetAtTime(LEVEL[k]*cv(s.vol*100),cx.currentTime,.7);s.on=true}
function stop(k){const s=st(k);if(!s.on)return;s.on=false;if(s.el){s.el.pause();s.el=null}if(s.rig){s.rig.stop();s.rig=null}}

/* ---- B. música gerativa ---- */
const mus={i:0,on:false,vol:.55,sess:null,timer:0,el:null,cb:[]};
const emit=()=>mus.cb.forEach(f=>f());
function pad(d,m,t,tr){const f=F('lowpass',1400),g=G(.0001);g.gain.linearRampToValueAtTime(.03,t+DUR*.4);g.gain.linearRampToValueAtTime(.0001,t+DUR+3.5);f.connect(g);g.connect(d);
 [-5,5].forEach(c=>{const o=cx.createOscillator();o.type='triangle';o.frequency.value=hz(m);o.detune.value=c;o.connect(f);o.start(t);o.stop(t+DUR+3.6)})}
function bell(d,m,t,v){const g=G(.0001);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+3.2);g.connect(d);
 [[1,1],[2.76,.18]].forEach(([k,a])=>{const o=cx.createOscillator(),x=G(a);o.frequency.value=hz(m)*k;o.connect(x);x.connect(g);o.start(t);o.stop(t+3.3)})}
function chord(s,tr,idx,t){const c=tr.chords[idx%tr.chords.length];c.forEach(m=>pad(s.out,m,t,tr));
 for(let i=0;i<8;i++)if(Math.random()<.45)bell(s.out,c[i%c.length]+12,t+i*DUR/8+rand(0,.08),.025);
 for(let k=0;k<4;k++)if(Math.random()<.55)bell(s.out,tr.scale[Math.floor(Math.random()*tr.scale.length)],t+k*DUR/4+rand(0,1.4),.04)}
function mstart(){const tr=TRACKS[mus.i];
 if(tr.file){mus.el=new Audio(tr.file);mus.el.volume=cv(mus.vol*100);mus.el.onended=()=>api.music.next();mus.el.play().catch(()=>{})}
 else{if(!init())return;const s=mus.sess={out:G(0)};s.out.connect(mbus);s.out.gain.setTargetAtTime(1,cx.currentTime,.9);
  let idx=0,t=cx.currentTime+.15;chord(s,tr,idx++,t);chord(s,tr,idx++,t+DUR);t+=DUR*2;
  const tick=()=>{if(mus.sess!==s)return;chord(s,tr,idx++,t);t+=DUR;mus.timer=setTimeout(tick,DUR*1000)};mus.timer=setTimeout(tick,DUR*1000)}
 mus.on=true;emit()}
function mhalt(){clearTimeout(mus.timer);if(mus.el){mus.el.onended=null;mus.el.pause();mus.el=null}
 if(mus.sess){const s=mus.sess;mus.sess=null;s.out.gain.setTargetAtTime(0,cx.currentTime,.45);setTimeout(()=>{try{s.out.disconnect()}catch(e){}},2500)}
 mus.on=false}

/* ---- API usada por script.js ---- */
const api=window.CantinhoAudio={supported:!!AC,
 sounds:{toggle(k){st(k).on?stop(k):start(k);return st(k).on},
  setVolume(k,v){const s=st(k);s.vol=v/100;if(s.el)s.el.volume=cv(v);if(s.rig)s.rig.out.gain.setTargetAtTime(LEVEL[k]*cv(v),cx.currentTime,.1)},
  stopAll(){Object.keys(LEVEL).forEach(stop)}},
 music:{tracks:TRACKS.map(t=>({title:t.title})),index:()=>mus.i,isPlaying:()=>mus.on,
  play(){if(!mus.on)mstart()},pause(){if(mus.on){mhalt();emit()}},toggle(){mus.on?api.music.pause():api.music.play()},
  select(i){const was=mus.on;if(was)mhalt();mus.i=(i+TRACKS.length)%TRACKS.length;was?mstart():emit()},
  next(){api.music.select(mus.i+1);if(!mus.on)mstart()},prev(){api.music.select(mus.i-1);if(!mus.on)mstart()},
  setVolume(v){mus.vol=v/100;if(mbus)mbus.gain.setTargetAtTime(cv(v),cx.currentTime,.1);if(mus.el)mus.el.volume=cv(v)},
  analyser:()=>an,onchange(f){mus.cb.push(f)}}};
})();
