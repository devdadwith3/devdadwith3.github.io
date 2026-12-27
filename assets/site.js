// Oynanabilir sahneler. Her sahne data-s ile seçilir; metinler data-m içindeki JSON'dan gelir.
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,R=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sec=a=>a[Math.random()*a.length|0];
const el=(t,c,k)=>{const e=document.createElement(t);if(c)e.className=c;if(k)k.append(e);return e},res=(n,c,k)=>{const e=el('img',c,k);e.src=`/assets/oyun/${n}.webp`;e.alt='';e.draggable=false;return e};
const sars=s=>{if(calm)return;s.classList.remove('sars');void s.offsetWidth;s.classList.add('sars')};
// ekranda görünen sahnenin karesi döner, ötekiler durur
const izle=(s,f)=>{let on=false,son=0,id=0;const k=t=>{if(!on)return;const dt=Math.min(.05,(t-son)/1000);son=t;if(!s.classList.contains('ortu'))f(dt,t/1000);id=requestAnimationFrame(k)};
 new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!on){on=true;son=performance.now();id=requestAnimationFrame(k)}else if(!v){on=false;cancelAnimationFrame(id)}},{threshold:.12}).observe(s)};
const tuval=(s,c,oran=1)=>{const cv=el('canvas',c,s),g=cv.getContext('2d'),o={cv,g,w:0,h:0,olc:null};const b=()=>{const r=s.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.6)*oran;o.w=r.width;o.h=r.height;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);g.setTransform(d,0,0,d,0,0);o.olc&&o.olc()};new ResizeObserver(b).observe(s);b();return o};
const kapla=(g,i,w,h)=>{const k=Math.max(w/i.naturalWidth,h/i.naturalHeight),a=i.naturalWidth*k,b=i.naturalHeight*k;g.drawImage(i,(w-a)/2,(h-b)/2,a,b)};
const hazir=i=>i.complete&&i.naturalWidth?Promise.resolve():new Promise(r=>{i.addEventListener('load',r,{once:true})});
const yer=(s,e)=>{const r=s.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const yaz=(s,t)=>{let y=s.querySelector('.yz');if(!y)y=el('div','yz',s);y.textContent=t;y.style.fontSize=t.length>9&&!t.includes(' ')?`min(${105/t.length}vw,150px)`:'';y.classList.remove('on');void y.offsetWidth;y.classList.add('on')};
// telefonda: hızlı dikey kaydırma sayfayı kaydırır; yana çekme ya da kısa basılı tutma nesneyi tutar
const kaydir=(e,tuttu,birak)=>{let b=null;e.addEventListener('touchstart',v=>{const t=v.touches[0];b={x:t.clientX,y:t.clientY,t:performance.now(),k:null}},{passive:true});
 e.addEventListener('touchmove',v=>{if(!b)return;if(b.k==null){const t=v.touches[0],dx=Math.abs(t.clientX-b.x),dy=Math.abs(t.clientY-b.y);b.k=tuttu()&&(dx>dy||performance.now()-b.t>170);if(!b.k)birak()}if(b.k&&v.cancelable)v.preventDefault()},{passive:false})};
// parçacıklar
const efekt=s=>{const T=tuval(s,'fx'),P=[];const o={T,P,ek:null,
 at(x,y,n,renk,{v=300,g=600,r=[3,8],o:om=[.5,1.1],yon=null,sek='o'}={}){if(calm)n=Math.min(n,10);for(let i=0;i<n&&P.length<420;i++){const a=yon==null?R(0,6.28):yon+R(-.6,.6),h=R(.25,1)*v;P.push({x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h,g,r:R(...r),c:sec(renk),t:0,o:R(...om),s:sek,a:R(0,6),va:R(-9,9)})}},
 konfeti(){for(const x of[.15,.85])o.at(T.w*x,T.h*.75,70,['#ffd21e','#ff4b5c','#2fd38a','#4fb7ff','#fff'],{v:950,g:900,r:[5,11],o:[1.2,2.4],yon:x<.5?-1.05:-2.1,sek:'k'})},
 kare(dt){const g=T.g;g.clearRect(0,0,T.w,T.h);for(let i=P.length;i--;){const p=P[i];p.t+=dt;if(p.t>p.o){P.splice(i,1);continue}p.vy+=p.g*dt;p.vx*=1-1.2*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;const k=1-p.t/p.o;g.globalAlpha=Math.min(1,k*2);g.fillStyle=p.c;
  if(p.s==='k'){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,Math.cos(p.a*1.7));g.fillRect(-p.r,-p.r*.6,p.r*2,p.r*1.2);g.restore()}else if(p.s==='y'){const q=p.r*(.4+k);g.save();g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();for(let j=0;j<8;j++){const m=j%2?q*.32:q;g.lineTo(Math.cos(j*.785)*m,Math.sin(j*.785)*m)}g.fill();g.restore()}else{g.beginPath();g.arc(p.x,p.y,p.r*(p.s==='d'?2-k:k),0,7);g.fill()}}
  g.globalAlpha=1;o.ek&&o.ek(g,dt)}};return o};

