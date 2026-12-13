import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useSettings } from '../context/SettingsContext.jsx';

function extractText(node) {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(extractText).join('');
  if (node && typeof node === 'object' && node.props?.children) {
    return extractText(node.props.children);
  }
  return '';
}

export default function CodeBlock({ className = '', children }) {
  const [copied, setCopied] = useState(false);
  const { t } = useSettings();

  const langMatch = /language-([\w-]+)/.exec(className || '');
  const language = langMatch ? langMatch[1] : 'text';
  const rawCode = extractText(children).replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = rawCode;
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
    <div className="my-3 overflow-hidden rounded-xl border border-slate-900/10 bg-[var(--fg-code-bg)] dark:border-slate-700/80">
      <div className="flex items-center justify-between border-b border-slate-900/10 bg-[var(--fg-code-header)] px-3.5 py-1.5 dark:border-slate-700/80">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#4338CA] dark:text-[#A5B4FC]">
          {language}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`${t.copy} ${language} code`}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[#1E293B] transition-colors hover:bg-slate-900/5 dark:text-[#F1F5F9] dark:hover:bg-slate-700"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#4F46E5] dark:text-[#A5B4FC]" aria-hidden="true" />
              <span>{t.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>{t.copy}</span>
            </>
          )}
        </button>
      </div>

      <pre className="fg-code-pre farmgrid-scroll overflow-x-auto p-3.5 font-mono text-[13px] leading-relaxed">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}

