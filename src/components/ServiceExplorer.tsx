import { useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Globe,
  Lightbulb,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  SERVICE_CARDS,
  SERVICES_HEADER,
  type ServiceItem,
} from '../data/vigorousOneContent';
import { ServiceVisual } from './ServiceVisuals';

interface ServiceExplorerProps {
  onSelectServiceForChallenge: (serviceTitle: string) => void;
}

function ServiceIcon({
  name,
  active = false,
}: {
  name: ServiceItem['iconName'];
  active?: boolean;
}) {
  const cls = `w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-[#0052CC]'}`;
  switch (name) {
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'scale':
      return <Scale className={cls} aria-hidden="true" />;
  }
}

export function ServiceExplorer({ onSelectServiceForChallenge }: ServiceExplorerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const activeService = SERVICE_CARDS[Math.max(0, selectedIndex)] || SERVICE_CARDS[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((index + 1) % SERVICE_CARDS.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((index - 1 + SERVICE_CARDS.length) % SERVICE_CARDS.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSelectedIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSelectedIndex(SERVICE_CARDS.length - 1);
    }
  };

  return (
    <section
      id="services"
      className="scroll-mt-16 py-16 md:py-24 bg-white text-[#0B0F14] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 pb-8 border-b border-slate-200">
          <div className="lg:col-span-7">
            <p className="text-[#0052CC] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
              {SERVICES_HEADER.eyebrow}
            </p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight">
              {SERVICES_HEADER.headline}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#475569] text-base leading-relaxed">
              {SERVICES_HEADER.description}
            </p>
          </div>
        </div>

        {/* Desktop Asymmetric Bento Selector Matrix + Architectural Specification Workbench */}
        <div className="hidden lg:block space-y-6">
          <div
            role="tablist"
            aria-label="VigorousONE Services"
            className="grid grid-cols-6 gap-3"
          >
            {SERVICE_CARDS.map((service, index) => {
              const isSelected = index === selectedIndex;
              const colSpanClass = index < 2 ? 'col-span-3' : 'col-span-2';
              return (
                <button
                  key={service.id}
                  id={`service-tab-${service.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`service-panel-${service.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedIndex(index)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`${colSpanClass} text-left p-5 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-4 min-h-[124px] ${
                    isSelected
                      ? 'bg-[#0B0F14] text-white border-[#0B0F14]'
                      : 'bg-[#F6F8FA] text-[#0B0F14] border-slate-200 hover:border-[#0052CC]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#14B8A6]' : 'text-[#0052CC]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isSelected ? 'bg-[#0052CC]' : 'bg-white border border-slate-200'
                      }`}
                    >
                      <ServiceIcon name={service.iconName} active={isSelected} />
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <span className="font-heading font-bold text-base leading-snug">
                      {service.title}
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-[#14B8A6] translate-x-0.5' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Specification Workbench for Selected Capability */}
          <div
            id={`service-panel-${activeService.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeService.id}`}
            className="rounded-xl border border-slate-200 bg-[#F6F8FA] p-6 sm:p-8 grid grid-cols-12 gap-8 items-center"
          >
            {/* Left Blueprint Schematic */}
            <div className="col-span-5 bg-white rounded-lg border border-slate-200 p-5 flex flex-col justify-between min-h-[270px]">
              <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] uppercase tracking-wider mb-2">
                <span>Blueprint {activeService.number}</span>
                <span>05 Capabilities</span>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <ServiceVisual serviceId={activeService.id} />
              </div>
            </div>

            {/* Right Consulting-Led Specification */}
            <div className="col-span-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#0F766E] uppercase tracking-wider mb-2">
                  <span>Service {activeService.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>Consulting-Led Delivery</span>
                </div>
                <h3 className="font-heading font-bold text-2xl text-[#0B0F14] mb-3">
                  {activeService.title}
                </h3>
                <p className="text-[#475569] text-base leading-relaxed mb-4">
                  {activeService.description}
                </p>
                <p className="text-sm text-[#0B0F14] bg-white border border-slate-200 rounded-lg p-4 leading-relaxed mb-4">
                  {activeService.engagementContext}
                </p>

                <ul className="space-y-2">
                  {activeService.approachFocus.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-[#0B0F14] flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs font-bold text-[#0052CC] mt-0.5"
                      >
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <span className="text-xs text-[#475569]">
                  Led by Industry Leaders · Reasonable Commercials
                </span>
                <button
                  type="button"
                  onClick={() => onSelectServiceForChallenge(activeService.title)}
                  className="inline-flex items-center gap-2 bg-[#0052CC] text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-[#0041A3] transition-colors whitespace-nowrap shrink-0 min-h-[42px] cursor-pointer"
                >
                  <span>Discuss This Capability</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Accordion Experience */}
        <div className="lg:hidden space-y-3">
          {SERVICE_CARDS.map((service, index) => {
            const isOpen = selectedIndex === index;
            return (
              <div
                key={service.id}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setSelectedIndex(isOpen ? -1 : index)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors min-h-[48px] cursor-pointer bg-[#F6F8FA]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold text-[#0052CC] tabular-nums shrink-0">
                      {service.number}
                    </span>
                    <ServiceIcon name={service.iconName} />
                    <span className="font-heading font-semibold text-base text-[#0B0F14]">
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#0B0F14] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-4 space-y-4 border-t border-slate-200">
                    <div className="rounded-lg bg-[#F6F8FA] border border-slate-200 p-3 flex items-center justify-center h-44">
                      <ServiceVisual serviceId={service.id} />
                    </div>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {service.description}
                    </p>
                    <p className="text-xs text-[#0B0F14] leading-relaxed bg-[#F6F8FA] border border-slate-200 p-3.5 rounded-lg">
                      {service.engagementContext}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectServiceForChallenge(service.title)}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#0052CC] text-white font-semibold text-sm px-5 py-3 rounded-lg hover:bg-[#0041A3] transition-colors min-h-[44px] cursor-pointer"
                    >
                      <span>Discuss This Capability</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
