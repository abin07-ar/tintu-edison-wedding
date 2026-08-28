/**
 * TINTU SIMON & EDISON LUXURY CHRISTIAN WEDDING
 * Ambient Audio Player & Synthesized Sacred Wedding Hymn
 */

const WeddingAudioPlayer = (function () {
  let isPlaying = false;
  let audioCtx = null;
  let synthInterval = null;
  let isMuted = false;
  let volume = 0.45;

  // Notes frequencies in Hz
  const NOTES = {
    'D4': 293.66, 'E4': 329.63, 'F#4': 369.99, 'G4': 392.00, 'A4': 440.00, 'B4': 493.88, 'C#5': 554.37,
    'D5': 587.33, 'E5': 659.25, 'F#5': 739.99, 'G5': 783.99, 'A5': 880.00, 'B5': 987.77,
    'D3': 146.83, 'A2': 110.00, 'B2': 123.47, 'F#2': 92.50, 'G2': 98.00, 'A3': 220.00, 'F#3': 185.00
  };

  // Sacred Hymn / Canon chord progression and piano melody
  const MELODY_SEQUENCE = [
    { bass: 'D3', chords: ['F#4', 'A4', 'D5'], note: 'F#5', duration: 1.2 },
    { bass: 'A2', chords: ['E4', 'A4', 'C#5'], note: 'E5', duration: 1.2 },
    { bass: 'B2', chords: ['D4', 'F#4', 'B4'], note: 'D5', duration: 1.2 },
    { bass: 'F#2', chords: ['C#4', 'F#4', 'A4'], note: 'C#5', duration: 1.2 },
    { bass: 'G2', chords: ['D4', 'G4', 'B4'], note: 'B4', duration: 1.2 },
    { bass: 'D3', chords: ['D4', 'F#4', 'A4'], note: 'A4', duration: 1.2 },
    { bass: 'G2', chords: ['D4', 'G4', 'B4'], note: 'B4', duration: 1.2 },
    { bass: 'A2', chords: ['E4', 'A4', 'C#5'], note: 'C#5', duration: 1.2 }
  ];

  let currentNoteIdx = 0;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  // Play a soft acoustic piano-like harmonic tone
  function playPianoTone(freq, time, duration, gainLevel = 0.3) {
    if (!audioCtx || !freq) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    // Soft warm sound filter
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, time);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(gainLevel * volume, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Play a rich violin/string pad chord
  function playStringPad(freq, time, duration, gainLevel = 0.15) {
    if (!audioCtx || !freq) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(gainLevel * volume, time + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Play church chime
  function playChurchBellChime() {
    initAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const chimeFreqs = [523.25, 659.25, 783.99, 1046.50]; // C Major sacred chime

    chimeFreqs.forEach((freq, idx) => {
      const time = now + (idx * 0.28);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(0.35 * volume, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.5);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(time);
      osc.stop(time + 2.6);
    });
  }

  function scheduleMelodyStep() {
    if (!isPlaying || !audioCtx) return;

    const step = MELODY_SEQUENCE[currentNoteIdx];
    const now = audioCtx.currentTime;

    // Bass note
    if (step.bass && NOTES[step.bass]) {
      playStringPad(NOTES[step.bass], now, step.duration * 1.5, 0.25);
    }

    // Chords
    if (step.chords) {
      step.chords.forEach(cNote => {
        if (NOTES[cNote]) {
          playPianoTone(NOTES[cNote], now + 0.05, step.duration, 0.12);
        }
      });
    }

    // Lead melody note
    if (step.note && NOTES[step.note]) {
      playPianoTone(NOTES[step.note], now, step.duration * 1.2, 0.3);
    }

    currentNoteIdx = (currentNoteIdx + 1) % MELODY_SEQUENCE.length;
  }

  function startMusic() {
    initAudioContext();
    if (isPlaying) return;
    isPlaying = true;

    const widget = document.getElementById('audio-player-widget');
    const toggleBtn = document.getElementById('music-toggle-btn');
    if (widget) widget.classList.add('playing');
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';

    scheduleMelodyStep();
    if (synthInterval) clearInterval(synthInterval);
    synthInterval = setInterval(scheduleMelodyStep, 1200);
  }

  function stopMusic() {
    isPlaying = false;
    if (synthInterval) {
      clearInterval(synthInterval);
      synthInterval = null;
    }
    const widget = document.getElementById('audio-player-widget');
    const toggleBtn = document.getElementById('music-toggle-btn');
    if (widget) widget.classList.remove('playing');
    if (toggleBtn) toggleBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
  }

  function toggle() {
    if (isPlaying) {
      stopMusic();
    } else {
      startMusic();
    }
  }

  return {
    start: startMusic,
    stop: stopMusic,
    toggle: toggle,
    playChime: playChurchBellChime,
    isPlaying: () => isPlaying
  };
})();
