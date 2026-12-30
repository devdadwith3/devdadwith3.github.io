#!/usr/bin/env python3
# Siteyi üretir: python3 tools/build.py   (metinler games.py ve legal.py içinde; üretilen .html dosyaları elle düzenlenmez)
import os,shutil,html,json
from games import G,MAIL,GROUP
import legal
import yardim
from scenes import sahne
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); URL='https://devdadwith3.github.io'
from PIL import Image
def boy(n):
    with Image.open(f'{R}/assets/img/{n}.webp') as i: return i.size
T=lambda L,e,t:(e,t)[L]
def yaz(yol,L,title,desc,body,img=None,noi=False,extra=''):
    p=('/tr' if L else '')+yol; o=('' if L else '/tr')+yol
    s=f'''<!DOCTYPE html>
<html lang="{T(L,'en','tr')}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="{URL}{p}"><link rel="alternate" hreflang="en" href="{URL}{yol}"><link rel="alternate" hreflang="tr" href="{URL}/tr{yol}">
<meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:image" content="{URL}/assets/{img or 'img/og.jpg'}"><meta property="og:type" content="website">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css">
<script defer src="https://cloud.umami.is/script.js" data-website-id="8bcec166-e921-40aa-bec9-7b0043174b37" data-domains="devdadwith3.github.io"></script><script defer src="/assets/say.js"></script></head>
<body{extra}>
{body.replace('%DIL%',f'<a href="{o}" lang="{T(L,"tr","en")}" hreflang="{T(L,"tr","en")}">{T(L,"Türkçe","English")}</a>')}
</body></html>
'''
    d=R+p; os.makedirs(d,exist_ok=True); open(d+'index.html','w',encoding='utf8').write(s)
def top(L,ic=''): b='/tr/' if L else '/'; return f'<header class="top"><a class="n" href="{b}">Dev.DadWith3</a>{ic}%DIL%</header>'
JS='<script src="/assets/matter.min.js"></script><script src="/assets/site.js"></script>'
def foot(L): return f'''<footer class="alt"><div class="w"><nav class="so" aria-label="{T(L,'Follow','Takip et')}"><a href="https://www.instagram.com/dev_dadwith3/">Instagram</a><a href="https://www.tiktok.com/@dev.dadwith3">TikTok</a><a href="https://www.youtube.com/@dev.dadwith3">YouTube</a></nav><div class="ds"><span>© 2026 Dev.DadWith3</span><a href="mailto:{MAIL}">{MAIL}</a><span>{T(L,'We count visits anonymously, without cookies (Umami).','Ziyaretleri çerezsiz ve anonim sayıyoruz (Umami).')}</span></div></div></footer>'''
TEST=lambda g:f'https://play.google.com/apps/testing/{g["pkg"]}'
STORE=lambda g:f'https://play.google.com/store/apps/details?id={g["pkg"]}'
SIM={'pocket-kick':'pk-kaos','myth-kickers':'mk-zeus','brute-ball':'bb-idle','shinecatch':'sc-1','maze-pals':'mp-elif','final-bid':'fb-demlik','mud-to-glory':'top','lost-and-balanced':'lb-deri'}
def beta(L,g=None):
    # 2. adım: testi açık oyun kendi "testçi ol" sayfasına gider, ötekiler testi açılana kadar tıklanmaz
    def kart(x,url,yazi):
        ac=x['status']=='test'; ic=f'<img src="/assets/oyun/{SIM[x["id"]]}.webp" alt="" loading="lazy"><b>{html.escape(x["name"])}</b><span>{yazi if ac else T(L,"Test opens soon","Test yakında")}</span>'
        return f'<li style="--c:{x["c"]}">'+(f'<a href="{url(x)}">{ic}</a>' if ac else f'<div>{ic}</div>')+'</li>'
    kartlar=lambda url,yazi:f'<ul class="ts">{"".join(kart(x,url,yazi) for x in sira)}</ul>'
    yb=lambda yazi,hedef:f'<button type="button" class="btn" onclick="document.getElementById(\'yardim\').showModal();document.getElementById(\'{hedef}\').scrollIntoView()">{yazi}</button>'
    sira=sorted(G,key=lambda x:(x['status']!='test',x is not g))
    A=[(T(L,'Join the group','Gruba katıl'),T(L,'Use the Google account on your phone. One group covers every game.','Telefonundaki Google hesabını kullan. Tek grup bütün oyunlar için geçerli.')+f'<div class="go"><a class="btn" href="{GROUP}">{T(L,"Join the tester group","Test grubuna katıl")}</a></div>'),
       (T(L,'Pick a game, become a tester','Oyununu seç, testçi ol'),T(L,'A few minutes after joining, open the game’s test page with the same account and tap “Become a tester”.','Gruba katıldıktan birkaç dakika sonra oyunun test sayfasını aynı hesapla aç, “Testçi ol” düğmesine dokun.')+kartlar(TEST,T(L,"Become a tester","Testçi ol"))),
       (T(L,'Install and play','Yükle ve oyna'),T(L,'A few minutes after becoming a tester, get the game on Google Play. Keep it for 14 days and tell us what broke.','Testçi olduktan birkaç dakika sonra oyunu Google Play’den indir. 14 gün silme, neyin bozulduğunu bize yaz.')+kartlar(STORE,T(L,"Install","İndir"))+f'<div class="go">{yb(T(L,"Got an error?","Hata mı aldın?"),"yh")}</div>')]
    return f'''<section class="beta alt" id="test"><div class="w"><h2>{T(L,'Join once, test every game','Bir kez katıl, her oyunu test et')}</h2><div class="go">{yb(T(L,"Need help?","Yardım mı lazım?"),"yb")}</div><ol class="ad3">{''.join(f'<li><div><h3>{h}</h3>{x}</div></li>' for h,x in A)}</ol></div></section>{yardim.pencere(L,GROUP,'/assets/oyun/pk-kaos.webp')}'''
