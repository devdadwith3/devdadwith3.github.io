// Ortak oyun paneli. Sekmeler Pocket Kick paneliyle aynıdır; her oyun yalnız kendi ayarını verir (admin/<oyun>/index.html).
// Veri: games/<slug>/users ve games/<slug>/feedback. Yetki Firestore kurallarındadır (firebase/*.rules).
const V='10.12.2', B=`https://www.gstatic.com/firebasejs/${V}/`;
const TABS={ozet:'📊 Özet',ana:'📈 Analitik',fb:'💬 Geri bildirim',kod:'🎁 Hediye kodları',canli:'📡 Canlı ayarlar',oyuncu:'👤 Oyuncular',lb:'🏆 Sıralama',haber:'📰 Yenilikler',bil:'🔔 Bildirim'};
// Henüz bağlanmamış sekmelerde görünen, kapalı düğmeler
const YOK={kod:['Kodu oluştur'],canli:['Kaydet ve yayınla'],lb:['Sırayı yenile'],haber:['Yayınla'],bil:['📤 GÖNDER'],ozet:[],ana:[],fb:[],oyuncu:[]};
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const toast=t=>{ const e=$('toast'); e.textContent=t; e.style.display='block'; clearTimeout(e._t); e._t=setTimeout(()=>e.style.display='none',2200); };
const ts=t=>t&&t.toDate?t.toDate().toLocaleString('tr-TR'):'';
export const sure=sn=>sn>=3600?`${Math.floor(sn/3600)} sa ${Math.round(sn%3600/60)} dk`:sn>=60?`${Math.round(sn/60)} dk`:`${sn||0} sn`;
export const kova=(v,sinir)=>{ for(let i=0;i<sinir.length;i++) if(v<sinir[i]) return i; return sinir.length; };
export const kovaAd=(sinir,birim='')=>sinir.map((c,i)=>{ const lo=i?sinir[i-1]:0, hi=c-1; return (lo===hi?lo:lo+'–'+hi)+birim; }).concat([sinir.at(-1)+'+'+birim]);
const K=(ad,deger,stil='')=>`<div class="k"><i>${esc(ad)}</i><b style="${stil}">${esc(deger)}</b></div>`;

