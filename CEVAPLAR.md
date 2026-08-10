// Soru 1: RN Maps neden Expo Go'da çalışmaz?

Bunu araştırırken şunu öğrendim: Expo Go aslında Play Store'dan indirdiğimiz
hazır bir uygulama, içine bizim istediğimiz native kütüphaneleri sonradan
ekleyemiyoruz. react-native-maps ise native tarafta (Android'de Google Maps
SDK'sı) çalışan bir kütüphane olduğu için, Expo Go'nun içinde böyle bir şey
zaten yok, dolayısıyla projeye kursak bile Expo Go üzerinden açtığımızda
harita çalışmıyor (bende de ilk denediğimde ekran bomboş geldi, sonra
araştırınca anladım sebebini).

Çözümü "Dev Build" almakmış. Yani kendi native projemizi (android/ klasörünü)
oluşturup, içine react-native-maps, expo-location, lottie-react-native gibi
ihtiyacım olan her şeyi gömüp, kendi özel APK'mı üretiyorum. Ben bunun için:

-npx expo prebuild -p android
-npx expo run:android

komutlarını kullandım, telefonuma USB ile bağlayıp gerçek cihazda çalıştırdım.

// Soru 2: Hangi platformda hangi harita sağlayıcısı kullanılır?

- Android: Google Maps kullanılıyor, başka seçenek yok zaten. Ama
  çalışması için Google Cloud'dan bir API key almam gerekti (app.json'daki
  androidGoogleMapsApiKey alanına ekledim). Key'i doğru girip SHA1 + paket
  adıyla kısıtlamazsam harita gri/boş kalıyor, bunu ben de yaşadım ilk
  denemede key'i yanlış yere koymuştum.

- iOS: Burada durum farklıymış, varsayılan olarak Apple Maps (MapKit)
  kullanılıyor ve hiç API key istemiyor. Benim bilgisayarım Mac olmadığı için
  bu kısmı test edemedim ama dökümantasyondan okuduğum kadarıyla PROVIDER_GOOGLE
  vermezsem otomatik Apple Maps'e düşüyor.

- Web: react-native-maps web'de hiç çalışmıyor çünkü tamamen native
  modüllere dayanıyor, web'in öyle bir alt yapısı yok. Web için istenirse
  react-leaflet gibi ayrı bir kütüphane kullanmak gerekiyormuş.

// Bonus ile ilgili not

Maestro testini bu ödevde yapamadım çünkü Windows'ta Maestro'yu çalıştırmak
için WSL (Linux ortamı) kurmak gerekiyor, bunu kurmaya vaktim/imkanım
olmadığı için bu bonus maddeyi atladım. Geri kalan her şeyi (harita, marker,
callout, lottie marker, polygon, konum bulma, unit testler, component
testleri, fetch mock testi ve loading ekranı bonus'unu) tamamladım.
