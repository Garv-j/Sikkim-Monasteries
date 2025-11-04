"use client";

import { useState } from 'react';
import { AlertCircle, CheckCircle, Bot, Loader } from 'lucide-react';
import { verifyMonasteryData, type VerifyMonasteryDataOutput } from '@/ai/flows/verify-monastery-data';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useToast } from '@/hooks/use-toast';

interface AiFactCheckerProps {
  monasteryName: string;
  historicalData: string;
}

export function AiFactChecker({ monasteryName, historicalData }: AiFactCheckerProps) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerifyMonasteryDataOutput | null>(null);
  const { toast } = useToast();

  const handleVerification = async () => {
    if (!monasteryName || !historicalData) {
      toast({
        title: 'Missing Information',
        description: 'Please provide both a monastery name and historical data to verify.',
        variant: 'destructive',
      });
      return;
    }

    setIsVerifying(true);
    setResult(null);
    try {
      const verificationResult = await verifyMonasteryData({ monasteryName, historicalData });
      setResult(verificationResult);
    } catch (error) {
      console.error('AI verification failed:', error);
      toast({
        title: 'Verification Error',
        description: 'Could not verify the data. Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <Card className="bg-secondary/50 border-accent/50 border">
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline text-lg text-primary">AI-Powered Fact Checker</CardTitle>
        </div>
        <CardDescription>
            Use our AI to check the accuracy of the historical data before submitting.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button type="button" onClick={handleVerification} disabled={isVerifying || !monasteryName || !historicalData} className="w-full mb-4">
          {isVerifying ? (
            <>
              <Loader className="mr-2 h-4 w-4 animate-spin" />
              Verifying...
            </>
          ) : (
            'Verify Historical Data'
          )}
        </Button>
        {result && (
          <div className="mt-4 p-4 rounded-md border bg-background">
            <div className="flex items-center gap-2 mb-2">
              {result.isAccurate ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600" />
              )}
              <h4 className={`font-bold ${result.isAccurate ? 'text-green-700' : 'text-red-700'}`}>
                {result.isAccurate ? 'Data appears accurate' : 'Potential Inaccuracy Detected'}
              </h4>
            </div>
            <p className="text-sm text-muted-foreground">{result.reasoning}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
