import React, { useEffect, useRef, useState } from 'react';
import PlushTeddy from './PlushTeddy';

const FLOATING_HEARTS = [
  { id: 1, left: '14%', top: '22%', delay: '0s' },
  { id: 2, left: '84%', top: '26%', delay: '0.8s' },
  { id: 3, left: '18%', top: '74%', delay: '1.4s' },
  { id: 4, left: '82%', top: '70%', delay: '2.1s' },
];

const WELCOME_CONFETTI = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 4) % 96}%`,
  delay: `${(i % 7) * 0.12}s`,
  color: ['#ffb7d2', '#dfd1ff', '#ffdec9', '#ffe89e', '#ff7aa8'][i % 5],
}));

export default function TeddyWelcome({ isOpening, isOpened, onOpen }) {
  const [popped, setPopped] = useState(false);
  const [greetingRevealed, setGreetingRevealed] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  if (isOpened) return null;

  const handleGiftClick = () => {
    if (popped) return;
    setPopped(true);

    const t1 = window.setTimeout(() => {
      setGreetingRevealed(true);
    }, 320);

    const t2 = window.setTimeout(() => {
      onOpen();
    }, 3800);

    timersRef.current.push(t1, t2);
  };

  return (
    <div
      className={`welcome-overlay ${isOpening ? 'is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Shruti's Teddy Land"
    >
      {greetingRevealed && (
        <>
          <div className="welcome-hearts-ambient" aria-hidden="true">
            {FLOATING_HEARTS.map((h) => (
              <span
                key={h.id}
                className="welcome-float-heart"
                style={{ left: h.left, top: h.top, animationDelay: h.delay }}
              >
                💗
              </span>
            ))}
          </div>

          <div className="confetti-layer" aria-hidden="true">
            {WELCOME_CONFETTI.map((c) => (
              <span
                key={c.id}
                className="confetti-piece"
                style={{ left: c.left, backgroundColor: c.color, animationDelay: c.delay }}
              />
            ))}
          </div>
        </>
      )}

      <div className="welcome-hero-group">
        <PlushTeddy size={168} holdingHeart />

        {!greetingRevealed ? (
          <>
            <button
              type="button"
              className={`pink-gift-btn ${popped ? 'is-popped' : ''}`}
              onClick={handleGiftClick}
              aria-label="Open pink birthday gift box"
            >
              <div className="gift-lid" />
              <div className="gift-body" />
            </button>
            <span className="gift-tap-label">Tap the Gift Box 🎁</span>
          </>
        ) : (
          <div className="welcome-greeting-block">
            <h1 className="welcome-greeting">Happy Birthday, Shruti! 💗</h1>
            <p className="welcome-sub">Ek bada sa teddy hug tumhare liye! 🧸</p>
            <p className="welcome-sign">Lots of love, Ayush ❤️</p>
          </div>
        )}
      </div>
    </div>
  );
}
