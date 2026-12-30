# Yasal metinler. Pocket Kick ve Brute Ball kesin metinlerden (tools/legal/), ötekiler oyunun kodundaki ve planındaki verilere göre kurulan taslaklardan gelir.
import re,os
D=os.path.dirname(os.path.abspath(__file__))+'/legal/'
M='dev.dadwith3@gmail.com'
DATE=('December 27, 2026','27 Aralık 2026')
DRAFT=('<b>Draft.</b> {n} has not been released yet. This page describes the version being prepared and will be finalised before the first test.',
       '<b>Taslak.</b> {n} henüz yayınlanmadı. Bu sayfa hazırlanan sürümü anlatır, ilk testten önce kesinleşecek.')
SITE=(('This website','This website uses no cookies and no analytics. It is hosted on GitHub Pages, which records visitor IP addresses for security.'),
      ('Bu web sitesi','Bu sitede çerez ve istatistik aracı yoktur. Site GitHub Pages üzerinde barındırılır; GitHub ziyaretçi IP adreslerini güvenlik için kaydeder.'))
def sec(f,L,name,eski=None):
    s=open(D+f,encoding='utf8').read(); s=re.search(r'<section id="%s">(.*?)</section>'%('tr' if L else 'en'),s,re.S)[1].strip()
    s=s.replace('privacy.html','../privacy/').replace('delete.html','../delete/').replace('terms.html','../terms/')
    s=s.replace(', InfinityFree (web sitemizin barındırılması)','').replace(', InfinityFree (hosting our website)','')
    if eski: s=s.replace(eski,name)
    return s
