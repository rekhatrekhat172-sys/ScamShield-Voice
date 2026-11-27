export type LanguageCode = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr';

export type ScamClassification =
  | 'Potentially Suspicious'
  | 'Needs Verification'
  | 'No Obvious Warning Signs';

export interface WarningSign {
  category:
    | 'OTP / PIN Request'
    | 'Fake Bank / Official Call'
    | 'Suspicious Link'
    | 'Urgent Payment Demand'
    | 'UPI / QR Trap'
    | 'Screen-Sharing App'
    | 'Prize / Lottery Claim'
    | 'Threat / Digital Arrest'
    | 'Other Risk';
  title: string;
  detail: string;
  severity: 'high' | 'medium';
}

export interface ScamAnalysisResult {
  classification: ScamClassification;
  localizedVerdict: string;
  headline: string;
  warningSigns: WarningSign[];
  simpleEnglishReason: string;
  localizedReason: string;
  safeNextSteps: string[];
  safeNextStepsEnglish: string[];
  spokenSummary: string;
}
