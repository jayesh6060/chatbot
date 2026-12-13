/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        fg: {
          forest: '#1E1B4B',
          deep: '#4F46E5',
          sage: '#A5B4FC',
          ivory: '#F8FAFC',
          ink: '#0F172A',
        },
        cb: {
          indigo: '#4F46E5',
          indigoHover: '#4338CA',
          indigoSoft: '#A5B4FC',
          slateBg: '#F8FAFC',
          slateDark: '#0B1120',
          slateSurface: '#1E293B',
          ink: '#0F172A',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Noto Sans Devanagari',
          'Noto Sans Kannada',
          'Noto Sans Tamil',
          'Noto Sans Telugu',
          'Noto Sans Malayalam',
          'Noto Sans Bengali',
          'Noto Sans Gujarati',
          'Noto Sans Gurmukhi',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
