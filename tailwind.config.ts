import type { Config } from 'tailwindcss';
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}"   // (pages 폴더 쓰면 추가)
  ],
  theme: { extend: {} },
  plugins: []
};
export default config;
