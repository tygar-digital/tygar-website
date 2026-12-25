/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        brand: {
          tiger:   '#FF5B1F', // Orange: Hero, Preisfeld, Abschluss
          rose:    '#F6C6D6', // Rosa: helle Hauptfläche
          blush:   '#FBE6EC', // helles Rosa: Lesestrecken
          pine:    '#08261F', // Tannengrün: Text und dunkle Flächen
          heading: '#08261F',
          text:    '#1D3A32',
          muted:   '#45594F',
          border:  'rgba(8, 38, 31, 0.22)',
        },
      },
      fontFamily: {
        sans: ['Gabarito Variable', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        hero:  ['clamp(2.7rem, 6.05vw, 5.9rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
        h2:    ['clamp(2.3rem, 4.8vw, 4.25rem)', { lineHeight: '1', letterSpacing: '-0.025em' }],
        h3:    ['clamp(1.5rem, 2.2vw, 2rem)',    { lineHeight: '1.1', letterSpacing: '-0.015em' }],
        lead:  ['clamp(1.15rem, 1.5vw, 1.4rem)', { lineHeight: '1.45' }],
      },
      maxWidth: { page: '1480px' },
    },
  },
};
