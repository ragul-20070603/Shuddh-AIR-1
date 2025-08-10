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
import { Loader2, Sparkles, User, MapPin, HeartPulse, Languages } from 'lucide-react';


export const healthFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().int().positive({ message: 'Please enter a valid age.' }).min(1),
  location: z.string().min(2, { message: 'Please enter a valid location.' }),
  healthConditions: z.string().optional(),
  language: z.string().min(2, { message: 'Please select a language.' }),
});

interface HealthFormProps {
  onSubmit: (data: z.infer<typeof healthFormSchema>) => void;
  isSubmitting: boolean;
}

export function HealthForm({ onSubmit, isSubmitting }: HealthFormProps) {
  const form = useForm<z.infer<typeof healthFormSchema>>({
    resolver: zodResolver(healthFormSchema),
    defaultValues: {
      name: '',
      age: undefined,
      location: '',
      healthConditions: '',
      language: 'English',
    },
  });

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
                        <Input type="number" placeholder="e.g., 34" {...field} />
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
                        <FormControl>
                        <Input placeholder="e.g., Hyderabad" {...field} />
                        </FormControl>
                        <FormDescription>
                        Enter your city for localized air quality data.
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
                            <SelectItem value="Spanish">Spanish</SelectItem>
                            <SelectItem value="French">French</SelectItem>
                            <SelectItem value="German">German</SelectItem>
                            <SelectItem value="Hindi">Hindi</SelectItem>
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