const SAHNE={
pk(s,M){const F=efekt(s),bar=s.querySelector('.bar'),u=bar.querySelector('u'),sk=bar.querySelector('span'),oy=s.querySelector('.oy'),top=s.querySelector('.top0'),kale=s.querySelector('.kale'),bg=s.querySelector('.bg'),K=['pk-zeus','pk-kaos','pk-anka'];let t=0,x=.5,mesgul=false,gol=0,ki=0;K.forEach(k=>{new Image().src=`/assets/oyun/${k}.webp`});
 izle(s,dt=>{if(!mesgul){t+=dt*(1.7+Math.min(1.6,gol*.18));x=.5+.5*Math.sin(t);u.style.left=x*100+'%'}F.kare(dt)});
 const vur=()=>{if(mesgul)return;mesgul=true;const d=Math.abs(x-.5),tam=d<.065,iyi=d<.17;bg.classList.add('hiz');
  oy.animate([{transform:'translateX(-50%)'},{transform:'translateX(-56%) rotate(-7deg)',offset:.35},{transform:'translateX(-44%) rotate(6deg) scale(1.04)',offset:.6},{transform:'translateX(-50%)'}],{duration:calm?1:420,easing:'ease-out'});
  setTimeout(()=>{const a=top.getBoundingClientRect(),b=kale.getBoundingClientRect(),r=s.getBoundingClientRect(),hx=b.left+b.width*R(.3,.72),hy=iyi?b.top+b.height*R(.28,.6):b.top-b.height*R(.5,.9),dx=hx-a.left-a.width/2,dy=hy-a.top-a.height/2,bx=a.left-r.left+a.width/2,by=a.top-r.top+a.height/2;
   if(tam)F.at(bx,by,46,['#fff','#9ff3ff','#ffd21e'],{v:700,g:0,sek:'y',r:[6,18]});sars(s);
   const n=top.animate([{transform:'none'},{transform:`translate(${dx*.5}px,${dy*.62-60}px) scale(.8) rotate(400deg)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.42) rotate(900deg)`}],{duration:calm?1:tam?330:520,easing:'cubic-bezier(.2,.5,.5,1)',fill:'forwards'});
   const iz=setInterval(()=>{const q=top.getBoundingClientRect();F.at(q.left-r.left+q.width/2,q.top-r.top+q.height/2,tam?7:3,tam?['#fff','#7fe9ff','#ffd21e']:['#ffffffaa'],{v:60,g:0,r:[4,q.width*.3],o:[.2,.5]})},16);
   n.onfinish=()=>{clearInterval(iz);if(iyi){gol++;sk.textContent=M.gol.replace('#',gol);yaz(s,tam?M.isik:M.g);F.konfeti();kale.animate([{transform:'none'},{transform:'scale(1.07,.95)'},{transform:'none'}],{duration:260});sars(s)}else yaz(s,M.dis);
    setTimeout(()=>{n.cancel();bg.classList.remove('hiz');if(iyi){ki=(ki+1)%3;oy.src=`/assets/oyun/${K[ki]}.webp`;oy.animate([{transform:'translateX(-160%)',opacity:0},{transform:'translateX(-50%)',opacity:1}],{duration:calm?1:260,easing:'ease-out'})}mesgul=false},1150)}},calm?0:170)};
 bar.addEventListener('click',vur);s.querySelector('.hit').addEventListener('click',vur)},

mk(s,M){const F=efekt(s),dev=s.querySelector('.dev'),B=[...s.querySelectorAll('.cip button')],G={zeus:['#9fe6ff',['#fff','#9fe6ff','#ffd21e']],anka:['#ff9a2e',['#fff2a8','#ffb01e','#ff5a1e','#e0261a']],kaos:['#ff4fd8',['#ff4fd8','#8a2be2','#fff','#2a0a3a']],titan:['#ffd76a',['#ffe08a','#d99a2e','#fff']],golem:['#6ff0ff',['#9a9a9a','#6b6b6b','#6ff0ff']],kraken:['#3fe0c0',['#3fe0c0','#1a8fb0','#d6fff4']]};let kim='zeus',S=[],D=[],yag=[],oto=1.6,dok=false;
 for(let i=0;i<70;i++)yag.push([Math.random(),Math.random(),R(.6,1.4)]);
 const yol=(x0,y0,x1,y1,k)=>{const L=[[x0,y0]],n=14;for(let i=1;i<n;i++){const q=i/n;L.push([x0+(x1-x0)*q+R(-k,k),y0+(y1-y0)*q+R(-k,k)*.3])}L.push([x1,y1]);return L};
 const simsek=(x,y)=>{const ana=yol(x+R(-160,160),-20,x,y,44),dal=[];for(let i=3;i<12;i+=2){const[a,b]=ana[i];dal.push(yol(a,b,a+R(-190,190),b+R(60,190),24))}S.push({ana,dal,t:0})};
 const parla=()=>{s.classList.add('sim');setTimeout(()=>s.classList.remove('sim'),calm?0:130)};
 const guc=(x,y)=>{const[,r]=G[kim];if(kim==='zeus'){simsek(x,y);parla();F.at(x,y,50,r,{v:560,g:500,sek:'y',r:[5,16]})}
  else if(kim==='anka'){for(let i=0;i<5;i++)setTimeout(()=>F.at(x+R(-30,30),y,26,r,{v:420,g:-520,r:[8,26],o:[.4,1]}),i*50)}
  else if(kim==='kaos'){D.push({x,y,t:0,c:'#ff4fd8',s:1});for(let i=0;i<60;i++){const a=R(0,6.28),d=R(120,300);F.P.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:-Math.cos(a)*d*2+Math.sin(a)*260,vy:-Math.sin(a)*d*2-Math.cos(a)*260,g:0,r:R(4,13),c:sec(r),t:0,o:.6,s:'k',a:0,va:9})}}
  else if(kim==='kraken'){D.push({x,y,t:0,c:'#3fe0c0'});F.at(x,y,80,r,{v:640,g:1100,yon:-1.57,r:[5,16]})}
  else{for(let i=0;i<3;i++)D.push({x,y,t:-i*.1,c:G[kim][0]});F.at(x,y,44,r,{v:620,g:1300,yon:-1.57,sek:'k',r:[8,24]})}
  sars(s)};
 F.ek=(g,dt)=>{g.strokeStyle='#bcd4ff55';g.lineWidth=1.4;g.beginPath();for(const p of yag){p[1]+=dt*1.6*p[2];if(p[1]>1){p[1]=0;p[0]=Math.random()}const x=p[0]*F.T.w,y=p[1]*F.T.h;g.moveTo(x,y);g.lineTo(x-5,y+22*p[2])}g.stroke();
  for(let i=S.length;i--;){const q=S[i];q.t+=dt;if(q.t>.34){S.splice(i,1);continue}const a=1-q.t/.34;g.globalAlpha=a;g.lineJoin='round';const c=(L,w,r)=>{g.strokeStyle=r;g.lineWidth=w;g.beginPath();L.forEach(p=>g.lineTo(...p));g.stroke()};c(q.ana,22,'#6fd0ff44');q.dal.forEach(L=>c(L,3,'#bfeeff'));c(q.ana,8,'#aee8ff');c(q.ana,3.5,'#fff');g.globalAlpha=1}
  for(let i=D.length;i--;){const q=D[i];q.t+=dt;if(q.t<0)continue;if(q.t>.7){D.splice(i,1);continue}const k=q.t/.7;g.globalAlpha=1-k;g.strokeStyle=q.c;g.lineWidth=16*(1-k)+2;g.beginPath();g.ellipse(q.x,q.y,k*330,k*(q.s?330:110),0,0,7);g.stroke();g.globalAlpha=1}};
 izle(s,dt=>{F.kare(dt);if((oto-=dt)<0&&!calm){oto=dok?R(5,9):R(1.8,3);if(kim==='zeus'){simsek(F.T.w*R(.1,.9),F.T.h*R(.2,.45));parla()}}});
 s.querySelector('.hit').addEventListener('click',e=>{dok=true;guc(...yer(s,e))});
 B.forEach(b=>b.addEventListener('click',()=>{kim=b.dataset.k;B.forEach(q=>q.setAttribute('aria-pressed',q===b));dev.src=`/assets/oyun/mk-${kim}.webp`;s.style.setProperty('--p',G[kim][0]);dev.animate([{transform:'translateX(-50%) translateY(60px) scale(.94)',opacity:0},{transform:'translateX(-50%)',opacity:1}],{duration:calm?1:300,easing:'cubic-bezier(.2,1.5,.4,1)'});guc(F.T.w*(innerWidth>860?.56:.5),F.T.h*.62)}))},

