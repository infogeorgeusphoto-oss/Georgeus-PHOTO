import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070A0F',
        velvet: '#111723',
        mist: '#E8EDF5',
        sand: '#C1A77A',
        sage: '#6F8F90',
        line: '#232B38'
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'ui-serif', 'Georgia', 'serif']
      },
      boxShadow: {
        soft: '0 20px 60px rgba(7, 10, 15, 0.35)'
      },
      backgroundImage: {
        mesh: 'radial-gradient(circle at top right, rgba(193, 167, 122, 0.18), transparent 30%), radial-gradient(circle at bottom left, rgba(111, 143, 144, 0.18), transparent 25%)'
      }
    }
  },
  plugins: []
};

export default config;
