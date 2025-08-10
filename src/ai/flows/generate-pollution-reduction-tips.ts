// src/ai/flows/generate-pollution-reduction-tips.ts
'use server';
/**
 * @fileOverview Generates personalized pollution reduction tips based on user data and air quality.
 *
 * - generatePollutionReductionTips - A function that generates pollution reduction tips.
 * - GeneratePollutionReductionTipsInput - The input type for the generatePollutionReductionTips function.
 * - GeneratePollutionReductionTipsOutput - The return type for the generatePollutionReductionTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePollutionReductionTipsInputSchema = z.object({
  location: z.string().describe('The user\u2019s location (city).'),
  age: z.number().describe('The user\u2019s age.'),
  healthConditions: z.string().optional().describe('Any health conditions the user has.'),
  aqi: z.number().describe('The current Air Quality Index.'),
  dominantPollutant: z.string().describe('The dominant pollutant in the air.'),
  language: z.string().describe('The preferred language for the tips.'),
});

export type GeneratePollutionReductionTipsInput = z.infer<
  typeof GeneratePollutionReductionTipsInputSchema
>;

const GeneratePollutionReductionTipsOutputSchema = z.object({
  tips: z
    .array(z.string())
    .describe(
      'A list of personalized pollution reduction tips for the user.'
    ),
});

export type GeneratePollutionReductionTipsOutput = z.infer<
  typeof GeneratePollutionReductionTipsOutputSchema
>;

export async function generatePollutionReductionTips(
  input: GeneratePollutionReductionTipsInput
): Promise<GeneratePollutionReductionTipsOutput> {
  return generatePollutionReductionTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePollutionReductionTipsPrompt',
  input: {schema: GeneratePollutionReductionTipsInputSchema},
  output: {schema: GeneratePollutionReductionTipsOutputSchema},
  prompt: `You are an AI assistant providing personalized pollution reduction tips to users.

  Based on the user's location, age, health conditions, the current Air Quality Index (AQI), and the dominant pollutant in the air, generate personalized tips to minimize health risks. The tips should be in the user's preferred language.

  Location: {{{location}}}
  Age: {{{age}}}
  Health Conditions: {{{healthConditions}}}
  AQI: {{{aqi}}}
  Dominant Pollutant: {{{dominantPollutant}}}
  Preferred Language: {{{language}}}

  Provide practical and actionable tips that the user can easily implement in their daily life.
  Focus on tips that are relevant to the user's specific situation and the current air quality conditions.
  The tips should:
    - Be specific to the location and dominant pollutant
    - Take into consideration the age and health conditions of the user
    - Be easy to understand and implement
    - Be translated into the user's preferred language: {{{language}}}
  The tips should be formatted as a list of bullet points.
  Ensure all provided information is accurate and up-to-date.
  Avoid providing medical advice. Emphasize reducing pollution exposure instead.
  Do not make any assumptions about the user, always refer to the information provided.
  Respond in a helpful and friendly tone.
  If the aqi is good, provide general tips for maintaining good health and protecting against future pollution events.
  `,
});

const generatePollutionReductionTipsFlow = ai.defineFlow(
  {
    name: 'generatePollutionReductionTipsFlow',
    inputSchema: GeneratePollutionReductionTipsInputSchema,
    outputSchema: GeneratePollutionReductionTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
