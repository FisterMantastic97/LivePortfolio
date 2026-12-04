# The portfolio design system

One reference for how the site looks, reads and moves, and why. It describes the code on the
`design-tokens` branch, checked on 2026-12-04. Where this page and the code disagree, the
code wins and this page gets fixed. Each rule names its reason as a WCAG 2.2 success criterion,
an Apple Human Interface Guidelines page, or one of Nielsen's ten heuristics (N1 to N10).
Modeled on Craft & Cup's `docs/design-system.md`.

| Where the system lives | What it holds |
| --- | --- |
| `app/globals.css` | Fonts, the tokens on `:root` (color, type, shadow, motion, layers), every component's styles |
| `components/` | Shared pieces: `Header`, `Footer`, `Brand` (the Sputnik, seals, ornament), `CaseStudy`, `CaseCard`, `ReadMode`, `SpecPlate`, `WorkPlate`, `GradeStamp` |
| `components/CaseCard.tsx` | `CASES`, the one list of case studies, newest first |
| `tailwind.config.ts` | The same palette, kept equal to the tokens. No Tailwind classes are used today |

## 1. Principles

**1. The catalog look, refined, never overhauled.** A 1940s to 60s shopping catalog with an
atomic, space-age feel. Cream paper, espresso ink, hard offset shadows, rubber stamps, rivets and
starbursts. New work uses the pieces that exist before it draws new ones. Reason: N4, the
aesthetic-usability effect.

**2. Three readers on every page.** A recruiter gets the role, proof numbers and the Resume and
Email buttons in ten seconds. A hiring manager gets the spec plate at the top of each case study,
in the same spot every time. A researcher gets Full read, "Under the hood" panels, real stats and
the full reports. Reason: N8 aesthetic and minimalist design, N7 flexibility.

**3. Truth on the page.** Every number matches its report, thesis or repo. A demo says plainly
how it differs from the real study. Placeholders never ship. Reason: N1, and the honesty rules
in the project instructions.

**4. Ornament never carries meaning alone.** Seals, starbursts, rivets and drawings are
`aria-hidden`. Color is never the only signal. Reason: WCAG 1.1.1, 1.4.1.

**5. Motion only when something changes state.** Nothing loops in peripheral vision. Hover
effects belong to things that go somewhere. Everything holds still under reduced motion.
Reason: WCAG 2.2.2, 2.3.3, Apple HIG Motion.

## 2. Foundations

### 2.1 Color

Colors are tokens on `:root`. A fill keeps the brand hue. Text uses the ink shade of that hue.

| Token | Value | Use | On cream |
| --- | --- | --- | --- |
| `--cream` | #F2EBDA | The page and every card | |
| `--espresso` | #2D1F15 | Text, rules, borders, shadows. Never pure black | 13.40 |
| `--walnut` | #7F6541 | Quiet meta text, hatch fills | 4.60 |
| `--tang-ink` | #C23617 | Small orange text, eyebrows | 4.61 |
| `--tang-display` | #E75637 | Orange text 24px and up | 3.06 |
| `--pool-ink` | #1F7474 | Small teal text, the focus ring | 4.64 |
| `--pool-display` | #289494 | Teal text 24px and up | 3.07 |
| `--sun-display` | #AB7F16 | Mustard text 24px and up | 3.06 |
| `--tangerine` | #E85D3F | Fills only: the primary button, the Outcome band | 2.91, fill |
| `--sunray` | #E5B033 | Fills only: the spec plate | |
| `--soda` | #F2A6A0 | Fills only: plates, labels on espresso | |
| `--pool` | #2DA8A8 | Fills only: the Full read switch, chart bars | 2.43, fill |
| `--paper` | #FBF6EA | Research documents, a sheet lighter than the page | |
| `--faint` | #CDBE9F | The demo's low-salience alert, faint on purpose | |

- **Tints.** Rules and fills that sit quietly use a tint token, never a fresh `rgba`:
  `--espresso-08` chart tracks, `--espresso-18` chart lines, insets and plate dots,
  `--espresso-22` solid rules between rows, `--espresso-28` dots on the walnut plate,
  `--espresso-50` dashed rules, `--cream-20` rules and hatching on espresso, `--sunray-18` the
  screener's highlighted note. Reason: N4.
- **Raw colors left on purpose.** SVG drawings in components set their own fills, since a
  presentation attribute can't read a token. Masks use `#000` and `#0000` as alpha, and print
  styles use white paper.

- **Text on fills.** Espresso on tangerine is 4.60, on sunray 8.03, on pool 5.52, on soda 8.14.
  Cream, sunray and soda on espresso are 13.40, 8.03 and 8.14. Reason: WCAG 1.4.3.
