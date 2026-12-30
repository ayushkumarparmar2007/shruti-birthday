import React, { useState } from 'react';
import PlushTeddy from './PlushTeddy';

const CONFETTI_COLORS = ['#ffb7d2', '#dfd1ff', '#ffdec9', '#ffe89e', '#ff7aa8', '#fff9f5'];

const CONFETTI_PIECES = Array.from({ length: 48 }, (_, i) => ({
  id: i,
  left: `${(i * 23 + 3) % 98}%`,
  delay: `${(i % 9) * 0.14}s`,
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
}));

export default function BirthdayCake() {
  const [candlesLit, setCandlesLit] = useState(true);
  const [confettiKey, setConfettiKey] = useState(0);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setConfettiKey((k) => k + 1);
  };

  return (
    <section className="party-scene" aria-label="Teddy Birthday Party">
      <div className="scene-header">
        <h2 className="scene-title">Teddy Birthday Party 🎂</h2>
        <p className="scene-subtitle">
          {candlesLit
            ? 'Make a wish and tap the cake to blow out the candles'
            : 'Look! Teddy is dancing to celebrate your birthday!'}
        </p>
      </div>

      <div className="party-stage">
        <button
          type="button"
          className="cake-interactive-area"
          onClick={handleBlowCandles}
          aria-label={candlesLit ? 'Blow out the birthday candles' : 'Birthday cake'}
        >
          <div className="candles-row">
            {[0, 1, 2].map((c) => (
              <div key={c} className="candle">
                <div className={`flame ${candlesLit ? '' : 'is-out'}`} />
              </div>
            ))}
          </div>
          <div className="cake-tier-top" />
          <div className="cake-tier-bottom" />
          <div className="cake-plate" />
        </button>

        <PlushTeddy size={160} dancing={!candlesLit} />
      </div>

      <p className="cake-status">
        {candlesLit ? 'Tap the cake to blow out the candles' : 'Happy Birthday, Shruti! 💗'}
      </p>

      {!candlesLit && (
        <button
          type="button"
          className="relight-btn"
          onClick={() => setCandlesLit(true)}
        >
          Relight candles
        </button>
      )}

      {confettiKey > 0 && !candlesLit && (
        <div key={confettiKey} className="confetti-layer" aria-hidden="true">
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
