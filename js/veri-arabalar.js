/* ==========================================================
   Carşılaştır - Araba verileri
   Yeni marka eklemek için: ARABA_MARKALARI listesine bir nesne ekleyin.
   Yeni model eklemek için: ilgili markanın "modeller" listesine ekleyin.
   Fotoğraf: img/arabalar/<id>.webp (büyük) ve <id>-k.webp (küçük)
   Not: Değerler yaklaşıktır; üretici verileri yıla ve pakete göre değişebilir.
   fiyat    → TAHMİNİ sıfır (yeni) fiyatı, Türk lirası. Artık satılmayan eski modellerde null.
   ikinciEl → TAHMİNİ 2. el fiyatı, Türk lirası. Satıştaki modelde yaklaşık 3 yaşında,
              eski modelde kendi model yılında, ortalama kilometredeki araç içindir.
   Fiyatlar resmi değildir; kampanya, kur ve vergiye göre sık değişir.
   Elektrikli araçlarda tuketim: null yazılır; yerine elektrikTuketim (kWh/100 km),
   menzil (km, WLTP) ve batarya (kWh) girilir.
   phev: true → plug-in hibrit. WLTP yakıt tüketimi şarjlı sürüşe göre ölçüldüğü için
   normal araçlarla tüketim karşılaştırmasında kazanan seçilmez.
   ========================================================== */

