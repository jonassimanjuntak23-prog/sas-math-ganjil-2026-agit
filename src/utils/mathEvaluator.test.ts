import test from 'node:test';
import assert from 'node:assert/strict';
import { ASSESSMENT_QUESTIONS, TOTAL_MAX_POINTS, TOTAL_QUESTIONS } from '../data/questions';
import {
  evaluateEssayAnswer,
  evaluateExam,
  evaluateShortAnswer,
  parseNumericExpression,
} from './mathEvaluator';
import { DEFAULT_EXAM_STATE } from './storage';

test('blueprint structure: exactly 40 questions totaling 100 points and covering all 32 indicators', () => {
  assert.equal(TOTAL_QUESTIONS, 40);
  assert.equal(TOTAL_MAX_POINTS, 100);

  const mcqs = ASSESSMENT_QUESTIONS.filter((q) => q.type === 'mcq');
  const shorts = ASSESSMENT_QUESTIONS.filter((q) => q.type === 'short');
  const essays = ASSESSMENT_QUESTIONS.filter((q) => q.type === 'essay');

  assert.equal(mcqs.length, 20);
  assert.equal(shorts.length, 15);
  assert.equal(essays.length, 5);

  assert.equal(mcqs[0].id, 1);
  assert.equal(mcqs[19].id, 20);
  assert.equal(shorts[0].id, 21);
  assert.equal(shorts[14].id, 35);
  assert.equal(essays[0].id, 36);
  assert.equal(essays[4].id, 40);

  const coveredIndicators = new Set(
    ASSESSMENT_QUESTIONS.map((q) => q.indicatorNumber).filter((n): n is number => n !== null)
  );
  for (let i = 1; i <= 32; i++) {
    assert.equal(coveredIndicators.has(i), true, `Missing indicator ${i}`);
  }
});

test('numeric expression parser supports integers, decimals, fractions, mixed numbers, and units', () => {
  assert.equal(parseNumericExpression('37.68'), 37.68);
  assert.equal(parseNumericExpression('37.68 cm'), 37.68);
  assert.equal(parseNumericExpression('1,540 cm³'), 1540);
  assert.equal(parseNumericExpression('231/4'), 57.75);
  assert.equal(parseNumericExpression('57 3/4 cm^2'), 57.75);
  assert.equal(parseNumericExpression('-4.5'), -4.5);
  assert.equal(parseNumericExpression(''), null);
});

test('short answer evaluator accepts equivalent decimals, fractions, and units', () => {
  const q22 = ASSESSMENT_QUESTIONS.find((q) => q.id === 22)!;
  assert.equal(evaluateShortAnswer(q22, '57.75').status, 'correct');
  assert.equal(evaluateShortAnswer(q22, '231/4 cm²').status, 'correct');
  assert.equal(evaluateShortAnswer(q22, '57 3/4').status, 'correct');
  assert.equal(evaluateShortAnswer(q22, '77').status, 'incorrect');

  const q28 = ASSESSMENT_QUESTIONS.find((q) => q.id === 28)!;
  assert.equal(evaluateShortAnswer(q28, '1,540 cm³').earnedPoints, 2);
  assert.equal(evaluateShortAnswer(q28, '1540').earnedPoints, 2);
});

test('essay rubric evaluator awards full points for complete solution and partial for incomplete', () => {
  const q36 = ASSESSMENT_QUESTIONS.find((q) => q.id === 36)!;
  const modelText = q36.discussion.modelAnswer!;
  const fullEval = evaluateEssayAnswer(q36, modelText);
  assert.equal(fullEval.earnedPoints, 6);
  assert.equal(fullEval.status, 'correct');

  const emptyEval = evaluateEssayAnswer(q36, '');
  assert.equal(emptyEval.earnedPoints, 0);
  assert.equal(emptyEval.status, 'unanswered');
});

test('full exam scoring gives 100/100 when all questions are answered with verified solutions', () => {
  const mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'> = {};
  const shortAnswers: Record<number, string> = {};
  const essayAnswers: Record<number, string> = {};

  for (const q of ASSESSMENT_QUESTIONS) {
    if (q.type === 'mcq' && q.correctOption) {
      mcqAnswers[q.id] = q.correctOption;
    } else if (q.type === 'short' && q.shortValidation) {
      shortAnswers[q.id] = q.shortValidation.acceptedNumericValues![0].toString();
    } else if (q.type === 'essay' && q.discussion.modelAnswer) {
      essayAnswers[q.id] = q.discussion.modelAnswer;
    }
  }

  const summary = evaluateExam(ASSESSMENT_QUESTIONS, {
    ...DEFAULT_EXAM_STATE,
    mcqAnswers,
    shortAnswers,
    essayAnswers,
    isSubmitted: true,
  });

  assert.equal(summary.answeredCount, 40);
  assert.equal(summary.mcqEarned, 40);
  assert.equal(summary.shortEarned, 30);
  assert.equal(summary.essayEarned, 30);
  assert.equal(summary.totalEarned, 100);
});

test('all 40 questions and discussions contain zero unescaped LaTeX control characters', () => {
  const controlRegex = /[\x07\x08\x0b\x0c\r]/;
  for (const q of ASSESSMENT_QUESTIONS) {
    const texts = [
      q.prompt,
      ...(q.options?.map((o) => o.text) ?? []),
      q.discussion.correctAnswer,
      q.discussion.theoreticalFoundation,
      q.discussion.keyConceptReminder,
      ...q.discussion.formulaHighlights,
      ...q.discussion.systematicSolution,
      q.discussion.finalConclusion,
    ];
    for (const t of texts) {
      assert.equal(controlRegex.test(t), false, `Unescaped control char in Q${q.id}: ${t}`);
      const mathBlocks = t.match(/\$[^$]+\$/g) ?? [];
      for (const block of mathBlocks) {
        assert.equal(/[^\\]approx/.test(block), false, `Unescaped approx in Q${q.id}: ${block}`);
      }
    }
  }
});
