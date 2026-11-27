import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  Globe,
  MessageSquare,
  Pause,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ChoiceGate, Language, TimelineState } from '../sim/types';
import {
  DISTRICT_LABELS,
  formatMMK,
  formatMonthlyMMK,
  formatNumber,
  OUTFIT_LABELS,
  STAGE_TITLES,
  UI_STRINGS,
} from '../sim/i18n';

interface GameHudProps {
  timeline: TimelineState;
  language: Language;
  gates: ChoiceGate[];
  inspectMode: boolean;
  muted: boolean;
  userDisplayName: string | null;
  cloudSyncing: boolean;
  stage2Track: 'stem_med' | 'biz_law' | 'creative_trades' | 'science_tech';
  hasCustomAiGates: boolean;
  dockCollapsed: boolean;
  onToggleDockCollapsed: () => void;
  onToggleLanguage: () => void;
  onToggleInspect: () => void;
  onToggleMute: () => void;
  onOpenCareerMap: () => void;
  onOpenAiGenerator: () => void;
  onOpenAiMentor: () => void;
  onSignIn: () => void;
  onPause: () => void;
  onSelectGateToWalk: (idx: number) => void;
  onChangeStage2Track: (track: 'stem_med' | 'biz_law' | 'creative_trades' | 'science_tech') => void;
  onRestoreCuratedGates: () => void;
}

