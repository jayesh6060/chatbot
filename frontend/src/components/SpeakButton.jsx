import { Loader2, Pause, Play, Square, Volume2 } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';

export default function SpeakButton({
  messageId,
  content,
  speechSynthesis,
}) {
  const { t } = useSettings();
  if (!speechSynthesis?.isSupported || !content) {
    return null;
  }

  const isActive = speechSynthesis.speakingMessageId === messageId;
  const status = isActive ? speechSynthesis.status : 'idle';
  const isLoading = status === 'loading';
  const isSpeaking = status === 'speaking';
  const isPaused = status === 'paused';

  const label = isLoading
    ? t.speakLoading
    : isSpeaking
      ? t.speakPause
      : isPaused
        ? t.speakResume
        : t.speakReadAloud;

  return (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => speechSynthesis.togglePlayPause(messageId, content)}
        aria-label={label}
        aria-pressed={isSpeaking || isPaused}
        title={label}
        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
          isActive
            ? 'bg-[#E0E7FF] text-[#4338CA] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]'
            : 'hover:bg-slate-900/5 hover:text-[#0F172A] dark:hover:bg-slate-800 dark:hover:text-white'
        }`}
      >
        {isLoading ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : isSpeaking ? (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        ) : isPaused ? (
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{label}</span>
      </button>

      {(isSpeaking || isPaused) && (
        <button
          type="button"
          onClick={speechSynthesis.stop}
          aria-label={t.speakStop}
          title={t.speakStop}
          className="inline-flex items-center gap-1 rounded-lg px-1.5 py-1 text-xs font-medium text-[#64748B] transition-colors hover:bg-slate-900/5 hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#4F46E5] dark:text-[#94A3B8] dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <Square className="h-3 w-3 fill-current" aria-hidden="true" />
          <span>{t.speakStop}</span>
        </button>
      )}
    </div>
  );
}

