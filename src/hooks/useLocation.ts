import { useState, useEffect } from 'react';
import { CoastalZone } from '@/types';
import { getCurrentLocation, watchLocation, findNearestZone } from '@/services/location';
import { spanishCoastZones } from '@/data/coasts';

export function useLocation(zones: CoastalZone[]) {
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [nearestZone, setNearestZone] = useState<CoastalZone | null>(null);
  const [loading, setLoading] = useState(true);

  const update = async () => {
    setLoading(true);
    const loc = await getCurrentLocation();
    if (loc) {
      setLocation(loc);
      const nearest = findNearestZone(loc.latitude, loc.longitude, zones);
      setNearestZone(nearest);
    }
    setLoading(false);
  };

  useEffect(() => { update(); }, []);

  useEffect(() => {
    const sub = watchLocation((loc) => {
      setLocation(loc);
      const nearest = findNearestZone(loc.latitude, loc.longitude, zones);
      setNearestZone(nearest);
    });
    return () => { if (sub) sub.remove(); };
  }, [zones]);

  return { location, nearestZone, loading };
}
