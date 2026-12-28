document.addEventListener('load',e=>{const i=e.target;if(i.dataset&&'revealOnLoad' in i.dataset)i.style.display=''},true);
{
const B=[
 {t:'The Duke and I',p:42,y:2000,n:1,tv:1,who:'Daphne and Simon',d:'Daphne wants suitors. The Duke of Hastings wants to be left alone. They agree to fake a courtship, which works until it doesn’t.'},
 {t:'The Viscount Who Loved Me',p:44,y:2000,n:2,tv:2,who:'Anthony and Kate',d:'Anthony has picked a sensible bride. Her older sister Kate has no intention of letting him near her.'},
 {t:'An Offer from a Gentleman',p:45,y:2001,n:3,tv:4,who:'Benedict and Sophie',d:'A masked ball, a woman in silver and one lost glove. Benedict searches for her everywhere except below stairs.'},
 {t:'Romancing Mister Bridgerton',p:46,y:2002,n:4,tv:3,who:'Colin and Penelope',d:'Penelope has loved Colin for years and he has never noticed. She has also been keeping a rather large secret.'},
 {t:'To Sir Phillip, With Love',p:44,y:2003,n:5,tv:0,who:'Eloise and Phillip',d:'After a year of letters, Eloise turns up at Sir Phillip’s door unannounced. He forgot to mention the twins.'}];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const probe=$('.probe'),hero=$('.hero'),stage=$('.stage'),track=$('.track'),cam=$('.cam'),panel=$('.panel'),bagBtn=$('.bag'),dlg=$('dialog');
const calm=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:760px)');
const ms=n=>calm.matches?0:n,C=i=>164.4+277.6*i,wait=n=>new Promise(r=>setTimeout(r,ms(n)));
let u=1,L=0,T=0,open=-1,hot=-1,busy=false,lit=[0,0,0,0,0],bag={},pose='none',say='';

