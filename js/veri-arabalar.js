/* ==========================================================
   Carşılaştır - Araba verileri
   Yeni marka eklemek için: ARABA_MARKALARI listesine bir nesne ekleyin.
   Yeni model eklemek için: ilgili markanın "modeller" listesine ekleyin.
   Fotoğraf: img/arabalar/<id>.webp (büyük) ve <id>-k.webp (küçük)
   Not: Değerler yaklaşıktır; üretici verileri yıla ve pakete göre değişebilir.
   fiyat    → TAHMİNİ sıfır (yeni) fiyatı, Türk lirası
   ikinciEl → TAHMİNİ 2. el fiyatı (yaklaşık 3 yaşında, ortalama kilometrede), Türk lirası
   Fiyatlar resmi değildir; kampanya, kur ve vergiye göre sık değişir.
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
      { id: 'bmw-m5', ad: 'M5', seri: 'M', kasa: 'Sedan', yil: 2025, motor: '4.4 V8 Plug-in Hibrit', yakit: 'Benzin + Elektrik', guc: 727, tork: 1000, hizlanma: 3.5, maksHiz: 250, tuketim: 1.7, sanziman: '8 ileri M Steptronic', cekis: 'M xDrive (4x4)', bagaj: 466, uzunluk: 5096, agirlik: 2435, fiyat: 16000000, ikinciEl: 11200000 },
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
      { id: 'mercedes-c63', ad: 'AMG C 63 S E Performance', seri: 'AMG', kasa: 'Sedan', yil: 2024, motor: '2.0 Turbo Plug-in Hibrit', yakit: 'Benzin + Elektrik', guc: 680, tork: 1020, hizlanma: 3.4, maksHiz: 280, tuketim: 6.9, sanziman: 'AMG 9 ileri MCT', cekis: '4MATIC+ (4x4)', bagaj: 279, uzunluk: 4842, agirlik: 2111, fiyat: 12000000, ikinciEl: 8400000 }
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
  { anahtar: 'tuketim', ad: 'Ort. yakıt tüketimi', birim: 'L/100 km', daha: 'dusuk' },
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