export async function panel(o){
  document.title=o.ad+' · Yönetim';
  document.body.innerHTML=`<div id="login" hidden><h1 style="color:var(--a)">${o.simge} ${esc(o.ad)} · Yönetim</h1><p class="muted">Yönetici Google hesabınla giriş yap.</p><button class="b" id="gin">Google ile giriş</button><p id="lerr" style="color:var(--r)"></p></div>
<div id="app" hidden><header><a href="/admin/" style="color:var(--m);text-decoration:none;padding:7px 0">‹ Paneller</a><b>${o.simge} ${esc(o.ad)}</b><nav id="nav"></nav><span id="who"></span><button class="b s" id="out" style="margin:0">Çıkış</button></header><main id="main"></main></div><div id="toast"></div>`;
  const {initializeApp}=await import(B+'firebase-app.js');
  const U=await import(B+'firebase-auth.js'), F=await import(B+'firebase-firestore.js');
  const app=initializeApp(o.fb), auth=U.getAuth(app), db=F.getFirestore(app);
  const users=()=>F.collection(db,'games',o.slug,'users'), mesajlar=()=>F.collection(db,'games',o.slug,'feedback');
  const M=h=>$('main').innerHTML=h;
  const say=async q=>{ try{ return (await F.getCountFromServer(q)).data().count; }catch(e){ return '–'; } };
  // Kullanıcı belgesi + içindeki kayıt
  const coz=d=>{ const x={id:d.id,...d.data()}; try{ const s=JSON.parse(x.save||'{}'); x.kayit=s.k||{}; }catch(e){ x.kayit={}; } x.st=x.st||{}; return x; };
  const gorulen=u=>u.t&&u.t.toMillis?u.t.toMillis():0;
  let tab='ozet';
  const navR=()=>{ $('nav').innerHTML=Object.entries(TABS).map(([k,n])=>`<button class="${k===tab?'on':''}" data-t="${k}">${n}</button>`).join(''); $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>ac(b.dataset.t)); };
  const ac=async(t,arg)=>{ tab=t; navR(); if(!o.bagli.includes(t)) return M(`<div class="card yok"><h2>${TABS[t]}</h2><p class="muted">Bu oyunda henüz bağlı değil.</p>${(YOK[t]||[]).map(x=>`<button class="b" disabled>${x}</button>`).join('')}</div>`);
    M('<div class="card">Yükleniyor…</div>'); try{ await R[t](arg); }catch(e){ M(`<div class="card">Okunamadı: ${esc(e.message)}<p class="muted">Kurallar yayınlandı mı? (firebase klasöründeki kural dosyası → Firebase Console → Firestore → Rules → Publish)</p></div>`); } };

  const R={
   async ozet(){ const d1=new Date(Date.now()-864e5), d7=new Date(Date.now()-7*864e5);
    const [u,a1,a7,g,f,fn]=await Promise.all([say(users()),say(F.query(users(),F.where('t','>=',d1))),say(F.query(users(),F.where('t','>=',d7))),say(F.query(users(),F.where('google','==',true))),say(mesajlar()),say(F.query(mesajlar(),F.where('read','==',false)))]);
    if(u==='–') throw new Error('izin yok ya da bağlantı kurulamadı');
    const son=(await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(1)))).docs[0];
    M(`<div class="card"><h2>Genel durum</h2><div class="g4">${K('Toplam oyuncu',u)}${K('Son 24 saat aktif',a1)}${K('Son 7 gün aktif',a7)}${K("Google'a bağlı",g)}${K('Geri bildirim',f)}${K('Okunmamış',fn,'color:var(--a)')}${K('Son görülen sürüm',son?son.data().ver:'–')}</div>
     <p class="muted">İndirme, çökme ve tutma rakamları için: Google Play Console.</p></div>`); },

   async ana(){ const anahtar=o.slug+'_ana_lim', lim=+(localStorage.getItem(anahtar)||500);
    const L=(await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(lim)))).docs.map(coz);
    const n=L.length||1, pct=x=>Math.round(100*x/n)+'%', ort=f=>Math.round(L.reduce((a,u)=>a+(f(u)||0),0)/n);
    const bugun=Math.floor((Date.now()+3*3600e3)/864e5); // Türkiye saatiyle gün numarası
    const ret=d=>{ const c=L.filter(u=>u.st.ilkGun&&bugun-u.st.ilkGun>d); if(!c.length) return '–'; return Math.round(100*c.filter(u=>(u.st.gunler||[]).includes(u.st.ilkGun+d)).length/c.length)+'% ('+c.length+')'; };
    const cubuk=(satirlar)=>{ const mx=Math.max(1,...satirlar.map(s=>s[1])); return satirlar.map(([ad,v])=>`<div class="bar"><i>${esc(ad)}</i><s style="width:${Math.round(140*v/mx)}px"></s><b>${v}</b></div>`).join('')||'<p class="muted">Henüz veri yok.</p>'; };
    const dagilim=(f,adlar)=>{ const m={}; L.forEach(u=>{ const k=f(u); m[k]=(m[k]||0)+1; }); return adlar?cubuk(adlar.map((a,i)=>[a,m[i]||0])):cubuk(Object.entries(m).sort((a,b)=>b[1]-a[1])); };
    const gunluk=[...Array(14)].map((_,i)=>{ const g=bugun-13+i; return [new Date(g*864e5).toLocaleDateString('tr-TR',{day:'numeric',month:'short',timeZone:'UTC'}), L.filter(u=>(u.st.gunler||[]).includes(g)).length]; });
    const ortSure=Math.round(L.reduce((a,u)=>a+(u.st.sure||0),0)/Math.max(1,L.reduce((a,u)=>a+(u.st.oturum||0),0)));
    const grafik=[['Günlük oyuncu (son 14 gün)',cubuk(gunluk)],...o.dagilimlar.map(d=>[d.ad,dagilim(d.f,d.adlar)]),
      ['Ayrı gün sayısı',dagilim(u=>kova(u.st.gunSayisi||1,[2,3,7,14]),kovaAd([2,3,7,14],' g'))],['Dil',dagilim(u=>u.lang||'?')],['Sürüm',dagilim(u=>u.ver||'?')]];
    M(`<div class="card"><h2>Oyuncu davranışı · son ${L.length} kayıt</h2><p class="muted">Oyuncuların bulut kayıtlarındaki özetlerden hesaplanır (her açılış en fazla ${lim} okuma harcar).</p>
     <div class="g4">${K('Son 24 saat aktif',L.filter(u=>Date.now()-gorulen(u)<864e5).length)}${K('Son 7 günde yeni',L.filter(u=>Date.now()-(u.st.ilk||0)<7*864e5).length)}${K('1. gün geri dönüş',ret(1),'font-size:17px')}${K('7. gün geri dönüş',ret(7),'font-size:17px')}
     ${K('Ort. oturum süresi',sure(ortSure),'font-size:17px')}${K('Ort. oturum sayısı',ort(u=>u.st.oturum))}${o.kartlar.map(c=>K(c.ad,ort(c.f))).join('')}${K("Google'a bağlı",pct(L.filter(u=>u.google).length))}</div></div>
     <div class="g3">${grafik.map(([b,h])=>`<div class="card"><h2>${esc(b)}</h2>${h}</div>`).join('')}</div>
     <div class="card"><label>Okunacak en fazla kayıt</label><div class="row"><input id="alim" type="number" value="${lim}" style="width:120px"><button class="b s" id="algo" style="margin:0">Uygula</button></div></div>`);
    $('algo').onclick=()=>{ localStorage.setItem(anahtar,Math.max(50,Math.min(5000,+$('alim').value||500))); ac('ana'); }; },

   async fb(){ const s=await F.getDocs(F.query(mesajlar(),F.orderBy('t','desc'),F.limit(100)));
    M(`<div class="card"><h2>Son 100 geri bildirim</h2><table><tr><th>Tarih</th><th>Tür</th><th>Mesaj</th><th></th></tr>${s.docs.map(d=>{ const x=d.data(); return `<tr><td class="muted">${ts(x.t)}</td><td><span class="tag ${x.read?'':'new'}">${esc(x.cat)}</span></td><td style="white-space:pre-wrap">${esc(x.msg)}<div class="muted" style="font-size:11px">${esc(x.meta)}</div><a href="#" data-u="${esc(x.uid)}" style="color:var(--a);font-size:12px">oyuncuya git</a></td><td><button class="b s" data-r="${d.id}">${x.read?'↺':'✓'}</button> <button class="b d" data-x="${d.id}">🗑</button></td></tr>`; }).join('')||'<tr><td class="muted" colspan="4">Henüz mesaj yok</td></tr>'}</table></div>`);
    const bul=id=>s.docs.find(d=>d.id===id);
    $('main').querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{ const d=bul(b.dataset.r); await F.updateDoc(d.ref,{read:!d.data().read}); ac('fb'); });
    $('main').querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{ if(!confirm('Silinsin mi?')) return; await F.deleteDoc(bul(b.dataset.x).ref); ac('fb'); });
    $('main').querySelectorAll('[data-u]').forEach(a=>a.onclick=e=>{ e.preventDefault(); ac('oyuncu',a.dataset.u); }); },

   async oyuncu(uid){ const s=await F.getDocs(F.query(users(),F.orderBy('t','desc'),F.limit(30)));
    M(`<div class="card"><h2>Oyuncu bul</h2><div class="row"><input id="ou" placeholder="Oyuncu kimliği (uid)" style="flex:1" value="${esc(uid||'')}"><button class="b" id="ogo" style="margin:0">Ara</button></div><p class="muted">E-postayla silme isteği gelirse: Firebase Console → Authentication'da e-postayı arat, kimliği buraya yapıştır.</p></div><div id="ores"></div>
     <div class="card"><h2>Son görülen 30 oyuncu</h2><table><tr><th>Son görülme</th><th>Hesap</th><th>${esc(o.sutun.ad)}</th><th></th></tr>${s.docs.map(d=>{ const u=coz(d); return `<tr><td class="muted">${ts(u.t)}</td><td>${u.google?'Google':'misafir'}</td><td>${esc(o.sutun.f(u))}</td><td><a href="#" data-u="${esc(u.id)}" style="color:var(--a)">aç</a></td></tr>`; }).join('')||'<tr><td class="muted" colspan="4">Henüz oyuncu yok</td></tr>'}</table></div>`);
    const goster=async()=>{ const v=$('ou').value.trim(); if(!v) return; if(v.includes('/')) return toast('Geçersiz kimlik'); const d=await F.getDoc(F.doc(db,'games',o.slug,'users',v));
     if(!d.exists()){ $('ores').innerHTML='<div class="card muted">Bulunamadı</div>'; return; }
     const u=coz(d);
     $('ores').innerHTML=`<div class="card"><h2>${u.google?'Google':'Misafir'} oyuncu <span class="tag">${esc(u.lang)}</span></h2><div class="muted">uid: ${esc(u.id)} · sürüm ${esc(u.ver)} · son görülme ${ts(u.t)} · ilk açılış ${u.st.ilk?new Date(u.st.ilk).toLocaleDateString('tr-TR'):'–'}</div>
       <div class="g4" style="margin-top:10px">${o.oyuncu.map(c=>K(c.ad,c.f(u)??'–')).join('')}${K('Oturum',u.st.oturum??'–')}${K('Toplam süre',sure(u.st.sure),'font-size:17px')}${K('Son oturum',sure(u.st.son),'font-size:17px')}${K('Ayrı gün',u.st.gunSayisi??'–')}</div>
       <button class="b d" id="osil">Bu oyuncunun verisini sil</button></div>`;
     $('osil').onclick=async()=>{ if(!confirm('Bulut kaydı ve mesajları kalıcı olarak silinsin mi?')) return;
       for(const m of (await F.getDocs(F.query(mesajlar(),F.where('uid','==',u.id)))).docs) await F.deleteDoc(m.ref);
       await F.deleteDoc(d.ref); toast('Silindi · giriş hesabını Console → Authentication\'dan sil'); ac('oyuncu'); }; };
    $('ogo').onclick=goster; $('main').querySelectorAll('[data-u]').forEach(a=>a.onclick=e=>{ e.preventDefault(); $('ou').value=a.dataset.u; goster(); scrollTo(0,0); }); if(uid) goster(); },
  };

  $('gin').onclick=async()=>{ $('lerr').textContent=''; try{ await U.signInWithPopup(auth,new U.GoogleAuthProvider()); }catch(e){ $('lerr').textContent=e.code==='auth/unauthorized-domain'?"Bu adres Firebase'de izinli değil. Authentication → Settings → Authorized domains listesine devdadwith3.github.io ekle.":e.message; } };
  $('out').onclick=()=>U.signOut(auth);
  U.onAuthStateChanged(auth,async u=>{
    const g=!!u&&!u.isAnonymous; let ok=false;
    if(g) try{ await F.getDocs(F.query(users(),F.limit(1))); ok=true; }catch(e){ $('lerr').textContent=e.code==='permission-denied'?'Bu hesap yönetici değil ya da Firestore kuralları henüz yayınlanmadı.':e.message; }
    $('login').hidden=ok; $('app').hidden=!ok; $('who').textContent=ok?u.email:''; if(g&&!ok) await U.signOut(auth).catch(()=>{}); if(ok) ac(tab); });
}
