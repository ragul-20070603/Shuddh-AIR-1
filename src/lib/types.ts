import type { z } from 'zod';
import type { healthFormSchema } from '@/components/health-form';

export type HealthFormData = z.infer<typeof healthFormSchema>;

export interface Pollutant {
  name: string;
  value: number;
}

export interface AirQualityData {
  aqi: number;
  dominantPollutant: string;
  pollutants: Pollutant[];
  city: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
}

export interface ForecastDataPoint {
  day: string;
  aqi: number;
}

export type ForecastData = ForecastDataPoint[];

export interface AdvisoryResult {
  healthAdvisory: string;
  airQuality: AirQualityData;
  weather: WeatherData;
  forecast: ForecastData;
  location: {
    city: string;
  };
  user: Omit<HealthFormData, 'medicalReport'>;
  reportDataUri: string | null;
}

export interface NewsArticle {
  title: string;
  description: string;
  url: string;
  source: string;
}
