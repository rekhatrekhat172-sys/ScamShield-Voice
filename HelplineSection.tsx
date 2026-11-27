import { ExternalLink, Lock, PhoneCall, Shield } from 'lucide-react';
import { UIStrings } from '../data/translations';

interface HelplineSectionProps {
  ui: UIStrings;
}

export function HelplineSection({ ui }: HelplineSectionProps) {
  return (
    <div className="space-y-6">
      {/* India Cybercrime Helpline 1930 & Reporting Portal */}
      <section
        id="helpline"
        aria-labelledby="helpline-heading"
        className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-4"
      >
        <div className="space-y-1.5">
          <h2
            id="helpline-heading"
            className="font-display font-bold text-xl text-slate-900 leading-snug"
          >
            {ui.helplineTitle}
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">{ui.helplineSubtitle}</p>
        </div>

        <div className="space-y-3 pt-1">
          <a
            href="tel:1930"
            className="w-full min-h-[54px] px-5 py-3.5 rounded-2xl bg-red-700 hover:bg-red-800 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            <PhoneCall className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{ui.call1930Label}</span>
          </a>

          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 font-display font-bold text-base flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81]"
          >
            <span>{ui.portalLabel}</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <p className="text-xs sm:text-sm text-slate-600 text-center">{ui.portalHint}</p>
        </div>
      </section>

      {/* Common Scam Signs Guide */}
      <section
        id="safety-rules"
        aria-labelledby="common-signs-heading"
        className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <Shield className="w-5 h-5 text-[#0F4C81] shrink-0" aria-hidden="true" />
          <h2
            id="common-signs-heading"
            className="font-display font-bold text-lg sm:text-xl text-slate-900"
          >
            {ui.commonSignsTitle}
          </h2>
        </div>

        <ul className="divide-y divide-slate-100">
          {ui.commonSigns.map((item, idx) => (
            <li key={idx} className="py-3.5 first:pt-1 last:pb-1 space-y-1">
              <h3 className="font-display font-bold text-base text-slate-900">
                <span className="text-[#0F4C81] tabular-nums mr-1.5">0{idx + 1}.</span>
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Privacy Assurance */}
      <section
        aria-label={ui.privacyPromiseTitle}
        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 flex items-start gap-3.5"
      >
        <Lock className="w-5 h-5 text-[#0F4C81] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <h3 className="font-display font-bold text-base text-slate-900">
            {ui.privacyPromiseTitle}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">{ui.privacyPromiseBody}</p>
        </div>
      </section>
    </div>
  );
}
