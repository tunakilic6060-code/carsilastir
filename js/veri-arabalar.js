/* ==========================================================
   Carşılaştır - Araba verileri
   Yeni marka eklemek için: ARABA_MARKALARI listesine bir nesne ekleyin.
   Yeni model eklemek için: ilgili markanın "modeller" listesine ekleyin.
   Fotoğraf: img/arabalar/<id>.webp (büyük) ve <id>-k.webp (küçük)
   Not: Değerler yaklaşıktır; üretici verileri yıla ve pakete göre değişebilir.
   fiyat    → TAHMİNİ sıfır (yeni) fiyatı, Türk lirası
   ikinciEl → TAHMİNİ 2. el fiyatı (yaklaşık 3 yaşında, ortalama kilometrede), Türk lirası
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
      { id: 'bmw-118i', ad: '118i', seri: '1 Serisi', kasa: 'Hatchback', yil: 2025, motor: '1.5 Turbo 3 Silindir', yakit: 'Benzin', guc: 156, tork: 240, hizlanma: 8.6, maksHiz: 222, tuketim: 6.1, sanziman: '7 ileri DCT otomatik', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4361, agirlik: 1450, fiyat: 2700000, ikinciEl: 2100000 },
      { id: 'bmw-x1', ad: 'X1 sDrive18i', seri: 'X', kasa: 'SUV', yil: 2025, motor: '1.5 Turbo 3 Silindir', yakit: 'Benzin', guc: 136, tork: 230, hizlanma: 9.2, maksHiz: 213, tuketim: 6.5, sanziman: '7 ileri DCT otomatik', cekis: 'Önden çekiş', bagaj: 540, uzunluk: 4500, agirlik: 1575, fiyat: 3200000, ikinciEl: 2500000 },
      { id: 'bmw-x3', ad: 'X3 20 xDrive', seri: 'X', kasa: 'SUV', yil: 2025, motor: '2.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 208, tork: 330, hizlanma: 7.8, maksHiz: 215, tuketim: 7.4, sanziman: '8 ileri otomatik', cekis: 'xDrive (4x4)', bagaj: 570, uzunluk: 4755, agirlik: 1865, fiyat: 5600000, ikinciEl: 4300000 },
      { id: 'bmw-i4', ad: 'i4 eDrive40', seri: '4 Serisi', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 340, tork: 430, hizlanma: 5.6, maksHiz: 190, tuketim: null, elektrikTuketim: 16.1, menzil: 590, batarya: 80.7, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 470, uzunluk: 4783, agirlik: 2125, fiyat: 4500000, ikinciEl: 3400000 },
      { id: 'bmw-ix1', ad: 'iX1 eDrive20', seri: 'X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 204, tork: 250, hizlanma: 8.6, maksHiz: 170, tuketim: null, elektrikTuketim: 15.0, menzil: 475, batarya: 64.7, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 490, uzunluk: 4500, agirlik: 1940, fiyat: 2900000, ikinciEl: 2250000 }
    ]
  },
  {
    id: 'mercedes',
    ad: 'Mercedes-Benz',
    logo: 'img/logolar/mercedes.svg',
    modeller: [
      { id: 'mercedes-a200', ad: 'A 200', seri: 'A Serisi', kasa: 'Hatchback', yil: 2024, motor: '1.3 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 163, tork: 270, hizlanma: 8.2, maksHiz: 225, tuketim: 6.0, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 355, uzunluk: 4419, agirlik: 1430, fiyat: 2950000, ikinciEl: 2250000 },
      { id: 'mercedes-c200', ad: 'C 200', seri: 'C Serisi', kasa: 'Sedan', yil: 2024, motor: '1.5 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 204, tork: 300, hizlanma: 7.3, maksHiz: 246, tuketim: 6.4, sanziman: '9G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 455, uzunluk: 4751, agirlik: 1640, fiyat: 3700000, ikinciEl: 2800000 },
      { id: 'mercedes-e200', ad: 'E 200', seri: 'E Serisi', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 204, tork: 320, hizlanma: 7.5, maksHiz: 240, tuketim: 7.0, sanziman: '9G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 540, uzunluk: 4949, agirlik: 1860, fiyat: 5300000, ikinciEl: 4050000 },
      { id: 'mercedes-c63', ad: 'AMG C 63 S E Performance', seri: 'AMG', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Plug-in Hibrit', yakit: 'Benzin + Elektrik', phev: true, guc: 680, tork: 1020, hizlanma: 3.4, maksHiz: 280, tuketim: 6.9, sanziman: 'AMG 9 ileri MCT', cekis: '4MATIC+ (4x4)', bagaj: 279, uzunluk: 4842, agirlik: 2111, fiyat: 12000000, ikinciEl: 8400000 },
      { id: 'mercedes-cla200', ad: 'CLA 200', seri: 'CLA', kasa: 'Sedan', yil: 2024, motor: '1.3 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 163, tork: 270, hizlanma: 8.3, maksHiz: 229, tuketim: 6.1, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 460, uzunluk: 4688, agirlik: 1450, fiyat: 3300000, ikinciEl: 2550000 },
      { id: 'mercedes-gla200', ad: 'GLA 200', seri: 'GLA', kasa: 'SUV', yil: 2025, motor: '1.3 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 163, tork: 270, hizlanma: 8.9, maksHiz: 210, tuketim: 6.5, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 435, uzunluk: 4417, agirlik: 1520, fiyat: 3500000, ikinciEl: 2700000 },
      { id: 'mercedes-glc200', ad: 'GLC 200 4MATIC', seri: 'GLC', kasa: 'SUV', yil: 2025, motor: '2.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 204, tork: 320, hizlanma: 7.8, maksHiz: 219, tuketim: 7.8, sanziman: '9G-TRONIC otomatik', cekis: '4MATIC (4x4)', bagaj: 620, uzunluk: 4716, agirlik: 1910, fiyat: 6300000, ikinciEl: 4800000 },
      { id: 'mercedes-s450', ad: 'S 450 4MATIC', seri: 'S Serisi', kasa: 'Sedan', yil: 2025, motor: '3.0 Turbo 6 Silindir Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 381, tork: 500, hizlanma: 5.1, maksHiz: 250, tuketim: 8.6, sanziman: '9G-TRONIC otomatik', cekis: '4MATIC (4x4)', bagaj: 550, uzunluk: 5179, agirlik: 2045, fiyat: 13500000, ikinciEl: 10000000 },
      { id: 'mercedes-eqa250', ad: 'EQA 250+', seri: 'EQ', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 190, tork: 385, hizlanma: 8.6, maksHiz: 160, tuketim: null, elektrikTuketim: 16.6, menzil: 528, batarya: 70.5, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 340, uzunluk: 4463, agirlik: 2040, fiyat: 3000000, ikinciEl: 2300000 }
    ]
  },
  {
    id: 'audi',
    ad: 'Audi',
    logo: 'img/logolar/audi.svg',
    modeller: [
      { id: 'audi-a3', ad: 'A3 Sportback 35 TFSI', seri: 'A3', kasa: 'Hatchback', yil: 2024, motor: '1.5 TFSI Turbo', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 8.4, maksHiz: 232, tuketim: 6.0, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4352, agirlik: 1395, fiyat: 2600000, ikinciEl: 2000000 },
      { id: 'audi-a4', ad: 'A4 40 TFSI', seri: 'A4', kasa: 'Sedan', yil: 2023, motor: '2.0 TFSI Turbo', yakit: 'Benzin', guc: 204, tork: 320, hizlanma: 7.1, maksHiz: 241, tuketim: 6.4, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 460, uzunluk: 4762, agirlik: 1500, fiyat: 3500000, ikinciEl: 2650000 },
      { id: 'audi-a6', ad: 'A6 40 TDI', seri: 'A6', kasa: 'Sedan', yil: 2023, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 400, hizlanma: 7.6, maksHiz: 246, tuketim: 5.0, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4939, agirlik: 1700, fiyat: 5000000, ikinciEl: 3800000 },
      { id: 'audi-rs6', ad: 'RS 6 Avant performance', seri: 'RS', kasa: 'Station Wagon', yil: 2024, motor: '4.0 V8 Çift Turbo', yakit: 'Benzin (hafif hibrit)', guc: 630, tork: 850, hizlanma: 3.4, maksHiz: 250, tuketim: 12.4, sanziman: '8 ileri tiptronic', cekis: 'quattro (4x4)', bagaj: 565, uzunluk: 4995, agirlik: 2075, fiyat: 17000000, ikinciEl: 11900000 },
      { id: 'audi-q2', ad: 'Q2 35 TFSI', seri: 'Q2', kasa: 'Crossover', yil: 2024, motor: '1.5 TFSI Turbo', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 8.6, maksHiz: 218, tuketim: 6.2, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 405, uzunluk: 4208, agirlik: 1355, fiyat: 2500000, ikinciEl: 1950000 },
      { id: 'audi-q3', ad: 'Q3 35 TFSI', seri: 'Q3', kasa: 'SUV', yil: 2025, motor: '1.5 TFSI Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 9.2, maksHiz: 207, tuketim: 6.8, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4484, agirlik: 1560, fiyat: 3300000, ikinciEl: 2550000 },
      { id: 'audi-a5', ad: 'A5 Sedan 2.0 TFSI', seri: 'A5', kasa: 'Sedan', yil: 2025, motor: '2.0 TFSI Turbo', yakit: 'Benzin', guc: 150, tork: 280, hizlanma: 9.1, maksHiz: 225, tuketim: 6.6, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 445, uzunluk: 4829, agirlik: 1650, fiyat: 3900000, ikinciEl: 3000000 },
      { id: 'audi-q5', ad: 'Q5 40 TDI quattro', seri: 'Q5', kasa: 'SUV', yil: 2025, motor: '2.0 TDI Turbo Dizel Hafif Hibrit', yakit: 'Dizel', guc: 204, tork: 400, hizlanma: 7.6, maksHiz: 222, tuketim: 6.2, sanziman: '7 ileri S tronic', cekis: 'quattro (4x4)', bagaj: 520, uzunluk: 4717, agirlik: 1930, fiyat: 6000000, ikinciEl: 4600000 },
      { id: 'audi-q4-etron', ad: 'Q4 e-tron 45', seri: 'Q4 e-tron', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 286, tork: 545, hizlanma: 6.7, maksHiz: 180, tuketim: null, elektrikTuketim: 16.5, menzil: 562, batarya: 77, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 4588, agirlik: 2125, fiyat: 3800000, ikinciEl: 2900000 }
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
      { id: 'toyota-rav4', ad: 'RAV4 2.5 Hybrid AWD-i', seri: 'RAV4', kasa: 'SUV', yil: 2024, motor: '2.5 Hibrit', yakit: 'Hibrit', guc: 222, tork: 221, hizlanma: 8.1, maksHiz: 180, tuketim: 5.8, sanziman: 'e-CVT otomatik', cekis: 'AWD-i (4x4)', bagaj: 580, uzunluk: 4600, agirlik: 1745, fiyat: 3100000, ikinciEl: 2550000 },
      { id: 'toyota-yaris-cross', ad: 'Yaris Cross 1.5 Hybrid', seri: 'Yaris Cross', kasa: 'Crossover', yil: 2025, motor: '1.5 Hibrit', yakit: 'Hibrit', guc: 116, tork: 141, hizlanma: 11.2, maksHiz: 170, tuketim: 4.5, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 397, uzunluk: 4180, agirlik: 1250, fiyat: 1850000, ikinciEl: 1550000 },
      { id: 'toyota-corolla-cross', ad: 'Corolla Cross 1.8 Hybrid', seri: 'Corolla Cross', kasa: 'SUV', yil: 2025, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 140, tork: 185, hizlanma: 9.9, maksHiz: 175, tuketim: 5.1, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 433, uzunluk: 4460, agirlik: 1440, fiyat: 2200000, ikinciEl: 1850000 },
      { id: 'toyota-camry', ad: 'Camry 2.5 Hybrid', seri: 'Camry', kasa: 'Sedan', yil: 2025, motor: '2.5 Hibrit', yakit: 'Hibrit', guc: 230, tork: 221, hizlanma: 8.3, maksHiz: 180, tuketim: 4.5, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 524, uzunluk: 4915, agirlik: 1595, fiyat: 3300000, ikinciEl: 2700000 },
      { id: 'toyota-hilux', ad: 'Hilux 2.8 D-4D 4x4', seri: 'Hilux', kasa: 'Pick-up', yil: 2025, motor: '2.8 Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 500, hizlanma: 10.7, maksHiz: 175, tuketim: 8.9, sanziman: '6 ileri otomatik', cekis: '4x4', bagaj: null, uzunluk: 5325, agirlik: 2125, fiyat: 2600000, ikinciEl: 2200000 },
      { id: 'toyota-bz4x', ad: 'bZ4X FWD', seri: 'bZ4X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 224, tork: 268, hizlanma: 7.4, maksHiz: 160, tuketim: null, elektrikTuketim: 15.6, menzil: 573, batarya: 73.1, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 441, uzunluk: 4690, agirlik: 1915, fiyat: 2800000, ikinciEl: 2150000 }
    ]
  },
  {
    id: 'renault',
    ad: 'Renault',
    logo: 'img/logolar/renault.svg',
    modeller: [
      { id: 'renault-clio', ad: 'Clio 1.0 TCe 90', seri: 'Clio', kasa: 'Hatchback', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 12.7, maksHiz: 175, tuketim: 5.7, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 391, uzunluk: 4053, agirlik: 1215, fiyat: 1400000, ikinciEl: 1150000 },
      { id: 'renault-taliant', ad: 'Taliant 1.0 TCe 90', seri: 'Taliant', kasa: 'Sedan', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 13.0, maksHiz: 175, tuketim: 5.9, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 628, uzunluk: 4396, agirlik: 1150, fiyat: 1200000, ikinciEl: 1000000 },
      { id: 'renault-megane-sedan', ad: 'Megane Sedan 1.3 TCe 140', seri: 'Megane', kasa: 'Sedan', yil: 2023, motor: '1.3 TCe Turbo', yakit: 'Benzin', guc: 140, tork: 240, hizlanma: 9.6, maksHiz: 205, tuketim: 6.0, sanziman: '7 ileri EDC', cekis: 'Önden çekiş', bagaj: 503, uzunluk: 4632, agirlik: 1350, fiyat: 1650000, ikinciEl: 1350000 },
      { id: 'renault-austral', ad: 'Austral 1.3 Mild Hybrid 160', seri: 'Austral', kasa: 'SUV', yil: 2024, motor: '1.3 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 158, tork: 270, hizlanma: 9.9, maksHiz: 200, tuketim: 6.4, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4510, agirlik: 1530, fiyat: 2300000, ikinciEl: 1900000 },
      { id: 'renault-clio-etech', ad: 'Clio E-Tech Full Hybrid 145', seri: 'Clio', kasa: 'Hatchback', yil: 2025, motor: '1.6 Hibrit', yakit: 'Hibrit', guc: 143, tork: 148, hizlanma: 9.3, maksHiz: 180, tuketim: 4.3, sanziman: 'Multi-mode otomatik', cekis: 'Önden çekiş', bagaj: 301, uzunluk: 4053, agirlik: 1290, fiyat: 1750000, ikinciEl: 1450000 },
      { id: 'renault-captur', ad: 'Captur 1.3 Mild Hybrid 160', seri: 'Captur', kasa: 'Crossover', yil: 2025, motor: '1.3 TCe Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 158, tork: 270, hizlanma: 9.0, maksHiz: 198, tuketim: 6.0, sanziman: '7 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 404, uzunluk: 4239, agirlik: 1320, fiyat: 1900000, ikinciEl: 1550000 },
      { id: 'renault-symbioz', ad: 'Symbioz E-Tech Full Hybrid 145', seri: 'Symbioz', kasa: 'SUV', yil: 2025, motor: '1.6 Hibrit', yakit: 'Hibrit', guc: 143, tork: 148, hizlanma: 10.6, maksHiz: 170, tuketim: 4.7, sanziman: 'Multi-mode otomatik', cekis: 'Önden çekiş', bagaj: 492, uzunluk: 4413, agirlik: 1460, fiyat: 2100000, ikinciEl: 1750000 },
      { id: 'renault-rafale', ad: 'Rafale E-Tech Full Hybrid 200', seri: 'Rafale', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hibrit', yakit: 'Hibrit', guc: 200, tork: 205, hizlanma: 8.9, maksHiz: 180, tuketim: 4.7, sanziman: 'Multi-mode otomatik', cekis: 'Önden çekiş', bagaj: 535, uzunluk: 4710, agirlik: 1630, fiyat: 3300000, ikinciEl: 2650000 },
      { id: 'renault-megane-etech', ad: 'Megane E-Tech EV60 220', seri: 'Megane', kasa: 'Crossover', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 220, tork: 300, hizlanma: 7.4, maksHiz: 160, tuketim: null, elektrikTuketim: 15.5, menzil: 470, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4200, agirlik: 1636, fiyat: 2600000, ikinciEl: 1950000 }
    ]
  },
  {
    id: 'fiat',
    ad: 'Fiat',
    logo: 'img/logolar/fiat.svg',
    modeller: [
      { id: 'fiat-egea', ad: 'Egea Sedan 1.6 Multijet', seri: 'Egea', kasa: 'Sedan', yil: 2024, motor: '1.6 Multijet Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 320, hizlanma: 9.8, maksHiz: 200, tuketim: 4.6, sanziman: '6 ileri DCT', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4532, agirlik: 1340, fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'fiat-egea-cross', ad: 'Egea Cross 1.5 Hybrid', seri: 'Egea', kasa: 'Crossover', yil: 2024, motor: '1.5 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 240, hizlanma: 9.9, maksHiz: 200, tuketim: 5.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4380, agirlik: 1395, fiyat: 1550000, ikinciEl: 1250000 },
      { id: 'fiat-500', ad: '500 1.0 Hybrid', seri: '500', kasa: 'Hatchback', yil: 2023, motor: '1.0 Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 70, tork: 92, hizlanma: 13.8, maksHiz: 167, tuketim: 4.9, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 185, uzunluk: 3571, agirlik: 940, fiyat: 1250000, ikinciEl: 1000000 },
      { id: 'fiat-doblo', ad: 'Doblo 1.5 BlueHDi', seri: 'Doblo', kasa: 'MPV', yil: 2024, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 300, hizlanma: 10.9, maksHiz: 185, tuketim: 5.5, sanziman: '8 ileri otomatik', cekis: 'Önden çekiş', bagaj: 775, uzunluk: 4403, agirlik: 1500, fiyat: 1600000, ikinciEl: 1300000 },
      { id: 'fiat-egea-hb', ad: 'Egea Hatchback 1.4 Fire 95', seri: 'Egea', kasa: 'Hatchback', yil: 2025, motor: '1.4 Benzin', yakit: 'Benzin', guc: 95, tork: 127, hizlanma: 12.1, maksHiz: 185, tuketim: 6.4, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4368, agirlik: 1205, fiyat: 1150000, ikinciEl: 950000 },
      { id: 'fiat-grande-panda', ad: 'Grande Panda 1.2 Hybrid', seri: 'Panda', kasa: 'Crossover', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 110, tork: 205, hizlanma: 10.4, maksHiz: 160, tuketim: 5.3, sanziman: '6 ileri e-DCT otomatik', cekis: 'Önden çekiş', bagaj: 412, uzunluk: 3999, agirlik: 1310, fiyat: 1450000, ikinciEl: 1200000 },
      { id: 'fiat-600', ad: '600 1.2 Hybrid', seri: '600', kasa: 'Crossover', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 100, tork: 205, hizlanma: 10.9, maksHiz: 186, tuketim: 5.0, sanziman: '6 ileri e-DCT otomatik', cekis: 'Önden çekiş', bagaj: 385, uzunluk: 4171, agirlik: 1320, fiyat: 1700000, ikinciEl: 1400000 },
      { id: 'fiat-500e', ad: '500e 42 kWh', seri: '500', kasa: 'Hatchback', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 118, tork: 220, hizlanma: 9.0, maksHiz: 150, tuketim: null, elektrikTuketim: 14.3, menzil: 320, batarya: 42, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 185, uzunluk: 3632, agirlik: 1365, fiyat: 1500000, ikinciEl: 1150000 },
      { id: 'fiat-fiorino', ad: 'Fiorino Combi 1.3 Multijet', seri: 'Fiorino', kasa: 'MPV', yil: 2025, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 95, tork: 200, hizlanma: 14.4, maksHiz: 159, tuketim: 4.6, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 360, uzunluk: 3970, agirlik: 1225, fiyat: 1050000, ikinciEl: 880000 }
    ]
  },
  {
    id: 'volkswagen',
    ad: 'Volkswagen',
    logo: 'img/logolar/volkswagen.svg',
    modeller: [
      { id: 'vw-polo', ad: 'Polo 1.0 TSI 95', seri: 'Polo', kasa: 'Hatchback', yil: 2024, motor: '1.0 TSI Turbo', yakit: 'Benzin', guc: 95, tork: 175, hizlanma: 10.8, maksHiz: 187, tuketim: 5.5, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 351, uzunluk: 4074, agirlik: 1180, fiyat: 1550000, ikinciEl: 1300000 },
      { id: 'vw-golf', ad: 'Golf 1.5 eTSI 150', seri: 'Golf', kasa: 'Hatchback', yil: 2025, motor: '1.5 eTSI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 8.5, maksHiz: 224, tuketim: 5.6, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 381, uzunluk: 4282, agirlik: 1380, fiyat: 2300000, ikinciEl: 1850000 },
      { id: 'vw-passat', ad: 'Passat 1.5 eTSI 150', seri: 'Passat', kasa: 'Station Wagon', yil: 2025, motor: '1.5 eTSI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 9.2, maksHiz: 222, tuketim: 5.9, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 690, uzunluk: 4917, agirlik: 1563, fiyat: 3300000, ikinciEl: 2600000 },
      { id: 'vw-t-roc', ad: 'T-Roc 1.5 TSI 150', seri: 'T-Roc', kasa: 'SUV', yil: 2024, motor: '1.5 TSI Turbo', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 8.5, maksHiz: 205, tuketim: 6.1, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 445, uzunluk: 4251, agirlik: 1395, fiyat: 2150000, ikinciEl: 1750000 },
      { id: 'vw-tiguan', ad: 'Tiguan 1.5 eTSI 150', seri: 'Tiguan', kasa: 'SUV', yil: 2025, motor: '1.5 eTSI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 9.1, maksHiz: 206, tuketim: 6.2, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 652, uzunluk: 4539, agirlik: 1600, fiyat: 2950000, ikinciEl: 2400000 },
      { id: 'vw-taigo', ad: 'Taigo 1.0 TSI 110', seri: 'Taigo', kasa: 'Crossover', yil: 2025, motor: '1.0 TSI Turbo', yakit: 'Benzin', guc: 110, tork: 200, hizlanma: 10.9, maksHiz: 191, tuketim: 5.7, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 438, uzunluk: 4266, agirlik: 1235, fiyat: 1800000, ikinciEl: 1450000 },
      { id: 'vw-golf-gti', ad: 'Golf GTI 2.0 TSI 265', seri: 'Golf', kasa: 'Hatchback', yil: 2025, motor: '2.0 TSI Turbo', yakit: 'Benzin', guc: 265, tork: 370, hizlanma: 5.9, maksHiz: 250, tuketim: 7.0, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 374, uzunluk: 4289, agirlik: 1460, fiyat: 3600000, ikinciEl: 2800000 },
      { id: 'vw-caddy', ad: 'Caddy 2.0 TDI 122', seri: 'Caddy', kasa: 'MPV', yil: 2025, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 122, tork: 320, hizlanma: 11.4, maksHiz: 188, tuketim: 5.3, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 1213, uzunluk: 4500, agirlik: 1600, fiyat: 1750000, ikinciEl: 1450000 },
      { id: 'vw-touareg', ad: 'Touareg 3.0 V6 TDI 286', seri: 'Touareg', kasa: 'SUV', yil: 2025, motor: '3.0 V6 Turbo Dizel', yakit: 'Dizel', guc: 286, tork: 600, hizlanma: 6.1, maksHiz: 238, tuketim: 7.9, sanziman: '8 ileri tiptronic', cekis: '4MOTION (4x4)', bagaj: 810, uzunluk: 4880, agirlik: 2185, fiyat: 8500000, ikinciEl: 6500000 },
      { id: 'vw-id4', ad: 'ID.4 Pro', seri: 'ID.4', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 286, tork: 545, hizlanma: 6.7, maksHiz: 180, tuketim: null, elektrikTuketim: 16.3, menzil: 550, batarya: 77, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 543, uzunluk: 4584, agirlik: 2124, fiyat: 3000000, ikinciEl: 2250000 }
    ]
  },
  {
    id: 'hyundai',
    ad: 'Hyundai',
    logo: 'img/logolar/hyundai.svg',
    modeller: [
      { id: 'hyundai-i20', ad: 'i20 1.0 T-GDI 100', seri: 'i20', kasa: 'Hatchback', yil: 2024, motor: '1.0 T-GDI Turbo', yakit: 'Benzin', guc: 100, tork: 172, hizlanma: 10.4, maksHiz: 188, tuketim: 5.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 352, uzunluk: 4065, agirlik: 1180, fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'hyundai-bayon', ad: 'Bayon 1.0 T-GDI 100', seri: 'Bayon', kasa: 'Crossover', yil: 2024, motor: '1.0 T-GDI Turbo', yakit: 'Benzin', guc: 100, tork: 172, hizlanma: 11.2, maksHiz: 183, tuketim: 5.6, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 411, uzunluk: 4180, agirlik: 1210, fiyat: 1450000, ikinciEl: 1200000 },
      { id: 'hyundai-elantra', ad: 'Elantra 1.6 MPI', seri: 'Elantra', kasa: 'Sedan', yil: 2024, motor: '1.6 MPI Atmosferik', yakit: 'Benzin', guc: 123, tork: 154, hizlanma: 11.4, maksHiz: 190, tuketim: 6.4, sanziman: 'IVT (CVT) otomatik', cekis: 'Önden çekiş', bagaj: 474, uzunluk: 4710, agirlik: 1290, fiyat: 1600000, ikinciEl: 1350000 },
      { id: 'hyundai-tucson', ad: 'Tucson 1.6 T-GDI 48V', seri: 'Tucson', kasa: 'SUV', yil: 2025, motor: '1.6 T-GDI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 180, tork: 265, hizlanma: 9.0, maksHiz: 201, tuketim: 6.9, sanziman: '7 ileri DCT', cekis: 'HTRAC (4x4)', bagaj: 577, uzunluk: 4510, agirlik: 1640, fiyat: 2600000, ikinciEl: 2100000 },
      { id: 'hyundai-i10', ad: 'i10 1.2 MPI', seri: 'i10', kasa: 'Hatchback', yil: 2025, motor: '1.2 Benzin', yakit: 'Benzin', guc: 79, tork: 114, hizlanma: 15.8, maksHiz: 171, tuketim: 5.4, sanziman: '5 ileri AMT otomatik', cekis: 'Önden çekiş', bagaj: 252, uzunluk: 3675, agirlik: 1012, fiyat: 950000, ikinciEl: 800000 },
      { id: 'hyundai-i30', ad: 'i30 1.5 MPI', seri: 'i30', kasa: 'Hatchback', yil: 2025, motor: '1.5 Benzin', yakit: 'Benzin', guc: 110, tork: 144, hizlanma: 12.4, maksHiz: 188, tuketim: 6.3, sanziman: 'CVT otomatik', cekis: 'Önden çekiş', bagaj: 395, uzunluk: 4340, agirlik: 1290, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'hyundai-kona', ad: 'Kona 1.6 Hybrid', seri: 'Kona', kasa: 'SUV', yil: 2025, motor: '1.6 Hibrit', yakit: 'Hibrit', guc: 141, tork: 265, hizlanma: 11.2, maksHiz: 165, tuketim: 4.8, sanziman: '6 ileri DCT otomatik', cekis: 'Önden çekiş', bagaj: 466, uzunluk: 4350, agirlik: 1450, fiyat: 2100000, ikinciEl: 1750000 },
      { id: 'hyundai-santafe', ad: 'Santa Fe 1.6 T-GDI Hybrid 4x4', seri: 'Santa Fe', kasa: 'SUV', yil: 2025, motor: '1.6 Turbo Hibrit', yakit: 'Hibrit', guc: 215, tork: 367, hizlanma: 9.1, maksHiz: 180, tuketim: 6.6, sanziman: '6 ileri otomatik', cekis: 'HTRAC (4x4)', bagaj: 628, uzunluk: 4830, agirlik: 1950, fiyat: 4200000, ikinciEl: 3300000 },
      { id: 'hyundai-ioniq5', ad: 'IONIQ 5 84 kWh RWD', seri: 'IONIQ 5', kasa: 'Crossover', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 229, tork: 350, hizlanma: 7.5, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 570, batarya: 84, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 4655, agirlik: 2010, fiyat: 3200000, ikinciEl: 2450000 }
    ]
  },
  {
    id: 'peugeot',
    ad: 'Peugeot',
    logo: 'img/logolar/peugeot.svg',
    modeller: [
      { id: 'peugeot-208', ad: '208 1.2 PureTech 100', seri: '208', kasa: 'Hatchback', yil: 2024, motor: '1.2 PureTech Turbo', yakit: 'Benzin', guc: 100, tork: 205, hizlanma: 10.9, maksHiz: 188, tuketim: 5.6, sanziman: '8 ileri EAT8', cekis: 'Önden çekiş', bagaj: 311, uzunluk: 4055, agirlik: 1165, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'peugeot-2008', ad: '2008 1.2 PureTech 130', seri: '2008', kasa: 'SUV', yil: 2024, motor: '1.2 PureTech Turbo', yakit: 'Benzin', guc: 130, tork: 230, hizlanma: 9.2, maksHiz: 200, tuketim: 6.1, sanziman: '8 ileri EAT8', cekis: 'Önden çekiş', bagaj: 434, uzunluk: 4304, agirlik: 1280, fiyat: 1900000, ikinciEl: 1550000 },
      { id: 'peugeot-308', ad: '308 1.2 PureTech 130', seri: '308', kasa: 'Hatchback', yil: 2024, motor: '1.2 PureTech Turbo', yakit: 'Benzin', guc: 130, tork: 230, hizlanma: 9.7, maksHiz: 210, tuketim: 5.9, sanziman: '8 ileri EAT8', cekis: 'Önden çekiş', bagaj: 412, uzunluk: 4367, agirlik: 1325, fiyat: 2050000, ikinciEl: 1650000 },
      { id: 'peugeot-3008', ad: '3008 1.2 Hybrid 136', seri: '3008', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 201, tuketim: 5.6, sanziman: '6 ileri e-DCS6', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4542, agirlik: 1575, fiyat: 2700000, ikinciEl: 2200000 },
      { id: 'peugeot-e208', ad: 'e-208 51 kWh', seri: '208', kasa: 'Hatchback', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 156, tork: 260, hizlanma: 8.2, maksHiz: 150, tuketim: null, elektrikTuketim: 14.8, menzil: 410, batarya: 51, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 309, uzunluk: 4055, agirlik: 1530, fiyat: 1800000, ikinciEl: 1350000 },
      { id: 'peugeot-408', ad: '408 1.2 Hybrid 136', seri: '408', kasa: 'Crossover', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 208, tuketim: 5.2, sanziman: '6 ileri e-DCS6 otomatik', cekis: 'Önden çekiş', bagaj: 536, uzunluk: 4687, agirlik: 1460, fiyat: 2300000, ikinciEl: 1850000 },
      { id: 'peugeot-5008', ad: '5008 1.2 Hybrid 136', seri: '5008', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.8, maksHiz: 195, tuketim: 5.6, sanziman: '6 ileri e-DCS6 otomatik', cekis: 'Önden çekiş', bagaj: 348, uzunluk: 4791, agirlik: 1625, fiyat: 2900000, ikinciEl: 2350000 },
      { id: 'peugeot-508', ad: '508 1.6 PureTech 225', seri: '508', kasa: 'Sedan', yil: 2024, motor: '1.6 Turbo Benzin', yakit: 'Benzin', guc: 225, tork: 300, hizlanma: 7.3, maksHiz: 250, tuketim: 6.9, sanziman: '8 ileri otomatik', cekis: 'Önden çekiş', bagaj: 487, uzunluk: 4750, agirlik: 1500, fiyat: 3000000, ikinciEl: 2350000 },
      { id: 'peugeot-rifter', ad: 'Rifter 1.5 BlueHDi 130', seri: 'Rifter', kasa: 'MPV', yil: 2025, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 300, hizlanma: 11.1, maksHiz: 182, tuketim: 5.5, sanziman: '8 ileri otomatik', cekis: 'Önden çekiş', bagaj: 775, uzunluk: 4403, agirlik: 1500, fiyat: 1650000, ikinciEl: 1350000 }
    ]
  },
  {
    id: 'dacia',
    ad: 'Dacia',
    logo: 'img/logolar/dacia.svg',
    modeller: [
      { id: 'dacia-sandero', ad: 'Sandero Stepway 1.0 TCe 90', seri: 'Sandero', kasa: 'Hatchback', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 13.4, maksHiz: 170, tuketim: 5.9, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 328, uzunluk: 4099, agirlik: 1120, fiyat: 1150000, ikinciEl: 950000 },
      { id: 'dacia-jogger', ad: 'Jogger 1.0 TCe 110', seri: 'Jogger', kasa: 'MPV', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 110, tork: 200, hizlanma: 11.2, maksHiz: 183, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 708, uzunluk: 4547, agirlik: 1205, fiyat: 1300000, ikinciEl: 1100000 },
      { id: 'dacia-duster', ad: 'Duster 1.2 TCe 130 Hibrit', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10.0, maksHiz: 182, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 517, uzunluk: 4343, agirlik: 1330, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'dacia-sandero-hb', ad: 'Sandero 1.0 TCe 90', seri: 'Sandero', kasa: 'Hatchback', yil: 2025, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 160, hizlanma: 12.2, maksHiz: 170, tuketim: 5.4, sanziman: 'CVT otomatik', cekis: 'Önden çekiş', bagaj: 328, uzunluk: 4088, agirlik: 1105, fiyat: 1150000, ikinciEl: 950000 },
      { id: 'dacia-spring', ad: 'Spring Electric 65', seri: 'Spring', kasa: 'Hatchback', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 65, tork: 113, hizlanma: 13.7, maksHiz: 125, tuketim: null, elektrikTuketim: 13.5, menzil: 225, batarya: 26.8, sanziman: 'Tek vites otomatik', cekis: 'Önden çekiş', bagaj: 308, uzunluk: 3701, agirlik: 984, fiyat: 1000000, ikinciEl: 750000 },
      { id: 'dacia-jogger-hybrid', ad: 'Jogger Hybrid 140', seri: 'Jogger', kasa: 'MPV', yil: 2025, motor: '1.6 Hibrit', yakit: 'Hibrit', guc: 140, tork: 148, hizlanma: 10.1, maksHiz: 160, tuketim: 4.8, sanziman: 'Multi-mode otomatik', cekis: 'Önden çekiş', bagaj: 699, uzunluk: 4547, agirlik: 1340, fiyat: 1750000, ikinciEl: 1450000 },
      { id: 'dacia-duster-4x4', ad: 'Duster 1.2 TCe 130 4x4', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10.5, maksHiz: 180, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: '4x4', bagaj: 456, uzunluk: 4343, agirlik: 1420, fiyat: 1650000, ikinciEl: 1380000 },
      { id: 'dacia-bigster', ad: 'Bigster Hybrid 155', seri: 'Bigster', kasa: 'SUV', yil: 2025, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 155, tork: 172, hizlanma: 9.7, maksHiz: 180, tuketim: 4.9, sanziman: 'Multi-mode otomatik', cekis: 'Önden çekiş', bagaj: 612, uzunluk: 4570, agirlik: 1438, fiyat: 2100000, ikinciEl: 1750000 }
    ]
  },
  {
    id: 'tesla',
    ad: 'Tesla',
    logo: 'img/logolar/tesla.svg',
    modeller: [
      { id: 'tesla-model-3', ad: 'Model 3 Arkadan İtiş', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 283, tork: 420, hizlanma: 6.1, maksHiz: 201, tuketim: null, elektrikTuketim: 13.2, menzil: 513, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 594, uzunluk: 4720, agirlik: 1765, fiyat: 2100000, ikinciEl: 1650000 },
      { id: 'tesla-model-3-lr', ad: 'Model 3 Long Range AWD', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 498, tork: 493, hizlanma: 4.4, maksHiz: 201, tuketim: null, elektrikTuketim: 13.9, menzil: 678, batarya: 78, sanziman: 'Tek vites otomatik', cekis: 'Dual Motor (4x4)', bagaj: 594, uzunluk: 4720, agirlik: 1828, fiyat: 2600000, ikinciEl: 2050000 },
      { id: 'tesla-model-y', ad: 'Model Y Arkadan İtiş', seri: 'Model Y', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 299, tork: 420, hizlanma: 5.9, maksHiz: 201, tuketim: null, elektrikTuketim: 14.4, menzil: 500, batarya: 62, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 854, uzunluk: 4790, agirlik: 1928, fiyat: 2200000, ikinciEl: 1750000 },
      { id: 'tesla-model-3-perf', ad: 'Model 3 Performance', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 618, tork: 741, hizlanma: 3.1, maksHiz: 262, tuketim: null, elektrikTuketim: 16.3, menzil: 528, batarya: 78.1, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 594, uzunluk: 4720, agirlik: 1910, fiyat: 3000000, ikinciEl: 2350000 },
      { id: 'tesla-model-y-lr', ad: 'Model Y Long Range AWD', seri: 'Model Y', kasa: 'SUV', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 514, tork: 510, hizlanma: 4.8, maksHiz: 201, tuketim: null, elektrikTuketim: 15.6, menzil: 586, batarya: 78.1, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 854, uzunluk: 4790, agirlik: 1990, fiyat: 2600000, ikinciEl: 2050000 },
      { id: 'tesla-model-y-perf', ad: 'Model Y Performance', seri: 'Model Y', kasa: 'SUV', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 624, tork: 741, hizlanma: 3.5, maksHiz: 250, tuketim: null, elektrikTuketim: 16.2, menzil: 580, batarya: 78.4, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 854, uzunluk: 4797, agirlik: 2051, fiyat: 3200000, ikinciEl: 2500000 },
      { id: 'tesla-model-s', ad: 'Model S Plaid', seri: 'Model S', kasa: 'Sedan', yil: 2025, motor: 'Üç elektrik motoru', yakit: 'Elektrik', guc: 1020, tork: 1420, hizlanma: 2.1, maksHiz: 322, tuketim: null, elektrikTuketim: 18.7, menzil: 600, batarya: 100, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 793, uzunluk: 5021, agirlik: 2190, fiyat: 6500000, ikinciEl: 4800000 },
      { id: 'tesla-model-x', ad: 'Model X Plaid', seri: 'Model X', kasa: 'SUV', yil: 2025, motor: 'Üç elektrik motoru', yakit: 'Elektrik', guc: 1020, tork: 1420, hizlanma: 2.6, maksHiz: 262, tuketim: null, elektrikTuketim: 20.8, menzil: 543, batarya: 100, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 910, uzunluk: 5057, agirlik: 2455, fiyat: 7000000, ikinciEl: 5200000 }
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
      { id: 'togg-t10f-v2', ad: 'T10F V2 Uzun Menzil', seri: 'T10F', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.6, maksHiz: 190, tuketim: null, elektrikTuketim: 15.1, menzil: 623, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 435, uzunluk: 4830, agirlik: 2090, fiyat: 2050000, ikinciEl: 1650000 },
      { id: 'togg-t10f-4more', ad: 'T10F V2 4More', seri: 'T10F', kasa: 'Sedan', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 436, tork: 700, hizlanma: 4.6, maksHiz: 190, tuketim: null, elektrikTuketim: 16.2, menzil: 523, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: '4More (4x4)', bagaj: 435, uzunluk: 4830, agirlik: 2210, fiyat: 2350000, ikinciEl: 1850000 }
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
