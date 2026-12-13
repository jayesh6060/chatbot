import { useState } from 'react';
import { Check, Copy, Info, RefreshCw, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { useChatContext } from '../context/ChatContext.jsx';
import SpeakButton from './SpeakButton.jsx';

export default function MessageActions({
  messageId,
  content,
  feedback,
  isLastAssistant,
  isStreaming,
  onRegenerate,
  onFeedback,
}) {
  const [copied, setCopied] = useState(false);
  const { enableVoice, t } = useSettings();
  const { speechSynthesis } = useChatContext();

  if (isStreaming || !content) return null;

  const isActiveMessage = speechSynthesis?.speakingMessageId === messageId;
  const notice = isActiveMessage
    ? speechSynthesis?.missingVoiceNotice || speechSynthesis?.error
    : '';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="mt-2">
      <div className="flex flex-wrap items-center gap-1 text-[#64748B] dark:text-[#94A3B8]">
        {enableVoice && (
          <SpeakButton
            messageId={messageId}
            content={content}
            speechSynthesis={speechSynthesis}
          />
        )}

        <button
          type="button"
          onClick={handleCopy}
          aria-label={t.copy}
          title={t.copy}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors hover:bg-slate-900/5 hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#4F46E5] dark:hover:bg-slate-800 dark:hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
              <span>{t.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.copy}</span>
            </>
          )}
        </button>

        {isLastAssistant && (
          <button
            type="button"
            onClick={onRegenerate}
            aria-label={t.regenerate}
            title={t.regenerate}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors hover:bg-slate-900/5 hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#4F46E5] dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.regenerate}</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onFeedback('up')}
          aria-label={t.helpful}
          title={t.helpful}
          aria-pressed={feedback === 'up'}
          className={`rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
            feedback === 'up'
              ? 'bg-[#E0E7FF] text-[#4338CA] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]'
              : 'hover:bg-slate-900/5 hover:text-[#0F172A] dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onFeedback('down')}
          aria-label={t.notHelpful}
          title={t.notHelpful}
          aria-pressed={feedback === 'down'}
          className={`rounded-lg p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#4F46E5] ${
            feedback === 'down'
              ? 'bg-[#E0E7FF] text-[#4338CA] dark:bg-[#312E81]/60 dark:text-[#C7D2FE]'
              : 'hover:bg-slate-900/5 hover:text-[#0F172A] dark:hover:bg-slate-800 dark:hover:text-white'
          }`}
        >
          <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      {notice && (
        <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-lg bg-[#E0E7FF]/70 px-2.5 py-1 text-[11px] text-[#312E81] dark:bg-[#312E81]/40 dark:text-[#C7D2FE]">
          <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      )}
    </div>
  );
}
