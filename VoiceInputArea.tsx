import { useEffect, useRef, useState } from 'react';
import { Globe, Loader2, Mic, Search, Square, Trash2 } from 'lucide-react';
import { LANGUAGE_OPTIONS, UIStrings } from '../data/translations';
import { LanguageCode } from '../types/scam';
import { postJson } from '../utils/api';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface VoiceInputAreaProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  text: string;
  onTextChange: (value: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  isAnalyzing: boolean;
  ui: UIStrings;
}

export function VoiceInputArea({
  language,
  onLanguageChange,
  text,
  onTextChange,
  onAnalyze,
  onClear,
  isAnalyzing,
  ui,
}: VoiceInputAreaProps) {
  const [isListening, setIsListening] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [interimText, setInterimText] = useState('');

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const baseTextRef = useRef<string>('');

  const currentLangObj =
    LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const stopAllListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    setIsListening(false);
    setInterimText('');
  };

  const startMediaRecorderFallback = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError(
        'Voice recording is not available on this device. Please type or paste the message below.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenMime =
        preferredTypes.find((type) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(type)) ||
        '';

      const recorder = chosenMime
        ? new MediaRecorder(stream, { mimeType: chosenMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        setIsListening(false);

        const audioBlob = new Blob(audioChunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });

        if (audioBlob.size < 500) {
          return;
        }

        setIsTranscribing(true);
        try {
          const reader = new FileReader();
          const base64Promise = new Promise<string>((resolve, reject) => {
            reader.onloadend = () => {
              const result = typeof reader.result === 'string' ? reader.result : '';
              const base64Part = result.split(',')[1] || '';
              resolve(base64Part);
            };
            reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
          });
          reader.readAsDataURL(audioBlob);

          const audioBase64 = await base64Promise;
          const data = await postJson<{ transcript?: string }>('/api/transcribe', {
            audioBase64,
            mimeType: audioBlob.type || 'audio/webm',
            language,
          });

          if (data.transcript) {
            const combined = text.trim()
              ? `${text.trim()} ${data.transcript.trim()}`
              : data.transcript.trim();
            onTextChange(combined);
          }
        } catch (err) {
          setMicError(
            err instanceof Error
              ? err.message
              : 'Could not transcribe voice. Please type or paste the message below.'
          );
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsListening(true);
    } catch {
      setMicError(
        'Microphone permission was denied or unavailable. Please allow microphone access or type your message below.'
      );
      setIsListening(false);
    }
  };

  const handleMicToggle = async () => {
    setMicError(null);

    if (isListening) {
      stopAllListening();
      return;
    }

    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionInstance }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionInstance })
        .webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      await startMediaRecorderFallback();
      return;
    }

    try {
      const recognition = new SpeechRecognitionCtor();
      recognition.lang = currentLangObj.speechLang;
      recognition.continuous = true;
      recognition.interimResults = true;
      baseTextRef.current = text.trim();

      let finalTranscriptAccum = '';

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const result = event.results[i];
          const spoken = result[0]?.transcript ?? '';
          if (result.isFinal) {
            finalTranscriptAccum += `${spoken} `;
          } else {
            interim += spoken;
          }
        }

        const updatedFinal = [baseTextRef.current, finalTranscriptAccum.trim()]
          .filter(Boolean)
          .join(' ');
        onTextChange(updatedFinal);
        setInterimText(interim.trim());
      };

      recognition.onerror = async (event) => {
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setMicError(
            'Microphone access was blocked. Please allow microphone permission in your browser, or type the message below.'
          );
          setIsListening(false);
          setInterimText('');
        } else if (event.error === 'network' || event.error === 'language-not-supported') {
          recognitionRef.current = null;
          setIsListening(false);
          setInterimText('');
          await startMediaRecorderFallback();
        } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
          setMicError('Could not hear clearly. Please try again or type your message.');
          setIsListening(false);
          setInterimText('');
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimText('');
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      await startMediaRecorderFallback();
    }
  };

  const displayText =
    isListening && interimText
      ? [text.trim(), interimText].filter(Boolean).join(' ')
      : text;

  return (
    <section
      id="checker"
      aria-labelledby="checker-heading"
      className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-7 space-y-6"
    >
      {/* Language Selection Toolbar */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Globe className="w-4 h-4 text-[#0F4C81]" aria-hidden="true" />
          <span>{ui.languageLabel}</span>
        </div>
        <div
          role="group"
          aria-label={ui.languageLabel}
          className="grid grid-cols-3 sm:grid-cols-6 gap-2"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const isSelected = option.code === language;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => onLanguageChange(option.code)}
                aria-pressed={isSelected}
                className={`min-h-[44px] px-2.5 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
                  isSelected
                    ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {option.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* Large Microphone Voice Trigger */}
      <div className="flex flex-col items-center text-center py-2 space-y-3.5">
        <button
          type="button"
          onClick={handleMicToggle}
          disabled={isTranscribing || isAnalyzing}
          aria-pressed={isListening}
          aria-label={isListening ? ui.micListening : ui.micTapToSpeak}
          className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center gap-1.5 font-display font-bold transition-transform active:scale-95 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C81] disabled:opacity-60 cursor-pointer ${
            isListening
              ? 'bg-red-600 hover:bg-red-700 text-white ring-8 ring-red-100'
              : 'bg-[#0F4C81] hover:bg-[#0B3B66] text-white ring-8 ring-slate-100'
          }`}
        >
          {isTranscribing ? (
            <Loader2 className="w-10 h-10 animate-spin" aria-hidden="true" />
          ) : isListening ? (
            <Square className="w-9 h-9 fill-current" aria-hidden="true" />
          ) : (
            <Mic className="w-11 h-11" aria-hidden="true" />
          )}
        </button>

        <div className="space-y-1 max-w-md">
          <p className="font-display font-bold text-lg sm:text-xl text-slate-900">
            {isTranscribing
              ? ui.micProcessing
              : isListening
              ? ui.micListening
              : ui.micTapToSpeak}
          </p>
          <p className="text-sm sm:text-base text-slate-600">{ui.micHelpText}</p>
        </div>

        {micError && (
          <p
            role="alert"
            className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 max-w-lg"
          >
            {micError}
          </p>
        )}
      </div>

      {/* Textarea Input */}
      <div className="space-y-2.5">
        <label
          htmlFor="scam-input"
          id="checker-heading"
          className="block text-base font-semibold text-slate-900"
        >
          {ui.inputLabel}
        </label>
        <textarea
          id="scam-input"
          rows={4}
          value={displayText}
          onChange={(e) => {
            if (isListening) {
              stopAllListening();
            }
            onTextChange(e.target.value);
          }}
          placeholder={ui.inputPlaceholder}
          maxLength={4000}
          className="w-full rounded-2xl border border-slate-300 bg-slate-50/60 focus:bg-white p-4 text-base sm:text-lg text-slate-900 placeholder:text-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:border-[#0F4C81] transition-colors"
        />
        <p className="text-xs sm:text-sm text-slate-600">{ui.privacyReminder}</p>
      </div>

      {/* Quick Example Scenarios */}
      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-700">{ui.examplesLabel}</p>
        <div className="flex flex-wrap gap-2">
          {ui.examples.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                if (isListening) stopAllListening();
                onTextChange(ex.text);
              }}
              className="min-h-[40px] px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-medium transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="button"
          onClick={() => {
            if (isListening) stopAllListening();
            onAnalyze();
          }}
          disabled={isAnalyzing || isTranscribing || text.trim().length < 3}
          className="flex-1 min-h-[54px] px-6 py-3.5 rounded-2xl bg-[#0F4C81] hover:bg-[#0B3B66] disabled:bg-slate-300 disabled:text-slate-500 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
              <span>{ui.checkingButton}</span>
            </>
          ) : (
            <>
              <Search className="w-5 h-5" aria-hidden="true" />
              <span>{ui.checkButton}</span>
            </>
          )}
        </button>

        {text.trim().length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (isListening) stopAllListening();
              onClear();
            }}
            disabled={isAnalyzing}
            className="sm:w-auto min-h-[54px] px-5 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
          >
            <Trash2 className="w-5 h-5" aria-hidden="true" />
            <span>{ui.clearButton}</span>
          </button>
        )}
      </div>
    </section>
  );
}
