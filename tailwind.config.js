/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* ── Typography ── */
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', '-apple-system', 'sans-serif'],
      },

      /* ── Dark-Luxe Color Palette ── */
      colors: {
        /* Base surfaces */
        obsidian: {
          DEFAULT: '#0a0a0f',
          50:  '#f0f0f5',
          100: '#d0d0dd',
          200: '#8b8ba3',
          300: '#5a5a73',
          400: '#3d3d56',
          500: '#2a2a3d',
          600: '#1a1a2e',
          700: '#12121a',
          800: '#0f0f17',
          900: '#0a0a0f',
        },

        /* Gold accent — the star of the show */
        gold: {
          50:  '#fdf8ed',
          100: '#f9eccc',
          200: '#f2d994',
          300: '#e8c25c',
          400: '#d4a853',
          500: '#c49b48',
          600: '#b8942e',
          700: '#967524',
          800: '#7a5f1e',
          900: '#5e4917',
        },

        /* Primary → mapped to gold for seamless Tailwind usage */
        primary: {
          50:  '#fdf8ed',
          100: '#f9eccc',
          200: '#f2d994',
          300: '#e8c25c',
          400: '#d4a853',
          500: '#c49b48',
          600: '#b8942e',
          700: '#967524',
          800: '#7a5f1e',
          900: '#5e4917',
        },

        /* Secondary → muted violet for complementary accents */
        secondary: {
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#c4b7f7',
          300: '#a78bfa',
          400: '#8b5cf6',
          500: '#7c3aed',
          600: '#6d28d9',
          700: '#5b21b6',
          800: '#4c1d95',
          900: '#3b0f7a',
        },

        /* Accent → warm amber/bronze */
        accent: {
          50:  '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
        },

        /* Semantic: Success */
        success: {
          50:  '#0d2818',
          100: '#134e2a',
          200: '#16a34a',
          300: '#22c55e',
          400: '#34d399',
          500: '#6ee7b7',
          600: '#a7f3d0',
          700: '#d1fae5',
          800: '#ecfdf5',
          900: '#f0fdf4',
        },

        /* Semantic: Warning */
        warning: {
          50:  '#2d1f05',
          100: '#78350f',
          200: '#b45309',
          300: '#d97706',
          400: '#f59e0b',
          500: '#fbbf24',
          600: '#fde68a',
          700: '#fef3c7',
          800: '#fffbeb',
          900: '#fffff5',
        },

        /* Semantic: Error */
        error: {
          50:  '#2d0a0a',
          100: '#7f1d1d',
          200: '#dc2626',
          300: '#ef4444',
          400: '#f87171',
          500: '#fca5a5',
          600: '#fecaca',
          700: '#fee2e2',
          800: '#fef2f2',
          900: '#fff5f5',
        },

        /* Gray scale → obsidian-based for dark UI */
        gray: {
          50:  '#f0f0f5',
          100: '#d0d0dd',
          200: '#8b8ba3',
          300: '#5a5a73',
          400: '#3d3d56',
          500: '#2a2a3d',
          600: '#1a1a2e',
          700: '#12121a',
          800: '#0f0f17',
          900: '#0a0a0f',
          950: '#050508',
        },

        /* Surface tokens for direct use */
        surface: {
          DEFAULT: '#12121a',
          base:     '#0a0a0f',
          card:     '#12121a',
          elevated: '#1a1a2e',
          hover:    '#1e1e32',
        },

        /* Border tokens */
        'border-subtle': '#2a2a3d',
        'border-hover':  '#3d3d56',
      },

      /* ── Box Shadows ── */
      boxShadow: {
        'glow-gold':    '0 0 20px rgba(212, 168, 83, 0.15), 0 0 60px rgba(212, 168, 83, 0.05)',
        'glow-gold-lg': '0 0 30px rgba(212, 168, 83, 0.25), 0 0 80px rgba(212, 168, 83, 0.08)',
        'glow-soft':    '0 0 15px rgba(139, 139, 163, 0.08)',
        'card-dark':    '0 4px 24px rgba(0, 0, 0, 0.3), 0 1px 4px rgba(0, 0, 0, 0.2)',
        'card-hover':   '0 8px 32px rgba(0, 0, 0, 0.4), 0 2px 8px rgba(0, 0, 0, 0.3)',
        'inner-glow':   'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
      },

      /* ── Background Gradients ── */
      backgroundImage: {
        'gradient-gold':       'linear-gradient(135deg, #d4a853, #b8942e)',
        'gradient-gold-hover': 'linear-gradient(135deg, #c49b48, #967524)',
        'gradient-hero':       'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #12121a 100%)',
        'gradient-surface':    'linear-gradient(180deg, #12121a 0%, #0f0f17 100%)',
        'gradient-glass':      'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
        'gradient-violet':     'linear-gradient(135deg, #7c3aed, #a855f7)',
        'gradient-emerald':    'linear-gradient(135deg, #059669, #34d399)',
      },

      /* ── Border Radius ── */
      borderRadius: {
        'xl':  '0.875rem',
        '2xl': '1rem',
        '3xl': '1.25rem',
      },

      /* ── Animations ── */
      animation: {
        'fade-in':     'fadeIn 0.4s ease-out forwards',
        'slide-in':    'slideIn 0.3s ease-out forwards',
        'slide-up':    'slideUp 0.4s ease-out forwards',
        'shimmer':     'shimmer 2s linear infinite',
        'pulse-gold':  'pulseGold 2s ease-in-out infinite',
        'float':       'float 6s ease-in-out infinite',
        'glow':        'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(212, 168, 83, 0.1)' },
          '50%':      { boxShadow: '0 0 25px rgba(212, 168, 83, 0.25)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 5px rgba(212, 168, 83, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(212, 168, 83, 0.2)' },
        },
      },
    },
  },
  plugins: [],
};