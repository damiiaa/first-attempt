import { useState, useEffect, useCallback } from 'react';
import { WeatherData } from '@/types';
import { fetchWeatherData } from '@/services/openMeteo';

interface UseWeatherReturn {
  weather: WeatherData | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useWeather(latitude: number, longitude: number): UseWeatherReturn {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadWeather = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchWeatherData(latitude, longitude);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to load weather'));
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  useEffect(() => {
    const interval = setInterval(loadWeather, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [loadWeather]);

  return {
    weather,
    loading,
    error,
    refetch: loadWeather,
  };
}
