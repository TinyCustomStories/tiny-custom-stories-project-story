import React from 'react';
import { ReadingPage } from './ReadingPage';

function ChapterIntro({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="page-intro section">
      <p className="eyebrow">Sprint chapter · {number} · December 28, 2026</p>
      <h1>{title}</h1>
      <div className="page-lede">{children}</div>
    </section>
  );
}

function ChapterStatus({
  label,
  headline,
  children,
}: {
  label: string;
  headline: string;
  children: React.ReactNode;
}) {
  return (
    <div className="outcome-banner">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{headline}</h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

export function SprintFour() {
  return (
    <ReadingPage>
      <ChapterIntro number="04" title="What changed between two pictures?">
        <p>
          Our earliest doodles could fill eleven spaces. The harder question was
          whether you could tell what just happened without reading the sentence
          underneath.
        </p>
      </ChapterIntro>
      <section className="section sprint-section">
        <ChapterStatus
          label="Visual Design System · December 27"
          headline="Engineering milestone closed. Edition review continues."
        >
          A local visual system can carry a recurring cast, a versioned theme
          and a plan for each scene through a cover and ten pages. Qualified
          review still applies to the exact edition before family use.
        </ChapterStatus>
        <div className="reading-panel">
          <h2>One theme, eleven decisions</h2>
          <p>
            The November 3 exercise showed we could recover a visual review and
            reopen an approved version. In December we drew from the assessed
            scene details of a specific approved story. A local renderer chose
            from supported shapes, poses and colors. No image purchase was
            involved.
          </p>
          <p>
            Inspecting the result turned up a palette problem and a seated pose
            that needed attention. We compared the text, pictures and
            alternative descriptions together before publication.
          </p>
        </div>
        <h2>The second drawing experiment stopped early</h2>
        <p>
          A separate AI scene-planning request on December 28 produced no usable
          plan. The studio withheld it. The book that worked used descriptions
          already present in the story. The renderer is still limited to bubbles
          in a meadow and can reject unsupported or repeated compositions.
        </p>
        <a href="#/sprint-five">Follow the reviewed book into the Reader →</a>
      </section>
    </ReadingPage>
  );
}

export function SprintFive() {
  return (
    <ReadingPage>
      <ChapterIntro
        number="05"
        title="An approved story still needs a bookshelf."
      >
        <p>
          “I’m happy with this version” and “let my child read it” deserve two
          different buttons. The library listens to the second one.
        </p>
      </ChapterIntro>
      <section className="section sprint-section">
        <ChapterStatus
          label="Child Library & Reader · December 27"
          headline="Private reading demonstrated in development."
        >
          The engineering milestone closed. An adult tested fictional books on a
          cover-led shelf. No children participated.
        </ChapterStatus>
        <div className="reading-panel">
          <h2>A child sees the book, not the machinery behind it.</h2>
          <p>
            Publish a reviewed edition and the shelf offers its cover. Open it,
            turn a page, enlarge the words and return to the same place. The
            layout makes room for the illustration as the text grows. An offline
            reading example also offers Quiet reading.
          </p>
          <p>
            We checked ten pages forward on a narrow screen and back again with
            extra-large text on a laptop. The saved position returned. The
            pictures and their descriptions had to match the selected edition.
          </p>
        </div>
        <h2>What disappears when a parent hides a book?</h2>
        <p>
          Reading access ends. The private approved story remains. In this local
          studio each story gets one publication. Hiding it also ends the option
          of publishing it again here. Broader usability and accessibility
          review with the intended audience remains ahead.
        </p>
        <a href="#/sprint-five-point-five">How could a visitor try this? →</a>
      </section>
    </ReadingPage>
  );
}

export function SprintFivePointFive() {
  return (
    <ReadingPage>
      <ChapterIntro number="05.5" title="Meet Ari before signing in.">
        <p>
          Ari is fictional. A visitor should be able to understand the point of
          the Child Map without telling us anything about a real child.
        </p>
      </ChapterIntro>
      <section className="section sprint-section">
        <ChapterStatus
          label="Public Story Demo · Open"
          headline="Four written examples. Fresh AI remains gated."
        >
          In development, choose an idea and a feeling, turn the pages and
          return to the choices. Each combination opens a prepared story. This
          Project Story website describes that experience.
        </ChapterStatus>
        <div className="reading-panel">
          <h2>Meet Ari. Make two choices. See what changes.</h2>
          <p>
            The aim is to show how a small memory from Ari’s map changes a new
            draft. Fixed choices keep visitors from entering personal details.
            No family account, saving or private library belongs here.
          </p>
          <p>
            The anonymous path still needs rate and concurrency limits, a hard
            spend ceiling, a way to measure cost and abuse, and a complete
            signed-out test. When a new story cannot be made, a written example
            should say so.
          </p>
        </div>
        <h2>A colorful shared storybook</h2>
        <p>
          Color on the buttons did little for the pages. The visual test is
          whether the story itself feels illustrated in the shared Reader, from
          discovery through the last page. Private studio inference cannot
          establish that this public route works.
        </p>
        <a href="#/roadmap">Read the release requirements →</a>
      </section>
    </ReadingPage>
  );
}

export function SprintSeven() {
  return (
    <ReadingPage>
      <ChapterIntro number="07" title="A choice made for a particular child.">
        <p>
          A passenger carrying a butterfly net. A bee disappearing towards a
          stream. The same idea that shapes a story can shape what a player
          decides to do next.
        </p>
      </ChapterIntro>
      <section className="section sprint-section">
        <ChapterStatus
          label="AI-designed Tiny Games · December 17 integration"
          headline="Three fresh playthroughs. Milestone open."
        >
          All 17 assigned issues closed. Adult-operated fictional experiments
          reached the end and replayed. The current persistent studio still
          cannot generate a game.
        </ChapterStatus>
        <div className="reading-panel">
          <h2>Two trains, two different decisions</h2>
          <p>
            One fictional interest led to choosing a watering can for a station
            garden. A different observation about remembering objects led to
            identifying the passenger with the butterfly net. The setting stayed
            familiar while the task changed.
          </p>
          <h2>The first Garden attempt never reached preview</h2>
          <p>
            Validation withheld the first result. In a separately authorized
            follow-up, an interest in pollinators became a choice of insects and
            places. Following a bee towards a stream led to an ending with fewer
            flowers and insects.
          </p>
        </div>
        <h2>Replay tests the rules</h2>
        <p>
          A parent can preview a turn, leave the parent area and hand over at
          move one. Adults played by touch, reached an ending and replayed by
          keyboard without another generation request. Separate offline Train
          and Garden examples let us repeat those checks with authored designs.
        </p>
        <h2>Who checks the paths we missed?</h2>
        <p>
          A game can have valid moves and a reachable ending while a message on
          another path is worrying or unsuitable. In the newer studio, the
          evaluator could not clear even two benign calibration examples. We
          kept generation off. We need assessment across the reachable choices,
          reliable integration and qualified child-safety judgment before family
          use.
        </p>
        <a href="#/roadmap?section=next-milestone">Where games fit next →</a>
      </section>
    </ReadingPage>
  );
}
