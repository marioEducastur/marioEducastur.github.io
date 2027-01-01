// Ropero: gorros, bufandas, disfraces e instrumentos colgados de los huesos de cada figura.
import * as THREE from 'three';
import { parche } from './motor.js';
import { textura } from './mundo.js';
import { OPC } from './fiestas.js';
const M4 = THREE.Matrix4, V3 = THREE.Vector3, m1 = new M4(), Y = new V3(0, 1, 0), hex = c => new THREE.Color(c);
// coronilla de cada tipo de paseante (m sobre el origen de la figura en reposo)
export const CORONA = { m1: 0.754, m2: 0.885, h1: 0.945, h2: 0.884, h3: 1.034, ella: 0.800 };
const tintes = new Map(); const tinte = (m, c) => { if (!c) return m; const k = m.name + c; if (!tintes.has(k)) { const [p, o] = OPC[m.name], q = parche(new THREE.MeshStandardMaterial({ ...p, color: hex(c) }), o); q.name = m.name; tintes.set(k, q); } return tintes.get(k); };
export class Ropero {
  constructor(escena) { this.escena = escena; this.l = []; }
  // cuelga una pieza de un hueso; base: dónde va en la figura en reposo
  cuelga(piezas, esq, hueso, base, visto, color, pon) { for (const q of piezas) { const o = new THREE.Mesh(q.g, tinte(q.m, color)); o.matrixAutoUpdate = false; o.castShadow = o.receiveShadow = true; o.visible = false; this.escena.add(o); this.l.push({ o, esq, hueso, B: new M4().multiplyMatrices(base, q.B), visto, pon }); } }
  paso(cam) { for (const p of this.l) { const v = p.visto(); p.o.visible = v; if (!v) continue; { const e = p.o.matrix.elements; p.o.castShadow = Math.abs(e[12] - cam.x) + Math.abs(e[14] - cam.z) < 26; } if (p.pon) { if (p.pon(m1)) p.o.matrix.multiplyMatrices(m1, p.B); else p.o.visible = false; } else p.o.matrix.multiplyMatrices(m1.fromArray(p.esq.boneMatrices, p.hueso * 16), p.B); p.o.matrixWorldNeedsUpdate = true; } }
  vacia() { for (const p of this.l) this.escena.remove(p.o); this.l = []; }
}
export const en = (x, y, z, e = 1, ry = 0, rx = 0) => new M4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0, 'YXZ')), Array.isArray(e) ? new V3(...e) : new V3(e, e, e));
// gorro en la cabeza de un paseante
export const gorro = (R, d, o, n, color, e = 1.03, dy = 0) => R.cuelga(d.pieza(n), o.esq, 5, en(0, CORONA[o.k] - 0.085 + dy, 0.050, e), () => o.mesh.visible, color);
export const alCuello = (R, d, o, n, color, e = 1.0, dy = 0) => R.cuelga(d.pieza(n), o.esq, 4, en(0, o.B[4].y + dy, o.B[4].z + 0.030, e), () => o.mesh.visible, color);
const traje = (o, t, esc, corte, a, b = '#000', c = '#000') => { const u = o.mesh.material.traje; u.uTraje.value.set(t, esc, corte, o.B[4].y - 0.055); u.uMano.value = o.B[9].y + 0.045; u.uTa.value.set(a); u.uTb.value.set(b); u.uTc.value.set(c); };
export const sinTraje = o => o.mesh.material.traje.uTraje.value.set(0, 8, 0, 0);

// cada ambiente recuerda lo que llevaba cada cual, para volver a ponérselo
const guardaTraje = (R, otros) => { const t = otros.map(o => { const u = o.mesh.material.traje; return [u.uTraje.value.clone(), u.uTa.value.clone(), u.uTb.value.clone(), u.uTc.value.clone()]; }); R.disfraza = () => otros.forEach((o, i) => { const u = o.mesh.material.traje, q = t[i]; u.uTraje.value.copy(q[0]); u.uTa.value.copy(q[1]); u.uTb.value.copy(q[2]); u.uTc.value.copy(q[3]); }); };

