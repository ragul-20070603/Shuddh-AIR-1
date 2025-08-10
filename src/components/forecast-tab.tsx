'use client';

import type { AdvisoryResult } from '@/lib/types';
import { ForecastChart } from './forecast-chart';
import { NewsList } from './news-list';

export function ForecastTab({ result }: { result: AdvisoryResult }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ForecastChart data={result.forecast} />
      <NewsList city={result.location.city} />
    </div>
  );
}
