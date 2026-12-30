import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function LightboxModal({ photos, activeIndex, onClose, onNavigate }) {
  const touchStartX = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onNavigate]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];
  const goPrev = () => onNavigate((activeIndex - 1 + photos.length) % photos.length);
  const goNext = () => onNavigate((activeIndex + 1) % photos.length);

  return (
    <div
      className="viewer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen photograph: ${photo.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="viewer-top">
        <span>
          {photo.roman} / {photos.length}
        </span>
        <button type="button" className="viewer-close" onClick={onClose} aria-label="Close viewer">
          <X size={18} />
        </button>
      </div>

      <div
        className="viewer-stage"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const diff = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(diff) > 45) {
            if (diff > 0) goPrev();
            else goNext();
          }
          touchStartX.current = null;
        }}
      >
        <button
          type="button"
          className="viewer-arrow prev"
          onClick={goPrev}
          aria-label="Previous photograph"
        >
          <ChevronLeft size={20} />
        </button>

        <img src={photo.src} alt={`${photo.title} — ${photo.caption}`} decoding="async" />

        <button
          type="button"
          className="viewer-arrow next"
          onClick={goNext}
          aria-label="Next photograph"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="viewer-caption">
        <h3>{photo.title}</h3>
        <p>{photo.caption}</p>
      </div>
    </div>
  );
}
