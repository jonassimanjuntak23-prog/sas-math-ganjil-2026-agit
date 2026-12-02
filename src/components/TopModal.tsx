import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface SubmitModalProps {
  isOpen: boolean;
  answeredCount: number;
  unansweredCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export const SubmitConfirmModal: React.FC<SubmitModalProps> = ({
  isOpen,
  answeredCount,
  unansweredCount,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-6 sm:pt-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-modal-title"
      onClick={(e) => {
        // Clicking outside must NEVER submit the examination
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-teal-200 bg-white p-5 sm:p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1">
            <h2 id="submit-modal-title" className="font-display text-lg font-bold text-slate-900">
              Confirm Examination Submission
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Once submitted, all 40 answers will be locked, your final score out of 100 will be
              calculated, and full step-by-step discussions will be unlocked.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-lg border border-slate-200 bg-[#f6fefe] p-3.5 tabular-nums">
          <div>
            <div className="text-xs font-medium text-slate-500">Answered Questions</div>
            <div className="mt-0.5 text-xl font-bold text-teal-800">{answeredCount} / 40</div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-500">Unanswered Questions</div>
            <div
              className={`mt-0.5 text-xl font-bold ${
                unansweredCount > 0 ? 'text-amber-700' : 'text-slate-700'
              }`}
            >
              {unansweredCount} / 40
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[42px] cursor-pointer"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[42px] cursor-pointer"
          >
            CONFIRM SUBMISSION
          </button>
        </div>
      </div>
    </div>
  );
};

interface ResetModalProps {
  isOpen: boolean;
  studentName: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetConfirmModal: React.FC<ResetModalProps> = ({
  isOpen,
  studentName,
  onCancel,
  onConfirm,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-6 sm:pt-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onCancel();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-xl border border-red-200 bg-white p-5 sm:p-6 shadow-xl">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1">
            <h2 id="reset-modal-title" className="font-display text-lg font-bold text-slate-900">
              Reset Examination Progress?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              This will permanently erase all saved answers and examination progress for{' '}
              <span className="font-semibold text-slate-900">{studentName}</span> on this browser
              and return to the login screen.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[42px] cursor-pointer"
          >
            CANCEL
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 min-h-[42px] cursor-pointer"
          >
            CONFIRM RESET
          </button>
        </div>
      </div>
    </div>
  );
};
