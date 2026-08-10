import { haversineMesafe } from './haversine-mesafe';

describe('haversineMesafe', () => {
  it('normal durum: iki farklı Denizli koordinatı arası mesafeyi doğru hesaplar', () => {
    // Arrange
    const pamukkale = { latitude: 37.9203, longitude: 29.1211 };
    const denizliMerkez = { latitude: 37.7765, longitude: 29.0864 };

    // Act
    const mesafe = haversineMesafe(pamukkale, denizliMerkez);

    // Assert
    // Gerçek kuş uçuşu mesafe ~16 km civarı, ondalık hata payı için toBeCloseTo
    expect(mesafe).toBeCloseTo(16.3, 0);
  });

  it('sınır durumu: aynı koordinat için mesafe 0 olmalı', () => {
    // Arrange
    const koordinat = { latitude: 37.85, longitude: 29.25 };

    // Act
    const mesafe = haversineMesafe(koordinat, koordinat);

    // Assert
    expect(mesafe).toBeCloseTo(0, 5);
  });

  it('hatalı/uç durum: dünyanın zıt noktaları (antipod) için mesafe dünya yarı çevresine yakın olmalı', () => {
    // Arrange
    const nokta = { latitude: 0, longitude: 0 };
    const antipod = { latitude: 0, longitude: 180 };

    // Act
    const mesafe = haversineMesafe(nokta, antipod);

    // Assert
    // Ekvator üzerinde yarı çevre ~20015 km
    expect(mesafe).toBeCloseTo(20015, -2);
  });
});