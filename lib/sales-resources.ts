// Sales Resources Data for Thryv Social Ads Benchmark Tool

export interface PricingTier {
  name: string;
  price: number;
  platforms: string[];
  features: string[];
  bestFor: string;
  campaignTypes: string[];
}

export interface ObjectionHandler {
  objection: string;
  response: string;
  category: 'price' | 'value' | 'timing' | 'competition' | 'trust' | 'technical';
}

export interface PitchScript {
  scenario: string;
  opener: string;
  valueProps: string[];
  closer: string;
  industry?: string;
}

export interface FAQ {
  question: string;
  answer: string;
  category: 'product' | 'pricing' | 'technical' | 'onboarding' | 'reporting' | 'leads';
}

export interface TimelinePhase {
  phase: string;
  title: string;
  timing: string;
  description: string;
  keyPoints: string[];
}

export interface ExpectationItem {
  month: string;
  title: string;
  description: string;
  metrics?: string;
}

// Pricing Tiers
export const pricingTiers: PricingTier[] = [
  {
    name: "Bronze",
    price: 500,
    platforms: ["Facebook"],
    features: [
      "1 ad per quarter on Facebook",
      "Premium placement",
      "Custom ad creative",
      "Geo/Demo/Interest targeting",
      "Monthly performance summary",
      "Direct strategy & support",
      "Traffic campaigns only"
    ],
    bestFor: "Clients who want to dip their toes into social ads",
    campaignTypes: ["Traffic"]
  },
  {
    name: "Silver",
    price: 750,
    platforms: ["Facebook", "Instagram"],
    features: [
      "1 ad per quarter on Facebook & Instagram",
      "Multi-language support (English/Spanish)",
      "Seasonal & event-based targeting",
      "Custom ad creative",
      "Geo/Demo/Interest targeting",
      "Monthly performance summary",
      "Direct strategy & support",
      "Traffic or Lead campaigns"
    ],
    bestFor: "Service pros ready to increase reach and leads",
    campaignTypes: ["Traffic", "Leads"]
  },
  {
    name: "Gold",
    price: 1000,
    platforms: ["Facebook", "Instagram", "LinkedIn"],
    features: [
      "1 ad per quarter on Facebook & Instagram",
      "1 ad per quarter on LinkedIn",
      "Multi-language support (English/Spanish)",
      "Recruitment ad services",
      "Custom ad creative",
      "Geo/Demo/Interest targeting",
      "Monthly performance summary",
      "Direct strategy & support",
      "Traffic or Lead campaigns"
    ],
    bestFor: "Clients who want maximum exposure & pro-level strategy",
    campaignTypes: ["Traffic", "Leads"]
  }
];

// Objection Handlers
export const objectionHandlers: ObjectionHandler[] = [
  // Price Objections
  {
    objection: "That's too expensive for my budget.",
    response: "I understand budget is a concern. Consider this: at $500/month for Bronze, you're getting professionally managed ads with expert targeting — something that would cost $2,000+ to hire an agency or require hours of your own time to learn. Plus, you're reaching 3 billion+ users on Facebook. What's it worth to have your business in front of your ideal customers every day?",
    category: "price"
  },
  {
    objection: "I can boost my own posts for less money.",
    response: "You're right that boosting is cheaper upfront, but here's the difference: boosted posts have limited targeting and are designed for engagement (likes and comments), not business results. Thryv Social Ads are full-featured campaigns with precise targeting by age, location, interests, and behavior — designed to drive actual customers to your business. We handle everything, so you focus on running your business, not learning ad managers.",
    category: "price"
  },
  {
    objection: "I need to think about it / talk to my partner.",
    response: "Absolutely, this is an important decision. While you're thinking it over, consider that every day without social ads is a day your competitors are showing up in front of your potential customers. What specific concerns would you like me to address so you have all the information you need for that conversation?",
    category: "timing"
  },
  // Value Objections
  {
    objection: "I tried social media ads before and they didn't work.",
    response: "I hear that a lot, and it's usually because DIY ads lack the targeting precision and optimization that makes campaigns successful. With Thryv, you get Meta-certified experts managing your campaigns, A/B testing in the first 3 months to find what works, and monthly optimization. What was your previous experience — were you boosting posts or running full ad campaigns?",
    category: "value"
  },
  {
    objection: "I don't think my customers are on social media.",
    response: "You might be surprised — there are 3 billion+ people on Facebook and 2 billion+ on Instagram. They spend an average of 30+ minutes per day on these platforms. 54% of consumers research products on social media before buying. Your customers are there; the question is whether they're seeing you or your competitors.",
    category: "value"
  },
  {
    objection: "I already have a website / SEO, why do I need this?",
    response: "Great question! SEO is a long-term play — it takes months to build rankings. Social Ads fill that gap with immediate visibility while your SEO grows. Plus, they work together: Social Ads build brand recognition so when people search for your services, they recognize your name and are more likely to click. It's full-funnel marketing.",
    category: "value"
  },
  {
    objection: "My business runs on referrals, I don't need ads.",
    response: "Referrals are gold — and social ads can amplify them. When someone refers you, the first thing that person does is look you up online. If they see your professional ads in their Facebook feed, it reinforces that referral and builds trust before they even call. Social ads make your referrals close faster.",
    category: "value"
  },
  // Competition Objections
  {
    objection: "I can hire someone cheaper on Fiverr / use an agency.",
    response: "You can, but here's what you get with Thryv: Meta-certified experts, no learning curve, campaigns tailored to your specific business, and a partner who understands small business marketing. Cheap freelancers often use cookie-cutter approaches. Agencies charge $2,000+ monthly. With Thryv, you get agency-quality at a fraction of the cost, fully managed.",
    category: "competition"
  },
  {
    objection: "I'm already working with another marketing company.",
    response: "That's great that you're investing in marketing! Social Ads actually complement other marketing efforts — they boost the performance of SEO, PPC, and even traditional marketing by building brand awareness. Many of our best-performing clients stack Social Ads with their existing marketing. What are they currently doing for your social presence?",
    category: "competition"
  },
  // Trust Objections
  {
    objection: "How do I know this will actually work?",
    response: "Great question. Our Thryv Social Ads clients average a 2.4% click-through rate — that's well above the 1-1.5% industry benchmark for service businesses on Meta. You'll get monthly performance reports showing exactly how your ads perform. Plus, we A/B test for the first 3 months to optimize what works best for your specific business.",
    category: "trust"
  },
  {
    objection: "I don't understand social media advertising.",
    response: "That's exactly why this product exists. You don't need to understand it — we handle everything. You answer a few questions about your business, and our experts create the ads, set up the targeting, and optimize the campaigns. You just review the monthly reports and watch your visibility grow.",
    category: "trust"
  },
  // Technical Objections
  {
    objection: "I don't have a Facebook Business Page.",
    response: "No problem — we can help guide you through setting one up, or that can be part of the onboarding process. A Facebook Business Page is free and essential for any local business today. It's how customers find your hours, reviews, and contact info.",
    category: "technical"
  },
  {
    objection: "I don't have good photos or videos for ads.",
    response: "You don't need professional photography. Authentic photos of your real work, team, and happy customers actually perform better than stock photos. Our team creates the ad creative for you — we just need some basic images of your business. Even smartphone photos work great.",
    category: "technical"
  },
  {
    objection: "What if I want to change my ad or targeting?",
    response: "Easy — just email ThryvSocialAds@thryv.com and requests are typically completed within 24 business hours. You can request changes to your creative, messaging, or targeting anytime. Plus, you'll get a preview of your ad before it goes live.",
    category: "technical"
  }
];

