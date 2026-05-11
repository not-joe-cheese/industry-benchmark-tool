export type SellerNoteType = 'ideal' | 'special_ad_category' | 'content_limited' | 'prohibited' | 'info' | 'high_risk' | 'seasonality';

export interface AdExample {
  denied: string;
  deniedReason: string;
  approved: string;
}

// Social Ad Preview Examples - mockup of what ads look like on each platform
export type AdPlatform = 'facebook' | 'instagram' | 'linkedin';

export interface SocialAdExample {
  businessName: string;
  adCopy: string;
  bulletPoints?: string[];
  headline: string;
  cta: string;
  linkDescription?: string;
  imageUrl?: string;
  // Platform-specific images (if not provided, imageUrl is used)
  facebookImageUrl?: string;  // 1080x1350 (4:5) or 1080x1080 (1:1)
  instagramImageUrl?: string; // 1080x1350 (4:5) or 1080x1080 (1:1)
  linkedinImageUrl?: string;  // 1200x627 (1.91:1) or 1080x1080 (1:1)
  // Which platforms this ad is suitable for
  platforms?: AdPlatform[];
}

export interface SellerNote {
  type: SellerNoteType;
  title: string;
  description: string;
  tips?: string[];
  adExamples?: AdExample[];
  targetingRestrictions?: string[];
  whatWeCanDo?: string[];
  whyItWorks?: string; // Methodology: why this vertical resonates on social
  creativeTips?: string[]; // Specific creative recommendations for this industry
  bestPerforming?: string[]; // What content types perform best
}

export interface Subcategory {
  l2: string;
  accounts: number;
  ctr: number | null;
  impressions?: number;
  reach?: number;
  clicks?: number;
  cpm?: number;
  cpc?: number;
  tier: 1 | 2 | 3;
  sellerNotes?: SellerNote[];
}

export interface Category {
  l1: string;
  l1_accounts: number | null;
  l1_ctr: number | null;
  l1_impressions: number | null;
  l1_clicks: number | null;
  l1_cpm: number | null;
  l1_cpc: number | null;
  subcategories: Subcategory[];
  note?: string; // For placeholder categories
  sellerNotes?: SellerNote[];
}

export interface BenchmarkData {
  fleetAverage: {
    ctr: number;
    accounts: number;
    label: string;
  };
  metaIndustryBenchmark: {
    ctr_low: number;
    ctr_high: number;
    label: string;
  };
  categories: Category[];
  lastUpdated: string;
}

