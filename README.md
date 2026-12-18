# Carşılaştır

Araba ile arabayı, motosiklet ile motosikleti yan yana karşılaştıran web sitesi.

## Sayfalar
| Dosya | Açıklama |
|---|---|
| `index.html` | Ana sayfa (animasyonlu giriş, kategoriler, markalar, popüler karşılaştırmalar) |
| `araba.html` | Araba karşılaştırma (marka → model seçimi, fotoğraf, özellik tablosu, favori) |
| `motor.html` | Motosiklet karşılaştırma (marka → model seçimi, özellik tablosu, ehliyet sınıfı, favori) |
| `arac.html` | Araç detay sayfası (?id= ile tek bir araba veya motorun tüm özellikleri) |
| `favoriler.html` | Favorilerim (kayıtlı arabalar, motorlar ve karşılaştırmalar; filtreleme ve silme) |
| `hakkinda.html` | Hakkında |
| `404.html` | Sayfa bulunamadı |

## Klasör yapısı
```
css/style.css      Tüm stiller (bölüm bölüm açıklamalı)
js/main.js            Ortak JavaScript (mobil menü, animasyon, favoriler)
js/veri-arabalar.js   Araba markaları, modelleri ve özellikleri
js/veri-motorlar.js   Motosiklet markaları, modelleri ve özellikleri
js/veri-fotograflar.js Fotoğraf sahipleri ve lisans bilgileri
js/karsilastir.js     Karşılaştırma sayfalarının çalışması (araba ve motor ortak)
js/favoriler.js       Favorilerim sayfasının çalışması
js/arac.js            Araç detay sayfasının çalışması
js/vitrin.js          Ana sayfadaki rastgele VS kutusu
img/favicon.svg    Site ikonu
img/logolar/       Marka logoları (SVG)
img/arabalar/      Araba fotoğrafları (WebP)
img/motorlar/      Motor fotoğrafları (WebP)
robots.txt         Arama motoru ayarları
sitemap.xml        Site haritası
```

## Kullanılan teknolojiler
- HTML5 (anlamsal etiketler: header, nav, main, section, footer)
- CSS3 (değişkenler, grid, flexbox, animasyonlar)
- JavaScript (kütüphanesiz)
- Favoriler tarayıcıdaki `localStorage` içinde saklanır

## SEO ve hız
- Her sayfada ayrı başlık, açıklama, canonical ve Open Graph etiketleri
- schema.org yapılandırılmış veri, robots.txt, sitemap.xml
- Harici font veya kütüphane yok, görseller WebP + lazy loading
- Animasyonlar yalnızca transform/opacity ile yapılır (kayma olmaz)
- "Hareketi azalt" tercihine saygı gösterilir
- Lighthouse (mobil): Performans 100, Erişilebilirlik 100, SEO 100

## Desteklenen cihazlar ve tarayıcılar
- Telefon (iPhone, Android), tablet (iPad), Windows ve Mac bilgisayarlar
- Chrome, Edge, Safari ve Firefox'un güncel sürümleri (Safari 15 ve üzeri)
- 320 px genişliğindeki küçük telefonlardan geniş ekranlara kadar yana taşma olmadan çalışır
- Dokunmatik ekranlarda butonlar ve linkler parmakla rahat basılacak büyüklüktedir

## GitHub Pages'te yayınlama
1. Bu klasördeki dosyaları `carsilastir` adlı bir GitHub deposuna yükleyin.
2. Settings → Pages → Branch: `main` → Save.
3. Tüm dosyalarda `kullaniciadi` yazan yerleri kendi GitHub kullanıcı adınızla değiştirin
   (index.html, diğer .html dosyaları, robots.txt, sitemap.xml).

## Yeni model eklerken
1. `js/veri-arabalar.js` veya `js/veri-motorlar.js` içine modeli ekleyin.
2. Fotoğrafı `img/arabalar/` veya `img/motorlar/` içine `<id>.webp` (800x500) ve `<id>-k.webp` (360x225) olarak koyun, sahibini `js/veri-fotograflar.js` dosyasına yazın.
3. `index.html` içindeki model ve marka sayılarını güncelleyin.

## Google Analytics
Domain alındıktan sonra eklenecek. Sayfa hızını düşürmemek için etiket `async` olarak yüklenmeli.

## Fiyatlar
Sitedeki sıfır ve 2. el fiyatları **tahminidir**, resmi liste fiyatı değildir.

## Kaynaklar
- Marka logoları: Simple Icons (CC0). Logolar ilgili markaların tescilli işaretleridir.
