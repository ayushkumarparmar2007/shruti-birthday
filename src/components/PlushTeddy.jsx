import React, { useEffect, useId, useRef, useState } from 'react';

/**
 * Consistent 3D plush teddy mascot used across Shruti's Teddy Land.
 * Features: natural blinking, cursor-following pupils, click-to-wave reaction,
 * celebration dance mode, and approaching hug animation.
 */
export default function PlushTeddy({
  size = 185,
  holdingHeart = false,
  holdingLetter = false,
  holdingBalloon = false,
  dancing = false,
  hugging = false,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const svgRef = useRef(null);
  const timersRef = useRef([]);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isClickedWave, setIsClickedWave] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [clickHearts, setClickHearts] = useState([]);

  const registerTimer = (fn, ms) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
    return id;
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Natural blinking loop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const interval = window.setInterval(() => {
      setIsBlinking(true);
      registerTimer(() => setIsBlinking(false), 160);
    }, 3800);

    return () => window.clearInterval(interval);
  }, []);

  // Follow cursor with eyes (desktop / fine pointer)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return undefined;

    const onPointerMove = (e) => {
      const rect = svgRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height * 0.35;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 260));
      setPupilOffset({ x: dx * 2.4, y: dy * 2.0 });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const handleTeddyClick = () => {
    setIsClickedWave(true);
    const heartId = `${Date.now()}-${Math.random()}`;
    setClickHearts((prev) => [...prev, heartId]);
    registerTimer(() => setIsClickedWave(false), 1400);
    registerTimer(() => {
      setClickHearts((prev) => prev.filter((id) => id !== heartId));
    }, 1200);
  };

  const stateClass = dancing
    ? 'teddy-dancing'
    : hugging
      ? 'teddy-hugging'
      : 'teddy-bob';

  const waveClass = isClickedWave || dancing ? 'teddy-wave-active' : 'teddy-wave-arm';

  return (
    <div
      className={`teddy-mascot-wrap ${hugging ? 'is-approaching' : ''} ${className}`}
      onClick={handleTeddyClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTeddyClick();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Interactive plush teddy bear — tap to make it wave"
    >
      {clickHearts.map((id) => (
        <span key={id} className="teddy-click-heart" aria-hidden="true">
          💗
        </span>
      ))}

      <svg
        ref={svgRef}
        width={size}
        height={holdingBalloon ? size * 1.42 : size * 1.05}
        viewBox={holdingBalloon ? '0 -95 220 325' : '0 0 220 230'}
        className={`teddy-svg ${stateClass}`}
      >
        <defs>
          <radialGradient id={`fur-${uid}`} cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#f7d5b0" />
            <stop offset="55%" stopColor="#d89d6b" />
            <stop offset="100%" stopColor="#a2683d" />
          </radialGradient>
          <radialGradient id={`muzzle-${uid}`} cx="40%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#fffaf3" />
            <stop offset="100%" stopColor="#f3dfc9" />
          </radialGradient>
          <linearGradient id={`bow-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff9ec2" />
            <stop offset="100%" stopColor="#e86495" />
          </linearGradient>
        </defs>

        {holdingBalloon && (
          <g className="teddy-balloon-float">
            <path
              d="M110,-14 Q118,45 168,125"
              fill="none"
              stroke="#c98da9"
              strokeWidth="2.4"
              strokeDasharray="4 3"
            />
            <path
              d="M110,-26 C110,-26 70,-52 70,-74 C70,-88 83,-96 96,-90 C103,-87 108,-81 110,-75 C112,-81 117,-87 124,-90 C137,-96 150,-88 150,-74 C150,-52 110,-26 110,-26 Z"
              fill="#ff7aa8"
            />
            <ellipse
              cx="92"
              cy="-76"
              rx="8"
              ry="4"
              transform="rotate(-25 92 -76)"
              fill="rgba(255,255,255,0.55)"
            />
          </g>
        )}

        {/* Ears */}
        <circle cx="62" cy="48" r="24" fill={`url(#fur-${uid})`} />
        <circle cx="62" cy="48" r="13" fill="#ffbfd3" />
        <circle cx="158" cy="48" r="24" fill={`url(#fur-${uid})`} />
        <circle cx="158" cy="48" r="13" fill="#ffbfd3" />

        {/* Legs */}
        <ellipse cx="78" cy="196" rx="22" ry="18" fill={`url(#fur-${uid})`} />
        <ellipse cx="78" cy="198" rx="12" ry="10" fill="#ffbfd3" />
        <ellipse cx="142" cy="196" rx="22" ry="18" fill={`url(#fur-${uid})`} />
        <ellipse cx="142" cy="198" rx="12" ry="10" fill="#ffbfd3" />

        {/* Body */}
        <ellipse cx="110" cy="154" rx="46" ry="48" fill={`url(#fur-${uid})`} />
        <ellipse cx="110" cy="158" rx="28" ry="30" fill={`url(#muzzle-${uid})`} />

        {/* Left Arm */}
        <g className={hugging ? 'teddy-hug-left' : waveClass}>
          <ellipse
            cx="52"
            cy="126"
            rx="16"
            ry="28"
            transform="rotate(34 52 126)"
            fill={`url(#fur-${uid})`}
          />
        </g>

        {/* Right Arm */}
        <g className={hugging ? 'teddy-hug-right' : dancing ? 'teddy-dance-right' : ''}>
          <ellipse
            cx="168"
            cy="136"
            rx="16"
            ry="28"
            transform="rotate(-28 168 136)"
            fill={`url(#fur-${uid})`}
          />
        </g>

        {/* Head */}
        <circle cx="110" cy="78" r="46" fill={`url(#fur-${uid})`} />
        <ellipse cx="110" cy="90" rx="22" ry="17" fill={`url(#muzzle-${uid})`} />

        {/* Expressive Eyes with Blink + Cursor Follow */}
        {isBlinking ? (
          <>
            <path d="M86 72 Q92 77 98 72" fill="none" stroke="#2d1726" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M122 72 Q128 77 134 72" fill="none" stroke="#2d1726" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="92" cy="72" r="6" fill="#2d1726" />
            <circle cx={90.8 + pupilOffset.x} cy={70 + pupilOffset.y} r="2.1" fill="#ffffff" />
            <circle cx="128" cy="72" r="6" fill="#2d1726" />
            <circle cx={126.8 + pupilOffset.x} cy={70 + pupilOffset.y} r="2.1" fill="#ffffff" />
          </>
        )}

        {/* Rosy Blush */}
        <ellipse cx="77" cy="84" rx="8.5" ry="5" fill="#ff9ebb" opacity={isClickedWave ? 0.9 : 0.65} />
        <ellipse cx="143" cy="84" rx="8.5" ry="5" fill="#ff9ebb" opacity={isClickedWave ? 0.9 : 0.65} />

        {/* Nose & Smile */}
        <ellipse cx="110" cy="84" rx="6.5" ry="4.5" fill="#59303f" />
        <path
          d="M102 93 Q110 100 118 93"
          fill="none"
          stroke="#59303f"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Signature Pink Bow */}
        <path d="M110 120 L90 109 L90 131 Z" fill={`url(#bow-${uid})`} />
        <path d="M110 120 L130 109 L130 131 Z" fill={`url(#bow-${uid})`} />
        <circle cx="110" cy="120" r="5.5" fill="#fff5ea" />

        {holdingHeart && (
          <path
            d="M110,174 C110,174 84,156 84,142 C84,133 92,127 101,131 C106,133 109,137 110,141 C111,137 114,133 119,131 C128,127 136,133 136,142 C136,156 110,174 110,174 Z"
            fill="#ff6f9c"
          />
        )}

        {holdingLetter && (
          <g transform="translate(82, 134)">
            <rect width="56" height="38" rx="6" fill="#fff9f5" stroke="#ff9ebb" strokeWidth="2" />
            <path d="M2 2 L28 22 L54 2" fill="none" stroke="#ff9ebb" strokeWidth="2" />
            <circle cx="28" cy="21" r="4.5" fill="#ff6f9c" />
          </g>
        )}
      </svg>
    </div>
  );
}