// Quick Pitch Scripts
export const pitchScripts: PitchScript[] = [
  {
    scenario: "Cold Open - General",
    opener: "I noticed you're doing great work in [industry], but when I searched for businesses like yours on Facebook, I couldn't find you. Meanwhile, your competitors are showing up every day. Can I show you how we're helping businesses like yours get in front of customers where they spend 30+ minutes a day?",
    valueProps: [
      "3 billion+ people on Facebook, 2 billion+ on Instagram",
      "54% of consumers research products on social before buying",
      "We handle everything — you focus on your business",
      "Monthly reports show exactly what's working"
    ],
    closer: "Starting at just $500/month, you could be in front of your ideal customers by next week. What questions do you have?"
  },
  {
    scenario: "Existing Thryv Customer - Add-On",
    opener: "You're already getting great results with [current Thryv product]. Social Ads is the perfect complement — it builds brand awareness at the top of the funnel so when customers search or need your services, they already know your name.",
    valueProps: [
      "Amplifies your existing Thryv investment",
      "Fills the awareness gap while SEO builds",
      "Same trusted partner, one simple add-on",
      "Leads delivered straight to your inbox"
    ],
    closer: "Since you're already set up with us, adding Social Ads is seamless. Which tier makes sense for your goals — Bronze at $500, Silver at $750, or Gold at $1,000?"
  },
  {
    scenario: "Frustrated with DIY Social Media",
    opener: "I hear this all the time — you're posting on Facebook, spending hours on content, but not seeing results. The truth is, organic reach is nearly dead. Facebook shows your posts to maybe 5% of your followers. Social Ads change that equation completely.",
    valueProps: [
      "Stop wasting time on posts nobody sees",
      "Reach your ideal customers, not just followers",
      "Professional ads managed by Meta-certified experts",
      "Finally see real results from social media"
    ],
    closer: "What if you could get those hours back and actually see customers coming from social media? Let's set up a plan that works."
  },
  {
    scenario: "Price-Sensitive Prospect",
    opener: "I get it — every dollar matters. That's why I want to show you the math. At $500/month, if you get just one or two new customers from Social Ads, you've already paid for it. Everything after that is profit.",
    valueProps: [
      "One new customer can pay for months of ads",
      "No agency fees — this is all-inclusive",
      "No learning curve — we do the work",
      "Scale up only when you see results"
    ],
    closer: "Start with Bronze to test the waters. When you see it working, we can talk about expanding. Fair enough?"
  },
  {
    scenario: "Seasonal Business",
    opener: "Timing is everything in your business. Social Ads let you ramp up visibility right before your busy season so you're top of mind when customers are ready to buy. We can target seasonally and adjust messaging throughout the year.",
    valueProps: [
      "Hit customers right before they need you",
      "Build awareness in the off-season for busy season payoff",
      "Seasonal and event-based targeting included",
      "Stay visible year-round without breaking the budget"
    ],
    closer: "When's your peak season? Let's time the campaign launch so you're fully visible when it matters most."
  },
  {
    scenario: "Lead Generation Focus",
    opener: "What if leads came directly to your inbox instead of hoping people fill out your website form? With Meta Lead Ads, customers submit their info right inside Facebook — no extra clicks, no friction. You get their name, phone, and email instantly.",
    valueProps: [
      "Leads delivered in real-time to your email",
      "Customers don't leave Facebook to submit",
      "Higher conversion than website forms",
      "Follow up fast while they're still interested"
    ],
    closer: "Silver or Gold tier includes Lead campaigns. Which would work better for your business?"
  }
];

