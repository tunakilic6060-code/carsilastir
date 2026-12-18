/* ==========================================================
   Carşılaştır - Fotoğraf kaynakları
   Fotoğraflar Wikimedia Commons üzerindeki özgür lisanslı görsellerdir.
   Lisans gereği her fotoğrafın sahibi ve lisansı fotoğrafın altında gösterilir.
   Yeni fotoğraf eklerken: img/arabalar|motorlar/<id>.webp (800x500) ve <id>-k.webp (360x225)
   koyun, sonra buraya bir satır ekleyin. Listede olmayan modelde silüet görünür.
   ========================================================== */

const FOTOGRAF_KAYNAKLARI = {
  'audi-a3': { yazar: "Alexander Migl", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Audi_A3_8Y_Sedan_IMG_5936.jpg" },
  'audi-rs6': { yazar: "Mr.choppers", lisans: "CC BY-SA 3.0", link: "https://commons.wikimedia.org/wiki/File:2021_Audi_RS6_Avant_in_Nardo_Gray,_front_right.jpg" },
  'bmw-520i': { yazar: "Alexander-93", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:BMW_G60_520i_1X7A2443.jpg" },
  'bmw-m3': { yazar: "Alexander Migl", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:BMW_M3_Competition_(G80)_IMG_4041.jpg" },
  'bmw-x5': { yazar: "Alexander Migl", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:BMW_G05_45e_IMG_3714.jpg" },
  'fiat-500': { yazar: "Ad Meskens", lisans: "CC BY-SA 3.0", link: "https://commons.wikimedia.org/wiki/File:Fiat_500_(2007)_02.JPG" },
  'fiat-doblo': { yazar: "TuRbO_J from Adelaide, Australia", lisans: "CC BY 2.0", link: "https://commons.wikimedia.org/wiki/File:Fiat_Doblo_(22707961995).jpg" },
  'fiat-egea': { yazar: "Alexander Migl", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Fiat_Tipo_Sedan_Facelift_Leonberg_2022_1X7A0412.jpg" },
  'mercedes-a200': { yazar: "M 93", lisans: "CC BY-SA 3.0 de", link: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_A_180_Progressive_(W_177)_%E2%80%93_f_16032019.jpg" },
  'mercedes-c200': { yazar: "Alexander Migl", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_W206_IMG_5796.jpg" },
  'renault-austral': { yazar: "Alexander-93", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:Renault_Austral_1X7A6753.jpg" },
  'renault-clio': { yazar: "M 93", lisans: "CC BY-SA 3.0 de", link: "https://commons.wikimedia.org/wiki/File:Renault_Clio_(V,_Facelift)_%E2%80%93_f_02092025.jpg" },
  'renault-megane-sedan': { yazar: "Vauxford", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:2017_Renault_Megane_Dynamique_S_NAV_DC_1.5_Front.jpg" },
  'toyota-corolla': { yazar: "EurovisionNim", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:2018_Toyota_Corolla_(MZEA12R)_Ascent_Sport_hatchback_(2018-11-02)_01.jpg" },
  'toyota-rav4': { yazar: "Mr.choppers", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:2024_Toyota_RAV4_Prime_XSE_Premium_in_Silver_Sky_with_Midnight_Black_roof,_front_left.jpg" },
  'toyota-yaris': { yazar: "Vauxford", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:2020_Toyota_Yaris_Design_HEV_CVT_1.5_Front.jpg" },
  'vw-polo': { yazar: "Vauxford", lisans: "CC BY-SA 4.0", link: "https://commons.wikimedia.org/wiki/File:2018_Volkswagen_Polo_SE_1.0_Front.jpg" },
  'vw-t-roc': { yazar: "M 93", lisans: "CC BY-SA 3.0 de", link: "https://commons.wikimedia.org/wiki/File:VW_T-Roc_1.5_eTSI_Style_(II)_%E2%80%93_f_05052026.jpg" }
};
