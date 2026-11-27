import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { LANGUAGE_OPTIONS, UIStrings } from '../data/translations';
import { LanguageCode, ScamAnalysisResult, ScamClassification } from '../types/scam';
import { postJson } from '../utils/api';

interface AnalysisResultProps {
  result: ScamAnalysisResult;
  language: LanguageCode;
  ui: UIStrings;
}

const VERDICT_STYLES: Record<
  ScamClassification,
  {
    container: string;
    headerBg: string;
    badgeText: string;
    icon: typeof ShieldAlert;
  }
> = {
  'Potentially Suspicious': {
    container: 'border-red-300 bg-white',
    headerBg: 'bg-red-50 border-b border-red-200',
    badgeText: 'text-red-800',
    icon: ShieldAlert,
  },
  'Needs Verification': {
    container: 'border-amber-300 bg-white',
    headerBg: 'bg-amber-50 border-b border-amber-200',
    badgeText: 'text-amber-900',
    icon: AlertTriangle,
  },
  'No Obvious Warning Signs': {
    container: 'border-emerald-300 bg-white',
    headerBg: 'bg-emerald-50 border-b border-emerald-200',
    badgeText: 'text-emerald-900',
    icon: ShieldCheck,
  },
};

export function AnalysisResult({ result, language, ui }: AnalysisResultProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cachedAudioUrlRef = useRef<{ text: string; url: string } | null>(null);

  const style = VERDICT_STYLES[result.classification] ?? VERDICT_STYLES['Needs Verification'];
  const VerdictIcon = style.icon;

  const speechText = [
    result.localizedVerdict || result.classification,
    result.spokenSummary,
    result.safeNextSteps.slice(0, 3).join('. '),
  ]
    .filter(Boolean)
    .join('. ');

  const stopSpeech = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  useEffect(() => {
    stopSpeech();
    setAudioError(null);
    return () => {
      stopSpeech();
      if (cachedAudioUrlRef.current) {
        URL.revokeObjectURL(cachedAudioUrlRef.current.url);
        cachedAudioUrlRef.current = null;
      }
    };
  }, [result]);

  const fallbackBrowserSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setAudioError('Voice playback is not supported on this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speechText);
    const langObj = LANGUAGE_OPTIONS.find((item) => item.code === language);
    utterance.lang = langObj?.speechLang || 'en-IN';
    utterance.rate = 0.92;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      setAudioError('Could not play voice advice right now.');
    };
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleSpeech = async () => {
    setAudioError(null);

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    if (cachedAudioUrlRef.current && cachedAudioUrlRef.current.text === speechText) {
      try {
        const audio = new Audio(cachedAudioUrlRef.current.url);
        audioRef.current = audio;
        audio.onended = () => setIsSpeaking(false);
        audio.onerror = () => {
          setIsSpeaking(false);
          fallbackBrowserSpeech();
        };
        setIsSpeaking(true);
        await audio.play();
        return;
      } catch {
        // fallback to fetch or speechSynthesis
      }
    }

    setIsLoadingAudio(true);
    try {
      const data = await postJson<{ audioBase64?: string; mimeType?: string }>('/api/tts', {
        text: speechText,
      });

      if (!data.audioBase64) {
        throw new Error('No audio returned');
      }

      const binaryString = atob(data.audioBase64);
      const bytes = new Uint8Array(binaryString.length);
      for (let i = 0; i < binaryString.length; i += 1) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const url = URL.createObjectURL(blob);

      if (cachedAudioUrlRef.current) {
        URL.revokeObjectURL(cachedAudioUrlRef.current.url);
      }
      cachedAudioUrlRef.current = { text: speechText, url };

      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => setIsSpeaking(false);
      audio.onerror = () => {
        setIsSpeaking(false);
        fallbackBrowserSpeech();
      };

      setIsLoadingAudio(false);
      setIsSpeaking(true);
      await audio.play();
    } catch {
      setIsLoadingAudio(false);
      fallbackBrowserSpeech();
    }
  };

  const showLocalizedAlongsideEnglish = language !== 'en' && result.localizedReason;

  return (
    <section
      aria-live="polite"
      aria-label="Safety analysis result"
      className={`rounded-3xl border overflow-hidden ${style.container}`}
    >
      {/* Verdict Header */}
      <div className={`p-5 sm:p-6 ${style.headerBg}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <VerdictIcon className={`w-9 h-9 shrink-0 mt-0.5 ${style.badgeText}`} aria-hidden="true" />
            <div className="space-y-1">
              <p className={`font-display font-extrabold text-xl sm:text-2xl ${style.badgeText}`}>
                {result.classification}
              </p>
              {language !== 'en' && result.localizedVerdict && (
                <p className={`text-base font-bold ${style.badgeText}`}>{result.localizedVerdict}</p>
              )}
              <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug">
                {result.headline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleSpeech}
            disabled={isLoadingAudio}
            className={`min-h-[50px] px-5 py-3 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2.5 shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
              isSpeaking
                ? 'bg-slate-900 hover:bg-slate-800 text-white'
                : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-300'
            }`}
          >
            {isLoadingAudio ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>{ui.loadingVoiceButton}</span>
              </>
            ) : isSpeaking ? (
              <>
                <VolumeX className="w-5 h-5" aria-hidden="true" />
                <span>{ui.stopVoiceButton}</span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5 text-[#0F4C81]" aria-hidden="true" />
                <span>{ui.listenAdviceButton}</span>
              </>
            )}
          </button>
        </div>
        {audioError && <p className="mt-3 text-sm text-red-700 font-medium">{audioError}</p>}
      </div>

      <div className="p-5 sm:p-7 space-y-6">
        {/* Warning Signs Found */}
        {result.warningSigns.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-slate-900">
              {ui.warningSignsHeading}
            </h3>
            <div className="grid grid-cols-1 gap-3">
              {result.warningSigns.map((sign, idx) => (
                <div
                  key={`${sign.category}-${idx}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1"
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">{sign.title}</span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        sign.severity === 'high' ? 'font-semibold text-red-700' : 'font-medium text-amber-800'
                      }
                    >
                      {sign.category}
                    </span>
                  </div>
                  <p className="text-base text-slate-800 leading-relaxed">{sign.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Localized Explanation (if non-English selected) */}
        {showLocalizedAlongsideEnglish && (
          <div className="space-y-2">
            <h3 className="font-display font-bold text-lg text-slate-900">
              {ui.whyRiskyLocalizedHeading}
            </h3>
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
              {result.localizedReason}
            </p>
          </div>
        )}

        {/* Simple English Explanation (Always shown for Requirement 4) */}
        <div className="space-y-2 rounded-2xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
          <h3 className="font-display font-bold text-base sm:text-lg text-slate-900">
            {ui.whyRiskyEnglishHeading}
          </h3>
          <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
            {result.simpleEnglishReason}
          </p>
        </div>

        {/* Safe Next Steps */}
        <div className="space-y-3">
          <h3 className="font-display font-bold text-lg text-slate-900">
            {ui.safeNextStepsHeading}
          </h3>
          <ol className="space-y-2.5">
            {result.safeNextSteps.map((step, index) => (
              <li
                key={index}
                className="flex items-start gap-3 rounded-2xl border border-slate-200 p-3.5 sm:p-4 bg-white"
              >
                <span className="w-7 h-7 rounded-full bg-[#0F4C81] text-white font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-base text-slate-900 font-medium leading-relaxed">{step}</p>
                  {language !== 'en' && result.safeNextStepsEnglish[index] && (
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {result.safeNextStepsEnglish[index]}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Accuracy Disclaimer */}
        <div className="pt-2 border-t border-slate-200 flex items-start gap-2.5 text-sm text-slate-600">
          <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">{ui.accuracyDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
