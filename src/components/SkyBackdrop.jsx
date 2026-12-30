import React from 'react';

const SPARKLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 31 + 5) % 96}%`,
  top: `${(i * 19 + 7) % 90}%`,
  delay: `${(i % 6) * 0.5}s`,
}));

const BUTTERFLIES = [
  { id: 1, left: '12%', top: '24%', delay: '0s' },
  { id: 2, left: '82%', top: '32%', delay: '-5s' },
  { id: 3, left: '22%', top: '68%', delay: '-9s' },
];

export default function SkyBackdrop() {
  return (
    <div className="wonderland-sky" aria-hidden="true">
      <div
        className="sky-cloud-puff"
        style={{ width: '320px', height: '100px', top: '10%', left: '5%' }}
      />
      <div
        className="sky-cloud-puff"
        style={{ width: '380px', height: '120px', top: '38%', right: '4%', animationDelay: '-8s' }}
      />
      <div
        className="sky-cloud-puff"
        style={{ width: '300px', height: '95px', top: '72%', left: '12%', animationDelay: '-4s' }}
      />

      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className="sky-sparkle"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        >
          ✦
        </span>
      ))}

      {BUTTERFLIES.map((b) => (
        <span
          key={b.id}
          className="sky-butterfly"
          style={{ left: b.left, top: b.top, animationDelay: b.delay }}
        >
          🦋
        </span>
      ))}
    </div>
  );
}