bb(s,M){const F=efekt(s),A=s.querySelector('.adm'),u=s.querySelector('.can u'),P=['gut','stag','stag2','fly'];['roar','lie',...P].forEach(n=>{new Image().src=`/assets/oyun/bb-${n}.webp`});let can=100,z=0,yat=false,son='';const poz=n=>A.src=`/assets/oyun/bb-${n}.webp`;
 izle(s,dt=>F.kare(dt));
 s.querySelector('.hit').addEventListener('click',e=>{if(yat)return;const[x,y]=yer(s,e),r=A.getBoundingClientRect(),q=s.getBoundingClientRect();if(Math.abs(x-(r.left-q.left+r.width/2))>r.width*.36||y<r.top-q.top){F.at(x,y,8,['#ffffffaa'],{v:160});return}
  clearTimeout(z);const sol=x<r.left-q.left+r.width/2;can=Math.max(0,can-R(9,14));u.style.width=can+'%';let n;do n=sec(P);while(n===son);son=n;poz(n);A.style.setProperty('--vx',(sol?34:-34)+'px');A.style.setProperty('--vr',(sol?7:-7)+'deg');A.classList.remove('nef','vur');void A.offsetWidth;A.classList.add('vur');
  F.at(x,y,22,['#ffd21e','#fff','#ff7a1e'],{v:620,g:300,sek:'y',r:[6,20],o:[.25,.6]});sars(s);const w=el('div','pow',s);w.textContent=sec(M.v);w.style.cssText=`left:${cl(x,70,q.width-70)}px;top:${y-20}px;--r:${R(-14,14)}deg`;setTimeout(()=>w.remove(),700);
  if(can<=0){yat=true;poz('lie');A.classList.remove('vur');yaz(s,'K.O.!');F.at(r.left-q.left+r.width/2,r.bottom-q.top-40,50,['#cfc4b8aa','#a89c90aa'],{v:420,g:-40,sek:'d',r:[10,26]});F.konfeti();sars(s);setTimeout(()=>{poz('roar');can=100;u.style.width='100%';sars(s);yaz(s,M.geri);z=setTimeout(()=>{poz('idle');A.classList.add('nef')},1200);yat=false},2300)}
  else z=setTimeout(()=>{poz('idle');A.classList.remove('vur');A.classList.add('nef')},420)})},