export const benchmarkData: BenchmarkData = {
  fleetAverage: {
    ctr: 0.024,
    accounts: 1100,
    label: "All TSA Accounts"
  },
  metaIndustryBenchmark: {
    ctr_low: 0.01,
    ctr_high: 0.015,
    label: "Meta Industry Average (Service Businesses)"
  },
  lastUpdated: "April 2026",
  categories: [
    {
      l1: "Contractors & Construction",
      l1_accounts: 429,
      l1_ctr: 0.023,
      l1_impressions: 18500000,
      l1_clicks: 425500,
      l1_cpm: 4.10,
      l1_cpc: 0.79,
      subcategories: [
        {
          l2: "General Contractors / Home Improvement",
          accounts: 228,
          ctr: 0.024,
          impressions: 9800000,
          reach: 7600000,
          clicks: 235200,
          cpm: 4.05,
          cpc: 0.76,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'General contractors and home improvement businesses are the largest and highest-performing category in Social Ads. Renovations and remodels are inherently visual and aspirational.',
              whyItWorks: 'Home improvement is aspirational content that homeowners love to engage with on social media. People scroll through kitchen remodels, bathroom renovations, and deck builds dreaming about their own homes. This creates natural engagement and positions your client as the one who can make those dreams happen.',
              creativeTips: [
                'Before/after project photos are the #1 performing content type - the more dramatic the transformation, the better',
                'Project progression posts (demo day, framing, finished) tell a story and build anticipation',
                'Show the team at work - homeowners want to see who will be in their home',
                'Highlight specialty work: custom carpentry, outdoor living spaces, whole-home remodels',
                'Customer testimonial videos showing the finished space drive trust and conversions'
              ],
              bestPerforming: [
                'Before/after project transformations',
                'Project progression photo series',
                'Finished project showcase photos',
                'Customer testimonial videos',
                'Team at work on job sites'
              ]
            }
          ]
        },
        {
          l2: "Plumbing",
          accounts: 47,
          ctr: 0.021,
          impressions: 1240000,
          reach: 980000,
          clicks: 26040,
          cpm: 4.20,
          cpc: 0.83,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Plumbers are one of the top-performing categories for Social Ads. Home services and trades perform exceptionally well with no special restrictions.',
              whyItWorks: 'Plumbing is an essential, urgent service that homeowners actively think about. Social Ads build top-of-mind awareness so when a pipe bursts or a water heater fails, your client is the first call. The visual nature of plumbing problems (leaks, clogs, old fixtures) creates natural before/after storytelling opportunities.',
              creativeTips: [
                'Before/after photos of repairs, bathroom remodels, and new fixture installations drive high engagement',
                'Show the team in branded uniforms to build trust and recognition',
                'Use "emergency service" messaging during seasonal peaks (winter pipe freezes, spring rains)',
                'Video walkthroughs of common problems (how to spot a leak, when to call a plumber) position the client as an expert'
              ],
              bestPerforming: [
                'Before/after transformation photos',
                'Team photos in branded trucks/uniforms',
                'Educational tips (seasonal maintenance)',
                'Customer testimonial videos'
              ]
            }
          ]
        },
        {
          l2: "HVAC",
          accounts: 45,
          ctr: 0.020,
          impressions: 1180000,
          reach: 920000,
          clicks: 23600,
          cpm: 4.35,
          cpc: 0.87,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'HVAC companies are a top performer for Social Ads. Seasonal campaigns (summer AC, winter heating) perform particularly well with no special restrictions.',
              whyItWorks: 'HVAC has natural seasonal urgency that aligns perfectly with social advertising. When temperatures spike or plummet, homeowners are already thinking about their comfort. Social Ads keep your client top-of-mind before the emergency hits, and the visual nature of new equipment installations creates compelling content.',
              creativeTips: [
                'Run seasonal campaigns 2-3 weeks BEFORE peak seasons (late spring for AC, early fall for heating)',
                'Before/after photos of old vs. new units, or dusty vs. clean ductwork',
                'Show technicians in action - trustworthy, uniformed professionals in homes',
                'Maintenance reminder content ("When did you last change your filter?") drives engagement',
                'Energy savings messaging resonates with cost-conscious homeowners'
              ],
  bestPerforming: [
  'Seasonal urgency messaging ("Beat the heat")',
  'Before/after equipment photos',
  'Team/technician spotlight photos',
  'Energy efficiency tips and savings content',
  'Maintenance reminder posts'
  ]
  },
  {
    type: 'seasonality',
    title: 'Highly Seasonal Industry',
    description: 'HVAC performance varies significantly by season. Expect higher engagement and CTR during peak heating (Nov-Feb) and cooling (May-Aug) seasons. Spring and fall may see lower performance as demand decreases. Set expectations with clients accordingly and plan campaigns around seasonal peaks.'
  }
  ]
        },
        {
          l2: "Landscaping / Lawn Care",
          accounts: 38,
          ctr: 0.019,
          impressions: 980000,
          reach: 780000,
          clicks: 18620,
          cpm: 3.90,
          cpc: 0.81,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Landscaping and lawn care businesses perform well on social with highly visual outdoor transformation content. Curb appeal sells.',
              whyItWorks: 'Landscaping content is naturally beautiful and aspirational. Homeowners see a stunning backyard or perfectly manicured lawn and immediately think about their own property. The seasonal nature of lawn care creates natural campaign cycles, and the visual transformations stop the scroll.',
              creativeTips: [
                'Before/after curb appeal transformations are the top performers',
                'Drone footage of completed landscape projects creates a "wow" factor',
                'Seasonal content: spring cleanups, fall leaf removal, holiday lighting',
                'Show the crew with equipment - professional appearance builds trust',
                'Time-lapse videos of lawn striping or garden installations are highly engaging'
              ],
  bestPerforming: [
  'Before/after curb appeal photos',
  'Drone/aerial shots of completed projects',
  'Seasonal service reminders',
  'Time-lapse transformation videos',
  'Lush lawn and garden showcase photos'
  ]
  },
  {
    type: 'seasonality',
    title: 'Highly Seasonal Industry',
    description: 'Landscaping is heavily seasonal in most markets. Peak performance occurs spring through fall (Mar-Oct) with significantly reduced engagement in winter months. In warmer climates (FL, TX, AZ), seasonality is less pronounced. Discuss market-specific timing with clients and set realistic winter expectations in northern regions.'
  }
  ]
        },
        {
          l2: "Electricians",
          accounts: 22,
          ctr: 0.022,
          impressions: 560000,
          reach: 440000,
          clicks: 12320,
          cpm: 4.15,
          cpc: 0.79,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Electricians perform above the Meta benchmark with strong engagement on safety messaging and modern electrical upgrades like EV chargers and smart home systems.',
              whyItWorks: 'Electrical work touches every homeowner eventually - from panel upgrades to outlet repairs. The safety angle creates urgency (outdated wiring, flickering lights), while modern upgrades (EV chargers, landscape lighting, smart home) tap into aspirational content that homeowners engage with.',
              creativeTips: [
                'Safety messaging resonates: "When did you last have your panel inspected?"',
                'Before/after of lighting installations (recessed lights, landscape lighting) shows dramatic impact',
                'Show technicians in branded uniforms - trust is critical for someone entering your home',
                'Highlight modern services: EV charging stations, whole-home generators, smart home wiring',
                'Educational content about electrical safety signs drives engagement and positions as expert'
              ],
              bestPerforming: [
                'Before/after lighting transformations',
                'Safety tip and warning content',
                'Modern upgrade showcases (EV chargers, generators)',
                'Technician/team photos in uniform',
                'Customer testimonials about reliability'
              ]
            }
          ]
        },
        {
          l2: "Roofing",
          accounts: 18,
          ctr: 0.018,
          impressions: 450000,
          reach: 360000,
          clicks: 8100,
          cpm: 4.50,
          cpc: 0.92,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Roofing companies perform well on social with dramatic transformation content and storm-season urgency. High-ticket service with strong ROI potential.',
              whyItWorks: 'Roofing is a high-consideration, high-ticket purchase. Social Ads build awareness and trust over time so when a homeowner needs a roof (storm damage, aging shingles, new construction), your client is already familiar. Drone footage of completed roofs creates compelling content.',
              creativeTips: [
                'Drone footage of completed roofs creates stunning before/after content',
                'Storm damage messaging during/after weather events drives immediate inquiries',
                'Show the crew on the job - roofing is physical work that impresses homeowners',
                'Financing messaging can help overcome the high-ticket objection',
                'Free inspection offers perform well as low-barrier lead generators'
              ],
              bestPerforming: [
                'Drone before/after footage',
                'Storm damage and urgency content',
                'Crew at work on rooftops',
                'Completed project showcase photos',
                'Free inspection offer ads'
              ]
            },
            {
              type: 'seasonality',
              title: 'Weather-Dependent Industry',
              description: 'Roofing performance spikes after major storms (hail, hurricanes, heavy winds) and during peak construction seasons (spring-fall). Winter months see reduced activity in cold climates due to installation limitations. Storm season timing varies by region - be ready to ramp up campaigns when severe weather hits.'
            }
          ]
        },
        {
          l2: "Cleaning Services",
          accounts: 15,
          ctr: 0.026,
          impressions: 380000,
          reach: 300000,
          clicks: 9880,
          cpm: 3.75,
          cpc: 0.72,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Cleaning services perform above average with strong visual transformation content. This is one of the best verticals for before/after storytelling.',
              whyItWorks: 'Cleaning is inherently visual and emotionally satisfying. The transformation from dirty to sparkling clean is exactly the kind of content that stops the scroll on Facebook and Instagram. Busy homeowners see these transformations and immediately think about their own spaces.',
              creativeTips: [
                'Before/after photos are ESSENTIAL - dirty oven to clean oven, stained carpet to fresh carpet',
                'Time-lapse cleaning videos perform exceptionally well (satisfying to watch)',
                'Show the team with cleaning supplies and branded uniforms',
                'Highlight specialty services (move-out cleaning, deep cleaning, post-construction)',
                'Seasonal content: spring cleaning, holiday prep, back-to-school refresh'
              ],
              bestPerforming: [
                'Before/after transformation photos (highest engagement)',
                'Satisfying cleaning videos/time-lapses',
                'Team photos with equipment',
                'Customer testimonials about reclaiming their time',
                'Seasonal cleaning tips and checklists'
              ]
            }
          ]
        },
        {
          l2: "Pest Control",
          accounts: 7,
          ctr: 0.021,
          impressions: 175000,
          reach: 140000,
          clicks: 3675,
          cpm: 4.10,
          cpc: 0.82,
          tier: 2,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Pest control companies perform well on social with seasonal urgency and problem-solution messaging. Everyone has dealt with pests at some point.',
              whyItWorks: 'Pest problems are urgent and emotionally triggering. Nobody wants bugs or rodents in their home. Social Ads build awareness so when someone sees a roach or ant trail, they immediately know who to call. Seasonal pest cycles create natural campaign opportunities.',
              creativeTips: [
                'Seasonal messaging: mosquito season, termite swarm season, fall rodent migration',
                'Educational content about pest prevention tips positions as helpful experts',
                'Technician photos in uniform with equipment build trust and professionalism',
                'Before/after for severe infestations (be careful not to be too graphic)',
                'Satisfaction guarantee messaging reduces risk perception'
              ],
  bestPerforming: [
  'Seasonal pest awareness content',
  'Prevention tips and educational posts',
  'Technician and service truck photos',
  'Free inspection offer ads',
  'Customer testimonials about relief'
  ]
  },
  {
    type: 'seasonality',
    title: 'Highly Seasonal Industry',
    description: 'Pest control has strong seasonal patterns. Spring brings ants and termite swarms, summer peaks with mosquitoes and wasps, fall sees rodent activity increase as they seek warmth. Winter is typically slowest. Align campaigns with pest cycles in your client\'s region for best results.'
  }
  ]
        },
        {
          l2: "Pool Services",
          accounts: 3,
          ctr: null,
          tier: 3,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry (Limited Data)',
              description: 'Pool services are ideal for Social Ads in pool-heavy markets. We have limited data due to geographic concentration, but the visual nature and seasonal timing make this a strong vertical.',
              whyItWorks: 'Pool content is aspirational and visually stunning. Crystal clear water, beautiful backyards, and summer vibes resonate strongly on social media. Pool owners in warmer climates think about their pools year-round, and seasonal "pool opening" campaigns drive strong results.',
              creativeTips: [
                'Crystal clear water photos and videos are instantly engaging',
                'Before/after pool cleaning transformations (green to blue) go viral',
                'Seasonal campaigns: pool opening, winterization, holiday pool parties',
                'Equipment upgrade content for pool owners considering improvements',
                'Drone footage of beautiful backyard pool setups creates aspirational content'
              ],
  bestPerforming: [
  'Crystal clear pool beauty shots',
  'Green to clean transformation videos',
  'Pool opening season campaigns',
  'Backyard oasis/lifestyle content',
  'Equipment and service explainers'
  ]
  },
  {
    type: 'seasonality',
    title: 'Highly Seasonal Industry',
    description: 'Pool services are extremely seasonal in most markets. Peak season runs from pool opening (Mar-May) through summer, with winterization campaigns in fall. In year-round warm climates (FL, AZ, Southern CA), seasonality is less pronounced but still exists. Set clear expectations about off-season performance.'
  }
  ]
  }
  ]
  },
  {
  l1: "Business & Professional Services",
      l1_accounts: 280,
      l1_ctr: 0.024,
      l1_impressions: 7200000,
      l1_clicks: 172800,
      l1_cpm: 4.80,
      l1_cpc: 0.94,
      sellerNotes: [
        {
          type: 'special_ad_category',
          title: 'Special Ad Categories May Apply',
          description: 'Some sub-categories require Special Ad Category compliance: Legal (bankruptcy, immigration, family law), Finance (mortgages, credit repair), Insurance, Real Estate, and Employment/Staffing.',
          tips: [
            'General consulting, IT services, and marketing agencies typically have no restrictions',
            'When in doubt, check the sub-category for specific notes'
          ]
        }
      ],
      subcategories: [
        {
          l2: "Legal Services",
          accounts: 43,
          ctr: 0.023,
          impressions: 1080000,
          reach: 860000,
          clicks: 24840,
          cpm: 5.20,
          cpc: 1.04,
          tier: 1,
          sellerNotes: [
            {
              type: 'high_risk',
              title: 'High-Risk Category: Special Ad Rules Apply',
              description: 'Bankruptcy, immigration, discrimination-related, and family law ads require Special Ad Category compliance. Personal injury and general practice typically do not, but still have content restrictions.',
              targetingRestrictions: [
                'Cannot target by age, gender, or marital status',
                'Cannot target by ZIP code - must use 15+ mile radius',
                'No lookalike audiences allowed',
                'Limited interest/behavioral targeting options'
              ],
              whatWeCanDo: [
                'Target by city/region with broad radius',
                'Use problem-solution content without implying personal characteristics',
                'Promote general legal services with educational messaging'
              ],
              adExamples: [
                {
                  denied: '"Need a green card fast? We guarantee approval within 90 days!"',
                  deniedReason: 'Unrealistic or guaranteed results violate Meta\'s Misleading Claims policy. Immigration ads cannot make outcome promises.',
                  approved: '"Experienced immigration attorneys provide personalized guidance throughout the green card application process, offering support every step of the way."'
                },
                {
                  denied: '"Erase all your debt instantly with our bankruptcy services!"',
                  deniedReason: 'Absolute promises ("erase all your debt instantly") are misleading. Overly sensational language violates policy.',
                  approved: '"Meet with our bankruptcy attorneys to discuss financial situations and explore legal options for a fresh start."'
                },
                {
                  denied: '"We\'ll get you the biggest settlement in the state, no matter what!"',
                  deniedReason: 'Misleading or unverifiable superlatives violate policy. Legal ads must avoid guaranteed outcomes.',
                  approved: '"Our personal injury attorneys advocate for clients\' best interests and work to secure fair compensation in each case."'
                },
                {
                  denied: '"Get the fastest divorce in town — guaranteed in 10 days!"',
                  deniedReason: 'Guaranteed timelines in legal services are misleading and may conflict with regional legal processes.',
                  approved: '"Compassionate, experienced divorce attorneys ready to guide clients through the legal process with care and discretion."'
                }
              ]
            }
          ]
        },
        {
          l2: "Insurance",
          accounts: 38,
          ctr: 0.022,
          impressions: 940000,
          reach: 750000,
          clicks: 20680,
          cpm: 5.10,
          cpc: 0.99,
          tier: 1,
          sellerNotes: [
            {
              type: 'high_risk',
              title: 'High-Risk Category: Special Ad Rules Apply',
              description: 'All types of insurance (homeowners, auto, life, health, etc.) fall under Special Ad Category rules to prevent discrimination in financial products.',
              targetingRestrictions: [
                'Cannot target by age (e.g., "seniors for Medicare")',
                'Cannot target by gender or parental status',
                'Cannot target by income or credit score',
                'Cannot target by ZIP code - must use city/DMA level',
                'No lookalike audiences allowed'
              ],
              whatWeCanDo: [
                'Target broad age ranges (18+) and let creative appeal to the right demographic',
                'Use geographic targeting at city or DMA level (not ZIP codes)',
                'Leverage interest-based targeting not tied to protected categories',
                'Focus on creative strategy with imagery and messaging that resonates'
              ],
              adExamples: [
                {
                  denied: '"Affordable life insurance for parents under 40."',
                  deniedReason: 'References age and parental status, both restricted targeting categories.',
                  approved: '"Protect what matters most with affordable life insurance options designed to fit both budget and coverage needs."'
                },
                {
                  denied: '"Get life insurance for as little as $15/month if you\'re under 40!"',
                  deniedReason: 'References age (under 40) and uses specific pricing tied to a demographic, which can be discriminatory.',
                  approved: '"Life insurance options starting at competitive rates. Get a personalized quote today."'
                },
                {
                  denied: '"Target seniors for Medicare Advantage plans"',
                  deniedReason: 'Age-based targeting is not allowed for insurance ads.',
                  approved: 'Use retirement-focused messaging and imagery without explicitly calling out age groups.'
                }
              ]
            }
          ]
        },
        {
          l2: "Financial / Accounting",
          accounts: 31,
          ctr: 0.021,
          impressions: 780000,
          reach: 620000,
          clicks: 16380,
          cpm: 5.40,
          cpc: 1.08,
          tier: 1,
          sellerNotes: [
            {
              type: 'high_risk',
              title: 'High-Risk Category: Credit Rules May Apply',
              description: 'Mortgage lending, credit repair, debt consolidation, and financing services require Special Ad Category compliance. General accounting and tax prep typically do not.',
              targetingRestrictions: [
                'Cannot target by age, income, or credit score',
                'Cannot target by marital status',
                'Cannot target by ZIP code - must use broader radius',
                'No lookalike audiences for credit-related services'
              ],
              whatWeCanDo: [
                'Use general financial interests ("personal finance," "saving")',
                'Promote educational content about financial planning',
                'Showcase trust, credentials, and process steps',
                'Use broad geographic targeting at city/region level'
              ],
              adExamples: [
                {
                  denied: '"We guarantee to fix your credit score by 100 points in just 30 days!"',
                  deniedReason: 'Meta prohibits misleading or exaggerated financial promises. Personal attributes ("your credit score") can also cause disapproval.',
                  approved: '"Our credit education programs help clients understand and improve their credit profile over time. Learn more about our proven strategies."'
                },
                {
                  denied: '"0% interest for everyone — guaranteed approval, no matter your credit history!"',
                  deniedReason: 'Misleading financial claims and personal attribute targeting ("your credit history") are prohibited.',
                  approved: '"Ask about our promotional financing plans designed to fit any budget. Terms and conditions apply."'
                },
                {
                  denied: '"Guaranteed mortgage approval with the lowest rates in the country!"',
                  deniedReason: 'Guarantees of approval or lowest rates are considered misleading. Mortgage ads must comply with local disclosure laws.',
                  approved: '"Looking to buy or refinance? Our team helps homebuyers find competitive mortgage options tailored to their goals."'
                }
              ]
            }
          ]
        },
        {
          l2: "Real Estate",
          accounts: 24,
          ctr: 0.019,
          impressions: 600000,
          reach: 480000,
          clicks: 11400,
          cpm: 5.60,
          cpc: 1.12,
          tier: 1,
          sellerNotes: [
            {
              type: 'high_risk',
              title: 'High-Risk Category: Housing Rules Apply',
              description: 'All real estate ads (realtors, rentals, senior living, property management) must comply with Housing Special Ad Category rules under Fair Housing laws.',
              targetingRestrictions: [
                'Cannot target by age, gender, or ZIP code',
                'Cannot target by family or parental status',
                'No behavioral/demographic targeting',
                'Minimum 15-mile radius around a location',
                'No lookalike audiences'
              ],
              whatWeCanDo: [
                'Broad location radius (15+ miles)',
                'Broad interest targeting from housing-approved set',
                'Retargeting using first-party data (leads, site visits)',
                'Contextual creative highlighting property features without discriminating'
              ],
              adExamples: [
                {
                  denied: '"Luxury 2-bedroom apartment — perfect for young professionals, females only."',
                  deniedReason: 'Age and gender discrimination. Housing category prohibits demographic-specific language.',
                  approved: '"Spacious 2-bedroom apartment with modern finishes, great natural light, and on-site amenities — available now."'
                },
                {
                  denied: '"Looking for first-time homebuyers under 35? We have the perfect starter homes."',
                  deniedReason: 'Cannot target or call out specific age groups in housing ads.',
                  approved: '"Helping clients find their ideal home — from charming starter homes to spacious family properties."'
                },
                {
                  denied: '"Exclusive senior apartments for ages 55+ — apply now!"',
                  deniedReason: 'Age restrictions in ad copy can be considered discriminatory under Meta\'s housing policy.',
                  approved: '"Maintenance-free apartment living in a vibrant, amenity-rich community — inquire about our available homes."'
                },
                {
                  denied: '"Beautiful homes available — ideal for young families just starting out."',
                  deniedReason: 'Calls out specific age/life stage ("young families") which violates housing anti-discrimination rules.',
                  approved: '"Explore beautiful homes with spacious layouts, great schools nearby, and plenty of room to grow."'
                }
              ]
            }
          ]
        },
        {
          l2: "Marketing / Advertising Agency",
          accounts: 12,
          ctr: 0.028,
          impressions: 300000,
          reach: 240000,
          clicks: 8400,
          cpm: 4.60,
          cpc: 0.88,
          tier: 1
        }
      ]
    },
    {
      l1: "Health & Wellness",
      l1_accounts: 145,
      l1_ctr: 0.027,
      l1_impressions: 3600000,
      l1_clicks: 97200,
      l1_cpm: 4.20,
      l1_cpc: 0.82,
      sellerNotes: [
        {
          type: 'high_risk',
          title: 'High-Risk Category: Content Restrictions Apply',
          description: 'Medical practices, weight loss clinics, cosmetic procedures, therapy, and counseling have strict content restrictions. Personal Attribute Targeting is FULLY PROHIBITED — ads cannot imply knowledge of a user\'s health condition.',
          tips: [
            'PROHIBITED: Cannot use "you, your, yours" implying a health condition',
            'Cannot use misleading before & after photos',
            'Cannot make unsubstantiated medical or "miracle" claims',
            'Cannot claim to cure, treat, or prevent medical conditions',
            'Frame messaging around benefits, programs, and process',
            'Educational and inspirational tones perform best'
          ],
          adExamples: [
            {
              denied: '"Lose 20 lbs in just 2 weeks — guaranteed results!"',
              deniedReason: 'Meta prohibits exaggerated or unrealistic health claims. Time-bound weight loss promises are not allowed.',
              approved: '"Our physician-supervised program helps support healthy weight management goals with personalized plans."'
            },
            {
              denied: 'Before-and-after image of a facelift with text: "Erase 10 years from your face instantly!"',
              deniedReason: 'Before/after imagery is not allowed. Unrealistic or exaggerated cosmetic promises violate policy.',
              approved: '"Discover why our range of facial rejuvenation treatments are designed to help our patients look and feel their best."'
            },
            {
              denied: '"Are you struggling with a trick knee? We can cure you in 30 days."',
              deniedReason: 'Prohibited to assert or imply a user\'s personal health status. "Cure" claims are considered misleading.',
              approved: '"Our accredited programs provide compassionate, professional care in a supportive environment."'
            },
            {
              denied: '"Feeling depressed? Book a therapy session now to feel better fast!"',
              deniedReason: 'Meta prohibits ads that assert or imply knowledge of a person\'s mental health condition.',
              approved: '"Licensed therapists available for confidential sessions — in-person or online. Supporting emotional well-being for all ages."'
            },
            {
              denied: '"This miracle pill melts fat and cures joint pain overnight!"',
              deniedReason: '"Miracle" or unsubstantiated cure claims are prohibited. Claims to treat, cure, or prevent medical conditions are restricted.',
              approved: '"Our plant-based supplement supports joint comfort and mobility as part of a balanced lifestyle."'
            }
          ]
        }
      ],
      subcategories: [
        {
          l2: "Dental",
          accounts: 34,
          ctr: 0.026,
          impressions: 840000,
          reach: 670000,
          clicks: 21840,
          cpm: 4.40,
          cpc: 0.86,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Dental practices are an ideal fit for Social Ads with strong performance and no special restrictions. Cosmetic and family dentistry both perform well.',
              whyItWorks: 'Dental care is a universal need with a local focus - perfect for social advertising. People choose dentists based on trust, convenience, and seeing a friendly, modern practice. Social Ads let dentists showcase their office environment, team personality, and patient results in ways that build that trust.',
              creativeTips: [
                'Smile transformation photos (with patient consent) drive the highest engagement',
                'Team photos showing friendly staff and modern office reduce anxiety about dental visits',
                'Highlight comfort amenities: sedation dentistry, Netflix during cleanings, spa-like atmosphere',
                'New patient special offers with clear value proposition convert well',
                'Educational content about oral health positions the practice as caring experts'
              ],
              bestPerforming: [
                'Smile transformation photos (cosmetic)',
                'Team and office tour content',
                'New patient special offers',
                'Family-friendly content for pediatric focus',
                'Patient testimonial videos'
              ]
            }
          ]
        },
        {
          l2: "Chiropractic / Physical Therapy",
          accounts: 28,
          ctr: 0.029,
          impressions: 700000,
          reach: 560000,
          clicks: 20300,
          cpm: 4.10,
          cpc: 0.80,
          tier: 1,
          sellerNotes: [
            {
              type: 'content_limited',
              title: 'Strong Performer with Content Guidelines',
              description: 'Chiropractic and PT practices perform above average but have content restrictions. Cannot make medical claims or imply diagnosis, but educational and wellness content drives strong engagement.',
              whyItWorks: 'Many people live with chronic pain and actively search for relief. Social Ads position chiropractors and PTs as accessible, friendly healthcare providers. The visual nature of adjustments, exercises, and facility tours builds trust and reduces intimidation about trying these services.',
              creativeTips: [
                'Staff and facility photos showing a welcoming, professional environment',
                'Educational content about posture, ergonomics, and stretches positions as experts',
                'Patient success stories (with consent) - focus on their experience, not medical claims',
                'Show treatment in action (adjustments, therapy sessions) to demystify the process',
                'Avoid before/after claims or implying you can diagnose from symptoms'
              ],
              bestPerforming: [
                'Doctor and staff introduction content',
                'Facility tour and treatment room photos',
                'Educational tips (posture, stretching)',
                'Patient testimonials about experience',
                'New patient special offers'
              ],
              tips: [
                'Frame messaging around wellness, movement, and quality of life',
                'Educational and supportive tones perform best',
                'Avoid claims like "cure," "guaranteed results," or specific health outcomes',
                'Do NOT imply you can diagnose conditions from an ad'
              ]
            }
          ]
        },
        {
          l2: "Salon / Beauty / Spa",
          accounts: 25,
          ctr: 0.031,
          impressions: 620000,
          reach: 500000,
          clicks: 19220,
          cpm: 3.80,
          cpc: 0.73,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Salons, spas, and beauty services are a top performer for Social Ads with highly visual content and engaged audiences. Instagram-native content performs exceptionally well.',
              whyItWorks: 'Beauty and salon content is MADE for social media. Hair transformations, nail art, spa experiences - this is the content people already seek out and engage with on Instagram and Facebook. Salons have a natural advantage because their work is inherently shareable and aspirational.',
              creativeTips: [
                'Hair color transformations and dramatic cuts drive the highest engagement',
                'Stylist spotlight posts build personal connections and loyalty',
                'Behind-the-scenes content (color mixing, technique videos) performs well',
                'Seasonal trends: fall hair colors, holiday nail art, summer highlights',
                'User-generated content from happy clients (with permission) is highly authentic'
              ],
              bestPerforming: [
                'Hair transformation before/after photos',
                'Nail art and design showcases',
                'Stylist/team spotlight posts',
                'Trending style and color content',
                'Client testimonials and tagged photos'
              ]
            },
            {
              type: 'content_limited',
              title: 'Med Spa Note',
              description: 'If the business offers medical procedures (Botox, fillers, laser treatments), content limitations apply. Cannot use before/after photos in misleading ways or make medical claims. Focus on the experience and expertise rather than dramatic transformation promises.'
            }
          ]
        },
        {
          l2: "Veterinary / Pet Services",
          accounts: 18,
          ctr: 0.028,
          impressions: 450000,
          reach: 360000,
          clicks: 12600,
          cpm: 4.00,
          cpc: 0.79,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Veterinarians, groomers, pet boarding, and pet services are a top performer for Social Ads. Pet content is among the most engaging content on social media.',
              whyItWorks: 'Pet content DOMINATES social media engagement. People love seeing cute animals, and pet owners are passionate about their fur babies. Vet clinics, groomers, and pet services have an endless supply of adorable content that stops the scroll and builds emotional connections.',
              creativeTips: [
                'Patient photos (with owner permission) are engagement gold - the cuter, the better',
                'Grooming before/after transformations are highly shareable',
                'Staff-with-pets photos humanize the practice and build trust',
                'Pet health tips position the practice as caring experts',
                'Adoption and rescue partnerships create feel-good, shareable content'
              ],
              bestPerforming: [
                'Adorable patient photos',
                'Grooming transformation before/afters',
                'Staff and vet team with animals',
                'Pet health tips and seasonal reminders',
                'New patient and adoption stories'
              ]
            }
          ]
        },
        {
          l2: "Fitness / Gym",
          accounts: 14,
          ctr: 0.025,
          impressions: 350000,
          reach: 280000,
          clicks: 8750,
          cpm: 4.20,
          cpc: 0.85,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Fitness centers, gyms, yoga studios, and martial arts are ideal for Social Ads with strong visual content and aspirational messaging.',
              whyItWorks: 'Fitness content is naturally engaging and aspirational. People scroll social media looking for motivation and inspiration, and gym/studio content delivers exactly that. The community aspect of fitness (group classes, training buddies, member spotlights) creates authentic, shareable content.',
              creativeTips: [
                'Member transformation stories (with consent) are the #1 performer - real people, real results',
                'Class action shots showing energy and community drive interest',
                'Trainer spotlight posts build personal connections and credibility',
                'Facility tours showing clean, modern equipment reduce intimidation',
                'Seasonal campaigns: New Year resolutions, summer body, back-to-school'
              ],
              bestPerforming: [
                'Member transformation stories and photos',
                'High-energy class and workout videos',
                'Trainer and staff spotlights',
                'Facility and equipment showcase',
                'Free trial and intro offer promotions'
              ]
            }
          ]
        },
        {
          l2: "Mental Health / Counseling",
          accounts: 7,
          ctr: 0.024,
          impressions: 175000,
          reach: 140000,
          clicks: 4200,
          cpm: 4.50,
          cpc: 0.89,
          tier: 2,
          sellerNotes: [
            {
              type: 'content_limited',
              title: 'Content Limitations Apply',
              description: 'Therapy and counseling services have content restrictions. Cannot imply diagnosis or call out mental health conditions.',
              tips: [
                'Frame messaging around support, wellness, and taking positive steps',
                'Do NOT use language that implies the viewer has a condition',
                'Educational and supportive tones perform best',
                'Avoid "Are you depressed?" or similar personal attribute callouts'
              ]
            }
          ]
        }
      ]
    },
    {
      l1: "Food & Dining",
      l1_accounts: 14,
      l1_ctr: 0.053,
      l1_impressions: 350000,
      l1_clicks: 18550,
      l1_cpm: 3.20,
      l1_cpc: 0.61,
      subcategories: [
        {
          l2: "Restaurants / Cafes",
          accounts: 8,
          ctr: 0.056,
          impressions: 200000,
          reach: 160000,
          clicks: 11200,
          cpm: 3.10,
          cpc: 0.58,
          tier: 2,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry - Highest CTR',
              description: 'Restaurants have the HIGHEST click-through rate in our entire dataset at 5.6%. Food photography is inherently engaging on social media, and dining decisions are often made spontaneously.',
              whyItWorks: 'Food content is irresistible on social media. When people see a mouthwatering dish, they immediately think "I want that." Restaurants benefit from impulse decision-making - someone sees a burger at 4pm and decides that is dinner tonight. Social Ads keep the restaurant top-of-mind for those daily dining decisions.',
              creativeTips: [
                'High-quality food photography is NON-NEGOTIABLE - this is the #1 driver of performance',
                'Signature dish closeups with steam, cheese pulls, and action shots stop the scroll',
                'Behind-the-scenes kitchen content (chef at work, food prep) creates authenticity',
                'Limited-time offers and specials create urgency',
                'User-generated content from diners (tagged photos) builds social proof'
              ],
              bestPerforming: [
                'Mouthwatering food photography (top performer)',
                'Chef and kitchen behind-the-scenes',
                'Limited-time specials and new menu items',
                'Customer photos and reviews',
                'Ambiance and experience showcase'
              ]
            }
          ]
        },
        {
          l2: "Catering / Food Trucks",
          accounts: 4,
          ctr: null,
          tier: 3
        },
        {
          l2: "Bakeries",
          accounts: 2,
          ctr: null,
          tier: 3
        }
      ]
    },
    {
      l1: "Arts & Entertainment",
      l1_accounts: 6,
      l1_ctr: 0.057,
      l1_impressions: 150000,
      l1_clicks: 8550,
      l1_cpm: 2.90,
      l1_cpc: 0.56,
      subcategories: []
    },
    {
      l1: "Travel & Recreation",
      l1_accounts: 15,
      l1_ctr: 0.036,
      l1_impressions: 375000,
      l1_clicks: 13500,
      l1_cpm: 3.50,
      l1_cpc: 0.68,
      subcategories: [
        {
          l2: "Travel Agencies / Tour Operators",
          accounts: 6,
          ctr: 0.038,
          impressions: 150000,
          reach: 120000,
          clicks: 5700,
          cpm: 3.40,
          cpc: 0.65,
          tier: 2
        },
        {
          l2: "Sports / Recreation Facilities",
          accounts: 5,
          ctr: 0.034,
          impressions: 125000,
          reach: 100000,
          clicks: 4250,
          cpm: 3.60,
          cpc: 0.70,
          tier: 2
        }
      ]
    },
    {
      l1: "Automotive",
      l1_accounts: 52,
      l1_ctr: 0.018,
      l1_impressions: 1300000,
      l1_clicks: 23400,
      l1_cpm: 4.80,
      l1_cpc: 0.94,
      sellerNotes: [
        {
          type: 'info',
          title: 'Financing Ads Have Special Rules',
          description: 'Auto repair and detailing have no restrictions. However, if the client offers vehicle financing (used car dealerships, buy-here-pay-here), Special Ad Category rules apply.',
          adExamples: [
            {
              denied: '"Bad credit? No problem! Guaranteed approval on your next car!"',
              deniedReason: 'Financial product rules apply — can\'t guarantee loan approval or make misleading financing claims. Calls out personal attributes ("bad credit").',
              approved: '"Browse a wide selection of pre-owned cars and SUVs — flexible financing options available."'
            },
            {
              denied: '"We guarantee you\'ll ride home today, no money down!"',
              deniedReason: 'Guarantees of purchase and financing without substantiation are not allowed.',
              approved: '"Browse our selection of motorcycles — explore financing and trade-in options with our sales team."'
            },
            {
              denied: '"Get the lowest truck lease rates in the country — no one beats our deals!"',
              deniedReason: 'Comparative and superlative claims without proof ("lowest," "no one beats") are misleading.',
              approved: '"Flexible commercial truck leasing options to fit business needs — contact us for current rates."'
            }
          ]
        }
      ],
      subcategories: [
        {
          l2: "Auto Repair / Mechanic",
          accounts: 32,
          ctr: 0.019,
          impressions: 800000,
          reach: 640000,
          clicks: 15200,
          cpm: 4.70,
          cpc: 0.92,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Auto repair shops, mechanics, and service centers are ideal for Social Ads. Trust is the primary decision factor, and social builds that trust through visibility and transparency.',
              whyItWorks: 'Car owners are often skeptical of mechanics - they worry about being overcharged or sold unnecessary services. Social Ads let auto shops build trust by showing their work, their team, and their happy customers. When car trouble hits, people call the shop they already trust.',
              creativeTips: [
                'Show the shop and team - transparency builds trust with skeptical car owners',
                'Before/after repair photos demonstrate quality work',
                'Educational content ("5 signs your brakes need attention") positions as honest experts',
                'Customer testimonial videos overcome trust objections',
                'Seasonal campaigns: winter tire changeover, AC checks before summer, brake inspections'
              ],
              bestPerforming: [
                'Team and shop tour content',
                'Before/after repair photos',
                'Customer testimonial videos',
                'Car care tips and maintenance reminders',
                'Seasonal service promotions'
              ]
            }
          ]
        },
        {
          l2: "Auto Detailing",
          accounts: 11,
          ctr: 0.021,
          impressions: 275000,
          reach: 220000,
          clicks: 5775,
          cpm: 4.50,
          cpc: 0.87,
          tier: 1,
          sellerNotes: [
            {
              type: 'ideal',
              title: 'Ideal Industry',
              description: 'Auto detailing is one of the most visually compelling categories for Social Ads. The dramatic before/after transformations stop the scroll and generate high engagement.',
              whyItWorks: 'Detailing content is SATISFYING to watch. Dirty cars becoming pristine, paint correction revealing deep gloss, interiors going from trashed to showroom - this content is made for social media. Car enthusiasts actively seek out this content, and everyday car owners are impressed by the transformations.',
              creativeTips: [
                'Before/after photos are ESSENTIAL - the more dramatic the transformation, the better',
                'Satisfying detail videos (foam cannons, paint correction, interior cleaning) go viral',
                'Ceramic coating and PPF installations showcase premium services',
                'Engine bay cleaning and wheel details appeal to car enthusiasts',
                'Time-lapse full detail videos perform exceptionally well'
              ],
              bestPerforming: [
                'Dramatic before/after transformations',
                'Satisfying detail process videos',
                'Paint correction and ceramic coating reveals',
                'Interior deep clean time-lapses',
                'Premium service showcases (PPF, wraps)'
              ]
            }
          ]
        },
        {
          l2: "Towing / Roadside Assistance",
          accounts: 5,
          ctr: 0.015,
          impressions: 125000,
          reach: 100000,
          clicks: 1875,
          cpm: 5.10,
          cpc: 1.02,
          tier: 2
        }
      ]
    },
    {
      l1: "Education & Childcare",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — map synonyms here. Includes: daycare, tutoring, martial arts, swim lessons, music lessons, gymnastics, driving school, after-school programs.",
      subcategories: []
    },
    {
      l1: "Events & Photography",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — map synonyms here. Includes: wedding photographers, event planners, venues, florists, DJs, videographers, party rentals.",
      subcategories: []
    },
    {
      l1: "Home Services",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — distinct from Contractors. Includes: house cleaning, junk removal, movers, locksmith, appliance repair, home staging, interior design.",
      subcategories: []
    },
    {
      l1: "Retail",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — product-based businesses. Includes: boutiques, jewelry, gift shops, dispensaries, supplement stores.",
      subcategories: []
    },
    {
      l1: "Senior & Home Care",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — includes: senior care, in-home care, assisted living, hospice, medical transport, caregiver services.",
      sellerNotes: [
        {
          type: 'high_risk',
          title: 'High-Risk Category: Housing & Age Restrictions',
          description: 'Senior living and assisted living ads fall under Housing Special Ad Category rules. In-home care services have content limitations around health claims and cannot target by age.',
          targetingRestrictions: [
            'Cannot target by age (even for senior-focused services)',
            'Cannot use age in ad copy ("ages 55+")',
            'Housing ads (assisted living) must use 15+ mile radius',
            'Cannot target by health status or disability'
          ],
          whatWeCanDo: [
            'Use lifestyle-focused messaging without age callouts',
            'Highlight amenities, care quality, and community features',
            'Target broadly and let creative resonate with the right audience',
            'Use imagery that appeals to the target demographic without explicit callouts'
          ],
          adExamples: [
            {
              denied: '"Exclusive senior apartments for ages 55+ — apply now!"',
              deniedReason: 'Age restrictions in ad copy are considered discriminatory under Meta\'s housing policy.',
              approved: '"Maintenance-free apartment living in a vibrant, amenity-rich community — inquire about our available homes."'
            }
          ]
        }
      ],
      subcategories: []
    },
    {
      l1: "Nonprofit & Community",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — includes: nonprofits, churches, animal shelters, community centers, youth programs.",
      subcategories: []
    },
    {
      l1: "Agriculture & Outdoor Services",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — includes: farms, nurseries, snow removal, arborists, Christmas light installation.",
      subcategories: []
    },
    {
      l1: "Employment & Staffing",
      l1_accounts: null,
      l1_ctr: null,
      l1_impressions: null,
      l1_clicks: null,
      l1_cpm: null,
      l1_cpc: null,
      note: "Placeholder — HIGH RISK. Includes: job placements, staffing agencies, executive recruitment, specialized staffing. All employment ads require Special Ad Category compliance.",
      sellerNotes: [
        {
          type: 'high_risk',
          title: 'High-Risk Category: Employment Rules Apply',
          description: 'All employment ads (job placements, staffing, recruiting) must comply with Equal Employment Opportunity (EEO) laws. This category requires Special Ad Category declaration.',
          targetingRestrictions: [
            'Cannot target by age, gender, or ZIP code',
            'Cannot target by education level or experience',
            'Cannot target by disability status',
            'No behavioral/demographic targeting',
            'Minimum 15-mile radius around a location',
            'No lookalike audiences'
          ],
          whatWeCanDo: [
            'Target by skills and interests ("healthcare professionals," "tech workers")',
            'Highlight job role, skills needed, and benefits in creative',
            'Retarget with custom audiences (no lookalikes)',
            'Use broad geographic targeting at city/region level'
          ],
          adExamples: [
            {
              denied: '"Are you a recent college graduate with a degree in computer science? Join our team!"',
              deniedReason: 'Discriminates based on age and specific personal attribute ("recent college graduate"). Implies only people with a particular degree can apply.',
              approved: '"We\'re looking for passionate problem-solvers to join our growing tech company. Great careers start with us."'
            },
            {
              denied: '"Looking for a tough, hard-working guy for a construction foreman position?"',
              deniedReason: 'Discriminates based on gender ("guy") and calls out personal attributes.',
              approved: '"Join our construction team! We are hiring for a foreman to lead on-site projects."'
            },
            {
              denied: '"We\'re seeking a seasoned professional with 15+ years of experience for Director of Operations."',
              deniedReason: 'Discriminates based on age and experience level. Creates exclusionary barrier for otherwise qualified candidates.',
              approved: '"We\'re hiring a Director of Operations. We are looking for a highly skilled leader to oversee our team and operations."'
            },
            {
              denied: '"Unemployed and looking for a new career? Our job fair is for you!"',
              deniedReason: 'Calls out personal attribute or economic status ("unemployed"). Creates exclusionary message.',
              approved: '"Advancing careers begin at our upcoming job fair! Connect with top employers and discover great opportunities."'
            },
            {
              denied: '"Students and young people, this is your chance! Apply for our part-time clerk positions."',
              deniedReason: 'Discriminates based on age ("students" and "young people"). Implies the ad is not for older applicants.',
              approved: '"Seeking part-time work? We are hiring for clerk positions with flexible scheduling. Apply today!"'
            }
          ]
        }
      ],
      subcategories: []
    }
  ]
};

