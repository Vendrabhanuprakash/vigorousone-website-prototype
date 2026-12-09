import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, X } from 'lucide-react';
import { SECTORS, SERVICE_CARDS } from '../data/vigorousOneContent';

interface ChallengeWizardModalProps {
  open: boolean;
  initialRequirement?: string;
  onClose: () => void;
}

interface FormData {
  sector: string;
  challengeDescription: string;
  desiredOutcome: string;
  requirements: string[];
  additionalContext: string;
  name: string;
  organization: string;
  email: string;
}

const STEP_LABELS = ['Challenge', 'Outcome & Scope', 'Contact', 'Preview'];

export function ChallengeWizardModal({
  open,
  initialRequirement,
  onClose,
}: ChallengeWizardModalProps) {
  const [step, setStep] = useState(0);
  const [submittedDemo, setSubmittedDemo] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<FormData>({
    sector: '',
    challengeDescription: '',
    desiredOutcome: '',
    requirements: initialRequirement ? [initialRequirement] : [],
    additionalContext: '',
    name: '',
    organization: '',
    email: '',
  });

  useEffect(() => {
    if (open && initialRequirement) {
      setForm((prev) => ({
        ...prev,
        requirements: prev.requirements.includes(initialRequirement)
          ? prev.requirements
          : [initialRequirement, ...prev.requirements],
      }));
    }
  }, [open, initialRequirement]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  const resetAndClose = () => {
    setStep(0);
    setSubmittedDemo(false);
    setErrors({});
    setForm({
      sector: '',
      challengeDescription: '',
      desiredOutcome: '',
      requirements: [],
      additionalContext: '',
      name: '',
      organization: '',
      email: '',
    });
    onClose();
  };

  const handleClose = () => {
    resetAndClose();
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 0) {
      if (!form.sector) nextErrors.sector = 'Please select an industry sector.';
      if (form.challengeDescription.trim().length < 10) {
        nextErrors.challengeDescription =
          'Please describe your business challenge (at least 10 characters).';
      }
    } else if (targetStep === 1) {
      if (form.desiredOutcome.trim().length < 8) {
        nextErrors.desiredOutcome =
          'Please specify your desired business outcome (at least 8 characters).';
      }
      if (form.requirements.length === 0) {
        nextErrors.requirements = 'Please select at least one relevant requirement area.';
      }
    } else if (targetStep === 2) {
      if (!form.name.trim()) nextErrors.name = 'Name is required.';
      if (!form.organization.trim()) nextErrors.organization = 'Organization is required.';
      if (!form.email.trim()) {
        nextErrors.email = 'Email is required.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
    }
  };

  const toggleRequirement = (title: string) => {
    setForm((prev) => ({
      ...prev,
      requirements: prev.requirements.includes(title)
        ? prev.requirements.filter((r) => r !== title)
        : [...prev.requirements, title],
    }));
  };

  const handleConfirmDemoPreview = () => {
    setSubmittedDemo(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F14]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-wizard-title"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2
              id="challenge-wizard-title"
              className="font-heading font-bold text-xl text-[#0B0F14]"
            >
              Submit a Challenge or Outcome
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              Structured multi-step intake experience for framing complex business challenges.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close challenge submission wizard"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F6F8FA] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Explicit Demonstration Disclosure */}
        <div className="mx-6 mt-5 px-4 py-3 rounded-lg bg-[#F6F8FA] border border-slate-200 flex items-start gap-2.5 text-xs text-[#0B0F14]">
          <Info className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Interactive Demonstration Only:</strong> This multi-step workflow previews a
            proposed challenge submission UX. Entries remain strictly in memory during your
            browser session and are never transmitted to VigorousONE or stored persistently.
          </p>
        </div>

        {/* Progress Indicator */}
        {!submittedDemo && (
          <div className="px-6 pt-5">
            <div className="grid grid-cols-4 gap-2">
              {STEP_LABELS.map((label, idx) => {
                const isActive = idx === step;
                const isDone = idx < step;
                return (
                  <div key={label} className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        isActive
                          ? 'bg-[#0052CC]'
                          : isDone
                          ? 'bg-[#0F766E]'
                          : 'bg-slate-200'
                      }`}
                    />
                    <span
                      className={`text-[11px] font-medium truncate ${
                        isActive
                          ? 'text-[#0B0F14] font-semibold'
                          : isDone
                          ? 'text-[#0F766E]'
                          : 'text-[#475569]'
                      }`}
                    >
                      0{idx + 1}. {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="p-6">
          {submittedDemo ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-xl text-[#0B0F14]">
                Demonstration Preview Completed
              </h3>
              <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                Thank you for testing the proposed multi-step challenge brief flow. Because this
                is an independent demonstration prototype, nothing was transmitted or saved. To
                reach VigorousONE directly, email{' '}
                <a
                  href="mailto:connect@vigorousone.com"
                  className="font-semibold text-[#0052CC] underline"
                >
                  connect@vigorousone.com
                </a>
                .
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 text-sm font-semibold bg-[#0B0F14] text-white rounded-lg hover:bg-[#151B23] transition-colors cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <>
              {step === 0 && (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="challenge-sector"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Industry Sector *
                    </label>
                    <select
                      id="challenge-sector"
                      value={form.sector}
                      onChange={(e) => setForm({ ...form, sector: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] min-h-[44px] ${
                        errors.sector ? 'border-red-600' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select your sector</option>
                      {SECTORS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.sector && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.sector}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="challenge-desc"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Business Challenge Description *
                    </label>
                    <textarea
                      id="challenge-desc"
                      rows={4}
                      value={form.challengeDescription}
                      onChange={(e) =>
                        setForm({ ...form, challengeDescription: e.target.value })
                      }
                      placeholder="Describe the organizational or transformation challenge you are navigating..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] ${
                        errors.challengeDescription ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.challengeDescription && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.challengeDescription}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="desired-outcome"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Desired Business Outcome *
                    </label>
                    <textarea
                      id="desired-outcome"
                      rows={3}
                      value={form.desiredOutcome}
                      onChange={(e) =>
                        setForm({ ...form, desiredOutcome: e.target.value })
                      }
                      placeholder="Specify the measurable outcome or operational state you want to achieve..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] ${
                        errors.desiredOutcome ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.desiredOutcome && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.desiredOutcome}
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#0B0F14] mb-2">
                      Relevant Capability Requirements *
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {SERVICE_CARDS.map((service) => {
                        const checked = form.requirements.includes(service.title);
                        return (
                          <label
                            key={service.id}
                            className={`flex items-center gap-3 p-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[#E6F0FF] border-[#0052CC] text-[#0B0F14] font-medium'
                                : 'bg-white border-slate-200 text-[#475569] hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleRequirement(service.title)}
                              className="w-4 h-4 accent-[#0052CC]"
                            />
                            <span>{service.title}</span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.requirements && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.requirements}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="additional-context"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Additional Requirements or Geography Context (Optional)
                    </label>
                    <input
                      id="additional-context"
                      type="text"
                      value={form.additionalContext}
                      onChange={(e) =>
                        setForm({ ...form, additionalContext: e.target.value })
                      }
                      placeholder="e.g., Multi-region rollout, regulatory oversight, target timeline"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-[#0B0F14] min-h-[42px]"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name (demo input)"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] min-h-[44px] ${
                        errors.name ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-org"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Organization *
                    </label>
                    <input
                      id="demo-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) => setForm({ ...form, organization: e.target.value })}
                      placeholder="Your organization (demo input)"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] min-h-[44px] ${
                        errors.organization ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.organization && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.organization}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block text-sm font-semibold text-[#0B0F14] mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="demo-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@organization.com (demo input)"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#0B0F14] min-h-[44px] ${
                        errors.email ? 'border-red-600' : 'border-slate-300'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="text-xs text-red-700 mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-sm text-[#475569]">
                    Review your structured challenge brief before completing the local
                    demonstration preview:
                  </p>
                  <dl className="border border-slate-200 rounded-xl divide-y divide-slate-200 text-sm bg-[#F6F8FA]">
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#0B0F14]">Sector</dt>
                      <dd className="col-span-2 text-[#475569]">{form.sector}</dd>
                    </div>
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#0B0F14]">Challenge</dt>
                      <dd className="col-span-2 text-[#475569]">
                        {form.challengeDescription}
                      </dd>
                    </div>
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#0B0F14]">Desired Outcome</dt>
                      <dd className="col-span-2 text-[#475569]">{form.desiredOutcome}</dd>
                    </div>
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#0B0F14]">Requirements</dt>
                      <dd className="col-span-2 text-[#475569]">
                        {form.requirements.join(', ')}
                        {form.additionalContext ? ` — ${form.additionalContext}` : ''}
                      </dd>
                    </div>
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <dt className="font-semibold text-[#0B0F14]">Contact</dt>
                      <dd className="col-span-2 text-[#475569]">
                        {form.name} · {form.organization} ({form.email})
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {/* Footer Navigation Buttons */}
              <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between gap-3">
                {step > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setErrors({});
                      setStep((s) => Math.max(0, s - 1));
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#0B0F14] border border-slate-300 rounded-lg hover:bg-[#F6F8FA] transition-colors min-h-[42px] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                ) : (
                  <span className="text-xs text-[#475569]">Step 1 of 4</span>
                )}

                {step < STEP_LABELS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#0052CC] text-white rounded-lg hover:bg-[#0041A3] transition-colors min-h-[42px] cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleConfirmDemoPreview}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-[#0B0F14] text-white rounded-lg hover:bg-[#151B23] transition-colors min-h-[42px] cursor-pointer"
                  >
                    <span>Complete Demonstration Preview</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
