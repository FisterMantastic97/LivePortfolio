# Nicholas Mitchell's portfolio

The portfolio at live-portfolio-snowy.vercel.app. Next.js 14 App Router, TypeScript, plain CSS
in `app/globals.css`. Vercel deploys from git: every pushed branch gets a preview, and main is
the live site. docs/design-system.md says how the site looks, reads and moves, and why. A UI
change keeps it true.

## Commands

- `npm ci` installs exactly what the lockfile pins.
- `npm run build` must pass before any commit. `npm run lint` too, once a lint config lands.
- `npm run dev` serves it at http://localhost:3000.

## Standing rules

- Zero em dashes anywhere: copy, code, comments, docs, commit messages.
- Branch for everything. Batch finished changes into one branch and one preview. Nothing goes to
  main until Nicholas has seen the preview and said "push it live". After a push, open the live
  page and confirm the change is there.
- Name the WCAG, Nielsen or Apple HIG reason in the commit message for every design change.
- axe reports zero WCAG A and AA violations on every page, at desktop and phone widths, in Quick
  and Full read, before anything ships. That keeps the footer seal true.
- Colors come from the tokens on `:root`. Fix a drifted color by pointing it at its token, never
  with a new hex. Small orange text uses `--tang-ink`.
- Every font size, tint, shadow, duration, easing and layer names a token on `:root`
  (docs/design-system.md 2.1 to 2.4). Raw values live only inside drawings. Nothing a person
  reads is under 12px.
- Motion only when something changes state. Nothing loops in peripheral vision. Hover effects
  only on things that go somewhere. Everything holds still under `prefers-reduced-motion`.
- Ornament is `aria-hidden`. Color is never the only signal.
- Real screenshots beat drawn placeholders, and an empty "drop in asset" box never ships. Craft &
  Cup screenshots use the app's dark theme, except a figure about its light and dark themes.
  Blur faces, strip location data.
- Findings go on the roadmap in the session they are found, or they get lost.

## Honesty rules

These are Nicholas's calls. Hold to them.

- Every number and claim matches his reports, thesis or the Craft & Cup repo. When sources
  disagree, ask him.
- The thesis PDF is the signed copy exactly as sent. Never edit it.
- Team studies don't split who did what.
- PoE2 is a contextual inquiry.
- Craft & Cup: the reviews were expert and heuristic passes run by AI agents and checked against
  the code. The accessibility work is self-directed WCAG 2.1 AA conformance, never an audit or
  remediation. No real users have tested it yet. He built it by directing AI coding agents, as
  product owner and designer.
- "Look, Listen, Feel" stays off the site.
- Ask before changing how he presents himself: tagline, role framing, credit, or anything a
  hiring manager would read as a claim. Fix clear errors and layout bugs, then tell him.

## Known traps

- `CASES` in components/CaseCard.tsx is newest first. The Home page renders `CASES[0]` as the
  wide row and the rest as cards, and the Work page lists them in order. Each case study's
  Footer `nextHref` follows the same order and wraps around.
- The Resume button appears only when `public/resume.pdf` exists, and that PDF is built outside
  this repo. A change to the resume page's words needs the PDF changed to match.
- Craft & Cup's facts come from its brief (claude.ai/artifact/SSwb6FYMMkvot4vnxzEc5w) and, for
  anything newer, its repo, read only. Never touch its Vercel project.
