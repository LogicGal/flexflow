'use client';

import { useState, useCallback } from 'react';
import type { ExerciseConfig } from '@/lib/exercises';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

import { ExerciseView } from './exercise-view';
import { RestView } from './rest-view';
import { FinishedView } from './finished-view';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type ExerciseWithImage = ExerciseConfig['exercises'][0] & {
  image: ImagePlaceholder;
};

type ConfigWithImages = Omit<ExerciseConfig, 'exercises'> & {
  exercises: ExerciseWithImage[];
};

type WorkoutState = 'intro' | 'exercise' | 'rest' | 'finished';

export default function WorkoutFlow({ config }: { config: ConfigWithImages }) {
  const [workoutState, setWorkoutState] = useState<WorkoutState>('intro');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);

  const currentExercise = config.exercises[currentExerciseIndex];
  const nextExercise = config.exercises[currentExerciseIndex + 1];

  const handleStart = () => {
    setWorkoutState('exercise');
  };

  const handleExerciseComplete = useCallback(() => {
    if (currentExerciseIndex < config.exercises.length - 1) {
      setWorkoutState('rest');
    } else {
      setWorkoutState('finished');
    }
  }, [currentExerciseIndex, config.exercises.length]);

  const handleRestComplete = useCallback(() => {
    setCurrentExerciseIndex((prevIndex) => prevIndex + 1);
    setWorkoutState('exercise');
  }, []);

  const handleRestart = () => {
    setCurrentExerciseIndex(0);
    setWorkoutState('intro');
  };

  const skipToNext = () => {
    if (workoutState === 'exercise') {
      handleExerciseComplete();
    } else if (workoutState === 'rest') {
      handleRestComplete();
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 1.05, transition: { duration: 0.3 } },
  };
  
  const renderContent = () => {
    switch (workoutState) {
      case 'intro':
        return (
          <motion.div
            key="intro"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
            className="flex flex-col items-center justify-center text-center h-full p-8"
          >
            <Leaf className="h-16 w-16 text-primary mb-6" />
            <h1 className="text-4xl font-headline font-bold mb-4">Ready to Flow?</h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Your session includes {config.exercises.length} exercises. Follow the prompts and listen to your body.
            </p>
            <Button onClick={handleStart} size="lg" className="font-bold">
              Let's Begin
            </Button>
          </motion.div>
        );
      case 'exercise':
        return (
          <motion.div
            key={`exercise-${currentExercise.id}`}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
            className="w-full"
          >
            <ExerciseView
              exercise={currentExercise}
              onComplete={handleExerciseComplete}
              onSkip={skipToNext}
              exerciseNumber={currentExerciseIndex + 1}
              totalExercises={config.exercises.length}
            />
          </motion.div>
        );
      case 'rest':
        return (
          <motion.div
            key="rest"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
          >
            <RestView
              duration={config.restDuration}
              nextExerciseName={nextExercise.name}
              onComplete={handleRestComplete}
              onSkip={skipToNext}
            />
          </motion.div>
        );
      case 'finished':
        return (
          <motion.div
            key="finished"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={containerVariants}
          >
            <FinishedView onRestart={handleRestart} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
    </div>
  );
}
