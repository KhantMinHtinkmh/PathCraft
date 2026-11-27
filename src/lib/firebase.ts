import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type { AvatarAppearance, Language, TimelineState } from '../sim/types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export function subscribeAuth(callback: (user: User | null) => void): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutGoogle(): Promise<void> {
  await signOut(auth);
}

function clampString(val: string, maxLen: number, fallback = 'default'): string {
  const trimmed = String(val || '').trim();
  if (!trimmed) return fallback.slice(0, maxLen);
  return trimmed.slice(0, maxLen);
}

export function sanitizeId(id: string): string {
  const cleaned = String(id || '').replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 128);
  return cleaned.length > 0 ? cleaned : `tl_${Date.now()}`;
}

export async function ensureUserProfile(
  user: User,
  language: Language,
  avatar: AvatarAppearance,
  activeTimelineId: string
): Promise<void> {
  const userPath = `users/${user.uid}`;
  const ref = doc(db, 'users', user.uid);
  const safeTimelineId = sanitizeId(activeTimelineId);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ownerId: user.uid,
        displayName: clampString(user.displayName || 'Explorer', 80, 'Explorer'),
        language,
        avatarSkin: clampString(avatar.skin, 24, '#e0ac69'),
        avatarHairStyle: clampString(avatar.hairStyle, 24, 'short'),
        avatarHairColor: clampString(avatar.hairColor, 24, '#1e293b'),
        avatarAccentColor: clampString(avatar.accentColor, 24, '#0ea5e9'),
        activeTimelineId: safeTimelineId,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        displayName: clampString(user.displayName || 'Explorer', 80, 'Explorer'),
        language,
        avatarSkin: clampString(avatar.skin, 24, '#e0ac69'),
        avatarHairStyle: clampString(avatar.hairStyle, 24, 'short'),
        avatarHairColor: clampString(avatar.hairColor, 24, '#1e293b'),
        avatarAccentColor: clampString(avatar.accentColor, 24, '#0ea5e9'),
        activeTimelineId: safeTimelineId,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export function buildFirestoreTimelinePayload(
  userId: string,
  timeline: TimelineState,
  language: Language
) {
  const safeId = sanitizeId(timeline.id);
  return {
    id: safeId,
    ownerId: userId,
    title: clampString(timeline.title, 120, 'My Career Path'),
    language,
    branchedFromId: timeline.branchedFromId ? sanitizeId(timeline.branchedFromId) : '',
    branchedAtAge: Math.max(0, Math.min(70, Math.round(timeline.branchedAtAge || 0))),
    currentAge: Math.max(17, Math.min(70, Math.round(timeline.currentAge))),
    currentStageIndex: Math.max(0, Math.min(12, Math.round(timeline.currentStageIndex))),
    currentDistrict: clampString(timeline.currentDistrict, 48, 'high_school_quad'),
    currentField: clampString(timeline.currentField, 48, 'general'),
    currentRoleEn: clampString(timeline.currentRoleEn, 100, 'High School Senior'),
    currentRoleMy: clampString(timeline.currentRoleMy, 160, 'အထက်တန်းကျောင်းသား'),
    currentOutfit: clampString(timeline.currentOutfit, 48, 'student'),
    netWorthMMK: Math.round(timeline.netWorthMMK),
    debtMMK: Math.max(0, Math.round(timeline.debtMMK)),
    annualSalaryMMK: Math.max(0, Math.round(timeline.annualSalaryMMK)),
    annualExpensesMMK: Math.max(0, Math.round(timeline.annualExpensesMMK)),
    skill: Math.max(0, Math.min(100, Math.round(timeline.skill))),
    passion: Math.max(0, Math.min(100, Math.round(timeline.passion))),
    balance: Math.max(0, Math.min(100, Math.round(timeline.balance))),
    stress: Math.max(0, Math.min(100, Math.round(timeline.stress))),
    weeklyHours: Math.max(10, Math.min(100, Math.round(timeline.weeklyHours))),
    completed: Boolean(timeline.completed),
    history: timeline.history.slice(0, 20),
    trajectory: timeline.trajectory.slice(0, 25),
  };
}

export async function saveTimelineToCloud(
  user: User,
  timeline: TimelineState,
  language: Language,
  avatar: AvatarAppearance
): Promise<void> {
  if (!user.emailVerified) return;
  const safeId = sanitizeId(timeline.id);
  const path = `users/${user.uid}/timelines/${safeId}`;
  await ensureUserProfile(user, language, avatar, safeId);

  const ref = doc(db, 'users', user.uid, 'timelines', safeId);
  const payload = buildFirestoreTimelinePayload(user.uid, timeline, language);

  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data();
      if (existingData?.completed === true) {
        // Terminal state lock: only title/language/updatedAt allowed once completed
        await updateDoc(ref, {
          title: payload.title,
          language: payload.language,
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, {
          title: payload.title,
          language: payload.language,
          currentAge: payload.currentAge,
          currentStageIndex: payload.currentStageIndex,
          currentDistrict: payload.currentDistrict,
          currentField: payload.currentField,
          currentRoleEn: payload.currentRoleEn,
          currentRoleMy: payload.currentRoleMy,
          currentOutfit: payload.currentOutfit,
          netWorthMMK: payload.netWorthMMK,
          debtMMK: payload.debtMMK,
          annualSalaryMMK: payload.annualSalaryMMK,
          annualExpensesMMK: payload.annualExpensesMMK,
          skill: payload.skill,
          passion: payload.passion,
          balance: payload.balance,
          stress: payload.stress,
          weeklyHours: payload.weeklyHours,
          completed: payload.completed,
          history: payload.history,
          trajectory: payload.trajectory,
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeUserTimelines(
  user: User,
  onTimelines: (timelines: TimelineState[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const path = `users/${user.uid}/timelines`;
  const q = query(
    collection(db, 'users', user.uid, 'timelines'),
    where('ownerId', '==', user.uid)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const list: TimelineState[] = snapshot.docs.map((d) => {
        const data = d.data();
        const updatedMs =
          data.updatedAt && typeof data.updatedAt.toMillis === 'function'
            ? data.updatedAt.toMillis()
            : Date.now();
        return {
          id: String(data.id || d.id),
          title: String(data.title || 'Saved Timeline'),
          branchedFromId: String(data.branchedFromId || ''),
          branchedAtAge: Number(data.branchedAtAge || 0),
          currentAge: Number(data.currentAge || 17),
          currentStageIndex: Number(data.currentStageIndex || 0),
          currentDistrict: data.currentDistrict || 'high_school_quad',
          currentField: data.currentField || 'general',
          currentRoleEn: String(data.currentRoleEn || 'High School Senior'),
          currentRoleMy: String(data.currentRoleMy || 'အထက်တန်းကျောင်းသား'),
          currentOutfit: data.currentOutfit || 'student',
          netWorthMMK: Number(data.netWorthMMK || 0),
          debtMMK: Number(data.debtMMK || 0),
          annualSalaryMMK: Number(data.annualSalaryMMK || 0),
          annualExpensesMMK: Number(data.annualExpensesMMK || 0),
          skill: Number(data.skill || 35),
          passion: Number(data.passion || 60),
          balance: Number(data.balance || 72),
          stress: Number(data.stress || 28),
          weeklyHours: Number(data.weeklyHours || 38),
          completed: Boolean(data.completed),
          history: Array.isArray(data.history) ? data.history : [],
          trajectory: Array.isArray(data.trajectory) ? data.trajectory : [],
          updatedAtMs: updatedMs,
        };
      });
      list.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
      onTimelines(list);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) onError(wrapped);
      }
    }
  );
}

export async function deleteTimelineFromCloud(user: User, timelineId: string): Promise<void> {
  const safeId = sanitizeId(timelineId);
  const path = `users/${user.uid}/timelines/${safeId}`;
  try {
    await deleteDoc(doc(db, 'users', user.uid, 'timelines', safeId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
