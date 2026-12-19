/* ==========================================================
   Carşılaştır - Ortak JavaScript (tüm sayfalarda çalışır)
   1. Mobil menü aç/kapa
   2. Kaydırınca beliren öğeler
   3. Favoriler (kaydet, sil, menüdeki sayaç) ve bildirim
   4. Alt bilgideki yıl
   5. Paylaş butonları (WhatsApp, bağlantıyı kopyala)
   ========================================================== */

document.documentElement.classList.remove('no-js');

/* 1. Mobil menü ------------------------------------------- */
const menuButton = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

if (menuButton && menu) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menu.classList.toggle('is-open', !isOpen);
  });
}

/* 2. Kaydırınca beliren öğeler ------------------------------ */
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

/* 3. Favoriler ---------------------------------------------
   Favoriler tarayıcıda "carsilastir-favoriler" anahtarıyla saklanır.
   Her favori bir metindir:
     "araba:bmw-m5"                              → tek araç
     "karsilastirma:araba:bmw-m5:mercedes-c200"  → karşılaştırma
   Diğer dosyalar window.Favoriler üzerinden kullanır. */
const Favoriler = {
  ANAHTAR: 'carsilastir-favoriler',

  hepsi() {
    try {
      return JSON.parse(localStorage.getItem(this.ANAHTAR)) || [];
    } catch (hata) {
      return [];
    }
  },

  kaydet(liste) {
    try {
      localStorage.setItem(this.ANAHTAR, JSON.stringify(liste));
    } catch (hata) {
      /* Gizli sekmede kayıt yapılamayabilir */
    }
    this.sayaciGuncelle();
  },

  /* Tarayıcı veri saklamaya izin veriyor mu? */
  calisiyor() {
    try {
      localStorage.setItem('carsilastir-test', '1');
      localStorage.removeItem('carsilastir-test');
      return true;
    } catch (hata) {
      return false;
    }
  },

  varMi(anahtar) {
    return this.hepsi().includes(anahtar);
  },

  /* Favoride yoksa ekler, varsa çıkarır. Yeni durumu döndürür. */
  degistir(anahtar) {
    const liste = this.hepsi();
    const sira = liste.indexOf(anahtar);
    if (sira === -1) liste.unshift(anahtar);
    else liste.splice(sira, 1);
    this.kaydet(liste);
    return sira === -1;
  },

  sayaciGuncelle() {
    const sayac = document.querySelector('.fav-count');
    if (!sayac) return;
    const adet = this.hepsi().length;
    sayac.textContent = adet;
    sayac.hidden = adet === 0;
  }
};

window.Favoriler = Favoriler;
Favoriler.sayaciGuncelle();

/* Kısa bildirim (ör. "Favorilere eklendi") ----------------
   Ekranın altında birkaç saniye görünür. */
let bildirimZamani;
function bildirimGoster(metin, link) {
  let kutu = document.querySelector('.bildirim');
  if (!kutu) {
    kutu = document.createElement('div');
    kutu.className = 'bildirim';
    kutu.setAttribute('role', 'status');
    document.body.appendChild(kutu);
  }
  kutu.textContent = metin;
  if (link) {
    const a = document.createElement('a');
    a.href = link.adres;
    a.textContent = link.yazi;
    kutu.appendChild(a);
  }
  kutu.classList.add('acik');
  clearTimeout(bildirimZamani);
  bildirimZamani = setTimeout(() => kutu.classList.remove('acik'), 3500);
}

window.bildirimGoster = bildirimGoster;

/* 4. Alt bilgideki yıl ------------------------------------- */
const yil = document.getElementById('yil');
if (yil) yil.textContent = new Date().getFullYear();

/* 5. Paylaş butonları ---------------------------------------
   Sayfaya <div class="paylas" data-paylas data-baslik="..." data-url="..."></div> konur,
   Paylas.doldur() içine WhatsApp ve kopyala/paylaş butonlarını yerleştirir.
   data-url yoksa sayfanın kendi adresi paylaşılır. */
const Paylas = {
  adres(kutu) {
    return new URL(kutu.dataset.url || location.href, document.baseURI).href;
  },

  doldur(kok = document) {
    kok.querySelectorAll('[data-paylas]').forEach((kutu) => {
      const metin = `${kutu.dataset.baslik} ${this.adres(kutu)}`;
      const yerel = typeof navigator.share === 'function';
      kutu.innerHTML = `
        <span class="paylas-baslik">Paylaş:</span>
        <a class="btn btn-ghost paylas-wp" href="https://wa.me/?text=${encodeURIComponent(metin)}" target="_blank" rel="noopener">WhatsApp</a>
        <button type="button" class="btn btn-ghost" data-paylas-buton="${yerel ? 'yerel' : 'kopyala'}">${yerel ? 'Diğer uygulamalar' : 'Bağlantıyı kopyala'}</button>`;
    });
  }
};

window.Paylas = Paylas;

document.addEventListener('click', (olay) => {
  const buton = olay.target.closest('[data-paylas-buton]');
  if (!buton) return;
  const kutu = buton.closest('[data-paylas]');
  const adres = Paylas.adres(kutu);

  if (buton.dataset.paylasButon === 'yerel') {
    navigator.share({ title: kutu.dataset.baslik, url: adres }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(adres)
      .then(() => bildirimGoster('Bağlantı kopyalandı.'))
      .catch(() => bildirimGoster(adres));
  } else {
    bildirimGoster(adres);
  }
});

Paylas.doldur();
