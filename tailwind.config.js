/** Colours by role. Every hex below was sampled from their logo or from a photo of a finished job. */
export default {
  content: ['./src/**/*.mjs', './assets/js/*.js'],
  theme: {
    extend: {
      colors: {
        brand: '#044688',    // logo, bottom of the COLOURS lettering: full-width bands
        action: '#0667b9',   // logo, middle of the brush stroke: call, message, send, links
        spray: '#8cc8f5',    // logo stroke tint, for links and rules on dark grounds
        ink: '#1f252b',      // logo charcoal #353c44, darkened: text and footer
        slate: '#4b545d',    // logo charcoal, lightened: secondary text
        paper: '#ffffff',
        mist: '#e9eef3',     // logo silver #d6d8d9, tinted blue: second ground
        adelphi: '#1d3f43',  // The Adelphi, wall in shade
        navy: '#10354c',     // Royal St Martin, panelling in the restaurant
        charcoal: '#2f3133', // The New Park, shutters and quoins
        sea: '#24464c',      // Royal St Martin, outside band, darkened to carry text
      },
      fontFamily: { display: ['"Encode Sans"', 'Verdana', 'sans-serif'], sans: ['"Encode Sans"', 'Verdana', 'sans-serif'] },
      borderRadius: { DEFAULT: '4px' },
      maxWidth: { site: '82rem' },
    },
  },
};
