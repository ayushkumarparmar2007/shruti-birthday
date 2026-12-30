import React from 'react';

const ROTATIONS = [-4, 3, -2.5, 4, -3.5, 2.5];
const BULBS = Array.from({ length: 14 }, (_, i) => i);

export default function MagicalMemories({ photos, onSelectPhoto }) {
  return (
    <section id="memories" className="memories-wonderland" aria-label="The Memory Room">
      <div className="memory-room-lights" aria-hidden="true">
        {BULBS.map((b) => (
          <span key={b} className="fairy-bulb" />
        ))}
      </div>

      <div className="scene-header">
        <h2 className="scene-title">The Memory Room</h2>
        <p className="scene-subtitle">
          Eighteen favorite moments beneath warm fairy lights. Tap any photograph to step closer.
        </p>
      </div>

      <div className="teddy-memories-grid">
        {photos.map((photo, index) => {
          const rot = ROTATIONS[index % ROTATIONS.length];
          const isFeatured = index % 5 === 0;

          return (
            <article
              key={photo.id}
              className={`teddy-memory-frame ${isFeatured ? 'is-featured' : ''}`}
              style={{ transform: `rotate(${rot}deg)` }}
              onClick={() => onSelectPhoto(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPhoto(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={`${photo.title} — ${photo.caption}`}
                loading="lazy"
                decoding="async"
              />
              <p className="teddy-memory-label">{photo.title}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
