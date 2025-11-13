import { config as exerciseConfig, type ExerciseConfig } from '@/lib/exercises';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
import WorkoutFlow from './_components/workout-flow';

type ExerciseWithImage = ExerciseConfig['exercises'][0] & {
  image: ImagePlaceholder;
};

export default function WorkoutPage() {
  const imageMap = new Map(PlaceHolderImages.map((img) => [img.id, img]));

  const exercisesWithImages: ExerciseWithImage[] = exerciseConfig.exercises.map((ex) => {
    const image = imageMap.get(ex.imageId);
    if (!image) {
      // This provides a fallback, but a proper setup should ensure all images exist.
      return { ...ex, image: { id: 'fallback', description: 'Missing image', imageUrl: 'https://picsum.photos/seed/fallback/800/600', imageHint: 'exercise' } };
    }
    return { ...ex, image };
  });

  const configWithImages = {
    ...exerciseConfig,
    exercises: exercisesWithImages,
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <WorkoutFlow config={configWithImages} />
    </main>
  );
}
