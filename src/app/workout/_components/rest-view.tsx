import { Button } from '@/components/ui/button';
import { CircularProgress } from './circular-progress';
import { SkipForward, Coffee } from 'lucide-react';

interface RestViewProps {
  duration: number;
  nextExerciseName: string;
  onComplete: () => void;
  onSkip: () => void;
}

export function RestView({ duration, nextExerciseName, onComplete, onSkip }: RestViewProps) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center max-w-lg mx-auto">
      <Coffee className="h-12 w-12 text-primary mb-4" />
      <h1 className="text-4xl font-headline font-bold mb-2">Take a Breather</h1>
      <p className="text-lg text-muted-foreground mb-8">
        Next up: <span className="font-semibold text-foreground">{nextExerciseName}</span>
      </p>
      <div className="mb-8">
        <CircularProgress duration={duration} onComplete={onComplete} colorClass="text-primary"/>
      </div>
      <Button onClick={onSkip} variant="ghost" className="text-muted-foreground">
        <SkipForward className="mr-2 h-4 w-4" />
        Skip Rest
      </Button>
    </div>
  );
}
