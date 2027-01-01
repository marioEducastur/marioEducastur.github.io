// Motor: uniformes comunes, sombras en dos cascadas con penumbra, luz ambiente horneada, bruma y tono.
import * as THREE from 'three';
import { MAPA_CIELO } from './cielo.js';

export const U = { uCielo: { value: null }, uSolDir: { value: new THREE.Vector3(0, 1, 0) }, uSolCol: { value: new THREE.Color(1, 1, 1) }, uEscCielo: { value: 1 }, uT: { value: 0 }, uSomA: { value: null }, uSomB: { value: null }, uSomR: { value: new THREE.Vector4() }, uRuidoG: { value: null }, uNiebla: { value: 1 / 13000 }, uMojado: { value: -4.2 }, uMarea: { value: -5.7 }, uViento: { value: new THREE.Vector2(1, 0) }, uAmb: { value: 1 }, uNoche: { value: 0 }, uLuz: { value: null }, uLuzR: { value: new THREE.Vector4(0, 0, 1, 1) }, uLuzK: { value: 0 }, uConfeti: { value: 0 }, uLuzH: { value: new THREE.Vector2(3.5, 17) }, uFoco: { value: 0 }, uLuna: { value: new THREE.Vector3(0, -1, 0) }, uLunaCol: { value: new THREE.Color(0, 0, 0) }, uTem: { value: 0 }, uLluvia: { value: 0 } };

// ---- tono: curva fílmica con hombro suave (se usa igual al pintar en pantalla y en el acabado)
export const TONO = /* glsl */`
  vec3 tonoEscena(vec3 c) { c = max(c, 0.0); 
    const mat3 A = mat3(0.856627153315983, 0.137318972929847, 0.11189821299995, 0.0951212405381588, 0.761241990602591, 0.0767994186031903, 0.0482516061458583, 0.101439036467562, 0.811302368396859);
    const mat3 B = mat3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826, -0.11060664309660323, 1.157823702216272, -0.11060664309660294, -0.016493938717834573, -0.016493938717834257, 1.2519364065950405);
    const mat3 S = mat3(0.6274, 0.0691, 0.0164, 0.3293, 0.9195, 0.0880, 0.0433, 0.0113, 0.8956), Si = mat3(1.6605, -0.1246, -0.0182, -0.5876, 1.1329, -0.1006, -0.0728, -0.0083, 1.1187);
    c = A * (S * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / (4.026069 + 12.47393), 0.0, 1.0); vec3 x2 = c * c, x4 = x2 * x2; c = 15.5 * x4 * x2 - 40.14 * x4 * c + 31.96 * x4 - 6.868 * x2 * c + 0.4298 * x2 + 0.1191 * c - 0.00232;
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = pow(max(c, 0.0), vec3(1.22)); l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = l + (c - l) * 1.16; c = B * c; c = pow(max(vec3(0.0), c), vec3(2.2)); return clamp(Si * c, 0.0, 1.0); }`;
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', TONO + '\nvec3 CustomToneMapping( vec3 color ) { return tonoEscena( color * toneMappingExposure ); }');

