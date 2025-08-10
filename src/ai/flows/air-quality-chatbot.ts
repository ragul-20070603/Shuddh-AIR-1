'use server';
/**
 * @fileOverview An AI chatbot that answers questions about air quality.
 *
 * - airQualityChatbot - A function that handles the chatbot conversation.
 * - AirQualityChatbotInput - The input type for the airQualityChatbot function.
 * - AirQualityChatbotOutput - The return type for the airQualityChatbot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AirQualityChatbotInputSchema = z.object({
  question: z.string().describe('The user\'s question about air quality.'),
});
export type AirQualityChatbotInput = z.infer<
  typeof AirQualityChatbotInputSchema
>;

const AirQualityChatbotOutputSchema = z.object({
  answer: z.string().describe('The AI\'s answer to the question.'),
});
export type AirQualityChatbotOutput = z.infer<
  typeof AirQualityChatbotOutputSchema
>;

export async function airQualityChatbot(
  input: AirQualityChatbotInput
): Promise<AirQualityChatbotOutput> {
  return airQualityChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'airQualityChatbotPrompt',
  input: { schema: AirQualityChatbotInputSchema },
  output: { schema: AirQualityChatbotOutputSchema },
  prompt: `You are an expert AI assistant specializing in air quality and environmental science. Your role is to answer user questions clearly and concisely.

  IMPORTANT: Only answer questions that are related to air quality, pollution, AQI (Air Quality Index), related health effects, and environmental science.

  If the user asks a question about any other topic, you MUST politely decline to answer and state that you can only answer questions about air quality. Do not attempt to answer off-topic questions.

  User Question: {{{question}}}

  Your Answer:`,
});

const airQualityChatbotFlow = ai.defineFlow(
  {
    name: 'airQualityChatbotFlow',
    inputSchema: AirQualityChatbotInputSchema,
    outputSchema: AirQualityChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
