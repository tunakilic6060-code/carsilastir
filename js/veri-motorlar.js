/* ==========================================================
   Carşılaştır - Motosiklet verileri
   Yeni marka eklemek için: MOTOR_MARKALARI listesine bir nesne ekleyin.
   Yeni model eklemek için: ilgili markanın "modeller" listesine ekleyin.
   Fotoğraf: img/motorlar/<id>.webp (büyük) ve <id>-k.webp (küçük)
   Not: Teknik değerler yaklaşıktır; model yılına göre değişebilir.
   agirlik  → yakıt dolu (ıslak) ağırlık, kg
   ehliyet  → Türkiye'de gereken ehliyet sınıfı (A1, A2, A)
   fiyat    → TAHMİNİ sıfır (yeni) fiyatı, Türk lirası. Artık satılmayan eski modellerde null.
   ikinciEl → TAHMİNİ 2. el fiyatı, Türk lirası. Satıştaki modelde yaklaşık 3 yaşında,
              eski modelde kendi model yılında, ortalama kilometredeki araç içindir.
   Fiyatlar resmi değildir; kampanya, kur ve vergiye göre sık değişir.
   ========================================================== */

const MOTOR_MARKALARI = [
  {
    id: 'yamaha',
    ad: 'Yamaha',
    logo: 'img/logolar/yamaha.svg',
    modeller: [
      { id: 'yamaha-r7', ad: 'YZF-R7', seri: 'R', sinif: 'Sport', yil: 2025, motorHacmi: 689, silindir: '2 silindir sıralı', guc: 73, tork: 67, agirlik: 188, maksHiz: 215, tuketim: 4.3, depo: 13, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 820000, ikinciEl: 660000 },
      { id: 'yamaha-mt09', ad: 'MT-09', seri: 'MT', sinif: 'Naked', yil: 2025, motorHacmi: 890, silindir: '3 silindir sıralı', guc: 119, tork: 93, agirlik: 193, maksHiz: 230, tuketim: 5, depo: 14, seleYuksekligi: 825, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1050000, ikinciEl: 840000 },
      { id: 'yamaha-tracer9', ad: 'Tracer 9 GT', seri: 'Tracer', sinif: 'Sport Touring', yil: 2025, motorHacmi: 890, silindir: '3 silindir sıralı', guc: 119, tork: 93, agirlik: 223, maksHiz: 220, tuketim: 5, depo: 19, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1400000, ikinciEl: 1120000 },
      { id: 'yamaha-nmax', ad: 'NMAX 125', seri: 'NMAX', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 12, tork: 11, agirlik: 131, maksHiz: 105, tuketim: 2.2, depo: 7.1, seleYuksekligi: 765, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 180000, ikinciEl: 140000 },
      { id: 'yamaha-r25-2016', ad: 'YZF-R25 (2016)', seri: 'R', sinif: 'Sport', yil: 2016, motorHacmi: 249, silindir: '2 silindir sıralı', guc: 36, tork: 23, agirlik: 166, maksHiz: 180, tuketim: 3.9, depo: 14.5, seleYuksekligi: 780, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 240000 },
      { id: 'yamaha-mt07-2016', ad: 'MT-07 (2016)', seri: 'MT', sinif: 'Naked', yil: 2016, motorHacmi: 689, silindir: '2 silindir sıralı', guc: 75, tork: 68, agirlik: 179, maksHiz: 210, tuketim: 4.3, depo: 14, seleYuksekligi: 805, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 400000 }
    ]
  },
  {
    id: 'honda',
    ad: 'Honda',
    logo: 'img/logolar/honda.svg',
    modeller: [
      { id: 'honda-cb650r', ad: 'CB650R', seri: 'CB', sinif: 'Naked', yil: 2024, motorHacmi: 649, silindir: '4 silindir sıralı', guc: 95, tork: 63, agirlik: 207, maksHiz: 220, tuketim: 5, depo: 15.4, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 800000, ikinciEl: 640000 },
      { id: 'honda-nc750x', ad: 'NC750X', seri: 'NC', sinif: 'Adventure', yil: 2025, motorHacmi: 745, silindir: '2 silindir sıralı', guc: 58, tork: 69, agirlik: 214, maksHiz: 190, tuketim: 3.5, depo: 14.1, seleYuksekligi: 800, sanziman: '6 ileri DCT otomatik', ehliyet: 'A', fiyat: 700000, ikinciEl: 560000 },
      { id: 'honda-africa-twin', ad: 'CRF1100L Africa Twin', seri: 'Africa Twin', sinif: 'Adventure', yil: 2025, motorHacmi: 1084, silindir: '2 silindir sıralı', guc: 102, tork: 112, agirlik: 231, maksHiz: 200, tuketim: 5, depo: 18.8, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1350000, ikinciEl: 1080000 },
      { id: 'honda-pcx', ad: 'PCX 125', seri: 'PCX', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 12, tork: 12, agirlik: 130, maksHiz: 100, tuketim: 2.1, depo: 8.1, seleYuksekligi: 764, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 170000, ikinciEl: 140000 },
      { id: 'honda-cbr250r', ad: 'CBR250R', seri: 'CBR', sinif: 'Sport', yil: 2012, motorHacmi: 249, silindir: 'Tek silindir', guc: 26, tork: 23, agirlik: 161, maksHiz: 150, tuketim: 3, depo: 13, seleYuksekligi: 780, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 170000 },
      { id: 'honda-hornet600', ad: 'CB600F Hornet', seri: 'Hornet', sinif: 'Naked', yil: 2008, motorHacmi: 599, silindir: '4 silindir sıralı', guc: 102, tork: 63, agirlik: 198, maksHiz: 230, tuketim: 5.5, depo: 19, seleYuksekligi: 800, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 230000 }
    ]
  },
  {
    id: 'suzuki',
    ad: 'Suzuki',
    logo: 'img/logolar/suzuki.svg',
    modeller: [
      { id: 'suzuki-gsx8s', ad: 'GSX-8S', seri: 'GSX', sinif: 'Naked', yil: 2025, motorHacmi: 776, silindir: '2 silindir sıralı', guc: 83, tork: 78, agirlik: 202, maksHiz: 220, tuketim: 4.4, depo: 14, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 700000, ikinciEl: 560000 },
      { id: 'suzuki-vstrom800de', ad: 'V-Strom 800DE', seri: 'V-Strom', sinif: 'Adventure', yil: 2025, motorHacmi: 776, silindir: '2 silindir sıralı', guc: 84, tork: 78, agirlik: 230, maksHiz: 200, tuketim: 4.6, depo: 20, seleYuksekligi: 855, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 850000, ikinciEl: 680000 },
      { id: 'suzuki-gsxs1000', ad: 'GSX-S1000', seri: 'GSX-S', sinif: 'Naked', yil: 2025, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 152, tork: 106, agirlik: 214, maksHiz: 250, tuketim: 6.4, depo: 19, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1050000, ikinciEl: 840000 },
      { id: 'suzuki-gsxr600-2011', ad: 'GSX-R600 (2011)', seri: 'GSX-R', sinif: 'Sport', yil: 2011, motorHacmi: 599, silindir: '4 silindir sıralı', guc: 125, tork: 70, agirlik: 187, maksHiz: 260, tuketim: 6, depo: 17, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 330000 },
      { id: 'suzuki-hayabusa-2010', ad: 'Hayabusa (2010)', seri: 'Hayabusa', sinif: 'Sport', yil: 2010, motorHacmi: 1340, silindir: '4 silindir sıralı', guc: 197, tork: 155, agirlik: 260, maksHiz: 299, tuketim: 7, depo: 21, seleYuksekligi: 805, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 700000 },
      { id: 'suzuki-vstrom650-2014', ad: 'V-Strom 650 (2014)', seri: 'V-Strom', sinif: 'Adventure', yil: 2014, motorHacmi: 645, silindir: '2 silindir V', guc: 69, tork: 60, agirlik: 214, maksHiz: 190, tuketim: 4.4, depo: 20, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 300000 }
    ]
  },
  {
    id: 'ducati',
    ad: 'Ducati',
    logo: 'img/logolar/ducati.svg',
    modeller: [
      { id: 'ducati-monster', ad: 'Monster', seri: 'Monster', sinif: 'Naked', yil: 2025, motorHacmi: 937, silindir: '2 silindir L (V2)', guc: 111, tork: 93, agirlik: 188, maksHiz: 230, tuketim: 5.2, depo: 14, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1100000, ikinciEl: 880000 },
      { id: 'ducati-scrambler', ad: 'Scrambler Icon', seri: 'Scrambler', sinif: 'Klasik', yil: 2025, motorHacmi: 803, silindir: '2 silindir L (V2)', guc: 73, tork: 65, agirlik: 176, maksHiz: 190, tuketim: 5, depo: 13.5, seleYuksekligi: 795, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 750000, ikinciEl: 600000 },
      { id: 'ducati-multistrada', ad: 'Multistrada V4 S', seri: 'Multistrada', sinif: 'Adventure', yil: 2025, motorHacmi: 1158, silindir: '4 silindir V4', guc: 170, tork: 124, agirlik: 230, maksHiz: 250, tuketim: 6.6, depo: 22, seleYuksekligi: 840, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2600000, ikinciEl: 2080000 },
      { id: 'ducati-monster696', ad: 'Monster 696', seri: 'Monster', sinif: 'Naked', yil: 2010, motorHacmi: 696, silindir: '2 silindir L', guc: 80, tork: 69, agirlik: 185, maksHiz: 210, tuketim: 5, depo: 15, seleYuksekligi: 770, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 300000 },
      { id: 'ducati-1199', ad: 'Panigale 1199 (2013)', seri: 'Panigale', sinif: 'Sport', yil: 2013, motorHacmi: 1198, silindir: '2 silindir L', guc: 195, tork: 132, agirlik: 188, maksHiz: 299, tuketim: 7, depo: 17, seleYuksekligi: 825, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 900000 },
      { id: 'ducati-diavel-2012', ad: 'Diavel (2012)', seri: 'Diavel', sinif: 'Cruiser', yil: 2012, motorHacmi: 1198, silindir: '2 silindir L', guc: 162, tork: 128, agirlik: 239, maksHiz: 270, tuketim: 6.5, depo: 17, seleYuksekligi: 770, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 650000 }
    ]
  },
  {
    id: 'bmw-motorrad',
    ad: 'BMW Motorrad',
    logo: 'img/logolar/bmw.svg',
    modeller: [
      { id: 'bmw-g310r', ad: 'G 310 R', seri: 'G', sinif: 'Naked', yil: 2025, motorHacmi: 313, silindir: 'Tek silindir', guc: 34, tork: 28, agirlik: 164, maksHiz: 143, tuketim: 3.3, depo: 11, seleYuksekligi: 785, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 330000, ikinciEl: 260000 },
      { id: 'bmw-f900r', ad: 'F 900 R', seri: 'F', sinif: 'Naked', yil: 2025, motorHacmi: 895, silindir: '2 silindir sıralı', guc: 105, tork: 93, agirlik: 211, maksHiz: 230, tuketim: 4.6, depo: 13, seleYuksekligi: 815, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1000000, ikinciEl: 800000 },
      { id: 'bmw-r1300gs', ad: 'R 1300 GS', seri: 'GS', sinif: 'Adventure', yil: 2025, motorHacmi: 1300, silindir: '2 silindir boxer', guc: 145, tork: 149, agirlik: 237, maksHiz: 225, tuketim: 4.8, depo: 19, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2300000, ikinciEl: 1840000 },
      { id: 'bmw-r1200gs-2010', ad: 'R 1200 GS (2010)', seri: 'R', sinif: 'Adventure', yil: 2010, motorHacmi: 1170, silindir: '2 silindir boxer', guc: 110, tork: 120, agirlik: 229, maksHiz: 210, tuketim: 5.4, depo: 20, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 600000 },
      { id: 'bmw-s1000rr-2010', ad: 'S 1000 RR (2010)', seri: 'S', sinif: 'Sport', yil: 2010, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 193, tork: 112, agirlik: 204, maksHiz: 299, tuketim: 6.8, depo: 17.5, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 550000 },
      { id: 'bmw-f800gs', ad: 'F 800 GS', seri: 'F', sinif: 'Adventure', yil: 2012, motorHacmi: 798, silindir: '2 silindir sıralı', guc: 85, tork: 83, agirlik: 214, maksHiz: 200, tuketim: 4.3, depo: 16, seleYuksekligi: 880, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 400000 }
    ]
  },
  {
    id: 'ktm',
    ad: 'KTM',
    logo: 'img/logolar/ktm.svg',
    modeller: [
      { id: 'ktm-390duke', ad: '390 Duke', seri: 'Duke', sinif: 'Naked', yil: 2025, motorHacmi: 399, silindir: 'Tek silindir', guc: 45, tork: 39, agirlik: 165, maksHiz: 170, tuketim: 3.5, depo: 15, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 380000, ikinciEl: 300000 },
      { id: 'ktm-790duke', ad: '790 Duke', seri: 'Duke', sinif: 'Naked', yil: 2025, motorHacmi: 799, silindir: '2 silindir sıralı', guc: 105, tork: 87, agirlik: 187, maksHiz: 230, tuketim: 4.4, depo: 14, seleYuksekligi: 825, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 850000, ikinciEl: 680000 },
      { id: 'ktm-890adventure', ad: '890 Adventure', seri: 'Adventure', sinif: 'Adventure', yil: 2025, motorHacmi: 889, silindir: '2 silindir sıralı', guc: 105, tork: 100, agirlik: 210, maksHiz: 210, tuketim: 4.5, depo: 20, seleYuksekligi: 840, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1100000, ikinciEl: 880000 },
      { id: 'ktm-200duke', ad: '200 Duke', seri: 'Duke', sinif: 'Naked', yil: 2013, motorHacmi: 199, silindir: 'Tek silindir', guc: 26, tork: 19, agirlik: 139, maksHiz: 135, tuketim: 3, depo: 11, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 130000 },
      { id: 'ktm-rc390-2015', ad: 'RC 390 (2015)', seri: 'RC', sinif: 'Sport', yil: 2015, motorHacmi: 373, silindir: 'Tek silindir', guc: 44, tork: 35, agirlik: 166, maksHiz: 170, tuketim: 3.5, depo: 10, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 200000 },
      { id: 'ktm-1290superduke-2015', ad: '1290 Super Duke R (2015)', seri: 'Super Duke', sinif: 'Naked', yil: 2015, motorHacmi: 1301, silindir: '2 silindir V', guc: 180, tork: 144, agirlik: 213, maksHiz: 290, tuketim: 7, depo: 18, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 700000 }
    ]
  },
  {
    id: 'kawasaki',
    ad: 'Kawasaki',
    logo: 'img/logolar/kawasaki.svg',
    modeller: [
      { id: 'kawasaki-z650', ad: 'Z650', seri: 'Z', sinif: 'Naked', yil: 2025, motorHacmi: 649, silindir: '2 silindir sıralı', guc: 68, tork: 64, agirlik: 188, maksHiz: 200, tuketim: 4.3, depo: 15, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 600000, ikinciEl: 480000 },
      { id: 'kawasaki-ninja650', ad: 'Ninja 650', seri: 'Ninja', sinif: 'Sport', yil: 2025, motorHacmi: 649, silindir: '2 silindir sıralı', guc: 68, tork: 64, agirlik: 193, maksHiz: 210, tuketim: 4.3, depo: 15, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 680000, ikinciEl: 545000 },
      { id: 'kawasaki-z900', ad: 'Z900', seri: 'Z', sinif: 'Naked', yil: 2025, motorHacmi: 948, silindir: '4 silindir sıralı', guc: 125, tork: 98, agirlik: 212, maksHiz: 240, tuketim: 5.8, depo: 17, seleYuksekligi: 800, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 900000, ikinciEl: 720000 },
      { id: 'kawasaki-versys650', ad: 'Versys 650', seri: 'Versys', sinif: 'Adventure', yil: 2025, motorHacmi: 649, silindir: '2 silindir sıralı', guc: 67, tork: 61, agirlik: 219, maksHiz: 200, tuketim: 4.6, depo: 21, seleYuksekligi: 845, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 750000, ikinciEl: 600000 },
      { id: 'kawasaki-ninja250r', ad: 'Ninja 250R', seri: 'Ninja', sinif: 'Sport', yil: 2010, motorHacmi: 249, silindir: '2 silindir sıralı', guc: 32, tork: 22, agirlik: 170, maksHiz: 160, tuketim: 3.8, depo: 18, seleYuksekligi: 775, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 150000 },
      { id: 'kawasaki-zx10r-2011', ad: 'Ninja ZX-10R (2011)', seri: 'Ninja', sinif: 'Sport', yil: 2011, motorHacmi: 998, silindir: '4 silindir sıralı', guc: 200, tork: 112, agirlik: 198, maksHiz: 299, tuketim: 7, depo: 17, seleYuksekligi: 813, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 550000 }
    ]
  },
  {
    id: 'triumph',
    ad: 'Triumph',
    logo: 'img/logolar/triumph.svg',
    modeller: [
      { id: 'triumph-speed400', ad: 'Speed 400', seri: 'Modern Classics', sinif: 'Klasik', yil: 2025, motorHacmi: 398, silindir: 'Tek silindir', guc: 40, tork: 38, agirlik: 170, maksHiz: 160, tuketim: 3.4, depo: 13, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 320000, ikinciEl: 255000 },
      { id: 'triumph-trident660', ad: 'Trident 660', seri: 'Roadsters', sinif: 'Naked', yil: 2025, motorHacmi: 660, silindir: '3 silindir sıralı', guc: 81, tork: 64, agirlik: 189, maksHiz: 215, tuketim: 4.7, depo: 14, seleYuksekligi: 805, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 700000, ikinciEl: 560000 },
      { id: 'triumph-tiger900', ad: 'Tiger 900 GT', seri: 'Tiger', sinif: 'Adventure', yil: 2025, motorHacmi: 888, silindir: '3 silindir sıralı', guc: 108, tork: 90, agirlik: 222, maksHiz: 220, tuketim: 5.2, depo: 20, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1150000, ikinciEl: 920000 },
      { id: 'triumph-street-triple675', ad: 'Street Triple 675', seri: 'Street Triple', sinif: 'Naked', yil: 2012, motorHacmi: 675, silindir: '3 silindir sıralı', guc: 106, tork: 68, agirlik: 189, maksHiz: 230, tuketim: 5.5, depo: 17.4, seleYuksekligi: 800, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 330000 },
      { id: 'triumph-bonneville-2010', ad: 'Bonneville (2010)', seri: 'Bonneville', sinif: 'Klasik', yil: 2010, motorHacmi: 865, silindir: '2 silindir sıralı', guc: 68, tork: 68, agirlik: 225, maksHiz: 180, tuketim: 4.9, depo: 16, seleYuksekligi: 775, sanziman: '5 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 350000 },
      { id: 'triumph-tiger800xc', ad: 'Tiger 800 XC', seri: 'Tiger', sinif: 'Adventure', yil: 2012, motorHacmi: 799, silindir: '3 silindir sıralı', guc: 95, tork: 79, agirlik: 215, maksHiz: 210, tuketim: 5, depo: 19, seleYuksekligi: 845, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: null, ikinciEl: 400000 }
    ]
  },
  {
    id: 'husqvarna',
    ad: 'Husqvarna',
    logo: 'img/logolar/husqvarna.svg',
    modeller: [
      { id: 'husqvarna-vitpilen401', ad: 'Vitpilen 401', seri: 'Pilen', sinif: 'Naked', yil: 2025, motorHacmi: 399, silindir: 'Tek silindir', guc: 45, tork: 39, agirlik: 168, maksHiz: 170, tuketim: 3.6, depo: 13.5, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 350000, ikinciEl: 280000 },
      { id: 'husqvarna-svartpilen801', ad: 'Svartpilen 801', seri: 'Pilen', sinif: 'Naked', yil: 2025, motorHacmi: 799, silindir: '2 silindir sıralı', guc: 105, tork: 87, agirlik: 195, maksHiz: 225, tuketim: 4.6, depo: 14, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 850000, ikinciEl: 680000 },
      { id: 'husqvarna-norden901', ad: 'Norden 901', seri: 'Norden', sinif: 'Adventure', yil: 2025, motorHacmi: 889, silindir: '2 silindir sıralı', guc: 105, tork: 100, agirlik: 219, maksHiz: 210, tuketim: 4.5, depo: 19, seleYuksekligi: 854, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1050000, ikinciEl: 840000 },
      { id: 'husqvarna-svartpilen401-2018', ad: 'Svartpilen 401 (2018)', seri: 'Pilen', sinif: 'Scrambler', yil: 2018, motorHacmi: 373, silindir: 'Tek silindir', guc: 44, tork: 37, agirlik: 163, maksHiz: 165, tuketim: 3.4, depo: 9.5, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: null, ikinciEl: 220000 },
      { id: 'husqvarna-vitpilen701', ad: 'Vitpilen 701', seri: 'Pilen', sinif: 'Naked', yil: 2018, motorHacmi: 693, silindir: 'Tek silindir', guc: 75, tork: 72, agirlik: 166, maksHiz: 200, tuketim: 4.5, depo: 12, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 400000 },
      { id: 'husqvarna-701sm-2016', ad: '701 Supermoto (2016)', seri: '701', sinif: 'Supermoto', yil: 2016, motorHacmi: 690, silindir: 'Tek silindir', guc: 67, tork: 67, agirlik: 155, maksHiz: 185, tuketim: 4.7, depo: 13, seleYuksekligi: 890, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: null, ikinciEl: 350000 }
    ]
  },
  {
    id: 'vespa',
    ad: 'Vespa',
    logo: 'img/logolar/vespa.svg',
    modeller: [
      { id: 'vespa-primavera125', ad: 'Primavera 125', seri: 'Primavera', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 11, tork: 10, agirlik: 130, maksHiz: 95, tuketim: 2.5, depo: 7, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 230000, ikinciEl: 190000 },
      { id: 'vespa-sprint150', ad: 'Sprint 150', seri: 'Sprint', sinif: 'Scooter', yil: 2025, motorHacmi: 155, silindir: 'Tek silindir', guc: 13, tork: 13, agirlik: 132, maksHiz: 105, tuketim: 2.7, depo: 7, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 260000, ikinciEl: 210000 },
      { id: 'vespa-lx125', ad: 'LX 125', seri: 'LX', sinif: 'Scooter', yil: 2010, motorHacmi: 125, silindir: 'Tek silindir', guc: 10, tork: 9.6, agirlik: 115, maksHiz: 90, tuketim: 2.7, depo: 8.5, seleYuksekligi: 785, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: null, ikinciEl: 110000 },
      { id: 'vespa-s125', ad: 'S 125', seri: 'S', sinif: 'Scooter', yil: 2012, motorHacmi: 125, silindir: 'Tek silindir', guc: 11, tork: 9.8, agirlik: 118, maksHiz: 92, tuketim: 2.6, depo: 8.5, seleYuksekligi: 785, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: null, ikinciEl: 120000 },
      { id: 'vespa-gts250', ad: 'GTS 250 i.e.', seri: 'GTS', sinif: 'Scooter', yil: 2008, motorHacmi: 244, silindir: 'Tek silindir', guc: 22, tork: 21, agirlik: 150, maksHiz: 122, tuketim: 3.5, depo: 9.2, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: null, ikinciEl: 170000 },
      { id: 'vespa-gts300-2015', ad: 'GTS 300 Super (2015)', seri: 'GTS', sinif: 'Scooter', yil: 2015, motorHacmi: 278, silindir: 'Tek silindir', guc: 22, tork: 22, agirlik: 158, maksHiz: 125, tuketim: 3.4, depo: 9, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: null, ikinciEl: 220000 }
    ]
  }
];

/* Karşılaştırma tablosunda gösterilecek özellikler.
   daha: 'yuksek' → büyük değer daha iyi, 'dusuk' → küçük değer daha iyi, yoksa kazanan seçilmez. */
const MOTOR_OZELLIKLERI = [
  { anahtar: 'fiyat', ad: 'Tahmini sıfır fiyatı', birim: 'TL', daha: 'dusuk' },
  { anahtar: 'ikinciEl', ad: 'Tahmini 2. el fiyatı', birim: 'TL' },
  { anahtar: 'guc', ad: 'Motor gücü', birim: 'hp', daha: 'yuksek' },
  { anahtar: 'tork', ad: 'Tork', birim: 'Nm', daha: 'yuksek' },
  { anahtar: 'motorHacmi', ad: 'Motor hacmi', birim: 'cc' },
  { anahtar: 'maksHiz', ad: 'Maksimum hız', birim: 'km/s', daha: 'yuksek' },
  { anahtar: 'tuketim', ad: 'Ort. yakıt tüketimi', birim: 'L/100 km', daha: 'dusuk' },
  { anahtar: 'agirlik', ad: 'Ağırlık (dolu)', birim: 'kg', daha: 'dusuk' },
  { anahtar: 'depo', ad: 'Yakıt deposu', birim: 'L', daha: 'yuksek' },
  { anahtar: 'seleYuksekligi', ad: 'Sele yüksekliği', birim: 'mm' },
  { anahtar: 'silindir', ad: 'Motor tipi' },
  { anahtar: 'sanziman', ad: 'Şanzıman' },
  { anahtar: 'sinif', ad: 'Sınıf' },
  { anahtar: 'ehliyet', ad: 'Gereken ehliyet' },
  { anahtar: 'yil', ad: 'Model yılı' }
];
