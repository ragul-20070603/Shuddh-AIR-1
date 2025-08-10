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
    // If no API keys, return all mock data.
    if (!OPENWEATHERMAP_API_KEY || !AQICN_API_KEY || AQICN_API_KEY === 'demo') {
      console.warn("API keys not found or using demo key. Using mock data.");
      return {
        airQuality: mockAirQualityData,
        weather: mockWeatherData,
        forecast: mockForecastData,
      };
    }

    // Fetch current and forecast data in parallel
    const [currentDataResponse, forecastDataResponse] = await Promise.all([
      fetch(`https://api.waqi.info/feed/geo:${lat};${lon}/?token=${AQICN_API_KEY}`),
      fetch(`https://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${OPENWEATHERMAP_API_KEY}`)
    ]);

    if (!currentDataResponse.ok) {
        throw new Error(`Failed to fetch from AQICN API: ${currentDataResponse.statusText}`);
    }
    if (!forecastDataResponse.ok) {
        throw new Error(`Failed to fetch from OpenWeatherMap API: ${forecastDataResponse.statusText}`);
    }
    
    const currentData = await currentDataResponse.json();
    const forecastData = await forecastDataResponse.json();


    // Process current data from AQICN
    if (currentData.status !== 'ok') {
      throw new Error('Failed to fetch current air quality data from AQICN.');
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

    // Process forecast data from OpenWeatherMap
    if (!forecastData.list) {
      throw new Error('Failed to fetch forecast data from OpenWeatherMap.');
    }

    const dailyAqi: { [key: string]: number[] } = {};
    forecastData.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const day = date.toLocaleDateString('en-US', { weekday: 'short' });
      if (!dailyAqi[day]) {
        dailyAqi[day] = [];
      }
      // OpenWeatherMap provides AQI on a scale of 1-5. We convert it to a scale similar to waqi.info (0-500).
      // 1=Good (0-50), 2=Fair (51-100), 3=Moderate (101-150), 4=Poor (151-200), 5=Very Poor (201+)
      // This is a simplified conversion.
      const convertedAqi = (item.main.aqi - 1) * 50 + 25;
      dailyAqi[day].push(convertedAqi);
    });

    const forecast: ForecastData = Object.entries(dailyAqi)
      .slice(0, 5)
      .map(([day, aqiValues]) => ({
        day,
        aqi: Math.round(aqiValues.reduce((a, b) => a + b, 0) / aqiValues.length),
      }));

    // Weather data from AQICN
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
