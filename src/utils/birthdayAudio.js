/**
 * Singleton background music controller for public/music/birthday-song.mp3.
 * Ensures only one HTMLAudioElement exists across all scenes and interactions,
 * attempts immediate autoplay, and falls back to starting on first user gesture.
 */
let audioInstance = null;
let isInitialized = false;
let hasStarted = false;

function getAudio() {
  if (audioInstance) return audioInstance;

  const src = `${import.meta.env.BASE_URL}music/birthday-song.mp3`;
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = 0.45;
  audio.playsInline = true;

  audio.addEventListener('error', () => {
    // Handle missing or unreadable audio gracefully without breaking the UI
    hasStarted = false;
  });

  audioInstance = audio;
  return audioInstance;
}

export function initBirthdayMusic() {
  if (isInitialized || typeof window === 'undefined') return () => {};
  isInitialized = true;

  const audio = getAudio();
  const events = ['pointerdown', 'touchstart', 'click', 'keydown'];

  const removeUnlockListeners = () => {
    events.forEach((evt) => {
      window.removeEventListener(evt, tryPlay, true);
    });
  };

  function tryPlay() {
    if (hasStarted && !audio.paused) {
      removeUnlockListeners();
      return;
    }

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          hasStarted = true;
          removeUnlockListeners();
        })
        .catch(() => {
          // Autoplay blocked by browser policy; keep first-interaction listeners active
        });
    }
  }

  // Attempt immediate autoplay on page open
  tryPlay();

  // If blocked, start on the visitor's first interaction anywhere on the page
  events.forEach((evt) => {
    window.addEventListener(evt, tryPlay, { capture: true, passive: true });
  });

  return () => {
    removeUnlockListeners();
  };
}
