'use client';

import { useState } from 'react';
import { 
  Check, 
  ChevronDown, 
  ChevronUp,
  Copy,
  Layers,
  ArrowRight,
  AlertTriangle,
  TrendingUp,
  Target,
  Quote,
  CircleCheck,
  CircleAlert,
  CircleX,
  Trophy,
  MessageSquare,
  Mic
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
  leadBenchmarks,
  discoveryQuestions,
  successStories,
  clientSuccessChecklist,
  roiCalculator,
  type ObjectionHandler,
  type FAQ
} from '@/lib/sales-resources';

type TabType = 'benchmarks' | 'pricing' | 'selling' | 'success' | 'faq';
type Region = 'us' | 'ca' | 'au';

interface SalesResourcesContentProps {
  activeTab: TabType;
  region?: Region;
}

export function SalesResourcesContent({ activeTab, region = 'us' }: SalesResourcesContentProps) {
  const [expandedObjection, setExpandedObjection] = useState<number | null>(null);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [expandedPitch, setExpandedPitch] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [objectionFilter, setObjectionFilter] = useState<ObjectionHandler['category'] | 'all'>('all');
  const [faqFilter, setFaqFilter] = useState<FAQ['category'] | 'all'>('all');
  const [sellingSubTab, setSellingSubTab] = useState<'discovery' | 'pitches' | 'objections'>('discovery');
  const [successSubTab, setSuccessSubTab] = useState<'first90' | 'stories' | 'checklist'>('first90');

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const objectionCategories = [
    { value: 'all', label: 'All' },
    { value: 'price', label: 'Price' },
    { value: 'value', label: 'Value' },
    { value: 'timing', label: 'Timing' },
    { value: 'competition', label: 'Competition' },
    { value: 'trust', label: 'Trust' },
  ];

  const faqCategories = [
    { value: 'all', label: 'All' },
    { value: 'product', label: 'Product' },
    { value: 'pricing', label: 'Pricing' },
    { value: 'technical', label: 'Technical' },
    { value: 'onboarding', label: 'Onboarding' },
    { value: 'reporting', label: 'Reporting' },
    { value: 'leads', label: 'Leads' },
  ];

  const filteredObjections = objectionFilter === 'all' 
    ? objectionHandlers 
    : objectionHandlers.filter(obj => obj.category === objectionFilter);

  const filteredFAQs = faqFilter === 'all'
    ? faqs
    : faqs.filter(faq => faq.category === faqFilter);

  return (
    <div>
      {/* Pricing Tab */}
      {activeTab === 'pricing' && (
        <div className="space-y-6">
          {/* Regional Notice */}
          {region !== 'us' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">{region === 'ca' ? '🇨🇦' : '🇦🇺'}</span>
                <div>
                  <p className="font-semibold text-amber-800">
                    {region === 'ca' ? 'Canada' : 'Australia / New Zealand'} Pricing
                  </p>
                  <p className="text-sm text-amber-700 mt-1">
                    Regional pricing and packaging details coming soon. The information below reflects US pricing for reference only.
                  </p>
                </div>
              </div>
            </div>
          )}
          {/* Package Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`relative rounded-xl border-2 p-5 ${
                  tier.recommended
                    ? 'border-[#5378FC] bg-[#5378FC]/5'
                    : 'border-[#ECEEF1] bg-white'
                }`}
              >
                {tier.recommended && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#5378FC] text-white text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="text-center mb-4">
                  <h3 className="text-lg font-bold text-[#29355D] font-[family-name:var(--font-inter)]">
                    {tier.name}
                  </h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-[#29355D]">${tier.price}</span>
                    <span className="text-[#808080]">/mo</span>
                  </div>
                  <p className="text-sm text-[#808080] mt-1">{tier.adSpend} total investment</p>
                </div>
                <div className="space-y-2">
                  {tier.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-[#4D4D4D]">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-[#ECEEF1]">
                  <p className="text-xs text-[#808080]">
                    <span className="font-semibold text-[#29355D]">Platforms:</span> {tier.platforms.join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stacking Rules */}
          <div className="bg-[#F4F6FB] rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-5 h-5 text-[#5378FC]" />
              <h4 className="font-semibold text-[#29355D] font-[family-name:var(--font-inter)]">Package Stacking</h4>
            </div>
            <ul className="space-y-2">
              {stackingRules.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#4D4D4D]">
                  <ArrowRight className="w-4 h-4 text-[#5378FC] flex-shrink-0 mt-0.5" />
                  {rule}
                </li>
              ))}
            </ul>
            {/* Quick Reference Examples */}
            <div className="mt-4 pt-4 border-t border-[#ECEEF1]">
              <p className="text-sm font-semibold text-[#29355D] mb-2">Quick Reference:</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-emerald-500 font-bold">OK:</span>
                  <span className="text-[#4D4D4D]">{stackingRules.quickReference.allowed}</span>
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <span className="text-red-500 font-bold">Not OK:</span>
                  <span className="text-[#4D4D4D]">{stackingRules.quickReference.notAllowed}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div>
            <h4 className="font-semibold text-[#29355D] mb-3 font-[family-name:var(--font-inter)]">
              Social Ads vs Boosted Posts
            </h4>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-[#ECEEF1] rounded-lg overflow-hidden">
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

      {/* Selling Tools Tab - Combined Discovery, Pitches, Objections */}
      {activeTab === 'selling' && (
        <div className="space-y-6">
          {/* Sub-tabs */}
          <div className="flex gap-2 border-b border-[#ECEEF1] pb-3">
            <button
              onClick={() => setSellingSubTab('discovery')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                sellingSubTab === 'discovery'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              <Target className="w-4 h-4" />
              Discovery Questions
            </button>
            <button
              onClick={() => setSellingSubTab('pitches')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                sellingSubTab === 'pitches'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              <Mic className="w-4 h-4" />
              Quick Pitches
            </button>
            <button
              onClick={() => setSellingSubTab('objections')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                sellingSubTab === 'objections'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              Objection Handlers
            </button>
          </div>

          {/* Discovery Questions */}
          {sellingSubTab === 'discovery' && (
            <div className="space-y-6">
              <p className="text-sm text-[#4D4D4D]">
                Use these questions to qualify prospects, uncover pain points, and guide the conversation toward a close.
              </p>
              {discoveryQuestions.categories.map((category, catIndex) => (
                <div key={catIndex} className="bg-white border border-[#ECEEF1] rounded-lg overflow-hidden">
                  <div className="px-4 py-3 bg-[#F9FAFB] border-b border-[#ECEEF1]">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-[#5378FC]" />
                      <h3 className="font-semibold text-[#29355D]">{category.category}</h3>
                    </div>
                    <p className="text-xs text-[#808080] mt-1">{category.description}</p>
                  </div>
                  <div className="divide-y divide-[#ECEEF1]">
                    {category.questions.map((q, qIndex) => (
                      <div key={qIndex} className="px-4 py-3 hover:bg-[#F9FAFB] transition-colors">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-[#29355D] mb-1">&ldquo;{q.question}&rdquo;</p>
                            <p className="text-xs text-[#808080]">{q.purpose}</p>
                          </div>
                          <button
                            onClick={() => copyToClipboard(q.question, catIndex * 100 + qIndex + 1000)}
                            className="p-1.5 text-[#808080] hover:text-[#5378FC] hover:bg-[#F4F6FB] rounded transition-colors flex-shrink-0"
                            title="Copy question"
                          >
                            {copiedIndex === catIndex * 100 + qIndex + 1000 ? (
                              <Check className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Pitches */}
          {sellingSubTab === 'pitches' && (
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
                    <div className="flex items-center gap-3">
                      <Mic className="w-5 h-5 text-[#5378FC]" />
                      <span className="font-medium text-[#29355D]">{pitch.scenario}</span>
                    </div>
                    {expandedPitch === index ? (
                      <ChevronUp className="w-5 h-5 text-[#808080]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#808080]" />
                    )}
                  </button>
                  {expandedPitch === index && (
                    <div className="px-4 py-4 bg-[#F9FAFB] border-t border-[#ECEEF1] space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-[#5378FC] uppercase mb-1">Opener</p>
                        <p className="text-sm text-[#4D4D4D] italic">&ldquo;{pitch.opener}&rdquo;</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-emerald-600 uppercase mb-2">Value Props</p>
                        <ul className="space-y-1">
                          {pitch.valueProps.map((prop, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-[#4D4D4D]">
                              <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              {prop}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-amber-600 uppercase mb-1">Closer</p>
                        <p className="text-sm text-[#4D4D4D] italic">&ldquo;{pitch.closer}&rdquo;</p>
                      </div>
                      <button
                        onClick={() => copyToClipboard(`${pitch.opener}\n\n${pitch.valueProps.join('\n')}\n\n${pitch.closer}`, index + 500)}
                        className="flex items-center gap-2 text-sm text-[#5378FC] hover:text-[#3d5fd9]"
                      >
                        {copiedIndex === index + 500 ? (
                          <>
                            <Check className="w-4 h-4" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            Copy full script
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Objection Handlers */}
          {sellingSubTab === 'objections' && (
            <div>
              {/* Filter */}
              <div className="flex flex-wrap gap-2 mb-4">
                {objectionCategories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setObjectionFilter(cat.value as ObjectionHandler['category'] | 'all')}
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
                          obj.category === 'competition' ? 'bg-emerald-100 text-emerald-700' :
                          'bg-red-100 text-red-700'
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
                        <p className="text-sm text-[#4D4D4D] leading-relaxed mb-3">
                          {obj.response}
                        </p>
                        <button
                          onClick={() => copyToClipboard(obj.response, index)}
                          className="flex items-center gap-2 text-sm text-[#5378FC] hover:text-[#3d5fd9]"
                        >
                          {copiedIndex === index ? (
                            <>
                              <Check className="w-4 h-4" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy response
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ROI Calculator Tab - HIDDEN FOR NOW, uncomment when ready:
      {activeTab === 'roi' && <ROICalculator />}
      */}

      {/* Client Success Tab - Combined First 90 Days, Success Stories, Checklist */}
      {activeTab === 'success' && (
        <div className="space-y-6">
          {/* Regional Notice */}
          {region !== 'us' && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <span className="text-xl">{region === 'ca' ? '🇨🇦' : '🇦🇺'}</span>
                <div>
                  <p className="font-semibold text-amber-800">
                    {region === 'ca' ? 'Canada' : 'Australia / New Zealand'} Success Stories
                  </p>
                  <p className="text-sm text-amber-700 mt-1">
                    Regional success stories coming soon. The examples below are from US clients for reference.
                  </p>
                </div>
              </div>
            </div>
          )}
          {/* Sub-tabs */}
          <div className="flex gap-2 border-b border-[#ECEEF1] pb-3">
            <button
              onClick={() => setSuccessSubTab('first90')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                successSubTab === 'first90'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              First 90 Days
            </button>
            <button
              onClick={() => setSuccessSubTab('stories')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                successSubTab === 'stories'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              <Trophy className="w-4 h-4" />
              Success Stories
            </button>
            <button
              onClick={() => setSuccessSubTab('checklist')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                successSubTab === 'checklist'
                  ? 'bg-[#5378FC] text-white'
                  : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
              }`}
            >
              Client Checklist
            </button>
          </div>

          {/* First 90 Days */}
          {successSubTab === 'first90' && (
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
                      <p className="text-xs font-semibold text-blue-700 uppercase mb-2">What About Lead Generation?</p>
                      <p className="text-sm text-blue-700 mb-2">
                        <span className="font-medium">Silver and Gold packages</span> include the option to run Meta Lead Ads instead of traffic campaigns.
                      </p>
                      <div className="flex items-start gap-2 p-2 bg-amber-50/50 rounded border border-amber-200/50">
                        <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-amber-700">
                          <span className="font-medium">Set expectations:</span> Social media users aren&apos;t actively searching like on Google. Leads may be lower volume and less qualified.
                        </p>
                      </div>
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

              {/* Lead Form Benchmarks */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h3 className="text-lg font-semibold text-[#29355D] font-[family-name:var(--font-inter)]">
                    Lead Form Benchmarks
                  </h3>
                  <span className="px-2 py-0.5 bg-[#5378FC] text-white text-xs font-medium rounded">
                    Silver & Gold Only
                  </span>
                </div>
                
                <div className="bg-white border border-[#ECEEF1] rounded-lg p-5 mb-4">
                  <p className="text-xs text-[#808080] uppercase font-medium mb-4 text-center">
                    Lead Forms per 1,000 Impressions
                  </p>
                  
                  {/* Gauge Bar */}
                  <div className="relative h-12 mb-6">
                    <div className="absolute inset-0 rounded-full overflow-hidden flex">
                      <div className="flex-1 bg-gradient-to-r from-emerald-400 to-blue-400" />
                      <div className="flex-1 bg-gradient-to-r from-blue-400 to-amber-400" />
                      <div className="flex-1 bg-gradient-to-r from-amber-400 to-red-400" />
                    </div>
                  </div>
                  
                  {/* Legend */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {leadBenchmarks.tiers.map((tier, index) => (
                      <div 
                        key={index} 
                        className={`p-3 rounded-lg border ${
                          tier.color === 'emerald' ? 'bg-emerald-50 border-emerald-200' :
                          tier.color === 'blue' ? 'bg-blue-50 border-blue-200' :
                          tier.color === 'amber' ? 'bg-amber-50 border-amber-200' :
                          'bg-red-50 border-red-200'
                        }`}
                      >
                        <p className={`text-xs font-bold mb-1 ${
                          tier.color === 'emerald' ? 'text-emerald-700' :
                          tier.color === 'blue' ? 'text-blue-700' :
                          tier.color === 'amber' ? 'text-amber-700' :
                          'text-red-700'
                        }`}>
                          {tier.status}
                        </p>
                        <p className={`text-sm font-medium mb-1 ${
                          tier.color === 'emerald' ? 'text-emerald-800' :
                          tier.color === 'blue' ? 'text-blue-800' :
                          tier.color === 'amber' ? 'text-amber-800' :
                          'text-red-800'
                        }`}>
                          1 lead / {tier.impressionsPerLead}
                        </p>
                        <p className={`text-xs ${
                          tier.color === 'emerald' ? 'text-emerald-600' :
                          tier.color === 'blue' ? 'text-blue-600' :
                          tier.color === 'amber' ? 'text-amber-600' :
                          'text-red-600'
                        }`}>
                          {tier.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-700">{leadBenchmarks.context}</p>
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

          {/* Success Stories */}
          {successSubTab === 'stories' && (
            <div className="space-y-6">
              <p className="text-sm text-[#4D4D4D]">
                Real results from real businesses using Thryv Social Ads. Use these examples to build credibility.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {successStories.map((story, index) => (
                  <div key={index} className="bg-white border border-[#ECEEF1] rounded-lg overflow-hidden">
                    <div className="px-4 py-3 bg-gradient-to-r from-[#5378FC]/5 to-[#5378FC]/10 border-b border-[#ECEEF1]">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-[#29355D]">{story.industry}</h3>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                          story.package === 'Bronze' ? 'bg-amber-100 text-amber-700' :
                          story.package === 'Silver' ? 'bg-slate-200 text-slate-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {story.package}
                        </span>
                      </div>
                      <p className="text-xs text-[#808080] mt-1">{story.location} • {story.duration}</p>
                    </div>
                    <div className="px-4 py-4">
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="text-center p-2 bg-[#F9FAFB] rounded">
                          <p className="text-lg font-bold text-[#5378FC]">{story.results.ctr}</p>
                          <p className="text-xs text-[#808080]">CTR</p>
                        </div>
                        <div className="text-center p-2 bg-[#F9FAFB] rounded">
                          <p className="text-lg font-bold text-[#29355D]">{story.results.impressions}</p>
                          <p className="text-xs text-[#808080]">Impressions</p>
                        </div>
                        <div className="text-center p-2 bg-[#F9FAFB] rounded">
                          <p className="text-lg font-bold text-[#29355D]">{story.results.clicks}</p>
                          <p className="text-xs text-[#808080]">Clicks</p>
                        </div>
                        <div className="text-center p-2 bg-[#F9FAFB] rounded">
                          <p className="text-lg font-bold text-emerald-600">
                            {story.results.leads || story.results.websiteVisits}
                          </p>
                          <p className="text-xs text-[#808080]">{story.results.leads ? 'Leads' : 'Website Visits'}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2 p-3 bg-[#F9FAFB] rounded-lg mb-3">
                        <Quote className="w-4 h-4 text-[#5378FC] flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-[#4D4D4D] italic">{story.quote}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-500" />
                        <p className="text-xs font-medium text-amber-700">{story.highlight}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Client Checklist */}
          {successSubTab === 'checklist' && (
            <div className="space-y-6">
              <p className="text-sm text-[#4D4D4D]">
                Set your clients up for success. Use this checklist during onboarding.
              </p>

              {/* Pre-Launch */}
              <div className="bg-white border border-[#ECEEF1] rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-[#5378FC] text-white">
                  <h3 className="font-semibold">Pre-Launch Requirements</h3>
                  <p className="text-xs text-white/80">What the client needs to provide before ads can launch</p>
                </div>
                <div className="divide-y divide-[#ECEEF1]">
                  {clientSuccessChecklist.prelaunch.map((item, index) => (
                    <div key={index} className="px-4 py-3 flex items-start gap-3">
                      <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${
                        item.critical ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                      }`}>
                        {item.critical ? <CircleAlert className="w-3 h-3" /> : <CircleCheck className="w-3 h-3" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-[#29355D]">{item.item}</p>
                          {item.critical && (
                            <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-red-100 text-red-700 rounded">
                              REQUIRED
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#808080] mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Results */}
              <div className="bg-white border border-[#ECEEF1] rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-emerald-600 text-white">
                  <h3 className="font-semibold">For Best Results</h3>
                  <p className="text-xs text-white/80">Ongoing success factors to share with clients</p>
                </div>
                <div className="divide-y divide-[#ECEEF1]">
                  {clientSuccessChecklist.forBestResults.map((item, index) => (
                    <div key={index} className="px-4 py-3 flex items-start gap-3">
                      <div className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${
                        item.critical ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-[#29355D]">{item.item}</p>
                          {item.critical && (
                            <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-emerald-100 text-emerald-700 rounded">
                              KEY
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#808080] mt-0.5">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Red Flags */}
              <div className="bg-white border border-red-200 rounded-lg overflow-hidden">
                <div className="px-4 py-3 bg-red-600 text-white">
                  <h3 className="font-semibold">Red Flags to Watch For</h3>
                  <p className="text-xs text-white/80">Warning signs that may lead to churn</p>
                </div>
                <div className="divide-y divide-red-100">
                  {clientSuccessChecklist.redFlags.map((item, index) => (
                    <div key={index} className="px-4 py-3 flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-red-800">{item.flag}</p>
                        <p className="text-xs text-red-600 mt-0.5">{item.impact}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* FAQ Tab */}
      {activeTab === 'faq' && (
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {faqCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFaqFilter(cat.value as FAQ['category'] | 'all')}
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
  );
}

// ROI Calculator Component
function ROICalculator() {
  const [avgJobValue, setAvgJobValue] = useState<number>(500);
  const [selectedPackage, setSelectedPackage] = useState<'bronze' | 'silver' | 'gold'>('silver');
  
  const pkg = roiCalculator.packages[selectedPackage];
  const { avgCTR, avgConversionRate, avgCloseRate } = roiCalculator.assumptions;
  
  const expectedClicks = Math.round(pkg.avgImpressions * (avgCTR / 100));
  const expectedLeads = Math.round(expectedClicks * (avgConversionRate / 100));
  const expectedCustomers = Math.round(expectedLeads * (avgCloseRate / 100));
  const expectedRevenue = expectedCustomers * avgJobValue;
  const roi = ((expectedRevenue - pkg.price) / pkg.price * 100).toFixed(0);
  
  return (
    <div className="space-y-6">
      <p className="text-sm text-[#4D4D4D]">
        Show prospects the potential return on their Social Ads investment.
      </p>
      
      {/* Input Section */}
      <div className="bg-white border border-[#ECEEF1] rounded-lg p-5">
        <h3 className="font-semibold text-[#29355D] mb-4">Client Inputs</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-[#4D4D4D] mb-2">
              Average Job Value
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#808080]">$</span>
              <input
                type="number"
                value={avgJobValue}
                onChange={(e) => setAvgJobValue(Number(e.target.value))}
                className="w-full pl-8 pr-4 py-2 border border-[#ECEEF1] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#5378FC]/20 focus:border-[#5378FC]"
                placeholder="500"
              />
            </div>
            <p className="text-xs text-[#808080] mt-1">How much is a typical job worth?</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-[#4D4D4D] mb-2">
              Package
            </label>
            <div className="flex gap-2">
              {(['bronze', 'silver', 'gold'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPackage(p)}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    selectedPackage === p
                      ? p === 'bronze' ? 'bg-amber-500 text-white' :
                        p === 'silver' ? 'bg-slate-500 text-white' :
                        'bg-yellow-500 text-white'
                      : 'bg-[#F4F6FB] text-[#4D4D4D] hover:bg-[#ECEEF1]'
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                  <span className="block text-xs opacity-80">${roiCalculator.packages[p].price}/mo</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div className="bg-gradient-to-br from-[#5378FC]/5 to-[#5378FC]/10 border border-[#5378FC]/20 rounded-lg p-5">
        <h3 className="font-semibold text-[#29355D] mb-4">Projected Monthly Results</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-[#29355D]">{pkg.avgImpressions.toLocaleString()}</p>
            <p className="text-xs text-[#808080]">Impressions</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-[#5378FC]">{expectedClicks.toLocaleString()}</p>
            <p className="text-xs text-[#808080]">Expected Clicks</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-emerald-600">{expectedLeads}</p>
            <p className="text-xs text-[#808080]">Potential Leads</p>
          </div>
          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{expectedCustomers}</p>
            <p className="text-xs text-[#808080]">New Customers</p>
          </div>
        </div>
        
        {/* ROI Summary */}
        <div className="bg-white rounded-lg p-4">
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-[#808080]">Monthly Investment</p>
              <p className="text-xl font-bold text-[#29355D]">${pkg.price}</p>
            </div>
            <div>
              <p className="text-sm text-[#808080]">Potential Revenue</p>
              <p className="text-xl font-bold text-emerald-600">${expectedRevenue.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-[#808080]">Potential ROI</p>
              <p className={`text-xl font-bold ${Number(roi) > 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {Number(roi) > 0 ? '+' : ''}{roi}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Assumptions */}
      <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">Assumptions Used</p>
          <p className="text-xs text-amber-700 mt-1">
            CTR: {avgCTR}% (Thryv average) • Website conversion: {avgConversionRate}% • Lead close rate: {avgCloseRate}%
          </p>
          <p className="text-xs text-amber-600 mt-2">
            These are estimates for discussion purposes. Actual results vary.
          </p>
        </div>
      </div>
    </div>
  );
}
