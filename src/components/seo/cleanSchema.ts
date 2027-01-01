/**
 * Final pass over every JSON-LD block before it is written into a page
 * (React <SEOHead>/Helmet output and the prerender/blog HTML generators).
 *
 * Why: schema on this site comes from ~10 generator modules. In Dec 2026 GSC
 * reported rich-result FAILURES sitewide (duplicate "brand", "multiple aggregate
 * ratings", invalid itemReviewed nesting) and every page advertised a stale
 * "Basic/Premium/Luxury Package" catalog at prices that don't exist. Fixing each
 * generator once was not enough: they drifted again. This pass enforces the rules
 * centrally:
 *
 *  1. No self-serving ratings: strip aggregateRating/review from our own
 *     business/organization/service nodes, and drop standalone Review /
 *     AggregateRating nodes (Google ignores them for LocalBusiness and errors).
 *  2. We sell services, not products: Product nodes become Service nodes
 *     (no brand/sku), and the retired Basic/Premium/Luxury package names
 *     (which no longer exist or match real prices) are removed entirely.
 *  3. No `itemReviewed` back-references (directional conflict errors).
 *  4. VideoObject without a playable URL is dropped (missing-field warnings).
 */

const RETIRED_PRODUCT_NAMES = /^(basic|premium|luxury) mobile (car )?detailing( package)?$/i;

const SELF_TYPES = new Set([
  'LocalBusiness', 'AutomotiveBusiness', 'AutoDetailing', 'AutoWash', 'AutoRepair',
  'Organization', 'ProfessionalService', 'HomeAndConstructionBusiness', 'Service',
]);

const PRODUCT_ONLY_FIELDS = ['brand', 'sku', 'gtin', 'gtin8', 'gtin12', 'gtin13', 'mpn', 'model', 'color'];

const typesOf = (node: Record<string, unknown>): string[] => {
  const t = node['@type'];
  return Array.isArray(t) ? (t as string[]) : typeof t === 'string' ? [t] : [];
};

const DROP = Symbol('drop');

function clean(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(clean).filter((v) => v !== DROP);
  }
  if (!value || typeof value !== 'object') return value;

  const node = { ...(value as Record<string, unknown>) };
  const types = typesOf(node);

  if (types.includes('Review') || types.includes('AggregateRating')) {
    // Only reachable as a standalone node or inside a list we own; nested
    // ratings on our own nodes are removed below before recursion reaches them.
    return DROP;
  }

  if (types.includes('Product')) {
    if (typeof node.name === 'string' && RETIRED_PRODUCT_NAMES.test(node.name.trim())) return DROP;
    node['@type'] = types.map((t) => (t === 'Product' ? 'Service' : t)).filter((t, i, a) => a.indexOf(t) === i);
    for (const f of PRODUCT_ONLY_FIELDS) delete node[f];
    delete node.category;
  }

  if (types.includes('VideoObject') && !node.contentUrl && !node.embedUrl) return DROP;

  if (typesOf(node).some((t) => SELF_TYPES.has(t))) {
    delete node.aggregateRating;
    delete node.review;
    delete node.reviews;
  }
  delete node.itemReviewed;

  for (const [k, v] of Object.entries(node)) {
    const cleaned = clean(v);
    if (cleaned === DROP) delete node[k];
    else node[k] = cleaned;
  }
  return node;
}

/** Returns the cleaned schema, or null if nothing publishable is left. */
export function cleanSchema<T>(schema: T): T | null {
  const out = clean(schema);
  if (out === DROP) return null;
  if (Array.isArray(out) && out.length === 0) return null;
  return out as T;
}

/** Cleans a list of top-level schema blocks, dropping any that end up empty. */
export function cleanSchemas(schemas: unknown[]): unknown[] {
  return schemas.map((s) => cleanSchema(s)).filter((s) => s !== null);
}
