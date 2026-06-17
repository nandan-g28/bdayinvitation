/**
 * Web Audio API synthesizer for premium UI sound effects.
 * Avoids loading latency, asset failures, and handles browser permissions on click.
 */

export function playChime() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // A magical, sparkling rising pentatonic scale (C5, D5, E5, G5, A5, C6, D6, E6, G6, A6, C7)
    const freqs = [
      523.25, // C5
      587.33, // D5
      659.25, // E5
      783.99, // G5
      880.00, // A5
      1046.50, // C6
      1174.66, // D6
      1318.51, // E6
      1567.98, // G6
      1760.00, // A6
      2093.00  // C7
    ];
    
    freqs.forEach((freq, index) => {
      const startTime = now + index * 0.06; // fast chime arpeggio
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      // Triangle wave gives a soft, warm chime-like tone
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, startTime);
      
      // Specular vibrato/detune for a magical sparkle feel
      osc.detune.setValueAtTime(0, startTime);
      osc.detune.linearRampToValueAtTime(12, startTime + 0.4);
      
      // Volume envelope: sharp attack, long fade
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.08, startTime + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.5);
      
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + 0.55);
    });
  } catch (error) {
    console.warn("Failed to play synthesized chime sound:", error);
  }
}

export function playPopper() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // 1. Generate low-passed white noise for the "shhh" pop blast
    const sampleRate = ctx.sampleRate;
    const bufferSize = sampleRate * 0.2; // 200ms of noise
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.setValueAtTime(800, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(200, now + 0.18);
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.35, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    // 2. Generate a sine frequency sweep for the low-frequency "thump"
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.12);
    
    oscGain.gain.setValueAtTime(0.5, now);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    
    // Start both simultaneously
    noiseSource.start(now);
    noiseSource.stop(now + 0.2);
    
    osc.start(now);
    osc.stop(now + 0.18);
  } catch (error) {
    console.warn("Failed to play synthesized popper sound:", error);
  }
}
