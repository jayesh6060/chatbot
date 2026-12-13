import { SettingsProvider } from '../context/SettingsContext.jsx';
import { ChatProvider } from '../context/ChatContext.jsx';
import ChatPage from '../pages/ChatPage.jsx';

export default function FarmGridAIChat({
  apiBaseUrl,
  storagePrefix = 'farmgridai',
  enableVoice = true,
  embedded = false,
  compact = false,
  className = '',
}) {
  const frameClass = embedded
    ? 'h-[680px] w-full rounded-2xl border border-slate-900/10 shadow-xl overflow-hidden dark:border-slate-700/80'
    : 'h-dvh w-full overflow-hidden';

  return (
    <div className={`${frameClass} ${className}`}>
      <SettingsProvider
        apiBaseUrl={apiBaseUrl}
        storagePrefix={storagePrefix}
        enableVoice={enableVoice}
      >
        <ChatProvider apiBaseUrl={apiBaseUrl} storagePrefix={storagePrefix}>
          <ChatPage compact={compact} />
        </ChatProvider>
      </SettingsProvider>
    </div>
  );
}
