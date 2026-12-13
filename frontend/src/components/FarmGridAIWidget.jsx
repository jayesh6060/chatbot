import { useState } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';
import FarmGridAIChat from './FarmGridAIChat.jsx';
import Logo from './Logo.jsx';

export default function FarmGridAIWidget({
  apiBaseUrl,
  storagePrefix = 'farmgridai',
  enableVoice = true,
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          className={`flex flex-col overflow-hidden rounded-2xl border border-slate-900/15 bg-[#F8FAFC] shadow-2xl transition-all duration-200 dark:border-slate-700/80 dark:bg-[#0B1120] ${
            expanded
              ? 'h-[min(88vh,780px)] w-[min(95vw,920px)]'
              : 'h-[min(80vh,620px)] w-[min(94vw,430px)]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-indigo-950/15 bg-gradient-to-r from-[#312E81] to-[#4338CA] px-3.5 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <Logo size="sm" showWordmark={false} />
              <span className="text-sm font-semibold">Chat Bot</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-label={expanded ? 'Restore widget size' : 'Expand widget'}
                className="rounded-lg p-1.5 text-indigo-100 hover:bg-white/10"
              >
                {expanded ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Chat Bot"
                className="rounded-lg p-1.5 text-indigo-100 hover:bg-white/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1">
            <FarmGridAIChat
              apiBaseUrl={apiBaseUrl}
              storagePrefix={storagePrefix}
              enableVoice={enableVoice}
              embedded={true}
              compact={!expanded}
              className="!h-full !rounded-none !border-0 !shadow-none"
            />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Chat Bot' : 'Open Chat Bot'}
        className="flex items-center gap-2.5 rounded-full bg-[#4F46E5] px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-[#A5B4FC]/40 transition-transform hover:scale-105 hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
      >
        <Logo size="sm" showWordmark={false} />
        <span>Chat Bot</span>
      </button>
    </div>
  );
}
