/**
 * Persistent background music controller backed by the exact uploaded audio track.
 * Uses a single HTMLAudioElement instance so music continues smoothly across
 * scrolling and section interactions without ever restarting.
 * Tuned for iOS Safari (read-only volume, touch-gesture play) and desktop browsers.
 */
const TARGET_VOLUME = 0.55;
const TRACK_SRC = '/audio/wedding-theme.m4a';

class WeddingAudioController {
  constructor() {
    this.audio = null;
    this.fadeRaf = 0;
    this.isMuted = false;
    this.hasStarted = false;
    this.canControlVolume = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(isPlaying) {
    this.listeners.forEach((fn) => fn(isPlaying));
  }

  detectVolumeControl(audio) {
    if (this.canControlVolume !== null) return this.canControlVolume;
    try {
      const prev = audio.volume;
      const testVal = prev === 0.5 ? 0.45 : 0.5;
      audio.volume = testVal;
      this.canControlVolume = Math.abs(audio.volume - testVal) < 0.02;
      audio.volume = prev;
    } catch {
      this.canControlVolume = false;
    }
    return this.canControlVolume;
  }

  ensureAudio() {
    if (this.audio || typeof window === 'undefined') return this.audio;
    const audio = new Audio(TRACK_SRC);
    audio.loop = true;
    audio.preload = 'auto';
    audio.playsInline = true;
    audio.setAttribute('playsinline', '');
    audio.setAttribute('webkit-playsinline', '');

    if (this.detectVolumeControl(audio)) {
      audio.volume = 0;
    }

    // Fallback loop guard in case an older mobile browser ignores loop=true on m4a
    audio.addEventListener('ended', () => {
      if (!this.isMuted) {
        audio.currentTime = 0;
        const p = audio.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
    });

    // Keep UI synced if iOS Control Center or lock screen pauses playback
    audio.addEventListener('pause', () => {
      if (!this.fadeRaf && !this.isMuted) {
        this.isMuted = true;
        this.notify(false);
      }
    });

    audio.addEventListener('play', () => {
      this.isMuted = false;
      this.notify(true);
    });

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

    if (!this.detectVolumeControl(audio)) {
      if (onDone) onDone();
      return;
    }

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 2);
      try {
        audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));
      } catch {
        // Ignore read-only volume platforms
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

    if (!this.hasStarted && this.detectVolumeControl(audio)) {
      audio.volume = 0;
    }

    const playPromise = audio.play();
    this.hasStarted = true;
    this.fadeVolume(TARGET_VOLUME, 1000);

    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        this.isMuted = true;
        this.notify(false);
        if (onBlocked) onBlocked();
      });
    }
  }

  toggleMute() {
    const audio = this.ensureAudio();
    if (!audio) return false;

    if (!this.isMuted && !audio.paused) {
      this.isMuted = true;
      this.fadeVolume(0, 220, () => {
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
      playPromise.catch(() => {
        this.isMuted = true;
        this.notify(false);
      });
    }
    return true;
  }
}

export const ambientAudio = new WeddingAudioController();
