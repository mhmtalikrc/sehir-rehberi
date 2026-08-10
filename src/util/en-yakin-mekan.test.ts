import { enYakinMekan } from './en-yakin-mekan';
import { Mekan } from '@/types/mekan';

const testMekanlari: Mekan[] = [
  {
    id: '1',
    isim: 'Pamukkale',
    aciklama: 'test',
    puan: 4.8,
    koordinat: { latitude: 37.9203, longitude: 29.1211 },
  },
  {
    id: '2',
    isim: 'Delikli Çınar',
    aciklama: 'test',
    puan: 4.2,
    koordinat: { latitude: 37.7765, longitude: 29.0864 },
  },
];

describe('enYakinMekan', () => {
  it('normal durum: konuma en yakın mekanı doğru bulur', () => {
    // Arrange
    const kullaniciKonumu = { latitude: 37.78, longitude: 29.09 }; // Delikli Çınar'a çok yakın

    // Act
    const sonuc = enYakinMekan(kullaniciKonumu, testMekanlari);

    // Assert
    expect(sonuc?.id).toBe('2');
  });

  it('sınır durumu: listede tek mekan varsa direkt onu döndürür', () => {
    // Arrange
    const kullaniciKonumu = { latitude: 37.85, longitude: 29.25 };
    const tekMekan = [testMekanlari[0]];

    // Act
    const sonuc = enYakinMekan(kullaniciKonumu, tekMekan);

    // Assert
    expect(sonuc?.id).toBe('1');
  });

  it('hatalı/boş durum: mekan listesi boşsa null döner', () => {
    // Arrange
    const kullaniciKonumu = { latitude: 37.85, longitude: 29.25 };

    // Act
    const sonuc = enYakinMekan(kullaniciKonumu, []);

    // Assert
    expect(sonuc).toBeNull();
  });
});