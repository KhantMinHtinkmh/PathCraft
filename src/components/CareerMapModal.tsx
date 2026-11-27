import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Cloud, GitBranch, LogOut, Trash2, X } from 'lucide-react';
import type { Language, TimelineState } from '../sim/types';
import { DISTRICT_LABELS, formatMMK, formatMonthlyMMK, formatNumber, UI_STRINGS } from '../sim/i18n';

interface CareerMapModalProps {
  open: boolean;
  language: Language;
  activeTimeline: TimelineState;
  savedTimelines: TimelineState[];
  sampleTimelines: TimelineState[];
  userDisplayName: string | null;
  cloudSyncing: boolean;
  onClose: () => void;
  onBranchFromAge: (timeline: TimelineState, age: number) => void;
  onSwitchTimeline: (timelineId: string) => void;
  onDeleteTimeline: (timelineId: string) => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

type MapTab = 'trajectory' | 'compare' | 'saved';

export const CareerMapModal: React.FC<CareerMapModalProps> = ({
  open,
  language,
  activeTimeline,
  savedTimelines,
  sampleTimelines,
  userDisplayName,
  cloudSyncing,
  onClose,
  onBranchFromAge,
  onSwitchTimeline,
  onDeleteTimeline,
  onSignIn,
  onSignOut,
}) => {
  const [tab, setTab] = useState<MapTab>('trajectory');

  const allComparable = useMemo(() => {
    const map = new Map<string, TimelineState>();
    map.set(activeTimeline.id, activeTimeline);
    savedTimelines.forEach((tl) => {
      if (!map.has(tl.id)) map.set(tl.id, tl);
    });
    sampleTimelines.forEach((tl) => {
      if (!map.has(tl.id)) map.set(tl.id, tl);
    });
    return Array.from(map.values());
  }, [activeTimeline, savedTimelines, sampleTimelines]);

  const [compareAId, setCompareAId] = useState<string>(activeTimeline.id);
  const [compareBId, setCompareBId] = useState<string>(
    sampleTimelines[0]?.id || activeTimeline.id
  );

  if (!open) return null;

  const t = UI_STRINGS[language];
  const timelineA = allComparable.find((x) => x.id === compareAId) || allComparable[0];
  const timelineB =
    allComparable.find((x) => x.id === compareBId) ||
    allComparable[1] ||
    allComparable[0];

  // Prepare Recharts data in Millions of MMK (readable axis labels)
  const trajectoryData = activeTimeline.trajectory.map((pt) => ({
    age: pt.age,
    netWorthM: Number((pt.netWorthMMK / 1_000_000).toFixed(1)),
    debtM: Number((pt.debtMMK / 1_000_000).toFixed(1)),
    rawNetWorth: pt.netWorthMMK,
    rawDebt: pt.debtMMK,
  }));

  const compareChartData = (() => {
    const ages = Array.from(
      new Set([
        ...(timelineA?.trajectory.map((p) => p.age) || []),
        ...(timelineB?.trajectory.map((p) => p.age) || []),
      ])
    ).sort((a, b) => a - b);

    return ages.map((age) => {
      const ptA = timelineA?.trajectory.find((p) => p.age === age);
      const ptB = timelineB?.trajectory.find((p) => p.age === age);
      return {
        age,
        netA: ptA ? Number((ptA.netWorthMMK / 1_000_000).toFixed(1)) : null,
        netB: ptB ? Number((ptB.netWorthMMK / 1_000_000).toFixed(1)) : null,
        debtA: ptA ? Number((ptA.debtMMK / 1_000_000).toFixed(1)) : null,
        debtB: ptB ? Number((ptB.debtMMK / 1_000_000).toFixed(1)) : null,
      };
    });
  })();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-map-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.80)' }}
    >
      <div className="max-w-4xl w-full max-h-[90vh] flex flex-col rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-800">
          <div>
            <h2 id="career-map-title" className="text-lg sm:text-xl font-bold text-slate-50">
              {t.careerMap}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {activeTimeline.title} · {t.age} {formatNumber(activeTimeline.currentAge, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Career Map"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs */}
        <div className="flex items-center gap-1 px-6 pt-3 pb-2 border-b border-slate-800 bg-slate-950/40 overflow-x-auto">
          {(
            [
              ['trajectory', t.mapTabTrajectory],
              ['compare', t.mapTabCompare],
              ['saved', t.mapTabSaved],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                tab === id
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto custom-scroll space-y-6 flex-1">
          {tab === 'trajectory' && (
            <>
              {/* Net Worth vs Debt Trajectory Chart */}
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-bold text-slate-100">
                    {language === 'en'
                      ? 'Net Worth vs. Student Debt (Millions MMK)'
                      : 'အသားတင်ပိုင်ဆိုင်မှုနှင့် ကြွေးမြီလမ်းကြောင်း (ကျပ်သန်း)'}
                  </h3>
                  <div className="text-xs font-mono tabular-nums text-slate-400">
                    {t.netWorth}:{' '}
                    <span className={activeTimeline.netWorthMMK >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                      {formatMMK(activeTimeline.netWorthMMK, language, true)}
                    </span>
                  </div>
                </div>

                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trajectoryData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="age" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${t.age} ${v}`} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v}M`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '0.75rem',
                          fontSize: '12px',
                        }}
                        formatter={(val, name) => [
                          formatMMK(Number(val ?? 0) * 1_000_000, language, true),
                          String(name ?? ''),
                        ]}
                        labelFormatter={(age) => `${t.age} ${formatNumber(Number(age), language)}`}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Area
                        type="monotone"
                        dataKey="netWorthM"
                        name={t.netWorth}
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.22}
                        strokeWidth={2.5}
                      />
                      <Area
                        type="monotone"
                        dataKey="debtM"
                        name={t.debt}
                        stroke="#f59e0b"
                        fill="#f59e0b"
                        fillOpacity={0.18}
                        strokeWidth={2.2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chronological Milestones + Rewind / Branch What-If */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-100">
                    {language === 'en'
                      ? 'Career Milestones & What-If Rewind'
                      : 'ဖြတ်သန်းခဲ့သော မှတ်တိုင်များနှင့် နောက်ပြန်လမ်းခွဲရန်'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onBranchFromAge(activeTimeline, 17);
                      onClose();
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-amber-300 cursor-pointer"
                  >
                    <GitBranch className="w-3.5 h-3.5" />
                    <span>{t.branchWhatIf} 17</span>
                  </button>
                </div>

                {activeTimeline.history.length === 0 ? (
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 text-sm text-slate-400">
                    {t.noHistoryYet}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {activeTimeline.history.map((m, idx) => (
                      <div
                        key={`${m.gateId}_${idx}`}
                        className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                            <span className="font-mono font-bold text-amber-400 tabular-nums">
                              {t.age} {formatNumber(m.fromAge, language)} → {formatNumber(m.toAge, language)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{DISTRICT_LABELS[m.district][language]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums text-emerald-400">
                              {formatMMK(m.netWorthAfterMMK, language, true)}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-slate-100">
                            {language === 'my' ? m.gateTitleMy : m.gateTitleEn}
                          </div>
                          <div className="text-xs text-slate-400">
                            {language === 'my' ? m.roleMy : m.roleEn} · {t.salary}:{' '}
                            {formatMonthlyMMK(m.annualSalaryMMK, language)} ·{' '}
                            {m.debtAfterMMK > 0
                              ? `${t.debt}: ${formatMMK(m.debtAfterMMK, language, true)}`
                              : t.debtFree}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onBranchFromAge(activeTimeline, m.toAge);
                            onClose();
                          }}
                          className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-xs font-semibold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <GitBranch className="w-3.5 h-3.5" />
                          <span>
                            {t.branchWhatIf} {formatNumber(m.toAge, language)}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {tab === 'compare' && (
            <div className="space-y-5">
              {/* Selector pair */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="space-y-1.5 block">
                  <span className="text-xs font-semibold text-emerald-400">{t.timelineA}</span>
                  <select
                    value={timelineA?.id || ''}
                    onChange={(e) => setCompareAId(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                  >
                    {allComparable.map((tl) => (
                      <option key={tl.id} value={tl.id}>
                        {tl.title} ({t.age} {tl.currentAge})
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-xs font-semibold text-sky-400">{t.timelineB}</span>
                  <select
                    value={timelineB?.id || ''}
                    onChange={(e) => setCompareBId(e.target.value)}
                    className="w-full rounded-lg bg-slate-950 border border-slate-700 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
                  >
                    {allComparable.map((tl) => (
                      <option key={tl.id} value={tl.id}>
                        {tl.title} ({t.age} {tl.currentAge})
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Dual Net Worth Comparison Chart */}
              <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-4">
                <h3 className="text-sm font-bold text-slate-100 mb-3">
                  {language === 'en'
                    ? 'Side-by-Side Net Worth Trajectory (Millions MMK)'
                    : 'လမ်းကြောင်း ၂ ခု အသားတင်ပိုင်ဆိုင်မှု နှိုင်းယှဉ်ချက် (ကျပ်သန်း)'}
                </h3>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={compareChartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="age" stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${t.age} ${v}`} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v}M`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '0.75rem',
                          fontSize: '12px',
                        }}
                        formatter={(val, name) => [
                          formatMMK(Number(val ?? 0) * 1_000_000, language, true),
                          String(name ?? ''),
                        ]}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line
                        type="monotone"
                        dataKey="netA"
                        name={timelineA?.title || t.timelineA}
                        stroke="#10b981"
                        strokeWidth={2.5}
                        connectNulls
                      />
                      <Line
                        type="monotone"
                        dataKey="netB"
                        name={timelineB?.title || t.timelineB}
                        stroke="#38bdf8"
                        strokeWidth={2.5}
                        connectNulls
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Side-by-Side Metric Table */}
              {timelineA && timelineB && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: t.timelineA, data: timelineA, accent: 'border-emerald-500/40' },
                    { label: t.timelineB, data: timelineB, accent: 'border-sky-500/40' },
                  ].map((col) => (
                    <div
                      key={col.label}
                      className={`rounded-xl bg-slate-950/75 border ${col.accent} p-4 space-y-3`}
                    >
                      <div>
                        <div className="text-xs text-slate-400">{col.label}</div>
                        <div className="text-base font-bold text-slate-50">{col.data.title}</div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {language === 'my' ? col.data.currentRoleMy : col.data.currentRoleEn} · {t.age}{' '}
                          {formatNumber(col.data.currentAge, language)}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-800 text-xs font-mono tabular-nums">
                        <div>
                          <div className="text-slate-400 font-sans">{t.netWorth}</div>
                          <div className="font-bold text-emerald-400">
                            {formatMMK(col.data.netWorthMMK, language, true)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-sans">{t.debt}</div>
                          <div className="font-bold text-amber-400">
                            {formatMMK(col.data.debtMMK, language, true)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-sans">{t.salary}</div>
                          <div className="font-bold text-sky-300">
                            {formatMonthlyMMK(col.data.annualSalaryMMK, language)}
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-sans">{t.weeklyHours}</div>
                          <div className="font-bold text-slate-100">
                            {formatNumber(col.data.weeklyHours, language)} hrs/wk
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-sans">{t.balance}</div>
                          <div className="font-bold text-emerald-300">
                            {formatNumber(col.data.balance, language)}/100
                          </div>
                        </div>
                        <div>
                          <div className="text-slate-400 font-sans">{t.stress}</div>
                          <div className="font-bold text-orange-300">
                            {formatNumber(col.data.stress, language)}/100
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'saved' && (
            <div className="space-y-4">
              {/* Cloud Sync Banner */}
              <div className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
                    <Cloud className={`w-4 h-4 ${userDisplayName ? 'text-emerald-400' : 'text-sky-400'}`} />
                    <span>
                      {userDisplayName
                        ? `${t.signedIn} (${userDisplayName})${cloudSyncing ? ' · Syncing...' : ''}`
                        : t.signInGoogle}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">{t.syncHint}</p>
                </div>

                {userDisplayName ? (
                  <button
                    type="button"
                    onClick={onSignOut}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.signOut}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onSignIn}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <Cloud className="w-3.5 h-3.5" />
                    <span>{t.signInGoogle}</span>
                  </button>
                )}
              </div>

              {/* Saved Timelines List */}
              <div className="space-y-2.5">
                {savedTimelines.map((tl) => {
                  const isActive = tl.id === activeTimeline.id;
                  return (
                    <div
                      key={tl.id}
                      className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        isActive
                          ? 'border-amber-400/70 bg-amber-400/5'
                          : 'border-slate-800 bg-slate-950/60'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-semibold text-slate-100 text-sm truncate">{tl.title}</span>
                          {isActive && <span className="text-amber-400 font-semibold">· {t.active}</span>}
                        </div>
                        <div className="text-xs text-slate-400 font-mono tabular-nums">
                          {t.age} {formatNumber(tl.currentAge, language)} ·{' '}
                          {language === 'my' ? tl.currentRoleMy : tl.currentRoleEn} ·{' '}
                          {formatMMK(tl.netWorthMMK, language, true)}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {!isActive && (
                          <button
                            type="button"
                            onClick={() => {
                              onSwitchTimeline(tl.id);
                              onClose();
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-400 hover:text-slate-950 text-xs font-semibold text-slate-200 cursor-pointer"
                          >
                            {language === 'en' ? 'Load' : 'ဖွင့်မည်'}
                          </button>
                        )}
                        {savedTimelines.length > 1 && (
                          <button
                            type="button"
                            onClick={() => onDeleteTimeline(tl.id)}
                            aria-label={`Delete timeline ${tl.title}`}
                            className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
