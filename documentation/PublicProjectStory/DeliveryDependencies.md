# Delivery dependencies

The public explorer shows the open issues on a dated GitHub Project snapshot. Use the Workstreams sidebar or search by title and issue number. Selecting a card shows what must happen before it can start and what it unlocks.

- Solid arrows run from an open start blocker to the work that depends on it.
- Dashed arrows show sources of evidence or work needed for the full outcome. Earlier slices can proceed where the board and issue contract allow.
- The Ready view follows the board status. Parallel work calls out Ready and In Progress cards with no known open start blocker in the published diagram. A private prerequisite appears as a note when its details cannot be shared.

[Open the Roadmap explorer](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap?section=delivery-dependencies) or [open it full-screen](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap/explorer).

The [roadmap overview diagram](https://tinycustomstories.github.io/tiny-custom-stories-project-story/roadmap/delivery-dependencies.html) shows three product outcomes at a higher level.

```mermaid
flowchart LR
  subgraph Story[Signed-in story creation]
    Draft[Plan and draft] --> Review[Review and approve]
    Review --> Publish[Publish for the child]
    Publish --> Read[Read the story]
  end
  subgraph Visuals[Illustration and visual review]
    Illustrate[Build and test illustrations] --> VisualReview[Review the illustrated version]
    VisualReview --> IllustratedRead[Read the illustrated book]
  end
  subgraph Demo[Public demo]
    Examples[Fictional examples] --> Generate[Safeguarded fresh generation]
    Generate --> DemoRead[Read in the shared viewer]
  end
  Review --> VisualReview
  Publish --> IllustratedRead
```

- **Signed-in story creation.** Reviewed fictional trials let a signed-in parent edit, save, and reopen a story draft. A separate local AI studio demonstrated private publication, reading and withdrawal with fictional details. The full family sign-in and release journey remains open.
- **Illustration and visual review.** Fictional visual experiments can proceed alongside text work. The December 28 local book joined reviewed text and art for one supported setting. Other settings and qualified review remain open.
- **Public demo.** This work can proceed separately from the signed-in product path. A fictional example can already explain the idea. Fresh public generation still needs its own safety and release evidence.

Real-family testing also requires the applicable privacy, safety, and operational reviews for the features it enables. See the [public Project Story roadmap](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap) for the wider set of outcome gates.

## Refresh the explorer

Run these commands on a machine with authenticated GitHub CLI access to the private Project. Use a private checkout with the Project helper and a separate checkout of this public site. Keep captures in the private checkout’s ignored `.context` directory.

```bash
private_checkout=/path/to/private/checkout
cd /path/to/public/checkout
mkdir -p "$private_checkout/.context"
npm --prefix "$private_checkout" run project:refresh
node scripts/capture-dependencies.mjs "$private_checkout" "$private_checkout/.context/dependencies-next.json"
node scripts/generate-dependency-snapshot.mjs   "$private_checkout/.context/dependencies-next.json"   "$private_checkout/.context/dependencies-reviewed.json"   "$private_checkout/.context/dependencies-candidate.json"
```

The capture command reads the fresh board and verifies the issue titles, open states, and native blockers through authenticated GitHub queries. Use a new filename for each capture. The generator exports the public title and workstream from [the curation file](dependency-curation.json), the current board status, open dependency endpoints, the board timestamp, and coverage totals. Issues that leave the open board disappear from the candidate. The reviewed copy is reused unless a maintainer edits it.

If generation flags a new issue or a changed source title, milestone, or issue contract, review it inside the private checkout. Add a public title and workstream for each new open issue. Keep the original title when suitable and retain reviewed wording for existing issues where it still fits. Review the issue’s dependency language and update the curation file. Use `start` for a verified start blocker, `outcome` for a full-outcome dependency, and `withheld` for an issue with a verified prerequisite whose details cannot be published. Native open blockers between visible issues are included automatically. Native blockers outside the open public set produce a generic withheld marker. During the first run, review the entire capture and use it as the reviewed input. After later source changes are reviewed, use the newly reviewed capture as both inputs and retain it privately as the baseline.

Compare the candidate to the published snapshot. Check that each open issue appears once, status changes match the board, arrows run from prerequisite to dependent, and closed issues and their links are gone. Review wording and graph changes for private links, names, family data, release operations, and other restricted information. Copy only the approved candidate into the public site.

```bash
git diff --no-index src/public-dependency-snapshot.json "$private_checkout/.context/dependencies-candidate.json"
cp "$private_checkout/.context/dependencies-candidate.json" src/public-dependency-snapshot.json
VITE_BASE_PATH=/tiny-custom-stories-project-story/ npm run verify
```

Preview the built site on desktop and phone. Check the Roadmap and full-screen route, the Ready and All issues views, filters, and both dependency types in the details panel. Keep the source capture and GitHub credentials in the private environment. Obtain the founder’s approval for any recurring schedule, hosted checks, and deployment.
