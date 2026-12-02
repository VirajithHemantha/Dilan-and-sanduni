// Palette drawn from the pre-shoot photos: blush pink, warm gold, ivory and a deep rose-brown ink.
export const C = {
  ivory: '#FBF6F0',
  blush: '#F6E4E1',
  rose: '#C47F82',
  gold: '#B98A4A',
  goldDeep: '#8A6230',
  ink: '#4A2E2E',
  muted: '#8C7570',
};

export const SCRIPT = "'Great Vibes', cursive";
export const SERIF = "'Cormorant Garamond', Georgia, serif";

export const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, delay, ease: 'easeOut' as const },
});
