import React from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import { ExamEvaluationSummary, StudentProfile } from '../types/assessment';

interface ResultsDashboardProps {
  student: StudentProfile;
  summary: ExamEvaluationSummary;
  submittedAt: string | null;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  student,
  summary,
  submittedAt,
}) => {
  const formattedTime = submittedAt
    ? new Date(submittedAt).toLocaleString('en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : 'Recorded';

  return (
    <section
      aria-label="Final Examination Results"
      className="bg-white rounded-xl border border-teal-200/90 p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-800">
            <CheckCircle2 className="w-4 h-4 text-teal-700" aria-hidden="true" />
            <span>Examination Submitted · Answers Locked</span>
          </div>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
            Final Result Summary — {student.fullName}
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Class {student.className} · Submitted {formattedTime} · {summary.answeredCount} of 40
            questions completed
          </p>
        </div>

        <div className="rounded-xl border border-teal-200 bg-[#f0fdfa] px-5 py-3 text-left sm:text-right shrink-0 tabular-nums">
          <div className="text-xs font-semibold text-teal-800 flex items-center sm:justify-end gap-1.5">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>TOTAL SCORE</span>
          </div>
          <div className="text-3xl font-bold text-slate-900 mt-0.5">
            {summary.totalEarned} <span className="text-base font-medium text-slate-500">/ {summary.totalMax}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="text-xs font-medium text-slate-500">Part I · Multiple Choice (Q1–Q20)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">
            {summary.mcqEarned} / {summary.mcqMax} pts
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            {summary.mcqCorrectCount} of 20 correct
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="text-xs font-medium text-slate-500">Part II · Short Answer (Q21–Q35)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">
            {summary.shortEarned} / {summary.shortMax} pts
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            {summary.shortCorrectCount} of 15 exact/equivalent matches
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="text-xs font-medium text-slate-500">Part III · Extended Essay (Q36–Q40)</div>
          <div className="mt-1 text-lg font-bold text-slate-900">
            {summary.essayEarned} / {summary.essayMax} pts
          </div>
          <div className="mt-0.5 text-xs text-slate-600">
            Evaluated on 5-criterion analytic rubric
          </div>
        </div>
      </div>

      <p className="mt-4 text-xs sm:text-sm text-slate-600">
        Use the question navigator in the top control panel to jump to any question and click{' '}
        <span className="font-semibold text-teal-800">SHOW DISCUSSION</span> below the question to
        review the verified answer, theoretical foundation, formula highlights, and step-by-step
        solution.
      </p>
    </section>
  );
};
