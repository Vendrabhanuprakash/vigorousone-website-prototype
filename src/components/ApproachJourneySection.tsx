import { useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check, Handshake, Layers, Target } from 'lucide-react';
import {
  APPROACH_CONTENT,
  HOW_WE_SOLVE_CONTENT,
  WORKFLOW_STEPS,
  type SolvePillar,
} from '../data/vigorousOneContent';
import { RevealBlock } from './MotionPrimitives';

interface ApproachJourneySectionProps {
  onOpenChallenge: () => void;
}

function SolveIcon({ name }: { name: SolvePillar['iconName'] }) {
  const cls = 'w-4 h-4 text-[#0052CC]';
  switch (name) {
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={cls} aria-hidden="true" />;
  }
}

export function ApproachJourneySection({ onOpenChallenge }: ApproachJourneySectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const handleStepKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveStepIndex((idx + 1) % WORKFLOW_STEPS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveStepIndex((idx - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveStepIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActiveStepIndex(WORKFLOW_STEPS.length - 1);
    }
  };

  const activeStep = WORKFLOW_STEPS[activeStepIndex];

  return (
    <>
      {/* Carbon Ink Architectural Break: Interactive 5-Stage Delivery Stepper */}
      <section
        id="approach"
        className="scroll-mt-16 py-16 md:py-24 bg-[#0B0F14] text-white border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-white/12">
            <div className="max-w-2xl">
              <p className="text-[#14B8A6] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
                {APPROACH_CONTENT.eyebrow}
              </p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight mb-4">
                {APPROACH_CONTENT.headline}
              </h2>
              <p className="text-slate-300 text-base md:text-lg leading-relaxed">
                {APPROACH_CONTENT.description}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="font-mono text-xs font-semibold text-[#14B8A6] tabular-nums">
                Stage 0{activeStep.stepNumber} / 0{WORKFLOW_STEPS.length}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-white/12 bg-[#151B23] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
              <h3 className="font-heading font-semibold text-lg md:text-xl text-white">
                {APPROACH_CONTENT.journeyTitle}
              </h3>
              <span className="text-xs text-slate-400">
                Select any stage or use arrow keys to inspect deliverables
              </span>
            </div>

            {/* Horizontal 5-Column Progress Stepper (Desktop) / Vertical Stack (Mobile) */}
            <div
              role="tablist"
              aria-label="Consulting-led delivery stages"
              className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-7"
            >
              {WORKFLOW_STEPS.map((step, index) => {
                const isActive = index === activeStepIndex;
                const isCompleted = index < activeStepIndex;
                return (
                  <button
                    key={step.label}
                    id={`journey-tab-${step.stepNumber}`}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    aria-controls={`journey-panel-${step.stepNumber}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveStepIndex(index)}
                    onKeyDown={(e) => handleStepKeyDown(e, index)}
                    className={`text-left p-4 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                      isActive
                        ? 'bg-[#0052CC] border-[#0052CC] text-white'
                        : 'bg-[#0B0F14]/70 border-white/10 text-slate-300 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isActive
                            ? 'text-white'
                            : isCompleted
                            ? 'text-[#14B8A6]'
                            : 'text-slate-400'
                        }`}
                      >
                        0{step.stepNumber}
                      </span>
                      {isCompleted && (
                        <Check className="w-3.5 h-3.5 text-[#14B8A6]" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <div className="font-heading font-bold text-base text-white mb-1">
                        {step.label}
                      </div>
                      <p
                        className={`text-xs leading-snug ${
                          isActive ? 'text-white/90' : 'text-slate-400'
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Stage Blueprint Dossier */}
            <div
              id={`journey-panel-${activeStep.stepNumber}`}
              role="tabpanel"
              aria-labelledby={`journey-tab-${activeStep.stepNumber}`}
              className="rounded-lg border border-white/10 bg-[#0B0F14] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14B8A6] mb-2">
                  Stage 0{activeStep.stepNumber} · {activeStep.label}
                </p>
                <p className="text-base sm:text-lg text-white leading-relaxed">
                  {activeStep.consultingFocus}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
                <button
                  type="button"
                  onClick={onOpenChallenge}
                  className="inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#0041A3] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                >
                  <span>{APPROACH_CONTENT.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Solve: Clean Alabaster Architectural Triptych */}
      <section className="py-16 md:py-24 bg-[#F6F8FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 pb-8 border-b border-slate-200">
            <div className="lg:col-span-7">
              <p className="text-[#0F766E] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
                {HOW_WE_SOLVE_CONTENT.eyebrow}
              </p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight">
                {HOW_WE_SOLVE_CONTENT.headline}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[#475569] text-base leading-relaxed">
                {HOW_WE_SOLVE_CONTENT.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 bg-white border border-slate-200 rounded-xl divide-y md:divide-y-0 md:divide-x divide-slate-200 overflow-hidden">
            {HOW_WE_SOLVE_CONTENT.pillars.map((pillar, index) => (
              <RevealBlock key={pillar.title} delay={0.05 * index}>
                <div className="p-6 sm:p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-2xl font-bold text-[#0052CC] tabular-nums">
                        {pillar.number}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-[#E6F0FF] flex items-center justify-center">
                        <SolveIcon name={pillar.iconName} />
                      </div>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-[#0B0F14] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
