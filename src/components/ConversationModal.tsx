import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Info, Mail, X } from 'lucide-react';
import { BRAND_IDENTITY } from '../data/vigorousOneContent';

interface ConversationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ConversationModal({ open, onClose }: ConversationModalProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [completedDemo, setCompletedDemo] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  const handleClose = () => {
    setName('');
    setOrganization('');
    setEmail('');
    setMessage('');
    setErrors({});
    setCompletedDemo(false);
    onClose();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Name is required.';
    if (!organization.trim()) nextErrors.organization = 'Organization is required.';
    if (!email.trim()) {
      nextErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) nextErrors.message = 'Message is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setCompletedDemo(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F14]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="conversation-modal-title"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-xl border border-slate-200 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 pt-6 pb-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <h2
              id="conversation-modal-title"
              className="font-heading font-bold text-xl text-[#0B0F14]"
            >
              Start a Conversation
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] mt-1">
              Tell us about your organization and the challenges you&apos;re looking to solve.
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close conversation modal"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-[#475569] hover:bg-[#F6F8FA] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mx-6 mt-5 px-4 py-3 rounded-lg bg-[#F6F8FA] border border-slate-200 flex items-start gap-2.5 text-xs text-[#0B0F14]">
          <Info className="w-4 h-4 text-[#0052CC] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Demonstration Notice:</strong> Submitting this form validates your input
            locally without sending or storing data. For direct inquiries, email{' '}
            <a
              href={`mailto:${BRAND_IDENTITY.email}`}
              className="font-semibold text-[#0052CC] underline"
            >
              {BRAND_IDENTITY.email}
            </a>
            .
          </p>
        </div>

        <div className="p-6">
          {completedDemo ? (
            <div className="py-5 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#CCFBF1] text-[#0F766E] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[#0B0F14]">
                Demonstration Preview Ready
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                No inquiry was transmitted or saved. To contact VigorousONE directly, use the
                verified email link below.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <a
                  href={`mailto:${BRAND_IDENTITY.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0052CC] text-white rounded-lg hover:bg-[#0041A3] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email {BRAND_IDENTITY.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 text-sm font-medium text-[#0B0F14] border border-slate-300 rounded-lg hover:bg-[#F6F8FA] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="conv-name"
                  className="block text-sm font-semibold text-[#0B0F14] mb-1"
                >
                  Name *
                </label>
                <input
                  id="conv-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-lg min-h-[42px] text-[#0B0F14] ${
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
                  htmlFor="conv-org"
                  className="block text-sm font-semibold text-[#0B0F14] mb-1"
                >
                  Organization *
                </label>
                <input
                  id="conv-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Your organization"
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-lg min-h-[42px] text-[#0B0F14] ${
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
                  htmlFor="conv-email"
                  className="block text-sm font-semibold text-[#0B0F14] mb-1"
                >
                  Email *
                </label>
                <input
                  id="conv-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-lg min-h-[42px] text-[#0B0F14] ${
                    errors.email ? 'border-red-600' : 'border-slate-300'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="conv-message"
                  className="block text-sm font-semibold text-[#0B0F14] mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="conv-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your goals and how we can help..."
                  className={`w-full px-3.5 py-2.5 text-sm border rounded-lg text-[#0B0F14] ${
                    errors.message ? 'border-red-600' : 'border-slate-300'
                  }`}
                />
                {errors.message && (
                  <p role="alert" className="text-xs text-red-700 mt-1">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 text-sm font-semibold bg-[#0052CC] text-white rounded-lg hover:bg-[#0041A3] transition-colors min-h-[44px] cursor-pointer"
              >
                Preview Message (Demo)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
