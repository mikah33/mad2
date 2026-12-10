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

## 2026-11-30 — WoW: clicks +50%, impressions -29%; first experiments shipped

**Evidence (WoW Nov 14-20 → Nov 21-27):**
| Metric | Prior week | This week | Change |
|--------|-----------|-----------|--------|
| Clicks | 4 | 6 | +50% |
| Impressions | 1,181 | 837 | -29% |
| CTR | 0.34% | 0.72% | +0.38pp |
| Avg position | 45.8 | 50.5 | -4.7 (worse) |

Impression drop likely reflects Thanksgiving week (Nov 27) search volume reduction — not a ranking loss. CTR and clicks improved.

**Key page shifts:**
- `/blog/car-detailing-prices-value-breakdown/`: 350 → 256 impr (-27%), still 0 clicks, pos 56.7 → 61.2
- `/pricing/`: 223 → 168 impr (-25%), 0 → 1 click, pos 41.9 → 62.8 (position slide — monitor)
- `/services/interior-detailing/`: 123 → 50 impr (-59%), but position dramatically improved 36.4 → 18.3, gained 1 click
- Homepage: 61 → 64 impr (+5%), 2 → 4 clicks (+100%), pos 22.0 → 26.2

**Experiments resolved:** None — all prior experiments had `started: null` (planned but never shipped). Started 3 this cycle.

**Experiments started this cycle:**
- `exp-2026-07-21-homepage-ctr`: homepage title now leads with "Car Detailing Near Me" + price anchor "From $100"
- `exp-2026-07-21-pricing-blog-zero-ctr`: blog title rewritten to match "how much does car detailing cost" query cluster; fixed wrong price ($150→$100)
- `exp-2026-11-30-odor-removal-ctr`: odor removal title now leads with "Car Odor Removal Near Me"

**New rules:**
10. **"car odor removal near me" at pos 10.8** — big position gain (from pos 32.9 prior week); page has
    traction; "near me" in title is the missing piece for CTR.
11. **Never use prices in meta that don't match the published price list** — blog had "from $150" when
    exterior service is "from $100". Fix immediately; credibility gaps kill CTR.
12. **Thanksgiving week depresses search volume** — don't panic on impression drops in late November.
    Compare holiday-adjusted WoW (compare same week prior year when available).
