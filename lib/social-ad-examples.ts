// Social Ad Examples for Industry Benchmarks
// These are fictional businesses created to show what Thryv Social Ads look like

import type { SocialAdExample } from './benchmark-data';

// Map of L2 subcategory names to their ad examples
export const socialAdExamples: Record<string, SocialAdExample[]> = {
  // CONTRACTORS & CONSTRUCTION
  "General Contractors / Home Improvement": [
    {
      businessName: "Precision Home Remodeling",
      adCopy: "Your home deserves more than a quick fix. At Precision Home Remodeling, we transform outdated spaces into stunning, functional living areas your family will love.",
      bulletPoints: [
        "Custom kitchen & bathroom remodels",
        "Licensed, bonded & insured",
        "Free in-home consultations",
        "Financing options available"
      ],
      headline: "Transform Your Home Today",
      cta: "Get quote",
      linkDescription: "Award-winning remodeling in your area",
      imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop"
    },
    {
      businessName: "Summit Builders Co.",
      adCopy: "Thinking about that kitchen remodel you've been dreaming of? Summit Builders brings 25+ years of craftsmanship to every project. From concept to completion, we handle it all.",
      bulletPoints: [
        "Full-service design & build",
        "Quality materials & expert installation",
        "On-time, on-budget guarantee"
      ],
      headline: "Dream Kitchens Built Right",
      cta: "Learn more",
      linkDescription: "See our recent projects",
      imageUrl: "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=600&h=400&fit=crop"
    }
  ],
  
  "Plumbing": [
    {
      businessName: "Reliable Plumbing Pros",
      adCopy: "Plumbing problems don't wait, and neither do we. From water heaters to drain cleaning and emergency repairs, Reliable Plumbing Pros delivers fast, dependable service 24/7.",
      bulletPoints: [
        "24/7 emergency service",
        "Licensed & insured technicians",
        "Upfront pricing — no surprises"
      ],
      headline: "24/7 Plumbing Experts",
      cta: "Contact us",
      linkDescription: "Fast response. Trusted service.",
      imageUrl: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&h=400&fit=crop"
    },
    {
      businessName: "BlueWave Plumbing",
      adCopy: "Have you had your sewer line inspected lately? Our $199 camera inspection catches hidden clogs, cracks, and trouble spots before they become expensive emergencies.",
      bulletPoints: [
        "Video included with every inspection",
        "Residential sewer line experts",
        "Book online in minutes"
      ],
      headline: "Sewer Camera Inspection: $199",
      cta: "Book now",
      linkDescription: "Protect your home's plumbing",
      imageUrl: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600&h=400&fit=crop"
    }
  ],
  
  "HVAC": [
    {
      businessName: "Comfort Zone Heating & Air",
      adCopy: "Summer is coming — is your AC ready? Don't sweat it. Comfort Zone Heating & Air offers comprehensive tune-ups to keep your system running efficiently all season long.",
      bulletPoints: [
        "$89 AC tune-up special",
        "Same-day appointments available",
        "Family-owned since 1998"
      ],
      headline: "Beat the Heat This Summer",
      cta: "Schedule now",
      linkDescription: "AC maintenance you can trust",
      imageUrl: "https://images.unsplash.com/photo-1631545806609-35d4ae440431?w=600&h=400&fit=crop"
    },
    {
      businessName: "Arctic Breeze HVAC",
      adCopy: "Feeling the chill — or the heat — inside? Our skilled technicians restore comfort fast with expert HVAC repairs and installations. Financing available on new systems.",
      bulletPoints: [
        "Heating & cooling experts",
        "24/7 emergency repairs",
        "Free estimates on replacements"
      ],
      headline: "Stay Comfortable Year-Round",
      cta: "Get quote",
      linkDescription: "Trusted HVAC service near you",
      imageUrl: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop"
    }
  ],
  
  "Landscaping / Lawn Care": [
    {
      businessName: "Evergreen Lawn & Landscape",
      adCopy: "Keep your trees healthy and your property looking its best with Evergreen Lawn & Landscape! Our experienced crew delivers safe, reliable tree care with a commitment to the local community.",
      bulletPoints: [
        "Skilled tree care professionals",
        "Sustainable, eco-friendly practices",
        "Dependable service every time"
      ],
      headline: "Transform Your Yard With Professional Tree Care",
      cta: "Contact us",
      linkDescription: "Expert landscaping in your area",
      imageUrl: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=600&h=400&fit=crop"
    },
    {
      businessName: "Greenscape Pro Services",
      adCopy: "Spring cleanup season is here! Let Greenscape Pro handle the leaves, debris, and overgrowth so you can enjoy a fresh, beautiful lawn without lifting a finger.",
      bulletPoints: [
        "Full spring cleanup packages",
        "Weekly mowing programs",
        "Mulching & bed maintenance"
      ],
      headline: "Your Lawn, Our Expertise",
      cta: "Get quote",
      linkDescription: "Reliable lawn care since 2010",
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
    }
  ],
  
  "Electricians": [
    {
      businessName: "Bright Spark Electric",
      adCopy: "Flickering lights? Outdated panel? Bright Spark Electric handles everything from simple repairs to whole-home rewiring. Licensed, insured, and trusted by homeowners across the metro.",
      bulletPoints: [
        "Panel upgrades & rewiring",
        "EV charger installation",
        "24/7 emergency service"
      ],
      headline: "Safe, Reliable Electrical Work",
      cta: "Contact us",
      linkDescription: "Licensed electricians near you",
      imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=400&fit=crop"
    },
    {
      businessName: "Current Solutions Electrical",
      adCopy: "Ready to upgrade to an electric vehicle? Our certified technicians install Level 2 EV chargers quickly and safely, so you can charge at home with confidence.",
      bulletPoints: [
        "Tesla & universal charger installs",
        "Free charging station estimates",
        "Same-week appointments"
      ],
      headline: "EV Charger Installation Experts",
      cta: "Get quote",
      linkDescription: "Charge smarter at home",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
    }
  ],
  
  "Roofing": [
    {
      businessName: "Apex Roofing Solutions",
      adCopy: "Recent storms leave damage you can't always see. Apex Roofing offers free inspections to identify missing shingles, leaks, and hidden problems before they get worse.",
      bulletPoints: [
        "Free storm damage inspections",
        "Insurance claim specialists",
        "Lifetime workmanship warranty"
      ],
      headline: "Free Roof Inspection After Recent Storms",
      cta: "Schedule now",
      linkDescription: "Trusted roofers since 2005",
      imageUrl: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=600&h=400&fit=crop"
    },
    {
      businessName: "Shield Roofing Co.",
      adCopy: "Is your roof ready for the next big storm? Shield Roofing provides full roof replacements, repairs, and maintenance to protect your biggest investment — your home.",
      bulletPoints: [
        "Shingle, metal & flat roofs",
        "Financing options available",
        "A+ rated on BBB"
      ],
      headline: "Protect Your Home With a New Roof",
      cta: "Get quote",
      linkDescription: "Quality roofing, fair prices",
      imageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&h=400&fit=crop"
    }
  ],
  
  "Cleaning Services": [
    {
      businessName: "Sparkle Home Cleaning",
      adCopy: "Life is busy — let us handle the cleaning. Sparkle Home Cleaning provides thorough, reliable house cleaning so you can come home to a spotless space every time.",
      bulletPoints: [
        "Weekly, bi-weekly & one-time cleans",
        "Background-checked & insured team",
        "Eco-friendly products available"
      ],
      headline: "Come Home to Clean",
      cta: "Book now",
      linkDescription: "Trusted cleaning since 2012",
      imageUrl: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&h=400&fit=crop"
    },
    {
      businessName: "Fresh Start Cleaning Co.",
      adCopy: "Moving in or out? Fresh Start Cleaning specializes in deep cleans that leave every corner spotless. We make sure you get your deposit back or impress your new buyers.",
      bulletPoints: [
        "Move-in/move-out specialists",
        "Deep cleaning packages",
        "Same-week availability"
      ],
      headline: "Moving? We've Got You Covered",
      cta: "Get quote",
      linkDescription: "Deep cleaning done right",
      imageUrl: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=600&h=400&fit=crop"
    }
  ],
  
  "Pest Control": [
    {
      businessName: "Guardian Pest Solutions",
      adCopy: "Ants marching through your kitchen? Mice in the walls? Guardian Pest Solutions provides fast, effective treatments to keep your home pest-free all year long.",
      bulletPoints: [
        "Same-day service available",
        "Safe for kids & pets",
        "Satisfaction guaranteed"
      ],
      headline: "Pest-Free Home Guaranteed",
      cta: "Contact us",
      linkDescription: "Local pest experts you can trust",
      imageUrl: "https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=600&h=400&fit=crop"
    },
    {
      businessName: "BugShield Exterminators",
      adCopy: "Mosquito season is here. Protect your backyard with BugShield's professional mosquito treatment. Enjoy your outdoor space again without the bites and buzzing.",
      bulletPoints: [
        "Monthly mosquito programs",
        "One-time event treatments",
        "Free yard evaluation"
      ],
      headline: "Take Back Your Backyard",
      cta: "Get quote",
      linkDescription: "Mosquito control that works",
      imageUrl: "https://images.unsplash.com/photo-1564429238535-9ba5f12eb3d2?w=600&h=400&fit=crop"
    }
  ],
  
  "Pool Services": [
    {
      businessName: "Crystal Clear Pool Care",
      adCopy: "Pool season is here! Crystal Clear Pool Care keeps your water sparkling and safe all summer long. Weekly maintenance, equipment repairs, and one-time cleanings available.",
      bulletPoints: [
        "Weekly pool maintenance plans",
        "Equipment repair & replacement",
        "Green-to-clean transformations"
      ],
      headline: "Sparkling Pools All Summer",
      cta: "Contact us",
      linkDescription: "Trusted pool pros in your area",
      imageUrl: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=600&h=400&fit=crop"
    },
    {
      businessName: "Aqua Pro Pool Service",
      adCopy: "Time to open your pool for the season? Aqua Pro handles everything — from removing the cover to balancing chemicals — so you can dive in worry-free.",
      bulletPoints: [
        "Complete pool opening service",
        "Chemical balancing included",
        "Same-week appointments"
      ],
      headline: "Pool Opening Season Is Here",
      cta: "Book now",
      linkDescription: "Get swim-ready fast",
      imageUrl: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600&h=400&fit=crop"
    }
  ],
  
  "Painting": [
    {
      businessName: "ColorCraft Painters",
      adCopy: "Cracks and holes? We make them disappear. At ColorCraft Painters, our pro team handles everything from prep to paint — dust control, drywall repairs, and a flawless finish.",
      bulletPoints: [
        "Dust control & floor covering",
        "Drywall repairs included",
        "Transparent pricing & guaranteed work"
      ],
      headline: "Professional Painting & Drywall Repair",
      cta: "Get quote",
      linkDescription: "We always answer",
      imageUrl: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600&h=400&fit=crop"
    },
    {
      businessName: "Premier Painting Co.",
      adCopy: "Ready to refresh your home's curb appeal? Premier Painting Co. delivers beautiful exterior painting that protects your investment and turns heads in the neighborhood.",
      bulletPoints: [
        "Interior & exterior specialists",
        "Color consultation available",
        "5-year warranty"
      ],
      headline: "Beautiful Results, Guaranteed",
      cta: "Contact us",
      linkDescription: "Trusted painters since 2008",
      imageUrl: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=400&fit=crop"
    }
  ],
  
  "Windows & Doors": [
    {
      businessName: "Clearview Glass & Windows",
      adCopy: "Feeling the chill or the heat inside? Step up your comfort with glass that works for you. Custom fits and replacements done right — safe, stylish, and made to last.",
      bulletPoints: [
        "Built tough for your home",
        "Airflow without compromising safety",
        "Local team, quick install"
      ],
      headline: "Perfect Glass Solutions",
      cta: "Get quote",
      linkDescription: "Get your free quote today",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
    }
  ],
  
  "Flooring": [
    {
      businessName: "FloorMasters Pro",
      adCopy: "New floors can transform your entire home. FloorMasters Pro offers expert installation of hardwood, tile, vinyl, and carpet — with free in-home estimates.",
      bulletPoints: [
        "All flooring types",
        "Free in-home estimates",
        "Professional installation"
      ],
      headline: "Transform Your Space With New Floors",
      cta: "Get quote",
      linkDescription: "Flooring experts near you",
      imageUrl: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=600&h=400&fit=crop"
    }
  ],
  
  "Fencing": [
    {
      businessName: "Fence Pro Solutions",
      adCopy: "Protect your property and add curb appeal with a new fence. Fence Pro Solutions installs wood, vinyl, chain link, and ornamental fencing for homes and businesses.",
      bulletPoints: [
        "Wood, vinyl & metal options",
        "Free estimates",
        "Professional installation"
      ],
      headline: "Quality Fencing, Installed Right",
      cta: "Get quote",
      linkDescription: "Fence installation experts",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
    }
  ],
  
  "Concrete / Masonry": [
    {
      businessName: "Solid Foundation Concrete",
      adCopy: "From driveways to patios to foundations, Solid Foundation Concrete delivers quality work that lasts. Free estimates on all concrete and masonry projects.",
      bulletPoints: [
        "Driveways & patios",
        "Foundation repair",
        "Stamped & decorative concrete"
      ],
      headline: "Concrete Work Done Right",
      cta: "Get quote",
      linkDescription: "Quality concrete services",
      imageUrl: "https://images.unsplash.com/photo-1590496793929-36417d3117de?w=600&h=400&fit=crop"
    }
  ],
  
  // BUSINESS & PROFESSIONAL SERVICES
  "Legal Services": [
    {
      businessName: "Thompson & Associates Law",
      adCopy: "Facing a legal challenge? Thompson & Associates provides experienced representation for family law, estate planning, and personal injury cases. Free initial consultations available.",
      bulletPoints: [
        "Family law & divorce",
        "Estate planning & wills",
        "Free initial consultation"
      ],
      headline: "Experienced Legal Representation",
      cta: "Contact us",
      linkDescription: "Fighting for your rights",
      imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=400&fit=crop"
    }
  ],
  
  "Insurance": [
    {
      businessName: "Harbor Family Insurance",
      adCopy: "Life moves fast. When you marry, buy a home, or get a new car, your coverage needs to keep up. Secure your family's future with protection that adapts to your life.",
      bulletPoints: [
        "Home, auto & life coverage",
        "Local agents who care",
        "Free coverage reviews"
      ],
      headline: "Update Your Coverage Today",
      cta: "Contact us",
      linkDescription: "Easy insurance review in minutes",
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop"
    },
    {
      businessName: "Pinnacle Insurance Group",
      adCopy: "Are you paying too much for car insurance? Pinnacle Insurance Group shops multiple carriers to find you the best coverage at the lowest price. Free quotes in minutes.",
      bulletPoints: [
        "We shop, you save",
        "Auto, home & business",
        "Local, independent agents"
      ],
      headline: "Save on Auto Insurance Today",
      cta: "Get quote",
      linkDescription: "Compare rates instantly",
      imageUrl: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&h=400&fit=crop"
    }
  ],
  
  "Financial / Accounting": [
    {
      businessName: "Summit Financial Advisors",
      adCopy: "Planning for retirement? Summit Financial Advisors helps you build a strategy that protects your future and maximizes your savings. Schedule your free consultation today.",
      bulletPoints: [
        "Retirement planning experts",
        "Investment management",
        "Free financial review"
      ],
      headline: "Secure Your Financial Future",
      cta: "Schedule now",
      linkDescription: "Fiduciary advisors you can trust",
      imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop"
    },
    {
      businessName: "Precision Tax & Accounting",
      adCopy: "Tax season doesn't have to be stressful. Precision Tax & Accounting handles personal and business taxes with accuracy and care. We find every deduction you deserve.",
      bulletPoints: [
        "Personal & business tax prep",
        "Year-round bookkeeping",
        "IRS representation"
      ],
      headline: "Stress-Free Tax Preparation",
      cta: "Book now",
      linkDescription: "Maximize your refund",
      imageUrl: "https://images.unsplash.com/photo-1554224154-22dec7ec8818?w=600&h=400&fit=crop"
    }
  ],
  
  "Real Estate": [
    {
      businessName: "Horizon Realty Group",
      adCopy: "Thinking about selling your home? Horizon Realty Group provides expert market analysis, professional staging advice, and aggressive marketing to get you top dollar.",
      bulletPoints: [
        "Free home valuation",
        "Professional photography",
        "Proven marketing strategy"
      ],
      headline: "Sell Your Home for More",
      cta: "Contact us",
      linkDescription: "Local real estate experts",
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop"
    }
  ],
  
  "Marketing Agency": [
    {
      businessName: "Growth Digital Marketing",
      adCopy: "Is your business invisible online? Growth Digital Marketing creates custom strategies that drive traffic, generate leads, and grow your revenue. Free strategy session available.",
      bulletPoints: [
        "SEO & paid advertising",
        "Social media management",
        "Website design & development"
      ],
      headline: "Grow Your Business Online",
      cta: "Learn more",
      linkDescription: "Digital marketing that works",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop"
    }
  ],
  
  "Marketing / Advertising Agency": [
    {
      businessName: "Spark Creative Agency",
      adCopy: "Your brand deserves to stand out. Spark Creative Agency delivers bold branding, strategic marketing, and campaigns that get results. Let's ignite your growth.",
      bulletPoints: [
        "Brand strategy & identity",
        "Digital & traditional campaigns",
        "ROI-focused marketing"
      ],
      headline: "Marketing That Moves the Needle",
      cta: "Get started",
      linkDescription: "Creative solutions for growth",
      imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
    },
    {
      businessName: "Elevate Media Group",
      adCopy: "Stop guessing and start growing. Elevate Media Group uses data-driven strategies to boost your online presence, generate qualified leads, and increase your bottom line.",
      bulletPoints: [
        "PPC & social advertising",
        "Content marketing",
        "Analytics & reporting"
      ],
      headline: "Data-Driven Marketing Results",
      cta: "Free audit",
      linkDescription: "See what's possible",
      imageUrl: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&h=400&fit=crop"
    }
  ],
  
  // HEALTH & WELLNESS
  "Dental": [
    {
      businessName: "Bright Smile Family Dentistry",
      adCopy: "Looking for a dentist who treats you like family? At Bright Smile Family Dentistry, we provide gentle, compassionate care for patients of all ages in a comfortable environment.",
      bulletPoints: [
        "New patients welcome",
        "Most insurance accepted",
        "Evening & Saturday hours"
      ],
      headline: "Gentle Care for the Whole Family",
      cta: "Book now",
      linkDescription: "Your smile is our priority",
      imageUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=400&fit=crop"
    },
    {
      businessName: "Premier Dental Studio",
      adCopy: "Dream of a straighter, brighter smile? Premier Dental Studio offers Invisalign, whitening, and cosmetic treatments to help you feel confident every time you smile.",
      bulletPoints: [
        "Free cosmetic consultations",
        "Invisalign certified provider",
        "Flexible financing available"
      ],
      headline: "The Smile You've Always Wanted",
      cta: "Learn more",
      linkDescription: "Transform your smile today",
      imageUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop"
    }
  ],
  
  "Chiropractic / Physical Therapy": [
    {
      businessName: "Align Chiropractic Center",
      adCopy: "Living with back pain doesn't have to be your normal. At Align Chiropractic Center, we help patients move better and feel great with personalized treatment plans.",
      bulletPoints: [
        "New patient special: $49 exam",
        "Same-day appointments",
        "Most insurance accepted"
      ],
      headline: "Move Better, Feel Great",
      cta: "Book now",
      linkDescription: "Start your wellness journey",
      imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop"
    },
    {
      businessName: "Peak Performance PT",
      adCopy: "Recovering from surgery or an injury? Our physical therapists create custom rehab programs to help you regain strength, mobility, and confidence — faster.",
      bulletPoints: [
        "Post-surgical rehabilitation",
        "Sports injury recovery",
        "One-on-one sessions"
      ],
      headline: "Get Back to Doing What You Love",
      cta: "Schedule now",
      linkDescription: "Expert physical therapy care",
      imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop"
    }
  ],
  
  "Salon / Beauty / Spa": [
    {
      businessName: "Luxe Hair Studio",
      adCopy: "Ready for a fresh look? Luxe Hair Studio specializes in precision cuts, vibrant color, and styles that turn heads. Book your appointment and let our stylists work their magic.",
      bulletPoints: [
        "Expert colorists on staff",
        "Balayage & highlight specialists",
        "Online booking available"
      ],
      headline: "Your Best Hair Starts Here",
      cta: "Book now",
      linkDescription: "Award-winning stylists",
      imageUrl: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop"
    },
    {
      businessName: "Serenity Day Spa",
      adCopy: "You deserve a break. Serenity Day Spa offers relaxing massages, rejuvenating facials, and luxurious treatments to help you unwind and recharge.",
      bulletPoints: [
        "Couples massage packages",
        "Facials & skincare treatments",
        "Gift cards available"
      ],
      headline: "Relax. Refresh. Renew.",
      cta: "Book now",
      linkDescription: "Escape the everyday",
      imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop"
    }
  ],
  
  "Veterinary / Pet Services": [
    {
      businessName: "Happy Paws Animal Hospital",
      adCopy: "Your pet deserves the best care. At Happy Paws Animal Hospital, our compassionate veterinarians provide comprehensive wellness exams, vaccinations, and preventive care for dogs and cats.",
      bulletPoints: [
        "Comprehensive wellness exams",
        "Vaccinations & preventive care",
        "Same-day sick appointments"
      ],
      headline: "Compassionate Care for Your Pet",
      cta: "Book now",
      linkDescription: "Where pets are family",
      imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop"
    },
    {
      businessName: "Pampered Pups Grooming",
      adCopy: "Is your furry friend due for a spa day? Pampered Pups Grooming offers full-service grooming, nail trims, and de-shedding treatments to keep your pup looking and feeling great.",
      bulletPoints: [
        "Full grooming packages",
        "Nail trims & ear cleaning",
        "All breeds welcome"
      ],
      headline: "Treat Your Pup to a Spa Day",
      cta: "Book now",
      linkDescription: "Professional pet grooming",
      imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=400&fit=crop"
    }
  ],
  
  "Fitness / Gym / Personal Training": [
    {
      businessName: "Iron Strength Gym",
      adCopy: "Ready to transform your body? Iron Strength Gym offers state-of-the-art equipment, expert personal trainers, and group classes to help you reach your fitness goals.",
      bulletPoints: [
        "Free 7-day trial",
        "Personal training available",
        "Group fitness classes"
      ],
      headline: "Start Your Fitness Journey",
      cta: "Join now",
      linkDescription: "No contracts, just results",
      imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop"
    },
    {
      businessName: "FitLife Personal Training",
      adCopy: "Struggling to stay motivated? FitLife Personal Training provides one-on-one coaching, customized workout plans, and the accountability you need to see real results.",
      bulletPoints: [
        "Customized workout plans",
        "Nutrition guidance included",
        "Flexible scheduling"
      ],
      headline: "Personal Training That Works",
      cta: "Book trial",
      linkDescription: "First session free",
      imageUrl: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop"
    }
  ],
  
  "Mental Health / Counseling": [
    {
      businessName: "Mindful Pathways Counseling",
      adCopy: "Life can be overwhelming. Mindful Pathways Counseling provides a safe, supportive space to work through anxiety, depression, and life's challenges with a licensed therapist.",
      bulletPoints: [
        "Individual & couples therapy",
        "Anxiety & depression specialists",
        "Virtual sessions available"
      ],
      headline: "Find Your Path to Wellness",
      cta: "Book now",
      linkDescription: "Compassionate, confidential care",
      imageUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop"
    }
  ],
  
  "Medical Practices (General)": [
    {
      businessName: "Family Care Medical Center",
      adCopy: "Your health is our priority. Family Care Medical Center offers comprehensive primary care for the whole family — from annual physicals to same-day sick visits.",
      bulletPoints: [
        "Accepting new patients",
        "Same-day appointments",
        "Most insurance accepted"
      ],
      headline: "Healthcare for Your Whole Family",
      cta: "Schedule now",
      linkDescription: "Primary care you can trust",
      imageUrl: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=600&h=400&fit=crop"
    }
  ],
  
  // FOOD & DINING
  "Restaurants / Cafes": [
    {
      businessName: "The Corner Cafe",
      adCopy: "Start your morning right at The Corner Cafe. Fresh-brewed coffee, homemade pastries, and breakfast favorites made with love. Open daily at 6am.",
      bulletPoints: [
        "Locally roasted coffee",
        "Fresh pastries daily",
        "Cozy atmosphere"
      ],
      headline: "Your Morning Destination",
      cta: "Visit us",
      linkDescription: "Coffee & breakfast done right",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop"
    },
    {
      businessName: "Urban Bistro",
      adCopy: "Lunch should be an experience. Urban Bistro serves elevated comfort food with a modern twist. Fast, fresh, and perfect for your midday escape.",
      bulletPoints: [
        "Gourmet sandwiches & salads",
        "Quick service lunch",
        "Outdoor patio seating"
      ],
      headline: "Lunch, Elevated",
      cta: "See menu",
      linkDescription: "Modern comfort food",
      imageUrl: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop"
    }
  ],
  
  "Restaurants / Food Service": [
    {
      businessName: "The Rustic Table",
      adCopy: "Looking for the perfect spot for date night? The Rustic Table serves farm-to-table cuisine in a cozy atmosphere. Make your reservation and taste the difference.",
      bulletPoints: [
        "Farm-to-table menu",
        "Craft cocktails & local wines",
        "Private dining available"
      ],
      headline: "Farm-Fresh Dining Experience",
      cta: "Reserve now",
      linkDescription: "Book your table today",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop"
    },
    {
      businessName: "Mama Rosa's Italian Kitchen",
      adCopy: "Craving authentic Italian? Mama Rosa's serves homemade pasta, brick-oven pizza, and family recipes passed down for generations. Dine in, carry out, or let us cater your next event.",
      bulletPoints: [
        "Homemade pasta daily",
        "Catering for any occasion",
        "Family-owned since 1985"
      ],
      headline: "Authentic Italian, Made With Love",
      cta: "Order now",
      linkDescription: "Taste tradition",
      imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop"
    }
  ],
  
  "Catering / Events": [
    {
      businessName: "Elegant Affairs Catering",
      adCopy: "Planning a wedding, corporate event, or special celebration? Elegant Affairs Catering creates memorable dining experiences with customized menus and impeccable service.",
      bulletPoints: [
        "Weddings & corporate events",
        "Custom menu design",
        "Full-service catering"
      ],
      headline: "Unforgettable Events Start Here",
      cta: "Get quote",
      linkDescription: "Catering that impresses",
      imageUrl: "https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop"
    }
  ],
  
  "Catering / Food Trucks": [
    {
      businessName: "Rolling Feast Food Truck",
      adCopy: "Bring the party to your event! Rolling Feast Food Truck serves gourmet street food for weddings, corporate events, and private parties. Book now for your next celebration.",
      bulletPoints: [
        "Weddings & private events",
        "Corporate catering",
        "Custom menus available"
      ],
      headline: "Gourmet Food on Wheels",
      cta: "Book now",
      linkDescription: "Food truck catering",
      imageUrl: "https://images.unsplash.com/photo-1565123409695-7b5ef63a2efb?w=600&h=400&fit=crop"
    },
    {
      businessName: "Taste of Home Catering",
      adCopy: "From intimate gatherings to large celebrations, Taste of Home Catering delivers delicious, homestyle cooking that makes every event special. Let us handle the food while you enjoy the moment.",
      bulletPoints: [
        "Full-service event catering",
        "Buffet & plated options",
        "Dietary accommodations"
      ],
      headline: "Homestyle Catering for Any Event",
      cta: "Get quote",
      linkDescription: "Catering with heart",
      imageUrl: "https://images.unsplash.com/photo-1467453678174-768ec283a940?w=600&h=400&fit=crop"
    }
  ],
  
  "Bakeries / Desserts": [
    {
      businessName: "Sweet Dreams Bakery",
      adCopy: "Life is sweeter with cake! Sweet Dreams Bakery creates custom cakes, cupcakes, and pastries for birthdays, weddings, and every celebration in between.",
      bulletPoints: [
        "Custom cakes & cupcakes",
        "Wedding cake specialists",
        "Fresh baked daily"
      ],
      headline: "Custom Cakes for Every Occasion",
      cta: "Order now",
      linkDescription: "Made fresh, made special",
      imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop"
    }
  ],
  
  // ARTS & ENTERTAINMENT
  "Arts & Entertainment": [
    {
      businessName: "The Melody Music School",
      adCopy: "Discover your musical talent! The Melody Music School offers private lessons in piano, guitar, drums, and voice for students of all ages. First lesson free for new students.",
      bulletPoints: [
        "All ages & skill levels",
        "Private & group lessons",
        "Recitals & performances"
      ],
      headline: "Learn to Play Your Favorite Songs",
      cta: "Start free",
      linkDescription: "Music lessons for everyone",
      imageUrl: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop"
    },
    {
      businessName: "Canvas & Cork Art Studio",
      adCopy: "Unleash your creativity! Canvas & Cork Art Studio hosts paint nights, pottery classes, and private events. No experience needed — just bring your sense of fun.",
      bulletPoints: [
        "Paint nights & workshops",
        "Private party bookings",
        "All supplies included"
      ],
      headline: "Paint, Sip & Create",
      cta: "Book class",
      linkDescription: "Art classes for adults",
      imageUrl: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=400&fit=crop"
    }
  ],
  
  // TRAVEL & RECREATION
  "Travel Agencies / Tourism": [
    {
      businessName: "Wanderlust Travel Co.",
      adCopy: "Dreaming of your next vacation? Wanderlust Travel Co. creates personalized travel experiences — from tropical getaways to European adventures. Let us handle every detail.",
      bulletPoints: [
        "Custom vacation packages",
        "Expert travel advisors",
        "24/7 trip support"
      ],
      headline: "Your Dream Vacation Awaits",
      cta: "Plan trip",
      linkDescription: "Travel made easy",
      imageUrl: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=600&h=400&fit=crop"
    }
  ],
  
  "Travel Agencies / Tour Operators": [
    {
      businessName: "Adventure Bound Tours",
      adCopy: "Ready for the trip of a lifetime? Adventure Bound Tours creates unforgettable experiences with guided tours, custom itineraries, and insider access to the world's best destinations.",
      bulletPoints: [
        "Guided group tours",
        "Custom private itineraries",
        "All-inclusive packages"
      ],
      headline: "Adventure Starts Here",
      cta: "Explore tours",
      linkDescription: "Guided travel experiences",
      imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&h=400&fit=crop"
    },
    {
      businessName: "Sunset Cruises & Tours",
      adCopy: "Experience your city like never before. Sunset Cruises & Tours offers scenic boat tours, wine tastings, and memorable excursions for locals and visitors alike.",
      bulletPoints: [
        "Sunset harbor cruises",
        "Private charter options",
        "Group & corporate events"
      ],
      headline: "See Your City From the Water",
      cta: "Book cruise",
      linkDescription: "Unforgettable local tours",
      imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop"
    }
  ],
  
  "Sports / Recreation Facilities": [
    {
      businessName: "Ace Tennis Academy",
      adCopy: "Love the game? Ace Tennis Academy offers lessons for all ages and skill levels, plus open court time and league play. Serve up your best game with us.",
      bulletPoints: [
        "Private & group lessons",
        "Junior programs",
        "Adult leagues & socials"
      ],
      headline: "Find Your Game at Ace",
      cta: "Sign up",
      linkDescription: "Tennis for everyone",
      imageUrl: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600&h=400&fit=crop"
    },
    {
      businessName: "Strike Zone Batting Cages",
      adCopy: "Step up to the plate! Strike Zone Batting Cages offers automated pitching machines, private lessons, and party packages. Perfect for players of all ages.",
      bulletPoints: [
        "Slow to fast pitch options",
        "Private hitting lessons",
        "Birthday party packages"
      ],
      headline: "Practice Makes Perfect",
      cta: "Book cage",
      linkDescription: "Batting practice for all ages",
      imageUrl: "https://images.unsplash.com/photo-1529768167801-9173d94c2a42?w=600&h=400&fit=crop"
    }
  ],
  
  "Sports & Recreation": [
    {
      businessName: "Championship Golf Academy",
      adCopy: "Want to lower your handicap? Championship Golf Academy offers personalized lessons, club fitting, and practice facilities to take your game to the next level.",
      bulletPoints: [
        "Private & group lessons",
        "Video swing analysis",
        "All skill levels welcome"
      ],
      headline: "Improve Your Golf Game",
      cta: "Book lesson",
      linkDescription: "Expert instruction",
      imageUrl: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=600&h=400&fit=crop"
    }
  ],
  
  // AUTOMOTIVE
  "Auto Repair / Mechanic": [
    {
      businessName: "Honest Auto Repair",
      adCopy: "Tired of feeling ripped off at the shop? Honest Auto Repair provides transparent pricing, detailed explanations, and quality work you can trust. No surprises, just honest service.",
      bulletPoints: [
        "Transparent pricing upfront",
        "ASE certified mechanics",
        "12-month warranty on repairs"
      ],
      headline: "Auto Repair You Can Trust",
      cta: "Schedule now",
      linkDescription: "Honest service, fair prices",
      imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&h=400&fit=crop"
    },
    {
      businessName: "Pro Mechanic Shop",
      adCopy: "Check engine light on? Don't ignore it. Pro Mechanic Shop offers free diagnostics with any repair. Our experienced technicians will get you back on the road fast.",
      bulletPoints: [
        "Free diagnostic with repair",
        "All makes & models",
        "Same-day service available"
      ],
      headline: "Free Diagnostics With Repair",
      cta: "Book now",
      linkDescription: "Expert auto repair",
      imageUrl: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&h=400&fit=crop"
    }
  ],
  
  "Auto Repair / Maintenance": [
    {
      businessName: "Precision Auto Care",
      adCopy: "Your car deserves the best. Precision Auto Care specializes in paintless dent repair, restoring collision dents without paint or body filler. We work directly with insurance.",
      bulletPoints: [
        "Paintless collision dent repair",
        "Insurance claim assistance",
        "Hail & impact damage repair"
      ],
      headline: "No Paint. No Hassle.",
      cta: "Contact us",
      linkDescription: "Book your repair now",
      imageUrl: "https://images.unsplash.com/photo-1625047509248-ec889cbff17f?w=600&h=400&fit=crop"
    },
    {
      businessName: "Express Lube & Tire",
      adCopy: "Due for an oil change? Express Lube & Tire offers fast, affordable maintenance to keep your car running smoothly. No appointment needed — just drive in!",
      bulletPoints: [
        "Oil changes in 15 minutes",
        "Tire rotation & balancing",
        "Brake inspections"
      ],
      headline: "Quick, Quality Car Care",
      cta: "Visit today",
      linkDescription: "No appointment needed",
      imageUrl: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600&h=400&fit=crop"
    }
  ],
  
  "Auto Detailing": [
    {
      businessName: "Showroom Shine Detailing",
      adCopy: "Make your car look brand new. Showroom Shine Detailing offers full interior and exterior detailing, paint correction, and ceramic coating for that showroom finish.",
      bulletPoints: [
        "Full interior & exterior detail",
        "Ceramic coating available",
        "Mobile service offered"
      ],
      headline: "Your Car, Showroom Ready",
      cta: "Book now",
      linkDescription: "Professional auto detailing",
      imageUrl: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&h=400&fit=crop"
    }
  ],
  
  "Towing & Roadside": [
    {
      businessName: "Rapid Response Towing",
      adCopy: "Stranded on the side of the road? Rapid Response Towing provides fast, reliable service 24/7. We'll get you and your vehicle to safety quickly and professionally.",
      bulletPoints: [
        "24/7 emergency service",
        "Flatbed & wheel-lift towing",
        "Jumpstarts & lockouts"
      ],
      headline: "Fast Towing When You Need It",
      cta: "Call now",
      linkDescription: "Help is on the way",
      imageUrl: "https://images.unsplash.com/photo-1562077477-5f87f94dd48b?w=600&h=400&fit=crop"
    }
  ],
  
  "Towing / Roadside Assistance": [
    {
      businessName: "Quick Tow Services",
      adCopy: "Flat tire? Dead battery? Out of gas? Quick Tow Services is here to help 24/7. We provide fast roadside assistance and professional towing throughout the metro area.",
      bulletPoints: [
        "30-minute average response",
        "All roadside services",
        "Affordable flat rates"
      ],
      headline: "Roadside Help in 30 Minutes",
      cta: "Call now",
      linkDescription: "24/7 roadside assistance",
      imageUrl: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=600&h=400&fit=crop"
    },
    {
      businessName: "Metro Towing & Recovery",
      adCopy: "Accidents happen. Metro Towing & Recovery provides professional accident recovery, heavy-duty towing, and secure vehicle storage. Trust us to handle the tough jobs.",
      bulletPoints: [
        "Accident & recovery specialists",
        "Heavy-duty towing available",
        "Secure impound storage"
      ],
      headline: "Professional Towing & Recovery",
      cta: "Get help",
      linkDescription: "When you need us most",
      imageUrl: "https://images.unsplash.com/photo-1636761358774-9b03e8fc4416?w=600&h=400&fit=crop"
    }
  ],
  
  // EDUCATION & CHILDCARE
  "Education / Tutoring": [
    {
      businessName: "Achiever's Learning Academy",
      adCopy: "Is your student struggling in school? Achiever's Learning Academy offers individualized tutoring and support for students with learning differences. We focus on academic success, confidence, and growth.",
      bulletPoints: [
        "Individualized learning pace",
        "ADHD & Autism support",
        "Dual enrollment & college prep"
      ],
      headline: "Unlock Their Academic Potential",
      cta: "Learn more",
      linkDescription: "Specialized education that works",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
    },
    {
      businessName: "Bright Minds Tutoring",
      adCopy: "Standardized one-size-fits-all schools don't work for everyone. If your student is losing motivation, Bright Minds offers a different path — personalized learning plans for every student.",
      bulletPoints: [
        "Accredited grades 4-12",
        "Personalized learning plans",
        "Small class sizes"
      ],
      headline: "From Frustrated to Flourishing",
      cta: "Contact us",
      linkDescription: "Individualized learning for grades 4-12",
      imageUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=400&fit=crop"
    }
  ],
  
  "Childcare / Daycare": [
    {
      businessName: "Little Explorers Learning Center",
      adCopy: "Give your child the best start. Little Explorers Learning Center provides nurturing, educational childcare in a safe environment. Now enrolling for fall!",
      bulletPoints: [
        "Ages 6 weeks to 5 years",
        "Curriculum-based learning",
        "Flexible scheduling"
      ],
      headline: "Where Learning & Fun Come Together",
      cta: "Schedule tour",
      linkDescription: "Enroll your little one today",
      imageUrl: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop"
    }
  ],
  
  // EVENTS & PHOTOGRAPHY
  "Photography / Videography": [
    {
      businessName: "Captured Moments Photography",
      adCopy: "Your special moments deserve to be preserved beautifully. Captured Moments Photography specializes in weddings, portraits, and family sessions that tell your story.",
      bulletPoints: [
        "Weddings & engagements",
        "Family & senior portraits",
        "Professional editing included"
      ],
      headline: "Memories That Last Forever",
      cta: "Book session",
      linkDescription: "Professional photography services",
      imageUrl: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=400&fit=crop"
    }
  ],
  
  "Event Planning / DJ Services": [
    {
      businessName: "Epic Event Productions",
      adCopy: "Planning a wedding, party, or corporate event? Epic Event Productions handles everything from DJ services to full event coordination. Let's make your event unforgettable.",
      bulletPoints: [
        "Professional DJ services",
        "Full event planning",
        "Lighting & sound packages"
      ],
      headline: "Your Event, Perfected",
      cta: "Get quote",
      linkDescription: "Events that wow",
      imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop"
    }
  ],
  
  // HOME SERVICES
  "Home Security / Smart Home": [
    {
      businessName: "SecureHome Systems",
      adCopy: "Protect what matters most. SecureHome Systems provides professional security installation with 24/7 monitoring, smart home integration, and peace of mind.",
      bulletPoints: [
        "Professional installation",
        "24/7 monitoring included",
        "Smart home integration"
      ],
      headline: "Safety for Your Family",
      cta: "Get quote",
      linkDescription: "Home security made simple",
      imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=400&fit=crop"
    }
  ],
  
  "Moving Services": [
    {
      businessName: "Smooth Moves Relocations",
      adCopy: "Moving doesn't have to be stressful. Smooth Moves Relocations handles local and long-distance moves with care, efficiency, and transparent pricing.",
      bulletPoints: [
        "Local & long-distance moves",
        "Packing services available",
        "Free in-home estimates"
      ],
      headline: "Stress-Free Moving",
      cta: "Get quote",
      linkDescription: "Moving made easy",
      imageUrl: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&h=400&fit=crop"
    }
  ],
  
  // RETAIL
  "Retail / E-commerce": [
    {
      businessName: "Daoud's Fine Jewelry",
      adCopy: "Timeless elegance begins here. For over 130 years, Daoud's Fine Jewelry has been trusted for life's most meaningful moments — engagement rings, luxury watches, and designer pieces.",
      bulletPoints: [
        "Luxury pre-owned watches",
        "Stunning engagement rings",
        "Buy, sell & trade gold"
      ],
      headline: "Timeless Elegance",
      cta: "Contact us",
      linkDescription: "130+ years of excellence",
      imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop"
    }
  ],
  
  // SENIOR CARE
  "Senior Care / Home Health": [
    {
      businessName: "Comfort Keepers Home Care",
      adCopy: "Help your loved ones stay independent at home. Comfort Keepers provides compassionate in-home care, companionship, and assistance with daily activities.",
      bulletPoints: [
        "Personal care assistance",
        "Companionship services",
        "Flexible scheduling"
      ],
      headline: "Compassionate Care at Home",
      cta: "Learn more",
      linkDescription: "In-home care you can trust",
      imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop"
    }
  ],
  
  // STORAGE
  "Self Storage": [
    {
      businessName: "Metro Storage Solutions",
      adCopy: "Spring clutter meets its match! Metro Storage Solutions offers secure, affordable storage units in multiple sizes. Reserve online and start storing today.",
      bulletPoints: [
        "Units starting at $60/mo",
        "Multiple sizes available",
        "Easy online reservations"
      ],
      headline: "Secure Storage for $60",
      cta: "See details",
      linkDescription: "Reserve today",
      imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop"
    },
    {
      businessName: "SafeKeep Storage",
      adCopy: "Need extra space? SafeKeep Storage offers climate-controlled units, 24-hour access, and top-notch security. Your belongings are safe with us.",
      bulletPoints: [
        "Climate-controlled units",
        "24-hour access",
        "On-site security"
      ],
      headline: "Your Stuff, Protected",
      cta: "Reserve unit",
      linkDescription: "Secure self storage",
      imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop"
    }
  ],
  
  // NONPROFIT
  "Religious Organizations": [
    {
      businessName: "Community Faith Church",
      adCopy: "You're invited! Community Faith Church welcomes everyone to experience uplifting worship, meaningful community, and a place to belong. Join us this Sunday.",
      bulletPoints: [
        "Sunday services at 9am & 11am",
        "Kids programs available",
        "Everyone welcome"
      ],
      headline: "A Place to Belong",
      cta: "Learn more",
      linkDescription: "Join us this Sunday",
      imageUrl: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=400&fit=crop"
    }
  ],
  
  "Nonprofits / Charities": [
    {
      businessName: "Helping Hands Foundation",
      adCopy: "Together, we can make a difference. Helping Hands Foundation provides food, shelter, and support to families in need. Your donation changes lives.",
      bulletPoints: [
        "100% goes to programs",
        "Local community impact",
        "Volunteer opportunities"
      ],
      headline: "Give Hope. Change Lives.",
      cta: "Donate now",
      linkDescription: "Every gift matters",
      imageUrl: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop"
    }
  ],
  
  // AGRICULTURE & OUTDOOR SERVICES
  "Agriculture & Outdoor Services": [
    {
      businessName: "Green Valley Nursery",
      adCopy: "Spring planting season is here! Green Valley Nursery offers a wide selection of trees, shrubs, perennials, and annuals. Plus expert advice to help your garden thrive.",
      bulletPoints: [
        "Locally grown plants",
        "Expert gardening advice",
        "Landscape design services"
      ],
      headline: "Your Garden Starts Here",
      cta: "Visit us",
      linkDescription: "Quality plants, expert care",
      imageUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop"
    },
    {
      businessName: "Bright Lights Holiday Installers",
      adCopy: "Make your home shine this holiday season! Bright Lights Holiday Installers provides professional Christmas light installation, maintenance, and takedown. Sit back and enjoy the magic.",
      bulletPoints: [
        "Professional installation",
        "Maintenance included",
        "Takedown & storage"
      ],
      headline: "Professional Holiday Lights",
      cta: "Get quote",
      linkDescription: "Holiday magic, hassle-free",
      imageUrl: "https://images.unsplash.com/photo-1512389142860-9c449e58a814?w=600&h=400&fit=crop"
    }
  ],
  
  "Snow Removal": [
    {
      businessName: "Arctic Plow Services",
      adCopy: "Don't let snow slow you down. Arctic Plow Services offers reliable residential and commercial snow removal to keep your property safe and accessible all winter.",
      bulletPoints: [
        "24/7 emergency service",
        "Residential & commercial",
        "Seasonal contracts available"
      ],
      headline: "Snow Gone, Worries Gone",
      cta: "Get quote",
      linkDescription: "Reliable snow removal",
      imageUrl: "https://images.unsplash.com/photo-1457269449834-928af64c684d?w=600&h=400&fit=crop"
    }
  ],
  
  // EMPLOYMENT & STAFFING
  "Employment & Staffing": [
    {
      businessName: "Premier Staffing Solutions",
      adCopy: "Finding the right talent shouldn't be hard. Premier Staffing Solutions connects businesses with qualified candidates for temporary, temp-to-hire, and direct placement positions.",
      bulletPoints: [
        "Temporary & permanent placements",
        "Skilled trades & office staff",
        "Fast turnaround times"
      ],
      headline: "Find Your Next Great Hire",
      cta: "Contact us",
      linkDescription: "Staffing solutions that work",
      imageUrl: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=400&fit=crop"
    },
    {
      businessName: "CareerPath Recruiting",
      adCopy: "Looking for your next opportunity? CareerPath Recruiting helps job seekers find rewarding careers with top employers. Let us help you take the next step.",
      bulletPoints: [
        "Executive & professional roles",
        "Resume support included",
        "No fees for job seekers"
      ],
      headline: "Your Career, Elevated",
      cta: "Apply now",
      linkDescription: "Connecting talent with opportunity",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop"
    }
  ],
  
  // ADDITIONAL MAPPINGS FOR PLACEHOLDER CATEGORIES
  "Education & Childcare": [
    {
      businessName: "Achiever's Learning Academy",
      adCopy: "Is your student struggling in school? Achiever's Learning Academy offers individualized tutoring and support for students with learning differences. We focus on academic success, confidence, and growth.",
      bulletPoints: [
        "Individualized learning pace",
        "ADHD & Autism support",
        "Dual enrollment & college prep"
      ],
      headline: "Unlock Their Academic Potential",
      cta: "Learn more",
      linkDescription: "Specialized education that works",
      imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop"
    },
    {
      businessName: "Little Explorers Learning Center",
      adCopy: "Give your child the best start. Little Explorers Learning Center provides nurturing, educational childcare in a safe environment. Now enrolling for fall!",
      bulletPoints: [
        "Ages 6 weeks to 5 years",
        "Curriculum-based learning",
        "Flexible scheduling"
      ],
      headline: "Where Learning & Fun Come Together",
      cta: "Schedule tour",
      linkDescription: "Enroll your little one today",
      imageUrl: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=400&fit=crop"
    }
  ],
  
  "Events & Photography": [
    {
      businessName: "Captured Moments Photography",
      adCopy: "Your special moments deserve to be preserved beautifully. Captured Moments Photography specializes in weddings, portraits, and family sessions that tell your story.",
      bulletPoints: [
        "Weddings & engagements",
        "Family & senior portraits",
        "Professional editing included"
      ],
      headline: "Memories That Last Forever",
      cta: "Book session",
      linkDescription: "Professional photography services",
      imageUrl: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=400&fit=crop"
    },
    {
      businessName: "Epic Event Productions",
      adCopy: "Planning a wedding, party, or corporate event? Epic Event Productions handles everything from DJ services to full event coordination. Let's make your event unforgettable.",
      bulletPoints: [
        "Professional DJ services",
        "Full event planning",
        "Lighting & sound packages"
      ],
      headline: "Your Event, Perfected",
      cta: "Get quote",
      linkDescription: "Events that wow",
      imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop"
    }
  ],
  
  "Home Services": [
    {
      businessName: "Smooth Moves Relocations",
      adCopy: "Moving doesn't have to be stressful. Smooth Moves Relocations handles local and long-distance moves with care, efficiency, and transparent pricing.",
      bulletPoints: [
        "Local & long-distance moves",
        "Packing services available",
        "Free in-home estimates"
      ],
      headline: "Stress-Free Moving",
      cta: "Get quote",
      linkDescription: "Moving made easy",
      imageUrl: "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=600&h=400&fit=crop"
    },
    {
      businessName: "SecureHome Systems",
      adCopy: "Protect what matters most. SecureHome Systems provides professional security installation with 24/7 monitoring, smart home integration, and peace of mind.",
      bulletPoints: [
        "Professional installation",
        "24/7 monitoring included",
        "Smart home integration"
      ],
      headline: "Safety for Your Family",
      cta: "Get quote",
      linkDescription: "Home security made simple",
      imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?w=600&h=400&fit=crop"
    }
  ],
  
  "Retail": [
    {
      businessName: "Daoud's Fine Jewelry",
      adCopy: "Timeless elegance begins here. For over 130 years, Daoud's Fine Jewelry has been trusted for life's most meaningful moments - engagement rings, luxury watches, and designer pieces.",
      bulletPoints: [
        "Luxury pre-owned watches",
        "Stunning engagement rings",
        "Buy, sell & trade gold"
      ],
      headline: "Timeless Elegance",
      cta: "Contact us",
      linkDescription: "130+ years of excellence",
      imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop"
    },
    {
      businessName: "Bloom Boutique",
      adCopy: "Find your style at Bloom Boutique! We curate trendy, affordable fashion for every occasion. New arrivals weekly - stop by and discover your next favorite outfit.",
      bulletPoints: [
        "Curated fashion finds",
        "New arrivals weekly",
        "Personal styling available"
      ],
      headline: "Fashion That Fits Your Life",
      cta: "Shop now",
      linkDescription: "Trendy styles, great prices",
      imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop"
    }
  ],
  
  "Senior & Home Care": [
    {
      businessName: "Comfort Keepers Home Care",
      adCopy: "Help your loved ones stay independent at home. Comfort Keepers provides compassionate in-home care, companionship, and assistance with daily activities.",
      bulletPoints: [
        "Personal care assistance",
        "Companionship services",
        "Flexible scheduling"
      ],
      headline: "Compassionate Care at Home",
      cta: "Learn more",
      linkDescription: "In-home care you can trust",
      imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=600&h=400&fit=crop"
    },
    {
      businessName: "Golden Years Assisted Living",
      adCopy: "A warm, welcoming community awaits. Golden Years Assisted Living offers personalized care, engaging activities, and a supportive environment where seniors thrive.",
      bulletPoints: [
        "24/7 care team on-site",
        "Engaging daily activities",
        "Restaurant-style dining"
      ],
      headline: "Where Seniors Thrive",
      cta: "Schedule tour",
      linkDescription: "Discover our community",
      imageUrl: "https://images.unsplash.com/photo-1559234938-b60fff04894d?w=600&h=400&fit=crop"
    }
  ],
  
  "Nonprofit & Community": [
    {
      businessName: "Community Faith Church",
      adCopy: "You're invited! Community Faith Church welcomes everyone to experience uplifting worship, meaningful community, and a place to belong. Join us this Sunday.",
      bulletPoints: [
        "Sunday services at 9am & 11am",
        "Kids programs available",
        "Everyone welcome"
      ],
      headline: "A Place to Belong",
      cta: "Learn more",
      linkDescription: "Join us this Sunday",
      imageUrl: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=600&h=400&fit=crop"
    },
    {
      businessName: "Helping Hands Foundation",
      adCopy: "Together, we can make a difference. Helping Hands Foundation provides food, shelter, and support to families in need. Your donation changes lives.",
      bulletPoints: [
        "100% goes to programs",
        "Local community impact",
        "Volunteer opportunities"
      ],
      headline: "Give Hope. Change Lives.",
      cta: "Donate now",
      linkDescription: "Every gift matters",
      imageUrl: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&h=400&fit=crop"
    }
  ]
};