// Synonym map for long-tail search handling
export const synonymMap: Record<string, string> = {
  // Health & Wellness — general
  "podiatrist": "Health & Wellness",
  "foot doctor": "Health & Wellness",
  "clinic": "Health & Wellness",
  "medical": "Health & Wellness",
  "doctor": "Health & Wellness",
  "physician": "Health & Wellness",
  "urgent care": "Health & Wellness",
  "primary care": "Health & Wellness",
  "family practice": "Health & Wellness",
  "optometrist": "Health & Wellness",
  "eye doctor": "Health & Wellness",
  "vision": "Health & Wellness",
  "dermatologist": "Health & Wellness",
  "skin care": "Health & Wellness",
  "plastic surgeon": "Health & Wellness",
  "cosmetic surgeon": "Health & Wellness",
  "med spa": "Health & Wellness",
  "medspa": "Health & Wellness",
  "medical spa": "Health & Wellness",
  "acupuncture": "Health & Wellness",
  "massage": "Health & Wellness",
  "massage therapist": "Health & Wellness",
  "physical therapist": "Chiropractic / Physical Therapy",
  "pt": "Chiropractic / Physical Therapy",
  "chiropractor": "Chiropractic / Physical Therapy",
  "chiro": "Chiropractic / Physical Therapy",
  "orthodontist": "Dental",
  "braces": "Dental",
  "oral surgeon": "Dental",
  "dentist": "Dental",
  "teeth": "Dental",

  // Contractors & Construction
  "handyman": "Contractors & Construction",
  "remodeling": "Contractors & Construction",
  "renovation": "Contractors & Construction",
  "flooring": "Contractors & Construction",
  "tile": "Contractors & Construction",
  "painting": "Contractors & Construction",
  "painter": "Contractors & Construction",
  "windows": "Contractors & Construction",
  "window replacement": "Contractors & Construction",
  "gutters": "Contractors & Construction",
  "fencing": "Contractors & Construction",
  "fence": "Contractors & Construction",
  "concrete": "Contractors & Construction",
  "drywall": "Contractors & Construction",
  "insulation": "Contractors & Construction",
  "solar": "Contractors & Construction",
  "siding": "Contractors & Construction",
  "waterproofing": "Contractors & Construction",
  "foundation": "Contractors & Construction",
  "septic": "Plumbing",
  "drain": "Plumbing",
  "water heater": "Plumbing",
  "air conditioning": "HVAC",
  "ac repair": "HVAC",
  "furnace": "HVAC",
  "heating": "HVAC",
  "tree service": "Landscaping / Lawn Care",
  "tree removal": "Landscaping / Lawn Care",
  "lawn": "Landscaping / Lawn Care",
  "sprinkler": "Landscaping / Lawn Care",
  "irrigation": "Landscaping / Lawn Care",
  "solar panel": "Contractors & Construction",
  "ev charger": "Contractors & Construction",
  "generator installation": "Contractors & Construction",
  "well drilling": "Contractors & Construction",
  "excavation": "Contractors & Construction",
  "demolition": "Contractors & Construction",
  "masonry": "Contractors & Construction",
  "brick": "Contractors & Construction",
  "stucco": "Contractors & Construction",
  "cabinet": "Contractors & Construction",
  "countertop": "Contractors & Construction",
  "bathroom remodel": "Contractors & Construction",
  "kitchen remodel": "Contractors & Construction",
  "basement finishing": "Contractors & Construction",
  "deck": "Contractors & Construction",
  "patio": "Contractors & Construction",
  "driveway": "Contractors & Construction",
  "asphalt": "Contractors & Construction",
  "epoxy floor": "Contractors & Construction",

  // Automotive
  "car wash": "Automotive",
  "auto glass": "Automotive",
  "windshield": "Automotive",
  "oil change": "Automotive",
  "tire": "Automotive",
  "transmission": "Automotive",
  "body shop": "Automotive",
  "collision": "Automotive",
  "motorcycle": "Automotive",
  "boat repair": "Automotive",
  "rv repair": "Automotive",
  "fleet management": "Automotive",
  "truck repair": "Automotive",
  "diesel": "Automotive",
  "trailer": "Automotive",
  "audio installation": "Automotive",
  "window tint": "Automotive",
  "wrap": "Automotive",
  "paint protection": "Automotive",
  "ceramic coating": "Automotive",

  // Business & Professional Services
  "accountant": "Business & Professional Services",
  "cpa": "Business & Professional Services",
  "bookkeeper": "Business & Professional Services",
  "tax": "Business & Professional Services",
  "hr": "Business & Professional Services",
  "staffing": "Business & Professional Services",
  "recruiting": "Business & Professional Services",
  "consulting": "Business & Professional Services",
  "it services": "Business & Professional Services",
  "managed services": "Business & Professional Services",
  "notary": "Business & Professional Services",
  "attorney": "Legal Services",
  "lawyer": "Legal Services",
  "law firm": "Legal Services",
  "divorce": "Legal Services",
  "personal injury": "Legal Services",
  "estate planning": "Legal Services",
  "mortgage": "Business & Professional Services",
  "loan": "Business & Professional Services",
  "broker": "Business & Professional Services",
  "financial advisor": "Business & Professional Services",
  "financial planner": "Business & Professional Services",
  "wealth management": "Business & Professional Services",
  "investment": "Business & Professional Services",
  "retirement planning": "Business & Professional Services",
  "life insurance": "Business & Professional Services",
  "health insurance": "Business & Professional Services",
  "auto insurance": "Business & Professional Services",
  "home insurance": "Business & Professional Services",
  "commercial insurance": "Business & Professional Services",
  "payroll": "Business & Professional Services",
  "peo": "Business & Professional Services",
  "benefits": "Business & Professional Services",
  "401k": "Business & Professional Services",
  "credit repair": "Business & Professional Services",
  "debt consolidation": "Business & Professional Services",
  "bankruptcy": "Legal Services",
  "immigration": "Legal Services",
  "criminal defense": "Legal Services",
  "family law": "Legal Services",
  "workers comp": "Legal Services",
  "trademark": "Legal Services",
  "patent": "Legal Services",
  "title company": "Business & Professional Services",
  "escrow": "Business & Professional Services",
  "property management": "Real Estate",
  "apartment": "Real Estate",
  "commercial real estate": "Real Estate",
  "land surveyor": "Business & Professional Services",
  "it support": "Business & Professional Services",
  "tech support": "Business & Professional Services",
  "computer repair": "Business & Professional Services",
  "phone repair": "Business & Professional Services",
  "data recovery": "Business & Professional Services",
  "cybersecurity": "Business & Professional Services",
  "website design": "Business & Professional Services",
  "web developer": "Business & Professional Services",
  "seo": "Business & Professional Services",
  "social media management": "Business & Professional Services",
  "graphic design": "Business & Professional Services",
  "printing": "Business & Professional Services",
  "signage": "Business & Professional Services",
  "branding": "Business & Professional Services",
  "voip": "Business & Professional Services",
  "phone system": "Business & Professional Services",
  "cloud services": "Business & Professional Services",
  "software": "Business & Professional Services",
  "pos system": "Business & Professional Services",
  "temp agency": "Business & Professional Services",
  "staffing agency": "Business & Professional Services",
  "janitorial": "Business & Professional Services",
  "commercial cleaning": "Business & Professional Services",
  "office cleaning": "Business & Professional Services",

  // Food & Dining
  "coffee": "Food & Dining",
  "coffee shop": "Food & Dining",
  "cafe": "Food & Dining",
  "food truck": "Food & Dining",
  "meal prep": "Food & Dining",
  "catering": "Food & Dining",
  "bakery": "Food & Dining",
  "pizza": "Food & Dining",
  "barbecue": "Food & Dining",
  "bbq": "Food & Dining",
  "brewery": "Food & Dining",
  "winery": "Food & Dining",
  "distillery": "Food & Dining",
  "meal kit": "Food & Dining",
  "personal chef": "Food & Dining",
  "ghost kitchen": "Food & Dining",
  "juice bar": "Food & Dining",
  "smoothie": "Food & Dining",
  "ice cream": "Food & Dining",
  "dessert": "Food & Dining",
  "donut": "Food & Dining",
  "food delivery": "Food & Dining",

  // Health — Fitness & Beauty
  "gym": "Fitness / Gym",
  "personal trainer": "Fitness / Gym",
  "crossfit": "Fitness / Gym",
  "yoga": "Fitness / Gym",
  "pilates": "Fitness / Gym",
  "hair salon": "Salon / Beauty / Spa",
  "barber": "Salon / Beauty / Spa",
  "nail salon": "Salon / Beauty / Spa",
  "esthetician": "Salon / Beauty / Spa",
  "waxing": "Salon / Beauty / Spa",
  "lash": "Salon / Beauty / Spa",
  "microblading": "Salon / Beauty / Spa",
  "dog grooming": "Veterinary / Pet Services",
  "pet grooming": "Veterinary / Pet Services",
  "vet": "Veterinary / Pet Services",
  "veterinarian": "Veterinary / Pet Services",
  "animal hospital": "Veterinary / Pet Services",

  // Specialty Health
  "addiction": "Health & Wellness",
  "rehab": "Health & Wellness",
  "detox": "Health & Wellness",
  "mental health": "Health & Wellness",
  "therapist": "Health & Wellness",
  "psychologist": "Health & Wellness",
  "psychiatrist": "Health & Wellness",
  "counselor": "Health & Wellness",
  "life coach": "Health & Wellness",
  "nutritionist": "Health & Wellness",
  "dietitian": "Health & Wellness",
  "weight loss": "Health & Wellness",
  "fertility": "Health & Wellness",
  "obgyn": "Health & Wellness",
  "midwife": "Health & Wellness",
  "pediatrician": "Health & Wellness",
  "audiologist": "Health & Wellness",
  "hearing aid": "Health & Wellness",
  "sleep clinic": "Health & Wellness",
  "allergy": "Health & Wellness",
  "pain management": "Health & Wellness",
  "iv therapy": "Health & Wellness",
  "hormone therapy": "Health & Wellness",
  "testosterone": "Health & Wellness",
  "botox": "Health & Wellness",
  "fillers": "Health & Wellness",
  "laser hair removal": "Health & Wellness",
  "tattoo removal": "Health & Wellness",
  "pharmacy": "Health & Wellness",
  "compounding pharmacy": "Health & Wellness",
  "occupational therapy": "Health & Wellness",
  "aba therapy": "Health & Wellness",
  "autism": "Health & Wellness",
  "reiki": "Health & Wellness",
  "energy healing": "Health & Wellness",
  "meditation": "Health & Wellness",
  "sound bath": "Health & Wellness",
  "float tank": "Health & Wellness",
  "cryotherapy": "Health & Wellness",
  "infrared sauna": "Health & Wellness",
  "hypnotherapy": "Health & Wellness",
  "astrology": "Health & Wellness",
  "psychic": "Health & Wellness",

  // Travel & Recreation
  "boat": "Travel & Recreation",
  "marina": "Travel & Recreation",
  "golf": "Travel & Recreation",
  "tennis": "Travel & Recreation",
  "escape room": "Travel & Recreation",
  "hotel": "Travel & Recreation",
  "vacation rental": "Travel & Recreation",
  "airbnb": "Travel & Recreation",
  "camping": "Travel & Recreation",
  "rv park": "Travel & Recreation",
  "glamping": "Travel & Recreation",
  "fishing charter": "Travel & Recreation",
  "hunting": "Travel & Recreation",
  "zip line": "Travel & Recreation",
  "axe throwing": "Travel & Recreation",
  "go kart": "Travel & Recreation",
  "trampoline park": "Travel & Recreation",
  "bowling": "Travel & Recreation",
  "mini golf": "Travel & Recreation",
  "paintball": "Travel & Recreation",
  "laser tag": "Travel & Recreation",
  "dive shop": "Travel & Recreation",
  "scuba": "Travel & Recreation",
  "surf school": "Travel & Recreation",
  "ski resort": "Travel & Recreation",
  "horse riding": "Travel & Recreation",
  "equestrian": "Travel & Recreation",

  // Arts & Entertainment
  "arcade": "Arts & Entertainment",
  "dance studio": "Arts & Entertainment",
  "dance school": "Arts & Entertainment",
  "tattoo": "Arts & Entertainment",
  "piercing": "Arts & Entertainment",
  "art gallery": "Arts & Entertainment",

  // Education & Childcare
  "daycare": "Education & Childcare",
  "day care": "Education & Childcare",
  "child care": "Education & Childcare",
  "childcare": "Education & Childcare",
  "preschool": "Education & Childcare",
  "pre-k": "Education & Childcare",
  "kindergarten": "Education & Childcare",
  "after school": "Education & Childcare",
  "tutoring": "Education & Childcare",
  "tutor": "Education & Childcare",
  "learning center": "Education & Childcare",
  "karate": "Education & Childcare",
  "martial arts": "Education & Childcare",
  "jiu jitsu": "Education & Childcare",
  "taekwondo": "Education & Childcare",
  "boxing gym": "Education & Childcare",
  "gymnastics": "Education & Childcare",
  "swim lessons": "Education & Childcare",
  "swimming school": "Education & Childcare",
  "music lessons": "Education & Childcare",
  "piano lessons": "Education & Childcare",
  "guitar lessons": "Education & Childcare",
  "voice lessons": "Education & Childcare",
  "art classes": "Education & Childcare",
  "coding school": "Education & Childcare",
  "driving school": "Education & Childcare",
  "flight school": "Education & Childcare",
  "nanny": "Education & Childcare",
  "babysitter": "Education & Childcare",
  "montessori": "Education & Childcare",
  "special education": "Education & Childcare",
  "speech therapy": "Education & Childcare",

  // Events & Photography
  "wedding photographer": "Events & Photography",
  "photographer": "Events & Photography",
  "photography": "Events & Photography",
  "videographer": "Events & Photography",
  "video production": "Events & Photography",
  "wedding planner": "Events & Photography",
  "event planner": "Events & Photography",
  "event venue": "Events & Photography",
  "wedding venue": "Events & Photography",
  "florist": "Events & Photography",
  "flowers": "Events & Photography",
  "catering hall": "Events & Photography",
  "dj": "Events & Photography",
  "photo booth": "Events & Photography",
  "balloon": "Events & Photography",
  "party supplies": "Events & Photography",
  "bounce house": "Events & Photography",
  "party rental": "Events & Photography",
  "limo": "Events & Photography",
  "limousine": "Events & Photography",
  "shuttle service": "Events & Photography",

  // Home Services (non-contractor)
  "house cleaning": "Home Services",
  "housekeeping": "Home Services",
  "maid service": "Home Services",
  "junk removal": "Home Services",
  "moving company": "Home Services",
  "movers": "Home Services",
  "storage": "Home Services",
  "garage door": "Home Services",
  "locksmith": "Home Services",
  "appliance repair": "Home Services",
  "furniture repair": "Home Services",
  "upholstery": "Home Services",
  "carpet cleaning": "Home Services",
  "pressure washing": "Home Services",
  "power washing": "Home Services",
  "window cleaning": "Home Services",
  "chimney": "Home Services",
  "fireplace": "Home Services",
  "generator": "Home Services",
  "home inspection": "Home Services",
  "alarm": "Home Services",
  "security system": "Home Services",
  "smart home": "Home Services",
  "interior design": "Home Services",
  "interior designer": "Home Services",
  "home staging": "Home Services",
  "organizer": "Home Services",
  "declutter": "Home Services",

  // Retail & Product-Based
  "boutique": "Retail",
  "clothing store": "Retail",
  "resale": "Retail",
  "consignment": "Retail",
  "jewelry": "Retail",
  "furniture store": "Retail",
  "gift shop": "Retail",
  "toy store": "Retail",
  "sporting goods": "Retail",
  "outdoor gear": "Retail",
  "music store": "Retail",
  "instrument": "Retail",
  "book store": "Retail",
  "framing": "Retail",
  "flooring store": "Retail",
  "tile store": "Retail",
  "appliance store": "Retail",
  "electronics": "Retail",
  "vape shop": "Retail",
  "smoke shop": "Retail",
  "dispensary": "Retail",
  "cannabis": "Retail",
  "liquor store": "Retail",
  "convenience store": "Retail",
  "grocery": "Retail",
  "health food store": "Retail",
  "supplement store": "Retail",
  "vitamin": "Retail",

  // Senior & Home Care
  "senior care": "Senior & Home Care",
  "home care": "Senior & Home Care",
  "assisted living": "Senior & Home Care",
  "memory care": "Senior & Home Care",
  "elder care": "Senior & Home Care",
  "in-home care": "Senior & Home Care",
  "hospice": "Senior & Home Care",
  "caregiver": "Senior & Home Care",
  "disability services": "Senior & Home Care",
  "wheelchair": "Senior & Home Care",
  "medical transport": "Senior & Home Care",
  "non-emergency transport": "Senior & Home Care",

  // Nonprofit & Community
  "nonprofit": "Nonprofit & Community",
  "charity": "Nonprofit & Community",
  "church": "Nonprofit & Community",
  "mosque": "Nonprofit & Community",
  "synagogue": "Nonprofit & Community",
  "food bank": "Nonprofit & Community",
  "animal shelter": "Nonprofit & Community",
  "rescue": "Nonprofit & Community",
  "foster": "Nonprofit & Community",
  "community center": "Nonprofit & Community",
  "youth program": "Nonprofit & Community",
  "mentorship": "Nonprofit & Community",

  // Agriculture & Outdoor Services
  "farm": "Agriculture & Outdoor Services",
  "farming": "Agriculture & Outdoor Services",
  "ranch": "Agriculture & Outdoor Services",
  "nursery": "Agriculture & Outdoor Services",
  "greenhouse": "Agriculture & Outdoor Services",
  "hydroponics": "Agriculture & Outdoor Services",
  "snow removal": "Agriculture & Outdoor Services",
  "snow plowing": "Agriculture & Outdoor Services",
  "tree trimming": "Landscaping / Lawn Care",
  "arborist": "Landscaping / Lawn Care",
  "mulch": "Landscaping / Lawn Care",
  "hardscape": "Landscaping / Lawn Care",
  "retaining wall": "Landscaping / Lawn Care",
  "outdoor lighting": "Landscaping / Lawn Care",
  "christmas lights": "Landscaping / Lawn Care",
  "landscaping company": "Landscaping / Lawn Care",
  "lawn care company": "Landscaping / Lawn Care",
  "sod": "Landscaping / Lawn Care",
  "sod installation": "Landscaping / Lawn Care",
  "weed control": "Landscaping / Lawn Care",
  "fertilization": "Landscaping / Lawn Care",
  "lawn fertilizer": "Landscaping / Lawn Care",
  "lawn mowing": "Landscaping / Lawn Care",
  "grass cutting": "Landscaping / Lawn Care",
  "hedge trimming": "Landscaping / Lawn Care",
  "bush trimming": "Landscaping / Lawn Care",
  "stump removal": "Landscaping / Lawn Care",
  "stump grinding": "Landscaping / Lawn Care",
  "leaf removal": "Landscaping / Lawn Care",
  "yard cleanup": "Landscaping / Lawn Care",
  "garden design": "Landscaping / Lawn Care",
  "garden maintenance": "Landscaping / Lawn Care",
  
  // More Contractors - Granular
  "garage door repair": "Contractors & Construction",
  "garage door installation": "Contractors & Construction",
  "overhead door": "Contractors & Construction",
  "screen repair": "Contractors & Construction",
  "screen enclosure": "Contractors & Construction",
  "porch": "Contractors & Construction",
  "sunroom": "Contractors & Construction",
  "pergola": "Contractors & Construction",
  "gazebo": "Contractors & Construction",
  "shed": "Contractors & Construction",
  "barn": "Contractors & Construction",
  "pole barn": "Contractors & Construction",
  "carport": "Contractors & Construction",
  "awning": "Contractors & Construction",
  "gutter cleaning": "Contractors & Construction",
  "gutter installation": "Contractors & Construction",
  "gutter guard": "Contractors & Construction",
  "downspout": "Contractors & Construction",
  "french drain": "Contractors & Construction",
  "sump pump": "Contractors & Construction",
  "crawl space": "Contractors & Construction",
  "crawl space encapsulation": "Contractors & Construction",
  "mold remediation": "Contractors & Construction",
  "water damage": "Contractors & Construction",
  "fire damage": "Contractors & Construction",
  "restoration": "Contractors & Construction",
  "disaster restoration": "Contractors & Construction",
  "servpro": "Contractors & Construction",
  "carpet installer": "Contractors & Construction",
  "hardwood floor": "Contractors & Construction",
  "laminate floor": "Contractors & Construction",
  "vinyl floor": "Contractors & Construction",
  "tile installer": "Contractors & Construction",
  "backsplash": "Contractors & Construction",
  "shower tile": "Contractors & Construction",
  "bathtub refinishing": "Contractors & Construction",
  "tub reglazing": "Contractors & Construction",
  "cabinet refinishing": "Contractors & Construction",
  "cabinet painting": "Contractors & Construction",
  "granite": "Contractors & Construction",
  "quartz": "Contractors & Construction",
  "marble": "Contractors & Construction",
  "stone fabrication": "Contractors & Construction",
  "closet organizer": "Contractors & Construction",
  "closet system": "Contractors & Construction",
  "murphy bed": "Contractors & Construction",
  "custom furniture": "Contractors & Construction",
  "woodworker": "Contractors & Construction",
  "carpenter": "Contractors & Construction",
  "trim carpenter": "Contractors & Construction",
  "crown molding": "Contractors & Construction",
  "wainscoting": "Contractors & Construction",
  "shiplap": "Contractors & Construction",
  "barn door": "Contractors & Construction",
  "door installation": "Contractors & Construction",
  "door replacement": "Contractors & Construction",
  "storm door": "Contractors & Construction",
  "sliding door": "Contractors & Construction",
  "french door": "Contractors & Construction",
  "window installer": "Contractors & Construction",
  "window repair": "Contractors & Construction",
  "skylight": "Contractors & Construction",
  "attic insulation": "Contractors & Construction",
  "blown insulation": "Contractors & Construction",
  "spray foam": "Contractors & Construction",
  "radiant barrier": "Contractors & Construction",
  "weatherization": "Contractors & Construction",
  "energy audit": "Contractors & Construction",
  "home energy": "Contractors & Construction",
  "solar installer": "Contractors & Construction",
  "solar company": "Contractors & Construction",
  "battery storage": "Contractors & Construction",
  "tesla powerwall": "Contractors & Construction",
  "metal roof": "Contractors & Construction",
  "shingle roof": "Contractors & Construction",
  "flat roof": "Contractors & Construction",
  "roof repair": "Roofing",
  "roof replacement": "Roofing",
  "roof inspection": "Roofing",
  "roof leak": "Roofing",
  "roofer": "Roofing",
  "commercial roofing": "Roofing",
  "residential roofing": "Roofing",
  
  // More Plumbing - Granular
  "plumber": "Plumbing",
  "plumbing company": "Plumbing",
  "emergency plumber": "Plumbing",
  "24 hour plumber": "Plumbing",
  "drain cleaning": "Plumbing",
  "clogged drain": "Plumbing",
  "sewer line": "Plumbing",
  "sewer repair": "Plumbing",
  "sewer cleaning": "Plumbing",
  "hydro jetting": "Plumbing",
  "pipe repair": "Plumbing",
  "pipe replacement": "Plumbing",
  "repiping": "Plumbing",
  "water line": "Plumbing",
  "water main": "Plumbing",
  "gas line": "Plumbing",
  "gas leak": "Plumbing",
  "tankless water heater": "Plumbing",
  "hot water heater": "Plumbing",
  "water softener": "Plumbing",
  "water filtration": "Plumbing",
  "water treatment": "Plumbing",
  "reverse osmosis": "Plumbing",
  "faucet repair": "Plumbing",
  "toilet repair": "Plumbing",
  "garbage disposal": "Plumbing",
  "slab leak": "Plumbing",
  "leak detection": "Plumbing",
  "backflow testing": "Plumbing",
  "backflow preventer": "Plumbing",
  
  // More HVAC - Granular
  "hvac company": "HVAC",
  "hvac repair": "HVAC",
  "hvac installation": "HVAC",
  "hvac maintenance": "HVAC",
  "ac repair": "HVAC",
  "ac installation": "HVAC",
  "ac replacement": "HVAC",
  "ac service": "HVAC",
  "air conditioner": "HVAC",
  "central air": "HVAC",
  "mini split": "HVAC",
  "ductless": "HVAC",
  "heat pump": "HVAC",
  "furnace repair": "HVAC",
  "furnace installation": "HVAC",
  "furnace replacement": "HVAC",
  "boiler": "HVAC",
  "boiler repair": "HVAC",
  "radiant heat": "HVAC",
  "duct cleaning": "HVAC",
  "duct work": "HVAC",
  "duct repair": "HVAC",
  "air quality": "HVAC",
  "air purifier": "HVAC",
  "humidifier": "HVAC",
  "dehumidifier": "HVAC",
  "thermostat": "HVAC",
  "smart thermostat": "HVAC",
  "nest": "HVAC",
  "ecobee": "HVAC",
  "refrigeration": "HVAC",
  "commercial hvac": "HVAC",
  "hvac contractor": "HVAC",
  
  // More Electrical - Granular
  "electrician": "Electricians",
  "electrical contractor": "Electricians",
  "electrical repair": "Electricians",
  "electrical installation": "Electricians",
  "electrical panel": "Electricians",
  "breaker box": "Electricians",
  "fuse box": "Electricians",
  "panel upgrade": "Electricians",
  "200 amp service": "Electricians",
  "outlet repair": "Electricians",
  "outlet installation": "Electricians",
  "gfci": "Electricians",
  "light fixture": "Electricians",
  "ceiling fan": "Electricians",
  "recessed lighting": "Electricians",
  "can lights": "Electricians",
  "led lighting": "Electricians",
  "landscape lighting": "Electricians",
  "security lighting": "Electricians",
  "motion sensor": "Electricians",
  "smoke detector": "Electricians",
  "carbon monoxide detector": "Electricians",
  "whole house generator": "Electricians",
  "standby generator": "Electricians",
  "transfer switch": "Electricians",
  "surge protector": "Electricians",
  "whole house surge": "Electricians",
  "hot tub wiring": "Electricians",
  "pool wiring": "Electricians",
  "ev charging": "Electricians",
  "electric car charger": "Electricians",
  "commercial electrician": "Electricians",
  "industrial electrician": "Electricians",
  
  // More Pest Control - Granular
  "pest control": "Pest Control",
  "exterminator": "Pest Control",
  "termite": "Pest Control",
  "termite inspection": "Pest Control",
  "termite treatment": "Pest Control",
  "bed bug": "Pest Control",
  "bed bugs": "Pest Control",
  "roach": "Pest Control",
  "cockroach": "Pest Control",
  "ant control": "Pest Control",
  "spider control": "Pest Control",
  "wasp removal": "Pest Control",
  "bee removal": "Pest Control",
  "hornet": "Pest Control",
  "mosquito control": "Pest Control",
  "mosquito spray": "Pest Control",
  "tick control": "Pest Control",
  "flea control": "Pest Control",
  "rodent control": "Pest Control",
  "mouse control": "Pest Control",
  "rat control": "Pest Control",
  "wildlife removal": "Pest Control",
  "animal removal": "Pest Control",
  "raccoon removal": "Pest Control",
  "squirrel removal": "Pest Control",
  "bat removal": "Pest Control",
  "snake removal": "Pest Control",
  "bird control": "Pest Control",
  "pigeon control": "Pest Control",
  
  // More Pool Services - Granular
  "pool service": "Contractors & Construction",
  "pool cleaning": "Contractors & Construction",
  "pool maintenance": "Contractors & Construction",
  "pool repair": "Contractors & Construction",
  "pool pump": "Contractors & Construction",
  "pool filter": "Contractors & Construction",
  "pool heater": "Contractors & Construction",
  "pool equipment": "Contractors & Construction",
  "pool resurfacing": "Contractors & Construction",
  "pool plaster": "Contractors & Construction",
  "pool tile": "Contractors & Construction",
  "pool deck": "Contractors & Construction",
  "pool cage": "Contractors & Construction",
  "pool screen": "Contractors & Construction",
  "pool builder": "Contractors & Construction",
  "pool construction": "Contractors & Construction",
  "pool": "Contractors & Construction",
  "hot tub service": "Pool Services",
  "spa service": "Pool Services",
  "hot tub repair": "Pool Services",
  
  // More Automotive - Granular
  "car": "Automotive",
  "cars": "Automotive",
  "automotive": "Automotive",
  "vehicle": "Automotive",
  "vehicles": "Automotive",
  "mechanic": "Auto Repair / Mechanic",
  "auto repair": "Auto Repair / Mechanic",
  "car repair": "Auto Repair / Mechanic",
  "auto shop": "Auto Repair / Mechanic",
  "brake repair": "Auto Repair / Mechanic",
  "brake service": "Auto Repair / Mechanic",
  "brake pads": "Auto Repair / Mechanic",
  "tire shop": "Auto Repair / Mechanic",
  "tire rotation": "Auto Repair / Mechanic",
  "tire alignment": "Auto Repair / Mechanic",
  "wheel alignment": "Auto Repair / Mechanic",
  "suspension": "Auto Repair / Mechanic",
  "shock absorber": "Auto Repair / Mechanic",
  "struts": "Auto Repair / Mechanic",
  "muffler": "Auto Repair / Mechanic",
  "exhaust": "Auto Repair / Mechanic",
  "catalytic converter": "Auto Repair / Mechanic",
  "engine repair": "Auto Repair / Mechanic",
  "engine rebuild": "Auto Repair / Mechanic",
  "timing belt": "Auto Repair / Mechanic",
  "head gasket": "Auto Repair / Mechanic",
  "radiator": "Auto Repair / Mechanic",
  "coolant flush": "Auto Repair / Mechanic",
  "ac recharge": "Auto Repair / Mechanic",
  "auto ac": "Auto Repair / Mechanic",
  "car ac": "Auto Repair / Mechanic",
  "check engine light": "Auto Repair / Mechanic",
  "diagnostic": "Auto Repair / Mechanic",
  "tune up": "Auto Repair / Mechanic",
  "state inspection": "Auto Repair / Mechanic",
  "emissions test": "Auto Repair / Mechanic",
  "smog check": "Auto Repair / Mechanic",
  
  // More Auto Detailing - Granular
  "car detailing": "Auto Detailing",
  "auto detailing": "Auto Detailing",
  "mobile detailing": "Auto Detailing",
  "paint correction": "Auto Detailing",
  "buffing": "Auto Detailing",
  "polishing": "Auto Detailing",
  "waxing": "Auto Detailing",
  "interior detailing": "Auto Detailing",
  "leather cleaning": "Auto Detailing",
  "upholstery cleaning": "Auto Detailing",
  "odor removal": "Auto Detailing",
  "headlight restoration": "Auto Detailing",
  "ppf": "Auto Detailing",
  "clear bra": "Auto Detailing",
  "vinyl wrap": "Auto Detailing",
  "car wrap": "Auto Detailing",
  "chrome delete": "Auto Detailing",
  
  // More Cleaning Services - Granular
  "cleaning company": "Cleaning Services",
  "cleaning service": "Cleaning Services",
  "house cleaner": "Cleaning Services",
  "residential cleaning": "Cleaning Services",
  "deep cleaning": "Cleaning Services",
  "move out cleaning": "Cleaning Services",
  "move in cleaning": "Cleaning Services",
  "post construction cleaning": "Cleaning Services",
  "airbnb cleaning": "Cleaning Services",
  "vacation rental cleaning": "Cleaning Services",
  
  // More Dental - Granular
  "dentist": "Dental",
  "dental office": "Dental",
  "dental clinic": "Dental",
  "family dentist": "Dental",
  "cosmetic dentist": "Dental",
  "teeth whitening": "Dental",
  "veneers": "Dental",
  "dental implants": "Dental",
  "implant dentist": "Dental",
  "dentures": "Dental",
  "root canal": "Dental",
  "endodontist": "Dental",
  "crown": "Dental",
  "dental crown": "Dental",
  "bridge": "Dental",
  "tooth extraction": "Dental",
  "wisdom teeth": "Dental",
  "oral surgery": "Dental",
  "oral surgeon": "Dental",
  "periodontist": "Dental",
  "gum disease": "Dental",
  "invisalign": "Dental",
  "clear aligners": "Dental",
  "braces": "Dental",
  "orthodontist": "Dental",
  "pediatric dentist": "Dental",
  "kids dentist": "Dental",
  "emergency dentist": "Dental",
  "sedation dentist": "Dental",
  "sleep dentistry": "Dental",
  
  // More Salon/Beauty - Granular
  "salon": "Salon / Beauty / Spa",
  "beauty salon": "Salon / Beauty / Spa",
  "hair stylist": "Salon / Beauty / Spa",
  "hairdresser": "Salon / Beauty / Spa",
  "haircut": "Salon / Beauty / Spa",
  "hair color": "Salon / Beauty / Spa",
  "hair coloring": "Salon / Beauty / Spa",
  "highlights": "Salon / Beauty / Spa",
  "balayage": "Salon / Beauty / Spa",
  "ombre": "Salon / Beauty / Spa",
  "keratin treatment": "Salon / Beauty / Spa",
  "brazilian blowout": "Salon / Beauty / Spa",
  "hair extensions": "Salon / Beauty / Spa",
  "barbershop": "Salon / Beauty / Spa",
  "mens haircut": "Salon / Beauty / Spa",
  "fade": "Salon / Beauty / Spa",
  "beard trim": "Salon / Beauty / Spa",
  "hot shave": "Salon / Beauty / Spa",
  "nails": "Salon / Beauty / Spa",
  "manicure": "Salon / Beauty / Spa",
  "pedicure": "Salon / Beauty / Spa",
  "gel nails": "Salon / Beauty / Spa",
  "acrylic nails": "Salon / Beauty / Spa",
  "nail art": "Salon / Beauty / Spa",
  "lash extensions": "Salon / Beauty / Spa",
  "eyelash extensions": "Salon / Beauty / Spa",
  "lash lift": "Salon / Beauty / Spa",
  "brow lamination": "Salon / Beauty / Spa",
  "eyebrow threading": "Salon / Beauty / Spa",
  "microblading": "Salon / Beauty / Spa",
  "permanent makeup": "Salon / Beauty / Spa",
  "tattooed eyebrows": "Salon / Beauty / Spa",
  "spray tan": "Salon / Beauty / Spa",
  "tanning salon": "Salon / Beauty / Spa",
  "facial": "Salon / Beauty / Spa",
  "skin care": "Salon / Beauty / Spa",
  "skincare": "Salon / Beauty / Spa",
  "chemical peel": "Salon / Beauty / Spa",
  "microdermabrasion": "Salon / Beauty / Spa",
  "hydrafacial": "Salon / Beauty / Spa",
  "day spa": "Salon / Beauty / Spa",
  "massage therapist": "Salon / Beauty / Spa",
  "deep tissue massage": "Salon / Beauty / Spa",
  "swedish massage": "Salon / Beauty / Spa",
  "hot stone massage": "Salon / Beauty / Spa",
  "couples massage": "Salon / Beauty / Spa",
  "prenatal massage": "Salon / Beauty / Spa",
  
  // More Veterinary/Pet - Granular
  "veterinarian": "Veterinary / Pet Services",
  "vet clinic": "Veterinary / Pet Services",
  "animal clinic": "Veterinary / Pet Services",
  "pet hospital": "Veterinary / Pet Services",
  "emergency vet": "Veterinary / Pet Services",
  "24 hour vet": "Veterinary / Pet Services",
  "cat vet": "Veterinary / Pet Services",
  "dog vet": "Veterinary / Pet Services",
  "exotic vet": "Veterinary / Pet Services",
  "bird vet": "Veterinary / Pet Services",
  "reptile vet": "Veterinary / Pet Services",
  "pet vaccinations": "Veterinary / Pet Services",
  "pet spay": "Veterinary / Pet Services",
  "pet neuter": "Veterinary / Pet Services",
  "pet dental": "Veterinary / Pet Services",
  "pet surgery": "Veterinary / Pet Services",
  "pet boarding": "Veterinary / Pet Services",
  "dog boarding": "Veterinary / Pet Services",
  "cat boarding": "Veterinary / Pet Services",
  "kennel": "Veterinary / Pet Services",
  "doggy daycare": "Veterinary / Pet Services",
  "dog daycare": "Veterinary / Pet Services",
  "pet sitting": "Veterinary / Pet Services",
  "dog sitting": "Veterinary / Pet Services",
  "cat sitting": "Veterinary / Pet Services",
  "dog walker": "Veterinary / Pet Services",
  "dog walking": "Veterinary / Pet Services",
  "pet groomer": "Veterinary / Pet Services",
  "dog groomer": "Veterinary / Pet Services",
  "cat groomer": "Veterinary / Pet Services",
  "mobile pet grooming": "Veterinary / Pet Services",
  "dog trainer": "Veterinary / Pet Services",
  "dog training": "Veterinary / Pet Services",
  "puppy training": "Veterinary / Pet Services",
  "obedience training": "Veterinary / Pet Services",
  "pet store": "Veterinary / Pet Services",
  "pet supply": "Veterinary / Pet Services",
  "pet food": "Veterinary / Pet Services",
  
  // More Fitness - Granular
  "fitness center": "Fitness / Gym",
  "health club": "Fitness / Gym",
  "workout": "Fitness / Gym",
  "exercise": "Fitness / Gym",
  "weight training": "Fitness / Gym",
  "strength training": "Fitness / Gym",
  "cardio": "Fitness / Gym",
  "spin class": "Fitness / Gym",
  "cycling class": "Fitness / Gym",
  "boot camp": "Fitness / Gym",
  "hiit": "Fitness / Gym",
  "orange theory": "Fitness / Gym",
  "f45": "Fitness / Gym",
  "barre": "Fitness / Gym",
  "zumba": "Fitness / Gym",
  "aerobics": "Fitness / Gym",
  "kickboxing": "Fitness / Gym",
  "boxing": "Fitness / Gym",
  "mma": "Fitness / Gym",
  "bjj": "Fitness / Gym",
  "brazilian jiu jitsu": "Fitness / Gym",
  "muay thai": "Fitness / Gym",
  "krav maga": "Fitness / Gym",
  "hot yoga": "Fitness / Gym",
  "power yoga": "Fitness / Gym",
  "vinyasa": "Fitness / Gym",
  "bikram": "Fitness / Gym",
  "reformer pilates": "Fitness / Gym",
  "mat pilates": "Fitness / Gym",
  "personal training": "Fitness / Gym",
  "fitness trainer": "Fitness / Gym",
  "online trainer": "Fitness / Gym",
  "nutrition coach": "Fitness / Gym",
  "meal planning": "Fitness / Gym",
  
  // More Food & Dining - Granual
  "restaurant": "Restaurants / Cafes",
  "diner": "Restaurants / Cafes",
  "bistro": "Restaurants / Cafes",
  "eatery": "Restaurants / Cafes",
  "grill": "Restaurants / Cafes",
  "steakhouse": "Restaurants / Cafes",
  "seafood": "Restaurants / Cafes",
  "sushi": "Restaurants / Cafes",
  "japanese": "Restaurants / Cafes",
  "chinese": "Restaurants / Cafes",
  "thai": "Restaurants / Cafes",
  "vietnamese": "Restaurants / Cafes",
  "pho": "Restaurants / Cafes",
  "indian": "Restaurants / Cafes",
  "mexican": "Restaurants / Cafes",
  "taco": "Restaurants / Cafes",
  "burrito": "Restaurants / Cafes",
  "italian": "Restaurants / Cafes",
  "pasta": "Restaurants / Cafes",
  "greek": "Restaurants / Cafes",
  "mediterranean": "Restaurants / Cafes",
  "middle eastern": "Restaurants / Cafes",
  "korean": "Restaurants / Cafes",
  "kbbq": "Restaurants / Cafes",
  "burger": "Restaurants / Cafes",
  "wings": "Restaurants / Cafes",
  "chicken": "Restaurants / Cafes",
  "sandwich shop": "Restaurants / Cafes",
  "deli": "Restaurants / Cafes",
  "sub shop": "Restaurants / Cafes",
  "bagel": "Restaurants / Cafes",
  "brunch": "Restaurants / Cafes",
  "breakfast": "Restaurants / Cafes",
  "pancake": "Restaurants / Cafes",
  "waffle": "Restaurants / Cafes",
  "vegan": "Restaurants / Cafes",
  "vegetarian": "Restaurants / Cafes",
  "healthy food": "Restaurants / Cafes",
  "salad": "Restaurants / Cafes",
  "poke": "Restaurants / Cafes",
  "acai": "Restaurants / Cafes",
  "bubble tea": "Restaurants / Cafes",
  "boba": "Restaurants / Cafes",
  "tea house": "Restaurants / Cafes",
  "sports bar": "Restaurants / Cafes",
  "pub": "Restaurants / Cafes",
  "bar": "Restaurants / Cafes",
  "cocktail bar": "Restaurants / Cafes",
  "wine bar": "Restaurants / Cafes",
  "tapas": "Restaurants / Cafes",
  "fine dining": "Restaurants / Cafes",
  
  // More Retail - Granular
  "antique store": "Retail",
  "antique shop": "Retail",
  "vintage shop": "Retail",
  "thrift store": "Retail",
  "secondhand": "Retail",
  "pawn shop": "Retail",
  "coin shop": "Retail",
  "gold buyer": "Retail",
  "watch repair": "Retail",
  "jewelry repair": "Retail",
  "jeweler": "Retail",
  "mattress store": "Retail",
  "bedding store": "Retail",
  "home decor": "Retail",
  "home goods": "Retail",
  "kitchen store": "Retail",
  "cookware": "Retail",
  "bath store": "Retail",
  "rug store": "Retail",
  "carpet store": "Retail",
  "curtain store": "Retail",
  "blinds store": "Retail",
  "window treatment": "Retail",
  "lighting store": "Retail",
  "lamp store": "Retail",
  "hardware store": "Retail",
  "lumber yard": "Retail",
  "building supply": "Retail",
  "paint store": "Retail",
  "pool supply": "Retail",
  "hot tub store": "Retail",
  "outdoor furniture": "Retail",
  "patio furniture": "Retail",
  "garden center": "Retail",
  "plant nursery": "Retail",
  "flower shop": "Retail",
  "pet store": "Retail",
  "aquarium store": "Retail",
  "fish store": "Retail",
  "bird store": "Retail",
  "feed store": "Retail",
  "tack shop": "Retail",
  "western wear": "Retail",
  "boot store": "Retail",
  "shoe store": "Retail",
  "sneaker store": "Retail",
  "athletic wear": "Retail",
  "uniform store": "Retail",
  "scrub store": "Retail",
  "workwear": "Retail",
  "suit store": "Retail",
  "tuxedo": "Retail",
  "bridal shop": "Retail",
  "wedding dress": "Retail",
  "formal wear": "Retail",
  "kids clothing": "Retail",
  "baby store": "Retail",
  "maternity store": "Retail",
  "plus size": "Retail",
  "lingerie": "Retail",
  "swimwear": "Retail",
  "sunglasses": "Retail",
  "optical": "Retail",
  "eyewear": "Retail",
  "hearing aid store": "Retail",
  "medical supply": "Retail",
  "mobility store": "Retail",
  "bike shop": "Retail",
  "bicycle shop": "Retail",
  "ski shop": "Retail",
  "surf shop": "Retail",
  "skate shop": "Retail",
  "golf shop": "Retail",
  "pro shop": "Retail",
  "gun store": "Retail",
  "gun shop": "Retail",
  "firearms": "Retail",
  "ammo": "Retail",
  "archery": "Retail",
  "hunting store": "Retail",
  "fishing store": "Retail",
  "bait shop": "Retail",
  "tackle shop": "Retail",
  "camping store": "Retail",
  "rv dealer": "Retail",
  "boat dealer": "Retail",
  "motorcycle dealer": "Retail",
  "atv dealer": "Retail",
  "powersports": "Retail",
  "comic book store": "Retail",
  "card shop": "Retail",
  "hobby shop": "Retail",
  "craft store": "Retail",
  "fabric store": "Retail",
  "sewing": "Retail",
  "yarn store": "Retail",
  "knitting": "Retail",
  "art supply": "Retail",
  "stationery": "Retail",
  "office supply": "Retail",
  "computer store": "Retail",
  "cell phone store": "Retail",
  "phone store": "Retail",
  "game store": "Retail",
  "video game": "Retail",
  "record store": "Retail",
  "vinyl records": "Retail",
  "guitar shop": "Retail",
  "drum shop": "Retail",
  "piano store": "Retail",
  
  // More Home Services - Granular
  "cleaning lady": "Home Services",
  "housekeeper": "Home Services",
  "domestic help": "Home Services",
  "estate cleaning": "Home Services",
  "hoarding cleanup": "Home Services",
  "biohazard cleanup": "Home Services",
  "crime scene cleanup": "Home Services",
  "estate sale": "Home Services",
  "estate liquidation": "Home Services",
  "downsizing": "Home Services",
  "pack out": "Home Services",
  "packing service": "Home Services",
  "unpacking service": "Home Services",
  "furniture assembly": "Home Services",
  "handyman": "Home Services",
  "odd jobs": "Home Services",
  "honey do list": "Home Services",
  "tv mounting": "Home Services",
  "picture hanging": "Home Services",
  "furniture moving": "Home Services",
  "piano moving": "Home Services",
  "safe moving": "Home Services",
  "hot tub moving": "Home Services",
  "pool table moving": "Home Services",
  "junk hauling": "Home Services",
  "trash removal": "Home Services",
  "debris removal": "Home Services",
  "dumpster rental": "Home Services",
  "roll off": "Home Services",
  "bin rental": "Home Services",
  "shredding": "Home Services",
  "document shredding": "Home Services",
  
  // Employment & Staffing
  "staffing agency": "Employment & Staffing",
  "temp agency": "Employment & Staffing",
  "job placement": "Employment & Staffing",
  "recruiting": "Employment & Staffing",
  "recruiter": "Employment & Staffing",
  "headhunter": "Employment & Staffing",
  "executive search": "Employment & Staffing",
  "job fair": "Employment & Staffing",
  "career services": "Employment & Staffing",
  "employment agency": "Employment & Staffing",
  "hiring": "Employment & Staffing",
  "job board": "Employment & Staffing",
};

