import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PHOTOS, WEDDING_DATE_LONG } from '../invitation';
import { SCRIPT, SERIF, fadeUp } from '../theme';

const remaining = (target: Date) => {
  const ms = Math.max(0, target.getTime() - Date.now());
  const s = Math.floor(ms / 1000);
  return { Days: Math.floor(s / 86400), Hours: Math.floor(s / 3600) % 24, Minutes: Math.floor(s / 60) % 60, Seconds: s % 60 };
};

export const Countdown: React.FC<{ targetDate: Date }> = ({ targetDate }) => {
  const [left, setLeft] = useState(() => remaining(targetDate));

  useEffect(() => {
    const t = setInterval(() => setLeft(remaining(targetDate)), 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  return (
    <section aria-label="Countdown" className="relative overflow-hidden bg-black text-white">
      <img src={PHOTOS.countdown} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_40%]" />
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative mx-auto flex min-h-[80vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <motion.p {...fadeUp()} className="text-[11px] sm:text-xs uppercase tracking-[0.45em] text-white/80">
          Counting down to
        </motion.p>
        <motion.h2 {...fadeUp(0.1)} className="mt-2" style={{ fontFamily: SCRIPT, fontSize: 'clamp(2.6rem, 10vw, 4.5rem)' }}>
          Our Special Day
        </motion.h2>

        <motion.div {...fadeUp(0.25)} className="mt-10 grid w-full max-w-lg grid-cols-4 gap-2 sm:gap-4">
          {Object.entries(left).map(([label, value]) => (
            <div key={label} className="rounded-xl border border-white/25 bg-white/10 py-4 backdrop-blur-sm">
              <span className="block text-3xl sm:text-5xl font-light tabular-nums" style={{ fontFamily: SERIF }}>
                {String(value).padStart(2, '0')}
              </span>
              <span className="mt-1 block text-[10px] sm:text-xs uppercase tracking-[0.2em] text-white/80">{label}</span>
            </div>
          ))}
        </motion.div>

        <motion.p {...fadeUp(0.4)} className="mt-10 text-base sm:text-lg" style={{ fontFamily: SERIF }}>
          {WEDDING_DATE_LONG}
        </motion.p>
      </div>
    </section>
  );
};
