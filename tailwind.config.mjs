/** @type {import('tailwindcss').Config} */
import path from 'path';
export default {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        mandala: {
          dark: '#0c0d12',
          darker: '#1a1b1f',
          accent: '#00d4aa',
          border: '#30363d',
          surface: '#212427',
        }
      }
    }
  },
  plugins: []
}
