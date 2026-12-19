/* ==========================================================
   Carşılaştır - Motosiklet verileri
   Yeni marka eklemek için: MOTOR_MARKALARI listesine bir nesne ekleyin.
   Yeni model eklemek için: ilgili markanın "modeller" listesine ekleyin.
   Fotoğraf: img/motorlar/<id>.webp (büyük) ve <id>-k.webp (küçük)
   Not: Teknik değerler yaklaşıktır; model yılına göre değişebilir.
   agirlik  → yakıt dolu (ıslak) ağırlık, kg
   ehliyet  → Türkiye'de gereken ehliyet sınıfı (A1, A2, A)
   fiyat    → TAHMİNİ sıfır (yeni) fiyatı, Türk lirası
   ikinciEl → TAHMİNİ 2. el fiyatı (yaklaşık 3 yaşında, ortalama kilometrede), Türk lirası
   Fiyatlar resmi değildir; kampanya, kur ve vergiye göre sık değişir.
   ========================================================== */

const MOTOR_MARKALARI = [
  {
    id: 'yamaha',
    ad: 'Yamaha',
    logo: 'img/logolar/yamaha.svg',
    modeller: [
      { id: 'yamaha-mt07', ad: 'MT-07', seri: 'MT', sinif: 'Naked', yil: 2025, motorHacmi: 689, silindir: '2 silindir sıralı', guc: 73, tork: 68, agirlik: 184, maksHiz: 210, tuketim: 4.2, depo: 14, seleYuksekligi: 805, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 750000, ikinciEl: 600000 },
      { id: 'yamaha-r7', ad: 'YZF-R7', seri: 'R', sinif: 'Sport', yil: 2025, motorHacmi: 689, silindir: '2 silindir sıralı', guc: 73, tork: 67, agirlik: 188, maksHiz: 215, tuketim: 4.3, depo: 13, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 820000, ikinciEl: 660000 },
      { id: 'yamaha-mt09', ad: 'MT-09', seri: 'MT', sinif: 'Naked', yil: 2025, motorHacmi: 890, silindir: '3 silindir sıralı', guc: 119, tork: 93, agirlik: 193, maksHiz: 230, tuketim: 5.0, depo: 14, seleYuksekligi: 825, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1050000, ikinciEl: 840000 },
      { id: 'yamaha-tracer9', ad: 'Tracer 9 GT', seri: 'Tracer', sinif: 'Sport Touring', yil: 2025, motorHacmi: 890, silindir: '3 silindir sıralı', guc: 119, tork: 93, agirlik: 223, maksHiz: 220, tuketim: 5.0, depo: 19, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1400000, ikinciEl: 1120000 },
      { id: 'yamaha-nmax', ad: 'NMAX 125', seri: 'NMAX', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 12, tork: 11, agirlik: 131, maksHiz: 105, tuketim: 2.2, depo: 7.1, seleYuksekligi: 765, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 180000, ikinciEl: 140000 },
      { id: 'yamaha-r25', ad: 'YZF-R25', seri: 'R', sinif: 'Sport', yil: 2025, motorHacmi: 249, silindir: '2 silindir sıralı', guc: 36, tork: 23, agirlik: 169, maksHiz: 180, tuketim: 3.8, depo: 14, seleYuksekligi: 780, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 400000, ikinciEl: 330000 },
      { id: 'yamaha-r1', ad: 'YZF-R1', seri: 'R', sinif: 'Sport', yil: 2025, motorHacmi: 998, silindir: '4 silindir sıralı', guc: 200, tork: 113, agirlik: 201, maksHiz: 299, tuketim: 7.2, depo: 17, seleYuksekligi: 860, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1900000, ikinciEl: 1500000 },
      { id: 'yamaha-xmax', ad: 'XMAX 250', seri: 'XMAX', sinif: 'Scooter', yil: 2025, motorHacmi: 249, silindir: 'Tek silindir', guc: 23, tork: 24, agirlik: 183, maksHiz: 140, tuketim: 3.0, depo: 13, seleYuksekligi: 795, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 360000, ikinciEl: 300000 },
      { id: 'yamaha-tmax', ad: 'TMAX 560', seri: 'TMAX', sinif: 'Scooter', yil: 2025, motorHacmi: 562, silindir: '2 silindir sıralı', guc: 47, tork: 56, agirlik: 220, maksHiz: 160, tuketim: 4.8, depo: 15, seleYuksekligi: 800, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 950000, ikinciEl: 780000 },
      { id: 'yamaha-tenere700', ad: 'Ténéré 700', seri: 'Ténéré', sinif: 'Adventure', yil: 2025, motorHacmi: 689, silindir: '2 silindir sıralı', guc: 73, tork: 68, agirlik: 205, maksHiz: 195, tuketim: 4.3, depo: 16, seleYuksekligi: 875, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 850000, ikinciEl: 700000 }
    ]
  },
  {
    id: 'honda',
    ad: 'Honda',
    logo: 'img/logolar/honda.svg',
    modeller: [
      { id: 'honda-cb650r', ad: 'CB650R', seri: 'CB', sinif: 'Naked', yil: 2024, motorHacmi: 649, silindir: '4 silindir sıralı', guc: 95, tork: 63, agirlik: 207, maksHiz: 220, tuketim: 5.0, depo: 15.4, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 800000, ikinciEl: 640000 },
      { id: 'honda-cbr650r', ad: 'CBR650R', seri: 'CBR', sinif: 'Sport', yil: 2024, motorHacmi: 649, silindir: '4 silindir sıralı', guc: 95, tork: 63, agirlik: 209, maksHiz: 225, tuketim: 5.0, depo: 15.4, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 870000, ikinciEl: 700000 },
      { id: 'honda-nc750x', ad: 'NC750X', seri: 'NC', sinif: 'Adventure', yil: 2025, motorHacmi: 745, silindir: '2 silindir sıralı', guc: 58, tork: 69, agirlik: 214, maksHiz: 190, tuketim: 3.5, depo: 14.1, seleYuksekligi: 800, sanziman: '6 ileri DCT otomatik', ehliyet: 'A', fiyat: 700000, ikinciEl: 560000 },
      { id: 'honda-africa-twin', ad: 'CRF1100L Africa Twin', seri: 'Africa Twin', sinif: 'Adventure', yil: 2025, motorHacmi: 1084, silindir: '2 silindir sıralı', guc: 102, tork: 112, agirlik: 231, maksHiz: 200, tuketim: 5.0, depo: 18.8, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1350000, ikinciEl: 1080000 },
      { id: 'honda-pcx', ad: 'PCX 125', seri: 'PCX', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 12, tork: 12, agirlik: 130, maksHiz: 100, tuketim: 2.1, depo: 8.1, seleYuksekligi: 764, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 170000, ikinciEl: 140000 },
      { id: 'honda-cb750-hornet', ad: 'CB750 Hornet', seri: 'Hornet', sinif: 'Naked', yil: 2025, motorHacmi: 755, silindir: '2 silindir sıralı', guc: 92, tork: 75, agirlik: 190, maksHiz: 210, tuketim: 4.3, depo: 15.2, seleYuksekligi: 795, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 600000, ikinciEl: 490000 },
      { id: 'honda-transalp', ad: 'XL750 Transalp', seri: 'Transalp', sinif: 'Adventure', yil: 2025, motorHacmi: 755, silindir: '2 silindir sıralı', guc: 92, tork: 75, agirlik: 208, maksHiz: 200, tuketim: 4.4, depo: 16.9, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 720000, ikinciEl: 590000 },
      { id: 'honda-fireblade', ad: 'CBR1000RR-R Fireblade SP', seri: 'Fireblade', sinif: 'Sport', yil: 2025, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 218, tork: 113, agirlik: 201, maksHiz: 299, tuketim: 7.0, depo: 16.1, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2200000, ikinciEl: 1750000 },
      { id: 'honda-forza250', ad: 'Forza 250', seri: 'Forza', sinif: 'Scooter', yil: 2025, motorHacmi: 249, silindir: 'Tek silindir', guc: 23, tork: 24, agirlik: 185, maksHiz: 140, tuketim: 3.0, depo: 11.5, seleYuksekligi: 780, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 320000, ikinciEl: 265000 },
      { id: 'honda-xadv', ad: 'X-ADV 750', seri: 'X-ADV', sinif: 'Scooter', yil: 2025, motorHacmi: 745, silindir: '2 silindir sıralı', guc: 58, tork: 69, agirlik: 236, maksHiz: 170, tuketim: 3.6, depo: 13.2, seleYuksekligi: 820, sanziman: '6 ileri DCT otomatik', ehliyet: 'A2', fiyat: 900000, ikinciEl: 740000 }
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
      { id: 'suzuki-hayabusa', ad: 'Hayabusa', seri: 'Hayabusa', sinif: 'Sport', yil: 2025, motorHacmi: 1340, silindir: '4 silindir sıralı', guc: 190, tork: 150, agirlik: 264, maksHiz: 299, tuketim: 6.9, depo: 20, seleYuksekligi: 800, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1900000, ikinciEl: 1520000 },
      { id: 'suzuki-gsx8r', ad: 'GSX-8R', seri: 'GSX', sinif: 'Sport', yil: 2025, motorHacmi: 776, silindir: '2 silindir sıralı', guc: 83, tork: 78, agirlik: 205, maksHiz: 220, tuketim: 4.4, depo: 14, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 520000, ikinciEl: 430000 },
      { id: 'suzuki-sv650', ad: 'SV650', seri: 'SV', sinif: 'Naked', yil: 2025, motorHacmi: 645, silindir: '2 silindir V', guc: 73, tork: 64, agirlik: 199, maksHiz: 210, tuketim: 4.4, depo: 13.8, seleYuksekligi: 785, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 420000, ikinciEl: 350000 },
      { id: 'suzuki-gsxs1000gt', ad: 'GSX-S1000GT', seri: 'GSX-S', sinif: 'Sport Touring', yil: 2025, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 152, tork: 106, agirlik: 226, maksHiz: 250, tuketim: 6.3, depo: 19, seleYuksekligi: 810, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 900000, ikinciEl: 740000 },
      { id: 'suzuki-vstrom1050de', ad: 'V-Strom 1050DE', seri: 'V-Strom', sinif: 'Adventure', yil: 2025, motorHacmi: 1037, silindir: '2 silindir V', guc: 107, tork: 100, agirlik: 252, maksHiz: 210, tuketim: 5.5, depo: 20, seleYuksekligi: 880, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 900000, ikinciEl: 740000 },
      { id: 'suzuki-burgman400', ad: 'Burgman 400', seri: 'Burgman', sinif: 'Scooter', yil: 2025, motorHacmi: 400, silindir: 'Tek silindir', guc: 29, tork: 36, agirlik: 215, maksHiz: 150, tuketim: 3.7, depo: 13.5, seleYuksekligi: 755, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 420000, ikinciEl: 345000 }
    ]
  },
  {
    id: 'ducati',
    ad: 'Ducati',
    logo: 'img/logolar/ducati.svg',
    modeller: [
      { id: 'ducati-monster', ad: 'Monster', seri: 'Monster', sinif: 'Naked', yil: 2025, motorHacmi: 937, silindir: '2 silindir L (V2)', guc: 111, tork: 93, agirlik: 188, maksHiz: 230, tuketim: 5.2, depo: 14, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1100000, ikinciEl: 880000 },
      { id: 'ducati-scrambler', ad: 'Scrambler Icon', seri: 'Scrambler', sinif: 'Klasik', yil: 2025, motorHacmi: 803, silindir: '2 silindir L (V2)', guc: 73, tork: 65, agirlik: 176, maksHiz: 190, tuketim: 5.0, depo: 13.5, seleYuksekligi: 795, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 750000, ikinciEl: 600000 },
      { id: 'ducati-multistrada', ad: 'Multistrada V4 S', seri: 'Multistrada', sinif: 'Adventure', yil: 2025, motorHacmi: 1158, silindir: '4 silindir V4', guc: 170, tork: 124, agirlik: 230, maksHiz: 250, tuketim: 6.6, depo: 22, seleYuksekligi: 840, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2600000, ikinciEl: 2080000 },
      { id: 'ducati-panigale', ad: 'Panigale V4', seri: 'Panigale', sinif: 'Sport', yil: 2025, motorHacmi: 1103, silindir: '4 silindir V4', guc: 216, tork: 121, agirlik: 191, maksHiz: 299, tuketim: 7.0, depo: 17, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 3200000, ikinciEl: 2560000 },
      { id: 'ducati-panigale-v2', ad: 'Panigale V2', seri: 'Panigale', sinif: 'Sport', yil: 2025, motorHacmi: 890, silindir: '2 silindir V', guc: 120, tork: 93, agirlik: 179, maksHiz: 260, tuketim: 5.5, depo: 15, seleYuksekligi: 837, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 1350000, ikinciEl: 1100000 },
      { id: 'ducati-streetfighter', ad: 'Streetfighter V4 S', seri: 'Streetfighter', sinif: 'Naked', yil: 2025, motorHacmi: 1103, silindir: '4 silindir V4', guc: 214, tork: 120, agirlik: 189, maksHiz: 290, tuketim: 7.4, depo: 16, seleYuksekligi: 845, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2900000, ikinciEl: 2300000 },
      { id: 'ducati-diavel', ad: 'Diavel V4', seri: 'Diavel', sinif: 'Cruiser', yil: 2025, motorHacmi: 1158, silindir: '4 silindir V4', guc: 168, tork: 126, agirlik: 236, maksHiz: 270, tuketim: 6.9, depo: 20, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2500000, ikinciEl: 2000000 },
      { id: 'ducati-hypermotard', ad: 'Hypermotard 950', seri: 'Hypermotard', sinif: 'Supermoto', yil: 2025, motorHacmi: 937, silindir: '2 silindir L', guc: 114, tork: 96, agirlik: 200, maksHiz: 240, tuketim: 5.3, depo: 14.5, seleYuksekligi: 870, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1300000, ikinciEl: 1050000 },
      { id: 'ducati-desertx', ad: 'DesertX', seri: 'DesertX', sinif: 'Adventure', yil: 2025, motorHacmi: 937, silindir: '2 silindir L', guc: 110, tork: 92, agirlik: 223, maksHiz: 210, tuketim: 5.4, depo: 21, seleYuksekligi: 875, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1600000, ikinciEl: 1300000 }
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
      { id: 'bmw-s1000rr', ad: 'S 1000 RR', seri: 'RR', sinif: 'Sport', yil: 2025, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 210, tork: 113, agirlik: 197, maksHiz: 299, tuketim: 6.4, depo: 16.5, seleYuksekligi: 832, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2400000, ikinciEl: 1920000 },
      { id: 'bmw-g310gs', ad: 'G 310 GS', seri: 'G', sinif: 'Adventure', yil: 2025, motorHacmi: 313, silindir: 'Tek silindir', guc: 34, tork: 28, agirlik: 175, maksHiz: 143, tuketim: 3.4, depo: 11, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 330000, ikinciEl: 270000 },
      { id: 'bmw-f900gs', ad: 'F 900 GS', seri: 'F', sinif: 'Adventure', yil: 2025, motorHacmi: 895, silindir: '2 silindir sıralı', guc: 105, tork: 93, agirlik: 219, maksHiz: 200, tuketim: 4.6, depo: 14.5, seleYuksekligi: 870, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1100000, ikinciEl: 900000 },
      { id: 'bmw-s1000r', ad: 'S 1000 R', seri: 'S', sinif: 'Naked', yil: 2025, motorHacmi: 999, silindir: '4 silindir sıralı', guc: 170, tork: 114, agirlik: 199, maksHiz: 250, tuketim: 6.4, depo: 16.5, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1500000, ikinciEl: 1220000 },
      { id: 'bmw-r12ninet', ad: 'R 12 nineT', seri: 'R', sinif: 'Klasik', yil: 2025, motorHacmi: 1170, silindir: '2 silindir boxer', guc: 109, tork: 115, agirlik: 220, maksHiz: 220, tuketim: 5.4, depo: 16, seleYuksekligi: 795, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1400000, ikinciEl: 1150000 },
      { id: 'bmw-c400x', ad: 'C 400 X', seri: 'C', sinif: 'Scooter', yil: 2025, motorHacmi: 350, silindir: 'Tek silindir', guc: 34, tork: 35, agirlik: 206, maksHiz: 139, tuketim: 3.5, depo: 12.8, seleYuksekligi: 775, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 520000, ikinciEl: 430000 }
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
      { id: 'ktm-1390superduke', ad: '1390 Super Duke R', seri: 'Duke', sinif: 'Naked', yil: 2025, motorHacmi: 1350, silindir: '2 silindir V2', guc: 190, tork: 145, agirlik: 212, maksHiz: 280, tuketim: 6.6, depo: 17.5, seleYuksekligi: 834, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 2100000, ikinciEl: 1680000 },
      { id: 'ktm-250duke', ad: '250 Duke', seri: 'Duke', sinif: 'Naked', yil: 2025, motorHacmi: 249, silindir: 'Tek silindir', guc: 31, tork: 25, agirlik: 162, maksHiz: 150, tuketim: 3.3, depo: 15, seleYuksekligi: 800, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 240000, ikinciEl: 195000 },
      { id: 'ktm-rc390', ad: 'RC 390', seri: 'RC', sinif: 'Sport', yil: 2025, motorHacmi: 373, silindir: 'Tek silindir', guc: 44, tork: 37, agirlik: 172, maksHiz: 175, tuketim: 3.5, depo: 13.7, seleYuksekligi: 824, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 330000, ikinciEl: 270000 },
      { id: 'ktm-390adventure', ad: '390 Adventure R', seri: 'Adventure', sinif: 'Adventure', yil: 2025, motorHacmi: 399, silindir: 'Tek silindir', guc: 45, tork: 39, agirlik: 182, maksHiz: 165, tuketim: 3.6, depo: 14.5, seleYuksekligi: 880, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 380000, ikinciEl: 310000 },
      { id: 'ktm-990duke', ad: '990 Duke', seri: 'Duke', sinif: 'Naked', yil: 2025, motorHacmi: 947, silindir: '2 silindir sıralı', guc: 123, tork: 103, agirlik: 190, maksHiz: 240, tuketim: 5.0, depo: 14.8, seleYuksekligi: 825, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1000000, ikinciEl: 820000 },
      { id: 'ktm-1290sas', ad: '1290 Super Adventure S', seri: 'Super Adventure', sinif: 'Adventure', yil: 2025, motorHacmi: 1301, silindir: '2 silindir V', guc: 160, tork: 138, agirlik: 241, maksHiz: 250, tuketim: 6.0, depo: 23, seleYuksekligi: 860, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1700000, ikinciEl: 1380000 }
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
      { id: 'kawasaki-zx10r', ad: 'Ninja ZX-10R', seri: 'Ninja', sinif: 'Sport', yil: 2025, motorHacmi: 998, silindir: '4 silindir sıralı', guc: 203, tork: 114, agirlik: 207, maksHiz: 299, tuketim: 6.9, depo: 17, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1800000, ikinciEl: 1440000 },
      { id: 'kawasaki-ninja500', ad: 'Ninja 500', seri: 'Ninja', sinif: 'Sport', yil: 2025, motorHacmi: 451, silindir: '2 silindir sıralı', guc: 45, tork: 43, agirlik: 171, maksHiz: 190, tuketim: 3.9, depo: 14, seleYuksekligi: 785, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 340000, ikinciEl: 280000 },
      { id: 'kawasaki-zx6r', ad: 'Ninja ZX-6R', seri: 'Ninja', sinif: 'Sport', yil: 2025, motorHacmi: 636, silindir: '4 silindir sıralı', guc: 124, tork: 69, agirlik: 198, maksHiz: 260, tuketim: 5.8, depo: 17, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 850000, ikinciEl: 700000 },
      { id: 'kawasaki-z900rs', ad: 'Z900RS', seri: 'Z', sinif: 'Klasik', yil: 2025, motorHacmi: 948, silindir: '4 silindir sıralı', guc: 111, tork: 98, agirlik: 215, maksHiz: 225, tuketim: 5.6, depo: 17, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 900000, ikinciEl: 750000 },
      { id: 'kawasaki-zh2', ad: 'Z H2', seri: 'Z', sinif: 'Naked', yil: 2025, motorHacmi: 998, silindir: '4 silindir sıralı süperşarjlı', guc: 200, tork: 137, agirlik: 240, maksHiz: 280, tuketim: 7.0, depo: 19, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1900000, ikinciEl: 1550000 },
      { id: 'kawasaki-versys1000', ad: 'Versys 1000 S', seri: 'Versys', sinif: 'Sport Touring', yil: 2025, motorHacmi: 1043, silindir: '4 silindir sıralı', guc: 120, tork: 102, agirlik: 257, maksHiz: 240, tuketim: 6.0, depo: 21, seleYuksekligi: 840, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1000000, ikinciEl: 820000 }
    ]
  },
  {
    id: 'triumph',
    ad: 'Triumph',
    logo: 'img/logolar/triumph.svg',
    modeller: [
      { id: 'triumph-speed400', ad: 'Speed 400', seri: 'Modern Classics', sinif: 'Klasik', yil: 2025, motorHacmi: 398, silindir: 'Tek silindir', guc: 40, tork: 38, agirlik: 170, maksHiz: 160, tuketim: 3.4, depo: 13, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 320000, ikinciEl: 255000 },
      { id: 'triumph-trident660', ad: 'Trident 660', seri: 'Roadsters', sinif: 'Naked', yil: 2025, motorHacmi: 660, silindir: '3 silindir sıralı', guc: 81, tork: 64, agirlik: 189, maksHiz: 215, tuketim: 4.7, depo: 14, seleYuksekligi: 805, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 700000, ikinciEl: 560000 },
      { id: 'triumph-street-triple', ad: 'Street Triple 765 RS', seri: 'Roadsters', sinif: 'Naked', yil: 2025, motorHacmi: 765, silindir: '3 silindir sıralı', guc: 130, tork: 80, agirlik: 188, maksHiz: 250, tuketim: 5.4, depo: 15, seleYuksekligi: 836, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1150000, ikinciEl: 920000 },
      { id: 'triumph-tiger900', ad: 'Tiger 900 GT', seri: 'Tiger', sinif: 'Adventure', yil: 2025, motorHacmi: 888, silindir: '3 silindir sıralı', guc: 108, tork: 90, agirlik: 222, maksHiz: 220, tuketim: 5.2, depo: 20, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1150000, ikinciEl: 920000 },
      { id: 'triumph-scrambler400x', ad: 'Scrambler 400 X', seri: 'Scrambler', sinif: 'Scrambler', yil: 2025, motorHacmi: 398, silindir: 'Tek silindir', guc: 40, tork: 38, agirlik: 185, maksHiz: 155, tuketim: 3.4, depo: 13, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 290000, ikinciEl: 240000 },
      { id: 'triumph-tigersport660', ad: 'Tiger Sport 660', seri: 'Tiger', sinif: 'Sport Touring', yil: 2025, motorHacmi: 660, silindir: '3 silindir sıralı', guc: 81, tork: 64, agirlik: 206, maksHiz: 210, tuketim: 4.6, depo: 17.2, seleYuksekligi: 835, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 580000, ikinciEl: 480000 },
      { id: 'triumph-speedtriple', ad: 'Speed Triple 1200 RS', seri: 'Speed Triple', sinif: 'Naked', yil: 2025, motorHacmi: 1160, silindir: '3 silindir sıralı', guc: 183, tork: 128, agirlik: 199, maksHiz: 260, tuketim: 6.6, depo: 15.5, seleYuksekligi: 830, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1700000, ikinciEl: 1380000 },
      { id: 'triumph-bonneville', ad: 'Bonneville T120', seri: 'Bonneville', sinif: 'Klasik', yil: 2025, motorHacmi: 1200, silindir: '2 silindir sıralı', guc: 80, tork: 105, agirlik: 236, maksHiz: 190, tuketim: 4.7, depo: 14.5, seleYuksekligi: 790, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1000000, ikinciEl: 830000 },
      { id: 'triumph-tiger1200', ad: 'Tiger 1200 GT Pro', seri: 'Tiger', sinif: 'Adventure', yil: 2025, motorHacmi: 1160, silindir: '3 silindir sıralı', guc: 150, tork: 130, agirlik: 245, maksHiz: 225, tuketim: 6.1, depo: 20, seleYuksekligi: 850, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1650000, ikinciEl: 1350000 }
    ]
  },
  {
    id: 'husqvarna',
    ad: 'Husqvarna',
    logo: 'img/logolar/husqvarna.svg',
    modeller: [
      { id: 'husqvarna-svartpilen401', ad: 'Svartpilen 401', seri: 'Pilen', sinif: 'Scrambler', yil: 2025, motorHacmi: 399, silindir: 'Tek silindir', guc: 45, tork: 39, agirlik: 171, maksHiz: 170, tuketim: 3.6, depo: 13.5, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 360000, ikinciEl: 285000 },
      { id: 'husqvarna-vitpilen401', ad: 'Vitpilen 401', seri: 'Pilen', sinif: 'Naked', yil: 2025, motorHacmi: 399, silindir: 'Tek silindir', guc: 45, tork: 39, agirlik: 168, maksHiz: 170, tuketim: 3.6, depo: 13.5, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A2', fiyat: 350000, ikinciEl: 280000 },
      { id: 'husqvarna-svartpilen801', ad: 'Svartpilen 801', seri: 'Pilen', sinif: 'Naked', yil: 2025, motorHacmi: 799, silindir: '2 silindir sıralı', guc: 105, tork: 87, agirlik: 195, maksHiz: 225, tuketim: 4.6, depo: 14, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 850000, ikinciEl: 680000 },
      { id: 'husqvarna-norden901', ad: 'Norden 901', seri: 'Norden', sinif: 'Adventure', yil: 2025, motorHacmi: 889, silindir: '2 silindir sıralı', guc: 105, tork: 100, agirlik: 219, maksHiz: 210, tuketim: 4.5, depo: 19, seleYuksekligi: 854, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 1050000, ikinciEl: 840000 },
      { id: 'husqvarna-svartpilen125', ad: 'Svartpilen 125', seri: 'Pilen', sinif: 'Scrambler', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 15, tork: 12, agirlik: 151, maksHiz: 115, tuketim: 2.4, depo: 13.5, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A1 / B', fiyat: 210000, ikinciEl: 170000 },
      { id: 'husqvarna-vitpilen801', ad: 'Vitpilen 801', seri: 'Pilen', sinif: 'Naked', yil: 2025, motorHacmi: 799, silindir: '2 silindir sıralı', guc: 105, tork: 87, agirlik: 197, maksHiz: 220, tuketim: 4.8, depo: 14, seleYuksekligi: 820, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 650000, ikinciEl: 530000 },
      { id: 'husqvarna-701sm', ad: '701 Supermoto', seri: '701', sinif: 'Supermoto', yil: 2025, motorHacmi: 693, silindir: 'Tek silindir', guc: 74, tork: 74, agirlik: 158, maksHiz: 190, tuketim: 4.6, depo: 13, seleYuksekligi: 890, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 700000, ikinciEl: 570000 },
      { id: 'husqvarna-701enduro', ad: '701 Enduro', seri: '701', sinif: 'Enduro', yil: 2025, motorHacmi: 693, silindir: 'Tek silindir', guc: 74, tork: 74, agirlik: 155, maksHiz: 180, tuketim: 4.6, depo: 13, seleYuksekligi: 925, sanziman: '6 ileri manuel', ehliyet: 'A (A2 kısıtlı sürümü var)', fiyat: 700000, ikinciEl: 570000 },
      { id: 'husqvarna-norden901exp', ad: 'Norden 901 Expedition', seri: 'Norden', sinif: 'Adventure', yil: 2025, motorHacmi: 889, silindir: '2 silindir sıralı', guc: 105, tork: 100, agirlik: 220, maksHiz: 210, tuketim: 4.9, depo: 19, seleYuksekligi: 875, sanziman: '6 ileri manuel', ehliyet: 'A', fiyat: 900000, ikinciEl: 740000 }
    ]
  },
  {
    id: 'vespa',
    ad: 'Vespa',
    logo: 'img/logolar/vespa.svg',
    modeller: [
      { id: 'vespa-primavera125', ad: 'Primavera 125', seri: 'Primavera', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 11, tork: 10, agirlik: 130, maksHiz: 95, tuketim: 2.5, depo: 7, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 230000, ikinciEl: 190000 },
      { id: 'vespa-sprint150', ad: 'Sprint 150', seri: 'Sprint', sinif: 'Scooter', yil: 2025, motorHacmi: 155, silindir: 'Tek silindir', guc: 13, tork: 13, agirlik: 132, maksHiz: 105, tuketim: 2.7, depo: 7, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 260000, ikinciEl: 210000 },
      { id: 'vespa-gts300', ad: 'GTS 300 Super', seri: 'GTS', sinif: 'Scooter', yil: 2025, motorHacmi: 278, silindir: 'Tek silindir', guc: 24, tork: 26, agirlik: 160, maksHiz: 128, tuketim: 3.3, depo: 8.5, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 380000, ikinciEl: 310000 },
      { id: 'vespa-primavera150', ad: 'Primavera 150', seri: 'Primavera', sinif: 'Scooter', yil: 2025, motorHacmi: 155, silindir: 'Tek silindir', guc: 13, tork: 13, agirlik: 130, maksHiz: 100, tuketim: 2.4, depo: 7, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 260000, ikinciEl: 215000 },
      { id: 'vespa-gts125', ad: 'GTS 125 Super', seri: 'GTS', sinif: 'Scooter', yil: 2025, motorHacmi: 125, silindir: 'Tek silindir', guc: 14, tork: 12, agirlik: 147, maksHiz: 100, tuketim: 2.6, depo: 8.5, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A1 / B', fiyat: 300000, ikinciEl: 245000 },
      { id: 'vespa-gtv300', ad: 'GTV 300', seri: 'GTV', sinif: 'Scooter', yil: 2025, motorHacmi: 278, silindir: 'Tek silindir', guc: 24, tork: 26, agirlik: 160, maksHiz: 128, tuketim: 3.3, depo: 8.5, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 420000, ikinciEl: 345000 },
      { id: 'vespa-gts310', ad: 'GTS 310 SuperSport', seri: 'GTS', sinif: 'Scooter', yil: 2025, motorHacmi: 310, silindir: 'Tek silindir', guc: 25, tork: 28, agirlik: 160, maksHiz: 130, tuketim: 3.3, depo: 8.5, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 450000, ikinciEl: 370000 },
      { id: 'vespa-seigiorni', ad: 'Sei Giorni 300', seri: 'Sei Giorni', sinif: 'Scooter', yil: 2025, motorHacmi: 278, silindir: 'Tek silindir', guc: 24, tork: 26, agirlik: 160, maksHiz: 128, tuketim: 3.3, depo: 8.5, seleYuksekligi: 790, sanziman: 'CVT otomatik', ehliyet: 'A2', fiyat: 480000, ikinciEl: 395000 }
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
