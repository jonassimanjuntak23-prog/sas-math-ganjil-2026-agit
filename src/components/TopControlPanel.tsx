import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Send,
  RotateCcw,
  LayoutGrid,
  ChevronUp,
} from 'lucide-react';
import {
  AssessmentQuestion,
  ExamEvaluationSummary,
  ExamProgressState,
  StudentProfile,
} from '../types/assessment';
import { isQuestionAnswered } from '../utils/mathEvaluator';

interface TopControlPanelProps {
  student: StudentProfile;
  questions: AssessmentQuestion[];
  examState: ExamProgressState;
  evaluationSummary: ExamEvaluationSummary | null;
  onSelectQuestion: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenSubmitModal: () => void;
  onOpenResetModal: () => void;
}

export const TopControlPanel: React.FC<TopControlPanelProps> = ({
  student,
  questions,
  examState,
  evaluationSummary,
  onSelectQuestion,
  onPrev,
  onNext,
  onOpenSubmitModal,
  onOpenResetModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentIdx = examState.currentQuestionIndex;
  const total = questions.length;
  const answeredCount = questions.reduce(
    (acc, q) => acc + (isQuestionAnswered(q, examState) ? 1 : 0),
    0
  );
  const unansweredCount = total - answeredCount;
  const progressPercent = Math.round((answeredCount / total) * 100);

  const renderQuestionGrid = (compactMobile: boolean) => (
    <nav aria-label="Question Number Navigation">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs text-slate-600">
        <span className="font-semibold text-slate-800">
          Question Navigator (1–20 MCQ · 21–35 Short Answer · 36–40 Extended Essay)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-teal-700 inline-block" aria-hidden="true" />
            <span>Current</span>
          </span>
          {!examState.isSubmitted ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-teal-100 border border-teal-400 inline-block" aria-hidden="true" />
                <span>Answered</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-white border border-slate-300 inline-block" aria-hidden="true" />
                <span>Unanswered</span>
              </span>
            </>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-emerald-100 border border-emerald-500 inline-block" aria-hidden="true" />
                <span>Correct</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-100 border border-amber-500 inline-block" aria-hidden="true" />
                <span>Partial</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-400 inline-block" aria-hidden="true" />
                <span>Incorrect / Blank</span>
              </span>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-10 sm:grid-cols-10 md:grid-cols-20 gap-1.5 tabular-nums">
        {questions.map((q, idx) => {
          const isCurrent = idx === currentIdx;
          const answered = isQuestionAnswered(q, examState);
          const evalItem = evaluationSummary?.evaluations[q.id];

          let stateClass =
            'bg-white text-slate-700 border-slate-300 hover:border-teal-500 hover:bg-teal-50';
          let stateLabel = 'Unanswered';

          if (examState.isSubmitted && evalItem) {
            if (evalItem.status === 'correct') {
              stateClass = 'bg-emerald-50 text-emerald-900 border-emerald-500 hover:bg-emerald-100';
              stateLabel = 'Correct';
            } else if (evalItem.status === 'partial') {
              stateClass = 'bg-amber-50 text-amber-900 border-amber-500 hover:bg-amber-100';
              stateLabel = 'Partial credit';
            } else {
              stateClass = 'bg-red-50 text-red-900 border-red-300 hover:bg-red-100';
              stateLabel = evalItem.status === 'unanswered' ? 'Unanswered' : 'Incorrect';
            }
          } else if (answered) {
            stateClass = 'bg-teal-100 text-teal-900 border-teal-500 hover:bg-teal-200/80';
            stateLabel = 'Answered';
          }

          if (isCurrent) {
            stateClass =
              'bg-teal-700 text-white border-teal-800 ring-2 ring-teal-500/30 font-bold';
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                onSelectQuestion(idx);
                if (compactMobile) setMobileMenuOpen(false);
              }}
              aria-label={`Question ${q.id}, ${stateLabel}${isCurrent ? ', Current' : ''}`}
              aria-current={isCurrent ? 'step' : undefined}
              className={`h-8 sm:h-8 rounded-md border text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${stateClass}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>
    </nav>
  );

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-teal-200/80 shadow-xs">
      {/* Compact Mobile Top Bar (<= 15% of mobile viewport height) */}
      <div className="md:hidden px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 truncate">
              {student.fullName} · {student.className}
            </div>
            <div className="text-[11px] text-slate-600 tabular-nums">
              Q{currentIdx + 1}/40 · {answeredCount}/40 answered ({progressPercent}%)
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIdx === 0}
              aria-label="Previous Question"
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onNext}
              disabled={currentIdx === total - 1}
              aria-label="Next Question"
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle Question Navigator and Exam Controls"
              className="h-9 px-2.5 inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 cursor-pointer whitespace-nowrap"
            >
              {mobileMenuOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Thin progress track */}
        <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-teal-600 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Expandable Mobile Controls Panel (still strictly at the top) */}
        {mobileMenuOpen && (
          <div className="mt-2.5 pt-2.5 border-t border-slate-200 space-y-3 max-h-[70vh] overflow-y-auto pb-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>Subject: Advanced Mathematics Grade 9 Pro</span>
              <span className="font-semibold text-teal-800">
                Status: {examState.isSubmitted ? 'Submitted' : 'In Progress'}
              </span>
            </div>

            {renderQuestionGrid(true)}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {!examState.isSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSubmitModal();
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 min-h-[40px] cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Submit Examination</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResetModal();
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 min-h-[40px] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Progress</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop & Tablet Top Control Panel */}
      <div className="hidden md:block max-w-6xl mx-auto px-6 py-3.5 space-y-3">
        {/* Row 1: Student Dashboard Metadata + Primary Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
              <h1 className="font-display text-base font-bold text-slate-900 whitespace-nowrap">
                Advanced Mathematics — Grade 9 Pro
              </h1>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-sm font-semibold text-teal-800">
                {student.fullName} ({student.className})
              </span>
            </div>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 text-xs text-slate-600 tabular-nums">
              <span>
                Status:{' '}
                <strong className={examState.isSubmitted ? 'text-teal-800' : 'text-slate-900'}>
                  {examState.isSubmitted ? 'Submitted (Locked)' : 'In Progress'}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>Current: Question {currentIdx + 1} of 40</span>
              <span aria-hidden="true">·</span>
              <span>Answered: {answeredCount} / 40</span>
              <span aria-hidden="true">·</span>
              <span>Unanswered: {unansweredCount}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-teal-800">{progressPercent}% Complete</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[38px] cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Previous Question</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={currentIdx === total - 1}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[38px] cursor-pointer whitespace-nowrap"
            >
              <span>Next Question</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>

            {!examState.isSubmitted && (
              <button
                type="button"
                onClick={onOpenSubmitModal}
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[38px] cursor-pointer whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Submit Examination</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenResetModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 min-h-[38px] cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="h-2 w-full rounded-full bg-slate-100 overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Examination completion progress"
        >
          <div
            className="h-full bg-teal-600 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question 1–40 Navigation Grid */}
        {renderQuestionGrid(false)}
      </div>
    </header>
  );
};
