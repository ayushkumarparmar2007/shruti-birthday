import React, { useState } from 'react';

const GIFT_EXPERIENCES = [
  { id: 1, photoIndex: 0, message: 'Hamesha aise hi muskurati rehna! 💗' },
  { id: 2, photoIndex: 5, message: 'Tumhari smile bahut special hai!' },
  { id: 3, photoIndex: 11, message: 'Dher saari khushiyan tumhare naam!' },
  { id: 4, photoIndex: null, message: 'Ek bada sa virtual teddy hug! 🧸' },
];

export default function SurpriseGifts({ photos, onSelectPhoto }) {
  const [opened, setOpened] = useState([]);

  const openGift = (id) => {
    setOpened((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section className="gifts-scene" aria-label="Little Surprise Gifts">
      <div className="scene-header">
        <h2 className="scene-title">Little Surprise Gifts</h2>
        <p className="scene-subtitle">
          Four 3D gift boxes — each holds a wish and a special surprise inside.
        </p>
      </div>

      <div className="four-gifts-row">
        {GIFT_EXPERIENCES.map((gift) => {
          const isOpen = opened.includes(gift.id);
          const photo = gift.photoIndex !== null ? photos[gift.photoIndex] : null;

          return (
            <div
              key={gift.id}
              className={`gift3d-card ${isOpen ? 'is-open' : ''}`}
              onClick={() => {
                if (!isOpen) {
                  openGift(gift.id);
                } else if (photo) {
                  onSelectPhoto(gift.photoIndex);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (!isOpen) openGift(gift.id);
                  else if (photo) onSelectPhoto(gift.photoIndex);
                }
              }}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              aria-label={`Gift box ${gift.id}`}
            >
              {isOpen && (
                <span className="gift-floating-heart" aria-hidden="true">
                  💗
                </span>
              )}

              {!isOpen ? (
                <>
                  <div className="gift3d-box" aria-hidden="true">
                    <div className="gift3d-lid" />
                    <div className="gift3d-base" />
                  </div>
                  <span className="gift-tap-label" style={{ fontSize: '1.25rem' }}>
                    Gift #{gift.id}
                  </span>
                </>
              ) : (
                <>
                  {photo && (
                    <div className="gift3d-photo-preview">
                      <img src={photo.src} alt={photo.title} />
                    </div>
                  )}
                  <span className="surprise-gift-msg">{gift.message}</span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
