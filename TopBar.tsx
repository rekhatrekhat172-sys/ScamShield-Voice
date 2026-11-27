import { PhoneCall, ShieldCheck } from 'lucide-react';
import { UIStrings } from '../data/translations';

interface TopBarProps {
  ui: UIStrings;
}

export function TopBar({ ui }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] rounded-lg"
        >
          <ShieldCheck className="w-6 h-6 text-[#0F4C81] shrink-0" aria-hidden="true" />
          <span>{ui.brandTitle}</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#checker"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {ui.navCheck}
          </a>
          <a
            href="#safety-rules"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {ui.navRules}
          </a>
          <a
            href="#helpline"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {ui.navHelpline}
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#0F4C81] hover:bg-[#0B3B66] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
          >
            <PhoneCall className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>1930</span>
          </a>
        </div>
      </div>
    </header>
  );
}
