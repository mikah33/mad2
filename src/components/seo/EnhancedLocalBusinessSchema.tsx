/**
 * Enhanced LocalBusiness Schema with comprehensive business details
 * Includes: certifications, skills, awards, reviews, payment methods, hours, keywords, etc.
 */

import { generateServiceOfferCatalog } from '../../data/pricing';

const baseUrl = 'https://mikahsmobiledetailingsc.com';

export interface EnhancedLocalBusinessSchemaOptions {
  includeReviews?: boolean;
  includeAwards?: boolean;
  includePaymentMethods?: boolean;
  includeServices?: boolean;
  includeKeywords?: boolean;
}

/**
 * Generate the primary AutoDetailing LocalBusiness schema
 * This is the main schema for Google Business Profile and rich results
 */
export const generateAutoDetailingSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoDetailing',
    name: "Mikah's Mobile Auto Detailing",
    image: `${baseUrl}/logo.png`,
    url: baseUrl,
    telephone: '+1-803-667-8731',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lexington',
      addressRegion: 'SC',
      postalCode: '29072',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.0007,
      longitude: -81.0348
    },
    areaServed: [
      { '@type': 'City', name: 'Columbia, SC' },
      { '@type': 'City', name: 'Lexington, SC' },
      { '@type': 'City', name: 'Irmo, SC' },
      { '@type': 'City', name: 'West Columbia, SC' },
      { '@type': 'City', name: 'Cayce, SC' }
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '17:00'
      }
    ]
  };
};

/**
 * Generate ultra-comprehensive LocalBusiness schema with ALL business details
 */
