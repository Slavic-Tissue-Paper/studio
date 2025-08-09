import { HerbologyTutorForm } from '@/components/common/herbology-tutor-form';
import { WandSparkles } from 'lucide-react';

export default function HerbologyTutorPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="text-center space-y-4">
        <div className="inline-block p-3 bg-primary/20 rounded-full">
            <WandSparkles className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          AI Herbology Tutor
        </h1>
        <p className="text-lg text-muted-foreground">
          Have a question for Professor Sprout? Ask away!
        </p>
      </div>

      <HerbologyTutorForm />
    </div>
  );
}