const ARABA_MARKALARI = [
  {
    id: 'bmw',
    ad: 'BMW',
    logo: 'img/logolar/bmw.svg',
    modeller: [
      { id: 'bmw-320i', ad: '320i', seri: '3 Serisi', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Benzin', yakit: 'Benzin', guc: 184, tork: 300, hizlanma: 7.1, maksHiz: 235, tuketim: 6.4, sanziman: '8 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 480, uzunluk: 4713, agirlik: 1540, fiyat: 3400000, ikinciEl: 2600000 },
      { id: 'bmw-520i', ad: '520i', seri: '5 Serisi', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 208, tork: 330, hizlanma: 7.5, maksHiz: 230, tuketim: 6.2, sanziman: '8 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 5060, agirlik: 1755, fiyat: 4700000, ikinciEl: 3550000 },
      { id: 'bmw-m3', ad: 'M3 Competition', seri: 'M', kasa: 'Sedan', yil: 2024, motor: '3.0 Çift Turbo 6 Silindir', yakit: 'Benzin', guc: 510, tork: 650, hizlanma: 3.9, maksHiz: 250, tuketim: 10.2, sanziman: '8 ileri M Steptronic', cekis: 'Arkadan itiş', bagaj: 480, uzunluk: 4794, agirlik: 1730, fiyat: 12500000, ikinciEl: 8750000 },
      { id: 'bmw-m5', ad: 'M5', seri: 'M', kasa: 'Sedan', yil: 2025, motor: '4.4 V8 Plug-in Hibrit', yakit: 'Benzin + Elektrik', phev: true, guc: 727, tork: 1000, hizlanma: 3.5, maksHiz: 250, tuketim: 1.7, sanziman: '8 ileri M Steptronic', cekis: 'M xDrive (4x4)', bagaj: 466, uzunluk: 5096, agirlik: 2435, fiyat: 16000000, ikinciEl: 11200000 },
      { id: 'bmw-x5', ad: 'X5 xDrive40i', seri: 'X', kasa: 'SUV', yil: 2024, motor: '3.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 381, tork: 540, hizlanma: 5.4, maksHiz: 250, tuketim: 8.8, sanziman: '8 ileri otomatik', cekis: 'xDrive (4x4)', bagaj: 650, uzunluk: 4935, agirlik: 2165, fiyat: 9500000, ikinciEl: 7200000 },
      { id: 'bmw-320d-e90', ad: '320d (E90)', seri: '3 Serisi', kasa: 'Sedan', yil: 2011, motor: '2.0 Turbo Dizel', yakit: 'Dizel', guc: 184, tork: 380, hizlanma: 7.5, maksHiz: 235, tuketim: 4.7, sanziman: '6 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 460, uzunluk: 4531, agirlik: 1505, fiyat: null, ikinciEl: 1250000 }
    ]
  },
  {
    id: 'mercedes',
    ad: 'Mercedes-Benz',
    logo: 'img/logolar/mercedes.svg',
    modeller: [
      { id: 'mercedes-a200', ad: 'A 200', seri: 'A Serisi', kasa: 'Hatchback', yil: 2024, motor: '1.3 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 163, tork: 270, hizlanma: 8.2, maksHiz: 225, tuketim: 6, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 355, uzunluk: 4419, agirlik: 1430, fiyat: 2950000, ikinciEl: 2250000 },
      { id: 'mercedes-c200', ad: 'C 200', seri: 'C Serisi', kasa: 'Sedan', yil: 2024, motor: '1.5 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 204, tork: 300, hizlanma: 7.3, maksHiz: 246, tuketim: 6.4, sanziman: '9G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 455, uzunluk: 4751, agirlik: 1640, fiyat: 3700000, ikinciEl: 2800000 },
      { id: 'mercedes-e200', ad: 'E 200', seri: 'E Serisi', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 204, tork: 320, hizlanma: 7.5, maksHiz: 240, tuketim: 7, sanziman: '9G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 540, uzunluk: 4949, agirlik: 1860, fiyat: 5300000, ikinciEl: 4050000 },
      { id: 'mercedes-c63', ad: 'AMG C 63 S E Performance', seri: 'AMG', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Plug-in Hibrit', yakit: 'Benzin + Elektrik', phev: true, guc: 680, tork: 1020, hizlanma: 3.4, maksHiz: 280, tuketim: 6.9, sanziman: 'AMG 9 ileri MCT', cekis: '4MATIC+ (4x4)', bagaj: 279, uzunluk: 4842, agirlik: 2111, fiyat: 12000000, ikinciEl: 8400000 },
      { id: 'mercedes-c180-w204', ad: 'C 180 (W204)', seri: 'C Serisi', kasa: 'Sedan', yil: 2012, motor: '1.6 Turbo Benzin', yakit: 'Benzin', guc: 156, tork: 250, hizlanma: 8.9, maksHiz: 223, tuketim: 6.6, sanziman: '7G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 475, uzunluk: 4591, agirlik: 1475, fiyat: null, ikinciEl: 1150000 },
      { id: 'mercedes-e250-w212', ad: 'E 250 CDI (W212)', seri: 'E Serisi', kasa: 'Sedan', yil: 2012, motor: '2.1 Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 500, hizlanma: 7.5, maksHiz: 242, tuketim: 5.3, sanziman: '7G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 540, uzunluk: 4868, agirlik: 1735, fiyat: null, ikinciEl: 1450000 }
    ]
  },
  {
    id: 'audi',
    ad: 'Audi',
    logo: 'img/logolar/audi.svg',
    modeller: [
      { id: 'audi-a3', ad: 'A3 Sportback 35 TFSI', seri: 'A3', kasa: 'Hatchback', yil: 2024, motor: '1.5 TFSI Turbo', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 8.4, maksHiz: 232, tuketim: 6, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4352, agirlik: 1395, fiyat: 2600000, ikinciEl: 2000000 },
      { id: 'audi-a4', ad: 'A4 40 TFSI', seri: 'A4', kasa: 'Sedan', yil: 2023, motor: '2.0 TFSI Turbo', yakit: 'Benzin', guc: 204, tork: 320, hizlanma: 7.1, maksHiz: 241, tuketim: 6.4, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 460, uzunluk: 4762, agirlik: 1500, fiyat: 3500000, ikinciEl: 2650000 },
      { id: 'audi-a6', ad: 'A6 40 TDI', seri: 'A6', kasa: 'Sedan', yil: 2023, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 400, hizlanma: 7.6, maksHiz: 246, tuketim: 5, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4939, agirlik: 1700, fiyat: 5000000, ikinciEl: 3800000 },
      { id: 'audi-rs6', ad: 'RS 6 Avant performance', seri: 'RS', kasa: 'Station Wagon', yil: 2024, motor: '4.0 V8 Çift Turbo', yakit: 'Benzin (hafif hibrit)', guc: 630, tork: 850, hizlanma: 3.4, maksHiz: 250, tuketim: 12.4, sanziman: '8 ileri tiptronic', cekis: 'quattro (4x4)', bagaj: 565, uzunluk: 4995, agirlik: 2075, fiyat: 17000000, ikinciEl: 11900000 },
      { id: 'audi-a3-8v', ad: 'A3 Sportback 1.6 TDI (8V)', seri: 'A3', kasa: 'Hatchback', yil: 2015, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 250, hizlanma: 10.5, maksHiz: 200, tuketim: 4.1, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4310, agirlik: 1295, fiyat: null, ikinciEl: 1050000 },
      { id: 'audi-a4-b8', ad: 'A4 2.0 TDI (B8)', seri: 'A4', kasa: 'Sedan', yil: 2012, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 143, tork: 320, hizlanma: 9.4, maksHiz: 216, tuketim: 4.8, sanziman: 'Multitronic CVT', cekis: 'Önden çekiş', bagaj: 480, uzunluk: 4701, agirlik: 1540, fiyat: null, ikinciEl: 1000000 }
    ]
  },
  {
    id: 'toyota',
    ad: 'Toyota',
    logo: 'img/logolar/toyota.svg',
    modeller: [
      { id: 'toyota-yaris', ad: 'Yaris 1.5 Hybrid', seri: 'Yaris', kasa: 'Hatchback', yil: 2024, motor: '1.5 Hibrit', yakit: 'Hibrit', guc: 116, tork: 141, hizlanma: 9.7, maksHiz: 175, tuketim: 3.8, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 286, uzunluk: 3940, agirlik: 1130, fiyat: 1650000, ikinciEl: 1350000 },
      { id: 'toyota-corolla', ad: 'Corolla Sedan 1.8 Hybrid', seri: 'Corolla', kasa: 'Sedan', yil: 2024, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 140, tork: 185, hizlanma: 9.1, maksHiz: 180, tuketim: 4.5, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 471, uzunluk: 4630, agirlik: 1370, fiyat: 1800000, ikinciEl: 1500000 },
      { id: 'toyota-chr', ad: 'C-HR 1.8 Hybrid', seri: 'C-HR', kasa: 'SUV', yil: 2024, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 140, tork: 185, hizlanma: 9.9, maksHiz: 170, tuketim: 4.8, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 364, uzunluk: 4362, agirlik: 1455, fiyat: 2050000, ikinciEl: 1700000 },
      { id: 'toyota-corolla-cross', ad: 'Corolla Cross 1.8 Hybrid', seri: 'Corolla Cross', kasa: 'SUV', yil: 2025, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 140, tork: 185, hizlanma: 9.9, maksHiz: 175, tuketim: 5.1, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 433, uzunluk: 4460, agirlik: 1440, fiyat: 2200000, ikinciEl: 1850000 },
      { id: 'toyota-camry', ad: 'Camry 2.5 Hybrid', seri: 'Camry', kasa: 'Sedan', yil: 2025, motor: '2.5 Hibrit', yakit: 'Hibrit', guc: 230, tork: 221, hizlanma: 8.3, maksHiz: 180, tuketim: 4.5, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 524, uzunluk: 4915, agirlik: 1595, fiyat: 3300000, ikinciEl: 2700000 },
      { id: 'toyota-hilux', ad: 'Hilux 2.8 D-4D 4x4', seri: 'Hilux', kasa: 'Pick-up', yil: 2025, motor: '2.8 Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 500, hizlanma: 10.7, maksHiz: 175, tuketim: 8.9, sanziman: '6 ileri otomatik', cekis: '4x4', bagaj: null, uzunluk: 5325, agirlik: 2125, fiyat: 2600000, ikinciEl: 2200000 }
    ]
  },
  {
    id: 'renault',
    ad: 'Renault',
    logo: 'img/logolar/renault.svg',
    modeller: [
      { id: 'renault-austral', ad: 'Austral 1.3 Mild Hybrid 160', seri: 'Austral', kasa: 'SUV', yil: 2024, motor: '1.3 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 158, tork: 270, hizlanma: 9.9, maksHiz: 200, tuketim: 6.4, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4510, agirlik: 1530, fiyat: 2300000, ikinciEl: 1900000 },
      { id: 'renault-symbol', ad: 'Symbol 1.2', seri: 'Symbol', kasa: 'Sedan', yil: 2012, motor: '1.2 Benzin', yakit: 'Benzin', guc: 75, tork: 107, hizlanma: 14.5, maksHiz: 162, tuketim: 6, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 506, uzunluk: 4261, agirlik: 1020, fiyat: null, ikinciEl: 420000 },
      { id: 'renault-clio4', ad: 'Clio 4 1.5 dCi', seri: 'Clio', kasa: 'Hatchback', yil: 2015, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.7, maksHiz: 178, tuketim: 3.6, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 300, uzunluk: 4062, agirlik: 1150, fiyat: null, ikinciEl: 650000 },
      { id: 'renault-fluence', ad: 'Fluence 1.5 dCi', seri: 'Fluence', kasa: 'Sedan', yil: 2013, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 240, hizlanma: 11.5, maksHiz: 190, tuketim: 4.4, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4622, agirlik: 1350, fiyat: null, ikinciEl: 600000 },
      { id: 'renault-megane4-sedan', ad: 'Megane 4 Sedan 1.5 dCi', seri: 'Megane', kasa: 'Sedan', yil: 2018, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 260, hizlanma: 11.4, maksHiz: 190, tuketim: 3.8, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 503, uzunluk: 4632, agirlik: 1360, fiyat: null, ikinciEl: 900000 },
      { id: 'renault-captur-2016', ad: 'Captur 1.5 dCi (2016)', seri: 'Captur', kasa: 'Crossover', yil: 2016, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 13.1, maksHiz: 171, tuketim: 3.7, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 377, uzunluk: 4122, agirlik: 1250, fiyat: null, ikinciEl: 700000 }
    ]
  },
  {
    id: 'fiat',
    ad: 'Fiat',
    logo: 'img/logolar/fiat.svg',
    modeller: [
      { id: 'fiat-egea', ad: 'Egea Sedan 1.6 Multijet', seri: 'Egea', kasa: 'Sedan', yil: 2024, motor: '1.6 Multijet Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 320, hizlanma: 9.8, maksHiz: 200, tuketim: 4.6, sanziman: '6 ileri DCT', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4532, agirlik: 1340, fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'fiat-albea', ad: 'Albea 1.4', seri: 'Albea', kasa: 'Sedan', yil: 2008, motor: '1.4 Benzin', yakit: 'Benzin', guc: 77, tork: 115, hizlanma: 13, maksHiz: 165, tuketim: 7.1, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 515, uzunluk: 4186, agirlik: 1050, fiyat: null, ikinciEl: 280000 },
      { id: 'fiat-linea', ad: 'Linea 1.3 Multijet', seri: 'Linea', kasa: 'Sedan', yil: 2012, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 95, tork: 200, hizlanma: 12.5, maksHiz: 180, tuketim: 4.5, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4560, agirlik: 1250, fiyat: null, ikinciEl: 450000 },
      { id: 'fiat-punto-evo', ad: 'Punto Evo 1.3 Multijet', seri: 'Punto', kasa: 'Hatchback', yil: 2011, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 95, tork: 200, hizlanma: 11.9, maksHiz: 182, tuketim: 4.2, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 275, uzunluk: 4065, agirlik: 1180, fiyat: null, ikinciEl: 380000 },
      { id: 'fiat-doblo-2013', ad: 'Doblo 1.3 Multijet (2013)', seri: 'Doblo', kasa: 'MPV', yil: 2013, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 200, hizlanma: 15.5, maksHiz: 161, tuketim: 5.2, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 790, uzunluk: 4390, agirlik: 1440, fiyat: null, ikinciEl: 520000 },
      { id: 'fiat-fiorino-2013', ad: 'Fiorino Combi 1.3 Multijet (2013)', seri: 'Fiorino', kasa: 'MPV', yil: 2013, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 75, tork: 190, hizlanma: 16.5, maksHiz: 155, tuketim: 4.5, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 360, uzunluk: 3864, agirlik: 1190, fiyat: null, ikinciEl: 420000 }
    ]
  },
  {
    id: 'volkswagen',
    ad: 'Volkswagen',
    logo: 'img/logolar/volkswagen.svg',
    modeller: [
      { id: 'vw-golf-gti', ad: 'Golf GTI 2.0 TSI 265', seri: 'Golf', kasa: 'Hatchback', yil: 2025, motor: '2.0 TSI Turbo', yakit: 'Benzin', guc: 265, tork: 370, hizlanma: 5.9, maksHiz: 250, tuketim: 7, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 374, uzunluk: 4289, agirlik: 1460, fiyat: 3600000, ikinciEl: 2800000 },
      { id: 'vw-polo-2015', ad: 'Polo 1.4 TDI (2015)', seri: 'Polo', kasa: 'Hatchback', yil: 2015, motor: '1.4 TDI Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 230, hizlanma: 11.5, maksHiz: 182, tuketim: 3.6, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 280, uzunluk: 3972, agirlik: 1150, fiyat: null, ikinciEl: 720000 },
      { id: 'vw-golf7', ad: 'Golf 7 1.6 TDI', seri: 'Golf', kasa: 'Hatchback', yil: 2015, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 250, hizlanma: 10.5, maksHiz: 196, tuketim: 4.1, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4255, agirlik: 1300, fiyat: null, ikinciEl: 1000000 },
      { id: 'vw-jetta', ad: 'Jetta 1.6 TDI', seri: 'Jetta', kasa: 'Sedan', yil: 2013, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 105, tork: 250, hizlanma: 11.6, maksHiz: 190, tuketim: 4.4, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 510, uzunluk: 4644, agirlik: 1350, fiyat: null, ikinciEl: 700000 },
      { id: 'vw-passat-b8', ad: 'Passat B8 1.6 TDI', seri: 'Passat', kasa: 'Sedan', yil: 2016, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 120, tork: 250, hizlanma: 10.7, maksHiz: 206, tuketim: 4.2, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 586, uzunluk: 4767, agirlik: 1460, fiyat: null, ikinciEl: 1250000 },
      { id: 'vw-tiguan-2014', ad: 'Tiguan 1.4 TSI (2014)', seri: 'Tiguan', kasa: 'SUV', yil: 2014, motor: '1.4 TSI Turbo', yakit: 'Benzin', guc: 150, tork: 240, hizlanma: 9.6, maksHiz: 199, tuketim: 7.4, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 470, uzunluk: 4426, agirlik: 1500, fiyat: null, ikinciEl: 950000 }
    ]
  },
  {
    id: 'hyundai',
    ad: 'Hyundai',
    logo: 'img/logolar/hyundai.svg',
    modeller: [
      { id: 'hyundai-tucson', ad: 'Tucson 1.6 T-GDI 48V', seri: 'Tucson', kasa: 'SUV', yil: 2025, motor: '1.6 T-GDI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 180, tork: 265, hizlanma: 9, maksHiz: 201, tuketim: 6.9, sanziman: '7 ileri DCT', cekis: 'HTRAC (4x4)', bagaj: 577, uzunluk: 4510, agirlik: 1640, fiyat: 2600000, ikinciEl: 2100000 },
      { id: 'hyundai-ioniq5', ad: 'IONIQ 5 84 kWh RWD', seri: 'IONIQ 5', kasa: 'Crossover', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 229, tork: 350, hizlanma: 7.5, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 570, batarya: 84, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 4655, agirlik: 2010, fiyat: 3200000, ikinciEl: 2450000 },
      { id: 'hyundai-getz', ad: 'Getz 1.3', seri: 'Getz', kasa: 'Hatchback', yil: 2007, motor: '1.3 Benzin', yakit: 'Benzin', guc: 82, tork: 119, hizlanma: 12, maksHiz: 170, tuketim: 6.4, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 254, uzunluk: 3825, agirlik: 1000, fiyat: null, ikinciEl: 300000 },
      { id: 'hyundai-accent-era', ad: 'Accent Era 1.5 CRDi', seri: 'Accent', kasa: 'Sedan', yil: 2010, motor: '1.5 CRDi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 235, hizlanma: 11.8, maksHiz: 182, tuketim: 4.9, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 389, uzunluk: 4280, agirlik: 1200, fiyat: null, ikinciEl: 420000 },
      { id: 'hyundai-accent-blue', ad: 'Accent Blue 1.6 CRDi', seri: 'Accent', kasa: 'Sedan', yil: 2015, motor: '1.6 CRDi Turbo Dizel', yakit: 'Dizel', guc: 136, tork: 260, hizlanma: 10.2, maksHiz: 190, tuketim: 4.6, sanziman: '6 ileri otomatik', cekis: 'Önden çekiş', bagaj: 465, uzunluk: 4370, agirlik: 1250, fiyat: null, ikinciEl: 650000 },
      { id: 'hyundai-i20-2013', ad: 'i20 1.4 CRDi (2013)', seri: 'i20', kasa: 'Hatchback', yil: 2013, motor: '1.4 CRDi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 13.5, maksHiz: 172, tuketim: 4, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 295, uzunluk: 3995, agirlik: 1150, fiyat: null, ikinciEl: 520000 }
    ]
  },
  {
    id: 'peugeot',
    ad: 'Peugeot',
    logo: 'img/logolar/peugeot.svg',
    modeller: [
      { id: 'peugeot-3008', ad: '3008 1.2 Hybrid 136', seri: '3008', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 201, tuketim: 5.6, sanziman: '6 ileri e-DCS6', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4542, agirlik: 1575, fiyat: 2700000, ikinciEl: 2200000 },
      { id: 'peugeot-408', ad: '408 1.2 Hybrid 136', seri: '408', kasa: 'Crossover', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 208, tuketim: 5.2, sanziman: '6 ileri e-DCS6 otomatik', cekis: 'Önden çekiş', bagaj: 536, uzunluk: 4687, agirlik: 1460, fiyat: 2300000, ikinciEl: 1850000 },
      { id: 'peugeot-206', ad: '206 1.4', seri: '206', kasa: 'Hatchback', yil: 2006, motor: '1.4 Benzin', yakit: 'Benzin', guc: 75, tork: 120, hizlanma: 13, maksHiz: 170, tuketim: 6.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 245, uzunluk: 3835, agirlik: 1000, fiyat: null, ikinciEl: 260000 },
      { id: 'peugeot-301', ad: '301 1.6 HDi', seri: '301', kasa: 'Sedan', yil: 2015, motor: '1.6 HDi Turbo Dizel', yakit: 'Dizel', guc: 92, tork: 230, hizlanma: 11.8, maksHiz: 180, tuketim: 4.1, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 506, uzunluk: 4442, agirlik: 1165, fiyat: null, ikinciEl: 530000 },
      { id: 'peugeot-308-2012', ad: '308 1.6 HDi (2012)', seri: '308', kasa: 'Hatchback', yil: 2012, motor: '1.6 HDi Turbo Dizel', yakit: 'Dizel', guc: 112, tork: 270, hizlanma: 11.3, maksHiz: 190, tuketim: 4.6, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 348, uzunluk: 4276, agirlik: 1375, fiyat: null, ikinciEl: 520000 },
      { id: 'peugeot-508-2013', ad: '508 1.6 e-HDi (2013)', seri: '508', kasa: 'Sedan', yil: 2013, motor: '1.6 e-HDi Turbo Dizel', yakit: 'Dizel', guc: 115, tork: 270, hizlanma: 12.3, maksHiz: 190, tuketim: 4.4, sanziman: '6 ileri ETG otomatik', cekis: 'Önden çekiş', bagaj: 545, uzunluk: 4792, agirlik: 1440, fiyat: null, ikinciEl: 650000 }
    ]
  },
  {
    id: 'dacia',
    ad: 'Dacia',
    logo: 'img/logolar/dacia.svg',
    modeller: [
      { id: 'dacia-duster', ad: 'Duster 1.2 TCe 130 Hibrit', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10, maksHiz: 182, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 517, uzunluk: 4343, agirlik: 1330, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'dacia-duster-4x4', ad: 'Duster 1.2 TCe 130 4x4', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10.5, maksHiz: 180, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: '4x4', bagaj: 456, uzunluk: 4343, agirlik: 1420, fiyat: 1650000, ikinciEl: 1380000 },
      { id: 'dacia-sandero-2014', ad: 'Sandero 1.5 dCi (2014)', seri: 'Sandero', kasa: 'Hatchback', yil: 2014, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.8, maksHiz: 170, tuketim: 3.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 320, uzunluk: 4058, agirlik: 1090, fiyat: null, ikinciEl: 500000 },
      { id: 'dacia-logan-mcv', ad: 'Logan MCV 1.5 dCi', seri: 'Logan', kasa: 'Station Wagon', yil: 2015, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.8, maksHiz: 168, tuketim: 3.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 573, uzunluk: 4492, agirlik: 1165, fiyat: null, ikinciEl: 520000 },
      { id: 'dacia-lodgy', ad: 'Lodgy 1.5 dCi', seri: 'Lodgy', kasa: 'MPV', yil: 2015, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 240, hizlanma: 11.6, maksHiz: 179, tuketim: 4.4, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 827, uzunluk: 4498, agirlik: 1262, fiyat: null, ikinciEl: 580000 },
      { id: 'dacia-duster-2012', ad: 'Duster 1.5 dCi 4x4 (2012)', seri: 'Duster', kasa: 'SUV', yil: 2012, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 240, hizlanma: 12.5, maksHiz: 168, tuketim: 5.3, sanziman: '6 ileri manuel', cekis: '4x4', bagaj: 443, uzunluk: 4315, agirlik: 1294, fiyat: null, ikinciEl: 600000 }
    ]
  },
  {
    id: 'tesla',
    ad: 'Tesla',
    logo: 'img/logolar/tesla.svg',
    modeller: [
      { id: 'tesla-model-3', ad: 'Model 3 Arkadan İtiş', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 283, tork: 420, hizlanma: 6.1, maksHiz: 201, tuketim: null, elektrikTuketim: 13.2, menzil: 513, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 594, uzunluk: 4720, agirlik: 1765, fiyat: 2100000, ikinciEl: 1650000 },
      { id: 'tesla-model-3-lr', ad: 'Model 3 Long Range AWD', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 498, tork: 493, hizlanma: 4.4, maksHiz: 201, tuketim: null, elektrikTuketim: 13.9, menzil: 678, batarya: 78, sanziman: 'Tek vites otomatik', cekis: 'Dual Motor (4x4)', bagaj: 594, uzunluk: 4720, agirlik: 1828, fiyat: 2600000, ikinciEl: 2050000 },
      { id: 'tesla-model-y-2023', ad: 'Model Y RWD (2023)', seri: 'Model Y', kasa: 'SUV', yil: 2023, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 299, tork: 420, hizlanma: 6.9, maksHiz: 217, tuketim: null, elektrikTuketim: 15.7, menzil: 455, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 854, uzunluk: 4751, agirlik: 1909, fiyat: null, ikinciEl: 1450000 },
      { id: 'tesla-model-y-lr-2023', ad: 'Model Y Long Range (2023)', seri: 'Model Y', kasa: 'SUV', yil: 2023, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 514, tork: 493, hizlanma: 5, maksHiz: 217, tuketim: null, elektrikTuketim: 16.9, menzil: 533, batarya: 75, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 854, uzunluk: 4751, agirlik: 1979, fiyat: null, ikinciEl: 1650000 },
      { id: 'tesla-model-s-2021', ad: 'Model S Long Range (2021)', seri: 'Model S', kasa: 'Sedan', yil: 2021, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 670, tork: 900, hizlanma: 3.2, maksHiz: 250, tuketim: null, elektrikTuketim: 18.1, menzil: 634, batarya: 100, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 793, uzunluk: 5021, agirlik: 2069, fiyat: null, ikinciEl: 2800000 },
      { id: 'tesla-model-x-2021', ad: 'Model X Long Range (2021)', seri: 'Model X', kasa: 'SUV', yil: 2021, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 670, tork: 900, hizlanma: 3.9, maksHiz: 250, tuketim: null, elektrikTuketim: 20.1, menzil: 576, batarya: 100, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 910, uzunluk: 5057, agirlik: 2352, fiyat: null, ikinciEl: 3200000 }
    ]
  },
  {
    id: 'togg',
    ad: 'Togg',
    logo: 'img/logolar/togg.svg',
    modeller: [
      { id: 'togg-t10x-v1', ad: 'T10X V1 Standart Menzil', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.8, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 314, batarya: 52.4, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 441, uzunluk: 4599, agirlik: 1985, fiyat: 1600000, ikinciEl: 1300000 },
      { id: 'togg-t10x-v2', ad: 'T10X V2 Uzun Menzil', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.8, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 523, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 441, uzunluk: 4599, agirlik: 2150, fiyat: 1900000, ikinciEl: 1550000 },
      { id: 'togg-t10x-4more', ad: 'T10X V2 4More', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 435, tork: 700, hizlanma: 4.8, maksHiz: 185, tuketim: null, elektrikTuketim: 18.8, menzil: 468, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: '4More (4x4)', bagaj: 441, uzunluk: 4599, agirlik: 2250, fiyat: 2300000, ikinciEl: 1850000 },
      { id: 'togg-t10x-v1-lr', ad: 'T10X V1 Uzun Menzil', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.8, maksHiz: 185, tuketim: null, elektrikTuketim: 17.2, menzil: 523, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 441, uzunluk: 4599, agirlik: 2115, fiyat: 1850000, ikinciEl: 1500000 },
      { id: 'togg-t10f-v1', ad: 'T10F V1 Standart Menzil', seri: 'T10F', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.4, maksHiz: 190, tuketim: null, elektrikTuketim: 14.8, menzil: 350, batarya: 52.4, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 435, uzunluk: 4830, agirlik: 1950, fiyat: 1650000, ikinciEl: 1350000 },
      { id: 'togg-t10f-v2', ad: 'T10F V2 Uzun Menzil', seri: 'T10F', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.6, maksHiz: 190, tuketim: null, elektrikTuketim: 15.1, menzil: 623, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 435, uzunluk: 4830, agirlik: 2090, fiyat: 2050000, ikinciEl: 1650000 }
    ]
  }
];

/* Karşılaştırma tablosunda gösterilecek özellikler.
   daha: 'yuksek' → büyük değer daha iyi, 'dusuk' → küçük değer daha iyi, yoksa kazanan seçilmez. */
const ARABA_OZELLIKLERI = [
  { anahtar: 'fiyat', ad: 'Tahmini sıfır fiyatı', birim: 'TL', daha: 'dusuk' },
  { anahtar: 'ikinciEl', ad: 'Tahmini 2. el fiyatı', birim: 'TL', bilgi: true },
  { anahtar: 'guc', ad: 'Motor gücü', birim: 'hp', daha: 'yuksek' },
  { anahtar: 'tork', ad: 'Tork', birim: 'Nm', daha: 'yuksek' },
  { anahtar: 'hizlanma', ad: '0-100 km/s', birim: 'sn', daha: 'dusuk' },
  { anahtar: 'maksHiz', ad: 'Maksimum hız', birim: 'km/s', daha: 'yuksek' },
  { anahtar: 'tuketim', ad: 'Ort. yakıt tüketimi', birim: 'L/100 km', daha: 'dusuk', haric: 'phev' },
  { anahtar: 'elektrikTuketim', ad: 'Elektrik tüketimi', birim: 'kWh/100 km', daha: 'dusuk' },
  { anahtar: 'menzil', ad: 'Elektrikli menzil (WLTP)', birim: 'km', daha: 'yuksek' },
  { anahtar: 'batarya', ad: 'Batarya kapasitesi', birim: 'kWh' },
  { anahtar: 'bagaj', ad: 'Bagaj hacmi', birim: 'L', daha: 'yuksek' },
  { anahtar: 'agirlik', ad: 'Ağırlık', birim: 'kg', daha: 'dusuk' },
  { anahtar: 'uzunluk', ad: 'Uzunluk', birim: 'mm' },
  { anahtar: 'motor', ad: 'Motor' },
  { anahtar: 'yakit', ad: 'Yakıt tipi' },
  { anahtar: 'sanziman', ad: 'Şanzıman' },
  { anahtar: 'cekis', ad: 'Çekiş' },
  { anahtar: 'kasa', ad: 'Kasa tipi' },
  { anahtar: 'yil', ad: 'Model yılı' }
];
