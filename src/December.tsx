import board from './public-dependency-snapshot.json';
import './december.css';

const capabilities = [
  [
    'Child Map',
    'Integrated',
    'Parents can record interests, memories, relationships and observations over time. Discovery asks occasional questions. In the AI trial the parent selected a single permitted detail.',
  ],
  [
    'Story Studio',
    'Local AI',
    'A reviewed plan became a new ten-page draft through OpenRouter. The studio saves work across restarts. Generation can pause for review, and checking progress reopens the same attempt.',
  ],
  [
    'Editing',
    'Limited',
    'Edit a page by hand, compare versions and restore an earlier draft as a new revision. A trial offered one shorter paragraph or page on eligible first drafts. Wider rewrites remain open.',
  ],
  [
    'Assessment',
    'Case by case',
    'Independent engineering review considers age, purpose, personalization, continuity and quality for the exact text. A change can invalidate that review. General assessment and qualified guidance are still due.',
  ],
  [
    'Illustrated Reader',
    'Local trial',
    'A parent approved a version, reviewed art was attached and a separate publication put the edition on a private shelf. An adult tested reading, larger type, reopening and withdrawal.',
  ],
  [
    'Tiny Games',
    'Separate trial',
    'Two fresh Train games and a Garden game reached an ending and replay. Game generation stays off in the persistent studio while safety checks and integration are unfinished.',
  ],
  [
    'Sign-in and data',
    'Verification due',
    'Parent controls and fictional deletion exercises exist. Real sign-in, consent, retention, export and deletion across providers still need evidence. Sprint 1 remains evidence-gated.',
  ],
  [
    'Ari’s demo',
    'Examples only',
    'Four written examples let a visitor try choices in development. A fresh anonymous story still needs cost, abuse, visual and safety checks.',
  ],
  [
    'Family access',
    'Closed to families',
    'All trials here used invented details with adults at the controls. External review, deployment and an explicit release decision still stand between this work and a family invitation.',
  ],
];