def tarih(s,L,D2=DATE): return re.sub(r'(<p class="m">)(Last updated|Son güncelleme): [^·<]+',lambda m:f'{m[1]}{m[2]}: {D2[L]} ' if '·' in s[:400] else f'{m[1]}{m[2]}: {D2[L]}',s,count=1)
def taslak(s,L,n): return s.replace('</p>','</p>\n<p class="draft">'+DRAFT[L].format(n=n)+'</p>',1)
def ek(s,L): return s.replace('<h2>'+('İletişim' if L else 'Contact')+'</h2>',f'<h2>{SITE[L][0]}</h2>\n<p>{SITE[L][1]}</p>\n<h2>'+('İletişim' if L else 'Contact')+'</h2>')
# taslak oyunların verileri
F={'shinecatch':'','mud-to-glory':'hesap reklam','final-bid':'hesap','lost-and-balanced':'reklam satis hesap','maze-pals':'cocuk'}
def var(i,k): return k in F[i].split()
def gizlilik(g,L):
    i,n=g['id'],g['name']
    if i=='pocket-kick': return ek(tarih(sec('pocket-kick-privacy.html',L,n),L,('December 28, 2026','28 Aralık 2026')),L)
    if i=='brute-ball': return ek(tarih(sec('brute-ball-privacy.html',L,n),L),L)
    if i=='lost-and-balanced': return ek(tarih(sec('lost-and-balanced-privacy.html',L,n),L),L)
    if i=='shinecatch': return ek(tarih(sec('shinecatch-privacy.html',L,n),L,('December 28, 2026','28 Aralık 2026')),L)
    if i=='final-bid': return ek(tarih(sec('final-bid-privacy.html',L,n),L,('December 28, 2026','28 Aralık 2026')),L)
    if i=='maze-pals': return ek(tarih(sec('maze-pals-privacy.html',L,n),L,('December 30, 2026','30 Aralık 2026')),L)
    if i=='mud-to-glory': return ek(tarih(sec('mud-to-glory-privacy.html',L,n),L),L)
    if i=='myth-kickers': return ek(tarih(sec('myth-kickers-privacy.html',L,n),L),L)
    h=lambda e,t:f'<h2>{(e,t)[L]}</h2>'; p=lambda e,t:f'<p>{(e,t)[L]}</p>'; li=[]
    a=lambda e,t:li.append(f'<li>{(e,t)[L]}</li>')
    o=[f'<h1>{n} '+('Privacy Policy','Gizlilik Politikası')[L]+'</h1>',f'<p class="m">{("Last updated","Son güncelleme")[L]}: {DATE[L]}</p>',f'<p class="draft">{DRAFT[L].format(n=n)}</p>',
       p(f'This policy explains what information {n} collects, why, and what you can do about it.',f'Bu politika, {n} oyununun hangi bilgileri topladığını, neden kullandığını ve neler yapabileceğini açıklar.')]
    hes,coc=var(i,'hesap'),var(i,'cocuk')
    o+=[h('What stays on your device','Cihazında kalanlar'),p('Your progress and settings are stored on your device. If Google backup is on, they may be backed up to your own Google account; we cannot see that backup.'+('' if hes else ' The game has no accounts and no sign-in.'),'İlerlemen ve ayarların cihazında saklanır. Google yedeklemesi açıksa senin Google hesabına yedeklenebilir; biz bu yedeği göremeyiz.'+('' if hes else ' Oyunda hesap ve giriş yoktur.'))]
    if hes: a('<b>Account (optional):</b> If you sign in with Google, your Google account ID and email address are used to recognise you, and your game save is stored in the cloud so you can continue on another device. You can play without signing in.','<b>Hesap (isteğe bağlı):</b> Google ile giriş yaparsan seni tanımak için Google hesap kimliğin ve e-posta adresin kullanılır, oyun kaydın başka cihazda devam edebilmen için bulutta saklanır. Giriş yapmadan da oynayabilirsin.')
    if var(i,'duello'): a('<b>Duels and daily scores:</b> Your player name, a summary of your team and your score can be seen by other players.','<b>Düello ve günlük skorlar:</b> Oyuncu adın, ekibinin özeti ve skorun diğer oyunculara görünür.')
    if var(i,'analitik'): a('<b>Usage data:</b> Screens you open, results, game errors and device information, to fix and improve the game.','<b>Kullanım verileri:</b> Açtığın ekranlar, sonuçlar, oyun hataları ve cihaz bilgisi; hataları düzeltmek ve oyunu geliştirmek için.')
    if var(i,'bildirim'): a('<b>Feedback:</b> Messages you choose to send from the game, together with your player name, game version and device information.','<b>Geri bildirim:</b> Oyundan göndermeyi seçtiğin mesajlar; oyuncu adın, oyun sürümü ve cihaz bilginle birlikte.')
    if var(i,'reklam'):
        if coc: a('<b>Ads:</b> A puzzle hint can be unlocked by watching an ad served by Google AdMob. Ads are requested as child-directed: they are not personalised and are limited to content suitable for children. AdMob may process technical data such as the IP address to deliver the ad. Buying the full version removes ads.','<b>Reklamlar:</b> Bulmaca ipucu, Google AdMob reklamı izlenerek açılabilir. Reklamlar çocuklara yönelik olarak istenir: kişiselleştirilmez ve çocuklara uygun içerikle sınırlıdır. AdMob reklamı gösterebilmek için IP adresi gibi teknik verileri işleyebilir. Tam Sürüm alınınca reklamlar kalkar.')
        else: a('<b>Ads:</b> Optional rewarded ads are served by Google AdMob, which may use device information such as the advertising ID. In the EEA and UK your consent is asked first.','<b>Reklamlar:</b> İsteğe bağlı ödüllü reklamlar Google AdMob ile gösterilir. AdMob reklam kimliği gibi cihaz bilgilerini kullanabilir. Avrupa Ekonomik Alanı ve Birleşik Krallık\'ta önce onayın istenir.')
    if var(i,'satis'): a('<b>Purchases:</b> Payments are handled by Google Play. We never see card details. Google Play tells the game which products you own so they can be restored.','<b>Satın almalar:</b> Ödemeler Google Play tarafından işlenir, kart bilgisi görmeyiz. Google Play, geri yüklenebilmeleri için sahip olduğun ürünleri oyuna bildirir.')
    o+=[h('Information that is processed','İşlenen bilgiler'),'<ul>\n'+'\n'.join(li)+'\n</ul>']
    sv=[('Google Firebase','Google Firebase')] if hes else []; sv+=[('Google AdMob','Google AdMob'),('Google Play Billing','Google Play Faturalandırma')]
    o+=[h('Services we use','Kullandığımız hizmetler'),p(', '.join(x[0] for x in sv)+'. Information may be processed on Google servers in other countries. <a href="https://policies.google.com/privacy">Google Privacy Policy</a>. We do not sell your information.',', '.join(x[1] for x in sv)+'. Bilgiler Google\'ın yurt dışındaki sunucularında işlenebilir. <a href="https://policies.google.com/privacy">Google Gizlilik Politikası</a>. Bilgilerini satmayız.')]
    if hes: o+=[h('Deletion','Silme'),p('You can delete your account and cloud save at any time. See <a href="../delete/">Account and data deletion</a>.','Hesabını ve bulut kaydını istediğin zaman silebilirsin. Bkz. <a href="../delete/">Hesap ve veri silme</a>.')]
    else: o+=[h('Deletion','Silme'),p('Everything the game saves is on your device. Uninstall the game or clear its data in your phone settings to delete it. A Google backup, if there is one, can be deleted from your Google account.','Oyunun kaydettiği her şey cihazındadır. Silmek için oyunu kaldır ya da telefon ayarlarından verilerini temizle. Varsa Google yedeğini kendi Google hesabından silebilirsin.')]
    if coc: o+=[h('Children and parents','Çocuklar ve ebeveynler'),p(f'{n} is made for players aged 7 and up. It does not ask for a name, email, photo or location, has no chat and does not use the advertising ID. Souvenir photos made in the game are only saved on the device. Parents can write to us with any question.',f'{n} 7 yaş ve üstü için yapıldı. Ad, e-posta, fotoğraf ya da konum istemez, sohbet içermez, reklam kimliğini kullanmaz. Oyunda çekilen hatıra fotoğrafları yalnız cihaza kaydedilir. Ebeveynler her soru için bize yazabilir.')]
    else: o+=[h('Children','Çocuklar'),p(f'{n} is not directed at children under 13 and does not knowingly collect information from them.',f'{n} 13 yaş altındaki çocuklara yönelik değildir ve bilerek onlardan bilgi toplamaz.')]
    o+=[h(*[x[0] for x in SITE]),p(*[x[1] for x in SITE]),h('Contact','İletişim'),f'<p><b>{M}</b></p>']
    return '\n'.join(o)
