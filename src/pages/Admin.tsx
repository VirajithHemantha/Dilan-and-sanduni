import React, { useEffect, useState } from 'react';
import { Check, Link2, MessageCircle } from 'lucide-react';
import {
  BRIDE_NAME, GROOM_NAME, PREFIXES, PREFIX_ORDER, PrefixKey, buildLink, buildMessage, displayName, greeting,
} from '../invitation';
import { GuestInviteCard } from '../components/GuestInviteCard';

interface Generated {
  link: string;
  message: string;
  greeting: string;
  display: string;
}

/** Clipboard API needs HTTPS; fall back to a hidden textarea elsewhere (e.g. testing over LAN). */
async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  if (!ok) throw new Error('copy failed');
}

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<PrefixKey>('mr');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    document.title = `Invitation Links · ${GROOM_NAME} & ${BRIDE_NAME}`;
  }, []);

  const generate = () => {
    const name = guestName.trim();
    if (!name) {
      setError('Please enter the guest name.');
      return;
    }
    setError('');
    const link = buildLink(window.location.origin, prefix, name);
    setGenerated({
      link,
      message: buildMessage(prefix, name, link),
      greeting: greeting(prefix, name),
      display: displayName(prefix, name),
    });
  };

  // Editing the form after generating makes the old link stale: copy stays disabled until regenerated.
  const changePrefix = (k: PrefixKey) => { setPrefix(k); setGenerated(null); };
  const changeName = (v: string) => { setGuestName(v); setGenerated(null); };

  const copy = async (text: string, note: string) => {
    try {
      await copyText(text);
      setToast(note);
    } catch {
      setToast('Copy failed. Please copy it manually.');
    }
  };

  const field = 'w-full rounded-lg border border-stone-200 bg-white p-3 outline-none transition-all focus:border-[#B98A4A] focus:ring-2 focus:ring-[#B98A4A]/40';
  const copyBtn = 'flex flex-1 items-center justify-center gap-2 rounded-lg border py-3 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40';

  return (
    <div className="flex min-h-screen items-start justify-center bg-[#FBF6F0] px-4 py-8 font-sans text-stone-800 sm:p-8">
      <div className="mt-6 w-full max-w-2xl rounded-2xl border border-[#B98A4A]/20 bg-white p-6 shadow-xl sm:mt-12 sm:p-8">
        <h1 className="mb-1 text-center font-serif text-2xl font-bold text-[#8A6230] sm:text-3xl">Invitation Link Generator</h1>
        <p className="mb-8 text-center text-xs text-stone-400">{GROOM_NAME} &amp; {BRIDE_NAME}</p>

        <div className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="prefix" className="block text-sm font-medium text-stone-600">Select Prefix</label>
            <select id="prefix" value={prefix} onChange={(e) => changePrefix(e.target.value as PrefixKey)} className={field}>
              {PREFIX_ORDER.map((k) => (
                <option key={k} value={k}>{PREFIXES[k].label}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="guest" className="block text-sm font-medium text-stone-600">Guest Name</label>
            <input
              id="guest"
              type="text"
              value={guestName}
              onChange={(e) => changeName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="e.g. Sanjaya"
              className={field}
            />
            {guestName.trim() && (
              <p className="text-xs text-stone-500">
                Display name: <span className="font-semibold text-[#8A6230]">{displayName(prefix, guestName)}</span>
              </p>
            )}
            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>

          <button onClick={generate} className="w-full rounded-lg bg-[#8A6230] py-4 font-medium text-white shadow-md transition-colors hover:bg-[#B98A4A]">
            Generate Link
          </button>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button disabled={!generated} onClick={() => generated && copy(generated.link, 'Link copied!')} className={`${copyBtn} border-stone-200 text-stone-700 hover:bg-stone-50`}>
              <Link2 size={16} /> Copy Link Only
            </button>
            <button disabled={!generated} onClick={() => generated && copy(generated.message, 'Message copied!')} className={`${copyBtn} border-[#B98A4A]/50 text-[#8A6230] hover:bg-[#FBF6F0]`}>
              <MessageCircle size={16} /> Copy Full Message
            </button>
          </div>

          {generated && (
            <div className="space-y-6 border-t border-stone-100 pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">Generated Link</p>
                <a href={generated.link} target="_blank" rel="noreferrer" className="block break-all rounded-lg border border-stone-200 bg-stone-50 p-3 font-mono text-sm text-[#8A6230] hover:underline">
                  {generated.link}
                </a>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">Greeting</p>
                <p className="rounded-lg border border-stone-200 bg-stone-50 p-3 text-lg">{generated.greeting}</p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">Website preview</p>
                <div className="rounded-xl bg-[#F6E4E1] p-4 sm:p-6">
                  <GuestInviteCard guest={generated.display} compact />
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">WhatsApp message</p>
                <pre className="w-full whitespace-pre-wrap rounded-lg border border-stone-200 bg-stone-50 p-4 font-sans text-sm leading-relaxed text-stone-700">
                  {generated.message}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-sm text-white shadow-lg">
          <Check size={16} className="text-green-400" /> {toast}
        </div>
      )}
    </div>
  );
};