// Helper function to get ad examples for a subcategory or category
export function getAdExamples(l2Name: string, l1Name?: string): SocialAdExample[] {
  // Try exact match on L2 first
  if (socialAdExamples[l2Name]) {
    return socialAdExamples[l2Name];
  }
  
  // Try partial match on L2
  const keys = Object.keys(socialAdExamples);
  for (const key of keys) {
    if (l2Name.toLowerCase().includes(key.toLowerCase()) || 
        key.toLowerCase().includes(l2Name.toLowerCase())) {
      return socialAdExamples[key];
    }
  }
  
  // Try matching on L1 name (for placeholder categories with no subcategories)
  if (l1Name) {
    if (socialAdExamples[l1Name]) {
      return socialAdExamples[l1Name];
    }
    
    // Try partial match on L1
    for (const key of keys) {
      if (l1Name.toLowerCase().includes(key.toLowerCase()) || 
          key.toLowerCase().includes(l1Name.toLowerCase())) {
        return socialAdExamples[key];
      }
    }
  }
  
  // If no match found, return empty array
  return [];
}

// Get ad examples for a full L1 category (used for placeholder categories)
export function getAdExamplesForCategory(l1Name: string): SocialAdExample[] {
  return getAdExamples(l1Name, l1Name);
}

// Industries that should show LinkedIn ads (B2B or professional services)
export const linkedinIndustries = [
  'Legal Services',
  'Financial Services',
  'Insurance',
  'Accounting / Tax Services',
  'Business Consulting',
  'IT Services',
  'Employment & Staffing',
  'Real Estate',
  'Commercial Real Estate',
  'Marketing / Advertising',
  'Legal / Attorneys',
  'Insurance Agents',
  'Financial Advisors',
  'Mortgage / Lending',
  'Property Management',
  'Business Services'
];

// Check if an industry should show LinkedIn ads
export function shouldShowLinkedIn(l2Name: string, l1Name?: string): boolean {
  const checkName = (name: string) => {
    return linkedinIndustries.some(industry => 
      name.toLowerCase().includes(industry.toLowerCase()) ||
      industry.toLowerCase().includes(name.toLowerCase())
    );
  };
  
  if (checkName(l2Name)) return true;
  if (l1Name && checkName(l1Name)) return true;
  return false;
}