def sartlar(g,L):
    i,n=g['id'],g['name']
    if i=='pocket-kick': return sec('pocket-kick-terms.html',L,n)
    hes=i in F and var(i,'hesap'); coc=i=='maze-pals'; bb=i=='brute-ball'; o=[]; no=[0]
    def b(et,tt,e,t): no[0]+=1; o.append(f'<h2>{no[0]}. {(et,tt)[L]}</h2>\n<p>{(e,t)[L]}</p>')
    b('Licence','Kullanım hakkı',"You may play the game for personal, non-commercial use. The game's code, art, sounds, name and logo belong to us or our licensors. You may not copy, sell, modify or redistribute them.",'Oyunu kişisel ve ticari olmayan amaçla oynayabilirsin. Oyunun kodu, görselleri, sesleri, adı ve logosu bize ya da lisans verenlerimize aittir. Bunları kopyalayamaz, satamaz, değiştirip dağıtamazsın.')
    if coc: b('Parents','Ebeveynler','If you are under 18, a parent or guardian must agree to these terms and approve purchases.','18 yaşından küçüksen bu şartları ebeveynin ya da velin kabul etmeli, satın almaları o onaylamalıdır.')
    if i in ('lost-and-balanced','shinecatch','final-bid'): b('Account','Hesap','Signing in with Google is optional. Without it your progress is tied to a guest ID on this device and can be lost if you change or reset it.','Google ile giriş isteğe bağlıdır. Giriş yapmazsan ilerlemen bu cihazdaki misafir kimliğine bağlıdır; cihazını değiştirir ya da sıfırlarsan kaybolabilir.')
    elif hes or bb: b('Account','Hesap','Signing in with Google is optional. Without it your progress stays only on your device and can be lost if you change or reset it.','Google ile giriş isteğe bağlıdır. Giriş yapmazsan ilerlemen yalnız cihazında durur; cihazını değiştirir ya da sıfırlarsan kaybolabilir.')
    else: b('Your save','Kaydın','Your progress is stored on your device. If you uninstall the game or change devices it can be lost unless a Google backup exists.'+(' Earned cosmetics are part of this save.' if coc else ''),'İlerlemen cihazında saklanır. Oyunu kaldırır ya da cihaz değiştirirsen, Google yedeğin yoksa kaybolabilir.'+(' Kazanılan süsler de bu kaydın parçasıdır.' if coc else ''))
    if i=='shinecatch': b('Test version','Test sürümü','The closed test version has no ads and no purchases. Duel and leaderboard opponents are computer players.','Kapalı test sürümünde reklam ve satın alma yoktur. Düello ve sıralamadaki rakipler bilgisayar oyuncularıdır.')
    elif i=='final-bid': b('Test version','Test sürümü','The closed test version has no real ads and no purchases. Money in the game has no real-world value.','Kapalı test sürümünde gerçek reklam ve satın alma yoktur. Oyundaki paranın gerçek değeri yoktur.')
    elif i=='mud-to-glory': b('Test version','Test sürümü','In the closed test the full-version purchase is simulated: nothing is charged, and the optional rewarded ads are test ads. Money in the game has no real-world value. Progress may be reset at launch.','Kapalı testte tam sürüm satın alması denemedir: para alınmaz; isteğe bağlı ödüllü reklamlar deneme reklamıdır. Oyundaki paranın gerçek değeri yoktur. Oyun yayına çıkınca ilerleme sıfırlanabilir.')
    elif i=='myth-kickers': b('Test version','Test sürümü','In the closed test purchases and rewarded ads are simulated: nothing is charged. Progress may be reset at launch.','Kapalı testte satın almalar ve ödüllü reklamlar denemedir, para alınmaz. Oyun yayına çıkınca ilerleme sıfırlanabilir.')
    elif i=='maze-pals': b('Test version','Test sürümü','In the closed test ads and purchases are simulated and nothing is charged. Progress may be reset at launch.','Kapalı testte reklamlar ve satın almalar denemedir, para alınmaz. Oyun yayına çıkınca ilerleme sıfırlanabilir.')
    elif i=='lost-and-balanced': b('Test version','Test sürümü','The closed test version has no ads and no purchases. Gold is earned in the game and has no real-world value.','Kapalı test sürümünde reklam ve satın alma yoktur. Altın oyunda kazanılır, gerçek para değeri taşımaz.')
    elif bb: b('Test version','Test sürümü','In the closed test ads and purchases are simulated and nothing is charged. Progress will be reset at launch.','Kapalı testte reklamlar ve satın almalar denemedir, para alınmaz. Oyun yayına çıkınca ilerleme sıfırlanır.')
    else:
        b('Purchases','Satın almalar',"Purchases are made through Google Play and its terms and refund rules apply. Permanent products can be restored with the same Google Play account. Consumed items cannot. Your legal consumer rights are not affected.",'Satın almalar Google Play üzerinden yapılır, Google Play\'in koşulları ve iade kuralları geçerlidir. Kalıcı ürünler aynı Google Play hesabıyla geri yüklenebilir, tüketilen ürünler yüklenemez. Yasal tüketici hakların etkilenmez.')
        b('Ads','Reklamlar','Rewarded ads are optional. The reward is given when the ad is completed.','Ödüllü reklamlar isteğe bağlıdır. Ödül, reklam tamamlanınca verilir.')
    b('Fair play','Adil oyun','Do not cheat, use modified versions or try to disrupt the game for others.','Hile yapma, değiştirilmiş sürüm kullanma, oyunu başkaları için bozmaya çalışma.')
    b('Changes and liability','Değişiklikler ve sorumluluk','We may update the game or end it with prior notice. It is provided "as is". To the extent the law allows, we are not liable for indirect damages or lost progress.','Oyunu güncelleyebilir ya da önceden duyurarak sonlandırabiliriz. Oyun "olduğu gibi" sunulur. Yasaların izin verdiği ölçüde, dolaylı zararlardan ve ilerleme kaybından sorumlu değiliz.')
    b('Privacy and contact','Gizlilik ve iletişim',f'See the <a href="../privacy/">Privacy Policy</a>. These terms are governed by the laws of the Republic of Türkiye. Questions: <b>{M}</b>',f'Bkz. <a href="../privacy/">Gizlilik Politikası</a>. Bu şartlar Türkiye Cumhuriyeti yasalarına tabidir. Sorular: <b>{M}</b>')
    return f'<h1>{n} '+('Terms of Service','Hizmet Şartları')[L]+f'</h1>\n<p class="m">{("Last updated","Son güncelleme")[L]}: {DATE[L]}</p>\n'+('' if i in('brute-ball','lost-and-balanced','shinecatch','maze-pals','final-bid','mud-to-glory','myth-kickers') else f'<p class="draft">{DRAFT[L].format(n=n)}</p>\n')+'<p>'+(f'By downloading or playing {n} you agree to these terms.',f'{n} oyununu indirerek ya da oynayarak bu şartları kabul etmiş olursun.')[L]+'</p>\n'+'\n'.join(o)
