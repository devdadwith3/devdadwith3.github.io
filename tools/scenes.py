# Oynanabilir sahnelerin metinleri ve iskeletleri. Davranışları assets/site.js içinde.
import json,html
T=lambda L,e,t:(e,t)[L]
A='/assets/oyun/'
img=lambda n,c='':f'<img class="{c}" src="{A}{n}.webp" alt="" draggable="false">' if c else f'<img src="{A}{n}.webp" alt="" draggable="false">'
def pic(n,c='bg',lazy=True): return f'<picture class="{c}"><source media="(max-aspect-ratio:3/4)" srcset="{A}{n}-p.webp"><img src="{A}{n}-w.webp" alt="" draggable="false"></picture>'
KALE='<svg class="kale" viewBox="0 0 470 250" aria-hidden="true"><path d="M40 34L430 34L452 250M40 34L18 250" fill="none" stroke="#ffffff66" stroke-width="5"/><g stroke="#fff9" stroke-width="2.5">'+''.join(f'<path d="M{12+i*27.9:.0f} 8V246"/>' for i in range(17))+''.join(f'<path d="M10 {8+i*26}H460"/>' for i in range(10))+'</g><path d="M10 250V10H460V250" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/></svg>'
def sahne(g,L,tek=False,baslik='h2',alt=''):
    k={'pocket-kick':'pk','myth-kickers':'mk','brute-ball':'bb','shinecatch':'sc','maze-pals':'mp','final-bid':'fb','mud-to-glory':'mg','lost-and-balanced':'lb'}[g['id']]
    M={};ip='';kat='';son=''
    if k=='pk':
        M=dict(gol=T(L,'Goals: #','Gol: #'),isik=T(L,'LIGHT SPEED!','IŞIK HIZI!'),g=T(L,'GOOOAL!','GOOOL!'),dis=T(L,'OVER THE BAR','AUTA GİTTİ')); ip=T(L,'Tap when the needle is on green','İğne yeşildeyken dokun')
        kat=f'<div class="bg"></div><div class="cim"></div>{KALE}{img("pk-zeus","oy")}{img("top","top0")}'
        son=f'<button class="bar" type="button"><b>{T(L,"Shoot!","Şut!")}<span>{M["gol"].replace("#","0")}</span></b><i><u></u></i></button>'
    if k=='mk':
        ip=T(L,'Tap the sky to use the power','Gücü kullanmak için gökyüzüne dokun'); kat=pic('mk-bg')+img('mk-zeus','dev')
        son='<div class="cip" role="group" aria-label="'+T(L,'Legends','Efsaneler')+'">'+''.join(f'<button type="button" data-k="{a}" aria-pressed="{"true" if a=="zeus" else "false"}">{T(L,e,t)}</button>' for a,e,t in (('zeus','Zeus','Zeus'),('anka','Phoenix','Anka'),('kaos','Chaos','Kaos'),('titan','Titan','Titan'),('golem','Golem','Golem'),('kraken','Kraken','Kraken')))+'</div>'
    if k=='bb':
        M=dict(v=T(L,['POW!','BAM!','CRACK!','OOF!','WHAM!'],['GÜM!','PAT!','ÇAT!','KÜT!','BAM!']),geri=T(L,'ROUND TWO!','İKİNCİ RAUNT!')); ip=T(L,'Punch him. He can take it.','Yumruğu indir. O dayanır.'); kat=pic('bb-bg')+img('bb-idle','adm nef'); son=f'<div class="can">{T(L,"RED","KIZIL")}<i><u></u></i></div>'
    if k=='sc':
        M=dict(s=T(L,'Remembered: # of 5','Hatırlayan: # / 5'),b=T(L,'THEY REMEMBER!','HATIRLADILAR!')); ip=T(L,'Move the lantern. Find five friends.','Feneri gezdir. Beş dostu bul.')
        Y=[('sc-1','Cindercub',11,61,20,46),('sc-2','Leaveret',72,60,78,41),('sc-3','Cumulamb',88,78,80,62),('sc-4','Axodrop',33,57,42,38),('sc-5','Bricklehog',57,55,24,61)]
        kat=pic('sc-renk')+pic('sc-gri','bg gri')+''.join(f'<img class="yr" src="{A}{n}.webp" alt="" draggable="false" style="{v}"><span class="isim" style="{v}">{a}</span>' for n,a,v in ((n,a,f'--x:{x}%;--y:{y}%;--mx:{p}%;--my:{q}%') for n,a,x,y,p,q in Y)); son=f'<div class="sayi">{M["s"].replace("#","0")}</div>'
    if k=='mp':
        D=[('Toy Castle','Oyuncak Kalesi','#e8473f'),('Blue Cistern','Mavi Sarnıç','#1f9fc4'),('Mirror Mansion','Aynalı Köşk','#8a63d8'),('Clock Tower','Saat Kulesi','#b8692e'),('Paper Land','Kâğıt Ülke','#f2f0e6')]
        M=dict(d=[d[L] for d in D]); ip=T(L,'Tap a door to step inside','Bir kapıya dokun, içeri gir'); kat=f'<div class="bg">{img("mp-w0")}</div>'+''.join(f'<img class="dun" data-src="{A}mp-w{i+1}.webp" alt="" draggable="false">' for i in range(5))
        son='<div class="kapilar" role="group" aria-label="'+T(L,'Doors','Kapılar')+'">'+''.join(f'<button type="button" style="--d:{d[2]};--i:{i}" aria-pressed="false" aria-label="{d[L]}"><i></i>{d[L]}</button>' for i,d in enumerate(D))+'</div>'
    if k=='fb':
        M=dict(s=T(L,'SOLD!','SATILDI!'),n=T(L,'A teapot with a genie. Legendary.','İçinde cin olan demlik. Efsane.'),t=T(L,'Tap it to get it dirty again','Yeniden kirletmek için dokun'),i=T(L,'Rub the teapot clean','Demliği ovarak temizle'),a=T(L,'highest bid','en yüksek teklif')); ip=M['i']
        kat=pic('fb-temiz')+pic('fb-kir','bg kir')+f'<div class="kap"></div>{img("fb-firca","firca")}'; son=f'<div class="teklif"><b>$12</b><small>{M["a"]}</small></div>'
    if k=='mg':
        M=dict(k=T(L,['9,000 seats','14,000 seats','20,000 seats','28,000 seats'],['9.000 koltuk','14.000 koltuk','20.000 koltuk','28.000 koltuk']),z=T(L,'GLORY!','ZAFER!')); ip=T(L,'Drag the slider to build your ground','Stadını büyütmek için sürgüyü çek')
        kat=''.join(img(f'mg-{i}','st') for i in range(1,5)); son=f'<div class="kay"><label for="mg{L}">{T(L,"Your stadium","Senin stadın")}<output>{M["k"][0]}</output></label><input id="mg{L}" type="range" min="0" max="100" value="0" aria-label="{T(L,"Stadium size","Stat büyüklüğü")}"></div>'
    if k=='lb':
        M=dict(s=T(L,'Balanced: #','Dengede: #'),d=T(L,'THE SHELF FELL!','RAF İNDİ!'),i=T(L,'STEADY!','USTA İŞİ!')); ip=T(L,'Tap left or right to drop the bag','Bavulu bırakmak için sağa ya da sola dokun'); kat='<div class="bg"></div>'; son=f'<div class="sira">{T(L,"Next","Sıradaki")}<img src="{A}lb-valiz.webp" alt=""><b>{M["s"].replace("#","0")}</b></div>'
    hit='' if k in('fb','mg','mp') else '<div class="hit"></div>'
    if k=='mg': kat=f'{kat}'
    d=html.escape(json.dumps(M,ensure_ascii=False),quote=True)
    return f'''<section class="sc s-{k}{' tek' if tek else ''}" id="{g['id']}" data-s="{k}" data-m="{d}">{kat}{hit}<div class="kar"></div><div class="ip">{ip}</div>
<div class="pn"><{baslik} class="ad">{html.escape(g['name'])}</{baslik}><p>{g['line'][L]}{'' if g['line'][L][-1] in '?!' else '.'}</p>{alt}</div>{son}</section>'''
