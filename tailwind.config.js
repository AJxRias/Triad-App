/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0E14',
        surface: '#141923',
        raised: '#1B2230',
        line: '#232B3A',
        ink: '#E8EDF5',
        mute: '#8B96A8',
        physical: '#22D3EE',
        mental: '#A78BFA',
        lifestyle: '#F59E0B',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '1.1rem' },
    },
  },
  plugins: [],
}
