// src/ai/flows/generate-news-articles.ts
'use server';
/**
 * @fileOverview Generates news articles related to air quality for a specific city.
 *
 * - generateNewsArticles - A function that generates news articles.
 * - GenerateNewsArticlesInput - The input type for the generateNewsArticles function.
 * - GenerateNewsArticlesOutput - The return type for the generateNewsArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateNewsArticlesInputSchema = z.object({
  city: z.string().describe('The city for which to generate news articles.'),
});
export type GenerateNewsArticlesInput = z.infer<
  typeof GenerateNewsArticlesInputSchema
>;

const NewsArticleSchema = z.object({
  title: z.string().describe('The title of the news article.'),
  description: z
    .string()
    .describe('A brief description of the news article.'),
  url: z.string().url().describe('The URL to the full article.'),
  source: z
    .string()
    .describe('The source of the news article (e.g., news agency).'),
});

const GenerateNewsArticlesOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of news articles.'),
});
export type GenerateNewsArticlesOutput = z.infer<
  typeof GenerateNewsArticlesOutputSchema
>;

export async function generateNewsArticles(
  input: GenerateNewsArticlesInput
): Promise<GenerateNewsArticlesOutput> {
  return generateNewsArticlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNewsArticlesPrompt',
  input: {schema: GenerateNewsArticlesInputSchema},
  output: {schema: GenerateNewsArticlesOutputSchema},
  prompt: `You are a news aggregator specializing in environmental news.

  Find 4 recent and relevant news articles about air quality, pollution, or environmental health in or around {{{city}}}.
  The articles should be from reputable news sources. For each article, provide a title, a short description, a valid URL, and the source name.
  If you cannot find city-specific news, provide relevant national or global articles. Make sure the URLs are real and not placeholders.
  `,
});

const generateNewsArticlesFlow = ai.defineFlow(
  {
    name: 'generateNewsArticlesFlow',
    inputSchema: GenerateNewsArticlesInputSchema,
    outputSchema: GenerateNewsArticlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