OYUNCAK=[('mk-zeus',.46,0,'myth-kickers'),('fb-demlik',.25,0,'final-bid'),('bb-idle',.44,0,'brute-ball'),('sc-1',.3,0,'shinecatch'),('lb-deri',.21,0,'lost-and-balanced'),('mp-elif',.34,0,'maze-pals'),('top',.14,1,'mud-to-glory'),('pk-kaos',.44,0,'pocket-kick'),('bb-ball',.16,1,'brute-ball'),('sc-4',.2,0,'shinecatch'),('lb-valiz',.16,0,'lost-and-balanced'),('mp-can',.33,0,'maze-pals'),('fb-kedi',.26,0,'final-bid')]
def ana(L):
    b='/tr/' if L else '/'; ad={g['id']:g['name'] for g in G}
    t=[]
    for r,h,y,i in OYUNCAK:
        with Image.open(f'{R}/assets/oyun/{r}.webp') as q: t.append(dict(r=r,h=h,y=y,o=round(q.width/q.height,3),n=ad[i],u='#'+i))
    bt=lambda g:f'''<div class="go"><a class="btn sun" href="{b}{g['id']}/">{T(L,'See the game','Oyuna bak')}</a>{f'<a class="btn cam" href="#test">{T(L,"Test it now","Şimdi test et")}</a>' if g['status']=='test' else ''}</div>'''
    s=f'''<main><section class="box" data-m="{html.escape(json.dumps(t,ensure_ascii=False),quote=True)}">{top(L,f'<a href="#test">{T(L,"Beta test","Beta testi")}</a>')}<h1>{T(L,'<span>Eight games.</span><span>Grab one.</span>','<span>Sekiz oyun.</span><span>Birini kap.</span>')}<small>{T(L,'Throw them around, then scroll down and play all eight.','Tut, fırlat. Sonra aşağı kaydır, sekizini de oyna.')}</small></h1><div class="stage"></div><a class="tag" hidden></a></section>
{chr(10).join(sahne(g,L,alt=bt(g)) for g in G)}
{beta(L)}</main>
{foot(L)}{JS}'''
    yaz('/',L,'Dev.DadWith3 · '+T(L,'Mobile games you can play with right here','Burada oynayabileceğin mobil oyunlar'),T(L,'Eight mobile games by one developer. Throw a lightning bolt, scrub a teapot, balance the bags, then join the beta test.','Tek geliştiriciden sekiz mobil oyun. Yıldırım at, demlik ov, bavulları dengele, sonra beta testine katıl.'),s)
