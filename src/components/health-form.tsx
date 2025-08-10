
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Sparkles, User, MapPin, HeartPulse, Languages, Mic, Navigation, FileUp } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png", "text/plain"];


export const healthFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().int().positive({ message: 'Please enter a valid age.' }).min(1),
  location: z.string().min(2, { message: 'Please enter a valid location.' }),
  healthConditions: z.string().optional(),
  language: z.string().min(2, { message: 'Please select a language.' }),
  medicalReport: z
    .custom<FileList>()
    .optional()
    .refine(
      (files) => !files || files.length === 0 || files[0].size <= MAX_FILE_SIZE,
      `Max file size is 5MB.`
    )
    .refine(
      (files) => !files || files.length === 0 || ACCEPTED_FILE_TYPES.includes(files[0].type),
      "Only .txt, .jpg, and .png files are accepted."
    ),
});

interface HealthFormProps {
  onSubmit: (data: z.infer<typeof healthFormSchema>) => void;
  isSubmitting: boolean;
}

export function HealthForm({ onSubmit, isSubmitting }: HealthFormProps) {
  const { toast } = useToast();
  const [isListening, setIsListening] = useState(false);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [fileName, setFileName] = useState('');


  const form = useForm<z.infer<typeof healthFormSchema>>({
    resolver: zodResolver(healthFormSchema),
    defaultValues: {
      name: '',
      age: '' as any,
      location: '',
      healthConditions: '',
      language: 'English',
      medicalReport: undefined,
    },
  });

  const handleVoiceSearch = () => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast({
        variant: 'destructive',
        title: 'Voice recognition not supported',
        description: 'Your browser does not support the Web Speech API.',
      });
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      toast({ title: 'Listening...', description: 'Please say your city name.' });
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      toast({
        variant: 'destructive',
        title: 'Voice recognition error',
        description: event.error,
      });
    };

    recognition.onresult = (event: any) => {
      const speechResult = event.results[0][0].transcript;
      form.setValue('location', speechResult, { shouldValidate: true });
    };

    recognition.start();
  };

  const handleGpsLocation = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation not supported',
        description: 'Your browser does not support geolocation.',
      });
      return;
    }

    setIsFetchingLocation(true);
    toast({ title: 'Fetching location...' });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          // Nominatim requires a user-agent header.
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                'User-Agent': 'ShuddhAIR/1.0 (https://your-app-website.com)',
              }
            }
          );

          if (!response.ok) {
            throw new Error('Failed to fetch location data.');
          }

          const data = await response.json();
          const city = data.address.city || data.address.town || data.address.village || data.address.county || 'Unknown location';
          
          if (city === 'Unknown location') {
            throw new Error('Could not determine city from your coordinates.');
          }

          form.setValue('location', city, { shouldValidate: true });
          toast({ title: 'Location found!', description: `Set to ${city}` });
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : 'Failed to reverse geocode your location.';
          toast({
            variant: 'destructive',
            title: 'Could not determine city',
            description: errorMessage,
          });
        } finally {
          setIsFetchingLocation(false);
        }
      },
      (error) => {
        setIsFetchingLocation(false);
        toast({
          variant: 'destructive',
          title: 'Geolocation error',
          description: error.message,
        });
      }
    );
  };

  const fileRef = form.register('medicalReport');


  return (
    <Card className="max-w-2xl mx-auto">
        <CardHeader>
            <CardTitle>Your Health Profile</CardTitle>
            <CardDescription>Provide some details to receive a personalized air quality advisory.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center gap-2"><User className="w-4 h-4" /> Name</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., Jane Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center gap-2"><HeartPulse className="w-4 h-4" /> Age</FormLabel>
                        <FormControl>
                        <Input type="number" placeholder="e.g., 34" {...field} value={field.value || ''} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Location</FormLabel>
                        <div className="flex gap-2">
                        <FormControl>
                          <Input placeholder="e.g., Hyderabad" {...field} />
                        </FormControl>
                        <Button type="button" variant="outline" size="icon" onClick={handleVoiceSearch} disabled={isListening}>
                            {isListening ? <Loader2 className="animate-spin" /> : <Mic />}
                            <span className="sr-only">Search by voice</span>
                          </Button>
                          <Button type="button" variant="outline" size="icon" onClick={handleGpsLocation} disabled={isFetchingLocation}>
                            {isFetchingLocation ? <Loader2 className="animate-spin" /> : <Navigation />}
                            <span className="sr-only">Use current location</span>
                          </Button>
                        </div>
                        <FormDescription>
                        Enter your city, or use voice/GPS for localized data.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="healthConditions"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center gap-2"><HeartPulse className="w-4 h-4" /> Pre-existing Health Conditions (Optional)</FormLabel>
                        <FormControl>
                        <Textarea
                            placeholder="e.g., Asthma, Allergies"
                            {...field}
                        />
                        </FormControl>
                        <FormDescription>
                        This helps us tailor the advice more accurately.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                  control={form.control}
                  name="medicalReport"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2"><FileUp className="w-4 h-4" /> Medical Report (Optional)</FormLabel>
                       <FormControl>
                        <Input
                          type="file"
                          accept=".txt,.jpg,.jpeg,.png"
                          {...fileRef}
                          onChange={(e) => {
                            field.onChange(e.target.files);
                            setFileName(e.target.files?.[0]?.name || '');
                          }}
                        />
                      </FormControl>
                      <FormDescription>
                        Upload a .txt or image file of your report for more personalized tips. Max 5MB. {fileName && `Current file: ${fileName}`}
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="language"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel className="flex items-center gap-2"><Languages className="w-4 h-4" /> Preferred Language</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a language" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="English">English</SelectItem>
                            <SelectItem value="Hindi">Hindi</SelectItem>
                            <SelectItem value="Bengali">Bengali</SelectItem>
                            <SelectItem value="Telugu">Telugu</SelectItem>
                            <SelectItem value="Marathi">Marathi</SelectItem>
                            <SelectItem value="Tamil">Tamil</SelectItem>
                            <SelectItem value="Urdu">Urdu</SelectItem>
                            <SelectItem value="Gujarati">Gujarati</SelectItem>
                            <SelectItem value="Kannada">Kannada</SelectItem>
                            <SelectItem value="Odia">Odia</SelectItem>
                            <SelectItem value="Malayalam">Malayalam</SelectItem>
                            <SelectItem value="Punjabi">Punjabi</SelectItem>
                            <SelectItem value="Assamese">Assamese</SelectItem>
                            <SelectItem value="Maithili">Maithili</SelectItem>
                            <SelectItem value="Sanskrit">Sanskrit</SelectItem>
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Get Health Advisory
                        </>
                    )}
                </Button>
                </form>
            </Form>
        </CardContent>
    </Card>
  );
}