export async function vestuario(amb, d, { escena, ella, perro, MF, otros, ave }) {
  const R = new Ropero(escena), vE = () => ella.partes[0].visible, hP = n => perro.ix[n]; const jer = await textura(`tex/jersey_${amb}.png`, true, true, 8); jer.magFilter = THREE.LinearFilter;
  R.dibujo = { t: jer, n: [jer.image.width / 4, 112], c: amb === 'navidad' ? '#16492d' : '#e2a01c' };
  const vA = () => ave.vis;
  if (amb === 'navidad') {
    R.cuelga(d.pieza('gorro_papa'), ave.esq, 1, en(0, 0.0170, 0.0400, [0.175, 0.185, 0.185], 0, -0.10), vA); R.cuelga(d.pieza('bufanda2'), ave.esq, 1, en(0, -0.0060, 0.0265, [0.235, 0.20, 0.235], 0, 0.72), vA);
    R.cuelga(d.pieza('gorro_papa'), ella.esq, 5, en(0, 0.716, 0.018, [0.90, 1.0, 0.92]), vE); R.cuelga(d.pieza('bufanda2'), ella.esq, 4, en(0, 0.520, 0.012, 1.0), vE);
    R.cuelga(d.pieza('cuernos'), perro.esq, hP('Head'), en(0, 0.606, 0.368, 1.12, 0, -0.18), () => perro.partes[0].visible); R.cuelga(d.pieza('pan_perro'), perro.esq, hP('Neck1'), en(0, 0.440, 0.262, 1.0, 0, 0.72), () => perro.partes[0].visible);
    const L = [['gorro_papa'], ['gorro_lana', '#1f5f6b'], ['bufanda'], ['gorro_lana', '#c98a1b', 1], ['gorro_papa'], ['bufanda'], ['gorro_lana', '#8f1d2c', 1], ['gorro_papa'], ['gorro_lana', '#30384a']]; otros.forEach((o, i) => { abrigo(o, i); const [n, c, b] = L[i % L.length]; if (n === 'bufanda') alCuello(R, d, o, 'bufanda'); else gorro(R, d, o, n, c); if (b) alCuello(R, d, o, 'bufanda'); }); guardaTraje(R, otros);
  }
  else {
    R.cuelga(d.pieza('gorro_arlequin'), ave.esq, 1, en(0, 0.0165, 0.0395, 0.178, 0, -0.10), vA); R.cuelga(d.pieza('gola'), ave.esq, 1, en(0, 0.0000, 0.0275, 0.205, 0, 0.72), vA);
    const vP = () => perro.partes[0].visible; R.cuelga(d.pieza('gorro_arlequin'), ella.esq, 5, en(0, 0.704, 0.014, [0.90, 0.96, 0.90]), vE); R.cuelga(d.pieza('gola'), ella.esq, 4, en(0, 0.536, 0.012, 0.94), vE); R.cuelga(d.pieza('tutu'), ella.esq, 0, en(0, 0.050, 0.030, 1.02), vE);
    R.cuelga(d.pieza('cono'), perro.esq, hP('Head'), en(0, 0.592, 0.362, 0.92, 0, -0.12), vP); R.cuelga(d.pieza('gola_p'), perro.esq, hP('Neck1'), en(0, 0.452, 0.274, 0.98, 0, 0.78), vP);
    otros.forEach((o, i) => disfraz(R, d, o, i)); guardaTraje(R, otros);
  }
  return R;
}
// siete disfraces que se van repartiendo
export function disfraz(R, d, o, i) { const v = () => o.mesh.visible, cad = o.B[0].y, pe = (n, c, e, dy) => gorro(R, d, o, n, c, e, dy), cu = (n, c, e, dy) => alCuello(R, d, o, n, c, e, dy), cara = (n, c) => gorro(R, d, o, n, c, 1.0);
  switch (i % 7) {
    case 0: traje(o, 1, 11, 0, '#6a2c91', '#f6b21b', '#f8efd8'); pe('gorro_arlequin'); cu('gola', null, 0.96, 0.02); break;
    case 1: traje(o, 2, 15, cad + 0.02, '#f1ece0', '#b3161f', '#17141a'); pe('pirata'); cara('antifaz', '#26202c'); break;
    case 2: traje(o, 3, 13, 0, '#f2c230', '#c4123f', '#ffffff'); pe('peluca', ['#e0338f', '#22a06b', '#2f7fd0'][i % 3]); cara('nariz'); cu('gola', null, 0.92, 0.02); break;
    case 3: traje(o, 4, 1, cad + 0.02, '#2a1640', '#000000', '#120d18'); pe('bruja'); cu('capa', '#3a1a55'); break;
    case 4: traje(o, 2, 11, cad - 0.10, '#f0b400', '#17141a', '#17141a'); pe('antenas'); R.cuelga(d.pieza('alas'), o.esq, 3, en(0, o.B[3].y - 0.04, 0.0, 1.15), v); break;
    case 5: traje(o, 4, 1, cad + 0.02, '#efece6', '#000000', '#141217'); pe('chistera'); cu('capa', '#8f0f1c'); cara('antifaz'); break;
    default: traje(o, 5, 1, cad + 0.02, '#0f8b8d', '#e8552d', '#000000'); pe('cono', null, 1.05, 0.055); cara('antifaz', '#f3f1ea'); break;
  } }
export const viste4 = traje;
export const ABRIGOS = ['#5b3b22', '#1c2f4d', '#6b1a24', '#24452f', '#3b3d42', '#8a6a3f', '#40233f'];
export const abrigo = (o, i) => traje(o, 6, 1, o.B[0].y + 0.02, ABRIGOS[i % ABRIGOS.length]);
