import * as Location from 'expo-location';
import { useState } from 'react';

interface KonumState {
  latitude: number | null;
  longitude: number | null;
  hataMesaji: string | null;
  yukleniyor: boolean;
}

export function useKonum() {
  const [konum, setKonum] = useState<KonumState>({
    latitude: null,
    longitude: null,
    hataMesaji: null,
    yukleniyor: false,
  });

  async function konumuAl() {
    setKonum((onceki) => ({ ...onceki, yukleniyor: true, hataMesaji: null }));

    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setKonum({
        latitude: null,
        longitude: null,
        hataMesaji: 'Konum izni verilmedi.',
        yukleniyor: false,
      });
      return;
    }

    try {
      const konumSonucu = await Location.getCurrentPositionAsync({});
      setKonum({
        latitude: konumSonucu.coords.latitude,
        longitude: konumSonucu.coords.longitude,
        hataMesaji: null,
        yukleniyor: false,
      });
    } catch {
      setKonum({
        latitude: null,
        longitude: null,
        hataMesaji: 'Konum alınamadı.',
        yukleniyor: false,
      });
    }
  }

  return { ...konum, konumuAl };
}