import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

function createGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const VALID_DISTRICTS = [
  'high_school_quad',
  'university_campus',
  'medical_plaza',
  'tech_campus',
  'finance_law',
  'creative_studios',
  'trades_yard',
  'science_observatory',
  'startup_civic',
] as const;

const VALID_OUTFITS = [
  'student',
  'grad_cap',
  'surgical_scrubs',
  'white_coat',
  'tech_hoodie',
  'exec_suit',
  'hard_hat',
  'lab_coat',
  'chef_toque',
  'studio_beret',
  'pilot_uniform',
  'startup_founder',
] as const;

const VALID_FIELDS = [
  'general',
  'medicine',
  'tech',
  'finance',
  'law',
  'creative',
  'science',
  'trades',
  'entrepreneurship',
] as const;

const app = express();
app.use(express.json({ limit: '256kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: Date.now() });
});

// AI Custom Niche Career Generator -> generates 3 branching 3D choice gates
app.post('/api/ai/custom-gates', async (req, res) => {
  try {
    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
      });
      return;
    }

    const {
      dreamCareer,
      currentAge = 19,
      nextAge = 23,
      currentRole = 'High School Student',
      netWorthMMK = 500000,
      debtMMK = 0,
      language = 'en',
    } = req.body ?? {};

    const cleanPrompt = typeof dreamCareer === 'string' ? dreamCareer.trim().slice(0, 140) : '';
    if (!cleanPrompt || cleanPrompt.length < 2) {
      res.status(400).json({ error: 'Please enter a specific major, skill, or niche career.' });
      return;
    }

    const prompt = `You are a realistic, practical career counselor for Myanmar youth and adults (all amounts in 2025-2026 Myanmar Kyat, MMK, where 100,000 MMK = 1 Lakh / ၁ သိန်း, ~4,400 MMK ≈ 1 USD).
The user is Age ${currentAge}, Role: "${currentRole}", Net Worth: ${Math.round(netWorthMMK)} MMK, Debt: ${Math.round(debtMMK)} MMK.
They want to explore: "${cleanPrompt}" for Age ${currentAge} to Age ${nextAge}.

Generate EXACTLY 3 distinct, realistic branching career gates for this path:
1. Intensive / Overseas / High-investment pathway (higher tuition/loan or hours, higher ceiling)
2. Practical local Myanmar or remote specialist pathway (affordable training, steady monthly salary)
3. Independent / Business / Niche pathway (own shop/clinic/freelance, higher autonomy & risk)

Use realistic 2025-2026 Myanmar MMK figures (convert monthly Lakh salaries to annual MMK = monthly * 12):
- Myanmar entry-level pay: 3.5 to 6 Lakhs/mo (4,200,000 to 7,200,000 MMK/yr)
- Mid-level local / skilled trade / tech: 10 to 25 Lakhs/mo (12,000,000 to 30,000,000 MMK/yr)
- Senior / regional remote / specialist: 25 to 65 Lakhs/mo (30,000,000 to 78,000,000 MMK/yr)
- Local training / cert upfrontCostMMK: 300,000 to 6,000,000 MMK; Small business setup: 10,000,000 to 35,000,000 MMK; Overseas 4-yr university loan (addedDebtMMK): 80,000,000 to 160,000,000 MMK
- Myanmar living expenses (annualExpensesMMK): 1,200,000 to 9,600,000 MMK/yr locally (1-8 Lakhs/mo); 18,000,000 to 30,000,000 MMK/yr abroad

KEEP TEXT SHORT, SIMPLE & EASY TO READ (no jargon walls!):
- titleEn / titleMy: 3-5 crisp words
- subtitleEn / subtitleMy: 1 short line (under 65 chars) mentioning key monthly pay or cost
- prosEn/My and consEn/My: 2 short, clear bullets each (1 sentence max per bullet)
- tradeoffEn/My and tipEn/My: 1 short, plain-language sentence each
- skillDelta, passionDelta, balanceDelta, stressDelta: integers between -25 and +30; weeklyHours: 30 to 75
Choose district strictly from: ${VALID_DISTRICTS.join(', ')}.
Choose outfit strictly from: ${VALID_OUTFITS.join(', ')}.
Choose field strictly from: ${VALID_FIELDS.join(', ')}.
Provide natural, idiomatic text in BOTH English (en) and Burmese (my).`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            gates: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  titleEn: { type: Type.STRING },
                  titleMy: { type: Type.STRING },
                  subtitleEn: { type: Type.STRING },
                  subtitleMy: { type: Type.STRING },
                  roleEn: { type: Type.STRING },
                  roleMy: { type: Type.STRING },
                  district: { type: Type.STRING },
                  outfit: { type: Type.STRING },
                  field: { type: Type.STRING },
                  accentColor: { type: Type.STRING },
                  upfrontCostMMK: { type: Type.NUMBER },
                  addedDebtMMK: { type: Type.NUMBER },
                  annualSalaryMMK: { type: Type.NUMBER },
                  annualExpensesMMK: { type: Type.NUMBER },
                  skillDelta: { type: Type.INTEGER },
                  passionDelta: { type: Type.INTEGER },
                  balanceDelta: { type: Type.INTEGER },
                  stressDelta: { type: Type.INTEGER },
                  weeklyHours: { type: Type.INTEGER },
                  prosEn: { type: Type.ARRAY, items: { type: Type.STRING } },
                  prosMy: { type: Type.ARRAY, items: { type: Type.STRING } },
                  consEn: { type: Type.ARRAY, items: { type: Type.STRING } },
                  consMy: { type: Type.ARRAY, items: { type: Type.STRING } },
                  tradeoffEn: { type: Type.STRING },
                  tradeoffMy: { type: Type.STRING },
                  tipEn: { type: Type.STRING },
                  tipMy: { type: Type.STRING },
                },
                required: [
                  'titleEn', 'titleMy', 'subtitleEn', 'subtitleMy',
                  'roleEn', 'roleMy', 'district', 'outfit', 'field',
                  'upfrontCostMMK', 'addedDebtMMK', 'annualSalaryMMK', 'annualExpensesMMK',
                  'skillDelta', 'passionDelta', 'balanceDelta', 'stressDelta', 'weeklyHours',
                  'prosEn', 'prosMy', 'consEn', 'consMy', 'tradeoffEn', 'tradeoffMy', 'tipEn', 'tipMy',
                ],
              },
            },
          },
          required: ['gates'],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    const parsed = JSON.parse(rawText);
    if (!parsed?.gates || !Array.isArray(parsed.gates) || parsed.gates.length < 3) {
      throw new Error('Model returned fewer than 3 career gates.');
    }

    const paletteFallbacks = ['#0ea5e9', '#10b981', '#f59e0b'];
    const normalizedGates = parsed.gates.slice(0, 3).map((g: Record<string, unknown>, idx: number) => {
      const district = VALID_DISTRICTS.includes(g.district as (typeof VALID_DISTRICTS)[number])
        ? (g.district as string)
        : 'startup_civic';
      const outfit = VALID_OUTFITS.includes(g.outfit as (typeof VALID_OUTFITS)[number])
        ? (g.outfit as string)
        : 'startup_founder';
      const field = VALID_FIELDS.includes(g.field as (typeof VALID_FIELDS)[number])
        ? (g.field as string)
        : 'entrepreneurship';

      return {
        id: `ai_${Date.now()}_${idx}`,
        isAiGenerated: true,
        title: { en: String(g.titleEn || cleanPrompt).slice(0, 64), my: String(g.titleMy || g.titleEn || cleanPrompt).slice(0, 96) },
        subtitle: { en: String(g.subtitleEn || '').slice(0, 120), my: String(g.subtitleMy || g.subtitleEn || '').slice(0, 180) },
        roleTitle: { en: String(g.roleEn || cleanPrompt).slice(0, 80), my: String(g.roleMy || g.roleEn || cleanPrompt).slice(0, 120) },
        district,
        outfit,
        field,
        accentColor: typeof g.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(g.accentColor)
          ? g.accentColor
          : paletteFallbacks[idx % paletteFallbacks.length],
        upfrontCostMMK: Math.max(0, Math.min(200_000_000, Math.round(Number(g.upfrontCostMMK) || 0))),
        addedDebtMMK: Math.max(0, Math.min(200_000_000, Math.round(Number(g.addedDebtMMK) || 0))),
        annualSalaryMMK: Math.max(0, Math.min(300_000_000, Math.round(Number(g.annualSalaryMMK) || 0))),
        annualExpensesMMK: Math.max(2_400_000, Math.min(120_000_000, Math.round(Number(g.annualExpensesMMK) || 6_000_000))),
        deltas: {
          skill: Math.max(-25, Math.min(30, Math.round(Number(g.skillDelta) || 8))),
          passion: Math.max(-25, Math.min(30, Math.round(Number(g.passionDelta) || 6))),
          balance: Math.max(-25, Math.min(30, Math.round(Number(g.balanceDelta) || 0))),
          stress: Math.max(-25, Math.min(30, Math.round(Number(g.stressDelta) || 5))),
        },
        weeklyHours: Math.max(25, Math.min(82, Math.round(Number(g.weeklyHours) || 45))),
        consequence: {
          pros: {
            en: Array.isArray(g.prosEn) ? g.prosEn.slice(0, 3).map(String) : ['Builds specialized niche expertise'],
            my: Array.isArray(g.prosMy) ? g.prosMy.slice(0, 3).map(String) : ['အထူးပြုကျွမ်းကျင်မှု တိုးတက်စေသည်'],
          },
          cons: {
            en: Array.isArray(g.consEn) ? g.consEn.slice(0, 3).map(String) : ['Requires sustained discipline and self-marketing'],
            my: Array.isArray(g.consMy) ? g.consMy.slice(0, 3).map(String) : ['စဉ်ဆက်မပြတ် ကြိုးစားအားထုတ်မှု လိုအပ်သည်'],
          },
          lifestyleTradeoff: {
            en: String(g.tradeoffEn || 'Balances specialized growth against market uncertainty.'),
            my: String(g.tradeoffMy || 'အထူးပြုတိုးတက်မှုနှင့် စျေးကွက်မသေချာမှုကို ချိန်ညှိရသည်။'),
          },
          actionableTip: {
            en: String(g.tipEn || 'Shadow two practitioners and verify entry-level MMK income before committing.'),
            my: String(g.tipMy || 'မဆုံးဖြတ်မီ လုပ်ငန်းခွင်ထဲမှ ပညာရှင်နှစ်ဦးနှင့် စကားပြော၍ လစာနှင့် အလုပ်အကိုင်အခြေအနေကို စစ်ဆေးပါ။'),
          },
        },
      };
    });

    res.json({ gates: normalizedGates });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to generate custom career gates.';
    console.error('[AI Custom Gates Error]:', err);
    res.status(502).json({ error: message });
  }
});

