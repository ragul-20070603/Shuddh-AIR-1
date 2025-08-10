import type { NewsArticle } from '@/lib/types';

// This is a mock service. In a real application, you would fetch this
// from a news API like NewsAPI.org, Google News, etc.
const mockNews: NewsArticle[] = [
  {
    title: 'Global Leaders Meet to Discuss Climate Change and Air Pollution',
    description: 'World leaders gathered today for a summit aimed at tackling the pressing issues of climate change and worsening air quality across the globe.',
    url: '#',
    source: 'Global News Network',
  },
  {
    title: 'New Study Links Urban Green Spaces to Improved Air Quality',
    description: 'A recent study published in the Nature journal shows a strong correlation between the presence of parks and green spaces in cities and lower levels of harmful air pollutants.',
    url: '#',
    source: 'Science Today',
  },
  {
    title: 'How to Protect Yourself and Your Family from Wildfire Smoke',
    description: 'With wildfire season approaching, experts share tips on how to minimize exposure to harmful smoke and protect respiratory health.',
    url: '#',
    source: 'Healthy Living Magazine',
  },
  {
    title: 'Electric Vehicle Adoption Reaches New Highs, Promising Cleaner City Air',
    description: 'The shift to electric vehicles is accelerating, which experts believe will play a crucial role in reducing urban air pollution in the coming years.',
    url: '#',
source: 'Tech & Future Chronicle',
  },
];

export async function getNews(city: string): Promise<NewsArticle[]> {
  // In a real implementation, you would use the 'city' parameter to
  // query the news API for relevant articles.
  console.log(`Fetching news for ${city}... (mocked)`);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return mockNews;
}
