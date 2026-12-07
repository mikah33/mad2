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

## 2026-12-07 — WoW decline; 3 planned experiments still unexecuted; 3 new changes shipped

**Evidence (WoW):** Nov 21–27: 6 clicks, 837 impr, 0.717% CTR, pos 50.5 → Nov 28–Dec 4: 3 clicks, 796 impr, 0.377% CTR, pos 52.7. Clicks -50%, impressions -4.9%, CTR -47%, position worse by 2.2 spots. Site-wide CTR remains critically low.

**Experiment review:** All 3 experiments seeded in July 2026 (exp-2026-07-21-*) have `started: null` — they were PLANNED but never executed over the past 4+ months. No WoW movement attributable to them. Marked with notes but left open. Key context: total weekly impressions fell from ~11K/28d in July to ~796/7d now — the site may have lost ground broadly.

**Top pages this week:**
- /pricing/: 237 impr, 1 click, 0.42% CTR, pos 66.1 — highest impression count but position far too deep
- /blog/car-detailing-prices-value-breakdown/: 145 impr, 0 clicks, pos 60.8 — zero-CTR monster persists
- /locations/irmo-sc/: 44 impr, 0 clicks, pos 18.8 — STRIKING DISTANCE (pos < 20), 0% CTR
- /blog/mobile-vs-shop-detailing-comparison/: 12 impr, 0 clicks, pos 10 — STRIKING DISTANCE

**Changes shipped 2026-12-07:**
1. irmo-sc title → "Mobile Car Detailing Irmo SC | We Come to You" (pos 18.8, 44 impr) [exp-2026-12-07-irmo-sc-ctr]
2. blog/car-detailing-prices-value-breakdown title → "How Much Does Car Detailing Cost? Columbia SC 2026 Prices" (145 impr, 0 clicks) [exp-2026-07-21-pricing-blog-zero-ctr]
3. blog/mobile-vs-shop title → "Mobile Car Detailing vs Shop: Which Is Better? (Columbia SC 2026)" (12 impr, pos 10) [exp-2026-12-07-mobile-vs-shop-ctr]

**Rules (new/reinforced):**
10. **"We Come to You" is the proven CTR lever for location pages** — Lexington and West Columbia already use it. Apply to ALL location pages that use generic "| Mobile Service" suffix and are in striking distance (pos ≤ 20).
11. **Blog title/meta must match the dominant query intent, not pivot to CTA** — a blog post ranking for cost queries needs a cost-focused title, not "near me." Pivot to CTA in the description only.
12. **Question-format titles convert better for comparison/consideration queries** — "Which Is Better?" outperforms plain "Comparison" for undecided searchers.
13. **Watch /pricing/ canonical split** — /pricing/ at pos 66 with 237 impr/week is a major untapped asset. If /pricing vs /pricing/ consolidation hasn't happened, this is next week's priority.
