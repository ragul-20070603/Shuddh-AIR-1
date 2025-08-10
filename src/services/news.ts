import { generateNewsArticles } from '@/ai/flows/generate-news-articles';
import type { NewsArticle } from '@/lib/types';

// Temporarily use a mock service if the GEMINI_API_KEY is not set.
// This allows the app to run in development without requiring an API key.
// In a production environment, the API key should always be set.
const useMockNews = !process.env.GEMINI_API_KEY;

const mockNews: NewsArticle[] = [
  {
    title: 'City Air Quality Improves, But Residents Still Urged to Be Cautious',
    description: 'Recent data shows a significant drop in major pollutants across the city, though experts warn that vigilance is still necessary, especially for sensitive groups.',
    url: '#',
    source: 'City Environmental Agency',
  },
  {
    title: 'New Green Initiative Launched to Combat Urban Pollution',
    description: 'The mayor announced a new plan today involving the plantation of 10,000 trees and the introduction of more electric buses to improve long-term air quality.',
    url: '#',
    source: 'The Urban Times',
  },
  {
    title: 'Understanding the Health Risks of PM2.5 Particles',
    description: 'A deep dive into the health implications of fine particulate matter and what you can do to protect yourself and your family from exposure.',
    url: '#',
    source: 'Health & Science Journal',
  },
  {
    title: 'How Weather Patterns Are Affecting Local Air Quality This Season',
    description: 'Meteorologists explain how recent weather events, including temperature inversions, are trapping pollutants and leading to higher AQI readings.',
    url: '#',
    source: 'National Weather Watch',
  },
];


export async function getNews(city: string): Promise<NewsArticle[]> {
  if (useMockNews) {
    console.warn("GEMINI_API_KEY not set. Using mock news data.");
    return mockNews;
  }
  
  try {
    console.log(`Fetching news for ${city}...`);
    const result = await generateNewsArticles({ city });
    return result.articles;
  } catch (error) {
    console.error('Error fetching news articles:', error);
    // Return mock data in case of an API error to ensure the app remains functional.
    return mockNews;
  }
}
