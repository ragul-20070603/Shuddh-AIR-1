// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Generates a personalized health advisory based on user data and air quality.
 *
 * - generateHealthAdvisory - A function that generates a personalized health advisory.
 * - GenerateHealthAdvisoryInput - The input type for the generateHealthAdvisory function.
 * - GenerateHealthAdvisoryOutput - The return type for the generateHealthAdvisory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHealthAdvisoryInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  age: z.number().describe('The age of the user.'),
  location: z.string().describe('The location of the user.'),
  healthConditions: z.string().optional().describe('Any health conditions of the user.'),
  aqi: z.number().describe('The current Air Quality Index (AQI).'),
  dominantPollutant: z.string().describe('The dominant pollutant in the air.'),
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity percentage.'),
  windSpeed: z.number().describe('The current wind speed in km/h.'),
  forecast: z.string().describe('A 5-day air pollution forecast.'),
  language: z.string().describe('The preferred language for the health advisory.'),
});

export type GenerateHealthAdvisoryInput = z.infer<
  typeof GenerateHealthAdvisoryInputSchema
>;

const GenerateHealthAdvisoryOutputSchema = z.object({
  healthAdvisory: z.string().describe('A personalized health advisory.'),
});

export type GenerateHealthAdvisoryOutput = z.infer<
  typeof GenerateHealthAdvisoryOutputSchema
>;

export async function generateHealthAdvisory(
  input: GenerateHealthAdvisoryInput
): Promise<GenerateHealthAdvisoryOutput> {
  return generateHealthAdvisoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHealthAdvisoryPrompt',
  input: {schema: GenerateHealthAdvisoryInputSchema},
  output: {schema: GenerateHealthAdvisoryOutputSchema},
  prompt: `You are a personal health advisor specializing in air quality and its impacts on health.

  Based on the user's personal information, location, current air quality conditions, and a 5-day air pollution forecast, generate a personalized health advisory.
  Consider the user's name, age, location, any provided health conditions, the current AQI, dominant pollutant, weather conditions (temperature, humidity, wind speed), and the forecast.
  Translate the health advisory into the user's preferred language.

  User Details:
  Name: {{{name}}}
  Age: {{{age}}}
  Location: {{{location}}}
  Health Conditions: {{#if healthConditions}}{{{healthConditions}}}{{else}}None{{/if}}

  Current Air Quality:
  AQI: {{{aqi}}}
  Dominant Pollutant: {{{dominantPollutant}}}

  Weather Conditions:
  Temperature: {{{temperature}}}°C
  Humidity: {{{humidity}}}%
  Wind Speed: {{{windSpeed}}} km/h

  5-Day Air Pollution Forecast:
  {{{forecast}}}

  Preferred Language: {{{language}}}

  Health Advisory:`,
});

const generateHealthAdvisoryFlow = ai.defineFlow(
  {
    name: 'generateHealthAdvisoryFlow',
    inputSchema: GenerateHealthAdvisoryInputSchema,
    outputSchema: GenerateHealthAdvisoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
