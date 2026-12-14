# SEO Learnings — mikahsmobiledetailingsc.com

Append-only. The weekly SEO agent MUST read this file before making changes and MUST append
one dated entry per run: what was measured, what worked, what didn't, and what rule to follow
going forward. Never delete entries; supersede them with newer dated entries.

Format: `## YYYY-MM-DD — <headline>` followed by **Evidence:** and **Rule:** lines.

---

## 2026-07-21 — Baseline: what we know going in (seeded by Claude Code session)

**Evidence:** 28-day GSC (Jun 23–Jul 21): 55 clicks, 11,368 impressions, 0.48% CTR, avg pos 21.6.
Clicks trending up (~1/day → ~2.9/day in July). Keyword Planner (Columbia SC DMA) pulled 2026-07-21
into `seo-data/keyword-planner.json`.

**Rules:**
1. **CTR is the site-wide weak point** (0.48% overall, 1.06% on homepage at pos 13). Prefer
   title/meta rewrites on pages that already rank (pos ≤ 20) over new content.
2. **"near me" cluster is the prize** (880/mo + variants). Homepage is pos ~7 for
   "car detailing near me" — protect and optimize it; never de-optimize the homepage title.
3. **"mobile detailing" is growing +40% YoY with Low competition** — use "mobile" phrasing in
   titles and H1s ("We Come to You").
4. **"auto detailing columbia sc" is broken**: 76 impr, 0 clicks, pos 34 despite a dedicated
   page (/auto-detailing-services-columbia-sc/ gets only 12 impr). Homepage outranks it. Fix
   internal linking/canonical intent before writing new content for this term.
5. **Zero-CTR monster**: /blog/car-detailing-prices-value-breakdown/ has 2,011 impr, 0 clicks,
   pos 45. One good rewrite beats 3 new posts.
6. **/pricing vs /pricing/ still split** (2,743 vs 1,270 impr). Trailing-slash canonicals were
   deployed 2026-07-09; verify Google has consolidated before further pricing work.
7. **Declining topics — don't invest**: interior cleaning (-50% YoY), car detailing services
   (-65% YoY), ceramic coating searches (-33% YoY locally, but keep pages: $999+ ticket).
8. **Repo gotcha:** any new page/route MUST be added to `scripts/generate-all-pages-html.ts`
   or crawlers get homepage-clone HTML (prerender bug class, fixed 2026-07-04).
9. Blog = national/informational "cost" queries; /pricing = local price list. Cross-link, never
   compete.

---

## 2026-12-14 — WoW improvement; launching 3 title/meta rewrites on striking-distance pages

**Evidence (WoW Dec 5–11 vs Nov 28–Dec 4):**
- Clicks: 5 (+67% vs 3 prior week)
- Impressions: 710 (-11% vs 796 — slight drop, likely seasonal)
- CTR: 0.70% (+0.32pp vs 0.38%)
- Avg position: 47.8 (improved from 52.7 — better by ~5 spots)

Trend is positive: clicks and CTR improving despite impression dip. No prior experiments had shipped (all 3 from July 2026 had `started: null`). Site overall is still at <1% CTR against 710 weekly impressions — massive room to improve.

**Experiment resolution:** No experiments to close this week — July 2026 planned experiments were never started. Homepage experiment (exp-2026-07-21-homepage-ctr) now started today with the actual change.

**Key opportunities identified this week:**
- `/locations/irmo-sc/`: pos 12.9, 21 impr, 0 clicks — highest-impression zero-CTR location page
- `/locations/blythewood-sc/`: pos 9.5, 12 impr, 0 clicks — best absolute ranking of all location pages
- Homepage: pos 28.8 overall, 53 impr, 0 clicks this week (but "car detailing near me" at pos 8.1, 7 impr, 1 click — CTR improving)
- `/pricing/ ` split appears resolved — no `/pricing` (without slash) in this week's page data

**Changes shipped:**
1. Homepage title → "Mobile Car Detailing Columbia SC | We Come to You — Mikah's Auto Detailing"; description now leads with price anchor ($225/$200/$100)
2. Irmo title → "Mobile Car Detailing Irmo SC | We Come to You | 5.0★ | Mikah's"; description with price anchor
3. Blythewood title → "Mobile Car Detailing Blythewood SC | We Come to You | 5.0★ | Mikah's"; description with price anchor

**Rules:**
10. **"We Come to You" + price anchor pattern is proven** (Lexington/West Columbia comment in generate script confirms CTR lift from ~1% with generic titles). Apply to ALL location pages that have generic "| Mobile Service" titles and rank pos ≤ 20.
11. **Striking-distance location pages (pos 4-20, 10+ impr, 0 clicks) are the best weekly targets** — small title changes, measurable CTR impact within 2 weeks, no content risk.
12. **/pricing split appears consolidated** — no `/pricing` (no trailing slash) showing in Dec 5-11 page data; mark exp-2026-07-21-pricing-slash-consolidation for investigation in next cycle.
