/**
 * Service price catalog used by structured data (JSON-LD).
 *
 * Must match the visible prices on /pricing/ (src/pages/PricingPage.tsx) and the
 * prerendered pricing table. Google compares structured-data prices against the
 * page text, so a stale number here is worse than no number at all.
 * Last verified against the live pricing page: 2026-12-08.
 */

const baseUrl = 'https://mikahsmobiledetailingsc.com';

export interface CatalogService {
  name: string;
  /** Lowest price in USD. `from` = true means "starting at". */
  price: number;
  from: boolean;
  url: string;
  description: string;
}

export const serviceCatalog: CatalogService[] = [
  { name: 'Basic Detail', price: 225, from: false, url: `${baseUrl}/services/full-detail/`, description: 'Full interior and exterior mobile detail with wax protection.' },
  { name: 'Factory Reset', price: 375, from: false, url: `${baseUrl}/services/full-detail/`, description: 'Deep clean: shampoo and extraction, light stain removal, trim restored, engine bay detailed.' },
  { name: 'Interior Detail', price: 200, from: true, url: `${baseUrl}/services/interior-detailing/`, description: 'Complete interior cleaning, disinfection and UV protection.' },
  { name: 'Deep Interior Detail (steam & shampoo)', price: 275, from: false, url: `${baseUrl}/services/interior-detailing/`, description: 'Interior detail with steam cleaning, shampoo and extraction.' },
  { name: 'Exterior Detail', price: 125, from: true, url: `${baseUrl}/services/exterior-detailing/`, description: 'Wheels, foam contact wash, wax, trim and tires dressed.' },
  { name: 'Odor & Stain Removal', price: 250, from: true, url: `${baseUrl}/services/odor-stain-removal/`, description: 'Odor elimination and stain removal for car interiors.' },
  { name: 'Headlight Restoration', price: 125, from: false, url: `${baseUrl}/pricing/`, description: 'Restores clouded or yellowed headlights.' },
  { name: 'Paint Correction', price: 599, from: true, url: `${baseUrl}/services/paint-correction/`, description: '1-step and 2-step swirl and scratch removal.' },
  { name: 'Ceramic Coating', price: 850, from: true, url: `${baseUrl}/services/ceramic-coating/`, description: 'Multi-year ceramic paint protection, prep included.' },
];

/** OfferCatalog node built from the real price list. */
export const generateServiceOfferCatalog = () => ({
  '@type': 'OfferCatalog',
  name: 'Mobile Auto Detailing Services',
  itemListElement: serviceCatalog.map((s) => ({
    '@type': 'Offer',
    priceCurrency: 'USD',
    ...(s.from
      ? { priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: s.price } }
      : { price: s.price }),
    url: s.url,
    itemOffered: {
      '@type': 'Service',
      name: s.name,
      description: s.description,
      provider: { '@id': `${baseUrl}/#business` },
    },
  })),
});
