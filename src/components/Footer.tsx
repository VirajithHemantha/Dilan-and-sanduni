import React from 'react';
import { BRIDE_NAME, GROOM_NAME, WEDDING_DATE_SHORT } from '../invitation';
import { C, SCRIPT, SERIF } from '../theme';

export const Footer: React.FC = () => (
  <footer aria-label="Footer" className="px-6 py-20 text-center" style={{ background: C.blush }}>
    <p className="text-[11px] uppercase tracking-[0.45em]" style={{ color: C.gold }}>With love</p>
    <h2 className="mt-2" style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.8rem, 11vw, 4.2rem)' }}>
      {GROOM_NAME} &amp; {BRIDE_NAME}
    </h2>
    <p className="mt-2 tracking-[0.4em]" style={{ fontFamily: SERIF, color: C.ink }}>{WEDDING_DATE_SHORT}</p>
    <p className="mt-10 text-xs tracking-wider" style={{ color: C.muted }}>
      Want a beautiful wedding website like this? Create yours with{' '}
      <a target="_blank" rel="noreferrer" className="font-medium underline" style={{ color: C.goldDeep }} href="https://wa.me/94707819074">invitemint</a>
    </p>
  </footer>
);
