# AfetDestek

Afet yardımı ve bilgilendirme platformu

Afetlerden etkilenen kişilerin yardım ihtiyaçlarını, gönüllüleri ve destek olmak isteyenleri bir araya getirmeyi amaçlayan Türkçe bir web arayüzü prototipi. Proje; yardım talebi, gönüllülük, bağış ve afet öncesi/sırası/sonrası bilgilendirme ekranları sunar.

## Özellikler

- Yardım ve afet bilgilendirme ana sayfası
- Yardım talep formu arayüzü
- Gönüllü başvuru ve bağış ekranları
- Gönüllü giriş ekranı ve örnek tablo sayfası
- Deprem öncesi, sırası ve sonrası için bilgilendirme
- İstanbul, Ankara ve İzmir için ilçe seçimi içeren toplanma alanı ekranı
- Duyarlı tasarım ve Bootstrap bileşenleri

## Kullanılan teknolojiler

- HTML
- CSS
- JavaScript
- Bootstrap
- Font Awesome
- OpenStreetMap gömülü haritası

## Çalıştırma

Proje için paket kurulumu veya derleme adımı gerekmez.

1. Depoyu bilgisayarınıza klonlayın:

   ```bash
   git clone https://github.com/hyrs049/AfetDestek.git
   cd AfetDestek
   ```

2. `afet.html` dosyasını tarayıcınızda açın. Alternatif olarak proje klasörünü Visual Studio Code ile açıp **Live Server** gibi yerel bir statik sunucu eklentisi kullanabilirsiniz.

Ana sayfa dosyası: [`afet.html`](afet.html)

## Proje dosyaları

| Dosya | Açıklama |
| --- | --- |
| `afet.html` | Ana sayfa ve yardım/bilgilendirme merkezi |
| `hakkında.html` | Proje ve deprem bilgilendirme sayfası |
| `form.html` | Yardım talep formu arayüzü |
| `gonullu.html` | Gönüllü başvuru arayüzü |
| `bagıs.html` | Bağış arayüzü |
| `gırıs.html` | Örnek gönüllü giriş ekranı |
| `table.html` | Giriş ekranından açılan tablo sayfası |
| `toplanma.html` | Toplanma alanları ve harita sayfası |
| `iletişim.html` | İletişim ve acil numaralar sayfası |
| `script.js`, `script2.js`, `script3.js` | Sayfalarda kullanılan etkileşimler |
| `style.css`, `style2.css`, `style3.css` | Sayfalarda kullanılan stiller |
| `bootstrap/` | Yerel Bootstrap dosyaları |

## Bilinen sınırlamalar

Bu depo şu anda statik bir arayüz prototipidir:

- Formlar sunucuya veri göndermez veya başvuruları/bağışları kaydetmez; bazı ekranlarda yalnızca örnek doğrulama ve bildirimler gösterilir.
- Giriş ekranında gerçek kimlik doğrulama yoktur; giriş düğmesi örnek tablo sayfasına yönlendirir.
- Toplanma alanı arama düğmesi şehir ve ilçeye göre haritayı filtrelemez. Harita OpenStreetMap'ten gömülür; arama için ayrıca bir API entegrasyonu gerekir.
- Ana sayfadaki “Yapay Zeka ile Öncelikli Yardım Planlama Sistemi” ifadesine rağmen depoda çalışan bir yapay zekâ veya önceliklendirme sistemi bulunmamaktadır.
- Bootstrap yerel dosyalardan, Font Awesome ve harita gibi bazı içerikler ise internet üzerinden yüklenir.

## Güvenlik ve acil durum uyarısı

Bu prototip acil durum koordinasyonu, canlı yardım dağıtımı veya resmi yönlendirme sistemi değildir. Acil durumlarda **112 Acil Çağrı Merkezi** ile iletişime geçin ve yetkili kurumların güncel duyurularını takip edin. Ekranlardaki acil numaraların güncelliğini ilgili resmi kaynaklardan doğrulayın.
