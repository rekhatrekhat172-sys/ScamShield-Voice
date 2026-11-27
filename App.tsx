/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useState } from 'react';
import { AlertCircle, RotateCw } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { SafetyBanner } from './components/SafetyBanner';
import { VoiceInputArea } from './components/VoiceInputArea';
import { AnalysisResult } from './components/AnalysisResult';
import { HelplineSection } from './components/HelplineSection';
import { UI_TRANSLATIONS } from './data/translations';
import { LanguageCode, ScamAnalysisResult } from './types/scam';
import { postJson, validateAnalysisResult } from './utils/api';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ScamAnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const resultAnchorRef = useRef<HTMLDivElement | null>(null);
  const ui = UI_TRANSLATIONS[language];

  const handleAnalyze = async () => {
    const trimmed = inputText.trim();
    if (trimmed.length < 3) return;

    setIsAnalyzing(true);
    setErrorMsg(null);

    try {
      const rawData = await postJson<unknown>('/api/analyze', {
        text: trimmed,
        language,
      });
      const validated = validateAnalysisResult(rawData);

      setResult(validated);
      setTimeout(() => {
        resultAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Our safety check service is temporarily unavailable right now. Please try again in a moment.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTextChange = (value: string) => {
    setInputText(value);
    if (errorMsg) {
      setErrorMsg(null);
    }
  };

  const handleLanguageChange = (lang: LanguageCode) => {
    setLanguage(lang);
    if (errorMsg) {
      setErrorMsg(null);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F6F8FA] text-slate-900">
      <TopBar ui={ui} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-6 sm:space-y-8">
        {/* Hero Intro */}
        <section className="max-w-3xl space-y-2.5">
          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900 tracking-tight text-balance leading-tight">
            {ui.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            {ui.heroSubtitle}
          </p>
        </section>

        {/* Golden Safety Rule */}
        <SafetyBanner ui={ui} />

        {/* Main 2-Column Responsive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <VoiceInputArea
              language={language}
              onLanguageChange={handleLanguageChange}
              text={inputText}
              onTextChange={handleTextChange}
              onAnalyze={handleAnalyze}
              onClear={handleClear}
              isAnalyzing={isAnalyzing}
              ui={ui}
            />

            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl bg-red-50 border border-red-300 p-4 sm:p-5 space-y-3 text-red-900"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-base font-medium leading-relaxed">{errorMsg}</p>
                </div>
                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || inputText.trim().length < 3}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-red-100 border border-red-300 text-red-900 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <RotateCw className="w-4 h-4" aria-hidden="true" />
                  <span>Try Again</span>
                </button>
              </div>
            )}

            <div ref={resultAnchorRef}>
              {result && <AnalysisResult result={result} language={language} ui={ui} />}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <HelplineSection ui={ui} />
          </aside>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white mt-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-slate-600">
          <p className="font-medium text-slate-800">
            ScamShield Voice · Your Personal Digital Safety Assistant
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="tel:1930" className="hover:text-slate-900 underline underline-offset-2">
              Helpline 1930
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 underline underline-offset-2"
            >
              cybercrime.gov.in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
