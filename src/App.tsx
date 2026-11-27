import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { ErrorBoundary } from './components/ErrorBoundary';
import { TitleOverlay } from './components/TitleOverlay';
import { GameHud } from './components/GameHud';
import { VirtualThumbstick } from './components/VirtualThumbstick';
import { ConsequenceModal } from './components/ConsequenceModal';
import { CareerMapModal } from './components/CareerMapModal';
import { AiGeneratorModal } from './components/AiGeneratorModal';
import { AiMentorDrawer } from './components/AiMentorDrawer';
import { LegacySummaryModal, PauseModal } from './components/PauseAndSummaryModals';
import { WorldCanvas } from './three/WorldCanvas';
import {
  advanceTimelineWithGate,
  branchTimelineAtAge,
  createInitialTimeline,
  SEED_SAMPLE_TIMELINES,
} from './sim/engine';
import { getGatesForStage } from './sim/scenarios';
import type {
  AvatarAppearance,
  ChoiceGate,
  GamePhase,
  Language,
  StageOutcomeSummary,
  TimelineState,
} from './sim/types';
import {
  deleteTimelineFromCloud,
  saveTimelineToCloud,
  signInWithGoogle,
  signOutGoogle,
  subscribeAuth,
  subscribeUserTimelines,
} from './lib/firebase';

const STORAGE_KEYS = {
  lang: 'pathcraft_lang_v1',
  avatar: 'pathcraft_avatar_v1',
  timelines: 'pathcraft_timelines_v1',
  activeId: 'pathcraft_active_timeline_v1',
};

const DEFAULT_AVATAR: AvatarAppearance = {
  skin: '#e0ac69',
  hairStyle: 'short',
  hairColor: '#1e293b',
  accentColor: '#0284c7',
};

function loadLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.lang);
    return saved === 'my' ? 'my' : 'en';
  } catch {
    return 'en';
  }
}

function loadAvatar(): AvatarAppearance {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.avatar);
    if (!raw) return DEFAULT_AVATAR;
    const parsed = JSON.parse(raw);
    return {
      skin: parsed.skin || DEFAULT_AVATAR.skin,
      hairStyle: parsed.hairStyle || DEFAULT_AVATAR.hairStyle,
      hairColor: parsed.hairColor || DEFAULT_AVATAR.hairColor,
      accentColor: parsed.accentColor || DEFAULT_AVATAR.accentColor,
    };
  } catch {
    return DEFAULT_AVATAR;
  }
}