async sc(s,M){const F=efekt(s),gri=s.querySelector('.gri img'),T=tuval(s,'kat',.75),h=s.querySelector('.hit'),Y=[...s.querySelectorAll('.yr')],say=s.querySelector('.sayi');T.cv.style.zIndex=1;let x=-1,y=0,hx=0,hy=0,dok=0,n=0,sayac=0;
 const ciz=()=>{if(!gri.complete)return;T.g.globalCompositeOperation='source-over';T.g.globalAlpha=1;kapla(T.g,gri,T.w,T.h)};T.olc=ciz;await hazir(gri);ciz();s.querySelector('.gri').style.visibility='hidden';
 const isik=(px,py)=>{const r=Math.max(110,Math.min(T.w,T.h)*.24),g=T.g,a=g.createRadialGradient(px,py,r*.25,px,py,r);a.addColorStop(0,'#000');a.addColorStop(1,'#0000');g.globalCompositeOperation='destination-out';g.globalAlpha=1;g.fillStyle=a;g.fillRect(px-r,py-r,r*2,r*2);g.globalCompositeOperation='source-over';
  for(const q of Y)if(!q.classList.contains('ac')&&Math.hypot(q.offsetLeft-px,q.offsetTop-q.offsetHeight*.5-py)<r*.62){q.classList.add('ac');q.nextElementSibling.classList.add('ac');n++;say.textContent=M.s.replace('#',n);F.at(q.offsetLeft,q.offsetTop-q.offsetHeight*.5,34,['#ffe9a0','#fff','#ffb63e'],{v:330,g:-120,sek:'y',r:[5,15]});if(n===5){yaz(s,M.b);F.konfeti()}}};
 const git=e=>{[hx,hy]=yer(s,e);dok=2.5};h.addEventListener('pointermove',git);h.addEventListener('pointerdown',git);
 F.ek=g=>{if(x<0)return;const r=130,a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,'#ffe9a0cc');a.addColorStop(.2,'#ffc94a55');a.addColorStop(1,'#ffc94a00');g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2)};
 izle(s,(dt,t)=>{dok-=dt;if(dok<0){hx=T.w*(.5+.42*Math.sin(t*.55));hy=T.h*(.56+.2*Math.sin(t*.93))}if(x<0){x=hx;y=hy}const k=1-Math.pow(.0009,dt);x+=(hx-x)*k;y+=(hy-y)*k;isik(x,y);if(++sayac%4===0&&n<5){T.g.globalAlpha=.03;kapla(T.g,gri,T.w,T.h);T.g.globalAlpha=1}if(Math.random()<.35)F.at(x+R(-40,40),y+R(-40,40),1,['#ffe9a0','#fff'],{v:30,g:-60,r:[1.5,4],o:[.6,1.6]});F.kare(dt)})},

mp(s,M){const F=efekt(s),B=[...s.querySelectorAll('.kapilar button')],D=[...s.querySelectorAll('.dun')];let z=2;izle(s,dt=>F.kare(dt));
 B.forEach((b,i)=>b.addEventListener('click',()=>{const r=b.getBoundingClientRect(),q=s.getBoundingClientRect(),x=r.left-q.left+r.width/2,y=r.top-q.top+r.height/2,ac=b.getAttribute('aria-pressed')==='true',d=D[i];B.forEach(k=>k.setAttribute('aria-pressed',false));
  if(ac){D.forEach(k=>k.classList.remove('ac'));s.classList.remove('ici','oynadi');setTimeout(()=>s.classList.remove('oynadi'),520);return}setTimeout(()=>s.classList.add('ici'),calm?0:260);s.classList.add('oynadi');b.setAttribute('aria-pressed',true);if(!d.src)d.src=d.dataset.src;d.classList.remove('ac');d.style.transition='none';d.style.setProperty('--x',x+'px');d.style.setProperty('--y',y+'px');d.style.zIndex=Math.min(z++,900)%2+1;hazir(d).then(()=>{D.forEach(k=>k.style.zIndex=k===d?2:1);void d.offsetWidth;d.style.transition='';d.classList.add('ac');yaz(s,M.d[i]);F.at(x,y,40,['#ffd21e','#ff8fb3','#7fe0ff','#fff'],{v:560,g:500,sek:'k',r:[5,11]});setTimeout(()=>D.forEach(k=>k!==d&&k.classList.remove('ac')),950)})}))},

