import React from 'react';
import { Globe, Play, Cloud } from 'lucide-react';
import type { AvatarAppearance, HairStyle, Language } from '../sim/types';
import { UI_STRINGS } from '../sim/i18n';

export const SKIN_SWATCHES = ['#f5d0b5', '#e0ac69', '#c68642', '#8d5524', '#5c3824'];
export const HAIR_COLORS = ['#1e293b', '#3b2417', '#7c2d12', '#d97706', '#475569'];
export const ACCENT_COLORS = ['#0284c7', '#059669', '#d97706', '#dc2626', '#7c3aed'];

interface TitleOverlayProps {
  language: Language;
  onToggleLanguage: () => void;
  appearance: AvatarAppearance;
  onChangeAppearance: (next: AvatarAppearance) => void;
  hasSavedProgress: boolean;
  userDisplayName: string | null;
  onSignIn: () => void;
  onStart: () => void;
}

export const TitleOverlay: React.FC<TitleOverlayProps> = ({
  language,
  onToggleLanguage,
  appearance,
  onChangeAppearance,
  hasSavedProgress,
  userDisplayName,
  onSignIn,
  onStart,
}) => {
  const t = UI_STRINGS[language];

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-5 sm:p-8 lg:p-10">
      {/* Top minimal utility row */}
      <div className="flex items-center justify-between gap-4">
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'en' ? 'Switch language to Burmese' : 'Switch language to English'}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-100 border border-slate-600/60 hover:border-amber-400/80 transition-colors cursor-pointer whitespace-nowrap"
            style={{ backgroundColor: 'rgba(11, 17, 32, 0.88)' }}
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'en' ? 'EN / မြန်မာ' : 'မြန်မာ / EN'}</span>
          </button>

          {userDisplayName ? (
            <div
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-emerald-300 border border-emerald-500/35 whitespace-nowrap"
              style={{ backgroundColor: 'rgba(11, 17, 32, 0.88)' }}
            >
              <Cloud className="w-3.5 h-3.5" />
              <span className="max-w-[140px] truncate">{userDisplayName}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-slate-200 border border-slate-600/60 hover:border-sky-400/70 transition-colors cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: 'rgba(11, 17, 32, 0.88)' }}
            >
              <Cloud className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.signInGoogle}</span>
            </button>
          )}
        </div>
      </div>

      {/* Left-third Title Lockup & Character Customizer leaving right/center 3D world open */}
      <div className="max-w-md w-full pointer-events-auto my-auto">
        <div
          className="rounded-2xl border border-slate-700/70 p-6 sm:p-7 space-y-5 shadow-2xl"
          style={{ backgroundColor: 'rgba(11, 17, 32, 0.90)' }}
        >
          {/* Bespoke inline SVG Compass-Avenue Brand Lockup */}
          <div className="flex items-center gap-3.5">
            <svg
              viewBox="0 0 48 48"
              className="w-11 h-11 shrink-0"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="44" height="44" rx="11" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.2" />
              <path d="M13 38L21 12H27L35 38H29L24 21L19 38H13Z" fill="#f8fafc" />
              <path d="M24 9L27.5 16H20.5L24 9Z" fill="#f59e0b" />
              <line x1="24" y1="25" x2="24" y2="37" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="3 3" />
            </svg>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-50 leading-tight">
                {t.brandTitle}
              </h1>
              <p className="text-xs font-medium text-amber-300/90 mt-0.5">
                {language === 'en' ? 'Age 17 → 64 · MMK Life & Career Simulator' : 'အသက် ၁၇ → ၆၄ · ကျပ်ငွေ ဘဝနှင့်အလုပ်အကိုင် စမ်းသပ်ခန်း'}
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">
            {t.tagline}
          </p>

          {/* Compact Live 3D Character Customizer */}
          <div className="pt-3 border-t border-slate-800 space-y-3">
            <div className="text-xs font-semibold text-slate-300">
              {t.customizeCharacter}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Skin */}
              <div className="space-y-1.5">
                <span className="block text-xs text-slate-400">{t.skinTone}</span>
                <div className="flex items-center gap-1.5">
                  {SKIN_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Skin tone ${hex}`}
                      onClick={() => onChangeAppearance({ ...appearance, skin: hex })}
                      className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                        appearance.skin === hex ? 'ring-2 ring-amber-400 scale-110' : 'ring-1 ring-slate-600'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Hair Color */}
              <div className="space-y-1.5">
                <span className="block text-xs text-slate-400">{t.hairColor}</span>
                <div className="flex items-center gap-1.5">
                  {HAIR_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Hair color ${hex}`}
                      onClick={() => onChangeAppearance({ ...appearance, hairColor: hex })}
                      className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                        appearance.hairColor === hex ? 'ring-2 ring-amber-400 scale-110' : 'ring-1 ring-slate-600'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Hair Style */}
              <div className="space-y-1.5">
                <span className="block text-xs text-slate-400">{t.hairStyle}</span>
                <div className="flex items-center gap-1">
                  {(['short', 'bob', 'tied'] as HairStyle[]).map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => onChangeAppearance({ ...appearance, hairStyle: style })}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium capitalize cursor-pointer transition-colors ${
                        appearance.hairStyle === style
                          ? 'bg-amber-400 text-slate-950 font-semibold'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Jacket Accent */}
              <div className="space-y-1.5">
                <span className="block text-xs text-slate-400">{t.accentColor}</span>
                <div className="flex items-center gap-1.5">
                  {ACCENT_COLORS.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      aria-label={`Jacket color ${hex}`}
                      onClick={() => onChangeAppearance({ ...appearance, accentColor: hex })}
                      className={`w-6 h-6 rounded-full cursor-pointer transition-transform ${
                        appearance.accentColor === hex ? 'ring-2 ring-amber-400 scale-110' : 'ring-1 ring-slate-600'
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Start CTA */}
          <button
            type="button"
            data-start="true"
            onClick={onStart}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-base transition-colors cursor-pointer shadow-lg"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>{hasSavedProgress ? t.continueJourney : t.startJourney}</span>
          </button>
        </div>
      </div>

      {/* Flat borderless bottom control hint */}
      <div className="text-center text-xs font-medium text-slate-100/90 hud-text-shadow">
        {t.controlsHint}
      </div>
    </div>
  );
};
