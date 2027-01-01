// Cielo: dispersión atmosférica (Rayleigh, Mie y ozono) calculada una vez por posición del sol en una textura; de ella salen
// el fondo, la luz ambiente, el color del sol y la bruma de lo lejano. Encima, cirros finos.
import * as THREE from 'three';

export const LAT = 43.5458, LON = -5.6605;
const R = Math.PI / 180;

// Posición real del sol en Gijón: día del año y hora oficial (utc = hora − desfase)
export function posicionSol(dia, hora, desfase) {
  const utc = hora - desfase, g = 2 * Math.PI / 365 * (dia - 1 + (utc - 12) / 24);
  const ec = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const de = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const h = ((utc * 60 + ec + 4 * LON) / 4 - 180) * R, la = LAT * R;
  const sa = Math.sin(la) * Math.sin(de) + Math.cos(la) * Math.cos(de) * Math.cos(h), al = Math.asin(sa);
  const az = Math.atan2(-Math.sin(h) * Math.cos(de), Math.cos(la) * Math.sin(de) - Math.sin(la) * Math.cos(de) * Math.cos(h));   // desde el norte, hacia el este
  return { altura: al / R, acimut: (az / R + 360) % 360, dir: new THREE.Vector3(Math.sin(az) * Math.cos(al), Math.sin(al), -Math.cos(az) * Math.cos(al)) };
}

const ATMOS = /* glsl */`
  const float RT = 6360e3, RA = 6440e3; const vec3 BR = vec3(5.8e-6, 13.56e-6, 33.1e-6), BO = vec3(0.65e-6, 1.88e-6, 0.085e-6);
  uniform float uBruma;
  vec2 esfera(vec3 o, vec3 d, float r) { float b = dot(o, d), c = dot(o, o) - r * r, q = b * b - c; if (q < 0.0) return vec2(1e9, -1e9); q = sqrt(q); return vec2(-b - q, -b + q); }
  vec3 dens(float h) { return vec3(exp(-h / 8000.0), exp(-h / 1250.0), max(0.0, 1.0 - abs(h - 25e3) / 15e3)); }
  vec3 transm(vec3 p, vec3 s) { float t = esfera(p, s, RA).y, dt = t / 10.0; vec3 od = vec3(0.0); for (int i = 0; i < 10; i++) { vec3 q = p + s * dt * (float(i) + 0.5); od += dens(max(0.0, length(q) - RT)) * dt; } float BM = 4.0e-6 * uBruma; return exp(-(BR * od.x + BM * 1.11 * od.y + BO * od.z)); }
  float tapaTierra(vec3 p, vec3 s) { float h = length(p), c = dot(p, s) / h, ch = -sqrt(max(0.0, 1.0 - RT * RT / (h * h))); return smoothstep(ch - 0.03, ch + 0.03, c); }
  vec3 atmosfera(vec3 d, vec3 s) {
    vec3 o = vec3(0.0, RT + 60.0, 0.0); vec2 a = esfera(o, d, RA); float t = a.y; vec2 g = esfera(o, d, RT); if (g.x > 0.0) t = g.x; t = min(t, 420e3);
    float BM = 4.0e-6 * uBruma, mu = dot(d, s), g1 = 0.78; vec3 L = vec3(0.0), od = vec3(0.0); float pr = 0.0596831 * (1.0 + mu * mu), pm = 0.1193662 * ((1.0 - g1 * g1) * (1.0 + mu * mu)) / ((2.0 + g1 * g1) * pow(1.0 + g1 * g1 - 2.0 * g1 * mu, 1.5)); float ant = 0.0;
    for (int i = 0; i < 40; i++) { float x = (float(i) + 1.0) / 40.0, tt = t * x * x, dt = tt - ant; vec3 p = o + d * (ant + dt * 0.5); ant = tt; float h = max(0.0, length(p) - RT); vec3 de = dens(h); od += de * dt; vec3 T = exp(-(BR * od.x + BM * 1.11 * od.y + BO * od.z)); vec3 Ts = transm(p, s) * tapaTierra(p, s);
      vec3 ms = (BR * de.x + BM * de.y) * (Ts * 0.050 + 0.0105 * smoothstep(-0.20, 0.25, s.y)); L += T * (Ts * (BR * de.x * pr + BM * de.y * pm) + ms) * dt; }
    return L;
  }`;

