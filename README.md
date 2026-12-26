# devdadwith3.github.io

Dev.DadWith3 oyunlarının sitesi: portfolyo, tanıtım sayfaları, yasal sayfalar ve yönetim panelleri.

- Metinler `tools/games.py`, `tools/scenes.py` ve `tools/legal.py` içinde. Değiştirince `python3 tools/build.py` çalıştır (Pillow gerekir). Üretilen sayfalar elle düzenlenmez.
- Oynanabilir sahneler `assets/site.js`, görselleri `assets/oyun/`. Görseller oyunların kendi modellerinden çekildi.
- Bir oyunun kapalı testi açılınca `tools/games.py` içinde `status='test'` yap, `pkg` alanına paket adını yaz.
- `admin/` elle düzenlenir. Panelleri Google girişi ve Firestore kuralları korur.
- Bu repo herkese açıktır: şifre, imza anahtarı, hizmet hesabı dosyası ve oyunların ham ses/model dosyaları buraya konmaz.
- `app-ads.txt` AdMob doğrulaması içindir, silinmez.
