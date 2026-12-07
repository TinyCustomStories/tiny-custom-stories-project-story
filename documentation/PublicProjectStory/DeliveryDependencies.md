# Delivery dependencies

This December 7, 2026 roadmap view shows the sequence for three public product outcomes. It describes what each outcome depends on and where development can proceed in parallel.

[Open the interactive dependency explorer](https://tinycustomstories.github.io/tiny-custom-stories-project-story/roadmap/delivery-dependencies.html).

The [open work-item index](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap?section=work-item-index) lists a dated snapshot of the open board items with anonymous references, public workstreams, and board status.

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

- **Signed-in story creation.** Reviewed fictional trials let a signed-in parent edit, save, and reopen a story draft. The full journey still needs to show that a parent can approve a specific version, deliberately publish it, and let the child read it.
- **Illustration and visual review.** Fictional visual experiments can proceed alongside text work. The illustrated reading outcome depends on approved text and reviewed visuals coming together in the same book.
- **Public demo.** This work can proceed separately from the signed-in product path. A fictional example can already explain the idea. Fresh public generation still needs its own safety and release evidence.

Real-family testing also requires the applicable privacy, safety, and operational reviews for the features it enables. See the [public Project Story roadmap](https://tinycustomstories.github.io/tiny-custom-stories-project-story/#/roadmap) for the wider set of outcome gates.
