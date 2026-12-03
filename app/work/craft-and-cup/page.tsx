import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import {
  CaseCover, MetaStrip, Section, Stats, Pull, Outcome, Takeaways, Reflection,
} from '@/components/CaseStudy'
import { ReadModeProvider, ReadToggle, DeepRead } from '@/components/ReadMode'
import SpecPlate from '@/components/SpecPlate'
import WorkPlate from '@/components/WorkPlate'
import { caseMetadata } from '@/lib/caseMeta'
import Image from 'next/image'

export const metadata = caseMetadata('craft-and-cup', 'Just write what you taste.')

// Sources: the Craft & Cup case study brief (October 2026), and for the bar and the counts, the
// Craft & Cup repo's README, ROADMAP.md, docs/design-system.md and git history as of December 3, 2026.

const TRAINING: [string, string][] = [
  ['Behavioral Science (B.A.)', 'Stats are framed as reflection. No streaks, badges, or points, so journaling never turns into pressure to perform.'],
  ['Usability evaluation and testing', 'Heuristic evaluations against Nielsen’s ten and cognitive walkthroughs, with findings rated by severity. That’s how the two worst bugs were found.'],
  ['Medical error reduction (ISE 261)', 'Mode errors and silent failures are treated as safety problems. Undo as recovery, failed saves that say so, and a test for every fix.'],
  ['Cognitive load (KIN 266 review)', 'Plain-language input instead of tasting jargon, recognition over recall, and a 12px text floor on phones.'],
  ['Alert detection (ISE 298 thesis)', 'How the app signals status. Toasts and undo banners are announced to screen readers, and badges carry a count, not just a color.'],
  ['Research and statistics', 'Measure, don’t eyeball. Contrast ratios are computed, and small phone text was counted, screen by screen.'],
]

const LOOP = [
  ['Evaluate', 'against a named standard'],
  ['Plan', 'every finding becomes a roadmap phase'],
  ['Ship', 'one small pull request behind checks'],
  ['Verify', 'on a live preview, then evaluate again'],
]

const DECISIONS: { h: string; body: string; why: string }[] = [
  { h: 'Plain words in, a structured wheel out.', body: 'Asking people to place their own notes on a flavor wheel stops beginners cold. So people write the way they talk, like “chocolatey with some berry,” and the AI maps the words onto the wheel’s three rings. Experts’ detailed notes still get parsed.', why: 'Recognition over recall' },
  { h: 'Undo, not “Are you sure?”', body: 'Confirm dialogs add friction and train people to click through them. Deletes happen at once with a five-second undo, and sync waits until the window closes. The undo banner is announced to screen readers, because a five-second window is useless if nobody hears it.', why: 'User control and freedom' },
  { h: 'Color is never the only signal.', body: 'Tasting scores carry a word next to the color, like Excellent or Fair. Marks on the origin map are named in its label, and links in the sign-in dialog are underlined, not just tinted.', why: 'WCAG 1.4.1, Use of Color' },
  { h: 'AI that shows its work.', body: '“What should I try next?” returns two comfort picks and one labeled stretch pick, each with a reason tied to your own beans. It suggests styles, never specific products, because the model can’t check what a roaster has in stock. And it’s one button, not a chat box, so there’s nothing to figure out and no prompt to hijack.', why: 'Calibrated trust' },
  { h: 'Fixing a mode error.', body: 'The milk amount had an oz/ml toggle that relabeled the number without converting it, so 6 oz quietly became 6 ml, and the unit was never saved. Now it converts, and the unit sticks.', why: 'Norman’s mode errors' },
]

const BEFORE_AFTER: [string, string, string, string][] = [
  ['Sign-in fine print, dark theme', '1.4.3', '4.48:1 and 4.22:1', '5.13:1 and 4.83:1'],
  ['Notifications empty-state hint', '1.4.3', '3.19:1 dark, 3.39:1 light', '5.20:1 and 6.65:1'],
  ['Flavor wheel labels', '1.4.3', 'About 2.91:1 on 18 of 26', 'A contrast halo behind every label'],
  ['Text under 12px on phones', 'Readability', '289 of 650 elements', '99, all small on purpose'],
  ['Touch targets on tablets', '2.5.8, HIG', '26 to 34px', '44px on any touch screen'],
  ['Recommendations button', '2.5.3', 'Spoken name didn’t match the label', 'Name matches the visible words'],
]

