#!/usr/bin/env python3
# Siteyi üretir: python3 tools/build.py   (metinler games.py ve legal.py içinde; üretilen .html dosyaları elle düzenlenmez)
import os,shutil,html
from games import G,MAIL,GROUP
import legal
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
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head>
<body{extra}>
{body.replace('%DIL%',f'<a href="{o}" lang="{T(L,"tr","en")}" hreflang="{T(L,"tr","en")}">{T(L,"Türkçe","English")}</a>')}
</body></html>
'''
    d=R+p; os.makedirs(d,exist_ok=True); open(d+'index.html','w',encoding='utf8').write(s)
def top(L,ic=''): b='/tr/' if L else '/'; return f'<header class="w top"><a class="n" href="{b}">Dev.DadWith3</a>{ic}%DIL%</header>'
def foot(L): return f'<footer><div class="w"><span>© 2026 Dev.DadWith3</span><a href="mailto:{MAIL}">{MAIL}</a></div></footer>'
def durum(g,L): return T(L,'Closed test open','Kapalı test açık') if g['status']=='test' else T(L,'In development','Geliştiriliyor')
def adim(g,L):
    m=f'mailto:{MAIL}?subject='+(g['name']+' closed test').replace(' ','%20').replace('&','%26')
    if g['status']!='test': return None
    j=(T(L,f'Join the <a href="{GROUP}">tester group</a> with the Google account on your phone.',f'Telefonundaki Google hesabıyla <a href="{GROUP}">test grubuna</a> katıl.') if GROUP else
       T(L,f'<a href="{m}">Email us</a> the Google address you use on your phone and we add you to the tester list.',f'Telefonunda kullandığın Google adresini <a href="{m}">bize yaz</a>, seni testçi listesine ekleyelim.'))
    a=f'https://play.google.com/apps/testing/{g["pkg"]}'
    return [j,T(L,f'Open the <a href="{a}">test page</a> on your phone and tap “Become a tester”.',f'<a href="{a}">Test sayfasını</a> telefonunda aç ve testçi olmayı kabul et.'),
            T(L,'Install the game from Google Play, keep it for 14 days and tell us what you think from the feedback button.','Oyunu Google Play’den yükle, 14 gün boyunca silme ve geri bildirim düğmesinden ne düşündüğünü yaz.')]
def ana(L):
    b='/tr/' if L else '/'
    li=''.join(f'''<li><a href="{b}{g['id']}/" style="--c:{g['c']};--on:{g['on']};--p:{g['pos']};--pm:{g['posm']}"><img src="/assets/img/{g['k']}-key.webp" alt="" {'' if i<4 else 'loading="lazy"'}><span class="lab"><span class="n">{html.escape(g['name'])}</span><small>{durum(g,L)}</small></span></a></li>\n''' for i,g in enumerate(G))
    pk=G[0]
    s=f'''{top(L,f'<a href="#test">{T(L,"Test a game","Oyun test et")}</a>')}
