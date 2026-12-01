/* Cantinho de Paz | script.js — desenha flores (SVG por código), jardim, abas, paisagem e partículas */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=window.CantinhoAudio;
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a),f=n=>n.toFixed(1);
let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const mo=$('#mo');
function setMotion(on){motion=on;document.body.classList.toggle('nomo',!on);mo.textContent='animações: '+(on?'ligadas':'desligadas');mo.setAttribute('aria-pressed',!on)}
mo.onclick=()=>setMotion(!motion);

/* ---- flores ---- */
const LC=['#C9B6E2','#B8A6CD','#D8CBE8','#A995C4'],G='#9BB095';
const stem=(x,y,h,l)=>`<path d="M${x} ${y}Q${x} ${y-h/2} ${x+l} ${y-h}" stroke="${G}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
function daisy(x,y,h,r,l,col,mid){const cx=x+l,cy=y-h;let s=stem(x,y,h,l);
 for(let i=0;i<12;i++)s+=`<ellipse cx="${cx}" cy="${f(cy-r*.6)}" rx="${f(r*.2)}" ry="${f(r*.45)}" transform="rotate(${i*30} ${cx} ${cy})" fill="${col}" stroke="#B8A6CD" stroke-opacity=".3" stroke-width=".6"/>`;
 return s+`<circle cx="${cx}" cy="${cy}" r="${f(r*.27)}" fill="${mid}"/>`}
function lav(x,y,h,l){let s=stem(x,y,h,l);
 for(let i=0;i<9;i++){const py=y-h+i*6.5,px=x+l-(i*l/h)*5,w=4.6-i*.28;
  s+=`<ellipse cx="${f(px-3)}" cy="${f(py)}" rx="${f(w)}" ry="6" transform="rotate(-25 ${f(px-3)} ${f(py)})" fill="${LC[i%4]}"/><ellipse cx="${f(px+3)}" cy="${f(py+2)}" rx="${f(w)}" ry="6" transform="rotate(25 ${f(px+3)} ${f(py+2)})" fill="${LC[(i+1)%4]}"/>`}
 return s}
function wild(x,y,h,r,l,col){const cx=x+l,cy=y-h;let s=stem(x,y,h,l);
 for(let i=0;i<5;i++)s+=`<ellipse cx="${cx}" cy="${f(cy-r*.55)}" rx="${f(r*.42)}" ry="${f(r*.55)}" transform="rotate(${i*72} ${cx} ${cy})" fill="${col}"/>`;
 return s+`<circle cx="${cx}" cy="${cy}" r="${f(r*.22)}" fill="#F3DE9A"/>`}
const sw=s=>`<g class="sw" style="--d:${f(-rr(0,6))}s">${s}</g>`;
const WH=['#FFFDF8','#E8C468'],YE=['#F3DE9A','#D9A94B'];

/* flores das laterais da abertura */
let s='';
for(let i=0;i<14;i++)s+=sw(lav(rr(20,250),600,rr(220,440),rr(-20,25)));
for(let i=0;i<6;i++){const k=i%3?WH:YE;s+=sw(daisy(rr(30,230),600,rr(120,290),rr(22,30),rr(-12,16),k[0],k[1]))}
for(let i=0;i<5;i++)s+=sw(wild(rr(10,200),600,rr(60,140),rr(13,17),rr(-8,10),'#E3C4C9'));
$$('.side').forEach(e=>e.innerHTML=`<svg viewBox="0 0 300 600" preserveAspectRatio="xMinYMax meet">${s}</svg>`);

/* ---- jardim (✏️ edite as frases aqui) ---- */
const MESSAGES=['você merece um momento de paz','respira, está tudo bem ir devagar','que o restante do seu dia seja gentil com você','não tem pressa nenhuma aqui','hoje já foi o bastante','solte os ombros, só um pouquinho'];
const bfly=(x,y,c,d)=>`<g class="bf" style="--d:${d}s"><g transform="translate(${x} ${y})"><ellipse class="wg" cx="-6" rx="8" ry="5.5" fill="${c}"/><ellipse class="wg" cx="6" rx="8" ry="5.5" fill="${c}"/></g></g>`;
let g='<path d="M0 330Q200 270 400 320T800 300V500H0Z" fill="#CDBFE0"/><path d="M0 380Q250 330 500 372T800 360V500H0Z" fill="#BFB4D6"/><path d="M0 430Q250 395 500 425T800 415V500H0Z" fill="#B3C0AD"/>';
for(let i=0;i<30;i++)g+=sw(lav(i*27+rr(-6,6),rr(445,475),rr(70,140),rr(-10,10)));
/* x, base, altura, tipo (d=margarida branca, y=amarela, l=lavanda, w=silvestre) */
[[255,495,190,'d'],[325,500,230,'l'],[400,498,150,'y'],[475,500,210,'l'],[545,495,175,'d'],[290,505,110,'w'],[510,505,120,'w']].forEach(([x,y,h,t])=>{
 const b=t=='d'?daisy(x,y,h,30,6,...WH):t=='y'?daisy(x,y,h,28,-4,...YE):t=='l'?lav(x,y,h,-6)+lav(x+13,y,h*.8,6)+lav(x-13,y,h*.7,-8):wild(x,y,h,20,4,'#E3C4C9');
 g+=`<g class="fl" tabindex="0" role="button" aria-label="flor: toque para ler uma mensagem" data-x="${x+4}" data-y="${y-h}">${sw(b)}<circle cx="${x+4}" cy="${y-h}" r="38" fill="transparent"/></g>`});
g+=bfly(220,300,'#E9D5D5',0)+bfly(560,260,'#FFFDF8',-7)+bfly(400,350,'#D8CBE8',-12)+'<g id="pet"></g>';
$('#garden').innerHTML=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" role="group" aria-label="jardim de margaridas e lavandas">${g}</svg>`;
const gm=$('#gm');let mi=0,mt;
function touch(el){
 clearTimeout(mt);gm.classList.add('off');
 setTimeout(()=>{gm.textContent=MESSAGES[mi++%MESSAGES.length];gm.classList.remove('off')},motion?350:0);
 mt=setTimeout(()=>gm.classList.add('off'),9000);
 if(!motion)return;
 for(let i=0;i<10;i++){const p=document.createElementNS('http://www.w3.org/2000/svg','ellipse');
  p.setAttribute('cx',el.dataset.x);p.setAttribute('cy',el.dataset.y);p.setAttribute('rx',4.5);p.setAttribute('ry',9);
  p.setAttribute('fill',['#FFFDF8','#F3DE9A','#E9D5D5','#D8CBE8'][i%4]);$('#pet').appendChild(p);
  const dx=(rnd()-.5)*170;p.animate([{transform:'translate(0,0) scale(.4)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${dx}px,${120+rnd()*150}px) rotate(${dx*3}deg)`,opacity:0}],{duration:2600+rnd()*1600,delay:rnd()*250}).onfinish=()=>p.remove()}}
$('#garden').onclick=e=>{const el=e.target.closest('.fl');if(el)touch(el)};
$('#garden').onkeydown=e=>{if((e.key=='Enter'||e.key==' ')&&e.target.classList.contains('fl')){e.preventDefault();touch(e.target)}};

/* ---- paisagem: lavanda ao entardecer, casinha de janela acesa ---- */
let l='<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3C6E6"/><stop offset=".5" stop-color="#EBD9E3"/><stop offset="1" stop-color="#FBEBC4"/></linearGradient><radialGradient id="wn"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient></defs><rect width="800" height="500" fill="url(#sk)"/><circle cx="250" cy="290" r="150" fill="#FFF3C9" opacity=".35"/><circle cx="250" cy="290" r="34" fill="#FFF3C9"/><path d="M0 300Q120 255 260 285T520 270T800 290V500H0Z" fill="#C7B8DC"/><path d="M0 335Q250 315 500 338T800 330V500H0Z" fill="#B3A2CE"/>';
for(let r=0;r<9;r++){const t=r/8,y=345+t**1.25*160,k=.45+t*1.9,n=Math.round(26+t*26);
 for(let i=0;i<n;i++){const x=i/n*840-20+rr(-8,8)*k,h=(26+rnd()*14)*k,ln=rr(-3,3)*k,c=LC[i%4];
  l+=`<path d="M${f(x)} ${f(y)}L${f(x+ln)} ${f(y-h)}" stroke="${c}" stroke-width="${f(2.5+k*1.6)}" stroke-linecap="round"/>`}}
l+=`<g transform="translate(450 262)"><path d="M62 -8h14v38H62z" fill="#CBB3B6"/><rect x="4" y="30" width="84" height="62" rx="3" fill="#FAF1E4"/><path d="M-8 34L46 -8 100 34z" fill="#B8A0C2"/><circle cx="26" cy="58" r="32" fill="url(#wn)"/><rect x="14" y="46" width="24" height="24" rx="2" fill="#FFE7A2"/><path d="M26 46v24M14 58h24" stroke="#C9AE7A" stroke-width="1.5"/><rect x="56" y="54" width="22" height="38" rx="11 11 0 0" fill="#D8B8BD"/></g>`;
[[60,495,120,'d'],[130,500,150,'l'],[690,497,130,'y'],[745,500,160,'l']].forEach(([x,y,h,t])=>l+=sw(t=='l'?lav(x,y,h,rr(-8,8)):daisy(x,y,h,22,rr(-6,6),...(t=='d'?WH:YE))));
for(let i=0;i<12;i++)l+=`<circle cx="${f(rr(210,600))}" cy="${f(rr(250,470))}" r="${f(rr(1.5,3))}" fill="#FFF0B8" opacity=".8"><animate attributeName="opacity" values=".2;.95;.2" dur="${f(rr(4,9))}s" repeatCount="indefinite"/></circle>`;
$('#land').innerHTML=`<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="campo de lavanda ao entardecer com uma casinha de janela acesa">${l}</svg>`;

/* ---- abas ---- */
const tabs=$$('[role=tab]'),pans=['#p0','#p1','#p2'].map($);
function pick(i,focus){tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k==i);t.tabIndex=k==i?0:-1;pans[k].hidden=k!=i});if(focus)tabs[i].focus();viz()}
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();pick((i+d+3)%3,1)}}});

