import { AssessmentQuestion } from '../types/assessment';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];

export const TOTAL_QUESTIONS = ASSESSMENT_QUESTIONS.length;
export const TOTAL_MAX_POINTS = ASSESSMENT_QUESTIONS.reduce((sum, q) => sum + q.points, 0);
