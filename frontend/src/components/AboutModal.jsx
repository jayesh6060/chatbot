import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function AboutModal({ isOpen, onClose }) {
  const { t } = useSettings();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const am = t.aboutModal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="fg-about-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-900/12 bg-[#F8FAFC] p-5 shadow-2xl dark:border-slate-700/80 dark:bg-[#0F172A]"
      >
        <div className="flex items-center justify-between border-b border-slate-900/10 pb-3 dark:border-slate-700/80">
          <h2
            id="fg-about-title"
            className="text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {am.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={am.close}
            className="rounded-lg p-1 text-[#64748B] hover:bg-slate-900/5 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between">
            <Logo size="md" />
            <span className="rounded-full bg-[#E0E7FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#3730A3] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]">
              {am.version}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
            {am.description}
          </p>

          <div className="flex items-center justify-between pt-2">
            <a
              href="https://farmgrid-wine.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] hover:underline dark:text-[#A5B4FC]"
            >
              <span>{am.visitSite}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-[#4F46E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
            >
              {am.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