async fb(s,M){const F=efekt(s),kir=s.querySelector('.kir img'),T=tuval(s,'kat',1),kap=s.querySelector('.kap'),fir=s.querySelector('.firca'),tk=s.querySelector('.teklif b'),alt=s.querySelector('.teklif small'),ip=s.querySelector('.ip');T.cv.style.zIndex=1;let ka=new Set(),N=0,bit=false,son=null,para=12,hed=12,oto=0,dok=false;const HC=11;
 const kon=()=>{const dar=T.w/T.h<.75,i=kir;const k=Math.max(T.w/i.naturalWidth,T.h/i.naturalHeight),ox=(T.w-i.naturalWidth*k)/2,oy=(T.h-i.naturalHeight*k)/2,W=i.naturalWidth*k,H=i.naturalHeight*k,q=dar?[.08,.40,.92,.80]:[.365,.39,.62,.80];const a=ox+W*q[0],b=oy+H*q[1],c=ox+W*q[2],d=oy+H*q[3];kap.style.cssText=`left:${a}px;top:${b}px;width:${c-a}px;height:${d-b}px`;kap._=[a,b,c-a,d-b];fir.style.left=a+(c-a)*.8+'px';fir.style.top=b+(d-b)*.3+'px'};
 const ciz=()=>{if(!kir.complete)return;T.g.globalCompositeOperation='source-over';kapla(T.g,kir,T.w,T.h);T.g.globalCompositeOperation='destination-out';ka=new Set();kon();if(bit)T.g.clearRect(0,0,T.w,T.h)};T.olc=ciz;await hazir(kir);ciz();s.querySelector('.kir').style.visibility='hidden';
 for(let i=0;i<HC*HC;i++){const x=(i%HC+.5)/HC*2-1,y=((i/HC|0)+.5)/HC*2-1;if(x*x+y*y<.62)N++}
 const ov=(x,y)=>{if(bit)return;const[a,b,w,h]=kap._,r=w*.13,g=T.g;const p=son||[x,y],d=Math.hypot(x-p[0],y-p[1]),n=Math.max(1,d/(r*.4)|0);for(let i=1;i<=n;i++){const px=p[0]+(x-p[0])*i/n,py=p[1]+(y-p[1])*i/n,q=g.createRadialGradient(px,py,r*.45,px,py,r);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill();
   for(let j=0;j<HC*HC;j++){const u=(j%HC+.5)/HC*2-1,v=((j/HC|0)+.5)/HC*2-1;if(u*u+v*v<.62&&Math.hypot(a+w*(u+1)/2-px,b+h*(v+1)/2-py)<r*.8)ka.add(j)}}
  son=[x,y];if(d>3)F.at(x,y,3,['#8a5a2a','#6b4218','#b98448'],{v:260,g:900,r:[2,7]});const o=ka.size/N;hed=12+4800*Math.pow(o,1.7);if(o>.86){bit=true;hed=4820;T.cv.animate([{opacity:1},{opacity:0}],{duration:500,fill:'forwards'});yaz(s,M.s);alt.textContent=M.n;ip.textContent=M.t;s.classList.remove('oynadi');setTimeout(()=>s.classList.remove('oynadi'),600);F.konfeti();F.at(a+w/2,b+h/2,70,['#fff','#ffe9a0','#7cf0a4'],{v:640,g:0,sek:'y',r:[6,22]});sars(s)}};
 const kn=e=>{const q=yer(s,e);fir.style.left=q[0]+'px';fir.style.top=q[1]+'px';return q};
 let ov1=false;kaydir(kap,()=>!bit,()=>{ov1=false;son=null});kap.addEventListener('pointercancel',()=>{ov1=false;son=null});kap.addEventListener('click',()=>{if(bit){bit=false;T.cv.getAnimations().forEach(a=>a.cancel());ciz();para=hed=12;ip.textContent=M.i;alt.textContent=M.a}});
 kap.addEventListener('pointerdown',e=>{dok=true;ov1=true;son=null;kap.setPointerCapture(e.pointerId);const q=kn(e);if(e.pointerType==='mouse')ov(...q)});
 kap.addEventListener('pointermove',e=>{dok=true;const q=kn(e);if(e.pointerType==='mouse'||ov1)ov(...q)});kap.addEventListener('pointerleave',()=>son=null);
 izle(s,(dt,t)=>{para+=(hed-para)*Math.min(1,dt*7);tk.textContent='$'+Math.round(para).toLocaleString('en-US');if(!dok&&!calm){const[a,b,w,h]=kap._,x=a+w*(.62+.16*Math.sin(t*5)),y=b+h*(.42+.1*Math.sin(t*1.3));fir.style.left=x+'px';fir.style.top=y+'px';if(ka.size/N<.2)ov(x,y)}if(bit&&Math.random()<.2){const[a,b,w,h]=kap._;F.at(a+w*R(.2,.8),b+h*R(.15,.8),1,['#fff','#ffe9a0'],{v:10,g:0,sek:'y',r:[8,20],o:[.4,.8]})}F.kare(dt)})},

mg(s,M){const F=efekt(s),I=[...s.querySelectorAll('.st')],r=s.querySelector('input'),o=s.querySelector('output'),C=tuval(s,'camur',.6);let lv=0,ilk=true;
 const L=[];for(let i=0;i<13;i++){const kn=Math.random()<.5;L.push([R(0,1),kn?R(0,.2):R(.55,1),R(26,92)])}
 C.olc=()=>{const g=C.g;g.clearRect(0,0,C.w,C.h);for(const[x,y,q]of L){const X=x*C.w,Y=y*C.h,h=n=>Math.abs(Math.sin(n*91.7+x*57+y*31)),yuv=(a,b,r)=>{g.beginPath();g.arc(a,b,r,0,7);g.fill()};g.fillStyle='#5b3a1b';yuv(X,Y,q*.62);for(let i=0;i<11;i++){const a=i*.571+h(i)*.4,d=q*(.5+h(i+20)*.35);yuv(X+Math.cos(a)*d,Y+Math.sin(a)*d,q*(.16+h(i+40)*.2))}for(let i=0;i<8;i++){const a=i*.8+x*9,d=q*(1.05+h(i+60)*.7);yuv(X+Math.cos(a)*d,Y+Math.sin(a)*d,q*(.03+h(i+80)*.1))}
  g.fillStyle='#4a2d13';g.beginPath();g.ellipse(X+q*.1,Y+q*.22,q*.42,q*.26,0,0,7);g.fill();g.fillStyle='#a5794a';g.beginPath();g.ellipse(X-q*.24,Y-q*.3,q*.2,q*.09,-.6,0,7);g.fill()}};C.olc();
 const kur=()=>{const v=+r.value,n=Math.min(3,Math.floor(v/25.01));C.cv.style.opacity=cl(1-v/26,0,1);o.textContent=M.k[n];if(n!==lv||ilk){I.forEach((q,i)=>{q.classList.toggle('eski',!ilk&&i===lv);q.classList.toggle('ac',i===n)});if(!ilk&&n>lv){F.at(F.T.w*(innerWidth>860?.58:.48),F.T.h*.5,50,['#fff','#cfe9c0','#2f6fe0','#ffd21e'],{v:680,g:700,sek:'k',r:[4,11]});if(n===3){F.konfeti();yaz(s,M.z)}}lv=n;ilk=false}};
 r.addEventListener('input',kur);kur();izle(s,dt=>F.kare(dt))},

