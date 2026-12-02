import {
  AssessmentQuestion,
  ExamEvaluationSummary,
  ExamProgressState,
  QuestionEvaluation,
} from '../types/assessment';

const UNIT_PATTERN =
  /\s*(cubic\s+centimetres|cubic\s+centimeters|square\s+centimetres|square\s+centimeters|cubic\s+metres|cubic\s+meters|square\s+metres|square\s+meters|centimetres|centimeters|metres|meters|litres|liters|minutes|min|times|cm\^3|cm3|cm³|cm\^2|cm2|cm²|m\^3|m3|m³|m\^2|m2|m²|cm|m|l)\s*$/i;

export function stripTrailingUnits(raw: string): string {
  let cleaned = raw.trim();
  // Remove optional trailing period or plural marker
  cleaned = cleaned.replace(/\.+$/, '').trim();
  for (let i = 0; i < 2; i++) {
    const next = cleaned.replace(UNIT_PATTERN, '').trim();
    if (next === cleaned) break;
    cleaned = next;
  }
  return cleaned;
}

export function normalizeMathText(raw: string): string {
  return raw
    .trim()
    .replace(/,/g, '') // Remove thousands separators like 1,540 -> 1540
    .replace(/\u2212/g, '-') // Unicode minus
    .replace(/\u00d7/g, '*')
    .replace(/\u00f7/g, '/')
    .replace(/\u00b2/g, '^2')
    .replace(/\u00b3/g, '^3')
    .replace(/\s+/g, '');
}

export function parseNumericExpression(raw: string): number | null {
  const withoutUnits = stripTrailingUnits(raw);
  if (!withoutUnits) return null;

  // Handle mixed number like "718 2/3" or "-2 1/4" before stripping spaces
  const mixedMatch = withoutUnits.match(/^([+-]?\d+)\s+(\d+)\s*\/\s*(\d+)$/);
  if (mixedMatch) {
    const whole = Number(mixedMatch[1]);
    const num = Number(mixedMatch[2]);
    const den = Number(mixedMatch[3]);
    if (den !== 0 && Number.isFinite(whole) && Number.isFinite(num) && Number.isFinite(den)) {
      const sign = whole < 0 ? -1 : 1;
      return whole + sign * (num / den);
    }
  }

  const compact = normalizeMathText(withoutUnits);
  if (!compact) return null;

  // Handle simple fraction a/b
  const fracMatch = compact.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (den !== 0 && Number.isFinite(num) && Number.isFinite(den)) {
      return num / den;
    }
  }

  // Handle plain decimal or integer
  if (/^[+-]?\d+(?:\.\d+)?$/.test(compact)) {
    const val = Number(compact);
    return Number.isFinite(val) ? val : null;
  }

  return null;
}

export function isQuestionAnswered(
  question: AssessmentQuestion,
  state: Pick<ExamProgressState, 'mcqAnswers' | 'shortAnswers' | 'essayAnswers'>
): boolean {
  if (question.type === 'mcq') {
    return Boolean(state.mcqAnswers[question.id]);
  }
  if (question.type === 'short') {
    const val = state.shortAnswers[question.id];
    return typeof val === 'string' && val.trim().length > 0;
  }
  const essay = state.essayAnswers[question.id];
  return typeof essay === 'string' && essay.trim().length > 0;
}

export function evaluateShortAnswer(
  question: AssessmentQuestion,
  rawResponse: string | undefined
): QuestionEvaluation {
  const response = (rawResponse ?? '').trim();
  if (!response) {
    return {
      questionId: question.id,
      type: 'short',
      earnedPoints: 0,
      maxPoints: question.points,
      status: 'unanswered',
      feedback: 'No answer was submitted for this question.',
    };
  }

  const validation = question.shortValidation;
  if (!validation) {
    return {
      questionId: question.id,
      type: 'short',
      earnedPoints: 0,
      maxPoints: question.points,
      status: 'incorrect',
      feedback: 'Validation configuration unavailable.',
    };
  }

  const compact = normalizeMathText(stripTrailingUnits(response)).toLowerCase();

  if (validation.acceptedExpressions?.length) {
    const matchedExpr = validation.acceptedExpressions.some(
      (expr) => normalizeMathText(expr).toLowerCase() === compact
    );
    if (matchedExpr) {
      return {
        questionId: question.id,
        type: 'short',
        earnedPoints: question.points,
        maxPoints: question.points,
        status: 'correct',
        feedback: `Correct. Equivalent mathematical expression accepted (${validation.expectedDisplay}).`,
      };
    }
  }

  const parsedValue = parseNumericExpression(response);
  if (parsedValue !== null && validation.acceptedNumericValues?.length) {
    const tol = validation.tolerance ?? 0.01;
    const isMatch = validation.acceptedNumericValues.some(
      (target) => Math.abs(parsedValue - target) <= tol
    );
    if (isMatch) {
      return {
        questionId: question.id,
        type: 'short',
        earnedPoints: question.points,
        maxPoints: question.points,
        status: 'correct',
        feedback: `Correct. Your answer matches the verified value ${validation.expectedDisplay}.`,
      };
    }
  }

  return {
    questionId: question.id,
    type: 'short',
    earnedPoints: 0,
    maxPoints: question.points,
    status: 'incorrect',
    feedback: `Incorrect. Expected ${validation.expectedDisplay}. Review the step-by-step discussion below.`,
  };
}