<main><div class="w lead"><h1>{T(L,'Eight games, one developer','Sekiz oyun, tek geliştirici')}</h1><p>{T(L,'Street football gods, forgotten creatures, a very bad shelf. Pick one and look inside.','Sokak futbolu tanrıları, unutulan yaratıklar, çok kötü bir raf. Birini seç, içine bak.')}</p></div>
<ul class="wall">{li}</ul>
<section class="w two" id="test"><div><h2>{T(L,'Play before everyone else','Herkesten önce oyna')}</h2></div><div><p>{T(L,'Every game goes through a closed test on Google Play before release. Pocket Kick is open now, the others will follow one by one.','Her oyun yayından önce Google Play’de kapalı testten geçiyor. Pocket Kick şu an açık, ötekiler sırayla gelecek.')}</p><div class="go"><a class="btn" href="{b}pocket-kick/#test">{T(L,'Join the Pocket Kick test','Pocket Kick testine katıl')}</a></div></div></section>
<section class="fol"><div class="w two"><h2>{T(L,'See what we are making','Neler yaptığımızı izle')}</h2><ul>
<li><a href="https://www.instagram.com/dev_dadwith3/">Instagram<span>dev_dadwith3</span></a></li><li><a href="https://www.youtube.com/@dev.dadwith3">YouTube<span>dev.dadwith3</span></a></li><li><a href="https://www.tiktok.com/@dev.dadwith3">TikTok<span>dev.dadwith3</span></a></li></ul></div></section></main>
{foot(L)}'''
    yaz('/',L,'Dev.DadWith3 · '+T(L,'Mobile games','Mobil oyunlar'),T(L,'Eight mobile games made by one developer: Pocket Kick, Myth Kickers, Brute Ball, Shinecatch, Maze Pals, Last Bid, Mud to Glory and Lost & Balanced.','Tek geliştiriciden sekiz mobil oyun: Pocket Kick, Myth Kickers, Brute Ball, Shinecatch, Maze Pals, Last Bid, Mud to Glory ve Lost & Balanced.'),s)
def oyun(g,L):
    n=html.escape(g['name']); st=adim(g,L); X=lambda t:t[L]
    cta=f'<a class="btn" href="#test">{T(L,"Join the closed test","Kapalı teste katıl")}</a>' if st else f'<a class="btn" href="{"/tr" if L else ""}/#test">{T(L,"See what you can test now","Şu an test edilebilenler")}</a>'
    fe=''.join(f'<div><h3>{X(f)[0]}</h3><p>{X(f)[1]}</p></div>' for f in g['fe'])
    def im(s): w,h=boy(s); return f'<img src="/assets/img/{s}.webp" width="{w}" height="{h}" alt="{n}, {T(L,"game screen","oyun ekranı")}" loading="lazy">'
    vid=f'<video src="/assets/{g["video"]}-{T(L,"en","tr")}.mp4" poster="/assets/img/pk-poster-{T(L,"en","tr")}.webp" width="608" height="1080" controls playsinline preload="none"></video>' if g.get('video') else ''
    lg=f'<a href="privacy/">{T(L,"Privacy Policy","Gizlilik Politikası")}</a><a href="terms/">{T(L,"Terms of Service","Hizmet Şartları")}</a>'+(f'<a href="delete/">{T(L,"Delete account and data","Hesap ve veri silme")}</a>' if legal.silme(g,L) else '')
    test=f'<section class="w two" id="test"><h2>{T(L,"How to join the test","Teste nasıl katılırsın")}</h2><ol class="st">'+''.join(f'<li><span>{x}</span></li>' for x in st)+'</ol></section>' if st else '<div style="height:clamp(28px,4vw,56px)"></div>'
    s=f'''<div class="hero" style="--c:{g['c']};--on:{g['on']}">{top(L)}
<div class="w g"><div class="t"><span class="stt">{durum(g,L)}</span><h1>{n}</h1><p>{X(g['line'])}. {X(g['text'])}</p><div class="go">{cta}</div></div><div class="art" style="--p:{g['pos']}"><img src="/assets/img/{g['k']}-key.webp" alt=""></div></div></div>
<main><section class="w fe">{fe}</section>
<div class="sh{' wide' if g.get('wide') else ''}" tabindex="0" role="region" aria-label="{T(L,'Game screens','Oyun ekranları')}">{vid}{''.join(im(x) for x in g['shots'])}</div>
{test}<nav class="w lg" aria-label="{T(L,'Legal','Yasal')}">{lg}</nav></main>
{foot(L)}'''
    s=s.replace('?. ','? ')
    y=f'/{g["id"]}/'; yaz(y,L,g['name']+' · Dev.DadWith3',X(g['line']),s,f'img/{g["k"]}-key.webp')
    ad={'privacy':(legal.gizlilik,('Privacy Policy','Gizlilik Politikası')),'terms':(legal.sartlar,('Terms of Service','Hizmet Şartları')),'delete':(legal.silme,('Account and data deletion','Hesap ve veri silme'))}
    for k,(f,t) in ad.items():
        m=f(g,L)
        if not m: continue
        m=m.replace('Lost & Balanced','Lost &amp; Balanced')
        yaz(y+k+'/',L,f'{g["name"]} · {t[L]}',f'{g["name"]}: {t[L]}',f'<div class="bar" style="--c:{g["c"]};--on:{g["on"]}">{top(L,f"""<a href="../">{n}</a>""")}</div><main class="w doc">{m}</main>{foot(L)}')
for g in G:
    for q in ('','tr/'): shutil.rmtree(f'{R}/{q}{g["id"]}',ignore_errors=True)
for L in (0,1):
    ana(L)
    for g in G: oyun(g,L)
yol=[p for p in ['/']+[f'/{g["id"]}/' for g in G]]
open(R+'/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{URL}{q}{p}</loc></url>' for p in yol for q in ('','/tr'))+'</urlset>\n')
open(R+'/robots.txt','w').write(f'User-agent: *\nAllow: /\nSitemap: {URL}/sitemap.xml\n')
print('tamam')
