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
      { id: 'bmw-x5', ad: 'X5 xDrive40i', seri: 'X', kasa: 'SUV', yil: 2024, motor: '3.0 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 381, tork: 540, hizlanma: 5.4, maksHiz: 250, tuketim: 8.8, sanziman: '8 ileri otomatik', cekis: 'xDrive (4x4)', bagaj: 650, uzunluk: 4935, agirlik: 2165, fiyat: 9500000, ikinciEl: 7200000 }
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
      { id: 'mercedes-c63', ad: 'AMG C 63 S E Performance', seri: 'AMG', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Plug-in Hibrit', yakit: 'Benzin + Elektrik', phev: true, guc: 680, tork: 1020, hizlanma: 3.4, maksHiz: 280, tuketim: 6.9, sanziman: 'AMG 9 ileri MCT', cekis: '4MATIC+ (4x4)', bagaj: 279, uzunluk: 4842, agirlik: 2111, fiyat: 12000000, ikinciEl: 8400000 }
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
      { id: 'audi-rs6', ad: 'RS 6 Avant performance', seri: 'RS', kasa: 'Station Wagon', yil: 2024, motor: '4.0 V8 Çift Turbo', yakit: 'Benzin (hafif hibrit)', guc: 630, tork: 850, hizlanma: 3.4, maksHiz: 250, tuketim: 12.4, sanziman: '8 ileri tiptronic', cekis: 'quattro (4x4)', bagaj: 565, uzunluk: 4995, agirlik: 2075, fiyat: 17000000, ikinciEl: 11900000 }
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
      { id: 'toyota-rav4', ad: 'RAV4 2.5 Hybrid AWD-i', seri: 'RAV4', kasa: 'SUV', yil: 2024, motor: '2.5 Hibrit', yakit: 'Hibrit', guc: 222, tork: 221, hizlanma: 8.1, maksHiz: 180, tuketim: 5.8, sanziman: 'e-CVT otomatik', cekis: 'AWD-i (4x4)', bagaj: 580, uzunluk: 4600, agirlik: 1745, fiyat: 3100000, ikinciEl: 2550000 }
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
      { id: 'renault-austral', ad: 'Austral 1.3 Mild Hybrid 160', seri: 'Austral', kasa: 'SUV', yil: 2024, motor: '1.3 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 158, tork: 270, hizlanma: 9.9, maksHiz: 200, tuketim: 6.4, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 500, uzunluk: 4510, agirlik: 1530, fiyat: 2300000, ikinciEl: 1900000 }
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
      { id: 'fiat-doblo', ad: 'Doblo 1.5 BlueHDi', seri: 'Doblo', kasa: 'MPV', yil: 2024, motor: '1.5 Turbo Dizel', yakit: 'Dizel', guc: 130, tork: 300, hizlanma: 10.9, maksHiz: 185, tuketim: 5.5, sanziman: '8 ileri otomatik', cekis: 'Önden çekiş', bagaj: 775, uzunluk: 4403, agirlik: 1500, fiyat: 1600000, ikinciEl: 1300000 }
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
      { id: 'vw-tiguan', ad: 'Tiguan 1.5 eTSI 150', seri: 'Tiguan', kasa: 'SUV', yil: 2025, motor: '1.5 eTSI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 150, tork: 250, hizlanma: 9.1, maksHiz: 206, tuketim: 6.2, sanziman: '7 ileri DSG', cekis: 'Önden çekiş', bagaj: 652, uzunluk: 4539, agirlik: 1600, fiyat: 2950000, ikinciEl: 2400000 }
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
      { id: 'hyundai-tucson', ad: 'Tucson 1.6 T-GDI 48V', seri: 'Tucson', kasa: 'SUV', yil: 2025, motor: '1.6 T-GDI Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 180, tork: 265, hizlanma: 9.0, maksHiz: 201, tuketim: 6.9, sanziman: '7 ileri DCT', cekis: 'HTRAC (4x4)', bagaj: 577, uzunluk: 4510, agirlik: 1640, fiyat: 2600000, ikinciEl: 2100000 }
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
      { id: 'peugeot-3008', ad: '3008 1.2 Hybrid 136', seri: '3008', kasa: 'SUV', yil: 2025, motor: '1.2 Turbo Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 136, tork: 230, hizlanma: 10.2, maksHiz: 201, tuketim: 5.6, sanziman: '6 ileri e-DCS6', cekis: 'Önden çekiş', bagaj: 520, uzunluk: 4542, agirlik: 1575, fiyat: 2700000, ikinciEl: 2200000 }
    ]
  },
  {
    id: 'dacia',
    ad: 'Dacia',
    logo: 'img/logolar/dacia.svg',
    modeller: [
      { id: 'dacia-sandero', ad: 'Sandero Stepway 1.0 TCe 90', seri: 'Sandero', kasa: 'Hatchback', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 90, tork: 142, hizlanma: 13.4, maksHiz: 170, tuketim: 5.9, sanziman: 'X-Tronic CVT', cekis: 'Önden çekiş', bagaj: 328, uzunluk: 4099, agirlik: 1120, fiyat: 1150000, ikinciEl: 950000 },
      { id: 'dacia-jogger', ad: 'Jogger 1.0 TCe 110', seri: 'Jogger', kasa: 'MPV', yil: 2024, motor: '1.0 TCe Turbo', yakit: 'Benzin', guc: 110, tork: 200, hizlanma: 11.2, maksHiz: 183, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 708, uzunluk: 4547, agirlik: 1205, fiyat: 1300000, ikinciEl: 1100000 },
      { id: 'dacia-duster', ad: 'Duster 1.2 TCe 130 Hibrit', seri: 'Duster', kasa: 'SUV', yil: 2025, motor: '1.2 TCe Hafif Hibrit', yakit: 'Benzin (hafif hibrit)', guc: 130, tork: 230, hizlanma: 10.0, maksHiz: 182, tuketim: 5.7, sanziman: '6 ileri manuel', cekis: 'Önden çekiş', bagaj: 517, uzunluk: 4343, agirlik: 1330, fiyat: 1500000, ikinciEl: 1250000 }
    ]
  },
  {
    id: 'tesla',
    ad: 'Tesla',
    logo: 'img/logolar/tesla.svg',
    modeller: [
      { id: 'tesla-model-3', ad: 'Model 3 Arkadan İtiş', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 283, tork: 420, hizlanma: 6.1, maksHiz: 201, tuketim: null, elektrikTuketim: 13.2, menzil: 513, batarya: 60, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 594, uzunluk: 4720, agirlik: 1765, fiyat: 2100000, ikinciEl: 1650000 },
      { id: 'tesla-model-3-lr', ad: 'Model 3 Long Range AWD', seri: 'Model 3', kasa: 'Sedan', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 498, tork: 493, hizlanma: 4.4, maksHiz: 201, tuketim: null, elektrikTuketim: 13.9, menzil: 678, batarya: 78, sanziman: 'Tek vites otomatik', cekis: 'Dual Motor (4x4)', bagaj: 594, uzunluk: 4720, agirlik: 1828, fiyat: 2600000, ikinciEl: 2050000 },
      { id: 'tesla-model-y', ad: 'Model Y Arkadan İtiş', seri: 'Model Y', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 299, tork: 420, hizlanma: 5.9, maksHiz: 201, tuketim: null, elektrikTuketim: 14.4, menzil: 500, batarya: 62, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 854, uzunluk: 4790, agirlik: 1928, fiyat: 2200000, ikinciEl: 1750000 }
    ]
  },
  {
    id: 'togg',
    ad: 'Togg',
    logo: 'img/logolar/togg.svg',
    modeller: [
      { id: 'togg-t10x-v1', ad: 'T10X V1 Standart Menzil', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.8, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 314, batarya: 52.4, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 441, uzunluk: 4599, agirlik: 1985, fiyat: 1600000, ikinciEl: 1300000 },
      { id: 'togg-t10x-v2', ad: 'T10X V2 Uzun Menzil', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Tek elektrik motoru', yakit: 'Elektrik', guc: 218, tork: 350, hizlanma: 7.8, maksHiz: 185, tuketim: null, elektrikTuketim: 16.9, menzil: 523, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: 'Arkadan itiş', bagaj: 441, uzunluk: 4599, agirlik: 2150, fiyat: 1900000, ikinciEl: 1550000 },
      { id: 'togg-t10x-4more', ad: 'T10X V2 4More', seri: 'T10X', kasa: 'SUV', yil: 2025, motor: 'Çift elektrik motoru', yakit: 'Elektrik', guc: 435, tork: 700, hizlanma: 4.8, maksHiz: 185, tuketim: null, elektrikTuketim: 18.8, menzil: 468, batarya: 88.5, sanziman: 'Tek vites otomatik', cekis: '4More (4x4)', bagaj: 441, uzunluk: 4599, agirlik: 2250, fiyat: 2300000, ikinciEl: 1850000 }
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