// Helper function to resolve synonym to category
export function resolveSynonym(searchTerm: string): { mappedTo: string; isL2: boolean } | null {
  const term = searchTerm.toLowerCase().trim();
  const mapped = synonymMap[term];
  if (!mapped) return null;
  
  // Check if it maps to an L2 category
  for (const category of benchmarkData.categories) {
    if (category.l1 === mapped) {
      return { mappedTo: mapped, isL2: false };
    }
    for (const sub of category.subcategories) {
      if (sub.l2 === mapped) {
        return { mappedTo: mapped, isL2: true };
      }
    }
  }
  
  return { mappedTo: mapped, isL2: false };
}

// Helper function to format numbers
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'K';
  }
  return num.toLocaleString();
}

// Helper function to format percentage
export function formatPercent(decimal: number): string {
  return (decimal * 100).toFixed(1) + '%';
}

// Helper function to format currency
export function formatCurrency(num: number): string {
  return '$' + num.toFixed(2);
}

// Industry-specific talking point templates that feel customized and expert
const industryTalkingPoints: Record<string, {
  aboveFleet: string;
  aboveMeta: string;
  atMeta: string;
}> = {
  // L1 PARENT CATEGORIES
  "Contractors & Construction": {
    aboveFleet: `Contractors & Construction is our strongest vertical — {ctr}% CTR across the category. Homeowners love scrolling through renovation content, before/after photos, and project showcases. This is exactly what performs on Facebook and Instagram.`,
    aboveMeta: `Contractors at {ctr}% CTR. From general contractors to roofers, plumbers to electricians — these businesses thrive on social because the work is visual, the need is universal, and trust matters. Social ads build that trust.`,
    atMeta: `Contractors perform consistently well on social. Every homeowner eventually needs these services, and staying visible in their feed means you're the first call when that need arises.`
  },
  "Business & Professional Services": {
    aboveFleet: `Professional services at {ctr}% CTR — better than you might expect for "boring" businesses. Legal, financial, insurance — these are high-trust decisions. Social ads build familiarity so when someone needs these services, your client feels like the established, trustworthy choice.`,
    aboveMeta: `{ctr}% CTR for professional services. People don't shop for lawyers or accountants until they need one. Social ads keep your client visible so when that moment comes, they're the known name in the community.`,
    atMeta: `Professional services are trust businesses. People choose based on reputation and familiarity. Social ads build that presence over time so your client is top-of-mind when the need arises.`
  },
  "Health & Wellness": {
    aboveFleet: `Health and wellness at {ctr}% CTR — one of our best-performing categories. From dentists to gyms, chiropractors to salons, these businesses offer visual, aspirational content that people actually want to see in their feed.`,
    aboveMeta: `{ctr}% CTR for health and wellness. People care about feeling good and looking good — and they engage with content that inspires those goals. Your client's services tap directly into that motivation.`,
    atMeta: `Health and wellness content resonates on social because it's aspirational. People follow fitness accounts, beauty trends, and wellness tips. Your client's content fits naturally into what people are already engaging with.`
  },
  "Automotive": {
    aboveFleet: `Automotive at {ctr}% CTR. Whether it's auto repair, detailing, or dealerships — car owners are passionate about their vehicles. Trust matters for mechanics, and visual transformations drive engagement for detailers.`,
    aboveMeta: `{ctr}% CTR for automotive. Car owners need services regularly — oil changes, repairs, detailing. Social ads keep your client visible so they're the trusted choice when that check engine light comes on.`,
    atMeta: `Automotive services benefit from ongoing visibility. People need mechanics they trust and detailers who do quality work. Social ads build that familiarity over time.`
  },
  "Food & Dining": {
    aboveFleet: `Food & Dining has the highest engagement in our portfolio — {ctr}% CTR. Food photography is irresistible content. When someone sees a delicious dish at 4pm, you've just influenced their dinner plans.`,
    aboveMeta: `{ctr}% CTR — food content performs exceptionally well on social. People make dining decisions daily, often impulsively. A mouthwatering photo in their feed can drive them through your client's door that same day.`,
    atMeta: `Food content is made for social media. People love seeing delicious dishes, cozy coffee shops, and inviting restaurants. Your client's best dishes and drinks market themselves.`
  },
  "Retail": {
    aboveFleet: `Retail at {ctr}% CTR. Local shops, boutiques, and specialty stores thrive on social when they showcase unique products and the personality behind the business. It's about being the interesting local alternative to Amazon.`,
    aboveMeta: `{ctr}% CTR for retail. Local shops compete by being personal and unique. Social ads showcase products, tell the story, and remind the community why shopping local matters.`,
    atMeta: `Retail businesses use social to stay visible and relevant. Showcasing new arrivals, sales, and the personality behind the business keeps customers coming back.`
  },
  "Home Services": {
    aboveFleet: `Home Services at {ctr}% CTR. Cleaning, moving, junk removal — these are services people need regularly. Visual before/after content and trustworthy team photos build the familiarity that drives calls.`,
    aboveMeta: `{ctr}% CTR for home services. These are trust-based, in-your-home businesses. Social ads build that comfort level so when someone needs help, they reach out to the company they feel they know.`,
    atMeta: `Home services benefit from consistent visibility. People hire cleaners, movers, and organizers they feel comfortable with. Social ads build that trust over time.`
  },
  "Arts & Entertainment": {
    aboveFleet: `Arts & Entertainment at {ctr}% CTR. Musicians, artists, theaters, and entertainment venues have naturally engaging content. People follow what entertains them, and social is the perfect platform.`,
    aboveMeta: `{ctr}% CTR for arts and entertainment. This content is made for social — people actively seek out entertainment, events, and creative content in their feeds.`,
    atMeta: `Arts and entertainment content naturally engages audiences. Social ads promote upcoming shows, showcase talent, and build a following of fans and patrons.`
  },
  "Travel & Recreation": {
    aboveFleet: `Travel & Recreation at {ctr}% CTR. Vacation rentals, tour operators, recreational facilities — this is aspirational content that makes people dream and plan. Social is where trip inspiration begins.`,
    aboveMeta: `{ctr}% CTR for travel and recreation. People scroll social dreaming about their next adventure. Beautiful destination photos and activity showcases drive bookings.`,
    atMeta: `Travel content performs well because it's aspirational. People love seeing destinations and experiences that inspire their next trip or weekend activity.`
  },
  "Education & Childcare": {
    aboveFleet: `Education & Childcare at {ctr}% CTR. Parents are highly engaged on social and make big decisions about where to send their kids. Trust, safety, and quality are the messages that resonate.`,
    aboveMeta: `{ctr}% CTR for education and childcare. Parents research extensively. Social ads build familiarity with the school, daycare, or tutoring center so it feels like the trusted choice.`,
    atMeta: `Parents make careful decisions about their children's education and care. Social ads build awareness and trust over time so your client is part of the consideration set.`
  },
  "Events & Photography": {
    aboveFleet: `Events & Photography at {ctr}% CTR. Photographers, DJs, event planners — these businesses have visually stunning work to showcase. Social is the perfect portfolio platform.`,
    aboveMeta: `{ctr}% CTR for events and photography. People planning weddings, parties, and events actively search for vendors on social. Beautiful work samples drive inquiries.`,
    atMeta: `Events and photography businesses thrive on visual platforms. Showcasing past work, happy clients, and behind-the-scenes content builds the portfolio that drives bookings.`
  },
  "Senior & Home Care": {
    aboveFleet: `Senior & Home Care at {ctr}% CTR. Adult children making care decisions for parents are highly engaged. Trust, compassion, and quality of care are the messages that resonate.`,
    aboveMeta: `{ctr}% CTR for senior care. Families research care options extensively. Social ads showcase the caring staff, comfortable facilities, and happy residents that build confidence.`,
    atMeta: `Senior care decisions are emotional and trust-based. Social ads build familiarity with the caregivers and environment so families feel comfortable choosing your client.`
  },
  "Nonprofit & Community": {
    aboveFleet: `Nonprofit & Community organizations at {ctr}% CTR. Mission-driven content resonates with supporters. Social ads build awareness, drive donations, and recruit volunteers.`,
    aboveMeta: `{ctr}% CTR for nonprofits. People want to support causes they care about. Social ads tell the story, show the impact, and make it easy to get involved.`,
    atMeta: `Nonprofit content builds community and connection. Social ads share the mission, celebrate wins, and keep supporters engaged with the cause.`
  },
  "Agriculture & Outdoor Services": {
    aboveFleet: `Agriculture & Outdoor Services at {ctr}% CTR. Farms, nurseries, and outdoor specialists serve passionate customers. Seasonal content and beautiful outdoor imagery drive engagement.`,
    aboveMeta: `{ctr}% CTR for agriculture and outdoor services. People who care about their land and gardens are engaged on social. Seasonal tips and beautiful property photos resonate.`,
    atMeta: `Agriculture and outdoor services connect with customers who care about their property. Social ads showcase expertise and build relationships with the local community.`
  },
  "Employment & Staffing": {
    aboveFleet: `Employment & Staffing at {ctr}% CTR. Job seekers are active on social, and employers want to reach them. Recruitment campaigns and employer branding content perform well.`,
    aboveMeta: `{ctr}% CTR for staffing. People looking for jobs or career changes are on social. Your client's opportunities get in front of qualified candidates in their market.`,
    atMeta: `Staffing and recruitment benefit from social visibility. Job seekers browse opportunities in their feed, and employer branding content attracts quality candidates.`
  },
  
  // L2 SUBCATEGORIES
  "General Contractors / Home Improvement": {
    aboveFleet: `Home improvement is one of our strongest verticals — contractors see a {ctr}% CTR because homeowners love scrolling through renovation content. Before/after photos and project showcases are exactly what people engage with on Facebook and Instagram.`,
    aboveMeta: `Contractors are a natural fit for social. At {ctr}% CTR, your projects will get in front of homeowners who are actively dreaming about their next renovation — and when they're ready, you'll be top of mind.`,
    atMeta: `Contractor content performs well on social because it's visual and aspirational. We're building brand awareness with homeowners in your area so when they need a project done, they think of you first.`
  },
  "Plumbing": {
    aboveFleet: `Plumbers crush it on social — {ctr}% CTR. It's not sexy, but everyone needs a plumber eventually. We keep your name in front of homeowners so when that pipe bursts at 2am, they know exactly who to call.`,
    aboveMeta: `At {ctr}% CTR, your plumbing business is getting noticed. Most people don't think about plumbers until there's a problem — social ads make sure you're the first name they remember when that emergency hits.`,
    atMeta: `Plumbing is an essential service, and social ads keep you top-of-mind in your community. When someone's water heater fails or they spot a leak, they'll call the plumber they've been seeing in their feed.`
  },
  "HVAC": {
    aboveFleet: `HVAC has natural seasonality that works perfectly with social ads — {ctr}% CTR. When it's 95 degrees or 15 degrees, everyone's thinking about their comfort. We time campaigns to hit right before those peaks.`,
    aboveMeta: `{ctr}% CTR for HVAC because comfort is universal. Nobody wants to sweat through summer or freeze in winter. Your ads remind them to get their system checked before it becomes an emergency.`,
    atMeta: `HVAC is all about timing. Social ads build awareness year-round so when the first heat wave or cold snap hits, homeowners already know who to call for service.`
  },
  "Electricians": {
    aboveFleet: `Electricians see {ctr}% CTR because safety messaging resonates. "Is your panel up to code?" gets attention. Plus, modern upgrades like EV chargers and smart home wiring tap into what homeowners want.`,
    aboveMeta: `At {ctr}% CTR, your electrical business is connecting with homeowners. Safety concerns drive action, and new tech like EV charging and whole-home generators give you premium services to promote.`,
    atMeta: `Electrical work is trust-based — people want someone reliable in their home. Social ads build that familiarity over time so when they need an electrician, they feel like they already know you.`
  },
  "Roofing": {
    aboveFleet: `Roofing at {ctr}% CTR — and it spikes after every storm. Drone footage of completed roofs creates stunning content, and "free inspection" offers drive leads. It's a high-ticket service with strong social performance.`,
    aboveMeta: `{ctr}% CTR for roofing. It's a considered purchase, so social builds trust over time. When a homeowner sees storm damage or their roof is aging, they'll reach out to the roofer they've been seeing in their feed.`,
    atMeta: `Roofing is a long sales cycle — people don't buy roofs on impulse. Social ads keep you visible so when that 15-year-old roof starts showing its age, you're the trusted name they remember.`
  },
  "Landscaping / Lawn Care": {
    aboveFleet: `Landscaping is made for social — {ctr}% CTR. Curb appeal transformations, lush lawns, beautiful hardscapes. This is the content homeowners actually want to see in their feed.`,
    aboveMeta: `At {ctr}% CTR, your landscaping work is getting noticed. Outdoor living content performs exceptionally well on social because it's aspirational — people see a beautiful yard and want that for themselves.`,
    atMeta: `Landscaping content is naturally engaging. People love seeing transformations and beautiful outdoor spaces. We're putting your best work in front of homeowners who are thinking about their own curb appeal.`
  },
  "Cleaning Services": {
    aboveFleet: `Cleaning services at {ctr}% CTR — before/after photos are irresistible. There's something deeply satisfying about seeing a grimy oven become spotless. That content stops the scroll.`,
    aboveMeta: `{ctr}% CTR because cleaning transformations are satisfying content. Busy homeowners see a sparkling kitchen and immediately think "I need that." It's visual proof of your quality.`,
    atMeta: `Cleaning is a trust business — you're letting someone into your home. Social ads build that familiarity and showcase your work so when someone's ready to hire help, they feel comfortable reaching out.`
  },
  "Dental": {
    aboveFleet: `Dental practices see {ctr}% CTR — smile transformations and a friendly team build trust. Patients choose dentists based on comfort and convenience, and social lets you show off both.`,
    aboveMeta: `At {ctr}% CTR, your dental practice is connecting with patients. People pick their dentist based on feeling — does this office seem friendly? Modern? Social content answers those questions.`,
    atMeta: `Dental decisions are emotional — patients want to feel comfortable. Social ads showcase your team, your office, and happy patients so when someone needs a new dentist, you already feel familiar.`
  },
  "Salon / Beauty / Spa": {
    aboveFleet: `Beauty and salon content IS social media — {ctr}% CTR. Hair transformations, nail art, spa vibes. This is exactly what Instagram was made for. Your work markets itself.`,
    aboveMeta: `{ctr}% CTR because beauty content dominates social. People follow salons for inspiration and trends. When they're ready for a change, you're already their stylist in their mind.`,
    atMeta: `Salon content thrives on social. Hair transformations, trending colors, relaxing spa moments — it's aspirational content that clients love to engage with and share.`
  },
  "Fitness / Gym": {
    aboveFleet: `Fitness at {ctr}% CTR — transformation stories and high-energy class content perform exceptionally well. People scroll social looking for motivation, and your content delivers it.`,
    aboveMeta: `At {ctr}% CTR, your gym is inspiring action. Member transformations, energetic class videos, trainer spotlights — this content motivates people to finally make that change.`,
    atMeta: `Fitness content drives aspirational engagement. People follow gyms and trainers for motivation. When they're ready to commit, you'll be the gym they've been watching.`
  },
  "Veterinary / Pet Services": {
    aboveFleet: `Pet content dominates social media — {ctr}% CTR. Cute animals get engagement. Period. Vet clinics, groomers, and pet services have an endless supply of content that stops the scroll.`,
    aboveMeta: `{ctr}% CTR because pet content is king on social. Pet owners are passionate about their fur babies, and seeing adorable patient photos builds an emotional connection to your practice.`,
    atMeta: `Pet content performs exceptionally well on social. Pet owners love seeing cute animals, and your patient photos build trust and familiarity with your practice.`
  },
  "Restaurants / Cafes": {
    aboveFleet: `Restaurants have the highest CTR in our entire portfolio at {ctr}%. Food photography is irresistible — people see a mouthwatering dish and decide that's what's for dinner tonight.`,
    aboveMeta: `{ctr}% CTR — food content drives action. Someone sees your signature burger at 4pm and you just decided their dinner plans. Social ads turn scrollers into diners.`,
    atMeta: `Food photography performs incredibly well on social. When people see delicious dishes in their feed, it influences where they eat. Your best dishes sell themselves.`
  },
  "Auto Repair / Mechanic": {
    aboveFleet: `Auto repair at {ctr}% CTR — trust is everything in this business. Social ads let you show your shop, your team, and your happy customers. When something goes wrong with their car, they'll call the shop they trust.`,
    aboveMeta: `{ctr}% CTR for auto repair. Car owners are often skeptical of mechanics, so visibility builds trust. When you're in their feed regularly, you become the familiar, trustworthy choice.`,
    atMeta: `Auto repair is a trust business. People worry about getting overcharged. Social ads build familiarity — when car trouble hits, they'll call the shop they feel they know.`
  },
  "Auto Detailing": {
    aboveFleet: `Auto detailing at {ctr}% CTR — the before/after content is addicting. Dirty cars becoming pristine, paint correction reveals, interior deep cleans. This content was made for social media.`,
    aboveMeta: `{ctr}% CTR because detailing transformations are satisfying to watch. Car enthusiasts seek out this content, and regular car owners are impressed by the results.`,
    atMeta: `Detailing content performs well because it's visually satisfying. Before/after transformations showcase your skill and make car owners realize their vehicle needs attention too.`
  },
  "Legal Services": {
    aboveFleet: `Legal services at {ctr}% CTR. People don't want to think about lawyers until they need one — but when they do, they remember the firm that's been building awareness in their community.`,
    aboveMeta: `{ctr}% CTR for legal services. Trust and familiarity matter when choosing an attorney. Social ads keep your firm visible so when someone needs legal help, you're the known name.`,
    atMeta: `Legal decisions are high-stakes and trust-based. Social ads build familiarity over time — when someone faces a legal situation, they reach out to the firm that feels established and trustworthy.`
  },
  "Insurance": {
    aboveFleet: `Insurance at {ctr}% CTR. It's not exciting, but everyone needs it. Social ads keep your agency visible so when someone's policy is up for renewal or they buy a new home, they shop with you.`,
    aboveMeta: `{ctr}% CTR for insurance. People don't think about insurance until they need to — a new car, a home purchase, a life change. Your ads ensure you're part of that consideration.`,
    atMeta: `Insurance is a relationship business. Social ads keep your agency in front of the community so when life changes trigger an insurance need, you're the local expert they think of.`
  },
  "Real Estate": {
    aboveFleet: `Real estate at {ctr}% CTR. Property content is aspirational — people love browsing homes even when they're not buying. When they are ready, you'll be the agent they've been seeing.`,
    aboveMeta: `{ctr}% CTR because real estate content captures attention. Beautiful homes, neighborhood highlights, market updates — it positions you as the local expert.`,
    atMeta: `Real estate is a visibility game. People buy and sell homes infrequently, so staying top-of-mind is crucial. Social ads ensure you're the familiar face when they're ready to move.`
  },
  "Financial / Accounting": {
    aboveFleet: `Financial services at {ctr}% CTR. Tax season, business planning, financial stress — these are real concerns. Your expertise positioned as helpful advice builds trust and drives inquiries.`,
    aboveMeta: `{ctr}% CTR for financial services. People want to feel confident about their money decisions. Educational content and professional positioning turn awareness into consultations.`,
    atMeta: `Financial decisions are trust-based. Social ads build credibility through helpful content and professional visibility. When tax season hits or finances get complex, they'll reach out.`
  },
  "Chiropractic / Physical Therapy": {
    aboveFleet: `Chiropractic and PT at {ctr}% CTR. Many people live with chronic pain and are looking for relief. Social ads position you as the accessible, friendly provider who can help.`,
    aboveMeta: `{ctr}% CTR because wellness content resonates. People want to feel better, and seeing your friendly practice and educational content reduces the intimidation of trying chiropractic or PT.`,
    atMeta: `Chiropractic and PT are about building trust. Social ads show your team, your approach, and patient success stories to help people feel comfortable taking that first step.`
  },
  "Pest Control": {
    aboveFleet: `Pest control at {ctr}% CTR — and it spikes with the seasons. When ants invade in spring or rodents seek warmth in fall, your ads are there. Problem-solution messaging drives action.`,
    aboveMeta: `{ctr}% CTR for pest control. Nobody wants bugs in their home, and the urgency is real. Seasonal campaigns hit when homeowners are already thinking about these problems.`,
    atMeta: `Pest problems are urgent and emotional. Social ads build awareness so when someone spots that ant trail or hears scratching in the walls, they know exactly who to call.`
  }
};

