import { ExamProgressState } from '../types/assessment';

const STORAGE_KEY = 'grade9_adv_math_pro_exam_v1';

export const DEFAULT_EXAM_STATE: ExamProgressState = {
  student: null,
  currentQuestionIndex: 0,
  mcqAnswers: {},
  shortAnswers: {},
  essayAnswers: {},
  visitedQuestions: [1],
  startedAt: null,
  submittedAt: null,
  isSubmitted: false,
};

export function loadExamState(): ExamProgressState {
  if (typeof window === 'undefined') {
    return DEFAULT_EXAM_STATE;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_EXAM_STATE;
    }
    const parsed = JSON.parse(raw) as Partial<ExamProgressState>;
    return {
      student:
        parsed.student &&
        typeof parsed.student.fullName === 'string' &&
        typeof parsed.student.className === 'string'
          ? parsed.student
          : null,
      currentQuestionIndex:
        typeof parsed.currentQuestionIndex === 'number' &&
        parsed.currentQuestionIndex >= 0 &&
        parsed.currentQuestionIndex < 40
          ? parsed.currentQuestionIndex
          : 0,
      mcqAnswers: parsed.mcqAnswers && typeof parsed.mcqAnswers === 'object' ? parsed.mcqAnswers : {},
      shortAnswers:
        parsed.shortAnswers && typeof parsed.shortAnswers === 'object' ? parsed.shortAnswers : {},
      essayAnswers:
        parsed.essayAnswers && typeof parsed.essayAnswers === 'object' ? parsed.essayAnswers : {},
      visitedQuestions: Array.isArray(parsed.visitedQuestions) ? parsed.visitedQuestions : [1],
      startedAt: typeof parsed.startedAt === 'string' ? parsed.startedAt : null,
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
      isSubmitted: Boolean(parsed.isSubmitted),
    };
  } catch {
    return DEFAULT_EXAM_STATE;
  }
}

export function saveExamState(state: ExamProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearExamState(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors gracefully
  }
}
