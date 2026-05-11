'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { ArrowLeft, Shield, Search, X, BarChart3, DollarSign, Lightbulb, Trophy, HelpCircle, MessageSquare } from 'lucide-react';
import { benchmarkData, getIndustryIcon, synonymMap } from '@/lib/benchmark-data';
import type { Category, Subcategory } from '@/lib/benchmark-data';
import { BenchmarkCard } from '@/components/benchmark-card';
import { CategoryGrid } from '@/components/category-grid';
import { SummaryStats } from '@/components/summary-stats';
import { SalesResourcesContent } from '@/components/sales-resources-content';
import { 
  pricingTiers, 
  faqs, 
  objectionHandlers,
  pitchScripts,
  reportMetrics,
  keyExpectations,
  leadBenchmarks,
  ctrBenchmarks,
  comparisonData,
  stackingRules,
  first90DaysTimeline,
  monthlyExpectations,
  discoveryQuestions,
  successStories,
  clientSuccessChecklist
} from '@/lib/sales-resources';

type MainTab = 'benchmarks' | 'pricing' | 'selling' | 'success' | 'faq';
type Region = 'us' | 'ca' | 'au';

interface SynonymMatch {
  searchTerm: string;
  mappedTo: string;
  isL2: boolean;
  category: Category;
  subcategory?: Subcategory;
}

interface IndustrySearchResult {
  type: 'industry';
  category: Category;
  subcategory?: Subcategory;
  matchType: 'l1' | 'l2' | 'synonym';
  synonymMatch?: SynonymMatch;
}

interface ResourceSearchResult {
  type: 'resource';
  resourceType: 'pricing' | 'faq' | 'objection' | 'pitch';
  title: string;
  description: string;
  tab: MainTab;
}

type SearchResult = IndustrySearchResult | ResourceSearchResult;

