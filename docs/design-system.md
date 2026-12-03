# The portfolio design system

One reference for how the site looks, reads and moves, and why. It describes the code on the
`craft-cup-refresh` branch, checked on 2026-12-03. Where this page and the code disagree, the
code wins and this page gets fixed. Each rule names its reason as a WCAG 2.2 success criterion,
an Apple Human Interface Guidelines page, or one of Nielsen's ten heuristics (N1 to N10).
Modeled on Craft & Cup's `docs/design-system.md`.

| Where the system lives | What it holds |
| --- | --- |
| `app/globals.css` | Fonts, the color tokens on `:root`, every component's styles |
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
| Yellowtail | none yet | Handwritten notes on covers and plates, the resume's role line, and the footer seal's script word |

All four are self-hosted woff2 under `public/fonts`, with `font-display: swap`. Reason: no
third-party request, and text shows while the face loads.

- **Uppercase labels** are drawn with `text-transform` and tracked 1 to 3px, so a screen reader
  hears the word as written. Reason: WCAG 1.3.1.
- **There is no type scale yet.** See gap 1.

### 2.3 Space, layout and layers

- The reading column is 1000px wide (`.container`, `.sheet`, `.page`). Side padding is a
  `clamp` from 22px to 48px.
- Rules are 2px espresso. Dashed 1.5px rules sit inside panels. Hard shadows are offset 4 to 7px
  in espresso, with no blur.
- Layers: 40 the sticky header, 30 the sticky Quick/Full read bar, 100 the skip link. Small
  numbers (0 to 5) stack pieces inside a plate.

### 2.4 Motion

| Use | Duration | Easing |
| --- | --- | --- |
| Color and underline on links and buttons | 0.15 to 0.18s | `ease` |
| A card or button lifting under the pointer | 0.16s | `ease` |
| Plate pieces answering a card hover | 0.35 to 0.6s | `cubic-bezier(.2,.8,.2,1)` |
| The Quick/Full switch knob | 0.34s | a slight overshoot |
| Sections opening in Full read | 0.38s | `cubic-bezier(.2,.8,.2,1)` |
| Results chart bars drawing in once | 0.7s, staggered | `cubic-bezier(.2,.8,.2,1)` |
| The demo road, only while the task runs | 3s loop | `linear` |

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
| Case card and row | `CaseCard`, `CaseRow`, `.card`, `.crow` | The whole card is one link. Finding first, then the blurb |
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
  Reason: WCAG 2.4.7.
- **Skip link** first on every page. Reason: WCAG 2.4.1.
- **Images.** Real alt text that says what the screenshot shows. Faces of participants and
  guests are blurred. Location data is stripped. PDFs are tagged.

## 5. Writing rules

No em dashes. None of the flagged AI words. Short declarative sentences, plain and warm. No
colon introducing a list. Numbers match their source. Team studies never split who did what.
Craft & Cup's accessibility work is self-directed WCAG 2.1 AA conformance, never an audit.

## 6. Known gaps

What the code does not yet meet, said plainly. Each is on the portfolio roadmap.

1. **No type scale.** `globals.css` has 209 `font-size` declarations with 69 different values,
   most of them in a 11 to 16px band (11, 11.5, 12, 12.5, 13, 13.5, 14, 14.5, 15, 15.5, 16).
   Craft & Cup's fix was eight role tokens and three small label sizes. Reason: N4, WCAG 1.4.4.
2. **Text under 12px.** 37 declarations are under 12px, among them the footer seals (9.5px),
   stamp labels (7.5px) and the coupon's labels (8 to 10px). Some are ornament. The rest need a
   12px floor or an `aria-hidden` decision. Reason: WCAG 1.4.4, Apple HIG Typography.
3. **Lengths are px.** Nothing scales with the reader's font-size setting except text set in
   `clamp`. Reason: WCAG 1.4.4.
4. **No spacing, radius, shadow, motion or layer tokens.** Values repeat by hand: 17 different
   durations, shadows from 3 to 7px.
5. **Espresso with alpha.** Ten `rgba(45,31,21,…)` values from 0.16 to 0.5 stand in for tints
   of one token.
6. **Raw hex in components.** `#2D1F15` appears seven times outside `:root`, plus `#CDBE9F`,
   `#FBF6EA`, `#000` and `#fff`.
7. **No automated checks in the repo.** axe and the screenshots run by hand from a session.
   Craft & Cup runs both on every pull request.
8. **Yellowtail has no token** and is set by name.
