import React from 'react';
import { motion } from 'motion/react';
import { GuestInviteCard } from './GuestInviteCard';
import { C } from '../theme';

/** Personalised card shown only on guest links ({baseURL}/{guestName}). */
export const GuestGreeting: React.FC<{ guest: string | null }> = ({ guest }) => {
  if (!guest) return null;

  return (
    <section aria-label="Your invitation" className="relative z-20 flex w-full justify-center px-5 py-14 sm:py-20" style={{ background: C.blush }}>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="w-full"
      >
        <GuestInviteCard guest={guest} />
      </motion.div>
    </section>
  );
};
