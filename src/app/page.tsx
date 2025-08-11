
'use client';

import { useState } from 'react';
import type { z } from 'zod';
import { getHealthAdvisoryAction } from './actions';
import type { AdvisoryResult } from '@/lib/types';
import type { healthFormSchema } from '@/components/health-form';
import { useToast } from '@/hooks/use-toast';

import { Header } from '@/components/header';
import { HealthForm } from '@/components/health-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { HomeTab } from '@/components/home-tab';
import { ForecastTab } from '@/components/forecast-tab';
import { DashboardTab } from '@/components/dashboard-tab';
import { SettingsTab } from '@/components/settings-tab';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { fileToDataUri } from '@/lib/utils';
import { Chatbot } from '@/components/chatbot';


export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [advisoryResult, setAdvisoryResult] = useState<AdvisoryResult | null>(null);
  const [activeTab, setActiveTab] = useState('input');
  const { toast } = useToast();

  const handleGetAdvisory = async (values: z.infer<typeof healthFormSchema>) => {
    setLoading(true);
    setError(null);
    setAdvisoryResult(null);

    let reportDataUri: string | null = null;
    if (values.medicalReport && values.medicalReport.length > 0) {
      try {
        reportDataUri = await fileToDataUri(values.medicalReport[0]);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to read file.';
        setError(errorMessage);
        toast({
          variant: 'destructive',
          title: 'File Reading Error',
          description: errorMessage,
        });
        setLoading(false);
        return;
      }
    }
    
    // Remove file from values before sending to server action
    const { medicalReport, ...formData } = values;

    const result = await getHealthAdvisoryAction(formData, reportDataUri);

    if (result.error) {
      setError(result.error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: result.error,
      });
      setLoading(false);
    } else if (result.data) {
      setAdvisoryResult(result.data);
      setActiveTab('home');
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow container mx-auto px-4 pb-10">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-5 max-w-2xl mx-auto h-auto sm:h-10">
            <TabsTrigger value="input">Input</TabsTrigger>
            <TabsTrigger value="home" disabled={!advisoryResult}>Home</TabsTrigger>
            <TabsTrigger value="forecast" disabled={!advisoryResult}>Forecast & News</TabsTrigger>
            <TabsTrigger value="dashboard" disabled={!advisoryResult}>Dashboard</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="input" className="mt-6">
            <HealthForm onSubmit={handleGetAdvisory} isSubmitting={loading} />
          </TabsContent>
          
          <TabsContent value="home" className="mt-6">
            {loading && <LoadingSkeleton />}
            {advisoryResult && <HomeTab result={advisoryResult} />}
          </TabsContent>

          <TabsContent value="forecast" className="mt-6">
            {loading && <LoadingSkeleton />}
            {advisoryResult && <ForecastTab result={advisoryResult} />}
          </TabsContent>

          <TabsContent value="dashboard" className="mt-6">
             {loading && <LoadingSkeleton />}
             {advisoryResult && <DashboardTab result={advisoryResult} />}
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
             <SettingsTab />
          </TabsContent>
        </Tabs>
      </main>
      <Chatbot />
    </div>
  );
}

function LoadingSkeleton() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <Skeleton className="h-8 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4">
                    <Skeleton className="h-48 w-full" />
                    <Skeleton className="h-6 w-1/4" />
                </CardContent>
            </Card>
        </div>
    )
}
