/** Quiet UI tick for buttons and theme toggles (Web Audio API, no files). */

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

class UiClickSound {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  muted = false;

  unlock() {
    if (typeof window === "undefined") return;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as WebkitWindow).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const sr = this.ctx.sampleRate;
      const len = Math.floor(sr * 0.15);
      this.noiseBuf = this.ctx.createBuffer(1, len, sr);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
  }

  /** Mouse / button press: short mechanical tick (swarm-style). */
  playPress() {
    if (this.muted || !this.ctx || !this.noiseBuf) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;

    const tick = (
      when: number,
      freq: number,
      q: number,
      vel: number,
      len: number
    ) => {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuf!;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = freq;
      bp.Q.value = q;
      const g = ctx.createGain();
      g.connect(ctx.destination);
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(vel, when + 0.0008);
      g.gain.exponentialRampToValueAtTime(0.0001, when + len);
      src.connect(bp);
      bp.connect(g);
      src.start(when);
      src.stop(when + len + 0.02);
    };

    tick(t + 0.004, 2400, 4, 0.22, 0.012);
    tick(t + 0.006, 750, 2, 0.11, 0.02);
    tick(t + 0.062, 3100, 4, 0.09, 0.008);
  }
}

export const uiClickSound = new UiClickSound();