// ---- sombra del sol: cascada cercana con penumbra variable; la lejana, fija hasta que hace falta rehacerla
export const SOMBRA = /* glsl */`
  uniform highp sampler2DShadow uSomA, uSomB; uniform vec4 uSomR;   // x: 1/lado A, y: 1/lado B, z: metros de A, w: calidad
  float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
  vec2 vogel(float i, float n, float g) { float r = sqrt((i + 0.5) / n), a = i * 2.39996323 + g; return r * vec2(cos(a), sin(a)); }
  float sombraSol(vec4 ca, vec4 cb, sampler2D prof) {
    vec3 a = ca.xyz / ca.w, b = cb.xyz / cb.w; float g = ign(gl_FragCoord.xy) * 6.2831853; vec2 e = abs(a.xy - 0.5) * 2.0; float k = smoothstep(0.86, 0.98, max(e.x, e.y)), s = 1.0;
    if (k < 1.0 && a.z < 1.0) {
      float rad = 1.6 * uSomR.x; 
      #if CALIDAD > 1
        float ob = 0.0, nb = 0.0; float bus = 0.55 / uSomR.z; for (int i = 0; i < 8; i++) { vec2 o = vogel(float(i), 8.0, g) * bus; float d = unpackRGBAToDepth(texture2D(prof, a.xy + o)); if (d < a.z - 0.0004) { ob += d; nb += 1.0; } }
        if (nb > 0.0) { float dz = (a.z - ob / nb) * PROF_A; rad = clamp(dz * 0.0105 / uSomR.z, 1.1 * uSomR.x, 0.42 / uSomR.z); }
        s = 0.0; for (int i = 0; i < 12; i++) s += texture(uSomA, vec3(a.xy + vogel(float(i), 12.0, g) * rad, a.z)); s /= 12.0;
      #else
        s = 0.0; for (int i = 0; i < 5; i++) s += texture(uSomA, vec3(a.xy + vogel(float(i), 5.0, g) * rad, a.z)); s /= 5.0;
      #endif
    }
    if (k > 0.0) { vec2 f = abs(b.xy - 0.5) * 2.0; float t = 1.0; if (max(f.x, f.y) < 1.0 && b.z < 1.0) { t = 0.0; for (int i = 0; i < 5; i++) t += texture(uSomB, vec3(b.xy + vogel(float(i), 5.0, g) * 1.5 * uSomR.y, b.z)); t /= 5.0; } t = mix(t, 1.0, smoothstep(0.90, 1.0, max(f.x, f.y))); s = mix(s, t, k); }
    return s;
  }`;
export const BRUMA = /* glsl */`
  uniform float uNiebla, uEscCielo;
  vec3 conBruma(vec3 c, vec3 pm, vec3 cam) { vec3 v = pm - cam; float d = length(v); vec3 r = v / max(d, 1e-3); float hm = max(0.0, (pm.y + cam.y) * 0.5 + 6.0); float f = 1.0 - exp(-d * uNiebla * exp(-hm / 420.0)); vec3 l = luzCielo(normalize(vec3(r.x, max(r.y, 0.0) * 0.6 + 0.028, r.z))) * uEscCielo; vec3 ab = exp(-d * uNiebla * vec3(0.55, 0.85, 1.35)); return c * mix(vec3(1.0 - f), ab, 0.65) + l * f * 0.92; }`;

// Papelillos caídos: dos capas de rectángulos de color repartidos por casillas, más juntos donde sopla menos el viento
const CONFETI = /* glsl */`if (uConfeti > 0.001) { vec2 p = vMundo.xz; float w = length(fwidth(p)) * 0.55, dC = distance(vMundo, cameraPosition); vec3 nC = normalize(cross(dFdx(vMundo), dFdy(vMundo))); if (abs(nC.y) > 0.75 && w < 0.06) {
  float den = uConfeti * smoothstep(0.34, 0.74, texture2D(uRuidoG, p * 0.019 + 0.13).r * 0.62 + texture2D(uRuidoG, p * 0.117).g * 0.38) * mix(1.0, 0.55, smoothstep(6.0, 40.0, dC));
  for (int i = 0; i < 2; i++) { float e = i == 0 ? 0.082 : 0.121; vec2 q = mat2(0.8, 0.6, -0.6, 0.8) * p / e + float(i) * 17.3, c = floor(q), f = fract(q) - 0.5; vec3 h = fract(sin(vec3(dot(c, vec2(127.1, 311.7)), dot(c, vec2(269.5, 183.3)), dot(c, vec2(419.2, 371.9)))) * 43758.5453); if (h.x > den) continue;
    float a = h.y * 6.2832 + h.z * 3.0; vec2 o = (h.yz - 0.5) * 0.62, r = mat2(cos(a), sin(a), -sin(a), cos(a)) * (f - o) * e; vec2 t = h.z < 0.35 ? vec2(0.0085) : vec2(0.0135, 0.0075); float s = h.z < 0.35 ? length(r) - t.x : max(abs(r.x) - t.x, abs(r.y) - t.y); float k = fract(h.y * 7.13 + h.x * 31.0) * 6.0; vec3 co = k < 1.0 ? vec3(0.55, 0.006, 0.050) : k < 2.0 ? vec3(0.92, 0.45, 0.011) : k < 3.0 ? vec3(0.005, 0.26, 0.27) : k < 4.0 ? vec3(0.14, 0.026, 0.28) : k < 5.0 ? vec3(0.80, 0.092, 0.027) : vec3(0.85, 0.83, 0.77);
    diffuseColor.rgb = mix(diffuseColor.rgb, co * (0.75 + 0.4 * h.x / max(den, 0.05)), (1.0 - smoothstep(-w, w, s)) * min(1.0, 0.010 / w)); } } }`;
