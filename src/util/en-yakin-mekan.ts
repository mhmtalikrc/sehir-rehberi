import { Mekan } from '@/types/mekan';
import { haversineMesafe } from '@/util/haversine-mesafe';

interface Koordinat {
  latitude: number;
  longitude: number;
}

/**
 * Verilen konuma en yakın mekanı döndürür.
 * Mekan listesi boşsa null döner.
 */
export function enYakinMekan(konum: Koordinat, mekanlar: Mekan[]): Mekan | null {
  if (mekanlar.length === 0) {
    return null;
  }

  let enYakin = mekanlar[0];
  let enKisaMesafe = haversineMesafe(konum, mekanlar[0].koordinat);

  for (let i = 1; i < mekanlar.length; i++) {
    const mesafe = haversineMesafe(konum, mekanlar[i].koordinat);
    if (mesafe < enKisaMesafe) {
      enKisaMesafe = mesafe;
      enYakin = mekanlar[i];
    }
  }

  return enYakin;
}