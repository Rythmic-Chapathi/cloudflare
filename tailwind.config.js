/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Warm café palette - cream, beige, warm browns
        cream: {
          50: '#fefdfb',
          100: '#fdf9f3',
          200: '#faf3e6',
          300: '#f5e8d3',
          400: '#eed9b8',
          500: '#e4c99a',
          600: '#d4b082',
          700: '#b8945f',
          800: '#9a7a4f',
          900: '#7d6342',
        },
        // Warm terracotta/rust accents
        terracotta: {
          50: '#fef5f3',
          100: '#fde8e3',
          200: '#fbd5cc',
          300: '#f7b5a8',
          400: '#f18d7a',
          500: '#e86b54',
          600: '#d54f38',
          700: '#b23f2b',
          800: '#933628',
          900: '#7a3126',
        },
        // Soft sage green
        sage: {
          50: '#f6f7f4',
          100: '#eaede6',
          200: '#d5dccb',
          300: '#b8c3a6',
          400: '#9aa87d',
          500: '#7d8d5f',
          600: '#62704a',
          700: '#4d583b',
          800: '#404832',
          900: '#373e2c',
        },
        // Warm neutrals
        warm: {
          50: '#faf9f7',
          100: '#f5f3f0',
          200: '#e8e4dd',
          300: '#d4cdc2',
          400: '#b8aea0',
          500: '#9d9080',
          600: '#7d7164',
          700: '#665c52',
          800: '#544c44',
          900: '#474039',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'], // Keep it simple and cozy
      },
      borderRadius: {
        'cozy': '1rem',
        'cozy-lg': '1.5rem',
        'cozy-xl': '2rem',
      },
      boxShadow: {
        'cozy': '0 2px 8px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.08)',
        'cozy-md': '0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.06)',
        'cozy-lg': '0 8px 24px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.06)',
        'cozy-soft': '0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)',
      },
      backgroundImage: {
        'cozy-gradient': 'linear-gradient(135deg, #fefdfb 0%, #fdf9f3 50%, #faf3e6 100%)',
        'cozy-warm': 'linear-gradient(135deg, #f5e8d3 0%, #eed9b8 50%, #e4c99a 100%)',
      },
    },
  },
  plugins: [],
}

