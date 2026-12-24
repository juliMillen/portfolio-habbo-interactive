import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SoundService {
  private audioCtx: AudioContext | null = null;
  enabled = true;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtor) return null;
      this.audioCtx = new AudioCtor();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    endFreq?: number
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        now + duration
      );
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  playStep(): void {
    if (!this.enabled) return;
    this.playTone(210 + Math.random() * 45, 0.055, 'triangle', 0.03, 120);
  }

  playClickTile(): void {
    if (!this.enabled) return;
    this.playTone(520, 0.06, 'square', 0.025, 620);
  }

  playOpenWindow(): void {
    if (!this.enabled) return;
    this.playTone(440, 0.075, 'triangle', 0.045, 660);
    setTimeout(() => this.playTone(660, 0.09, 'triangle', 0.04, 784), 60);
  }

  playSpeech(): void {
    if (!this.enabled) return;
    this.playTone(620, 0.05, 'sine', 0.035, 760);
  }

  playClose(): void {
    if (!this.enabled) return;
    this.playTone(420, 0.07, 'triangle', 0.03, 280);
  }
}
