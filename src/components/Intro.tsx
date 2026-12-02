import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRIDE_NAME, GROOM_NAME, PHOTOS, WEDDING_DATE_SHORT } from '../invitation';
import { SCRIPT, SERIF } from '../theme';

interface Props {
  guestName?: string | null;
  onStart: () => void; // starts the music; must run inside the tap so mobile browsers allow audio
  onComplete: () => void;
}

export const Intro: React.FC<Props> = ({ guestName, onStart, onComplete }) => {
  const [leaving, setLeaving] = useState(false);

  const open = () => {
    onStart();
    setLeaving(true);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!leaving && (
        <motion.div
          key="intro"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 1.1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[200] overflow-hidden bg-black"
        >
          <motion.img
            src={PHOTOS.intro}
            alt={`${GROOM_NAME} and ${BRIDE_NAME}`}
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: 'easeOut' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/10 to-black/75" />

          <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-[12vh] text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2 }}
              className="flex flex-col items-center"
            >
              {guestName && (
                <p className="mb-3 text-sm sm:text-base tracking-wide" style={{ fontFamily: SERIF }}>
                  Dear {guestName},
                </p>
              )}
              <p className="text-[11px] sm:text-xs uppercase tracking-[0.45em] text-white/85">The Wedding Of</p>
              <h1 className="mt-3 leading-none drop-shadow-lg" style={{ fontFamily: SCRIPT, fontSize: 'clamp(3.2rem, 14vw, 6rem)' }}>
                {GROOM_NAME}
                <span className="mx-3 text-[0.5em] align-middle">&amp;</span>
                {BRIDE_NAME}
              </h1>
              <p className="mt-4 text-sm sm:text-base tracking-[0.4em]" style={{ fontFamily: SERIF }}>
                {WEDDING_DATE_SHORT}
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={open}
                className="mt-10 border border-white/80 bg-white/15 px-9 py-3 text-xs sm:text-sm uppercase tracking-[0.3em] backdrop-blur-sm transition-colors hover:bg-white hover:text-[#4A2E2E]"
              >
                Open Invitation
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