// FAQ Section
export const faqs: FAQ[] = [
  // Product Questions
  {
    question: "What exactly is Thryv Social Ads?",
    answer: "Social Ads is a fully managed social advertising service. We create, run, and optimize ad campaigns for you on Facebook, Instagram, and LinkedIn. You don't manage anything yourself — we handle the creative, targeting, and ongoing optimization. There are two campaign types: Traffic (drives visitors to your website) and Leads (captures contact info directly in the ad).",
    category: "product"
  },
  {
    question: "What's the difference between Social Ads and boosted posts?",
    answer: "Boosted posts are a quick way to promote an existing post with basic targeting. Social Ads are full-featured campaigns with precise audience targeting (age, location, interests, behaviors), multiple ad formats, detailed tracking, and professional optimization. Boosted posts are for engagement; Social Ads are for business results.",
    category: "product"
  },
  {
    question: "What platforms do you advertise on?",
    answer: "Facebook, Instagram, and LinkedIn. Bronze includes Facebook only. Silver adds Instagram. Gold includes all three platforms plus LinkedIn recruitment ad capabilities.",
    category: "product"
  },
  {
    question: "Do you manage organic social media posts?",
    answer: "No. We only create and manage paid advertising campaigns. We don't post organic content, respond to comments, or manage social media presence. For organic posting, ask about Thryv Generated Content at $49/month.",
    category: "product"
  },
  {
    question: "What's the difference between Traffic and Lead campaigns?",
    answer: "Traffic campaigns drive users to your website where they may fill out a form or call. Lead campaigns capture user information (name, email, phone) directly inside Facebook or Instagram — no extra clicks needed. Leads are delivered instantly to your email.",
    category: "product"
  },
  // Pricing Questions
  {
    question: "What are the pricing tiers?",
    answer: "Bronze is $500/month (Facebook only, Traffic campaigns). Silver is $750/month (Facebook + Instagram, Traffic or Lead campaigns). Gold is $1,000/month (Facebook, Instagram, LinkedIn, Traffic or Lead campaigns, plus recruitment ads).",
    category: "pricing"
  },
  {
    question: "Can I stack multiple Social Ads plans?",
    answer: "Yes! You can purchase up to 5 plans per tier (Bronze, Silver, Gold). Each additional plan must target either a different service OR a different geographic area to avoid competing with yourself. Example: One plan for roofing in Dallas, another for fencing in Dallas, or roofing in Dallas plus roofing in Fort Worth.",
    category: "pricing"
  },
  {
    question: "Is there a minimum commitment?",
    answer: "Yes. This is a 6-month contract. Monthly testing is not available because the first 3 months involve A/B testing to optimize your campaigns, and the remaining months allow you to see the full value of optimized performance.",
    category: "pricing"
  },
  // Technical Questions
  {
    question: "Do I need to provide photos or videos?",
    answer: "You may provide your own images, but it's not required. If you do submit images, they'll be evaluated for platform standards. Authentic photos of your real work perform better than stock photos. Videos should be 60 seconds or less, in MP4/MOV format, with 1:1 or 9:16 aspect ratio.",
    category: "technical"
  },
  {
    question: "What do I need to get started?",
    answer: "You need: 1) Thryv Marketing Center (or getting it), 2) A website or landing page for ad traffic, 3) An existing Facebook Business Page, and 4) For Lead campaigns: a Privacy Policy on your website. For Gold tier: a LinkedIn Company Page.",
    category: "technical"
  },
  {
    question: "How do I grant access to my Facebook page?",
    answer: "After onboarding, we submit a Meta Business access request. You'll receive a notification in Facebook to accept. Access must be granted before ads can launch. For Gold tier LinkedIn ads, you'll also receive a LinkedIn Business Manager invite.",
    category: "technical"
  },
  {
    question: "Can I request changes to my ad?",
    answer: "Yes. Email ThryvSocialAds@thryv.com with your request. Changes are typically completed within 24 business hours.",
    category: "technical"
  },
  // Onboarding Questions
  {
    question: "How long until my ads are live?",
    answer: "Ads launch approximately 7 days after onboarding completion. The timeline depends on receiving your Facebook/LinkedIn access approval.",
    category: "onboarding"
  },
  {
    question: "What happens during onboarding?",
    answer: "We collect your business information, website URL, advertising topics, geographic targeting, demographics, and interests. We'll also request admin access to your Facebook page (and LinkedIn for Gold). You'll receive a preview of your ad before it goes live.",
    category: "onboarding"
  },
  {
    question: "How often do ads refresh?",
    answer: "In the first 3 months, we test different ad variations each month (3 total tests). The best-performing style is then used and refreshed once per quarter. You receive preview links for each new ad.",
    category: "onboarding"
  },
  // Reporting Questions
  {
    question: "What metrics are included in reports?",
    answer: "Monthly reports include: Impressions (how many times the ad displayed), Ad Reach (unique users reached), Total Ad Views, Clicks, Click-Through Rate (CTR), and for Lead campaigns: total leads captured.",
    category: "reporting"
  },
  {
    question: "Is there a real-time dashboard?",
    answer: "No. There is no client-facing dashboard for real-time ad metrics. Clients receive monthly performance reports. Marketing Center will show increased engagement on connected social profiles but doesn't display paid advertising metrics.",
    category: "reporting"
  },
  {
    question: "What is a good CTR (Click-Through Rate)?",
    answer: "For Traffic campaigns: Below 1% is below benchmark, 1-1.5% is industry standard, 1.5-2% is above average, and 2%+ is high-performing. Thryv Social Ads clients average 2.4% CTR. For Lead campaigns, CTR is secondary — focus on leads per 1,000 impressions instead.",
    category: "reporting"
  },
  // Lead Campaign Questions
  {
    question: "How do I receive my leads?",
    answer: "Leads are delivered in real-time via email. You get the name, phone number, and email address as soon as someone submits the form.",
    category: "leads"
  },
  {
    question: "Do I need a Privacy Policy for Lead campaigns?",
    answer: "Yes. Meta requires all lead campaigns to link to a valid Privacy Policy. If you have a Thryv website, it already includes one. Without a Privacy Policy, you can only run Traffic campaigns.",
    category: "leads"
  },
  {
    question: "How quickly should I follow up with leads?",
    answer: "The faster, the better. Clients who follow up within 2 hours see significantly higher conversion rates. Always follow up within 24 hours. Even leads that seem low quality can convert after follow-up.",
    category: "leads"
  },
  {
    question: "Can I run both Traffic and Lead campaigns?",
    answer: "Not on the same plan. Each plan is dedicated to either Traffic or Leads. To run both, you would need to stack two separate plans.",
    category: "leads"
  }
];

