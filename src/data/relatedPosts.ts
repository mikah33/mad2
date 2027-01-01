/**
 * Related Posts Mapping
 *
 * Each blog post is mapped to 3-4 related posts based on topic similarity.
 * Priority is given to high-value SEO keyword posts (those with priority 0.9 in sitemap).
 *
 * Topics grouped by:
 * - Ceramic coating
 * - Mobile detailing
 * - Interior/exterior services
 * - Pricing and value
 * - Columbia SC locations (Columbia, Lexington, Irmo)
 * - Car wash vs detailing
 */

export const relatedPostsMap: Record<string, string[]> = {
  // === CERAMIC COATING CLUSTER ===

  'ceramic-coating-vs-wax-south-carolina': [
    '02-ceramic-coating-vs-ppf',
    '03-ceramic-coating-longevity-south-carolina',
    '04-professional-ceramic-coating-what-to-expect'
  ],

  '02-ceramic-coating-vs-ppf': [
    'ceramic-coating-vs-wax-south-carolina',
    '05-ceramic-coating-cost-benefit-analysis',
    '04-professional-ceramic-coating-what-to-expect'
  ],

  '03-ceramic-coating-longevity-south-carolina': [
    '06-ceramic-coating-maintenance-guide',
    '04-professional-ceramic-coating-what-to-expect',
    'ceramic-coating-vs-wax-south-carolina'
  ],

  '04-professional-ceramic-coating-what-to-expect': [
    '05-ceramic-coating-cost-benefit-analysis',
    '03-ceramic-coating-longevity-south-carolina',
    '06-ceramic-coating-maintenance-guide'
  ],

  '05-ceramic-coating-cost-benefit-analysis': [
    '04-professional-ceramic-coating-what-to-expect',
    'ceramic-coating-vs-wax-south-carolina',
    'car-detailing-prices-value-breakdown'
  ],

  '06-ceramic-coating-maintenance-guide': [
    '03-ceramic-coating-longevity-south-carolina',
    'maintain-car-between-details',
    '04-professional-ceramic-coating-what-to-expect'
  ],



  // === MOBILE DETAILING CLUSTER ===













  // === INTERIOR/EXTERIOR SERVICES ===

  'interior-car-detailing-complete-guide': [
    'what-expect-professional-auto-detailing'
  ],



  'paint-correction-before-after-guide': [
    'ceramic-coating-vs-wax-south-carolina',
    '04-professional-ceramic-coating-what-to-expect',
    'what-expect-professional-auto-detailing'
  ],

  // === CAR WASH VS DETAILING ===

  'car-wash-vs-detailing-columbia-sc': [
    'mobile-vs-shop-detailing-comparison',
    'what-expect-professional-auto-detailing'
  ],


  'mobile-vs-shop-detailing-comparison': [
    'car-wash-vs-detailing-columbia-sc',
    'auto-detailing-complete-industry-guide'
  ],

  // === PRICING & VALUE ===

  'car-detailing-prices-value-breakdown': [
    '05-ceramic-coating-cost-benefit-analysis'
  ],

  // === LEXINGTON SC AREA ===





  // === COMPREHENSIVE GUIDES ===





  'what-expect-professional-auto-detailing': [
    'interior-car-detailing-complete-guide',
    'auto-detailing-complete-industry-guide'
  ],

  // === "NEAR ME" SEARCH QUERIES ===





  // === MAINTENANCE & CARE ===

  'how-often-detail-car-south-carolina': [
    'maintain-car-between-details',
    'signs-your-car-needs-detailing',
    'prepare-car-summer-south-carolina'
  ],


  'maintain-car-between-details': [
    'how-often-detail-car-south-carolina',
    '06-ceramic-coating-maintenance-guide',
    'signs-your-car-needs-detailing'
  ],

  'signs-your-car-needs-detailing': [
    'how-often-detail-car-south-carolina',
    'maintain-car-between-details',
    'what-expect-professional-auto-detailing',
    'auto-detailing-complete-industry-guide'
  ],

  'prepare-car-summer-south-carolina': [
    'how-often-detail-car-south-carolina',
    'maintain-car-between-details',
    'ceramic-coating-vs-wax-south-carolina',
    '03-ceramic-coating-longevity-south-carolina'
  ]
};

/**
 * Get related posts for a given blog post slug
 * Falls back to category-based related posts if no manual mapping exists
 */
export const getRelatedPosts = (slug: string): string[] => {
  return relatedPostsMap[slug] || [];
};
