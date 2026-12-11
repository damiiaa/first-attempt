import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Marker } from 'react-native-maps';
import { CoastalZone } from '@/types';
import { COLORS } from '@/constants';

interface MapMarkerProps {
  zone: CoastalZone;
  selected?: boolean;
  onPress?: () => void;
}

export default function MapMarker({ zone, selected = false, onPress }: MapMarkerProps) {
  return (
    <Marker
      coordinate={{ latitude: zone.latitude, longitude: zone.longitude }}
      title={zone.name}
      description={zone.region}
      onPress={onPress}
      pinColor={selected ? COLORS.primary : COLORS.secondary}
      anchor={{ x: 0.5, y: 0.5 }}
    >
      <View style={[styles.markerContainer, selected && styles.selectedMarker]}>
        <Text style={styles.markerText}>{zone.name.charAt(0)}</Text>
      </View>
    </Marker>
  );
}

const styles = StyleSheet.create({
  markerContainer: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  selectedMarker: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  markerText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
