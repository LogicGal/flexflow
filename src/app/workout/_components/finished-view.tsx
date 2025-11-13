import { Button } from '@/components/ui/button';
import { Award, RotateCw } from 'lucide-react';

interface FinishedViewProps {
  onRestart: () => void;
}

export function FinishedView({ onRestart }: FinishedViewProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center max-w-lg mx-auto">
      <Award className="h-16 w-16 text-accent mb-6" />
      <h1 className="text-4xl font-headline font-bold mb-2">Workout Complete!</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Great job! You've completed your daily flow. Consistency is key, see you tomorrow!
      </p>
      <Button onClick={onRestart} size="lg" className="font-bold">
        <RotateCw className="mr-2 h-4 w-4" />
        Do it Again
      </Button>
    </div>
  );
}