// Generate talking point based on CTR performance with industry-specific messaging
export function generateTalkingPoint(
  industry: string,
  ctr: number,
  fleetAvg: number,
  metaLow: number,
  metaHigh: number
): string | null {
  const ctrPercent = (ctr * 100).toFixed(1);
  
  if (ctr < metaLow) {
    return null; // Don't generate talking point for below benchmark
  }
  
  // Check if we have custom talking points for this industry
  const customPoints = industryTalkingPoints[industry];
  
  if (customPoints) {
    let template: string;
    if (ctr > fleetAvg) {
      template = customPoints.aboveFleet;
    } else if (ctr >= metaHigh) {
      template = customPoints.aboveMeta;
    } else {
      template = customPoints.atMeta;
    }
    return `"${template.replace('{ctr}', ctrPercent)}"`;
  }
  
  // Fallback for industries without custom points
  const metaRange = `${(metaLow * 100).toFixed(0)}–${(metaHigh * 100).toFixed(1)}%`;
  
  if (ctr > fleetAvg) {
    return `"${industry} clients see a ${ctrPercent}% click-through rate with Thryv Social Ads — that's above our overall average and well above typical service business benchmarks of ${metaRange}."`;
  }
  
  if (ctr >= metaHigh) {
    return `"At ${ctrPercent}% CTR, your ${industry.toLowerCase()} business will perform above industry averages. Social ads build the visibility that turns into calls when customers need your services."`;
  }
  
  return `"Social ads build awareness for your ${industry.toLowerCase()} business in the local community. When someone needs your services, you'll be the familiar name they reach out to."`;
}

