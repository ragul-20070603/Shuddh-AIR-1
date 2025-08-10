'use client';

import type { AdvisoryResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AqiGauge } from '@/components/aqi-gauge';
import { Droplets, Thermometer, Wind } from 'lucide-react';
import { IconPM25 } from './icons';

const pollutantIcons: { [key: string]: React.ReactNode } = {
    'PM25': <IconPM25 className="h-6 w-6" />,
    'PM10': <span className="text-sm font-bold">PM10</span>,
    'O3': <span className="text-sm font-bold">O₃</span>,
    'NO2': <span className="text-sm font-bold">NO₂</span>,
    'SO2': <span className="text-sm font-bold">SO₂</span>,
    'CO': <span className="text-sm font-bold">CO</span>,
};


export function HomeTab({ result }: { result: AdvisoryResult }) {
  const { airQuality, weather } = result;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <AqiGauge aqi={airQuality.aqi} />
      </div>
      <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Weather</CardTitle>
                <CardDescription>Current Conditions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Thermometer className="h-5 w-5 text-muted-foreground" />
                        <span>Temperature</span>
                    </div>
                    <span className="font-semibold">{weather.temperature}°C</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Droplets className="h-5 w-5 text-muted-foreground" />
                        <span>Humidity</span>
                    </div>
                    <span className="font-semibold">{weather.humidity.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Wind className="h-5 w-5 text-muted-foreground" />
                        <span>Wind</span>
                    </div>
                    <span className="font-semibold">{weather.windSpeed.toFixed(1)} km/h</span>
                </div>
            </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pollutants</CardTitle>
            <CardDescription>Dominant: {airQuality.dominantPollutant.toUpperCase()}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {airQuality.pollutants.map((p) => (
                <div key={p.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 flex items-center justify-center text-muted-foreground">{pollutantIcons[p.name.replace('.','').toUpperCase()]}</div>
                        <span>{p.name}</span>
                    </div>
                    <span className="font-semibold">{p.value}</span>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