export function evaluateEssayAnswer(
  question: AssessmentQuestion,
  rawResponse: string | undefined
): QuestionEvaluation {
  const response = (rawResponse ?? '').trim();
  if (!response) {
    return {
      questionId: question.id,
      type: 'essay',
      earnedPoints: 0,
      maxPoints: question.points,
      status: 'unanswered',
      feedback: 'No extended mathematical explanation was submitted.',
      rubricScores: (question.essayRubric ?? []).map((c) => ({
        title: c.title,
        earned: 0,
        max: c.maxPoints,
      })),
    };
  }

  const normalized = response.toLowerCase().replace(/,/g, '');
  const criteria = question.essayRubric ?? [];
  const rubricScores: { title: string; earned: number; max: number }[] = [];
  let totalEarned = 0;

  for (const criterion of criteria) {
    const groups = criterion.requiredSignals;
    let matchedGroups = 0;

    for (const alternatives of groups) {
      const hit = alternatives.some((token) => normalized.includes(token.toLowerCase()));
      if (hit) {
        matchedGroups += 1;
      }
    }

    let earned = 0;
    if (groups.length === 0) {
      earned = response.length >= 40 ? criterion.maxPoints : 0;
    } else if (criterion.maxPoints === 1) {
      earned = matchedGroups >= 1 ? 1 : 0;
    } else if (criterion.maxPoints === 2) {
      if (matchedGroups >= Math.min(2, groups.length)) {
        earned = 2;
      } else if (matchedGroups >= 1) {
        earned = 1;
      }
    } else {
      const ratio = matchedGroups / groups.length;
      earned = Math.round(ratio * criterion.maxPoints);
    }

    totalEarned += earned;
    rubricScores.push({
      title: criterion.title,
      earned,
      max: criterion.maxPoints,
    });
  }

  const status =
    totalEarned === question.points
      ? 'correct'
      : totalEarned > 0
      ? 'partial'
      : 'incorrect';

  const feedback =
    status === 'correct'
      ? `Full rubric credit (${totalEarned}/${question.points} pts). All conceptual, procedural, and unit requirements were demonstrated.`
      : status === 'partial'
      ? `Partial rubric credit (${totalEarned}/${question.points} pts). Compare your working against the model solution and rubric criteria below.`
      : `0/${question.points} pts earned based on automated rubric signal matching. Compare your explanation with the model answer below.`;

  return {
    questionId: question.id,
    type: 'essay',
    earnedPoints: totalEarned,
    maxPoints: question.points,
    status,
    feedback,
    rubricScores,
  };
}

export function evaluateExam(
  questions: AssessmentQuestion[],
  state: ExamProgressState
): ExamEvaluationSummary {
  let totalEarned = 0;
  let totalMax = 0;
  let mcqEarned = 0;
  let mcqMax = 0;
  let mcqCorrectCount = 0;
  let shortEarned = 0;
  let shortMax = 0;
  let shortCorrectCount = 0;
  let essayEarned = 0;
  let essayMax = 0;
  let answeredCount = 0;

  const evaluations: Record<number, QuestionEvaluation> = {};

  for (const q of questions) {
    totalMax += q.points;
    if (isQuestionAnswered(q, state)) {
      answeredCount += 1;
    }

    if (q.type === 'mcq') {
      mcqMax += q.points;
      const selected = state.mcqAnswers[q.id];
      let evaluation: QuestionEvaluation;
      if (!selected) {
        evaluation = {
          questionId: q.id,
          type: 'mcq',
          earnedPoints: 0,
          maxPoints: q.points,
          status: 'unanswered',
          feedback: 'No option was selected.',
        };
      } else if (selected === q.correctOption) {
        mcqEarned += q.points;
        mcqCorrectCount += 1;
        evaluation = {
          questionId: q.id,
          type: 'mcq',
          earnedPoints: q.points,
          maxPoints: q.points,
          status: 'correct',
          feedback: `Correct. Option ${selected} is the verified answer.`,
        };
      } else {
        evaluation = {
          questionId: q.id,
          type: 'mcq',
          earnedPoints: 0,
          maxPoints: q.points,
          status: 'incorrect',
          feedback: `Incorrect. You selected Option ${selected}, whereas the correct answer is Option ${q.correctOption}.`,
        };
      }
      totalEarned += evaluation.earnedPoints;
      evaluations[q.id] = evaluation;
    } else if (q.type === 'short') {
      shortMax += q.points;
      const evaluation = evaluateShortAnswer(q, state.shortAnswers[q.id]);
      shortEarned += evaluation.earnedPoints;
      if (evaluation.status === 'correct') {
        shortCorrectCount += 1;
      }
      totalEarned += evaluation.earnedPoints;
      evaluations[q.id] = evaluation;
    } else {
      essayMax += q.points;
      const evaluation = evaluateEssayAnswer(q, state.essayAnswers[q.id]);
      essayEarned += evaluation.earnedPoints;
      totalEarned += evaluation.earnedPoints;
      evaluations[q.id] = evaluation;
    }
  }

  return {
    totalEarned,
    totalMax,
    mcqEarned,
    mcqMax,
    mcqCorrectCount,
    shortEarned,
    shortMax,
    shortCorrectCount,
    essayEarned,
    essayMax,
    answeredCount,
    evaluations,
  };
}
