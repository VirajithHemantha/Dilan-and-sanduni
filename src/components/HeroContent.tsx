import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { BRIDE_NAME, GROOM_NAME, PHOTOS, VENUE_NAME, WEDDING_DATE_SHORT, VENUE_LINES } from '../invitation';
import { SCRIPT, SERIF } from '../theme';

const item = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: 'easeOut' as const },
});

export const HeroContent: React.FC = () => (
  <section aria-label="Save the date" className="relative h-[100dvh] overflow-hidden bg-black">
    <img
      src={PHOTOS.hero}
      alt={`${GROOM_NAME} and ${BRIDE_NAME}`}
      className="absolute inset-0 h-full w-full object-cover object-[50%_25%]"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />

    <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-white">
      <motion.p {...item(0.2)} className="text-[11px] sm:text-xs uppercase tracking-[0.45em] text-white/85">
        Together with their families
      </motion.p>
      <motion.h1 {...item(0.45)} className="mt-3 leading-none drop-shadow-lg" style={{ fontFamily: SCRIPT, fontSize: 'clamp(3rem, 13vw, 5.5rem)' }}>
        {GROOM_NAME} <span className="text-[0.5em] align-middle">&amp;</span> {BRIDE_NAME}
      </motion.h1>
      <motion.div {...item(0.7)} className="my-4 flex w-32 items-center gap-2" aria-hidden="true">
        <span className="h-px flex-1 bg-white/70" />
        <span className="h-1.5 w-1.5 rotate-45 bg-white" />
        <span className="h-px flex-1 bg-white/70" />
      </motion.div>
      <motion.p {...item(0.9)} className="text-base sm:text-lg tracking-[0.35em]" style={{ fontFamily: SERIF }}>
        {WEDDING_DATE_SHORT}
      </motion.p>
      <motion.p {...item(1.1)} className="mt-2 text-sm sm:text-base text-white/90" style={{ fontFamily: SERIF }}>
        {VENUE_NAME}, {VENUE_LINES.join(', ')}
      </motion.p>
    </div>

    <motion.button
      aria-label="Scroll down"
      className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-white/85"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 8, 0] }}
      transition={{ opacity: { delay: 2 }, y: { repeat: Infinity, duration: 2, ease: 'easeInOut' } }}
      onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
    >
      <ChevronDown className="h-6 w-6" strokeWidth={1.5} />
    </motion.button>
  </section>
);
