/* ==========================================================
   Carşılaştır - Ortak JavaScript (tüm sayfalarda çalışır)
   1. Mobil menü aç/kapa (dışarıya dokununca veya Esc ile kapanır)
   2. Kaydırınca beliren öğeler
   3. Favoriler (kaydet, sil, menüdeki sayaç) ve bildirim
   4. Alt bilgideki yıl
   5. Paylaş butonları (WhatsApp, bağlantıyı kopyala)
   6. Son baktıkların (ana sayfadaki liste için kayıt)
   7. Google Analytics + çerez izni (KVKK)
   ========================================================== */

document.documentElement.classList.remove('no-js');

/* 1. Mobil menü ------------------------------------------- */
const menuButton = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

if (menuButton && menu) {
  const menuAcik = () => menuButton.getAttribute('aria-expanded') === 'true';
  const menuyuAyarla = (acik) => {
    menuButton.setAttribute('aria-expanded', String(acik));
    menu.classList.toggle('is-open', acik);
  };

  menuButton.addEventListener('click', () => menuyuAyarla(!menuAcik()));

  /* Menü açıkken dışarıya dokunulursa yalnızca menü kapanır.
     - pointerdown kullanılır: iPhone Safari boş alana dokununca "click" göndermez.
     - Aynı dokunuşun ardından gelen tıklama yutulur; dokunulan yerdeki link veya
       buton çalışmaz (yanlışlıkla sayfa değişmesin diye). */
  let tiklamayiYut = false;
  document.addEventListener('pointerdown', (olay) => {
    if (!menuAcik() || menu.contains(olay.target) || menuButton.contains(olay.target)) return;
    menuyuAyarla(false);
    tiklamayiYut = true;
    setTimeout(() => { tiklamayiYut = false; }, 600); /* kaydırma gibi tıklamasız dokunuşlarda bayrak kalmasın */
  });
  document.addEventListener('click', (olay) => {
    if (!tiklamayiYut) return;
    tiklamayiYut = false;
    olay.preventDefault();
    olay.stopPropagation();
  }, true);

  /* Klavyede Esc menüyü kapatır, odak menü butonuna döner */
  document.addEventListener('keydown', (olay) => {
    if (olay.key !== 'Escape' || !menuAcik()) return;
    menuyuAyarla(false);
    menuButton.focus();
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

/* 6. Son baktıkların -----------------------------------------
   Açılan araç ve karşılaştırmalar tarayıcıda "carsilastir-son" anahtarıyla
   saklanır (en yeni başta, en fazla 8). Anahtarlar Favoriler ile aynı biçimdedir.
   Ana sayfa bu listeyi "Son baktıkların" bölümünde gösterir (son-bakilanlar.js).
   Ayrı karşılaştırma sayfaları data-son-bakilan ile kendini kaydettirir. */
const SonBakilanlar = {
  ANAHTAR: 'carsilastir-son',
  EN_FAZLA: 8,

  hepsi() {
    try {
      return JSON.parse(localStorage.getItem(this.ANAHTAR)) || [];
    } catch (hata) {
      return [];
    }
  },

  ekle(anahtar) {
    const p = anahtar.split(':');
    /* "A vs B" ile "B vs A" aynı karşılaştırmadır, ikisi birden listede durmaz */
    const ters = p[0] === 'karsilastirma' ? `karsilastirma:${p[1]}:${p[3]}:${p[2]}` : '';
    const liste = this.hepsi().filter((k) => k !== anahtar && k !== ters);
    liste.unshift(anahtar);
    try {
      localStorage.setItem(this.ANAHTAR, JSON.stringify(liste.slice(0, this.EN_FAZLA)));
    } catch (hata) {
      /* Gizli sekmede kayıt yapılamayabilir */
    }
  },

  temizle() {
    try {
      localStorage.removeItem(this.ANAHTAR);
    } catch (hata) {
      /* yok say */
    }
  }
};

window.SonBakilanlar = SonBakilanlar;
document.querySelectorAll('[data-son-bakilan]').forEach((el) => SonBakilanlar.ekle(el.dataset.sonBakilan));

/* 7. Google Analytics + çerez izni (KVKK) -------------------
   Analytics yalnızca ziyaretçi "Kabul et" derse yüklenir. Seçim tarayıcıda
   "carsilastir-cerez" anahtarıyla ("kabul" / "red") saklanır, bir daha sorulmaz.
   Bildirim sayfa açıldıktan sonra eklenir ve sabit konumdadır: sayfa kaymaz,
   PageSpeed puanı düşmez. Kimlik boşsa hiçbir şey yapılmaz.
   Tercihi değiştirmek için: data-cerez-ayar özellikli buton (Hakkında → Gizlilik). */
const ANALYTICS_KIMLIGI = 'G-T6ZL4F3ZEQ'; /* Google Analytics Ölçüm Kimliği, ör. 'G-AB12CD34EF' */

/* Etkinlik gönderir (ör. olayGonder('favori_eklendi', { arac: 'bmw-320i' })).
   İzin yoksa hiçbir şey gönderilmez. İzin var ama Analytics henüz yüklenmediyse
   sıraya alınır, yüklenince gönderilir. */
const bekleyenOlaylar = [];
function olayGonder(ad, bilgi = {}) {
  if (!ANALYTICS_KIMLIGI) return;
  if (window.gtag) window.gtag('event', ad, bilgi);
  else if (Cerez.secim() === 'kabul') bekleyenOlaylar.push([ad, bilgi]);
}
window.olayGonder = olayGonder;

const Cerez = {
  ANAHTAR: 'carsilastir-cerez',

  secim() {
    try {
      return localStorage.getItem(this.ANAHTAR);
    } catch (hata) {
      return null;
    }
  },

  kaydet(deger) {
    try {
      localStorage.setItem(this.ANAHTAR, deger);
    } catch (hata) {
      /* Gizli sekmede kayıt yapılamayabilir; o zaman yalnızca bu sayfa için geçerli olur */
    }
  },

  /* Analytics'i bir kez yükler */
  analyticsYukle() {
    if (!ANALYTICS_KIMLIGI || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ANALYTICS_KIMLIGI);
    bekleyenOlaylar.splice(0).forEach(([ad, bilgi]) => window.gtag('event', ad, bilgi));
    const betik = document.createElement('script');
    betik.async = true;
    betik.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_KIMLIGI)}`;
    document.head.appendChild(betik);
  },

  bildirimGoster() {
    if (!ANALYTICS_KIMLIGI || document.querySelector('.cerez')) return;
    const kutu = document.createElement('div');
    kutu.className = 'cerez';
    kutu.setAttribute('role', 'region');
    kutu.setAttribute('aria-label', 'Çerez izni');
    kutu.innerHTML = `
      <p>Siteyi geliştirmek için Google Analytics ile anonim ziyaret istatistikleri (hangi sayfaların açıldığı gibi) toplamak istiyoruz. İzin verir misin? <a href="hakkinda#gizlilik">Ayrıntılar</a></p>
      <div class="cerez-butonlar">
        <button type="button" class="btn btn-ghost" data-cerez="red">Reddet</button>
        <button type="button" class="btn btn-primary" data-cerez="kabul">Kabul et</button>
      </div>`;
    kutu.addEventListener('click', (olay) => {
      const buton = olay.target.closest('[data-cerez]');
      if (!buton) return;
      const deger = buton.dataset.cerez;
      this.kaydet(deger);
      kutu.remove();
      if (deger === 'kabul') this.analyticsYukle();
      else if (window.gtag) location.reload(); /* yüklenmiş Analytics'i durdurmanın en temiz yolu */
    });
    document.body.appendChild(kutu);
  },

  baslat() {
    if (!ANALYTICS_KIMLIGI) return;
    const secim = this.secim();
    if (secim === 'kabul') this.analyticsYukle();
    else if (secim !== 'red') this.bildirimGoster();
  }
};

window.Cerez = Cerez;

/* Sayfa tamamen açıldıktan sonra başlat (hız puanını etkilemesin) */
if (document.readyState === 'complete') Cerez.baslat();
else window.addEventListener('load', () => Cerez.baslat());

/* "Çerez tercihini değiştir" butonları (kimlik yoksa gizli) */
if (!ANALYTICS_KIMLIGI) document.querySelectorAll('[data-cerez-ayar]').forEach((buton) => { (buton.closest('p') || buton).hidden = true; buton.hidden = true; });
document.addEventListener('click', (olay) => {
  if (!olay.target.closest('[data-cerez-ayar]')) return;
  Cerez.bildirimGoster();
});

/* 8. Etkinlik takibi ---------------------------------------
   Analytics → Raporlar → Etkileşim → Etkinlikler bölümünde görünür.
   karsilastirma_yapildi · whatsapp_paylas · baglanti_paylas · favori_eklendi
   yakit_hesaplandi · arama_yapildi · vs_tiklandi */
document.addEventListener('click', (olay) => {
  const hedef = olay.target.closest('.paylas-wp, [data-paylas-buton], .versus .vs-badge');
  if (!hedef) return;
  if (hedef.matches('.vs-badge')) olayGonder('vs_tiklandi', { hedef: hedef.getAttribute('href') });
  else if (hedef.matches('.paylas-wp')) olayGonder('whatsapp_paylas', { sayfa: location.pathname });
  else olayGonder('baglanti_paylas', { yontem: hedef.dataset.paylasButon, sayfa: location.pathname });
});

/* Ayrı karşılaştırma sayfaları (karsilastir/<a>-vs-<b>) açılınca */
const statikKarsilastirma = location.pathname.match(/\/karsilastir\/([a-z0-9-]+?)(?:\.html)?$/);
if (statikKarsilastirma) olayGonder('karsilastirma_yapildi', { arac: statikKarsilastirma[1], tur: 'hazir' });