export default function BenchmarkLookup() {
  const [activeTab, setActiveTab] = useState<MainTab>('benchmarks');
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(null);
  const [selectedView, setSelectedView] = useState<{
    category: Category;
    subcategory?: Subcategory;
    isL1View: boolean;
    synonymMatch?: SynonymMatch;
  } | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<Region>('us');
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  
  const searchRef = useRef<HTMLDivElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);
  
  const regions: { id: Region; label: string; flag: string }[] = [
    { id: 'us', label: 'US', flag: '🇺🇸' },
    { id: 'ca', label: 'Canada', flag: '🇨🇦' },
    { id: 'au', label: 'Australia / NZ', flag: '🇦🇺' },
  ];
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
      if (regionRef.current && !regionRef.current.contains(event.target as Node)) {
        setShowRegionDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const tabs = [
    { id: 'benchmarks' as MainTab, label: 'Industry Benchmarks', icon: BarChart3 },
    { id: 'pricing' as MainTab, label: 'Pricing & Packages', icon: DollarSign },
    { id: 'selling' as MainTab, label: 'Selling Tools', icon: Lightbulb },
    { id: 'success' as MainTab, label: 'Client Success', icon: Trophy },
    { id: 'faq' as MainTab, label: 'FAQ', icon: HelpCircle },
  ];
  
  // Filter categories based on dropdown selection
  const filteredCategories = useMemo(() => {
    if (!selectedCategoryFilter) return benchmarkData.categories;
    return benchmarkData.categories.filter(cat => cat.l1 === selectedCategoryFilter);
  }, [selectedCategoryFilter]);
  
  // Unified search across industries and resources
  const getSearchResults = (): SearchResult[] => {
    if (!searchQuery.trim()) return [];
    
    const query = searchQuery.toLowerCase().trim();
    const results: SearchResult[] = [];
    
    // Search Industries (L2 first, then L1, then synonyms)
    benchmarkData.categories.forEach(category => {
      category.subcategories.forEach(sub => {
        if (sub.l2.toLowerCase().includes(query)) {
          results.push({ type: 'industry', category, subcategory: sub, matchType: 'l2' });
        }
      });
    });
    
    if (results.filter(r => r.type === 'industry').length === 0) {
      benchmarkData.categories.forEach(category => {
        if (category.l1_accounts !== null && category.l1.toLowerCase().includes(query)) {
          results.push({ type: 'industry', category, matchType: 'l1' });
        }
      });
    }
    
    if (results.filter(r => r.type === 'industry').length === 0) {
      // Check synonym map
      Object.entries(synonymMap).forEach(([key, mappedTo]) => {
        if (key.includes(query) || query.includes(key)) {
          for (const category of benchmarkData.categories) {
            if (category.l1 === mappedTo) {
              if (!results.some(r => r.type === 'industry' && (r as IndustrySearchResult).category.l1 === category.l1 && !(r as IndustrySearchResult).subcategory)) {
                results.push({
                  type: 'industry',
                  category,
                  matchType: 'synonym',
                  synonymMatch: { searchTerm: key, mappedTo: category.l1, isL2: false, category }
                });
              }
              break;
            }
            for (const sub of category.subcategories) {
              if (sub.l2 === mappedTo) {
                if (!results.some(r => r.type === 'industry' && (r as IndustrySearchResult).subcategory?.l2 === sub.l2)) {
                  results.push({
                    type: 'industry',
                    category,
                    subcategory: sub,
                    matchType: 'synonym',
                    synonymMatch: { searchTerm: key, mappedTo: sub.l2, isL2: true, category, subcategory: sub }
                  });
                }
                break;
              }
            }
          }
        }
      });
    }
    
    // Search Pricing/Packages
    const pricingKeywords = ['price', 'pricing', 'cost', 'package', 'tier', 'bronze', 'silver', 'gold', 'instagram', 'facebook', 'linkedin', 'meta', '$500', '$750', '$1000', '500', '750', '1000'];
    if (pricingKeywords.some(kw => query.includes(kw) || kw.includes(query))) {
      pricingTiers.forEach(tier => {
        if (
          tier.name.toLowerCase().includes(query) ||
          tier.platforms.some(p => p.toLowerCase().includes(query)) ||
          tier.price.toString().includes(query) ||
          `$${tier.price}`.includes(query)
        ) {
          results.push({
            type: 'resource',
            resourceType: 'pricing',
            title: `${tier.name} Package - $${tier.price}/mo`,
            description: `${tier.platforms.join(' & ')} - ${tier.bestFor}`,
            tab: 'pricing'
          });
        }
      });
      // Add general pricing result if searching for general pricing terms
      if (['price', 'pricing', 'cost', 'package', 'tier'].some(kw => query.includes(kw))) {
        if (!results.some(r => r.type === 'resource' && r.resourceType === 'pricing')) {
          results.push({
            type: 'resource',
            resourceType: 'pricing',
            title: 'Pricing & Packages',
            description: 'Compare Bronze, Silver, and Gold packages',
            tab: 'pricing'
          });
        }
      }
    }
    
    // Search FAQs
    faqs.forEach(faq => {
      if (faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: faq.question,
          description: faq.answer.substring(0, 100) + '...',
          tab: 'faq'
        });
      }
    });
    
    // Search Objection Handlers
    objectionHandlers.forEach(obj => {
      if (obj.objection.toLowerCase().includes(query) || obj.response.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'objection',
          title: obj.objection,
          description: obj.response.substring(0, 100) + '...',
          tab: 'selling'
        });
      }
    });
    
    // Search Pitch Scripts
    pitchScripts.forEach(pitch => {
      if (pitch.scenario.toLowerCase().includes(query) || pitch.opener.toLowerCase().includes(query) || 
          pitch.valueProps.some(vp => vp.toLowerCase().includes(query)) ||
          pitch.closer.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'pitch',
          title: pitch.scenario,
          description: pitch.opener.substring(0, 100) + '...',
          tab: 'selling'
        });
      }
    });
    
    // Search Report Metrics (CTR, impressions, reach, clicks, leads)
    reportMetrics.forEach(metric => {
      if (metric.metric.toLowerCase().includes(query) || 
          metric.definition.toLowerCase().includes(query) ||
          metric.whatItMeans.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: metric.metric,
          description: metric.definition.substring(0, 100) + '...',
          tab: 'success'
        });
      }
    });
    
    // Search Lead Benchmarks
    const leadKeywords = ['lead', 'leads', 'lead form', 'lead quality', 'form fill', 'form submission', 'conversion', 'lead generation', 'qualified', 'unqualified'];
    if (leadKeywords.some(kw => query.includes(kw) || kw.includes(query))) {
      results.push({
        type: 'resource',
        resourceType: 'faq',
        title: 'Lead Form Benchmarks',
        description: 'Industry standard is 1 lead per 2,000 impressions. High performing is 1 per 1,000-2,000.',
        tab: 'first90'
      });
    }
    leadBenchmarks.tiers.forEach(tier => {
      if (tier.status.toLowerCase().includes(query) || tier.description.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: `Lead Performance: ${tier.status}`,
          description: `${tier.range} - ${tier.description}`,
          tab: 'success'
        });
      }
    });
    
    // Search CTR Benchmarks
    const ctrKeywords = ['ctr', 'click through', 'click-through', 'click rate', 'benchmark', 'average', 'performance'];
    if (ctrKeywords.some(kw => query.includes(kw))) {
      if (!results.some(r => r.title === 'CTR Performance Benchmarks')) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: 'CTR Performance Benchmarks',
          description: `Thryv average is ${ctrBenchmarks.thryvAverage}. Industry standard is 1-1.5%.`,
          tab: 'success'
        });
      }
    }
    
    // Search Key Expectations (what is social ads, brand awareness, etc.)
    const expectationKeywords = ['brand awareness', 'visibility', 'recognition', 'not leads', 'not a leads', 'awareness', 'engagement'];
    if (expectationKeywords.some(kw => query.includes(kw))) {
      results.push({
        type: 'resource',
        resourceType: 'faq',
        title: 'Setting Proper Expectations',
        description: keyExpectations.criticalMessage.substring(0, 100) + '...',
        tab: 'first90'
      });
    }
    
    // Search Comparison Data (boosted posts vs social ads)
    const comparisonKeywords = ['boosted post', 'boost', 'boosting', 'vs', 'versus', 'compare', 'comparison', 'difference'];
    if (comparisonKeywords.some(kw => query.includes(kw))) {
      results.push({
        type: 'resource',
        resourceType: 'pricing',
        title: 'Social Ads vs Boosted Posts',
        description: 'See the full comparison of Thryv Social Ads vs DIY boosted posts',
        tab: 'pricing'
      });
    }
    
    // Search Stacking Rules
    const stackingKeywords = ['stack', 'stacking', 'multiple', 'combine', 'add on', 'addon', 'upgrade'];
    if (stackingKeywords.some(kw => query.includes(kw))) {
      results.push({
        type: 'resource',
        resourceType: 'pricing',
        title: 'Package Stacking Rules',
        description: stackingRules.rules[0],
        tab: 'pricing'
      });
    }
    
    // Search Timeline/Onboarding
    first90DaysTimeline.forEach(phase => {
      if (phase.title.toLowerCase().includes(query) || 
          phase.description.toLowerCase().includes(query) ||
          phase.keyPoints.some(kp => kp.toLowerCase().includes(query))) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: `${phase.title}`,
          description: `${phase.timing}: ${phase.description}`,
          tab: 'success'
        });
      }
    });
    
    // Search Monthly Expectations
    monthlyExpectations.forEach(month => {
      if (month.title.toLowerCase().includes(query) || 
          month.description.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: `${month.month}: ${month.title}`,
          description: month.description.substring(0, 100) + '...',
          tab: 'success'
        });
      }
    });
    
    // General First 90 Days keywords
    const first90Keywords = ['90 days', 'first 90', 'onboarding', 'timeline', 'expect', 'expectation', 'learning phase', 'optimization', 'launch', 'preview', 'ad creation'];
    if (first90Keywords.some(kw => query.includes(kw) || kw.includes(query))) {
      if (!results.some(r => r.title === 'First 90 Days Overview')) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: 'First 90 Days Overview',
          description: 'What to expect in your first 90 days with Thryv Social Ads',
          tab: 'success'
        });
      }
    }
    
    // Search Discovery Questions
    discoveryQuestions.categories.forEach(category => {
      category.questions.forEach(q => {
        if (q.question.toLowerCase().includes(query) || q.purpose.toLowerCase().includes(query)) {
          results.push({
            type: 'resource',
            resourceType: 'faq',
            title: q.question,
            description: q.purpose,
            tab: 'selling'
          });
        }
      });
    });
    
    // Search Success Stories by industry
    successStories.forEach(story => {
      if (story.industry.toLowerCase().includes(query) || 
          story.quote.toLowerCase().includes(query) ||
          story.highlight.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: `${story.industry} Success Story`,
          description: `${story.results.ctr} CTR - ${story.highlight}`,
          tab: 'success'
        });
      }
    });
    
    // Search Client Checklist
    const allChecklistItems = [
      ...clientSuccessChecklist.prelaunch,
      ...clientSuccessChecklist.forBestResults
    ];
    allChecklistItems.forEach(item => {
      if (item.item.toLowerCase().includes(query) || item.description.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: item.item,
          description: item.description,
          tab: 'success'
        });
      }
    });
    
    // Search Red Flags
    clientSuccessChecklist.redFlags.forEach(flag => {
      if (flag.flag.toLowerCase().includes(query) || flag.impact.toLowerCase().includes(query)) {
        results.push({
          type: 'resource',
          resourceType: 'faq',
          title: `Red Flag: ${flag.flag}`,
          description: flag.impact,
          tab: 'success'
        });
      }
    });
    
    // Comprehensive conversational search patterns
    const conversationalPatterns: { patterns: string[], result: { title: string, description: string, tab: MainTab } }[] = [
      // Objection handling - price related
      { patterns: ['too expensive', 'too much', 'cost too', 'can\'t afford', 'budget', 'cheaper', 'discount', 'price objection', 'expensive'], 
        result: { title: 'Price Objections', description: 'How to handle "it\'s too expensive" and budget concerns', tab: 'selling' } },
      
      // Objection handling - value related
      { patterns: ['not working', 'doesn\'t work', 'no results', 'not seeing', 'waste of money', 'roi', 'return on investment', 'is it worth'],
        result: { title: 'Value & Results Objections', description: 'How to address concerns about results and ROI', tab: 'selling' } },
      
      // Objection handling - timing
      { patterns: ['not ready', 'think about it', 'not now', 'later', 'busy season', 'slow season', 'bad time', 'wait'],
        result: { title: 'Timing Objections', description: 'How to handle "not the right time" concerns', tab: 'selling' } },
      
      // Objection handling - competition
      { patterns: ['already have', 'use someone else', 'competitor', 'another company', 'doing it myself', 'diy', 'do it myself', 'in house'],
        result: { title: 'Competition Objections', description: 'How to differentiate from competitors and DIY', tab: 'selling' } },
      
      // Objection handling - trust
      { patterns: ['don\'t trust', 'scam', 'tried before', 'didn\'t work before', 'burned', 'bad experience'],
        result: { title: 'Trust Objections', description: 'How to build trust with skeptical prospects', tab: 'selling' } },
      
      // Lead quality concerns
      { patterns: ['lead quality', 'bad leads', 'unqualified', 'junk leads', 'not good leads', 'quality of leads', 'leads aren\'t', 'leads are bad', 'poor leads'],
        result: { title: 'Lead Quality Expectations', description: 'Social leads differ from search - users are scrolling, not searching', tab: 'success' } },
      
      // Lead volume concerns
      { patterns: ['not enough leads', 'more leads', 'need more', 'lead volume', 'how many leads', 'expected leads', 'leads per', 'few leads'],
        result: { title: 'Lead Form Benchmarks', description: 'Industry standard: 1 lead per 2,000 impressions', tab: 'success' } },
      
      // What to say / How to pitch
      { patterns: ['what do i say', 'how do i say', 'what should i say', 'how to explain', 'how do i tell', 'what to tell', 'how to pitch', 'elevator pitch'],
        result: { title: 'Quick Pitch Scripts', description: 'Ready-to-use scripts for different scenarios', tab: 'selling' } },
      
      // Cold calling / Prospecting
      { patterns: ['cold call', 'cold calling', 'prospecting', 'new prospect', 'first call', 'initial call', 'opener', 'opening line'],
        result: { title: 'Cold Open Pitch', description: 'Script for first-time prospect conversations', tab: 'selling' } },
      
      // Existing customer upsell
      { patterns: ['upsell', 'existing customer', 'current client', 'add on', 'upgrade', 'cross sell', 'already a customer'],
        result: { title: 'Existing Customer Pitch', description: 'How to add Social Ads to current clients', tab: 'selling' } },
      
      // Pricing questions
      { patterns: ['how much', 'what does it cost', 'price', 'pricing', 'what\'s the cost', 'package price', 'monthly cost', 'per month'],
        result: { title: 'Pricing & Packages', description: 'Bronze $500, Silver $750, Gold $1000/month', tab: 'pricing' } },
      
      // Package differences
      { patterns: ['difference between', 'which package', 'bronze vs', 'silver vs', 'gold vs', 'what\'s included', 'package include', 'compare package'],
        result: { title: 'Package Comparison', description: 'Compare Bronze, Silver, and Gold features', tab: 'pricing' } },
      
      // Instagram specific
      { patterns: ['instagram', 'insta', 'ig', 'does it include instagram', 'instagram ads', 'instagram included'],
        result: { title: 'Silver & Gold Packages', description: 'Instagram is included in Silver ($750) and Gold ($1000)', tab: 'pricing' } },
      
      // LinkedIn specific
      { patterns: ['linkedin', 'linked in', 'b2b', 'business to business', 'professional'],
        result: { title: 'Gold Package', description: 'LinkedIn is available in Gold ($1000) package only', tab: 'pricing' } },
      
      // Facebook only
      { patterns: ['facebook only', 'just facebook', 'only facebook', 'fb only'],
        result: { title: 'Bronze Package', description: 'Facebook-only option at $500/month', tab: 'pricing' } },
      
      // Reports / Metrics
      { patterns: ['monthly report', 'report', 'metrics', 'how to read', 'understand report', 'what does', 'mean on report'],
        result: { title: 'Understanding Monthly Reports', description: 'How to interpret impressions, reach, clicks, and CTR', tab: 'success' } },
      
      // CTR specific
      { patterns: ['ctr', 'click through', 'click rate', 'good ctr', 'average ctr', 'ctr benchmark', 'what is ctr'],
        result: { title: 'CTR Benchmarks', description: 'Thryv average: 2.4%. Industry standard: 1-1.5%', tab: 'success' } },
      
      // Impressions
      { patterns: ['impression', 'impressions', 'how many views', 'ad views', 'times shown'],
        result: { title: 'Understanding Impressions', description: 'Number of times your ad was shown on screen', tab: 'success' } },
      
      // Reach
      { patterns: ['reach', 'unique', 'people reached', 'how many people'],
        result: { title: 'Understanding Reach', description: 'Unique number of people who saw the ad', tab: 'success' } },
      
      // Timeline / Onboarding
      { patterns: ['how long', 'when will', 'timeline', 'how soon', 'when do ads', 'launch date', 'go live', 'start running'],
        result: { title: 'Onboarding Timeline', description: 'Ads launch ~7 days after preview approval', tab: 'success' } },
      
      // First 90 days
      { patterns: ['first 90', '90 days', 'first month', 'first few months', 'what to expect', 'getting started'],
        result: { title: 'First 90 Days', description: 'Month 1: Learning, Month 2: Optimization, Month 3: Full performance', tab: 'success' } },
      
      // Learning phase
      { patterns: ['learning phase', 'algorithm', 'optimization', 'when will it improve', 'getting better', 'ramp up'],
        result: { title: 'Campaign Learning Phase', description: 'Campaigns need 30-60 days to fully optimize', tab: 'success' } },
      
      // Boosted posts comparison
      { patterns: ['boosted post', 'boost', 'boosting', 'vs boost', 'better than boost', 'difference from boost'],
        result: { title: 'Social Ads vs Boosted Posts', description: 'Professional management vs DIY boosting comparison', tab: 'pricing' } },
      
      // What is Social Ads
      { patterns: ['what is social', 'what are social', 'explain social', 'social ads overview', 'how does social'],
        result: { title: 'What is Thryv Social Ads?', description: 'Professionally managed social media advertising', tab: 'faq' } },
      
      // Lead Ads / Form fills
      { patterns: ['lead ad', 'lead form', 'form fill', 'lead generation', 'capture leads', 'get leads'],
        result: { title: 'Meta Lead Ads', description: 'Silver & Gold can run lead forms instead of traffic campaigns', tab: 'success' } },
      
      // Special ad categories
      { patterns: ['special ad', 'housing', 'real estate', 'employment', 'job', 'hiring', 'credit', 'loan', 'mortgage', 'restricted'],
        result: { title: 'Special Ad Categories', description: 'Housing, employment, and credit have targeting restrictions', tab: 'faq' } },
      
      // Client not happy
      { patterns: ['client unhappy', 'customer unhappy', 'not happy', 'complaining', 'upset', 'angry', 'frustrated', 'wants to cancel'],
        result: { title: 'Handling Unhappy Clients', description: 'Objection handlers for dissatisfied customers', tab: 'selling' } },
      
      // Cancellation
      { patterns: ['cancel', 'cancellation', 'want to stop', 'end service', 'terminate'],
        result: { title: 'Cancellation Objections', description: 'How to retain clients considering cancellation', tab: 'selling' } },
      
      // Seasonal businesses
      { patterns: ['seasonal', 'slow season', 'off season', 'busy season', 'hvac', 'landscaping', 'pool', 'pest control'],
        result: { title: 'Seasonal Business Pitch', description: 'How to sell to businesses with seasonal fluctuations', tab: 'selling' } },
      
      // Success / Best practices
      { patterns: ['success', 'best practice', 'tips', 'advice', 'how to succeed', 'keys to', 'make it work'],
        result: { title: 'Keys to Success', description: 'Best practices to share with clients', tab: 'success' } },
      
      // Creative / Content
      { patterns: ['creative', 'ad creative', 'images', 'photos', 'video', 'content', 'what kind of'],
        result: { title: 'Creative & Content', description: 'What makes good social ad creative', tab: 'faq' } },
      
      // Targeting
      { patterns: ['targeting', 'audience', 'who sees', 'demographics', 'reach the right', 'target audience'],
        result: { title: 'Audience Targeting', description: 'How Thryv targets the right customers', tab: 'faq' } },
      
      // General help
      { patterns: ['help', 'don\'t know', 'confused', 'not sure', 'question about'],
        result: { title: 'FAQ', description: 'Frequently asked questions about Thryv Social Ads', tab: 'faq' } },
      
      // Discovery Questions
      { patterns: ['discovery', 'qualifying', 'qualify', 'question to ask', 'what to ask', 'pain point', 'uncover', 'needs analysis'],
        result: { title: 'Discovery Questions', description: 'Questions to qualify prospects and uncover pain points', tab: 'selling' } },
      
      // Success Stories
      { patterns: ['success story', 'case study', 'example', 'results', 'proof', 'worked for', 'testimonial', 'real results'],
        result: { title: 'Success Stories', description: 'Real results from Thryv Social Ads clients', tab: 'success' } },
      
      // Client Checklist
      { patterns: ['checklist', 'onboard', 'what do they need', 'requirements', 'client needs', 'set up', 'red flag', 'churn'],
        result: { title: 'Client Success Checklist', description: 'Pre-launch requirements and success factors', tab: 'success' } }
    ];
    
    conversationalPatterns.forEach(({ patterns, result }) => {
      if (patterns.some(p => query.includes(p))) {
        if (!results.some(r => (r as ResourceSearchResult).title === result.title)) {
          results.push({
            type: 'resource',
            resourceType: 'faq',
            title: result.title,
            description: result.description,
            tab: result.tab
          });
        }
      }
    });
    
    // Deduplicate results by title
    const seen = new Set<string>();
    const deduped = results.filter(r => {
      const key = r.type === 'industry' 
        ? `industry-${(r as IndustrySearchResult).subcategory?.l2 || (r as IndustrySearchResult).category.l1}`
        : `resource-${(r as ResourceSearchResult).title}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    
    return deduped.slice(0, 12);
  };
  
  const searchResults = getSearchResults();
  
  // Handle search result selection
  const handleSelectResult = (result: SearchResult) => {
    if (result.type === 'industry') {
      setActiveTab('benchmarks');
      setSelectedView({
        category: result.category,
        subcategory: result.subcategory,
        isL1View: !result.subcategory,
        synonymMatch: result.synonymMatch
      });
    } else {
      setActiveTab(result.tab);
      setSelectedView(null);
    }
    setSearchQuery('');
    setShowResults(false);
  };
  
  // Handle category/subcategory selection from grid
  const handleSelectCategory = (category: Category, subcategory?: Subcategory) => {
    setSelectedView({
      category,
      subcategory,
      isL1View: !subcategory
    });
  };
  
  // Handle "View L1 instead" for tier 2/3
  const handleViewL1 = () => {
    if (selectedView) {
      setSelectedView({
        ...selectedView,
        subcategory: undefined,
        isL1View: true
      });
    }
  };
  
  // Go back to browse view
  const handleBack = () => {
    setSelectedView(null);
    setSearchQuery('');
  };
  
  const clearSearch = () => {
    setSearchQuery('');
    setShowResults(false);
  };
  
  return (
    <div className="min-h-screen bg-[#F4F6FB]">
      {/* Header */}
      <header className="bg-[#29355D] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => { setSelectedView(null); setActiveTab('benchmarks'); }}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
              >
                <span className="text-xl font-bold font-[family-name:var(--font-plus-jakarta)] tracking-tight">
                  Thryv
                </span>
                <span className="text-[#FF5000] text-xl font-bold">Social Ads</span>
              </button>
              <div className="hidden sm:block h-6 w-px bg-white/20" />
              <span className="hidden sm:block text-sm font-medium text-white/80">
                Sales Toolkit
              </span>
            </div>
            <div className="flex items-center gap-3">
              {/* Region Toggle */}
              <div ref={regionRef} className="relative">
                <button
                  onClick={() => setShowRegionDropdown(!showRegionDropdown)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                >
                  <span className="text-base">{regions.find(r => r.id === selectedRegion)?.flag}</span>
                  <span className="text-xs font-medium text-white/90">
                    {regions.find(r => r.id === selectedRegion)?.label}
                  </span>
                  <svg className={`w-3 h-3 text-white/70 transition-transform ${showRegionDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showRegionDropdown && (
                  <div className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg border border-[#ECEEF1] overflow-hidden z-50 min-w-[160px]">
                    {regions.map((region) => (
                      <button
                        key={region.id}
                        onClick={() => {
                          setSelectedRegion(region.id);
                          setShowRegionDropdown(false);
                        }}
                        className={`w-full px-4 py-2.5 flex items-center gap-2 hover:bg-[#F4F6FB] transition-colors text-left ${
                          selectedRegion === region.id ? 'bg-[#F4F6FB]' : ''
                        }`}
                      >
                        <span className="text-base">{region.flag}</span>
                        <span className="text-sm text-[#29355D] font-medium">{region.label}</span>
                        {selectedRegion === region.id && (
                          <svg className="w-4 h-4 text-[#5378FC] ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              {/* Internal Use Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full">
                <Shield className="w-4 h-4 text-white/70" />
                <span className="text-xs font-medium text-white/70 uppercase tracking-wide">
                  Internal Use Only
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Industry Search Bar - Only show on benchmarks tab */}
      {activeTab === 'benchmarks' && (
        <div className="bg-white border-b border-[#ECEEF1] shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div ref={searchRef} className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#808080]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setShowResults(false);
                    (e.target as HTMLInputElement).blur();
                  }
                }}
                placeholder="Search industries..."
                className="w-full pl-12 pr-10 py-3 bg-[#F4F6FB] border border-[#ECEEF1] rounded-xl text-[#121212] placeholder-[#808080] font-[family-name:var(--font-inter)] text-sm focus:outline-none focus:ring-2 focus:ring-[#5378FC] focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#808080] hover:text-[#29355D] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              
              {/* Search Results Dropdown */}
              {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#ECEEF1] overflow-hidden z-50 max-h-96 overflow-y-auto">
                  {searchResults.map((result, index) => (
                    <button
                      key={index}
                      onClick={() => handleSelectResult(result)}
                      className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F4F6FB] transition-colors text-left border-b border-[#ECEEF1] last:border-b-0"
                    >
                      {result.type === 'industry' ? (
                        <>
                          <span className="text-lg">{getIndustryIcon(result.subcategory?.l2 || result.category.l1)}</span>
                          <div className="flex-1 min-w-0">
                            {result.matchType === 'synonym' && result.synonymMatch && (
                              <p className="text-xs text-[#5378FC] mb-0.5">
                                &quot;{result.synonymMatch.searchTerm}&quot; mapped to:
                              </p>
                            )}
                            <p className="text-sm font-medium text-[#29355D] truncate">
                              {result.subcategory?.l2 || result.category.l1}
                            </p>
                            {result.subcategory && (
                              <p className="text-xs text-[#808080]">in {result.category.l1}</p>
                            )}
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-[#5378FC]/10 text-[#5378FC]">
                            Industry
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="w-8 h-8 rounded-full bg-[#F4F6FB] flex items-center justify-center">
                            {result.resourceType === 'pricing' && <DollarSign className="w-4 h-4 text-[#5378FC]" />}
                            {result.resourceType === 'faq' && <HelpCircle className="w-4 h-4 text-[#5378FC]" />}
                            {result.resourceType === 'objection' && <MessageSquare className="w-4 h-4 text-[#5378FC]" />}
                            {result.resourceType === 'pitch' && <Mic className="w-4 h-4 text-[#5378FC]" />}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-[#29355D] truncate">{result.title}</p>
                            <p className="text-xs text-[#808080] truncate">{result.description}</p>
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 capitalize">
                            {result.resourceType}
                          </span>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              )}
              
              {/* No match found message */}
              {showResults && searchQuery.trim() && searchResults.length === 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-[#ECEEF1] overflow-hidden z-50 p-4">
                  <p className="text-sm text-[#808080] text-center">
                    No industries found. Try browsing the categories below.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      
      {/* Main Tabs */}
      <div className="bg-white border-b border-[#ECEEF1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto -mb-px">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setSelectedView(null); }}
                className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-colors font-[family-name:var(--font-inter)] border-b-2 ${
                  activeTab === tab.id
                    ? 'text-[#5378FC] border-[#5378FC]'
                    : 'text-[#808080] border-transparent hover:text-[#4D4D4D] hover:border-[#ECEEF1]'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Disclaimer Banner - Only show on benchmarks tab */}
      {activeTab === 'benchmarks' && (
        <div className="bg-[#FFF8F0] border-b border-[#FFE4CC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-start gap-3 max-w-4xl mx-auto">
              <span className="flex-shrink-0 text-xs font-semibold text-[#8B5A00] bg-[#FFE4CC] px-2 py-0.5 rounded mt-0.5">
                Important
              </span>
              <ul className="text-sm text-[#8B5A00] font-[family-name:var(--font-inter)] space-y-1">
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[#8B5A00]" />
                  Data from this tool is provided as is for sales informational purposes only. Individual results for Thryv Social Ads&#8482; may vary. The use of this tool is restricted to legitimate sales activities only.
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[#8B5A00]" />
                  Data does not factor in geography and includes accounts from markets of all sizes.
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-[#8B5A00]" />
                  Seasonality is not accounted for. Industries like HVAC, landscaping, and pest control experience significant shifts by time of year.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
      
      {/* Regional Data Notice - Only show on benchmarks tab for non-US regions */}
      {activeTab === 'benchmarks' && selectedRegion !== 'us' && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-center gap-3">
              <span className="text-lg">{selectedRegion === 'ca' ? '🇨🇦' : '🇦🇺'}</span>
              <p className="text-sm text-amber-800 font-[family-name:var(--font-inter)]">
                <span className="font-semibold">{selectedRegion === 'ca' ? 'Canada' : 'Australia / New Zealand'}:</span>{' '}
                Regional benchmark data coming soon. The information below reflects US performance metrics for reference only.
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Industry Benchmarks Tab */}
        {activeTab === 'benchmarks' && (
          <>
            {selectedView ? (
              // Detail View
              <div className="space-y-6">
                <button
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#5378FC] hover:text-[#29355D] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to all industries
                </button>
                
                {/* Synonym Mapping Notice */}
                {selectedView.synonymMatch && (
                  <div className="bg-[#5378FC]/5 border border-[#5378FC]/20 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-medium px-2 py-0.5 bg-[#5378FC]/10 text-[#5378FC] rounded-full">
                        Searching: &quot;{selectedView.synonymMatch.searchTerm}&quot;
                      </span>
                      <span className="text-xs text-[#808080]">mapped to:</span>
                      <span className="text-xs font-medium text-[#29355D]">
                        {selectedView.synonymMatch.mappedTo}
                      </span>
                    </div>
                    <p className="text-sm text-[#4D4D4D] font-[family-name:var(--font-inter)]">
                      We don&apos;t have enough data specifically for &quot;{selectedView.synonymMatch.searchTerm}&quot; yet. 
                      Here&apos;s how <span className="font-medium">{selectedView.synonymMatch.mappedTo}</span> performs 
                      across <span className="font-medium">{selectedView.subcategory?.accounts || selectedView.category.l1_accounts}</span> accounts 
                      — the closest match in our portfolio.
                    </p>
                  </div>
                )}
                
<BenchmarkCard
                        category={selectedView.category}
                        subcategory={selectedView.subcategory}
                        isL1View={selectedView.isL1View}
                        onViewL1={handleViewL1}
                        region={selectedRegion}
                      />
              </div>
            ) : (
              // Browse View
              <div className="space-y-6">
                {/* Summary Stats */}
                <SummaryStats />
                
                {/* Categories Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                    {selectedCategoryFilter 
                      ? `${selectedCategoryFilter}` 
                      : 'Browse by Industry'
                    }
                  </h2>
                  <p className="text-sm text-[#808080]">
                    {filteredCategories.length} {filteredCategories.length === 1 ? 'category' : 'categories'}
                  </p>
                </div>
                
                {/* Category Grid */}
                <CategoryGrid
                  categories={filteredCategories}
                  onSelectCategory={handleSelectCategory}
                />
              </div>
            )}
          </>
        )}
        
        {/* Other Tabs - Sales Resources Content */}
        {activeTab !== 'benchmarks' && (
          <SalesResourcesContent activeTab={activeTab} region={selectedRegion} />
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-[#ECEEF1] bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#808080] font-[family-name:var(--font-inter)]">
            <p>
              Data based on <span className="font-medium text-[#29355D]">{benchmarkData.fleetAverage.accounts.toLocaleString()}</span> active TSA accounts
              <span className="mx-2">·</span>
              Last updated <span className="font-medium text-[#29355D]">{benchmarkData.lastUpdated}</span>
            </p>
            <p className="text-xs">
              Aggregate data only — no individual client information is included
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