// Social Ads vs Boosted Posts comparison data
export const comparisonData = {
  socialAds: {
    name: "Thryv Social Ads",
    features: [
      { feature: "Goal", value: "Business objectives: traffic, leads, customer acquisition" },
      { feature: "Management", value: "Done-for-you: we handle creative, targeting, optimization" },
      { feature: "Targeting", value: "Advanced: geographic, demographic, interests, behavior, lookalike audiences" },
      { feature: "Platforms", value: "Facebook, Instagram, LinkedIn with full placement options" },
      { feature: "Creative", value: "Professionally created and optimized for your goals" },
      { feature: "Reporting", value: "Detailed performance metrics, CTR, conversions, ROI tracking" },
      { feature: "Time Required", value: "Hands-off — answer a few questions, we do the rest" }
    ]
  },
  boostedPosts: {
    name: "Boosted Posts",
    features: [
      { feature: "Goal", value: "Engagement: likes, comments, shares on existing posts" },
      { feature: "Management", value: "DIY: you pick a post, set budget, press boost" },
      { feature: "Targeting", value: "Basic: age, gender, location only" },
      { feature: "Platforms", value: "Limited placements, usually just feed" },
      { feature: "Creative", value: "Uses existing post, no optimization" },
      { feature: "Reporting", value: "Basic: reach, likes, shares — limited conversion tracking" },
      { feature: "Time Required", value: "You manage everything yourself" }
    ]
  }
};

// Stacking rules summary
export const stackingRules = {
  maxPerTier: 5,
  maxTotal: 15,
  rules: [
    "Up to 5 purchases per tier (Bronze, Silver, Gold)",
    "Maximum 15 total if stacking across all tiers",
    "Each ad must have a different service OR different geography",
    "Same service + same location is NOT allowed (ads would compete)"
  ],
  quickReference: {
    allowed: "Dallas Roofing + Dallas Remodeling (different services, same geo)",
    notAllowed: "Dallas Roofing + another Dallas Roofing (same geo, same category)"
  },
  examples: {
    allowed: [
      "Dog Grooming in Dallas + Pet Boarding in Dallas (different services)",
      "Landscaping in Dallas + Landscaping in Frisco (different locations)",
      "Roofing in Dallas + Fencing in Fort Worth (different service AND location)"
    ],
    notAllowed: [
      "Roof Repair in Dallas + Roof Repair in Dallas (same service, same location)"
    ]
  }
};

