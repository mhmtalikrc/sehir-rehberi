import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useKonum } from '@/hooks/use-konum';
import { colors } from '@/theme/colors';
import { koordinatFormatla } from '@/util/koordinat-formatla';

export function KonumBilgisi() {
  const { latitude, longitude, hataMesaji, yukleniyor, konumuAl } = useKonum();

  return (
    <View style={styles.container}>
      <Pressable style={styles.buton} onPress={konumuAl}>
        <Text style={styles.butonMetin}>
          {yukleniyor ? 'Konum alınıyor...' : '📍 Konumumu Bul'}
        </Text>
      </Pressable>

      {latitude !== null && longitude !== null && (
        <Text style={styles.koordinatMetin}>
          {koordinatFormatla(latitude, longitude)}
        </Text>
      )}

      {hataMesaji && <Text style={styles.hataMetin}>{hataMesaji}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: colors.travertineWhite,
    borderTopWidth: 1,
    borderTopColor: colors.travertinePool,
    alignItems: 'center',
    gap: 6,
  },
  buton: {
    backgroundColor: colors.denizliBlue,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
  },
  butonMetin: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  koordinatMetin: {
    color: colors.charcoal,
    fontSize: 13,
    fontWeight: '500',
  },
  hataMetin: {
    color: '#C0392B',
    fontSize: 12,
  },
});