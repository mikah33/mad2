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

## 2026-12-21 — First live weekly run: data is thin, mostly pos 50+

**Evidence:** 7d Dec 12–18: 3 clicks / 1,375 impr / 0.22% CTR / pos 52.6 vs Dec 5–11: 5 / 710 / 0.70% / 47.8. Impressions nearly doubled but almost all are new pos 70+ impressions on /locations/columbia-sc/ (606 impr, 0 clicks; queries "top rated/best/premium detailing near me"), so CTR/position dilution is expected, not a regression. Sitemap: 85 submitted, 0 indexed reported, 0 errors. Price blog (/blog/car-detailing-prices-value-breakdown/) improved pos 62→28 (3 clicks prior week → 0 now). All three experiments from 2026-07-21 are still "PLANNED" (started null) so none could be resolved; only /pricing/ (no non-slash variant now in GSC) looks consolidated.
**Rule:** (1) Don't chase CTR on pages at pos >50 — a title can't fix ranking; only pos ≤20 pages get title tests. (2) Only 1 true striking-distance page this week (best-auto-detailing blog, pos 9) → one meta experiment, no new posts. (3) Page titles for non-blog pages live in scripts/generate-all-pages-html.ts, which the agent may only edit for page additions — human must approve title edits there. (4) Never use unpublished prices in meta (price blog meta says "from $150"; published exterior is from $100 — needs human review).
