export type NarrationStatus = 'idle' | 'playing' | 'paused';

export interface NarrationState {
  status: NarrationStatus;
  activeId: string | null;
  voiceLabel: string;
  isSupported: boolean;
}

type Listener = (state: NarrationState) => void;

const EXCLUDED_LANG_PREFIXES = ['id', 'ms', 'jv', 'su'];

const PREFERRED_MALE_VOICE_KEYWORDS = [
  'google uk english male',
  'daniel',
  'oliver',
  'arthur',
  'alex',
  'fred',
  'aaron',
  'microsoft george',
  'microsoft ryan',
  'microsoft guy',
  'microsoft david',
  'microsoft mark',
  'microsoft christopher',
  'microsoft eric',
  'en-gb',
  'male',
];

const FEMALE_VOICE_HINTS = [
  'female',
  'samantha',
  'victoria',
  'karen',
  'moira',
  'tessa',
  'fiona',
  'veena',
  'zira',
  'hazel',
  'susan',
  'libby',
  'sonia',
  'aria',
  'jenny',
  'google uk english female',
  'google us english',
];

export function formatMathForSpeech(text: string): string {
  return text
    .replace(/\$\$/g, ' ')
    .replace(/\$/g, ' ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 over $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'the square root of $1')
    .replace(/\\sqrt\[3\]\{([^}]+)\}/g, 'the cube root of $1')
    .replace(/\\pi/g, 'pi')
    .replace(/\\times/g, 'times')
    .replace(/\\cdot/g, 'times')
    .replace(/\\approx/g, 'is approximately equal to')
    .replace(/\\Rightarrow/g, 'therefore')
    .replace(/\\text\{([^}]+)\}/g, '$1')
    .replace(/\\quad/g, ', ')
    .replace(/cm\^3|cm³/g, 'cubic centimetres')
    .replace(/cm\^2|cm²/g, 'square centimetres')
    .replace(/m\^3|m³/g, 'cubic metres')
    .replace(/m\^2|m²/g, 'square metres')
    .replace(/\^2|²/g, ' squared')
    .replace(/\^3|³/g, ' cubed')
    .replace(/√(\d+)/g, 'the square root of $1')
    .replace(/⅓/g, 'one-third ')
    .replace(/⁴⁄₃/g, 'four-thirds ')
    .replace(/\s+/g, ' ')
    .trim();
}

function selectEnglishMaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const englishVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase();
    const isExcluded = EXCLUDED_LANG_PREFIXES.some((prefix) => lang.startsWith(prefix));
    return !isExcluded && lang.startsWith('en');
  });

  if (englishVoices.length === 0) {
    return null;
  }

  let bestVoice: SpeechSynthesisVoice | null = null;
  let bestScore = -1000;

  for (const voice of englishVoices) {
    const nameLower = voice.name.toLowerCase();
    const langLower = voice.lang.toLowerCase();
    let score = 0;

    if (langLower === 'en-gb' || langLower === 'en_gb') score += 15;
    else if (langLower === 'en-us' || langLower === 'en_us') score += 12;
    else if (langLower === 'en-au' || langLower === 'en_au') score += 10;

    for (let i = 0; i < PREFERRED_MALE_VOICE_KEYWORDS.length; i++) {
      if (nameLower.includes(PREFERRED_MALE_VOICE_KEYWORDS[i])) {
        score += 40 - i;
      }
    }

    for (const femaleHint of FEMALE_VOICE_HINTS) {
      if (nameLower.includes(femaleHint)) {
        score -= 25;
      }
    }

    if (voice.localService) score += 3;

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestVoice ?? englishVoices[0];
}

class MrJoSpeechController {
  private listeners = new Set<Listener>();
  private state: NarrationState = {
    status: 'idle',
    activeId: null,
    voiceLabel: 'Natural English Voice',
    isSupported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  };
  private currentUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const refreshVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        const chosen = selectEnglishMaleVoice(voices);
        if (chosen) {
          this.state = {
            ...this.state,
            voiceLabel: `${chosen.name} (${chosen.lang})`,
          };
          this.emit();
        }
      };
      refreshVoice();
      window.speechSynthesis.onvoiceschanged = refreshVoice;
    }
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  getState(): NarrationState {
    return this.state;
  }

  speak(id: string, rawText: string) {
    if (!this.state.isSupported || typeof window === 'undefined') {
      return;
    }

    // Stop any existing narration immediately to prevent overlapping audio
    window.speechSynthesis.cancel();
    this.currentUtterance = null;

    const spokenText = formatMathForSpeech(rawText);
    const utterance = new SpeechSynthesisUtterance(spokenText);
    const voices = window.speechSynthesis.getVoices();
    const chosenVoice = selectEnglishMaleVoice(voices);

    if (chosenVoice) {
      utterance.voice = chosenVoice;
      utterance.lang = chosenVoice.lang;
    } else {
      utterance.lang = 'en-GB';
    }

    utterance.rate = 0.96;
    utterance.pitch = 0.94;
    utterance.volume = 1;

    utterance.onstart = () => {
      this.state = {
        ...this.state,
        status: 'playing',
        activeId: id,
        voiceLabel: chosenVoice
          ? `${chosenVoice.name} (${chosenVoice.lang})`
          : 'System English SpeechSynthesis',
      };
      this.emit();
    };

    utterance.onpause = () => {
      this.state = {
        ...this.state,
        status: 'paused',
      };
      this.emit();
    };

    utterance.onresume = () => {
      this.state = {
        ...this.state,
        status: 'playing',
      };
      this.emit();
    };

    utterance.onend = () => {
      if (this.currentUtterance === utterance) {
        this.currentUtterance = null;
        this.state = {
          ...this.state,
          status: 'idle',
          activeId: null,
        };
        this.emit();
      }
    };

    utterance.onerror = () => {
      if (this.currentUtterance === utterance) {
        this.currentUtterance = null;
        this.state = {
          ...this.state,
          status: 'idle',
          activeId: null,
        };
        this.emit();
      }
    };

    this.currentUtterance = utterance;
    this.state = {
      ...this.state,
      status: 'playing',
      activeId: id,
    };
    this.emit();

    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (!this.state.isSupported || typeof window === 'undefined') return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      this.state = { ...this.state, status: 'paused' };
      this.emit();
    }
  }

  resume() {
    if (!this.state.isSupported || typeof window === 'undefined') return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      this.state = { ...this.state, status: 'playing' };
      this.emit();
    }
  }

  stop() {
    if (!this.state.isSupported || typeof window === 'undefined') return;
    this.currentUtterance = null;
    window.speechSynthesis.cancel();
    this.state = {
      ...this.state,
      status: 'idle',
      activeId: null,
    };
    this.emit();
  }
}

export const mrJoNarrator = new MrJoSpeechController();
