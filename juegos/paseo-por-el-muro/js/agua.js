// El Cantábrico: oleaje, reflejo del cielo, centelleo del sol, fondo que se transparenta y espuma en la orilla y en el muro.
import * as THREE from 'three';
import { U, BRUMA, SOMBRA } from './motor.js';
import { MAPA_CIELO } from './cielo.js';

export function mapaFondo(j, buf) {   // cotas del fondo (cm) y distancia al muro
  const { x0, y0, p, nx, ny, d, w } = j.extra.fondo, a = new Int16Array(buf, d[0], d[1]), m = new Uint8Array(buf, w[0], w[1]), h = new Float32Array(nx * ny), t = new Uint16Array(nx * ny * 2);
  for (let i = 0, k = 0; i < ny; i++) { let v = 0; for (let c = 0; c < nx; c++, k++) { v += a[k]; h[k] = v / 100; t[k * 2] = THREE.DataUtils.toHalfFloat(h[k]); t[k * 2 + 1] = THREE.DataUtils.toHalfFloat(m[k] / 10); } }
  const x = new THREE.DataTexture(t, nx, ny, THREE.RGFormat, THREE.HalfFloatType); x.minFilter = x.magFilter = THREE.LinearFilter; x.wrapS = x.wrapT = THREE.ClampToEdgeWrapping; x.needsUpdate = true;
  U.uFondo = { value: x }; U.uFondoR = { value: new THREE.Vector4(x0 - p / 2, y0 - p / 2, 1 / (nx * p), 1 / (ny * p)) };
  const cota = (X, Y) => { const fx = Math.min(Math.max((X - x0) / p, 0), nx - 1.001), fy = Math.min(Math.max((Y - y0) / p, 0), ny - 1.001), i = fx | 0, k = fy | 0, u = fx - i, v = fy - k, q = k * nx + i; return (h[q] * (1 - u) + h[q + 1] * u) * (1 - v) + (h[q + nx] * (1 - u) + h[q + nx + 1] * u) * v; };
  return { cota, tex: x };
}
const OLAS = /* glsl */`
  uniform sampler2D uFondo; uniform vec4 uFondoR; uniform float uT, uMarea, uMar, uTem;
  vec2 fondoEn(vec2 p) { vec2 q = (vec2(p.x, -p.y) - uFondoR.xy) * uFondoR.zw; vec2 f = texture2D(uFondo, q).rg; float s = smoothstep(0.985, 1.0, q.x) + smoothstep(0.98, 1.0, q.y) + smoothstep(0.010, 0.0, q.x) + smoothstep(0.012, 0.0, q.y); return mix(f, vec2(-12.0, 25.0), clamp(s, 0.0, 1.0)); }
  // al abrigo del cerro y de los diques (el puerto, al oeste) el agua está casi quieta
  float abrigo(vec2 p) { return 1.0 - 0.90 * smoothstep(-215.0, -285.0, p.x) * smoothstep(-330.0, -230.0, p.y); }
  float cresta(float f) { float s = 0.5 + 0.5 * sin(f); return s * s * (1.15 + 0.35 * s) - 0.55; }
  float gorda(vec2 p, float d) { return smoothstep(0.2, 3.6, d) * abrigo(p) * (1.75 * cresta(dot(p, vec2(-0.42, 0.91)) * 0.088 - uT * 0.93) + 0.80 * cresta(dot(p, vec2(-0.72, 0.69)) * 0.137 - uT * 1.16 + 1.7) + 0.42 * cresta(dot(p, vec2(-0.05, 1.0)) * 0.263 - uT * 1.60 + 0.6)); }
  // mar de fondo que entra del nordeste; cerca de la orilla las crestas siguen las curvas de nivel
  float mar(vec2 p, float d) { float a = smoothstep(0.3, 5.0, d) * uMar * abrigo(p); vec2 k1 = vec2(-0.42, 0.91), k2 = vec2(-0.72, 0.69), k3 = vec2(-0.10, 0.995), k4 = vec2(-0.88, 0.47);
    float h = 0.15 * sin(dot(p, k1) * 0.205 - uT * 1.42) + 0.085 * sin(dot(p, k2) * 0.335 - uT * 1.81 + 1.3) + 0.055 * sin(dot(p, k3) * 0.58 - uT * 2.38 + 4.0) + 0.034 * sin(dot(p, k4) * 0.93 - uT * 3.02 + 2.2); h *= a; if (uTem > 0.001) h += uTem * gorda(p, d); return h; }
  float faseR(vec2 p, float d, sampler2D ru) { return d * 8.5 + dot(p, vec2(0.050, -0.085)) + uT * 0.86 + (texture2D(ru, p * 0.0023).r - 0.5) * 9.0; }
  float rompe(float f, float d) { float s = fract(f / 6.2831853); float c = smoothstep(0.0, 0.22, s) * smoothstep(1.0, 0.22, s); return c * 0.24 * uMar * smoothstep(0.02, 0.30, d) * smoothstep(1.9, 0.6, d); }`;
