import React from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Lock,
  BookOpenCheck,
} from 'lucide-react';
import {
  AssessmentQuestion,
  QuestionEvaluation,
} from '../types/assessment';
import { MathText } from './MathText';
import { MathDiagram } from './MathDiagram';
import { NarrationControls } from './NarrationControls';

interface QuestionCardProps {
  question: AssessmentQuestion;
  mcqValue?: 'A' | 'B' | 'C' | 'D';
  shortValue: string;
  essayValue: string;
  isSubmitted: boolean;
  evaluation?: QuestionEvaluation;
  discussionOpen: boolean;
  onSelectMcq: (option: 'A' | 'B' | 'C' | 'D') => void;
  onChangeShort: (value: string) => void;
  onChangeEssay: (value: string) => void;
  onToggleDiscussion: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mcqValue,
  shortValue,
  essayValue,
  isSubmitted,
  evaluation,
  discussionOpen,
  onSelectMcq,
  onChangeShort,
  onChangeEssay,
  onToggleDiscussion,
}) => {
  const questionTypeLabel =
    question.type === 'mcq'
      ? 'Part I · Multiple Choice'
      : question.type === 'short'
      ? 'Part II · Mathematical Short Answer'
      : 'Part III · Extended Mathematical Essay';

  return (
    <article className="bg-white rounded-xl border border-teal-200/80 shadow-sm p-5 sm:p-7 space-y-5">
      {/* Unboxed Clean Metadata Header */}
      <header className="border-b border-slate-200 pb-4 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-teal-800">{questionTypeLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{question.topic}</span>
            <span aria-hidden="true">·</span>
            <span>{question.difficulty}</span>
          </div>
          <span className="font-semibold text-slate-900 tabular-nums">
            {question.points} Points
          </span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
          Question {question.id}
        </h2>

        <div className="text-xs text-slate-500 space-y-0.5">
          <div>{question.indicatorLabel}</div>
          <div>
            <span className="font-medium text-slate-700">Learning Objective:</span>{' '}
            {question.learningObjective}
          </div>
        </div>
      </header>

      {/* Mr Jo Question Narration Bar */}
      <NarrationControls
        narrationId={`q-${question.id}`}
        buttonLabel="LISTEN TO QUESTION"
        textToSpeak={question.narrationPrompt}
        variant="question"
      />

      {/* Stimulus Context + Mathematical Problem Prompt */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Context: {question.stimulusContext}
        </div>
        <div className="text-base sm:text-[17px] leading-relaxed text-slate-900 whitespace-pre-line">
          <MathText text={question.prompt} />
        </div>
      </div>

      {/* Geometric Visual Stimulus */}
      {question.diagram && <MathDiagram diagram={question.diagram} />}

      {/* Interactive Response Area */}
      <section aria-label={`Response input for Question ${question.id}`} className="pt-1">
        {question.type === 'mcq' && question.options && (
          <div className="space-y-2.5" role="radiogroup" aria-label={`Options for Question ${question.id}`}>
            {question.options.map((opt) => {
              const isSelected = mcqValue === opt.label;
              const isCorrectOption = isSubmitted && question.correctOption === opt.label;
              const isWrongSelection =
                isSubmitted && isSelected && question.correctOption !== opt.label;

              let cardStyle =
                'border-slate-300 bg-white hover:border-teal-500 hover:bg-[#f4fbfa] text-slate-900';
              if (isSelected && !isSubmitted) {
                cardStyle = 'border-teal-700 bg-[#e6faf7] text-slate-900 ring-1 ring-teal-700';
              } else if (isSubmitted && isCorrectOption) {
                cardStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950';
              } else if (isSubmitted && isWrongSelection) {
                cardStyle = 'border-red-500 bg-red-50 text-red-950';
              } else if (isSubmitted) {
                cardStyle = 'border-slate-200 bg-slate-50/70 text-slate-600';
              }

              return (
                <button
                  key={opt.label}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isSubmitted}
                  onClick={() => onSelectMcq(opt.label)}
                  className={`w-full text-left rounded-lg border px-4 py-3 flex items-center justify-between gap-3 transition-colors min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    isSubmitted ? 'cursor-default' : 'cursor-pointer'
                  } ${cardStyle}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-md border text-xs font-bold inline-flex items-center justify-center shrink-0 ${
                        isSelected && !isSubmitted
                          ? 'bg-teal-700 text-white border-teal-700'
                          : isSubmitted && isCorrectOption
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : isSubmitted && isWrongSelection
                          ? 'bg-red-700 text-white border-red-700'
                          : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-base font-medium">
                      <MathText text={opt.text} />
                    </span>
                  </div>

                  {isSubmitted && isCorrectOption && (
                    <span className="text-xs font-semibold text-emerald-800 shrink-0">
                      Correct Option
                    </span>
                  )}
                  {isSubmitted && isWrongSelection && (
                    <span className="text-xs font-semibold text-red-800 shrink-0">
                      Your Selection
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {question.type === 'short' && question.shortValidation && (
          <div className="space-y-2">
            <label
              htmlFor={`short-answer-${question.id}`}
              className="block text-sm font-semibold text-slate-800"
            >
              Your Mathematical Answer
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`short-answer-${question.id}`}
                type="text"
                disabled={isSubmitted}
                value={shortValue}
                onChange={(e) => onChangeShort(e.target.value)}
                placeholder="Enter numerical value or fraction..."
                className="flex-1 min-w-[220px] rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-base font-mono-tabular text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:bg-slate-50 disabled:text-slate-700"
              />
              {question.shortValidation.unitDisplay && (
                <span className="text-sm font-semibold text-slate-600">
                  Unit: {question.shortValidation.unitDisplay}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500">{question.shortValidation.formatHint}</p>
          </div>
        )}

        {question.type === 'essay' && (
          <div className="space-y-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50/80 p-3.5 text-xs text-slate-700 space-y-1">
              <div className="font-semibold text-slate-900">
                Analytic Essay Requirements (6 Points Total):
              </div>
              <div>
                State the mathematical concept/theorem (1 pt) · Select formulas (1 pt) · Show
                systematic step-by-step working (2 pts) · Verify calculation accuracy (1 pt) · Write
                a clear final conclusion with units (1 pt).
              </div>
            </div>

            <label
              htmlFor={`essay-answer-${question.id}`}
              className="block text-sm font-semibold text-slate-800"
            >
              Detailed Mathematical Working & Explanation
            </label>
            <textarea
              id={`essay-answer-${question.id}`}
              rows={8}
              disabled={isSubmitted}
              value={essayValue}
              onChange={(e) => onChangeEssay(e.target.value)}
              placeholder="Write your complete mathematical reasoning, formulas, substitutions, calculations, and final conclusion with units..."
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm sm:text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 disabled:bg-slate-50 disabled:text-slate-700"
            />
          </div>
        )}
      </section>

      {/* Post-Submission Evaluation Banner + SHOW DISCUSSION Toggle */}
      {isSubmitted && evaluation && (
        <section className="pt-2 space-y-4 border-t border-slate-200">
          <div
            className={`rounded-lg border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 ${
              evaluation.status === 'correct'
                ? 'border-emerald-200 bg-emerald-50/80 text-emerald-950'
                : evaluation.status === 'partial'
                ? 'border-amber-200 bg-amber-50/80 text-amber-950'
                : 'border-red-200 bg-red-50/80 text-red-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {evaluation.status === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : evaluation.status === 'partial' ? (
                <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <div className="text-sm font-bold flex items-center gap-2">
                  <span>
                    Score: {evaluation.earnedPoints} / {evaluation.maxPoints} pts
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium opacity-80">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Locked
                  </span>
                </div>
                <p className="text-xs sm:text-sm mt-0.5">{evaluation.feedback}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleDiscussion}
              aria-expanded={discussionOpen}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[40px] cursor-pointer shrink-0 whitespace-nowrap"
            >
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              <span>{discussionOpen ? 'HIDE DISCUSSION' : 'SHOW DISCUSSION'}</span>
              {discussionOpen ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Collapsible Question-by-Question Discussion Directly Below Question */}
          {discussionOpen && (
            <div className="rounded-xl border border-teal-200 bg-[#f7fefe] p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-teal-200/80 pb-3">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Question {question.id} — Mathematical Discussion & Solution
                </h3>
              </div>

              <NarrationControls
                narrationId={`disc-${question.id}`}
                buttonLabel="LISTEN TO EXPLANATION"
                textToSpeak={question.discussion.narrationScript}
                variant="discussion"
              />

              {/* A. Correct Answer */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  A. Correct Answer
                </h4>
                <div className="text-base font-bold text-slate-900">
                  <MathText text={question.discussion.correctAnswer} />
                </div>
                {question.type === 'short' && question.shortValidation && (
                  <p className="text-xs text-slate-600">
                    Accepted equivalent formats: {question.shortValidation.expectedDisplay}
                    {question.shortValidation.acceptedExpressions?.length
                      ? ` (e.g., ${question.shortValidation.acceptedExpressions.join(', ')})`
                      : ''}
                  </p>
                )}
              </div>

              {/* B. Theoretical Foundation */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  B. Theoretical Foundation
                </h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  <MathText text={question.discussion.theoreticalFoundation} />
                </p>
              </div>

              {/* C. Key Concept Reminder */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  C. Key Concept Reminder
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  <MathText text={question.discussion.keyConceptReminder} />
                </p>
              </div>

              {/* D. Formula Highlights Card */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  D. Formula Highlights
                </h4>
                <div className="rounded-lg border border-teal-300/80 bg-white px-4 py-3 space-y-2">
                  {question.discussion.formulaHighlights.map((formula, idx) => (
                    <div key={idx} className="text-sm sm:text-base text-slate-900 overflow-x-auto">
                      <MathText text={`$$${formula}$$`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* E. Systematic Solution */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  E. Systematic Solution
                </h4>
                <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                  {question.discussion.systematicSolution.map((step, idx) => (
                    <li key={idx}>
                      <MathText text={step} />
                    </li>
                  ))}
                </ol>
              </div>

              {/* F. Final Conclusion */}
              <div className="space-y-1 pt-1 border-t border-teal-200/70">
                <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                  F. Final Conclusion
                </h4>
                <p className="text-sm sm:text-base font-semibold text-slate-900">
                  <MathText text={question.discussion.finalConclusion} />
                </p>
              </div>

              {/* Extended Essay Model Answer & Analytic Rubric */}
              {question.type === 'essay' && question.discussion.modelAnswer && (
                <div className="pt-3 border-t border-teal-200/70 space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                      Model Essay Response
                    </h4>
                    <p className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-800 leading-relaxed">
                      {question.discussion.modelAnswer}
                    </p>
                  </div>

                  {question.discussion.rubricBreakdown && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800">
                        Analytic Scoring Rubric (6 Points)
                      </h4>
                      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                        <table className="w-full text-left border-collapse text-xs sm:text-sm">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                              <th className="py-2 px-3">Criterion</th>
                              <th className="py-2 px-3">Expectation</th>
                              <th className="py-2 px-3 text-right">Earned</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 tabular-nums">
                            {question.discussion.rubricBreakdown.map((item, idx) => {
                              const scored = evaluation.rubricScores?.[idx];
                              return (
                                <tr key={idx}>
                                  <td className="py-2 px-3 font-semibold text-slate-900">
                                    {item.criterion}
                                  </td>
                                  <td className="py-2 px-3 text-slate-600">{item.expectation}</td>
                                  <td className="py-2 px-3 text-right font-bold text-teal-800 whitespace-nowrap">
                                    {scored ? `${scored.earned} / ${item.points}` : `${item.points} pts`}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </article>
  );
};
