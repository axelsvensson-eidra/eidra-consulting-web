import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        charcoal: '#2A2A2A',
        cream: '#F0EDE5',
        amber: '#F9A21C',
        mid: '#767676',
        'ec-border': '#E2DDD5',
      },
      fontFamily: {
        sans: ['Eidra Sans', 'system-ui', '-apple-system', '"Helvetica Neue"', 'sans-serif'],
      },
      fontSize: {
        'display': ['4.5rem', { lineHeight: '1.0', letterSpacing: '-0.03em' }],
        'h1': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.025em' }],
        'h2': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'h3': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        'h4': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'body-lg': ['1.125rem', { lineHeight: '1.65' }],
        'body': ['1rem', { lineHeight: '1.65' }],
        'small': ['0.875rem', { lineHeight: '1.5' }],
        'eyebrow': ['0.75rem', { lineHeight: '1', letterSpacing: '0.12em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        'reading': '68ch',
        'prose': '72ch',
      },
      transitionTimingFunction: {
        'ease-out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}

export default config
