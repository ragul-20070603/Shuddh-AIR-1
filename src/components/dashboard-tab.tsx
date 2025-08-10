'use client';

import { useState } from 'react';
import type { AdvisoryResult } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getPollutionTipsAction, getReportTipsAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles, FileText } from 'lucide-react';

export function DashboardTab({ result }: { result: AdvisoryResult }) {
  const [tips, setTips] = useState<string[]>([]);
  const [loadingTips, setLoadingTips] = useState(false);
  const [reportTips, setReportTips] = useState<string[]>([]);
  const [loadingReportTips, setLoadingReportTips] = useState(false);

  const { toast } = useToast();

  const handleGetTips = async () => {
    setLoadingTips(true);
    setTips([]);
    const { data, error } = await getPollutionTipsAction(result);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error,
      });
    } else if (data) {
      setTips(data.tips);
    }
    setLoadingTips(false);
  };
  
  const handleGetReportTips = async () => {
    setLoadingReportTips(true);
    setReportTips([]);
    const { data, error } = await getReportTipsAction(result);
    if (error) {
        toast({
            variant: 'destructive',
            title: 'Error generating report-based tips',
            description: error,
        });
    } else if (data) {
        setReportTips(data.tips);
    }
    setLoadingReportTips(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="text-primary" />
            Your Personal Health Advisory
          </CardTitle>
          <CardDescription>Generated for {result.user.name} in {result.location.city}.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none text-foreground">
            <p>{result.healthAdvisory}</p>
          </div>
        </CardContent>
      </Card>
       {result.reportDataUri && (
          <Card>
              <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                      <FileText className="text-primary" />
                      Tips Based on Your Medical Report
                  </CardTitle>
                  <CardDescription>Personalized advice generated from your uploaded medical report.</CardDescription>
              </CardHeader>
              <CardContent>
                  {!reportTips.length && (
                      <Button onClick={handleGetReportTips} disabled={loadingReportTips}>
                          {loadingReportTips ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          ) : (
                              <Sparkles className="mr-2 h-4 w-4" />
                          )}
                          Generate Report Tips
                      </Button>
                  )}
                  {loadingReportTips && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                          <Loader2 className="h-5 w-5 animate-spin" />
                          <span>Analyzing your report...</span>
                      </div>
                  )}
                  {reportTips.length > 0 && (
                      <div className="prose prose-sm max-w-none text-foreground">
                          <ul>
                              {reportTips.map((tip, index) => (
                                  <li key={index}>{tip}</li>
                              ))}
                          </ul>
                      </div>
                  )}
              </CardContent>
          </Card>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Pollution Reduction Tips</CardTitle>
          <CardDescription>Get personalized tips to minimize your exposure to air pollution.</CardDescription>
        </CardHeader>
        <CardContent>
          {!tips.length && (
            <Button onClick={handleGetTips} disabled={loadingTips}>
              {loadingTips ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Generate Tips
            </Button>
          )}
          {loadingTips && (
            <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating recommendations...</span>
            </div>
          )}
          {tips.length > 0 && (
             <div className="prose prose-sm max-w-none text-foreground">
                <ul>
                  {tips.map((tip, index) => (
                    <li key={index}>{tip}</li>
                  ))}
                </ul>
             </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