def silme(g,L):
    i,n=g['id'],g['name']
    if i=='pocket-kick': return sec('pocket-kick-delete.html',L,n)
    if i=='myth-kickers':
        s=sec('pocket-kick-delete.html',L,n,'Pocket Kick')
        for a,b in (('record of redeemed gift codes.','record of redeemed gift codes, purchase records.'),('kullandığın hediye kodlarının kaydı.','kullandığın hediye kodlarının kaydı, satın alma kayıtları.'),
                    ('purchase records for up to 10 years for legal and accounting obligations; feedback','feedback'),('satın alma kayıtları, yasal ve muhasebe yükümlülükleri için en fazla 10 yıl; gönderdiğin','gönderdiğin'),
                    (' Google Analytics usage data is deleted automatically within 14 months.',''),(' Google Analytics kullanım verileri en fazla 14 ay içinde otomatik silinir.','')):
            s=s.replace(a,b)
        return s
    if i=='lost-and-balanced': return sec('lost-and-balanced-delete.html',L,n)
    if i=='shinecatch': return sec('shinecatch-delete.html',L,n)
    if i=='final-bid': return sec('final-bid-delete.html',L,n)
    if i=='mud-to-glory': return sec('mud-to-glory-delete.html',L,n)
    if i=='brute-ball': return sec('brute-ball-delete.html',L,n)
    if i=='maze-pals': return sec('maze-pals-delete.html',L,n)
    if i not in F or not var(i,'hesap'): return None
    pub=' and leaderboard entries' if var(i,'duello') else ''; put=', düello ve sıralama kayıtların' if var(i,'duello') else ''
    fe='; feedback messages for up to 2 years' if var(i,'bildirim') else ''; ft='; geri bildirim mesajların en fazla 2 yıl' if var(i,'bildirim') else ''
    e=f'''<h1>{n} · Account and data deletion</h1>
<p class="draft">{DRAFT[0].format(n=n)}</p>
<p>This page is for players who signed in to {n} (developer: Dev.DadWith3) with Google.</p>
<h2>1. In the game</h2>
<p>Open <b>Settings</b> and choose <b>Delete my account</b>. Your account is deleted right away.</p>
<h2>2. By email, if the game is not installed</h2>
<p>Write to <b>{M}</b> with the subject "{n} account deletion" from the Google email you signed in with. We complete requests within 30 days.</p>
<h2>What is deleted and what is kept</h2>
<ul><li><b>Deleted:</b> your player account, cloud save{pub}.</li><li><b>May be kept:</b> purchase records for up to 10 years where the law requires it{fe}.</li><li><b>Not included:</b> the save on your own phone. Uninstall the game or clear its data to remove it.</li></ul>'''
    t=f'''<h1>{n} · Hesap ve veri silme</h1>
<p class="draft">{DRAFT[1].format(n=n)}</p>
<p>Bu sayfa {n} oyununa (geliştirici: Dev.DadWith3) Google ile giriş yapan oyuncular içindir.</p>
<h2>1. Oyunun içinden</h2>
<p><b>Ayarlar</b> ekranını aç ve <b>Hesabımı sil</b> seçeneğine dokun. Hesabın hemen silinir.</p>
<h2>2. E-posta ile, oyun yüklü değilse</h2>
<p>Giriş yaptığın Google e-postasından <b>{M}</b> adresine "{n} hesap silme" konusuyla yaz. Talebini 30 gün içinde tamamlarız.</p>
<h2>Neler silinir, neler saklanır</h2>
<ul><li><b>Silinir:</b> oyuncu hesabın, bulut kaydın{put}.</li><li><b>Saklanabilir:</b> yasanın gerektirdiği satın alma kayıtları en fazla 10 yıl{ft}.</li><li><b>Kapsam dışı:</b> kendi telefonundaki kayıt. Onu silmek için oyunu kaldır ya da verilerini temizle.</li></ul>'''
    return (e,t)[L]
