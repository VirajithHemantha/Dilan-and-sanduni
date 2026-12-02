import React from 'react';
import { C, SCRIPT, SERIF } from '../theme';

const Corner: React.FC<{ className: string; rotate: number }> = ({ className, rotate }) => (
  <svg className={`absolute h-9 w-9 sm:h-11 sm:w-11 ${className}`} style={{ transform: `rotate(${rotate}deg)` }} viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M2 30 V8 Q2 2 8 2 H30" stroke={C.gold} strokeWidth="1.2" />
    <path d="M8 22 V12 Q8 8 12 8 H22" stroke={C.gold} strokeWidth="0.8" strokeOpacity="0.6" />
    <polygon points="8,4.5 11.5,8 8,11.5 4.5,8" fill={C.gold} />
  </svg>
);

interface Props {
  /** Full guest name as it should read, e.g. "Mr. & Mrs. Perera" or "Sanjaya and Family". */
  guest: string;
  compact?: boolean; // smaller type for the admin preview
}

export const GuestInviteCard: React.FC<Props> = ({ guest, compact = false }) => (
  <div
    className="relative mx-auto w-full max-w-md rounded-[1.25rem] p-[5px]"
    style={{ background: `linear-gradient(150deg, #EBD3A6, ${C.gold} 50%, #EBD3A6)`, boxShadow: '0 24px 48px -30px rgba(138,98,48,0.55)' }}
  >
    <div
      className="relative rounded-[1rem] px-7 sm:px-10 text-center"
      style={{
        background: `radial-gradient(120% 90% at 50% 0%, #FFFDF9 0%, ${C.ivory} 60%, ${C.blush} 100%)`,
        paddingTop: compact ? '1.75rem' : '2.75rem',
        paddingBottom: compact ? '1.75rem' : '2.75rem',
      }}
    >
      <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-[0.75rem] border" style={{ borderColor: 'rgba(185,138,74,0.45)' }} aria-hidden="true" />
      <Corner className="top-1 left-1" rotate={0} />
      <Corner className="top-1 right-1" rotate={90} />
      <Corner className="bottom-1 right-1" rotate={180} />
      <Corner className="bottom-1 left-1" rotate={270} />

      <div className="relative">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em]" style={{ color: C.gold }}>
          You are warmly invited
        </p>
        <h2
          className="mt-3 break-words leading-tight"
          style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: compact ? '2rem' : 'clamp(2.2rem, 9vw, 3.2rem)' }}
        >
          {guest}
        </h2>
        <div className="mx-auto my-4 flex w-28 items-center gap-2" aria-hidden="true">
          <span className="h-px flex-1" style={{ background: C.gold }} />
          <span className="h-1.5 w-1.5 rotate-45" style={{ background: C.rose }} />
          <span className="h-px flex-1" style={{ background: C.gold }} />
        </div>
        <p className="mx-auto max-w-[30ch] leading-relaxed" style={{ fontFamily: SERIF, color: C.ink, fontSize: compact ? '1.05rem' : 'clamp(1.1rem, 4.2vw, 1.3rem)' }}>
          We cordially invite <span className="font-semibold" style={{ color: C.goldDeep }}>{guest}</span> to celebrate our special day with us.
        </p>
      </div>
    </div>
  </div>
);
