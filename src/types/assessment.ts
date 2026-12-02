export type QuestionType = 'mcq' | 'short' | 'essay';

export type TopicDomain =
  | 'Pythagorean Theorem'
  | 'Circle, Area and Circumference'
  | 'Volume and Surface Area'
  | 'Mixed Analysis and Problem Solving';

export type DifficultyLevel = 'Standard' | 'Proficient' | 'Advanced';

export type DiagramKind =
  | 'rect-garden-diagonal'
  | 'ladder-wall'
  | 'screen-diagonal'
  | 'rect-field-diagonal'
  | 'square-diagonal-var'
  | 'square-diagonal-num'
  | 'circle-table-diameter'
  | 'circle-garden-circumference'
  | 'semicircle-diameter'
  | 'quarter-circle-radius'
  | 'two-pizzas-scale'
  | 'annular-pond-path'
  | 'cube-tank-litres'
  | 'pool-percent-filled'
  | 'cylinder-basic'
  | 'cone-cylinder-pair'
  | 'cube-volume-sa'
  | 'two-cubes-scale'
  | 'cone-double-radius'
  | 'inscribed-square-circle'
  | 'three-circles-rect'
  | 'semicircle-cutout'
  | 'cylinder-reverse-height'
  | 'cone-basic'
  | 'sphere-diameter'
  | 'rect-prism'
  | 'triangular-prism'
  | 'cylinder-half-filled'
  | 'rect-prism-reverse'
  | 'cone-reverse-height'
  | 'cylinder-vs-cone'
  | 'sphere-reverse'
  | 'ladder-slide'
  | 'water-transfer'
  | 'quarter-circle-perimeter'
  | 'triangle-converse-8-15-17'
  | 'semicircle-two-inner'
  | 'pool-pump-rate'
  | 'cylinder-hemisphere'
  | 'two-cans-comparison';

export interface DiagramSpec {
  kind: DiagramKind;
  caption: string;
}

export interface McqOption {
  label: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface ShortAnswerValidation {
  expectedDisplay: string;
  acceptedNumericValues?: number[];
  tolerance?: number;
  acceptedExpressions?: string[];
  acceptedUnits?: string[];
  unitDisplay?: string;
  formatHint: string;
}

export interface RubricCriterion {
  id: string;
  title: string;
  maxPoints: number;
  description: string;
  requiredSignals: string[][];
}

export interface DiscussionContent {
  correctAnswer: string;
  theoreticalFoundation: string;
  keyConceptReminder: string;
  formulaHighlights: string[];
  systematicSolution: string[];
  finalConclusion: string;
  modelAnswer?: string;
  rubricBreakdown?: {
    criterion: string;
    points: number;
    expectation: string;
  }[];
  narrationScript: string;
}

export interface AssessmentQuestion {
  id: number;
  type: QuestionType;
  points: number;
  topic: TopicDomain;
  indicatorNumber: number | null;
  indicatorLabel: string;
  learningObjective: string;
  difficulty: DifficultyLevel;
  stimulusContext: string;
  prompt: string;
  narrationPrompt: string;
  diagram?: DiagramSpec;
  options?: McqOption[];
  correctOption?: 'A' | 'B' | 'C' | 'D';
  shortValidation?: ShortAnswerValidation;
  essayRubric?: RubricCriterion[];
  discussion: DiscussionContent;
}

export interface StudentProfile {
  fullName: string;
  className: string;
}

export interface ExamProgressState {
  student: StudentProfile | null;
  currentQuestionIndex: number;
  mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>;
  shortAnswers: Record<number, string>;
  essayAnswers: Record<number, string>;
  visitedQuestions: number[];
  startedAt: string | null;
  submittedAt: string | null;
  isSubmitted: boolean;
}

export interface QuestionEvaluation {
  questionId: number;
  type: QuestionType;
  earnedPoints: number;
  maxPoints: number;
  status: 'correct' | 'partial' | 'incorrect' | 'unanswered';
  feedback: string;
  rubricScores?: {
    title: string;
    earned: number;
    max: number;
  }[];
}

export interface ExamEvaluationSummary {
  totalEarned: number;
  totalMax: number;
  mcqEarned: number;
  mcqMax: number;
  mcqCorrectCount: number;
  shortEarned: number;
  shortMax: number;
  shortCorrectCount: number;
  essayEarned: number;
  essayMax: number;
  answeredCount: number;
  evaluations: Record<number, QuestionEvaluation>;
}