export default function Page() {
  return (
    <>
      <Header active="work" />
      <main id="main">
        <article className="sheet">
          <ReadModeProvider>
          <CaseCover
            crumb="Craft & Cup"
            title={<>Just write what you <span className="tang">taste.</span></>}
            lede="Craft & Cup is a live AI tasting journal I designed and shipped solo. It started with coffee, and in November it opened a second side for spirits and cocktails. You describe a drink in your own words, and the app maps them onto a flavor wheel. It's where my love of coffee and my San José State training met. It's live, and it will always be a work in progress."
            seal={{ number: 'LIVE', sublabel: 'SHIPPED SOLO', ring: '★ DESIGNED · BUILT · SHIPPED ★ EST. 2026 ' }}
          />

          <WorkPlate kind="craft" cover />

          <MetaStrip items={[
            ['Role', 'Product owner + designer (solo)'],
            ['Type', 'Personal product, two sides'],
            ['Stack', 'Next.js · Supabase · Claude · Vercel · PostHog · Sentry'],
            ['Status', 'Live · mycraftcup.com'],
            ['Timeline', 'April 2026 to now'],
          ]} />

            <ReadToggle />

            <SpecPlate
              model="Personal product · Coffee and spirits · Live"
              rows={[
                ['Question', 'Can plain-language tasting notes become data you can compare, for more than one drink?'],
                ['Method', 'Named standards, expert evaluations, one design system for two looks.'],
                ['Outcome', 'Live at mycraftcup.com, coffee and spirits. Accessibility checked on every pull request.'],
                ['Takeaway', 'The dangerous failures are the silent ones.'],
              ]}
            />

          <Section num="01" heading="At a Glance">
            <p>You log a bag of beans and describe how it tastes, in your own words. The app maps those words onto the Specialty Coffee Association flavor wheel. Over time the journal builds a picture of your palate. It shows the flavor families you return to, your go-to origins, and how your taste drifts month to month.</p>
            <p>Around that sit a brew calculator and espresso timer, drink recipes, side-by-side compare, a friends feed, and a public profile that reads like a coffee identity instead of a list of posts.</p>
            <p>Since November there&rsquo;s a second side, a tiki bar for spirits and cocktails. It has its own journal of bottles, cocktail recipes, and a Mix bench, all on the same components as coffee. Both sides can now read a bag or label from a photo and keep a pantry of what you have at home.</p>
            <p>I own every product and design decision. I started with almost no coding experience, so I built it by directing AI coding agents under rules I set, and every design change waits for my approval.</p>
            <Stats
              items={[
                { n: '459', l: 'pull requests merged' },
                { n: '2', l: 'sides on one set of components' },
                { n: '44', l: 'bar screens drawn and contrast-checked before the build' },
                { n: '204', l: 'screenshots compared per refactor' },
              ]}
              note="Counts from the project's history as of December 3, 2026. There's no measured user base yet, so there are no user numbers here."
            />
          </Section>

          <Section
            num="02"
            heading="Why Coffee"
            summary="Notes like “kinda berry” mean nothing six months later. I wanted them to become data you can compare, and I used everything SJSU taught me to get there."
          >
            <p>Specialty coffee has a vocabulary problem. Its tasting language is intimidating, so most people&rsquo;s notes stop meaning anything a few months later, and they can&rsquo;t be compared with anything. Most coffee apps are inventory trackers or shopping catalogs, and neither helps with that.</p>
            <p>Craft &amp; Cup treats tasting notes as structured data. Free text becomes positions on a shared taxonomy, so notes compare across beans, across months, and eventually across people.</p>
            <p>Coffee is also just something I love, and it shows in the details. Real brew vocabulary, the SCA flavor taxonomy, roast colors that match real beans, and an espresso timer with a target extraction band. It&rsquo;s where I put my B.A. in Behavioral Science and my M.S. in Human Factors and Ergonomics to work.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 01 · The training</p>
                <p className="fig-t">Where each part of my SJSU training shows up in the app</p>
              </div>
              <dl className="specs train">
                {TRAINING.map(([dt, dd]) => (
                  <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>
                ))}
              </dl>
              <p className="fig-note">The alert detection link is the one my <Link href="/work/driving-alert-salience">thesis case study</Link> is about.</p>
            </figure>
              <DeepRead title="Who it’s for">
                <p>I designed for three proto-personas. They come from what I know of the specialty coffee community, not from interviews.</p>
                <dl className="specs">
                  <div><dt>Curious Beginner</dt><dd>Knows what they like but not the words for it. Served by plain-language input, the coffee guide, and a beginner onboarding path.</dd></div>
                  <div><dt>Dialing-In Enthusiast</dt><dd>Several brewers, named roasters, tracks ratio, temperature, and grind. Served by the brew calculator, espresso timer, scores, and side-by-side compare.</dd></div>
                  <div><dt>Social Sharer</dt><dd>Already active in coffee communities online. Served by the friends feed, the public profile, share cards, and taste match.</dd></div>
                  <div><dt>Design goals</dt><dd>Lower the vocabulary barrier. Make notes comparable over time. Frame the data as reflection, not performance. Keep every part usable by everyone, including keyboard, screen reader, and low-vision users.</dd></div>
                </dl>
              </DeepRead>
          </Section>

          <Section
            num="03"
            heading="The Method"
            summary="Every decision is made against a named standard. Seven expert evaluation passes found the problems, and every finding became a roadmap phase."
          >
            <p>Every interface decision is made against a named standard, like WCAG 2.1 AA, Nielsen&rsquo;s ten heuristics, or Apple&rsquo;s Human Interface Guidelines. A standing rule says every UI commit names its reason, so the why lives in the code history instead of in my head.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 02 · The loop</p>
                <p className="fig-t">How every change moves through the project</p>
              </div>
              <ol className="loop">
                {LOOP.map(([h, d]) => (
                  <li key={h}><b>{h}</b><span>{d}</span></li>
                ))}
              </ol>
              <p className="fig-note">A failed check sends the change back. Only a passing, previewed change ships, and each release feeds the next evaluation.</p>
            </figure>
            <p>In July, once the app was feature-complete, it went through seven expert evaluation passes. They ran against published checklists, often as parallel AI agent reviews, and every finding had to be checked against the actual code before it counted.</p>
            <Pull>Findings aren&rsquo;t plans until they&rsquo;re on the roadmap.</Pull>
            <p>That rule came from a mistake. A full visual evaluation sat in a project document for three months because it never made it onto the roadmap. Now whoever writes an evaluation moves its open findings onto the roadmap in the same session.</p>
              <DeepRead title="The seven evaluation passes">
                <dl className="specs">
                  <div><dt>UX, visual, a11y</dt><dd>WCAG 2.1/2.2 AA, Nielsen, and HIG, in both themes at three widths. Verdict was refine, don&rsquo;t overhaul. Flavor wheel labels measured about 2.91:1, and one invalid CSS pattern was silently dropping borders.</dd></div>
                  <div><dt>Code review</dt><dd>Accessibility, UX copy, design system, and React performance. Found a live crash on the profile route, and the whole app living in two near-duplicate 9,000-line files that had drifted apart.</dd></div>
                  <div><dt>Interface guidelines</dt><dd>Vercel&rsquo;s Web Interface Guidelines plus a design checklist. Found invisible keyboard focus on the sliders and timer digits that jumped width every second.</dd></div>
                  <div><dt>Polish pass</dt><dd>Six lenses, from type and copy to responsive. Found a production sign-in redirect pointed at localhost and dark-mode colors leaking into light mode.</dd></div>
                  <div><dt>Human factors</dt><dd>Nielsen, WCAG criterion by criterion, error taxonomy, and cognitive walkthroughs. Found two critical breaks, verified live. AI mapping failed for every new bean, and signed-out Save Bean did nothing.</dd></div>
                  <div><dt>Security</dt><dd>The Supabase security advisor, later a penetration test. Found an owner-privileged function anyone could call, forgeable notifications, and listable photo buckets.</dd></div>
                  <div><dt>Visual overhaul</dt><dd>Consistency and the aesthetic-usability effect. Strong at the bookends, thin in the middle. The landing page and profile were deep Art Deco while the daily screens were plain.</dd></div>
                </dl>
              </DeepRead>
          </Section>

          <Section
            num="04"
            heading="Key Decisions"
            summary="Five calls, each with the principle behind it. Plain words in, undo over “are you sure,” color never alone, AI that shows its work, and a fixed mode error."
          >
            <p>Each decision names the problem, the choice, and the principle behind it.</p>
            <ol className="decisions">
              {DECISIONS.slice(0, 1).map((d) => (
                <li key={d.h}><p><b>{d.h}</b> {d.body}</p><span className="why">{d.why}</span></li>
              ))}
            </ol>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 03 · Plain words in</p>
                <p className="fig-t">One tasting note, mapped onto the wheel</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/coffee-notes.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="A bean page's Flavors in your notes, with chips for walnut, hazelnut, milk chocolate, brown sugar, smoky, and brown roast, above the raw tasting notes written in plain words." />
                <Image src="/craft/coffee-profile.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The same bean's one-line profile, a smooth, nutty espresso with milk chocolate sweetness, above its flavor wheel in browns and golds, with Brew this, Compare, and Edit buttons." />
              </div>
              <p className="fig-note">One of the app&rsquo;s built-in example beans. The note on the left is written the way people talk. The app pulls out the flavors and builds the wheel on the right.</p>
            </figure>
            <ol className="decisions" start={2}>
              {DECISIONS.slice(1, 3).map((d) => (
                <li key={d.h}><p><b>{d.h}</b> {d.body}</p><span className="why">{d.why}</span></li>
              ))}
            </ol>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 04 · Small calls</p>
                <p className="fig-t">A word next to every color, and a calculator that asks how it tasted</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/coffee-scores.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="Tasting score sliders for aroma, acidity, body, sweetness, and finish. Each score shows a number and a word, such as 5 Good, 3 Fair, and 7 Great, with a Clear link." />
                <Image src="/craft/coffee-brew-tasting.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The brew calculator asking How's it tasting, with buttons for first time brewing this, it's great, too bitter, too sour or acidic, too weak, and too strong, above 20 g of coffee and 320 ml of water." />
              </div>
              <p className="fig-note">Scores never rely on color alone (left). The brew tool asks how the cup tasted in plain words before it talks about numbers (right).</p>
            </figure>
            <ol className="decisions" start={4}>
              {DECISIONS.slice(3).map((d) => (
                <li key={d.h}><p><b>{d.h}</b> {d.body}</p><span className="why">{d.why}</span></li>
              ))}
            </ol>
              <DeepRead title="More decisions">
                <dl className="specs">
                  <div><dt>Matching names</dt><dd>The calculator&rsquo;s &ldquo;Save Recipe&rdquo; and the Recipes tab were two unrelated stores with the same name, so a saved calculator recipe never showed up under Recipes. The calculator&rsquo;s version became Save Preset.</dd></div>
                  <div><dt>Keeping what you typed</dt><dd>Signing in midway through a form wiped it, while the dialog promised &ldquo;Everything you&rsquo;ve typed is still here.&rdquo; Drafts are now saved before sign-in and restored after, so the promise is true.</dd></div>
                  <div><dt>Navigation in view</dt><dd>Inbox and Notifications became labeled icon buttons whose names include the unread count. On narrow windows, a container query folds three tabs into a More menu so nothing scrolls out of sight.</dd></div>
                  <div><dt>A kept trade-off</dt><dd>Hiding Feed and Collections from brand-new users was considered and rejected. The audience expects full access, so every tab stays visible, and onboarding plus a 14-step tour explain them.</dd></div>
                  <div><dt>My own regression</dt><dd>The first tasting-score help tooltips were mouse-only. They were rebuilt as real buttons that open on focus, stay open under the pointer, and close on Escape (WCAG 2.1.1 and 1.4.13).</dd></div>
                </dl>
              </DeepRead>
          </Section>

          <Section
            num="05"
            heading="A Second Bar"
            summary="In November the app opened a tiki bar for spirits and cocktails. It&rsquo;s a full theme swap, with new type, shapes and drawings, not just new colors. What you do on it stays the same, and so do the contrast ratios."
          >
            <p>On November 26 the spirits side opened to everyone. Bottles go in the Journal, drinks go in Cocktails, and Brew becomes Mix.</p>
            <p>It&rsquo;s a theme swap, not a palette swap. Coffee is art deco, black, cream and gold, with square corners and hairline frames. The bar goes further out. It&rsquo;s a shipwreck bar at night and a bamboo bar by day, with lamp-lit planks, paper lanterns, painted bottles, and a pufferfish. The type changes too, from Cormorant Garamond and Jost to Fraunces and Karla, with tab titles in Kaushan Script. Cards round their corners, and the accent turns jade green by day.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 05 · Two looks</p>
                <p className="fig-t">Change everything you see, nothing you do</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/coffee-journal.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="Coffee's Journal in art deco. A spaced serif title, Your Journal, over a gold rule, square Beans and Pantry buttons, a search field, and an example bean card for Pike Place Roast with a gold Log Bean button." />
                <Image src="/craft/bar-journal.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The bar's Journal in tiki style. A script title, Journal, beside a shelf of painted bottles on dark planks, rounded Bottles and Pantry buttons, a search field, and an example bottle card for Pot Still Gold Rum with a rounded Log a bottle button." />
              </div>
              <p className="fig-note">The same Journal on each side. The title, the Pantry switch, search, the month, the card, and the floating Log button sit in the same places and work the same way. Captured December 2026 from a local build, using the app&rsquo;s built-in examples.</p>
            </figure>
            <p>My rule for it was &ldquo;consistency is key.&rdquo; A control both sides have does the same thing on both. The More menu is one sheet, and a dialog is a dialog. The drawings change the look, never the interaction, and a browser test holds the shared controls to that, so the two sides can&rsquo;t quietly drift apart.</p>
            <Pull>The bar gets its own look. It never gets its own behavior.</Pull>
            <p>Each side also has a day and a night. Coffee&rsquo;s light theme is its own parchment palette, with a gold that passes contrast on it, not an inverted dark mode. The bar trades its lamp-lit shipwreck for a bamboo bar in sunlight with palm shadows. That makes four themes, and the controls never move in any of them.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 06 · Day and night</p>
                <p className="fig-t">Four themes, one set of controls</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/coffee-home-dark.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="Coffee's Home by night. A multicolored example flavor wheel on near-black, above the bean it came from, Southern Weather from Onyx Coffee Lab, and the notes written for it." />
                <Image src="/craft/coffee-home-light.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The same part of coffee's Home by day, on cream parchment with darker ink, the same flavor wheel and the same words." />
                <Image src="/craft/bar-home.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The bar's Home by night, titled Craft &amp; Cup Spirits &amp; Cocktails, under paper lanterns and a pufferfish lamp, above a Your bar starts here panel." />
                <Image src="/craft/bar-home-day.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The bar's Home by day. Bamboo posts and green lanterns in sunlight, a wooden sign for Craft &amp; Cup Spirits &amp; Cocktails, and the same Your bar starts here panel on a cream card." />
              </div>
              <p className="fig-note">Coffee by night and by day (top), and the bar by night and by day (bottom). Each side follows the device&rsquo;s setting, with a switch to choose. The tab bar, the panels, and every control stay put. Captured December 2026 from a local build, using the app&rsquo;s built-in examples.</p>
            </figure>
            <p>A bolder look and four themes make contrast harder, so it was checked before and after the build. All 44 bar screens were drawn for phone and desktop, in light and dark, and each was checked for WCAG 2.1 AA contrast on a local render. Contrast for every color token is measured in all four themes, and on the bar a test holds every text and accent color to 4.5:1 or better on all four of its surfaces.</p>
            <p>A theme swap also breaks things a palette swap never would. By day the bar&rsquo;s top bar is walnut, and the page&rsquo;s green focus ring measured 1.02:1 against it. So the ring switches to a dark ink there and keeps its 3:1.</p>
            <p>The bar&rsquo;s own tools follow the same rules as coffee&rsquo;s. Fix my drink asks how the last one tasted in plain words, like too sour or too sweet, and gives a bartender&rsquo;s read of the whole spec. A cocktail gets a flavor wheel of its own, built from the spirits branch of the flavor vocabulary.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 07 · The bar&rsquo;s tools</p>
                <p className="fig-t">Plain words in, again</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/bar-fix.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="Fix my drink. It shows the Daiquiri's spec and asks How did it taste, with buttons for First time, It's great, Too sour, Too sweet, Too strong, Too weak, and Look it over, above a Get advice button." />
                <Image src="/craft/bar-wheel.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The Daiquiri's flavor wheel, with rings for spirit character, sweet, fruit, and citrus, and notes like hogo, molasses, banana, and lime. Below it, How it drinks reads balanced and medium strength." />
              </div>
              <p className="fig-note">Like the brew calculator, Fix my drink starts with how the drink tasted, not with numbers (left). The cocktail&rsquo;s wheel works like a coffee&rsquo;s (right).</p>
            </figure>
              <DeepRead title="What a new bar may change, and must keep">
                <dl className="specs">
                  <div><dt>May change</dt><dd>Its palette, under the same color token names. Its typefaces, ornament, drawings, corner shape, and words. The bar uses Fraunces, Karla, and Kaushan Script, rounded cards, and jade green by day, where coffee uses Cormorant, Jost, square corners, and gold.</dd></div>
                  <div><dt>Must keep</dt><dd>What every shared control does, the type scale and its 12px floor, 44px touch targets, a focus ring at 3:1 on every surface, 4.5:1 for every text color, ornament out of the accessibility tree, and motion that holds still for reduced-motion users.</dd></div>
                  <div><dt>Ornament</dt><dd>Every drawing lives in CSS backgrounds or is hidden from screen readers, so the room never reaches the accessibility tree. Anything that moves holds still for reduced-motion users, and under forced colors the plain boxes come back.</dd></div>
                  <div><dt>One data model</dt><dd>Bottles and cocktails live in the same tables as beans and recipes, marked by drink. Read rules, row limits, Recently deleted, sharing, and export work for both, and the two never mix on screen.</dd></div>
                  <div><dt>The age line</dt><dd>&ldquo;I&rsquo;m 21 or older&rdquo; is asked the first time anyone opens the bar. The server checks that answer before the bar&rsquo;s AI replies, so skipping the screen doesn&rsquo;t skip the check.</dd></div>
                  <div><dt>What Mix knows</dt><dd>Fix my drink stands on a body of notes about how famous cocktail bars balance and fix drinks. Their principles are cited, and their recipes are never copied in.</dd></div>
                  <div><dt>Written down</dt><dd>A design system document covers the tokens, the components, and both looks, and each rule names its WCAG, Nielsen, or HIG reason. Its last section says how to add the next bar, like beer or wine.</dd></div>
                </dl>
              </DeepRead>
          </Section>

          <Section
            num="06"
            heading="New on Both Sides"
            summary="Two features shipped for both sides at once. Snap a bag reads a label into the form, and the Pantry knows what you have at home and what you can make with it. Both say only what they actually did."
          >
            <p>Snap a bag fills in the Log form from a photo of a coffee bag or a bottle&rsquo;s label. Nothing is sent, and no AI use is spent, until you press Read it. A photo that looks dark or blurry asks for a retake first.</p>
            <p>After a read, the form says &ldquo;Read, not saved.&rdquo; Every field the photo filled carries a gold edge and the words &ldquo;From the bag&rdquo; until you edit it. A doubtful field says Check, and one that wasn&rsquo;t there says Not on the bag. The roaster&rsquo;s own tasting words stay in their own place, and only a tap moves one into your notes. One checkbox lets the app fill what&rsquo;s still empty from the web, and each of those fields names the page it came from.</p>
            <Pull>You can always tell what you typed from what the app read.</Pull>
            <p>The Pantry is what you have at home, kept once for both bars. A switch on each card marks a bean or a bottle as on hand, with Yes or No written beside it, so the state never rests on color alone. It flips at once, and if the save fails it flips back and says so. Extras like milk or lime juice live there too.</p>
            <p>What can I make? reads the pantry against your recipes and the classics. It sorts drinks into Make now, One or two short, and a shopping list. A recipe it can&rsquo;t read is counted and named, never called makeable.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 08 · Two new tools</p>
                <p className="fig-t">A label read you can check, and a pantry that knows what&rsquo;s missing</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/snap-card.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The Snap the bag card at the top of coffee's Log Bean form. It asks Have the bag in front of you, says nothing is saved until you check it and press Save, offers a Fill in what's missing from the web checkbox, and Take a photo and Choose a photo buttons, with a line on what a read costs." />
                <Image src="/craft/bar-make.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="What can I make on the bar, from the example pantry and the classics. Under Make now, four drinks are listed, starting with a Daiquiri in a coupe and a Planter's Punch in a highball, each tagged Classic." />
              </div>
              <p className="fig-note">Snap the bag before a read, on coffee (left). What can I make? on the bar, from the example pantry (right). Captured December 2026 from a local build, using the app&rsquo;s built-in examples.</p>
            </figure>
          </Section>

          <Section
            num="07"
            heading="How It Was Built"
            summary="I directed AI coding agents the way a human factors engineer supervises automation. I set the goals, the rules, and the checkpoints."
          >
            <p>I started with almost no coding experience. Claude wrote and tested the code, first in chat and later in Claude Code, and ran the evaluation passes. I own the product direction, the priorities, and every design decision, and design changes merge only after I approve them.</p>
            <p>That&rsquo;s supervisory control, a core human-automation topic in human factors. So I designed the guardrails. Each pull request holds one logical change. Four checks pass before any commit. Every UI commit names its WCAG, Nielsen, or HIG reason. AI calls stay on the server. And the agents stop and ask before anything irreversible, like touching the live database.</p>
            <p>Verification beats trust. Every bug fix comes with a test that fails on the old code. Refactors must leave 204 snapshot screenshots identical. Every UI change gets checked on a live preview before it merges.</p>
              <DeepRead title="Engineering, security, and quality">
                <dl className="specs">
                  <div><dt>Stack</dt><dd>Next.js 16 and React 19, Supabase for Postgres, passwordless auth, and storage, Claude Haiku through Vercel AI Gateway, and Vercel hosting. PostHog for product analytics and Sentry for error reports. Installable as a PWA.</dd></div>
                  <div><dt>Architecture</dt><dd>In July the app lived in two near-duplicate page files, so every fix had to land twice, and once it didn&rsquo;t. In October the remaining 18,900-line page became a 1,350-line shell and 14 feature modules, and the snapshot harness showed every screen unchanged.</dd></div>
                  <div><dt>AI on the server</dt><dd>Model calls go through server routes that hold the key, check the session, and enforce a monthly quota, 10 flavor maps and 5 recommendations on the free tier. Clients send structured data, never prompt text.</dd></div>
                  <div><dt>Security</dt><dd>Row-level security, an enforced Content Security Policy, passwordless sign-in, and private photos behind short-lived signed links. Photos are re-encoded in the browser, so location data never reaches storage.</dd></div>
                  <div><dt>Quality gates</dt><dd>Every pull request runs lint, formatting, the unit and database tests, a production build, the end-to-end browser suite, and the accessibility suite. By December that came to 130 end-to-end test files and 237 test files for the logic and the database. An uptime check hits the site, sign-in, and the database every 30 minutes.</dd></div>
                  <div><dt>Performance</dt><dd>Code splitting cut the first download from 320 KB of JavaScript to 217 KB. In October, field data still showed a slow first paint, 2.64 s first contentful paint and 4.3 s largest contentful paint. In November each tab&rsquo;s styles moved into a sheet that loads with that tab, so coffee&rsquo;s blocking CSS went from 29.7 KB to 25.5 KB compressed, with all 204 screenshots unchanged. Field data stays the judge.</dd></div>
                  <div><dt>Limits</dt><dd>The evaluations were expert and heuristic reviews, run with AI agents and verified against the code. No real users have tested it yet.</dd></div>
                </dl>
              </DeepRead>
          </Section>

          <Outcome num="08">
            <p>It&rsquo;s live at mycraftcup.com. Accessibility is checked by machine on every pull request. An axe-core suite tests every tab and dialog on both sides, in both themes, at phone and desktop widths, and a change that breaks it can&rsquo;t merge. To be precise, this is self-directed WCAG 2.1 AA conformance, not a third-party audit.</p>
            <p className="twist">Measured, not eyeballed. Contrast ratios were computed, and text under 12px on phones went from 289 of 650 elements to 99.</p>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 09 · Before and after</p>
                <p className="fig-t">Accessibility fixes, with the numbers</p>
              </div>
              <div className="ba-wrap" tabIndex={0} role="region" aria-label="Accessibility fixes, before and after">
                <table className="ba">
                  <thead><tr><th scope="col">Issue</th><th scope="col">WCAG</th><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                  <tbody>
                    {BEFORE_AFTER.map(([issue, c, b, a]) => (
                      <tr key={issue}><th scope="row">{issue}</th><td data-label="WCAG">{c}</td><td data-label="Before">{b}</td><td data-label="After">{a}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="fig-note">Beyond these fixes, the baseline covers a skip link, a visible focus ring on every control, keyboard access to every card, and focus traps in dialogs that return focus on close.</p>
            </figure>
            <figure className="figure">
              <div className="fig-head">
                <p className="fig-k">★ Fig 10 · Live</p>
                <p className="fig-t">mycraftcup.com, the coffee side in December 2026</p>
              </div>
              <div className="shot-pair phones">
                <Image src="/craft/coffee-home-hero.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="Coffee's Home in art deco. Craft &amp; Cup in spaced serif capitals between gold diamonds, the line For the curious cup, a short description, and a framed Create a free account button." />
                <Image src="/craft/coffee-brew-methods.jpg" width={750} height={1623} sizes="(min-width: 600px) 240px, 37vw" alt="The Brew screen with eight brew methods to pick from, Pour Over chosen, and the grind, ratio, temperature, bloom, and brew time for it." />
              </div>
              <p className="fig-note">Captured December 2026 from a local build of the current code. The app keeps changing, so these will too.</p>
            </figure>
            <Takeaways items={[
              <><b>The dangerous failures are the silent ones.</b> The worst bugs never threw an error. Failed saves said &ldquo;Added to your journal&rdquo; for beans that vanished on reload. Each one now has a test or a monitor, which is the patient-safety habit of designing for the failure you can&rsquo;t see.</>,
              <><b>Duplication is a correctness problem.</b> Two near-identical copies of the app meant a crash fix landed in one and not the other. Removing the copy prevented the next bug.</>,
              <><b>Consistency is a rule you can test.</b> The bar got a whole new theme and nothing else. A browser test holds the shared controls to the same behavior on both sides, and a contrast test holds its colors, so a bolder look can&rsquo;t cost anyone access.</>,
              <><b>Refine before you overhaul.</b> The first evaluation could have justified a redesign. The better call was keeping a distinctive identity, fixing the layer underneath it, and carrying it into every screen.</>,
            ]} />
          </Outcome>

          <Reflection
            num="09"
            summary="Directing AI agents turned out to be a human factors problem. Next is testing with real users."
            items={[
            { h: 'What I learned', body: 'Directing AI agents is a human factors problem. The work got trustworthy once the rules, checkpoints, and verification were designed, not when the code got faster. Honesty is a design constraint too, which is why the recommender suggests styles and never invents products.' },
            { h: 'What I’d change', body: 'The personas are assumption-based, and no real users have tested it yet. Every evaluation so far has been expert review. I’d get real people in front of it sooner.' },
            { h: 'What’s next', body: 'Usability testing with five to seven people, then an A/B test of the persona onboarding against a single path. On the build side, a faster first paint. Cocktails are done, and beer or wine would each be a new bar on the same rules.' },
          ]} />

          <Footer prevHref="/work" nextHref="/work/driving-alert-salience" />
          </ReadModeProvider>
        </article>
      </main>
    </>
  )
}
