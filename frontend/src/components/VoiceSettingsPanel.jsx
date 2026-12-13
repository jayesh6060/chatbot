import { Volume2 } from 'lucide-react';
import {
  getEnabledVoiceLanguages,
  resolveRecognitionLang,
} from '../config/voiceLanguages.js';
import { useSettings } from '../context/SettingsContext.jsx';
import { getTranslations } from '../utils/i18n.js';

export default function VoiceSettingsPanel({ speechSynthesis }) {
  const { language, health, voiceSettings, t } = useSettings();
  const vs = t.voiceSettings;
  const enabledLangs = getEnabledVoiceLanguages();
  const voices = speechSynthesis?.voices || [];

  const handleTestVoice = () => {
    const targetLang = resolveRecognitionLang(
      voiceSettings.voiceLanguage,
      language
    );
    const shortCode = targetLang.split('-')[0];
    const phrase =
      getTranslations(shortCode)?.voiceSettings?.testPhrase || vs.testPhrase;
    speechSynthesis?.speak('voice-test-preview', phrase);
  };

  return (
    <div className="space-y-4">
      {/* Recognition language */}
      <section>
        <label
          htmlFor="fg-voice-lang-select"
          className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {vs.languageLabel}
        </label>
        <select
          id="fg-voice-lang-select"
          value={voiceSettings.voiceLanguage}
          onChange={(e) => voiceSettings.setVoiceLanguage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-900/12 bg-white px-3 py-2 text-sm text-[#1E293B] focus:border-[#4F46E5] focus:outline-none dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F1F5F9]"
        >
          <option value="auto">{vs.languageAuto}</option>
          {enabledLangs.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeLabel} ({lang.code})
            </option>
          ))}
        </select>
      </section>

      {/* Engine selector */}
      <section>
        <label
          htmlFor="fg-voice-engine-select"
          className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {vs.engineLabel}
        </label>
        <select
          id="fg-voice-engine-select"
          value={voiceSettings.engine}
          onChange={(e) => voiceSettings.setEngine(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-900/12 bg-white px-3 py-2 text-sm text-[#1E293B] focus:border-[#4F46E5] focus:outline-none dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F1F5F9]"
        >
          <option value="auto">{vs.engineBrowser}</option>
          <option
            value="server"
            disabled={!health.voiceFallbackEnabled || !health.aiConfigured}
          >
            {vs.engineServer}
          </option>
        </select>
      </section>

      {/* Device voice per enabled language */}
      <section className="rounded-xl border border-slate-900/10 bg-white p-3 dark:border-slate-700/80 dark:bg-[#1E293B]">
        <span className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
          {vs.voicePerLangLabel}
        </span>

        <div className="farmgrid-scroll mt-2.5 max-h-52 space-y-2.5 overflow-y-auto pr-1">
          {enabledLangs.map((lang) => {
            const base = lang.code.split('-')[0].toLowerCase();
            const matchingVoices = voices.filter((v) =>
              v.lang?.toLowerCase().replace('_', '-').startsWith(base)
            );

            return (
              <div key={lang.code} className="space-y-1">
                <label
                  htmlFor={`fg-voice-pick-${lang.code}`}
                  className="block text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]"
                >
                  {lang.nativeLabel} ({lang.code})
                </label>

                {matchingVoices.length === 0 ? (
                  <p className="text-[11px] italic text-[#64748B] dark:text-[#94A3B8]/80">
                    {vs.noVoicesForLang}
                  </p>
                ) : (
                  <select
                    id={`fg-voice-pick-${lang.code}`}
                    value={voiceSettings.voicesByLang[lang.code] || ''}
                    onChange={(e) =>
                      voiceSettings.setVoiceForLanguage(lang.code, e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-900/12 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#1E293B] focus:border-[#4F46E5] focus:outline-none dark:border-slate-600 dark:bg-[#0F172A] dark:text-[#F1F5F9]"
                  >
                    <option value="">Auto</option>
                    {matchingVoices.map((v) => (
                      <option key={v.voiceURI} value={v.voiceURI}>
                        {v.name} ({v.lang})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Rate and pitch */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <section>
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="fg-voice-rate"
              className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {vs.rateLabel}
            </label>
            <span className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">
              {Number(voiceSettings.rate).toFixed(2)}x
            </span>
          </div>
          <input
            id="fg-voice-rate"
            type="range"
            min="0.75"
            max="1.5"
            step="0.05"
            value={voiceSettings.rate}
            onChange={(e) => voiceSettings.setRate(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4F46E5] dark:accent-[#818CF8]"
          />
        </section>

        <section>
          <div className="flex items-center justify-between text-xs">
            <label
              htmlFor="fg-voice-pitch"
              className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {vs.pitchLabel}
            </label>
            <span className="font-mono text-[#4F46E5] dark:text-[#A5B4FC]">
              {Number(voiceSettings.pitch).toFixed(2)}
            </span>
          </div>
          <input
            id="fg-voice-pitch"
            type="range"
            min="0.8"
            max="1.2"
            step="0.05"
            value={voiceSettings.pitch}
            onChange={(e) => voiceSettings.setPitch(Number(e.target.value))}
            className="mt-1.5 w-full accent-[#4F46E5] dark:accent-[#818CF8]"
          />
        </section>
      </div>

      {/* Test voice */}
      <div>
        <button
          type="button"
          onClick={handleTestVoice}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-900/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-[#EEF2FF] dark:border-slate-700 dark:bg-[#1E293B] dark:text-[#F1F5F9] dark:hover:bg-[#334155]"
        >
          <Volume2 className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
          <span>{vs.testVoice}</span>
        </button>
      </div>

      {/* Toggles */}
      <div className="space-y-2.5 border-t border-slate-900/10 pt-3 dark:border-slate-700/80">
        <label className="flex cursor-pointer items-start justify-between gap-3">
          <div>
            <span className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {vs.autoSendLabel}
            </span>
            <span className="block text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              {vs.autoSendHelp}
            </span>
          </div>
          <input
            type="checkbox"
            checked={Boolean(voiceSettings.autoSend)}
            onChange={(e) => voiceSettings.setAutoSend(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#4F46E5] dark:accent-[#818CF8]"
          />
        </label>

        <label className="flex cursor-pointer items-start justify-between gap-3">
          <div>
            <span className="block text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {vs.autoReadLabel}
            </span>
            <span className="block text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              {vs.autoReadHelp}
            </span>
          </div>
          <input
            type="checkbox"
            checked={Boolean(voiceSettings.autoRead)}
            onChange={(e) => voiceSettings.setAutoRead(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#4F46E5] dark:accent-[#818CF8]"
          />
        </label>
      </div>
    </div>
  );
}
