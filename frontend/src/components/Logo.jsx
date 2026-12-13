export default function Logo({ size = 'md', showWordmark = true }) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  const textSize = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${boxSize} flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#3730A3] text-[#E0E7FF] shadow-sm ring-1 ring-[#A5B4FC]/30`}
      >
        {/* Original Chat Bot inline SVG: chat bubble + AI spark motif */}
        <svg viewBox="0 0 36 36" className="h-[68%] w-[68%]" fill="none" aria-hidden="true">
          <path
            d="M8.5 11.5A4.5 4.5 0 0 1 13 7h10a4.5 4.5 0 0 1 4.5 4.5v9A4.5 4.5 0 0 1 23 25h-6.2l-5.3 4.4V25H13a4.5 4.5 0 0 1-4.5-4.5v-9Z"
            fill="#EEF2FF"
          />
          <circle cx="14.5" cy="16" r="1.75" fill="#4338CA" />
          <circle cx="21.5" cy="16" r="1.75" fill="#4338CA" />
          <path
            d="M15 20c1.6 1.2 4.4 1.2 6 0"
            stroke="#4338CA"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showWordmark && (
        <span
          className={`${textSize} font-bold tracking-tight text-[#0F172A] dark:text-[#F1F5F9]`}
        >
          Chat <span className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">Bot</span>
        </span>
      )}
    </div>
  );
}
