import Logo from './Logo.jsx';
import ChatInput from './ChatInput.jsx';
import SuggestionCards from './SuggestionCards.jsx';
import { useSettings } from '../context/SettingsContext.jsx';

export default function WelcomeScreen({ onSend, onStop, isStreaming }) {
  const { t } = useSettings();

  return (
    <div className="fg-animate-in mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center px-4 py-8 sm:px-6">
      <div className="mb-5">
        <Logo size="lg" showWordmark={false} />
      </div>

      <h1 className="text-center text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] sm:text-3xl">
        {t.welcomeTitle}
      </h1>

      <p className="mt-2.5 max-w-lg text-center text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8] sm:text-base">
        {t.welcomeSubtitle}
      </p>

      <div className="mt-7 w-full flex justify-center">
        <ChatInput
          onSend={onSend}
          onStop={onStop}
          isStreaming={isStreaming}
          centered={true}
        />
      </div>

      <div className="mt-6 w-full flex justify-center">
        <SuggestionCards
          onSelect={(prompt) => onSend(prompt, [])}
          disabled={isStreaming}
        />
      </div>

      <p className="mt-6 text-center text-[11px] text-[#64748B] dark:text-[#94A3B8]/80">
        {t.footerDisclaimer}
      </p>
    </div>
  );
}
