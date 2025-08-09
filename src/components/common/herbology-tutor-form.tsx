'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { getHerbologyTips } from '@/app/herbology-tutor/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, BookOpen } from 'lucide-react';
import { Label } from '../ui/label';

const initialState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto font-bold">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Asking Professor...
        </>
      ) : (
        'Get Plant Care Tips'
      )}
    </Button>
  );
}

export function HerbologyTutorForm() {
  const [state, formAction] = useActionState(getHerbologyTips, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.error && !state.fieldErrors) {
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">Ask a Question</CardTitle>
        <CardDescription>
          Describe your plant, or a problem you're having. For example, "My mandrake is looking a bit pale and hasn't screamed in days."
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="plantInput">Your Question</Label>
            <Textarea
              id="plantInput"
              name="plantInput"
              placeholder="e.g., How do I properly care for Gillyweed in a freshwater tank?"
              rows={4}
              required
              className="bg-background"
              aria-describedby="plantInput-error"
            />
             {state.fieldErrors?.plantInput && (
              <p id="plantInput-error" className="text-sm font-medium text-destructive">
                {state.fieldErrors.plantInput[0]}
              </p>
            )}
          </div>
          <div className="flex justify-end">
            <SubmitButton />
          </div>
        </form>

        {state.herbologyLesson && (
          <div className="mt-8 pt-6 border-t border-border animate-fade-in">
            <Card className="bg-primary/10 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-primary">
                  <BookOpen className="h-6 w-6" />
                  An Extract from the Herbology Handbook
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 text-base text-foreground/90">
                  {state.herbologyLesson.split('\n').map((paragraph, index) => (
                    <p key={index} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
