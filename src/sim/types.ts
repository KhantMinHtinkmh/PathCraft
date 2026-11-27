export type Language = 'en' | 'my';

export type DistrictId =
  | 'high_school_quad'
  | 'university_campus'
  | 'medical_plaza'
  | 'tech_campus'
  | 'finance_law'
  | 'creative_studios'
  | 'trades_yard'
  | 'science_observatory'
  | 'startup_civic';

export type OutfitId =
  | 'student'
  | 'grad_cap'
  | 'surgical_scrubs'
  | 'white_coat'
  | 'tech_hoodie'
  | 'exec_suit'
  | 'hard_hat'
  | 'lab_coat'
  | 'chef_toque'
  | 'studio_beret'
  | 'pilot_uniform'
  | 'startup_founder';

export type CareerField =
  | 'general'
  | 'medicine'
  | 'tech'
  | 'finance'
  | 'law'
  | 'creative'
  | 'science'
  | 'trades'
  | 'entrepreneurship';

export type HairStyle = 'short' | 'bob' | 'tied';

export interface AvatarAppearance {
  skin: string;
  hairStyle: HairStyle;
  hairColor: string;
  accentColor: string;
}

export interface LocalizedText {
  en: string;
  my: string;
}

export interface LocalizedList {
  en: string[];
  my: string[];
}

export interface GateConsequence {
  pros: LocalizedList;
  cons: LocalizedList;
  lifestyleTradeoff: LocalizedText;
  actionableTip: LocalizedText;
}

export interface ChoiceGate {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  roleTitle: LocalizedText;
  district: DistrictId;
  outfit: OutfitId;
  field: CareerField;
  accentColor: string;
  upfrontCostMMK: number;
  addedDebtMMK: number;
  annualSalaryMMK: number;
  annualExpensesMMK: number;
  deltas: {
    skill: number;
    passion: number;
    balance: number;
    stress: number;
  };
  weeklyHours: number;
  consequence: GateConsequence;
  isAiGenerated?: boolean;
}

export interface MilestoneRecord {
  stageIndex: number;
  fromAge: number;
  toAge: number;
  gateId: string;
  gateTitleEn: string;
  gateTitleMy: string;
  roleEn: string;
  roleMy: string;
  district: DistrictId;
  field: CareerField;
  outfit: OutfitId;
  upfrontCostMMK: number;
  addedDebtMMK: number;
  annualSalaryMMK: number;
  annualExpensesMMK: number;
  netWorthAfterMMK: number;
  debtAfterMMK: number;
  skillAfter: number;
  passionAfter: number;
  balanceAfter: number;
  stressAfter: number;
  weeklyHoursAfter: number;
  isAiGenerated?: boolean;
}

export interface TrajectoryPoint {
  age: number;
  netWorthMMK: number;
  debtMMK: number;
  annualSalaryMMK: number;
  stress: number;
  balance: number;
  roleEn: string;
  roleMy: string;
}

export interface TimelineState {
  id: string;
  title: string;
  branchedFromId: string;
  branchedAtAge: number;
  currentAge: number;
  currentStageIndex: number;
  currentDistrict: DistrictId;
  currentField: CareerField;
  currentRoleEn: string;
  currentRoleMy: string;
  currentOutfit: OutfitId;
  netWorthMMK: number;
  debtMMK: number;
  annualSalaryMMK: number;
  annualExpensesMMK: number;
  skill: number;
  passion: number;
  balance: number;
  stress: number;
  weeklyHours: number;
  completed: boolean;
  history: MilestoneRecord[];
  trajectory: TrajectoryPoint[];
  updatedAtMs: number;
  isSeedDemo?: boolean;
}

export interface StageOutcomeSummary {
  gate: ChoiceGate;
  fromAge: number;
  toAge: number;
  yearsElapsed: number;
  netWorthBeforeMMK: number;
  netWorthAfterMMK: number;
  debtBeforeMMK: number;
  debtAfterMMK: number;
  totalInterestPaidMMK: number;
  totalEarnedMMK: number;
  totalLivingExpensesMMK: number;
}

export type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';
