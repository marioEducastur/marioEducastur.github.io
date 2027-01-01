// Las campanas de San Pedro, hechas con sus parciales: cuartos (din, don) y horas.
const PAR = [[0.5, 0.62, 1.00], [1.0, 1.00, 0.66], [1.19, 0.70, 0.52], [1.5, 0.42, 0.44], [2.0, 0.62, 0.36], [2.52, 0.25, 0.24], [2.67, 0.22, 0.22], [3.02, 0.20, 0.18], [4.08, 0.12, 0.12], [5.36, 0.07, 0.08]];
export function toque(C, sal, f, t, v = 0.3, dur = 6.5) { for (const [k, a, d] of PAR) { const o = C.createOscillator(), g = C.createGain(); o.frequency.value = f * k * (1 + (k * 7919 % 1 - 0.5) * 0.004); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * a * 0.30, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur * d); o.connect(g).connect(sal); o.start(t); o.stop(t + dur * d + 0.05); } }
export class Campanas {
  constructor(C, sal) { this.C = C; this.pan = C.createStereoPanner(); this.lej = C.createBiquadFilter(); this.lej.type = 'lowpass'; this.lej.frequency.value = 5000; this.g = C.createGain(); this.g.gain.value = 0; this.lej.connect(this.g).connect(this.pan).connect(sal); this.hasta = 0; }
  // d: metros hasta la torre; az: hacia dónde queda respecto a la mirada
  sitio(d, az) { const t = this.C.currentTime; this.g.gain.setTargetAtTime(Math.min(1, 34 / (d + 14)) * Math.exp(-d / 420), t, 0.3); this.pan.pan.setTargetAtTime(Math.sin(az) * Math.min(0.75, d / 30), t, 0.3); this.lej.frequency.setTargetAtTime(900 + 6500 * Math.exp(-d / 120), t, 0.3); }
  libre() { return this.C.currentTime > this.hasta; }
  cuartos(n) { let t = Math.max(this.C.currentTime + 0.05, this.hasta); for (let i = 0; i < n; i++) { toque(this.C, this.lej, 523, t, 0.34, 4.6); toque(this.C, this.lej, 415, t + 0.85, 0.36, 5.2); t += 2.3; } this.hasta = t + 0.6; }
  horas(n) { let t = Math.max(this.C.currentTime + 0.05, this.hasta); for (let i = 0; i < n; i++) { toque(this.C, this.lej, 311, t, 0.46, 7.5); t += 2.15; } this.hasta = t + 1.5; }
}
