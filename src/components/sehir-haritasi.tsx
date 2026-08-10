import LottieView from 'lottie-react-native';
import { useState } from 'react';
import MapView, { Callout, Marker, Polygon, PROVIDER_GOOGLE } from 'react-native-maps';
import { StyleSheet, Text, View } from 'react-native';

import { denizliMekanlari } from '@/data/mekanlar';
import { colors } from '@/theme/colors';

const DENIZLI_REGION = {
  latitude: 37.85,
  longitude: 29.25,
  latitudeDelta: 0.5,
  longitudeDelta: 0.5,
};

const geziBolgesiKoordinatlari = denizliMekanlari.map((mekan) => mekan.koordinat);

export function SehirHaritasi() {
  const [haritaHazir, setHaritaHazir] = useState(false);

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE}
        initialRegion={DENIZLI_REGION}
        onMapReady={() => {
  setTimeout(() => setHaritaHazir(true), 2000);
}}
      >
        <Polygon
          coordinates={geziBolgesiKoordinatlari}
          strokeColor={colors.polygonStroke}
          fillColor={colors.polygonFill}
          strokeWidth={2}
        />

        {denizliMekanlari.map((mekan) => (
          <Marker
            key={mekan.id}
            coordinate={mekan.koordinat}
            tracksViewChanges={mekan.ozelMarker === true}
          >
            {mekan.ozelMarker ? (
              <LottieView
                source={require('@/assets/animations/pamukkale-marker.json')}
                autoPlay
                loop
                style={styles.lottieMarker}
              />
            ) : (
              <View style={[styles.customPin, { backgroundColor: colors.denizliBlue }]} />
            )}
            <Callout tooltip={false}>
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{mekan.isim}</Text>
                <Text style={styles.calloutAciklama}>{mekan.aciklama}</Text>
                <Text style={styles.calloutPuan}>⭐ {mekan.puan.toFixed(1)}</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {!haritaHazir && (
        <View style={styles.loadingOverlay}>
          <LottieView
            source={require('@/assets/animations/yukleniyor.json')}
            autoPlay
            loop
            style={styles.loadingAnimasyon}
          />
          <Text style={styles.loadingMetin}>Denizli haritası yükleniyor...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.travertineWhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingAnimasyon: {
    width: 150,
    height: 150,
  },
  loadingMetin: {
    marginTop: 12,
    color: colors.deepBlue,
    fontWeight: '600',
    fontSize: 14,
  },
  lottieMarker: {
    width: 50,
    height: 50,
  },
  customPin: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.white,
  },
  callout: {
    minWidth: 180,
    maxWidth: 220,
    padding: 10,
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.travertinePool,
  },
  calloutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.deepBlue,
    marginBottom: 4,
  },
  calloutAciklama: {
    fontSize: 12,
    color: colors.slateGray,
    marginBottom: 6,
  },
  calloutPuan: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.charcoal,
  },
});