lb(s,M){const T=tuval(s,'kat'),g=T.g,F=efekt(s),sira=s.querySelector('.sira img'),say=s.querySelector('.sira b'),B={};T.cv.style.zIndex=3;
 const TUR=[['deri',5],['valiz',3],['sandik',7],['cok',4],['paket',0],['kasa',10],['vazo',2]];for(const n of[...TUR.map(t=>t[0]),'gri0','gri1','gri2','gri3']){const i=new Image();i.src=`/assets/oyun/lb-${n}.webp`;B[n]=i}
 let U,px,py,kol,aci=0,hiz=0,K=[],D=[],raf=[],sn,puan=0,yik=0,eg=null;
 const yeni=()=>{const t=sec(TUR);sn={n:t[0],w:t[1]||sec([2,4,7])};sira.src=B[sn.n].src};
 const rafKur=()=>{raf=[];const e=T.w>860?[.36,1]:[0,1];for(let r=0;r<2;r++){let x=T.w*e[0]+10;const y=T.h*(T.w>860?.24:.19)+r*T.h*.15;while(x<T.w*e[1]-U){const n='gri'+(Math.random()*4|0),w=U*R(.42,.72);raf.push({n,x:x+w/2,y,w,h:w*B[n].naturalHeight/B[n].naturalWidth||w*1.7,a:0,vx:0,vy:0,va:0});x+=w+R(1,10)}}};
 T.olc=()=>{const m=T.w<=860;U=Math.min(T.w*(m?.17:.085),T.h*.13);px=T.w*(m?.5:.7);py=T.h*(m?.57:.64);kol=m?T.w*.43:Math.min(T.w*.235,430);rafKur()};
 Promise.all(Object.values(B).map(hazir)).then(()=>T.olc());T.olc();yeni();
 const birak=x=>{if(yik)return;const d=cl((x-px)/kol,-.95,.95),yv=Math.sign(d||1)*Math.max(.24,Math.abs(d)),q=Math.round(yv*4)/4||.25,alt=K.filter(k=>k.q===q),y=alt.reduce((a,k)=>a+k.h,0),i=B[sn.n],h=U*(sn.n==='kasa'||sn.n==='sandik'||sn.n==='deri'?1:.86);K.push({n:sn.n,w:sn.w,q,h:h*.9,H:h,W:h*i.naturalWidth/i.naturalHeight,y,d:T.h*.75});yeni()};
 const devir=()=>{yik=.01;const c=Math.cos(aci),n=Math.sin(aci);for(const k of K){const X=k.q*kol,Y=-k.y-k.H/2-10;D.push({n:k.n,x:px+X*c-Y*n,y:py+X*n+Y*c,w:k.W,h:k.H,a:aci,vx:R(-160,160)+Math.sign(aci)*180,vy:R(-420,-80),va:R(-4,4)})}K=[];for(const r of raf)D.push({...r,y:r.y-r.h/2,vx:R(-90,90),vy:R(-160,40),va:R(-3,3),b:R(0,.7)});raf=[];yaz(s,M.d);sars(s);puan=0};
 const im=(n,w,h)=>{const i=B[n];if(i.naturalWidth)g.drawImage(i,-w/2,-h/2,w,h)};
 const h=s.querySelector('.hit');h.addEventListener('pointermove',e=>eg=e.pointerType==='mouse'?yer(s,e)[0]:null);h.addEventListener('pointerleave',()=>eg=null);h.addEventListener('click',e=>birak(yer(s,e)[0]));
 izle(s,(dt,t)=>{g.clearRect(0,0,T.w,T.h);const m=T.w<=860,tork=K.reduce((a,k)=>a+(k.d<4?k.w*k.q:0),0),he=cl(tork*.045,-.62,.62);
  if(!yik){hiz+=(he-aci)*34*dt;hiz*=Math.pow(.02,dt);aci+=hiz*dt;if(Math.abs(aci)>.4)devir()}else{yik+=dt;aci+=(Math.sign(aci||1)*1.15-aci)*dt*3;if(yik>2.7){yik=0;aci=hiz=0;D=[];rafKur();say.textContent=M.s.replace('#',0)}}
  for(const r of[0,1]){const y=T.h*(m?.19:.24)+r*T.h*.15;g.fillStyle='#7a3a22';g.fillRect(m?0:T.w*.36,y,T.w,12);g.fillStyle='#4e2212';g.fillRect(m?0:T.w*.36,y+12,T.w,5)}
  for(const r of raf){g.save();g.translate(r.x+(Math.abs(aci)>.22?R(-1.5,1.5):0),r.y);g.translate(0,-r.h/2);im(r.n,r.w,r.h);g.restore()}
  const yuk=T.h*(m?.16:.2);let q=g.createLinearGradient(px-60,0,px+60,0);q.addColorStop(0,'#ff6a4a');q.addColorStop(.45,'#d8361f');q.addColorStop(1,'#7d1a10');g.fillStyle=q;g.beginPath();g.moveTo(px-17,py);g.lineTo(px+17,py);g.lineTo(px+56,py+yuk);g.lineTo(px-56,py+yuk);g.fill();g.fillStyle='#a32414';g.beginPath();g.roundRect(px-120,py+yuk,240,22,8);g.fill();
  g.save();g.translate(px,py);g.rotate(aci);if(eg!=null&&!yik){const o=cl((eg-px)/kol,-.95,.95),Q=Math.round(Math.sign(o||1)*Math.max(.24,Math.abs(o))*4)/4||.25,Y=K.filter(k=>k.q===Q).reduce((a,k)=>a+k.h,0);g.globalAlpha=.45;g.save();g.translate(Q*kol,-Y-U*.45-10);im(sn.n,U*.8,U*.86);g.restore();g.globalAlpha=1}
  for(const k of K){if(k.d>0){k.v=(k.v||0)+2600*dt;k.d-=k.v*dt;if(k.d<=0){k.d=0;hiz+=k.w*k.q*.05;puan++;say.textContent=M.s.replace('#',puan);const X=px+k.q*kol*Math.cos(aci),Y=py+k.q*kol*Math.sin(aci)-k.y;F.at(X,Y,12,['#fff6dcaa','#e8d8b0aa'],{v:190,g:-20,sek:'d',r:[4,11],o:[.25,.5]});if(puan&&puan%6===0){yaz(s,M.i);F.konfeti()}}}g.save();g.translate(k.q*kol,-k.y-k.H/2-8-k.d);im(k.n,k.W,k.H);g.restore()}
  q=g.createLinearGradient(0,-10,0,12);q.addColorStop(0,'#ffe08a');q.addColorStop(.5,'#e0a030');q.addColorStop(1,'#8a5a14');g.fillStyle=q;g.beginPath();g.roundRect(-kol-U*.55,-10,kol*2+U*1.1,20,8);g.fill();g.restore();
  g.fillStyle='#3a4448';g.beginPath();g.arc(px,py,24,0,7);g.fill();const v=Math.abs(aci);g.fillStyle=v<.12?'#63e08a':v<.25?'#ffc21e':'#ff4b3a';g.beginPath();g.arc(px,py,12,0,7);g.fill();
  for(const p of D){if(p.b>0){p.b-=dt}else{p.vy+=1700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt}g.save();g.translate(p.x,p.y);g.rotate(p.a);im(p.n,p.w,p.h);g.restore()}F.kare(dt)})}
};

