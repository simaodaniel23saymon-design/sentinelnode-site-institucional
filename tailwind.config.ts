import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        foreground: '#ededed',
        border: 'rgba(255, 255, 255, 0.08)',
        primary: {
          DEFAULT: '#00c8ff',
          hover: '#00abdc',
        },
        muted: '#a1a1aa',
      },
    },
  },
  plugins: [],
};
export default config;