import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [privateCheckout, output] = process.argv.slice(2);
if (!privateCheckout || !output) {
  throw new Error(
    'Usage: node scripts/capture-dependencies.mjs <private-checkout> <private-capture.json>',
  );
}

const privateRoot = realpathSync(privateCheckout);
const outputPath = path.join(
  realpathSync(path.dirname(output)),
  path.basename(output),
);
const relativeOutput = path.relative(privateRoot, outputPath);
if (relativeOutput === '..' || relativeOutput.startsWith(`..${path.sep}`)) {
  throw new Error(
    'Keep the capture inside the private checkout in an ignored directory.',
  );
}
try {
  execFileSync('git', ['check-ignore', '-q', '--', outputPath], {
    cwd: privateRoot,
  });
} catch {
  throw new Error(
    'Keep the capture inside an ignored directory of the private checkout.',
  );
}

if (existsSync(outputPath)) {
  throw new Error('Use a new private capture filename.');
}

const {
  isProjectSnapshotFresh,
  repositoryIssueItems,
  resolveProjectSnapshotPath,
} = await import(
  pathToFileURL(path.join(privateRoot, 'scripts/github-project.mjs')).href
);
const board = JSON.parse(
  readFileSync(resolveProjectSnapshotPath({ cwd: privateRoot }), 'utf8'),
);
if (!isProjectSnapshotFresh(board)) {
  throw new Error(
    'Refresh Project 1 in the private checkout with npm run project:refresh.',
  );
}

const items = repositoryIssueItems(board).sort(
  (a, b) => a.content.number - b.content.number,
);
const [owner, name] = board.project.repository.split('/');
const issues = [];
for (let offset = 0; offset < items.length; offset += 20) {
  const batch = items.slice(offset, offset + 20);
  const fields = batch
    .map(
      ({ content: { number } }) => `
    i${number}: issue(number: ${number}) {
      number state title body
      blockedBy(first: 50) { totalCount nodes { number state repository { nameWithOwner } } }
    }
  `,
    )
    .join('\n');
  const query = `query($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) { ${fields} }
  }`;
  let response;
  try {
    response = JSON.parse(
      execFileSync(
        'gh',
        [
          'api',
          'graphql',
          '-f',
          `query=${query}`,
          '-f',
          `owner=${owner}`,
          '-f',
          `name=${name}`,
        ],
        {
          cwd: privateRoot,
          encoding: 'utf8',
          maxBuffer: 16 * 1024 * 1024,
          stdio: ['ignore', 'pipe', 'pipe'],
        },
      ),
    );
  } catch {
    throw new Error(
      `Could not read the issue batch beginning with ${batch[0].content.number}. Check GitHub CLI authentication, repository access, and rate limits locally.`,
    );
  }
  if (response.errors?.length || !response.data?.repository) {
    throw new Error('GitHub returned an incomplete issue batch.');
  }
  for (const { content, status } of batch) {
    const issue = response.data.repository[`i${content.number}`];
    if (
      issue?.number !== content.number ||
      issue.state !== 'OPEN' ||
      issue.title !== content.title ||
      typeof issue.body !== 'string' ||
      !Array.isArray(issue.blockedBy?.nodes) ||
      issue.blockedBy.totalCount !== issue.blockedBy.nodes.length ||
      issue.blockedBy.nodes.some((blocker) => !blocker)
    ) {
      throw new Error(
        `Source changed or a dependency page is incomplete for issue ${content.number}. Refresh and reconcile the source first.`,
      );
    }
    issues.push({
      ...issue,
      status: status || 'Unassigned',
      milestone: content.milestone?.title || '',
    });
  }
}

writeFileSync(
  outputPath,
  JSON.stringify({
    observedAt: board.fetchedAt,
    repository: board.project.repository,
    issues,
  }),
  { mode: 0o600, flag: 'wx' },
);
process.stdout.write(
  `Captured ${issues.length} open issue records privately.\n`,
);