def oyun(g,L):
    n=html.escape(g['name']); X=lambda t:t[L]; b='/tr/' if L else '/'; ac=g['status']=='test'
    cta=f'<div class="go"><a class="btn sun" href="#test">{T(L,"Join the beta test","Beta testine katıl")}</a></div>'
    fe=''.join(f'<div><h2>{X(f)[0]}</h2><p>{X(f)[1]}</p></div>' for f in g['fe'])
    def im(s): w,h=boy(s); return f'<img src="/assets/img/{s}.webp" width="{w}" height="{h}" alt="{n}, {T(L,"game screen","oyun ekranı")}" loading="lazy">'
    vid=f'<video src="/assets/{g["video"]}-{T(L,"en","tr")}.mp4" poster="/assets/img/pk-poster-{T(L,"en","tr")}.webp" width="608" height="1080" controls playsinline preload="none"></video>' if g.get('video') else ''
    lg=f'<a href="privacy/">{T(L,"Privacy Policy","Gizlilik Politikası")}</a><a href="terms/">{T(L,"Terms of Service","Hizmet Şartları")}</a>'+(f'<a href="delete/">{T(L,"Delete account and data","Hesap ve veri silme")}</a>' if legal.silme(g,L) else '')
    s=f'''<main><div style="position:relative">{top(L,f'<a href="{b}">{T(L,"All games","Bütün oyunlar")}</a>').replace('class="top"','class="top" style="color:#fff;text-shadow:0 1px 4px #000a"')}{sahne(g,L,True,'h1',cta)}</div>
<div class="pg alt" style="--c:{g['c']};--on:{g['on']}"><section class="w fe">{fe}</section>
<div class="sh{' wide' if g.get('wide') else ''}" tabindex="0" role="region" aria-label="{T(L,'Game screens','Oyun ekranları')}">{vid}{''.join(im(x) for x in g['shots'])}</div>
<nav class="w lg" aria-label="{T(L,'Legal','Yasal')}">{lg}</nav></div>
{beta(L,g)}</main>
{foot(L)}<script src="/assets/site.js"></script>'''
    y=f'/{g["id"]}/'; yaz(y,L,g['name']+' · Dev.DadWith3',X(g['line'])+' '+X(g['text']),s)
    ad={'privacy':(legal.gizlilik,('Privacy Policy','Gizlilik Politikası')),'terms':(legal.sartlar,('Terms of Service','Hizmet Şartları')),'delete':(legal.silme,('Account and data deletion','Hesap ve veri silme'))}
    for k,(f,t) in ad.items():
        m=f(g,L)
        if not m: continue
        m=m.replace('Lost & Balanced','Lost &amp; Balanced')
        yaz(y+k+'/',L,f'{g["name"]} · {t[L]}',f'{g["name"]}: {t[L]}',f'<div class="yas"><div style="--c:{g["c"]};--on:{g["on"]}">{top(L,f"""<a href="../">{n}</a>""")}</div><main class="w doc">{m}</main></div>{foot(L)}')
for g in G:
    for q in ('','tr/'): shutil.rmtree(f'{R}/{q}{g["id"]}',ignore_errors=True)
for L in (0,1):
    ana(L)
    for g in G: oyun(g,L)
yol=[p for p in ['/']+[f'/{g["id"]}/' for g in G]]
open(R+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{URL}{q}{p}</loc></url>' for p in yol for q in ('','/tr'))+'</urlset>\n')
open(R+'/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {URL}/sitemap.xml\n')
print('tamam')
