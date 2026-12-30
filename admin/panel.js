// Ortak oyun paneli (önce telefon). Her oyun yalnız kendi ayarını verir (admin/<oyun>/index.html).
// Hazır sekmeler (Özet, Analitik, Geri bildirim, Oyuncular, Canlı ayarlar) games/<slug>/… verisini okur; oyun isterse
// `sekmeler` ile bir sekmenin yerine kendisininkini koyar. Yetki Firestore kurallarındadır.
const V='10.12.2', B=`https://www.gstatic.com/firebasejs/${V}/`;
export const TABS={ozet:['Özet',''],ana:['Analitik',''],fb:['Geri bildirim',''],oyuncu:['Oyuncular',''],
  kod:['Hediye kodları','Kod oluştur, aç, kapat, sil'],canli:['Canlı ayarlar','Güncelleme, duyuru, bakım'],lb:['Sıralama','Oyuncu sıralaması'],haber:['Yenilikler','Oyun içi haber yazıları'],bil:['Bildirim','Telefonlara bildirim gönder']};
const ALT=['ozet','ana','fb','oyuncu'];
const SVG=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const IKON={ozet:SVG('<path d="M4 11l8-7 8 7v9H4z"/>'),ana:SVG('<path d="M5 20V11M12 20V4M19 20v-6"/>'),fb:SVG('<path d="M4 5h16v11H9l-5 4z"/>'),oyuncu:SVG('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 5-6 8-6s7 1 8 6"/>'),daha:SVG('<path d="M4 7h16M4 12h16M4 17h16"/>')};
// Henüz bağlanmamış sekmelerde görünen, kapalı düğmeler
const YOK={kod:['Kodu oluştur'],canli:['Kaydet ve yayınla'],lb:['Sırayı yenile'],haber:['Yayınla'],bil:['📤 GÖNDER']};

export const $=id=>document.getElementById(id);
export const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// Oyuncu belgeleri telefondan gelir, güvenilmez: sayı olması gereken yer sayı, liste olması gereken yer liste yapılır
export const sayi=v=>typeof v==='number'&&isFinite(v)?v:0;
const nesne=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const SAYILAR=['ilk','oturum','sure','son','gunSayisi','ilkGun'];
export const temizSt=v=>{ const s={...nesne(v)}; for(const k of SAYILAR) if(k in s) s[k]=sayi(s[k]); s.gunler=Array.isArray(s.gunler)?s.gunler.filter(g=>typeof g==='number'):[]; return s; };
export const toast=t=>{ const e=$('toast'); e.textContent=t; e.style.display='block'; clearTimeout(e._t); e._t=setTimeout(()=>e.style.display='none',2600); };
export const ts=t=>t&&typeof t.toDate==='function'?t.toDate().toLocaleString('tr-TR'):'';
export const M=h=>$('main').innerHTML=h;
export const tikla=(secici,f)=>$('main').querySelectorAll(secici).forEach(e=>e.onclick=ev=>{ ev.preventDefault(); f(e,ev); });
export const sure=sn=>sn>=3600?`${Math.floor(sn/3600)} sa ${Math.round(sn%3600/60)} dk`:sn>=60?`${Math.round(sn/60)} dk`:`${sn||0} sn`;
export const kova=(v,sinir)=>{ for(let i=0;i<sinir.length;i++) if(v<sinir[i]) return i; return sinir.length; };
export const kovaAd=(sinir,birim='')=>sinir.map((c,i)=>{ const lo=i?sinir[i-1]:0, hi=c-1; return (lo===hi?lo:lo+'–'+hi)+birim; }).concat([sinir.at(-1)+'+'+birim]);
export const K=(ad,deger,o={})=>`<div class="k"><i>${esc(ad)}</i><b class="${o.kucuk?'kucuk':''}" style="${o.vurgu?'color:var(--a)':''}">${esc(deger)}</b></div>`;
export const hero=(ad,deger,ad2,deger2)=>`<div class="hero"><div><i>${esc(ad)}</i><b>${esc(deger)}</b></div><div><i>${esc(ad2)}</i><b>${esc(deger2)}</b></div></div>`;
export const cubuk=satirlar=>{ satirlar=satirlar.map(([ad,v])=>[ad,sayi(v)]); const mx=Math.max(1,...satirlar.map(s=>s[1])); return satirlar.map(([ad,v])=>`<div class="bar"><i>${esc(ad)}</i><span><s style="width:${Math.round(100*v/mx)}%"></s></span><b>${v}</b></div>`).join('')||'<p class="muted">Henüz veri yok.</p>'; };
export const grafikler=list=>`<div class="g3">${list.map(([b,h])=>`<div class="card"><h2>${esc(b)}</h2>${h}</div>`).join('')}</div>`;
export const liste=(kartlar,bos)=>kartlar.length?kartlar.join(''):`<div class="card muted">${esc(bos)}</div>`;

