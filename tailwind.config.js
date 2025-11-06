/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    // Esta linha diz ao Tailwind para procurar classes em todos os arquivos .jsx na pasta src
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cores Pastel
        'teal': {
          50: '#f0f9ff',
          100: '#ccfbf1',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#004c4c',
        },
        'cyan': {
          600: '#0891b2',
          700: '#0e7490',
        }
      },
      fontFamily: {
        // Usa a fonte Inter que importamos no index.html
        sans: ['Inter', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}