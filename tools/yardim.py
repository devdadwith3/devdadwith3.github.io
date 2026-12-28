# Beta testi yardım penceresi (build.py kullanır). Telefon çizimleri HTML/CSS ile yapılır, ekran görüntüsü değildir.
def pencere(L,GROUP,ikon):
    T=lambda e,t:(e,t)[L]
    def tel(baslik,govde): return f'<div class="tel" aria-hidden="true"><i>{baslik}</i>{govde}</div>'
    oyun=f'<img src="{ikon}" alt=""><b>{T("Your game","Oyunun")}</b>'
    bekle=f'<p class="bk"><span aria-hidden="true">⏳</span>{T("Wait a few minutes","Birkaç dakika bekle")}</p>'
    def adim(n,h,p,g): return f'<div class="ya"><div><h4><em>{n}</em>{h}</h4><p>{p}</p></div>{g}</div>'
    def hata(baslik,mesaj,coz,cizim):
        return f'<details><summary>{baslik}</summary><div class="ya"><div><p class="kirmizi">{mesaj}</p><ol>{"".join(f"<li>{c}</li>" for c in coz)}</ol></div>{cizim}</div></details>'
    hesap=tel(T('Accounts','Hesaplar'),f'<p class="hs no"><u>A</u>other@gmail.com<s>✕</s></p><p class="hs ok"><u>S</u>{T("you","sen")}@gmail.com<s>✓</s></p><small>{T("The one that joined the group","Gruba katılan hesap")}</small>')
    A=adim(1,T('Join the group','Gruba katıl'),T('Open the group page and tap “Join group”. Use the Google account that is in your phone’s Play Store.','Grup sayfasını aç, “Gruba katıl”a dokun. Telefonundaki Play Store’da kullandığın Google hesabıyla katıl.')+f' <a href="{GROUP}">{T("Open the group","Grubu aç")}</a>',
           tel('Google Groups',f'<b>dev_dadwith3</b><u class="dg">{T("Join group","Gruba katıl")}</u>'))+bekle
    A+=adim(2,T('Become a tester','Testçi ol'),T('After a few minutes, open the game’s test page with the same account and tap “Become a tester”.','Birkaç dakika sonra oyunun test sayfasını aynı hesapla aç, “Testçi ol” (Become a tester) düğmesine dokun.'),
            tel(T('Test page','Test sayfası'),oyun+f'<u class="dg">{T("Become a tester","Testçi ol")}</u>'))+bekle
    A+=adim(3,T('Install','İndir'),T('A few minutes later, tap the install link. The game shows up on Google Play; tap “Install”.','Birkaç dakika sonra indirme linkine dokun. Oyun Google Play’de karşına çıkar, “Yükle”ye dokun.'),
            tel('Google Play',oyun+f'<u class="dg yes">{T("Install","Yükle")}</u>'))
    H=hata(T('“Item not found” on Google Play','Google Play “Öğe bulunamadı” diyor'),T('Item not found','Öğe bulunamadı'),
        [T('Tap your picture at the top right of Play Store and pick the account that joined the group.','Play Store’da sağ üstteki resmine dokun, gruba katılan hesabı seç.'),
         T('Check that you tapped “Become a tester” for this game. Each game needs it once.','Bu oyun için “Testçi ol” dediğinden emin ol. Her oyunda bir kez gerekir.'),
         T('Wait a few minutes, close Play Store completely and tap the link again. Now and then it takes a few hours.','Birkaç dakika bekle, Play Store’u tamamen kapatıp linke yeniden dokun. Bazen birkaç saat sürebilir.')],hesap)
    H+=hata(T('“You are not a tester” or “App not available”','“Kayıtlı değilsin” ya da “Uygulama kullanılamıyor”'),T('App not available for this account','Uygulama bu hesap için kullanılamıyor'),
        [T('Join the group first (step 1), then wait a few minutes.','Önce gruba katıl (1. adım), sonra birkaç dakika bekle.'),
         T('Your browser may be signed in to another account. Tap the picture at the top right of the page and switch.','Tarayıcın başka bir hesapla açık olabilir. Sayfanın sağ üstündeki resme dokunup hesabı değiştir.')],
        tel(T('Test page','Test sayfası'),f'<p class="hs no"><u>A</u>other@gmail.com<s>✕</s></p><p class="kirmizi">{T("Not available","Kullanılamıyor")}</p><span class="ok">↓</span><p class="hs ok"><u>S</u>{T("you","sen")}@gmail.com<s>✓</s></p>'))
    H+=hata(T('The link opens inside Instagram or another app','Link Instagram’ın ya da başka uygulamanın içinde açılıyor'),T('Asks you to sign in, or the page stays empty','Giriş istiyor ya da sayfa boş kalıyor'),
        [T('Tap ⋮ at the top right and choose “Open in Chrome”.','Sağ üstteki ⋮ düğmesine dokun, “Chrome’da aç”ı seç.')],
        tel('Instagram  ⋮',f'<u class="dg">{T("Open in Chrome","Chrome’da aç")}</u>'))
    H+=hata(T('Still not there','Hâlâ görünmüyor'),T('Play Store may be showing an old page','Play Store eski sayfayı gösteriyor olabilir'),
        [T('Phone Settings → Apps → Google Play Store → Storage → Clear cache. Then tap the link again.','Telefon Ayarları → Uygulamalar → Google Play Store → Depolama → Önbelleği temizle. Sonra linke yeniden dokun.'),
         T('If it still fails, send us a screenshot by email.','Yine olmazsa ekran görüntüsünü bize e-postayla gönder.')],
        tel(T('Settings','Ayarlar'),f'<small>Google Play Store</small><u class="dg">{T("Clear cache","Önbelleği temizle")}</u>'))
    return f'''<dialog id="yardim" class="yd" aria-labelledby="yb"><form method="dialog"><button aria-label="{T('Close','Kapat')}">✕</button></form><h3 id="yb">{T('How to join the test','Teste nasıl katılırım?')}</h3>{A}<h3 id="yh">{T('Got an error?','Hata mı aldın?')}</h3>{H}<p class="not">{T('The phone pictures are drawings; Google’s screens can look a little different.','Telefon resimleri çizimdir; Google’ın ekranları biraz farklı görünebilir.')}</p></dialog>'''
