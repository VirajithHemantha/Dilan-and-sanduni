import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { GALLERY } from '../invitation';
import { C, SCRIPT, fadeUp } from '../theme';

export const PhotoGallery: React.FC = () => {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section aria-label="Gallery" className="px-4 py-20 sm:py-28" style={{ background: C.blush }}>
      <motion.div {...fadeUp()} className="mb-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.45em]" style={{ color: C.gold }}>Moments</p>
        <h2 style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.4rem, 9vw, 3.6rem)' }}>Our Story in Pictures</h2>
      </motion.div>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
        {GALLERY.map((src, i) => (
          <motion.button
            key={src}
            {...fadeUp(0.05 * i)}
            onClick={() => setOpen(src)}
            className="group overflow-hidden rounded-2xl shadow-md"
            aria-label={`Open photo ${i + 1}`}
          >
            <img src={src} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button className="absolute right-4 top-4 text-white/80 hover:text-white" aria-label="Close">
              <X className="h-7 w-7" />
            </button>
            <motion.img src={open} alt="" initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="max-h-[90vh] max-w-full rounded-lg object-contain" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
