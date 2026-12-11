import * as Location from 'expo-location';

export interface LocationData {
  latitude: number;
  longitude: number;
}

export async function getCurrentLocation(): Promise<LocationData | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.error('Error getting location:', error);
    return null;
  }
}

export async function watchLocation(
  callback: (location: LocationData) => void
): Promise<Location.LocationSubscription | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return null;
    return Location.watchPositionAsync(
      { accuracy: Location.Accuracy.High, timeInterval: 5000, distanceInterval: 10 },
      (loc) => {
        callback({ latitude: loc.coords.latitude, longitude: loc.coords.longitude });
      }
    );
  } catch (error) {
    console.error('Error watching location:', error);
    return null;
  }
}

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

export function findNearestZone(
  userLat: number, userLon: number,
  zones: { latitude: number; longitude: number; id: string; name: string }[]
) {
  let nearest: { latitude: number; longitude: number; id: string; name: string } | null = null;
  let minDist = Infinity;
  for (const zone of zones) {
    const dist = calculateDistance(userLat, userLon, zone.latitude, zone.longitude);
    if (dist < minDist) { minDist = dist; nearest = zone; }
  }
  return nearest;
}
