// Pilotaje del raitán: a saltos por donde se pose y volando por toda la zona. Se posa en suelos, tejados, barandillas y farolas.
import * as THREE from 'three';
const lim = (x, a, b) => Math.min(b, Math.max(a, x)), ang = a => Math.atan2(Math.sin(a), Math.cos(a)), exp = (k, dt) => 1 - Math.exp(-k * dt), V3 = THREE.Vector3;
export const LIMITE = { x0: -600, x1: 440, y0: -640, y1: 420, techo: 95 };
export function pilotaje({ E, K, JO, U, w, ave, alto, cota, perchas, camino, avisa, corta }) {
  const F = { vy: 0, giro: 0, posa: null, s: 0, tQ: 0, sup: null, cerca: 9, quieto: 0 }; const cur = new THREE.CatmullRomCurve3(camino.map(q => new V3(q[0], q[2], -q[1])), true, 'centripetal'), largo = (cur.arcLengthDivisions = 900, cur.getLength()), p1 = new V3(), t1 = new V3(), t2 = new V3();
  const agua = () => U.uMarea.value + 0.30;
  // superficie donde posarse justo debajo: la malla de la ciudad, y encima bancos, farolas y norays
  const bajo = (x, z, y) => { let h = w.techo(x, z, y + 0.12); const c = cota(x, z, y); if (c !== null && c <= y + 0.12 && (h === null || c > h)) h = c; for (const q of perchas) { const d = Math.hypot(q[0] - x, q[1] - z); if (d < q[3] && q[2] <= y + 0.12 && (h === null || q[2] > h)) h = q[2]; } return h; };
  const pega = h => { E.vuela = false; F.posa = null; E.y = h; F.vy = 0; F.sup = h; F.tQ = 0; F.quieto = 0; };
  const despega = () => { if (E.vuela) return; E.vuela = true; F.vy = 3.4; F.posa = null; F.libre = 0.7; E.y += 0.04; };
  // posarse: la percha más a mano por delante o, si no hay, lo que quede debajo
  const posar = () => { if (F.meta && Math.hypot(F.meta.x - E.x, F.meta.z - E.z) < 16) { F.posa = { ...F.meta }; F.tP = -Math.hypot(F.meta.x - E.x, F.meta.z - E.z, F.meta.y - E.y) / 4; return; } let m = null, mejor = 7; for (const q of perchas) { const dx = q[0] - E.x, dz = q[1] - E.z, d = Math.hypot(dx, dz), dy = E.y - q[2]; if (d > 7 || dy < -1.2 || dy > 9) continue; const fr = (dx * Math.sin(E.yaw) + dz * Math.cos(E.yaw)) / Math.max(d, 0.2), c = d + Math.abs(dy) * 0.4 + (fr < 0 ? 5 : 0); if (c < mejor) { mejor = c; m = q; } } if (m) F.posa = { x: m[0], z: m[1], y: m[2] }; else { const l = Math.min(3, 0.8 + E.v * 0.5), x = E.x + Math.sin(E.yaw) * l, z = E.z + Math.cos(E.yaw) * l, h = bajo(x, z, E.y); if (h !== null && h > agua()) F.posa = { x, z, y: h }; else { const q = perchas.reduce((a, b) => (Math.hypot(b[0] - E.x, b[1] - E.z) < Math.hypot(a[0] - E.x, a[1] - E.z) ? b : a)); F.posa = { x: q[0], z: q[1], y: q[2] }; } } F.tP = -Math.hypot(F.posa.x - E.x, F.posa.z - E.z) / 5; };
  function paso(dt) {
    const mx = (K.d || 0) - (K.a || 0) + JO.dx, my = (K.w || 0) - (K.s || 0) - JO.dy, l = Math.hypot(mx, my), sube = (K.sube || 0) - (K.baja || 0), y0 = E.yaw; let rumbo = E.yaw, quiere = 0; F.cerca = 9;
    if (!E.vuela) {
      if (sube > 0 || E.auto) { F.quieto += dt; if (sube > 0 || F.quieto > 1.6) despega(); } else F.quieto = 0;
      if (l > 0.12) { rumbo = E.camYaw + Math.atan2(-mx, my); quiere = (l > 1 ? 0.95 : 0.30 + 0.60 * l) * (K.r || (JO.id !== null && l > 0.94) ? 1.55 : 1); }
      const gi = ang(rumbo - E.yaw); if (quiere > 0) { E.yaw = ang(E.yaw + lim(gi * 11, -10, 10) * dt); if (Math.abs(gi) > 1) quiere *= 0.3; } E.v += (quiere - E.v) * exp(9, dt); if (E.v < 0.02) E.v = 0;
      if (E.v > 0) { const p = E.v * dt; let ok = false; for (const g of [0, 0.5, -0.5, 1.1, -1.1]) { const x = E.x + Math.sin(E.yaw + g) * p, z = E.z + Math.cos(E.yaw + g) * p, xa = x + Math.sin(E.yaw + g) * 0.05, za = z + Math.cos(E.yaw + g) * 0.05, h = bajo(xa, za, E.y + 0.16); if (h !== null && h > E.y + 0.20) continue; if (alto(xa, za) > E.y + 1.2) continue; E.x = x; E.z = z; ok = true; if (h === null || h < E.y - 0.30) { E.vuela = true; F.vy = 0.6; F.libre = 0.5; E.v = Math.max(E.v, 1.6); } else F.sup = h; break; } if (!ok) E.v *= Math.exp(-14 * dt); }
      if (!E.vuela && F.sup !== null) E.y += (F.sup - E.y) * exp(22, dt);
    } else {
      F.libre = Math.max(0, (F.libre || 0) - dt); let vy = sube * 3.8, g_ = 2.9;
      if (l > 0.12 || sube) { if (F.posa && (l > 0.35 || sube > 0)) F.posa = null; }
      if (E.auto && !F.posa) { // recorrido por el aire: sigue la curva con un punto por delante
        cur.getPointAt(((F.s + 5.5) / largo) % 1, p1); const d = Math.hypot(p1.x - E.x, p1.z - E.z); rumbo = Math.atan2(p1.x - E.x, p1.z - E.z); cur.getTangentAt((F.s / largo) % 1, t1); cur.getTangentAt(((F.s + 12) / largo) % 1, t2); const cv = Math.abs(ang(Math.atan2(t2.x, t2.z) - Math.atan2(t1.x, t1.z))); quiere = lim(9.4 - cv * 5.5, 5.0, 9.4); if (d > 14) { let m = 1e9; for (let i = 0; i < 300; i++) { cur.getPointAt(i / 300, t1); const q = Math.hypot(t1.x - E.x, t1.z - E.z); if (q < m) { m = q; F.s = i / 300 * largo; } } } else if (d < 5.5) F.s = (F.s + E.v * dt + (5.5 - d) * dt * 3) % largo; vy = lim((p1.y - E.y) * 1.5, -4.2, 4.2); if (d > 20) vy = lim((Math.max(p1.y, 32) - E.y) * 1.2, -4, 4); g_ = 3.4; }
      else if (F.posa) { const q = F.posa, dx = q.x - E.x, dz = q.z - E.z, d = Math.hypot(dx, dz), dy = q.y - E.y; F.tP += dt; F.cerca = Math.hypot(d, dy); if (d > 0.06) rumbo = Math.atan2(dx, dz); quiere = Math.min(9.5, d * 2.4 + (d > 0.5 ? 0.6 : 0.05)); if (d < 2.6) { g_ = 5.6; quiere *= Math.max(0.12, Math.cos(ang(rumbo - E.yaw))); } vy = lim(d > 2.2 ? (dy + 0.8) * 2.0 : (dy + d * 0.35) * 3.2, -3.4, 3.4); if (dy > -0.04 && d < 1.8) quiere = Math.min(quiere, 0.4); if (d < 0.45) { quiere = 0; if (dy < 0.04) { E.x += dx * exp(6, dt); E.z += dz * exp(6, dt); } } if (d < 0.10 && Math.abs(dy) < 0.06) { E.x = q.x; E.z = q.z; pega(q.y); return fin(dt, y0); } if (F.tP > 9) F.posa = null; }
      else if (l > 0.12) { rumbo = E.camYaw + Math.atan2(-mx, my); quiere = (K.r || (JO.id !== null && l > 0.94)) ? 12.5 : l > 1 ? 7.5 : 1.8 + 5.7 * l; }
      const gi = ang(rumbo - E.yaw); if (quiere > 0) E.yaw = ang(E.yaw + lim(gi * 3.4, -g_, g_) * dt); if (Math.abs(gi) > 1.6 && !E.auto) quiere *= 0.35; E.v += (quiere - E.v) * exp(quiere > E.v ? 1.7 : 2.4, dt); if (E.v < 0.03) E.v = 0; F.vy += (vy - F.vy) * exp(3.4, dt);
      // paredes: rodea; si no puede, frena
      const p = E.v * dt, baja_ = F.posa && E.y > F.posa.y + 0.02 && Math.hypot(F.posa.x - E.x, F.posa.z - E.z) < 7, dentro = baja_ || alto(E.x, E.z, E.y) > E.y + 0.35; let ok = p < 1e-5; if (!ok) for (const g of [0, 0.35, -0.35, 0.8, -0.8, 1.35, -1.35]) { const c = Math.cos(g), x = E.x + Math.sin(E.yaw + g) * p * c, z = E.z + Math.cos(E.yaw + g) * p * c, xa = x + Math.sin(E.yaw + g) * 0.65, za = z + Math.cos(E.yaw + g) * 0.65; if (!baja_ && (alto(xa, za, E.y) > E.y + 0.35 || (alto(x, z, E.y) > E.y + 0.35 && !dentro))) continue; const rj = corta(E.x, E.z, x + Math.sin(E.yaw + g) * 0.10, z + Math.cos(E.yaw + g) * 0.10); if (rj && E.y < rj[1] - 0.02) continue; E.x = x; E.z = z; ok = true; if (Math.abs(g) > 0.5) E.v *= 1 - 1.5 * dt; break; } if (!ok) { E.v *= Math.exp(-9 * dt); if (!F.posa) F.vy = Math.max(F.vy, 1.6); }
      const L = LIMITE; if (E.x < L.x0 || E.x > L.x1 || -E.z < L.y0 || -E.z > L.y1) { E.x = lim(E.x, L.x0, L.x1); E.z = lim(E.z, -L.y1, -L.y0); E.v *= Math.exp(-3 * dt); avisa(); }
      let y = E.y + F.vy * dt; if (y > L.techo) { y = L.techo; F.vy = Math.min(F.vy, 0); }
      // suelo o tejado: se posa si baja; si va lanzado, lo sobrevuela
      const ag = agua(), h = bajo(E.x, E.z, E.y + 0.05); if (h !== null && h > ag - 0.2) { const q = y - h; if (!F.posa && F.vy < 0) F.cerca = Math.min(F.cerca, Math.max(0, q)); if (q < 0.03) { if ((sube < 0 || E.v < 1.0) && !F.libre && !F.posa) { pega(h); return fin(dt, y0); } y = h + 0.03; F.vy = Math.max(F.vy, F.posa ? -0.2 : 0.8); } else if (E.v > 2 && q < 0.5 && sube >= 0 && !F.posa) F.vy = Math.max(F.vy, 0.6); } else if (y < ag) { y = ag; F.vy = Math.max(F.vy, 0); }
      E.y = y;
    }
    fin(dt, y0);
  }
  function fin(dt, y0) { const g = ang(E.yaw - y0) / Math.max(dt, 1e-3); F.giro += (g - F.giro) * exp(8, dt); ave.pos.set(E.x, E.y, E.z); ave.yaw = E.yaw; ave.paso(dt, { v: E.v, vy: E.vuela ? F.vy : 0, giro: F.giro, vuela: !!E.vuela, cerca: F.cerca }); }
  // aleteando en el sitio, a la espera de la salida
  const quieta = dt => { E.v = 0; F.vy = 0; fin(dt, E.yaw); };
  return { F, paso, quieta, despega, posar, pega, bajo, largo, cur, enCurva: () => { let m = 1e9; for (let i = 0; i < 400; i++) { cur.getPointAt(i / 400, t1); const q = Math.hypot(t1.x - E.x, t1.z - E.z); if (q < m) { m = q; F.s = i / 400 * largo; } } } };
}
