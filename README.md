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
- **Araç detay sayfası** (`arac.html?id=<id>`): Tek araba veya motorun tüm özellikleri, fiyatları, favori ve karşılaştırma butonları. Sayfa başlığı ve açıklaması dinamik olarak ayarlanır.
- **Ana sayfa:** Hareketli giriş ve rastgele VS kutusu (her yenilemede yarı yarıya araba VS araba veya motor VS motor, fotoğraflı). Kartlara tıklayınca detay sayfası, VS rozetine tıklayınca karşılaştırma açılır. Ayrıca kategori kartları, marka listesi ve 6 popüler karşılaştırma var.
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
arac.html             Araç detay sayfası (?id=)
ara.html              Araç Bul: arama, filtre, sıralama, 2 araç seçip karşılaştırma
favoriler.html        Favorilerim
hakkinda.html         Hakkında + gizlilik + iletişim
404.html              Sayfa bulunamadı (mutlak /carsilastir/... yolları kullanır)
robots.txt, sitemap.xml
README.md
css/style.css         Tüm stiller (numaralı bölümler; 14 = detay sayfası, 15 = Araç Bul + ana sayfa arama)
js/main.js            Ortak: mobil menü, reveal animasyonu, Favoriler + bildirimGoster, footer yılı
js/veri-arabalar.js   ARABA_MARKALARI (12 marka, 106 model) + ARABA_OZELLIKLERI
js/veri-motorlar.js   MOTOR_MARKALARI (10 marka, 92 model) + MOTOR_OZELLIKLERI
js/veri-fotograflar.js FOTOGRAF_KAYNAKLARI: fotoğrafı olan model id'leri
js/karsilastir.js     Karşılaştırma sayfalarının ortak mantığı
js/arac.js            Detay sayfası
js/vitrin.js          Ana sayfa rastgele VS kutusu
js/ara.js             Araç Bul sayfası
js/favoriler.js       Favorilerim sayfası
img/favicon.svg
img/kategori-araba.webp  Ana sayfa kategori kartı: BMW M5 E60, arka planı silinmiş (518x214)
img/kategori-motor.webp  Ana sayfa kategori kartı: BMW S 1000 RR, arka planı silinmiş (372x370)
img/logolar/*.svg     21 marka logosu
img/arabalar/         <id>.webp (800x450) + <id>-k.webp (400x225), şu an 35 model
img/motorlar/         Aynı düzen, şu an 32 model
```

**Script yükleme sırası önemlidir:**
- `main.js` → `veri-*.js` → `veri-fotograflar.js` → sayfa scripti.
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
- **Model genişletme:** Her markaya en bilinen 4-5 model daha eklendi (59 araba, 50 motor). Toplam 106 araba + 92 motor = 198 model. Togg'a T10F sedan sürümleri eklendi. Yeni sınıflar: Pick-up (araba), Cruiser, Supermoto, Enduro (motor).
- **Araç Bul sayfası:** Arama, filtreler, sıralama ve 2 araç seçip karşılaştırma eklendi. Menüye ve alt bilgiye "Araç Bul" linki, ana sayfaya hızlı arama kutusu kondu.
- **Sitemap:** `arac.html` sitemap'e eklendi. Tüm sayfalara og:image eklendi.

## 5. Eksik kalan işler

**Öncelikli**
1. Kalan fotoğraflar: 71 araba ve 60 motor (hangilerinin eksik olduğu §6'daki tablolarda [F] işareti olmayanlar) (kullanıcı buldukça gönderecek, bkz. §9 "Fotoğraf ekleme").
2. Domain/GitHub kullanıcı adı belli olunca `kullaniciadi` yer tutucusunu değiştirmek (bkz. §7).
3. **SEO sorunu:** tüm detay sayfaları tek bir canonical (`arac.html`) paylaşıyor ve içerik JS ile üretiliyor.
   - Öneri: her araç için statik sayfa üretmek, örn. `araba/bmw-320i.html`.
   - Popüler karşılaştırmalar için de statik sayfa üretmek.
   - Bu sayfaları sitemap'e eklemek.
4. Google Analytics (domain alındıktan sonra), KVKK çerez bildirimi ve Gizlilik metninin güncellenmesi.

**İleride**
- Yıllık yakıt maliyeti hesaplayıcı.
- Detay sayfasında "benzer araçlar".
- Fiyat ve özelliklerin resmi TR fiyat listelerinden doğrulanması ve "son güncelleme" tarihi.
- Düz e-posta yerine iletişim formu.
- Gerçek iPhone/Mac'te Safari testi (Safari burada test edilemedi; yalnızca Chromium var).
- İsteğe bağlı: 3'lü karşılaştırma, açık tema.

## 6. Marka ve model planı

**Mevcut veriler.** [F] fotoğrafı olan, ⚡ elektrikli, PHEV plug-in hibrit modelleri gösterir.

| Araba markası (id) | Modeller |
|---|---|
| BMW (bmw) | 320i [F], 520i [F], M3 Competition [F], M5 [F, PHEV], X5 xDrive40i [F], 118i, X1 sDrive18i, X3 20 xDrive, i4 eDrive40 ⚡, iX1 eDrive20 ⚡ |
| Mercedes-Benz (mercedes) | A 200 [F], C 200 [F], E 200 [F], AMG C 63 S E Performance [F, PHEV], CLA 200, GLA 200, GLC 200 4MATIC, S 450 4MATIC, EQA 250+ ⚡ |
| Audi (audi) | A3 Sportback 35 TFSI [F], A4 40 TFSI [F], A6 40 TDI [F], RS 6 Avant performance [F], Q2 35 TFSI, Q3 35 TFSI, A5 Sedan 2.0 TFSI, Q5 40 TDI quattro, Q4 e-tron 45 ⚡ |
| Toyota (toyota) | Yaris 1.5 Hybrid [F], Corolla Sedan 1.8 Hybrid [F], C-HR 1.8 Hybrid [F], RAV4 2.5 Hybrid AWD-i, Yaris Cross 1.5 Hybrid, Corolla Cross 1.8 Hybrid [F], Camry 2.5 Hybrid [F], Hilux 2.8 D-4D 4x4 [F], bZ4X FWD [F] ⚡ |
| Renault (renault) | Clio 1.0 TCe 90, Taliant 1.0 TCe 90, Megane Sedan 1.3 TCe 140, Austral 1.3 Mild Hybrid 160 [F], Clio E-Tech Full Hybrid 145, Captur 1.3 Mild Hybrid 160, Symbioz E-Tech Full Hybrid 145, Rafale E-Tech Full Hybrid 200, Megane E-Tech EV60 220 ⚡ |
| Fiat (fiat) | Egea Sedan 1.6 Multijet [F], Egea Cross 1.5 Hybrid, 500 1.0 Hybrid, Doblo 1.5 BlueHDi, Egea Hatchback 1.4 Fire 95, Grande Panda 1.2 Hybrid, 600 1.2 Hybrid, 500e 42 kWh ⚡, Fiorino Combi 1.3 Multijet |
| Volkswagen (volkswagen) | Polo 1.0 TSI 95, Golf 1.5 eTSI 150, Passat 1.5 eTSI 150, T-Roc 1.5 TSI 150, Tiguan 1.5 eTSI 150, Taigo 1.0 TSI 110, Golf GTI 2.0 TSI 265 [F], Caddy 2.0 TDI 122, Touareg 3.0 V6 TDI 286, ID.4 Pro ⚡ |
| Hyundai (hyundai) | i20 1.0 T-GDI 100, Bayon 1.0 T-GDI 100, Elantra 1.6 MPI, Tucson 1.6 T-GDI 48V [F], i10 1.2 MPI, i30 1.5 MPI, Kona 1.6 Hybrid, Santa Fe 1.6 T-GDI Hybrid 4x4, IONIQ 5 84 kWh RWD [F] ⚡ |
| Peugeot (peugeot) | 208 1.2 PureTech 100, 2008 1.2 PureTech 130, 308 1.2 PureTech 130, 3008 1.2 Hybrid 136 [F], e-208 51 kWh ⚡, 408 1.2 Hybrid 136 [F], 5008 1.2 Hybrid 136, 508 1.6 PureTech 225, Rifter 1.5 BlueHDi 130 |
| Dacia (dacia) | Sandero Stepway 1.0 TCe 90, Jogger 1.0 TCe 110, Duster 1.2 TCe 130 Hibrit [F], Sandero 1.0 TCe 90, Spring Electric 65 ⚡, Jogger Hybrid 140, Duster 1.2 TCe 130 4x4 [F], Bigster Hybrid 155 |
| Tesla (tesla) | Model 3 Arkadan İtiş [F] ⚡, Model 3 Long Range AWD [F] ⚡, Model Y Arkadan İtiş ⚡, Model 3 Performance ⚡, Model Y Long Range AWD ⚡, Model Y Performance ⚡, Model S Plaid ⚡, Model X Plaid ⚡ |
| Togg (togg) | T10X V1 Standart Menzil [F] ⚡, T10X V2 Uzun Menzil [F] ⚡, T10X V2 4More [F] ⚡, T10X V1 Uzun Menzil [F] ⚡, T10F V1 Standart Menzil ⚡, T10F V2 Uzun Menzil ⚡, T10F V2 4More ⚡ |

| Motor markası (id) | Modeller |
|---|---|
| Yamaha (yamaha) | MT-07, YZF-R7 [F], MT-09 [F], Tracer 9 GT [F], NMAX 125 [F], YZF-R25, YZF-R1, XMAX 250, TMAX 560, Ténéré 700 |
| Honda (honda) | CB650R [F], CBR650R, NC750X [F], CRF1100L Africa Twin [F], PCX 125 [F], CB750 Hornet, XL750 Transalp, CBR1000RR-R Fireblade SP, Forza 250, X-ADV 750 |
| Suzuki (suzuki) | GSX-8S [F], V-Strom 800DE [F], GSX-S1000 [F], Hayabusa, GSX-8R, SV650, GSX-S1000GT, V-Strom 1050DE, Burgman 400 |
| Ducati (ducati) | Monster [F], Scrambler Icon [F], Multistrada V4 S [F], Panigale V4, Panigale V2, Streetfighter V4 S, Diavel V4, Hypermotard 950, DesertX |
| BMW Motorrad (bmw-motorrad) | G 310 R [F], F 900 R [F], R 1300 GS [F], S 1000 RR, G 310 GS, F 900 GS, S 1000 R, R 12 nineT, C 400 X |
| KTM (ktm) | 390 Duke [F], 790 Duke [F], 890 Adventure [F], 1390 Super Duke R, 250 Duke, RC 390, 390 Adventure R, 990 Duke, 1290 Super Adventure S |
| Kawasaki (kawasaki) | Z650 [F], Ninja 650 [F], Z900 [F], Versys 650 [F], Ninja ZX-10R, Ninja 500, Ninja ZX-6R, Z900RS, Z H2, Versys 1000 S |
| Triumph (triumph) | Speed 400 [F], Trident 660 [F], Street Triple 765 RS, Tiger 900 GT [F], Scrambler 400 X, Tiger Sport 660, Speed Triple 1200 RS, Bonneville T120, Tiger 1200 GT Pro |
| Husqvarna (husqvarna) | Svartpilen 401, Vitpilen 401 [F], Svartpilen 801 [F], Norden 901 [F], Svartpilen 125, Vitpilen 801, 701 Supermoto, 701 Enduro, Norden 901 Expedition |
| Vespa (vespa) | Primavera 125 [F], Sprint 150 [F], GTS 300 Super, Primavera 150, GTS 125 Super, GTV 300, GTS 310 SuperSport, Sei Giorni 300 |

**Kararlar ve planlar**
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
- **Ana sayfa sayıları elle güncellenir:** 198 Model, 22 Marka, 2 Kategori statik yazılıdır. Model veya marka eklenince `index.html` güncellenmelidir.
- **Fiyatlar:** Sıfır ve 2. el fiyatları **tahminidir**, sitede de böyle belirtilir.

## 8. Domain ve yayınlama süreci

1. GitHub'da `carsilastir` adlı depo açılır ve dosyalar yüklenir.
2. Settings → Pages → Branch: `main` / root → Save. Adres: `https://<kullanici>.github.io/carsilastir/`.
3. Tüm `.html` dosyaları, `robots.txt` ve `sitemap.xml` içindeki `kullaniciadi` gerçek kullanıcı adıyla değiştirilir.
   - Etkilenen alanlar: canonical, og:url, og:image, schema.org ve sitemap adresleri.
4. **Domain alınınca:**
   - Depoya `CNAME` dosyası eklenir, DNS ayarları yapılır.
   - Adresler `https://<domain>/` olarak güncellenir.
   - `404.html` içindeki `/carsilastir/...` mutlak yolları `/...` yapılır.
5. **Domain sonrası Google Analytics:**
   - GA4 etiketi `async` olarak eklenir ki PageSpeed puanı düşmesin.
   - KVKK uyumlu çerez onayı eklenir, Hakkında → Gizlilik metni güncellenir.
6. Google Search Console'a site ve `sitemap.xml` eklenir.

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

**Araç Bul kuralları** (`ara.js`)
- Yakıt grupları: `phev: true` → Plug-in hibrit; "Elektrik" → Elektrik; "Dizel" → Dizel; "Hibrit" → Hibrit; geri kalanı (hafif hibrit dahil) → Benzin.
- Ehliyet: A1 = "A1 / B"; A2 uyumlu = A1 + A2 + "A (A2 kısıtlı sürümü var)". Yeni ehliyet metni eklenirse `ehliyetUygun()` güncellenmeli.
- Sıralamada değeri olmayan araç (ör. elektrikli arabada yakıt tüketimi) sona gider. PHEV de tüketim sıralamasında sona konur.
- Kasa/sınıf seçenekleri veriden otomatik çıkar; yeni kasa tipi eklemek için HTML'e dokunmak gerekmez.
- Bütçe seçenekleri `ara.html` içinde elle yazılıdır.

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
