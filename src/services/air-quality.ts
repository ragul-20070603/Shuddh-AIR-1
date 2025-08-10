import type { AirQualityData, ForecastData, WeatherData } from '@/lib/types';

const AQICN_API_KEY = process.env.AQICN_API_KEY || 'demo';
const OPENWEATHERMAP_API_KEY = process.env.OPENWEATHERMAP_API_KEY;

// Mock data to be used if API keys are not provided
const mockAirQualityData: AirQualityData = {
  aqi: 78,
  dominantPollutant: 'pm2.5',
  city: 'Mock City',
  pollutants: [
    { name: 'PM2.5', value: 78 },
    { name: 'PM10', value: 45 },
    { name: 'O3', value: 29 },
    { name: 'NO2', value: 14 },
    { name: 'SO2', value: 8 },
    { name: 'CO', value: 5 },
  ],
};

const mockWeatherData: WeatherData = {
  temperature: 25,
  humidity: 60,
  windSpeed: 10,
};

const mockForecastData: ForecastData = [
  { day: 'Mon', aqi: 82 },
  { day: 'Tue', aqi: 95 },
  { day: 'Wed', aqi: 110 },
  { day: 'Thu', aqi: 105 },
  { day: 'Fri', aqi: 90 },
];

export async function getAirQualityData(
  lat: number,
  lon: number
): Promise<{ airQuality: AirQualityData; weather: WeatherData; forecast: ForecastData }> {
  try {
    // If no OpenWeatherMap key, return all mock data.
    if (!OPENWEATHERMAP_API_KEY) {
      console.warn("OPENWEATHERMAP_API_KEY not found. Using mock data.");
      return {
        airQuality: mockAirQualityData,
        weather: mockWeatherData,
        forecast: mockForecastData,
      };
    }

    // Fetch current and forecast data in parallel
    const [currentData, forecastData] = await Promise.all([
      fetch(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=${AQICN_API_KEY}`).then(res => res.json()),
      fetch(`https://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHERMAP_API_KEY}`).then(res => res.json())
    ]);

    // Process current data
    if (currentData.status !== 'ok') {
      throw new Error('Failed to fetch current air quality data.');
    }

    const iaqi = currentData.data.iaqi || {};
    const pollutants = [
      { name: 'PM2.5', value: iaqi.pm25?.v || 0 },
      { name: 'PM10', value: iaqi.pm10?.v || 0 },
      { name: 'O3', value: iaqi.o3?.v || 0 },
      { name: 'NO2', value: iaqi.no2?.v || 0 },
      { name: 'SO2', value: iaqi.so2?.v || 0 },
      { name: 'CO', value: iaqi.co?.v || 0 },
    ];
    
    const airQuality: AirQualityData = {
      aqi: currentData.data.aqi,
      dominantPollutant: currentData.data.dominentpol,
      city: currentData.data.city.name,
      pollutants,
    };

    // Process forecast data
    if (!forecastData.list) {
      throw new Error('Failed to fetch forecast data.');
    }

    const dailyAqi: { [key: string]: number[] } = {};
    forecastData.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const day = date.toLocaleDateString('en-US', { weekday: 'short' });
      if (!dailyAqi[day]) {
        dailyAqi[day] = [];
      }
      dailyAqi[day].push(item.main.aqi);
    });

    const forecast: ForecastData = Object.entries(dailyAqi)
      .slice(0, 5)
      .map(([day, aqiValues]) => ({
        day,
        aqi: Math.round(aqiValues.reduce((a, b) => a + b, 0) / aqiValues.length),
      }));

    // Mock weather data as APIs don't provide it in a unified way
    const weather: WeatherData = {
      temperature: currentData.data.iaqi.t?.v ?? 25,
      humidity: currentData.data.iaqi.h?.v ?? 60,
      windSpeed: currentData.data.iaqi.w?.v ?? 10,
    };
    
    return { airQuality, weather, forecast };

  } catch (error) {
    console.error("Error fetching air quality data:", error);
    console.warn("Falling back to mock data due to an error.");
    return {
      airQuality: mockAirQualityData,
      weather: mockWeatherData,
      forecast: mockForecastData,
    };
  }
}
