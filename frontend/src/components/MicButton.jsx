import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Loader2, Mic, Square } from 'lucide-react';
import {
  getEnabledVoiceLanguages,
  getVoiceLanguageByCode,
  resolveRecognitionLang,
} from '../config/voiceLanguages.js';
import { useSettings } from '../context/SettingsContext.jsx';

export default function MicButton({
  isSupported,
  isListening,
  isTranscribing,
  announcement,
  onToggle,
  onCancel,
  enableShortcut = true,
  disabled = false,
}) {
  const { language, voiceSettings, t } = useSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuContainerRef = useRef(null);
  const enabledLangs = getEnabledVoiceLanguages();

  const effectiveLangCode = resolveRecognitionLang(
    voiceSettings.voiceLanguage,
    language
  );
  const currentLangMeta = getVoiceLanguageByCode(effectiveLangCode);

  useEffect(() => {
    if (!isListening) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isListening, onCancel]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsideClick = (e) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!enableShortcut || !isSupported || disabled) return;
    const onShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        onToggle();
      }
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, [disabled, enableShortcut, isSupported, onToggle]);

  if (!isSupported) {
    return null;
  }

  const handleSelectLanguage = (code) => {
    voiceSettings.setVoiceLanguage(code);
    setMenuOpen(false);
  };

  return (
    <div className="flex items-center gap-1">
      {/* Screen-reader live status announcements */}
      <span className="sr-only" aria-live="polite" role="status">
        {announcement}
      </span>

      {/* Quick language selector dropdown */}
      <div ref={menuContainerRef} className="relative">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          disabled={isListening || isTranscribing || disabled}
          title={`${t.voiceLanguageQuickTitle}: ${currentLangMeta.nativeLabel}`}
          aria-label={`${t.voiceLanguageQuickTitle}: ${currentLangMeta.label}`}
          aria-haspopup="listbox"
          aria-expanded={menuOpen}
          className="inline-flex h-7 items-center gap-0.5 rounded-lg border border-slate-900/12 bg-[#F8FAFC] px-1.5 text-[11px] font-semibold text-[#4338CA] transition-colors hover:border-[#4F46E5]/45 hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-[#0F172A] dark:text-[#A5B4FC]"
        >
          <span>{currentLangMeta.shortLabel}</span>
          <ChevronDown className="h-3 w-3 opacity-75" aria-hidden="true" />
        </button>

        {menuOpen && (
          <div
            role="listbox"
            aria-label={t.voiceLanguageQuickTitle}
            className="farmgrid-scroll absolute bottom-full right-0 z-50 mb-2 max-h-72 w-56 overflow-y-auto rounded-2xl border border-slate-900/12 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-[#1E293B]"
          >
            <button
              type="button"
              role="option"
              aria-selected={voiceSettings.voiceLanguage === 'auto'}
              onClick={() => handleSelectLanguage('auto')}
              className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                voiceSettings.voiceLanguage === 'auto'
                  ? 'bg-[#E0E7FF] font-semibold text-[#312E81] dark:bg-[#312E81]/60 dark:text-white'
                  : 'text-[#1E293B] hover:bg-[#F1F5F9] dark:text-[#F1F5F9] dark:hover:bg-[#334155]/70'
              }`}
            >
              <span className="truncate">{t.voiceSettings.languageAuto}</span>
              {voiceSettings.voiceLanguage === 'auto' && (
                <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
              )}
            </button>

            <div className="my-1 border-t border-slate-900/10 dark:border-slate-700" />

            {enabledLangs.map((lang) => {
              const isSelected = voiceSettings.voiceLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectLanguage(lang.code)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#E0E7FF] font-semibold text-[#312E81] dark:bg-[#312E81]/60 dark:text-white'
                      : 'text-[#1E293B] hover:bg-[#F1F5F9] dark:text-[#F1F5F9] dark:hover:bg-[#334155]/70'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="inline-flex w-6 shrink-0 justify-center rounded bg-[#F1F5F9] py-0.5 text-[10px] font-bold text-[#4338CA] dark:bg-[#0F172A] dark:text-[#A5B4FC]">
                      {lang.shortLabel}
                    </span>
                    <span className="truncate">
                      {lang.nativeLabel}{' '}
                      <span className="text-[11px] font-normal text-[#64748B] dark:text-[#94A3B8]">
                        ({lang.label.replace(' (India)', '')})
                      </span>
                    </span>
                  </span>

                  {isSelected && (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Microphone button */}
      <div className="relative flex items-center">
        {isListening && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-[#4F46E5]/35 motion-safe:animate-ping"
          />
        )}

        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            onToggle();
          }}
          disabled={disabled || isTranscribing}
          aria-label={isListening ? t.micStop : t.micStart}
          aria-pressed={isListening}
          title={isListening ? `${t.micStop} (${t.micCancelHint})` : t.micStart}
          className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50 ${
            isListening
              ? 'bg-[#4F46E5] text-white shadow-sm'
              : 'text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#334155] dark:hover:text-white'
          }`}
        >
          {isTranscribing ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : isListening ? (
            <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Mic className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