function loadLocalTimelines(): TimelineState[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.timelines);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function PathCraftApp() {
  const [language, setLanguage] = useState<Language>(loadLanguage);
  const [appearance, setAppearance] = useState<AvatarAppearance>(loadAvatar);

  const initialTimelines = useMemo(() => {
    const loaded = loadLocalTimelines();
    return loaded.length > 0 ? loaded : [createInitialTimeline('tl_main_1', 'Main Timeline')];
  }, []);

  const [savedTimelines, setSavedTimelines] = useState<TimelineState[]>(initialTimelines);
  const [activeTimelineId, setActiveTimelineId] = useState<string>(() => {
    try {
      const storedId = localStorage.getItem(STORAGE_KEYS.activeId);
      if (storedId && initialTimelines.some((t) => t.id === storedId)) return storedId;
    } catch {
      // ignore
    }
    return initialTimelines[0].id;
  });

  const activeTimeline = useMemo(
    () => savedTimelines.find((t) => t.id === activeTimelineId) || savedTimelines[0],
    [savedTimelines, activeTimelineId]
  );

  // Support ?autostart=1 for automated testing & quick-launch links
  const [phase, setPhase] = useState<GamePhase>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'playing';
    }
    return 'title';
  });

  const [inspectMode, setInspectMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [stage2Track, setStage2Track] = useState<'stem_med' | 'biz_law' | 'creative_trades' | 'science_tech'>('science_tech');
  const [customAiGates, setCustomAiGates] = useState<ChoiceGate[] | null>(null);
  const [pendingOutcome, setPendingOutcome] = useState<StageOutcomeSummary | null>(null);
  const [careerMapOpen, setCareerMapOpen] = useState(false);
  const [aiGenOpen, setAiGenOpen] = useState(false);
  const [aiMentorOpen, setAiMentorOpen] = useState(false);
  const [walkTargetGateIndex, setWalkTargetGateIndex] = useState<number | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Firebase Auth & Cloud Sync state
  const [user, setUser] = useState<User | null>(null);
  const [cloudSyncing, setCloudSyncing] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const joystickRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Mirror state machine to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = pendingOutcome ? 'consequence' : phase;
  }, [phase, pendingOutcome]);

  // Auto-collapse bottom dock on narrow mobile viewports so virtual thumbstick never overlaps
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) {
        setDockCollapsed(true);
      } else {
        setDockCollapsed(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Persist language, avatar, and local timelines cleanly
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // ignore
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.avatar, JSON.stringify(appearance));
    } catch {
      // ignore
    }
  }, [appearance]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.timelines, JSON.stringify(savedTimelines));
      localStorage.setItem(STORAGE_KEYS.activeId, activeTimeline.id);
    } catch {
      // ignore
    }
  }, [savedTimelines, activeTimeline.id]);

  // Subscribe to Firebase Auth & Cloud Firestore Timelines
  useEffect(() => {
    const unsubAuth = subscribeAuth((authUser) => {
      setUser(authUser);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    if (!user || !user.emailVerified) return;
    const unsubTimelines = subscribeUserTimelines(
      user,
      (cloudTimelines) => {
        if (cloudTimelines.length === 0) return;
        setSavedTimelines((localList) => {
          const merged = new Map<string, TimelineState>();
          localList.forEach((tl) => merged.set(tl.id, tl));
          cloudTimelines.forEach((ctl) => {
            const existing = merged.get(ctl.id);
            if (!existing || ctl.updatedAtMs >= existing.updatedAtMs) {
              merged.set(ctl.id, ctl);
            }
          });
          return Array.from(merged.values()).sort((a, b) => b.updatedAtMs - a.updatedAtMs);
        });
      },
      (err) => {
        console.error('Cloud timeline sync error:', err.message);
      }
    );
    return () => unsubTimelines();
  }, [user]);

  const syncTimeline = useCallback(
    async (timelineToSync: TimelineState) => {
      if (!user || !user.emailVerified) return;
      setCloudSyncing(true);
      try {
        await saveTimelineToCloud(user, timelineToSync, language, appearance);
      } catch (err) {
        console.error('Failed to auto-sync timeline:', err);
      } finally {
        setCloudSyncing(false);
      }
    },
    [user, language, appearance]
  );

  // Active 3 gates for current stage (either AI-generated custom niche gates or curated branching gates)
  const activeGates = useMemo(() => {
    if (customAiGates && customAiGates.length === 3) return customAiGates;
    return getGatesForStage(activeTimeline.currentStageIndex, activeTimeline, stage2Track);
  }, [customAiGates, activeTimeline, stage2Track]);

  // Keep Stage 2 default track aligned when entering Stage 2
  useEffect(() => {
    if (activeTimeline.currentStageIndex === 2) {
      if (activeTimeline.currentField === 'medicine') setStage2Track('stem_med');
      else if (activeTimeline.currentField === 'finance' || activeTimeline.currentField === 'law')
        setStage2Track('biz_law');
      else if (activeTimeline.currentField === 'creative' || activeTimeline.currentField === 'trades')
        setStage2Track('creative_trades');
      else setStage2Track('science_tech');
    }
  }, [activeTimeline.currentStageIndex, activeTimeline.currentField]);

  const modalOpen = Boolean(pendingOutcome || careerMapOpen || aiGenOpen || aiMentorOpen);

  // Global keyboard shortcuts: Enter/Space on title, Escape/P for Pause, I for 360° Inspect
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (phase === 'title' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        setPhase(activeTimeline.completed ? 'gameover' : 'playing');
        return;
      }

      if (e.code === 'Escape') {
        if (careerMapOpen) {
          setCareerMapOpen(false);
        } else if (aiGenOpen) {
          setAiGenOpen(false);
        } else if (aiMentorOpen) {
          setAiMentorOpen(false);
        } else if (inspectMode) {
          setInspectMode(false);
        } else if (phase === 'playing' && !pendingOutcome) {
          setPhase('paused');
        } else if (phase === 'paused') {
          setPhase('playing');
        }
        return;
      }

      if (e.code === 'KeyP' && !modalOpen) {
        if (phase === 'playing') setPhase('paused');
        else if (phase === 'paused') setPhase('playing');
      }

      if (e.code === 'KeyI' && phase === 'playing' && !modalOpen) {
        setInspectMode((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, modalOpen, careerMapOpen, aiGenOpen, aiMentorOpen, inspectMode, pendingOutcome, activeTimeline.completed]);

  const handleStart = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setPhase(activeTimeline.completed ? 'gameover' : 'playing');
  }, [activeTimeline.completed]);

  const handleGateEntered = useCallback(
    (gateIdx: number) => {
      const chosenGate = activeGates[gateIdx];
      if (!chosenGate) return;

      const { nextState, outcome } = advanceTimelineWithGate(activeTimeline, chosenGate);
      setSavedTimelines((prev) =>
        prev.map((tl) => (tl.id === nextState.id ? nextState : tl))
      );
      setPendingOutcome(outcome);
      setCustomAiGates(null);
      setWalkTargetGateIndex(null);
      void syncTimeline(nextState);
    },
    [activeGates, activeTimeline, syncTimeline]
  );

  const handleContinueAfterConsequence = useCallback(() => {
    setPendingOutcome(null);
    setResetSignal((s) => s + 1);
    if (activeTimeline.completed) {
      setPhase('gameover');
    }
  }, [activeTimeline.completed]);

  const handleBranchFromAge = useCallback(
    (source: TimelineState, age: number) => {
      const branched = branchTimelineAtAge(source, age);
      setSavedTimelines((prev) => [branched, ...prev]);
      setActiveTimelineId(branched.id);
      setCustomAiGates(null);
      setPendingOutcome(null);
      setInspectMode(false);
      setPhase('playing');
      setResetSignal((s) => s + 1);
      void syncTimeline(branched);
    },
    [syncTimeline]
  );

  const handleStartFreshTimeline = useCallback(() => {
    const fresh = createInitialTimeline(
      undefined,
      `Timeline ${savedTimelines.length + 1}`
    );
    setSavedTimelines((prev) => [fresh, ...prev]);
    setActiveTimelineId(fresh.id);
    setCustomAiGates(null);
    setPendingOutcome(null);
    setInspectMode(false);
    setPhase('playing');
    setResetSignal((s) => s + 1);
    void syncTimeline(fresh);
  }, [savedTimelines.length, syncTimeline]);

  const handleDeleteTimeline = useCallback(
    (id: string) => {
      setSavedTimelines((prev) => {
        const remaining = prev.filter((tl) => tl.id !== id);
        if (remaining.length === 0) {
          const fresh = createInitialTimeline('tl_main_1', 'Main Timeline');
          setActiveTimelineId(fresh.id);
          return [fresh];
        }
        if (id === activeTimelineId) {
          setActiveTimelineId(remaining[0].id);
        }
        return remaining;
      });
      if (user && user.emailVerified) {
        void deleteTimelineFromCloud(user, id).catch((e) => console.error(e));
      }
    },
    [activeTimelineId, user]
  );

  const handleSignIn = useCallback(async () => {
    setAuthError(null);
    try {
      const signedUser = await signInWithGoogle();
      setUser(signedUser);
      await saveTimelineToCloud(signedUser, activeTimeline, language, appearance);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In cancelled.';
      setAuthError(msg);
      window.setTimeout(() => setAuthError(null), 5000);
    }
  }, [activeTimeline, language, appearance]);

  const handleSignOut = useCallback(async () => {
    await signOutGoogle();
    setUser(null);
  }, []);

  return (
    <main className="relative w-full h-full overflow-hidden bg-slate-950">
      {/* Isolated Full-Viewport 3D Three.js World Canvas */}
      <WorldCanvas
        phase={phase}
        district={activeTimeline.currentDistrict}
        outfit={activeTimeline.currentOutfit}
        appearance={appearance}
        gates={activeGates}
        language={language}
        inspectMode={inspectMode}
        modalOpen={modalOpen || phase === 'paused' || phase === 'gameover'}
        muted={muted}
        walkTargetGateIndex={walkTargetGateIndex}
        joystickRef={joystickRef}
        resetSignal={resetSignal}
        onGateEntered={handleGateEntered}
        onClearWalkTarget={() => setWalkTargetGateIndex(null)}
      />

      {/* Non-intrusive transient auth notice if popup blocked */}
      {authError && (
        <div
          role="alert"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-rose-950 border border-rose-500/50 px-4 py-2 text-xs text-rose-100 shadow-xl"
        >
          {authError}
        </div>
      )}

      {/* Title Screen Overlay */}
      {phase === 'title' && (
        <TitleOverlay
          language={language}
          onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'my' : 'en'))}
          appearance={appearance}
          onChangeAppearance={setAppearance}
          hasSavedProgress={activeTimeline.history.length > 0}
          userDisplayName={user?.displayName || null}
          onSignIn={() => void handleSignIn()}
          onStart={handleStart}
        />
      )}

      {/* Active Gameplay HUD & Mobile Virtual Thumbstick */}
      {phase === 'playing' && (
        <>
          <GameHud
            timeline={activeTimeline}
            language={language}
            gates={activeGates}
            inspectMode={inspectMode}
            muted={muted}
            userDisplayName={user?.displayName || null}
            cloudSyncing={cloudSyncing}
            stage2Track={stage2Track}
            hasCustomAiGates={Boolean(customAiGates)}
            dockCollapsed={dockCollapsed}
            onToggleDockCollapsed={() => setDockCollapsed((v) => !v)}
            onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'my' : 'en'))}
            onToggleInspect={() => setInspectMode((v) => !v)}
            onToggleMute={() => setMuted((m) => !m)}
            onOpenCareerMap={() => setCareerMapOpen(true)}
            onOpenAiGenerator={() => setAiGenOpen(true)}
            onOpenAiMentor={() => setAiMentorOpen(true)}
            onSignIn={() => void handleSignIn()}
            onPause={() => setPhase('paused')}
            onSelectGateToWalk={(idx) => setWalkTargetGateIndex(idx)}
            onChangeStage2Track={(track) => setStage2Track(track)}
            onRestoreCuratedGates={() => setCustomAiGates(null)}
          />
          <VirtualThumbstick
            joystickRef={joystickRef}
            visible={!modalOpen && !inspectMode && dockCollapsed}
          />
        </>
      )}

      {/* Real-World Consequence Card after walking through a 3D gate */}
      <ConsequenceModal
        outcome={pendingOutcome}
        timeline={activeTimeline}
        language={language}
        onContinue={handleContinueAfterConsequence}
      />

      {/* Career Map, Net Worth vs Debt Charts, What-If Rewind & Side-by-Side Comparison */}
      <CareerMapModal
        open={careerMapOpen}
        language={language}
        activeTimeline={activeTimeline}
        savedTimelines={savedTimelines}
        sampleTimelines={SEED_SAMPLE_TIMELINES}
        userDisplayName={user?.displayName || null}
        cloudSyncing={cloudSyncing}
        onClose={() => setCareerMapOpen(false)}
        onBranchFromAge={handleBranchFromAge}
        onSwitchTimeline={(id) => {
          setActiveTimelineId(id);
          const found = savedTimelines.find((t) => t.id === id);
          setCustomAiGates(null);
          setPendingOutcome(null);
          setResetSignal((s) => s + 1);
          setPhase(found?.completed ? 'gameover' : 'playing');
        }}
        onDeleteTimeline={handleDeleteTimeline}
        onSignIn={() => void handleSignIn()}
        onSignOut={() => void handleSignOut()}
      />

      {/* AI Custom Niche Career Generator */}
      <AiGeneratorModal
        open={aiGenOpen}
        language={language}
        timeline={activeTimeline}
        onClose={() => setAiGenOpen(false)}
        onGatesGenerated={(gates) => {
          setCustomAiGates(gates);
          setWalkTargetGateIndex(null);
        }}
      />

      {/* Streaming AI Career Reality Mentor */}
      <AiMentorDrawer
        open={aiMentorOpen}
        language={language}
        timeline={activeTimeline}
        onClose={() => setAiMentorOpen(false)}
      />

      {/* Pause Modal */}
      <PauseModal
        open={phase === 'paused'}
        language={language}
        appearance={appearance}
        onChangeAppearance={setAppearance}
        onResume={() => setPhase('playing')}
        onRestart={handleStartFreshTimeline}
        onTitle={() => {
          setInspectMode(false);
          setPhase('title');
        }}
      />

      {/* Age 64 Retirement & Legacy Reflection Modal */}
      <LegacySummaryModal
        open={phase === 'gameover'}
        language={language}
        timeline={activeTimeline}
        onOpenCareerMap={() => setCareerMapOpen(true)}
        onStartFresh={handleStartFreshTimeline}
      />
    </main>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PathCraftApp />
    </ErrorBoundary>
  );
}
