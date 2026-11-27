import React from 'react';
import { Compass, Home, Play, RotateCcw } from 'lucide-react';
import type { AvatarAppearance, HairStyle, Language, TimelineState } from '../sim/types';
import { formatMMK, formatMonthlyMMK, formatNumber, UI_STRINGS } from '../sim/i18n';
import { ACCENT_COLORS, HAIR_COLORS, SKIN_SWATCHES } from './TitleOverlay';

interface PauseModalProps {
  open: boolean;
  language: Language;
  appearance: AvatarAppearance;
  onChangeAppearance: (next: AvatarAppearance) => void;
  onResume: () => void;
  onRestart: () => void;
  onTitle: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  open,
  language,
  appearance,
  onChangeAppearance,
  onResume,
  onRestart,
  onTitle,
}) => {
  if (!open) return null;
  const t = UI_STRINGS[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.78)' }}
    >
      <div className="max-w-md w-full rounded-2xl bg-slate-900 border border-slate-700 p-6 space-y-5 shadow-2xl">
        <h2 id="pause-title" className="text-xl font-bold text-slate-50">
          {t.pause}
        </h2>

        {/* Live Character Customizer */}
        <div className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 space-y-3">
          <div className="text-xs font-semibold text-slate-300">{t.customizeCharacter}</div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <span className="block text-[11px] text-slate-400">{t.skinTone}</span>
              <div className="flex gap-1.5">
                {SKIN_SWATCHES.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Skin ${hex}`}
                    onClick={() => onChangeAppearance({ ...appearance, skin: hex })}
                    className={`w-6 h-6 rounded-full cursor-pointer ${
                      appearance.skin === hex ? 'ring-2 ring-amber-400' : 'ring-1 ring-slate-600'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] text-slate-400">{t.hairColor}</span>
              <div className="flex gap-1.5">
                {HAIR_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Hair color ${hex}`}
                    onClick={() => onChangeAppearance({ ...appearance, hairColor: hex })}
                    className={`w-6 h-6 rounded-full cursor-pointer ${
                      appearance.hairColor === hex ? 'ring-2 ring-amber-400' : 'ring-1 ring-slate-600'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] text-slate-400">{t.hairStyle}</span>
              <div className="flex gap-1">
                {(['short', 'bob', 'tied'] as HairStyle[]).map((style) => (
                  <button
                    key={style}
                    type="button"
                    onClick={() => onChangeAppearance({ ...appearance, hairStyle: style })}
                    className={`px-2 py-1 rounded text-xs capitalize cursor-pointer ${
                      appearance.hairStyle === style
                        ? 'bg-amber-400 text-slate-950 font-semibold'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <span className="block text-[11px] text-slate-400">{t.accentColor}</span>
              <div className="flex gap-1.5">
                {ACCENT_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Jacket ${hex}`}
                    onClick={() => onChangeAppearance({ ...appearance, accentColor: hex })}
                    className={`w-6 h-6 rounded-full cursor-pointer ${
                      appearance.accentColor === hex ? 'ring-2 ring-amber-400' : 'ring-1 ring-slate-600'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{t.resume}</span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onRestart}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t.restart}</span>
            </button>
            <button
              type="button"
              onClick={onTitle}
              className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t.backToTitle}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface LegacySummaryModalProps {
  open: boolean;
  language: Language;
  timeline: TimelineState;
  onOpenCareerMap: () => void;
  onStartFresh: () => void;
}

export const LegacySummaryModal: React.FC<LegacySummaryModalProps> = ({
  open,
  language,
  timeline,
  onOpenCareerMap,
  onStartFresh,
}) => {
  if (!open) return null;
  const t = UI_STRINGS[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legacy-title"
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(2, 6, 23, 0.82)' }}
    >
      <div className="max-w-xl w-full rounded-2xl bg-slate-900 border border-amber-400/45 p-6 sm:p-7 space-y-5 shadow-2xl">
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-amber-400">{timeline.title}</div>
          <h2 id="legacy-title" className="text-2xl font-extrabold text-slate-50">
            {t.legacyTitle}
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">{t.legacySubtitle}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 rounded-xl bg-slate-950/85 border border-slate-800 p-4 font-mono tabular-nums">
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.netWorth}</div>
            <div className={`text-base font-bold ${timeline.netWorthMMK >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatMMK(timeline.netWorthMMK, language, true)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.debt}</div>
            <div className="text-base font-bold text-amber-400">
              {formatMMK(timeline.debtMMK, language, true)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.salary}</div>
            <div className="text-base font-bold text-sky-300">
              {formatMonthlyMMK(timeline.annualSalaryMMK, language)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.skill}</div>
            <div className="text-base font-bold text-slate-100">
              {formatNumber(timeline.skill, language)}/100
            </div>
          </div>
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.balance}</div>
            <div className="text-base font-bold text-emerald-300">
              {formatNumber(timeline.balance, language)}/100
            </div>
          </div>
          <div>
            <div className="text-[11px] font-sans text-slate-400">{t.stress}</div>
            <div className="text-base font-bold text-orange-300">
              {formatNumber(timeline.stress, language)}/100
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onOpenCareerMap}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm cursor-pointer"
          >
            <Compass className="w-4 h-4" />
            <span>{t.openMapCompare}</span>
          </button>
          <button
            type="button"
            data-start="true"
            onClick={onStartFresh}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.startWhatIf}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
