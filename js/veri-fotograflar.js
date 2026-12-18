/* ==========================================================
   Carşılaştır - Fotoğraf listesi
   Fotoğrafı olan modeller burada listelenir. Listede olmayan modelde silüet görünür.

   Yeni fotoğraf eklerken:
   1. img/arabalar/ (veya img/motorlar/) içine <id>.webp (800x450) ve <id>-k.webp (400x225) koyun
   2. Aşağıya bir satır ekleyin: 'model-id': {},
   Başkasına ait lisanslı bir fotoğraf kullanılırsa sahibi yazılır:
   'model-id': { yazar: 'Ad Soyad', lisans: 'CC BY-SA 4.0', link: 'https://...' },
   ========================================================== */

const FOTOGRAF_KAYNAKLARI = {
  'audi-a3': {},
  'audi-a4': {},
  'audi-a6': {},
  'audi-rs6': {},
  'bmw-320i': {},
  'bmw-520i': {},
  'bmw-m3': {},
  'bmw-m5': {},
  'bmw-x5': {},
  'mercedes-a200': {},
  'mercedes-c200': {},
  'mercedes-c63': {},
  'mercedes-e200': {},
  'toyota-chr': {},
  'toyota-corolla': {},
  'toyota-yaris': {},

  /* Motorlar */
  'bmw-f900r': {},
  'bmw-g310r': {},
  'bmw-r1300gs': {},
  'ducati-monster': {},
  'ducati-multistrada': {},
  'ducati-scrambler': {},
  'honda-africa-twin': {},
  'honda-cb650r': {},
  'honda-nc750x': {},
  'honda-pcx': {},
  'husqvarna-norden901': {},
  'husqvarna-svartpilen801': {},
  'husqvarna-vitpilen401': {},
  'kawasaki-ninja650': {},
  'kawasaki-versys650': {},
  'kawasaki-z650': {},
  'kawasaki-z900': {},
  'ktm-390duke': {},
  'ktm-790duke': {},
  'ktm-890adventure': {},
  'suzuki-gsx8s': {},
  'suzuki-gsxs1000': {},
  'suzuki-vstrom800de': {},
  'triumph-speed400': {},
  'triumph-tiger900': {},
  'triumph-trident660': {},
  'vespa-primavera125': {},
  'vespa-sprint150': {},
  'yamaha-mt09': {},
  'yamaha-nmax': {},
  'yamaha-r7': {},
  'yamaha-tracer9': {}
};
