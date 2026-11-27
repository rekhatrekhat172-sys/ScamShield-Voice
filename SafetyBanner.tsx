import { ShieldAlert } from 'lucide-react';
import { UIStrings } from '../data/translations';

interface SafetyBannerProps {
  ui: UIStrings;
}

export function SafetyBanner({ ui }: SafetyBannerProps) {
  return (
    <section
      aria-label="Safety warning"
      className="rounded-2xl bg-amber-50 border border-amber-300 p-4 sm:p-5 flex items-start gap-3.5"
    >
      <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center shrink-0 mt-0.5">
        <ShieldAlert className="w-5 h-5 text-amber-800" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
          {ui.safetyRuleTitle}
        </h2>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
          {ui.safetyRuleBody}
        </p>
      </div>
    </section>
  );
}
