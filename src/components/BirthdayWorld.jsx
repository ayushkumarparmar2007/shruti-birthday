import React, { useState } from 'react';
import PlushTeddy from './PlushTeddy';

const MINI_GIFTS = [
  { label: 'Tiny Gift', reveal: 'Hamesha khush raho!' },
  { label: 'Sweet Box', reveal: 'Tum bahut pyaari ho!' },
  { label: 'Teddy Note', reveal: 'Sending a warm hug!' },
];

function SwayingFlower({ petalColor }) {
  return (
    <svg width="38" height="58" viewBox="0 0 38 58" className="flower-stem" aria-hidden="true">
      <path d="M19 56 Q21 38 19 22" stroke="#8cb89b" strokeWidth="2.5" fill="none" />
      <circle cx="19" cy="12" r="5" fill={petalColor} />
      <circle cx="12" cy="18" r="5" fill={petalColor} />
      <circle cx="26" cy="18" r="5" fill={petalColor} />
      <circle cx="14" cy="24" r="5" fill={petalColor} />
      <circle cx="24" cy="24" r="5" fill={petalColor} />
      <circle cx="19" cy="18" r="4.5" fill="#ffe48f" />
    </svg>
  );
}

export default function BirthdayWorld() {
  const [openedIdx, setOpenedIdx] = useState([]);

  const openMini = (idx) => {
    setOpenedIdx((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
  };

  return (
    <section className="world-scene" aria-label="Shruti's Teddy Land">
      <div className="balloon-cluster" aria-hidden="true">
        <span className="pastel-balloon" />
        <span className="pastel-balloon lavender" />
        <span className="pastel-balloon peach" />
      </div>

      <div className="scene-header">
        <h1 className="scene-title">Shruti’s Teddy Land 🧸💗</h1>
        <p className="scene-subtitle">
          Move your cursor or tap the teddy — he’s watching over your birthday world.
        </p>
      </div>

      <div className="world-stage">
        <PlushTeddy size={205} holdingHeart />
      </div>

      <div className="swaying-flowers" aria-hidden="true">
        <SwayingFlower petalColor="#ffb7d2" />
        <SwayingFlower petalColor="#dfd1ff" />
        <SwayingFlower petalColor="#ffd8be" />
      </div>

      <div className="mini-gifts-row">
        {MINI_GIFTS.map((gift, idx) => {
          const isOpen = openedIdx.includes(idx);
          return (
            <button
              key={gift.label}
              type="button"
              className="mini-gift-pill"
              onClick={() => openMini(idx)}
            >
              {isOpen ? gift.reveal : gift.label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
