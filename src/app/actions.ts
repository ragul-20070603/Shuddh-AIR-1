'use server';

import { airQualityChatbot } from '@/ai/flows/air-quality-chatbot';
import { geocodeCity } from '@/ai/flows/geocode-city';
import { generateHealthAdvisory } from '@/ai/flows/generate-health-advisory';
import { generatePollutionReductionTips } from '@/ai/flows/generate-pollution-reduction-tips';
import { generateTipsFromReport } from '@/ai/flows/generate-tips-from-report';
import type { HealthFormData, AdvisoryResult } from '@/lib/types';
import { getAirQualityData } from '@/services/air-quality';

export async function getHealthAdvisoryAction(
  data: Omit<HealthFormData, 'medicalReport'>,
  reportDataUri: string | null
): Promise<{ data: AdvisoryResult | null; error: string | null }> {
  try {
    // 1. Geocode the city
    const geocodeResult = await geocodeCity({ city: data.location });
    if (!geocodeResult || !geocodeResult.latitude || !geocodeResult.longitude) {
      throw new Error('Could not find location. Please try a different city.');
    }

    // 2. Fetch air quality and weather data
    const { airQuality, weather, forecast } = await getAirQualityData(
      geocodeResult.latitude,
      geocodeResult.longitude
    );

    // 3. Generate health advisory
    const advisoryPayload = {
      name: data.name,
      age: data.age,
      location: data.location,
      healthConditions: data.healthConditions,
      aqi: airQuality.aqi,
      dominantPollutant: airQuality.dominantPollutant,
      temperature: parseFloat(weather.temperature.toFixed(1)),
      humidity: parseFloat(weather.humidity.toFixed(1)),
      windSpeed: parseFloat(weather.windSpeed.toFixed(1)),
      forecast: JSON.stringify(forecast),
      language: data.language,
    };
    
    const healthAdvisoryResult = await generateHealthAdvisory(advisoryPayload);

    if (!healthAdvisoryResult.healthAdvisory) {
      throw new Error('Could not generate a health advisory at this time.');
    }

    // 4. Combine and return the results
    const result: AdvisoryResult = {
      healthAdvisory: healthAdvisoryResult.healthAdvisory,
      airQuality,
      weather,
      forecast,
      location: {
        city: data.location,
      },
      user: data,
      reportDataUri: reportDataUri,
    };

    return { data: result, error: null };
  } catch (error) {
    console.error('Error in getHealthAdvisoryAction:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}

export async function getPollutionTipsAction(advisory: AdvisoryResult): Promise<{ data: { tips: string[] } | null; error: string | null }> {
    try {
        const tipsResult = await generatePollutionReductionTips({
            location: advisory.location.city,
            age: advisory.user.age,
            healthConditions: advisory.user.healthConditions,
            aqi: advisory.airQuality.aqi,
            dominantPollutant: advisory.airQuality.dominantPollutant,
            language: advisory.user.language,
        });

        if (!tipsResult.tips) {
            throw new Error('Could not generate pollution reduction tips.');
        }

        return { data: tipsResult, error: null };

    } catch (error) {
        console.error('Error in getPollutionTipsAction:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
        return { data: null, error: errorMessage };
    }
}

export async function getReportTipsAction(advisory: AdvisoryResult): Promise<{ data: { tips: string[] } | null; error: string | null }> {
    if (!advisory.reportDataUri) {
        return { data: null, error: 'No report was provided.' };
    }
    try {
        const tipsResult = await generateTipsFromReport({
            reportDataUri: advisory.reportDataUri,
            healthConditions: advisory.user.healthConditions,
            age: advisory.user.age,
            location: advisory.location.city,
            aqi: advisory.airQuality.aqi,
            language: advisory.user.language,
        });

        if (!tipsResult.tips) {
            throw new Error('Could not generate tips from the medical report.');
        }

        return { data: tipsResult, error: null };

    } catch (error) {
        console.error('Error in getReportTipsAction:', error);
        const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
        return { data: null, error: errorMessage };
    }
}

export async function airQualityChatbotAction(
  question: string
): Promise<{ data: { answer: string } | null; error: string | null }> {
  try {
    const result = await airQualityChatbot({ question });
    if (!result.answer) {
      throw new Error('Could not get an answer at this time.');
    }
    return { data: result, error: null };
  } catch (error) {
    console.error('Error in airQualityChatbotAction:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { data: null, error: errorMessage };
  }
}