/* ---- sons da natureza ---- */
const SN=[['rain','chuva suave','gotas miúdas na janela'],['forest','floresta','vento leve entre as folhas'],['water','água corrente','um riacho bem pequeno'],['birds','pássaros cantando','uma manhã bem distante']];
const ul=$('#sounds');
SN.forEach(([k,n,d])=>{const li=document.createElement('li');
 li.innerHTML=`<h3>${n}</h3><p>${d}</p><button class="pill" type="button" aria-pressed="false">ouvir</button><input type="range" min="0" max="100" value="60" aria-label="volume: ${n}">`;
 const b=li.querySelector('button');
 b.onclick=()=>{if(!A||!A.supported)return alert('seu navegador não oferece áudio por aqui.');const on=A.sounds.toggle(k);li.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'pausar':'ouvir'};
 li.querySelector('input').oninput=e=>A&&A.sounds.setVolume(k,+e.target.value);ul.appendChild(li)});
$('#stopall').onclick=()=>{A&&A.sounds.stopAll();$$('#sounds li').forEach(li=>{li.classList.remove('on');const b=li.querySelector('button');b.setAttribute('aria-pressed',false);b.textContent='ouvir'})};

/* ---- música ---- */
const vz=$('#viz'),vg=vz.getContext('2d'),pl=$('#pl'),tn=$('#tn');
function ui(){const on=A.music.isPlaying();tn.textContent=A.music.tracks[A.music.index()].title;pl.textContent=on?'pausar':'tocar';pl.setAttribute('aria-pressed',on);viz()}
if(A){A.music.onchange(ui);ui();
 pl.onclick=()=>A.supported?A.music.toggle():alert('seu navegador não oferece áudio por aqui.');
 $('#nx').onclick=()=>A.music.next();$('#pv').onclick=()=>A.music.prev();
 $('#mv').oninput=e=>A.music.setVolume(+e.target.value);A.music.setVolume(55)}
