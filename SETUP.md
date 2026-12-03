# Play Game — yayın ve veri bağlantısı

## GitHub Pages
- `.github/workflows/pages.yml` her `main` güncellemesinde statik siteyi yayınlar.
- İlk dağıtımın tamamlanması için GitHub deposunda **Settings → Pages → Build and deployment → Source: GitHub Actions** seçili olmalıdır.
- Dağıtım adresi Actions içindeki başarılı **Deploy** işinin çıktısında görünür.

## Canlı spor verisi
Şu an ana sayfadaki maçlar açıkça demo olarak işaretlenmiştir. Gerçek fikstür ve skorlar için lisans koşulları uygun bir spor veri sağlayıcısı seçilmelidir. API anahtarı `app.js` içine veya tarayıcıya konulmamalıdır.

Önerilen güvenli akış:
1. Sunucu tarafında `/api/matches` uç noktası oluşturulur.
2. Sağlayıcı anahtarı sunucu ortam değişkeninde saklanır.
3. Tarayıcı yalnızca `/api/matches` çağrısı yapar.
4. Sağlayıcı yanıtı doğrulanır; hata veya kota durumunda demo verisi gösterilir.
5. Arayüzde veri kaynağı ve son güncelleme zamanı görünür.

GitHub Pages tek başına sunucu tarafı API anahtarı saklayamaz. Canlı veri için ayrıca güvenli bir sunucu/edge function gerekir.

## Mini oyunlar
- Penaltı atışı, spor bilgi yarışması, hafıza ve refleks oyunu tarayıcıda çalışır.
- Kazanılan puanlar yalnızca aynı cihazdaki tarayıcıda saklanır.
- Puanlar sanal, devredilemez ve nakit değeri olmayan eğlence puanlarıdır.
- Gerçek para, bahis, para yatırma/çekme veya nakit ödül işlevi yoktur.
