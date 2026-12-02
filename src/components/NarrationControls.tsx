import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, Square } from 'lucide-react';
import { mrJoNarrator, NarrationState } from '../utils/speechNarrator';

interface NarrationControlsProps {
  narrationId: string;
  buttonLabel: string;
  textToSpeak: string;
  variant?: 'question' | 'discussion';
}

export const NarrationControls: React.FC<NarrationControlsProps> = ({
  narrationId,
  buttonLabel,
  textToSpeak,
  variant = 'question',
}) => {
  const [narration, setNarration] = useState<NarrationState>(() => mrJoNarrator.getState());

  useEffect(() => {
    return mrJoNarrator.subscribe(setNarration);
  }, []);

  const isThisActive = narration.activeId === narrationId;
  const isPlaying = isThisActive && narration.status === 'playing';
  const isPaused = isThisActive && narration.status === 'paused';

  const handlePrimaryClick = () => {
    if (!narration.isSupported) return;
    if (isPlaying) {
      mrJoNarrator.pause();
    } else if (isPaused) {
      mrJoNarrator.resume();
    } else {
      mrJoNarrator.speak(narrationId, textToSpeak);
    }
  };

  return (
    <div
      className={`rounded-lg border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 ${
        variant === 'question'
          ? 'border-teal-200 bg-[#f4fbfa]'
          : 'border-slate-200 bg-slate-50'
      }`}
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-teal-800 tracking-wide">
          MR JO — MATHEMATICS LEARNING GUIDE
        </div>
        <div className="text-xs text-slate-600 truncate">
          {narration.isSupported
            ? `Browser English SpeechSynthesis · ${narration.voiceLabel}`
            : 'Browser SpeechSynthesis is unavailable in this environment.'}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          disabled={!narration.isSupported}
          onClick={handlePrimaryClick}
          className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[38px] cursor-pointer whitespace-nowrap"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PAUSE NARRATION</span>
            </>
          ) : isPaused ? (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>RESUME NARRATION</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{buttonLabel}</span>
            </>
          )}
        </button>

        {isThisActive && (
          <button
            type="button"
            onClick={() => mrJoNarrator.stop()}
            aria-label="Stop Mr Jo narration"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 min-h-[38px] cursor-pointer whitespace-nowrap"
          >
            <Square className="w-3.5 h-3.5" aria-hidden="true" />
            <span>STOP</span>
          </button>
        )}
      </div>
    </div>
  );
};
