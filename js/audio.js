// Audio management system
class AudioManager {
  constructor() {
    this.sounds = {};
    this.settings = {
      soundEnabled: true,
      musicEnabled: true,
      vibrationEnabled: true
    };

    // Web Audio API context
    this.audioContext = null;

    // Initialize audio context on user interaction (required by browsers)
    this.initialized = false;
  }

  // Initialize audio context (must be called after user interaction)
  init() {
    if (this.initialized) return;

    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
      console.log('Audio initialized');
    } catch (e) {
      console.warn('Web Audio API not supported:', e);
    }
  }

  // Load settings from localStorage
  loadSettings() {
    try {
      const saved = localStorage.getItem('audioSettings');
      if (saved) {
        this.settings = JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Could not load audio settings:', e);
    }
  }

  // Save settings to localStorage
  saveSettings() {
    try {
      localStorage.setItem('audioSettings', JSON.stringify(this.settings));
    } catch (e) {
      console.warn('Could not save audio settings:', e);
    }
  }

  // Toggle sound effects
  toggleSound(enabled) {
    this.settings.soundEnabled = enabled;
    this.saveSettings();
  }

  // Toggle music
  toggleMusic(enabled) {
    this.settings.musicEnabled = enabled;
    this.saveSettings();
  }

  // Toggle vibration
  toggleVibration(enabled) {
    this.settings.vibrationEnabled = enabled;
    this.saveSettings();
  }

  // Play a sound effect using Web Audio API (procedurally generated)
  playSound(type) {
    if (!this.settings.soundEnabled || !this.audioContext) return;

    try {
      const now = this.audioContext.currentTime;

      switch (type) {
        case 'tap':
          this.playTap(now);
          break;
        case 'select':
          this.playSelect(now);
          break;
        case 'tick':
          this.playTick(now);
          break;
        case 'hit':
          this.playHit(now);
          break;
        case 'heavy-hit':
          this.playHeavyHit(now);
          break;
        case 'light-hit':
          this.playLightHit(now);
          break;
        case 'victory':
          this.playVictory(now);
          break;
        case 'defeat':
          this.playDefeat(now);
          break;
        case 'round-start':
          this.playRoundStart(now);
          break;
        case 'ko':
          this.playKO(now);
          break;
        default:
          console.warn('Unknown sound type:', type);
      }
    } catch (e) {
      console.warn('Error playing sound:', e);
    }
  }

  // Button tap sound
  playTap(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 400;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

    oscillator.start(time);
    oscillator.stop(time + 0.1);
  }

  // Character select sound
  playSelect(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(600, time);
    oscillator.frequency.exponentialRampToValueAtTime(800, time + 0.1);
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.2, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.15);

    oscillator.start(time);
    oscillator.stop(time + 0.15);
  }

  // Timer tick sound
  playTick(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'square';

    gainNode.gain.setValueAtTime(0.1, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.05);

    oscillator.start(time);
    oscillator.stop(time + 0.05);
  }

  // Normal hit sound
  playHit(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filterNode = this.audioContext.createBiquadFilter();

    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = 200;
    oscillator.type = 'sawtooth';

    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(2000, time);
    filterNode.frequency.exponentialRampToValueAtTime(100, time + 0.2);

    gainNode.gain.setValueAtTime(0.3, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.2);

    oscillator.start(time);
    oscillator.stop(time + 0.2);
  }

  // Heavy hit sound (Rock moves)
  playHeavyHit(time) {
    // Create multiple oscillators for a richer sound
    for (let i = 0; i < 3; i++) {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      const filterNode = this.audioContext.createBiquadFilter();

      oscillator.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = 80 + (i * 20);
      oscillator.type = 'sawtooth';

      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(1000, time);
      filterNode.frequency.exponentialRampToValueAtTime(50, time + 0.3);

      gainNode.gain.setValueAtTime(0.4 / (i + 1), time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

      oscillator.start(time + (i * 0.01));
      oscillator.stop(time + 0.3);
    }
  }

  // Light hit sound (Scissors moves)
  playLightHit(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(1200, time);
    oscillator.frequency.exponentialRampToValueAtTime(800, time + 0.1);
    oscillator.type = 'triangle';

    gainNode.gain.setValueAtTime(0.2, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.1);

    oscillator.start(time);
    oscillator.stop(time + 0.1);
  }

  // Victory fanfare
  playVictory(time) {
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = freq;
      oscillator.type = 'sine';

      const startTime = time + (i * 0.15);
      gainNode.gain.setValueAtTime(0.3, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    });
  }

  // Defeat sound
  playDefeat(time) {
    const notes = [523.25, 493.88, 440.00, 392.00]; // C5, B4, A4, G4 (descending)
    notes.forEach((freq, i) => {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = freq;
      oscillator.type = 'sine';

      const startTime = time + (i * 0.15);
      gainNode.gain.setValueAtTime(0.2, startTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + 0.3);

      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    });
  }

  // Round start chime
  playRoundStart(time) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(880, time);
    oscillator.frequency.setValueAtTime(1174.66, time + 0.1);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, time);
    gainNode.gain.setValueAtTime(0.3, time + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.3);

    oscillator.start(time);
    oscillator.stop(time + 0.3);
  }

  // K.O. sound effect
  playKO(time) {
    // Dramatic descending sound
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filterNode = this.audioContext.createBiquadFilter();

    oscillator.connect(filterNode);
    filterNode.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(800, time);
    oscillator.frequency.exponentialRampToValueAtTime(100, time + 0.5);
    oscillator.type = 'sawtooth';

    filterNode.type = 'lowpass';
    filterNode.frequency.setValueAtTime(2000, time);
    filterNode.frequency.exponentialRampToValueAtTime(200, time + 0.5);

    gainNode.gain.setValueAtTime(0.4, time);
    gainNode.gain.exponentialRampToValueAtTime(0.01, time + 0.5);

    oscillator.start(time);
    oscillator.stop(time + 0.5);
  }

  // Vibrate the device
  vibrate(pattern = 50) {
    if (!this.settings.vibrationEnabled) return;

    if ('vibrate' in navigator) {
      navigator.vibrate(pattern);
    }
  }

  // Vibrate patterns for different actions
  vibrateTap() {
    this.vibrate(10);
  }

  vibrateSelect() {
    this.vibrate(20);
  }

  vibrateHit() {
    this.vibrate(30);
  }

  vibrateHeavyHit() {
    this.vibrate([50, 30, 50]);
  }

  vibrateVictory() {
    this.vibrate([100, 50, 100, 50, 200]);
  }

  vibrateDefeat() {
    this.vibrate([200, 100, 200]);
  }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { AudioManager };
}
