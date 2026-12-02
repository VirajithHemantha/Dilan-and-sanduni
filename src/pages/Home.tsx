import React, { useRef, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from '../components/FloatingPetals';
import { Intro } from '../components/Intro';
import { HeroContent } from '../components/HeroContent';
import { GuestGreeting } from '../components/GuestGreeting';
import { Countdown } from '../components/Countdown';
import { CoupleDetails } from '../components/CoupleDetails';
import { SacredUnion } from '../components/SacredUnion';
import { PhotoGallery } from '../components/PhotoGallery';
import { Rsvp } from '../components/Rsvp';
import { Wishes } from '../components/Wishes';
import { Footer } from '../components/Footer';
import { BACKGROUND_SONG, WEDDING_START, guestFromUrl } from '../invitation';

export const Home: React.FC = () => {
  const { guest: pathGuest } = useParams();
  const [searchParams] = useSearchParams();
  const guest = guestFromUrl(pathGuest, searchParams.get('p'));

  const [showMain, setShowMain] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = () => {
    audioRef.current?.play().then(() => setPlaying(true)).catch((err) => console.log('Audio play blocked:', err));
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      play();
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FBF6F0] font-sans">
      <FloatingPetals />

      {/* Background song: streams once the guest taps "Open Invitation" */}
      <audio ref={audioRef} src={BACKGROUND_SONG} preload="none" loop />

      {!showMain && <Intro guestName={guest?.display} onStart={play} onComplete={() => setShowMain(true)} />}

      {showMain && (
        <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} className="relative z-10">
          <button
            onClick={toggleMusic}
            aria-label={playing ? 'Pause music' : 'Play music'}
            className="glass fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full text-[#8A6230] shadow-2xl transition-transform active:scale-90"
          >
            {playing ? <Volume2 className="h-6 w-6" /> : <VolumeX className="h-6 w-6" />}
          </button>

          <HeroContent />
          <GuestGreeting guest={guest?.display ?? null} />
          <Countdown targetDate={WEDDING_START} />
          <CoupleDetails />
          <SacredUnion />
          <PhotoGallery />
          <Rsvp defaultName={guest?.name ?? ''} invitedAs={guest?.display ?? ''} prefix={guest?.key ?? ''} />
          <Wishes defaultName={guest?.name ?? ''} invitedAs={guest?.display ?? ''} />
          <Footer />
        </motion.main>
      )}
    </div>
  );
};
