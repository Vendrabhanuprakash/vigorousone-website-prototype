import { useState } from 'react';
import { Compass, Puzzle, TrendingUp, Users } from 'lucide-react';
import { ABOUT_CARDS, ABOUT_CONTENT, type CapabilityItem } from '../data/vigorousOneContent';
import { RevealBlock } from './MotionPrimitives';

const ABOUT_IMAGE_SRC = '/src/assets/images/editorial_collaboration_session_1796806828773.jpg';

function CapabilityIcon({ name }: { name: CapabilityItem['iconName'] }) {
  const cls = 'w-4 h-4 text-[#0052CC]';
  switch (name) {
    case 'puzzle':
      return <Puzzle className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'trending-up':
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-16 py-16 md:py-24 bg-[#F6F8FA] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Narrative + Documentary Photograph + Elimination Ledger */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <p className="text-[#0F766E] uppercase tracking-[0.14em] text-xs font-semibold mb-3">
                {ABOUT_CONTENT.eyebrow}
              </p>

              <h2 className="font-heading font-bold text-3xl md:text-4xl text-[#0B0F14] leading-tight mb-4">
                {ABOUT_CONTENT.headline}
              </h2>

              <p className="text-[#475569] text-base leading-relaxed">
                {ABOUT_CONTENT.description}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#0B0F14] aspect-[16/10]">
              {!imgError ? (
                <img
                  src={ABOUT_IMAGE_SRC}
                  alt="Senior enterprise strategists and industry leaders collaborating around architectural blueprints"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B0F14] to-[#0052CC]">
                  <Users className="w-8 h-8 text-white mb-2" aria-hidden="true" />
                  <p className="font-heading text-base font-semibold text-white">
                    Curated Industry Leaders
                  </p>
                </div>
              )}
            </div>

            {/* Clean Ledger Comparison (What We Eliminate vs What You Receive) */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold uppercase tracking-wider text-[#475569] mb-1">
                  What We Eliminate
                </p>
                <p className="text-[#0B0F14] leading-relaxed">
                  Evaluating multiple disconnected solutions and coordinating separate consulting,
                  software, or SI teams.
                </p>
              </div>
              <div className="sm:border-l sm:border-slate-200 sm:pl-4">
                <p className="font-semibold uppercase tracking-wider text-[#0F766E] mb-1">
                  What You Receive
                </p>
                <p className="text-[#0B0F14] leading-relaxed">
                  Curated experts, proven use cases, and consulting-led delivery from one partner at
                  reasonable commercials.
                </p>
              </div>
            </div>
          </div>

          {/* Right White Editorial Capabilities Ledger */}
          <div className="lg:col-span-7 flex">
            <div className="w-full bg-white rounded-xl border border-slate-200 divide-y divide-slate-200 flex flex-col justify-between overflow-hidden">
              {ABOUT_CARDS.map((chapter, index) => (
                <RevealBlock key={chapter.id} delay={0.04 * index}>
                  <article className="p-6 sm:p-7 hover:bg-[#F6F8FA]/60 transition-colors">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex items-center gap-3 shrink-0 pt-0.5">
                        <span className="font-mono text-sm font-semibold text-[#0052CC] tabular-nums">
                          0{index + 1}
                        </span>
                        <div className="w-9 h-9 rounded-lg bg-[#E6F0FF] flex items-center justify-center">
                          <CapabilityIcon name={chapter.iconName} />
                        </div>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-heading font-bold text-lg sm:text-xl text-[#0B0F14] mb-1.5">
                          {chapter.title}
                        </h3>
                        <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                          {chapter.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
