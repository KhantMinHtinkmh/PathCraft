import React, { useEffect, useRef, useState } from 'react';
import { Loader2, MessageSquare, Send, X } from 'lucide-react';
import type { Language, TimelineState } from '../sim/types';
import { formatMMK, formatMonthlyMMK, formatNumber, UI_STRINGS } from '../sim/i18n';

interface MentorMessage {
  id: string;
  role: 'user' | 'mentor';
  text: string;
}

interface AiMentorDrawerProps {
  open: boolean;
  language: Language;
  timeline: TimelineState;
  onClose: () => void;
}

const STARTER_QUESTIONS = {
  en: [
    'Is borrowing 140M MMK for an overseas degree worth it in Myanmar?',
    'How can I earn over 15 Lakhs/mo without burning out?',
    'What practical skill should I learn right now at my age?',
  ],
  my: [
    'ပြည်ပဘွဲ့အတွက် ကျပ်သိန်း ၁,၄၀၀ ချေးယူတာ တကယ်တန်ပါသလား?',
    'စိတ်ဖိစီးမှုမများဘဲ တစ်လ ၁၅ သိန်းကျော်ရအောင် ဘယ်လိုလုပ်သင့်လဲ?',
    'ကျွန်တော့်အသက်မှာ ဘယ်လက်တွေ့ကျွမ်းကျင်မှု အရင်လေ့လာသင့်လဲ?',
  ],
};

export const AiMentorDrawer: React.FC<AiMentorDrawerProps> = ({
  open,
  language,
  timeline,
  onClose,
}) => {
  const [messages, setMessages] = useState<MentorMessage[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streaming]);

  if (!open) return null;
  const t = UI_STRINGS[language];

  const askQuestion = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || streaming) return;

    setError(null);
    const userMsg: MentorMessage = { id: `u_${Date.now()}`, role: 'user', text: clean };
    const mentorId = `m_${Date.now() + 1}`;
    setMessages((prev) => [...prev, userMsg, { id: mentorId, role: 'mentor', text: '' }]);
    setInput('');
    setStreaming(true);

    try {
      const res = await fetch('/api/ai/mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: clean,
          language,
          history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          playerState: {
            currentAge: timeline.currentAge,
            currentRole: language === 'my' ? timeline.currentRoleMy : timeline.currentRoleEn,
            currentField: timeline.currentField,
            annualSalaryMMK: timeline.annualSalaryMMK,
            annualExpensesMMK: timeline.annualExpensesMMK,
            netWorthMMK: timeline.netWorthMMK,
            debtMMK: timeline.debtMMK,
            skill: timeline.skill,
            passion: timeline.passion,
            balance: timeline.balance,
            stress: timeline.stress,
            weeklyHours: timeline.weeklyHours,
            recentDecisions: timeline.history.map((h) =>
              language === 'my' ? h.gateTitleMy : h.gateTitleEn
            ),
          },
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error || 'Could not reach AI Reality Mentor.');
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error('Streaming response unavailable.');

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() || '';

        for (const evt of events) {
          const line = evt.trim();
          if (!line.startsWith('data:')) continue;
          const jsonStr = line.slice(5).trim();
          if (!jsonStr) continue;
          const parsed = JSON.parse(jsonStr);
          if (parsed.error) {
            throw new Error(parsed.error);
          }
          if (parsed.chunk) {
            setMessages((prev) =>
              prev.map((m) => (m.id === mentorId ? { ...m, text: m.text + parsed.chunk } : m))
            );
          }
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Mentor response interrupted.';
      setError(msg);
      setMessages((prev) => prev.filter((m) => !(m.id === mentorId && !m.text)));
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mentor-drawer-title"
      className="fixed inset-0 z-40 flex justify-end"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.65)' }}
    >
      <div className="w-full max-w-md h-full bg-slate-900 border-l border-slate-700 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-start justify-between gap-3">
          <div>
            <h2 id="mentor-drawer-title" className="text-base font-bold text-slate-50 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>{t.mentorTitle}</span>
            </h2>
            <p className="text-[11px] text-slate-400 mt-0.5">{t.mentorSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Career Reality Mentor"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grounded Live Player Snapshot Strip */}
        <div className="px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 text-[11px] font-mono tabular-nums text-slate-300 flex flex-wrap gap-x-3 gap-y-1">
          <span>
            {t.age} {formatNumber(timeline.currentAge, language)}
          </span>
          <span className="text-sky-300">
            {t.salary}: {formatMonthlyMMK(timeline.annualSalaryMMK, language)}
          </span>
          <span className="text-amber-300">
            {t.debt}: {formatMMK(timeline.debtMMK, language, true)}
          </span>
          <span className="text-orange-300">
            {t.stress}: {formatNumber(timeline.stress, language)}/100
          </span>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto custom-scroll p-4 space-y-3">
          {messages.length === 0 && (
            <div className="space-y-2.5">
              <div className="text-xs text-slate-400">
                {language === 'en' ? 'Suggested questions for your current stage:' : 'သင့်လက်ရှိအခြေအနေအတွက် မေးနိုင်သောမေးခွန်းများ:'}
              </div>
              {STARTER_QUESTIONS[language].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void askQuestion(q)}
                  className="w-full text-left rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 px-3.5 py-2.5 text-xs text-slate-200 leading-relaxed cursor-pointer transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === 'user'
                  ? 'bg-amber-400/15 border border-amber-400/35 text-amber-50 ml-8'
                  : 'bg-slate-950/80 border border-slate-800 text-slate-200 mr-4'
              }`}
            >
              {m.text || (
                <span className="inline-flex items-center gap-2 text-xs text-slate-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{language === 'en' ? 'Thinking...' : 'စဉ်းစားနေသည်...'}</span>
                </span>
              )}
            </div>
          ))}

          {error && (
            <div className="rounded-lg bg-rose-950/70 border border-rose-500/40 px-3 py-2 text-xs text-rose-200">
              {error}
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void askQuestion(input);
          }}
          className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.mentorPlaceholder}
            disabled={streaming}
            className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
          />
          <button
            type="submit"
            disabled={streaming || !input.trim()}
            aria-label={t.send}
            className="p-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold cursor-pointer"
          >
            {streaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
};