/* scene */
cam.insertAdjacentHTML('beforeend',B.map((b,i)=>`<div class="lamp" style="left:calc(${C(i)-150}*var(--u));background-position:calc(${150-C(i)}*var(--u)) 0"><img src="img/book${i}.webp" alt="" data-reveal-on-load style="display:none"></div>`).join('')+B.map((b,i)=>`<button class="hit" style="left:calc(${C(i)-123}*var(--u))" data-i="${i}" aria-label="${b.t}, £${b.p}"></button>`).join(''));
const lamps=$$('.lamp'),hits=$$('.hit');
const tv=b=>b.tv?`Season ${b.tv} on Netflix`:'Still to come';
let order='book';
function list(){const ids=B.map((_,i)=>i);if(order==='tv')ids.sort((a,b)=>(B[a].tv||9)-(B[b].tv||9));
 $('.grid').innerHTML=ids.map(i=>{const b=B[i];return `<article class="bk"><button class="cv" data-i="${i}" aria-label="Look closer at ${b.t}"><img src="img/shelf${i}.webp" alt="" loading="lazy"></button><h3>${b.t}</h3><p>Book ${b.n}<i> · </i><span>${b.who.replace(' and ',' &amp; ')}</span></p><p>${b.tv?tv(b):'Season still to come'}</p><div class="f"><span>£${b.p}</span><button class="plus" data-i="${i}" aria-label="Add ${b.t} to bag">Add</button></div></article>`}).join('');
 $$('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o===order))}
function glow(){lamps.forEach((l,i)=>{const k=open>=0?(i===open?1:0):hot<0?.95:i===hot?1:.5;l.style.opacity=lit[i]*k})}
function layout(){const W=hero.clientWidth,H=probe.offsetHeight,ph=phone.matches,top=ph?70:72,res=ph?176:Math.max(130,W*.095);
 u=Math.max(.4,Math.min(ph?W*.74/277.6:W/1440,(H-top-res)/547));
 T=Math.min(0,top-158*u);hero.style.height=Math.max(520,Math.min(H,T+960*u))+'px';const pad=ph?W/2-164.4*u:(W-1440*u)/2;L=pad;
 document.documentElement.style.setProperty('--u',u+'px');hero.style.setProperty('--gap',(ph?0:Math.max(0,pad*1.15))+'px');
 track.style.width=ph?1440*u+2*pad+'px':'100%';cam.style.left=L+'px';cam.style.top=T+'px';
 if(open>=0){pose=aim(open);cam.style.transform=pose}}
function aim(i){const W=hero.clientWidth,H=hero.clientHeight,ph=phone.matches;
 /* on a phone the book sits above the panel; on desktop it fills the right side */
 const room=ph?H-panel.offsetHeight-104:0,S=ph?Math.max(.55,Math.min(W*.86/(246*u),room/(318*u))):Math.min(W*.42/(300*u),H*.9/(520*u));
 if(ph)hero.style.setProperty('--ph',panel.offsetHeight+'px');
 const tx=(ph?W*.5:W*.74)-(L-stage.scrollLeft)-C(i)*u*S,cy=ph?486:436,ty=(ph?70+room/2:H*.52)-T-cy*u*S;
 return `translate(${tx}px,${ty}px) scale(${S})`}
function move(to,d,e){const from=pose==='none'?'translate(0px,0px) scale(1)':pose,end=to==='none'?'translate(0px,0px) scale(1)':to;pose=to;cam.style.transform=to;
 return cam.animate([{transform:from},{transform:end}],{duration:ms(d),easing:e}).finished.catch(()=>{})}
function fill(i){const b=B[i];$('h2',panel).textContent=b.t;$('.by',panel).textContent='Julia Quinn';$('.d',panel).textContent=b.d;$('.no',panel).textContent=`Book ${b.n} of 8`;$('.who',panel).textContent=b.who;$('.yr',panel).textContent=b.y;$('.tv',panel).textContent=tv(b);$('.pr',panel).textContent='£'+b.p}
async function enter(i){if(busy||i===open)return;busy=true;const was=open;
 if(was<0&&scrollY>0){scrollTo({top:0,behavior:'instant'})}
 panel.classList.remove('on');if(was>=0)await wait(200);
 open=i;fill(i);document.body.classList.add('open');glow();hits.forEach(h=>h.tabIndex=-1);
 await move(aim(i),was<0?1300:1100,'cubic-bezier(.55,0,.18,1)');
 panel.inert=false;panel.classList.add('on');$('h2',panel).focus({preventScroll:true});busy=false}
async function leave(){if(busy||open<0)return;busy=true;const i=open;panel.classList.remove('on');panel.inert=true;open=-1;hot=phone.matches?i:-1;
 document.body.classList.remove('open');glow();hits.forEach(h=>h.tabIndex=0);
 if(phone.matches){const x=stage.scrollLeft,to=C(i)*u+L-hero.clientWidth/2;stage.scrollLeft=to;const m=pose.match(/-?[\d.]+(?=px)/g);if(m)pose=pose.replace(/translate\([^)]*\)/,`translate(${+m[0]+stage.scrollLeft-x}px,${m[1]}px)`)}
 await move('none',1050,'cubic-bezier(.5,0,.2,1)');hits[i].focus({preventScroll:true});busy=false}
const step=d=>enter((open+d+5)%5);

/* the change of scene: feathers fall, the pale wall comes down with them, then the couples drift in and waltz */
{const show=$('.show'),pin=$('.pin'),dance=$('.dance'),lady=$('.lady'),fall=$('.fall'),copy=$('.copy'),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>1-Math.pow(1-x,3),smooth=x=>x*x*(3-2*x);
const A=[['RITA Award<br>Finalist','Short historical, 2001',0],['RITA Award<br>Finalist','Long historical, 2001',1],['Top 100<br>Romances','All About Romance, 2013',2],['Top Ten<br>of the Year','RWA members, 2002',3],['RITA Award<br>Finalist','Long historical, 2003',3],['Best of<br>the Year','Publishers Weekly, 2003',4]];
/* left half of the wreath: leaves in pairs along an arc from the foot to the top, each with a light and a dark side */
let half='';{const pt=a=>[110-88*Math.sin(a),62+72*Math.cos(a)],leaf=(a,turn,L)=>{const[x,y]=pt(a),dir=Math.atan2(-72*Math.sin(a),-88*Math.cos(a))*180/Math.PI+turn,w=L*.27;return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${dir.toFixed(0)})"><path fill="url(#lf1)" d="M0 0Q${L*.4} ${-w*1.5} ${L} 0Z"/><path fill="url(#lf2)" d="M0 0Q${L*.4} ${w*1.5} ${L} 0Z"/></g>`};
 for(let i=0;i<10;i++){const a=.2+i*.222,L=25-i*1.05;half+=leaf(a,-40,L)+leaf(a+.07,30,L*.72)}half+=leaf(2.4,0,15);
 let d='';for(let i=0;i<=24;i++){const[x,y]=pt(.03+i*.099);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)}half+=`<path d="${d}" fill="none" stroke="#8a5f22" stroke-width="1.6" stroke-linecap="round"/>`}
const wreath=`<svg viewBox="0 0 220 142" aria-hidden="true"><use href="#half"/><use href="#half" transform="matrix(-1 0 0 1 220 0)"/></svg>`;
dance.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="lf1"><stop stop-color="#8a5c1c"/><stop offset=".6" stop-color="#dcb266"/><stop offset="1" stop-color="#c4924a"/></linearGradient><linearGradient id="lf2"><stop stop-color="#6e4612"/><stop offset="1" stop-color="#a87632"/></linearGradient><g id="half">${half}</g></defs></svg>`);
$('ul',dance).innerHTML=A.map(a=>`<li class="aw">${wreath}<div><b>${a[0]}</b><i>${B[a[2]].t}</i></div><small>${a[1]}</small></li>`).join('');
$('.pairs').innerHTML=Array.from({length:8},(_,k)=>`<div class="pair"><img src="img/couple${k}.webp" alt=""></div>`).join('');
const pairs=$$('.pair'),aws=$$('.aw');
/* where each couple stands in the picture, as an angle around the frame */
const at=[[771,131],[896,268],[904,455],[784,614],[565,613],[434,464],[450,268],[571,134]].map(([x,y])=>Math.atan2(y-374,x-672));
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
let W=0,H=0,k=1,cx=0,cy=0,spots=[],F=[],s=-1,raf=0,seen=true;
function size(){W=pin.clientWidth;H=pin.clientHeight;const ph=phone.matches||W<H*.95;dance.classList.toggle('sm',ph);
 const aw0=ph?Math.min(W/2-24,W>600?200:152,Math.max(128,(H*.46/3-26)/.645)):0,res=3*(aw0*.645+27)+56;k=ph?Math.min(W/728,(H-res)/762):Math.min(H/775,(W/2-205)/362);
 const free=ph?H-res-762*k:0;cx=W/2;cy=ph?12+free*.3+381*k:H/2;
 lady.style.width=1344*k+'px';lady.style.height=756*k+'px';lady.style.transform=`translate(${cx-672*k}px,${cy-374*k}px)`;
 pairs.forEach(p=>p.style.width=p.style.height=156*k+'px');
 /* wreath height is .645 of its width, plus a line of small print */
 if(ph){const w=aw0,h=w*.645+22,o=Math.max(w/2+8,W*.24),l=W/2-o,r=W/2+o,b=cy+381*k+14+free*.35,g=h+5;dance.style.setProperty('--aw',w+'px');spots=[[l,b],[r,b],[l,b+g],[r,b+g],[l,b+2*g],[r,b+2*g]]}
 else{const w=Math.min(272,W/2-362*k-20,((H-82)/3-30)/.645),h=w*.645+26,x=362*k+Math.min((W/2-362*k)/2,200),q=x-Math.min(30,W*.02),step=Math.max(h+4,Math.min(H*.31,h+60,(H-70-h)/2)),mid=Math.max(H*.52,62+step+h/2),y=n=>mid+n*step-h/2;dance.style.setProperty('--aw',w+'px');spots=[[cx-q,y(-1)],[cx+q,y(-1)],[cx-x,y(0)],[cx+x,y(0)],[cx-q,y(1)],[cx+q,y(1)]]}
 aws.forEach((a,i)=>a.style.transform=`translate(${spots[i][0]}px,${spots[i][1]}px) translateX(-50%)`);
 const n=ph?24:38;if(F.length!==n&&!calm.matches){seed=11;fall.innerHTML='';F=Array.from({length:n},(_,i)=>{const z=i<n*.12?1:i<n*.6?.45+rnd()*.3:.12+rnd()*.25,e=document.createElement('img');e.src=`img/feather${i%4}.webp`;e.alt='';
  if(z===1)e.style.filter='blur(5px)';else if(z<.25)e.style.filter='blur(1.2px)';e.style.zIndex=Math.round(z*10);fall.append(e);
  return{e,z,x:(i*.618+rnd()*.12)%1,d:z===1?.1+rnd()*.5:i%3?.03+rnd()*.27:.1+rnd()*.65,v:z===1?2:1.25+z*.6,r:rnd()*360,f:4+rnd()*4,p:rnd()*6.3,g:rnd()<.5?-1:1}})}
 F.forEach(f=>{f.h=(70+f.z*(f.z===1?430:330))*(ph?.62:1);f.e.style.height=f.h+'px'})}
function frame(now){raf=0;const goal=clamp(-show.getBoundingClientRect().top/H,0,3),t=calm.matches?0:now/1000;
 s=s<0||calm.matches||Math.abs(goal-s)>.9||open>=0?goal:s+(goal-s)*.14;if(Math.abs(goal-s)<.0004)s=goal;
 /* wall behind */
 stage.style.transform=s?`translateY(${-3.5*Math.min(s,1)}%) scale(${1+.09*Math.min(s,1)})`:'';
 if(open<0)copy.style.opacity=s?clamp(1-s*2.6):'';else copy.style.opacity='';
 hero.style.pointerEvents=s>.3?'none':'';hero.style.visibility=s>1.04?'hidden':'';
 const w=clamp((s-.1)/.9)*145;dance.style.visibility=w>0?'visible':'hidden';
 const m=w>=145?'none':`linear-gradient(#000 ${w-45}%,rgba(0,0,0,.55) ${w-20}%,transparent ${w}%)`;dance.style.webkitMaskImage=m;dance.style.maskImage=m;
 /* feathers */
 for(const f of F){const q=s-f.d,y=-f.h+q*f.v*H*1.2;if(s<=0||q<=0||y>H+f.h*.3){if(f.on!==0){f.e.style.visibility='hidden';f.on=0}continue}if(f.on!==1){f.e.style.visibility='visible';f.on=1}
  const a=q*f.f+f.p+t*.55,sw=Math.sin(a);f.e.style.transform=`translate3d(${f.x*W-f.h*.21+sw*(26+f.z*70)}px,${y+Math.cos(a*2)*(6+f.z*12)}px,0) rotate(${f.r+f.g*q*60+Math.cos(a)*32}deg) rotateY(${Math.sin(a*.8+f.p)*52}deg) rotateX(${Math.cos(a*.6)*30}deg)`}
 /* the waltz: round the frame one way, turning on the spot the other way, swelling in and out in threes */
 if(w>0)pairs.forEach((p,i)=>{const c=calm.matches?1:clamp((s-.62-(i*3%8)*.055)/.62),e=ease(c),fly=1-e,th=at[i]-t*.13-s*.7,beat=Math.sin(t*1.9+i*Math.PI),R=calm.matches?0:beat*8;
  const x=cx+Math.cos(th)*(276+R)*k+Math.sin(c*7+i)*W*.07*fly,y=cy+Math.sin(th)*(292+R)*k-fly*(cy+H*.45);
  p.style.opacity=clamp(c*5);p.style.transform=`translate3d(${x-78*k}px,${y-78*k}px,0)`;
  p.firstChild.style.transform=`rotate(${(t*46+Math.sin(t*3.8+i)*9+fly*200)%360}deg) scale(${1+(calm.matches?0:Math.sin(t*3.8+i*2)*.035)},${1-(calm.matches?0:Math.sin(t*3.8+i*2)*.035)})`});
 aws.forEach((a,i)=>{const c=calm.matches?1:smooth(clamp((s-1.2-i*.08)/.3));a.style.opacity=c;a.style.transform=`translate(${spots[i][0]}px,${spots[i][1]-(1-c)*46}px) translateX(-50%)`});
 /* keep running only while something is moving on screen */
 if(seen&&(s!==goal||s>0&&!calm.matches))raf=requestAnimationFrame(frame)}
const wake=()=>{if(!raf&&seen)raf=requestAnimationFrame(frame)};
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(show);
new ResizeObserver(()=>{size();wake()}).observe(pin);addEventListener('scroll',wake,{passive:true});size();wake()}

/* two painted scenes. Each eases towards the scroll position; nothing runs while it is off screen */
{const scene=(box,pane,goalOf,paint)=>{let on=false,id=0,cur=null;const pts=$$('.pt',pane).map(e=>[e,...e.dataset.p.split(',').map(Number)]);
 const step=()=>{id=0;const H=document.documentElement.clientHeight,goal=calm.matches?1:Math.max(0,Math.min(1,goalOf(box.getBoundingClientRect().top,H)));
  cur=cur===null||calm.matches||Math.abs(goal-cur)<.0004?goal:cur+(goal-cur)*.16;const t=cur,k=H/100,h=pane.offsetHeight/100;
  paint(t,(el,y,x='')=>{el.style.transform=`translate3d(0,${(y*k).toFixed(1)}px,0) ${x}`});
  pts.forEach(([el,x,y,rot,v])=>{el.style.transform=`translate3d(${((x+Math.sin(t*5+x)*3)*pane.offsetWidth/100).toFixed(1)}px,${((y-v*.6+v*1.2*t)*h).toFixed(1)}px,0) rotate(${(rot*t*3).toFixed(1)}deg)`});
  if(on&&cur!==goal)id=requestAnimationFrame(step)};
 const go=()=>{if(on&&!id)id=requestAnimationFrame(step)};
 new IntersectionObserver(e=>{on=e[0].isIntersecting;go()},{rootMargin:'20%'}).observe(box);addEventListener('scroll',go,{passive:true});addEventListener('resize',go);step()};
 const rb=$('.rb'),rp=$('.rp'),bow=$('.fbow'),lg=$('.flogo'),fc=$$('.fc'),out=(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return 1-(1-x)**3};
 scene(rb,$('.rp'),(top,H)=>(H*.8-top)/(rb.offsetHeight-rp.offsetHeight+H*.8),(t,set)=>{const up=Math.max(0,rp.getBoundingClientRect().top)/document.documentElement.clientHeight*100;rp.style.setProperty('--f',Math.min(16,up*.5).toFixed(1)+'%');set(bow,-62*(1-out(t,0,.9)));fc.forEach((el,i)=>set(el,-38*(1-out(t,0,.8+i*.1))));
  const e=out(t,.3,.8);set(lg,12*(1-e));lg.style.opacity=e.toFixed(3)});
 const fs=$('.fs'),ly=$$('[data-y]',fs);scene(fs,$('.fp'),(top,H)=>(H-top)/fs.offsetHeight,(t,set)=>ly.forEach(el=>set(el,el.dataset.y*(1-t)*(phone.matches?.4:.6))))}

/* bag */
const count=()=>Object.values(bag).reduce((a,b)=>a+b,0);
function draw(){$('i',bagBtn).textContent=count()||'';bagBtn.setAttribute('aria-label',`Bag, ${count()} books`);
 const ids=Object.keys(bag).filter(i=>bag[i]);
 $('.items').innerHTML=ids.map(i=>`<div class="it"><i style="background-image:url(img/cover${i}.webp)"></i><div><b>${B[i].t}</b>£${B[i].p*bag[i]}</div><div class="q"><button data-q="-1" data-i="${i}" aria-label="Remove one ${B[i].t}">−</button><span>${bag[i]}</span><button data-q="1" data-i="${i}" aria-label="Add one ${B[i].t}">+</button></div></div>`).join('')||'<p>Nothing here yet. Pick a book from the wall and it will show up here.</p>';
 $('.sum').innerHTML=ids.length?`<div><span>Subtotal</span><span>£${ids.reduce((s,i)=>s+B[i].p*bag[i],0)}</span></div><button class="cta">Check out</button><p role="status">${say||'Design concept: nothing here is for sale.'}</p>`:''}
/* on a phone the medallion steps aside while you read down, and returns when you scroll up or add a book */
{let y0=0;addEventListener('scroll',()=>{const y=scrollY,d=y-y0;if(Math.abs(d)<6)return;y0=y;bagBtn.classList.toggle('away',phone.matches&&d>0&&y>innerHeight*.5)},{passive:true})}
async function add(i,from){bagBtn.classList.remove('away');bag[i]=(bag[i]||0)+1;say='';
 if(!calm.matches){const r=from.getBoundingClientRect(),h=Math.min(r.height,300),w=h*.677,b=bagBtn.getBoundingClientRect(),x=r.left+r.width/2-w/2,y=r.top+r.height/2-h/2,ex=b.left+b.width/2-w/2,ey=b.top+b.height/2-h/2;
  const f=document.createElement('div');f.className='fly';f.style.cssText=`width:${w}px;height:${h}px`;f.innerHTML=`<div style="background:url(img/cover${i}.webp) 0 0/100% 100%"></div>`;document.body.append(f);
  f.animate([{transform:`translateX(${x}px)`},{transform:`translateX(${ex}px)`}],{duration:760,easing:'cubic-bezier(.45,0,.35,1)',fill:'forwards'});
  await f.firstChild.animate([{transform:`translateY(${y}px)`,offset:0},{transform:`translateY(${y-26}px) rotate(-3deg)`,offset:.22,easing:'cubic-bezier(.5,0,.7,.6)'},{transform:`translateY(${ey}px) scale(.07) rotate(10deg)`,offset:1}],{duration:760,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{});f.remove();
  bagBtn.animate([{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'})}
 draw()}

/* three leaves hinged to each other, each showing its third of the page */
function unfold(){flat();if(calm.matches)return;
 const paper=$('.paper',dlg),H=paper.offsetHeight,h=H/3;
 const leaf=k=>{const l=document.createElement('div'),f=document.createElement('div'),c=paper.cloneNode(true);l.className='leaf';l.inert=true;l.style.cssText=`height:${h+.5}px;top:${k?h:0}px`;c.style.cssText=`height:${H}px;top:${-k*h}px`;f.append(c);l.append(f,document.createElement('b'));return l};
 const [a,b,c]=[0,1,2].map(leaf);b.append(c);a.append(b);paper.style.opacity=0;dlg.append(a);
 const o={duration:900,easing:'cubic-bezier(.3,.1,.2,1)',fill:'both'};
 a.animate([{transform:`translateY(${h}px) rotateX(8deg) scale(.94)`},{transform:'none'}],o);
 b.animate([{transform:'rotateX(176deg)'},{transform:'rotateX(0deg)'}],{...o,duration:720});
 c.animate([{transform:'rotateX(-174deg)'},{transform:'rotateX(0deg)'}],{...o,duration:760,delay:140}).finished.then(flat,()=>{})}
function flat(){dlg.querySelectorAll('.leaf').forEach(l=>l.remove());$('.paper',dlg).style.opacity=''}

/* events */
hits.forEach((h,i)=>{h.onclick=()=>enter(i);h.onpointerenter=e=>{if(e.pointerType==='mouse'&&open<0&&!phone.matches){hot=i;glow()}};h.onpointerleave=e=>{if(e.pointerType==='mouse'&&!phone.matches){hot=-1;glow()}};h.onfocus=()=>{if(h.matches(':focus-visible')){hot=i;glow()}};h.onblur=()=>{if(!phone.matches){hot=-1;glow()}}});
stage.addEventListener('scroll',()=>{if(!phone.matches||open>=0||busy)return;const x=stage.scrollLeft+hero.clientWidth/2-L,n=Math.max(0,Math.min(4,Math.round((x/u-164.4)/277.6)));if(n!==hot){hot=n;glow()}},{passive:true});
$('.back').onclick=leave;$('.prev').onclick=()=>step(-1);$('.next').onclick=()=>step(1);
$('.panel .cta').onclick=()=>{const r=cam.getBoundingClientRect(),S=r.width/(1440*u),i=open;add(i,{getBoundingClientRect:()=>({left:r.left+(C(i)-78)*u*S,top:r.top+387*u*S,width:156*u*S,height:240*u*S})})};

$('.grid').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.contains('plus')?add(b.dataset.i,b):enter(+b.dataset.i)};
bagBtn.onclick=()=>{draw();dlg.showModal();unfold()};$('.x').onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)return dlg.close();const q=e.target.closest('[data-q]');if(q){const i=q.dataset.i,k=q.dataset.q;bag[i]=Math.max(0,bag[i]+ +k);if(!bag[i])delete bag[i];draw();($(`[data-i="${i}"][data-q="${k}"]`,dlg)||$('.x')).focus()}else if(e.target.closest('.sum .cta')){say='This is a design concept, so nothing is for sale and checkout stops here.';draw()}};
addEventListener('keydown',e=>{if(open<0||dlg.open)return;if(e.key==='Escape')leave();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
const ro=new ResizeObserver(layout);ro.observe(hero);
phone.onchange=()=>{hot=phone.matches?0:-1;stage.scrollLeft=0;layout();glow()};

/* lamps come on one at a time, with a flicker */
async function boot(s){if(s&&s.bag){bag=s.bag;order=s.order||order}list();draw();layout();if(phone.matches)hot=0;
 const im=new Image();im.src='img/lit.webp';await Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,8000))]);
 if(s&&s.bag||calm.matches){lit=[1,1,1,1,1];return glow()}
 await wait(250);
 B.forEach(async(_,i)=>{await wait(i*190);const l=lamps[i];l.style.transitionDuration='.05s';lit[i]=.7;glow();await wait(70);lit[i]=.12;glow();await wait(90);l.style.transitionDuration='';lit[i]=1;glow()})}
const h=window.claude&&window.claude.hot;
if(h&&h.snapshot)h.snapshot(()=>({bag,order}));
h&&h.ready?h.ready(boot):boot(h&&h.data);
}