// Get performance category
export function getPerformanceCategory(
  ctr: number,
  fleetAvg: number,
  metaLow: number,
  metaHigh: number
): 'excellent' | 'good' | 'benchmark' | 'below' {
  if (ctr > fleetAvg) return 'excellent';
  if (ctr >= metaHigh) return 'good';
  if (ctr >= metaLow) return 'benchmark';
  return 'below';
}

// Get industry icon
export function getIndustryIcon(industry: string): string {
  const iconMap: Record<string, string> = {
    'Contractors & Construction': '🏗️',
    'General Contractors / Home Improvement': '🏠',
    'Plumbing': '🔧',
    'HVAC': '❄️',
    'Landscaping / Lawn Care': '🌿',
    'Electricians': '⚡',
    'Roofing': '🏠',
    'Cleaning Services': '🧹',
    'Pest Control': '🐜',
    'Pool Services': '🏊',
    'Business & Professional Services': '💼',
    'Legal Services': '⚖️',
    'Insurance': '🛡️',
    'Financial / Accounting': '📊',
    'Real Estate': '🏡',
    'Marketing / Advertising Agency': '📢',
    'Health & Wellness': '💪',
    'Dental': '🦷',
    'Chiropractic / Physical Therapy': '🩺',
    'Salon / Beauty / Spa': '💅',
    'Veterinary / Pet Services': '🐾',
    'Fitness / Gym': '🏋️',
    'Mental Health / Counseling': '🧠',
    'Food & Dining': '🍽️',
    'Restaurants / Cafes': '☕',
    'Catering / Food Trucks': '🚚',
    'Bakeries': '🥐',
    'Arts & Entertainment': '🎭',
    'Travel & Recreation': '✈️',
    'Travel Agencies / Tour Operators': '🌍',
    'Sports / Recreation Facilities': '⚽',
    'Automotive': '🚗',
    'Auto Repair / Mechanic': '🔩',
    'Auto Detailing': '✨',
    'Towing / Roadside Assistance': '🚛',
    'Education & Childcare': '📚',
    'Events & Photography': '📷',
    'Home Services': '🏠',
    'Retail': '🛍️',
    'Senior & Home Care': '👴',
    'Nonprofit & Community': '❤️',
    'Agriculture & Outdoor Services': '🌾',
    'Employment & Staffing': '💼',
  };
  return iconMap[industry] || '📊';
}
