import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KonumBilgisi } from '@/components/konum-bilgisi';
import { SehirHaritasi } from '@/components/sehir-haritasi';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <SehirHaritasi />
      <KonumBilgisi />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});