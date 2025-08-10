'use client';

import { useEffect, useState } from 'react';
import type { NewsArticle } from '@/lib/types';
import { getNews } from '@/services/news';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

export function NewsList({ city }: { city: string }) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      setLoading(true);
      const newsArticles = await getNews(city);
      setArticles(newsArticles);
      setLoading(false);
    }
    loadNews();
  }, [city]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Related News</CardTitle>
        <CardDescription>Latest articles on air quality and environmental health.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading && Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-2 p-2 border-b">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/4" />
            </div>
          ))}
          {!loading && articles.map((article, index) => (
            <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
              <h3 className="font-semibold">{article.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{article.description}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-muted-foreground">{article.source}</span>
                <Button variant="link" size="sm" asChild>
                  <a href={article.url} target="_blank" rel="noopener noreferrer">
                    Read More
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
