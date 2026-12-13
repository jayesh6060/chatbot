import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  FileText,
  Paperclip,
  SendHorizontal,
  Square,
  X,
} from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';
import { useChatContext } from '../context/ChatContext.jsx';
import { prepareAttachments } from '../utils/fileAttachments.js';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition.js';
import MicButton from './MicButton.jsx';

export default function ChatInput({
  onSend,
  onStop,
  isStreaming = false,
  centered = false,
}) {
  const { apiBaseUrl, enableVoice, language, health, voiceSettings, t } =
    useSettings();
  const { speechSynthesis, voiceMode } = useChatContext();

  const [value, setValue] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [attachmentError, setAttachmentError] = useState('');
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const preVoiceTextRef = useRef('');
  const usedVoiceForDraftRef = useRef(false);
  const autoSendRef = useRef(voiceSettings.autoSend);
  const isStreamingRef = useRef(isStreaming);
  const attachmentsRef = useRef(attachments);

  useEffect(() => {
    autoSendRef.current = voiceSettings.autoSend;
  }, [voiceSettings.autoSend]);

  useEffect(() => {
    isStreamingRef.current = isStreaming;
  }, [isStreaming]);

  useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);

  const handleInterimResult = useCallback((interimText) => {
    const prefix = preVoiceTextRef.current;
    const combined = prefix
      ? `${prefix} ${interimText}`.trim()
      : interimText;
    setValue(combined);
  }, []);

  const handleFinalResult = useCallback(
    async (finalText) => {
      const prefix = preVoiceTextRef.current;
      const combined = prefix
        ? `${prefix} ${finalText}`.trim()
        : finalText;
      setValue(combined);
      usedVoiceForDraftRef.current = true;

      if (autoSendRef.current && combined.trim() && !isStreamingRef.current) {
        setValue('');
        const filesToSend = attachmentsRef.current;
        setAttachments([]);
        preVoiceTextRef.current = '';
        usedVoiceForDraftRef.current = false;
        await onSend(combined.trim(), filesToSend, { voiceMode: true });
      } else {
        textareaRef.current?.focus();
      }
    },
    [onSend]
  );

  const recognition = useSpeechRecognition({
    apiBaseUrl,
    voiceLanguage: voiceSettings.voiceLanguage,
    uiLanguage: language,
    engine: voiceSettings.engine,
    voiceFallbackEnabled: health.voiceFallbackEnabled,
    aiConfigured: health.aiConfigured,
    translations: t,
    onInterimResult: handleInterimResult,
    onFinalResult: handleFinalResult,
  });

  const handleToggleMic = useCallback(() => {
    if (!recognition.isListening) {
      // Stop any active read-aloud immediately when user starts recording
      speechSynthesis?.stop();
      preVoiceTextRef.current = value.trim();
    }
    recognition.toggleListening();
  }, [recognition, speechSynthesis, value]);

  const handleCancelMic = useCallback(() => {
    recognition.cancelListening();
    setValue(preVoiceTextRef.current);
  }, [recognition]);

  const trimmed = value.trim();
  const canSend = (trimmed.length > 0 || attachments.length > 0) && !isStreaming;

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [value]);

  const handleFileChange = async (event) => {
    setAttachmentError('');
    const { accepted, errors } = await prepareAttachments(
      event.target.files,
      attachments.length
    );
    if (accepted.length > 0) {
      setAttachments((prev) => [...prev, ...accepted]);
    }
    if (errors.length > 0) {
      setAttachmentError(errors[0]);
    }
    event.target.value = '';
  };

  const removeAttachment = (id) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
    setAttachmentError('');
  };

  const handleSubmit = async () => {
    if (!canSend) return;
    if (recognition.isListening) {
      recognition.stopListening();
    }
    const textToSend = trimmed;
    const filesToSend = attachments;
    const isVoiceOrigin = usedVoiceForDraftRef.current;
    setValue('');
    setAttachments([]);
    setAttachmentError('');
    preVoiceTextRef.current = '';
    usedVoiceForDraftRef.current = false;
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    await onSend(textToSend, filesToSend, { voiceMode: isVoiceOrigin });
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (isStreaming) return;
      handleSubmit();
    }
  };

  const activeAlert = attachmentError || recognition.error;

  return (
    <div className={centered ? 'w-full max-w-2xl' : 'mx-auto w-full max-w-3xl'}>
      {activeAlert && (
        <div
          role="alert"
          className="mb-2 flex items-center justify-between rounded-xl border border-amber-500/30 bg-amber-50 px-3 py-1.5 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        >
          <span>{activeAlert}</span>
          <button
            type="button"
            onClick={() => {
              setAttachmentError('');
              recognition.clearError();
            }}
            aria-label="Dismiss notice"
            className="ml-2 rounded p-0.5 hover:bg-amber-500/15"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {(recognition.isListening || recognition.isTranscribing) && (
        <div className="mb-2 flex items-center justify-between rounded-xl border border-[#4F46E5]/25 bg-[#E0E7FF]/75 px-3 py-1.5 text-xs font-medium text-[#312E81] dark:border-[#818CF8]/30 dark:bg-[#312E81]/45 dark:text-[#E0E7FF]">
          <span className="inline-flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full bg-[#4F46E5] motion-safe:animate-pulse dark:bg-[#A5B4FC]"
              aria-hidden="true"
            />
            {recognition.isTranscribing ? t.micTranscribing : t.micListening}
          </span>
          {recognition.isListening && (
            <button
              type="button"
              onClick={handleCancelMic}
              className="text-[11px] font-semibold underline hover:opacity-80"
            >
              {t.micCancelHint}
            </button>
          )}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!isStreaming) handleSubmit();
        }}
        className="rounded-2xl border border-slate-900/12 bg-white p-2.5 shadow-[0_6px_24px_rgba(15,23,42,0.06)] transition-all focus-within:border-[#4F46E5] focus-within:ring-2 focus-within:ring-[#4F46E5]/20 dark:border-slate-700/80 dark:bg-[#1E293B] dark:focus-within:border-[#818CF8]"
      >
        {attachments.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-2 px-1">
            {attachments.map((file) => (
              <div
                key={file.id}
                className="group relative flex items-center gap-2 rounded-xl border border-slate-900/10 bg-[#F8FAFC] px-2.5 py-1.5 text-xs dark:border-slate-600 dark:bg-[#0F172A]"
              >
                {file.previewUrl ? (
                  <img
                    src={file.previewUrl}
                    alt={file.name}
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                ) : (
                  <FileText
                    className="h-4 w-4 shrink-0 text-[#4F46E5] dark:text-[#A5B4FC]"
                    aria-hidden="true"
                  />
                )}
                <span className="max-w-[140px] truncate font-medium text-[#1E293B] dark:text-[#F1F5F9]">
                  {file.name}
                </span>
                <button
                  type="button"
                  onClick={() => removeAttachment(file.id)}
                  aria-label={`Remove ${file.name}`}
                  className="rounded-full p-0.5 text-[#64748B] hover:bg-slate-900/5 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-end gap-1.5 sm:gap-2">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp,application/pdf"
            onChange={handleFileChange}
            className="hidden"
            aria-hidden="true"
          />

          <button
            type="button"
            disabled={isStreaming || attachments.length >= 3}
            onClick={() => fileInputRef.current?.click()}
            aria-label={t.attachFile}
            title={t.attachFile}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-45 dark:text-[#94A3B8] dark:hover:bg-[#334155] dark:hover:text-white"
          >
            <Paperclip className="h-4 w-4" aria-hidden="true" />
          </button>

          <textarea
            ref={textareaRef}
            rows={centered ? 2 : 1}
            value={value}
            onChange={(e) => {
              usedVoiceForDraftRef.current = false;
              setValue(e.target.value);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t.inputPlaceholder}
            aria-label={t.inputPlaceholder}
            maxLength={4000}
            className="max-h-[160px] min-h-[36px] min-w-0 flex-1 resize-none bg-transparent py-2 text-sm leading-snug text-[#0F172A] placeholder:truncate placeholder:text-[#64748B]/80 focus:outline-none dark:text-[#F1F5F9] dark:placeholder:text-[#94A3B8]/70 sm:text-[15px]"
          />

          {enableVoice && (
            <MicButton
              isSupported={recognition.isSupported}
              isListening={recognition.isListening}
              isTranscribing={recognition.isTranscribing}
              announcement={recognition.announcement}
              onToggle={handleToggleMic}
              onCancel={handleCancelMic}
              enableShortcut={centered || document.querySelectorAll('textarea').length <= 1}
              disabled={isStreaming}
            />
          )}

          {enableVoice && voiceMode?.isSupported && !isStreaming && (
            <button
              type="button"
              onClick={voiceMode.openVoiceMode}
              aria-label={t.voiceModeOpen}
              title={t.voiceModeOpen}
              className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#4F46E5] transition-colors hover:bg-[#EEF2FF] hover:text-[#4338CA] focus-visible:outline-2 focus-visible:outline-[#4F46E5] dark:text-[#A5B4FC] dark:hover:bg-[#334155] dark:hover:text-white sm:flex"
            >
              <AudioLines className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          {isStreaming ? (
            <button
              type="button"
              onClick={onStop}
              aria-label={t.stop}
              title={t.stop}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5] text-white transition-colors hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] dark:bg-[#6366F1] dark:text-white dark:hover:bg-[#4F46E5]"
            >
              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSend}
              aria-label={t.send}
              title={t.send}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5] text-white transition-all hover:bg-[#4338CA] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5] disabled:cursor-not-allowed disabled:bg-slate-900/10 disabled:text-[#64748B]/60 dark:bg-[#6366F1] dark:text-white dark:hover:bg-[#4F46E5] dark:disabled:bg-[#334155] dark:disabled:text-[#94A3B8]/50"
            >
              <SendHorizontal className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {!centered && (
        <p className="mt-2 text-center text-[11px] text-[#64748B] dark:text-[#94A3B8]/80">
          {t.footerDisclaimer}
        </p>
      )}
    </div>
  );
}