export async function panel(o){
  document.title=o.ad+' · Yönetim';
  const st=document.documentElement.style; st.setProperty('--a',o.renk); st.setProperty('--ay',o.renkYazi); st.setProperty('--h',o.renkZemin);
  document.body.innerHTML=`<div id="login" hidden><h1>${o.simge} ${esc(o.ad)} · Yönetim</h1><p class="muted">Yönetici Google hesabınla giriş yap.</p><button class="b" id="gin">Google ile giriş</button><p id="lerr" style="color:var(--r)"></p></div>
<div id="app" hidden><header><div class="ic"><a class="geri" href="/admin/" aria-label="Paneller">‹</a><div style="flex:1"><h1>${esc(o.ad)}</h1><small id="baslik"></small></div><button class="avatar" id="av" aria-label="Hesap ve çıkış"></button></div></header>
<div id="hesap" hidden><div id="who" class="muted"></div><button class="b s" id="out" style="width:100%">Çıkış</button></div>
<main id="main" class="ic"></main><nav aria-label="Sekmeler"><div class="ic" id="nav"></div></nav></div><div id="toast" role="status"></div>`;
  const {initializeApp}=await import(B+'firebase-app.js');
  const U=await import(B+'firebase-auth.js'), F=await import(B+'firebase-firestore.js');
  const app=initializeApp(o.fb), auth=U.getAuth(app), db=F.getFirestore(app);
  const kok=o.kok||['games',o.slug];
  const users=()=>F.collection(db,...kok,'users'), mesajlar=()=>F.collection(db,...kok,'feedback'), oyuncuBelge=id=>F.doc(db,...kok,'users',id);
  const say=async q=>{ try{ return (await F.getCountFromServer(q)).data().count; }catch(e){ return '–'; } };
  let tab='ozet', okunmamis=0;
  const bagli=t=>o.bagli.includes(t);

  const navR=()=>{ const secili=ALT.includes(tab)?tab:'daha';
    $('nav').innerHTML=[...ALT,'daha'].map(k=>{ const ad=k==='daha'?'Daha':k==='fb'?'Mesajlar'+(okunmamis?' · '+(okunmamis>99?'99+':okunmamis):''):TABS[k][0];
      return `<button class="${k===secili?'on':''}" data-t="${k}" ${k===secili?'aria-current="page"':''}>${IKON[k]}${ad}</button>`; }).join('');
    $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>ac(b.dataset.t)); };
  const rozet=async()=>{ const n=await say(F.query(mesajlar(),F.where('read','==',false))); okunmamis=n==='–'?0:n; navR(); return n; };
  const ac=async(t,arg)=>{ tab=t; navR(); $('hesap').hidden=true; $('baslik').textContent=t==='daha'?'Yönetim':(TABS[t][0]); scrollTo(0,0);
    if(t==='daha'){ M('<h2 class="muted">Diğer sekmeler</h2>'+Object.entries(TABS).filter(([k])=>!ALT.includes(k)).map(([k,[ad,alt]])=>`<button class="satir" data-t="${k}"><span><b>${ad}</b><small>${bagli(k)?esc((o.alt||{})[k]||alt):'Bu oyunda henüz bağlı değil'}</small></span><span class="muted">›</span></button>`).join('')); return tikla('[data-t]',b=>ac(b.dataset.t)); }
    if(!bagli(t)) return M(`<div class="card yok"><h2>${TABS[t][0]}</h2><p class="muted">Bu oyunda henüz bağlı değil.</p>${(YOK[t]||[]).map(x=>`<button class="b" disabled>${x}</button>`).join('')}</div>`);
    M('<div class="card">Yükleniyor…</div>'); try{ await R[t](arg); }catch(e){ console.warn(e); M(`<div class="card">Okunamadı: ${esc(e.message)}<p class="muted">${esc(o.hataNotu||'Kurallar yayınlandı mı? (firebase klasöründeki kural dosyası → Firebase Console → Firestore → Rules → Publish)')}</p></div>`); } };

  // Geri bildirim: bütün oyunlarda aynı
  const fb=async()=>{ const s=await F.getDocs(F.query(mesajlar(),F.orderBy('t','desc'),F.limit(100)));
    M(liste(s.docs.map(d=>{ const x=d.data(); return `<article class="card"><div class="ust-satir"><span class="tag ${x.read?'':'new'}">${esc(x.cat)}</span><span class="muted kucuk-yazi">${ts(x.t)}</span></div><p class="metin">${esc(x.msg)}</p><div class="muted kucuk-yazi">${esc(x.meta)}</div>${x.name||x.contact?`<div class="kucuk-yazi">${esc(x.name)} <span class="muted">${esc(x.contact)}</span></div>`:''}<div class="dugmeler"><button class="b s" data-u="${esc(x.uid)}">Oyuncuya git</button><button class="b s" data-r="${esc(d.id)}" aria-label="${x.read?'Okunmadı yap':'Okundu'}" style="flex:0 0 56px">${x.read?'↺':'✓'}</button><button class="b d" data-x="${esc(d.id)}" aria-label="Sil" style="flex:0 0 56px">🗑</button></div></article>`; }),'Henüz mesaj yok'));
    const bul=id=>s.docs.find(d=>d.id===id), yenile=()=>{ rozet(); ac('fb'); };
    tikla('[data-r]',async b=>{ const d=bul(b.dataset.r); await F.updateDoc(d.ref,{read:!d.data().read}); yenile(); });
    tikla('[data-x]',async b=>{ if(!confirm('Silinsin mi?')) return; await F.deleteDoc(bul(b.dataset.x).ref); yenile(); });
    tikla('[data-u]',b=>ac('oyuncu',b.dataset.u)); };

  // Kullanıcı belgesi + içindeki kayıt
  const coz=d=>{ const x={id:d.id,...d.data()}; try{ x.kayit=nesne(nesne(JSON.parse(x.save||'{}')).k); }catch(e){ x.kayit={}; } x.st=temizSt(x.st); return x; };
  const gorulen=u=>u.t&&typeof u.t.toMillis==='function'?u.t.toMillis():0;
  const limitKutusu=(anahtar,lim)=>({html:`<div class="card"><label for="alim">Okunacak en fazla kayıt</label><div class="row"><input id="alim" type="number" value="${lim}" style="width:130px"><button class="b s" id="algo" style="margin:0">Uygula</button></div></div>`,
    bagla:()=>{ $('algo').onclick=()=>{ localStorage.setItem(anahtar,Math.max(50,Math.min(5000,+$('alim').value||500))); ac('ana'); }; }});

  const R={ fb,
   async ozet(){ const d1=new Date(Date.now()-864e5), d7=new Date(Date.now()-7*864e5);
    const [u,a1,a7,g,f,fn]=await Promise.all([say(users()),say(F.query(users(),F.where('t','>=',d1))),say(F.query(users(),F.where('t','>=',d7))),say(F.query(users(),F.where('google','==',true))),say(mesajlar()),rozet()]);
    if(u==='–') throw new Error('izin yok ya da bağlantı kurulamadı');
    const son=(await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(1)))).docs[0];
    M(`${hero('Son 24 saatte oynayan',a1,'Son 7 gün',a7)}<div class="g4 ust">${K('Toplam oyuncu',u)}${K("Google'a bağlı",g)}${K('Geri bildirim',f)}${K('Okunmamış',fn,{vurgu:true})}</div><div class="k uzun ust" style="margin-bottom:12px"><i>Son görülen sürüm</i><b>${esc(son?son.data().ver:'–')}</b></div>
     <p class="muted">İndirme, çökme ve tutma rakamları için: Google Play Console.</p>`); },

   async ana(){ const anahtar=o.slug+'_ana_lim', lim=+(localStorage.getItem(anahtar)||500);
    const L=(await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(lim)))).docs.map(coz);
    const n=L.length||1, pct=x=>Math.round(100*x/n)+'%', ort=f=>Math.round(L.reduce((a,u)=>a+(f(u)||0),0)/n);
    const bugun=Math.floor((Date.now()+3*3600e3)/864e5); // Türkiye saatiyle gün numarası
    const ret=d=>{ const c=L.filter(u=>u.st.ilkGun&&bugun-u.st.ilkGun>d); if(!c.length) return '–'; return Math.round(100*c.filter(u=>(u.st.gunler||[]).includes(u.st.ilkGun+d)).length/c.length)+'% ('+c.length+')'; };
    const dagilim=(f,adlar)=>{ const m={}; L.forEach(u=>{ const k=f(u); m[k]=(m[k]||0)+1; }); return adlar?cubuk(adlar.map((a,i)=>[a,m[i]||0])):cubuk(Object.entries(m).sort((a,b)=>b[1]-a[1])); };
    const gunluk=[...Array(14)].map((_,i)=>{ const g=bugun-13+i; return [new Date(g*864e5).toLocaleDateString('tr-TR',{day:'numeric',month:'short',timeZone:'UTC'}), L.filter(u=>(u.st.gunler||[]).includes(g)).length]; });
    const ortSure=Math.round(L.reduce((a,u)=>a+(u.st.sure||0),0)/Math.max(1,L.reduce((a,u)=>a+(u.st.oturum||0),0)));
    const lk=limitKutusu(anahtar,lim);
    M(`<div class="g4 ust">${K('Son 24 saat aktif',L.filter(u=>Date.now()-gorulen(u)<864e5).length)}${K('Son 7 günde yeni',L.filter(u=>Date.now()-(u.st.ilk||0)<7*864e5).length)}${K('1. gün geri dönüş',ret(1),{kucuk:true})}${K('7. gün geri dönüş',ret(7),{kucuk:true})}
     ${K('Ort. oturum süresi',sure(ortSure),{kucuk:true})}${K('Ort. oturum sayısı',ort(u=>u.st.oturum))}${o.kartlar.map(c=>K(c.ad,ort(c.f))).join('')}${K("Google'a bağlı",pct(L.filter(u=>u.google).length))}</div>
     ${grafikler([['Günlük oyuncu (son 14 gün)',cubuk(gunluk)],...o.dagilimlar.map(d=>[d.ad,dagilim(d.f,d.adlar)]),['Ayrı gün sayısı',dagilim(u=>kova(u.st.gunSayisi||1,[2,3,7,14]),kovaAd([2,3,7,14],' g'))],['Dil',dagilim(u=>u.lang||'?')],['Sürüm',dagilim(u=>u.ver||'?')]])}
     ${lk.html}<p class="muted kucuk-yazi">Son ${L.length} oyuncunun bulut kaydındaki özetlerden hesaplanır.</p>`); lk.bagla(); },

   async oyuncu(uid){ const s=await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(30)));
    M(`<div class="card"><label for="ou" style="margin-top:0">Oyuncu kimliği</label><div style="display:flex;gap:8px"><input id="ou" placeholder="uid yapıştır" value="${esc(uid||'')}"><button class="b" id="ogo" style="margin:0;flex:none">Ara</button></div><p class="muted kucuk-yazi">E-postayla silme isteği gelirse: Firebase Console → Authentication'da e-postayı arat, kimliği buraya yapıştır.</p></div><div id="ores"></div>
     <h2 class="muted">Son görülen 30 oyuncu</h2>${liste(s.docs.map(d=>{ const u=coz(d); return `<button class="satir" data-u="${esc(u.id)}"><span class="yuv" aria-hidden="true">${u.google?'G':'M'}</span><span class="orta"><b>${u.google?'Google':'Misafir'} oyuncu</b><small>${ts(u.t)}</small></span><span><b>${esc(o.sutun.ad)} ${esc(o.sutun.f(u))}</b></span></button>`; }),'Henüz oyuncu yok')}`);
    const goster=async()=>{ const v=$('ou').value.trim(); if(!v) return; if(v.includes('/')) return toast('Geçersiz kimlik'); const d=await F.getDoc(oyuncuBelge(v));
     if(!d.exists()){ $('ores').innerHTML='<div class="card muted">Bulunamadı</div>'; return; }
     const u=coz(d);
     $('ores').innerHTML=`<div class="card"><h2>${u.google?'Google':'Misafir'} oyuncu <span class="tag">${esc(u.lang)}</span></h2><div class="muted kucuk-yazi">uid: ${esc(u.id)}<br>sürüm ${esc(u.ver)} · son görülme ${ts(u.t)} · ilk açılış ${u.st.ilk?new Date(u.st.ilk).toLocaleDateString('tr-TR'):'–'}</div>
       <div class="g4" style="margin-top:10px">${o.oyuncu.map(c=>K(c.ad,c.f(u)??'–')).join('')}${K('Oturum',u.st.oturum??'–')}${K('Toplam süre',sure(u.st.sure),{kucuk:true})}${K('Son oturum',sure(u.st.son),{kucuk:true})}${K('Ayrı gün',u.st.gunSayisi??'–')}</div>
       <button class="b d" id="osil" style="width:100%">Bu oyuncunun verisini sil</button></div>`;
     $('osil').onclick=async()=>{ if(!confirm('Bulut kaydı ve mesajları kalıcı olarak silinsin mi?')) return;
       for(const m of (await F.getDocs(F.query(mesajlar(),F.where('uid','==',u.id)))).docs) await F.deleteDoc(m.ref);
       await F.deleteDoc(d.ref); toast('Silindi · giriş hesabını Console → Authentication\'dan sil'); rozet(); ac('oyuncu'); }; };
    $('ogo').onclick=goster; tikla('[data-u]',a=>{ $('ou').value=a.dataset.u; goster(); scrollTo(0,0); }); if(uid) await goster(); },
  };
  // Canlı ayarlar: games/<slug>/config/live. Oyun açılışta okur; boş alan "yok" demektir.
  R.canli=async()=>{ const ref=F.doc(db,...kok,'config','live'), c=(await F.getDoc(ref)).data()||{}, n=c.notice||{}, g=c.updateTxt||{};
    const alan=(id,ad,v,ipucu='')=>`<label for="${id}">${ad}</label><input id="${id}" value="${esc(v||'')}" placeholder="${ipucu}">`;
    const iki=(id,v)=>`<div class="g2"><div><label for="${id}tr">Türkçe</label><textarea id="${id}tr" maxlength="500">${esc(v.tr||'')}</textarea></div><div><label for="${id}en">İngilizce (diğer bütün diller)</label><textarea id="${id}en" maxlength="500">${esc(v.en||'')}</textarea></div></div>`;
    M(`<div class="card"><h2>Güncelleme</h2><p class="muted">Sürümü mağazada yayına girdikten sonra yaz. Biçim: 2.50.0</p><div class="g2"><div>${alan('cl','Son sürüm',c.latest,'2.50.0')}</div><div>${alan('cm','Zorunlu en düşük sürüm',c.minVer,'boş: zorlama yok')}</div></div>${alan('cs','Mağaza adresi',c.storeUrl,'boş: oyunun Play sayfası')}<p class="muted">Güncelleme notu</p>${iki('cu',g)}</div>
    <div class="card"><h2>Duyuru</h2><p class="muted">Her oyuncuya bir kez gösterilir. Metni değiştirip kaydedersen yeniden gösterilir.</p>${iki('cd',n)}</div>
    <div class="card"><h2>Bakım</h2><div class="chk"><input type="checkbox" id="cb" ${c.maintenance?'checked':''}><span>Bakım modu (oyuncuya uyarı çıkar, oyun oynanır)</span></div></div>
    <button class="b" id="cgo">Kaydet ve yayınla</button>`);
    $('cgo').onclick=async()=>{ const v=id=>$(id).value.trim(), latest=v('cl'), minVer=v('cm'), storeUrl=v('cs'), tr=v('cdtr'), en=v('cden');
      if([latest,minVer].some(x=>x&&!/^\d+\.\d+\.\d+$/.test(x))) return toast('Sürüm 2.50.0 biçiminde olmalı');
      const say=x=>x.split('.').map(Number), buyuk=(a,b)=>{ const x=say(a), y=say(b); for(let i=0;i<3;i++) if(x[i]!==y[i]) return x[i]>y[i]; return false; };
      if(minVer&&(!latest||buyuk(minVer,latest))) return toast('Zorunlu sürüm, son sürümden büyük olamaz');
      if(storeUrl&&!/^(https|market):\/\//.test(storeUrl)) return toast('Mağaza adresi https:// ile başlamalı');
      if(minVer&&minVer!==c.minVer&&!confirm(`${minVer} altındaki oyuncular güncellemeden oynayamayacak. Kaydedilsin mi?`)) return;
      const notice=tr||en?(tr===(n.tr||'')&&en===(n.en||'')&&n.id?n:{id:'n'+Date.now(),tr,en}):null;
      try{ await F.setDoc(ref,{latest,minVer,storeUrl,updateTxt:{tr:v('cutr'),en:v('cuen')},notice,maintenance:$('cb').checked}); toast('Yayınlandı'); ac('canli'); }
      catch(e){ console.warn(e); toast('Kaydedilemedi: '+e.message); } }; };
  // Oyuna özgü sekmeler hazır olanların yerine geçer
  Object.assign(R,o.sekmeler?o.sekmeler({F,db,ac,say,rozet,limitKutusu}):{});

  $('gin').onclick=async()=>{ $('lerr').textContent=''; try{ await U.signInWithPopup(auth,new U.GoogleAuthProvider()); }catch(e){ $('lerr').textContent=e.code==='auth/unauthorized-domain'?"Bu adres Firebase'de izinli değil. Authentication → Settings → Authorized domains listesine devdadwith3.github.io ekle.":e.message; } };
  $('out').onclick=()=>U.signOut(auth);
  $('av').onclick=()=>$('hesap').hidden=!$('hesap').hidden;
  U.onAuthStateChanged(auth,async u=>{
    $('login').hidden=true; $('app').hidden=true; $('hesap').hidden=true;
    if(!u||u.isAnonymous){ $('login').hidden=false; return; }
    // Yönetici mi: oyun kendi denetimini verir, vermezse kurallar kullanıcı listesine izin veriyor mu diye bakılır
    const hata=await (o.yetki?o.yetki({F,db,u}):F.getDocs(F.query(users(),F.limit(1))).then(()=>null,e=>e.code==='permission-denied'?'Bu hesap yönetici değil ya da Firestore kuralları henüz yayınlanmadı.':e.message));
    if(hata){ $('login').hidden=false; $('lerr').textContent=hata; return; }
    $('who').textContent=u.email; $('av').textContent=(u.email||'?')[0].toUpperCase(); $('app').hidden=false;
    // Oyun isterse açılışta bir iş yapar (ör. saklama süresi dolan verileri silmek)
    if(o.acilis) try{ const n=await o.acilis({F,db}); if(n) toast('Saklama süresi dolan '+n+' kayıt silindi'); }catch(e){ console.warn(e); }
    ac(tab); rozet(); });
}