// Suelo mojado: más oscuro y liso, con charcos donde el ruido manda y picaduras de la lluvia
const MOJADO = /* glsl */`float chV = 0.0; if (uLluvia > 0.001) { vec2 q = vMundo.xz; vec3 nM = normalize(cross(dFdx(vMundo), dFdy(vMundo))); float pl = smoothstep(0.92, 0.995, abs(nM.y)), n = texture2D(uRuidoG, q * 0.023).r * 0.58 + texture2D(uRuidoG, q * 0.137 + 0.21).g * 0.42; chV = uLluvia * pl * smoothstep(0.545, 0.66, n); diffuseColor.rgb *= mix(1.0, 0.50, uLluvia) * mix(1.0, 0.72, chV); }`;
const MOJADO_N = /* glsl */`if (uLluvia > 0.001) { vec2 q = vMundo.xz * 0.9; float d = distance(vMundo, cameraPosition), g = fract(uT * 1.7); vec2 r = (texture2D(uRuidoG, q * 1.9 + floor(uT * 9.0) * 0.137).rg - 0.5) * 0.10 * smoothstep(26.0, 5.0, d); normal = normalize(mix(normal, normalize(vNormal) + (viewMatrix * vec4(r.x, 0.0, r.y, 0.0)).xyz, chV * 0.94)); }`;
// Parche común a todos los materiales con luz
const CAL = { valor: 2 }; export const calidadSombra = v => { CAL.valor = v; };
export function parche(m, o = {}) {
  const clave = JSON.stringify([o.ao, o.paq, o.macro, o.mojado, o.viento, o.hoja, o.extraClave, CAL.valor]);
  m.customProgramCacheKey = () => clave + CAL.valor;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, U, o.uniformes || {});
    s.defines = Object.assign({}, s.defines, { CALIDAD: CAL.valor, PROF_A: '260.0' });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
      varying vec3 vMundo; uniform float uT; ${o.ao ? 'attribute vec4 aTinte; varying vec4 vTinte;' : ''} ${o.vPars || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n ${o.vCuerpo || ''}`)
      .replace('#include <fog_vertex>', `{ vec4 q = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          q = instanceMatrix * q;
        #endif
        vMundo = (modelMatrix * q).xyz; } ${o.ao ? 'vTinte = aTinte;' : ''} ${o.vFin || ''}`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vMundo; ${o.ao ? 'varying vec4 vTinte;' : ''} uniform sampler2D uRuidoG; uniform float uMojado, uMarea, uT, uAmb, uNoche, uLuzK, uConfeti, uFoco, uLluvia, uTem; uniform vec2 uLuzH; uniform vec3 uSolCol; uniform sampler2D uLuz; uniform vec4 uLuzR; ${MAPA_CIELO} ${BRUMA} ${o.fPars || ''}`)
      .replace('#include <shadowmap_pars_fragment>', `#include <shadowmap_pars_fragment>\n#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1\n${SOMBRA}\n#endif`)
      .replace('#include <map_fragment>', `#include <map_fragment>
        ${o.ao ? 'vec3 tin = vTinte.rgb * vTinte.rgb * 4.0; diffuseColor.rgb *= tin; float aoV = vTinte.a;' : 'float aoV = 1.0;'}
        ${o.macro ? `{ vec2 q = vMundo.xz + vMundo.y * vec2(0.37, 0.61); float a = texture2D(uRuidoG, q * 0.011).r, b = texture2D(uRuidoG, q * 0.071 + 0.3).g; diffuseColor.rgb *= 1.0 + ${o.macro.toFixed(2)} * ((a - 0.5) * 1.5 + (b - 0.5) * 0.9); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 1.0, 0.92), clamp((a - 0.45) * 2.0, 0.0, 1.0) * ${(o.macro * 1.3).toFixed(2)}); }` : ''}
        ${o.suelo ? CONFETI + MOJADO : ''} ${o.fColor || ''}`)
      .replace('#include <roughnessmap_fragment>', o.paq ? `vec4 nr = texture2D(normalMap, vNormalMapUv); float roughnessFactor = clamp(roughness * nr.b, 0.05, 1.0); ${o.fRugo || ''} ${o.suelo ? 'roughnessFactor = mix(roughnessFactor, mix(0.34, 0.045, chV), uLluvia);' : ''}` : `float roughnessFactor = roughness; ${o.fRugo || ''}`)
      .replace('#include <normal_fragment_maps>', (o.paq ? `{ vec3 mn; mn.xy = (nr.xy * 2.0 - 1.0) * normalScale; mn.z = sqrt(max(0.05, 1.0 - dot(mn.xy, mn.xy))); normal = normalize(tbn * mn); }` : '#include <normal_fragment_maps>') + '\n' + (o.fNormal || '') + (o.suelo ? MOJADO_N : ''))
      .replace('#include <aomap_fragment>', `{ float a = clamp(aoV * uAmb, 0.0, 1.0); vec3 al = material.diffuseColor; vec3 A = 2.0404 * al - 0.3324, B = -4.7951 * al + 0.6417, C = 2.7552 * al + 0.6903; vec3 mb = max(vec3(a), ((a * A + B) * a + C) * a); reflectedLight.indirectDiffuse *= mb;
        #if defined(USE_ENVMAP) && defined(STANDARD)
          float nv = saturate(dot(geometryNormal, geometryViewDir)); reflectedLight.indirectSpecular *= saturate(pow(nv + a, exp2(-16.0 * material.roughness - 1.0)) - 1.0 + a);
        #endif
      }
      if (uLuzK > 0.001) { vec3 nW = normalize((vec4(geometryNormal, 0.0) * viewMatrix).xyz); vec2 ql = (vec2(vMundo.x, -vMundo.z) + vec2(nW.x, -nW.z) * 1.5 - uLuzR.xy) * uLuzR.zw; vec3 El = texture2D(uLuz, ql).rgb * uLuzK; float al = vMundo.y - 0.6; El *= (0.52 + 0.48 * abs(nW.y)) * smoothstep(uLuzH.y, uLuzH.x, al) * smoothstep(-9.0, -1.5, al); reflectedLight.indirectDiffuse += El * material.diffuseColor * mix(0.55, 1.0, aoV); }
      ${o.fLuz || ''}`)
      .replace('#include <opaque_fragment>', `${o.fSalida || ''}\n outgoingLight = conBruma(outgoingLight, vMundo, cameraPosition);\n#include <opaque_fragment>`)
      .replace('#include <fog_fragment>', '');
    // luz directa: un sol, dos mapas de sombra
    const L = THREE.ShaderChunk.lights_fragment_begin, i0 = L.indexOf('#if ( NUM_DIR_LIGHTS > 0 )'), i1 = L.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');
    const nuevo = L.slice(0, i0) + `
      #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
        DirectionalLight directionalLight = directionalLights[ 0 ]; getDirectionalLightInfo( directionalLight, directLight ); float solVe = 1.0;
        #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 1
          if (receiveShadow ${o.hoja ? '' : '&& dot(geometryNormal, directLight.direction) > -0.2'}) solVe = sombraSol(vDirectionalShadowCoord[ 0 ], vDirectionalShadowCoord[ 1 ], directionalShadowMap[ 0 ]);
        #endif
        directLight.color *= solVe; RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight ); ${o.fSol || ''}
      #endif
    ` + L.slice(i1);
    f = f.replace('#include <lights_fragment_begin>', nuevo); s.fragmentShader = f; if (o.compila) o.compila(s); m.userData.sh = s;
  };
  return m;
}