// First 90 Days Timeline
export const first90DaysTimeline: TimelinePhase[] = [
  {
    phase: "1",
    title: "Sales & Onboarding Preparation",
    timing: "After Purchase",
    description: "Your Thryv Business Advisor will prepare for your onboarding call.",
    keyPoints: [
      "Gather your Facebook and LinkedIn login credentials",
      "Have your business goals ready to discuss",
      "Think about what makes your business unique"
    ]
  },
  {
    phase: "2",
    title: "Onboarding Call",
    timing: "Within 1 Week",
    description: "Client Success Manager and Business Advisor walk through the service and get platform access set up.",
    keyPoints: [
      "Share your business goals and unique selling points",
      "Set up platform access (Facebook/LinkedIn)",
      "Provide any photos or brand assets you want used"
    ]
  },
  {
    phase: "3",
    title: "Ad Creation & Preview",
    timing: "3-5 Business Days After Onboarding",
    description: "You'll receive a preview email with your proposed ads for review.",
    keyPoints: [
      "Review the ad creative and messaging",
      "Provide feedback or request changes",
      "If no response in 7 days, ads launch as proposed"
    ]
  },
  {
    phase: "4",
    title: "Automatic Launch",
    timing: "7 Calendar Days After Preview",
    description: "Your ads launch automatically. You don't need to do anything.",
    keyPoints: [
      "Ads go live without client action required",
      "You don't need to log into Facebook to post",
      "Campaign optimization begins immediately"
    ]
  },
  {
    phase: "5",
    title: "Campaign Optimization",
    timing: "Days 1-90",
    description: "The Social Team runs A/B tests, monitors performance, and optimizes toward best results.",
    keyPoints: [
      "Days 1-30: Data collection and learning phase",
      "Days 31-60: Active optimization begins",
      "Days 61-90: Campaign hitting its stride with targeted results"
    ]
  },
  {
    phase: "6",
    title: "Ongoing Management",
    timing: "Monthly",
    description: "Continuous monitoring, optimization, and monthly performance reports.",
    keyPoints: [
      "Monthly performance reports delivered via email",
      "Ongoing campaign optimization",
      "Quarterly creative refresh with new ad previews"
    ]
  }
];

// Monthly Expectations
export const monthlyExpectations: ExpectationItem[] = [
  {
    month: "Month 1",
    title: "Campaign Launch & Learning",
    description: "Your campaign launches and the algorithm starts learning. Impressions and reach build. CTR may be modest as the system finds your best audience.",
    metrics: "CTR may be below average — this is normal during the learning phase."
  },
  {
    month: "Month 2",
    title: "Optimization Kicks In",
    description: "You'll start seeing stronger CTR as the best performing ad gets more budget and reach. The algorithm is learning who engages with your ads.",
    metrics: "CTR should be improving. Watch for upward trends."
  },
  {
    month: "Month 3",
    title: "Campaign Hitting Stride",
    description: "Your campaign is now hitting its stride. CTR should be approaching or exceeding the industry benchmark. Reach is wider, clicks are more consistent.",
    metrics: "Target: 1.5-2%+ CTR. Thryv average is 2.4%."
  },
  {
    month: "Months 4-6",
    title: "Full Optimization",
    description: "Your campaign has exited the learning phase. Algorithms continue delivering ads to people most likely to click and engage.",
    metrics: "Consistent performance with ongoing optimization."
  }
];

// Key Expectation Points for Sales Conversations
export const keyExpectations = {
  criticalMessage: "Thryv Social Ads is NOT a leads product by default. It is a brand awareness and engagement tool designed to get your business in front of the right people consistently over time.",
  goals: [
    "Visibility — Get seen by your ideal customers",
    "Recognition — Build familiarity over time",
    "Clicks — Drive interested people to learn more"
  ],
  notGuaranteed: [
    "Direct phone calls from ads (unless using Lead Ads)",
    "Immediate leads or conversions",
    "Results in the first 30 days"
  ],
  successFactors: [
    "Give the campaign time to optimize (minimum 90 days)",
    "Stay engaged with monthly reports",
    "Ensure your website/landing page is ready to convert traffic",
    "Follow up quickly on any leads (within 2 hours is ideal)"
  ],
  leadsAlternative: "For clients focused on lead generation, Silver and Gold packages include the option for Meta Lead Ads (see below)."
};

// Lead Ads Feature (Silver & Gold Only)
export const leadAdsFeature = {
  title: "Meta Lead Ads",
  availability: "Silver & Gold packages only",
  description: "An additional feature that can replace traffic campaigns with Lead Ads. Clients capture form fills directly within Facebook/Instagram, with leads delivered in real time to email.",
  vision: "The vision for Lead Forms is to provide small and mid-sized businesses with a seamless, measurable, and scalable way to capture leads directly within Meta's platforms, eliminating friction between ad engagement and customer conversion.",
  howItWorks: [
    {
      step: 1,
      title: "User Sees Ad",
      description: "User sees the ad on Facebook/Instagram and clicks the CTA (e.g., \"Get Offer\")"
    },
    {
      step: 2,
      title: "Reviews Offer",
      description: "User reviews the offer details and clicks Continue"
    },
    {
      step: 3,
      title: "Form Pre-Populated",
      description: "Meta automatically pre-populates the user's contact information from their profile"
    },
    {
      step: 4,
      title: "Submit Form",
      description: "User reviews info, can access Privacy Policy, and submits the form"
    },
    {
      step: 5,
      title: "Real-Time Delivery",
      description: "Contact information is sent immediately to the client via email AND stored in Marketing Center"
    }
  ],
  keyBenefits: [
    "No website required — form fills happen directly on Facebook/Instagram",
    "Pre-populated forms reduce friction and increase conversion",
    "Real-time lead delivery via email",
    "Leads also stored in Marketing Center (MC) for follow-up",
    "Trackable, measurable ROI from total investment",
    "Choice: Send users to website OR capture leads directly on Meta"
  ],
  clientChoice: "Clients can choose whether to send users to their website (Traffic campaign) OR capture form fills directly on Meta (Lead Ads). This gives flexibility based on business goals.",
  importantNote: "Lead Ads is an option within Silver and Gold — it replaces the standard traffic campaign. Not available on Bronze."
};

