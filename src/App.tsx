import { useEffect, useMemo, useState } from 'react';
import { ASSESSMENT_QUESTIONS } from './data/questions';
import { ExamProgressState, StudentProfile } from './types/assessment';
import { evaluateExam } from './utils/mathEvaluator';
import { mrJoNarrator } from './utils/speechNarrator';
import {
  clearExamState,
  DEFAULT_EXAM_STATE,
  loadExamState,
  saveExamState,
} from './utils/storage';
import { LoginScreen } from './components/LoginScreen';
import { TopControlPanel } from './components/TopControlPanel';
import { QuestionCard } from './components/QuestionCard';
import { ResultsDashboard } from './components/ResultsDashboard';
import { ResetConfirmModal, SubmitConfirmModal } from './components/TopModal';

export default function App() {
  const [examState, setExamState] = useState<ExamProgressState>(() => {
    const loaded = loadExamState();
    if (!loaded.student && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return {
          ...loaded,
          student: { fullName: 'Demo Student', className: '9-A' },
          startedAt: new Date().toISOString(),
        };
      }
    }
    return loaded;
  });

  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [openDiscussions, setOpenDiscussions] = useState<Record<number, boolean>>({});

  useEffect(() => {
    saveExamState(examState);
  }, [examState]);

  const evaluationSummary = useMemo(() => {
    if (!examState.isSubmitted) return null;
    return evaluateExam(ASSESSMENT_QUESTIONS, examState);
  }, [examState]);

  const currentQuestion = ASSESSMENT_QUESTIONS[examState.currentQuestionIndex] ?? ASSESSMENT_QUESTIONS[0];

  const handleStartExam = (profile: StudentProfile) => {
    mrJoNarrator.stop();
    setExamState({
      ...DEFAULT_EXAM_STATE,
      student: profile,
      startedAt: new Date().toISOString(),
      visitedQuestions: [1],
    });
  };

  const handleSelectQuestion = (index: number) => {
    if (index < 0 || index >= ASSESSMENT_QUESTIONS.length) return;
    mrJoNarrator.stop();
    const targetId = ASSESSMENT_QUESTIONS[index].id;
    setExamState((prev) => ({
      ...prev,
      currentQuestionIndex: index,
      visitedQuestions: prev.visitedQuestions.includes(targetId)
        ? prev.visitedQuestions
        : [...prev.visitedQuestions, targetId],
    }));
  };

  const handlePrev = () => {
    handleSelectQuestion(examState.currentQuestionIndex - 1);
  };

  const handleNext = () => {
    handleSelectQuestion(examState.currentQuestionIndex + 1);
  };

  const handleSelectMcq = (questionId: number, option: 'A' | 'B' | 'C' | 'D') => {
    if (examState.isSubmitted) return;
    setExamState((prev) => ({
      ...prev,
      mcqAnswers: {
        ...prev.mcqAnswers,
        [questionId]: option,
      },
    }));
  };

  const handleChangeShort = (questionId: number, value: string) => {
    if (examState.isSubmitted) return;
    setExamState((prev) => ({
      ...prev,
      shortAnswers: {
        ...prev.shortAnswers,
        [questionId]: value,
      },
    }));
  };

  const handleChangeEssay = (questionId: number, value: string) => {
    if (examState.isSubmitted) return;
    setExamState((prev) => ({
      ...prev,
      essayAnswers: {
        ...prev.essayAnswers,
        [questionId]: value,
      },
    }));
  };

  const handleConfirmSubmit = () => {
    mrJoNarrator.stop();
    setSubmitModalOpen(false);
    setExamState((prev) => ({
      ...prev,
      isSubmitted: true,
      submittedAt: new Date().toISOString(),
    }));
  };

  const handleConfirmReset = () => {
    mrJoNarrator.stop();
    clearExamState();
    setResetModalOpen(false);
    setOpenDiscussions({});
    setExamState(DEFAULT_EXAM_STATE);
  };

  const handleToggleDiscussion = (questionId: number) => {
    setOpenDiscussions((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  if (!examState.student) {
    return <LoginScreen onStart={handleStartExam} />;
  }

  const liveCounts = evaluateExam(ASSESSMENT_QUESTIONS, examState);
  const answeredCount = liveCounts.answeredCount;
  const unansweredCount = ASSESSMENT_QUESTIONS.length - answeredCount;

  return (
    <div className="min-h-screen bg-[#f2fbfa] text-slate-900 flex flex-col">
      {/* TOP-ONLY CONTROL PANEL */}
      <TopControlPanel
        student={examState.student}
        questions={ASSESSMENT_QUESTIONS}
        examState={examState}
        evaluationSummary={evaluationSummary}
        onSelectQuestion={handleSelectQuestion}
        onPrev={handlePrev}
        onNext={handleNext}
        onOpenSubmitModal={() => setSubmitModalOpen(true)}
        onOpenResetModal={() => setResetModalOpen(true)}
      />

      {/* Top-Anchored Confirmation Modals */}
      <SubmitConfirmModal
        isOpen={submitModalOpen}
        answeredCount={answeredCount}
        unansweredCount={unansweredCount}
        onCancel={() => setSubmitModalOpen(false)}
        onConfirm={handleConfirmSubmit}
      />

      <ResetConfirmModal
        isOpen={resetModalOpen}
        studentName={examState.student.fullName}
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Main Question Workspace */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {examState.isSubmitted && evaluationSummary && (
          <ResultsDashboard
            student={examState.student}
            summary={evaluationSummary}
            submittedAt={examState.submittedAt}
          />
        )}

        <QuestionCard
          question={currentQuestion}
          mcqValue={examState.mcqAnswers[currentQuestion.id]}
          shortValue={examState.shortAnswers[currentQuestion.id] ?? ''}
          essayValue={examState.essayAnswers[currentQuestion.id] ?? ''}
          isSubmitted={examState.isSubmitted}
          evaluation={evaluationSummary?.evaluations[currentQuestion.id]}
          discussionOpen={Boolean(openDiscussions[currentQuestion.id])}
          onSelectMcq={(opt) => handleSelectMcq(currentQuestion.id, opt)}
          onChangeShort={(val) => handleChangeShort(currentQuestion.id, val)}
          onChangeEssay={(val) => handleChangeEssay(currentQuestion.id, val)}
          onToggleDiscussion={() => handleToggleDiscussion(currentQuestion.id)}
        />
      </main>

      {/* DELIBERATELY EMPTY BOTTOM SAFETY ZONE (No buttons, links, navigation, or text) */}
      <div className="h-44 sm:h-52 w-full bg-[#f2fbfa]" aria-hidden="true" />
    </div>
  );
}
