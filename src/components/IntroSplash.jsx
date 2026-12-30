import React from 'react';

const INTRO_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  symbol: i % 3 === 0 ? '💗' : '✦',
  left: `${(i * 19 + 5) % 94}%`,
  top: `${(i * 23 + 8) % 88}%`,
  delay: `${(i % 6) * 0.45}s`,
}));

export default function IntroSplash({ isFading, isDone }) {
  if (isDone) return null;

  return (
    <div
      className={`intro-splash ${isFading ? 'is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="A little surprise for you, Happy Birthday Shruti"
    >
      <div className="intro-particles" aria-hidden="true">
        {INTRO_PARTICLES.map((p) => (
          <span
            key={p.id}
            className="intro-particle"
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          >
            {p.symbol}
          </span>
        ))}
      </div>

      <div className="intro-content">
        <p className="intro-kicker">A LITTLE SURPRISE FOR YOU...</p>
        <p className="intro-happy">HAPPY BIRTHDAY</p>
        <h1 className="intro-name">SHRUTI! 💗</h1>
        <p className="intro-love">✨ Made with lots of love ✨</p>
      </div>
    </div>
  );
}
