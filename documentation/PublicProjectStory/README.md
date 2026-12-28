# Public Project Story documentation

## December 28, 2026 · A book that survives a restart

[What works today](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/?section=product-snapshot) separates the persistent fictional AI studio, disposable offline examples and earlier [Tiny Games](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/sprint-seven) trials. The [December account](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/delivery?section=december) follows 32 completions from a starting group of 90. It explains what the shared meter can tell us, how earlier work was reconciled and why using the product changed our priorities.

- Between 03:42 and 03:55 UTC, Git and GitHub showed 5,146 commits reachable from development, 1,319 pull requests created and 1,272 merged across targets. Of 619 issues, 561 closed (558 completed) and 58 stayed open. The issue inventory includes 516 task labels and 30 epic labels.
- The Alpha Delivery snapshot accounts for all 58 open issues and 87 published relationships. The 11 milestones include Post-Sprint 3, Sprint 7 and Sprint Infinity. Sprint 3.5 was proposed only. Sprints 4 and 5 closed for engineering. Real-family release remains closed.
- Three product workflow definitions remain. Product Actions paused December 24. Historical runs total 2,546 with 1,806 successful, 294 failed, 413 cancelled and 33 other. This separate public site retains its PR checks and GitHub Pages workflow.
- The [18-page dossier](https://tinycustomstories.github.io/tiny-custom-stories-project-story/documents/tiny-custom-stories-project-dossier.pdf) shares the dated totals. Two earlier fictional screenshots illustrate the plan and shelf. Neither depicts a new AI request.

Earlier entries below describe their own dates and policies.

## November 4 delivery, CI and PDF reconciliation

The static public website and its PDF have a new public-safe, dated evidence snapshot. The source is the private product repository's GitHub API; the published site does not query it or expose secrets.

- **Development history:** 3,977 commits reachable on `development`, bounded by the first empty `per_page=1` commit page at 3,978. Includes older history newly reachable from merges.
- **PRs:** 968 created, 928 merged. PR totals include epic-branch work not necessarily merged into `development`.
- **Issues:** 597 total (486 closed / 111 open), including 516 `type:task` issues.
- **Actions:** four workflow definitions on development; 1,971 repository-wide runs of which 1,372 succeeded, 257 failed and 333 were cancelled. These are historical run outcomes; cancelled superseded runs do not indicate a current-code failure.
- **CI/CD:** as of November 3, affected **code** PRs automatically run lightweight frontend, backend or repository-tools checks; ready epic-to-development PRs run fuller suites on affected paths. Documentation-only PRs may have no product checks. A separate manual dispatch covers epic-level Playwright/browser evidence. Product CI has no automatic `push` trigger and does **not** deploy the application.
- **Public site:** its own PR checks and main-branch Pages deployment are independent of product CI.
- **PDF:** updated to an **18-page November 4** edition, with an added Sprints 4/5/5.5 page and current delivery/CI snapshot. The PDF generation test checks page count, named sections and bounded rasterized output.

These values come from independently retrieved GitHub REST counts, `development` workflow YAML, and the accepted November 3 CI policy. They are not a productivity score, mergeability guarantee, product-release pass rate or a staging deployment. Historical October checkpoints below are intentionally retained as dated history.

## October 28 Moving Map Development: general-audience revision

The seventh lesson names the technique **Moving Map Development (MMD)** and links to a rewritten, shareable introduction at the stable [Moving Map article route](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/articles/moving-map). The article addresses any human or AI-assisted software team, opens with a fictional pizza-ordering example, explains why shared assumptions become stale, teaches a concrete discovery/review/revalidation workflow, and relates MMD to Agile and TDD without claiming it replaces either. The Tiny Custom Stories adoption appears only in a short bottom-of-article origin note dated October 28, 2026.

The new editorial framing invites teams to try and evaluate an early technique, rather than promising demonstrated productivity, novelty over all existing practices, automatic agent notifications, or real-family release readiness. The existing hash route, navigation, Story and Builder modes, dated October 21 activity snapshot, and October 21 PDF companion stay unchanged.

## October 28 Moving Map lesson and long-form article

The Lessons route adds **Moving Map** as a seventh chapter. Its linked [long-form editorial article](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/articles/moving-map) explains why agent coordination must propagate material discoveries across Child Map, Story Generation, and Story Studio, and documents human-set product intent, reviewed architectural autonomy, affected-work revalidation, optional TDD and risk-based verification. The standalone article uses the shared public editorial visual language, local section navigation, responsive long-form typography and the Story/Builder reading-mode control. It is a founder essay and explicitly identifies hypothetical examples.

The October 28 product-repository decision and merged agent guidance establish a **pilot**, not measured productivity, reduced defects, reliable automatic notifications, or a completed family-facing outcome. The new article is a sixteenth site route, linked contextually from Lessons and How we build, not added to the main header. All prior delivery statistics remain dated October 21 and the 17-page PDF remains an October 21 fixed-layout checkpoint; neither is silently represented as current October 28 telemetry or refreshed PDF content.

This directory explains the public Tiny Custom Stories project-story site in a format that can be read without opening the application.

The public site is a multi-route single-page application with two reading modes over the same stable routes. **Story mode** is the default and explains the product, evolution, build experiment, failures, and lessons as a narrative for a general reader. **Builder mode** preserves the existing technical pages with implementation status, capability boundaries, delivery evidence, and working-record detail. Switching mode does not change the current route. Sprint 1 keeps its stable deep link, while Sprints 1, 2, 3, 4, 5, and 5.5 are grouped beneath Development story, with separate evidence and release-readiness statuses rather than inferred completion.

## October 21 fixed-layout dossier refresh

The maintained ReportLab generator now produces a 17-page October 21 edition at the existing public PDF path. It replaces the October 1 content with the demonstrated Sprint 2 synthetic/local result, the bounded October 20-21 Sprint 3 evidence and still-open gates, current dated repository statistics and caveats, the Visual Theme System direction, and the founder-observed value of two living design documents. CI checks its text, page count and rendered pages. The responsive site remains the most current accessible narrative; this dossier is a dated snapshot.

## October 21 design-learning and synthetic-progress update

The public Lessons route adds **A design philosophy became a development tool** as the sixth thematic chapter, keeping the existing shared reading/navigation system, expandable notes, and two modes. The founder's October 21 reflection that the two accepted documents have been unusually helpful for building features is labeled explicitly as experiential feedback. The lesson separates the design philosophy (values, tradeoffs, audience and interaction boundaries) from the visual language (tokens, component recipes, responsive rules, and interaction states). It explains how coding agents consult both and why new applications should reuse that approach without copying TCS visual assets.

The site also reports October 20 merged development checkpoints for an opt-in, fictional-input-only unassessed preview and separate story-idea/feel choices, plus an October 21 narrowly verified persisted synthetic approval/reopen exercise. Those paths are not conflated with each other or with the still-open accepted profile-only Sprint 3 outcome. In particular, transient candidates are not saved stories, later mapping code on epic branches is not development-shipped, and no provider-transfer, real-family Alpha, or release gate is claimed to pass.

The October 21 Eastern / October 22 UTC activity snapshot is newly verified: 3,803 commits reachable on `development`, 813 PRs created / 775 merged, 585 issues (506 task-labeled, 464 closed / 121 open), four main workflow files, and 1,668 workflow runs / 1,121 successful. The commit count was bounded by GitHub REST pagination at pages 3,803 (present) and 3,804 (empty) with `per_page=1`; searches used repository-scoped PR/issue populations, and Actions counts came from REST `total_count`. Historical ancestry now reachable through development can make commit totals jump without indicating equal recent productivity. The October 16 figures remain a prior checkpoint in the root README and Sprint 3 evidence notes. The PDF is now an updated 17-page October 21 fixed-layout checkpoint. No live family data, private links, internal configuration, or sensitive implementation details are published.

## October 16 reading and navigation redesign

All 15 routes now use a shared reading structure in both Story and Builder: a restrained opening, comfortable reading column, local section navigation with current location, individual-topic lookup, and mobile recomposition. The warm palette, three type families, original home-screen doodles, status language, public boundaries, and static GitHub Pages hosting remain.

**Lessons** is the shorter navigation label for the unchanged `/#/learnings` route. The former overlapping retrospective sections are grouped into six thematic chapters with nearby optional field notes. Expand all supporting notes exposes the complete mounted record for Find and comparison; printing expands the record and restores the reader's choices afterwards. Consequential limits remain visible.

Read the [audit, direction comparison and content mapping](ReadingExperiencePilot.md), [updated wireframes](Wireframes.md), and [verification evidence](ScreenshotEvidence.md). This is a designer/engineer walkthrough, not a user-research result. No project statistics, sprint completion state, release permissions, PDF content, or private product policy are updated by this reading redesign.

## October 14 privacy and trust website update

The existing Development story now shows the privacy and trust planning checkpoint in both Story and Builder modes. The existing Roadmap page explains the planned sequence and links to the [public planning record](PrivacyAndTrustRoadmap.md). This is visible website copy, not a live application Privacy Notice or an implemented privacy feature.

US, EU/EEA, UK and India remain research scopes, not approved release markets. Qualified real-family privacy, security and child-safety review remains required. The website keeps all existing routes, activity statistics, styles, architecture assets and the October 1 PDF companion.

## October 16 Sprint 3 retrospective and evidence refresh

[The Sprint 3 field notes](Sprint3Lessons.md) explain the founder pain behind the scope reset: new Ready work without closure of original outcomes, dependency-first delivery that fragmented the parent journey, stopped sessions and unfinished PR handoffs, shared-host verification, and context/model routing. The narrative is paraphrased from local Codex history and checked against accepted decisions, source, merge metadata, and live Project 1 evidence. Private transcripts and unverified historical task-growth counts are omitted.

Home, Development, Sprint 3, Roadmap, Architecture, and both learning modes now distinguish the intermediate profile-only Fun & Fantasy checkpoint from the broader product. Reviewed plan/generation/checking/application/read slices remain epic-branch evidence; the complete assembled journey is not claimed. Current totals and their calculation method are recorded in the field notes. The public diagram retains topology and updates status and provider labels; the October 1 PDF companion remains historical.

## October 12 privacy and trust planning checkpoint

The [Privacy and trust roadmap](PrivacyAndTrustRoadmap.md) captures the recorded Sprint Infinity work on US, EU/EEA, UK, and India applicability, privacy notices, parental verification and consent, rights requests, technical collection, and retention. It separates documentation, conditional implementation, and integrated evidence while preserving the existing qualified real-family release review.

This is a repository documentation update, not a live application Privacy Notice or a claim that the planned controls have shipped. The responsive website, its dated activity snapshot, and the October 1 PDF companion are unchanged by this checkpoint.

## October 11 evidence checkpoint

The site is now dated October 11, 2026 and the main repository figures are **1,611 commits** on `development`, **658 PRs created**, **621 merged**, **501 issues** (**430 task-labeled, 399 closed, 102 open**), and **four main product CI workflow files**. The older October 5 workflow-run history is still explicitly dated.

Public updates now separate Story Plan review/recovery on an epic branch from the default-off, fictional-input-only OpenRouter adapter on `development`. Two fictional books test reusable geometry-based doodles as preparatory visual work, without declaring Sprint 4 finished or real-family image/data flows approved. Backlog stewardship now reconciles original outcomes before growing Ready, and rejected local-coordinator preflights can recover without retaining a stranded run.

Story and Builder copy, page metadata, and the separate public architecture explorer no longer use long em or en dashes. The October 1 PDF dossier remains a historical fixed-layout companion.

## October 9 evidence checkpoint

The public story now reflects the newest protected Studio start/setup slices, accepted epic-scoped task-to-checkpoint integration, the switch to manual epic-only hosted product CI, bounded coordinator/agent GitHub reads, and founder-operated synthetic text-model configuration. These are presented with separate labels for delivered work, accepted directions, and release gates.

The Builder-mode delivery snapshot is dated **October 9, 2026**: 1,515 commits reachable from the main product `development` branch; 614 PRs created and 578 merged; 454 issues (385 task-labeled; 371 closed and 83 open); four product workflow definitions. Commit totals were validated by GitHub's development-branch commit listing, and issue/PR totals by GitHub issue-search counts. The workflow-run count remains the **October 5** historical checkpoint, not an October 9 measurement.

At the time of the October 9 policy, product task PRs did not imply automatic hosted CI. Reviewable task changes used local checks and affected epic suites were manually dispatched. **This historical October 9 policy was superseded on November 3 by automatic, path-filtered quick checks on affected code PRs**, with fuller affected suites on ready epic checkpoints. Browser testing is optional epic-level evidence. The separate public-story PR CI continues unchanged. These pages are not an audit of actual repository protection settings.

New provider wording describes **intent**, not delivery: OpenRouter is the first planned synthetic text adapter behind a founder-controlled server configuration. Story quality and real-family transfer still have distinct gates.

The site preserves both reading modes, all existing routes, responsive editorial presentation, the public-safe architecture explorer, and the unchanged October 1 fixed-layout PDF companion.

## What is documented here

- [Privacy and trust roadmap](PrivacyAndTrustRoadmap.md) explains the planned legal/privacy work, implementation sequence, and remaining release-review boundary without publishing private policy drafts.
- [Wireframes](Wireframes.md) describe the information architecture, conceptual architecture, and intended responsive layouts in accessible text diagrams.
- [Screenshot evidence](ScreenshotEvidence.md) records reviewed visual states and the conditions under which they were captured.
- [Architecture explorer](ArchitectureExplorer.md) defines the public-safe Archify derivative, stable asset paths, curation boundary, and refresh contract.
- The shared **Story / Builder** toggle is persistent across routes. Story mode supplies narrative versions of the primary public pages; Builder mode retains the detailed technical material, now refreshed through October 9.
- Both modes of **How we build** include the same dated, public-safe activity snapshot and its scope and limitations. Story explains the human workflow behind small tasks, specialist agents, repository-owned memory, review loops, testing, and documentation; Builder adds the exact delivery/verification system. Both Design views include the shared principles, approximate design proportions, font families, palette values and surface themes.
- The **Lessons** route separately holds engineering retrospectives, failed experiments, tool-pilot outcomes, founder learning, and the next unresolved delivery frontier so process mechanics and lessons do not compete on one page.
- **Decisions**, **Roadmap**, and **Open questions** remain stable public routes but are deliberately removed from the main header and linked contextually from Development story.
- The [Public Project Dossier](https://tinycustomstories.github.io/tiny-custom-stories-project-story/documents/tiny-custom-stories-project-dossier.pdf) is a portable companion at a stable path. It supports the website rather than replacing the website's semantic, responsive version.

These documents describe the public-information experience only. They do not expose the private implementation repository, adopt policy from exploratory material, or publish security-sensitive operating detail.

## Reading-mode rule

The two modes are not separate sites and must not drift into different factual realities. They share routes, project status, public-safety boundaries, and the same underlying evidence.

- **Story mode** may simplify terminology, use examples, explain motives, and spend more words on cause-and-effect.
- **Builder mode** may use exact capability names, status vocabulary, dated evidence, and working-record links.
- A Story-mode simplification must never upgrade incomplete work into a completed claim.
- A Builder-mode detail should not be copied into Story mode merely because it exists; the narrative should include it only when it helps the reader understand why the product or process changed.
- Working-record routes can remain Builder-like even when reached from Story mode. They are the receipts underneath the narrative.

## Design continuity

The October 6 reading-mode refresh is an additive evolution of the September 24/25 site and the October 1 evidence refresh.

The public story remains the **Public editorial** surface from the accepted Tiny Custom Stories design language: warm paper-like surfaces, deep ink, restrained playful accents, large editorial type, visible knowledge status, strong hierarchy, accessibility, and responsive recomposition.

The rule is:

**same Tiny Custom Stories design DNA → surface appropriate to its purpose**

The public story should not mechanically copy the child library or protected parent experience. New development, architecture, roadmap, and status content should feel like the same public site becoming richer.

Before replacing an established route, component, pattern, or artifact, determine whether newer accepted evidence actually supersedes it. Otherwise prefer reuse and targeted extension.

## Vocabulary

- **Public project story**: A founder-reviewed explanation of the project for a general audience.
- **Knowledge status**: A label that states whether a public entry is a confirmed decision, verified fact, proposal, assumption, or open question.
- **Outcome gate**: Evidence that a sprint's accepted family/product outcome meets its transition criteria. Closed issues are supporting evidence, not proof by themselves.
- **Capability boundary**: A named owner and application contract. It does not automatically imply a separate network service.
- **Temporary sequencing exception**: A documented decision permitting bounded later-sprint work while an earlier gate remains explicitly open.
- **Fragment route**: A page address such as `/#/decisions`. The browser keeps the static GitHub Pages document path while the application presents the requested page.
- **Delivery snapshot**: A dated aggregate of main-repository activity such as commits, pull requests, issues/tasks, sprint count, and GitHub Actions runs. It is not live telemetry or a productivity score.
- **Portable companion**: The generated fixed-layout PDF at the stable public path.

## Current public-safe architecture story

The public site describes the following accepted responsibility boundaries without exposing internal operational secrets:

```text
Child / parent browser
        |
        v
Web experience
  - child-safe read-only surface
  - protected parent surface
        |
        v
Application API
  - family authority
  - application contracts
        |
        +--------------------+
        |                    |
        v                    v
Child Map Discovery      Story capabilities
- versioned data packs   - Story Lifecycle
- indexed candidates     - Context Selection
- deterministic scoring  - Story Generation
- safe context/provenance
        |                    |
        +---------+----------+
                  |
                  v
      Family-scoped documents + private media
```

Sprint 2’s accepted synthetic/local outcome is now demonstrated, while qualified real-family release review remains a separate later gate. Story Lifecycle also has integrated protected authoring slices: Story Studio home/exact-story navigation, direct page-text editing, deterministic cover editing, and Earlier Versions preview/restore. Context Selection and Generation still have incomplete policy, API, provider, and integration work. Story Generation remains deliberately extractable later, but the Alpha default stays physically simple until operational evidence justifies worker/service extraction.

## Maintenance rule

When a public-site route, reading mode, hierarchy, responsive behavior, or knowledge-status claim changes:

1. update the relevant wireframe and public documentation;
2. preserve old fragment routes where practical;
3. review whether visual evidence needs recapture;
4. verify the stable dossier path and public links;
5. check that planned work has not been presented as completed work;
6. review the change for private material and attack-relevant detail;
7. refresh the dated delivery snapshot only from aggregate repository evidence, never by exposing a private token or private issue content in the public browser;
8. when the canonical architecture materially changes, refresh the public Archify source and generated HTML under the curation rules in [ArchitectureExplorer.md](ArchitectureExplorer.md).

Screenshots are explanatory documentation assets, not automated pixel-comparison baselines.
