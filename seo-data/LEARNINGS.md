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

## 2026-12-28 — Impressions collapsed; no experiments ever started; no source-safe fix available

**Evidence:** 7d (Dec 19–25): 2 clicks, 374 impr, 0.53% CTR, pos 37.0. Prior week (Dec 12–18): 3 clicks, 1,375 impr, pos 52.6.
Impressions trend since Oct: 1,513 → 1,783 → 1,536 → 1,181 → 837 → 796 → 710 → 1,375 → 374 (holiday week, but down ~75% vs
Oct). Sitemap submitted count fell 119 → 85 (Dec 14) and GSC reports 0 indexed in every snapshot since at least Oct (likely API
quirk, but verify in the GSC UI Pages report). Live site checks OK: sitemap 200 w/ 85 URLs, robots allows all, /pricing -> /pricing/ 301,
no noindex. Homepage emits two canonicals (`https://mikahsmobiledetailingsc.com` from Helmet and `.../` static) — harmless-equivalent but fix in source.
All 3 experiments in experiments.json are still PLANNED (started=null), so there is nothing to measure or resolve yet.
Striking-distance pages (pos 4–20, 0 clicks, tiny volume): /blog/car-detailing-prices-value-breakdown/ (pos 10.6, 44 impr; query "car detailing cost" ranks pos 7.6
but title says "Near Me"), /blog/best-auto-detailing-columbia-sc/ (pos 6.6, 31), /locations/irmo-sc/ (pos 7.4, 26), /services/full-detail/ (pos 7.9, 23).

**Rules:**
10. Page titles/meta for blog + services live in `src/data/blog.ts` / `.tsx` source, which the weekly agent may not edit. Title/meta
    experiments therefore need a human (or an explicitly approved .ts change); don't fake an experiment by editing only the JSON copy.
11. With <400 impr/wk, no per-page CTR result is statistically meaningful; judge experiments on 28-day windows, not WoW.
12. Blog source says "from $150", live page says "from $125", published exterior price is "from $100" — reconcile prices before any price-anchored title.
13. Do NOT open new experiments until the three planned ones are actually shipped (set started/review_after) — planned-but-unshipped entries block learning.
