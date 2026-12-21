# Carşılaştır

Araba ile arabayı, motosiklet ile motosikleti yan yana karşılaştıran Türkçe, statik web sitesi.
Bu dosya projeye yeni bir oturumda kaldığı yerden devam edebilmek için hazırlanmıştır.

---

## 1. Amaç ve özellikler

**Amaç:** Türkiye'de satılan araba ve motosikletleri teknik özellik ve tahmini fiyata göre hızlıca, sade bir arayüzle karşılaştırmak. Üyelik yok, sunucu yok.

**Özellikler**
- **Karşılaştırma** (`araba.html`, `motor.html`): Önce marka, sonra model seçilir. İki araç yan yana gösterilir: fotoğraf, özellik tablosu, her satırda kazanan vurgusu ve özet.
- **Paylaşılabilir link:** `araba.html?a=<id>&b=<id>` (seçimle birlikte adres `history.replaceState` ile güncellenir). `?marka=<id>` markayı önceden seçer.
- **Araç Bul** (`ara.html`): Tüm araba ve motorlarda arama ve filtreleme.
  - Arama Türkçe harf ve büyük/küçük harf farkını yok sayar ("doblo" = "Doblò", "mercedes c200" = "C 200").
  - Filtreler: kategori, marka, kasa/sınıf, yakıt (yalnızca araba), ehliyet (yalnızca motor: A1, A2 uyumlu), bütçe (en fazla).
  - Sıralama: önerilen, fiyat (artan/azalan), güç, yakıt tüketimi, model yılı.
  - Filtreler adrese yazılır (`ara.html?q=golf&fiyat=2000000`), böylece arama linki paylaşılabilir.
  - Kartlarda "+ Karşılaştır" ile aynı kategoriden 2 araç seçilir; alttaki çubuktan karşılaştırma açılır.
  - Ana sayfadaki hızlı arama kutusu da `ara.html?q=` adresine gider (JavaScript gerekmez).
