# Efe Alço — Kişisel Website

Build adımı olmayan statik site: `index.html`, `css/style.css`, `js/main.js`, `assets/`.
Three.js, GSAP (ScrollTrigger) ve Lenis CDN üzerinden yüklenir.

## Çalıştırma

ES modülleri ve WebGL dokuları `file://` üzerinden çalışmaz; yerel bir sunucu gerekir:

```bash
python3 -m http.server 5173
# → http://localhost:5173
```

## Yayınlama

GitHub Pages'te `main` dalının kökünden yayında: https://efealco.tech
`main`'e her push siteyi otomatik günceller. Kökteki `CNAME` dosyası özel alan adı için gerekli, silme.

## Öne çıkanlar

- **Hero:** portre özel bir WebGL shader'ında çizilir. Derinlik farkındalıklı paralaks var, imleci fırça dalgaları takip eder, hızlı hareketlerde renk kayması oluşur. Açılışta ve kaydırırken görsel boya darbeleriyle belirip kaybolur.
- **Hakkımda:** Three.js ile yüzen 3D objeler (gitar penası dahil). Sürüklenebilir, tıklayınca sekerler.
- **Projeler:** masaüstünde sabitlenen yatay kaydırma ve 3D tilt/parlama efektli kartlar.
- **Yetenekler:** sürüklenebilir 3D etiket küresi.
- **Kod dışında:** imleçle çalınan gitar telleri (Karplus-Strong sentezi).
- TR/EN dil desteği, özel imleç, manyetik butonlar, `prefers-reduced-motion` desteği.

## İçerik düzenleme

- Metinler `index.html` içinde Türkçe olarak durur. İngilizce karşılıkları `js/main.js` dosyasındaki `EN` sözlüğündedir (anahtar = `data-i18n`).
- Portre: `assets/avatar.jpg` (masaüstü) ve `assets/avatar-sm.jpg` (mobil). Görseli değiştirirsen `js/main.js` içindeki `depth()` fonksiyonunda kafa ve gövde konumlarını yeni görsele göre güncelle.