export const GameHud: React.FC<GameHudProps> = ({
  timeline,
  language,
  gates,
  inspectMode,
  muted,
  stage2Track,
  hasCustomAiGates,
  dockCollapsed,
  onToggleDockCollapsed,
  onToggleLanguage,
  onToggleInspect,
  onToggleMute,
  onOpenCareerMap,
  onOpenAiGenerator,
  onOpenAiMentor,
  onPause,
  onSelectGateToWalk,
  onChangeStage2Track,
  onRestoreCuratedGates,
}) => {
  // Progressive disclosure: hide detailed 4-stat bars by default so HUD stays calm & scannable
  const [showStats, setShowStats] = useState(false);
  const t = UI_STRINGS[language];
  const stageMeta = STAGE_TITLES[Math.min(timeline.currentStageIndex, STAGE_TITLES.length - 1)];

  const statItems = [
    { label: t.skill, value: timeline.skill, color: '#38bdf8' },
    { label: t.passion, value: timeline.passion, color: '#f59e0b' },
    { label: t.balance, value: timeline.balance, color: '#10b981' },
    { label: t.stress, value: timeline.stress, color: timeline.stress >= 70 ? '#ef4444' : '#f97316' },
  ];

  const getGateBadgeValue = (gate: ChoiceGate) => {
    if (gate.addedDebtMMK >= 20_000_000) {
      return `${t.gateDebt} ${formatMMK(gate.addedDebtMMK, language, true)}`;
    }
    if (gate.annualSalaryMMK > 0) {
      return `${t.gateSalary} ${formatMonthlyMMK(gate.annualSalaryMMK, language)}`;
    }
    return `${t.gateCost} ${formatMMK(gate.upfrontCostMMK, language, true)}`;
  };

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-3 sm:p-4">
      {/* TOP BAR: Clean Player Summary | Single-Row Action Bar */}
      <div className="flex items-start justify-between gap-2 sm:gap-3 relative z-20">
        {/* Top-Left Clean, Uncluttered Money & Age Card */}
        <div
          className="pointer-events-auto rounded-2xl border border-slate-700/80 px-3.5 py-2.5 sm:px-4 sm:py-3 w-[235px] sm:w-[300px] shadow-xl"
          style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
        >
          {/* Age & Role */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-amber-400 tabular-nums whitespace-nowrap">
              {t.age} {formatNumber(timeline.currentAge, language)}
            </span>
            <span className="text-[11px] text-slate-400 truncate">
              {DISTRICT_LABELS[timeline.currentDistrict][language]}
            </span>
          </div>
          <div className="text-sm font-bold text-slate-50 truncate mt-0.5">
            {language === 'my' ? timeline.currentRoleMy : timeline.currentRoleEn}
          </div>

          {/* Primary 2-Column Money Readout (Net Worth + Monthly Pay) */}
          <div className="grid grid-cols-2 gap-3 mt-2.5 pt-2.5 border-t border-slate-800">
            <div className="min-w-0">
              <div className="text-[11px] text-slate-400">{t.netWorth}</div>
              <div
                data-testid="hud-networth"
                className={`text-sm sm:text-base font-mono font-bold tabular-nums whitespace-nowrap mt-0.5 ${
                  timeline.netWorthMMK >= 0 ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {formatMMK(timeline.netWorthMMK, language, true)}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[11px] text-slate-400">{t.salary}</div>
              <div className="text-sm sm:text-base font-mono font-bold tabular-nums text-sky-300 whitespace-nowrap mt-0.5">
                {formatMonthlyMMK(timeline.annualSalaryMMK, language)}
              </div>
            </div>
          </div>

          {/* Debt alert row ONLY when player actually carries debt */}
          {timeline.debtMMK > 0 && (
            <div className="flex items-center justify-between gap-2 mt-2 px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs">
              <span className="text-amber-300 font-medium">{t.debt}</span>
              <span
                data-testid="hud-debt"
                className="font-mono font-bold tabular-nums text-amber-300 whitespace-nowrap"
              >
                {formatMMK(timeline.debtMMK, language, true)}
              </span>
            </div>
          )}

          {/* Compact Footer Strip + 1-Click Expandable Life Stats */}
          <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-800/90 text-[11px] text-slate-300">
            <span className="font-mono tabular-nums whitespace-nowrap">
              {formatNumber(timeline.weeklyHours, language)}
              {language === 'en' ? 'h/wk' : ' နာရီ/ပတ်'} · {t.stress}{' '}
              <strong className={timeline.stress >= 70 ? 'text-rose-400' : 'text-slate-100'}>
                {formatNumber(timeline.stress, language)}
              </strong>
            </span>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                setShowStats((v) => !v);
              }}
              aria-expanded={showStats}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3 h-3" />
              <span>{t.statsDetails}</span>
              {showStats ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>

          {/* Expanded Detailed Stats (only shown on click — zero clutter by default!) */}
          {showStats && (
            <div className="mt-2.5 pt-2.5 border-t border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>{t.expenses}</span>
                <span className="font-mono tabular-nums text-slate-200">
                  {formatMonthlyMMK(timeline.annualExpensesMMK, language)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                {statItems.map((s) => (
                  <div key={s.label} className="min-w-0">
                    <div className="flex items-center justify-between gap-1 text-[11px] text-slate-300">
                      <span className="truncate">{s.label}</span>
                      <span className="font-mono tabular-nums font-semibold shrink-0">
                        {formatNumber(s.value, language)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden mt-1">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${s.value}%`, backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Top-Right Single Clean Toolbar (Calm, Spacious, Easy to Scan) */}
        <div className="pointer-events-auto flex flex-wrap lg:flex-nowrap items-center justify-end gap-1.5 max-w-[140px] sm:max-w-none">
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleLanguage();
            }}
            aria-label={language === 'en' ? 'Switch to Burmese' : 'Switch to English'}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-100 border border-slate-700/80 hover:border-amber-400/80 transition-colors cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'en' ? 'မြန်မာ' : 'EN'}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onOpenCareerMap();
            }}
            aria-label={t.careerMap}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-100 border border-slate-700/80 hover:border-emerald-400/80 transition-colors cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">{t.careerMap}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onOpenAiGenerator();
            }}
            aria-label={t.customAiPath}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-100 border border-slate-700/80 hover:border-sky-400/80 transition-colors cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="hidden sm:inline">{t.customAiPath}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onOpenAiMentor();
            }}
            aria-label={t.aiMentor}
            className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold text-slate-100 border border-slate-700/80 hover:border-amber-400/80 transition-colors cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">{t.aiMentor}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleInspect();
            }}
            aria-label={inspectMode ? t.exitInspect : t.inspect360}
            className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              inspectMode
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'text-slate-100 border-slate-700/80 hover:border-amber-400/80'
            }`}
            style={inspectMode ? undefined : { backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{inspectMode ? t.exitInspect : t.inspect360}</span>
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleMute();
            }}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="p-2 rounded-xl text-slate-200 border border-slate-700/80 hover:border-slate-500 transition-colors cursor-pointer"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onPause();
            }}
            aria-label={t.pause}
            className="p-2 rounded-xl text-slate-200 border border-slate-700/80 hover:border-amber-400/80 transition-colors cursor-pointer"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 360° Inspect Mode Banner */}
      {inspectMode && (
        <div className="mx-auto pointer-events-auto relative z-20">
          <div
            className="rounded-xl border border-amber-400/50 px-4 py-2.5 text-center shadow-xl"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.92)' }}
          >
            <div className="text-xs font-bold text-amber-300">
              {OUTFIT_LABELS[timeline.currentOutfit][language]}
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5">{t.inspectHint}</div>
          </div>
        </div>
      )}

      {/* COLLAPSIBLE BOTTOM CHOICE DOCK (Clean, Airy & Easy to Understand) */}
      {!inspectMode && (
        <div
          className={`w-full max-w-4xl flex flex-col relative z-20 ${
            dockCollapsed ? 'items-end sm:items-center sm:mx-auto' : 'items-center mx-auto'
          }`}
        >
          <button
            type="button"
            tabIndex={-1}
            onClick={(e) => {
              e.currentTarget.blur();
              onToggleDockCollapsed();
            }}
            className={`pointer-events-auto flex items-center gap-1.5 px-3.5 py-1.5 border border-slate-700/80 text-xs font-semibold text-slate-100 hover:text-amber-300 cursor-pointer shadow-lg ${
              dockCollapsed ? 'rounded-xl' : 'rounded-t-xl border-b-0'
            }`}
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.92)' }}
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5 text-amber-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            <span>{stageMeta[language]}</span>
          </button>

          {!dockCollapsed && (
            <div
              className="pointer-events-auto w-full rounded-2xl border border-slate-700/80 p-3 sm:p-3.5 shadow-2xl space-y-2.5"
              style={{ backgroundColor: 'rgba(11, 17, 32, 0.93)' }}
            >
              {/* Stage 2 Field Switcher */}
              {timeline.currentStageIndex === 2 && !hasCustomAiGates && (
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
                  <span className="text-xs font-medium text-slate-400">
                    {language === 'en' ? 'Choose Field:' : 'နယ်ပယ်ရွေးရန်:'}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        ['stem_med', 'Medicine', 'ဆေးပညာ'],
                        ['science_tech', 'CS / AI / Science', 'CS / AI / သိပ္ပံ'],
                        ['biz_law', 'Finance & Law', 'ဘဏ္ဍာရေး/ဥပဒေ'],
                        ['creative_trades', 'Trades / Arts', 'လက်မှု/ဒီဇိုင်း'],
                      ] as const
                    ).map(([id, labelEn, labelMy]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onChangeStage2Track(id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                          stage2Track === id
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {language === 'my' ? labelMy : labelEn}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {hasCustomAiGates && (
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800 text-xs">
                  <span className="font-semibold text-sky-300">{t.customBadge}</span>
                  <button
                    type="button"
                    onClick={onRestoreCuratedGates}
                    className="text-slate-300 hover:text-amber-300 underline cursor-pointer"
                  >
                    {t.restoreCurated}
                  </button>
                </div>
              )}

              {/* 3 Airy, Scannable Gate Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {gates.slice(0, 3).map((gate, idx) => (
                  <button
                    key={gate.id}
                    type="button"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onSelectGateToWalk(idx);
                    }}
                    className="text-left rounded-xl border border-slate-700/80 hover:border-amber-400 bg-slate-900/90 px-3.5 py-2.5 transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: gate.accentColor }}
                      >
                        {language === 'en' ? `Gate ${idx + 1}` : `ဂိတ် ${formatNumber(idx + 1, 'my')}`}
                      </span>
                      <span className="text-xs font-mono font-semibold tabular-nums text-amber-300 whitespace-nowrap">
                        {getGateBadgeValue(gate)}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-slate-50 group-hover:text-amber-200 leading-snug mt-1">
                      {gate.title[language]}
                    </div>
                    <div className="text-xs text-slate-400 leading-relaxed mt-1 line-clamp-2">
                      {gate.subtitle[language]}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
