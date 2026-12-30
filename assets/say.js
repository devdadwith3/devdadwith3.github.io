// Anonim ziyaret sayımı (Umami, çerez yok). Sayfa görüntülemeyi Umami'nin kendi betiği sayar;
// burada yalnız olay adları üretilir. Oyun adı olayın sonunda, tiresizdir: indir-bruteball
(()=>{const say=ad=>{try{window.umami&&window.umami.track(ad)}catch(e){}};
const oyun=s=>s.id.replace(/-/g,'');
addEventListener('DOMContentLoaded',kur);if(document.readyState==='complete')kur();
let kuruldu=false;
function kur(){if(kuruldu)return;kuruldu=true;
 // tıklamalar
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('a,button');if(!t)return;
  const h=t.getAttribute('href')||'',pkg=h.match(/com\.(\w+)\.game/),sc=t.closest('.sc');
  if(pkg)say((h.includes('/apps/testing/')?'testci-':'indir-')+pkg[1]);
  else if(h.includes('groups.google.com'))say('gruba-katil');
  else if((t.getAttribute('onclick')||'').includes('yardim'))say('yardim-ac');
  else if(sc&&t.closest('.pn')){if(t.classList.contains('cam'))say('test-et-'+oyun(sc));else say((h==='#test'?'beta-katil-':'bak-')+oyun(sc))}
  else if(t.classList.contains('tag')&&h[0]==='#')say('kapak-'+h.slice(1).replace(/-/g,''));
  else{const m=h.match(/(instagram|tiktok|youtube)\.com/);if(m)say('sosyal-'+m[1]);else if(h.startsWith('mailto:'))say('eposta')}},true);
 // oyunla oynama
 for(const s of document.querySelectorAll('.sc')){let bir=false;const f=e=>{if(bir||e.target.closest('.pn'))return;bir=true;say('oynadi-'+oyun(s))};s.addEventListener('click',f);s.addEventListener('input',f)}
 // ekranda en az 2 saniye kalan oyun bölümü ve beta bölümü
 const B=[...document.querySelectorAll('.sc,#test')].map(s=>({s,n:0}));
 setInterval(()=>{if(document.hidden)return;const h=innerHeight;for(const o of B){if(o.n>=2)continue;const r=o.s.getBoundingClientRect(),son=o.s.nextElementSibling;
   const gorunur=r.top<h*.5&&r.bottom>h*.5&&!(o.s.classList.contains('sc')&&son&&son.offsetParent&&son.getBoundingClientRect().top<h*.5);
   if(!gorunur){o.n=0;continue}if(++o.n===2)say(o.s.id==='test'?'goruldu-beta':'goruldu-'+oyun(o.s))}},1000)}
})();
