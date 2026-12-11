import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import MapView, { Circle } from 'react-native-maps';
import { useColorSchemeContext } from '@/hooks/useColorScheme';
import { useLocation } from '@/hooks/useLocation';
import { useSemaphore } from '@/hooks/useSemaphore';
import { spanishCoastZones } from '@/data/coasts';
import { getZoneColor } from '@/services/semaphore';
import { COLORS } from '@/constants';

const { width } = Dimensions.get('window');
const MAP_HEIGHT = width;

export default function MapScreen() {
  const { colorScheme, isDark } = useColorSchemeContext();
  const { location, nearestZone, loading } = useLocation(spanishCoastZones);
  const { getZoneSemaphore } = useSemaphore(spanishCoastZones);

  return (
    <View style={[styles.container, { backgroundColor: isDark ? COLORS.background : '#F1F5F9' }]}>
      <Text style={[styles.title, { color: isDark ? COLORS.text : COLORS.text }]}>🏄 PaddleGo</Text>

      {location && nearestZone && (
        <Text style={[styles.info, { color: COLORS.textSecondary }]}>
          Prop teu: {nearestZone.name}
        </Text>
      )}

      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location?.latitude || 41.39,
          longitude: location?.longitude || 2.17,
          latitudeDelta: 0.5,
          longitudeDelta: 0.5,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
        followsUserLocation={true}
        mapType="standard"
      >
        {spanishCoastZones.map((zone) => {
          const semaphore = getZoneSemaphore(zone);
          const color = getZoneColor(semaphore.color);
          return (
            <Circle
              key={zone.id}
              center={{ latitude: zone.latitude, longitude: zone.longitude }}
              radius={3000}
              fillColor={color + '50'}
              strokeColor={color}
              strokeWidth={2}
            />
          );
        })}
      </MapView>

      {nearestZone && (
        <View style={[styles.infoPanel, { backgroundColor: isDark ? COLORS.surface : COLORS.surfaceLight }]}>
          <Text style={[styles.zoneName, { color: COLORS.text }]}>{nearestZone.name}</Text>
          <Text style={[styles.semaphoreLabel, { color: getZoneColor(
            getZoneSemaphore(nearestZone).color
          ) }]}>
            {getZoneSemaphore(nearestZone).message}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', paddingTop: 48, paddingBottom: 8 },
  info: { textAlign: 'center', fontSize: 14, paddingBottom: 8 },
  map: { width: '100%', height: MAP_HEIGHT - 120 },
  infoPanel: { margin: 16, padding: 16, borderRadius: 12, alignItems: 'center' },
  zoneName: { fontSize: 18, fontWeight: 'bold' },
  semaphoreLabel: { fontSize: 16, fontWeight: 'bold', marginTop: 4 },
});
