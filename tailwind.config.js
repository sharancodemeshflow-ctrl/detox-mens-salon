/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#A8D5A2',
        secondary: '#DFF0DC',
        'dark-green': '#315B3B',
        'deep-green': '#24462C',
        ink: '#26352A',
        'muted-ink': '#546658',
        'light-bg': '#F5FAF3',
        border: '#E5EDE3',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(49, 91, 59, 0.06)',
        card: '0 14px 40px rgba(38, 53, 42, 0.07)',
        elevated: '0 22px 55px rgba(38, 53, 42, 0.11)',
      },
      borderRadius: {
        editorial: '1.25rem',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
