import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Info, X } from 'lucide-react';
import {
  BOTTOM_CTA_CONTENT,
  BRAND_IDENTITY,
  FOOTER_CONTENT,
} from '../data/vigorousOneContent';

interface BottomCtaAndFooterProps {
  onOpenConversation: () => void;
  onOpenChallenge: () => void;
}

type LegalModalType = 'privacy' | 'terms' | null;

export function BottomCtaAndFooter({
  onOpenConversation,
  onOpenChallenge,
}: BottomCtaAndFooterProps) {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLegalModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const scrollToHref = (href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="py-16 md:py-24 bg-[#0052CC] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-5 leading-tight">
            {BOTTOM_CTA_CONTENT.headline}
          </h2>
          <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-9">
            {BOTTOM_CTA_CONTENT.description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenConversation}
              className="inline-flex items-center justify-center gap-2 bg-white text-[#0B0F14] font-semibold rounded-lg px-8 py-3.5 text-base hover:bg-[#F6F8FA] transition-colors whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer"
            >
              <span>{BOTTOM_CTA_CONTENT.primaryCta}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenChallenge}
              className="inline-flex items-center justify-center gap-2 border border-white/45 text-white font-semibold rounded-lg px-8 py-3.5 text-base hover:bg-white/10 hover:border-white transition-colors whitespace-nowrap shrink-0 min-h-[46px] cursor-pointer"
            >
              <span>{BOTTOM_CTA_CONTENT.secondaryCta}</span>
            </button>
          </div>
        </div>
      </section>

      <footer id="contact" className="scroll-mt-16 bg-[#0B0F14] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pt-14 pb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="sm:col-span-2 lg:col-span-1">
              <span className="font-heading text-xl font-bold text-white tracking-tight">
                {BRAND_IDENTITY.name}
              </span>
              <p className="text-slate-300 text-sm leading-relaxed mt-4 max-w-xs">
                {FOOTER_CONTENT.description}
              </p>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-white text-xs uppercase tracking-wider mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_CONTENT.quickLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => scrollToHref(link.href)}
                      className="text-slate-300 text-sm hover:text-[#14B8A6] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-white text-xs uppercase tracking-wider mb-4">
                Services
              </h3>
              <ul className="space-y-2.5">
                {FOOTER_CONTENT.serviceLinks.map((service) => (
                  <li key={service}>
                    <button
                      type="button"
                      onClick={() => scrollToHref('#services')}
                      className="text-slate-300 text-sm hover:text-[#14B8A6] transition-colors text-left cursor-pointer"
                    >
                      {service}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-white text-xs uppercase tracking-wider mb-4">
                Connect
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={BRAND_IDENTITY.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-300 text-sm hover:text-[#14B8A6] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND_IDENTITY.email}`}
                    className="text-slate-300 text-sm hover:text-[#14B8A6] transition-colors"
                  >
                    {BRAND_IDENTITY.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${BRAND_IDENTITY.careersEmail}`}
                    className="text-slate-300 text-sm hover:text-[#14B8A6] transition-colors"
                  >
                    {BRAND_IDENTITY.careersEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 py-6 flex flex-col gap-4">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <p className="text-slate-400 text-xs">{BRAND_IDENTITY.copyrightText}</p>
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="text-slate-400 text-xs hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="text-slate-400 text-xs hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#151B23] rounded-lg px-4 py-3 border border-white/10 leading-relaxed">
              <Info className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Independent, unofficial UI/UX demonstration prototype built for VigorousONE. Not
                affiliated with or authorized by VigorousONE. Preserves all verified source
                content while documenting original placeholder gaps (unpublished legal docs on{' '}
                <code>#</code>, <code>Jobs (0)</code>, and static insight previews). Forms operate
                locally in your browser without transmitting or storing customer data.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F14]/75 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-lg w-full p-6 shadow-xl text-[#0B0F14]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 id="legal-modal-title" className="font-heading font-bold text-lg">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F6F8FA] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#475569] leading-relaxed mb-4">
              On the original live VigorousONE website, the{' '}
              <strong className="text-[#0B0F14]">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </strong>{' '}
              footer link currently points to a placeholder anchor (<code>#</code>) without a
              published legal document.
            </p>
            <p className="text-sm text-[#475569] leading-relaxed">
              This independent demonstration prototype does not collect, transmit, or store any
              personal or organizational data. For official legal inquiries, contact{' '}
              <a
                href={`mailto:${BRAND_IDENTITY.email}`}
                className="text-[#0052CC] font-semibold underline"
              >
                {BRAND_IDENTITY.email}
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </>
  );
}
