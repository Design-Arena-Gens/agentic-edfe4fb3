import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f1a',
        surface: '#0f1524',
        neon: '#00e5ff',
        accent: '#00b3c7',
      },
      boxShadow: {
        neon: '0 0 10px rgba(0,229,255,0.6), 0 0 30px rgba(0,229,255,0.4)',
      },
      backgroundImage: {
        grid: 'radial-gradient(rgba(0,229,255,0.12) 1px, transparent 1px)',
        'hero-glow': 'radial-gradient(600px 300px at 50% 0%, rgba(0,229,255,0.15), transparent 70%)',
      },
    },
  },
  plugins: [],
};
export default config;