// Report Metrics Explained
export const reportMetrics = [
  {
    metric: "Impressions",
    definition: "The number of times your ad was shown on screen.",
    analogy: "Think of this as your billboard count — how many times someone drove past your ad.",
    whatItMeans: "A growing impressions number means your campaign is gaining visibility."
  },
  {
    metric: "Reach",
    definition: "The unique number of people who saw your ad at least once.",
    analogy: "Where impressions count every view, reach counts every person.",
    whatItMeans: "This tells you how wide your net is actually casting."
  },
  {
    metric: "Impressions vs Reach",
    definition: "Impressions are always higher than reach — this is normal and good.",
    analogy: "If one person saw your ad 5 times, that's 5 impressions but 1 reach.",
    whatItMeans: "Repeated exposure builds brand recognition. Customers rarely act on the first impression."
  },
  {
    metric: "Clicks",
    definition: "The number of times someone clicked, tapped, or swiped on your ad.",
    analogy: "This is the action metric.",
    whatItMeans: "People who clicked were interested enough to want to know more."
  },
  {
    metric: "Click-Through Rate (CTR)",
    definition: "The percentage of people who saw your ad and clicked on it.",
    analogy: "CTR = Clicks ÷ Impressions × 100",
    whatItMeans: "The single most important number — tells you how compelling your ad is to the right audience."
  },
  {
    metric: "Lead Form Submissions",
    definition: "The number of people who completed and submitted a lead form directly on Facebook/Instagram. Only available for Silver & Gold packages with Lead Ads enabled.",
    analogy: "Think of this as someone raising their hand and saying 'I'm interested, contact me.'",
    whatItMeans: "Direct, measurable interest. Industry standard is roughly 1 lead per 2,000 impressions. Remember: social users are scrolling, not searching — leads may be lower volume and less qualified than search-based advertising."
  }
];

// CTR Benchmarks
export const ctrBenchmarks = {
  belowBenchmark: { range: "Below 1%", status: "Below benchmark", action: "Review campaign with Business Advisor" },
  industryStandard: { range: "1% - 1.5%", status: "Industry standard", action: "Campaign is performing as expected" },
  aboveAverage: { range: "1.5% - 2%", status: "Above average", action: "Campaign is doing well" },
  highPerforming: { range: "2%+", status: "High performing", action: "Beating the industry — great results" },
  thryvAverage: "2.4%"
};

// Lead Form Benchmarks (for Silver/Gold with Lead Ads)
export const leadBenchmarks = {
  tiers: [
    { 
      range: "1 lead per 1,000-2,000 impressions", 
      impressionsPerLead: "1,000-2,000",
      status: "High Performing", 
      color: "emerald",
      description: "Excellent conversion rate — campaign is resonating well with audience",
      position: 80
    },
    { 
      range: "1 lead per 2,000-3,000 impressions", 
      impressionsPerLead: "2,000-3,000",
      status: "Industry Standard", 
      color: "blue",
      description: "Performing as expected for social media lead generation",
      position: 50
    },
    { 
      range: "1 lead per 3,000-5,000 impressions", 
      impressionsPerLead: "3,000-5,000",
      status: "Below Benchmark", 
      color: "amber",
      description: "May need creative refresh or audience adjustment",
      position: 25
    },
    { 
      range: "1 lead per 5,000+ impressions", 
      impressionsPerLead: "5,000+",
      status: "Needs Review", 
      color: "red",
      description: "Review targeting, creative, and offer with Business Advisor",
      position: 10
    }
  ],
  context: "Remember: Social media users aren't actively searching like on Google. They're scrolling passively, so lead volume will naturally be lower than search-based advertising. Quality of leads may also vary — set realistic expectations with clients.",
  formula: "Lead Rate = Total Leads ÷ (Impressions ÷ 1,000)"
};

