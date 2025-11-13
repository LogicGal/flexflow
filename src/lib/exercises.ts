import exerciseData from './exercises.json';

export type Exercise = {
  id: number;
  name: string;
  duration: number;
  imageId: string;
};

export type ExerciseConfig = {
  restDuration: number;
  exercises: Exercise[];
};

export const config: ExerciseConfig = exerciseData;
