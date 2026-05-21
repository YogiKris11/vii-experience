class SoundEngine {
  private ctx: AudioContext | null = null;
  
  // Drone and foundation nodes
  private subBassOsc: OscillatorNode | null = null;
  private subBassGain: GainNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientOsc: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;
  
  // Master nodes
  private masterGain: GainNode | null = null;
  private distortionNode: WaveShaperNode | null = null;

  // State
  private initialized = false;
  private activeChamber = 0;
  private currentFrequency = 0;
  private isMuted = false;

  constructor() {
    // Audio Context is initialized lazily upon first interaction
  }

  public init() {
    if (this.initialized) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) {
        console.warn("Web Audio API not supported in this browser.");
        return;
      }

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);

      // Create Distortion for Collapse states
      this.distortionNode = this.ctx.createWaveShaper();
      this.distortionNode.curve = this.makeDistortionCurve(0);
      this.distortionNode.oversample = '4x';

      // Connect Master chain
      this.distortionNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.setupSubBass();
      this.setupAmbientDrone();
      this.initialized = true;

      // Resume context if suspended
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    } catch (e) {
      console.error("Failed to initialize Sound Engine:", e);
    }
  }

  private makeDistortionCurve(amount: number) {
    const k = typeof amount === 'number' ? amount : 50;
    const n_samples = 44100;
    const curve = new Float32Array(n_samples);
    const deg = Math.PI / 180;
    for (let i = 0; i < n_samples; ++i) {
      const x = (i * 2) / n_samples - 1;
      curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  private setupSubBass() {
    if (!this.ctx || !this.distortionNode) return;

    // Sub-bass felt foundation: 28Hz Sine
    this.subBassOsc = this.ctx.createOscillator();
    this.subBassOsc.type = 'sine';
    this.subBassOsc.frequency.setValueAtTime(28, this.ctx.currentTime);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(80, this.ctx.currentTime);

    this.subBassGain = this.ctx.createGain();
    this.subBassGain.gain.setValueAtTime(0.4, this.ctx.currentTime);

    this.subBassOsc.connect(lowpass);
    lowpass.connect(this.subBassGain);
    this.subBassGain.connect(this.distortionNode);
    this.subBassOsc.start();
  }

  private setupAmbientDrone() {
    if (!this.ctx || !this.distortionNode) return;

    // Ambient floating harmonic drone
    this.ambientOsc = this.ctx.createOscillator();
    this.ambientOsc.type = 'triangle';
    this.ambientOsc.frequency.setValueAtTime(110, this.ctx.currentTime); // A2 tone

    this.ambientFilter = this.ctx.createBiquadFilter();
    this.ambientFilter.type = 'bandpass';
    this.ambientFilter.frequency.setValueAtTime(200, this.ctx.currentTime);
    this.ambientFilter.Q.setValueAtTime(2, this.ctx.currentTime);

    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(0.12, this.ctx.currentTime);

    this.ambientOsc.connect(this.ambientFilter);
    this.ambientFilter.connect(this.ambientGain);
    this.ambientGain.connect(this.distortionNode);
    this.ambientOsc.start();

    // Subtle drift LFO
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.1, this.ctx.currentTime); // 0.1 Hz

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(50, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(this.ambientFilter.frequency);
    lfo.start();
  }

  // Set the current chamber's sound signature
  public setChamber(chamberIndex: number) {
    this.activeChamber = chamberIndex;
    if (!this.ctx || !this.initialized) {
      this.init();
    }
    if (!this.ctx) return;

    const time = this.ctx.currentTime;
    
    // Adjust base drone and filter parameters based on Chamber Identity
    if (this.ambientOsc && this.ambientFilter && this.ambientGain && this.subBassGain) {
      switch (chamberIndex) {
        case 1: // Identity - high ringing harmonics
          this.ambientOsc.frequency.exponentialRampToValueAtTime(220, time + 2); // A3
          this.ambientFilter.frequency.exponentialRampToValueAtTime(800, time + 2);
          this.ambientGain.gain.linearRampToValueAtTime(0.08, time + 1);
          this.subBassGain.gain.linearRampToValueAtTime(0.4, time + 1);
          break;
        case 2: // Consumption - metallic, cold
          this.ambientOsc.frequency.exponentialRampToValueAtTime(146.83, time + 2); // D3
          this.ambientFilter.frequency.exponentialRampToValueAtTime(500, time + 2);
          this.ambientGain.gain.linearRampToValueAtTime(0.06, time + 1);
          this.subBassGain.gain.linearRampToValueAtTime(0.3, time + 1);
          break;
        case 3: // Stimulation - soft, warm strings
          this.ambientOsc.frequency.exponentialRampToValueAtTime(164.81, time + 3); // E3
          this.ambientFilter.frequency.exponentialRampToValueAtTime(300, time + 3);
          this.ambientGain.gain.linearRampToValueAtTime(0.18, time + 2);
          this.subBassGain.gain.linearRampToValueAtTime(0.5, time + 2);
          break;
        case 4: // Comparison - detuned dual tones
          this.ambientOsc.frequency.exponentialRampToValueAtTime(130.81, time + 2); // C3
          this.ambientFilter.frequency.exponentialRampToValueAtTime(400, time + 2);
          this.ambientGain.gain.linearRampToValueAtTime(0.08, time + 1.5);
          this.subBassGain.gain.linearRampToValueAtTime(0.35, time + 1.5);
          break;
        case 5: // Overload - dense and noisy
          this.ambientOsc.frequency.exponentialRampToValueAtTime(293.66, time + 1.5); // D4
          this.ambientFilter.frequency.exponentialRampToValueAtTime(1200, time + 1.5);
          this.ambientFilter.Q.exponentialRampToValueAtTime(6, time + 1);
          this.ambientGain.gain.linearRampToValueAtTime(0.2, time + 1);
          this.subBassGain.gain.linearRampToValueAtTime(0.6, time + 1);
          break;
        case 6: // Reaction - high-tension, high sub-bass
          this.ambientOsc.frequency.exponentialRampToValueAtTime(98, time + 1); // G2
          this.ambientFilter.frequency.exponentialRampToValueAtTime(150, time + 1);
          this.ambientGain.gain.linearRampToValueAtTime(0.05, time + 0.5);
          this.subBassGain.gain.linearRampToValueAtTime(0.7, time + 0.5);
          break;
        case 7: // Escape - distant fading ambient
          this.ambientOsc.frequency.exponentialRampToValueAtTime(110, time + 4); // A2
          this.ambientFilter.frequency.exponentialRampToValueAtTime(100, time + 4);
          this.ambientGain.gain.linearRampToValueAtTime(0.02, time + 4);
          this.subBassGain.gain.linearRampToValueAtTime(0.15, time + 4);
          break;
        default:
          break;
      }
    }
  }

  // Modulate filters based on mouse speed
  public updateVelocity(velocity: number) {
    if (!this.ctx || !this.initialized || !this.ambientFilter) return;

    const time = this.ctx.currentTime;
    const clampedSpeed = Math.min(Math.max(velocity, 0), 100); // normalized speed
    
    // Scale speed to bandpass center frequency: higher speed shifts pitch slightly higher
    const targetFreq = 150 + clampedSpeed * 8;
    this.ambientFilter.frequency.setValueAtTime(targetFreq, time);
  }

  // Modulate distortion / frequency amplitude based on the hidden meter (0 to 100)
  public setFrequency(meter: number) {
    this.currentFrequency = meter;
    if (!this.ctx || !this.initialized || !this.distortionNode || !this.masterGain) return;

    const time = this.ctx.currentTime;
    const distAmount = Math.max(0, (meter - 40) * 1.5); // distortion starts bleeding in above 40
    
    this.distortionNode.curve = this.makeDistortionCurve(distAmount);

    // Increase total master volume slightly under pressure, then collapse
    if (meter > 90) {
      // approaching structural collapse
      this.masterGain.gain.linearRampToValueAtTime(0.5, time + 0.1);
    } else {
      const targetGain = 0.25 + (meter / 100) * 0.15;
      this.masterGain.gain.setValueAtTime(targetGain, time);
    }
  }

  // Silence is weaponized (Epilogue, collapses)
  public setSilence(active: boolean, duration = 0.5) {
    if (!this.ctx || !this.initialized || !this.masterGain) return;

    const time = this.ctx.currentTime;
    if (active) {
      this.masterGain.gain.linearRampToValueAtTime(0, time + duration);
    } else {
      const baseGain = 0.3 + (this.currentFrequency / 100) * 0.1;
      this.masterGain.gain.linearRampToValueAtTime(baseGain, time + duration);
    }
  }

  // --- Reactive Tones / UI triggers ---

  // Chamber 1: Radially symmetric glass resonance
  public playGlassResonance(freq = 440) {
    if (!this.ctx || !this.initialized || !this.distortionNode) return;

    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0, time);
    gain.gain.linearRampToValueAtTime(0.15, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.8); // elegant tuning fork decay

    osc.connect(gain);
    gain.connect(this.distortionNode);
    osc.start();
    osc.stop(time + 2);
  }

  // Chamber 2: Satisfying mechanical/metal ticks
  public playTick(frequency = 1200, decay = 0.05) {
    if (!this.ctx || !this.initialized || !this.distortionNode) return;

    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, time);

    gain.gain.setValueAtTime(0.0, time);
    gain.gain.linearRampToValueAtTime(0.12, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + decay);

    osc.connect(gain);
    gain.connect(this.distortionNode);
    osc.start();
    osc.stop(time + decay + 0.1);
  }

  // Chamber 3: Intimacy breathing sound sweep
  public playBreathSwell(isInhale: boolean) {
    if (!this.ctx || !this.initialized || !this.distortionNode) return;

    const time = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(130, time); // Low cellos

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isInhale ? 100 : 300, time);
    filter.frequency.exponentialRampToValueAtTime(isInhale ? 350 : 100, time + 1.8);

    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.8);
    gain.gain.linearRampToValueAtTime(0, time + 1.8);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.distortionNode);
    osc.start();
    osc.stop(time + 2);
  }

  // Chamber 4: Comparative identical tones playing out of phase (dissonance)
  public playPhaseDissonance(freq = 220, detune = 4) {
    if (!this.ctx || !this.initialized || !this.distortionNode) return;

    const time = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq + detune, time); // Detuned tone

    gain.gain.setValueAtTime(0.0, time);
    gain.gain.linearRampToValueAtTime(0.08, time + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 1.5);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.distortionNode);

    osc1.start();
    osc2.start();
    osc1.stop(time + 1.8);
    osc2.stop(time + 1.8);
  }

  // Chamber 6: High velocity impact glass break
  public playShatter() {
    if (!this.ctx || !this.initialized || !this.distortionNode) return;

    const time = this.ctx.currentTime;

    // High velocity white noise shatter + low boom
    const bufferSize = this.ctx.sampleRate * 0.5; // 0.5s duration
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(1500, time);
    highpass.frequency.exponentialRampToValueAtTime(8000, time + 0.4);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.2, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.45);

    noise.connect(highpass);
    highpass.connect(gain);
    gain.connect(this.distortionNode);
    noise.start();

    // Low boom oscillator
    const boom = this.ctx.createOscillator();
    const boomGain = this.ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(70, time);
    boom.frequency.exponentialRampToValueAtTime(20, time + 0.5);

    boomGain.gain.setValueAtTime(0.5, time);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.5);

    boom.connect(boomGain);
    boomGain.connect(this.distortionNode);
    boom.start();
    boom.stop(time + 0.6);
  }
}

// Singleton pattern so the entire app accesses the exact same synthesizer node setup
export const sound = new SoundEngine();