// Discovery Questions for Qualifying Prospects
export const discoveryQuestions = {
  categories: [
    {
      category: 'Current Marketing',
      description: 'Understand what they\'re doing now',
      questions: [
        { question: 'How are you currently getting in front of new customers?', purpose: 'Identifies current marketing mix and gaps' },
        { question: 'Are you doing any advertising on social media right now?', purpose: 'Qualifies if they\'re familiar with social ads' },
        { question: 'Have you tried boosting posts on Facebook before? How did that go?', purpose: 'Opens door to explain professional management' },
        { question: 'What percentage of your new business comes from referrals vs. marketing?', purpose: 'Identifies dependency on word-of-mouth' },
        { question: 'How much are you currently spending on advertising each month?', purpose: 'Establishes budget context' }
      ]
    },
    {
      category: 'Pain Points',
      description: 'Uncover challenges and frustrations',
      questions: [
        { question: 'What\'s your biggest challenge when it comes to marketing your business?', purpose: 'Opens conversation about pain points' },
        { question: 'Do you feel like you\'re reaching enough new potential customers?', purpose: 'Identifies growth concerns' },
        { question: 'How much time are you spending trying to manage your own social media?', purpose: 'Highlights time burden of DIY' },
        { question: 'When was the last time you felt like your marketing was really working?', purpose: 'Identifies what success looks like to them' },
        { question: 'What happens during your slow season? How do you stay visible?', purpose: 'For seasonal businesses - opens urgency' }
      ]
    },
    {
      category: 'Goals & Vision',
      description: 'Understand what they want to achieve',
      questions: [
        { question: 'If we could help you reach more of the right customers, what would that mean for your business?', purpose: 'Gets them visualizing success' },
        { question: 'What does your ideal customer look like?', purpose: 'Helps position targeting capabilities' },
        { question: 'Where do you want your business to be in 12 months?', purpose: 'Ties social ads to growth goals' },
        { question: 'How important is it that your business stays top-of-mind in your community?', purpose: 'Positions brand awareness value' },
        { question: 'What would it mean to have a steady stream of people visiting your website?', purpose: 'Connects to traffic campaign benefits' }
      ]
    },
    {
      category: 'Decision Making',
      description: 'Qualify and move toward close',
      questions: [
        { question: 'If the results look good, what would need to happen for you to move forward?', purpose: 'Identifies decision criteria' },
        { question: 'Besides yourself, is there anyone else involved in marketing decisions?', purpose: 'Identifies decision makers' },
        { question: 'What\'s held you back from doing more social media advertising in the past?', purpose: 'Surfaces objections early' },
        { question: 'On a scale of 1-10, how important is growing your online presence this year?', purpose: 'Gauges priority level' },
        { question: 'If we started today, when would you need to see results to feel good about it?', purpose: 'Sets timeline expectations' }
      ]
    }
  ]
};

// Success Stories / Mini Case Studies (Anonymized)
export const successStories = [
  {
    industry: 'HVAC',
    location: 'Midwest',
    package: 'Silver',
    duration: '90 days',
    results: {
      ctr: '3.2%',
      impressions: '45,000',
      clicks: '1,440',
      websiteVisits: '1,200+'
    },
    quote: 'We\'re getting calls from people who say they see us everywhere on Facebook.',
    highlight: 'CTR 33% above Thryv average'
  },
  {
    industry: 'Plumbing',
    location: 'Southeast',
    package: 'Gold',
    duration: '6 months',
    results: {
      ctr: '2.8%',
      impressions: '120,000',
      clicks: '3,360',
      leads: '47 form fills'
    },
    quote: 'The lead forms are a game changer. People fill them out right from Facebook.',
    highlight: 'Using Meta Lead Ads feature'
  },
  {
    industry: 'Landscaping',
    location: 'Northeast',
    package: 'Silver',
    duration: '4 months',
    results: {
      ctr: '2.1%',
      impressions: '38,000',
      clicks: '798',
      websiteVisits: '650+'
    },
    quote: 'Even in our slow season, we stayed visible. Bookings picked up faster in spring.',
    highlight: 'Maintained visibility through off-season'
  },
  {
    industry: 'Dental',
    location: 'Southwest',
    package: 'Gold',
    duration: '90 days',
    results: {
      ctr: '1.9%',
      impressions: '52,000',
      clicks: '988',
      leads: '23 form fills'
    },
    quote: 'New patients are mentioning they found us on social media.',
    highlight: 'Special Ad Category compliant'
  },
  {
    industry: 'Auto Repair',
    location: 'West Coast',
    package: 'Bronze',
    duration: '3 months',
    results: {
      ctr: '2.6%',
      impressions: '29,000',
      clicks: '754',
      websiteVisits: '600+'
    },
    quote: 'For $500 a month, we\'re reaching more people than our billboard ever did.',
    highlight: 'Cost-effective brand awareness'
  },
  {
    industry: 'Roofing',
    location: 'Midwest',
    package: 'Silver',
    duration: '6 months',
    results: {
      ctr: '3.5%',
      impressions: '78,000',
      clicks: '2,730',
      websiteVisits: '2,100+'
    },
    quote: 'After a hailstorm, our ads ramped up and the phone didn\'t stop ringing.',
    highlight: 'Seasonal surge during storm season'
  }
];

