// ── tailwind.config.ts ────────────────────────────────────────────────────
// Replace / merge your existing tailwind.config.ts with this.
import type { Config } from 'tailwindcss';

export default {
  // CRITICAL: enables the `dark:` variant via the .dark class on <html>
  darkMode: 'class',

  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],

  theme: {
    extend: {
      fontFamily: {
        exo: ["'Exo 2'", 'sans-serif'],
      },
      colors: {
        // K9 Info Tech — brand color distribution
        // Dark Navy (50%), White (30%), Royal Blue (15%), Orange/Gold (5%)
        navy: {
          50:  '#E8F0F7',
          100: '#D1E0EE',
          200: '#B3C8E0',
          300: '#7BA8D0',
          400: '#5A8FC5',
          500: '#0B1F3A',
          600: '#0B1F3A',
          700: '#081830',
          800: '#061328',
          900: '#040E1F',
          950: '#020812',
        },
        blue: {
          50:  '#E8F1FF',
          100: '#D1E3FF',
          200: '#B3D5FF',
          300: '#7BA8FF',
          400: '#5A9FFD',
          500: '#0057D9',
          600: '#0057D9',
          700: '#0047B3',
          800: '#003A8F',
          900: '#002D6B',
          950: '#001F4D',
        },
        indigo: {
          50:  '#E8F1FF',
          100: '#D1E3FF',
          200: '#B3D5FF',
          300: '#7BA8FF',
          400: '#5A9FFD',
          500: '#0057D9',
          600: '#0057D9',
          700: '#0047B3',
          800: '#003A8F',
          900: '#002D6B',
          950: '#001F4D',
        },
        sky: {
          50:  '#F8FAFC',
          100: '#E8F1FF',
          200: '#D1E3FF',
          300: '#B3D5FF',
          400: '#5A9FFD',
          500: '#0057D9',
          600: '#0057D9',
          700: '#0047B3',
          800: '#003A8F',
          900: '#002D6B',
          950: '#001F4D',
        },
        orange: {
          50:  '#FFF7ED',
          100: '#FFEDD5',
          200: '#FED7AA',
          300: '#FDBA74',
          400: '#FB923C',
          500: '#F5A623',
          600: '#D98B00',
          700: '#B37300',
          800: '#8A5C00',
          900: '#6B4700',
          950: '#4A3200',
        },
        // Map Tailwind color scale to CSS vars so dark mode "just works"
        // Usage: bg-brand-600, text-brand-400, border-brand-200, etc.
        brand: {
          50:  'var(--brand-50)',
          100: 'var(--brand-100)',
          200: 'var(--brand-200)',
          400: 'var(--brand-400)',
          500: 'var(--brand-500)',
          600: 'var(--brand-600)',
          700: 'var(--brand-700)',
          900: 'var(--brand-900)',
        },
        surface: {
          base:     'var(--bg-base)',
          DEFAULT:  'var(--bg-surface)',
          elevated: 'var(--bg-elevated)',
        },
        border: {
          subtle:  'var(--border-subtle)',
          DEFAULT: 'var(--border-default)',
          strong:  'var(--border-strong)',
        },
        tx: {
          primary:   'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted:     'var(--text-muted)',
        },
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, var(--hero-from) 0%, var(--hero-via) 50%, var(--hero-to) 100%)',
      },
      boxShadow: {
        card:       'var(--card-shadow)',
        'card-hover': 'var(--card-shadow-hover)',
      },
    },
  },
  plugins: [],
} satisfies Config;