const VS = /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
// la textura: u = acimut respecto al sol (0..π, simétrica), v = elevación con más detalle junto al horizonte
export const MAPA_CIELO = /* glsl */`
  uniform sampler2D uCielo; uniform vec3 uSolDir;
  vec3 luzCielo(vec3 d) { float el = asin(clamp(d.y, -1.0, 1.0)), v = 0.5 + 0.5 * sign(el) * sqrt(abs(el) / 1.5707963); vec2 a = d.xz, b = uSolDir.xz; float la = length(a) * length(b), c = la > 1e-5 ? clamp(dot(a, b) / la, -1.0, 1.0) : 0.0; return texture2D(uCielo, vec2(acos(c) / 3.14159265, clamp(v, 0.004, 0.996))).rgb; }`;

// La luz del anochecer cae treinta veces en pocos grados; aquí se comprime, como hace una cámara, para que la hora azul se vea.
const crepusculo = y => { const g = Math.asin(Math.max(-1, Math.min(1, y))) / R, T = [[-9, 14], [-7, 6.8], [-6, 5.7], [-5, 4.5], [-4, 3.55], [-3, 2.5], [-2, 1.76], [-1, 1.3], [0, 1]]; if (g >= 0) return 1; if (g <= -9) return 14; for (let i = 1; i < T.length; i++) if (g <= T[i][0]) { const [a, u] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (g - a) / (b - a); } return 1; };
export class Cielo {
  constructor(renderer, U, texRuido) {
    this.r = renderer; this.U = U; this.bruma = 3.6; this.tem = 0; this.lut = new THREE.WebGLRenderTarget(192, 128, { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false });
    this.lut.texture.wrapS = this.lut.texture.wrapT = THREE.ClampToEdgeWrapping; U.uCielo.value = this.lut.texture;
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); tri.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2)); this.tri = tri;
    this.mLut = new THREE.ShaderMaterial({ vertexShader: VS, depthTest: false, depthWrite: false, uniforms: { uS: { value: new THREE.Vector3(0, 1, 0) }, uBruma: { value: this.bruma }, uTem: U.uTem }, fragmentShader: `varying vec2 vUv; uniform vec3 uS; uniform float uTem; ${ATMOS}
      void main() { float a = vUv.x * 3.14159265, w = (vUv.y - 0.5) * 2.0, el = sign(w) * w * w * 1.5707963; el = max(el, -0.02 + min(0.0, el) * 0.0); vec2 h = normalize(uS.xz + vec2(1e-5, 0.0)); vec3 s = uS; vec3 d = vec3(cos(el) * (h.x * cos(a) - h.y * sin(a)), sin(el), cos(el) * (h.y * cos(a) + h.x * sin(a))); vec3 c = min(atmosfera(d, s) * 20.0, vec3(60.0)); if (uTem > 0.001) { float cl = dot(atmosfera(vec3(0.0, 1.0, 0.0), s), vec3(0.3, 0.5, 0.2)) * 20.0, lu = (0.10 + cl) * 1.15, z = max(d.y, 0.0); vec3 g = mix(vec3(0.93, 1.0, 1.03), vec3(0.72, 0.84, 0.96), smoothstep(0.0, 0.55, z)) * lu * (1.30 - 0.62 * smoothstep(0.0, 0.55, z)) * (1.0 + 0.55 * pow(max(dot(d, s), 0.0), 3.0)); c = mix(c, g, uTem); } gl_FragColor = vec4(c, 1.0); }` });
    this.quad = new THREE.Mesh(tri, this.mLut); this.quad.frustumCulled = false; this.esc = new THREE.Scene(); this.esc.add(this.quad); this.cam = new THREE.Camera();
    // cúpula visible
    this.mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: true, fog: false, toneMapped: true, uniforms: { uCielo: U.uCielo, uSolDir: U.uSolDir, uSolCol: U.uSolCol, uT: U.uT, uRuido: { value: texRuido }, uNubes: { value: 0.62 }, uEsc: U.uEscCielo, uDisco: { value: 1 }, uLuna: U.uLuna, uLunaCol: U.uLunaCol, uEstrellas: { value: 0 }, uTem: U.uTem },
      vertexShader: `varying vec3 vD; void main() { vD = normalize((modelMatrix * vec4(position, 0.0)).xyz); vec4 p = projectionMatrix * vec4((viewMatrix * vec4(vD, 0.0)).xyz, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: `varying vec3 vD; uniform vec3 uSolCol; uniform vec3 uLuna, uLunaCol; uniform float uT, uNubes, uEsc, uDisco, uEstrellas, uTem; uniform sampler2D uRuido; ${MAPA_CIELO}
      #include <common>
      float f(vec2 p) { return texture2D(uRuido, p).r * 0.55 + texture2D(uRuido, p * 2.3 + 0.17).g * 0.28 + texture2D(uRuido, p * 5.1 + 0.4).b * 0.17; }
      float hs(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
      vec3 luna(vec3 d) { float ml = dot(d, uLuna); if (ml < 0.9 || uLunaCol.g < 0.001) return vec3(0.0); vec3 l = uLuna, u = normalize(cross(vec3(0.0, 1.0, 0.0), l)), v = cross(l, u); vec2 q = vec2(dot(d, u), dot(d, v)) / 0.0066; float r = length(q), a = 1.0 - smoothstep(0.96, 1.04, r); vec3 n = u * q.x + v * q.y - l * sqrt(max(0.0, 1.0 - r * r)); float fa = smoothstep(-0.06, 0.12, dot(n, uSolDir)), fz = 0.5 - 0.5 * dot(l, uSolDir); float ma = texture2D(uRuido, q * 0.11 + 0.37).r * 0.6 + texture2D(uRuido, q * 0.27 + 0.1).g * 0.4; float ma2 = 0.60 + 0.40 * smoothstep(0.36, 0.60, ma); return uLunaCol * (a * fa * ma2 * 5.0 + (0.16 * pow(max(ml, 0.0), 5200.0) + 0.050 * pow(max(ml, 0.0), 420.0)) * fz * fz); }
      void main() { vec3 d = normalize(vD); vec3 c = luzCielo(d) * uEsc; float mu = dot(d, uSolDir);
        if (uEstrellas > 0.01 && d.y > 0.02) { vec3 p = d * 95.0, ce = floor(p); float h = hs(ce); if (h > 0.976) { vec3 o = ce + 0.25 + 0.5 * vec3(hs(ce + 1.3), hs(ce + 2.7), hs(ce + 4.1)); float w = length(p - o), br = (h - 0.976) / 0.024; c += mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.88, 0.72), hs(ce + 7.7)) * uEstrellas * (0.02 + 0.34 * br * br * br) * smoothstep(0.075 + 0.05 * br, 0.0, w) * smoothstep(0.02, 0.35, d.y); } }
        if (d.y > 0.005) { vec2 p = d.xz / (d.y + 0.11); p += vec2(uT * 0.0016, uT * 0.0007); vec2 q = vec2(p.x * 0.80 + p.y * 0.60, -p.x * 0.60 + p.y * 0.80); float w = f(q * 0.021 + 0.3) - 0.5; float n = f(vec2(q.x * 0.028, q.y * 0.115) + w * 0.16); float m = smoothstep(0.42, 0.70, f(q * 0.012 + 0.71)); float a = smoothstep(0.50, 0.80, n) * m; float n2 = f(vec2(q.x * 0.085, q.y * 0.20) + 0.5 + w * 0.2); a += 0.22 * smoothstep(0.52, 0.85, n2) * smoothstep(0.50, 0.62, f(q * 0.02 + 0.13)); a *= smoothstep(0.015, 0.20, d.y) * uNubes;
          vec3 cn = uSolCol * (0.085 + 0.30 * pow(max(mu, 0.0), 7.0)) + luzCielo(normalize(vec3(d.x, 0.35, d.z))) * uEsc * 0.95; c = mix(c, cn, clamp(a, 0.0, 0.85)); }
        if (uTem > 0.001) { float y = max(d.y, 0.0); vec2 p = d.xz / (y + 0.13); vec2 v = vec2(-0.0030, 0.0048) * uT; float w = texture2D(uRuido, p * 0.0105 + v * 0.5).r - 0.5; float a = texture2D(uRuido, p * vec2(0.0125, 0.0165) + w * 0.045 + v).r, b = texture2D(uRuido, p * vec2(0.034, 0.046) + w * 0.07 + v * 1.5 + 0.31).g, e = texture2D(uRuido, p * 0.115 + w * 0.10 + v * 2.2 + 0.67).b, n = a * 0.56 + b * 0.30 + e * 0.14, s = smoothstep(0.34, 0.66, n), o = smoothstep(0.0, 0.14, d.y); vec3 g = c * mix(0.34, 1.42, s) * mix(vec3(0.86, 0.95, 1.08), vec3(1.05, 1.02, 0.96), s); c = mix(c, mix(c * 1.06, g, o), uTem); }
        c += luna(d) * (1.0 - uTem);
        c += uDisco * (1.0 - uTem) * uSolCol * (smoothstep(0.99994, 0.99998, mu) * 60.0 + 0.10 * pow(max(mu, 0.0), 900.0) + 0.018 * pow(max(mu, 0.0), 60.0));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.cupula = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), this.mat); this.cupula.frustumCulled = false; this.cupula.renderOrder = 900; this.cupula.matrixAutoUpdate = false;
    // escena para la luz ambiente: cielo arriba y suelo iluminado abajo
    this.mEnv = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, toneMapped: false, uniforms: { uCielo: U.uCielo, uSolDir: U.uSolDir, uEsc: U.uEscCielo, uSuelo: { value: new THREE.Color() }, uMar: { value: new THREE.Color() } }, vertexShader: `varying vec3 vD; void main() { vD = (modelMatrix * vec4(position, 0.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec3 vD; uniform vec3 uSuelo, uMar; uniform float uEsc; ${MAPA_CIELO} void main() { vec3 d = normalize(vD); vec3 c = min(luzCielo(normalize(vec3(d.x, max(d.y, 0.012), d.z))) * uEsc, vec3(6.0)); c = mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))) * vec3(1.05, 1.0, 0.95), c, 0.66); float m = smoothstep(-0.25, 0.35, d.x * 0.7071 - d.z * 0.7071); vec3 g = mix(uSuelo, uMar, m * 0.7); c = mix(g, c, smoothstep(-0.10, 0.02, d.y)); gl_FragColor = vec4(c, 1.0); }` });
    this.escEnv = new THREE.Scene(); this.escEnv.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), this.mEnv)); this.pm = new THREE.PMREMGenerator(renderer);
  }
  // color del sol que llega al suelo (la misma cuenta que el shader, en JS)
  solColor(dir) {
    const BR = [5.8e-6, 13.56e-6, 33.1e-6], BO = [0.65e-6, 1.88e-6, 0.085e-6], BM = 4e-6 * this.bruma * 1.11, RT = 6360e3, RA = 6440e3, y0 = RT + 60, sy = Math.max(dir.y, -0.02), b = y0 * sy, t = -b + Math.sqrt(b * b - y0 * y0 + RA * RA), od = [0, 0, 0], n = 40;
    for (let i = 0; i < n; i++) { const q = t * (i + .5) / n, h = Math.max(0, Math.hypot(Math.sqrt(Math.max(0, 1 - sy * sy)) * q, y0 + sy * q) - RT), dt = t / n; od[0] += Math.exp(-h / 8000) * dt; od[1] += Math.exp(-h / 1250) * dt; od[2] += Math.max(0, 1 - Math.abs(h - 25e3) / 15e3) * dt; }
    const o = Math.min(1, Math.max(0, (dir.y + 0.012) / 0.03)); return new THREE.Color(...[0, 1, 2].map(k => Math.exp(-(BR[k] * od[0] + BM * od[1] + BO[k] * od[2])) * o));
  }
  actualiza(dir0, E0) {   // al cambiar la hora; por debajo de −8,5° el cielo ya no cambia
    const dir = dir0.clone(); { const s = Math.sin(-8.5 * R); if (dir.y < s) { const l = Math.hypot(dir.x, dir.z) || 1, k = Math.cos(-8.5 * R) / l; dir.set(dir.x * k, s, dir.z * k); } } this.mat.uniforms.uEstrellas.value = Math.min(1, Math.max(0, (-0.055 - dir0.y) / 0.09)); const U = this.U, r = this.r; U.uSolDir.value.copy(dir); const c = this.solColor(dir); U.uSolCol.value.copy(c).multiplyScalar(E0 * (1 - 0.93 * U.uTem.value)); U.uEscCielo.value = E0 / 20 * 2.3 * crepusculo(dir.y); this.mLut.uniforms.uS.value.copy(dir); this.mLut.uniforms.uBruma.value = this.bruma;
    const rt = r.getRenderTarget(), au = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.lut); r.render(this.esc, this.cam); r.setRenderTarget(rt);
    const alt = Math.max(0, dir.y), sue = this.mEnv.uniforms.uSuelo.value, cie = 0.10 * U.uEscCielo.value * (0.35 + 0.65 * Math.min(1, alt * 4)); sue.setRGB(0.36 * (c.r * E0 * alt / Math.PI * 0.75 + cie * 0.9), 0.32 * (c.g * E0 * alt / Math.PI * 0.75 + cie), 0.26 * (c.b * E0 * alt / Math.PI * 0.75 + cie * 1.15)); this.mEnv.uniforms.uMar.value.setRGB(cie * 0.12, cie * 0.22, cie * 0.32);
    const v = this.env; this.env = this.pm.fromScene(this.escEnv, 0.0, 0.1, 100); if (v) v.dispose(); r.shadowMap.autoUpdate = au; return this.env.texture;
  }
}
