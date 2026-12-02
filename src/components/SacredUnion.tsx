import React from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Clock, MapPin, ChevronRight } from 'lucide-react';
import { BRIDE_NAME, GROOM_NAME, MAP_URL, PHOTOS, VENUE_LINES, VENUE_NAME, WEDDING_TIME } from '../invitation';
import { C, SCRIPT, SERIF, fadeUp } from '../theme';

const Row: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="flex flex-col items-center gap-2 text-center">
    <span className="grid h-11 w-11 place-items-center rounded-full text-white" style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})` }}>
      {icon}
    </span>
    <p className="text-[11px] uppercase tracking-[0.35em]" style={{ color: C.gold }}>{title}</p>
    <div style={{ fontFamily: SERIF, color: C.ink, fontSize: 'clamp(1.1rem, 4.2vw, 1.35rem)' }}>{children}</div>
  </div>
);

export const SacredUnion: React.FC = () => (
  <section aria-label="Wedding details" className="relative overflow-hidden">
    <img src={PHOTOS.event} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
    <div className="absolute inset-0" style={{ background: 'rgba(251,246,240,0.82)' }} />

    <div className="relative mx-auto max-w-2xl px-6 py-20 sm:py-28">
      <motion.div {...fadeUp()} className="rounded-[2rem] border bg-white/70 px-6 py-12 text-center shadow-xl backdrop-blur-sm sm:px-12" style={{ borderColor: `${C.gold}55` }}>
        <p className="text-[11px] uppercase tracking-[0.45em]" style={{ color: C.gold }}>Save the date</p>
        <h2 className="mt-2" style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.6rem, 10vw, 4rem)' }}>Wedding Celebration</h2>
        <p className="mx-auto mt-4 max-w-[36ch] leading-relaxed" style={{ fontFamily: SERIF, color: C.ink, fontSize: 'clamp(1.05rem, 4vw, 1.25rem)' }}>
          Together with our families, we joyfully invite you to share in our happiness as we,{' '}
          <span className="font-semibold" style={{ color: C.goldDeep }}>{GROOM_NAME} &amp; {BRIDE_NAME}</span>, begin our journey as one.
        </p>

        {/* Date: month | day | year */}
        <motion.div {...fadeUp(0.15)} className="mx-auto mt-10 flex max-w-sm items-center justify-center gap-4" style={{ fontFamily: SERIF, color: C.ink }}>
          <span className="flex-1 border-y py-1.5 text-sm sm:text-base font-semibold uppercase tracking-[0.25em]" style={{ borderColor: C.goldDeep }}>January</span>
          <span className="text-6xl sm:text-7xl font-semibold leading-none" style={{ color: C.goldDeep }}>28</span>
          <span className="flex-1 border-y py-1.5 text-sm sm:text-base font-semibold uppercase tracking-[0.25em]" style={{ borderColor: C.goldDeep }}>2027</span>
        </motion.div>
        <p className="mt-2 text-sm uppercase tracking-[0.4em]" style={{ color: C.muted }}>Thursday</p>

        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          <Row icon={<CalendarDays className="h-5 w-5" />} title="Date">Thursday<br />28th January 2027</Row>
          <Row icon={<Clock className="h-5 w-5" />} title="Time">{WEDDING_TIME}</Row>
          <Row icon={<MapPin className="h-5 w-5" />} title="Venue">
            <span className="font-semibold">{VENUE_NAME}</span>
            {VENUE_LINES.map((l) => <span key={l} className="block">{l}</span>)}
          </Row>
        </div>

        <a
          href={MAP_URL}
          target="_blank"
          rel="noreferrer"
          className="mx-auto mt-10 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.03]"
          style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})` }}
        >
          <MapPin className="h-4 w-4" /> View on Google Maps <ChevronRight className="h-4 w-4" />
        </a>
      </motion.div>
    </div>
  </section>
);