// Competitor Comparison
export const competitorComparison = {
  competitors: [
    {
      name: 'Marketing Agency',
      priceRange: '$2,000 - $5,000+/month',
      pros: ['Full service', 'Custom strategy', 'Dedicated team'],
      cons: ['Expensive', 'Long contracts', 'May not understand local SMB needs'],
      thryvAdvantage: 'Thryv delivers professional management at a fraction of the cost, specifically designed for local service businesses.'
    },
    {
      name: 'DIY Facebook Ads Manager',
      priceRange: '$0 (time cost)',
      pros: ['No management fee', 'Full control'],
      cons: ['Steep learning curve', 'Time-consuming', 'Easy to waste money', 'No optimization expertise'],
      thryvAdvantage: 'Thryv handles everything — creative, targeting, optimization — so you can focus on running your business.'
    },
    {
      name: 'Boosted Posts',
      priceRange: '$50 - $500/month',
      pros: ['Easy to do', 'Low cost'],
      cons: ['Limited targeting', 'No A/B testing', 'No optimization', 'Just "pay to play"'],
      thryvAdvantage: 'Social Ads uses advanced targeting, A/B testing, and continuous optimization that boosted posts simply can\'t match.'
    },
    {
      name: 'Hootsuite / Buffer',
      priceRange: '$50 - $200/month',
      pros: ['Scheduling tools', 'Content management'],
      cons: ['No ad management', 'Still requires you to create content', 'No paid advertising'],
      thryvAdvantage: 'These are posting tools, not advertising solutions. Thryv Social Ads puts your business in front of NEW customers, not just your followers.'
    },
    {
      name: 'Freelancer',
      priceRange: '$500 - $1,500/month',
      pros: ['Cheaper than agency', 'Personal attention'],
      cons: ['Quality varies wildly', 'No backup if they leave', 'Limited resources'],
      thryvAdvantage: 'Thryv has a dedicated Social Team with proven processes, consistent quality, and the scale to deliver reliable results.'
    }
  ],
  keyDifferentiators: [
    'Professional creative team designs your ads',
    'Continuous A/B testing and optimization',
    'Monthly performance reports',
    'Dedicated support from your Business Advisor',
    'Campaigns built specifically for local service businesses',
    'No long-term contracts or hidden fees',
    'Integrated with Thryv Marketing Center'
  ]
};

// Client Success Checklist
export const clientSuccessChecklist = {
  prelaunch: [
    { item: 'Facebook Business Page access granted', critical: true, description: 'Client must provide admin access to their Facebook page' },
    { item: 'Instagram account connected (Silver/Gold)', critical: true, description: 'Instagram must be linked to Facebook Business Page' },
    { item: 'LinkedIn account access (Gold only)', critical: true, description: 'Client provides LinkedIn credentials for Gold package' },
    { item: 'High-quality photos provided (5-10 minimum)', critical: true, description: 'Professional photos of work, team, equipment perform best' },
    { item: 'Business logo (high resolution)', critical: false, description: 'PNG or vector format preferred' },
    { item: 'Target service area defined', critical: true, description: 'Zip codes, radius, or specific cities to target' },
    { item: 'Key services/offers identified', critical: true, description: 'What services or promotions to highlight in ads' },
    { item: 'Website URL confirmed and working', critical: true, description: 'Landing page should be mobile-friendly and load quickly' }
  ],
  forBestResults: [
    { item: 'Respond to leads within 2 hours', critical: true, description: 'Speed to lead is critical — 2 hours or less dramatically improves conversion' },
    { item: 'Website has clear call-to-action', critical: true, description: 'Phone number, contact form, or booking widget should be prominent' },
    { item: 'Google Business Profile is claimed and updated', critical: false, description: 'Helps with overall online presence and credibility' },
    { item: 'Client understands 90-day optimization period', critical: true, description: 'Set expectations that campaigns improve over time' },
    { item: 'Monthly report review scheduled', critical: false, description: 'Regular check-ins help maintain engagement and reduce churn' },
    { item: 'Client provides seasonal updates', critical: false, description: 'Notify team of promotions, busy seasons, or service changes' }
  ],
  redFlags: [
    { flag: 'No website or landing page', impact: 'Traffic campaigns need somewhere to send people — consider Lead Ads instead' },
    { flag: 'Unrealistic lead expectations', impact: 'Social Ads is brand awareness first — not a direct lead generation tool' },
    { flag: 'Can\'t respond to leads quickly', impact: 'Leads go cold fast — if they can\'t follow up, ROI will suffer' },
    { flag: 'Expecting immediate results', impact: '90 days minimum for optimization — set this expectation upfront' },
    { flag: 'Poor quality photos only', impact: 'Ad creative matters — stock photos or blurry images hurt performance' },
    { flag: 'Unwilling to give platform access', impact: 'Can\'t run ads without proper access — this is non-negotiable' }
  ]
};

// ROI Calculator Constants
export const roiCalculator = {
  assumptions: {
    avgCTR: 2.4, // Thryv average CTR
    avgConversionRate: 2, // % of website visitors who become leads
    avgCloseRate: 20, // % of leads that become customers
  },
  packages: {
    bronze: { price: 500, avgImpressions: 25000 },
    silver: { price: 750, avgImpressions: 40000 },
    gold: { price: 1000, avgImpressions: 60000 }
  }
};

// Helper function to get FAQs by category
export function getFAQsByCategory(category: FAQ['category']): FAQ[] {
  return faqs.filter(faq => faq.category === category);
}

// Helper function to get objections by category
export function getObjectionsByCategory(category: ObjectionHandler['category']): ObjectionHandler[] {
  return objectionHandlers.filter(obj => obj.category === category);
}
