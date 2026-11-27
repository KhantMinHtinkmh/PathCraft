import React, { useState } from 'react';
import { Loader2, Sparkles, X } from 'lucide-react';
import type { ChoiceGate, Language, TimelineState } from '../sim/types';
import { STAGE_AGES } from '../sim/scenarios';
import { UI_STRINGS } from '../sim/i18n';

interface AiGeneratorModalProps {
  open: boolean;
  language: Language;
  timeline: TimelineState;
  onClose: () => void;
  onGatesGenerated: (gates: ChoiceGate[]) => void;
}

const EXAMPLE_CAREERS = {
  en: [
    'Marine Robotics Engineer',
    'Specialty Coffee Roastery Founder',
    'Pediatric Emergency Nurse',
    'Climate & Agritech Data Scientist',
  ],
  my: [
    'ရေကြောင်းစက်ရုပ် အင်ဂျင်နီယာ',
    'အထူးတန်းကော်ဖီလှော် လုပ်ငန်းရှင်',
    'ကလေးအရေးပေါ် သူနာပြုဆရာမ',
    'စိုက်ပျိုးရေးနှင့် ရာသီဥတု ဒေတာသိပ္ပံပညာရှင်',
  ],
};

export const AiGeneratorModal: React.FC<AiGeneratorModalProps> = ({
  open,
  language,
  timeline,
  onClose,
  onGatesGenerated,
}) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;
  const t = UI_STRINGS[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = prompt.trim();
    if (cleaned.length < 2) {
      setError(
        language === 'my'
          ? 'ကျေးဇူးပြု၍ စိတ်ဝင်စားသော ဘာသာရပ် သို့မဟုတ် အလုပ်အကိုင်ကို ရိုက်ထည့်ပါ။'
          : 'Please type a specific major, skill, or dream career first.'
      );
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const nextAge = STAGE_AGES[timeline.currentStageIndex + 1] ?? Math.min(64, timeline.currentAge + 6);
      const res = await fetch('/api/ai/custom-gates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dreamCareer: cleaned,
          currentAge: timeline.currentAge,
          nextAge,
          currentRole: language === 'my' ? timeline.currentRoleMy : timeline.currentRoleEn,
          netWorthMMK: timeline.netWorthMMK,
          debtMMK: timeline.debtMMK,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Could not generate custom 3D career gates.');
      }
      if (!Array.isArray(data?.gates) || data.gates.length < 3) {
        throw new Error('Unexpected response format from AI generator.');
      }
      onGatesGenerated(data.gates);
      setPrompt('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate custom gates.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-gen-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.80)' }}
    >
      <div className="max-w-lg w-full rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-5 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="ai-gen-title" className="text-lg font-bold text-slate-50 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-sky-400" />
              <span>{t.aiGeneratorTitle}</span>
            </h2>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">{t.aiGeneratorDesc}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Career Generator"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="niche-career-input" className="block text-xs font-semibold text-slate-300">
              {language === 'en' ? 'Major, Skill, or Niche Dream Career' : 'တက္ကသိုလ်ဘာသာရပ် သို့မဟုတ် အိပ်မက်အလုပ်အကိုင်'}
            </label>
            <input
              id="niche-career-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={t.aiGeneratorPlaceholder}
              maxLength={140}
              disabled={loading}
              className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
            />
          </div>

          <div className="space-y-1.5">
            <div className="text-[11px] font-medium text-slate-400">
              {language === 'en' ? 'Quick Ideas:' : 'ဥပမာများ:'}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {EXAMPLE_CAREERS[language].map((idea) => (
                <button
                  key={idea}
                  type="button"
                  disabled={loading}
                  onClick={() => setPrompt(idea)}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 cursor-pointer transition-colors"
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-rose-950/70 border border-rose-500/40 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-sky-400 hover:bg-sky-300 disabled:opacity-60 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.generating}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{t.generateGates}</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
