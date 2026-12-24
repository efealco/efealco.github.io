# CLAUDE.md — Efe Alço kişisel websitesi

## Proje
- Statik kişisel portfolyo sitesi. Build adımı yok, bağımlılıklar CDN üzerinden geliyor: Three.js 0.170 (importmap), GSAP 3.12.5 + ScrollTrigger, Lenis 1.1.13, Google Fonts (Fraunces, Inter, JetBrains Mono).
- Çalıştırma: `python3 -m http.server 5173` → http://localhost:5173
  - `file://` ile açılmaz: ES modülleri ve WebGL doku yüklemesi için sunucu gerekiyor.

## Dosya düzeni
- `index.html`: tüm bölümler. Varsayılan metinler Türkçe ve `data-i18n` anahtarlarıyla işaretli.
- `css/style.css`: renk paleti portreden alındı (krem, Akdeniz mavisi, okra, terakota). Responsive kırılım noktaları 1100, 900 ve 560 px.
- `js/main.js` (tek modül):
  - `EN` sözlüğü: TR metinler DOM'dan otomatik okunur, dil tercihi `localStorage.lang` içinde tutulur.
  - `initHero`: portre WebGL shader'ında çizilir. Cover + odak noktası, `depth()` ile elle yazılmış kafa/gövde maskesi, paralaks, fırça dalgası, kaydırırken boya darbesiyle kaybolma.
  - `initObjects`: Hakkımda bölümündeki 3D objeler (pena dahil), sürüklenebilir.
  - `initSphere`: yetenek etiket küresi.
  - `initGuitar`: SVG teller ve Karplus-Strong ses sentezi.
  - `setupScroll`: tüm ScrollTrigger animasyonları. Preloader bitince çalışır.
  - `intro`: preloader ve giriş animasyonu.
- `js/analytics.js`: GoatCounter ziyaret sayacı (panel: https://efealco.goatcounter.com). `main.js`'ten bağımsız. Olaylar: `cv-download`, `email`, `linkedin`, `github-<repo>`, `github-profile`, `demo-<repo>`, `lang-<dil>`, `section-<id>`. Localhost sayılmaz. Demolar ayrı repolarda, içlerinde sayaç yok.
- `assets/avatar.jpg` (masaüstü) ve `assets/avatar-sm.jpg` (<700px): `avatar.png`'den `sips` ile üretildi. Orijinal `avatar.png` kökte duruyor.

## Yayın
- GitHub Pages: https://efealco.github.io (repo `efealco/efealco.github.io`, herkese açık, kaynak `main` dalının kökü). 2026-12-16'da yayına alındı.
- `main` dalına her push siteyi otomatik yeniden yayınlıyor. Ayrı bir build ya da workflow yok.
- Özel alan adı: https://efealco.tech (2026-12-16). Kökteki `CNAME` dosyası bu yüzden var, silinmemeli. HTTPS zorunlu; `www.` ve `efealco.github.io` adresleri `efealco.tech`'e yönleniyor.
- DNS Hostinger'da (ad sunucuları `dns-parking.com`). `@` için GitHub'ın 4 A kaydı (185.199.108-111.153), `www` için `efealco.github.io` CNAME kaydı var. Hostinger'ın eski ALIAS/CDN kaydı silindi. `ftp` A ve MX kayıtları olduğu gibi bırakıldı (e-posta kullanılmıyor).

## Kararlar (2026-12-16)
- İçerik kaynakları: GitHub profili ve repoları (`gh api`) ile kullanıcının yapıştırdığı LinkedIn özeti ve deneyim ekran görüntüsü. LinkedIn otomatik erişimi engelliyor (HTTP 999), içerik için kullanıcıdan isteyin.
- Bölüm sırası: Hero → Hakkımda → Marquee → Ne yapıyorum → Deneyim → Projeler (masaüstünde yatay pinli kaydırma) → Yetenekler → Kod dışında (gitar) → İletişim.
- `.nav` girişi GSAP ile değil, CSS ve `body.nav-in` sınıfıyla yapılıyor. Sebep: GSAP `from` animasyonu `.nav` üzerindeki CSS transition ile çakışıp menüyü ekran dışında bırakıyordu.
- Hero shader'ı sRGB değerlerini olduğu gibi çıkarır (doku `NoColorSpace`, renderer `LinearSRGBColorSpace`). Arka plan rengi bu yüzden `THREE.Color` yerine `Vector3` olarak veriliyor; `THREE.Color` doğrusala çevirip rengi koyulaştırıyor.
- Portre değişirse `depth()` içindeki kafa ve gövde koordinatları yeni görsele göre güncellenmeli.

## Kararlar (2026-12-24)
- `<html class="static">`: JS yoksa, CDN'e ulaşılamazsa ya da açılış 12 sn'de bitmezse gösterilen animasyonsuz sürüm. `<head>` içindeki satır içi betik ve `main.js` içindeki `reveal()` yönetir.
- Proje kartlarının giriş animasyonu `--enter-ry` / `--enter-z` değişkenleriyle yapılıyor. Satır içi transform, fareyle eğilme efektini ezer.
- Menü vurgusu tetikleyicileri `setupScroll` içinde, pinden sonra kuruluyor; pinde `refreshPriority: 1` var. Yoksa Projeler'den sonraki bölümler yanlış hesaplanıyor.
- Nitelik çevirileri: `data-i18n-attr="nitelik:anahtar"`.
- CV: `assets/Efe_Alco_CV.pdf`, telefon numarası bilerek çıkarıldı (repo herkese açık). Güncellerken numaralı sürümü commit etmeyin.
- Canlı demolar `https://efealco.tech/<repo>/` adresinde. Diğer kartlar yalnızca GitHub'a gider.

## Açık konular
- Kullanıcının doğrulaması gereken metinler: Siliconmade açıklaması (unvandan çıkarıldı) ve defia Frontend rolündeki React Native ibaresi (özet metninden çıkarıldı). LinkedIn'deki "...more" kısımlarının tam metni henüz eklenmedi.
- Test: headless Chrome (puppeteer-core, swiftshader) ile 1440x900 ve 390x844 ekran görüntüleri alındı, konsolda hata yok. Gerçek cihazlarda, Safari/Firefox'ta ve ses çalarken test edilmedi.
- GitHub'daki eski `efealco/portfolyo` reposu bu projeden ayrı.
- Hostinger'daki eski web hosting paketi artık bu alan adını sunmuyor. İptal edilip edilmeyeceği kullanıcıya kaldı; alan adı kaydı Hostinger'da yenilenmeli.
- Yerel test için kullanılan puppeteer-core betikleri (`shot.mjs`) oturumun geçici scratchpad klasöründeydi, repoda yok. Gerekirse yeniden yazılmalı.
