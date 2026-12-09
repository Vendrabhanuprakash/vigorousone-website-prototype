import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, BarChart3, Cpu, Search, ShieldCheck, Users, X } from 'lucide-react';
import {
  INSIGHT_CARDS,
  INSIGHTS_HEADER,
  type InsightItem,
} from '../data/vigorousOneContent';
import { RevealBlock } from './MotionPrimitives';

type CategoryFilter = 'All' | InsightItem['category'];

const CATEGORIES: CategoryFilter[] = ['All', 'Strategy', 'Expertise', 'Delivery', 'Outcomes'];
const HERO_ARCH_IMAGE = '/src/assets/images/hero_enterprise_architecture_1796806828568.jpg';

function InsightCategoryIcon({ category }: { category: InsightItem['category'] }) {
  const cls = 'w-3.5 h-3.5 text-[#0052CC] shrink-0';
  switch (category) {
    case 'Strategy':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'Expertise':
      return <Users className={cls} aria-hidden="true" />;
    case 'Delivery':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'Outcomes':
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

export function InsightsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInsight, setSelectedInsight] = useState<InsightItem | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!selectedInsight) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedInsight(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedInsight]);

  const filteredInsights = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INSIGHT_CARDS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const leadInsight = filteredInsights[0];
  const secondaryInsights = filteredInsights.slice(1);

  return (
    <section
      id="insights"
      className="scroll-mt-16 py-16 md:py-24 bg-[#F6F8FA] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-[#0F766E] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
              {INSIGHTS_HEADER.eyebrow}
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight mb-3">
              {INSIGHTS_HEADER.headline}
            </h2>
            <p className="text-[#475569] text-base leading-relaxed">
              {INSIGHTS_HEADER.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div
              role="group"
              aria-label="Filter insights by category"
              className="flex flex-wrap items-center gap-1 p-1 bg-white rounded-lg border border-slate-200"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[34px] cursor-pointer ${
                      isActive
                        ? 'bg-[#0052CC] text-white'
                        : 'text-[#475569] hover:text-[#0B0F14]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[210px]">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search insights..."
                aria-label="Search insights"
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg text-[#0B0F14] placeholder:text-slate-400 focus:border-[#0052CC] focus:outline-none min-h-[42px]"
              />
            </div>
          </div>
        </div>

        {filteredInsights.length === 0 ? (
          <div className="border border-slate-200 rounded-xl p-10 text-center bg-white">
            <p className="font-heading font-semibold text-base text-[#0B0F14] mb-1">
              No matching insights found
            </p>
            <p className="text-sm text-[#475569] mb-4">
              Try clearing your keyword search or selecting another perspective category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0052CC] rounded-lg hover:bg-[#0041A3] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : filteredInsights.length === 1 && leadInsight ? (
          <RevealBlock>
            <article
              onClick={() => setSelectedInsight(leadInsight)}
              className="group cursor-pointer rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-[#0052CC]/50 transition-colors grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto lg:min-h-[280px] overflow-hidden bg-[#0B0F14]">
                {!imgError ? (
                  <img
                    src={HERO_ARCH_IMAGE}
                    alt="Architectural perspective representing enterprise transformation strategy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0B0F14] to-[#0052CC]" />
                )}
              </div>

              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#475569] mb-3">
                    <InsightCategoryIcon category={leadInsight.category} />
                    <span className="font-semibold text-[#0052CC]">
                      {leadInsight.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadInsight.readTime}</span>
                  </div>
                  <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#0B0F14] leading-snug mb-3 group-hover:text-[#0052CC] transition-colors">
                    {leadInsight.title}
                  </h3>
                  <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-4">
                    {leadInsight.excerpt}
                  </p>
                  <p className="text-[#475569] text-sm leading-relaxed mb-6">
                    {leadInsight.editorialOverview[0]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedInsight(leadInsight);
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052CC] group-hover:text-[#0041A3] transition-colors cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="text-xs font-medium text-[#475569] hover:text-[#0B0F14] underline cursor-pointer"
                  >
                    Show all perspectives
                  </button>
                </div>
              </div>
            </article>
          </RevealBlock>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {leadInsight && (
              <RevealBlock className="lg:col-span-6">
                <article
                  onClick={() => setSelectedInsight(leadInsight)}
                  className="group cursor-pointer rounded-xl border border-slate-200 overflow-hidden bg-white hover:border-[#0052CC]/50 transition-colors"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#0B0F14]">
                    {!imgError ? (
                      <img
                        src={HERO_ARCH_IMAGE}
                        alt="Architectural perspective representing enterprise transformation strategy"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0B0F14] to-[#0052CC]" />
                    )}
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#475569] mb-3">
                      <InsightCategoryIcon category={leadInsight.category} />
                      <span className="font-semibold text-[#0052CC]">
                        {leadInsight.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadInsight.readTime}</span>
                    </div>
                    <h3 className="font-heading font-bold text-2xl text-[#0B0F14] leading-snug mb-3 group-hover:text-[#0052CC] transition-colors">
                      {leadInsight.title}
                    </h3>
                    <p className="text-[#475569] text-sm sm:text-base leading-relaxed mb-6">
                      {leadInsight.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedInsight(leadInsight);
                      }}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0052CC] group-hover:text-[#0041A3] transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </RevealBlock>
            )}

            <div className="lg:col-span-6 bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 overflow-hidden">
              {secondaryInsights.map((insight, index) => (
                <RevealBlock key={insight.id} delay={0.05 * index}>
                  <article className="p-6 sm:p-7 group hover:bg-[#F6F8FA]/60 transition-colors">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-[#475569]">
                        <InsightCategoryIcon category={insight.category} />
                        <span className="font-semibold text-[#0052CC]">{insight.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{insight.readTime}</span>
                      </div>
                      <span className="font-mono text-xs text-[#475569] tabular-nums">
                        0{index + 2}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0B0F14] leading-snug mb-2 group-hover:text-[#0052CC] transition-colors">
                      {insight.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-3.5">
                      {insight.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => setSelectedInsight(insight)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0052CC] hover:text-[#0041A3] transition-colors cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Insight Editorial Reader Modal */}
      {selectedInsight && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F14]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setSelectedInsight(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#475569] mb-2">
                  <InsightCategoryIcon category={selectedInsight.category} />
                  <span className="font-semibold text-[#0052CC]">
                    {selectedInsight.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selectedInsight.readTime}</span>
                </div>
                <h3
                  id="insight-modal-title"
                  className="font-heading font-bold text-xl sm:text-2xl text-[#0B0F14] leading-snug"
                >
                  {selectedInsight.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedInsight(null)}
                aria-label="Close insight preview"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F6F8FA] hover:text-[#0B0F14] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
              <p className="font-medium text-[#0B0F14]">{selectedInsight.excerpt}</p>
              {selectedInsight.editorialOverview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="bg-[#F6F8FA] border border-slate-200 rounded-lg p-4 text-xs text-[#475569] leading-relaxed">
              <strong className="text-[#0B0F14]">Prototype Note:</strong> On the original
              VigorousONE site, the insight cards display titles, excerpts, categories, and
              reading times without dedicated external article URLs. This preview summarizes
              the perspective using VigorousONE&apos;s verified positioning without fabricating
              external research.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
