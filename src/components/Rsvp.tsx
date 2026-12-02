import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Minus, Plus, Check } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { C, SCRIPT, SERIF, fadeUp } from '../theme';

const MAX_GUESTS = 10;

interface Props {
  defaultName: string;
  invitedAs: string;
  prefix: string;
}

const inputClass =
  'w-full rounded-lg border border-stone-200 bg-white/90 px-4 py-3 text-stone-900 placeholder-stone-400 shadow-sm outline-none transition-colors focus:border-[#B98A4A] focus:ring-1 focus:ring-[#B98A4A]';

export const Rsvp: React.FC<Props> = ({ defaultName, invitedAs, prefix }) => {
  const [name, setName] = useState(defaultName);
  const [status, setStatus] = useState<'accept' | 'decline' | null>(null);
  const [count, setCount] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<number | null>(null);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!status) return setError('Please let us know if you can attend.');

    const attendingCount = status === 'accept' ? Math.min(Math.max(count, 1), MAX_GUESTS) : 0;
    setSubmitting(true);
    setError('');
    try {
      await submitToGoogleSheet('rsvp', { name: name.trim(), status, attendingCount, invitedAs, prefix });
      setDone(attendingCount);
    } catch (err) {
      console.error(err);
      setError('Sorry, that did not go through. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const choice = (active: boolean, tone: 'gold' | 'rose') =>
    `rounded-lg border px-3 py-3 text-sm sm:text-base shadow-sm transition-all ${
      active
        ? tone === 'gold'
          ? 'border-[#B98A4A] bg-[#B98A4A]/10 font-medium text-[#8A6230]'
          : 'border-[#C47F82] bg-[#C47F82]/10 font-medium text-[#9b5558]'
        : 'border-stone-200 bg-white/60 text-stone-600 hover:border-[#B98A4A]/60'
    }`;

  return (
    <section id="rsvp" aria-label="RSVP" className="px-5 py-20 sm:py-28" style={{ background: C.ivory }}>
      <div className="mx-auto max-w-lg">
        <motion.div {...fadeUp()} className="mb-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.45em]" style={{ color: C.gold }}>Kindly reply</p>
          <h2 style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: 'clamp(2.6rem, 10vw, 3.8rem)' }}>RSVP</h2>
          <p className="mt-2" style={{ fontFamily: SERIF, color: C.ink, fontSize: '1.15rem' }}>
            Your presence would mean the world to us. Please let us know if you can join.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.15)} className="rounded-2xl border bg-white/80 p-6 shadow-xl sm:p-8" style={{ borderColor: `${C.gold}44` }}>
          <AnimatePresence mode="wait">
            {done !== null ? (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full" style={{ background: `${C.gold}22` }}>
                  <Check className="h-8 w-8" style={{ color: C.goldDeep }} />
                </div>
                <h3 className="mb-2" style={{ fontFamily: SCRIPT, color: C.goldDeep, fontSize: '2.4rem' }}>Thank you!</h3>
                <p style={{ fontFamily: SERIF, color: C.ink, fontSize: '1.1rem' }}>
                  {status === 'accept'
                    ? `We have noted ${done === 1 ? '1 guest' : `${done} guests`}. We can't wait to celebrate with you!`
                    : "We're sorry you can't make it. You'll be in our hearts on the day."}
                </p>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} className="space-y-6">
                <div>
                  <label htmlFor="rsvp-name" className="mb-2 block text-sm font-medium" style={{ color: C.ink }}>Full name</label>
                  <input id="rsvp-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" disabled={submitting} className={inputClass} />
                </div>

                <div>
                  <p className="mb-3 text-sm font-medium" style={{ color: C.ink }}>Will you attend?</p>
                  <div className="grid grid-cols-2 gap-3">
                    <button type="button" onClick={() => setStatus('accept')} aria-pressed={status === 'accept'} disabled={submitting} className={choice(status === 'accept', 'gold')}>
                      Joyfully accept
                    </button>
                    <button type="button" onClick={() => setStatus('decline')} aria-pressed={status === 'decline'} disabled={submitting} className={choice(status === 'decline', 'rose')}>
                      Regretfully decline
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {status === 'accept' && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <p className="mb-3 text-sm font-medium" style={{ color: C.ink }}>Number of guests</p>
                      <div className="flex items-center justify-center gap-5">
                        <button type="button" onClick={() => setCount((n) => Math.max(1, n - 1))} disabled={submitting || count <= 1}
                          className="grid h-11 w-11 place-items-center rounded-full border border-[#B98A4A]/50 bg-white text-[#8A6230] disabled:opacity-40" aria-label="Fewer guests">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[3rem] text-center text-4xl font-semibold" style={{ fontFamily: SERIF, color: C.goldDeep }}>{count}</span>
                        <button type="button" onClick={() => setCount((n) => Math.min(MAX_GUESTS, n + 1))} disabled={submitting || count >= MAX_GUESTS}
                          className="grid h-11 w-11 place-items-center rounded-full border border-[#B98A4A]/50 bg-white text-[#8A6230] disabled:opacity-40" aria-label="More guests">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {error && <p className="text-center text-sm text-red-500">{error}</p>}

                <button type="submit" disabled={submitting || !name.trim() || !status}
                  className="w-full rounded-lg py-4 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ background: `linear-gradient(135deg, ${C.gold}, ${C.goldDeep})` }}>
                  {submitting ? 'Sending…' : 'Send RSVP'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
