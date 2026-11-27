import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertTriangle, Compass, Lightbulb } from 'lucide-react';
import type { Language, StageOutcomeSummary, TimelineState } from '../sim/types';
import {
  DISTRICT_LABELS,
  formatMMK,
  formatMonthlyMMK,
  formatNumber,
  OUTFIT_LABELS,
  UI_STRINGS,
} from '../sim/i18n';

interface ConsequenceModalProps {
  outcome: StageOutcomeSummary | null;
  timeline: TimelineState;
  language: Language;
  onContinue: () => void;
}

export const ConsequenceModal: React.FC<ConsequenceModalProps> = ({
  outcome,
  timeline,
  language,
  onContinue,
}) => {
  const [tab, setTab] = useState<'summary' | 'details'>('summary');

  // Reset to clean Quick Summary tab whenever a new outcome opens
  useEffect(() => {
    if (outcome) setTab('summary');
  }, [outcome]);

  if (!outcome) return null;
  const t = UI_STRINGS[language];
  const { gate } = outcome;
  const netDelta = outcome.netWorthAfterMMK - outcome.netWorthBeforeMMK;
  const prosList = gate.consequence.pros[language];
  const consList = gate.consequence.cons[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consequence-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.80)' }}
    >
      <div className="max-w-xl w-full max-h-[90vh] overflow-y-auto custom-scroll rounded-2xl bg-slate-900 border border-slate-700 p-6 sm:p-7 space-y-5 shadow-2xl">
        {/* Clean Header */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-semibold text-amber-400">{t.consequenceTitle}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {t.age} {formatNumber(outcome.fromAge, language)} → {formatNumber(outcome.toAge, language)} ({formatNumber(outcome.yearsElapsed, language)} {t.yearsPassed})
            </span>
          </div>
          <h2 id="consequence-title" className="text-xl sm:text-2xl font-bold text-slate-50 leading-snug">
            {gate.title[language]}
          </h2>
          <p className="text-xs text-slate-400">
            {DISTRICT_LABELS[gate.district][language]} · {OUTFIT_LABELS[gate.outfit][language]}
          </p>
        </div>

        {/* 3 Big, Plain-Language Financial Tiles */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">{t.netWorth}</div>
            <div
              className={`text-base sm:text-lg font-mono font-bold tabular-nums mt-1 whitespace-nowrap ${
                outcome.netWorthAfterMMK >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {formatMMK(outcome.netWorthAfterMMK, language, true)}
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-400 mt-0.5 whitespace-nowrap">
              {netDelta >= 0 ? '+' : ''}
              {formatMMK(netDelta, language, true)}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">{t.salary}</div>
            <div className="text-base sm:text-lg font-mono font-bold tabular-nums text-sky-300 mt-1 whitespace-nowrap">
              {formatMonthlyMMK(gate.annualSalaryMMK, language)}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 whitespace-nowrap">
              {t.expenses}: {formatMonthlyMMK(gate.annualExpensesMMK, language)}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">{t.debt}</div>
            <div
              className={`text-base sm:text-lg font-mono font-bold tabular-nums mt-1 whitespace-nowrap ${
                outcome.debtAfterMMK > 0 ? 'text-amber-400' : 'text-emerald-400'
              }`}
            >
              {outcome.debtAfterMMK > 0
                ? formatMMK(outcome.debtAfterMMK, language, true)
                : t.debtFree}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 whitespace-nowrap">
              {formatNumber(gate.weeklyHours, language)} {t.weeklyHours}
            </div>
          </div>
        </div>

        {/* Progressive Disclosure Tabs: Quick Summary vs Daily Life & Full Stats */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <button
            type="button"
            onClick={() => setTab('summary')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              tab === 'summary'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {t.tabSummary}
          </button>
          <button
            type="button"
            onClick={() => setTab('details')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              tab === 'details'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {t.tabDetails}
          </button>
        </div>

        {/* TAB 1: Calm, Digestible 5-Second Summary */}
        {tab === 'summary' && (
          <div className="space-y-3.5">
            <div className="rounded-xl bg-slate-950/70 border border-emerald-500/25 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.prosHeading}</span>
              </div>
              <p className="text-[15px] text-slate-100 leading-relaxed">
                {prosList[0]}
              </p>
            </div>

            <div className="rounded-xl bg-slate-950/70 border border-amber-500/25 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{t.consHeading}</span>
              </div>
              <p className="text-[15px] text-slate-100 leading-relaxed">
                {consList[0]}
              </p>
            </div>

            <div className="rounded-xl bg-amber-500/10 border border-amber-400/35 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                <Lightbulb className="w-4 h-4 shrink-0" />
                <span>{t.tipHeading}</span>
              </div>
              <p className="text-[15px] text-amber-50 leading-relaxed">
                {gate.consequence.actionableTip[language]}
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Full Lifestyle Reality, All Pros/Cons & Stat Breakdown */}
        {tab === 'details' && (
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-800/60 border border-slate-700/70 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                <Compass className="w-4 h-4 shrink-0" />
                <span>{t.lifestyleHeading}</span>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed">
                {gate.consequence.lifestyleTradeoff[language]}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-950/60 border border-emerald-500/20 p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-emerald-400">{t.allProsHeading}</div>
                <ul className="space-y-1.5 text-sm text-slate-200 leading-relaxed">
                  {prosList.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-slate-950/60 border border-amber-500/20 p-3.5 space-y-1.5">
                <div className="text-xs font-bold text-amber-400">{t.allConsHeading}</div>
                <ul className="space-y-1.5 text-sm text-slate-200 leading-relaxed">
                  {consList.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Clean Life Stat Changes & Interest Paid */}
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-2.5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono tabular-nums">
                <div className={gate.deltas.skill >= 0 ? 'text-sky-300' : 'text-rose-300'}>
                  {t.skill} {gate.deltas.skill >= 0 ? '+' : ''}
                  {formatNumber(gate.deltas.skill, language)}
                </div>
                <div className={gate.deltas.passion >= 0 ? 'text-amber-300' : 'text-rose-300'}>
                  {t.passion} {gate.deltas.passion >= 0 ? '+' : ''}
                  {formatNumber(gate.deltas.passion, language)}
                </div>
                <div className={gate.deltas.balance >= 0 ? 'text-emerald-300' : 'text-rose-300'}>
                  {t.balance} {gate.deltas.balance >= 0 ? '+' : ''}
                  {formatNumber(gate.deltas.balance, language)}
                </div>
                <div className={gate.deltas.stress <= 0 ? 'text-emerald-300' : 'text-orange-300'}>
                  {t.stress} {gate.deltas.stress >= 0 ? '+' : ''}
                  {formatNumber(gate.deltas.stress, language)}
                </div>
              </div>
              {outcome.totalInterestPaidMMK > 0 && (
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-rose-300">
                  <span>{t.interestPaid}</span>
                  <span className="font-mono font-bold tabular-nums">
                    {formatMMK(outcome.totalInterestPaidMMK, language, true)}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Primary Continue CTA */}
        <button
          type="button"
          onClick={onContinue}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-base transition-colors cursor-pointer"
        >
          <span>{timeline.completed ? t.finishRetirement : t.continueRoad}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
