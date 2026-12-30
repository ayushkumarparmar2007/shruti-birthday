import React, { useEffect, useRef, useState } from 'react';
import { PHOTOS } from './data/photos';
import { initBirthdayMusic } from './utils/birthdayAudio';
import SkyBackdrop from './components/SkyBackdrop';
import IntroSplash from './components/IntroSplash';
import TeddyWelcome from './components/TeddyWelcome';
import BirthdayWorld from './components/BirthdayWorld';
import MagicalMemories from './components/MagicalMemories';
import SurpriseGifts from './components/SurpriseGifts';
import BirthdayCake from './components/BirthdayCake';
import AyushLetter from './components/AyushLetter';
import PlushTeddy from './components/PlushTeddy';
import LightboxModal from './components/LightboxModal';

const FINALE_PETALS = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  symbol: ['💗', '🌸', '✨'][i % 3],
  left: `${(i * 19 + 4) % 96}%`,
  delay: `${(i % 6) * 1.3}s`,
}));

export default function App() {
  const [introFading, setIntroFading] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const openTimersRef = useRef([]);

  useEffect(() => {
    const cleanupAudioListeners = initBirthdayMusic();
    const fadeTimer = window.setTimeout(() => setIntroFading(true), 5000);
    const doneTimer = window.setTimeout(() => setIntroDone(true), 5850);

    return () => {
      cleanupAudioListeners();
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      openTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Lock background scroll while welcome overlay is active
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
    document.body.style.overflow = '';
    return undefined;
  }, [isOpened]);

  const handleOpenWelcome = () => {
    setIsOpening(true);
    const t = window.setTimeout(() => setIsOpened(true), 900);
    openTimersRef.current.push(t);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SkyBackdrop />

      {/* CINEMATIC INTRO SCREEN (~4s auto transition) */}
      <IntroSplash isFading={introFading} isDone={introDone} />

      {/* SCENE 1 — TEDDY WELCOME */}
      <TeddyWelcome
        isOpening={isOpening}
        isOpened={isOpened}
        onOpen={handleOpenWelcome}
      />

      <main className="teddy-land-flow">
        {/* SCENE 2 — THE BIRTHDAY WORLD */}
        <BirthdayWorld />

        {/* SCENE 3 — THE MEMORY ROOM (All 18 Original Photos) */}
        <MagicalMemories
          photos={PHOTOS}
          onSelectPhoto={(idx) => setLightboxIndex(idx)}
        />

        {/* SCENE 4 — 3D INTERACTIVE GIFT BOXES */}
        <SurpriseGifts
          photos={PHOTOS}
          onSelectPhoto={(idx) => setLightboxIndex(idx)}
        />

        {/* SCENE 5 — TEDDY BIRTHDAY PARTY & DANCE */}
        <BirthdayCake />

        {/* SCENE 6 — AYUSH KI TARAF SE EK CHHOTI SI BAAT */}
        <AyushLetter />

        {/* SCENE 7 — FINAL TEDDY HUG */}
        <section className="cutest-finale" aria-label="Final Teddy Hug">
          <div className="finale-petals" aria-hidden="true">
            {FINALE_PETALS.map((p) => (
              <span
                key={p.id}
                className="petal"
                style={{ left: p.left, animationDelay: p.delay }}
              >
                {p.symbol}
              </span>
            ))}
          </div>

          <PlushTeddy size={220} hugging holdingBalloon />

          <h2 className="finale-title">Shruti’s Teddy Land 🧸💗</h2>

          <div className="finale-ayush-signoff">
            <p className="finale-love-lead">With lots of love,</p>
            <p className="finale-ayush-name">AYUSH ❤️</p>
          </div>

          <button type="button" className="replay-whisper" onClick={scrollToTop}>
            Visit Teddy Land again ↑
          </button>
        </section>
      </main>

      <LightboxModal
        photos={PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </>
  );
}
