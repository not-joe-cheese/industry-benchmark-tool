'use client';

import { useState } from 'react';
import { 
  DollarSign, 
  MessageSquare, 
  Mic, 
  HelpCircle, 
  Check, 
  ChevronDown, 
  ChevronUp,
  Copy,
  Layers,
  ArrowRight,
  Clock,
  AlertTriangle,
  TrendingUp
} from 'lucide-react';
import { 
  pricingTiers, 
  objectionHandlers, 
  pitchScripts, 
  faqs, 
  comparisonData,
  stackingRules,
  first90DaysTimeline,
  monthlyExpectations,
  keyExpectations,
  reportMetrics,
  ctrBenchmarks,
  type ObjectionHandler,
  type FAQ
} from '@/lib/sales-resources';

type TabType = 'pricing' | 'objections' | 'pitches' | 'faq' | 'first90';

export function SalesResources() {
  const [activeTab, setActiveTab] = useState<TabType>('pricing');
  const [expandedObjection, setExpandedObjection] = useState<number | null>(null);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [expandedPitch, setExpandedPitch] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [objectionFilter, setObjectionFilter] = useState<ObjectionHandler['category'] | 'all'>('all');
  const [faqFilter, setFaqFilter] = useState<FAQ['category'] | 'all'>('all');

  const tabs = [
    { id: 'pricing' as TabType, label: 'Pricing & Packages', icon: DollarSign },
    { id: 'first90' as TabType, label: 'First 90 Days', icon: Clock },
    { id: 'objections' as TabType, label: 'Objection Handlers', icon: MessageSquare },
    { id: 'pitches' as TabType, label: 'Quick Pitches', icon: Mic },
    { id: 'faq' as TabType, label: 'FAQ', icon: HelpCircle },
  ];

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const filteredObjections = objectionFilter === 'all' 
    ? objectionHandlers 
    : objectionHandlers.filter(o => o.category === objectionFilter);

  const filteredFAQs = faqFilter === 'all'
    ? faqs
    : faqs.filter(f => f.category === faqFilter);

  const objectionCategories: { value: ObjectionHandler['category'] | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'price', label: 'Price' },
    { value: 'value', label: 'Value' },
    { value: 'timing', label: 'Timing' },
    { value: 'competition', label: 'Competition' },
    { value: 'trust', label: 'Trust' },
    { value: 'technical', label: 'Technical' },
  ];

  const faqCategories: { value: FAQ['category'] | 'all'; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'product', label: 'Product' },
    { value: 'pricing', label: 'Pricing' },
    { value: 'technical', label: 'Technical' },
    { value: 'onboarding', label: 'Onboarding' },
    { value: 'reporting', label: 'Reporting' },
    { value: 'leads', label: 'Leads' },
  ];

  return (
    <div className="bg-white rounded-xl border border-[#ECEEF1] shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-[#29355D] px-6 py-4">
        <h2 className="text-xl font-semibold text-white font-[family-name:var(--font-inter)]">
          Sales Resources
        </h2>
        <p className="text-sm text-white/70 mt-1 font-[family-name:var(--font-inter)]">
          Everything you need to sell Thryv Social Ads
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#ECEEF1] bg-[#F9FAFB]">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors font-[family-name:var(--font-inter)] border-b-2 -mb-px ${
                activeTab === tab.id
                  ? 'text-[#5378FC] border-[#5378FC] bg-white'
                  : 'text-[#808080] border-transparent hover:text-[#4D4D4D] hover:bg-white/50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Pricing Tab */}
        {activeTab === 'pricing' && (
          <div className="space-y-8">
            {/* Pricing Tiers */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                Package Comparison
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {pricingTiers.map((tier, index) => (
                  <div
                    key={tier.name}
                    className={`rounded-xl border-2 p-5 ${
                      index === 1 
                        ? 'border-[#5378FC] bg-[#F4F6FB]' 
                        : 'border-[#ECEEF1] bg-white'
                    }`}
                  >
                    {index === 1 && (
                      <span className="inline-block px-3 py-1 bg-[#5378FC] text-white text-xs font-medium rounded-full mb-3">
                        Most Popular
                      </span>
                    )}
                    <h4 className="text-lg font-bold text-[#29355D] font-[family-name:var(--font-inter)]">
                      {tier.name}
                    </h4>
                    <div className="mt-2 mb-4">
                      <span className="text-3xl font-bold text-[#29355D]">${tier.price}</span>
                      <span className="text-[#808080]">/month</span>
                    </div>
                    <p className="text-sm text-[#4D4D4D] mb-4 font-[family-name:var(--font-inter)]">
                      {tier.bestFor}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {tier.platforms.map((platform) => (
                        <span
                          key={platform}
                          className="px-2 py-0.5 bg-[#ECEEF1] text-[#4D4D4D] text-xs rounded font-medium"
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                    <ul className="space-y-2">
                      {tier.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#4D4D4D]">
                          <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Stacking Info */}
            <div className="bg-[#F4F6FB] rounded-xl p-5 border border-[#ECEEF1]">
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-5 h-5 text-[#5378FC]" />
                <h4 className="font-semibold text-[#29355D] font-[family-name:var(--font-inter)]">
                  Stacking Multiple Plans
                </h4>
              </div>
              <p className="text-sm text-[#4D4D4D] mb-3">
                Clients can purchase multiple plans to cover different services or locations.
              </p>
              <ul className="space-y-1 mb-4">
                {stackingRules.rules.map((rule, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#4D4D4D]">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                  <p className="text-xs font-semibold text-emerald-700 uppercase mb-2">Allowed Examples</p>
                  <ul className="space-y-1">
                    {stackingRules.examples.allowed.map((ex, i) => (
                      <li key={i} className="text-xs text-emerald-700">{ex}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 rounded-lg p-3 border border-red-100">
                  <p className="text-xs font-semibold text-red-700 uppercase mb-2">Not Allowed</p>
                  <ul className="space-y-1">
                    {stackingRules.examples.notAllowed.map((ex, i) => (
                      <li key={i} className="text-xs text-red-700">{ex}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Social Ads vs Boosted Posts */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                Social Ads vs. Boosted Posts
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F9FAFB]">
                      <th className="text-left px-4 py-3 font-semibold text-[#29355D]">Feature</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#5378FC]">Thryv Social Ads</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#808080]">Boosted Posts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData.socialAds.features.map((item, i) => (
                      <tr key={i} className="border-t border-[#ECEEF1]">
                        <td className="px-4 py-3 font-medium text-[#29355D]">{item.feature}</td>
                        <td className="px-4 py-3 text-[#4D4D4D]">{item.value}</td>
                        <td className="px-4 py-3 text-[#808080]">{comparisonData.boostedPosts.features[i]?.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* First 90 Days Tab */}
        {activeTab === 'first90' && (
          <div className="space-y-8">
            {/* Critical Expectation Setting */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-amber-800 font-[family-name:var(--font-inter)] mb-2">
                    Critical: Set Proper Expectations
                  </h4>
                  <p className="text-sm text-amber-700 leading-relaxed mb-3">
                    {keyExpectations.criticalMessage}
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div className="bg-white/60 rounded-lg p-3">
                      <p className="text-xs font-semibold text-emerald-700 uppercase mb-2">Goals of Social Ads</p>
                      <ul className="space-y-1">
                        {keyExpectations.goals.map((goal, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                            <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{goal}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-white/60 rounded-lg p-3">
                      <p className="text-xs font-semibold text-red-700 uppercase mb-2">NOT Guaranteed</p>
                      <ul className="space-y-1">
                        {keyExpectations.notGuaranteed.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                            <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-xs font-semibold text-blue-700 uppercase mb-1">For Lead-Focused Clients</p>
                    <p className="text-sm text-blue-700">{keyExpectations.leadsAlternative}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Onboarding Timeline */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                Onboarding Journey
              </h3>
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-[#ECEEF1] hidden md:block" />
                <div className="space-y-4">
                  {first90DaysTimeline.map((phase, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-[#5378FC] text-white flex items-center justify-center text-sm font-bold">
                        {phase.phase}
                      </div>
                      <div className="flex-1 bg-[#F9FAFB] rounded-lg p-4 border border-[#ECEEF1]">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h4 className="font-semibold text-[#29355D] font-[family-name:var(--font-inter)]">
                            {phase.title}
                          </h4>
                          <span className="px-2 py-0.5 bg-[#5378FC]/10 text-[#5378FC] text-xs font-medium rounded">
                            {phase.timing}
                          </span>
                        </div>
                        <p className="text-sm text-[#4D4D4D] mb-3">{phase.description}</p>
                        <ul className="space-y-1">
                          {phase.keyPoints.map((point, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-[#808080]">
                              <Check className="w-3 h-3 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Monthly Expectations */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                What to Expect Each Month
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {monthlyExpectations.map((month, index) => (
                  <div key={index} className="bg-white border border-[#ECEEF1] rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className={`w-5 h-5 ${
                        index === 0 ? 'text-amber-500' :
                        index === 1 ? 'text-blue-500' :
                        index === 2 ? 'text-emerald-500' :
                        'text-[#5378FC]'
                      }`} />
                      <h4 className="font-semibold text-[#29355D] font-[family-name:var(--font-inter)]">
                        {month.month}
                      </h4>
                    </div>
                    <p className="text-xs font-medium text-[#5378FC] mb-1">{month.title}</p>
                    <p className="text-sm text-[#4D4D4D] mb-2">{month.description}</p>
                    {month.metrics && (
                      <p className="text-xs text-[#808080] italic">{month.metrics}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Understanding Reports */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                Understanding Monthly Reports
              </h3>
              <div className="space-y-3">
                {reportMetrics.map((metric, index) => (
                  <div key={index} className="bg-[#F9FAFB] border border-[#ECEEF1] rounded-lg p-4">
                    <h4 className="font-semibold text-[#29355D] font-[family-name:var(--font-inter)] mb-1">
                      {metric.metric}
                    </h4>
                    <p className="text-sm text-[#4D4D4D] mb-2">{metric.definition}</p>
                    <p className="text-xs text-[#808080] italic mb-1">{metric.analogy}</p>
                    <p className="text-xs text-[#5378FC] font-medium">{metric.whatItMeans}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTR Benchmarks */}
            <div>
              <h3 className="text-lg font-semibold text-[#29355D] mb-4 font-[family-name:var(--font-inter)]">
                CTR Performance Benchmarks
              </h3>
              <div className="bg-white border border-[#ECEEF1] rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[#F9FAFB]">
                      <th className="text-left px-4 py-3 font-semibold text-[#29355D]">CTR Range</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#29355D]">Status</th>
                      <th className="text-left px-4 py-3 font-semibold text-[#29355D]">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-[#ECEEF1]">
                      <td className="px-4 py-3 text-[#4D4D4D]">{ctrBenchmarks.belowBenchmark.range}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">{ctrBenchmarks.belowBenchmark.status}</span></td>
                      <td className="px-4 py-3 text-[#808080]">{ctrBenchmarks.belowBenchmark.action}</td>
                    </tr>
                    <tr className="border-t border-[#ECEEF1]">
                      <td className="px-4 py-3 text-[#4D4D4D]">{ctrBenchmarks.industryStandard.range}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded">{ctrBenchmarks.industryStandard.status}</span></td>
                      <td className="px-4 py-3 text-[#808080]">{ctrBenchmarks.industryStandard.action}</td>
                    </tr>
                    <tr className="border-t border-[#ECEEF1]">
                      <td className="px-4 py-3 text-[#4D4D4D]">{ctrBenchmarks.aboveAverage.range}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">{ctrBenchmarks.aboveAverage.status}</span></td>
                      <td className="px-4 py-3 text-[#808080]">{ctrBenchmarks.aboveAverage.action}</td>
                    </tr>
                    <tr className="border-t border-[#ECEEF1]">
                      <td className="px-4 py-3 text-[#4D4D4D]">{ctrBenchmarks.highPerforming.range}</td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded">{ctrBenchmarks.highPerforming.status}</span></td>
                      <td className="px-4 py-3 text-[#808080]">{ctrBenchmarks.highPerforming.action}</td>
                    </tr>
                  </tbody>
                </table>
                <div className="px-4 py-3 bg-[#5378FC]/5 border-t border-[#ECEEF1]">
                  <p className="text-sm text-[#5378FC] font-medium">
                    Thryv Social Ads Average CTR: <span className="text-lg font-bold">{ctrBenchmarks.thryvAverage}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Success Factors */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <h4 className="font-semibold text-emerald-800 font-[family-name:var(--font-inter)] mb-3">
                Keys to Success — Share with Clients
              </h4>
              <ul className="space-y-2">
                {keyExpectations.successFactors.map((factor, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                    <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{factor}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Objection Handlers Tab */}
        {activeTab === 'objections' && (
          <div>
            {/* Filter */}
            <div className="flex flex-wrap gap-2 mb-4">
              {objectionCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setObjectionFilter(cat.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    objectionFilter === cat.value
                      ? 'bg-[#5378FC] text-white'
                      : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Objections List */}
            <div className="space-y-3">
              {filteredObjections.map((obj, index) => (
                <div
                  key={index}
                  className="border border-[#ECEEF1] rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedObjection(expandedObjection === index ? null : index)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded capitalize ${
                        obj.category === 'price' ? 'bg-amber-100 text-amber-700' :
                        obj.category === 'value' ? 'bg-blue-100 text-blue-700' :
                        obj.category === 'timing' ? 'bg-purple-100 text-purple-700' :
                        obj.category === 'competition' ? 'bg-orange-100 text-orange-700' :
                        obj.category === 'trust' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {obj.category}
                      </span>
                      <span className="font-medium text-[#29355D] text-sm">
                        &ldquo;{obj.objection}&rdquo;
                      </span>
                    </div>
                    {expandedObjection === index ? (
                      <ChevronUp className="w-5 h-5 text-[#808080]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#808080]" />
                    )}
                  </button>
                  {expandedObjection === index && (
                    <div className="px-4 py-4 bg-[#F9FAFB] border-t border-[#ECEEF1]">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#5378FC] uppercase mb-2">
                            Suggested Response
                          </p>
                          <p className="text-sm text-[#4D4D4D] leading-relaxed">
                            {obj.response}
                          </p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(obj.response, index)}
                          className="flex-shrink-0 p-2 text-[#808080] hover:text-[#5378FC] hover:bg-white rounded transition-colors"
                          title="Copy response"
                        >
                          {copiedIndex === index ? (
                            <Check className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Pitches Tab */}
        {activeTab === 'pitches' && (
          <div className="space-y-4">
            {pitchScripts.map((pitch, index) => (
              <div
                key={index}
                className="border border-[#ECEEF1] rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setExpandedPitch(expandedPitch === index ? null : index)}
                  className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                >
                  <span className="font-semibold text-[#29355D] text-sm">
                    {pitch.scenario}
                  </span>
                  {expandedPitch === index ? (
                    <ChevronUp className="w-5 h-5 text-[#808080]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#808080]" />
                  )}
                </button>
                {expandedPitch === index && (
                  <div className="px-4 py-4 bg-[#F9FAFB] border-t border-[#ECEEF1] space-y-4">
                    {/* Opener */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold text-[#5378FC] uppercase">Opener</p>
                        <button
                          onClick={() => copyToClipboard(pitch.opener, index + 100)}
                          className="p-1.5 text-[#808080] hover:text-[#5378FC] hover:bg-white rounded transition-colors"
                          title="Copy opener"
                        >
                          {copiedIndex === index + 100 ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                      <p className="text-sm text-[#4D4D4D] leading-relaxed bg-white p-3 rounded border border-[#ECEEF1]">
                        {pitch.opener}
                      </p>
                    </div>

                    {/* Value Props */}
                    <div>
                      <p className="text-xs font-semibold text-[#5378FC] uppercase mb-2">Key Value Points</p>
                      <ul className="space-y-1">
                        {pitch.valueProps.map((prop, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-[#4D4D4D]">
                            <ArrowRight className="w-4 h-4 text-[#5378FC] flex-shrink-0 mt-0.5" />
                            <span>{prop}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Closer */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold text-emerald-600 uppercase">Closer</p>
                        <button
                          onClick={() => copyToClipboard(pitch.closer, index + 200)}
                          className="p-1.5 text-[#808080] hover:text-[#5378FC] hover:bg-white rounded transition-colors"
                          title="Copy closer"
                        >
                          {copiedIndex === index + 200 ? (
                            <Check className="w-3 h-3 text-emerald-500" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                      </div>
                      <p className="text-sm text-[#4D4D4D] leading-relaxed bg-emerald-50 p-3 rounded border border-emerald-100">
                        {pitch.closer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div>
            {/* Filter */}
            <div className="flex flex-wrap gap-2 mb-4">
              {faqCategories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setFaqFilter(cat.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                    faqFilter === cat.value
                      ? 'bg-[#5378FC] text-white'
                      : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* FAQ List */}
            <div className="space-y-3">
              {filteredFAQs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-[#ECEEF1] rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                    className="w-full flex items-center justify-between px-4 py-3 text-left bg-white hover:bg-[#F9FAFB] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-medium rounded capitalize ${
                        faq.category === 'product' ? 'bg-blue-100 text-blue-700' :
                        faq.category === 'pricing' ? 'bg-amber-100 text-amber-700' :
                        faq.category === 'technical' ? 'bg-purple-100 text-purple-700' :
                        faq.category === 'onboarding' ? 'bg-emerald-100 text-emerald-700' :
                        faq.category === 'reporting' ? 'bg-orange-100 text-orange-700' :
                        'bg-cyan-100 text-cyan-700'
                      }`}>
                        {faq.category}
                      </span>
                      <span className="font-medium text-[#29355D] text-sm">
                        {faq.question}
                      </span>
                    </div>
                    {expandedFAQ === index ? (
                      <ChevronUp className="w-5 h-5 text-[#808080]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#808080]" />
                    )}
                  </button>
                  {expandedFAQ === index && (
                    <div className="px-4 py-4 bg-[#F9FAFB] border-t border-[#ECEEF1]">
                      <p className="text-sm text-[#4D4D4D] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