// Streaming AI Career Reality Mentor (SSE)
app.post('/api/ai/mentor', async (req, res) => {
  const ai = createGeminiClient();
  if (!ai) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
    });
    return;
  }

  const { question, playerState, history = [], language = 'en' } = req.body ?? {};
  const cleanQuestion = typeof question === 'string' ? question.trim().slice(0, 600) : '';
  if (!cleanQuestion) {
    res.status(400).json({ error: 'Please ask a career question.' });
    return;
  }

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  try {
    const p = playerState || {};
    const recentDecisions = Array.isArray(p.recentDecisions)
      ? p.recentDecisions.slice(-5).join(' -> ')
      : 'Just starting out at Age 17';

    const monthlySalary = Math.round((Number(p.annualSalaryMMK) || 0) / 12);
    const monthlyExpenses = Math.round((Number(p.annualExpensesMMK) || 0) / 12);

    const systemInstruction = `You are a warm, practical Career Reality Mentor for Myanmar students and adults in PathCraft 3D.
Always ground your answer in the player's ACTUAL state (2025-2026 Myanmar MMK context, where 100,000 MMK = 1 Lakh / ၁ သိန်း):
- Age: ${p.currentAge ?? 17}, Role: ${p.currentRole ?? 'High School Student'} (${p.currentField ?? 'general'})
- Monthly Pay: ${monthlySalary.toLocaleString()} MMK/month (~${(monthlySalary / 100000).toFixed(1)} Lakhs/mo)
- Monthly Living Cost: ${monthlyExpenses.toLocaleString()} MMK/month
- Net Worth: ${Math.round(Number(p.netWorthMMK) || 0).toLocaleString()} MMK | Debt: ${Math.round(Number(p.debtMMK) || 0).toLocaleString()} MMK
- Work Hours: ${p.weeklyHours ?? 38} hrs/wk | Stress: ${p.stress ?? 28}/100 | Balance: ${p.balance ?? 72}/100
- Recent Choices: ${recentDecisions}

Style rules (CRITICAL — make it super easy to read!):
- Reply strictly in ${language === 'my' ? 'simple, natural Burmese (မြန်မာဘာသာ) using Lakhs (သိန်း) for money' : 'plain, easy-to-understand English quoting monthly MMK / Lakhs'}.
- Keep answers short and scannable (90–140 words max): 1 short opening sentence, 2–3 crisp bullet points, and 1 clear next step. Never write dense walls of text.`;

    const transcript = Array.isArray(history)
      ? history
          .slice(-6)
          .map((m: { role?: string; text?: string }) => `${m.role === 'user' ? 'User' : 'Mentor'}: ${String(m.text || '').slice(0, 400)}`)
          .join('\n')
      : '';

    const fullPrompt = transcript
      ? `Previous conversation:\n${transcript}\n\nUser's new question: ${cleanQuestion}`
      : cleanQuestion;

    const stream = await ai.models.generateContentStream({
      model: 'gemini-4-hydrogen',
      contents: fullPrompt,
      config: {
        systemInstruction,
      },
    });

    for await (const chunk of stream) {
      const text = chunk.text;
      if (text) {
        res.write(`data: ${JSON.stringify({ chunk: text })}\n\n`);
      }
    }

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Mentor stream failed.';
    console.error('[AI Mentor Stream Error]:', err);
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
    res.end();
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PathCraft 3D server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start PathCraft 3D server:', err);
  process.exit(1);
});
