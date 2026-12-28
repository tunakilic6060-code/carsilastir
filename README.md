# Carşılaştır

Araba ve motosikletleri yan yana karşılaştırmaya yarayan bir web sitesi. Arabalar kendi aralarında, motosikletler de kendi aralarında karşılaştırılır.

**Site:** [carşılaştır.com](https://xn--carlatr-tfbd96bd.com)

## Özellikler

- **Karşılaştırma:** İki aracın güç, tork, yakıt tüketimi, fiyat gibi özelliklerini yan yana gösterir.
- **Araç Bul:** Marka, fiyat ve ehliyet sınıfına göre arama ve filtreleme yapılır.
- **Favoriler:** Beğenilen araçlar ve karşılaştırmalar kaydedilir.
- **Son baktıkların:** Son incelenen araçlar ana sayfada listelenir.
- **Yakıt hesaplayıcı:** Aylık yakıt masrafını hesaplar.
- **Paylaşma:** Karşılaştırmalar WhatsApp'tan veya bağlantıyla paylaşılır.
- **Araçlar:** 12 markadan 91 araba ve 16 markadan 78 motosiklet vardır.
- **Hazır sayfalar:** 169 araç ve 263 karşılaştırma sayfası vardır.

Site telefon, tablet ve bilgisayarda çalışır.

## Kullanılan teknolojiler

- HTML, CSS, JavaScript (ek kütüphane yok)
- GitHub Pages (yayın)
- Google Analytics (yalnızca çerez izniyle)

## Klasörler

| Klasör / Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa |
| `araba.html`, `motor.html` | Karşılaştırma sayfaları |
| `ara.html` | Araç Bul |
| `arac/` | Her aracın ayrı sayfası |
| `karsilastir/` | Hazır karşılaştırma sayfaları |
| `css/` | Tasarım dosyaları |
| `js/` | Site kodları ve araç verileri |
| `img/` | Görseller |
| `betikler/` | Sayfaları otomatik üreten araçlar |

## Yeni araç ekleme

1. Araç bilgisi `js/veri-arabalar.js` veya `js/veri-motorlar.js` dosyasına yazılır.
2. Fotoğraf `img/arabalar/` veya `img/motorlar/` klasörüne konur ve `js/veri-fotograflar.js` dosyasına eklenir.
3. `node betikler/sayfa-uret.js` çalıştırılır. Araç sayfaları, site haritası ve sitedeki sayılar kendiliğinden güncellenir.

## Yayın

Site, bu depodaki dosyalardan GitHub Pages ile yayınlanır. Depoya gönderilen her değişiklik birkaç dakika içinde siteye yansır.
