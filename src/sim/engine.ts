import { STAGE_AGES } from './scenarios';
import type {
  ChoiceGate,
  MilestoneRecord,
  StageOutcomeSummary,
  TimelineState,
  TrajectoryPoint,
} from './types';

export const STUDENT_DEBT_APR = 0.07; // 7% annual student/training loan compounding
export const INVESTMENT_REAL_RETURN = 0.05; // 5% annual real return on positive net savings
export const DEBT_REPAYMENT_SHARE = 0.35; // 35% of annual surplus goes directly to debt paydown

export function clampStat(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function createInitialTimeline(id?: string, title = 'Main Timeline'): TimelineState {
  const safeId = id || `tl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const startAge = STAGE_AGES[0]; // 17
  return {
    id: safeId,
    title,
    branchedFromId: '',
    branchedAtAge: 0,
    currentAge: startAge,
    currentStageIndex: 0,
    currentDistrict: 'high_school_quad',
    currentField: 'general',
    currentRoleEn: 'High School Senior',
    currentRoleMy: 'အထက်တန်းကျောင်းသား',
    currentOutfit: 'student',
    netWorthMMK: 1_000_000, // Realistic family student buffer (10 lakhs MMK)
    debtMMK: 0,
    annualSalaryMMK: 0,
    annualExpensesMMK: 600_000, // Living with family (50k MMK/mo personal expenses)
    skill: 35,
    passion: 60,
    balance: 72,
    stress: 28,
    weeklyHours: 38,
    completed: false,
    history: [],
    trajectory: [
      {
        age: startAge,
        netWorthMMK: 1_000_000,
        debtMMK: 0,
        annualSalaryMMK: 0,
        stress: 28,
        balance: 72,
        roleEn: 'High School Senior',
        roleMy: 'အထက်တန်းကျောင်းသား',
      },
    ],
    updatedAtMs: Date.now(),
  };
}

/**
 * Simulates multi-year MMK financials (tuition upfront, compounding student debt at 7% APR,
 * annual salary minus living expenses, debt service, and 5% real return on positive cash)
 * and updates player stats, district, outfit, history, and trajectory.
 */
export function advanceTimelineWithGate(
  state: TimelineState,
  gate: ChoiceGate
): { nextState: TimelineState; outcome: StageOutcomeSummary } {
  const stageIdx = state.currentStageIndex;
  const fromAge = STAGE_AGES[stageIdx] ?? state.currentAge;
  const toAge = STAGE_AGES[stageIdx + 1] ?? Math.min(64, fromAge + 6);
  const yearsElapsed = Math.max(1, toAge - fromAge);

  const netWorthBeforeMMK = state.netWorthMMK;
  const debtBeforeMMK = state.debtMMK;

  // Separate gross cash assets and debt cleanly so netWorth = cashAssets - debt
  let cashAssets = state.netWorthMMK + state.debtMMK;
  let debt = state.debtMMK + gate.addedDebtMMK;

  // Pay upfront tuition/relocation/setup cost from cash; if cash runs negative, cover shortfall via debt
  cashAssets -= gate.upfrontCostMMK;
  if (cashAssets < 0) {
    debt += Math.abs(cashAssets);
    cashAssets = 0;
  }

  let totalInterestPaidMMK = 0;
  let totalEarnedMMK = 0;
  let totalLivingExpensesMMK = 0;

  // Simulate year-by-year compounding across the stage span
  const intermediatePoints: TrajectoryPoint[] = [];
  const nextSkill = clampStat(state.skill + gate.deltas.skill);
  const nextPassion = clampStat(state.passion + gate.deltas.passion);
  const nextBalance = clampStat(state.balance + gate.deltas.balance);
  const nextStress = clampStat(state.stress + gate.deltas.stress);
  const nextWeeklyHours = clampStat(gate.weeklyHours, 20, 85);

  for (let y = 1; y <= yearsElapsed; y++) {
    // Realistic modest salary progression within a multi-year chapter (+2.5% real/yr when working)
    const yearSalary =
      gate.annualSalaryMMK > 0
        ? Math.round(gate.annualSalaryMMK * Math.pow(1.025, y - 1))
        : 0;
    const yearExpenses = gate.annualExpensesMMK;

    totalEarnedMMK += yearSalary;
    totalLivingExpensesMMK += yearExpenses;

    // Compound existing debt
    const yearInterest = Math.round(debt * STUDENT_DEBT_APR);
    debt += yearInterest;
    totalInterestPaidMMK += yearInterest;

    // Grow positive savings/investments
    if (cashAssets > 0) {
      cashAssets = Math.round(cashAssets * (1 + INVESTMENT_REAL_RETURN));
    }

    const annualCashflow = yearSalary - yearExpenses;
    if (annualCashflow >= 0) {
      // Pay down debt first with dedicated portion (or full debt if small)
      if (debt > 0) {
        const payment = Math.min(debt, Math.round(annualCashflow * DEBT_REPAYMENT_SHARE) + yearInterest);
        const affordablePayment = Math.min(payment, annualCashflow);
        debt = Math.max(0, debt - affordablePayment);
        cashAssets += annualCashflow - affordablePayment;
      } else {
        cashAssets += annualCashflow;
      }
    } else {
      // Deficit year (e.g., studying full time): draw down cash, then borrow remainder
      cashAssets += annualCashflow;
      if (cashAssets < 0) {
        debt += Math.abs(cashAssets);
        cashAssets = 0;
      }
    }

    // Record final year of the stage (and midpoint if span >= 8 years for smoother charts)
    if (y === yearsElapsed || (yearsElapsed >= 8 && y === Math.floor(yearsElapsed / 2))) {
      intermediatePoints.push({
        age: fromAge + y,
        netWorthMMK: Math.round(cashAssets - debt),
        debtMMK: Math.round(debt),
        annualSalaryMMK: yearSalary,
        stress: nextStress,
        balance: nextBalance,
        roleEn: gate.roleTitle.en,
        roleMy: gate.roleTitle.my,
      });
    }
  }

  const finalNetWorth = Math.round(cashAssets - debt);
  const finalDebt = Math.round(debt);
  const nextStageIndex = stageIdx + 1;
  const completed = nextStageIndex >= STAGE_AGES.length - 1;

  const milestone: MilestoneRecord = {
    stageIndex: stageIdx,
    fromAge,
    toAge,
    gateId: gate.id,
    gateTitleEn: gate.title.en,
    gateTitleMy: gate.title.my,
    roleEn: gate.roleTitle.en,
    roleMy: gate.roleTitle.my,
    district: gate.district,
    field: gate.field === 'general' ? state.currentField : gate.field,
    outfit: gate.outfit,
    upfrontCostMMK: gate.upfrontCostMMK,
    addedDebtMMK: gate.addedDebtMMK,
    annualSalaryMMK: gate.annualSalaryMMK,
    annualExpensesMMK: gate.annualExpensesMMK,
    netWorthAfterMMK: finalNetWorth,
    debtAfterMMK: finalDebt,
    skillAfter: nextSkill,
    passionAfter: nextPassion,
    balanceAfter: nextBalance,
    stressAfter: nextStress,
    weeklyHoursAfter: nextWeeklyHours,
    isAiGenerated: gate.isAiGenerated,
  };

  const nextField = gate.field === 'general' ? state.currentField : gate.field;

  // Auto-derive descriptive title once player picks a specialization if still using default title
  let nextTitle = state.title;
  if (
    (state.title === 'Main Timeline' || state.title.startsWith('Timeline ')) &&
    stageIdx === 2
  ) {
    nextTitle = `${gate.roleTitle.en} Path`;
  }

  const nextState: TimelineState = {
    ...state,
    title: nextTitle,
    currentAge: toAge,
    currentStageIndex: nextStageIndex,
    currentDistrict: gate.district,
    currentField: nextField,
    currentRoleEn: gate.roleTitle.en,
    currentRoleMy: gate.roleTitle.my,
    currentOutfit: gate.outfit,
    netWorthMMK: finalNetWorth,
    debtMMK: finalDebt,
    annualSalaryMMK: gate.annualSalaryMMK,
    annualExpensesMMK: gate.annualExpensesMMK,
    skill: nextSkill,
    passion: nextPassion,
    balance: nextBalance,
    stress: nextStress,
    weeklyHours: nextWeeklyHours,
    completed,
    history: [...state.history, milestone].slice(0, 20),
    trajectory: [...state.trajectory, ...intermediatePoints].slice(0, 25),
    updatedAtMs: Date.now(),
  };

  const outcome: StageOutcomeSummary = {
    gate,
    fromAge,
    toAge,
    yearsElapsed,
    netWorthBeforeMMK,
    netWorthAfterMMK: finalNetWorth,
    debtBeforeMMK,
    debtAfterMMK: finalDebt,
    totalInterestPaidMMK: Math.round(totalInterestPaidMMK),
    totalEarnedMMK: Math.round(totalEarnedMMK),
    totalLivingExpensesMMK: Math.round(totalLivingExpensesMMK),
  };

  return { nextState, outcome };
}

/**
 * Rewinds a timeline back to a chosen past age (e.g., Age 19, Age 23, Age 27)
 * and forks a brand-new "What-If" alternate timeline from that exact checkpoint.
 */
export function branchTimelineAtAge(
  source: TimelineState,
  targetAge: number,
  newId?: string
): TimelineState {
  const branchId = newId || `branch_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;

  // Rewinding to Age 17 starts clean from stage 0
  if (targetAge <= STAGE_AGES[0]) {
    const fresh = createInitialTimeline(branchId, `What-If (Age ${STAGE_AGES[0]})`);
    return {
      ...fresh,
      branchedFromId: source.id,
      branchedAtAge: STAGE_AGES[0],
    };
  }

  // Keep milestones that ended at or before targetAge
  const keptHistory = source.history.filter((m) => m.toAge <= targetAge);
  if (keptHistory.length === 0) {
    const fresh = createInitialTimeline(branchId, `What-If (Age ${STAGE_AGES[0]})`);
    return {
      ...fresh,
      branchedFromId: source.id,
      branchedAtAge: STAGE_AGES[0],
    };
  }

  const lastMilestone = keptHistory[keptHistory.length - 1];
  const keptTrajectory = source.trajectory.filter((pt) => pt.age <= lastMilestone.toAge);

  return {
    id: branchId,
    title: `What-If from Age ${lastMilestone.toAge}`,
    branchedFromId: source.id,
    branchedAtAge: lastMilestone.toAge,
    currentAge: lastMilestone.toAge,
    currentStageIndex: lastMilestone.stageIndex + 1,
    currentDistrict: lastMilestone.district,
    currentField: lastMilestone.field,
    currentRoleEn: lastMilestone.roleEn,
    currentRoleMy: lastMilestone.roleMy,
    currentOutfit: lastMilestone.outfit,
    netWorthMMK: lastMilestone.netWorthAfterMMK,
    debtMMK: lastMilestone.debtAfterMMK,
    annualSalaryMMK: lastMilestone.annualSalaryMMK,
    annualExpensesMMK: lastMilestone.annualExpensesMMK,
    skill: lastMilestone.skillAfter,
    passion: lastMilestone.passionAfter,
    balance: lastMilestone.balanceAfter,
    stress: lastMilestone.stressAfter,
    weeklyHours: lastMilestone.weeklyHoursAfter,
    completed: false,
    history: keptHistory,
    trajectory: keptTrajectory.length > 0 ? keptTrajectory : source.trajectory.slice(0, 1),
    updatedAtMs: Date.now(),
  };
}

/**
 * Deterministic realistic sample career timelines so users can inspect
 * Side-by-Side Comparison immediately even on their first visit.
 */
export const SEED_SAMPLE_TIMELINES: TimelineState[] = [
  {
    id: 'sample_surgeon_intl',
    title: 'Sample: Intl Med & Surgical Residency',
    branchedFromId: '',
    branchedAtAge: 0,
    currentAge: 64,
    currentStageIndex: 7,
    currentDistrict: 'medical_plaza',
    currentField: 'medicine',
    currentRoleEn: 'Senior Surgical Director & Mentor',
    currentRoleMy: 'အကြီးတန်း ခွဲစိတ်အထူးကုနှင့် လမ်းညွှန်',
    currentOutfit: 'white_coat',
    netWorthMMK: 580_000_000,
    debtMMK: 0,
    annualSalaryMMK: 54_000_000, // 45 lakhs/mo senior specialist
    annualExpensesMMK: 21_600_000, // 18 lakhs/mo
    skill: 96,
    passion: 84,
    balance: 54,
    stress: 58,
    weeklyHours: 48,
    completed: true,
    isSeedDemo: true,
    updatedAtMs: 1700000000000,
    history: [],
    trajectory: [
      { age: 17, netWorthMMK: 1_000_000, debtMMK: 0, annualSalaryMMK: 0, stress: 28, balance: 72, roleEn: 'High School Senior', roleMy: 'အထက်တန်းကျောင်းသား' },
      { age: 19, netWorthMMK: 100_000, debtMMK: 0, annualSalaryMMK: 0, stress: 40, balance: 64, roleEn: 'STEM Honors Senior', roleMy: 'STEM ဂုဏ်ထူးကျောင်းသား' },
      { age: 23, netWorthMMK: -228_000_000, debtMMK: 228_000_000, annualSalaryMMK: 10_800_000, stress: 54, balance: 60, roleEn: 'Overseas Med Scholar', roleMy: 'နိုင်ငံတကာဆေးကျောင်းသား' },
      { age: 27, netWorthMMK: -292_000_000, debtMMK: 292_000_000, annualSalaryMMK: 7_200_000, stress: 76, balance: 42, roleEn: 'Surgical Resident', roleMy: 'ခွဲစိတ်အလုပ်သင်ဆရာဝန်' },
      { age: 33, netWorthMMK: -168_000_000, debtMMK: 180_000_000, annualSalaryMMK: 30_000_000, stress: 82, balance: 36, roleEn: 'Hospital Attending Surgeon', roleMy: 'ဆေးရုံ ခွဲစိတ်အထူးကု' },
      { age: 41, netWorthMMK: 48_000_000, debtMMK: 0, annualSalaryMMK: 48_000_000, stress: 70, balance: 44, roleEn: 'Senior Specialist Surgeon', roleMy: 'အကြီးတန်း ခွဲစိတ်အထူးကု' },
      { age: 52, netWorthMMK: 310_000_000, debtMMK: 0, annualSalaryMMK: 60_000_000, stress: 64, balance: 48, roleEn: 'Chief of Surgery', roleMy: 'ခွဲစိတ်ဌာနမှူးချုပ်' },
      { age: 64, netWorthMMK: 580_000_000, debtMMK: 0, annualSalaryMMK: 54_000_000, stress: 58, balance: 54, roleEn: 'Senior Surgical Director & Mentor', roleMy: 'အကြီးတန်း ခွဲစိတ်အထူးကုနှင့် လမ်းညွှန်' },
    ],
  },
  {
    id: 'sample_solar_debtfree',
    title: 'Sample: Debt-Free Solar Master (Myanmar)',
    branchedFromId: '',
    branchedAtAge: 0,
    currentAge: 64,
    currentStageIndex: 7,
    currentDistrict: 'trades_yard',
    currentField: 'trades',
    currentRoleEn: 'Solar Energy Contractor & Trainer',
    currentRoleMy: 'ဆိုလာစွမ်းအင် လုပ်ငန်းရှင်နှင့် နည်းပြ',
    currentOutfit: 'hard_hat',
    netWorthMMK: 465_000_000,
    debtMMK: 0,
    annualSalaryMMK: 33_600_000, // 28 lakhs/mo
    annualExpensesMMK: 13_200_000, // 11 lakhs/mo
    skill: 89,
    passion: 88,
    balance: 82,
    stress: 30,
    weeklyHours: 32,
    completed: true,
    isSeedDemo: true,
    updatedAtMs: 1700000000001,
    history: [],
    trajectory: [
      { age: 17, netWorthMMK: 1_000_000, debtMMK: 0, annualSalaryMMK: 0, stress: 28, balance: 72, roleEn: 'High School Senior', roleMy: 'အထက်တန်းကျောင်းသား' },
      { age: 19, netWorthMMK: 2_400_000, debtMMK: 0, annualSalaryMMK: 1_800_000, stress: 32, balance: 74, roleEn: 'Trade Cert Apprentice', roleMy: 'လက်မှုအလုပ်သင်' },
      { age: 23, netWorthMMK: 8_800_000, debtMMK: 0, annualSalaryMMK: 4_800_000, stress: 39, balance: 76, roleEn: 'Paid Technical Apprentice', roleMy: 'လစာရ နည်းပညာအလုပ်သင်' },
      { age: 27, netWorthMMK: 52_000_000, debtMMK: 0, annualSalaryMMK: 16_800_000, stress: 47, balance: 78, roleEn: 'Licensed Solar & Electrical Tech', roleMy: 'လိုင်စင်ရ ဆိုလာပညာရှင်' },
      { age: 33, netWorthMMK: 142_000_000, debtMMK: 0, annualSalaryMMK: 24_000_000, stress: 41, balance: 82, roleEn: 'Solar System Specialist', roleMy: 'ဆိုလာအထူးပြုပညာရှင်' },
      { age: 41, netWorthMMK: 256_000_000, debtMMK: 0, annualSalaryMMK: 36_000_000, stress: 50, balance: 74, roleEn: 'Solar Contracting Founder', roleMy: 'ဆိုလာကန်ထရိုက်လုပ်ငန်းရှင်' },
      { age: 52, netWorthMMK: 374_000_000, debtMMK: 0, annualSalaryMMK: 38_400_000, stress: 40, balance: 80, roleEn: 'Clean Energy Advisor', roleMy: 'စွမ်းအင်အကြံပေး' },
      { age: 64, netWorthMMK: 465_000_000, debtMMK: 0, annualSalaryMMK: 33_600_000, stress: 30, balance: 82, roleEn: 'Solar Energy Contractor & Trainer', roleMy: 'ဆိုလာစွမ်းအင် လုပ်ငန်းရှင်နှင့် နည်းပြ' },
    ],
  },
];
