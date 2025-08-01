type ExerciseResult = {
  periodLength: number;
  trainingDays: number;
  target: number;
  average: number;
  success: boolean;
  rating: 1 | 2 | 3;
  ratingDescription: string;
};

export function calculateExercises(dailyHours: number[], target: number): ExerciseResult {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.filter(h => h > 0).length;
  const totalHours = dailyHours.reduce((sum, h) => sum + h, 0);
  const average = totalHours / periodLength;
  const success = average >= target;

  let rating: 1 | 2 | 3;
  let ratingDescription: string;

  if (average >= target) {
    rating = 3;
    ratingDescription = '¡Excelente! Cumpliste tu meta de ejercicios.';
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = 'Casi llegas  Sigue esforzandote.';
  } else {
    rating = 1;
    ratingDescription = 'Debes ejercitarte con mas regularidad.';
  }

  return {
    periodLength,
    trainingDays,
    target,
    average,
    success,
    rating,
    ratingDescription
  };
}

