'use client';

import type { ForecastData } from '@/lib/types';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
  ChartTooltip
} from '@/components/ui/chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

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
                <Bar dataKey="aqi" fill="var(--color-chart-1)" radius={4} />
            </BarChart>
            </ChartContainer>
        </CardContent>
    </Card>
  );
}
