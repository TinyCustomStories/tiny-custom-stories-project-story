# Tiny Custom Stories: public project story

This public repository contains the independently buildable project-story website for Tiny Custom Stories. The website now supports two ways to read the same project: **Story mode** leads with the product idea, evolution, experiments, failures, and founder learning in conversational language; **Builder mode** preserves the detailed implementation status, architecture boundaries, sprint evidence, delivery process, roadmap, decisions, and open questions.

It is not the Tiny Custom Stories parent/child application. The private product repository, backend, internal research, operational documentation, private issue links, and family data are intentionally outside this repository.

The published site is expected at [tinycustomstories.github.io/tiny-custom-stories-project-story](https://tinycustomstories.github.io/tiny-custom-stories-project-story/). Public pages use static-host-safe fragment routes. Existing routes remain stable, including [Decisions](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/decisions), [Roadmap](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap), [Open questions](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/questions), and the legacy [Sprint 1](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-one) deep link. The main header now stays focused on the explanatory story: [Development story](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/development) groups the sprint chapters through Tiny Games and links deeper to the working record; [How we build](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/delivery) explains the delivery system; and [What we learned](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/learnings) separately holds failures, experiments, and founder learning.

Story mode is the default. The Story / Builder toggle stays available in the shared header and preserves the current route, so a reader can move from a narrative explanation to the technical version of the same subject without starting over. Working-record routes such as Decisions, Roadmap, Open questions, and the Sprint chapters remain available beneath the primary narrative rather than being duplicated into a second site.

The [delivery dependency explorer](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap/explorer) shows the open roadmap issues and how they connect. The [refresh instructions](documentation/PublicProjectStory/DeliveryDependencies.md#refresh-the-explorer) describe how to review and update its public snapshot.

## December 28, 2026 · A book that survives a restart

[What works today](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/?section=product-snapshot) separates the persistent fictional AI studio, disposable offline examples and earlier [Tiny Games](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-seven) trials. The [December account](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/delivery?section=december) follows 32 completions from a starting group of 90. It explains what the shared meter can tell us, how earlier work was reconciled and why using the product changed our priorities.

- Between 03:42 and 03:55 UTC, Git and GitHub showed 5,146 commits reachable from development, 1,319 pull requests created and 1,272 merged across targets. Of 619 issues, 561 closed (558 completed) and 58 stayed open. The issue inventory includes 516 task labels and 30 epic labels.
- The Alpha Delivery snapshot accounts for all 58 open issues and 87 published relationships. The 11 milestones include Post-Sprint 3, Sprint 7 and Sprint Infinity. Sprint 3.5 was proposed only. Sprints 4 and 5 closed for engineering. Real-family release remains closed.
- Three product workflow definitions remain. Product Actions paused December 24. Historical runs total 2,546 with 1,806 successful, 294 failed, 413 cancelled and 33 other. This separate public site retains its PR checks and GitHub Pages workflow.
- The [18-page dossier](https://tinycustomstories.github.io/tiny-custom-stories-project-story/documents/tiny-custom-stories-project-dossier.pdf) shares the dated totals. Two earlier fictional screenshots illustrate the plan and shelf. Neither depicts a new AI request.

Earlier entries below describe their own dates and policies.

## November 4: verified delivery numbers and restored cost-aware CI

The public site's **How we build** activity panel and public dossier now use a dated **November 4, 2026 (UTC)** product-repository snapshot. GitHub REST development commit pagination found page **3,977** present and **3,978** empty (`per_page=1`). Repository-scoped GitHub search reports **968 PRs created / 928 merged** and **597 issues** (**516 task-labeled; 486 closed / 111 open**). The `.github/workflows` directory on `development` has **four product workflow definitions**. Actions history reported **1,971 total runs / 1,372 successful / 257 failed / 333 cancelled** at snapshot capture. These cumulative totals include superseded activity and do not measure today's pass rate, individual developer output, or a passed sprint.

**November 3 CI restoration (DEC-2026-092):** Backend, Frontend, and Repository Tools now have path-filtered `pull_request` triggers for relevant code changes. Task/draft/direct-bugfix code PRs run affected lightweight hosted checks automatically. A ready `epic/* → development` checkpoint instead runs the affected **full** suites (backend audit/format/build/API and MongoDB integration, frontend audit/build/tests, repository-tool checks). Playwright browser/visual work remains a separate **manual, epic-only** workflow. Unrelated documentation changes can correctly have **no product CI run**; missing, pending, cancelled or stale required code checks must not be described as passing. Superseded PR runs are cancelled to contain cost; there are no automatic `push` CI triggers for the product repository. GitHub Actions starts were restored after permitted-action policy fixes. The separate public-story repository still runs PR CI and deploys a static site from `main`; this is **not** a product staging or production deployment.

The updated **18-page November 4 PDF** adds a new Sprints 4/5/5.5 chapter and updates its sprint roadmap, delivery counts, CI description, edition metadata and verification assertions. The CI workflow continues to render and check every PDF page. Historical October snapshots below remain for comparison and are labeled by date.

## November 4: Sprint 4, 5, and 5.5 chapters now visible

The public website's Development story previously stopped its navigable sprint chapters at Sprint 3. It now has first-class, deep-linkable [Sprint 4](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-four), [Sprint 5](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-five), and [Sprint 5.5](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-five-point-five) chapters in both Story and Builder modes.

- **Sprint 4:** November 3 local synthetic evidence includes a fictional cover and ten code-built drawings, recoverable parent visual review, immutable text/visual approval, and protected reopen on an integration epic. The story-relevance, failure, isolation, measurements, development integration, release and child-publication gates are still open.
- **Sprint 5:** A later accepted child-facing outcome: separate publication, read-only approved-story projection, cover-led child library, and calm ten-page reader. No final child-reading outcome is claimed.
- **Sprint 5.5:** A new public discovery checkpoint with fictional Ari and bounded choices, intended to demonstrate the link between a living Child Map and a **fresh** AI story. The early example UI is not live-AI proof. Homepage discovery, a richer Child Map preview, visibly colorful story pages using the shared renderer, hard anonymous rate/concurrency/spend gates, truthful fallback, and acceptance evidence remain open.
- **Release sequencing:** Restricted fictional-data staging and any later invitation-only real-family text-story Alpha are independently capability-gated; neither requires premature Sprint 4/5 completion nor waives qualified real-family release review.

The site roadmap preserves Sprint **5.5** as an insert between **5** and **6**, with explicit status labels. The first sprint-chapter refresh intentionally left delivery figures and the PDF at their October 21 checkpoint; the subsequent **November 4** delivery/PDF refresh, documented above, supersedes that dated artifact while preserving its historical record. No private issue links, family records, paid provider calls, or product runtime changes are included.

## October 29: Moving Map as a comparative experiment

The [Moving Map article](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/articles/moving-map) now compares TDD, BDD, GitHub's spec-driven approach, OpenAI's harness engineering and Symphony, and Anthropic's context/long-running agent practices. It treats these as complementary tools, not inferior alternatives. The public story is explicit that **Moving Map is our early working hypothesis**: shared architectural discoveries might be propagated to affected concurrent agents with less issue-board churn, but better delivery, fewer regressions and lower coordination cost have **not** been demonstrated. The [portable guide](documentation/moving-map-starter/README.md) uses the same experimental framing and links primary sources.

## October 29: Moving Map — story, adoption, and list-numbering fix

The public [Moving Map Development article](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/articles/moving-map) now begins with an illustrative event-booking team whose accepted product decision does not reach all its coding agents, rather than a pizza/order integration bug. It explains both the technique and how to bring it to another application, including [portable starter files and prompts](documentation/moving-map-starter/README.md). The starter kit is not an agent messaging service; teams still need a real shared channel or sequential integration for dependent work.

The article's ordered list previously embedded numbers in the step headings while the browser also generated list markers, causing doubled numbers. The headings now rely solely on semantic list numbering. The Lessons and development/delivery pages link to the practical setup. This is a proposed technique and a pilot, not evidence of measured productivity improvements. The fixed-layout October 21 PDF remains a separate dated checkpoint and has not been rewritten for this editorial update.

## October 21 PDF refresh

The fixed-layout PDF has been regenerated from the maintained ReportLab source as a **17-page October 21 edition** rather than continuing to relabel the October 1 historical document. It now reflects the October 4 demonstrated synthetic/local Sprint 2 outcome, the accepted smaller Sprint 3 target and its bounded October 20-21 fictional experiments, the accepted Visual Theme System direction, refreshed activity numbers, and the lesson about design philosophy and visual language improving agent handoffs. It preserves the release boundary: no real-family use or full Sprint 3 outcome is claimed. The stable public PDF URL is unchanged. Automated PDF content and render checks accompany the website's existing quality gates.

## October 21 update: design as a development tool and narrower synthetic proofs

The [Lessons route](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/learnings) now has a sixth chapter, **A design philosophy became a development tool**. The founder found that two living documents, a decision-making philosophy and a reproducible visual language, made new pages and agent handoffs more coherent. The narrative explains why the four TCS surfaces may differ while sharing foundations. It labels this as founder experience, not independent usability research or a measured speedup.

The October 20 reviewed development checkpoints added an opt-in, **Development-only fictional candidate preview** with independently selectable story idea and feel. The candidate is an unassessed, transient cover and ten text pages, not a saved, approved, or child-visible story. A separate October 21 bounded local exercise reached approval and reopen of a fixed fictional story through actual application/API/persisted-data boundaries. This proves one narrow local path, not the complete accepted parent journey or safe live-model generation. The Sprint 3 outcome and real-family release gates remain open; later epic-only mapping work is not claimed as development-shipped functionality.

The Home, Development, Sprint 3, Architecture, Design, Lessons, public entry/roadmap records, and updated dossier now distinguish those results. The refreshed **October 21 Eastern / October 22 UTC** snapshot reports **3,803 commits reachable on `development`**, **813 PRs created / 775 merged**, **585 issues** (**506 task-labeled; 464 closed / 121 open**), **4 product workflow files**, and **1,668 workflow runs / 1,121 successful**. GitHub REST commit pagination (`per_page=1`, last nonempty page 3,803), scoped issue/PR search counts, four development workflow files, and Actions `total_count` responses were checked separately. **Reachable commits now include older merged history**, making raw commit-count growth particularly unsuited to measuring this week's delivery. The October 16 totals below are preserved as a historical checkpoint. The stable routes, editorial visual character, public/private separation, and October 1 PDF companion remain.

## October 16 update: the difficult Sprint 3 chapter

The site now includes a retrospective drawn from local Codex history and checked against current decisions and delivery evidence: repeated requests for executable work, original outcomes remaining blocked, fragmented parent-journey delivery, scope growth, stalled sessions and open PRs, shared-host verification, and context/model handoffs. The lessons appear in both reading modes. A mandatory extra planning stage is described as a proposal, with no claimed speedup.

The October 14 scope reset now appears across Home, Development, Sprint 3, Roadmap, Architecture, and the public working record. The reduced fictional profile-only Fun & Fantasy checkpoint remains an intermediate integration target, not usable Alpha or a passed sprint. Reviewed epic merges include plan input, offline candidate generation/checking/application, and immutable approved-version reading; their complete assembled journey remains unverified. Optional source and advanced authoring capabilities remain unavailable in the checkpoint.

The **October 16, 2026 UTC** snapshot is **1,653 development commits**, **727 PRs created / 690 merged**, **564 issues** (**493 task-labeled; 441 closed / 123 open**), **4 product workflow files**, and **1,646 workflow runs / 1,106 successful**. Counts come from fetched development history, bounded GitHub search counts, and Actions REST `total_count` responses. They are activity measures, not completion or current-code pass rates. See [Sprint 3 lessons and evidence method](documentation/PublicProjectStory/Sprint3Lessons.md).

The architecture explorer retains its topology and updates the partial epic-implementation labels, offline checkpoint explanation, deferred optional context, and separate configurable synthetic provider path. Existing routes, reading modes, design, and PDF path remain stable. The PDF remains the October 1 checkpoint.

## October 11 update: Story Plan, doodle experiments, and a healthier backlog

The public site now uses an October 11 repository snapshot: **1,611 commits** reachable on `development`, **658 PRs created / 621 merged**, and **501 issues tracked** (**430 task-labeled**, **399 closed / 102 open**). The **four product CI workflow files** were verified on `development`. The historical **1,344 workflow runs / 941 successful** are still labeled as an October 5 measurement and have not been re-counted.

- **Studio progress:** An early protected Story Plan review, explicit acceptance, and current-plan recovery have merged into the Story Creation epic branch. A default-off OpenRouter adapter for fixed fictional tests has landed on `development`. Neither fact means a fully generated, approved book is available.
- **Visual experiments:** Two fictional ten-page books plus covers were rendered with basic code-built doodles. Local SVG measurement and the limits of unusual scenes/long text are documented as early groundwork, not a completed Sprint 4 visual layer.
- **Workflow improvement:** Queue preparation now checks completed work and original sprint outcomes before creating more Ready tasks. Smaller PRs are still encouraged when they truly unblock a result. The local coordinator can recover from a rejected Ready preflight without retaining a stranded run.
- **Editorial cleanup:** Story and Builder copy now reads more naturally, with long em and en dashes removed from the React pages, metadata, public architecture explorer, and public source copy.
- **Boundaries:** All public statements distinguish `development` from epic branches and demonstrations from release. The PDF remains the October 1 companion checkpoint.

## What changed in the October 9 delivery and Story Studio refresh

This update uses the Project Story Sync workflow and current October 8 to 9 repository evidence. It adds the next chapter rather than replacing the site's Story/Builder reading modes or editorial design.

- **Story Studio:** The site now describes merged protected profile-based entry, saved setup/purpose, and early feel/reading slices alongside direct page/cover editing and version restore. Complete Story Plan, generation, assisted revisions, approval, and the end-to-end Sprint 3 outcome remain open.
- **Delivery workflow:** Normal feature issues now have one intended owning epic, task PRs integrate into an epic branch, and coherent reviewed checkpoints integrate into `development`. The native hierarchy migration and broader rollout are not presented as universally finished.
- **CI cost (October 9 historical policy, superseded November 3):** The October 9 policy superseded the earlier daily/monthly and task-hosted cadence: tasks receive local verification and substantive review; affected hosted suites are manual, epic-branch-only, and exact-head for checkpoints; hosted browser tests are optional. Actual required GitHub checks still apply. The separate public-story repository retains its own existing PR CI.
- **Coordination and learning:** The narrative now explains bounded Superset coordination, shared Projects snapshots, narrow request choices, live verification for important writes/merges, rate-limit pacing, and the lessons behind these tradeoffs. No measured API savings or always-on automation are claimed.
- **Text models:** The October 9 accepted direction is a founder-configured, provider-neutral synthetic text path with OpenRouter as the first intended adapter. This is not a shipped AI Lab, model leaderboard, default paid fallback, real-family transfer approval, or proof that live generation is complete.
- **Verified repository activity:** As of October 9, `development` has **1,515 reachable commits** (GitHub REST commit-list pagination), and repository issue search reports **614 PRs created / 578 merged**, **454 issues tracked** (**385 labeled task issues**, **371 closed / 83 open**), with **4 main product CI workflow definitions**. These are repository totals, not a productivity score. The previously verified **1,344 workflow runs / 941 successful** remain explicitly dated October 5 rather than being recomputed without evidence.
- **Compatibility:** Stable fragment routes, mobile brand and reading-mode placement, Sprint 1 to 3 hierarchy, private/public separation, public architecture explorer and its curated source, and the October 1 PDF dossier path/checkpoint remain unchanged. This refresh does not regenerate the dossier or export private issue content.

## What changed in the October 7 Visual Theme and statistics refresh

This refresh follows the repository's Project Story Sync workflow after the private product repository accepted the Sprint 4 **Visual Theme System** direction.

- Sprint 4 is no longer described simply as "Characters and illustrations." The accepted direction now centers on one versioned visual theme, a recurring visual cast, structured scene plans for the cover and pages, and replaceable renderers.
- The first Sprint 4 renderer is intentionally described as controlled, inexpensive, recoverable, and usable without reference photos or an external image provider. Richer AI-image generation, likeness, and print/premium renderers remain later paths behind their own privacy, safety, provider, and review gates.
- Sprint 4 is **not started**. Story Studio remains text-first, the unresolved Sprint 1 evidence still must be revisited before Sprint 4 execution, and no external image provider or likeness flow is presented as approved by this direction.
- The planned Sprint 4 demonstration should show one coherent theme across the cover and ten pages, stable recurring visual elements, one structured scene plan per page, page-scoped retry, versioned recovery, and a complete no-photo path.
- The intended parent flow is deliberately simple: start from the current story, choose or accept a theme, review the recurring cast, review page visuals, retry one page when needed, and approve a visual version.
- Visual outputs stay candidates until current Story/Theme/Cast/Scene versions and parent review accept them. Retrying one page must not silently redesign unrelated pages.
- The renderer roadmap is intentionally layered: controlled rendering first; richer model-assisted illustration, optional resemblance-based characters, and print-quality rendering later behind the same Visual Theme contracts.
- Pricing, tier names, entitlements, release sequencing, physical service extraction, and provider choices remain open. The architecture does not require another deployed service merely because visual rendering may become more sophisticated.
- The public architecture narrative now names the Visual Theme System as an accepted logical capability while preserving Story Lifecycle as the owner of Story text/revision truth and preserving the rule that logical boundaries do not automatically mean more network services.
- The October 7 repository snapshot is now 1,305 commits on `development`, 541 pull requests created / 507 merged, 422 issues tracked, 363 task issues, 334 closed / 88 open issues, and 4 main product workflow definitions.
- Pull-request, issue, and task totals were recomputed in bounded date partitions so GitHub search result caps could not silently truncate the totals. The commit count carries forward the previously verified October 5 baseline plus 43 later development commits.
- Repository-wide workflow-run totals cannot be fully recomputed from the available repository interface, so the site deliberately keeps **1,344 workflow runs / 941 successful** labeled as the older October 5 checkpoint instead of presenting them as fresh October 7 telemetry.
- The Story / Builder reading model, stable fragment routes, paper-and-ink editorial design, public-safety boundary, and October 1 dossier URL/checkpoint are preserved.

## What changed in the October 6 reading-mode refresh

- Added a persistent **Story / Builder** reading-mode switch without changing the established fragment routes.
- Story mode is now the default for the primary narrative routes: Home, The product, How it works, Development story, Architecture, How we build, What we learned, Design, and Public library.
- Builder mode preserves the pre-existing October 5 technical pages and working-record depth instead of replacing the material already in the site.
- Story mode expands the human narrative: the limits of three-fact personalization, why the Child Map became temporal, why context permission is separate from generation, how the project evolved, how AI-assisted delivery is being tested, what failed, and why staging/real users remain the next uncomfortable frontier.
- Sprint chapters, Decisions, Roadmap, and Open questions remain the detailed record underneath both modes.

## What changed in the October 5 evidence refresh

This refresh follows the repository’s Project Story Sync workflow and preserves the existing routes, paper-and-ink editorial design, public-safety boundary, and dated delivery snapshot.

- Sprint 2’s accepted **synthetic/local outcome is demonstrated** as of October 4. The closeout combines the 23-point evidence record, assembled web/API/data-store proof, real private-media-store evidence, final automated verification, founder local review, and a founder-completed VoiceOver walkthrough.
- Sprint 2 closure is deliberately narrower than real-family Alpha readiness. Qualified privacy/legal/security/child-safety review remains a later release-readiness gate before any real-family Alpha collection or use.
- Sprint 3 now has visible integrated authoring work rather than only lower-level foundations: protected Story Studio home and exact-story navigation, direct Draft page-text editing, deterministic cover editing, and Earlier Versions preview/restore are in the product.
- Controlled personalization selection/summary, paragraph-change input, continuity-decision, and final-review components also exist with synthetic responsive/accessibility evidence. Their remaining APIs, policy gates, workspace integration, generation behavior, and approval mutations are still described as unfinished.
- The accepted child-profile direction now requires one protected saved name and completed-years age from 2 to 12 before Child Map or Story Studio. Additional Child Map enrichment remains optional, with no birth-information requirement or per-story name/age override.
- Current shipped Story routes have an authorization evidence matrix, but the public story does not use that evidence to claim unfinished Sprint 3 endpoint families are complete.
- The aggregate GitHub delivery snapshot was recomputed from live repository evidence on **October 5, 2026**: 1,262 commits on `development`, 497 pull requests created / 464 merged, 401 issues tracked, 347 task issues, 305 closed / 96 open issues, 4 workflow definitions, 1,344 workflow runs, and 941 successful runs.
- **How we build** is now intentionally about the delivery system itself: the dated repository snapshot, small reviewable tasks, CI gates, browser evidence, agent-assisted execution, review/fix/re-review, and outcome evidence.
- **What we learned** is a separate route for the retrospective material: browser CI that became too expensive at PR cadence, green isolated tests that did not prove the assembled system, parallel agents competing for one GitHub API budget, and tooling pilots where adoption was allowed to stop when the value did not justify the complexity.
- The learning route also explains why TCS has become a practical AI-learning laboratory for its founder. The idea predates the current build, but active development created a reason to read, test, and evaluate new AI models, agent patterns, tools, and engineering methods almost every day. Pre-launch flexibility makes experimentation comparatively cheap, while the public narrative keeps an explicit boundary: novelty must earn its complexity, and production paths should become more conservative as real users approach.
- It also names the next uncomfortable milestone: the founder has never deployed this product into a staging environment or run its generative-AI path for real users. The public story treats that as an exciting unresolved engineering frontier, with provider transfer, safety/quality, cost, deployment, recovery, observability, and release evidence still required before confidence is earned.
- The generated dossier remains the October 1 fixed-layout checkpoint in this refresh; its stable URL is preserved rather than publishing an uninspected PDF revision.

## Historical: what changed in the October 1 refresh

The September 24/25 edition already introduced Sprint chapters, Architecture, How we build, and the dated delivery snapshot. This refresh preserves that structure and updates what the repository now proves:

- Sprint 1 still has substantial implementation and evidence while its outcome gate remains explicitly open.
- Sprint 2 is now substantially implemented rather than merely accepted scope: core temporal Child Map flows, current/history views, Right Now and Then & Now, protected lifecycle work, data-driven deterministic Discovery, private-media work, and deletion infrastructure have landed.
- Discovery moved from compiled seed questions to versioned structured content packs, immutable catalog snapshots, indexed candidate retrieval, deterministic metadata/context/history scoring and diversity, safe contextual templates, and bounded catalog provenance.
- Sprint 2 still has an open outcome gate. Remaining product slices, final cross-cutting evidence, qualified privacy/legal/security/child-safety review, and the final integrated demonstration are not presented as complete.
- The conservative Sprint 2 private-Alpha privacy/consent/retention boundary is now a confirmed product decision, while qualified review remains a separate readiness requirement before real-family use.
- Authenticated Home remains an intentional child-safe destination. Sign-in may still land in the Story Library, while Home ↔ Library navigation is an accepted direction with implementation/regression work still underway.
- Sprint 3 now has concrete foundation implementation: pre-generation StoryRequest persistence, protected summary reads, provider-neutral blueprint/validation contracts, generation-operation state, architecture tests, deterministic page rendering, and original decoration assets. Full generation, Story Studio editing, approval, and the outcome gate remain ahead.
- The main repository delivery snapshot was recomputed from current evidence: 981 commits, 354 pull requests created, 329 merged, 289 issues tracked, 263 task issues, 188 closed / 101 open issues, 3 main product CI workflows, 754 workflow runs, and 602 successful runs as of October 1, 2026.
- The engineering-process story now also reflects explicit dependency chains, parallel isolated task execution, backlog stewardship, systematic debugging, verification-before-completion, and review/fix/re-review loops without turning the site into an AI-tool advertisement.

## Public architecture explorer

The existing Architecture route now includes a curated interactive Archify view at the stable static path `public/architecture/system.html`. Its maintained public-safe source is `public/architecture/system.architecture.json`, and the Home route uses `public/architecture/preview.svg` as a lightweight teaser instead of loading the full explorer immediately.

The public artifact is derived from the canonical architecture knowledge in the private product repository, but private Archify output is **not published verbatim**. Source paths, commit provenance, environment details, credentials, and attack-relevant implementation detail are removed before publication. Implementation status remains explicit so accepted or open boundaries are not presented as shipped product.

Maintenance and Project Story Sync rules are documented in [ArchitectureExplorer.md](documentation/PublicProjectStory/ArchitectureExplorer.md).

## Run locally

Requires Node 24.20.0 and npm 11.19.0.

```shell
npm ci
npm run dev
```

## Verify

```shell
npm run verify
```

This checks formatting, linting, TypeScript, the production build, and tests.

## Regenerate the dossier PDF

Install the PDF-specific dependency, then generate the stable public document:

```shell
python3 -m pip install -r requirements-pdf.txt
npm run generate:pdf
```

The generator writes `public/documents/tiny-custom-stories-project-dossier.pdf`. Render and visually inspect all pages after changing the generator or its content; successful generation alone does not prove that the fixed layout is correct.

## GitHub Pages deployment

The deployment workflow runs after relevant changes to the default branch. It builds with the repository base path and deploys only the disposable `dist/` artifact to GitHub Pages. The site has no product APIs, secrets, or environment configuration.

The stable dossier path is preserved. When the generator changes, deployment regenerates the PDF before the site build so the published companion reflects the same public story as the website.

## Design and compatibility rule

This repository evolves the existing public project story; it does not redesign it from scratch.

Prefer:

**existing foundation → additive evolution → targeted refinement**

over:

**delete → regenerate → redesign**

Preserve established typography, color, spacing, cards, status labels, fragment routes, accessibility behavior, responsive composition, public-editorial character, dossier URL, CI, and deployment behavior unless accepted project evidence explicitly supersedes them.

The public story shares Tiny Custom Stories design DNA with the product while remaining its own editorial surface. It should not look identical to either the child or protected-parent application.

## Public-content curation

This repository is a deliberate public summary, not an automatic export from private project materials. Before publishing a change:

1. Preserve the source statement’s knowledge status: confirmed decision, verified fact, proposal, assumption, or open question.
2. Rewrite it for a general audience without upgrading uncertainty into a promise.
3. Exclude private links, credentials, tokens, environment values, family or child information, personal data, private research, and attack-relevant implementation detail.
4. Review every new public text and visual asset for those boundaries.
5. Obtain founder approval before publishing a material content or visual change.

The public information architecture, wireframes, screenshot-evidence guidance, design-continuity rule, and architecture diagrams live in [documentation/PublicProjectStory](documentation/PublicProjectStory/README.md).
