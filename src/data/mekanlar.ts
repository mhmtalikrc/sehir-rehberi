import { Mekan } from '@/types/mekan';

export const denizliMekanlari: Mekan[] = [
  {
    id: '1',
    isim: 'Pamukkale Travertenleri',
    aciklama: 'Beyaz kireç taraçaları ve termal sular',
    puan: 4.8,
    koordinat: { latitude: 37.9203, longitude: 29.1211 },
    ozelMarker: true,
  },
  {
    id: '2',
    isim: 'Hierapolis Antik Kenti',
    aciklama: 'Antik Roma dönemi kalıntıları',
    puan: 4.7,
    koordinat: { latitude: 37.9242, longitude: 29.1223 },
  },
  {
    id: '3',
    isim: 'Kaklık Mağarası',
    aciklama: 'Sarkıt ve dikitlerle dolu doğal mağara',
    puan: 4.4,
    koordinat: { latitude: 37.8619, longitude: 29.3439 },
  },
  {
    id: '4',
    isim: 'Delikli Çınar',
    aciklama: 'Şehir merkezinde tarihi anıt çınar ağacı',
    puan: 4.2,
    koordinat: { latitude: 37.7765, longitude: 29.0864 },
  },
  {
    id: '5',
    isim: 'Baklan Gölü',
    aciklama: 'Doğa yürüyüşü ve kuş gözlemi için sakin bir göl',
    puan: 4.0,
    koordinat: { latitude: 38.0733, longitude: 29.5822 },
  },
];