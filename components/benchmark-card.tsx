'use client';

import { Check, AlertTriangle, Copy, ArrowUpRight, Info, AlertCircle, ShieldAlert, Ban, Calendar } from 'lucide-react';
import { useState } from 'react';
import { 
  formatNumber, 
  formatPercent,
  generateTalkingPoint,
  getPerformanceCategory,
  getIndustryIcon,
  benchmarkData
} from '@/lib/benchmark-data';
import type { Category, Subcategory, SellerNote } from '@/lib/benchmark-data';
import { getAdExamples, getAdExamplesForCategory, shouldShowLinkedIn } from '@/lib/social-ad-examples';

type Region = 'us' | 'ca' | 'au';

interface BenchmarkCardProps {
  subcategory?: Subcategory;
  category: Category;
  isL1View?: boolean;
  onViewL1?: () => void;
  region?: Region;
}

export function BenchmarkCard({ subcategory, category, isL1View = false, onViewL1, region = 'us' }: BenchmarkCardProps) {
  const [copied, setCopied] = useState(false);
  const [adPlatform, setAdPlatform] = useState<'facebook' | 'instagram' | 'linkedin'>('facebook');
  
  // Check if this is a placeholder category (no data)
  const isPlaceholder = category.l1_accounts === null;
  
  // Determine which data to show
  const showL1 = isL1View || (subcategory?.tier === 3);
  const displayName = showL1 ? category.l1 : subcategory?.l2 || category.l1;
  const ctr = showL1 ? category.l1_ctr : subcategory?.ctr;
  const accounts = showL1 ? category.l1_accounts : subcategory?.accounts;
  const impressions = showL1 ? category.l1_impressions : subcategory?.impressions;
  const clicks = showL1 ? category.l1_clicks : subcategory?.clicks;
  const reach = showL1 ? (category.l1_impressions ? Math.round(category.l1_impressions * 0.8) : null) : subcategory?.reach;
  const tier = showL1 ? (category.l1_accounts && category.l1_accounts >= 10 ? 1 : category.l1_accounts && category.l1_accounts >= 5 ? 2 : 3) : subcategory?.tier || 1;
  
  // Get seller notes from subcategory first, then fall back to category
  const sellerNotes: SellerNote[] = subcategory?.sellerNotes || category.sellerNotes || [];
  
  const { fleetAverage, metaIndustryBenchmark } = benchmarkData;
  const performanceCategory = ctr ? getPerformanceCategory(
    ctr, 
    fleetAverage.ctr, 
    metaIndustryBenchmark.ctr_low, 
    metaIndustryBenchmark.ctr_high
  ) : 'below';
  
  const talkingPoint = ctr ? generateTalkingPoint(
    displayName,
    ctr,
    fleetAverage.ctr,
    metaIndustryBenchmark.ctr_low,
    metaIndustryBenchmark.ctr_high
  ) : null;
  
  const handleCopy = async () => {
    if (talkingPoint) {
      await navigator.clipboard.writeText(talkingPoint.replace(/"/g, ''));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };
  
  const icon = getIndustryIcon(displayName);
  
  // If this is a placeholder category, show a no-data message but still show ad examples
  if (isPlaceholder) {
    const placeholderAdExamples = getAdExamples(displayName, category.l1);
    
    return (
      <div className="bg-[#FFFFFF] rounded-xl shadow-[0_2px_8px_rgba(41,53,93,0.10)] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#ECEEF1]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl" role="img" aria-label={displayName}>{icon}</span>
              <div>
                <h2 className="text-xl font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                  {displayName}
                </h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECEEF1] text-[#808080] text-sm font-medium">
              <Info className="w-4 h-4" />
              Coming Soon
            </span>
          </div>
        </div>
        <div className="px-6 py-8">
          <div className="text-center">
            <p className="text-lg font-medium text-[#29355D] mb-2">No benchmark data available yet</p>
            <p className="text-sm text-[#808080] max-w-md mx-auto mb-6">
              {category.note || `We don't have enough data for ${displayName} yet. Check back soon as we expand our portfolio.`}
            </p>
          </div>
        </div>
        
        {/* Seller Notes for placeholder categories */}
        {sellerNotes.length > 0 && (
          <div className="px-6 py-5 border-t border-[#ECEEF1] bg-[#FFFBF0]">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                Important Notes for Sellers
              </h3>
            </div>
            <div className="space-y-4">
              {sellerNotes.map((note, index) => {
                const noteConfig = {
                  ideal: { bg: 'bg-[#E6F4EA]', border: 'border-[#34A853]', icon: Check, iconColor: 'text-[#34A853]' },
                  special_ad_category: { bg: 'bg-[#FEF3C7]', border: 'border-[#D97706]', icon: AlertTriangle, iconColor: 'text-[#D97706]' },
                  content_limited: { bg: 'bg-[#FEF3C7]', border: 'border-[#D97706]', icon: AlertCircle, iconColor: 'text-[#D97706]' },
                  prohibited: { bg: 'bg-[#FEE2E2]', border: 'border-[#DC2626]', icon: Ban, iconColor: 'text-[#DC2626]' },
                  info: { bg: 'bg-[#E0E7FF]', border: 'border-[#5378FC]', icon: Info, iconColor: 'text-[#5378FC]' },
                  high_risk: { bg: 'bg-[#FEE2E2]', border: 'border-[#DC2626]', icon: ShieldAlert, iconColor: 'text-[#DC2626]' },
                  seasonality: { bg: 'bg-[#E0F2FE]', border: 'border-[#0284C7]', icon: Calendar, iconColor: 'text-[#0284C7]' },
                }[note.type];
                
                const IconComponent = noteConfig.icon;
                
                return (
                  <div 
                    key={index}
                    className={`${noteConfig.bg} border-l-4 ${noteConfig.border} rounded-r-lg p-4`}
                  >
                    <div className="flex items-start gap-3">
                      <IconComponent className={`w-5 h-5 ${noteConfig.iconColor} flex-shrink-0 mt-0.5`} />
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-[#29355D] mb-1">{note.title}</h4>
                        <p className="text-sm text-[#4D4D4D] mb-3">{note.description}</p>
                        
                        {note.targetingRestrictions && note.targetingRestrictions.length > 0 && (
                          <div className="mb-3">
                            <p className="text-xs font-semibold text-[#29355D] mb-1">Targeting Restrictions:</p>
                            <ul className="text-xs text-[#4D4D4D] space-y-1">
                              {note.targetingRestrictions.map((restriction, rIndex) => (
                                <li key={rIndex} className="flex items-start gap-2">
                                  <span className="text-[#DC2626]">x</span>
                                  {restriction}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Social Ad Examples for placeholder categories */}
        {placeholderAdExamples.length > 0 && (
          <div className="px-6 py-5 border-t border-[#ECEEF1]">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm">📱</span>
              <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                Example Ads for This Industry
              </h3>
            </div>
            <p className="text-xs text-[#808080] mb-4">
              Even though we don&apos;t have benchmark data yet, here are sample ads showing what Thryv Social Ads can look like for businesses in this industry.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {placeholderAdExamples.map((ad, index) => (
                <div 
                  key={index}
                  className="bg-white border border-[#ECEEF1] rounded-xl overflow-hidden shadow-sm"
                >
                  {/* Facebook Ad Header */}
                  <div className="px-4 py-3 border-b border-[#ECEEF1] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5378FC] to-[#29355D] flex items-center justify-center text-white text-sm font-bold">
                      {ad.businessName.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#29355D]">{ad.businessName}</p>
                      <p className="text-xs text-[#808080]">Sponsored</p>
                    </div>
                  </div>
                  
                  {/* Ad Copy */}
                  <div className="px-4 py-3">
                    <p className="text-sm text-[#29355D] leading-relaxed mb-3">
                      {ad.adCopy}
                    </p>
                    {ad.bulletPoints && ad.bulletPoints.length > 0 && (
                      <ul className="space-y-1 mb-3">
                        {ad.bulletPoints.map((bullet, bIndex) => (
                          <li key={bIndex} className="text-sm text-[#4D4D4D] flex items-start gap-2">
                            <span className="text-[#5378FC]">&#10003;</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  
                  {/* Ad Preview Image */}
                  {ad.imageUrl ? (
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={ad.imageUrl} 
                        alt={`${ad.businessName} ad creative`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="bg-gradient-to-br from-[#F4F6FB] to-[#ECEEF1] h-48 flex items-center justify-center">
                      <div className="text-center">
                        <span className="text-3xl mb-2 block">{icon}</span>
                        <p className="text-xs text-[#808080]">Ad creative would appear here</p>
                      </div>
                    </div>
                  )}
                  
                  {/* CTA Section */}
                  <div className="px-4 py-3 bg-[#F4F6FB] border-t border-[#ECEEF1]">
                    <div className="flex items-center justify-between">
                      <div className="min-w-0 flex-1 mr-3">
                        <p className="text-xs text-[#808080] uppercase tracking-wide truncate">
                          {ad.linkDescription || 'example.com'}
                        </p>
                        <p className="text-sm font-semibold text-[#29355D] truncate">
                          {ad.headline}
                        </p>
                      </div>
                      <button className="flex-shrink-0 px-4 py-2 bg-[#ECEEF1] text-[#29355D] text-sm font-semibold rounded-md">
                        {ad.cta}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  
  // Calculate CTR bar positions (scale 0-6% for visualization)
  const maxCTR = 0.06;
  const metaLowPos = (metaIndustryBenchmark.ctr_low / maxCTR) * 100;
  const metaHighPos = (metaIndustryBenchmark.ctr_high / maxCTR) * 100;
  const fleetPos = (fleetAverage.ctr / maxCTR) * 100;
  const currentPos = ctr ? (ctr / maxCTR) * 100 : 0;
  
  return (
    <div className="bg-[#FFFFFF] rounded-xl shadow-[0_2px_8px_rgba(41,53,93,0.10)] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#ECEEF1]">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl" role="img" aria-label={displayName}>{icon}</span>
            <div>
              <h2 className="text-xl font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                {displayName}
              </h2>
              {!isL1View && subcategory && (
                <p className="text-sm text-[#808080] font-[family-name:var(--font-inter)]">
                  Part of: {category.l1}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {tier === 1 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
                <Check className="w-4 h-4" />
                Benchmark Data
              </span>
            )}
              {tier === 2 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 text-sm font-medium">
                  <AlertTriangle className="w-4 h-4" />
                  Limited Data Set
                </span>
              )}
          </div>
        </div>
        
        {/* Regional Notice */}
        {region !== 'us' && (
          <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <div className="flex items-start gap-3">
              <span className="text-xl">{region === 'ca' ? '🇨🇦' : '🇦🇺'}</span>
              <div>
                <p className="text-sm text-amber-800 font-medium">
                  {region === 'ca' ? 'Canada' : 'Australia / NZ'} benchmark data coming soon
                </p>
                <p className="text-sm text-amber-700 mt-1">
                  The data below reflects US performance metrics for reference only.
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Tier 3 notice */}
        {subcategory?.tier === 3 && !isL1View && (
          <div className="mt-4 p-4 bg-[#F4F6FB] rounded-lg border border-[#ECEEF1]">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#5378FC] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-[#29355D] font-medium">
                  {`We don't have enough ${subcategory.l2} data yet.`}
                </p>
                <p className="text-sm text-[#808080] mt-1">
                  {`Here's how ${category.l1} performs across ${category.l1_accounts} accounts.`}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Tier 2 notice */}
        {tier === 2 && (
          <div className="mt-4 p-4 bg-amber-50 rounded-lg border border-amber-100">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-medium text-amber-800">
                  Limited Data Set
                </p>
                <p className="text-sm text-amber-700 mt-1">
                  Less than 10 accounts in this category — use these numbers directionally.
                </p>
                {onViewL1 && !isL1View && (
                  <button
                    onClick={onViewL1}
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#5378FC] hover:text-[#29355D] transition-colors"
                  >
                    See {category.l1} Data Instead
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Metrics Grid */}
      {ctr !== null && (
        <div className="px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
                CTR
              </p>
              <p className={`text-3xl font-bold tabular-nums mt-1 ${
                ctr > 0.015 ? 'text-emerald-600' : 
                ctr >= 0.01 ? 'text-[#FF5000]' : 
                'text-[#808080]'
              }`}>
                {formatPercent(ctr)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
                Impressions
              </p>
              <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
                {formatNumber(impressions || 0)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
                Reach
              </p>
              <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
                {formatNumber(reach || 0)}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
                Clicks
              </p>
              <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
                {formatNumber(clicks || 0)}
              </p>
            </div>
          </div>
          
          {/* Account Count */}
          <div className="mt-6 pt-6 border-t border-[#ECEEF1]">
            <div>
              <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
                Accounts in Data
              </p>
              <p className="text-xl font-semibold text-[#4D4D4D] tabular-nums mt-1">
                {accounts} accounts
              </p>
            </div>
          </div>
        </div>
      )}
      
      {/* CTR Comparison Bar */}
      {ctr !== null && (
        <div className="px-6 py-5 bg-[#F4F6FB] border-t border-[#ECEEF1]">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm font-semibold text-[#29355D]">📊</span>
            <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
              Industry Context
            </h3>
          </div>
          
          {/* Visual CTR Bar */}
          <div className="relative h-12 mb-4">
            {/* Track */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-2 bg-[#ECEEF1] rounded-full overflow-hidden">
              {/* Meta benchmark range */}
              <div 
                className="absolute top-0 bottom-0 bg-amber-200"
                style={{ left: `${metaLowPos}%`, width: `${metaHighPos - metaLowPos}%` }}
              />
            </div>
            
            {/* Meta Low marker */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-amber-400"
              style={{ left: `${metaLowPos}%` }}
            >
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-[#808080] whitespace-nowrap">
                1%
              </span>
            </div>
            
            {/* Meta High marker */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-0.5 h-4 bg-amber-400"
              style={{ left: `${metaHighPos}%` }}
            >
              <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] text-[#808080] whitespace-nowrap">
                1.5%
              </span>
            </div>
            
                  {/* Thryv Social Ads average marker */}
                  <div
                    className="absolute top-1/2 -translate-y-1/2"
                    style={{ left: `${fleetPos}%` }}
                  >
                    <div className="w-3 h-3 rounded-full bg-[#5378FC] border-2 border-white shadow-sm -translate-x-1/2" />
                    <span className="absolute top-4 left-1/2 -translate-x-1/2 text-[10px] text-[#5378FC] font-medium whitespace-nowrap">
                      TSA Avg: 2.4%
                    </span>
                  </div>
            
            {/* Current industry marker */}
            <div 
              className="absolute top-1/2 -translate-y-1/2"
              style={{ left: `${currentPos}%` }}
            >
              <div className={`w-4 h-4 rounded-full border-2 border-white shadow-md -translate-x-1/2 ${
                ctr > 0.015 ? 'bg-emerald-500' :
                ctr >= 0.01 ? 'bg-[#FF5000]' :
                'bg-[#808080]'
              }`} />
              <span className={`absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-bold whitespace-nowrap ${
                ctr > 0.015 ? 'text-emerald-600' :
                ctr >= 0.01 ? 'text-[#FF5000]' :
                'text-[#808080]'
              }`}>
                {formatPercent(ctr)}
              </span>
            </div>
          </div>
          
          {/* Context Text */}
          <p className="text-sm text-[#4D4D4D] font-[family-name:var(--font-inter)] leading-relaxed">
            {ctr > 0.015 && (
              <>The Meta industry average CTR for service businesses is 1–1.5%. Thryv&apos;s {displayName} clients average {formatPercent(ctr)} — <span className="font-semibold text-emerald-600">above the industry benchmark</span>. This is a strong performing category.</>
            )}
            {ctr >= 0.01 && ctr <= 0.015 && (
              <>The Meta industry average CTR for service businesses is 1–1.5%. Thryv&apos;s {displayName} clients average {formatPercent(ctr)} — <span className="font-semibold text-[#FF5000]">in line with the industry benchmark</span>.</>
            )}
            {ctr < 0.01 && (
              <>The Meta industry average CTR for service businesses is 1–1.5%. Thryv&apos;s {displayName} clients average {formatPercent(ctr)} — <span className="font-semibold text-[#808080]">below the typical benchmark</span>. Consider discussing this with your product team before pitching.</>
            )}
          </p>
        </div>
      )}
      
      {/* Talking Point */}
      {talkingPoint && (
        <div className="px-6 py-5 border-t border-[#ECEEF1]">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">💬</span>
              <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                Seller Talking Point
              </h3>
            </div>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-[#5378FC] hover:text-[#29355D] hover:bg-[#F4F6FB] rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy
                </>
              )}
            </button>
          </div>
          <div className="p-4 bg-[#F4F6FB] rounded-lg border border-[#ECEEF1]">
            <p className="text-sm text-[#121212] font-[family-name:var(--font-inter)] leading-relaxed italic">
              {talkingPoint}
            </p>
          </div>
        </div>
      )}
      
      {/* Below benchmark warning */}
      {!talkingPoint && ctr !== null && ctr < 0.01 && (
        <div className="px-6 py-5 border-t border-[#ECEEF1]">
          <div className="p-4 bg-[#F4F6FB] rounded-lg border border-[#ECEEF1]">
            <p className="text-sm text-[#4D4D4D] font-[family-name:var(--font-inter)]">
              This category has limited performance data. Talk to your product team before pitching Social Ads here.
            </p>
          </div>
        </div>
      )}
      
      {/* Seller Notes */}
      {sellerNotes.length > 0 && (
        <div className="px-6 py-5 border-t border-[#ECEEF1]">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm">📋</span>
            <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
              Seller Notes
            </h3>
          </div>
          <div className="space-y-4">
            {sellerNotes.map((note, index) => {
              const isHighRisk = note.type === 'high_risk';
              const bgColor = note.type === 'ideal' ? 'bg-emerald-50 border-emerald-100' :
                (note.type === 'special_ad_category' || note.type === 'high_risk') ? 'bg-amber-50 border-amber-100' :
                note.type === 'content_limited' ? 'bg-blue-50 border-blue-100' :
                note.type === 'prohibited' ? 'bg-red-50 border-red-100' :
                note.type === 'seasonality' ? 'bg-orange-50 border-orange-100' :
                'bg-[#F4F6FB] border-[#ECEEF1]';
              const textColor = note.type === 'ideal' ? 'text-emerald-700' :
                (note.type === 'special_ad_category' || note.type === 'high_risk') ? 'text-amber-700' :
                note.type === 'content_limited' ? 'text-blue-700' :
                note.type === 'prohibited' ? 'text-red-700' :
                note.type === 'seasonality' ? 'text-orange-700' :
                'text-[#4D4D4D]';
              const titleColor = note.type === 'ideal' ? 'text-emerald-800' :
                (note.type === 'special_ad_category' || note.type === 'high_risk') ? 'text-amber-800' :
                note.type === 'content_limited' ? 'text-blue-800' :
                note.type === 'prohibited' ? 'text-red-800' :
                note.type === 'seasonality' ? 'text-orange-800' :
                'text-[#29355D]';
              
              return (
                <div 
                  key={index}
                  className={`p-4 rounded-lg border ${bgColor}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {note.type === 'ideal' && <Check className="w-5 h-5 text-emerald-600" />}
                      {(note.type === 'special_ad_category' || note.type === 'high_risk') && <ShieldAlert className="w-5 h-5 text-amber-600" />}
                      {note.type === 'content_limited' && <AlertCircle className="w-5 h-5 text-blue-600" />}
                      {note.type === 'prohibited' && <Ban className="w-5 h-5 text-red-600" />}
                      {note.type === 'info' && <Info className="w-5 h-5 text-[#5378FC]" />}
                      {note.type === 'seasonality' && <Calendar className="w-5 h-5 text-orange-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold mb-1 ${titleColor}`}>
                        {note.title}
                      </p>
                      <p className={`text-sm leading-relaxed ${textColor}`}>
                        {note.description}
                      </p>
                      
                      {/* Why It Works - Methodology */}
                      {note.whyItWorks && (
                        <div className="mt-4 p-3 bg-white/60 rounded-lg border border-current/10">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${titleColor}`}>
                            Why This Vertical Works on Social
                          </p>
                          <p className={`text-sm leading-relaxed ${textColor}`}>
                            {note.whyItWorks}
                          </p>
                        </div>
                      )}
                      
                      {/* Creative Tips */}
                      {note.creativeTips && note.creativeTips.length > 0 && (
                        <div className="mt-4">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${titleColor}`}>
                            Creative Tips for This Industry
                          </p>
                          <ul className={`space-y-1.5 ${textColor}`}>
                            {note.creativeTips.map((tip, tipIndex) => (
                              <li key={tipIndex} className="flex items-start gap-2 text-sm">
                                <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-current" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Best Performing Content */}
                      {note.bestPerforming && note.bestPerforming.length > 0 && (
                        <div className="mt-4">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${titleColor}`}>
                            Best Performing Content Types
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {note.bestPerforming.map((item, bpIndex) => (
                              <span 
                                key={bpIndex} 
                                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                  note.type === 'ideal' ? 'bg-emerald-100 text-emerald-800' :
                                  'bg-white/60 text-current'
                                }`}
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Tips */}
                      {note.tips && note.tips.length > 0 && (
                        <ul className={`mt-3 space-y-1.5 ${textColor}`}>
                          {note.tips.map((tip, tipIndex) => (
                            <li key={tipIndex} className="flex items-start gap-2 text-sm">
                              <span className="flex-shrink-0 mt-1.5 w-1 h-1 rounded-full bg-current" />
                              {tip}
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {/* Targeting Restrictions */}
                      {note.targetingRestrictions && note.targetingRestrictions.length > 0 && (
                        <div className="mt-4">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${titleColor}`}>
                            Targeting Restrictions
                          </p>
                          <ul className="space-y-1.5 text-red-700">
                            {note.targetingRestrictions.map((restriction, rIndex) => (
                              <li key={rIndex} className="flex items-start gap-2 text-sm">
                                <Ban className="flex-shrink-0 w-3 h-3 mt-1" />
                                {restriction}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* What We Can Do */}
                      {note.whatWeCanDo && note.whatWeCanDo.length > 0 && (
                        <div className="mt-4">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-2 ${titleColor}`}>
                            What We Can Do Instead
                          </p>
                          <ul className="space-y-1.5 text-emerald-700">
                            {note.whatWeCanDo.map((item, wIndex) => (
                              <li key={wIndex} className="flex items-start gap-2 text-sm">
                                <Check className="flex-shrink-0 w-3 h-3 mt-1" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {/* Ad Examples */}
                      {note.adExamples && note.adExamples.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-amber-200">
                          <p className={`text-xs font-semibold uppercase tracking-wide mb-3 ${titleColor}`}>
                            Ad Copy Examples
                          </p>
                          <div className="space-y-4">
                            {note.adExamples.map((example, exIndex) => (
                              <div key={exIndex} className="text-sm space-y-2">
                                <div className="bg-red-100 border border-red-200 rounded-lg p-3">
                                  <p className="font-medium text-red-800 mb-1">Denied:</p>
                                  <p className="text-red-700 italic">{example.denied}</p>
                                  <p className="text-red-600 text-xs mt-2">Why: {example.deniedReason}</p>
                                </div>
                                <div className="bg-emerald-100 border border-emerald-200 rounded-lg p-3">
                                  <p className="font-medium text-emerald-800 mb-1">Approved:</p>
                                  <p className="text-emerald-700 italic">{example.approved}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {/* Social Ad Examples */}
      {(() => {
        const adExamples = getAdExamples(displayName, category.l1);
        if (adExamples.length === 0) return null;
        
        const showLinkedIn = shouldShowLinkedIn(displayName, category.l1);
        
        return (
          <div className="px-6 py-5 border-t border-[#ECEEF1]">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-sm">📱</span>
                <h3 className="text-sm font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)]">
                  Example Ads for This Industry
                </h3>
              </div>
              {/* Platform Tabs */}
              <div className="flex gap-1 bg-[#F4F6FB] rounded-lg p-1">
                <button
                  onClick={() => setAdPlatform('facebook')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    adPlatform === 'facebook'
                      ? 'bg-white text-[#1877F2] shadow-sm'
                      : 'text-[#808080] hover:text-[#29355D]'
                  }`}
                >
                  Facebook
                </button>
                <button
                  onClick={() => setAdPlatform('instagram')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    adPlatform === 'instagram'
                      ? 'bg-white text-[#E4405F] shadow-sm'
                      : 'text-[#808080] hover:text-[#29355D]'
                  }`}
                >
                  Instagram
                </button>
                {showLinkedIn && (
                  <button
                    onClick={() => setAdPlatform('linkedin')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      adPlatform === 'linkedin'
                        ? 'bg-white text-[#0A66C2] shadow-sm'
                        : 'text-[#808080] hover:text-[#29355D]'
                    }`}
                  >
                    LinkedIn
                  </button>
                )}
              </div>
            </div>
            <p className="text-xs text-[#808080] mb-4">
              These are sample ads showing what Thryv Social Ads look like on {adPlatform === 'facebook' ? 'Facebook' : adPlatform === 'instagram' ? 'Instagram' : 'LinkedIn'}. Show these to prospects to help them visualize their campaign.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {adExamples.map((ad, index) => {
                // Build image URL with proper dimensions for each platform
                // Facebook: 1080x1350 (4:5), Instagram: 1080x1080 (1:1), LinkedIn: 1200x627 (1.91:1)
                const getImageUrl = () => {
                  if (!ad.imageUrl) return null;
                  const baseUrl = ad.imageUrl.split('?')[0];
                  if (adPlatform === 'instagram') {
                    return `${baseUrl}?w=1080&h=1080&fit=crop`;
                  } else if (adPlatform === 'linkedin') {
                    return `${baseUrl}?w=1200&h=627&fit=crop`;
                  }
                  // Facebook feed: 4:5 aspect ratio
                  return `${baseUrl}?w=1080&h=1350&fit=crop`;
                };
                
                const imageUrl = getImageUrl();
                
                return (
                  <div 
                    key={index}
                    className={`bg-white border rounded-2xl overflow-hidden shadow-lg max-w-[320px] mx-auto ${
                      adPlatform === 'instagram' ? 'border-gray-200' : 
                      adPlatform === 'linkedin' ? 'border-gray-200' : 
                      'border-gray-200'
                    }`}
                    style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}
                  >
                    {/* Platform Ad Header */}
                    <div className="px-3 py-2.5 flex items-center gap-2.5 bg-white">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        adPlatform === 'instagram' ? 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#F77737]' :
                        adPlatform === 'linkedin' ? 'bg-[#0A66C2]' :
                        'bg-[#1877F2]'
                      }`}>
                        {ad.businessName.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-[#050505] truncate">{ad.businessName}</p>
                        <p className="text-[11px] text-[#65676B]">
                          {adPlatform === 'linkedin' ? 'Promoted' : 'Sponsored'} · {adPlatform === 'instagram' ? '' : '🌐'}
                        </p>
                      </div>
                      <span className="text-[#65676B] text-lg">···</span>
                    </div>
                    
                    {/* Ad Copy - Shortened for mobile look */}
                    <div className="px-3 pb-2">
                      <p className="text-[13px] text-[#050505] leading-[18px] line-clamp-3">
                        {ad.adCopy.length > 120 ? ad.adCopy.substring(0, 120) + '... ' : ad.adCopy}
                        {ad.adCopy.length > 120 && <span className="text-[#65676B]">See More</span>}
                      </p>
                    </div>
                    
                    {/* Ad Preview Image - Proper aspect ratios */}
                    {imageUrl ? (
                      <div className={`relative overflow-hidden bg-gray-100 ${
                        adPlatform === 'instagram' ? 'aspect-square' : 
                        adPlatform === 'linkedin' ? 'aspect-[1.91/1]' :
                        'aspect-[4/5]'
                      }`}>
                        <img 
                          src={imageUrl} 
                          alt={`${ad.businessName} ad creative`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className={`bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ${
                        adPlatform === 'instagram' ? 'aspect-square' : 
                        adPlatform === 'linkedin' ? 'aspect-[1.91/1]' :
                        'aspect-[4/5]'
                      }`}>
                        <div className="text-center">
                          <span className="text-4xl mb-2 block">{icon}</span>
                          <p className="text-xs text-gray-500">Ad creative</p>
                        </div>
                      </div>
                    )}
                    
                    {/* CTA Section - Platform specific */}
                    <div className={`px-3 py-2.5 ${
                      adPlatform === 'instagram' ? 'bg-white' : 
                      adPlatform === 'linkedin' ? 'bg-white border-t border-gray-100' : 
                      'bg-[#F0F2F5]'
                    }`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-[#65676B] truncate uppercase">
                            {ad.linkDescription || 'example.com'}
                          </p>
                          <p className="text-[13px] font-semibold text-[#050505] truncate leading-tight">
                            {ad.headline}
                          </p>
                        </div>
                        <button className={`flex-shrink-0 px-4 py-1.5 text-[13px] font-semibold rounded-md ${
                          adPlatform === 'instagram' ? 'bg-[#0095F6] text-white' :
                          adPlatform === 'linkedin' ? 'bg-[#0A66C2] text-white rounded-full' :
                          'bg-[#E4E6EB] text-[#050505]'
                        }`}>
                          {ad.cta}
                        </button>
                      </div>
                    </div>
                    
                    {/* Engagement row - Facebook/LinkedIn only */}
                    {adPlatform !== 'instagram' && (
                      <div className="px-3 py-2 border-t border-gray-100 flex items-center justify-between text-[#65676B]">
                        <div className="flex items-center gap-1 text-[12px]">
                          <span className="flex -space-x-1">
                            <span className="w-[18px] h-[18px] rounded-full bg-[#1877F2] flex items-center justify-center text-white text-[10px]">👍</span>
                            <span className="w-[18px] h-[18px] rounded-full bg-[#F33E58] flex items-center justify-center text-white text-[10px]">❤️</span>
                          </span>
                          <span className="ml-1">{Math.floor(Math.random() * 50) + 10}</span>
                        </div>
                        <div className="flex gap-4 text-[12px]">
                          <span>{Math.floor(Math.random() * 10) + 1} Comments</span>
                          <span>{Math.floor(Math.random() * 5) + 1} Shares</span>
                        </div>
                      </div>
                    )}
                    
                    {/* Action buttons row */}
                    <div className={`px-3 py-2 border-t border-gray-100 flex items-center ${
                      adPlatform === 'instagram' ? 'justify-start gap-4' : 'justify-around'
                    }`}>
                      {adPlatform === 'instagram' ? (
                        <>
                          <span className="text-[22px]">♡</span>
                          <span className="text-[22px]">💬</span>
                          <span className="text-[22px]">➤</span>
                          <span className="text-[22px] ml-auto">⚐</span>
                        </>
                      ) : (
                        <>
                          <button className="flex items-center gap-1.5 text-[13px] text-[#65676B] font-medium py-1.5">
                            <span>👍</span> Like
                          </button>
                          <button className="flex items-center gap-1.5 text-[13px] text-[#65676B] font-medium py-1.5">
                            <span>💬</span> Comment
                          </button>
                          <button className="flex items-center gap-1.5 text-[13px] text-[#65676B] font-medium py-1.5">
                            <span>↗️</span> Share
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
