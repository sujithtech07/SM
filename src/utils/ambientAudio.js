/**
 * Persistent background music controller backed by the exact uploaded audio track.
 * Uses a single HTMLAudioElement instance so music continues smoothly across
 * scrolling and section interactions without ever restarting.
 */
const TARGET_VOLUME = 0.55;
const TRACK_SRC = '/audio/wedding-theme.m4a';

class WeddingAudioController {
  constructor() {
    this.audio = null;
    this.fadeRaf = 0;
    this.isMuted = false;
    this.hasStarted = false;
  }

  ensureAudio() {
    if (this.audio || typeof window === 'undefined') return this.audio;
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.playsInline = true;
    try {
      audio.volume = 0;
    } catch {
      // iOS Safari treats volume as read-only
    }
    this.audio = audio;
    return audio;
  }

  fadeVolume(target, durationMs = 900, onDone) {
    const audio = this.audio;
    if (!audio) return;
    if (this.fadeRaf) {
      cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = 0;
    }

    const startVol = typeof audio.volume === 'number' ? audio.volume : target;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2);
      try {
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      } catch {
        // Ignore read-only volume platforms (e.g., iOS Safari)
      }
      if (progress < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else {
        this.fadeRaf = 0;
        if (onDone) onDone();
      }
    };

    this.fadeRaf = requestAnimationFrame(step);
  }

  /**
   * Starts playback synchronously inside a user-gesture handler ("Open Invitation").
   * Never resets currentTime if already started.
   */
  start(onBlocked) {
    const audio = this.ensureAudio();
    if (!audio) return;

    this.isMuted = false;
    audio.muted = false;

    if (this.hasStarted && !audio.paused) {
      return;
    }

    if (!this.hasStarted) {
      try {
        audio.volume = 0;
      } catch {
        // ignore
      }
    }

    const playPromise = audio.play();
    this.hasStarted = true;
    this.fadeVolume(TARGET_VOLUME, 1000);

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.isMuted = true;
        if (onBlocked) onBlocked();
      });
    }
  }

  toggleMute() {
    const audio = this.ensureAudio();
    if (!audio) return false;

    if (!this.isMuted && !audio.paused) {
      this.isMuted = true;
      this.fadeVolume(0, 260, () => {
        audio.muted = true;
        audio.pause();
      });
      return false;
    }

    this.isMuted = false;
    audio.muted = false;
    const playPromise = audio.play();
    this.hasStarted = true;
    this.fadeVolume(TARGET_VOLUME, 450);

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {});
    }
    return true;
  }
}

export const ambientAudio = new WeddingAudioController();