function viz(){const w=vz.width,h=vz.height,t=performance.now()/1000,an=A&&A.music.analyser();let d;
 if(an&&A.music.isPlaying()){d=new Uint8Array(an.frequencyBinCount);an.getByteFrequencyData(d)}
 vg.clearRect(0,0,w,h);
 for(let i=0;i<28;i++){const x=(i+.5)*w/28,v=d?d[i+1]/255*1.3:0,hh=12+Math.max(v,.08+(motion?.03*Math.sin(t+i*.5):0))*(h-36);
  vg.strokeStyle=i%3?'#B8A6CD':'#E3C4C9';vg.lineWidth=3;vg.lineCap='round';vg.beginPath();vg.moveTo(x,h-10);vg.lineTo(x,h-10-hh);vg.stroke();
  vg.fillStyle=i%4?'#D8CBE8':'#F3DE9A';vg.beginPath();vg.arc(x,h-10-hh,4.5,0,6.3);vg.fill()}}
(function loop(){if(motion&&!document.hidden&&!pans[1].hidden)viz();requestAnimationFrame(loop)})();

/* ---- partículas de luz ---- */
const cv=$('#motes'),cg=cv.getContext('2d');let W,H,P=[];
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(40,Math.max(16,W/30))},()=>({x:rnd()*W,y:rnd()*H,z:.4+rnd(),p:rnd()*6.3}))}
size();addEventListener('resize',size);
(function frame(t){cg.clearRect(0,0,W,H);
 if(motion&&!document.hidden)for(const p of P){p.y-=.12*p.z;p.x+=Math.sin(t/3000+p.p)*.15;if(p.y<-20){p.y=H+20;p.x=rnd()*W}
  const r=(2+p.z*3)*3,a=(.35+.35*Math.sin(t/1800+p.p))*p.z,gr=cg.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
  gr.addColorStop(0,`rgba(255,236,180,${a})`);gr.addColorStop(1,'rgba(255,236,180,0)');cg.fillStyle=gr;cg.beginPath();cg.arc(p.x,p.y,r,0,6.3);cg.fill()}
 requestAnimationFrame(frame)})(0);

/* ---- entrar ---- */
$$('.card p').forEach((p,i)=>p.style.setProperty('--i',i));
$('#enter').onclick=()=>{const it=$('#intro');it.classList.add('go');$('#main').hidden=false;scrollTo(0,0);setTimeout(()=>it.remove(),motion?1500:0)};
setMotion(motion);
})();
