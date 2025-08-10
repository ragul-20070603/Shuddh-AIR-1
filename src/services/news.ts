import { generateNewsArticles } from '@/ai/flows/generate-news-articles';
import type { NewsArticle } from '@/lib/types';

export async function getNews(city: string): Promise<NewsArticle[]> {
  try {
    console.log(`Fetching news for ${city}...`);
    const result = await generateNewsArticles({ city });
    return result.articles;
  } catch (error) {
    console.error('Error fetching news articles:', error);
    // Return an empty array or some mock data in case of an error
    return [];
  }
}
