import type { Exercise } from '@/lib/exercises';
import type { ImagePlaceholder } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CircularProgress } from './circular-progress';
import { SkipForward } from 'lucide-react';
import Image from 'next/image';

type ExerciseWithImage = Exercise & {
  image: ImagePlaceholder;
};

interface ExerciseViewProps {
  exercise: ExerciseWithImage;
  onComplete: () => void;
  onSkip: () => void;
  exerciseNumber: number;
  totalExercises: number;
}

export function ExerciseView({ exercise, onComplete, onSkip, exerciseNumber, totalExercises }: ExerciseViewProps) {
  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 w-full max-w-4xl mx-auto">
      <div className="w-full text-center mb-6">
        <p className="text-primary font-semibold">Exercise {exerciseNumber} of {totalExercises}</p>
        <h1 className="text-3xl md:text-4xl font-headline font-bold mt-1 mb-4">{exercise.name}</h1>
      </div>

      <Card className="w-full overflow-hidden shadow-lg">
        <CardContent className="grid md:grid-cols-2 gap-6 md:gap-8 p-6 md:p-8 items-center">
          <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-muted">
            <Image
              src={exercise.image.imageUrl}
              alt={exercise.image.description}
              fill
              className="object-cover"
              data-ai-hint={exercise.image.imageHint}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col items-center justify-center gap-6">
            <CircularProgress duration={exercise.duration} onComplete={onComplete} />
            <Button onClick={onSkip} variant="ghost" className="text-muted-foreground">
              <SkipForward className="mr-2 h-4 w-4" />
              Skip
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