export class Sol {
  constructor(scene, renderer, tamA = 2048, tamB = 2048) {
    this.r = renderer; this.scene = scene; this.a = new THREE.DirectionalLight(0xffffff, 1); this.b = new THREE.DirectionalLight(0xffffff, 1e-6); scene.add(this.a, this.a.target, this.b, this.b.target); this.din = []; this.ladoA = 21; this.ladoB = 170; this.cen = new THREE.Vector3(1e9, 0, 0); this.sucio = true;
    for (const [l, t, m, d] of [[this.a, tamA, this.ladoA, 260], [this.b, tamB, this.ladoB, 700]]) { l.castShadow = true; const s = l.shadow; s.mapSize.set(t, t); const c = s.camera; c.left = c.bottom = -m; c.right = c.top = m; c.near = 1; c.far = d + 1; c.updateProjectionMatrix(); this.mapa(l, t); }
    this.a.shadow.normalBias = 0.022; this.a.shadow.bias = -0.00012; this.b.shadow.normalBias = 0.22; this.b.shadow.bias = -0.0006; this.b.shadow.autoUpdate = false; this.pon();
  }
  mapa(l, t) { const s = l.shadow; if (s.map) { s.map.depthTexture.dispose(); s.map.dispose(); } const d = new THREE.DepthTexture(t, t, THREE.UnsignedIntType); d.compareFunction = THREE.LessEqualCompare; d.minFilter = d.magFilter = THREE.LinearFilter; s.map = new THREE.WebGLRenderTarget(t, t, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, format: THREE.RGBAFormat, depthTexture: d }); s.map.texture.name = 'sombra'; s.mapSize.set(t, t); }
  pon() { U.uSomA.value = this.a.shadow.map.depthTexture; U.uSomB.value = this.b.shadow.map.depthTexture; U.uSomR.value.set(1 / this.a.shadow.mapSize.x, 1 / this.b.shadow.mapSize.x, this.ladoA * 2, 1); }
  tam(tA, tB) { this.mapa(this.a, tA); this.mapa(this.b, tB); this.pon(); this.sucio = true; }
  sigue(foco, centroB) {   // foco: por donde anda la figura; centroB: centro de la cascada lejana
    const d = U.uSolDir.value, y = new THREE.Vector3(0, 1, 0), x = new THREE.Vector3().crossVectors(y, d).normalize(), z = new THREE.Vector3().crossVectors(d, x);
    const fija = (l, p, m, dist) => { const t = 2 * m / l.shadow.mapSize.x, a = Math.round(p.dot(x) / t) * t, b = Math.round(p.dot(z) / t) * t, c = p.dot(d); const q = new THREE.Vector3().addScaledVector(x, a).addScaledVector(z, b).addScaledVector(d, c); l.target.position.copy(q); l.position.copy(q).addScaledVector(d, dist); l.target.updateMatrixWorld(); l.updateMatrixWorld(); };
    fija(this.a, foco, this.ladoA, 150); this.a.color.copy(U.uSolCol.value); this.a.intensity = 1; const osc = U.uSolCol.value.g < 0.004;
    this.a.shadow.autoUpdate = !osc; if (osc && !this.sucio) return;
    if (this.sucio || this.cen.distanceTo(centroB) > 34) { this.cen.copy(centroB); fija(this.b, centroB, this.ladoB, 380); this.b.shadow.needsUpdate = true; this.sucio = false; if (this.hecha) { this.a.shadow.autoUpdate = false; this.a.shadow.needsUpdate = false; } this.apaga = this.din.map(o => { const c = o.castShadow; o.castShadow = false; return c; }); } this.hecha = true;
  }
  tras() { if (this.apaga) { this.din.forEach((o, i) => { o.castShadow = this.apaga[i]; }); this.apaga = null; } }   // después de pintar
}
