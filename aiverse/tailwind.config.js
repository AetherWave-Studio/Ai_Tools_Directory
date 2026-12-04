import defaultColors from 'tailwindcss/colors'

/**
 * Row 193 (2026-12-04): the AetherWave palette. Pink #ff2ea6 and cyan #06b6d4 on a near-black base,
 * gold (amber) as the warm accent, NO purple: every purple, violet, indigo and fuchsia class in the
 * app resolves to the brand pink, every blue, sky and teal to cyan, and gray is the near-black scale.
 */
const brandPink = {
  50: '#fff0f8', 100: '#ffd6ec', 200: '#ffadd9', 300: '#ff7fc4', 400: '#ff55b3', 500: '#ff2ea6',
  600: '#e01a8c', 700: '#b31270', 800: '#860d54', 900: '#5a0839', 950: '#33041f',
}
const nearBlack = {
  50: '#f5f5f7', 100: '#e9e8ee', 200: '#d4d3db', 300: '#b6b5c0', 400: '#a5a4b2', 500: '#908f9c',
  600: '#4a4952', 700: '#2e2f36', 800: '#1d1f25', 900: '#15161b', 950: '#0b0b0f',
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Inter', 'system-ui', 'sans-serif'],
        'open-sans': ['Inter', 'system-ui', 'sans-serif'],
        'inter': ['Inter', 'system-ui', 'sans-serif'],
        'poppins': ['Inter', 'system-ui', 'sans-serif'],
        'sans': ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        'mono': ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      colors: {
        purple: brandPink,
        violet: brandPink,
        indigo: brandPink,
        fuchsia: brandPink,
        pink: brandPink,
        blue: defaultColors.cyan,
        sky: defaultColors.cyan,
        teal: defaultColors.cyan,
        gray: nearBlack,
        slate: nearBlack,
        gold: defaultColors.amber,
        aw: { pink: '#ff2ea6', cyan: '#06b6d4', gold: '#f59e0b', base: '#0b0b0f', surface: '#15161b', card: '#1d1f25', text: '#e9e8ee', muted: '#a5a4b2' },
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0'
          },
          to: {
            height: 'var(--radix-accordion-content-height)'
          }
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)'
          },
          to: {
            height: '0'
          }
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out'
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
}