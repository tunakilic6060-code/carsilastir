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
      { id: 'bmw-x5', ad: 'X5 xDrive40i', seri: 'X', kasa: 'SUV', yil: 2024, motor: '3.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 381, tork: 540, hizlanma: 5.4, maksHiz: 250, tuketim: 8.8, sanziman: '8 ileri otomatik', cekis: 'xDrive (4x4)', bagaj: 650, uzunluk: 4935, agirlik: 2165, fiyat: 9500000, ikinciEl: 7200000 },
      { id: 'bmw-320d-e90', ad: '320d (E90)', seri: '3 Serisi', kasa: 'Sedan', yil: 2011, motor: '2.0 Turbo Dizel', yakit: 'Dizel', guc: 184, tork: 380, hizlanma: 7.5, maksHiz: 235, tuketim: 4.7, sanziman: '6 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 460, uzunluk: 4531, agirlik: 1505, fiyat: null, ikinciEl: 1250000 },
      { id: 'bmw-520d-f10', ad: '520d (F10)', seri: '5 Serisi', kasa: 'Sedan', yil: 2014, motor: '2.0 Turbo Dizel', yakit: 'Dizel', guc: 190, tork: 400, hizlanma: 7.7, maksHiz: 235, tuketim: 4.5, sanziman: '8 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 4907, agirlik: 1695, fiyat: null, ikinciEl: 1450000 },
      { id: 'bmw-116d-f20', ad: '116d (F20)', seri: '1 Serisi', kasa: 'Hatchback', yil: 2015, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 116, tork: 270, hizlanma: 10.3, maksHiz: 200, tuketim: 3.8, sanziman: '8 ileri otomatik', cekis: 'Arkadan itiş', bagaj: 360, uzunluk: 4324, agirlik: 1395, fiyat: null, ikinciEl: 900000 },
      { id: 'bmw-x1-f48', ad: 'X1 sDrive18i (F48)', seri: 'X', kasa: 'SUV', yil: 2021, motor: '1.5 Turbo Benzin', yakit: 'Benzin', guc: 136, tork: 220, hizlanma: 9.7, maksHiz: 203, tuketim: 6.3, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 505, uzunluk: 4447, agirlik: 1515, fiyat: null, ikinciEl: 1950000 }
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
      { id: 'mercedes-c180-w205', ad: 'C 180 (W205)', seri: 'C Serisi', kasa: 'Sedan', yil: 2016, motor: '1.6 Turbo Benzin', yakit: 'Benzin', guc: 156, tork: 250, hizlanma: 8.5, maksHiz: 225, tuketim: 6.0, sanziman: '7G-TRONIC Plus otomatik', cekis: 'Arkadan itiş', bagaj: 455, uzunluk: 4686, agirlik: 1465, fiyat: null, ikinciEl: 1650000 },
      { id: 'mercedes-e250-w212', ad: 'E 250 CDI (W212)', seri: 'E Serisi', kasa: 'Sedan', yil: 2012, motor: '2.1 Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 500, hizlanma: 7.5, maksHiz: 242, tuketim: 5.3, sanziman: '7G-TRONIC otomatik', cekis: 'Arkadan itiş', bagaj: 540, uzunluk: 4868, agirlik: 1735, fiyat: null, ikinciEl: 1450000 },
      { id: 'mercedes-a180-w177', ad: 'A 180 d (W177)', seri: 'A Serisi', kasa: 'Hatchback', yil: 2019, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 116, tork: 260, hizlanma: 10.5, maksHiz: 202, tuketim: 4.2, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 370, uzunluk: 4419, agirlik: 1430, fiyat: null, ikinciEl: 1350000 },
      { id: 'mercedes-cla200', ad: 'CLA 200 (C118)', seri: 'CLA', kasa: 'Sedan', yil: 2021, motor: '1.3 Turbo Benzin', yakit: 'Benzin', guc: 163, tork: 250, hizlanma: 8.2, maksHiz: 229, tuketim: 6.1, sanziman: '7G-DCT otomatik', cekis: 'Önden çekiş', bagaj: 460, uzunluk: 4688, agirlik: 1360, fiyat: null, ikinciEl: 2150000 }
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
      { id: 'audi-a3-8y-sedan', ad: 'A3 Sedan 30 TFSI (8Y)', seri: 'A3', kasa: 'Sedan', yil: 2021, motor: '1.0 TFSI Turbo Benzin', yakit: 'Benzin', guc: 110, tork: 200, hizlanma: 10.6, maksHiz: 204, tuketim: 5.4, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 425, uzunluk: 4495, agirlik: 1290, fiyat: null, ikinciEl: 1700000 },
      { id: 'audi-a4-b9', ad: 'A4 2.0 TDI (B9)', seri: 'A4', kasa: 'Sedan', yil: 2017, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 150, tork: 320, hizlanma: 8.9, maksHiz: 220, tuketim: 4.2, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 480, uzunluk: 4726, agirlik: 1505, fiyat: null, ikinciEl: 1600000 },
      { id: 'audi-a6-c8', ad: 'A6 Sedan 2.0 TDI (C8)', seri: 'A6', kasa: 'Sedan', yil: 2019, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 204, tork: 400, hizlanma: 8.1, maksHiz: 246, tuketim: 4.9, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4939, agirlik: 1720, fiyat: null, ikinciEl: 2300000 },
      { id: 'audi-q3', ad: 'Q3 35 TFSI (F3)', seri: 'Q3', kasa: 'SUV', yil: 2021, motor: '1.5 TFSI Turbo Benzin', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 9.2, maksHiz: 207, tuketim: 7, sanziman: '7 ileri S tronic', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4484, agirlik: 1495, fiyat: null, ikinciEl: 2200000 }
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
      { id: 'toyota-corolla-e150', ad: 'Corolla 1.4 D-4D (E150)', seri: 'Corolla', kasa: 'Sedan', yil: 2011, motor: '1.4 D-4D Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 190, hizlanma: 12.5, maksHiz: 180, tuketim: 4.8, sanziman: '6 ileri MMT otomatik', cekis: 'Önden çekiş', bagaj: 450, uzunluk: 4540, agirlik: 1300, fiyat: null, ikinciEl: 600000 },
      { id: 'toyota-corolla-e170', ad: 'Corolla 1.6 (E170)', seri: 'Corolla', kasa: 'Sedan', yil: 2016, motor: '1.6 Benzin', yakit: 'Benzin', guc: 132, tork: 160, hizlanma: 11.1, maksHiz: 195, tuketim: 6.3, sanziman: 'Multidrive S CVT', cekis: 'Önden çekiş', bagaj: 452, uzunluk: 4620, agirlik: 1290, fiyat: null, ikinciEl: 900000 },
      { id: 'toyota-auris', ad: 'Auris 1.4 D-4D', seri: 'Auris', kasa: 'Hatchback', yil: 2014, motor: '1.4 D-4D Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 205, hizlanma: 12.5, maksHiz: 180, tuketim: 4.1, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 360, uzunluk: 4330, agirlik: 1310, fiyat: null, ikinciEl: 650000 },
      { id: 'toyota-corolla-cross', ad: 'Corolla Cross 1.8 Hybrid (2023)', seri: 'Corolla Cross', kasa: 'SUV', yil: 2023, motor: '1.8 Hibrit', yakit: 'Hibrit', guc: 140, tork: 185, hizlanma: 9.9, maksHiz: 170, tuketim: 5.1, sanziman: 'e-CVT otomatik', cekis: 'Önden çekiş', bagaj: 525, uzunluk: 4460, agirlik: 1410, fiyat: null, ikinciEl: 1900000 },
      { id: 'toyota-rav4', ad: 'RAV4 2.5 Hybrid 4x4 (2022)', seri: 'RAV4', kasa: 'SUV', yil: 2022, motor: '2.5 Hibrit', yakit: 'Hibrit', guc: 222, tork: 221, hizlanma: 8.1, maksHiz: 180, tuketim: 5.6, sanziman: 'e-CVT otomatik', cekis: 'AWD-i (4x4)', bagaj: 580, uzunluk: 4600, agirlik: 1645, fiyat: null, ikinciEl: 2450000 }
    ]
  },
  {
    id: 'renault',
    ad: 'Renault',
    logo: 'img/logolar/renault.svg',
    modeller: [
      { id: 'renault-clio', ad: 'Clio 1.0 TCe 90', seri: 'Clio', kasa: 'Hatchback', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 12.7, maksHiz: 175, tuketim: 5.7, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 391, uzunluk: 4053, agirlik: 1215, fiyat: 1400000, ikinciEl: 1150000 },
      { id: 'renault-megane-sedan', ad: 'Megane Sedan 1.3 TCe 140', seri: 'Megane', kasa: 'Sedan', yil: 2023, motor: '1.3 TCe Turbo', yakit: 'Benzin', guc: 140, tork: 240, hizlanma: 9.6, maksHiz: 205, tuketim: 6, sanziman: '7 ileri EDC', cekis: 'Önden çekiş', bagaj: 503, uzunluk: 4632, agirlik: 1350, fiyat: 1650000, ikinciEl: 1350000 },
      { id: 'renault-austral', ad: 'Austral 1.3 Mild Hybrid 160', seri: 'Austral', kasa: 'SUV', yil: 2024, motor: '1.3 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 158, tork: 270, hizlanma: 9.9, maksHiz: 200, tuketim: 6.4, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4510, agirlik: 1530, fiyat: 2300000, ikinciEl: 1900000 },
      { id: 'renault-clio4', ad: 'Clio 4 1.5 dCi', seri: 'Clio', kasa: 'Hatchback', yil: 2015, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.7, maksHiz: 178, tuketim: 3.6, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 300, uzunluk: 4062, agirlik: 1150, fiyat: null, ikinciEl: 650000 },
      { id: 'renault-fluence', ad: 'Fluence 1.5 dCi', seri: 'Fluence', kasa: 'Sedan', yil: 2013, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 240, hizlanma: 11.5, maksHiz: 190, tuketim: 4.4, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 530, uzunluk: 4622, agirlik: 1350, fiyat: null, ikinciEl: 600000 },
      { id: 'renault-megane4', ad: 'Megane 4 Hatchback 1.5 dCi', seri: 'Megane', kasa: 'Hatchback', yil: 2017, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 260, hizlanma: 11.3, maksHiz: 187, tuketim: 3.7, sanziman: '6 ileri EDC otomatik', cekis: 'Önden çekiş', bagaj: 434, uzunluk: 4359, agirlik: 1320, fiyat: null, ikinciEl: 850000 },
      { id: 'renault-captur', ad: 'Captur 1.3 TCe 140 (2021)', seri: 'Captur', kasa: 'SUV', yil: 2021, motor: '1.3 TCe Turbo', yakit: 'Benzin', guc: 140, tork: 260, hizlanma: 9.2, maksHiz: 196, tuketim: 5.9, sanziman: '7 ileri EDC', cekis: 'Önden çekiş', bagaj: 404, uzunluk: 4227, agirlik: 1353, fiyat: null, ikinciEl: 1200000 },
      { id: 'renault-taliant', ad: 'Taliant 1.0 TCe 90 (2022)', seri: 'Taliant', kasa: 'Sedan', yil: 2022, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 13.9, maksHiz: 169, tuketim: 6.1, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 628, uzunluk: 4396, agirlik: 1137, fiyat: null, ikinciEl: 800000 },
      { id: 'renault-symbol', ad: 'Symbol 1.5 dCi 90', seri: 'Symbol', kasa: 'Sedan', yil: 2018, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 12.2, maksHiz: 173, tuketim: 3.9, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 510, uzunluk: 4348, agirlik: 1059, fiyat: null, ikinciEl: 600000 },
      { id: 'renault-duster', ad: 'Duster 1.3 TCe 145 EDC', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.3 TCe Turbo', yakit: 'Benzin', guc: 145, tork: 250, hizlanma: null, maksHiz: null, tuketim: 6.7, sanziman: '7 ileri EDC', cekis: 'Önden çekiş', bagaj: 517, uzunluk: 4343, agirlik: 1360, fiyat: 1825000, ikinciEl: 1500000 }
    ]
  },
  {
    id: 'fiat',
    ad: 'Fiat',
    logo: 'img/logolar/fiat.svg',
    modeller: [
      { id: 'fiat-egea', ad: 'Egea Sedan 1.6 Multijet', seri: 'Egea', kasa: 'Sedan', yil: 2024, motor: '1.6 Multijet Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 320, hizlanma: 9.8, maksHiz: 200, tuketim: 4.6, sanziman: '6 ileri DCT', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4532, agirlik: 1340, fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'fiat-egea-cross', ad: 'Egea Cross 1.5 Hybrid', seri: 'Egea', kasa: 'Crossover', yil: 2024, motor: '1.5 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 240, hizlanma: 9.9, maksHiz: 200, tuketim: 5.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4380, agirlik: 1395, fiyat: 1550000, ikinciEl: 1250000 },
      { id: 'fiat-doblo', ad: 'Doblo 1.5 BlueHDi', seri: 'Doblo', kasa: 'MPV', yil: 2024, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 300, hizlanma: 10.9, maksHiz: 185, tuketim: 5.5, sanziman: '8 ileri otomatik', cekis: 'Önden çekiş', bagaj: 775, uzunluk: 4403, agirlik: 1500, fiyat: 1600000, ikinciEl: 1300000 },
      { id: 'fiat-linea', ad: 'Linea 1.3 Multijet', seri: 'Linea', kasa: 'Sedan', yil: 2012, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 95, tork: 200, hizlanma: 12.5, maksHiz: 180, tuketim: 4.5, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4560, agirlik: 1250, fiyat: null, ikinciEl: 450000 },
      { id: 'fiat-albea', ad: 'Albea 1.4', seri: 'Albea', kasa: 'Sedan', yil: 2008, motor: '1.4 Benzin', yakit: 'Benzin', guc: 77, tork: 115, hizlanma: 13, maksHiz: 165, tuketim: 7.1, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 515, uzunluk: 4186, agirlik: 1050, fiyat: null, ikinciEl: 280000 },
      { id: 'fiat-punto-evo', ad: 'Punto Evo 1.3 Multijet', seri: 'Punto', kasa: 'Hatchback', yil: 2011, motor: '1.3 Turbo Dizel', yakit: 'Dizel', guc: 95, tork: 200, hizlanma: 11.9, maksHiz: 182, tuketim: 4.2, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 275, uzunluk: 4065, agirlik: 1180, fiyat: null, ikinciEl: 380000 },
      { id: 'fiat-egea-hb', ad: 'Egea Hatchback 1.6 Multijet (2022)', seri: 'Egea', kasa: 'Hatchback', yil: 2022, motor: '1.6 Multijet Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 320, hizlanma: 9.8, maksHiz: 208, tuketim: 4.6, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4368, agirlik: 1340, fiyat: null, ikinciEl: 900000 }
    ]
  },
  {
    id: 'volkswagen',
    ad: 'Volkswagen',
    logo: 'img/logolar/volkswagen.svg',
    modeller: [
      { id: 'vw-polo', ad: 'Polo 1.0 TSI 95', seri: 'Polo', kasa: 'Hatchback', yil: 2024, motor: '1.0 TSI Turbo', yakit: 'Benzin', guc: 95, tork: 175, hizlanma: 10.8, maksHiz: 187, tuketim: 5.5, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 351, uzunluk: 4074, agirlik: 1180, fiyat: 1550000, ikinciEl: 1300000 },
      { id: 'vw-golf-gti', ad: 'Golf GTI 2.0 TSI 265', seri: 'Golf', kasa: 'Hatchback', yil: 2025, motor: '2.0 TSI Turbo', yakit: 'Benzin', guc: 265, tork: 370, hizlanma: 5.9, maksHiz: 250, tuketim: 7, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 374, uzunluk: 4289, agirlik: 1460, fiyat: 3600000, ikinciEl: 2800000 },
      { id: 'vw-passat', ad: 'Passat 1.5 eTSI 150', seri: 'Passat', kasa: 'Station Wagon', yil: 2025, motor: '1.5 eTSI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 9.2, maksHiz: 222, tuketim: 5.9, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 690, uzunluk: 4917, agirlik: 1563, fiyat: 3300000, ikinciEl: 2600000 },
      { id: 'vw-golf7', ad: 'Golf 7 1.6 TDI', seri: 'Golf', kasa: 'Hatchback', yil: 2015, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 250, hizlanma: 10.5, maksHiz: 196, tuketim: 4.1, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 380, uzunluk: 4255, agirlik: 1300, fiyat: null, ikinciEl: 1000000 },
      { id: 'vw-passat-b8', ad: 'Passat B8 1.6 TDI', seri: 'Passat', kasa: 'Sedan', yil: 2016, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 120, tork: 250, hizlanma: 10.7, maksHiz: 206, tuketim: 4.2, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 586, uzunluk: 4767, agirlik: 1460, fiyat: null, ikinciEl: 1250000 },
      { id: 'vw-jetta', ad: 'Jetta 1.6 TDI', seri: 'Jetta', kasa: 'Sedan', yil: 2013, motor: '1.6 TDI Turbo Dizel', yakit: 'Dizel', guc: 105, tork: 250, hizlanma: 11.6, maksHiz: 190, tuketim: 4.4, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 510, uzunluk: 4644, agirlik: 1350, fiyat: null, ikinciEl: 700000 },
      { id: 'vw-taigo', ad: 'Taigo 1.0 TSI 116', seri: 'Taigo', kasa: 'Crossover', yil: 2025, motor: '1.0 TSI Turbo', yakit: 'Benzin', guc: 116, tork: 200, hizlanma: 10.2, maksHiz: 196, tuketim: 5.6, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 440, uzunluk: 4266, agirlik: 1188, fiyat: 2330000, ikinciEl: 1750000 },
      { id: 'vw-tiguan', ad: 'Tiguan 1.5 TSI 150 (2019)', seri: 'Tiguan', kasa: 'SUV', yil: 2019, motor: '1.5 TSI Turbo Benzin', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 9.2, maksHiz: 200, tuketim: 5.8, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 615, uzunluk: 4486, agirlik: 1465, fiyat: null, ikinciEl: 1650000 },
      { id: 'vw-troc', ad: 'T-Roc 1.5 TSI 150 (2020)', seri: 'T-Roc', kasa: 'SUV', yil: 2020, motor: '1.5 TSI Turbo Benzin', yakit: 'Benzin', guc: 150, tork: 250, hizlanma: 8.6, maksHiz: 205, tuketim: 6.5, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 445, uzunluk: 4234, agirlik: 1279, fiyat: null, ikinciEl: 1500000 },
      { id: 'vw-caddy', ad: 'Caddy 2.0 TDI 102 (2018)', seri: 'Caddy', kasa: 'MPV', yil: 2018, motor: '2.0 TDI Turbo Dizel', yakit: 'Dizel', guc: 102, tork: 250, hizlanma: 13, maksHiz: 170, tuketim: 5.1, sanziman: '6 ileri DSG', cekis: 'Önden çekiş', bagaj: 750, uzunluk: 4408, agirlik: 1437, fiyat: null, ikinciEl: 950000 }
    ]
  },
  {
    id: 'hyundai',
    ad: 'Hyundai',
    logo: 'img/logolar/hyundai.svg',
    modeller: [
      { id: 'hyundai-i20', ad: 'i20 1.0 T-GDI 100', seri: 'i20', kasa: 'Hatchback', yil: 2024, motor: '1.0 T-GDI Turbo', yakit: 'Benzin', guc: 100, tork: 172, hizlanma: 10.4, maksHiz: 188, tuketim: 5.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 352, uzunluk: 4065, agirlik: 1180, fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'hyundai-tucson', ad: 'Tucson 1.6 T-GDI 48V', seri: 'Tucson', kasa: 'SUV', yil: 2025, motor: '1.6 T-GDI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 180, tork: 265, hizlanma: 9, maksHiz: 201, tuketim: 6.9, sanziman: '7 ileri DCT', cekis: 'HTRAC (4x4)', bagaj: 577, uzunluk: 4510, agirlik: 1640, fiyat: 2600000, ikinciEl: 2100000 },
      { id: 'hyundai-ioniq5', ad: 'IONIQ 5 84 kWh RWD', seri: 'IONIQ 5', kasa: 'Crossover', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 229, tork: 350, hizlanma: 7.5, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 570, batarya: 84, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 520, uzunluk: 4655, agirlik: 2010, fiyat: 3200000, ikinciEl: 2450000 },
      { id: 'hyundai-accent-blue', ad: 'Accent Blue 1.6 CRDi', seri: 'Accent', kasa: 'Sedan', yil: 2015, motor: '1.6 CRDi Turbo Dizel', yakit: 'Dizel', guc: 136, tork: 260, hizlanma: 10.2, maksHiz: 190, tuketim: 4.6, sanziman: '6 ileri otomatik', cekis: 'Önden çekiş', bagaj: 465, uzunluk: 4370, agirlik: 1250, fiyat: null, ikinciEl: 650000 },
      { id: 'hyundai-accent-era', ad: 'Accent Era 1.5 CRDi', seri: 'Accent', kasa: 'Sedan', yil: 2010, motor: '1.5 CRDi Turbo Dizel', yakit: 'Dizel', guc: 110, tork: 235, hizlanma: 11.8, maksHiz: 182, tuketim: 4.9, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 389, uzunluk: 4280, agirlik: 1200, fiyat: null, ikinciEl: 420000 },
      { id: 'hyundai-getz', ad: 'Getz 1.3', seri: 'Getz', kasa: 'Hatchback', yil: 2007, motor: '1.3 Benzin', yakit: 'Benzin', guc: 82, tork: 119, hizlanma: 12, maksHiz: 170, tuketim: 6.4, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 254, uzunluk: 3825, agirlik: 1000, fiyat: null, ikinciEl: 300000 },
      { id: 'hyundai-kona', ad: 'Kona 1.6 T-GDI 180', seri: 'Kona', kasa: 'SUV', yil: 2025, motor: '1.6 T-GDI Turbo', yakit: 'Benzin', guc: 180, tork: 265, hizlanma: 8.1, maksHiz: 210, tuketim: 6.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 466, uzunluk: 4350, agirlik: 1435, fiyat: 2310000, ikinciEl: 1850000 },
      { id: 'hyundai-bayon', ad: 'Bayon 1.0 T-GDI 100 (2022)', seri: 'Bayon', kasa: 'Crossover', yil: 2022, motor: '1.0 T-GDI Turbo', yakit: 'Benzin', guc: 100, tork: 172, hizlanma: 11.7, maksHiz: 180, tuketim: 6.4, sanziman: '7 ileri DCT', cekis: 'Önden çekiş', bagaj: 411, uzunluk: 4180, agirlik: 1195, fiyat: null, ikinciEl: 1050000 }
    ]
  },
  {
    id: 'peugeot',
    ad: 'Peugeot',
    logo: 'img/logolar/peugeot.svg',
    modeller: [
      { id: 'peugeot-208', ad: '208 1.2 PureTech 100', seri: '208', kasa: 'Hatchback', yil: 2024, motor: '1.2 PureTech Turbo', yakit: 'Benzin', guc: 100, tork: 205, hizlanma: 10.9, maksHiz: 188, tuketim: 5.6, sanziman: '8 ileri EAT8', cekis: 'Önden çekiş', bagaj: 311, uzunluk: 4055, agirlik: 1165, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'peugeot-3008', ad: '3008 1.2 Hybrid 136', seri: '3008', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 201, tuketim: 5.6, sanziman: '6 ileri e-DCS6', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4542, agirlik: 1575, fiyat: 2700000, ikinciEl: 2200000 },
      { id: 'peugeot-408', ad: '408 1.2 Hybrid 136', seri: '408', kasa: 'Crossover', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 208, tuketim: 5.2, sanziman: '6 ileri e-DCS6 otomatik', cekis: 'Önden çekiş', bagaj: 536, uzunluk: 4687, agirlik: 1460, fiyat: 2300000, ikinciEl: 1850000 },
      { id: 'peugeot-206', ad: '206 1.4', seri: '206', kasa: 'Hatchback', yil: 2006, motor: '1.4 Benzin', yakit: 'Benzin', guc: 75, tork: 120, hizlanma: 13, maksHiz: 170, tuketim: 6.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 245, uzunluk: 3835, agirlik: 1000, fiyat: null, ikinciEl: 260000 },
      { id: 'peugeot-301', ad: '301 1.6 HDi', seri: '301', kasa: 'Sedan', yil: 2015, motor: '1.6 HDi Turbo Dizel', yakit: 'Dizel', guc: 92, tork: 230, hizlanma: 11.8, maksHiz: 180, tuketim: 4.1, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 506, uzunluk: 4442, agirlik: 1165, fiyat: null, ikinciEl: 530000 },
      { id: 'peugeot-308-p5', ad: '308 1.2 PureTech 130 (2022)', seri: '308', kasa: 'Hatchback', yil: 2022, motor: '1.2 PureTech Turbo Benzin', yakit: 'Benzin', guc: 130, tork: 230, hizlanma: 9.7, maksHiz: 210, tuketim: 5.4, sanziman: '8 ileri EAT8 otomatik', cekis: 'Önden çekiş', bagaj: 412, uzunluk: 4367, agirlik: 1300, fiyat: null, ikinciEl: 1450000 },
      { id: 'peugeot-2008', ad: '2008 1.2 PureTech 130 (2022)', seri: '2008', kasa: 'SUV', yil: 2022, motor: '1.2 PureTech Turbo Benzin', yakit: 'Benzin', guc: 130, tork: 230, hizlanma: 9.4, maksHiz: 198, tuketim: 5.9, sanziman: '8 ileri EAT8 otomatik', cekis: 'Önden çekiş', bagaj: 434, uzunluk: 4300, agirlik: 1205, fiyat: null, ikinciEl: 1400000 },
      { id: 'peugeot-5008', ad: '5008 1.5 BlueHDi 130 (2022)', seri: '5008', kasa: 'SUV', yil: 2022, motor: '1.5 BlueHDi Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 300, hizlanma: 11.8, maksHiz: 190, tuketim: 5.2, sanziman: '8 ileri EAT8 otomatik', cekis: 'Önden çekiş', bagaj: 780, uzunluk: 4641, agirlik: 1536, fiyat: null, ikinciEl: 1950000 },
      { id: 'peugeot-307', ad: '307 1.6 16V', seri: '307', kasa: 'Hatchback', yil: 2004, motor: '1.6 16V Benzin', yakit: 'Benzin', guc: 110, tork: 147, hizlanma: 11, maksHiz: 190, tuketim: 7.2, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 341, uzunluk: 4202, agirlik: 1176, fiyat: null, ikinciEl: 320000 }
    ]
  },
  {
    id: 'dacia',
    ad: 'Dacia',
    logo: 'img/logolar/dacia.svg',
    modeller: [
      { id: 'dacia-sandero', ad: 'Sandero Stepway 1.0 TCe 90', seri: 'Sandero', kasa: 'Hatchback', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 13.4, maksHiz: 170, tuketim: 5.9, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 328, uzunluk: 4099, agirlik: 1120, fiyat: 1150000, ikinciEl: 950000 },
      { id: 'dacia-duster', ad: 'Duster 1.2 TCe 130 Hibrit', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10, maksHiz: 182, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 517, uzunluk: 4343, agirlik: 1330, fiyat: 1500000, ikinciEl: 1250000 },
      { id: 'dacia-jogger', ad: 'Jogger 1.0 TCe 110', seri: 'Jogger', kasa: 'MPV', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 110, tork: 200, hizlanma: 11.2, maksHiz: 183, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 708, uzunluk: 4547, agirlik: 1205, fiyat: 1300000, ikinciEl: 1100000 },
      { id: 'dacia-sandero-2014', ad: 'Sandero 1.5 dCi (2014)', seri: 'Sandero', kasa: 'Hatchback', yil: 2014, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.8, maksHiz: 170, tuketim: 3.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 320, uzunluk: 4058, agirlik: 1090, fiyat: null, ikinciEl: 500000 },
      { id: 'dacia-logan-mcv', ad: 'Logan MCV 1.5 dCi', seri: 'Logan', kasa: 'Station Wagon', yil: 2015, motor: '1.5 dCi Turbo Dizel', yakit: 'Dizel', guc: 90, tork: 220, hizlanma: 11.8, maksHiz: 168, tuketim: 3.8, sanziman: '5 ileri manuel', cekis: 'Önden çekiş', bagaj: 573, uzunluk: 4492, agirlik: 1165, fiyat: null, ikinciEl: 520000 },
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
      { id: 'tesla-model-y', ad: 'Model Y Arkadan İtiş', seri: 'Model Y', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 299, tork: 420, hizlanma: 5.9, maksHiz: 201, tuketim: null, elektrikTuketim: 14.4, menzil: 500, batarya: 62, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 854, uzunluk: 4790, agirlik: 1928, fiyat: 2200000, ikinciEl: 1750000 },
      { id: 'tesla-model-3-2023', ad: 'Model 3 RWD (2023)', seri: 'Model 3', kasa: 'Sedan', yil: 2023, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 283, tork: 420, hizlanma: 6.1, maksHiz: 225, tuketim: null, elektrikTuketim: 14.4, menzil: 491, batarya: 57.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 561, uzunluk: 4694, agirlik: 1765, fiyat: null, ikinciEl: 1350000 },
      { id: 'tesla-model-y-2023', ad: 'Model Y RWD (2023)', seri: 'Model Y', kasa: 'SUV', yil: 2023, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 299, tork: 420, hizlanma: 6.9, maksHiz: 217, tuketim: null, elektrikTuketim: 15.7, menzil: 455, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 854, uzunluk: 4751, agirlik: 1909, fiyat: null, ikinciEl: 1450000 },
      { id: 'tesla-model-y-lr-2023', ad: 'Model Y Long Range (2023)', seri: 'Model Y', kasa: 'SUV', yil: 2023, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 514, tork: 493, hizlanma: 5, maksHiz: 217, tuketim: null, elektrikTuketim: 16.9, menzil: 533, batarya: 75, sanziman: 'Tek vites otomatik', cekis: 'Dört çeker (AWD)', bagaj: 854, uzunluk: 4751, agirlik: 1979, fiyat: null, ikinciEl: 1650000 }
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
