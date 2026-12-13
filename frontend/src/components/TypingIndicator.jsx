import Logo from './Logo.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function TypingIndicator() {
  const { t } = useSettings();

  return (
    <div
      className="fg-animate-in flex items-start gap-3"
      role="status"
      aria-live="polite"
      aria-label={t.thinking}
    >
      <div className="mt-0.5 shrink-0" aria-hidden="true">
        <Logo size="sm" showWordmark={false} />
      </div>
      <div className="rounded-2xl rounded-tl-sm border border-slate-900/10 bg-white px-4 py-3 shadow-sm dark:border-slate-700/80 dark:bg-[#1E293B]">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            {t.thinking}
          </span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="fg-typing-dot h-1.5 w-1.5 rounded-full bg-[#4F46E5] dark:bg-[#A5B4FC]" />
            <span className="fg-typing-dot h-1.5 w-1.5 rounded-full bg-[#4F46E5] dark:bg-[#A5B4FC]" />
            <span className="fg-typing-dot h-1.5 w-1.5 rounded-full bg-[#4F46E5] dark:bg-[#A5B4FC]" />
          </span>
        </div>
      </div>
    </div>
  );
}
