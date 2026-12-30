import React, { useState } from 'react';
import PlushTeddy from './PlushTeddy';

const EXACT_HINDI_LETTER = `Hey Shruti! 💗

Janamdin ki bahut bahut badhaiiii! 🎂

Umeed hai tumhara aaj ka din dher saari
khushiyon, pyaari si smiles aur khoobsurat
surprises se bhara ho.

Tum hamesha aise hi muskurati raho,
khush raho aur apni pyari si personality
se sabke chehron par smile laati raho.

Tum duniya ki saari achhi cheezon ki
haqdaar ho. Aaj ka din sirf tumhara hai,
toh khoob enjoy karna!

Tumhare liye dher saari good wishes,
ek bada sa hug aur bahut saara pyaar! 🧸💕

Tumhara,
Ayush ❤️`;

export default function AyushLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="teddy-letter-scene" aria-label="Ayush ki taraf se ek chhoti si baat">
      <div className="scene-header">
        <h2 className="scene-title">Ayush ki taraf se ek chhoti si baat</h2>
      </div>

      {!isOpen ? (
        <div className="teddy-letter-prompt">
          <PlushTeddy size={170} holdingLetter />
          <button
            type="button"
            className="letter-pill-cta"
            onClick={() => setIsOpen(true)}
            aria-label="Open letter from Ayush"
          >
            Tap to open Ayush’s letter
          </button>
        </div>
      ) : (
        <article className="handwritten-letter">
          <div className="handwritten-letter-body">{EXACT_HINDI_LETTER}</div>
        </article>
      )}
    </section>
  );
}