- **Araç detay sayfası** (`arac/<id>.html`): Tek araba veya motorun tüm özellikleri, fiyatları, favori ve karşılaştırma butonları, yakıt hesaplayıcı, paylaş butonları ve o aracın karşılaştırma linkleri. Eski adres `arac.html?id=<id>` de çalışır (canonical statik sayfayı gösterir).
- **Ayrı karşılaştırma sayfaları** (`karsilastir/<a>-vs-<b>.html`, 186 sayfa): Google'ın bulabilmesi için her sayfanın kendi başlığı, açıklaması ve önceden yazılmış HTML'i var. Seçilen çiftler: ana sayfadaki 6 popüler karşılaştırma + her model için fiyatı en yakın 2 rakip (aynı kasa/sınıf, farklı marka). "Araçları değiştir" linki dinamik `araba.html?a=&b=` sayfasına gider.
- **Yakıt maliyeti hesaplayıcı** (`js/yakit.js`): Aylık km ve benzin/dizel/elektrik birim fiyatı girilir; aylık ve yıllık masraf ile iki araç arasındaki fark gösterilir. Değerler tarayıcıda (`carsilastir-yakit`) saklanır. Varsayılan fiyatlar `yakit.js` başındaki `VARSAYILAN` nesnesindedir (tahmini, Aralık 2026).
- **Paylaş butonları** (`main.js` → `Paylas`): WhatsApp, telefonda "Diğer uygulamalar" (paylaşım menüsü), bilgisayarda "Bağlantıyı kopyala". Paylaşılan adres her zaman statik sayfadır (varsa). WhatsApp önizlemesinde sayfa başlığı, açıklama ve yanında küçük kare logo çıkar.
- **Son baktıkların** (ana sayfa, `js/son-bakilanlar.js`): Açılan son 8 araç ve karşılaştırma tarayıcıda (`carsilastir-son`) saklanır ve ana sayfada fotoğraflı kartlar olarak gösterilir. Telefonda yana kaydırılır, "Temizle" ile silinir. Liste boşsa bölüm görünmez. Kayıt: `arac.js`, `karsilastir.js` ve ayrı karşılaştırma sayfalarındaki `data-son-bakilan` (main.js → `SonBakilanlar`). "A vs B" ile "B vs A" tek kayıt sayılır.
- **Google'da sayfa yolu:** Üretilen araç ve karşılaştırma sayfalarında BreadcrumbList (schema.org) var; arama sonucunda "Carşılaştır › Araba › BMW 320i" gibi yol görünebilir.
- **404 sayfası:** Arama kutusu, ana sayfa/araba/motor linkleri ve 6 popüler karşılaştırma. Domain alınınca buradaki `/carsilastir/` yolları da `/` yapılmalı.
- **Etkinlik takibi:** main.js 8. bölüm ve `olayGonder()`; karsilastirma_yapildi, whatsapp_paylas, baglanti_paylas, favori_eklendi, yakit_hesaplandi, arama_yapildi, vs_tiklandi (yalnızca çerez izni verilince).
- **Google Analytics + çerez izni (KVKK):** `main.js` bölüm 7. Kimlik `ANALYTICS_KIMLIGI` sabitine yazılır (`G-...`). Analytics yalnızca ziyaretçi "Kabul et" derse yüklenir; seçim `carsilastir-cerez` anahtarında saklanır. Bildirim sayfa yüklendikten sonra eklenir ve sabit konumdadır (PageSpeed'i etkilemez). Hakkında → "Gizlilik ve çerezler" bölümünde tercih değiştirme butonu var. Kimlik boşsa hiçbir şey olmaz.
- **"Görseller temsilidir" notu:** her fotoğrafın altında ve tüm sayfaların footer'ında, son güncelleme tarihiyle birlikte.
- **Ana sayfa:** Hareketli giriş ve rastgele VS kutusu (her yenilemede yarı yarıya araba VS araba veya motor VS motor, fotoğraflı). Kartlara tıklayınca detay sayfası, VS rozetine tıklayınca karşılaştırma açılır. İkinci araç, birincinin ayrı sayfası olan rakiplerinden seçilir; böylece rozet çoğunlukla `karsilastir/<a>-vs-<b>.html` sayfasına gider (index.html bu yüzden `veri-sayfalar.js`'i de yükler). Ayrıca kategori kartları, marka listesi ve 6 popüler karşılaştırma var.
- **Favoriler** (`favoriler.html`): Araba, motor ve karşılaştırmalar kaydedilir; filtreleme ve silme yapılabilir. Veriler `localStorage`'da tutulur.
- **Elektrikli / PHEV desteği:**
  - Elektrikli araçlarda kWh/100 km, menzil ve batarya gösterilir.
  - PHEV ile benzinli araç arasında yakıt tüketimine kazanan verilmez ve "*" notu eklenir.
- **Motorlarda** ehliyet sınıfı (A1/A2/A), sele yüksekliği, motor hacmi gibi özel alanlar var.
- **Hakkında sayfası:** Site tanıtımı, verilerin tahmini olduğu, fotoğrafların temsili olduğu, logo lisansı, gizlilik ve iletişim (tunakilic6060@gmail.com).

## 2. Teknolojiler

- **HTML5:** Anlamsal etiketler.
- **CSS3:** Değişkenler, grid, flexbox, aspect-ratio ve tek tek `translate`/`scale` özellikleri.
- **Vanilla JavaScript:** Kütüphane yok, framework yok, build adımı yok.
- **Font:** Harici font yok, sistem font yığını (`system-ui, -apple-system, "Segoe UI", Roboto…`) kullanılıyor.
- **Görseller:** WebP (fotoğraflar), SVG (logolar ve ikon).
- **Veri:** JS dosyalarında global sabitler olarak duruyor. Sayfalar JS ile çizilir, metinler `guvenli()` ile HTML-escape edilir.
- **Hedef barındırma:** GitHub Pages.

## 3. Dosya ve klasör yapısı

```
index.html            Ana sayfa (giriş + rastgele VS, kategoriler, markalar, popüler karşılaştırmalar)
araba.html            Araba karşılaştırma   (<section data-kategori="araba">)
motor.html            Motor karşılaştırma   (<section data-kategori="motor">)
arac.html             Araç detay sayfası şablonu (?id=); betik bu dosyadan statik sayfa üretir
arac/<id>.html        ÜRETİLİR: 132 statik araç sayfası
karsilastir/<a>-vs-<b>.html  ÜRETİLİR: 186 statik karşılaştırma sayfası
betikler/sayfa-uret.js  Statik sayfa, veri-sayfalar.js ve sitemap.xml üreticisi (Node, bağımlılık yok)
betikler/domain-ayarla.js  Domain'i tüm dosyalara yazar, CNAME oluşturur, sayfaları yeniden üretir
ara.html              Araç Bul: arama, filtre, sıralama, 2 araç seçip karşılaştırma
favoriler.html        Favorilerim
hakkinda.html         Hakkında + gizlilik + iletişim
404.html              Sayfa bulunamadı (mutlak /carsilastir/... yolları kullanır)
robots.txt, sitemap.xml   (sitemap ÜRETİLİR)
site.webmanifest      Android "Ana ekrana ekle" bilgisi (ad, renk, simgeler)
README.md
css/style.css         Tüm stiller (numaralı bölümler; 14 = detay sayfası, 15 = Araç Bul + ana sayfa arama)
js/main.js            Ortak: mobil menü, reveal animasyonu, Favoriler + bildirimGoster, footer yılı
js/veri-arabalar.js   ARABA_MARKALARI (12 marka, 72 model) + ARABA_OZELLIKLERI
js/veri-motorlar.js   MOTOR_MARKALARI (10 marka, 60 model) + MOTOR_OZELLIKLERI
js/veri-fotograflar.js FOTOGRAF_KAYNAKLARI: fotoğrafı olan model id'leri
js/karsilastir.js     Karşılaştırma sayfalarının ortak mantığı (sonucHtml betikte de kullanılır)
js/yakit.js           Yakıt maliyeti hesaplayıcı (YakitHesap)
js/son-bakilanlar.js  Ana sayfa "Son baktıkların" bölümü
js/veri-sayfalar.js   ÜRETİLİR: STATIK_KARSILASTIRMALAR (paylaş linki için statik sayfa listesi)
js/arac.js            Detay sayfası
js/vitrin.js          Ana sayfa rastgele VS kutusu
js/ara.js             Araç Bul sayfası
js/favoriler.js       Favorilerim sayfası
img/favicon.svg
img/paylas-logo.jpg   Tüm sayfaların paylaşım görseli (og:image, 400x400 kare, beyaz zeminde logo + yazı). Kare olduğu için WhatsApp onu yazının yanında küçük gösterir; JPG çünkü WhatsApp WebP'yi her telefonda göstermez. twitter:card = summary.
img/apple-touch-icon.png  iPhone ana ekran simgesi (180x180, köşesiz kare; iOS köşeleri kendisi yuvarlar)
img/ikon-192.png, img/ikon-512.png  Android simgeleri (manifest'te; 512 maskable olarak da kullanılır)
img/kategori-araba.webp  Ana sayfa kategori kartı: BMW M5 E60, arka planı silinmiş (518x214)
img/kategori-motor.webp  Ana sayfa kategori kartı: BMW S 1000 RR, arka planı silinmiş (372x370)
img/logolar/*.svg     21 marka logosu
img/arabalar/         <id>.webp (800x450) + <id>-k.webp (400x225), şu an 72 model (tüm arabalar)
img/motorlar/         Aynı düzen, şu an 60 model (tüm motorlar)
```

**Script yükleme sırası önemlidir:**
- `main.js` → `veri-*.js` → `veri-fotograflar.js` → (`veri-sayfalar.js`) → `yakit.js` → sayfa scripti.
- index.html'de bu dosyalar (`veri-arabalar`, `veri-motorlar`, `veri-fotograflar`, `vitrin`) `<head>` içinde `defer` ile yüklenir; diğer sayfalarda `</body>` öncesinde yüklenir.

## 4. Tamamlanan işler

- **İlk hata düzeltmeleri:** araba/motor SEO metnindeki eksik `</p>` kapatıldı, `claude:search` meta etiketi silindi, kullanılmayan `img/logo.svg` silindi, geçici sayaç kodu kaldırıldı.
- **Yeni markalar:**
  - Araba: Volkswagen, Hyundai, Peugeot, Dacia, Tesla, Togg.
  - Motor: Kawasaki, Triumph, Husqvarna, Vespa.
  - Hepsinin logoları eklendi.
- **Eksik veri desteği:** İki değer de boşsa satır gizlenir. Tek değer eksikse "—" yazılır ve kazanan seçilmez.
- **Elektrikli araç alanları:** `elektrikTuketim`, `menzil`, `batarya`. Ayrıca PHEV mantığı eklendi (`phev: true`, `haric: 'phev'`).
- **Detay sayfası:** `arac.html` + `arac.js` yazıldı. Karşılaştırma kartına "Tüm özellikleri gör →" linki, favoriler kartlarına detay linki eklendi.
- **Ana sayfa VS kutusu:** `vitrin.js` ile rastgele ve fotoğraflı hale geldi; araba ve motor karşılaştırmaları sırayla (rastgele) gelir. Kartlar detay sayfasına, VS rozeti karşılaştırmaya gider. JS çalışmazsa statik BMW 320i – Mercedes C 200 görünür.
- **Kategori kartları:** Kullanıcının ekran görüntüsündeki tasarıma göre yeniden yapıldı (koyu zemin, ışık parlaması, ızgara deseni, dekupe araç görseli).
- **Hakkında sayfası:** Yeniden yazıldı (gizlilik ve iletişim dahil).
- **Fotoğraflar:**
  - Önce Wikimedia'dan indirilen fotoğraflar kullanıldı, sonra tümü silindi.
  - Yerlerine kullanıcının gönderdiği yazısız fotoğraflar konuldu (16 araba).
  - Stüdyo (koyu showroom) tarzı 20 araba fotoğrafı eklendi: M5, C 63, X5, RS 6, C-HR, A6 eskilerinin yerine geçti; Golf GTI, 3008, 408, Model 3, T10X, Austral, Egea, Duster, Tucson, Corolla Cross, Camry, Hilux, bZ4X, IONIQ 5 yeni. Görünüşü aynı olan sürümler aynı fotoğrafı kullanır (Model 3 + Model 3 LR, tüm T10X sürümleri, Duster + Duster 4x4). Kaynak görseller 4:3, alttan biraz kırpılarak 16:9 yapıldı.
  - Kullanıcının gönderdiği 33 motor fotoğrafı modellere eşlendi (32 model; iki Vespa Sprint fotoğrafı aynıydı, biri kullanıldı).
- **Cihaz uyumu:** Mobil, tablet ve masaüstü test edildi (Chromium, 9 sayfa × 9 ekran boyutu, 320 px dahil). Yana taşma, JS hatası ve küçük dokunma alanı sayısı 0. Dokunmatik cihazlarda hover efektleri kapalı.
- **Model düzeni (en son karar, geçerli olan bu):** Her markada 6 model = **3 güncel model** (önce fotoğraflılar, yoksa Türkiye'de en çok satanlar) + **Türkiye'de yollarda en çok görülen 3 eski model**. Fotoğraflı olup bu yüzden çıkan modeller: BMW M3, M5; Mercedes C 63; Audi RS 6; Toyota Corolla Cross, Camry, Hilux; Dacia Duster 4x4; Yamaha Tracer 9 GT; Honda NC750X; Kawasaki Versys 650 (fotoğrafları da silindi, git geçmişinde duruyor). Kullanıcının gönderdiği 19 stüdyo fotoğrafı (Renault, Fiat, Toyota, BMW 116d, Mercedes ve Audi eski modelleri) eklendi; 6 fotoğraf bir sonraki kasayı gösterdiği için modeller fotoğrafa uyduruldu: Megane 4 Sedan → Megane 4 Hatchback, C 180 W204 → W205, A 180 d W176 → W177, A3 8V → A3 Sedan 8Y, A4 B8 → B9, A6 C7 → C8 (id'ler de değişti). Aynı kuralla Peugeot 308 (2012) → 308 1.2 PureTech 130 (2022) oldu. Araba fotoğraflarının ikinci partisi (20 adet: Fiat Punto Evo, VW, Hyundai, Peugeot, Dacia, Tesla 2023) eklendi. Togg 2023'ten beri satıldığı için 6 güncel model; Tesla'da "eski" = 2023 sürümleri.
- **Sadeleştirme (önceki adım):** Her markada **6 model**. Fotoğrafı olan modeller kaldı, fotoğrafsızlar çıkarıldı; boşluklar Türkiye'de en bilinen eski modellerle (2006-2018, Tesla'da 2021-2023) dolduruldu. Toplam 72 araba + 60 motor = 132 model. Toyota'da 7 fotoğraflı model vardı, bZ4X çıkarıldı (fotoğrafı da silindi). Togg'un eski modeli olmadığı için 4 T10X + 2 T10F (fotoğrafsız) kaldı. Eski modellerde `fiyat: null` (satışta değil), sadece `ikinciEl` var.
- **Model genişletme (sonra sadeleştirildi):** Her markaya en bilinen 4-5 model daha eklendi (59 araba, 50 motor). Toplam 106 araba + 92 motor = 198 model. Togg'a T10F sedan sürümleri eklendi. Yeni sınıflar: Pick-up (araba), Cruiser, Supermoto, Enduro (motor).
- **Araç Bul sayfası:** Arama, filtreler, sıralama ve 2 araç seçip karşılaştırma eklendi. Menüye ve alt bilgiye "Araç Bul" linki, ana sayfaya hızlı arama kutusu kondu.
- **Sitemap:** `arac.html` sitemap'e eklendi. Tüm sayfalara og:image eklendi.
- **Aralık 2026 önerileri:** "Görseller temsilidir" + son güncelleme notu, 132 araç + 186 karşılaştırma statik sayfası (betikle), yakıt maliyeti hesaplayıcı, WhatsApp/paylaş butonları. Favoriler sayfasında da kartın her yerine basınca araç/karşılaştırma açılır.

## 5. Eksik kalan işler

**Öncelikli**
1. Fotoğraflar tamam: 132 modelin hepsinde fotoğraf var (72 araba, 60 motor). KTM 200 Duke fotoğrafı yeni kasaya (2017+) benziyor. Not: Tesla Model Y (2025) fotoğrafı eski (2023) ön tasarımı gösteriyor; yeni kasa fotoğrafı gelirse değiştirilmeli.
2. Domain alınınca `node betikler/domain-ayarla.js <domain>` çalıştırmak (bkz. §8).
3. **Veri değişince sayfaları yeniden üret:** `veri-*.js`, `index.html` popüler karşılaştırmaları, `arac.html` veya `karsilastir.js`/`yakit.js` değişirse proje klasöründe `node betikler/sayfa-uret.js` çalıştır. `arac/`, `karsilastir/`, `js/veri-sayfalar.js` ve `sitemap.xml` baştan yazılır (elle düzenleme yapma).
4. Google Analytics (domain alındıktan sonra), KVKK çerez bildirimi ve Gizlilik metninin güncellenmesi.

**İleride**
- Detay sayfasında "benzer araçlar".
- Fiyat ve özelliklerin resmi TR fiyat listelerinden doğrulanması (footer'daki "son güncelleme" tarihi her veri güncellemesinde değiştirilmeli).
- Düz e-posta yerine iletişim formu.
- Gerçek iPhone/Mac'te Safari testi (Safari burada test edilemedi; yalnızca Chromium var).
- İsteğe bağlı: 3'lü karşılaştırma, açık tema.

## 6. Marka ve model planı

**Mevcut veriler.** [F] fotoğrafı olan, ⚡ elektrikli, * artık satılmayan eski modelleri gösterir.

| Araba markası (id) | Modeller |
|---|---|
| BMW (bmw) | 320i [F], 520i [F], X5 xDrive40i [F], 320d (E90) [F] *, 520d (F10) [F] *, 116d (F20) [F] * |
| Mercedes-Benz (mercedes) | A 200 [F], C 200 [F], E 200 [F], C 180 (W205) [F] *, E 250 CDI (W212) [F] *, A 180 d (W177) [F] * |
| Audi (audi) | A3 Sportback 35 TFSI [F], A4 40 TFSI [F], A6 40 TDI [F], A3 Sedan 30 TFSI (8Y) [F] *, A4 2.0 TDI (B9) [F] *, A6 Sedan 2.0 TDI (C8) [F] * |
| Toyota (toyota) | Yaris 1.5 Hybrid [F], Corolla Sedan 1.8 Hybrid [F], C-HR 1.8 Hybrid [F], Corolla 1.4 D-4D (E150) [F] *, Corolla 1.6 (E170) [F] *, Auris 1.4 D-4D [F] * |
| Renault (renault) | Clio 1.0 TCe 90 [F], Megane Sedan 1.3 TCe 140 [F], Austral 1.3 Mild Hybrid 160 [F], Clio 4 1.5 dCi [F] *, Fluence 1.5 dCi [F] *, Megane 4 Hatchback 1.5 dCi [F] * |
| Fiat (fiat) | Egea Sedan 1.6 Multijet [F], Egea Cross 1.5 Hybrid [F], Doblo 1.5 BlueHDi [F], Linea 1.3 Multijet [F] *, Albea 1.4 [F] *, Punto Evo 1.3 Multijet [F] * |
| Volkswagen (volkswagen) | Polo 1.0 TSI 95 [F], Golf GTI 2.0 TSI 265 [F], Passat 1.5 eTSI 150 [F], Golf 7 1.6 TDI [F] *, Passat B8 1.6 TDI [F] *, Jetta 1.6 TDI [F] * |
| Hyundai (hyundai) | i20 1.0 T-GDI 100 [F], Tucson 1.6 T-GDI 48V [F], IONIQ 5 84 kWh RWD [F] ⚡, Accent Blue 1.6 CRDi [F] *, Accent Era 1.5 CRDi [F] *, Getz 1.3 [F] * |
| Peugeot (peugeot) | 208 1.2 PureTech 100 [F], 3008 1.2 Hybrid 136 [F], 408 1.2 Hybrid 136 [F], 206 1.4 [F] *, 301 1.6 HDi [F] *, 308 1.2 PureTech 130 (2022) [F] * |
| Dacia (dacia) | Sandero Stepway 1.0 TCe 90 [F], Duster 1.2 TCe 130 Hibrit [F], Jogger 1.0 TCe 110 [F], Sandero 1.5 dCi (2014) [F] *, Logan MCV 1.5 dCi [F] *, Duster 1.5 dCi 4x4 (2012) [F] * |
| Tesla (tesla) | Model 3 Arkadan İtiş [F] ⚡, Model 3 Long Range AWD [F] ⚡, Model Y Arkadan İtiş [F] ⚡, Model 3 RWD (2023) [F] ⚡ *, Model Y RWD (2023) [F] ⚡ *, Model Y Long Range (2023) [F] ⚡ * |
| Togg (togg) | T10X V1 Standart Menzil [F] ⚡, T10X V2 Uzun Menzil [F] ⚡, T10X V2 4More [F] ⚡, T10X V1 Uzun Menzil [F] ⚡, T10F V1 Standart Menzil [F] ⚡, T10F V2 Uzun Menzil [F] ⚡ |

| Motor markası (id) | Modeller |
|---|---|
| Yamaha (yamaha) | NMAX 125 [F], MT-09 [F], YZF-R7 [F], YZF-R25 (2016) [F] *, MT-07 (2016) [F] *, YBR 125 [F] * |
| Honda (honda) | PCX 125 [F], CB650R [F], CRF1100L Africa Twin [F], CBR250R [F] *, CBF 150 [F] *, CB600F Hornet [F] * |
| Suzuki (suzuki) | GSX-8S [F], V-Strom 800DE [F], GSX-S1000 [F], GSX-R600 (2011) [F] *, Hayabusa (2010) [F] *, V-Strom 650 (2014) [F] * |
| Ducati (ducati) | Monster [F], Scrambler Icon [F], Multistrada V4 S [F], Monster 696 [F] *, Panigale 1199 (2013) [F] *, Diavel (2012) [F] * |
| BMW Motorrad (bmw-motorrad) | G 310 R [F], F 900 R [F], R 1300 GS [F], R 1200 GS (2010) [F] *, S 1000 RR (2010) [F] *, F 800 GS [F] * |
| KTM (ktm) | 390 Duke [F], 790 Duke [F], 890 Adventure [F], 200 Duke [F] *, RC 390 (2015) [F] *, 125 Duke (2014) [F] * |
| Kawasaki (kawasaki) | Z650 [F], Ninja 650 [F], Z900 [F], Ninja 250R [F] *, Ninja 300 (2015) [F] *, Z750 (2010) [F] * |
| Triumph (triumph) | Speed 400 [F], Trident 660 [F], Tiger 900 GT [F], Street Triple 675 [F] *, Bonneville (2010) [F] *, Tiger 800 XC [F] * |
| Husqvarna (husqvarna) | Vitpilen 401 [F], Svartpilen 801 [F], Norden 901 [F], Svartpilen 401 (2018) [F] *, Vitpilen 701 [F] *, 701 Supermoto (2016) [F] * |
| Vespa (vespa) | Primavera 125 [F], Sprint 150 [F], GTS 300 Super [F], LX 125 [F] *, S 125 [F] *, GTS 250 i.e. [F] * |

**Kararlar ve planlar**
- **Her markada 6 model** tutulur: 3 güncel + 3 Türkiye'de çok kullanılan eski model. Yeni model zamanla eklenecek; eklenirken Türkiye'de bilinen ve tercihen fotoğrafı olan modeller seçilmeli.
- **Eski modeller:** Adında nesil/yıl yazar (ör. "320d (E90)", "Golf 7 1.6 TDI", "MT-07 (2016)"). Sıfır fiyatı yerine "Satışta değil" görünür; listelerde ve Araç Bul'da 2. el fiyatı kullanılır, yanında "(2. el)" yazar.
- **BMW M5 E60:** Yalnızca ana sayfa kategori kartında kullanılır. Karşılaştırma verisine **eklenmez**.
- **BMW S 1000 RR fotoğrafı:** Ana sayfa kartındaki görsel yalnızca orada kullanılır. Karşılaştırma bölümüne eklenmez.
- **Motor fotoğraf eşleştirmesi:** Kullanıcının gönderdiği motor fotoğraflarının adı yoktu; model görsel olarak tanınıp eşlendi (ör. teal jantlı Yamaha → MT-09, Z650 yazılı → Z650, iki silindirli gri Husqvarna → Svartpilen 801). Yanlış eşleşme fark edilirse dosya adı değiştirilerek düzeltilir.
- **Fotoğraflar:** Kullanıcı buldukça gönderir, gelenler ilgili modele eklenir. Yeni fotoğraf seti gelirse eskiler silinip yenileri konur.
- **Logolar:**
  - Simple Icons'tan (CC0) alınır ve `fill="#e8ecf5"` ile renklendirilir.
  - Togg, Kawasaki ve Triumph için Simple Icons'ta uygun logo olmadığından baş harfli daire (monogram) SVG kullanılıyor.
- **Eklenebilecek markalar (öneri, henüz karar verilmedi):**
  - Araba: Honda, Kia, Ford, Skoda, Nissan, Opel, Citroën.
  - Motor: Benelli, CFMoto, Royal Enfield, Aprilia.

## 7. Tasarım kararları

- **Renkler:**
  - Koyu lacivert tema: `--bg #0b1020`, `--surface #151d35`, `--text #e8ecf5`.
  - Vurgu turuncu `--accent #ff6a24`, ikinci renk mavi `--blue #4f8cff`.
  - Motor kategorisi kartında ışık parlaması mavi, arabada turuncu.
- **Sade ve hızlı:** Harici kütüphane, font ve ikon seti yok. Kod okunaklı ve bölüm bölüm açıklamalı olmalı (kullanıcı isteği).
- **Fotoğraflar:**
  - Hepsi **16:9**. Fotoğraf kutularında sabit `aspect-ratio: 16/9` kullanılır, böylece sayfa kayması (CLS) olmaz.
  - Fotoğrafı olmayan modelde araç silüeti (SVG) gösterilir.
- **Kategori kartları:**
  - Koyu `--bg-2` zemin, radyal `--isik` parlaması, `::before` ızgara deseni, `::after` alt gradyan ve dekupe araç görseli.
  - Masaüstünde araba görseli %72 genişlikte, motor %50.
  - Mobilde (≤760 px) kart 360 px yüksekliğinde.
- **VS kutusu:**
  - Her açılışta %50 araba, %50 motor. Seçilen kategoride uygun çift yoksa diğeri kullanılır.
  - Araba havuzu: fotoğrafı olan ve PHEV olmayan arabalar. Elektrikli elektrikliyle, yakıtlı yakıtlıyla eşleşir. Gösterilen: Güç, Hızlanma, Tüketim.
  - Motor havuzu: fotoğrafı olan motorlar. Scooter scooterla, diğerleri kendi aralarında eşleşir. Gösterilen: Güç, Ağırlık, Tüketim (motorlarda hızlanma verisi yok).
  - İki araç her zaman farklı markadan seçilir.
  - Çubuk hesabı:
    - Yüksek değerin iyi olduğu özelliklerde `değer/maks × 90`.
    - Düşük değerin iyi olduğu özelliklerde `min/değer × 90`.
  - Hızlanma ve tüketim 1 ondalıkla yazılır.
- **Fotoğraflar "temsilidir":** Kullanıcının gönderdiği görseller birebir model olmayabilir (ör. 520i görseli 3 Serisi'ne, E200 görseli C Serisi'ne benziyor). Hakkında sayfasında bu yazıyor. Fotoğraf altı yazısı yalnızca `yazar` bilgisi varsa gösterilir.
- **Animasyonlar:**
  - Yalnızca `transform`/`opacity` kullanılır.
  - Hover ile büyüme/yükselme efektleri `@media (hover:hover)` içinde.
  - "Hareketi azalt" tercihine uyulur.
- **Dokunma alanları:** En az ~44 px (footer linkleri ve detay linki padding ile büyütüldü).
- **Ana sayfa sayıları elle güncellenir:** 132 Model, 22 Marka, 2 Kategori statik yazılıdır. Model veya marka eklenince `index.html` güncellenmelidir.
- **Fiyatlar:** Sıfır ve 2. el fiyatları **tahminidir**, sitede de böyle belirtilir.

## 8. Domain ve yayınlama süreci

**Domain:** `carşılaştır.com` (Turhost). İnternetteki yazılışı (punycode): `xn--carlatr-tfbd96bd.com`. Adreslerde ve `CNAME` dosyasında bu yazılış kullanılır; tarayıcı kullanıcıya Türkçe gösterir. 1. adım uygulandı (Aralık 2026).

1. **Domain'i ayarla** (proje klasöründe, bir kez):
   ```
   node betikler/domain-ayarla.js carsilastir.com
   ```
   - Tüm sayfalarda, `robots.txt` ve `sitemap.xml`'de `kullaniciadi.github.io/carsilastir` adresi `https://<domain>/` olur (canonical, og:url, og:image, schema.org).
   - `404.html`'deki `/carsilastir/...` yolları `/...` olur.
   - GitHub Pages için `CNAME` dosyası yazılır, araç/karşılaştırma sayfaları yeniden üretilir.
   - Domain değişirse betik yeni domainle tekrar çalıştırılabilir.
2. **GitHub'a yükle:** `carsilastir` adlı **public** depo (ücretsiz GitHub Pages için public gerekir). Dosyalar deponun köküne gelir (`index.html` en üstte).
3. **GitHub Pages'i aç:** Settings → Pages → Source: "Deploy from a branch", Branch: `main` / `(root)` → Save.
4. **Custom domain:** Settings → Pages → Custom domain kutusunda domain görünmeli (CNAME dosyasından gelir) → "Enforce HTTPS" işaretlenir (sertifika birkaç dakika ile 24 saat arasında hazır olur).
5. **DNS (domaini aldığın firmanın paneli):**
   - Kök domain (`carsilastir.com`) için 4 adet **A** kaydı: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` için **CNAME** kaydı: `<github-kullanici-adi>.github.io`
   - DNS'in yayılması birkaç dakika ile 48 saat sürebilir.
6. **Google Search Console:** Site eklenir (Alan adı yöntemi: DNS'e TXT kaydı), `sitemap.xml` gönderilir.
7. **Domain sonrası Google Analytics:**
   - GA4 etiketi `async` olarak eklenir ki PageSpeed puanı düşmesin.
   - KVKK uyumlu çerez onayı eklenir, Hakkında → Gizlilik metni güncellenir.
8. **Sonraki güncellemeler:** Veri değişince `node betikler/sayfa-uret.js` çalıştırılır, değişen dosyalar GitHub'a yüklenir; site 1-2 dakikada güncellenir.

## 9. Dikkat edilmesi gereken teknik detaylar

**Araba veri şeması** (`veri-arabalar.js`)
- Alanlar: `id, ad, seri, kasa, yil, motor, yakit, guc, tork, hizlanma, maksHiz, tuketim, sanziman, cekis, bagaj, uzunluk, agirlik, fiyat, ikinciEl`.
- Elektrikli araçlarda `tuketim: null` olur ve `elektrikTuketim`, `menzil`, `batarya` doldurulur.
- PHEV araçlarda `phev: true` kullanılır (şu an `bmw-m5`, `mercedes-c63`).

**Motor veri şeması** (`veri-motorlar.js`)
- Araba alanlarına benzer, ek olarak `sinif, motorHacmi, silindir, depo, seleYuksekligi, ehliyet` vardır.

**`*_OZELLIKLERI` (karşılaştırma satırları)**
- Her satırda `daha: 'yuksek' | 'dusuk'` kazananı belirler. `daha` yoksa kazanan seçilmez (ör. `batarya`).
- `haric: 'phev'`: araçlardan biri PHEV ise o satırda kazanan seçilmez.

**Diğer kurallar**
- **id kuralı:**
  - Araba: `marka-model`, küçük harf ve tire ile (ör. `vw-golf`, `togg-t10x-v2`).
  - Motor: marka öneki ile (ör. `kawasaki-z900`).
  - id değişirse favoriler, linkler ve fotoğraf dosya adları bozulur.
- **Favoriler:**
  - `localStorage` anahtarı: `carsilastir-favoriler`.
  - Kayıt biçimleri: `araba:<id>`, `motor:<id>`, `karsilastirma:<kategori>:<a>:<b>`.
  - Safari gizli mod için erişim `try/catch` içindedir.
- **URL parametreleri:**
  - `araba.html|motor.html?a=&b=&marka=`
  - `arac.html?id=`: hem araba hem motor id'si alır. Bulunamazsa "Araç bulunamadı" gösterir.

**Fotoğraf ekleme**
1. Görseli 16:9'a kırp (gerekirse ortalamayı ayarla).
2. `img/arabalar/<id>.webp` (800x450) ve `<id>-k.webp` (400x225) olarak kaydet. Motor için `img/motorlar/` kullanılır.
3. `js/veri-fotograflar.js` listesine `'<id>': {}` ekle. Lisanslı bir fotoğrafsa `{ yazar, lisans, link }` doldur.
4. Fotoğrafı olan araba otomatik olarak ana sayfa VS havuzuna girer (PHEV değilse).
- Görseller `loading="lazy"` ile yüklenir ve `width`/`height` değerleri belirtilir.

**Yeni model eklerken**
- Veri dosyasına ekle.
- Gerekirse logo ekle (`img/logolar/<marka-id>.svg`).
- index.html'deki sayıları ve marka listesini güncelle.
- Gerekirse hakkinda.html'deki sayıları ve araba/motor SEO metnini güncelle.

**Fiyat kuralı**
- `fiyat: null` → model artık satılmıyor. Detay ve karşılaştırmada "Satışta değil" / "—" yazar, kazanan seçilmez.
- Kartlar, model listesi, Araç Bul bütçe filtresi ve fiyat sıralaması `fiyat ?? ikinciEl` kullanır.
- Silinen bir modelin id'si favorilerde kalmışsa favoriler sayfasında sessizce görünmez (hata vermez).

**Araç Bul kuralları** (`ara.js`)
- Yakıt grupları: `phev: true` → Plug-in hibrit; "Elektrik" → Elektrik; "Dizel" → Dizel; "Hibrit" → Hibrit; geri kalanı (hafif hibrit dahil) → Benzin.
- Ehliyet: A1 = "A1 / B"; A2 uyumlu = A1 + A2 + "A (A2 kısıtlı sürümü var)". Yeni ehliyet metni eklenirse `ehliyetUygun()` güncellenmeli.
- Sıralamada değeri olmayan araç (ör. elektrikli arabada yakıt tüketimi) sona gider. PHEV de tüketim sıralamasında sona konur.
- Kasa/sınıf seçenekleri veriden otomatik çıkar; yeni kasa tipi eklemek için HTML'e dokunmak gerekmez.
- Bütçe seçenekleri `ara.html` içinde elle yazılıdır.
- Sonuç kartının herhangi bir yerine (fotoğraf, yazılar) basınca aracın sayfası açılır. Bu, başlık linkinin `::after` ile kartın tamamını kaplamasıyla yapılır (CSS bölüm 16, `.kart-link`; Favoriler sayfasında da aynı). "Özellikler" ve "+ Karşılaştır" butonları bu katmanın üstündedir, kendi işlerini yapar. Buton olan kart linkinde hover kayması kapalıdır, yoksa katman butonun içine sıkışır.

**Tarayıcı ve test**
- Tarayıcı hedefi: Chrome, Edge, Firefox ve Safari 15+ güncel sürümleri. `aspect-ratio`, `translate`/`scale` ve `inset` kullanıldığı için daha eski Safari desteklenmez.
- Testler Playwright/Chromium ile yapıldı. Ana kontroller: yana taşma, JS hatası, dokunmatikte 32 px'ten küçük hedef ve mobil menü.

**Git ve teslim**
- Proje klasöründe yerel bir git deposu var (dal `main`). Uzak depo yok, hiçbir şey push edilmedi.
- Teslim zip olarak yapılır. `.git` klasörü zip'e konmaz:
  `zip -qr carsilastir-guncel.zip carsilastir -x 'carsilastir/.git/*'`
- Arka plan silme (kategori görselleri) `rembg` (isnet-general-use) ile yapıldı.

**Görsel hakları**
- Ana sayfadaki M5 görseli bir duvar kâğıdından alınmış olabilir.
- Kullanıcı fotoğrafları yapay zekâ üretimi görünüyor.
- Yayından önce kullanım haklarından emin olunmalı.