export const generateEnhancedLocalBusinessSchema = (
  options: EnhancedLocalBusinessSchemaOptions = {}
) => {
  const {
    includeReviews = true,
    includeAwards = true,
    includePaymentMethods = true,
    includeServices = true,
    includeKeywords = true
  } = options;

  // PRIMARY FOCUS: Mobile detailing keywords targeting high-volume searches
  const mobileDetailingKeywords = [
    'mobile auto detailing lexington sc',     // Primary target keyword
    'car detailing lexington sc',             // Secondary target keyword
    'detailing car near me',                  // 500k searches
    'automotive detail near me',              // 500k searches
    'car interior detailing',                 // 50k searches
    'mobile auto detailing',
    'mobile car detailing',
    'mobile detailing near me',
    'mobile detailer near me',
    'mobile automotive detailing',
    'mobile car wash and detail',
    'car detailing near me',
    'auto detailing near me',
    'automotive detailing near me',
    'vehicle detailing near me',
    'mobile car detailing services',
    'interior car detailing services',
    'exterior car detailing services',
    'full service mobile detailing',
    'mobile detailing pricing',
    'auto detailing lexington sc'
  ];

  // SECONDARY: Ceramic coating and paint correction (not primary focus)
  const secondaryServices = [
    'ceramic coating lexington sc',        // Target keyword
    'ceramic coating near me',
    'paint correction lexington sc',
    'paint correction near me',
    'ceramic coating and paint correction'
  ];

  const allKeywords = [...mobileDetailingKeywords, ...secondaryServices];

  const schema: any = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'AutomotiveBusiness'],
    '@id': `${baseUrl}/#business`,

    // Basic Information
    name: "Mikah's Mobile Auto Detailing",
    legalName: "Mikah's Auto Detailing and Services LLC",
    alternateName: "Mikah's Mobile Detailing",

    // Branding - Mobile Detailing Focus
    slogan: "Premium Mobile Auto Detailing - We Come to You!",
    description: 'Top-rated mobile auto detailing services in Columbia SC and surrounding areas. Specializing in mobile car detailing, interior detailing, exterior detailing, full-service automotive detailing packages. IDA certified mobile detailer serving Columbia, Lexington, Irmo, and Cayce. We bring professional car care directly to your location.',

    // Contact Information
    url: baseUrl,
    telephone: '+1-803-667-8731',
    email: 'mikahsautodetailing@gmail.com',

    // Physical Address
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lexington',
      addressRegion: 'SC',
      postalCode: '29072',
      addressCountry: 'US'
    },

    // Geographic Coordinates
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 34.0007,
      longitude: -81.0348
    },

    // Service Area - Mobile Detailing Coverage for "detailing near me" searches
    areaServed: [
      {
        '@type': 'City',
        name: 'Columbia, SC',
        '@id': 'https://www.wikidata.org/wiki/Q49231',
        sameAs: 'https://en.wikipedia.org/wiki/Columbia,_South_Carolina',
        description: 'Mobile car detailing Columbia SC - we come to you'
      },
      {
        '@type': 'City',
        name: 'Lexington, SC',
        '@id': 'https://www.wikidata.org/wiki/Q2004821',
        sameAs: 'https://en.wikipedia.org/wiki/Lexington,_South_Carolina',
        description: 'Mobile auto detailing Lexington SC - professional service'
      },
      {
        '@type': 'City',
        name: 'Irmo, SC',
        '@id': 'https://www.wikidata.org/wiki/Q2004858',
        sameAs: 'https://en.wikipedia.org/wiki/Irmo,_South_Carolina',
        description: 'Mobile detailing Irmo SC - convenient at-home service'
      },
      {
        '@type': 'City',
        name: 'West Columbia, SC',
        description: 'Mobile car detailing West Columbia SC - premium mobile service'
      },
      {
        '@type': 'City',
        name: 'Cayce, SC',
        '@id': 'https://www.wikidata.org/wiki/Q2004694',
        sameAs: 'https://en.wikipedia.org/wiki/Cayce,_South_Carolina',
        description: 'Mobile car detailing Cayce SC - premium mobile service'
      }
    ],

    // ServiceArea Schema for 'detailing near me' optimization
    serviceArea: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 34.0007,
        longitude: -81.0348
      },
      geoRadius: '25000', // 25km radius from Columbia SC
      description: 'Mobile auto detailing service area covering Columbia, Lexington, Irmo, West Columbia, Cayce and surrounding areas'
    },

    // Business Hours (Mon-Fri 8-6, Sat 9-5)
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00'
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '09:00',
        closes: '17:00'
      }
    ],

    // Founder
    founder: {
      '@type': 'Person',
      name: 'Mikah Albertson',
      jobTitle: 'Owner & Master Detailer',
      email: 'mikahsautodetailing@gmail.com'
    },

    // Logo & Images
    logo: {
      '@type': 'ImageObject',
      url: `${baseUrl}/logo.jpg`,
      width: 480,
      height: 480,
      caption: "Mikah's Auto Detailing Logo"
    },

    image: [
      `${baseUrl}/logo.jpg`,
      `${baseUrl}/exterior1.jpg`,
      `${baseUrl}/exterior2.jpg`,
      `${baseUrl}/mclarens.jpg`,
      `${baseUrl}/interior1.jpg`
    ],

    // Price Range
    priceRange: '$$',

    // Certifications
    hasCertification: [
      {
        '@type': 'Certification',
        name: 'IDA Certified Detailer',
        issuedBy: {
          '@type': 'Organization',
          name: 'International Detailing Association'
        },
        description: 'Certified professional auto detailer with advanced training in paint correction, ceramic coatings, and interior restoration'
      },
      {
        '@type': 'Certification',
        name: 'Ceramic Pro Certified Installer',
        description: 'Authorized installer of professional-grade ceramic coating systems'
      }
    ],

    // Professional Skills - Mobile Detailing Expertise
    knowsAbout: [
      'Mobile Auto Detailing',
      'Mobile Car Detailing Services',
      'On-Site Vehicle Detailing',
      'Interior Car Detailing',
      'Exterior Auto Detailing',
      'Full Service Mobile Detailing',
      'Mobile Detailing Packages',
      'Automotive Detail Services',
      'Professional Car Cleaning',
      'Mobile Car Wash and Detail',
      'Interior Deep Cleaning',
      'Upholstery Cleaning and Protection',
      'Leather Conditioning',
      'Dashboard and Console Cleaning',
      'Carpet and Floor Mat Cleaning',
      'Odor Elimination',
      'Pet Hair Removal',
      'Stain Removal and Treatment',
      'Exterior Paint Cleaning',
      'Wax and Sealant Application',
      'Tire and Wheel Cleaning',
      'Clay Bar Treatment',
      'Engine Bay Cleaning',
      'Headlight Restoration',
      'Ceramic Coating Application',
      'Paint Correction',
      'Swirl Mark Removal',
      'Scratch Removal'
    ],

    // Social Media & Web Presence
    sameAs: [
      'https://www.facebook.com/mikahsautodetailing',
      'https://www.instagram.com/mikahsautodetail_/',
      'https://www.google.com/maps/place/Mikah+s+Auto+Detailing',
      'https://www.yelp.com/biz/mikahs-auto-detailing-columbia'
    ],

    // Contact Point
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '(803) 667-8731',
      contactType: 'Customer Service',
      email: 'mikahsautodetailing@gmail.com',
      areaServed: 'US-SC',
      availableLanguage: 'English',
      contactOption: ['HearingImpairedSupported'],
      hoursAvailable: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '17:00'
      }
    }
  };

  // No aggregateRating/review here: self-serving ratings on our own
  // LocalBusiness are ignored by Google and caused 'multiple aggregate ratings' errors.

  // Add Award
  if (includeAwards) {
    schema.award = [
      {
        '@type': 'Award',
        name: 'Best Detailer in Columbia SC on Yelp',
        url: 'https://biz.yelp.com/biz_info/OB2NZTtXBrkYWffG8nmxig',
        issuedBy: {
          '@type': 'Organization',
          name: 'Yelp'
        },
        dateAwarded: '2024'
      }
    ];
  }

  // Add Accepted Payment Methods
  if (includePaymentMethods) {
    schema.paymentAccepted = [
      'Cash',
      'Check',
      'Credit Card',
      'Debit Card',
      'PayPal',
      'Zelle',
      'Cash App',
      'Visa',
      'Mastercard',
      'American Express',
      'Discover'
    ];

    schema.currenciesAccepted = 'USD';
  }

  // Real price list (src/data/pricing.ts). No Product nodes: we sell services.
  if (includeServices) {
    schema.hasOfferCatalog = generateServiceOfferCatalog();
  }

  // Add SEO Keywords
  if (includeKeywords) {
    schema.keywords = allKeywords.join(', ');
  }

  // Additional Business Properties (only if not already set by options above)
  if (!schema.priceRange) {
    schema.priceRange = '$$';
  }

  // Business Features
  schema.amenityFeature = [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Mobile Service',
      value: true
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Same-Day Service Available',
      value: true
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Eco-Friendly Products',
      value: true
    }
  ];

  schema.makesOffer = [
    {
      '@type': 'Offer',
      name: 'Free Quotes',
      description: 'Get a free, no-obligation quote for your vehicle detailing needs'
    }
  ];

  return schema;
};

export default {
  generateEnhancedLocalBusinessSchema,
  generateAutoDetailingSchema
};
