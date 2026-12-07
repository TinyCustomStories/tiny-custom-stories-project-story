import { describe, expect, it } from 'vitest';
import { generateSnapshot } from '../scripts/generate-dependency-snapshot.mjs';

const repository = 'example/private';
const issue = (number, extras = {}) => ({
  number,
  title: 'Private source wording and URLs',
  body: 'Private note referencing #1.',
  milestone: 'Private milestone metadata',
  status: 'Todo',
  blockedBy: { nodes: [] },
  ...extras,
});
const capture = (...issues) => ({
  repository,
  issues,
  observedAt: '2026-12-07T09:00:00Z',
});
const curation = {
  workstreams: ['Studio'],
  items: {
    1: { title: 'Define a story', workstream: 'Studio' },
    2: { title: 'Write the story', workstream: 'Studio' },
  },
  links: [{ from: 1, to: 2, kind: 'outcome' }],
  withheld: [],
};

describe('public dependency snapshot generation', () => {
  it('uses reviewed copy, updates native blockers and board status, and withholds nonpublic dependencies', () => {
    const current = capture(
      issue(1, { status: 'In Progress' }),
      issue(2, {
        blockedBy: {
          nodes: [
            {
              number: 1,
              state: 'OPEN',
              repository: { nameWithOwner: repository },
            },
            {
              number: 87,
              state: 'OPEN',
              repository: { nameWithOwner: repository },
            },
            {
              number: 90,
              state: 'CLOSED',
              repository: { nameWithOwner: repository },
            },
          ],
        },
      }),
    );
    const result = generateSnapshot(
      current,
      curation,
      capture(issue(1), issue(2)),
    );
    expect(result.items).toEqual([
      {
        number: 1,
        title: 'Define a story',
        workstream: 'Studio',
        status: 'In Progress',
      },
      {
        number: 2,
        title: 'Write the story',
        workstream: 'Studio',
        status: 'Todo',
        withheld: true,
      },
    ]);
    expect(result.links).toEqual([{ from: 1, to: 2, kind: 'start' }]);
    expect(JSON.stringify(result)).not.toContain('Private');
    const next = generateSnapshot(capture(issue(2)), curation, current);
    expect(next.items.map(({ number }) => number)).toEqual([2]);
    expect(next.links).toEqual([]);
  });

  it('stops for unreviewed new issues and private copy or contract changes', () => {
    expect(() =>
      generateSnapshot(capture(issue(3)), curation, capture()),
    ).toThrow(/new open issues: 3/);
    const prior = capture(issue(1), issue(2));
    expect(() =>
      generateSnapshot(
        capture(issue(1), issue(2, { title: 'Changed privately' })),
        curation,
        prior,
      ),
    ).toThrow(/changes privately: 2/);
    const missingEvidence = capture(
      issue(1),
      issue(2, { body: 'No issue relationship.' }),
    );
    expect(() =>
      generateSnapshot(missingEvidence, curation, missingEvidence),
    ).toThrow(/1 → 2/);
  });
});
