'use client';

import type { ForecastData } from '@/lib/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const AQI_LEVELS = [
    { limit: 50, color: '#00e400', label: 'Good' },
    { limit: 100, color: '#ff9900', label: 'Moderate' },
    { limit: 150, color: '#ff7e00', label: 'Unhealthy for Sensitive Groups' },
    { limit: 200, color: '#ff0000', label: 'Unhealthy' },
    { limit: 300, color: '#8f3f97', label: 'Very Unhealthy' },
    { limit: 500, color: '#7e0023', label: 'Hazardous' },
];

const getAqiColor = (aqi: number) => {
    if (aqi === null || aqi === undefined) {
        return AQI_LEVELS[0].color;
    }
    const level = AQI_LEVELS.find(l => aqi <= l.limit);
    return level ? level.color : AQI_LEVELS[AQI_LEVELS.length - 1].color;
};


export function ForecastChart({ data }: { data: ForecastData }) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>5-Day AQI Forecast</CardTitle>
            <CardDescription>Predicted daily average Air Quality Index.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={{}} className="h-64 w-full">
            <BarChart accessibilityLayer data={data}>
                <CartesianGrid vertical={false} />
                <XAxis
                dataKey="day"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                />
                <YAxis />
                <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="aqi" radius={4}>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={getAqiColor(entry.aqi)} />
                    ))}
                </Bar>
            </BarChart>
            </ChartContainer>
        </CardContent>
    </Card>
  );
}