- **Display shades are for large text only.** The three `-display` tokens pass 3:1 and fail
  4.5:1, so they never go on text under 24px (or 18.66px bold). Reason: WCAG 1.4.3.
- **Fix drift with a token.** A color that drifted is pointed at its token, never matched with a
  new hex. Reason: N4.

Ratios are computed with the WCAG formula against flat cream. The page's 4.5% dot texture
darkens cream very slightly and was not re-measured.

### 2.2 Type

| Face | Token | Role |
| --- | --- | --- |
| Bowlby One | `--font-display` | Titles, big numbers, the wordmark |
| Space Grotesk | `--font-sub` | Labels, buttons, eyebrows, data, captions |
| DM Sans | `--font-body` | Reading text, 18px on the body |
| Yellowtail | `--font-script` | Handwritten notes on covers and plates, the resume's role line, the footer's script line |

All four are self-hosted woff2 under `public/fonts`, with `font-display: swap`. Reason: no
third-party request, and text shows while the face loads.

- **Uppercase labels** are drawn with `text-transform` and tracked 1 to 3px, so a screen reader
  hears the word as written. Reason: WCAG 1.3.1.
- **The type scale.** Every `font-size` in `globals.css` names a role token (since 2026-12-04).
  It replaced 69 raw values. Each old size moved to its nearest role, so most shifted half a
  pixel and a few titles one to four. Reason: N4, WCAG 1.4.4.

| Token | Size | Role |
| --- | --- | --- |
| `--type-small` | 12px | Labels, tags, table heads, kickers. The floor for anything a person reads |
| `--type-caption` | 13px | Buttons, eyebrows, captions, legends |
| `--type-label` | 14px | Card meta, small data, links in a row |
| `--type-body-sm` | 15px | Dense reading text in panels and specs |
| `--type-body-md` | 16px | Reading text in cards, panels and the resume |
| `--type-body` | 18px | Reading text |
| `--type-subhead` | 20px | Small headings, persona names |
| `--type-heading` | 22px | Big data values, the footer's script line |
| `--type-number` | 30px | Stat and proof numbers, script kickers |
| `--type-number-lg` | 46px | The dashboard demo's score |
| `--type-lede` | 18 to 22px | Pitch, ledes, intros, figure and row titles |
| `--type-title` | 20 to 26px | Card headlines, pull quotes, panel titles |
| `--type-subtitle` | 22 to 33px | The tagline, the resume's role line, the footer mark |
| `--type-section` | 26 to 42px | Section titles |
| `--type-display` | 28 to 48px | The coupon and call-to-action headlines |
| `--type-page` | 38 to 64px | About and Resume titles |
| `--type-page-lg` | 38 to 72px | Work and case study titles |
| `--type-hero` | 44 to 84px | The name on Home |

- **The 12px floor.** No text a person reads is under 12px, at any width. Checked on every page
  at 390 and 1280 wide. Reason: Apple HIG Typography, WCAG 1.4.4.
- **Raw sizes, on purpose.** Text inside drawings scales with the art: the work plates (in
  `cqw`), grade stamps, the demo gauge's SVG labels, the coupon's stamp box and the survey boxes.
  All of it is `aria-hidden` or inside an image with a full name. The wordmark keeps 19px. On a
  case study cover the plate is read aloud, so its tag and note kicker keep the 12px floor.

### 2.3 Space, layout and layers

- The reading column is 1000px wide (`.container`, `.sheet`, `.page`). Side padding is a
  `clamp` from 22px to 48px.
- Rules are 2px espresso. Dashed 1.5px rules sit inside panels.
- **Hard shadows** are espresso, offset down and right, with no blur: `--shadow-xs` 2/2px (the
  New update sticker), `--shadow-sm` 3/4px (demo buttons), `--shadow-md` 4/5px (panels, plate
  pieces, documents), `--shadow-lg` 6/7px (a card lifting under the pointer). Drawings use the
  same tokens in `drop-shadow()`.
- **Layers:** `--layer-readbar` 30, `--layer-header` 40, `--layer-skip` 100. Small numbers (0 to
  7) stack pieces inside a plate or card.

### 2.4 Motion

Every duration and easing is a token (since 2026-12-04).

