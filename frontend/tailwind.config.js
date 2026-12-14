/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // Los hovers solo aplican en dispositivos con puntero real (evita "hover pegado" en touch).
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0A0C0A', soft: '#151815' },
        accent: { DEFAULT: '#C8F031', hover: '#D6F65E' },
        sage: '#D4E2D2',
        mist: '#F1F2EE',
        line: '#E4E6E1',
        muted: '#5D625C',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
      },
    },
  },
  plugins: [],
};
