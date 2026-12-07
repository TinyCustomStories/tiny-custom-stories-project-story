import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const statuses = new Set([
  'Ready',
  'In Progress',
  'In Review',
  'Todo',
  'Blocked',
  'Needs Decision',
  'Done',
  'Unassigned',
]);

function publicLabel(value) {
  return (
    typeof value === 'string' &&
    value.trim() === value &&
    value.length > 0 &&
    value.length <= 150 &&
    !/[\n\t<>]|https?:|github\.com\//i.test(value)
  );
}

export function generateSnapshot(capture, curation, reviewedCapture) {
  if (
    !Number.isFinite(Date.parse(capture.observedAt)) ||
    capture.repository !== reviewedCapture.repository
  ) {
    throw new Error(
      'The private capture time or repository identity is invalid.',
    );
  }

  const source = new Map(capture.issues.map((issue) => [issue.number, issue]));
  const reviewed = new Map(
    reviewedCapture.issues.map((issue) => [issue.number, issue]),
  );
  const needsCopy = capture.issues.filter(
    ({ number }) => !Object.hasOwn(curation.items, number),
  );
  if (needsCopy.length) {
    throw new Error(
      `Review public wording for new open issues: ${needsCopy.map(({ number }) => number).join(', ')}`,
    );
  }
  if (
    source.size !== capture.issues.length ||
    new Set(curation.workstreams).size !== curation.workstreams.length ||
    !curation.workstreams.every(publicLabel)
  ) {
    throw new Error('The issue numbers and public workstreams must be unique.');
  }

  const changed = capture.issues.filter((issue) => {
    const prior = reviewed.get(issue.number);
    return (
      !prior ||
      prior.title !== issue.title ||
      prior.milestone !== issue.milestone ||
      prior.body !== issue.body
    );
  });
  if (changed.length) {
    throw new Error(
      `Review source title, workstream and contract changes privately: ${changed.map(({ number }) => number).join(', ')}`,
    );
  }

  const withheld = new Set(curation.withheld);
  const links = new Map();
  for (const { from, to, kind } of curation.links) {
    if (!source.has(to) || !source.has(from)) continue;
    if (
      from === to ||
      !['start', 'outcome'].includes(kind) ||
      !new RegExp(`(^|[^\\w])#${from}(?!\\d)`).test(source.get(to).body)
    ) {
      throw new Error(
        `Recheck the contract and dependency type for ${from} → ${to}.`,
      );
    }
    links.set(`${from}:${to}`, { from, to, kind });
  }

  for (const issue of source.values()) {
    for (const blocker of issue.blockedBy.nodes) {
      if (blocker.state !== 'OPEN') continue;
      if (
        blocker.repository.nameWithOwner.toLowerCase() !==
          capture.repository.toLowerCase() ||
        !source.has(blocker.number)
      ) {
        withheld.add(issue.number);
        continue;
      }
      links.set(`${blocker.number}:${issue.number}`, {
        from: blocker.number,
        to: issue.number,
        kind: 'start',
      });
    }
  }

  const items = [...source.values()]
    .sort((a, b) => a.number - b.number)
    .map(({ number, status }) => {
      const { title, workstream } = curation.items[number];
      if (
        !Number.isSafeInteger(number) ||
        number < 1 ||
        !statuses.has(status) ||
        !publicLabel(title) ||
        !curation.workstreams.includes(workstream)
      ) {
        throw new Error(`Invalid public fields for issue ${number}.`);
      }
      return {
        number,
        title,
        workstream,
        status,
        ...(withheld.has(number) && { withheld: true }),
      };
    });

  return {
    observedAt: capture.observedAt,
    sourceOpenCount: source.size,
    workstreams: curation.workstreams,
    items,
    links: [...links.values()].sort((a, b) => a.from - b.from || a.to - b.to),
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const [capturePath, reviewedPath, candidatePath] = process.argv.slice(2);
  if (!capturePath || !reviewedPath || !candidatePath) {
    throw new Error(
      'Usage: node scripts/generate-dependency-snapshot.mjs <private-capture.json> <reviewed-private-capture.json> <public-candidate.json>',
    );
  }
  const read = (file) => JSON.parse(readFileSync(file, 'utf8'));
  const capture = read(capturePath);
  const reviewed = read(reviewedPath);
  const curation = read(
    new URL(
      '../documentation/PublicProjectStory/dependency-curation.json',
      import.meta.url,
    ),
  );
  const snapshot = generateSnapshot(capture, curation, reviewed);
  writeFileSync(candidatePath, JSON.stringify(snapshot, null, 2) + '\n');
  process.stdout.write(
    `Candidate has ${snapshot.items.length}/${snapshot.sourceOpenCount} open issues and ${snapshot.links.length} public links.\n`,
  );
}
