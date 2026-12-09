export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  metaDescription?: string; // SEO-optimized meta description
  content?: string;
  author: string;
  authorJobTitle?: string;
  datePublished: string;
  dateModified?: string;
  category: 'tips' | 'guides' | 'news' | 'maintenance' | 'reviews';
  tags: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  readTime?: number; // minutes
  wordCount?: number;
}

const baseUrl = 'https://mikahsmobiledetailingsc.com';
const defaultImage = `${baseUrl}/exterior1.jpg`;

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-002',
    title: 'How Often Should You Detail Your Car in South Carolina?',
    slug: 'how-often-detail-car-south-carolina',
    excerpt: 'Learn the optimal frequency for detailing your vehicle to maintain its appearance and value in South Carolina\'s climate',
    metaDescription: 'Best car detailing schedule for South Carolina climate. Expert guide on how often to detail your car near me for maximum protection. Professional mobile detailing Columbia SC maintains vehicle value year-round.',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-01-15',
    dateModified: '2025-10-26',
    category: 'maintenance',
    tags: ['maintenance', 'detailing frequency', 'car care', 'Columbia SC'],
    image: defaultImage,
    imageAlt: 'Professional car detailing maintenance schedule',
    featured: true,
    readTime: 8,
    wordCount: 2400
  },
  {
    id: 'blog-003',
    title: 'Ceramic Coating vs. Wax: Which is Better for South Carolina?',
    slug: 'ceramic-coating-vs-wax-south-carolina',
    excerpt: 'Compare the benefits and drawbacks of ceramic coating versus traditional wax for South Carolina\'s hot and humid climate',
    metaDescription: 'Best ceramic coating near me Columbia SC vs traditional wax. Professional auto ceramic coating lasts 2-5 years with superior protection. Find top-rated ceramic coating services near me. Free quote!',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-01-20',
    dateModified: '2025-10-26',
    category: 'guides',
    tags: ['ceramic coating', 'wax', 'paint protection', 'Columbia SC'],
    image: `${baseUrl}/exterior2.jpg`,
    imageAlt: 'Ceramic coating vs wax comparison on vehicle',
    featured: true,
    readTime: 9,
    wordCount: 2200
  },
  {
    id: 'blog-004',
    title: 'Interior Car Detailing: The Complete Guide',
    slug: 'interior-car-detailing-complete-guide',
    excerpt: 'Complete guide to interior detailing including upholstery cleaning, leather conditioning, and odor removal',
    metaDescription: 'Best interior car detailing near me Columbia SC. Professional interior detailing services including upholstery cleaning, leather conditioning, and odor removal. Mobile interior detailing from $200!',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-02-01',
    dateModified: '2025-10-26',
    category: 'guides',
    tags: ['interior detailing', 'upholstery', 'cleaning', 'Columbia SC'],
    image: `${baseUrl}/interior1.jpg`,
    imageAlt: 'Professional interior car detailing service',
    readTime: 8,
    wordCount: 2100
  },
  {
    id: 'blog-005',
    title: 'Preparing Your Car for Summer in South Carolina',
    slug: 'prepare-car-summer-south-carolina',
    excerpt: 'Essential summer car care tips for South Carolina\'s intense heat and humidity',
    metaDescription: 'Prepare your car for South Carolina summer heat. Expert guide to best car detailing for summer protection. Professional mobile detailing near me keeps your vehicle cool and protected.',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-04-15',
    dateModified: '2025-10-26',
    category: 'maintenance',
    tags: ['summer care', 'South Carolina', 'heat protection', 'seasonal detailing'],
    image: `${baseUrl}/exterior3.jpg`,
    imageAlt: 'Summer car care preparation in South Carolina',
    featured: true,
    readTime: 7,
    wordCount: 1950
  },
  {
    id: 'blog-007',
    title: 'Paint Correction: Before and After Guide',
    slug: 'paint-correction-before-after-guide',
    excerpt: 'Learn about paint correction, its benefits, and see dramatic before and after results',
    metaDescription: 'Professional paint correction near me Columbia SC. See dramatic before/after results. Best auto paint correction removes swirls and scratches. Mobile paint correction available!',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-02-18',
    dateModified: '2025-10-26',
    category: 'guides',
    tags: ['paint correction', 'restoration', 'before and after', 'Columbia SC'],
    image: `${baseUrl}/exterior5.jpg`,
    imageAlt: 'Paint correction process showing before and after',
    readTime: 9,
    wordCount: 2350
  },
  {
    id: 'blog-008',
    title: 'Mobile vs Shop Detailing: Comparison',
    slug: 'mobile-vs-shop-detailing-comparison',
    excerpt: 'Compare mobile detailing vs traditional shop detailing to find the best option for your needs',
    metaDescription: 'Mobile detailing vs shop detailing comparison. Why best mobile car detailing near me offers superior convenience. Professional mobile auto detailing Columbia SC comes to you!',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-02-25',
    dateModified: '2025-10-26',
    category: 'guides',
    tags: ['mobile detailing', 'comparison', 'convenience', 'Columbia SC'],
    image: `${baseUrl}/exterior6.jpg`,
    imageAlt: 'Mobile detailing vs shop detailing comparison',
    readTime: 7,
    wordCount: 1850
  },
  {
    id: 'blog-009',
    title: 'Car Detailing Near Me: What It Should Cost (Columbia SC)',
    slug: 'car-detailing-prices-value-breakdown',
    excerpt: 'What car detailing should cost near Columbia SC, what you get at each level, and how to spot real value. Mobile service from $125 - we come to you.',
    metaDescription: 'Car detailing near me in Columbia SC: from $125, we come to you. 5.0-star rated, IDA certified. Call (803) 667-8731 or book online in minutes.',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-03-15',
    dateModified: '2026-08-14',
    category: 'tips',
    tags: ['pricing', 'value', 'detailing costs', 'Columbia SC'],
    image: defaultImage,
    imageAlt: 'Car detailing price breakdown and value guide',
    readTime: 6,
    wordCount: 1650
  },
  {
    id: 'blog-010',
    title: 'What to Expect from Professional Auto Detailing',
    slug: 'what-expect-professional-auto-detailing',
    excerpt: 'Complete guide to what happens during a professional auto detailing service',
    metaDescription: 'What to expect from professional auto detailing near me. Complete guide to best car detailing services. Mobile detailing process explained by IDA-certified experts.',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-03-20',
    category: 'guides',
    tags: ['professional detailing', 'what to expect', 'process', 'Columbia SC'],
    image: `${baseUrl}/interior1.jpg`,
    imageAlt: 'Professional auto detailing process explained',
    readTime: 8,
    wordCount: 2050
  },
  {
    id: 'blog-011',
    title: 'How to Maintain Your Car Between Details',
    slug: 'maintain-car-between-details',
    excerpt: 'Tips and tricks to keep your car looking great between professional detailing sessions',
    metaDescription: 'Maintain your car between professional detailing. Best DIY car care tips from top mobile detailing experts. Keep your vehicle looking great between detail appointments.',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-04-01',
    category: 'maintenance',
    tags: ['car maintenance', 'DIY tips', 'between details', 'Columbia SC'],
    image: `${baseUrl}/exterior2.jpg`,
    imageAlt: 'Car maintenance tips between detailing sessions',
    readTime: 7,
    wordCount: 1900
  },
  {
    id: 'blog-012',
    title: 'Signs Your Car Needs Detailing',
    slug: 'signs-your-car-needs-detailing',
    excerpt: 'Learn to recognize the warning signs that your vehicle needs professional detailing',
    metaDescription: 'Signs your car needs professional detailing now. Best car detailing near me Columbia SC fixes paint damage, interior stains, and odors. Mobile detailing available today!',
    author: 'Mikah',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-04-10',
    category: 'tips',
    tags: ['car care', 'detailing signs', 'maintenance', 'Columbia SC'],
    image: `${baseUrl}/exterior3.jpg`,
    imageAlt: 'Warning signs your car needs professional detailing',
    readTime: 6,
    wordCount: 1700
  },
  // New Ceramic Coating Blog Posts
  {
    id: 'blog-014',
    title: 'Auto Ceramic Coating vs Paint Protection Film: Which is Better?',
    slug: '02-ceramic-coating-vs-ppf',
    excerpt: 'Compare ceramic coating and paint protection film to determine which option provides the best protection for your vehicle in South Carolina.',
    metaDescription: 'Ceramic coating vs PPF: which is best for your car? Professional ceramic coating near me offers superior value. Best auto ceramic coating Columbia SC from $850. Compare options!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-11-08',
    category: 'guides',
    tags: ['ceramic coating', 'paint protection film', 'auto ceramic coating', 'car protection'],
    image: `${baseUrl}/exterior4.jpg`,
    imageAlt: 'Comparison of ceramic coating vs PPF protection',
    readTime: 9,
    wordCount: 1750
  },
  {
    id: 'blog-015',
    title: 'How Long Does Ceramic Coating Last in South Carolina?',
    slug: '03-ceramic-coating-longevity-south-carolina',
    excerpt: 'Learn about ceramic coating longevity in South Carolina\'s climate and what factors affect how long your coating will last.',
    metaDescription: 'How long does ceramic coating last in SC climate? Best car ceramic coating lasts 2-5 years. Professional ceramic coating near me Columbia SC with lifetime support!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-11-15',
    category: 'guides',
    tags: ['ceramic coating', 'car ceramic coating', 'vehicle ceramic coating', 'automotive ceramic coating'],
    image: `${baseUrl}/exterior5.jpg`,
    imageAlt: 'Long-lasting ceramic coating protection in South Carolina',
    readTime: 9,
    wordCount: 1700
  },
  {
    id: 'blog-016',
    title: 'Professional Ceramic Coating: What to Expect',
    slug: '04-professional-ceramic-coating-what-to-expect',
    excerpt: 'Complete walkthrough of the professional ceramic coating process from consultation to delivery, including each step and timeframe.',
    metaDescription: 'Professional ceramic coating process explained. Best ceramic coating near me Columbia SC uses premium products. Complete step-by-step guide to auto ceramic coating installation.',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-11-22',
    category: 'guides',
    tags: ['professional ceramic coating', 'ceramic coating service', 'ceramic paint coating'],
    image: `${baseUrl}/exterior6.jpg`,
    imageAlt: 'Professional ceramic coating application process',
    featured: true,
    readTime: 10,
    wordCount: 1850
  },
  {
    id: 'blog-017',
    title: 'Is Ceramic Coating Worth It? Cost vs Benefits Analysis',
    slug: '05-ceramic-coating-cost-benefit-analysis',
    excerpt: 'Detailed financial analysis of ceramic coating with real ROI calculations and 5-year cost comparisons for different vehicle types.',
    metaDescription: 'Is ceramic coating worth it? Complete cost analysis of best ceramic coating near me. Professional auto ceramic coating ROI explained. Mobile ceramic coating from $850!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-11-29',
    category: 'guides',
    tags: ['ceramic paint coating', 'automotive ceramic coating', 'auto ceramic coating', 'cost analysis'],
    image: `${baseUrl}/exterior2.jpg`,
    imageAlt: 'Ceramic coating cost benefit analysis',
    readTime: 10,
    wordCount: 1900
  },
  {
    id: 'blog-018',
    title: 'Ceramic Coating Maintenance: Complete Care Guide',
    slug: '06-ceramic-coating-maintenance-guide',
    excerpt: 'Step-by-step maintenance instructions, product recommendations, common mistakes to avoid, and seasonal care tips for ceramic coated vehicles.',
    metaDescription: 'Ceramic coating maintenance guide. How to care for car ceramic coating. Best practices from top ceramic coating experts Columbia SC. Protect your investment!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-12-06',
    category: 'maintenance',
    tags: ['ceramic detailing', 'car detailing ceramic coating', 'ceramic coating maintenance'],
    image: `${baseUrl}/exterior1.jpg`,
    imageAlt: 'Maintaining ceramic coated vehicle',
    readTime: 9,
    wordCount: 1800
  },
  // New Mobile Detailing Blog Posts
  {
    id: 'blog-024',
    title: 'How Often Should You Detail Your Car in South Carolina?',
    slug: '06-how-often-should-you-detail-your-car',
    excerpt: 'Learn the optimal car detailing frequency for South Carolina\'s climate to maintain your vehicle\'s appearance and protect its value.',
    metaDescription: 'How often should you detail your car in SC? Best car detailing schedule for South Carolina climate. Professional mobile detailing near me maintains vehicle value!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2024-12-15',
    category: 'maintenance',
    tags: ['car detailing services', 'automotive detailing', 'car detailing frequency'],
    image: `${baseUrl}/exterior3.jpg`,
    imageAlt: 'Car detailing maintenance schedule',
    readTime: 9,
    wordCount: 1800
  },
  // New Car Wash & Detailing Blog Posts
  {
    id: 'blog-025',
    title: 'Car Wash vs Auto Detailing Columbia SC: What\'s the Difference?',
    slug: 'car-wash-vs-detailing-columbia-sc',
    excerpt: 'Understand the key differences between car wash and professional auto detailing in Columbia SC. Learn which service is right for your vehicle\'s needs.',
    metaDescription: 'Car wash vs detailing Columbia SC explained. Best professional auto detailing offers superior results. Mobile car detailing near me vs automated car wash comparison!',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2025-01-15',
    category: 'guides',
    tags: ['car wash columbia sc', 'auto detailing columbia sc', 'car wash vs detailing', 'mobile detailing columbia sc', 'professional car detailing'],
    image: `${baseUrl}/exterior1.jpg`,
    imageAlt: 'Car wash vs professional auto detailing comparison Columbia SC',
    featured: true,
    readTime: 12,
    wordCount: 2400
  },
  // New "Near Me" Search Query Blog Posts
  // New conversational "near me" search query blog posts
  // New blogs with full schema markup (added January 2025)
  {
    id: 'blog-048',
    title: 'Auto Detailing: Complete Industry Guide and Professional Standards',
    slug: 'auto-detailing-complete-industry-guide',
    excerpt: 'Comprehensive guide to auto detailing covering industry standards, techniques, products, and market trends. Learn from Columbia SC\'s leading detailing experts.',
    metaDescription: 'Complete auto detailing industry guide. Professional standards, techniques, and products used by top detailers in Columbia SC. Expert insights from Mikah\'s Auto Detailing.',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2025-10-29',
    dateModified: '2025-10-29',
    category: 'guides',
    tags: ['auto detailing', 'professional detailing', 'detailing standards', 'industry guide', 'detailing products', 'Columbia SC'],
    image: `${baseUrl}/mclarens-og.jpg`,
    imageAlt: 'Professional auto detailing standards and techniques demonstration',
    featured: true,
    readTime: 15,
    wordCount: 3500
  },
  {
    id: 'blog-049',
    title: 'Toyota Auto Detailing Service Prices in Columbia & Lexington SC (2026 Guide)',
    slug: 'toyota-auto-detailing-service-prices',
    excerpt: 'Complete guide to Toyota auto detailing service prices in Columbia and Lexington SC. Model-specific pricing for Camry, RAV4, Tacoma, 4Runner, and Tundra.',
    metaDescription: 'Toyota detailing prices in Columbia & Lexington SC. Camry, RAV4, Tacoma, 4Runner & Tundra pricing guide. Mobile detailing from $225. Call (803) 667-8731.',
    author: 'Mikah Albertson',
    authorJobTitle: 'Professional Auto Detailer',
    datePublished: '2026-03-20',
    dateModified: '2026-03-20',
    category: 'guides',
    tags: ['toyota detailing', 'auto detailing prices', 'car detailing columbia sc', 'mobile detailing lexington sc', 'toyota camry detailing', 'toyota tacoma detailing'],
    image: `${baseUrl}/exterior3.jpg`,
    imageAlt: 'Professional Toyota auto detailing service in Columbia SC',
    featured: true,
    readTime: 8,
    wordCount: 1200
  },
];

export const getBlogPostBySlug = (slug: string): BlogPost | undefined => {
  return blogPosts.find(post => post.slug === slug);
};

export const getFeaturedPosts = (): BlogPost[] => {
  return blogPosts.filter(post => post.featured);
};

export const getPostsByCategory = (category: BlogPost['category']): BlogPost[] => {
  return blogPosts.filter(post => post.category === category);
};

export const getPostsByTag = (tag: string): BlogPost[] => {
  return blogPosts.filter(post => post.tags.includes(tag));
};

export const getRecentPosts = (limit: number = 5): BlogPost[] => {
  return [...blogPosts]
    .sort((a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime())
    .slice(0, limit);
};
