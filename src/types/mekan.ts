export interface Mekan {
  id: string;
  isim: string;
  aciklama: string;
  puan: number; // 0-5 arası
  koordinat: {
    latitude: number;
    longitude: number;
  };
  ozelMarker?: boolean; // Lottie/emoji marker gösterilecek mi
}