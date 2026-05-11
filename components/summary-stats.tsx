'use client';

import { formatPercent, formatNumber, benchmarkData } from '@/lib/benchmark-data';

export function SummaryStats() {
  const { fleetAverage, metaIndustryBenchmark, categories } = benchmarkData;
  
  const totalImpressions = categories.reduce((sum, cat) => sum + cat.l1_impressions, 0);
  const totalClicks = categories.reduce((sum, cat) => sum + cat.l1_clicks, 0);
  
  return (
    <div className="bg-[#FFFFFF] rounded-xl shadow-[0_2px_8px_rgba(41,53,93,0.10)] p-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {/* Thryv Social Ads CTR */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
            Thryv Social Ads CTR
          </p>
          <p className="text-3xl font-bold text-emerald-600 tabular-nums mt-1">
            {formatPercent(fleetAverage.ctr)}
          </p>
          <p className="text-xs text-[#808080] mt-1">
            {fleetAverage.accounts.toLocaleString()} active accounts
          </p>
        </div>
        
        {/* Meta Benchmark */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
            Meta Industry Avg CTR
          </p>
          <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
            {(metaIndustryBenchmark.ctr_low * 100).toFixed(0)}–{(metaIndustryBenchmark.ctr_high * 100).toFixed(1)}%
          </p>
          <p className="text-xs text-[#808080] mt-1">
            Service businesses
          </p>
        </div>
        
        {/* Total Impressions */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
            Total Impressions
          </p>
          <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
            {formatNumber(totalImpressions)}
          </p>
          <p className="text-xs text-[#808080] mt-1">
            Across all industries
          </p>
        </div>
        
        {/* Total Clicks */}
        <div className="text-center md:text-left">
          <p className="text-sm font-medium text-[#808080] uppercase tracking-wide font-[family-name:var(--font-inter)]">
            Total Clicks
          </p>
          <p className="text-3xl font-bold text-[#29355D] tabular-nums mt-1">
            {formatNumber(totalClicks)}
          </p>
          <p className="text-xs text-[#808080] mt-1">
            Across all industries
          </p>
        </div>
      </div>
    </div>
  );
}