// oyuncak kutusu: gerçek fizik, sürükle ve fırlat
const kutu=k=>{const{Engine,Bodies,Body,Composite}=Matter,T=JSON.parse(k.dataset.m),sh=k.querySelector('.stage'),tag=k.querySelector('.tag'),E=Engine.create({gravity:{y:1.5}});let W,H,duv=[],tut=null,son=[],zt;
 const boy=()=>{W=k.clientWidth;H=k.clientHeight;Composite.remove(E.world,duv);const s={isStatic:true,friction:.6};duv=[Bodies.rectangle(W/2,H+48,W*3,100,s),Bodies.rectangle(-50,H/2,100,H*4,s),Bodies.rectangle(W+50,H/2,100,H*4,s)];Composite.add(E.world,duv)};boy();
 const m=W<=860,O=T.map((t,i)=>{const h=Math.min(H*t.h*(m?.57:.86),t.h*(m?420:700)),w=h*t.o,e=res(t.r,'toy',sh);e.width=Math.round(w);e.height=Math.round(h);e.style.width=w+'px';e.style.height=h+'px';e.style.pointerEvents='none';const b=t.y?Bodies.circle(0,0,h/2,{restitution:.72,friction:.05,density:.0006}):Bodies.rectangle(0,0,w*.74,h*.94,{chamfer:{radius:Math.min(w,h)*.22},restitution:.22,friction:.5,density:.001});Body.setPosition(b,{x:W*(m?R(.15,.85):(.07+.86*((i*5)%T.length)/(T.length-1))),y:-h/2-i*(m?90:70)});Body.setAngle(b,R(-.3,.3));Composite.add(E.world,b);return{t,e,b,w,h}});
 let g=T;const tavan=()=>{for(const o of O)if(o.b.position.y>H+300||o.b.position.x<-300||o.b.position.x>W+300){Body.setPosition(o.b,{x:W/2,y:-200});Body.setVelocity(o.b,{x:0,y:0})}};
 new ResizeObserver(()=>{if(k.clientWidth!==W||Math.abs(k.clientHeight-H)>90)boy()}).observe(k);
 const bul=(x,y)=>{let e=null,mn=1e9;for(const o of O){const p=o.b.position,a=-o.b.angle,dx=x-p.x,dy=y-p.y,u=dx*Math.cos(a)-dy*Math.sin(a),v=dx*Math.sin(a)+dy*Math.cos(a);if(Math.abs(u)<o.w*.46&&Math.abs(v)<o.h*.5){const d=Math.hypot(u/o.w,v/o.h);if(d<mn){mn=d;e=o}}}return e};
 let ux=0,uy=0,sx,sy;const goster=o=>{tag.hidden=false;tag.textContent=o.t.n+' →';tag.href=o.t.u;tag._=o;tag.classList.add('on');clearTimeout(zt);zt=setTimeout(()=>{tag.classList.remove('on')},4200)};
 kaydir(sh,()=>!!tut,()=>birak());
 sh.addEventListener('pointerdown',e=>{const q=yer(k,e),o=bul(...q);if(!o)return;sh.setPointerCapture(e.pointerId);const p=o.b.position,a=-o.b.angle,dx=q[0]-p.x,dy=q[1]-p.y;tut={o,rx:dx*Math.cos(a)-dy*Math.sin(a),ry:dx*Math.sin(a)+dy*Math.cos(a)};[ux,uy]=q;[sx,sy]=q;sh.classList.add('tut');goster(o)});
 sh.addEventListener('pointermove',e=>{const q=yer(k,e);if(tut)[ux,uy]=q;else if(e.pointerType==='mouse'){const o=bul(...q);sh.style.cursor=o?'grab':'default'}});
 const birak=()=>{tut=null;sh.classList.remove('tut')};sh.addEventListener('pointerup',birak);sh.addEventListener('pointercancel',birak);
 let bi=0;izle(k,dt=>{bi+=dt;while(bi>1/60){bi-=1/60;if(tut){const b=tut.o.b,c=Math.cos(b.angle),n=Math.sin(b.angle),x=b.position.x+tut.rx*c-tut.ry*n,y=b.position.y+tut.rx*n+tut.ry*c;Body.setVelocity(b,{x:cl((ux-x)*.28,-46,46),y:cl((uy-y)*.28,-46,46)});Body.setAngularVelocity(b,b.angularVelocity*.86+cl((tut.rx*(uy-y)-tut.ry*(ux-x))*1e-7,-.03,.03))}Engine.update(E,1000/60)}tavan();
  for(const o of O){const p=o.b.position;o.e.style.transform=`translate(${p.x-o.w/2}px,${p.y-o.h/2}px) rotate(${o.b.angle}rad)`}if(tag._){const o=tag._,p=o.b.position,yz=tag.offsetWidth/2+10;tag.style.left=cl(p.x,yz,W-yz)+'px';tag.style.top=Math.max(130,p.y-Math.max(o.w,o.h)*.42)+'px'}});
 if(calm)for(let i=0;i<300;i++)Engine.update(E,16)};