export function Snapshot() {
  return (
    <section className="section december" aria-label="Current project status">
      <p className="eyebrow">December 28, 2026 · Inside development</p>
      <h2 id="product-snapshot">What can we actually do?</h2>
      <p>
        In an adult-only fictional trial, we made a story out of one detail,
        changed the words, approved a version and opened an illustrated book on
        a phone. The next test is whether a parent can do that repeatedly, with
        different ideas, in the same place they make games.
      </p>
      <dl className="capabilities">
        {capabilities.map(([name, status, text]) => (
          <div key={name}>
            <dt>
              {name}
              <span>{status}</span>
            </dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p>
        <a href="#/development">Follow the sprint record →</a> ·{' '}
        <a href="#/delivery?section=december">
          How we missed a seven-day target →
        </a>
      </p>
    </section>
  );
}

export function ProductTurn() {
  return (
    <section className="section december">
      <p className="eyebrow">The idea grew</p>
      <h2 id="collection">What if that memory became a game?</h2>
      <p>
        A child who stops to look for bees might enjoy meeting a pollinator in a
        book. Or they might rather choose an insect to follow through a garden.
        In December we tried the second idea. The decision itself could carry
        the personal detail.
      </p>
      <p>
        That changed the ambition. Each child could have an evolving collection
        of stories and games, shaped by a Child Map their parent tends. A
        passing fascination can fade. Parents should be able to leave a detail
        out, withdraw it from future use and still keep a book they love.
      </p>
      <p>
        Withdrawing a source, removing an already published edition and deleting
        copies held elsewhere are different actions. We still have work to do
        across those boundaries.
      </p>
      <a href="#/sprint-seven">What the Train and Garden trials taught us →</a>
    </section>
  );
}

export function PictureNotes() {
  return (
    <section className="section december">
      <p className="eyebrow">From the development archive</p>
      <h2 id="fictional-screens">Two views of a fictional book</h2>
      <p>
        These separate exercises used written material. Look for the warning
        above the plan and how little of the parent’s work appears on the shelf.
        Open either image for the full view.
      </p>
      <div className="book-views">
        {[
          [
            'plan',
            'Story Plan showing the fixed sample warning, choices and plan acceptance',
            'October · Parents could inspect the plan, but changing the choices could not change this sample.',
          ],
          [
            'shelf',
            'My Storybooks with a single illustrated Pip and the Moon Gate cover and a Read this book button',
            'November · A fictional library test put the book cover and a single reading action first.',
          ],
        ].map(([file, alt, caption]) => (
          <figure key={file}>
            <a href={import.meta.env.BASE_URL + 'fictional/' + file + '.png'}>
              <img
                loading="lazy"
                src={import.meta.env.BASE_URL + 'fictional/' + file + '.png'}
                alt={alt}
              />
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function StudioTrial() {
  return (
    <div className="december">
      <p className="eyebrow">December 27 and 28 · Adult-operated experiments</p>
      <h2 id="studio-trial">What survived a restart?</h2>
      <p>
        In a persistent local studio, a parent can choose a purpose, a feeling,
        a reading style and whether to rhyme. Before asking for a draft they see
        which detail from the Child Map will travel with that plan.
      </p>
      <p>
        Two different fictional observations produced two new ten-page stories
        through OpenRouter. We changed a page by hand in one and approved it. On
        the other, we discarded a shorter paragraph, compared a shorter page and
        reopened the same suggestion after a restart without generating it
        twice.
      </p>
      <p>
        The suggestions were genuine and deliberately narrow. Only eligible
        first drafts offered them on page six. Review checked the change against
        the surrounding story, including whether later pages would still make
        sense. Saving an edit ended further AI changes in that trial.
      </p>
      <p>
        On December 28 another request tested reading development. The story
        stayed hidden until independent assessment. After editing and restoring
        the last page twice, we restarted, compared the cover and all ten pages,
        then approved. The shelf still waited for reviewed artwork.
      </p>
      <p>
        A second editing trial went further. We discarded a paragraph
        suggestion, saved a new page, restarted and restored the original and
        then the AI version. We checked all ten pages and the cover before
        approval. Real requests used page six. The new page selector was tested
        offline. Wider instructions and changes to dependent pages remain open.
      </p>
      <p>
        Checking progress must never silently order a second story. Older
        interrupted attempts, broader inputs and reliable assessment for
        different ages still need work. A manual edit carries no automatic AI
        verdict.
      </p>
    </div>
  );
}

const readings = [
  [14, 2],
  [43, 5],
  [45, 11],
  [54, 11],
  [61, 25],
  [65, 27],
  [70, 29],
];
export function DeliveryChapter() {
  return (
    <section className="december">
      <p className="eyebrow">December 23 to 27 · A seven-day ambition</p>
      <h2 id="december">We aimed for 90. We finished 32.</h2>
      <p>
        On December 23 we set ourselves a week to finish the 90 issues still
        open with a limited ChatGPT and Codex allowance. We counted an original
        only when its agreed work was complete, GitHub showed it closed as
        completed and the project board confirmed Done. Some originals grouped
        several tasks.
      </p>
      <p>
        We spent about 29 percentage points of the shared allowance moving from
        two completions to five. In another stretch, 16 pull requests merged as
        the meter moved from 45 to 54. The count stayed at eleven. Some changes
        made recovery safer. None finished another original.
      </p>
      <figure className="meter">
        <figcaption>
          <strong>Where the allowance went</strong>
          <br />
          Selected readings before the weekly reset, December 24 to 26
        </figcaption>
        <div className="meter-row">
          <b>Points used</b>
          <b>Originals finished out of 90</b>
        </div>
        {readings.map(([points, count]) => (
          <div className="meter-row" key={points}>
            <span>{points} pts</span>
            <span>
              <i
                aria-hidden="true"
                style={{ width: (count / 90) * 100 + '%' }}
              />
              {count}
            </span>
          </div>
        ))}
        <p>
          Each bar uses the full 90 as its scale. The points are cumulative
          percentages of the original shared subscription allowance. The meter
          was rounded and shared across work. We have no matching final reading
          for 32, so the chart stops at 29.
        </p>
      </figure>
      <h3>Five issues were waiting on the same decision</h3>
      <p>
        We had kept engineering work open while waiting for specialists to judge
        the exact pictures and reading experience for release. We moved those
        judgments to the release review that already owned them. Five existing
        visual and Reader contracts could then close. With a story planning
        check, that made six completions for about two points. Most of the work
        already existed.
      </p>
      <p>
        We also settled what counted as a manual editing journey and which
        fictional sources could be exercised independently. Twelve more
        originals closed in the first wave after the stall. By the next fully
        documented pair of readings, 54 to 61, we had moved from eleven to 25.
        Those totals include integration and rechecking previous work. Dividing
        by seven would tell us little about writing new code.
      </p>
      <h3>What changed at the keyboard</h3>
      <p>
        One worker took responsibility for a bounded outcome in a fresh thread.
        We supplied the remaining criteria, exact starting point and prior
        evidence. Scripts read GitHub once for the group and checked completion.
        One independent reviewer examined the whole final change. We reused
        checks where the code was identical and verified both branches again
        before merging.
      </p>
      <p>
        Standing permission for ordinary reviewed development merges cut
        repeated trips back to the founder. Privacy, safety, provider use and
        deployment kept their own decisions. By December 27 we had 32 completed
        originals and 58 left. We missed the target and switched to using the
        product.
      </p>
      <a href="#/learnings?section=december-lessons">
        The bug our first walkthrough exposed →
      </a>
    </section>
  );
}

export function Reflections() {
  return (
    <section className="lesson-chapter december">
      <p className="eyebrow">December field notes</p>
      <h2 id="december-lessons">
        I picked the suggested answer. Generation broke.
      </h2>
      <p>
        Our offline walkthrough suggested Fun &amp; Fantasy. I chose the very
        same purpose myself. The plan looked right and the app let me accept it.
        Then it refused to start the story. We had tested the suggested value.
        We had missed the parent who deliberately chose it.
      </p>
      <p>
        We reproduced it and fixed that path. A fictional example had taught us
        a lot about saving and reopening one book. It had also trained us to
        take exactly the steps that worked. Now I want to change the plan, leave
        midway and come back to a different story.
      </p>
      <h3>My next worker sometimes added work</h3>
      <p>
        Parallel work helped when two people could describe the join in advance.
        When several AI agents needed the same undecided answer, each built
        around a different assumption. Long-lived branches drifted. We paid
        again to reconcile them, explain them to another reviewer and ask for
        permission to merge.
      </p>
      <p>
        Long chats kept filling up. Each compressed handoff meant rediscovering
        files and asking which tests still counted. A short thread with a saved
        decision, a starting revision and one owner gave the next agent
        something it could verify. We kept independent review and dropped the
        extra reviews of unchanged work.
      </p>
      <h3>I changed the question I asked at the end of a day</h3>
      <p>
        Can I get back to the draft I just edited? That question crossed the
        browser, storage and approval code. Counting merged changes let each
        part look finished separately. Deciding that a manual edit could stand
        on its own let us check the whole journey while keeping assisted editing
        on the roadmap.
      </p>
      <h3>We could afford fewer repetitions</h3>
      <p>
        One hosted backend run lasted over 93 minutes. Automatic checks had real
        value, but repeating expensive suites while branches changed used up
        shared minutes. We paused product Actions in December. Local checks make
        us responsible for choosing the right coverage, documenting omissions
        and reproducing the environment. I want that automation back when we can
        sustain it.
      </p>
      <h3>The ending is only one test</h3>
      <p>
        I can play a game through twice and show that every choice works. I
        still need somebody qualified to judge the messages a child might take
        from the other paths. AI review helps find mistakes. It cannot grant
        developmental, child-safety, privacy or legal clearance.
      </p>
      <a href="#/delivery?section=december">
        Read the delivery record and meter readings →
      </a>
    </section>
  );
}

export function NextSteps() {
  return (
    <div className="december">
      <p className="eyebrow">December 28 to January 3 · Integration week</p>
      <h2 id="next-milestone">One studio we can keep using</h2>
      <p>
        Our next milestone is a persistent local application where a parent can
        vary the plan, assess and edit a genuinely new story, illustrate it,
        read it and make a game without switching test environments. The first
        books survive restarts. The range of supported ideas is still small.
      </p>
      <h3>Engineering we can test with fiction</h3>
      <p>
        Broaden generation and quality checks. Handle interrupted work and
        changes that affect later pages. Draw specific scenes beyond the meadow.
        Bring game design into the same studio only when its evaluator works.
        Check the joined journey with keyboard, zoom, reduced motion and
        assistive technology.
      </p>
      <h3>Before inviting a family</h3>
      <p>
        Prove invited and excluded sign-in and onboarding. Verify consent,
        withdrawal, retention, export, provider copies and deletion. Obtain
        qualified privacy, legal, security, age and content judgments. Test the
        actual deployment, monitoring and recovery before a separate release
        decision.
      </p>
      <h3>Separate tracks</h3>
      <p>
        Ari needs a bounded anonymous demo. Whole-story changes, coaching,
        richer interactive books and historical data migration have their own
        later work. A public demo would grant no access to a family library.
      </p>
      <h3>Where the {board.sourceOpenCount} open issues sit</h3>
      <dl className="work-counts">
        {board.workstreams.map((name) => {
          const count = board.items.filter(
            (item) => item.workstream === name,
          ).length;
          return count ? (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{count}</dd>
            </div>
          ) : null;
        })}
      </dl>
      <p>
        Each open issue appears once by primary area. Shared release work
        includes games and illustrations. These counts omit new experiments
        without issues and say little about effort.
      </p>
    </div>
  );
}
