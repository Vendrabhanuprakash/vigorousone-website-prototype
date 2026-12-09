import { useState } from 'react';
import { ArrowRight, Building2, Compass, Cpu, Handshake, ShieldCheck } from 'lucide-react';
import { APPROACH_CONTENT, ECOSYSTEM_NODES } from '../data/vigorousOneContent';

interface EcosystemSectionProps {
  onOpenChallenge: () => void;
}

function getRoleIcon(id: string, isActive: boolean) {
  const cls = `w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[#0052CC]'}`;
  switch (id) {
    case 'enterprise-clients':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'industry-leaders-experts':
      return <Compass className={cls} aria-hidden="true" />;
    case 'solution-partners':
      return <Handshake className={cls} aria-hidden="true" />;
    case 'startups-innovators':
      return <Cpu className={cls} aria-hidden="true" />;
    default:
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function EcosystemSection({ onOpenChallenge }: EcosystemSectionProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>(ECOSYSTEM_NODES[0].id);

  const activeNode =
    ECOSYSTEM_NODES.find((node) => node.id === activeNodeId) || ECOSYSTEM_NODES[0];

  return (
    <section className="py-16 md:py-24 bg-white text-[#0B0F14] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="text-[#0052CC] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
                Collaboration Ecosystem
              </p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight mb-5">
                {APPROACH_CONTENT.submitCard.title}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#475569] leading-relaxed mb-7">
                {APPROACH_CONTENT.submitCard.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <button
                type="button"
                onClick={onOpenChallenge}
                className="inline-flex items-center gap-2.5 bg-[#0052CC] text-white font-semibold text-sm px-6 py-3.5 rounded-lg hover:bg-[#0041A3] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
              >
                <span>{APPROACH_CONTENT.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h3 className="font-heading font-bold text-xl text-[#0B0F14] mb-2">
                {APPROACH_CONTENT.collaborateCard.title}
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {APPROACH_CONTENT.collaborateCard.description}
              </p>
            </div>
          </div>

          {/* Right Clean Stakeholder Matrix Workbench */}
          <div className="lg:col-span-7 flex">
            <div className="w-full rounded-xl border border-slate-200 bg-[#F6F8FA] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
                    Partner &amp; Stakeholder Matrix
                  </p>
                  <h3 className="font-heading font-semibold text-lg text-[#0B0F14] mt-0.5">
                    How five participant roles align under VigorousONE
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#475569] tabular-nums">
                  05 Participant Roles
                </span>
              </div>

              {/* Clean Interactive 5-Row Architectural Selector */}
              <div className="space-y-2">
                {ECOSYSTEM_NODES.map((node, index) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      aria-pressed={isActive}
                      className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors flex items-center justify-between gap-4 min-h-[48px] cursor-pointer ${
                        isActive
                          ? 'bg-[#0B0F14] text-white border-[#0B0F14]'
                          : 'bg-white text-[#0B0F14] border-slate-200 hover:border-[#0052CC]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums shrink-0 ${
                            isActive ? 'text-[#14B8A6]' : 'text-[#0052CC]'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <div
                          className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 ${
                            isActive ? 'bg-[#0052CC]' : 'bg-[#E6F0FF]'
                          }`}
                        >
                          {getRoleIcon(node.id, isActive)}
                        </div>
                        <span className="font-heading font-semibold text-sm sm:text-base truncate">
                          {node.label}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-mono shrink-0 ${
                          isActive ? 'text-white/80' : 'text-[#475569]'
                        }`}
                      >
                        {isActive ? 'Inspecting' : 'Select'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Stakeholder Interaction Specification */}
              <div className="bg-white border border-slate-200 rounded-lg p-5 grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0052CC] mb-1.5">
                    {activeNode.label}
                  </p>
                  <p className="text-[#0B0F14] leading-relaxed">{activeNode.roleSummary}</p>
                </div>
                <div className="sm:border-l sm:border-slate-200 sm:pl-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-1.5">
                    Ecosystem Interaction
                  </p>
                  <p className="text-[#475569] leading-relaxed">{activeNode.interactionModel}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
