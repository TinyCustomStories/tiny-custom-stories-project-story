# Public Project Dossier

The [Public Project Dossier PDF](https://tinycustomstories.github.io/tiny-custom-stories-project-story/documents/tiny-custom-stories-project-dossier.pdf) is a **generated 18-page edition dated December 28, 2026**. It is the portable, fixed-layout companion to the responsive Tiny Custom Stories project website at the existing stable URL.

## What this edition covers

The December 28 edition follows Child Map, protected Story Studio, limited OpenRouter drafting and revisions, reviewed illustrations, private reading, Tiny Games and Ari’s examples. It covers the 11 milestones, historical GitHub activity, product Actions pause and December exercise. All use evidence is fictional and adult-operated. No family release follows.

The latest responsive site may contain changes after this dated PDF edition and remains the primary accessible, navigable narrative.

## Public scope and safety

The PDF contains curated product direction, accepted decisions, accurately labeled evidence and outcomes, open questions, and visual-system principles. It does **not** export private repository content verbatim.

Exclude credentials, secrets, internal GitHub links, private research, family or child data, personal information, sensitive schemas, exploit-relevant operational detail, unapproved providers, or imagined release permissions.

Distinguish **confirmed decisions**, **verified facts**, **proposals**, **assumptions**, and **open questions**. Do not present epic-branch work as delivered on development, fixed fictional results as live-model validation, or logical capability boundaries as independently deployed services.

## Design continuity

The document retains the established warm paper-and-ink identity, editorial hierarchy, restrained handcrafted visual language, and fixed-layout presentation. It adds one focused design-learning page, rather than replacing the format or visual style.

## Generation and verification

Generate the public PDF using:

```sh
python3 -m pip install -r requirements-pdf.txt
python3 scripts/generate_project_story_pdf.py
python3 scripts/verify_project_story_pdf.py
```

The generator writes `public/documents/tiny-custom-stories-project-dossier.pdf`. The verification script checks the published edition date, page count, key evidence phrases, extractable text, page boundaries, and rasterization of every page. Inspect representative rendered pages and the complete contact sheet when preparing a material visual or content change.

The GitHub Pages build regenerates the PDF from the checked-in generator before deploying the site. The checked-in PDF may act as a baseline artifact; the generator plus verification controls the served edition. Keep the stable public PDF URL.

Future editions must update the entire dated content, not only the cover, and retain the public-safe provenance and founder-review process.