| Use | Duration | Easing |
| --- | --- | --- |
| Color and underline on links and buttons, a card lifting | `--motion-fast` .16s | `ease` |
| A button filling, a chip sliding | `--motion-base` .2s | `ease` |
| Plate pieces answering a card hover, sections opening in Full read | `--motion-slow` .35s | `--ease-out` |
| The Quick/Full switch knob | `--motion-slow` .35s | `--ease-spring`, a slight overshoot |
| The color wheel turning, chart bars drawing in once, a grade stamp landing | `--motion-slower` .6s | `--ease-out`, `--ease-stamp` |
| The demo gauge's needle settling | `--motion-slowest` 1.1s | `--ease-spring` |
| The demo road, only while the task runs | `--motion-loop` 3s | `linear` |

- **Nothing spins on its own.** The case cover's seal, the home hero's orbit and the cover's
  satellite hold still (since 2026-12-03). Reason: WCAG 2.2.2, Apple HIG Motion.
- **Reduced motion.** One block in `globals.css` turns off transitions, transforms and
  animations, the chart draws in finished, and smooth scrolling becomes a jump. Plate motion is
  written inside `prefers-reduced-motion: no-preference`. Reason: WCAG 2.3.3.
- **Hover only on what goes somewhere.** Cards, rows, buttons, nav links and the footer seals
  respond. Stats, focus cards, skill chips and takeaways do not (since 2026-12-03). Reason: N4,
  a lift says "this opens".

## 3. Components

| Component | Where | Rule it keeps |
| --- | --- | --- |
| Header, nav | `Header.tsx`, `.site-header` | The active page shows by an underline, not color alone (WCAG 1.4.1) |
| Buttons | `.btn-primary` (tangerine fill), `.btn-ghost` | One primary per view. Words are verbs (N8) |
| Case card and row | `CaseCard`, `CaseRow`, `.card`, `.crow` | One link per card: the title. Its click area (`.card-link::after`) covers the card, and the focus ring is drawn around the card. A screen reader hears the finding, not the whole card (WCAG 2.4.4, N8). Finding first, then the blurb |
| Work plate | `WorkPlate.tsx`, `.wp` | Real screenshots on a colored backdrop, never a drawn stand-in |
| Spec plate | `SpecPlate.tsx`, `.plate` | Same four rows, same spot on every case study |
| Quick/Full read | `ReadMode.tsx`, `.readbar`, `.switch` | A real switch (`role="switch"`, `aria-checked`), remembered across case studies |
| Under the hood | `DeepRead` | Detail for the deep reader, closed in Quick read |
| Figures | `.figure`, `.fig-k`, `.fig-t`, `.fig-note` | A kicker, a title and a note on the source. The thesis results chart also opens as a table |
| Grade stamps | `GradeStamp.tsx`, `.gstamp` | The grade is text, not only a drawing |
| Footer seals | `Footer.tsx`, `.seal-badge` | The accessibility seal links to the statement |

## 4. Accessibility rules

- **The gate.** axe reports zero WCAG A and AA violations on every page, at desktop and phone
  widths, in Quick and Full read, before anything ships. That keeps the footer's seal true.
- **Contrast.** Text 4.5:1, large text and control edges 3:1. Reason: WCAG 1.4.3, 1.4.11.
- **Targets.** 24px minimum with a mouse, 44px on touch. Reason: WCAG 2.5.8, Apple HIG.
- **Focus.** `*:focus-visible` draws a 3px `--pool-ink` outline at a 3px offset on every stop.
  A case card draws the same ring around the whole card, from its link's `::after`. Reason:
  WCAG 2.4.7.
- **Skip link** first on every page. Reason: WCAG 2.4.1.
- **Images.** Real alt text that says what the screenshot shows. Faces of participants and
  guests are blurred. Location data is stripped. PDFs are tagged.

## 5. Writing rules

No em dashes. None of the flagged AI words. Short declarative sentences, plain and warm. No
colon introducing a list. Numbers match their source. Team studies never split who did what.
Craft & Cup's accessibility work is self-directed WCAG 2.1 AA conformance, never an audit.

## 6. Known gaps

What the code does not yet meet, said plainly. Each is on the portfolio roadmap. The type scale,
the text under 12px, the shadow, motion and layer tokens, the espresso tints, the raw hex and the
script face's token were closed on 2026-12-04.

1. **Lengths are px.** Nothing scales with the reader's font-size setting except text set in
   `clamp`. Reason: WCAG 1.4.4.
2. **No spacing or radius tokens.** Padding, margins and gaps are written by hand, in many
   values that sit off any 4px grid (14, 18, 22, 26px). Snapping them to a scale would move
   layout on every page, so it waits for its own batch with before and after screenshots.
3. **No automated checks in the repo.** axe, the hand-check scripts and the screenshots run by
   hand from a session. Craft & Cup runs its checks on every pull request.
