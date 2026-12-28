import { expect, it } from 'vitest';
import board from '../src/public-dependency-snapshot.json';
import stats from '../src/delivery-snapshot.json';
import { milestones } from '../src/content';

it('reconciles the December inventory without adding labels or milestones to issue totals', () => {
  expect(stats.closedIssues + stats.openIssues).toBe(stats.issuesTracked);
  expect(stats.completedIssues + 3).toBe(stats.closedIssues);
  expect(board.items.length).toBe(stats.openIssues);
  expect(stats.milestones).toBe(milestones.length);
  expect(
    stats.successfulWorkflowRuns +
      stats.failedWorkflowRuns +
      stats.cancelledWorkflowRuns +
      stats.otherRuns,
  ).toBe(stats.workflowRuns);
  expect(milestones.find((item) => item.number === '07')?.state).toContain(
    'milestone open',
  );
  expect(milestones.find((item) => item.number === '03+')).toBeDefined();
  expect(milestones.some((item) => item.number === '03.5')).toBe(false);
});
