import { OPEN_METEO_URL } from '@/constants';
import { WeatherData } from '@/types';

interface OpenMeteoResponse {
  current: {
    temperature_2m: number;
    windspeed_10m: number;
    winddirection_10m: number;
    wave_height_1m: number;
    precipitation: number;
    relative_humidity_2m: number;
    time: string;
  };
}

export async function fetchWeatherData(
  latitude: number,
  longitude: number
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: 'temperature_2m,windspeed_10m,winddirection_10m,wave_height_1m,precipitation,relative_humidity_2m',
    timezone: 'auto',
  });

  const response = await fetch(`${OPEN_METEO_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Failed to fetch weather data: ${response.status}`);
  }

  const data: OpenMeteoResponse = await response.json();
  const current = data.current;

  return {
    temperature: current.temperature_2m,
    windSpeed: current.windspeed_10m,
    windDirection: current.winddirection_10m,
    waveHeight: current.wave_height_1m,
    precipitation: current.precipitation,
    humidity: current.relative_humidity_2m,
    timestamp: new Date(current.time).getTime(),
  };
}

export async function fetchWeatherForZone(
  latitude: number,
  longitude: number,
  radius: number = 10
): Promise<WeatherData> {
  return fetchWeatherData(latitude, longitude);
}
