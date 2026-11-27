import { ScamAnalysisResult, ScamClassification, WarningSign } from '../types/scam';

const VALID_CLASSIFICATIONS = new Set<ScamClassification>([
  'Potentially Suspicious',
  'Needs Verification',
  'No Obvious Warning Signs',
]);

const FRIENDLY_UNAVAILABLE_MSG =
  'Our safety check service is temporarily unavailable right now. Please wait a moment and try again. If this is urgent, never share your OTP or PIN, and call 1930 for help.';

export async function postJson<T>(
  url: string,
  payload: unknown,
  timeoutMs = 35000
): Promise<T> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('The safety check took too long to respond. Please try again in a moment.');
    }
    throw new Error(
      'Could not reach the safety check service. Please check your internet connection and try again.'
    );
  }

  clearTimeout(timeoutId);

  const rawText = await response.text();
  const trimmed = rawText.trim();
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const looksLikeHtml =
    trimmed.startsWith('<!doctype') ||
    trimmed.startsWith('<!DOCTYPE') ||
    trimmed.startsWith('<html') ||
    trimmed.startsWith('<');

  let parsed: unknown = null;
  if (trimmed && !looksLikeHtml) {
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      parsed = null;
    }
  }

  if (
    looksLikeHtml ||
    (!parsed && trimmed.length > 0 && !contentType.includes('application/json'))
  ) {
    console.warn(`[ScamShield] Received non-JSON response (${response.status}) from ${url}`);
    throw new Error(FRIENDLY_UNAVAILABLE_MSG);
  }

  if (!response.ok) {
    const errorMessage =
      parsed &&
      typeof parsed === 'object' &&
      'error' in parsed &&
      typeof (parsed as { error?: unknown }).error === 'string' &&
      (parsed as { error: string }).error.trim()
        ? (parsed as { error: string }).error.trim()
        : FRIENDLY_UNAVAILABLE_MSG;
    throw new Error(errorMessage);
  }

  if (!parsed || typeof parsed !== 'object') {
    console.warn(`[ScamShield] Received empty or non-object JSON (${response.status}) from ${url}`);
    throw new Error(FRIENDLY_UNAVAILABLE_MSG);
  }

  return parsed as T;
}

export function validateAnalysisResult(data: unknown): ScamAnalysisResult {
  if (!data || typeof data !== 'object') {
    throw new Error(FRIENDLY_UNAVAILABLE_MSG);
  }

  const obj = data as Record<string, unknown>;
  const classification = obj.classification;

  if (
    typeof classification !== 'string' ||
    !VALID_CLASSIFICATIONS.has(classification as ScamClassification)
  ) {
    console.warn('[ScamShield] Unexpected analysis classification payload:', obj);
    throw new Error(FRIENDLY_UNAVAILABLE_MSG);
  }

  const simpleEnglishReason =
    typeof obj.simpleEnglishReason === 'string' && obj.simpleEnglishReason.trim()
      ? obj.simpleEnglishReason.trim()
      : '';

  if (!simpleEnglishReason) {
    console.warn('[ScamShield] Missing simpleEnglishReason in analysis payload:', obj);
    throw new Error(FRIENDLY_UNAVAILABLE_MSG);
  }

  const warningSigns: WarningSign[] = Array.isArray(obj.warningSigns)
    ? obj.warningSigns
        .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
        .map((item) => ({
          category: (typeof item.category === 'string' ? item.category : 'Other Risk') as WarningSign['category'],
          title: typeof item.title === 'string' ? item.title : 'Warning sign detected',
          detail: typeof item.detail === 'string' ? item.detail : '',
          severity: item.severity === 'high' ? 'high' : 'medium',
        }))
    : [];

  const safeNextSteps = Array.isArray(obj.safeNextSteps)
    ? obj.safeNextSteps.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
    : [];

  const safeNextStepsEnglish = Array.isArray(obj.safeNextStepsEnglish)
    ? obj.safeNextStepsEnglish.filter(
        (s): s is string => typeof s === 'string' && s.trim().length > 0
      )
    : [];

  const finalSteps =
    safeNextSteps.length > 0
      ? safeNextSteps
      : [
          'Do not share your OTP, UPI PIN, ATM PIN, or passwords.',
          'Do not tap unknown links or send money.',
          'Verify directly with your bank or ask a trusted family member.',
        ];

  const localizedReason =
    typeof obj.localizedReason === 'string' && obj.localizedReason.trim()
      ? obj.localizedReason.trim()
      : simpleEnglishReason;

  return {
    classification: classification as ScamClassification,
    localizedVerdict:
      typeof obj.localizedVerdict === 'string' && obj.localizedVerdict.trim()
        ? obj.localizedVerdict.trim()
        : classification,
    headline:
      typeof obj.headline === 'string' && obj.headline.trim()
        ? obj.headline.trim()
        : classification,
    warningSigns,
    simpleEnglishReason,
    localizedReason,
    safeNextSteps: finalSteps,
    safeNextStepsEnglish: safeNextStepsEnglish.length > 0 ? safeNextStepsEnglish : finalSteps,
    spokenSummary:
      typeof obj.spokenSummary === 'string' && obj.spokenSummary.trim()
        ? obj.spokenSummary.trim()
        : localizedReason,
  };
}
