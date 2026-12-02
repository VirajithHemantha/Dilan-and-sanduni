import React from 'react';
import { motion } from 'motion/react';
import { BRIDE_NAME, BRIDE_PARENTS, GROOM_NAME, GROOM_PARENTS, PHOTOS } from '../invitation';
import { C, SCRIPT, SERIF, fadeUp } from '../theme';

const Person: React.FC<{ role: string; name: string; parents: readonly string[]; relation: string; delay: number }> = ({ role, name, parents, relation, delay }) => (
  <motion.div {...fadeUp(delay)} className="text-center">
    <p className="text-[11px] uppercase tracking-[0.4em]" style={{ color: C.gold }}>{role}</p>
    <h3 className="mt-1" style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.8rem, 11vw, 4rem)', lineHeight: 1.1 }}>{name}</h3>
    <div className="mt-3 space-y-0.5" style={{ fontFamily: SERIF, color: C.ink, fontSize: 'clamp(1.05rem, 4vw, 1.25rem)' }}>
      <p className="italic" style={{ color: C.muted }}>{relation}</p>
      <p className="font-semibold">{parents[0]}</p>
      <p style={{ color: C.rose }}>&amp;</p>
      <p className="font-semibold">{parents[1]}</p>
    </div>
  </motion.div>
);

export const CoupleDetails: React.FC = () => (
  <section aria-label="The couple" className="px-6 py-20 sm:py-28" style={{ background: C.ivory }}>
    <div className="mx-auto max-w-5xl">
      <motion.div {...fadeUp()} className="mb-12 text-center">
        <p className="text-[11px] uppercase tracking-[0.45em]" style={{ color: C.gold }}>With the blessings of our parents</p>
        <h2 className="mt-2" style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.4rem, 9vw, 3.6rem)' }}>The Happy Couple</h2>
      </motion.div>

      <div className="grid items-center gap-12 md:grid-cols-[1fr_minmax(0,22rem)_1fr]">
        <Person role="The Groom" name={GROOM_NAME} parents={GROOM_PARENTS} relation="Beloved son of" delay={0.1} />

        <motion.div {...fadeUp(0.2)} className="order-first mx-auto w-full max-w-xs md:order-none md:max-w-none">
          <div className="rounded-t-full p-2" style={{ border: `1px solid ${C.gold}66` }}>
            <img src={PHOTOS.couple} alt={`${GROOM_NAME} and ${BRIDE_NAME}`} loading="lazy" className="aspect-[3/4.4] w-full rounded-t-full object-cover object-[50%_30%]" />
          </div>
        </motion.div>

        <Person role="The Bride" name={BRIDE_NAME} parents={BRIDE_PARENTS} relation="Beloved daughter of" delay={0.3} />
      </div>
    </div>
  </section>
);
