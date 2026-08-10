# 📱 Şehir Rehberi - Denizli

Hafta 20 ödevi olarak yaptığım React Native uygulaması. Bu haftaki konularımız
React Native Maps + Lottie ve Testing (Jest + RNTL) idi, ben de ikisini tek bir
uygulamada birleştirdim.

Uygulama, Denizli'deki favori mekanlarımı (Pamukkale, Hierapolis, Kaklık
Mağarası vb.) harita üzerinde gösteriyor, kullanıcının konumunu bulabiliyor ve
mantık kısmı test edilmiş durumda.

## Neden bu tema?

Denizli'li olduğum için (ya da: Denizli'yi sevdiğim için) şehri konu aldım.
Renk paletini de Pamukkale'nin beyaz travertenlerinden esinlenerek mavi-beyaz
tonlarda seçtim - `theme/colors.ts` dosyasında hepsi tanımlı.

## Özellikler

- 🗺️ Denizli'ye odaklanmış harita (Google Maps)
- 📍 5 farklı mekan, her birine tıklayınca isim + açıklama + puan gösteren
  Callout açılıyor
- ✨ Pamukkale mekanına özel Lottie animasyonlu marker
- 🔷 Mekanları birleştiren gezi bölgesi (Polygon)
- 📌 "Konumumu Bul" butonuyla kullanıcının kendi enlem/boylamını görebilmesi
- ⏳ Harita yüklenirken Lottie animasyonlu loading ekranı (bonus)
- ✅ Jest ile unit testler (haversine mesafe hesabı, en yakın mekan bulma)
- ✅ React Native Testing Library ile component testleri (buton etkileşimi,
  fetch mock'lu async test)

## Kullanılan teknolojiler

- Expo (React Native)
- TypeScript
- react-native-maps
- expo-location
- lottie-react-native
- Jest + jest-expo
- @testing-library/react-native

## Kurulum

```bash
npm install
```

Google Maps'in çalışması için kendi API key'ini `app.json` içindeki
`android.config.googleMaps.apiKey` alanına eklemen lazım (nasıl alınacağı
aşağıda anlatılmış).

Sonra dev build alıp gerçek cihazda çalıştırman gerekiyor - Expo Go'da harita
çalışmıyor (sebebini CEVAPLAR.md'de detaylı anlattım):

```bash
npx expo prebuild -p android
npx expo run:android
```

## Testleri çalıştırma

```bash
npm test
```

10 test var, hepsi geçiyor (3 haversine, 3 en yakın mekan, 2 component/buton,
2 fetch mock).

## Google Maps API Key nasıl alınır (kendim için not aldım)

1. [Google Cloud Console](https://console.cloud.google.com)'da yeni proje aç
2. "Maps SDK for Android"i etkinleştir
3. Credentials kısmından API key oluştur
4. Key'i, projenin paket adı ve SHA1 fingerprint'ine göre kısıtla (güvenlik için)
5. Key'i `app.json`'a yapıştır

## Klasör yapısı

```
src/
  components/    -> harita, callout, konum bilgisi, hava durumu component'leri
  data/          -> Denizli mekan verileri
  hooks/         -> konum alma hook'u
  theme/         -> renk paleti
  types/         -> TypeScript tipleri
  util/          -> test edilen saf fonksiyonlar (haversine, en yakın mekan)
```

Mantığı UI'dan ayırmaya çalıştım ki `util/` altındaki fonksiyonları kolayca
test edebileyim, hocanın istediği gibi.

## Eksik/atlanan kısım

Maestro ile e2e test bonus'unu yapamadım, çünkü Windows'ta çalıştırmak için
WSL kurmak gerekiyormuş, onu bu ödev için kurmadım. Geri kalan her şeyi
tamamladım.

## Ekran görüntüleri

<img width="945" height="2048" alt="WhatsApp Image 2026-08-10 at 13 05 44" src="https://github.com/user-attachments/assets/687b1bc3-552f-437b-b875-c297c8cdc25c" />
<img width="945" height="2048" alt="WhatsApp Image 2026-08-10 at 13 05 44 (1)" src="https://github.com/user-attachments/assets/be6d4f02-ea26-4484-ae7e-7e870ffb926f" />
<img width="945" height="2048" alt="WhatsApp Image 2026-08-10 at 13 05 44 (2)" src="https://github.com/user-attachments/assets/b5a3cf25-45a3-409d-a887-3f4fb525f0ec" />


