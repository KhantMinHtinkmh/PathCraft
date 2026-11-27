import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceTimelineWithGate,
  branchTimelineAtAge,
  createInitialTimeline,
} from './engine';
import {
  getGatesForStage,
  STAGE_0_HIGH_SCHOOL_GATES,
  STAGE_1_POSTGRAD_GATES,
} from './scenarios';
import { formatMMK, formatMonthlyMMK, toMyanmarDigits } from './i18n';

test('initial timeline starts cleanly at age 17 on High School Quad with zero debt', () => {
  const tl = createInitialTimeline('tl_test_1', 'Test Run');
  assert.equal(tl.currentAge, 17);
  assert.equal(tl.currentStageIndex, 0);
  assert.equal(tl.currentDistrict, 'high_school_quad');
  assert.equal(tl.debtMMK, 0);
  assert.equal(tl.completed, false);
  assert.equal(tl.trajectory.length, 1);
});

test('international university compounds student debt realistically at 7% APR over 4 years', () => {
  const start = createInitialTimeline('tl_debt_test');
  const { nextState: afterHs } = advanceTimelineWithGate(start, STAGE_0_HIGH_SCHOOL_GATES[0]);
  assert.equal(afterHs.currentAge, 19);
  assert.equal(afterHs.debtMMK, 0, 'High schooler living at home in Myanmar should stay debt-free');

  const intlUniGate = STAGE_1_POSTGRAD_GATES[0]; // 140M MMK overseas student loan
  const { nextState: afterUni, outcome } = advanceTimelineWithGate(afterHs, intlUniGate);

  assert.equal(afterUni.currentAge, 23);
  assert.equal(outcome.yearsElapsed, 4);
  assert.ok(afterUni.debtMMK > 140_000_000, 'Compounding overseas student loan should exceed 140M MMK');
  assert.ok(afterUni.netWorthMMK < 0, 'Heavy student loan should yield negative net worth at age 23');
  assert.ok(outcome.totalInterestPaidMMK > 30_000_000, 'Should track meaningful compounded interest');
});

test('paid apprenticeship grows positive MMK net worth with zero debt at age 23', () => {
  const start = createInitialTimeline('tl_trade_test');
  const { nextState: afterHs } = advanceTimelineWithGate(start, STAGE_0_HIGH_SCHOOL_GATES[2]);
  const apprenticeGate = STAGE_1_POSTGRAD_GATES[2];
  const { nextState: afterTrade } = advanceTimelineWithGate(afterHs, apprenticeGate);

  assert.equal(afterTrade.currentAge, 23);
  assert.equal(afterTrade.debtMMK, 0);
  assert.ok(afterTrade.netWorthMMK > 5_000_000, 'Apprentice should build positive MMK savings early');
  assert.equal(afterTrade.currentOutfit, 'hard_hat');
  assert.equal(afterTrade.currentDistrict, 'trades_yard');
});

test('full 7-stage career playthrough reaches age 64 completion with bounded arrays', () => {
  let tl = createInitialTimeline('tl_full_run');
  for (let stage = 0; stage < 7; stage++) {
    const gates = getGatesForStage(stage, tl);
    assert.equal(gates.length, 3, `Stage ${stage} should always offer 3 branching gates`);
    const res = advanceTimelineWithGate(tl, gates[stage % 3]);
    tl = res.nextState;
  }

  assert.equal(tl.currentAge, 64);
  assert.equal(tl.completed, true);
  assert.equal(tl.history.length, 7);
  assert.ok(tl.history.length <= 20, 'History array stays strictly within Firestore rules limit');
  assert.ok(tl.trajectory.length <= 25, 'Trajectory array stays strictly within Firestore rules limit');
  assert.ok(tl.skill >= 0 && tl.skill <= 100);
  assert.ok(tl.stress >= 0 && tl.stress <= 100);
});

test('branchTimelineAtAge cleanly rewinds stats, role, debt, and trajectory to create a What-If branch', () => {
  let tl = createInitialTimeline('tl_root');
  for (let stage = 0; stage < 4; stage++) {
    const gates = getGatesForStage(stage, tl);
    tl = advanceTimelineWithGate(tl, gates[0]).nextState;
  }
  assert.equal(tl.currentAge, 33);
  assert.equal(tl.history.length, 4);

  const branch = branchTimelineAtAge(tl, 23, 'tl_branch_23');
  assert.equal(branch.id, 'tl_branch_23');
  assert.equal(branch.branchedFromId, 'tl_root');
  assert.equal(branch.branchedAtAge, 23);
  assert.equal(branch.currentAge, 23);
  assert.equal(branch.currentStageIndex, 2);
  assert.equal(branch.history.length, 2);
  assert.equal(branch.completed, false);
  assert.ok(branch.trajectory.every((p) => p.age <= 23));
});

test('Myanmar Kyat (MMK) formatting works cleanly in both English and Burmese', () => {
  assert.equal(formatMMK(18_500_000, 'en', true), '18.5M MMK');
  assert.equal(formatMMK(-4_200_000, 'en', true), '-4.2M MMK');
  assert.equal(formatMMK(18_500_000, 'my', true), '၁၈၅ သိန်း ကျပ်');
  assert.equal(formatMMK(0, 'my', true), '၀ ကျပ်');
  assert.equal(formatMonthlyMMK(18_000_000, 'en'), '1.5M/mo');
  assert.equal(formatMonthlyMMK(4_800_000, 'en'), '400K/mo');
  assert.equal(formatMonthlyMMK(0, 'en'), '0/mo');
  assert.equal(formatMonthlyMMK(18_000_000, 'my'), '၁၅ သိန်း/လ');
  assert.equal(formatMonthlyMMK(4_800_000, 'my'), '၄ သိန်း/လ');
  assert.equal(formatMonthlyMMK(0, 'my'), '၀ ကျပ်/လ');
  assert.equal(toMyanmarDigits('2026'), '၂၀၂၆');
});
