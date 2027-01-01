// Mapa de luz visto desde arriba: lo que dan en el suelo las farolas y las guirnaldas. Se calcula una vez por ambiente.
import * as THREE from 'three';
import { U } from './motor.js';
const X0 = -448, Y0 = -488, W = 802, H = 602;
export function mapaLuz(fuentes) {   // [x, y, altura, alcance, r, g, b]
  const E = new Float32Array(W * H * 3); for (const [x, y, h, al, r, g, b] of fuentes) { const i0 = Math.max(0, Math.floor(x - X0 - al)), i1 = Math.min(W - 1, Math.ceil(x - X0 + al)), j0 = Math.max(0, Math.floor(y - Y0 - al)), j1 = Math.min(H - 1, Math.ceil(y - Y0 + al)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = i + X0 + 0.5 - x, dy = j + Y0 + 0.5 - y, d2 = dx * dx + dy * dy; if (d2 > al * al) continue; const q = 1 + d2 / (h * h), v = 1 / (q * Math.sqrt(q)) * (1 - d2 / (al * al)), k = (j * W + i) * 3; E[k] += v * r; E[k + 1] += v * g; E[k + 2] += v * b; } }
  const D = new Uint16Array(W * H * 4), uno = THREE.DataUtils.toHalfFloat(1), cero = THREE.DataUtils.toHalfFloat(0); for (let i = 0, k = 0; i < E.length; i += 3, k += 4) { if (E[i] + E[i + 1] + E[i + 2] > 0.002) { D[k] = THREE.DataUtils.toHalfFloat(Math.min(E[i], 60)); D[k + 1] = THREE.DataUtils.toHalfFloat(Math.min(E[i + 1], 60)); D[k + 2] = THREE.DataUtils.toHalfFloat(Math.min(E[i + 2], 60)); } else D[k] = D[k + 1] = D[k + 2] = cero; D[k + 3] = uno; }
  const t = new THREE.DataTexture(D, W, H, THREE.RGBAFormat, THREE.HalfFloatType); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}
export function usaLuz(t) { U.uLuz.value = t; U.uLuzR.value.set(X0, Y0, 1 / W, 1 / H); }
export const farolas = inst => { const L = [], c = [1.0, 0.74, 0.44], q = inst.aplique; const a = inst.farola, b = inst.farola1; if (a) for (let i = 0; i < a.length; i += 5) L.push([a[i], a[i + 1], 3.2, 19, ...c]); if (b) for (let i = 0; i < b.length; i += 5) L.push([b[i], b[i + 1], 4.2, 20, ...c]); if (q) for (let i = 0; i < q.length; i += 5) L.push([q[i] + 0.6 * Math.sin(q[i + 3]), q[i + 1] - 0.6 * Math.cos(q[i + 3]), 3.5, 17, 0.88, 0.62, 0.35]); L.push([-164.8, -87.3, 5.6, 34, 2.3, 1.7, 1.0]); return L; };
