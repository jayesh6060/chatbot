import { ArrowUpRight, Droplets, Sprout, Tractor, Wheat } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';

const CARD_ICONS = [Sprout, Droplets, Tractor, Wheat];

export default function SuggestionCards({ onSelect, disabled = false }) {
  const { t } = useSettings();

  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-2">
      {t.suggestions.map((prompt, index) => {
        const Icon = CARD_ICONS[index % CARD_ICONS.length];
        return (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(prompt)}
            className="group flex items-center gap-3 rounded-2xl border border-slate-900/10 bg-white px-4 py-3.5 text-left shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#4F46E5]/45 hover:shadow-[0_6px_18px_rgba(79,70,229,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700/80 dark:bg-[#1E293B] dark:hover:border-[#818CF8]/55"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E0E7FF] text-[#4338CA] transition-colors group-hover:bg-[#4F46E5] group-hover:text-white dark:bg-[#312E81]/60 dark:text-[#A5B4FC] dark:group-hover:bg-[#6366F1] dark:group-hover:text-white">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
            <span className="flex-1 text-sm font-medium leading-snug text-[#1E293B] dark:text-[#F1F5F9]">
              {prompt}
            </span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[#64748B] opacity-0 transition-opacity group-hover:opacity-100 dark:text-[#A5B4FC]"
              aria-hidden="true"
            />
          </button>
        );
      })}
    </div>
  );
}