// kaydırırken ya da sürüklerken parmağın altındaki düğme ve sahne tetiklenmez
{let b=null;addEventListener('pointerdown',e=>{b={x:e.clientX,y:e.clientY,s:scrollY}},true);addEventListener('pointerup',e=>{if(b)b.d=Math.hypot(e.clientX-b.x,e.clientY-b.y)},true);
addEventListener('click',e=>{if(b&&e.detail&&e.target.closest&&e.target.closest('.sc')&&(b.d>8||Math.abs(scrollY-b.s)>3)){e.preventDefault();e.stopImmediatePropagation()}},true)}
// sayfa boşta kalınca biraz yukarı süzülüp alttakini gösterir, sonra yerine oturur
if(!calm){const Y=[...document.querySelectorAll('.box,.sc')].map(e=>{const t=e.classList.contains('tek'),q=t?e.parentElement:e;return{e,n:q.nextElementSibling,a:t||e.classList.contains('box')?[q,q.nextElementSibling]:[q.nextElementSibling],k:0}}).filter(o=>o.n);
 let bos=performance.now(),bekle=1900;const dok=()=>{bos=performance.now();bekle=2600};for(const o of['scroll','pointerdown','pointermove','touchmove','keydown','input'])addEventListener(o,dok,{passive:true,capture:true});
 const z=setInterval(()=>{if(!Y.length||!Y[0].e.isConnected)return clearInterval(z);if(document.hidden||performance.now()-bos<bekle)return;
  const o=Y.findLast(o=>Math.abs(o.e.getBoundingClientRect().top)<3);if(!o||o.k>2)return;const h=innerHeight,t=o.n.getBoundingClientRect().top;if(t<h*.7)return;o.k++;bos=performance.now();bekle=5200;
  const d=Math.min(h*.5,Math.max(0,t-h)+h*.15);for(const e of o.a)e.animate([{transform:'none',easing:'cubic-bezier(.3,0,.2,1)'},{transform:`translateY(${-d}px)`,offset:.36,easing:'cubic-bezier(.5,0,.6,1)'},{transform:'none',offset:.62,easing:'cubic-bezier(.2,.6,.4,1)'},{transform:`translateY(${-d*.35}px)`,offset:.78,easing:'cubic-bezier(.6,0,.8,.5)'},{transform:'none'}],{duration:1700})},250)}
document.querySelectorAll('.box').forEach(kutu);
// üstü tamamen kapanan kart gizlenir ve durur: arkadan görünmez, telefonu yormaz
const S=[...document.querySelectorAll('.sc:not(.tek)')];if(S.length){let b=0;const o=()=>{b=0;for(const s of S)s.classList.toggle('ortu',s.nextElementSibling.offsetParent!==null&&s.nextElementSibling.getBoundingClientRect().top<1)};addEventListener('scroll',()=>{b=b||requestAnimationFrame(o)},{passive:true});addEventListener('resize',o);o()}
// sahne yaklaşınca kurulur
const kur=new IntersectionObserver(L=>L.forEach(e=>{if(!e.isIntersecting)return;kur.unobserve(e.target);const s=e.target;SAHNE[s.dataset.s](s,JSON.parse(s.dataset.m||'{}'));for(const o of['click','input'])s.addEventListener(o,q=>{if(!q.target.closest('.pn'))setTimeout(()=>s.classList.add('oynadi'),500)},{once:true})}),{rootMargin:'120% 0px'});
document.querySelectorAll('.sc').forEach(s=>kur.observe(s));
}
