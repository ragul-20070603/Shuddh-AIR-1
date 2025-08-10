'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const AQI_LEVELS = [
  { limit: 50, color: '#00e400', label: 'Good' },
  { limit: 100, color: '#ff9900', label: 'Moderate' },
  { limit: 150, color: '#ff7e00', label: 'Unhealthy for Sensitive Groups' },
  { limit: 200, color: '#ff0000', label: 'Unhealthy' },
  { limit: 300, color: '#8f3f97', label: 'Very Unhealthy' },
  { limit: 500, color: '#7e0023', label: 'Hazardous' },
];

const getAqiInfo = (aqi: number) => {
  if (aqi === null || aqi === undefined) {
    return AQI_LEVELS[0];
  }
  const level = AQI_LEVELS.find(l => aqi <= l.limit);
  return level || AQI_LEVELS[AQI_LEVELS.length - 1];
};

export function AqiGauge({ aqi }: { aqi: number }) {
  const aqiInfo = getAqiInfo(aqi);
  const angle = Math.min(Math.max((aqi / 300) * 180, 0), 180);

  return (
    <Card className="flex flex-col items-center justify-center text-center">
      <CardHeader>
        <CardTitle>Air Quality Index (AQI)</CardTitle>
      </CardHeader>
      <CardContent className="w-full">
        <div className="relative aspect-[2/1] w-full max-w-sm mx-auto">
          <svg viewBox="0 0 100 50" className="w-full">
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                {AQI_LEVELS.map((level, index) => (
                  <stop key={index} offset={`${(level.limit / 500) * 100}%`} stopColor={level.color} />
                ))}
              </linearGradient>
            </defs>
            <path
              d="M 10 50 A 40 40 0 0 1 90 50"
              stroke="url(#gradient)"
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <div
            className="absolute bottom-0 left-1/2 w-0.5 h-[calc(100%-0.625rem)] bg-foreground origin-bottom transition-transform duration-1000"
            style={{ transform: `translateX(-50%) rotate(${angle - 90}deg)` }}
          >
            <div className="absolute top-0 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 bg-foreground rounded-full" />
          </div>
          <div className="absolute bottom-0 left-1/2 w-4 h-4 -translate-x-1/2 translate-y-1/2 bg-background border-2 border-foreground rounded-full" />
        </div>
        <div className="-mt-4">
            <span className="text-7xl font-bold" style={{ color: aqiInfo.color }}>{aqi ?? '-'}</span>
            <p className="text-xl font-semibold" style={{ color: aqiInfo.color }}>{aqiInfo.label}</p>
        </div>
      </CardContent>
    </Card>
  );
}
