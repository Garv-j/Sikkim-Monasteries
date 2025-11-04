"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
// import { AiFactChecker } from '@/components/ai-fact-checker';
import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

const monasterySchema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  location: z.string().min(3, 'Location is required'),
  imageUrl: z.string().url('Must be a valid URL'),
  modelUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  history: z.string().min(20, 'History must be at least 20 characters'),
});

type MonasteryFormData = z.infer<typeof monasterySchema>;

export default function AddMonasteryPage() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm<MonasteryFormData>({
    resolver: zodResolver(monasterySchema),
  });

  const [submittedData, setSubmittedData] = useState<MonasteryFormData | null>(null);

  // const monasteryName = watch('name');
  // const historicalData = watch('history');

  const onSubmit: SubmitHandler<MonasteryFormData> = (data) => {
    console.log('Form data submitted:', data);
    // Here you would typically send the data to a Firebase Firestore database
    setSubmittedData(data);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-secondary/70">
        <div className="container mx-auto flex items-center justify-between p-4">
          <Link href="/" className="flex items-center gap-2">
            <MountainSnow className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-primary">Sikkim Sanctuaries</span>
          </Link>
        </div>
      </header>
      
      <main className="flex-grow container mx-auto py-12 px-4">
        <Card className="max-w-3xl mx-auto bg-card">
          <CardHeader>
            <CardTitle className="font-headline text-3xl text-primary">Contribute a Monastery</CardTitle>
            <CardDescription>
              Help us grow our collection by adding a new monastery. Please provide accurate information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {submittedData ? (
              <div className="text-center py-10">
                <h2 className="font-headline text-2xl text-primary">Thank you for your contribution!</h2>
                <p className="mt-2 text-muted-foreground">The monastery "{submittedData.name}" has been submitted for review.</p>
                <Button onClick={() => setSubmittedData(null)} className="mt-6">Add Another</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Monastery Name</Label>
                  <Input id="name" {...register('name')} />
                  {errors.name && <p className="text-destructive text-sm">{errors.name.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location (e.g., Gangtok, East Sikkim)</Label>
                  <Input id="location" {...register('location')} />
                  {errors.location && <p className="text-destructive text-sm">{errors.location.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL</Label>
                  <Input id="imageUrl" placeholder="https://..." {...register('imageUrl')} />
                  {errors.imageUrl && <p className="text-destructive text-sm">{errors.imageUrl.message}</p>}
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="modelUrl">3D Model Link (Optional)</Label>
                  <Input id="modelUrl" placeholder="https://..." {...register('modelUrl')} />
                  {errors.modelUrl && <p className="text-destructive text-sm">{errors.modelUrl.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Short Description</Label>
                  <Textarea id="description" {...register('description')} />
                  {errors.description && <p className="text-destructive text-sm">{errors.description.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="history">Detailed History</Label>
                  <Textarea id="history" rows={8} {...register('history')} />
                  {errors.history && <p className="text-destructive text-sm">{errors.history.message}</p>}
                </div>

                {/* <AiFactChecker monasteryName={monasteryName} historicalData={historicalData} /> */}
                
                <Button type="submit" size="lg" className="w-full">Submit Monastery</Button>
              </form>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
