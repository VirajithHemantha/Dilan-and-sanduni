import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { submitToGoogleSheet } from '../googleSheets';
import { BRIDE_NAME, GROOM_NAME, PHOTOS } from '../invitation';
import { C, SCRIPT, SERIF, fadeUp } from '../theme';

const MAX_LEN = 500;

/**
 * Guests can leave a wish for the couple. Wishes go to the "Wishes" sheet only;
 * they are never shown on the invitation.
 */
export const Wishes: React.FC<{ defaultName: string; invitedAs: string }> = ({ defaultName, invitedAs }) => {
  const [name, setName] = useState(defaultName);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return setError('Please add your name and a short wish.');
    setSubmitting(true);
    setError('');
    try {
      await submitToGoogleSheet('wishes', { name: name.trim(), message: message.trim(), invitedAs });
      setSent(true);
    } catch (err) {
      console.error(err);
      setError('Sorry, that did not go through. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const field = 'w-full rounded-lg border border-white/40 bg-white/90 px-4 py-3 text-stone-900 placeholder-stone-400 outline-none focus:border-[#B98A4A] focus:ring-1 focus:ring-[#B98A4A]';

  return (
    <section aria-label="Send your wishes" className="relative overflow-hidden">
      <img src={PHOTOS.bride} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[#3a2424]/65" />

      <div className="relative mx-auto max-w-lg px-5 py-20 sm:py-28 text-white">
        <motion.div {...fadeUp()} className="mb-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.45em] text-white/80">Leave a note</p>
          <h2 style={{ fontFamily: SCRIPT, fontSize: 'clamp(2.6rem, 10vw, 3.8rem)' }}>Wishes for Us</h2>
          <p className="mt-2 text-white/90" style={{ fontFamily: SERIF, fontSize: '1.15rem' }}>
            Send {GROOM_NAME} &amp; {BRIDE_NAME} a blessing for their new journey.
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.15)} className="rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-md sm:p-8">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-6 text-center">
                <Heart className="mx-auto mb-4 h-10 w-10 fill-[#F6E4E1] text-[#F6E4E1]" />
                <h3 style={{ fontFamily: SCRIPT, fontSize: '2.4rem' }}>Thank you!</h3>
                <p className="mt-1 text-white/90" style={{ fontFamily: SERIF, fontSize: '1.1rem' }}>Your wishes have reached us. They mean so much.</p>
              </motion.div>
            ) : (
              <motion.form key="form" exit={{ opacity: 0 }} onSubmit={submit} className="space-y-5">
                <div>
                  <label htmlFor="wish-name" className="mb-2 block text-sm font-medium">Your name</label>
                  <input id="wish-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" disabled={submitting} className={field} />
                </div>
                <div>
                  <label htmlFor="wish-message" className="mb-2 block text-sm font-medium">Your wish</label>
                  <textarea id="wish-message" value={message} onChange={(e) => setMessage(e.target.value.slice(0, MAX_LEN))} rows={4}
                    placeholder="Write your wishes for the couple…" disabled={submitting} className={`${field} resize-none`} />
                  <p className="mt-1 text-right text-xs text-white/60">{message.length}/{MAX_LEN}</p>
                </div>
                {error && <p className="text-center text-sm text-red-200">{error}</p>}
                <button type="submit" disabled={submitting || !name.trim() || !message.trim()}
                  className="w-full rounded-lg py-4 font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ background: `linear-gradient(135deg, ${C.rose}, #9b5558)` }}>
                  {submitting ? 'Sending…' : 'Send Wishes'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
