interface Koordinat {
  latitude: number;
  longitude: number;
}

const DUNYA_YARICAPI_KM = 6371;

function derceyeRadyan(derece: number): number {
  return (derece * Math.PI) / 180;
}

/**
 * İki koordinat arasındaki mesafeyi km cinsinden hesaplar (Haversine formülü).
 */
export function haversineMesafe(a: Koordinat, b: Koordinat): number {
  const dLat = derceyeRadyan(b.latitude - a.latitude);
  const dLon = derceyeRadyan(b.longitude - a.longitude);

  const lat1 = derceyeRadyan(a.latitude);
  const lat2 = derceyeRadyan(b.latitude);

  const yariKirisKaresi =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const merkezAcisi = 2 * Math.atan2(Math.sqrt(yariKirisKaresi), Math.sqrt(1 - yariKirisKaresi));

  return DUNYA_YARICAPI_KM * merkezAcisi;
}