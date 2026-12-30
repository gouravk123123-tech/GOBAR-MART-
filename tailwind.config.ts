import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF6',
          100: '#FAF7F0',
          200: '#F3EDE0',
          300: '#E6DCC9',
          400: '#D4C3A3',
        },
        leaf: {
          50: '#EDF7F1',
          100: '#D3EBDD',
          200: '#A9D8BE',
          300: '#74BD96',
          400: '#45A06F',
          500: '#2E8B57',
          600: '#1F6E43',
          700: '#185A36',
          800: '#12462A',
          900: '#0D3520',
        },
        earth: {
          50: '#FAF3EC',
          100: '#F1E1CF',
          200: '#E0C3A0',
          300: '#C89B62',
          400: '#A87442',
          500: '#7A4E2D',
          600: '#623D22',
          700: '#4B2E1A',
          800: '#352012',
          900: '#21130A',
        },
        charcoal: {
          950: '#0F110F',
          900: '#141614',
          850: '#181B18',
          800: '#1C201C',
          700: '#232923',
          600: '#2E342E',
          500: '#414941',
        },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-fraunces)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 6px 24px -8px rgba(30, 27, 22, 0.08)',
        card: '0 2px 14px -4px rgba(30, 27, 22, 0.07)',
        elevated: '0 14px 40px -12px rgba(30, 27, 22, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};

export default config;
