module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        obsidian: '#050506',
        graphite: '#111114',
        graphiteLight: '#1A1A1F',
        ivory: '#FAFAFA',
        ink: '#09090B',
        silver: '#E4E4E7',
        silverBright: '#FFFFFF',
        silverMuted: '#71717A',
        beige: '#E6D7C3',
        beigeLight: '#F2E9DC',
        offwhite: '#F8F8FA',
        steel: '#A1A1AA'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      }
    }
  }
};
