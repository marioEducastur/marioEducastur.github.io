// Figurantes de cada ambiente: quien atiende los puestos, quien compra, la charanga, el pregonero y los globeros.
import { Otro } from './figuras.js';
import { Quietos, Banda, banderines, Papelillos, alzada } from './antroxu.js';
import { gorro, alCuello, disfraz, viste4, abrigo, en, CORONA } from './ropero.js';
const KS = ['m1', 'h1', 'm2', 'h2', 'h3'];
export function figurantes(amb, d, { F, G, escena, movil, sol }) {
  const X = d.X, Qt = d.quietos = new Quietos(), R = d.ropa, nav = amb === 'navidad', nuevo = (k, s) => { const o = new Otro(F, k, G[k].g, G[k].m, escena, s); o.mesh.visible = false; sol.din.push(o.mesh); return o; }; let n = 3;
  const girado = (m, lx, ly) => { const c = Math.cos(m[3]), s = Math.sin(m[3]); return [m[0] + lx * c - ly * s, m[1] + lx * s + ly * c]; };
  // puestos: quien atiende (con mandil claro) y algún cliente
  (X.mostradores || []).forEach((m, i) => { if (movil && i > 4) return; const o = nuevo(KS[(i * 2 + 1) % 5], 60 + i); Qt.pon(o, ...girado(m, 0.28 - 0.5 * (i % 2), -0.42), m[3], m[2], { mira: null }); viste4(o, 4, 1, o.B[0].y + 0.02, nav ? ['#7d1520', '#1f5a38', '#e8dfca'][i % 3] : ['#e9e2d2', '#0f8b8d', '#c4123f'][i % 3], '#000', '#1d2230'); gorro(R, d, o, nav ? (i % 2 ? 'gorro_papa' : 'gorro_lana') : (i % 2 ? 'cono' : 'peluca'), nav ? '#b3161f' : i % 2 ? null : '#f6b21b', 1.03, !nav && i % 2 ? 0.055 : 0);
    if (i % (movil ? 3 : 2) === 0) { const c = nuevo(KS[(i + 2) % 5], 80 + i); Qt.pon(c, ...girado(m, -0.55 + 0.4 * (i % 3), -2.05), m[3] + Math.PI + 0.2, null, { mira: null }); if (nav) abrigo(c, i + 2); if (nav) (i % 4 ? alCuello(R, d, c, 'bufanda') : gorro(R, d, c, 'gorro_lana', '#c98a1b')); else disfraz(R, d, c, i + 3); } });
  if (nav) { // quien mira el árbol y la esfera
    for (const [x, y, k, yaw] of [[-161.4, -90.2, 'm2', 2.05], [-160.6, -91.4, 'h2', 1.75], [-150.6, -87.6, 'm1', -0.45]].slice(0, movil ? 2 : 3)) { const o = nuevo(k, 95 + n++); Qt.pon(o, x, y, yaw, null, { mira: [0.1, -0.42] }); abrigo(o, n); if (n % 2) gorro(R, d, o, 'gorro_papa'); else alCuello(R, d, o, 'bufanda'); }
    d.paso = (dt, cam, cota) => Qt.paso(dt, 0, cam, cota, 0); d.trozos = [Qt]; return; }
  d.band = banderines(X.banderines, escena); d.band.visible = false; d.papel = new Papelillos(escena, movil ? 300 : 700); d.papel.m.visible = false; const B = d.banda = new Banda(F, G, escena, R, d, X.charanga, movil); for (const { o } of B.l) sol.din.push(o.mesh);
  // corro que baila con la charanga
  const [, cx, cy, cyaw] = X.charanga[4], fx = Math.sin(cyaw), fy = -Math.cos(cyaw); for (const [a, l, k] of [[2.9, -1.9, 'm2'], [3.3, 0.6, 'h1'], [2.7, 2.6, 'm1'], [4.0, -0.7, 'h2']].slice(0, movil ? 2 : 4)) { const o = nuevo(k, 110 + n++), x = cx + fx * a - fy * l, y = cy + fy * a + fx * l; Qt.pon(o, x, y, cyaw + Math.PI + 0.25 * l * -0.4, null, { baile: 0.95 }); disfraz(R, d, o, n + 1); }
  { const [x, y, z, yaw] = X.pregon, o = nuevo('h3', 130); Qt.pon(o, x, y, yaw, z, { brazos: q => alzada(q, -0.30, 0.26 + 0.05 * Math.sin(q.t * 1.7), 0.22), mira: null }); viste4(o, 5, 1, o.B[0].y + 0.02, '#c4123f', '#f6b21b', '#fff'); gorro(R, d, o, 'chistera'); alCuello(R, d, o, 'gola', null, 0.98, 0.02); }
  X.globeros.slice(0, movil ? 1 : 2).forEach(([x, y, yaw], i) => { const o = nuevo(i ? 'm2' : 'h2', 140 + i); Qt.pon(o, x, y, yaw, null, { brazos: q => alzada(q, -0.27, 0.10 + 0.015 * Math.sin(q.t), 0.24) }); viste4(o, 2, 17, o.B[0].y + 0.02, '#f3efe4', '#2f7fd0', '#22304a'); gorro(R, d, o, 'peluca', i ? '#22a06b' : '#e8552d'); gorro(R, d, o, 'nariz', null, 1.0); let t = 0; R.cuelga(d.pieza('haz'), o.esq, 13, en(0, 0, 0), () => o.mesh.visible, null, m => { t += 0.016; m.makeRotationZ(0.05 * Math.sin(t * 0.7 + i)).setPosition(o.H[13].x, o.H[13].y, o.H[13].z).premultiply(o.mL); return true; }); });
  d.paso = (dt, cam, cota, E) => { B.paso(dt, cam, cota); Qt.paso(dt, 0, cam, cota, B.c); const a = Math.hypot(E.x - cx, -E.z - cy), b = Math.hypot(E.x + 164, -E.z + 88), k = Math.max(1 - Math.min(a, b) / 60, 0.22); d.papel.paso(cam, k); }; d.trozos = [Qt, B, { ver: v => { d.band.visible = v; d.papel.m.visible = v; } }];
}
