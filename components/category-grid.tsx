'use client';

import { ChevronRight, Check, AlertTriangle, Star } from 'lucide-react';
import { formatPercent, getIndustryIcon, benchmarkData } from '@/lib/benchmark-data';
import type { Category, Subcategory } from '@/lib/benchmark-data';

interface CategoryGridProps {
  categories: Category[];
  onSelectCategory: (category: Category, subcategory?: Subcategory) => void;
  selectedCategoryL1?: string;
}

export function CategoryGrid({ categories, onSelectCategory, selectedCategoryL1 }: CategoryGridProps) {
  const { fleetAverage, metaIndustryBenchmark } = benchmarkData;
  
  const getPerformanceColor = (ctr: number) => {
    // ctr is in decimal form (e.g., 0.023 = 2.3%)
    // ctr_high = 0.015 (1.5%), ctr_low = 0.01 (1%)
    // Above 1.5% = green, 1%-1.5% = orange, below 1% = gray
    if (ctr > 0.015) return 'text-emerald-600'; // Above 1.5%
    if (ctr >= 0.01) return 'text-[#FF5000]'; // Between 1% and 1.5%
    return 'text-[#808080]'; // Below 1%
  };
  
  // Check if a subcategory is marked as "ideal"
  const isIdealIndustry = (sub: Subcategory) => {
    return sub.sellerNotes?.some(note => note.type === 'ideal') ?? false;
  };
  
  // Filter to only show categories with data
  const categoriesWithData = categories.filter(c => c.l1_accounts !== null);
  
  return (
    <div className="space-y-4">
      {categoriesWithData.map((category) => (
        <div 
          key={category.l1}
          className="bg-[#FFFFFF] rounded-xl shadow-[0_2px_8px_rgba(41,53,93,0.10)] overflow-hidden"
        >
          {/* L1 Category Header */}
          <button
            onClick={() => onSelectCategory(category)}
            className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F4F6FB] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{getIndustryIcon(category.l1)}</span>
              <div className="text-left">
                <h3 className="text-base font-semibold text-[#29355D] font-[family-name:var(--font-plus-jakarta)] group-hover:text-[#FF5000] transition-colors">
                  {category.l1}
                </h3>
                <p className="text-sm text-[#808080] font-[family-name:var(--font-inter)]">
                  {category.l1_accounts} accounts
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className={`text-xl font-bold tabular-nums ${getPerformanceColor(category.l1_ctr!)}`}>
                  {formatPercent(category.l1_ctr!)}
                </p>
                <p className="text-xs text-[#808080] uppercase tracking-wide">CTR</p>
              </div>
              <ChevronRight className="w-5 h-5 text-[#808080] group-hover:text-[#FF5000] transition-colors" />
            </div>
          </button>
          
          {/* L2 Subcategories - Filter out tier 3 (insufficient data) */}
          {category.subcategories.filter(sub => sub.tier !== 3).length > 0 && (
            <div className="border-t border-[#ECEEF1]">
              {category.subcategories.filter(sub => sub.tier !== 3).map((sub) => (
                <button
                  key={sub.l2}
                  onClick={() => onSelectCategory(category, sub)}
                  className="w-full px-5 py-3 flex items-center justify-between hover:bg-[#F4F6FB] transition-colors group border-b border-[#ECEEF1] last:border-b-0"
                >
                  <div className="flex items-center gap-3 pl-8">
                    <span className="text-base">{getIndustryIcon(sub.l2)}</span>
                    <span className="text-sm font-medium text-[#4D4D4D] font-[family-name:var(--font-inter)] group-hover:text-[#29355D] transition-colors flex items-center gap-1.5">
                      {sub.l2}
                      {isIdealIndustry(sub) && (
                        <span className="relative group/star">
                          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" aria-label="Ideal Industry" />
                          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-[#29355D] text-white text-xs font-medium rounded whitespace-nowrap opacity-0 group-hover/star:opacity-100 transition-opacity pointer-events-none z-10">
                            Ideal Industry
                            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#29355D]" />
                          </span>
                        </span>
                      )}
                    </span>
                    {/* Tier badge */}
                    {sub.tier === 1 && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-medium uppercase tracking-wide">
                        <Check className="w-3 h-3" />
                        Benchmark
                      </span>
                    )}
                    {sub.tier === 2 && (
                      <span className="relative group/limited">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 text-[10px] font-medium uppercase tracking-wide">
                          <AlertTriangle className="w-3 h-3" />
                          Limited Data
                        </span>
                        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-[#29355D] text-white text-xs font-medium rounded whitespace-nowrap opacity-0 group-hover/limited:opacity-100 transition-opacity pointer-events-none z-10">
                          Limited Data Set (less than 10 accounts in this category)
                          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#29355D]" />
                        </span>
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      {sub.ctr !== null ? (
                        <>
                          <p className={`text-base font-semibold tabular-nums ${getPerformanceColor(sub.ctr)}`}>
                            {formatPercent(sub.ctr)}
                          </p>
                          <p className="text-[10px] text-[#808080]">{sub.accounts} accts</p>
                        </>
                      ) : (
                        <p className="text-sm text-[#808080]">—</p>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#ECEEF1] group-hover:text-[#808080] transition-colors" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
