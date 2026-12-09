import { useState } from 'react';
import { ArrowRight, Check, Layers, Split } from 'lucide-react';
import { COMPANY_STATS, HERO_CONTENT } from '../data/vigorousOneContent';
import { CountUpMetric } from './MotionPrimitives';

interface HeroSectionProps {
  onOpenConversation: () => void;
  onOpenChallenge: () => void;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero_enterprise_architecture_1796806828568.jpg';

type ArchitectureMode = 'unified' | 'fragmented';

export function HeroSection({ onOpenConversation, onOpenChallenge }: HeroSectionProps) {
  const [archMode, setArchMode] = useState<ArchitectureMode>('unified');
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="pt-16 bg-white bg-architectural-grid text-[#0B0F14] border-b border-slate-200"
    >
      {/* Main Architectural Split Viewport */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Executive Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-[#0052CC] text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase mb-4">
                {HERO_CONTENT.eyebrow}
              </p>

              <h1
                className="font-heading font-bold text-[#0B0F14] leading-[1.08] tracking-tight mb-5"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.4rem)' }}
              >
                {HERO_CONTENT.headline}
              </h1>

              <p className="text-[#475569] text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                {HERO_CONTENT.description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
                <button
                  type="button"
                  onClick={onOpenConversation}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0052CC] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-lg hover:bg-[#0041A3] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onOpenChallenge}
                  className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white text-[#0B0F14] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-lg hover:border-[#0B0F14] hover:bg-[#F6F8FA] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Clean Typographic Metadata Strip (Zero Pills) */}
            <div
              aria-label="Core positioning highlights"
              className="pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-medium text-[#475569]"
            >
              {HERO_CONTENT.microTags.map((tag, index) => (
                <span key={tag} className="inline-flex items-center gap-2.5">
                  <span className="text-[#0B0F14]">{tag}</span>
                  {index < HERO_CONTENT.microTags.length - 1 && (
                    <span aria-hidden="true" className="text-[#0052CC] font-bold">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Right Interactive Engagement Architecture Comparator + Documentary Stage */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-xl border border-slate-200 bg-[#F6F8FA] p-5 sm:p-6 flex flex-col justify-between">
              {/* Interactive Toggle Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    Engagement Architecture
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    Compare how VigorousONE removes multi-team friction
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Compare operating model"
                  className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-slate-200 self-start sm:self-auto"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={archMode === 'unified'}
                    onClick={() => setArchMode('unified')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      archMode === 'unified'
                        ? 'bg-[#0052CC] text-white'
                        : 'text-[#475569] hover:text-[#0B0F14]'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>VigorousONE Model</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={archMode === 'fragmented'}
                    onClick={() => setArchMode('fragmented')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      archMode === 'fragmented'
                        ? 'bg-[#0B0F14] text-white'
                        : 'text-[#475569] hover:text-[#0B0F14]'
                    }`}
                  >
                    <Split className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Multi-Vendor Path</span>
                  </button>
                </div>
              </div>

              {/* Dynamic Interactive Stage Body */}
              {archMode === 'unified' ? (
                <div className="mt-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-[#0B0F14] aspect-[16/9]">
                    {!imgError ? (
                      <img
                        src={HERO_IMAGE_SRC}
                        alt="Architectural structure representing unified enterprise transformation"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover opacity-85"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0B0F14] to-[#0052CC]/60" />
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/90 via-[#0B0F14]/35 to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-wider text-[#14B8A6] mb-1">
                          One-Stop Solution Provider
                        </p>
                        <p className="font-heading font-bold text-base sm:text-lg leading-snug">
                          Curated Experts, Proven Solutions &amp; Consulting-Led Delivery
                        </p>
                      </div>
                      <span className="font-mono text-xs font-semibold text-white/90 whitespace-nowrap shrink-0">
                        1 Partner
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    {[
                      {
                        label: 'Strategy & Architecture',
                        detail: 'Led by Industry Leaders',
                      },
                      {
                        label: 'Curation & Execution',
                        detail: 'Proven use cases applied directly',
                      },
                      {
                        label: 'Single Accountability',
                        detail: 'Zero multi-vendor handoff gaps',
                      },
                      {
                        label: 'Commercial Discipline',
                        detail: 'Outcome-oriented, reasonable cost',
                      },
                    ].map((cell) => (
                      <div
                        key={cell.label}
                        className="bg-white border border-slate-200 rounded-lg p-3"
                      >
                        <div className="flex items-center gap-1.5 font-semibold text-[#0B0F14] mb-0.5">
                          <Check className="w-3.5 h-3.5 text-[#0F766E] shrink-0" aria-hidden="true" />
                          <span>{cell.label}</span>
                        </div>
                        <p className="text-[#475569]">{cell.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-5 flex-1 flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-5">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                      What VigorousONE Eliminates
                    </p>
                    <h3 className="font-heading font-bold text-lg text-[#0B0F14] mb-3">
                      Evaluating Multiple Disconnected Solutions &amp; Teams
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-4">
                      Clients traditionally navigate separate evaluations, overlapping proposals,
                      and fragmented accountability across independent teams:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs mb-4">
                    {[
                      { team: 'Separate Strategy Consultants', issue: 'Slide decks detached from build' },
                      { team: 'Competing Software Vendors', issue: 'Lengthy evaluation cycles' },
                      { team: 'System Integration Teams', issue: 'Coordination overhead & scope drift' },
                      { team: 'Independent Audits & GRC', issue: 'Late alignment on controls' },
                    ].map((row, idx) => (
                      <div
                        key={row.team}
                        className="border border-slate-200 rounded-lg p-3 bg-[#F6F8FA]"
                      >
                        <div className="font-mono text-[11px] text-[#475569] mb-0.5">
                          Silo 0{idx + 1}
                        </div>
                        <div className="font-semibold text-[#0B0F14]">{row.team}</div>
                        <div className="text-[#475569] mt-0.5">{row.issue}</div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                    <span className="text-xs text-[#475569]">
                      Switch back to inspect the unified alternative
                    </span>
                    <button
                      type="button"
                      onClick={() => setArchMode('unified')}
                      className="text-xs font-semibold text-[#0052CC] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      View VigorousONE Model →
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Anchored 4-Column Carbon Ink KPI Strip */}
      <div className="bg-[#0B0F14] text-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
          {COMPANY_STATS.map((stat, idx) => (
            <div key={stat.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col">
              <div className="flex items-baseline justify-between gap-2">
                <CountUpMetric
                  target={stat.numericTarget}
                  suffix={stat.suffix}
                  finalDisplay={stat.value}
                  className="font-mono font-semibold text-2xl sm:text-3xl text-[#14B8A6]"
                />
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  0{idx + 1}
                </span>
              </div>
              <span className="text-xs sm:text-sm text-slate-200 mt-1 font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
