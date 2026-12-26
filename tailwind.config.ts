import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        border: '#E2E8F0',
        brand: {
          primary: '#325FA0',
          'primary-hover': '#274C82',
          'primary-soft': '#EDF2FA',
          accent: '#3DAE95',
          'accent-hover': '#2F947E',
          'accent-soft': '#E9F7F4',
        },
        ink: {
          primary: '#0F172A',
          secondary: '#475569',
          muted: '#94A3B8',
        },
        status: {
          success: '#2F947E',
          'success-soft': '#E9F7F4',
          warning: '#B45309',
          'warning-soft': '#FEF3C7',
          danger: '#DC2626',
          'danger-soft': '#FEE2E2',
        },
      },
    },
  },
  plugins: [],
};

export default config;
