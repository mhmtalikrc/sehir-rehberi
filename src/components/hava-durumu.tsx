import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/theme/colors';

interface HavaDurumuVerisi {
  sicaklik: number;
  durum: string;
}

export function HavaDurumu() {
  const [veri, setVeri] = useState<HavaDurumuVerisi | null>(null);
  const [hata, setHata] = useState<string | null>(null);

  useEffect(() => {
    async function veriCek() {
      try {
        const yanit = await fetch('https://api.example.com/denizli/hava-durumu');
        const json = await yanit.json();
        setVeri(json);
      } catch {
        setHata('Hava durumu alınamadı.');
      }
    }
    veriCek();
  }, []);

  if (hata) {
    return <Text style={styles.hata}>{hata}</Text>;
  }

  if (!veri) {
    return <Text testID="yukleniyor-metni">Yükleniyor...</Text>;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sicaklik}>{veri.sicaklik}°C</Text>
      <Text style={styles.durum}>{veri.durum}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 8,
    alignItems: 'center',
  },
  sicaklik: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.deepBlue,
  },
  durum: {
    fontSize: 13,
    color: colors.slateGray,
  },
  hata: {
    color: '#C0392B',
    fontSize: 12,
  },
});