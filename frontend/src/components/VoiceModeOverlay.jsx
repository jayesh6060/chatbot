import { useEffect } from 'react';
import { Loader2, Mic, Square, Volume2, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function VoiceModeOverlay({ voiceMode }) {
  const { t } = useSettings();

  useEffect(() => {
    if (!voiceMode.isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        voiceMode.closeVoiceMode();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [voiceMode]);

  if (!voiceMode.isOpen) return null;

  const phaseLabel = t.voiceStates[voiceMode.phase] || t.voiceStates.idle;

  const orbClasses =
    voiceMode.phase === 'listening'
      ? 'bg-gradient-to-br from-[#4F46E5] to-[#6366F1] ring-8 ring-[#A5B4FC]/45 motion-safe:animate-pulse'
      : voiceMode.phase === 'thinking'
        ? 'bg-gradient-to-br from-[#312E81] to-[#4338CA] ring-8 ring-[#A5B4FC]/25'
        : voiceMode.phase === 'speaking'
          ? 'bg-gradient-to-br from-[#4F46E5] to-[#7C3AED] ring-[12px] ring-[#A5B4FC]/50 motion-safe:scale-105'
          : 'bg-gradient-to-br from-[#3730A3] to-[#4F46E5] ring-4 ring-[#A5B4FC]/30';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.voiceModeTitle}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#F8FAFC] p-6 text-[#0F172A] dark:bg-[#0B1120] dark:text-[#F1F5F9]"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Logo size="md" />

        <button
          type="button"
          onClick={voiceMode.closeVoiceMode}
          aria-label={t.voiceClose}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-900/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-sm hover:bg-[#F1F5F9] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          <span>{t.voiceClose}</span>
        </button>
      </div>

      {/* Center Interactive Orb */}
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <button
          type="button"
          onClick={voiceMode.handleOrbTap}
          aria-label={phaseLabel}
          className={`flex h-36 w-36 items-center justify-center rounded-full text-white shadow-2xl transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F46E5] sm:h-44 sm:w-44 ${orbClasses}`}
        >
          {voiceMode.phase === 'thinking' ? (
            <Loader2 className="h-12 w-12 animate-spin text-[#E0E7FF]" aria-hidden="true" />
          ) : voiceMode.phase === 'speaking' ? (
            <Volume2 className="h-12 w-12 text-[#E0E7FF]" aria-hidden="true" />
          ) : (
            <Mic className="h-12 w-12 text-[#E0E7FF]" aria-hidden="true" />
          )}
        </button>

        <p
          aria-live="polite"
          className="mt-7 text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {phaseLabel}
        </p>

        <p className="mt-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
          {voiceMode.phase === 'speaking'
            ? t.voiceBargeInHint
            : voiceMode.phase === 'listening'
              ? t.voiceOrbHint
              : ''}
        </p>

        {voiceMode.liveTranscript && (
          <div className="mt-6 max-h-36 w-full overflow-y-auto rounded-2xl border border-slate-900/10 bg-white px-4 py-3 text-sm text-[#1E293B] shadow-sm dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F1F5F9]">
            {voiceMode.liveTranscript}
          </div>
        )}

        {voiceMode.error && (
          <p role="alert" className="mt-4 text-xs font-medium text-red-700 dark:text-red-300">
            {voiceMode.error}
          </p>
        )}
      </div>

      {/* Bottom Stop Control */}
      <div className="flex justify-center pb-2">
        <button
          type="button"
          onClick={voiceMode.closeVoiceMode}
          className="inline-flex items-center gap-2 rounded-full bg-[#4F46E5] px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
        >
          <Square className="h-4 w-4 fill-current" aria-hidden="true" />
          <span>{t.voiceClose}</span>
        </button>
      </div>
    </div>
  );
}