export class Agua {
  constructor(scene, sol, texOlas, texEspuma) {
    const nr = 120, ns = 180, pos = new Float32Array((nr + 1) * (ns + 1) * 3), ix = []; let k = 0;
    for (let i = 0; i <= nr; i++) { const r = i === 0 ? 0 : 0.9 * (Math.pow(1.0865, i) - 1) / 0.0865 * (i > 108 ? Math.pow(1.12, i - 108) : 1); for (let s = 0; s <= ns; s++) { const a = s / ns * Math.PI * 2; pos[k++] = r * Math.cos(a); pos[k++] = 0; pos[k++] = r * Math.sin(a); } }
    for (let i = 0; i < nr; i++) for (let s = 0; s < ns; s++) { const a = i * (ns + 1) + s, b = a + ns + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(ix);
    U.uMar = { value: 1 }; this.un = { ...U, uOlas: { value: texOlas }, uEsp: { value: texEspuma }, uMB: { value: sol.b.shadow.matrix } };
    this.mat = new THREE.ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: true, uniforms: this.un, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `varying vec3 vP; uniform sampler2D uRuidoG; ${OLAS} void main() { vec3 p = (modelMatrix * vec4(position, 1.0)).xyz; float r = length(position.xz); vec2 fo = fondoEn(p.xz); float d = uMarea - fo.x; float at = 1.0 - smoothstep(260.0, 900.0, r); p.y = uMarea + (mar(p.xz, d) + rompe(faseR(p.xz, d, uRuidoG), d) * (1.0 - smoothstep(120.0, 420.0, r))) * at; p.y += 0.035 * sin(uT * 0.55 + p.x * 0.05) * smoothstep(0.8, 0.0, d); vP = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
      fragmentShader: `varying vec3 vP; uniform sampler2D uOlas, uEsp, uRuidoG; uniform vec3 uSolCol, uLuna, uLunaCol; uniform mat4 uMB; ${MAPA_CIELO} ${BRUMA} ${OLAS} uniform highp sampler2DShadow uSomB; uniform vec4 uSomR;
        #include <common>
        void main() { vec3 V = cameraPosition - vP; float dist = length(V); V /= dist; vec2 p = vP.xz; vec2 fo = fondoEn(p); float d = uMarea - fo.x;
          if (d < -0.30) discard;
          // pendiente: mar de fondo por diferencias y tres capas de rizado
          float e = 0.35 + dist * 0.004, at = 1.0 - smoothstep(260.0, 900.0, dist), ar = 1.0 - smoothstep(120.0, 420.0, dist); vec2 s = vec2(0.0); float f0 = faseR(p, d, uRuidoG), h0 = mar(p, d) + rompe(f0, d) * ar;
          { vec2 q = p + vec2(e, 0.0); float dq = uMarea - fondoEn(q).x; s.x = (mar(q, dq) + rompe(faseR(q, dq, uRuidoG), dq) * ar - h0) / e; q = p + vec2(0.0, e); dq = uMarea - fondoEn(q).x; s.y = (mar(q, dq) + rompe(faseR(q, dq, uRuidoG), dq) * ar - h0) / e; } s *= at; s /= 1.0 + 1.6 * length(s);
          float ca = smoothstep(-0.05, 0.55, d); vec2 a1 = texture2D(uOlas, p / 27.0 + vec2(-0.011, 0.019) * uT).rg - 0.5, a2 = texture2D(uOlas, mat2(0.80, 0.60, -0.60, 0.80) * p / 9.7 + vec2(0.021, 0.027) * uT).rg - 0.5, a3 = texture2D(uOlas, mat2(0.92, -0.39, 0.39, 0.92) * p / 3.1 + vec2(-0.05, 0.043) * uT).rg - 0.5, a4 = texture2D(uOlas, p / 141.0 + vec2(0.0016, 0.0023) * uT).rg - 0.5;
          vec2 det = a4 * 0.34 + a1 * 0.70 + a2 * 0.44 * (1.0 - 0.5 * smoothstep(60.0, 260.0, dist)) + a3 * 0.17 * (1.0 - smoothstep(14.0, 70.0, dist)); float rac = 0.72 + 0.65 * smoothstep(0.35, 0.7, texture2D(uRuidoG, p * 0.0009 + uT * 0.0006).r); s += det * rac * (0.25 + 0.75 * ca) * mix(0.62, 1.0, clamp(uMar, 0.0, 1.0)) * mix(0.34, 1.0, abrigo(p));
          vec3 N = normalize(vec3(-s.x, 1.0, -s.y)); float nv = max(dot(N, V), 0.0); if (nv < 0.03) { N = normalize(N + V * (0.06 - nv)); nv = max(dot(N, V), 0.02); }
          float s2 = 0.0045 + 0.018 * smoothstep(15.0, 420.0, dist) * rac, sg = sqrt(s2), F = 0.02 + 0.98 * pow(1.0 - nv, 5.0 * exp(-2.69 * sg)) / (1.0 + 22.7 * pow(sg, 1.5));
          vec3 R = reflect(-V, N); R.y = abs(R.y) + 0.10 * smoothstep(30.0, 400.0, dist); vec3 cie = luzCielo(normalize(R)) * uEscCielo;
          float som = 1.0; { vec4 q = uMB * vec4(vP + vec3(0.0, 0.3, 0.0), 1.0); vec2 f = abs(q.xy - 0.5) * 2.0; if (max(f.x, f.y) < 0.97 && q.z < 1.0) { som = 0.0; for (int i = 0; i < 4; i++) som += texture(uSomB, vec3(q.xy + (vec2(float(i & 1), float(i >> 1)) - 0.5) * 2.0 * uSomR.y, q.z)); som *= 0.25; } }
          // brillo del sol: lóbulo ancho a lo lejos y destellos de cerca
          vec3 H = normalize(V + uSolDir); float nh = max(dot(N, H), 0.0), a = 0.0022 + s2 * 1.55, k = nh * nh * (a - 1.0) + 1.0, D = a / (3.14159 * k * k); float Fs = 0.02 + 0.98 * pow(1.0 - max(dot(V, H), 0.0), 5.0); vec3 bri = uSolCol * D * Fs * 0.25 / max(0.12, max(nv, uSolDir.y)) * smoothstep(0.0, 0.03, uSolDir.y) * som;
          if (uLunaCol.g > 0.001) { vec3 Hl = normalize(V + uLuna); float nl = max(dot(N, Hl), 0.0), al2 = 0.0022 + s2 * 1.55, kl = nl * nl * (al2 - 1.0) + 1.0; bri += uLunaCol * al2 / (3.14159 * kl * kl) * (0.02 + 0.98 * pow(1.0 - max(dot(V, Hl), 0.0), 5.0)) * 0.25 / max(0.12, max(nv, uLuna.y)) * 0.9; }
          // color del agua, con arena en suspensión donde rompe
          float el = max(uSolDir.y, 0.0); vec3 E = uSolCol * el * 0.75 * mix(0.35, 1.0, som) + luzCielo(vec3(0.0, 1.0, 0.0)) * uEscCielo * 2.2; float tur = smoothstep(2.6, 0.2, d) * 0.75; vec3 alb = mix(mix(vec3(0.012, 0.072, 0.092), vec3(0.050, 0.098, 0.092), uTem), vec3(0.120, 0.145, 0.105), max(tur, uTem * 0.45 * smoothstep(9.0, 2.0, d))); vec3 cue = alb * E * 0.3183 * (1.0 + 1.6 * max(0.0, h0) );
          vec3 abs_ = vec3(0.75, 0.30, 0.26) * 1.5; float T = dot(exp(-max(d, 0.0) * abs_ / max(nv, 0.25) * 0.7), vec3(0.3, 0.45, 0.25)) * (1.0 - tur * 0.35); T *= 1.0 - smoothstep(60.0, 240.0, dist) * 0.6; float al = 1.0 - T * (1.0 - F); vec3 c = cue * (1.0 - T) * (1.0 - F) + cie * F + bri;
          // espuma: orla de la orilla, cola de las rompientes y golpe contra el muro
          vec2 pe = p + s * 0.8; float t1 = texture2D(uEsp, pe / 6.3 + vec2(0.006, -0.004) * uT).r, t2 = texture2D(uEsp, mat2(0.6, 0.8, -0.8, 0.6) * pe / 2.3 - vec2(0.012, 0.009) * uT).r, te = t1 * 0.62 + t2 * 0.38; te = mix(te, 0.42, smoothstep(60.0, 300.0, dist));
          float fr = fract(f0 / 6.2831853), zo = smoothstep(0.0, 0.16, d) * smoothstep(1.55, 0.55, d) * uMar, can = smoothstep(0.08, 0.22, fr) * (1.0 - smoothstep(0.24, 0.72, fr)); float am = zo * (0.78 * can * (0.45 + 0.75 * smoothstep(0.35, 0.65, texture2D(uRuidoG, p * 0.012).g)) + 0.10); am = max(am, smoothstep(0.17, 0.0, d + 0.05 * sin(uT * 0.55 + p.x * 0.05)) * 0.62); float mu = fo.y; am = max(am, smoothstep(3.4, 0.2, mu + 1.2 * sin(uT * 0.8 + p.x * 0.23 + p.y * 0.19)) * 0.60 * smoothstep(0.2, 0.8, d) * (0.5 + 0.5 * sin(uT * 0.8 + p.x * 0.11 - p.y * 0.07)));
          if (uTem > 0.001) { float n = texture2D(uRuidoG, p * 0.0093 + vec2(0.0016, -0.0022) * uT).r * 0.6 + texture2D(uRuidoG, p * 0.041 + vec2(-0.003, 0.004) * uT).g * 0.4, ab = abrigo(p), cr = smoothstep(0.38, 1.25, h0 + (n - 0.5) * 2.0); float ra = texture2D(uRuidoG, mat2(0.42, 0.91, -0.91, 0.42) * p * vec2(0.0042, 0.034) + 0.17).r; float ch = max(cr * 0.88, smoothstep(0.46, 0.66, n * 0.45 + ra * 0.55) * 0.58); ch = max(ch, smoothstep(13.0, 1.0, mu + 5.0 * (n - 0.5)) * 0.88 * smoothstep(0.05, 0.6, d)); ch = max(ch, smoothstep(4.2, 0.6, d) * 0.62); am = max(am, ch * uTem * mix(0.25, 1.0, ab)); }
          float es = smoothstep(1.0 - am, 1.0 - am + 0.34, te + 0.16) * smoothstep(0.0, 0.05, am); vec3 ce = vec3(0.80, 0.82, 0.82) * E * 0.3183 * (0.8 + 0.4 * te); ce = max(ce, c * 0.95); c = mix(c, ce, es * 0.94); al = mix(al, 1.0, es * 0.94);
          float bo = smoothstep(-0.02, 0.06, d); al *= bo; c *= bo; c = al > 0.001 ? conBruma(c / al, vP, cameraPosition) * al : vec3(0.0);
          gl_FragColor = vec4(c, al);
          #if defined(TONE_MAPPING)
            gl_FragColor.rgb = al > 0.001 ? toneMapping(gl_FragColor.rgb / al) * al : vec3(0.0);
          #endif
          gl_FragColor = al > 0.001 ? vec4(linearToOutputTexel(vec4(gl_FragColor.rgb / al, 1.0)).rgb * al, al) : vec4(0.0); }` });
    this.malla = new THREE.Mesh(g, this.mat); this.malla.frustumCulled = false; this.malla.renderOrder = 950; this.malla.matrixAutoUpdate = false; scene.add(this.malla);
  }
  sigue(cam) { this.malla.position.set(Math.round(cam.position.x), 0, Math.round(cam.position.z)); this.malla.updateMatrix(); this.malla.matrixWorldNeedsUpdate = true; }
}
