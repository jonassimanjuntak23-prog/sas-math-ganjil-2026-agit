import React, { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { StudentProfile } from '../types/assessment';

interface LoginScreenProps {
  onStart: (profile: StudentProfile) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onStart }) => {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedClass = className.trim();

    if (!trimmedName || !trimmedClass) {
      setError('Please enter both your Full Name and Class before starting the examination.');
      return;
    }

    setError(null);
    onStart({
      fullName: trimmedName,
      className: trimmedClass,
    });
  };

  return (
    <div className="min-h-screen bg-[#f2fbfa] text-slate-900 flex flex-col">
      <header className="bg-white border-b border-teal-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900">
            Advanced Mathematics · Grade 9 Pro
          </span>
          <span className="text-xs sm:text-sm font-medium text-teal-800 whitespace-nowrap">
            Final Semester Summative Practice
          </span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Blueprint Summary */}
          <section className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mb-2">
                Academic Examination Portal
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight [text-wrap:balance]">
                Advanced Mathematics — Final Semester Summative Practice
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
                A rigorous 40-question Grade 9 summative assessment covering the Pythagorean Theorem,
                circle geometry, 3D surface area and volume, and multi-step analytical modeling,
                complete with geometric diagrams and English audio guidance by Mr Jo.
              </p>
            </div>

            <div className="bg-white rounded-xl border border-teal-200/80 p-5 sm:p-6">
              <div className="flex items-center gap-2.5 text-slate-900 font-display font-semibold text-base mb-4">
                <BookOpen className="w-5 h-5 text-teal-700 shrink-0" aria-hidden="true" />
                <span>Assessment Blueprint & Scoring Structure</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-2 pr-3">Section</th>
                      <th className="py-2 px-3">Questions</th>
                      <th className="py-2 px-3">Format</th>
                      <th className="py-2 pl-3 text-right">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    <tr>
                      <td className="py-2.5 pr-3 font-medium text-slate-900">Part I</td>
                      <td className="py-2.5 px-3 text-slate-600">Q1 – Q20</td>
                      <td className="py-2.5 px-3 text-slate-600">Multiple Choice (4 options)</td>
                      <td className="py-2.5 pl-3 text-right font-semibold text-teal-800">40 pts</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-medium text-slate-900">Part II</td>
                      <td className="py-2.5 px-3 text-slate-600">Q21 – Q35</td>
                      <td className="py-2.5 px-3 text-slate-600">Mathematical Short Answer</td>
                      <td className="py-2.5 pl-3 text-right font-semibold text-teal-800">30 pts</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-3 font-medium text-slate-900">Part III</td>
                      <td className="py-2.5 px-3 text-slate-600">Q36 – Q40</td>
                      <td className="py-2.5 px-3 text-slate-600">Extended Mathematical Essay</td>
                      <td className="py-2.5 pl-3 text-right font-semibold text-teal-800">30 pts</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-teal-200 font-semibold text-slate-900 tabular-nums">
                      <td className="pt-3 pr-3" colSpan={3}>
                        Total Assessment Score
                      </td>
                      <td className="pt-3 pl-3 text-right text-teal-800">100 pts</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <p className="mt-4 text-xs text-slate-500 leading-relaxed">
                Your progress is saved automatically on this device in local browser storage. Answers are
                locked after final submission, when step-by-step discussions become available.
              </p>
            </div>
          </section>

          {/* Right Student Login Card */}
          <section className="lg:col-span-5">
            <div className="bg-white rounded-xl border border-teal-200/80 shadow-sm p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Student Identification
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Enter your full name and class to begin the examination.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="student-full-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="student-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g., Alya Rahman"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="student-class"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Class
                  </label>
                  <input
                    id="student-class"
                    name="className"
                    type="text"
                    required
                    value={className}
                    onChange={(e) => {
                      setClassName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g., 9-A"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-800"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 transition-colors min-h-[44px] cursor-pointer"
                >
                  <span>Start Examination</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            </div>
          </section>
        </div>
      </main>

      {/* Deliberate empty bottom safety zone */}
      <div className="h-36 bg-[#f2fbfa]" aria-hidden="true" />
    </div>
  );
};
