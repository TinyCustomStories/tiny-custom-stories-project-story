export type KnowledgeStatus =
  | 'Confirmed decision'
  | 'Proposal'
  | 'Assumption'
  | 'Open question'
  | 'Verified fact';

export type PublicEntry = {
  title: string;
  summary: string;
  category: string;
  date: string;
  status: KnowledgeStatus;
  source: string;
  related: string[];
  reviewStatus:
    'Founder approved for public sharing' | 'Public editorial summary';
  safeToPublish: true;
};

export type Milestone = {
  title: string;
  number?: string;
  state: string;
  status: KnowledgeStatus;
  note: string;
};

export const publicEntries: PublicEntry[] = [
  {
    title: 'A persistent studio for fictional families',
    summary:
      'The next integration week focuses on varying the brief and keeping stories, assessed changes and reading together. Games and general illustration remain unfinished.',
    category: 'December',
    date: '2026-12-28',
    status: 'Confirmed decision',
    source: 'December development and decision review',
    related: ['Story Studio', 'Tiny Games'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'A book drawn from the approved story',
    summary:
      'A local renderer used reviewed scene descriptions for a meadow book. A separate AI planning attempt was withheld.',
    category: 'December',
    date: '2026-12-28',
    status: 'Verified fact',
    source: 'December development and decision review',
    related: ['Illustration', 'Reader'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'Private publication is a separate choice',
    summary:
      'An approved version can stay private. Publication puts a reviewed edition on the shelf and withdrawal removes reading access.',
    category: 'December',
    date: '2026-12-27',
    status: 'Verified fact',
    source: 'December development and decision review',
    related: ['Approval', 'Private library'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'Engineering evidence and release acceptance have different owners',
    summary:
      'We can finish a fictional engineering check while retaining the exact edition, environment and professional judgments for release.',
    category: 'December',
    date: '2026-12-25',
    status: 'Confirmed decision',
    source: 'December development and decision review',
    related: ['Safety', 'Release'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'Product Actions paused',
    summary:
      'Hosted checks resumed in November and paused again in December. Local checks and independent review apply to every product pull request.',
    category: 'December',
    date: '2026-12-24',
    status: 'Confirmed decision',
    source: 'December development and decision review',
    related: ['Verification', 'Delivery'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'Tiny Games reached development',
    summary:
      'Two generated Train games and a Garden game demonstrated play and replay with invented observations. An adult operated every trial.',
    category: 'December',
    date: '2026-12-17',
    status: 'Verified fact',
    source: 'December development and decision review',
    related: ['Child Map', 'Tiny Games'],
    reviewStatus: 'Public editorial summary',
    safeToPublish: true,
  },
  {
    title: 'Sprint 5.5 starts with fictional Ari, not a visitor account',
    summary:
      'The public pre-login demonstration is intended to reveal the value of a living Child Map through fixed fictional Ari memories, two bounded story choices, and a fresh cover plus ten AI-written pages when centrally admitted. Its early example-only shell exposed gaps in homepage discoverability, Child Map presentation, storybook color, and real generation. Strict anonymous rate, concurrency, and hard global spend limits, honest example fallback, no free-text, no family-data access, and no saving are acceptance requirements, not a completed public AI launch.',
    category: 'Sprint 5.5',
    date: '2026-11-04',
    status: 'Confirmed decision',
    source:
      'November 3-4 public-demo product requirements and observed founder review',
    related: [
      'Fictional Ari living Child Map',
      'Two bounded choices',
      'Fresh AI not yet accepted',
      'Visual storybook and abuse gates open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 4 reached a narrow illustrated approval and reopen proof',
    summary:
      'A November 3 development-only synthetic parent integration on an epic branch produced a cover and ten reusable code-built drawings, recovered review state, and approved and reopened an immutable text-and-visual bundle. This does not pass the final visual relevance, partial-failure, family/deletion, limits, development checkpoint, or child-publication gates.',
    category: 'Sprint 4',
    date: '2026-11-03',
    status: 'Verified fact',
    source: 'November 3 visual integration and acceptance-gate evidence',
    related: [
      'Eleven code-built drawings',
      'Recovered protected approval',
      'Outcome and publication remain open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 5 separates parent approval from child publication',
    summary:
      'The accepted later child-facing outcome requires explicit publication of an approved immutable bundle, a cover-led read-only library, and a calm responsive ten-page reader. The protected story projection, changed-visibility handling, and integrated child-reader evidence remain open. They are not prerequisites for separately qualified first text-only Alpha testing.',
    category: 'Sprint 5',
    date: '2026-11-03',
    status: 'Confirmed decision',
    source:
      'Accepted child library/reader scope and November 3 capability-gated Alpha sequencing',
    related: [
      'Separate publication authority',
      'Read-only approved stories',
      'Child-facing outcome remains open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Design philosophy became a reusable development foundation',
    summary:
      'The accepted design philosophy explains the user experience and tradeoffs; the complementary visual language specifies the paper-and-ink tokens, components, responsive rules, and interaction states. Agents use both as working standards across different product surfaces. The founder reports that this has been especially useful for making new features feel coherent; that reflection is not a measured usability result.',
    category: 'Design',
    date: '2026-10-21',
    status: 'Confirmed decision',
    source: 'Accepted design documents and October 21 founder reflection',
    related: [
      'Decision principles for every surface',
      'Reproducible visual language for agents',
      'Founder-observed value, not controlled research',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title:
      'A bounded local fictional journey reached persistent approval and reopen',
    summary:
      'A development-only local exercise connected the real application and API to persisted fictional data: a fixed accepted plan, ten text pages, approval, and reopening the same approved version after restart. This narrow evidence does not prove that normal parent listing or editing is complete, that a live model generated a safe story, or that Sprint 3 or Alpha passed.',
    category: 'Sprint 3',
    date: '2026-10-21',
    status: 'Verified fact',
    source: 'October 21 reviewed local synthetic-journey verification',
    related: [
      'Real local integration evidence',
      'Fixed fictional data only',
      'Full parent journey still open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Fictional story choices and transient preview reached development',
    summary:
      'October 20 reviewed development checkpoints added a default-off, Development-only fictional candidate preview in protected Story Studio. A parent can choose from fixed fictional story ideas and independently select Cozy or Adventurous, then read an unassessed cover and ten text pages. The preview is transient, not a saved or approved book; it does not use family context or establish provider-quality or release clearance.',
    category: 'Sprint 3',
    date: '2026-10-20',
    status: 'Verified fact',
    source: 'October 20 Story Generation and Story Creation epic checkpoints',
    related: [
      'Curated fictional ideas and mood choices',
      'Unassessed transient preview',
      'Outcome gate remains open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'A smaller synthetic checkpoint after the Sprint 3 scope reset',
    summary:
      'The accepted intermediate target is a fictional profile-only Fun & Fantasy journey: accept a plan, generate a deterministic cover and ten text pages, approve the exact checked revision, and reopen it in protected Parent Mode. Optional sources and advanced authoring stay unavailable. Reviewed epic slices exist, but the assembled demonstration, broader sprint outcome, qualified review, and real-family release are not passed.',
    category: 'Sprint 3',
    date: '2026-10-16',
    status: 'Confirmed decision',
    source:
      'October 14 scope decision, dated amendments, and October 16 delivery evidence',
    related: ['Outcome-first delivery', 'Synthetic checkpoint is not Alpha'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },

  {
    title: 'Personalized learning through stories',
    summary:
      'Tiny Custom Stories is being built to help parents make playful, meaningful stories for young children while keeping the parent in control of purpose, context, review, and approval.',
    category: 'Product direction',
    date: '2026-08-26',
    status: 'Confirmed decision',
    source: 'DEC-2026-001 - core benefit',
    related: ['Ages two through twelve', 'Three initial story purposes'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Parents create; children explore',
    summary:
      'Parents guide creation and approval. Children get a calm library containing only stories their family has made child-visible.',
    category: 'Product direction',
    date: '2026-09-02',
    status: 'Confirmed decision',
    source: 'DEC-2026-005 and DEC-2026-024',
    related: ['Child mode by default', 'Protected parent mode'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 0 outcome demonstrated',
    summary:
      'The clean React and .NET foundations, documentation, contracts, local checks, CI, dependency checks, and browser evidence passed the recorded Sprint 0 outcome gate.',
    category: 'Delivery progress',
    date: '2026-09-02',
    status: 'Verified fact',
    source: 'Sprint 0 outcome demonstration and gate record',
    related: ['Outcome-gated delivery', 'Clean application foundations'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Protected parent mode is implemented, but its gate remains open',
    summary:
      'The project has substantial Sprint 1 account, child-mode, parent-mode, expiry, recovery, accessibility, and boundary evidence. The Sprint 1 outcome gate is nevertheless explicitly not passed while a required provider proof remains unresolved.',
    category: 'Delivery progress',
    date: '2026-09-23',
    status: 'Verified fact',
    source: 'DEC-2026-041 and Sprint 1 evidence records',
    related: [
      'Synthetic Sprint 2/3 work may proceed',
      'Revisit before Sprint 4',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Child Map is a living record, not a one-time profile form',
    summary:
      'Sprint 2 treats the Child Map as parent-guided information that can change over time, with explicit correction, change, deletion, and discovery history rather than a completion score.',
    category: 'Sprint 2',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'DEC-2026-039 and Sprint 2 specification',
    related: ['Temporal information', 'Parent-guided lifecycle'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Discovery is now a versioned capability',
    summary:
      'Child Map Discovery owns approved question definitions, typed answer shapes, deterministic age/context eligibility, pacing, bounded follow-ups, and a generic renderer. Future intelligence can be added behind that boundary without hard-coding one questionnaire into the main app.',
    category: 'Architecture',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'DEC-2026-042 and ADR-0016',
    related: [
      'Replaceable future intelligence',
      'No runtime semantic interpretation in Sprint 2',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Story Studio is a composition workflow',
    summary:
      'Sprint 3 is defined as one guided Story Studio where a parent reviews a small personalization set, creates a cover plus ten text pages, edits directly or through scoped assisted revisions, restores earlier revisions, and approves a stable story version.',
    category: 'Sprint 3',
    date: '2026-09-22',
    status: 'Confirmed decision',
    source: 'DEC-2026-040 and canonical Sprint 3 specification',
    related: ['Text-first composition', 'Visual Theme System remains Sprint 4'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 4 is a Visual Theme System, not ten unrelated image prompts',
    summary:
      'The accepted Sprint 4 direction uses one versioned visual theme, a recurring visual cast, one structured scene plan per cover or page, and replaceable renderers. The planned outcome includes consistent visuals across the cover and ten pages, page-scoped retry, versioned recovery, and a controlled first renderer. Later richer rendering paths remain separately gated, and Sprint 4 has not started.',
    category: 'Sprint 4',
    date: '2026-10-07',
    status: 'Confirmed decision',
    source: 'DEC-2026-072 and the accepted Visual Theme System direction',
    related: [
      'Story Studio remains text-first',
      'Controlled no-photo renderer first',
      'Likeness and external image providers remain separately gated',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 4 has four visual layers',
    summary:
      'The accepted plan separates visual responsibility into Visual Theme, Visual Cast, one Visual Scene Plan per cover or page, and a replaceable Renderer. Those versioned application contracts keep continuity stable even if the rendering technique changes later.',
    category: 'Sprint 4',
    date: '2026-10-07',
    status: 'Confirmed decision',
    source: 'Sprint 4 Visual Theme System specification and ADR-0020',
    related: ['Theme', 'Cast', 'Scene plans', 'Replaceable renderer'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Story work has three ownership boundaries',
    summary:
      'Story Lifecycle owns story truth and approval, Story Context Selection decides what permitted context may be used, and Story Generation receives only minimized versioned artifacts and returns candidates or findings.',
    category: 'Architecture',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'DEC-2026-043 and ADR-0017',
    related: ['Generation is extractable later', 'MCP is an optional adapter'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Logical boundaries come before physical services',
    summary:
      'Discovery and story capabilities are designed as explicit application boundaries first. The Alpha can keep them inside the existing API process until operational evidence justifies worker or service extraction.',
    category: 'Architecture',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'Application boundaries, ADR-0016, and ADR-0017',
    related: ['Independent evolution', 'Evidence-led extraction'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Fine-grained work stays visible',
    summary:
      'The project prefers explicit tasks, dependencies, acceptance criteria, visual references, tests, and evidence. A larger backlog is useful when it reduces ambiguity for human and AI-assisted implementation.',
    category: 'Delivery practice',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'DEC-2026-022 and agentic delivery guidance',
    related: [
      'Task count is not a constraint',
      'Reviewable implementation slices',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Sprint 2 synthetic/local outcome is demonstrated',
    summary:
      'The accepted temporal Child Map and deterministic Discovery outcome is now evidenced across the assembled web/API/data-store journey, private-media behavior, deletion lifecycle, automated verification, local privacy review, and a founder-completed VoiceOver walkthrough. This does not authorize real-family Alpha use.',
    category: 'Delivery progress',
    date: '2026-10-04',
    status: 'Verified fact',
    source: 'October 4 Sprint 2 closeout evidence and DEC-2026-061',
    related: [
      'Accepted synthetic/local outcome demonstrated',
      'Qualified real-family release review remains open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title:
      'Discovery moved from compiled seed questions to a data-driven runtime',
    summary:
      'Approved question content now lives in versioned structured packs loaded through immutable catalog snapshots with indexed retrieval, deterministic metadata/context/history scoring, diversity, safe contextual templates, and bounded provenance.',
    category: 'Sprint 2',
    date: '2026-10-01',
    status: 'Verified fact',
    source: 'Sprint 2 Discovery implementation evidence',
    related: [
      'Runtime remains deterministic',
      'No external model required for question selection',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'A conservative Sprint 2 private-Alpha privacy boundary is decided',
    summary:
      'Parent-controlled Child Map data remains protected, raw Child Map content stays out of child mode, Sprint 2 sends no family Child Map content to an external AI provider, private reference media is not child-visible, and raw family source data or photos are excluded from model-training or offline-improvement corpora during private Alpha. Qualified review is still required before real-family use.',
    category: 'Privacy and safety',
    date: '2026-10-01',
    status: 'Confirmed decision',
    source: 'DEC-2026-051',
    related: [
      'Qualified specialist review still required',
      'Deletion and retention remain explicit product behavior',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Authenticated families can intentionally return Home',
    summary:
      'Home remains a real destination before and after authentication. Sign-in may still land in the child-safe Story Library, while authenticated Home remains child-safe and does not expose Parent Mode-only information or actions.',
    category: 'Product direction',
    date: '2026-10-01',
    status: 'Confirmed decision',
    source: 'DEC-2026-050',
    related: [
      'Home ↔ My Story Library navigation',
      'Implementation and regression coverage still underway',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'One saved child profile anchors Story Studio and Child Map',
    summary:
      'The accepted private-Alpha direction requires one protected child profile with name and completed-years age from two through twelve before Child Map or Story Studio. Additional Child Map enrichment stays optional; birth information and per-story name or age overrides are not introduced.',
    category: 'Product direction',
    date: '2026-10-04',
    status: 'Confirmed decision',
    source: 'DEC-2026-063 and the initial child-profile specification',
    related: [
      'Name + completed-years age 2 to 12',
      'Additional Child Map enrichment stays optional',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Story Studio now has integrated authoring slices',
    summary:
      'Protected Story Studio home and exact-story navigation now lead into direct Draft page-text editing, deterministic cover editing, and Earlier Versions preview/restore. Controlled personalization, assisted-change, continuity, and final-review components also exist, while their complete APIs/integration and the generation-to-approval outcome remain unfinished.',
    category: 'Sprint 3',
    date: '2026-10-05',
    status: 'Verified fact',
    source: 'October 5 Story Studio implementation evidence',
    related: [
      'Direct page and cover editing plus Earlier Versions',
      'Generation, assisted changes, approval, and outcome proof remain',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Protected Story Studio setup is connecting to the real profile',
    summary:
      'Merged early setup slices connect protected Story Studio entry to the canonical saved child profile, purpose, and feel/reading choices. This is progress toward a guided authoring flow, not proof that generation, full planning, assisted change, or approval is finished.',
    category: 'Sprint 3',
    date: '2026-10-09',
    status: 'Verified fact',
    source: 'October 8 and 9 Story Studio setup and integration checkpoints',
    related: [
      'Canonical child profile',
      'Saved story setup',
      'Final outcome still open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Feature tasks now integrate through owned epic checkpoints',
    summary:
      'The accepted delivery workflow gives each normal feature task one owning epic and a focused PR into its integration branch. A coherent, reviewed epic checkpoint is integrated into development only after the affected exact-head verification; the hierarchy migration and rollout remain work in progress.',
    category: 'Delivery practice',
    date: '2026-10-08',
    status: 'Confirmed decision',
    source: 'October 8 epic-scoped integration workflow',
    related: [
      'Native epic ownership',
      'Stable development branch',
      'Pilot and migration still being reconciled',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'October checkpoint CI policy (superseded)',
    summary:
      'Under the October 9 policy, task changes use substantive review and proportionate local tests. Hosted product suites are manually dispatched on epic branches; affected non-browser suites must succeed on the final epic head for a checkpoint. Browser runs are optional, and actual repository protection remains binding.',
    category: 'Delivery practice',
    date: '2026-10-09',
    status: 'Confirmed decision',
    source: 'DEC-2026-075',
    related: [
      'Local task verification',
      'Exact-head epic checkpoint evidence',
      'Optional browser tests',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'One GitHub snapshot, many focused agent handoffs',
    summary:
      'The agent workflow now documents shared Project snapshots and bounded reads, live checks before meaningful writes or merges, serialized mutations, and respectful rate-limit backoff. It does not promise that GitHub limits have already been reduced or use credential rotation to evade quotas.',
    category: 'Delivery practice',
    date: '2026-10-09',
    status: 'Verified fact',
    source: 'October 9 merged agent request-budget guidance',
    related: [
      'Coordinator-owned snapshot',
      'Verified live gates',
      'No measured performance claim',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title:
      'Founder-operated text-model choice stays outside the family product',
    summary:
      'The accepted plan is a provider-neutral Story Generation port with OpenRouter as the first intended server-configured adapter. The founder chooses synthetic-test models and judges output and cost manually; no model lab or automatic paid fallback is a Sprint 3 prerequisite. Real-family transfer still requires independent safety, privacy, and route-specific clearance.',
    category: 'Architecture',
    date: '2026-10-09',
    status: 'Confirmed decision',
    source: 'DEC-2026-076',
    related: [
      'Synthetic development only',
      'No app-hosted model competition',
      'Release clearance not granted',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Parents can now review and recover an early Story Plan',
    summary:
      'Protected plan review, explicit acceptance, and exact current-plan recovery have merged into the Story Creation epic branch. These are reviewable pieces of the authoring journey, not proof of a complete generated or approved book on development.',
    category: 'Sprint 3',
    date: '2026-10-11',
    status: 'Verified fact',
    source: 'October 11 reviewed Story Creation epic integrations',
    related: [
      'Protected plan review and explicit acceptance',
      'Read-only recovery of the current saved plan',
      'Full Story Studio outcome still open',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Two fictional books tested the code-drawn doodle approach',
    summary:
      'A local visual-foundation experiment drew two fictional cover-and-ten-page books from simple reusable geometry. It also measured SVG serialization and documented unsupported-scene and long-text limits. This is synthetic groundwork, not a released visual editor or a passed Sprint 4 outcome.',
    category: 'Sprint 4',
    date: '2026-10-11',
    status: 'Verified fact',
    source: 'October 11 synthetic visual probe and serialization evidence',
    related: [
      'Reusable basic SVG doodles',
      'No family photos or image-model dependency',
      'Visual composition and approval remain ahead',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'A safe synthetic text adapter now exists on development',
    summary:
      'A server-configured OpenRouter adapter has landed for fixed, checked-in fictional tests only. It is disabled by default and rejects family-bearing requests. Choosing a model and building a working, approved ten-page story remain different milestones.',
    category: 'Sprint 3',
    date: '2026-10-10',
    status: 'Verified fact',
    source: 'October 10 synthetic-only provider adapter integration',
    related: [
      'Default-off configuration',
      'No family-data dispatch',
      'Integrated generation not yet demonstrated',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Backlog work now starts by finishing what was already opened',
    summary:
      'The merged workflow requires agents to reconcile completed tasks and original sprint outcomes before adding Ready work. Small, focused PRs remain welcome, but they must move an actual outcome forward. A rejected local coordinator preflight can also recover without stranding a run.',
    category: 'Delivery practice',
    date: '2026-10-10',
    status: 'Verified fact',
    source: 'October 10 development workflow and coordinator fixes',
    related: [
      'Existing backlog first',
      'Outcome completion over board expansion',
      'Recoverable local coordinator preflight',
    ],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Paper-and-ink design language remains the shared visual foundation',
    summary:
      'The accepted philosophy and visual recipe continue to guide child, parent, public, and serious surfaces while allowing each surface to serve a different audience and responsibility.',
    category: 'Design',
    date: '2026-09-24',
    status: 'Confirmed decision',
    source: 'Design philosophy and visual design language',
    related: ['Same design DNA', 'Different surface responsibilities'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Replaceable AI providers need evidence',
    summary:
      'Text and image providers are evaluated separately for data handling, safety, quality, cost, reliability, regional controls, deletion, and a practical exit path before production family data is permitted.',
    category: 'Architecture',
    date: '2026-09-02',
    status: 'Confirmed decision',
    source: 'DEC-2026-021 - provider evidence gate',
    related: ['Synthetic-first evaluation', 'Application-owned adapters'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title: 'Durable workflow and physical extraction remain open',
    summary:
      'The project has accepted capability boundaries, but the exact extraction point for Story Generation, durable workflow technology, broker, usage store, deployment platform, and any production MCP adapters remain unresolved.',
    category: 'Architecture',
    date: '2026-09-24',
    status: 'Open question',
    source: 'OQ-015 - deployment and orchestration',
    related: ['Worker/service extraction', 'Operational evidence'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
  {
    title:
      'Qualified real-family release validation and derived-artifact deletion still need evidence',
    summary:
      'Sprint 2 is closed at the accepted synthetic/local boundary, but qualified privacy/legal/security/child-safety review is still required before real-family collection or use. The source-versus-built-story distinction is accepted; full cleanup and provider-copy evidence remain unfinished. The reduced checkpoint excludes optional sources and must prove that exclusion.',
    category: 'Open question',
    date: '2026-10-16',
    status: 'Open question',
    source:
      'Qualified release gates, accepted source/story distinction, and October 14 scope reset',
    related: ['Qualified release review', 'Derived artifact lifecycle'],
    reviewStatus: 'Founder approved for public sharing',
    safeToPublish: true,
  },
];

export const milestones: Milestone[] = [
  {
    number: '00',
    title: 'Sprint 0 - Product & Technical Foundation',
    state: 'Outcome demonstrated · 58/58 closed',
    status: 'Verified fact',
    note: 'The React and API foundations supported contract and browser checks. Milestone closed October 4.',
  },
  {
    number: '01',
    title: 'Sprint 1 - Accounts & Protected Parent Mode',
    state: 'Outcome gate open - explicitly not passed · 60/63 closed',
    status: 'Verified fact',
    note: 'Parent protection exists. The invited and excluded account journey needs real identity-provider evidence with synthetic users.',
  },
  {
    number: '02',
    title: 'Sprint 2 - Child Map & Data Lifecycle',
    state: 'Synthetic/local outcome demonstrated · 82/82 closed',
    status: 'Verified fact',
    note: 'October 4 brought the assembled Child Map, Discovery, media and lifecycle proof. Real-family review stays separate.',
  },
  {
    number: '03',
    title: 'Sprint 3 - Story Creation Vertical Slice',
    state: 'Local drafting works · milestone open · 206/210 closed',
    status: 'Verified fact',
    note: 'October’s narrower offline story grew into December’s bounded AI trial. Recovery, evaluation, safety policy and accessibility remain.',
  },
  {
    number: '03+',
    title: 'Post-Sprint 3 - Optional Context & Source Lifecycle',
    state: 'Open · separate from Sprint 3 · 26/44 closed',
    status: 'Verified fact',
    note: 'Optional details, source withdrawal, copies, historical cleanup and wider editing have separate owners. Sprint 3.5 remained a logging and QA proposal.',
  },
  {
    number: '04',
    title: 'Sprint 4 - Visual Design System',
    state: 'Engineering closed December 27 · 25/25 closed',
    status: 'Verified fact',
    note: 'Reviewed illustrated versions reached development. The exact pictures and their representation still need release review.',
  },
  {
    number: '05',
    title: 'Sprint 5 - Child Library & Reader',
    state: 'Engineering closed December 27 · 6/6 closed',
    status: 'Verified fact',
    note: 'Private publication, responsive reading, position recovery and withdrawal have fictional evidence.',
  },
  {
    number: '05.5',
    title: 'Sprint 5.5 - Public Story Demo',
    state: 'Open · examples only · 6/11 closed',
    status: 'Verified fact',
    note: 'Added November 2. Four written Ari examples work in development. Fresh anonymous AI and the complete visitor experience still need verification.',
  },
  {
    number: '06',
    title: 'Sprint 6 - Alpha Safety & Release Readiness',
    state: 'Open · release withheld · 4/11 closed',
    status: 'Verified fact',
    note: 'Fictional staging, real-family Alpha and production each require a separate decision. Identity, safety, privacy and operations need evidence.',
  },
  {
    number: '07',
    title: 'Sprint 7 - AI-designed Tiny Games',
    state: 'Integrated · milestone open · 17/17 closed',
    status: 'Verified fact',
    note: 'Added December 6. Train and Garden reached development December 17. No open assigned issues, but game assessment and studio integration still need work.',
  },
  {
    number: '∞',
    title: 'Sprint Infinity - BugFixes and Testing new stuff',
    state: 'Open · ongoing experiments · 47/62 closed',
    status: 'Verified fact',
    note: 'Bug fixes, privacy work, CI measurement and tooling experiments span the other milestones.',
  },
];

export const designPrinciples = [
  [
    'Human intention leads',
    'Parents choose the purpose; AI assists inside clear review and approval boundaries.',
  ],
  [
    'Two modes, two needs',
    'Child mode is calm and read-only. Parent mode is capable, guided, and protected.',
  ],
  [
    'Calm over capture',
    'No infinite feeds, streak pressure, autoplay, artificial urgency, or attention traps.',
  ],
  [
    'Warmth with clarity',
    'Expressive storybook moments sit on top of plain language and strong hierarchy.',
  ],
  [
    'Trust made visible',
    'Privacy, progress, uncertainty, drafts, approvals, and failures are explained where they matter.',
  ],
  [
    'Every state is designed',
    'Loading, empty, interruption, expiry, error, recovery, and return are part of the experience.',
  ],
  [
    'Accessibility is structural',
    'Semantics, focus, keyboard, touch, contrast, reflow, alternatives, and reduced motion begin with the design.',
  ],
  [
    'Evidence outranks taste',
    'Synthetic, inspected evidence determines whether an idea works; confidence alone does not.',
  ],
] as const;

export const surfaceThemes = [
  {
    name: 'Storybook light',
    audience: 'Child library and reader',
    detail:
      'Paper pages, cover-led color, large concrete controls, stable navigation, and no adult-data leakage.',
  },
  {
    name: 'Guided studio light',
    audience: 'Protected parent experience',
    detail:
      'Quiet forms, clear privacy context, moderate density, recoverable work, and explicit approvals.',
  },
  {
    name: 'Public editorial',
    audience: 'This project story',
    detail:
      'Large editorial type, generous space, visible knowledge labels, flat color, and simple original diagrams.',
  },
  {
    name: 'Serious',
    audience: 'Consent, security, deletion, and failure',
    detail:
      'Plain language, stable geometry, restrained color, and no playful decoration around consequential choices.',
  },
] as const;
