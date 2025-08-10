// src/ai/flows/generate-tips-from-report.ts
'use server';
/**
 * @fileOverview Generates personalized health tips based on a user's medical report and air quality.
 *
 * - generateTipsFromReport - A function that generates health tips from a report.
 * - GenerateTipsFromReportInput - The input type for the function.
 * - GenerateTipsFromReportOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTipsFromReportInputSchema = z.object({
  reportDataUri: z.string().describe(
      "The user's medical report, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. This can be a text file or an image."
    ),
  healthConditions: z.string().optional().describe('Any pre-existing health conditions the user has provided.'),
  age: z.number().describe("The user's age."),
  location: z.string().describe("The user's location (city)."),
  aqi: z.number().describe('The current Air Quality Index.'),
  language: z.string().describe('The preferred language for the tips.'),
});

export type GenerateTipsFromReportInput = z.infer<
  typeof GenerateTipsFromReportInputSchema
>;

const GenerateTipsFromReportOutputSchema = z.object({
  tips: z
    .array(z.string())
    .describe(
      'A list of personalized health tips based on the medical report.'
    ),
});

export type GenerateTipsFromReportOutput = z.infer<
  typeof GenerateTipsFromReportOutputSchema
>;

export async function generateTipsFromReport(
  input: GenerateTipsFromReportInput
): Promise<GenerateTipsFromReportOutput> {
  return generateTipsFromReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTipsFromReportPrompt',
  input: {schema: GenerateTipsFromReportInputSchema},
  output: {schema: GenerateTipsFromReportOutputSchema},
  prompt: `You are an AI health assistant. Your task is to analyze the provided medical report and generate personalized health tips.

  The report is provided here: {{media url=reportDataUri}}

  Analyze the text and any identifiable information in the report. Based on the findings, and considering the user's other details, provide actionable health tips.

  User Details:
  - Age: {{{age}}}
  - Location: {{{location}}}
  - Pre-existing Conditions: {{#if healthConditions}}{{{healthConditions}}}{{else}}None specified{{/if}}
  - Current Air Quality Index (AQI): {{{aqi}}}

  Instructions:
  1.  Carefully read the provided medical report. Extract key information regarding diagnoses, test results, and doctor's notes.
  2.  Synthesize this information with the user's age, location, and the current AQI.
  3.  Generate a list of 3-5 clear, concise, and actionable health tips.
  4.  The tips should be directly relevant to the information in the report and the environmental conditions.
  5.  Present the tips as a bulleted list.
  6.  Translate the final tips into the user's preferred language: {{{language}}}.
  7.  IMPORTANT: Do NOT provide a medical diagnosis. Your role is to offer helpful tips based on the *existing* information in the report. Start your response with the tips, do not add any preamble.
  `,
});

const generateTipsFromReportFlow = ai.defineFlow(
  {
    name: 'generateTipsFromReportFlow',
    inputSchema: GenerateTipsFromReportInputSchema,
    outputSchema: GenerateTipsFromReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
