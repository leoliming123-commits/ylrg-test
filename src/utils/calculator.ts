import { Answer, TestResult, AttachmentType } from '../types';
import { questions } from '../data/questions';

export function calculateResults(answers: Answer[]): TestResult {
  const anxietyAnswers = answers.filter(a => {
    const q = questions.find(q => q.id === a.questionId);
    return q?.dimension === 'anxiety';
  });

  const avoidanceAnswers = answers.filter(a => {
    const q = questions.find(q => q.id === a.questionId);
    return q?.dimension === 'avoidance';
  });

  const anxietyScore = anxietyAnswers.reduce((sum, a) => sum + a.value, 0) / anxietyAnswers.length;
  const avoidanceScore = avoidanceAnswers.reduce((sum, a) => sum + a.value, 0) / avoidanceAnswers.length;

  const type = determineAttachmentType(anxietyScore, avoidanceScore);

  return {
    anxietyScore: Math.round(anxietyScore * 100) / 100,
    avoidanceScore: Math.round(avoidanceScore * 100) / 100,
    type,
  };
}

function determineAttachmentType(anxiety: number, avoidance: number): AttachmentType {
  const anxietyThreshold = 4;
  const avoidanceThreshold = 4;

  if (anxiety < anxietyThreshold && avoidance < avoidanceThreshold) {
    return 'secure';
  } else if (anxiety >= anxietyThreshold && avoidance < avoidanceThreshold) {
    return 'anxious';
  } else if (anxiety < anxietyThreshold && avoidance >= avoidanceThreshold) {
    return 'avoidant';
  } else {
    return 'fearful';
  }
}
