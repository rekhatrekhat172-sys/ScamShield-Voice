import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ALLOWED_LANGUAGES: Record<string, string> = {
  en: 'Simple English',
  hi: 'Hindi (हिन्दी)',
  ta: 'Tamil (தமிழ்)',
  te: 'Telugu (తెలుగు)',
  bn: 'Bengali (বাংলা)',
  mr: 'Marathi (मराठी)',
};

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/webm',
  'audio/mp4',
  'audio/ogg',
  'audio/wav',
  'audio/mpeg',
  'audio/mp3',
]);

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isTransientError(err: unknown): boolean {
  if (err instanceof Error && err.message === 'GEMINI_API_KEY_MISSING') {
    return false;
  }
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID') || msg.includes('400')) {
    return false;
  }
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('500') ||
    msg.includes('502') ||
    msg.includes('503') ||
    msg.includes('504') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('fetch failed') ||
    msg.includes('ECONNRESET') ||
    msg.includes('ETIMEDOUT')
  );
}

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 1): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries && isTransientError(err)) {
        const delayMs = 1200 + Math.floor(Math.random() * 300);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

function getReadableGeminiError(err: unknown): { status: number; message: string } {
  if (err instanceof Error && err.message === 'GEMINI_API_KEY_MISSING') {
    return {
      status: 500,
      message: 'API key is not configured. Please check Settings > Secrets.',
    };
  }
  const msg = err instanceof Error ? err.message : String(err);
  console.error('[ScamShield API error]', msg);
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED') || msg.includes('API_KEY_INVALID')) {
    return {
      status: 502,
      message: 'The AI service rejected the API key. Please check Settings > Secrets.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Too many requests right now. Please wait a moment and try again.',
    };
  }
  return {
    status: 502,
    message: 'Could not complete the safety check right now. Please try again in a moment.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/analyze', async (req: Request, res: Response) => {
    try {
      const { text, language } = req.body ?? {};

      if (typeof text !== 'string' || text.trim().length < 3) {
        res.status(400).json({
          error: 'Please speak or type at least a few words about the message or phone call.',
        });
        return;
      }

      const trimmedText = text.trim();
      if (trimmedText.length > 4000) {
        res.status(400).json({
          error: 'Message is too long. Please keep it under 4,000 characters.',
        });
        return;
      }

      const langCode = typeof language === 'string' && language in ALLOWED_LANGUAGES ? language : 'en';
      const langName = ALLOWED_LANGUAGES[langCode];

      const ai = getGeminiClient();

      const systemInstruction = `You are ScamShield Voice, a warm, calm, trustworthy digital safety assistant helping elderly people, rural communities, and first-time digital payment users in India identify online and phone scams.

Analyze the user's message or phone-call description carefully for scam warning signs, especially common Indian scams:
1. OTP, UPI PIN, ATM PIN, CVV, or password requests (banks NEVER ask for these).
2. Fake bank, RBI, KYC update, SIM block, electricity disconnection, gas connection, or courier/customs/police ("digital arrest") calls.
3. Suspicious shortened links, APK download links, or misspelled bank domains.
4. Urgent payment demands, threats of account freeze, or emotional pressure to pay immediately.
5. UPI "collect" requests or QR codes sent to "receive" prize/refund/payment money (you NEVER enter a PIN or scan a QR code to receive money — entering a UPI PIN always authorizes sending a payment out of your account, never receiving money).
6. Requests to install screen-sharing / remote access apps (AnyDesk, TeamViewer, QuickSupport, RustDesk).
7. Fake lottery, cashback, job offer, or KYC reward claims.

Rules for classification:
- "Potentially Suspicious": Clear scam indicators (OTP/PIN ask, urgent money/threat, unknown link asking to log in or install APK, QR/UPI PIN to receive money, fake prize/cashback claim, impersonation of bank/police/officials).
- "Needs Verification": Unclear or mixed signals (unexpected request from someone claiming to be a relative/friend/business, unknown sender asking to click a link or call back, unusual payment request without clear proof).
- "No Obvious Warning Signs": Everyday benign communication with no requests for money, OTP/PIN, personal details, urgent action, or suspicious links. Even then, gently remind them to stay cautious and never claim 100% certainty.

Important UPI PIN rule:
- Whenever a message mentions QR codes, prize/cashback claims, or asking for a UPI PIN to receive money, always list them as warning signs ("UPI / QR Trap", "Prize / Lottery Claim", "OTP / PIN Request") and clearly explain in simple words that entering a UPI PIN authorizes a payment (sending money out), NOT receiving money.

Rules for explanations:
- "simpleEnglishReason" MUST ALWAYS be written in very simple, clear, jargon-free English using short sentences that an elderly person or first-time smartphone user can easily understand.
- If the selected language is NOT English (${langName}), write "localizedVerdict", "headline", "warningSigns[].title", "warningSigns[].detail", "localizedReason", "safeNextSteps", and "spokenSummary" in ${langName}. Keep "safeNextStepsEnglish" in simple English.
- If the selected language IS English, write everything in simple English and set "localizedReason" equal to "simpleEnglishReason" and "localizedVerdict" equal to "classification".
- Never ask the user for their bank account number, card number, PIN, or OTP.
- Never claim 100% accuracy.
- Keep "spokenSummary" to 2-4 warm, calm, clear sentences ready to be read aloud.`;

      const requestConfig = {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            classification: {
              type: Type.STRING,
              enum: [
                'Potentially Suspicious',
                'Needs Verification',
                'No Obvious Warning Signs',
              ],
              description: 'Exact safety classification.',
            },
            localizedVerdict: {
              type: Type.STRING,
              description: 'Classification translated into the selected language.',
            },
            headline: {
              type: Type.STRING,
              description: 'One short, clear summary sentence in the selected language.',
            },
            warningSigns: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: {
                    type: Type.STRING,
                    enum: [
                      'OTP / PIN Request',
                      'Fake Bank / Official Call',
                      'Suspicious Link',
                      'Urgent Payment Demand',
                      'UPI / QR Trap',
                      'Screen-Sharing App',
                      'Prize / Lottery Claim',
                      'Threat / Digital Arrest',
                      'Other Risk',
                    ],
                  },
                  title: { type: Type.STRING },
                  detail: { type: Type.STRING },
                  severity: {
                    type: Type.STRING,
                    enum: ['high', 'medium'],
                  },
                },
                required: ['category', 'title', 'detail', 'severity'],
              },
            },
            simpleEnglishReason: {
              type: Type.STRING,
              description: 'Clear explanation in very simple English.',
            },
            localizedReason: {
              type: Type.STRING,
              description: 'Clear explanation in the selected language.',
            },
            safeNextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 5 clear, practical safe next steps in the selected language.',
            },
            safeNextStepsEnglish: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 5 clear, practical safe next steps in simple English.',
            },
            spokenSummary: {
              type: Type.STRING,
              description: '2 to 4 calm sentences in the selected language for text-to-speech playback.',
            },
          },
          required: [
            'classification',
            'localizedVerdict',
            'headline',
            'warningSigns',
            'simpleEnglishReason',
            'localizedReason',
            'safeNextSteps',
            'safeNextStepsEnglish',
            'spokenSummary',
          ],
        },
      };

      const userContent = `Selected language: ${langName}\n\nSituation or message to check:\n"""\n${trimmedText}\n"""`;

      let response;
      try {
        response = await callWithRetry(() =>
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: userContent,
            config: {
              ...requestConfig,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            },
          })
        );
      } catch (primaryErr) {
        if (isTransientError(primaryErr)) {
          response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite',
            contents: userContent,
            config: {
              ...requestConfig,
              thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL },
            },
          });
        } else {
          throw primaryErr;
        }
      }

      const rawText = (response.text ?? '')
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      if (!rawText) {
        throw new Error('Empty response from model');
      }

      const parsed = JSON.parse(rawText) as {
        classification?: string;
        localizedVerdict?: string;
        headline?: string;
        warningSigns?: Array<{ category: string; title: string; detail: string; severity: string }>;
        simpleEnglishReason?: string;
        localizedReason?: string;
        safeNextSteps?: string[];
        safeNextStepsEnglish?: string[];
        spokenSummary?: string;
      };

      const validClassifications = new Set([
        'Potentially Suspicious',
        'Needs Verification',
        'No Obvious Warning Signs',
      ]);

      if (
        !parsed ||
        typeof parsed !== 'object' ||
        typeof parsed.classification !== 'string' ||
        !validClassifications.has(parsed.classification) ||
        typeof parsed.simpleEnglishReason !== 'string' ||
        !parsed.simpleEnglishReason.trim()
      ) {
        res.status(502).json({
          error: 'The safety assistant returned an unexpected response. Please try again.',
        });
        return;
      }

      if (!Array.isArray(parsed.warningSigns)) {
        parsed.warningSigns = [];
      }
      if (!Array.isArray(parsed.safeNextSteps) || parsed.safeNextSteps.length === 0) {
        parsed.safeNextSteps = [
          'Do not share your OTP, PIN, password, or bank details.',
          'Do not click unfamiliar links or send money.',
          'Check with a trusted family member or call your bank directly.',
        ];
      }
      if (!Array.isArray(parsed.safeNextStepsEnglish)) {
        parsed.safeNextStepsEnglish = parsed.safeNextSteps;
      }
      if (typeof parsed.headline !== 'string' || !parsed.headline.trim()) {
        parsed.headline = parsed.classification;
      }
      if (typeof parsed.localizedVerdict !== 'string' || !parsed.localizedVerdict.trim()) {
        parsed.localizedVerdict = parsed.classification;
      }
      if (typeof parsed.localizedReason !== 'string' || !parsed.localizedReason.trim()) {
        parsed.localizedReason = parsed.simpleEnglishReason;
      }
      if (typeof parsed.spokenSummary !== 'string' || !parsed.spokenSummary.trim()) {
        parsed.spokenSummary = parsed.localizedReason;
      }

      const lowerInput = trimmedText.toLowerCase();
      const mentionsQrOrUpiPin =
        (lowerInput.includes('qr') || lowerInput.includes('upi')) &&
        (lowerInput.includes('pin') || lowerInput.includes('receive') || lowerInput.includes('prize') || lowerInput.includes('cashback') || lowerInput.includes('won'));

      if (mentionsQrOrUpiPin) {
        parsed.classification = 'Potentially Suspicious';
        if (langCode === 'en') {
          parsed.localizedVerdict = 'Potentially Suspicious';
        }
        const hasQrWarning = parsed.warningSigns.some((w) => w.category === 'UPI / QR Trap');
        if (!hasQrWarning) {
          parsed.warningSigns.unshift({
            category: 'UPI / QR Trap',
            title: 'QR code or UPI PIN asked to receive money',
            detail: 'Entering a UPI PIN authorizes sending a payment out of your account—it never receives money.',
            severity: 'high',
          });
        }
        const reason = parsed.simpleEnglishReason || '';
        if (!reason.toLowerCase().includes('authoriz')) {
          parsed.simpleEnglishReason = `${reason ? `${reason} ` : ''}Entering a UPI PIN authorizes a payment to send money out of your bank account, not receiving money.`;
          if (langCode === 'en') {
            parsed.localizedReason = parsed.simpleEnglishReason;
          }
        }
      }

      res.json(parsed);
    } catch (err) {
      const { status, message } = getReadableGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/transcribe', async (req: Request, res: Response) => {
    try {
      const { audioBase64, mimeType, language } = req.body ?? {};

      if (typeof audioBase64 !== 'string' || !audioBase64.trim()) {
        res.status(400).json({ error: 'No audio recording was received.' });
        return;
      }

      if (audioBase64.length > 10_000_000) {
        res.status(400).json({ error: 'Audio recording is too long. Please keep it under 60 seconds.' });
        return;
      }

      const rawMime = typeof mimeType === 'string' ? mimeType.split(';')[0].trim().toLowerCase() : 'audio/webm';
      const safeMime = ALLOWED_AUDIO_MIME_TYPES.has(rawMime) ? rawMime : 'audio/webm';
      const langCode = typeof language === 'string' && language in ALLOWED_LANGUAGES ? language : 'en';
      const langName = ALLOWED_LANGUAGES[langCode];

      const ai = getGeminiClient();

      const response = await callWithRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: safeMime,
                  data: audioBase64,
                },
              },
              {
                text: `Transcribe this spoken message accurately. The speaker is likely speaking ${langName} or Indian English. Return only the transcribed words without extra commentary.`,
              },
            ],
          },
        })
      );

      const transcript = (response.text ?? '').trim();
      if (!transcript) {
        res.status(422).json({ error: 'Could not hear any words clearly. Please speak closer to the microphone or type your message.' });
        return;
      }

      res.json({ transcript });
    } catch (err) {
      const { status, message } = getReadableGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/tts', async (req: Request, res: Response) => {
    try {
      const { text } = req.body ?? {};
      if (typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'No text provided for speech playback.' });
        return;
      }

      const cleanText = text.trim().slice(0, 1500);
      const ai = getGeminiClient();

      const response = await callWithRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.8-flash-lite-tts',
          contents: [
            {
              role: 'user',
              parts: [
                {
                  text: cleanText,
                  speechMetadata: {
                    style: 'Warm, calm, patient, clear helper speaking to an elderly person',
                  },
                },
              ],
            },
          ],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName: 'Kore' },
              },
            },
          },
        })
      );

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        throw new Error('No audio returned from TTS model');
      }

      res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
    } catch (err) {
      const { status, message } = getReadableGeminiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status =
      typeof err === 'object' && err !== null && 'status' in err && typeof (err as { status?: unknown }).status === 'number'
        ? (err as { status: number }).status
        : 400;
    const message =
      err instanceof SyntaxError
        ? 'Invalid request format. Please try again.'
        : 'The safety check request could not be processed. Please try again.';
    res.status(status).json({ error: message });
  });

  if (process.env.NODE_ENV !== 'production') {
    const viteModule = await import('vite');
    const vite = await viteModule.createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ScamShield Voice server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
