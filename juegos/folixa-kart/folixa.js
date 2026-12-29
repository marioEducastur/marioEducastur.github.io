/*
  FOLIXA KART · La carrera de San Xuan por Gijón
  © 2026 Mario Rodríguez Boya. Todos los derechos reservados (código, diseño y textos).
  Datos del circuito, a partir de Gijón 3D: © colaboradores de OpenStreetMap (ODbL); PNOA-LiDAR © Instituto Geográfico Nacional (CC BY 4.0);
  Dirección General del Catastro (CC BY 4.0). Letra: Gabarito (© The Gabarito Project Authors), SIL Open Font License 1.1.
*/
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// ../web/js/gl.js
var gl_exports = {};
__export(gl_exports, {
  EXT: () => EXT,
  Prog: () => Prog,
  VS_PANT: () => VS_PANT,
  a: () => a,
  borraLienzo: () => borraLienzo,
  borraTex: () => borraTex,
  bufer: () => bufer,
  crea: () => crea,
  gl: () => gl,
  lienzo: () => lienzo,
  malla: () => malla,
  pantalla: () => pantalla,
  resuelve: () => resuelve,
  textura: () => textura
});
function crea(canvas) {
  gl = canvas.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
  if (!gl) return null;
  EXT.hf = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");
  EXT.an = gl.getExtension("EXT_texture_filter_anisotropic");
  EXT.ps = gl.getExtension("KHR_parallel_shader_compile");
  EXT.anMax = EXT.an ? gl.getParameter(EXT.an.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 1;
  EXT.tex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  return gl;
}
function textura(o2) {
  const t = o2.d ? o2.capas ? gl.TEXTURE_2D_ARRAY : gl.TEXTURE_3D : gl.TEXTURE_2D, h = gl.createTexture(), [i, f, y] = FMT()[o2.fmt || "rgba8"], R6 = { t, h, w: o2.w, hh: o2.h, d: o2.d, o: o2, i, f, y };
  gl.bindTexture(t, h);
  const niv = o2.mip ? 1 + Math.floor(Math.log2(Math.max(o2.w, o2.h))) : 1;
  if (o2.d) gl.texStorage3D(t, niv, i, o2.w, o2.h, o2.d);
  else gl.texStorage2D(t, niv, i, o2.w, o2.h);
  if (o2.datos) {
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    if (o2.datos instanceof ArrayBuffer || ArrayBuffer.isView(o2.datos)) {
      if (o2.d) gl.texSubImage3D(t, 0, 0, 0, 0, o2.w, o2.h, o2.d, f, y, o2.datos);
      else gl.texSubImage2D(t, 0, 0, 0, o2.w, o2.h, f, y, o2.datos);
    } else gl.texSubImage2D(t, 0, 0, 0, f, y, o2.datos);
  }
  const L = o2.lin === false ? gl.NEAREST : gl.LINEAR;
  gl.texParameteri(t, gl.TEXTURE_MAG_FILTER, L);
  gl.texParameteri(t, gl.TEXTURE_MIN_FILTER, o2.mip ? gl.LINEAR_MIPMAP_LINEAR : L);
  const W = o2.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE;
  gl.texParameteri(t, gl.TEXTURE_WRAP_S, o2.repS === false ? gl.CLAMP_TO_EDGE : o2.repS ? gl.REPEAT : W);
  gl.texParameteri(t, gl.TEXTURE_WRAP_T, W);
  if (o2.d) gl.texParameteri(t, gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE);
  if (o2.an && EXT.an) gl.texParameterf(t, EXT.an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(o2.an, EXT.anMax));
  if (o2.sombra) {
    gl.texParameteri(t, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(t, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  }
  if (o2.mip && o2.datos) gl.generateMipmap(t);
  return R6;
}
function lienzo(w, h, { fmt = "f16", prof = false, ms = 0, mip = false, lin = true, tprof = false } = {}) {
  if (ms) {
    let q2 = null;
    try {
      q2 = gl.getInternalformatParameter(gl.RENDERBUFFER, FMT()[fmt][0], gl.SAMPLES);
    } catch (e) {
    }
    ms = q2 && q2.length ? Math.min(ms, q2[0]) : 0;
  }
  const L = { w, h, ms, f: gl.createFramebuffer() };
  if (fmt) L.tex = textura({ w, h, fmt, mip, lin });
  gl.bindFramebuffer(gl.FRAMEBUFFER, L.f);
  if (fmt) gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, L.tex.h, 0);
  if (tprof) {
    L.prof = textura({ w, h, fmt: tprof === 16 ? "d16" : "d24", sombra: true, lin: true });
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, L.prof.h, 0);
    if (!fmt) {
      gl.drawBuffers([gl.NONE]);
      gl.readBuffer(gl.NONE);
    }
  }
  if (ms) {
    L.fm = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, L.fm);
    L.rc = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, L.rc);
    gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, FMT()[fmt][0], w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, L.rc);
  }
  if (prof) {
    L.rp = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, L.rp);
    ms ? gl.renderbufferStorageMultisample(gl.RENDERBUFFER, ms, gl.DEPTH_COMPONENT24, w, h) : gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, L.rp);
  }
  L.ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  return L;
}
function borraLienzo(L) {
  if (!L) return;
  for (const f of [L.f, L.fm]) f && gl.deleteFramebuffer(f);
  for (const r of [L.rc, L.rp]) r && gl.deleteRenderbuffer(r);
  borraTex(L.tex);
  borraTex(L.prof);
}
function a(L, limpia2) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, L ? L.fm || L.f : null);
  gl.viewport(0, 0, L ? L.w : gl.drawingBufferWidth, L ? L.h : gl.drawingBufferHeight);
  if (limpia2) gl.clear(limpia2);
}
function resuelve(L) {
  if (!L.ms) return;
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, L.fm);
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, L.f);
  gl.blitFramebuffer(0, 0, L.w, L.h, 0, 0, L.w, L.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
}
function bufer(datos, tipo = gl.ARRAY_BUFFER, uso = gl.STATIC_DRAW) {
  if (tipo === gl.ELEMENT_ARRAY_BUFFER) gl.bindVertexArray(null);
  const b = gl.createBuffer();
  gl.bindBuffer(tipo, b);
  gl.bufferData(tipo, datos, uso);
  return b;
}
function malla(atr, indices) {
  const v = gl.createVertexArray();
  gl.bindVertexArray(v);
  for (const [b, z, l] of atr) {
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    for (const [s, n, t, nor, d, div, ent2] of l) {
      gl.enableVertexAttribArray(s);
      ent2 ? gl.vertexAttribIPointer(s, n, t, z, d) : gl.vertexAttribPointer(s, n, t, !!nor, z, d);
      if (div) gl.vertexAttribDivisor(s, div);
    }
  }
  if (indices) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bindVertexArray(null);
  return v;
}
function pantalla() {
  vacia ||= gl.createVertexArray();
  gl.bindVertexArray(vacia);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
var gl, EXT, CAB, Prog, FMT, borraTex, vacia, VS_PANT;
var init_gl = __esm({
  "../web/js/gl.js"() {
    gl = null;
    EXT = {};
    CAB = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D; precision highp sampler2DArray; precision highp sampler2DShadow;\n";
    Prog = class _Prog {
      constructor(nom, vs, fs, def = "", tf = null) {
        this.nom = nom;
        const d = def.split(" ").filter(Boolean).map((x) => "#define " + x.replace("=", " ") + "\n").join(""), p = this.p = gl.createProgram();
        this.sh = [];
        for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
          const h = gl.createShader(t);
          gl.shaderSource(h, CAB + d + s);
          gl.compileShader(h);
          gl.attachShader(p, h);
          this.sh.push(h);
        }
        if (tf) gl.transformFeedbackVaryings(p, tf, gl.INTERLEAVED_ATTRIBS);
        gl.linkProgram(p);
        this.u = null;
        this.v = /* @__PURE__ */ new Map();
        _Prog.todos.push(this);
      }
      listo() {
        return !EXT.ps || gl.getProgramParameter(this.p, EXT.ps.COMPLETION_STATUS_KHR);
      }
      acaba() {
        if (this.u) return;
        if (!gl.getProgramParameter(this.p, gl.LINK_STATUS)) throw new Error(this.nom + ": " + (this.sh.map((h) => gl.getShaderInfoLog(h)).join("\n") + gl.getProgramInfoLog(this.p)).slice(0, 900));
        this.u = {};
        const n = gl.getProgramParameter(this.p, gl.ACTIVE_UNIFORMS);
        let ud = 0;
        gl.useProgram(this.p);
        for (let i = 0; i < n; i++) {
          const a2 = gl.getActiveUniform(this.p, i), k = a2.name.replace("[0]", ""), l = gl.getUniformLocation(this.p, a2.name);
          if (!l) continue;
          const e = { l, t: a2.type, n: a2.size };
          if ([gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_2D_ARRAY, gl.SAMPLER_2D_SHADOW, gl.SAMPLER_CUBE].includes(a2.type)) {
            e.ud = ud;
            gl.uniform1i(l, ud++);
          }
          this.u[k] = e;
        }
      }
      usa(...us) {
        this.acaba();
        gl.useProgram(this.p);
        for (const o2 of us) if (o2) for (const k in o2) this.pon(k, o2[k]);
        return this;
      }
      pon(k, x) {
        const e = this.u[k];
        if (!e || x === void 0 || x === null) return;
        const l = e.l;
        if (e.ud !== void 0) {
          gl.activeTexture(gl.TEXTURE0 + e.ud);
          gl.bindTexture(x.t, x.h);
          return;
        }
        switch (e.t) {
          case gl.FLOAT:
            x.length === void 0 ? gl.uniform1f(l, x) : gl.uniform1fv(l, x);
            break;
          case gl.INT:
          case gl.BOOL:
            gl.uniform1i(l, x);
            break;
          case gl.FLOAT_VEC2:
            gl.uniform2fv(l, x);
            break;
          case gl.FLOAT_VEC3:
            gl.uniform3fv(l, x);
            break;
          case gl.FLOAT_VEC4:
            gl.uniform4fv(l, x);
            break;
          case gl.FLOAT_MAT3:
            gl.uniformMatrix3fv(l, false, x);
            break;
          case gl.FLOAT_MAT4:
            gl.uniformMatrix4fv(l, false, x);
            break;
          case gl.FLOAT_MAT4x3:
            gl.uniformMatrix4x3fv(l, false, x);
            break;
        }
      }
    };
    Prog.todos = [];
    FMT = () => ({ rgba8: [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE], srgb: [gl.SRGB8_ALPHA8, gl.RGBA, gl.UNSIGNED_BYTE], rgb8: [gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE], r8: [gl.R8, gl.RED, gl.UNSIGNED_BYTE], rg8: [gl.RG8, gl.RG, gl.UNSIGNED_BYTE], f16: [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], r32: [gl.R32F, gl.RED, gl.FLOAT], f32: [gl.RGBA32F, gl.RGBA, gl.FLOAT], d24: [gl.DEPTH_COMPONENT24, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT], d16: [gl.DEPTH_COMPONENT16, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT] });
    borraTex = (T2) => T2 && gl.deleteTexture(T2.h);
    vacia = null;
    VS_PANT = "out vec2 v; void main(){ v=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(v*2.-1.,0.,1.); }";
  }
});

// ../web/js/base.js
function mul(o2, a2, b) {
  for (let c = 0; c < 16; c += 4) {
    const x = b[c], y = b[c + 1], z = b[c + 2], w = b[c + 3];
    o2[c] = a2[0] * x + a2[4] * y + a2[8] * z + a2[12] * w;
    o2[c + 1] = a2[1] * x + a2[5] * y + a2[9] * z + a2[13] * w;
    o2[c + 2] = a2[2] * x + a2[6] * y + a2[10] * z + a2[14] * w;
    o2[c + 3] = a2[3] * x + a2[7] * y + a2[11] * z + a2[15] * w;
  }
  return o2;
}
function mirar(o2, e, c, u) {
  const z = norma(resta(e, c)), x = norma(cruz(u, z)), y = cruz(z, x);
  o2[0] = x[0];
  o2[1] = y[0];
  o2[2] = z[0];
  o2[3] = 0;
  o2[4] = x[1];
  o2[5] = y[1];
  o2[6] = z[1];
  o2[7] = 0;
  o2[8] = x[2];
  o2[9] = y[2];
  o2[10] = z[2];
  o2[11] = 0;
  o2[12] = -punto(x, e);
  o2[13] = -punto(y, e);
  o2[14] = -punto(z, e);
  o2[15] = 1;
  return o2;
}
function perspectiva(o2, fovy, asp, n, f, dy = 0) {
  const t = 1 / Math.tan(fovy / 2);
  o2.fill(0);
  o2[0] = t / asp;
  o2[5] = t;
  o2[9] = dy;
  o2[10] = (f + n) / (n - f);
  o2[11] = -1;
  o2[14] = 2 * f * n / (n - f);
  return o2;
}
function orto(o2, l, r, b, t, n, f) {
  o2.fill(0);
  o2[0] = 2 / (r - l);
  o2[5] = 2 / (t - b);
  o2[10] = -2 / (f - n);
  o2[12] = -(r + l) / (r - l);
  o2[13] = -(t + b) / (t - b);
  o2[14] = -(f + n) / (f - n);
  o2[15] = 1;
  return o2;
}
function inversa(o2, a2) {
  const [a00, a01, a02, a03, a10, a11, a12, a13, a20, a21, a22, a23, a30, a31, a32, a33] = a2, b00 = a00 * a11 - a01 * a10, b01 = a00 * a12 - a02 * a10, b02 = a00 * a13 - a03 * a10, b03 = a01 * a12 - a02 * a11, b04 = a01 * a13 - a03 * a11, b05 = a02 * a13 - a03 * a12, b06 = a20 * a31 - a21 * a30, b07 = a20 * a32 - a22 * a30, b08 = a20 * a33 - a23 * a30, b09 = a21 * a32 - a22 * a31, b10 = a21 * a33 - a23 * a31, b11 = a22 * a33 - a23 * a32;
  let d = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
  d = 1 / d;
  o2[0] = (a11 * b11 - a12 * b10 + a13 * b09) * d;
  o2[1] = (a02 * b10 - a01 * b11 - a03 * b09) * d;
  o2[2] = (a31 * b05 - a32 * b04 + a33 * b03) * d;
  o2[3] = (a22 * b04 - a21 * b05 - a23 * b03) * d;
  o2[4] = (a12 * b08 - a10 * b11 - a13 * b07) * d;
  o2[5] = (a00 * b11 - a02 * b08 + a03 * b07) * d;
  o2[6] = (a32 * b02 - a30 * b05 - a33 * b01) * d;
  o2[7] = (a20 * b05 - a22 * b02 + a23 * b01) * d;
  o2[8] = (a10 * b10 - a11 * b08 + a13 * b06) * d;
  o2[9] = (a01 * b08 - a00 * b10 - a03 * b06) * d;
  o2[10] = (a30 * b04 - a31 * b02 + a33 * b00) * d;
  o2[11] = (a21 * b02 - a20 * b04 - a23 * b00) * d;
  o2[12] = (a11 * b07 - a10 * b09 - a12 * b06) * d;
  o2[13] = (a00 * b09 - a01 * b07 + a02 * b06) * d;
  o2[14] = (a31 * b01 - a30 * b03 - a32 * b00) * d;
  o2[15] = (a20 * b03 - a21 * b01 + a22 * b00) * d;
  return o2;
}
var TAU, sin, cos, abs, min, max, sqrt, exp, floor, hypot, atan2, sign, PI, lim, sat, mez, paso, amort, giro, mod, azar, hash, ruido1, Muelle, resta, punto, cruz, norma, mat4;
var init_base = __esm({
  "../web/js/base.js"() {
    TAU = Math.PI * 2;
    ({ sin, cos, abs, min, max, sqrt, exp, floor, hypot, atan2, sign, PI } = Math);
    lim = (v, a2, b) => v < a2 ? a2 : v > b ? b : v;
    sat = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
    mez = (a2, b, t) => a2 + (b - a2) * t;
    paso = (a2, b, x) => {
      const t = sat((x - a2) / (b - a2));
      return t * t * (3 - 2 * t);
    };
    amort = (a2, b, k, dt) => b + (a2 - b) * exp(-k * dt);
    giro = (a2) => {
      a2 = (a2 + PI) % TAU;
      return a2 < 0 ? a2 + PI : a2 - PI;
    };
    mod = (a2, n) => (a2 % n + n) % n;
    azar = (s) => () => {
      s |= 0;
      s = s + 1831565813 | 0;
      let t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
    hash = (a2, b = 0) => {
      let h = Math.imul(a2 | 0, 374761393) + Math.imul(b | 0, 668265263) | 0;
      h = Math.imul(h ^ h >>> 13, 1274126177);
      return ((h ^ h >>> 16) >>> 0) / 4294967296;
    };
    ruido1 = (x, s = 0) => {
      const i = floor(x), f = x - i, u = f * f * f * (f * (f * 6 - 15) + 10);
      return mez(hash(i, s), hash(i + 1, s), u) * 2 - 1;
    };
    Muelle = class {
      constructor(f, z, r = 0, x = 0) {
        this.k1 = z / (PI * f);
        this.k2 = 1 / (TAU * f) ** 2;
        this.k3 = r * z / (TAU * f);
        this.y = x;
        this.v = 0;
        this.xp = x;
      }
      paso(x, dt) {
        if (dt <= 0) return this.y;
        const xd = (x - this.xp) / dt;
        this.xp = x;
        const k2 = max(this.k2, dt * dt / 2 + dt * this.k1 / 2, dt * this.k1);
        this.y += dt * this.v;
        this.v += dt * (x + this.k3 * xd - this.y - this.k1 * this.v) / k2;
        return this.y;
      }
      golpe(v) {
        this.v += v;
      }
      fija(x) {
        this.y = this.xp = x;
        this.v = 0;
      }
    };
    resta = (a2, b) => [a2[0] - b[0], a2[1] - b[1], a2[2] - b[2]];
    punto = (a2, b) => a2[0] * b[0] + a2[1] * b[1] + a2[2] * b[2];
    cruz = (a2, b) => [a2[1] * b[2] - a2[2] * b[1], a2[2] * b[0] - a2[0] * b[2], a2[0] * b[1] - a2[1] * b[0]];
    norma = (a2) => {
      const l = hypot(a2[0], a2[1], a2[2]) || 1;
      return [a2[0] / l, a2[1] / l, a2[2] / l];
    };
    mat4 = () => {
      const m = new Float32Array(16);
      m[0] = m[5] = m[10] = m[15] = 1;
      return m;
    };
  }
});

// ../web/js/datos.js
function inflaPropio(d) {
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], OR = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  let p = 0, b = 0, n = 0, q2 = 0, o2 = new Uint8Array(max2(1024, d.length * 4));
  const bits = (k) => {
    while (n < k) {
      b |= d[p++] << n;
      n += 8;
    }
    const v = b & (1 << k) - 1;
    b >>>= k;
    n -= k;
    return v;
  }, cabe = (k) => {
    if (q2 + k > o2.length) {
      const x = new Uint8Array(max2(o2.length * 2, q2 + k));
      x.set(o2);
      o2 = x;
    }
  };
  const arbol = (L) => {
    const c = new Uint16Array(17), s = new Uint16Array(L.length), f = new Uint16Array(17);
    for (const l of L) c[l]++;
    c[0] = 0;
    for (let i = 1; i < 16; i++) f[i + 1] = f[i] + c[i];
    L.forEach((l, i) => {
      if (l) s[f[l]++] = i;
    });
    return [c, s];
  }, lee2 = ([c, s]) => {
    let k = 0, pr = 0, ix = 0;
    for (let l = 1; l < 16; l++) {
      k |= bits(1);
      const m = c[l];
      if (k - m < pr) return s[ix + k - pr];
      ix += m;
      pr = pr + m << 1;
      k <<= 1;
    }
    throw new Error("datos dañados");
  };
  for (let fin = 0; !fin; ) {
    fin = bits(1);
    const t = bits(2);
    if (t === 0) {
      b = n = 0;
      const l = d[p] | d[p + 1] << 8;
      p += 4;
      cabe(l);
      o2.set(d.subarray(p, p + l), q2);
      p += l;
      q2 += l;
      continue;
    }
    let A, B2;
    if (t === 1) {
      A = arbol(Array.from({ length: 288 }, (_2, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8));
      B2 = arbol(Array(30).fill(5));
    } else {
      const a2 = bits(5) + 257, c = bits(5) + 1, e = bits(4) + 4, L = Array(19).fill(0);
      for (let i = 0; i < e; i++) L[OR[i]] = bits(3);
      const C2 = arbol(L), M = [];
      while (M.length < a2 + c) {
        const s = lee2(C2);
        if (s < 16) M.push(s);
        else {
          const v = s === 16 ? M[M.length - 1] : 0;
          let r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7);
          while (r--) M.push(v);
        }
      }
      A = arbol(M.slice(0, a2));
      B2 = arbol(M.slice(a2));
    }
    for (; ; ) {
      const s = lee2(A);
      if (s < 256) {
        cabe(1);
        o2[q2++] = s;
      } else if (s === 256) break;
      else {
        const l = LB[s - 257] + bits(LE[s - 257]), e = lee2(B2), ds = DB[e] + bits(DE[e]);
        cabe(l);
        for (let i = 0; i < l; i++, q2++) o2[q2] = o2[q2 - ds];
      }
    }
  }
  return o2.slice(0, q2).buffer;
}
async function infla([t, s]) {
  const b = atob(s), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  const a2 = NATIVO ? await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer() : inflaPropio(u);
  return new TIPOS[t](a2);
}
async function json(n) {
  if (DENTRO) return JSON.parse(await saca(n));
  if (VER) return (await import(RAIZ + n.replace(/json$/, "js") + "?v=" + VER)).default;
  const r = await fetch(RAIZ + n);
  if (!r.ok) throw new Error(n + " " + r.status);
  return r.json();
}
async function imagen(n) {
  if (DENTRO) {
    if (guardadas[n]) return guardadas[n];
    const b = atob((await saca(n)).trim()), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    const B2 = new Blob([u], { type: "image/webp" });
    if (/_[anr]\.webp$/.test(n)) guardadas[n] = B2;
    return B2;
  }
  const r = await fetch(RAIZ + n + (VER ? "?v=" + VER : ""));
  if (!r.ok) throw new Error(n + " " + r.status);
  return r.blob();
}
async function pista(J2) {
  const P = {};
  await Promise.all(Object.entries(J2.pista).map(async ([k, v]) => {
    P[k] = await infla(v);
  }));
  P.L = J2.meta.L;
  P.N = J2.meta.N;
  return P;
}
async function relieve(J2) {
  const { nx, ny, res } = J2.zg, d = await infla(J2.zg.d), a2 = new Int32Array(nx * ny), z = new Float32Array(nx * ny);
  for (let i = 0; i < a2.length; i++) a2[i] = d[i] + (i >= nx ? a2[i - nx] : 0);
  for (let j = 0; j < ny; j++) for (let i = 1, o2 = j * nx; i < nx; i++) a2[o2 + i] += a2[o2 + i - 1];
  for (let i = 0; i < a2.length; i++) z[i] = a2[i] / 100;
  return { nx, ny, res, x0: J2.meta.zona[0], y0: J2.meta.zona[1], z };
}
var max2, TIPOS, NATIVO, DENTRO, VER, RAIZ, saca, guardadas, retrato, aLienzo, mapa, trozo;
var init_datos = __esm({
  "../web/js/datos.js"() {
    ({ max: max2 } = Math);
    TIPOS = { f4: Float32Array, u1: Uint8Array, i2: Int16Array, u2: Uint16Array };
    NATIVO = (() => {
      try {
        new DecompressionStream("deflate-raw");
        return true;
      } catch (e) {
        return false;
      }
    })();
    DENTRO = typeof document !== "undefined" && document.querySelector("script[data-n]") !== null;
    VER = globalThis.DATOS_JS;
    RAIZ = DENTRO ? "" : VER ? new URL("datos/", document.baseURI).href : new URL("../datos/", import.meta.url).href;
    saca = async (n) => {
      const e = document.querySelector(`script[data-n="${n}"]`);
      if (!e) throw new Error("Falta " + n);
      const t = e.textContent;
      e.remove();
      await new Promise((r) => setTimeout(r));
      return t;
    };
    guardadas = {};
    retrato = (id) => DENTRO && globalThis.RETRATOS?.[id] || `img/${id}.webp${VER ? "?v=" + VER : ""}`;
    aLienzo = (b, x, y, w, h, z) => {
      const c = document.createElement("canvas");
      c.width = c.height = z;
      const g3 = c.getContext("2d");
      g3.imageSmoothingQuality = "high";
      g3.drawImage(b, x, y, w, h, 0, 0, z, z);
      return c;
    };
    mapa = async (b, o2 = {}) => {
      const r = await createImageBitmap(b, { premultiplyAlpha: "none", colorSpaceConversion: "none", ...o2 });
      return o2.resizeWidth && r.width !== o2.resizeWidth ? aLienzo(r, 0, 0, r.width, r.height, o2.resizeWidth) : r;
    };
    trozo = async (b, x, y, w, h, z = w) => {
      const r = await createImageBitmap(b, x, y, w, h, { premultiplyAlpha: "none", colorSpaceConversion: "none", ...z !== w ? { resizeWidth: z, resizeHeight: z, resizeQuality: "high" } : {} });
      return r.width !== z ? aLienzo(b, x, y, w, h, z) : r;
    };
  }
});

// ../web/js/atrezo.js
var atrezo_exports = {};
__export(atrezo_exports, {
  FAROLAS: () => FAROLAS,
  viste: () => viste
});
async function viste({ J: J2, P, Z, O, C: C2, R: R6, suelo, LUC, col: col2, celda, NC: NC2, mar }) {
  const p = (s, u) => P.desde(s, u, {}), rum = (o2) => atan2(o2.ty, o2.tx);
  const lado = (d) => {
    const der = d > 0, T2 = der ? P.der : P.izq, m = der ? P.mr : P.ml, ab = der ? P.abD : P.abI, pt = (s, e = 0) => {
      const i = P.idx(s), n = (i + 1) % P.N, f = mod(s, P.L) / P.ds - floor(mod(s, P.L) / P.ds), u = d * (mez(m[i], m[n], f) + e), o2 = P.desde(s, u, {});
      o2.z = mez(P.z[i], P.z[n], f) + mez(P.per[i], P.per[n], f) * u;
      return o2;
    };
    for (let j = 0; j < P.N; j++) {
      const s = j * P.ds, a2 = pt(s, 0.32), b = pt(s + P.ds, 0.32), t = T2[j], hondo = t === 1 || t === 2 ? mar - 2.2 : min(suelo(a2.x, a2.y), suelo(b.x, b.y)) - 0.6, za = a2.z + 0.02, zb = b.z + 0.02;
      if (za - hondo > 0.25) {
        const cp = t === 1 || t === 2 ? 13 : 11, u0 = s / 2.4, u1 = (s + P.ds) / 2.4, c = t === 1 || t === 2 ? [225, 222, 212] : [196, 190, 176];
        der ? O.q([a2.x, a2.y, hondo], [b.x, b.y, hondo], [b.x, b.y, zb], [a2.x, a2.y, za], u0 % 8, hondo / 2.4, u0 % 8 + (u1 - u0), zb / 2.4, cp, c) : O.q([b.x, b.y, hondo], [a2.x, a2.y, hondo], [a2.x, a2.y, za], [b.x, b.y, zb], u0 % 8, hondo / 2.4, u0 % 8 + (u1 - u0), zb / 2.4, cp, c);
      }
      if (t !== 3) {
        const a1 = pt(s, -0.22), b1 = pt(s + P.ds, -0.22), h = t === 1 || t === 2 ? 0.16 : 0.12, g3 = [[a1, b1, a2, b]].flat(), c = t === 1 || t === 2 ? [205, 203, 196] : [184, 180, 172], A = (o2, k) => [o2.x, o2.y, o2.z + k];
        der ? (O.q(A(g3[0], h), A(g3[2], h), A(g3[3], h), A(g3[1], h), 0, 0, 0.1, 0.6, 15, c), O.q(A(g3[1], -0.05), A(g3[0], -0.05), A(g3[0], h), A(g3[1], h), 0, 0, 0.6, 0.05, 15, c), O.q(A(g3[2], -0.05), A(g3[3], -0.05), A(g3[3], h), A(g3[2], h), 0, 0, 0.6, 0.05, 15, c)) : (O.q(A(g3[2], h), A(g3[0], h), A(g3[1], h), A(g3[3], h), 0, 0, 0.1, 0.6, 15, c), O.q(A(g3[0], -0.05), A(g3[1], -0.05), A(g3[1], h), A(g3[0], h), 0, 0, 0.6, 0.05, 15, c), O.q(A(g3[3], -0.05), A(g3[2], -0.05), A(g3[2], h), A(g3[3], h), 0, 0, 0.6, 0.05, 15, c));
      }
    }
    for (let j = 0; j < P.N; ) {
      const t = T2[j];
      let k = j;
      while (k < P.N && T2[k] === t) k++;
      const s0 = j * P.ds, s1 = k * P.ds;
      j = k;
      if (t === 1) {
        for (const h of [0.62, 1.02]) {
          const L = [];
          for (let s = s0; s < s1; s += 2) {
            const o2 = pt(s, 0.05);
            L.push([o2.x, o2.y, o2.z + h]);
          }
          for (let q2 = 0; q2 < L.length - 1; q2 += 10) O.tubo(L.slice(q2, q2 + 11), h > 1 ? 0.043 : 0.032, 6, 15, W3);
        }
        for (let s = s0; s < s1; s += 1.6) {
          const o2 = pt(s, 0.05);
          O.caja(o2.x, o2.y, o2.z + 0.1, rum(o2), 0.034, 0.034, 0.94, 15, W3);
        }
      } else if (t === 2) {
        const c = [206, 196, 176], L = [[], []];
        for (let s = s0; s <= s1; s += 2) {
          const o2 = pt(s, 0.05);
          L[0].push(o2);
        }
        for (let q2 = 0; q2 < L[0].length - 1; q2++) {
          const a2 = L[0][q2], b = L[0][q2 + 1], r = atan2(b.y - a2.y, b.x - a2.x), x = (a2.x + b.x) / 2, y = (a2.y + b.y) / 2, z = (a2.z + b.z) / 2, l = hypot(b.x - a2.x, b.y - a2.y) / 2 + 0.02;
          O.caja(x, y, z + 0.88, r, l, 0.17, 0.16, 11, c);
          O.caja(x, y, z + 0.1, r, l, 0.15, 0.14, 11, c);
          for (let e = 0; e < 4; e++) {
            const f = (e + 0.5) / 4;
            O.torno(mez(a2.x, b.x, f), mez(a2.y, b.y, f), mez(a2.z, b.z, f) + 0.24, [[0.07, 0], [0.105, 0.16], [0.05, 0.4], [0.055, 0.5], [0.09, 0.64]], 5, 11, c);
          }
        }
        for (let s = s0 + 4; s < s1; s += 9) {
          const o2 = pt(s, 0.05);
          O.caja(o2.x, o2.y, o2.z, rum(o2), 0.27, 0.27, 1.16, 11, c);
          O.caja(o2.x, o2.y, o2.z + 1.16, rum(o2), 0.32, 0.32, 0.1, 11, c);
        }
      } else if (t === 4) {
        for (const h of [0.5, 0.95]) {
          const L = [];
          for (let s = s0; s < s1; s += 2) {
            const o2 = pt(s, 0.05);
            L.push([o2.x, o2.y, o2.z + h]);
          }
          for (let q2 = 0; q2 < L.length - 1; q2 += 10) O.tubo(L.slice(q2, q2 + 11), 0.034, 5, 15, [44, 92, 140]);
        }
        for (let s = s0; s < s1; s += 2.2) {
          const o2 = pt(s, 0.05);
          O.caja(o2.x, o2.y, o2.z + 0.08, rum(o2), 0.035, 0.035, 0.88, 15, [44, 92, 140]);
        }
        for (let s = s0 + 6; s < s1; s += 13) {
          const o2 = pt(s, 1.6);
          if (suelo(o2.x, o2.y) > -3.2) O.torno(o2.x, o2.y, suelo(o2.x, o2.y), [[0.2, 0], [0.16, 0.1], [0.14, 0.4], [0.27, 0.46], [0.27, 0.56], [0, 0.62]], 8, 15, [36, 40, 46]);
        }
      } else if (t === 3) {
        for (let s = s0; s < s1; s += 2.4) {
          const a2 = pt(s, 0.1), b = pt(s + 2.4, 0.1);
          O.torno(a2.x, a2.y, a2.z - 0.2, [[0.075, 0], [0.07, 1.15], [0, 1.2]], 5, 9, [170, 128, 88]);
          for (const h of [0.5, 0.92]) O.tubo([[a2.x, a2.y, a2.z + h], [b.x, b.y, b.z + h]], 0.05, 5, 9, [186, 142, 98]);
        }
        for (let s = s0; s < s1; s += 1.9) {
          const c = P.lee("k", s) * -d;
          if (c > 0.012) {
            const o2 = pt(s, 0.85), r = rum(o2) + (hash(s) - 0.5) * 0.12;
            O.caja(o2.x, o2.y, o2.z - 0.05, r, 0.92, 0.42, 0.72, 9, [246, 208, 112]);
            if (hash(s, 3) < 0.5) O.caja(o2.x, o2.y, o2.z + 0.67, r + 0.1, 0.88, 0.4, 0.66, 9, [250, 214, 120]);
          }
        }
      } else {
        const V = [[8, 5], [9, 3], [13, 7], [10, 1], [8, 7], [15, 5]];
        for (let s = s0, n = 0; s < s1 - 0.5; s += 3, n++) {
          const i = P.idx(s + 1.5);
          if (!ab[i]) continue;
          const a2 = pt(s, 0.12), b = pt(min(s + 2.94, s1), 0.12), r = hash(floor(s / 3), d + 5);
          if (r < 0.16) {
            for (let q2 = 0; q2 < 3; q2++) for (let h = 0; h < 2 + (hash(s, q2) < 0.5); h++) {
              const o2 = pt(s + 0.5 + q2, 0.5);
              O.caja(o2.x, o2.y, o2.z + h * 0.31, rum(o2) + (hash(s + q2, h) - 0.5) * 0.2, 0.4, 0.29, 0.3, 9, [186, 130, 76]);
              for (let g4 = 0; g4 < 4; g4++) O.torno(o2.x + (g4 % 2 - 0.5) * 0.3, o2.y + (g4 > 1 ? 0.12 : -0.12), o2.z + h * 0.31 + 0.3, [[0.05, 0], [0.05, 0.02], [0.02, 0.1]], 5, 15, [40, 96, 40]);
            }
            continue;
          }
          const g3 = V[floor(r * 97) % V.length][0], u = g3 % 2 / 2, v = 1 - floor(g3 / 2) / 8, h0 = 0.1, h1 = 0.98, A = (o2, k2, e = 0) => [o2.x - o2.nx * d * e, o2.y - o2.ny * d * e, o2.z + k2], c = n % 2 ? AZ : ORO;
          const cara = (q2, w, ...m2) => d < 0 ? O.q(q2[0], q2[1], q2[2], q2[3], ...m2) : O.q(q2[1], q2[0], q2[3], q2[2], ...m2);
          cara([A(a2, h0, 0.05), A(b, h0, 0.05), A(b, h1, 0.05), A(a2, h1, 0.05)], 0, u + 4e-3, v - 0.123, u + 0.496, v - 2e-3, 31, [255, 255, 255]);
          cara([A(b, h0, -0.05), A(a2, h0, -0.05), A(a2, h1, -0.05), A(b, h1, -0.05)], 0, 0, 0, 0.7, 0.2, 15, c);
          cara([A(a2, h1, 0.07), A(b, h1, 0.07), A(b, h1 + 1e-3, -0.07), A(a2, h1 + 1e-3, -0.07)], 0, 0, 0, 0.7, 0.04, 15, c);
          cara([A(a2, h1 - 0.12, 0.07), A(b, h1 - 0.12, 0.07), A(b, h1, 0.07), A(a2, h1, 0.07)], 0, 0, 0, 0.7, 0.04, 15, c);
        }
      }
    }
  };
  lado(1);
  lado(-1);
  const lam = await infla(J2.lam.d);
  for (let i = 0; i < J2.lam.n; i++) {
    const [x, y, z, r, t] = lam.subarray(i * 5, i * 5 + 5), globo = (a2, b, c, q2, tt = t) => {
      O.torno(a2, b, c, [[0, -q2], [q2 * 0.7, -q2 * 0.7], [q2, 0], [q2 * 0.7, q2 * 0.7], [0, q2]], 8, 15, [255, 232, 190], 4);
      FAROLAS.push(a2, b, c, q2, tt);
      LUC.push([a2, b, c, tt]);
    };
    if (t === 0) {
      O.caja(x, y, z, r, 0.32, 0.32, 0.3, 11, [196, 193, 182]);
      O.caja(x, y, z + 0.3, r, 0.26, 0.26, 0.72, 11, [204, 201, 190]);
      O.caja(x, y, z + 1.02, r, 0.31, 0.31, 0.12, 11, [212, 209, 198]);
      O.torno(x, y, z + 1.14, [[0.15, 0], [0.17, 0.1], [0.1, 0.24], [0.13, 0.42], [0.06, 0.62], [0.045, 1.6], [0.07, 1.66], [0.035, 1.74], [0.03, 2.5], [0.05, 2.56], [0, 2.8]], 8, 15, W3);
      const c = cos(r), s = sin(r);
      for (const k of [-1, 1]) {
        O.tubo([[x, y, z + 2.92], [x + c * k * 0.2, y + s * k * 0.2, z + 3.06], [x + c * k * 0.38, y + s * k * 0.38, z + 3.1], [x + c * k * 0.38, y + s * k * 0.38, z + 3.34]], 0.022, 5, 15, W3);
        globo(x + c * k * 0.38, y + s * k * 0.38, z + 3.52, 0.175);
      }
    } else if (t === 1) {
      O.torno(x, y, z + 1.2, [[0.12, 0], [0.07, 0.3], [0.05, 2.6], [0.09, 2.7], [0, 2.8]], 7, 15, [40, 46, 50]);
      globo(x, y, z + 4.2, 0.2);
      O.torno(x, y, z + 4.38, [[0.24, 0], [0.08, 0.16], [0, 0.3]], 7, 15, [40, 46, 50]);
    } else if (t === 2) {
      O.torno(x, y, z, [[0.16, 0], [0.16, 0.3], [0.08, 0.5], [0.055, 3.6], [0.1, 3.7], [0.04, 3.85]], 7, 15, [30, 52, 46]);
      O.torno(x, y, z + 3.85, [[0.11, 0], [0.2, 0.46]], 6, 15, [255, 218, 160], 4);
      O.torno(x, y, z + 4.31, [[0.23, 0], [0.08, 0.18], [0.02, 0.3], [0, 0.42]], 6, 15, [30, 52, 46]);
      FAROLAS.push(x, y, z + 4.1, 0.2, 2);
    } else if (t === 3) {
      const o2 = [cos(r - PI / 2) * -1, sin(r - PI / 2) * -1];
      O.torno(x, y, z, [[0.15, 0], [0.09, 0.4], [0.06, 6.2]], 7, 15, [88, 100, 112]);
      O.tubo([[x, y, z + 6.1], [x + o2[0] * 0.6, y + o2[1] * 0.6, z + 6.6], [x + o2[0] * 1.8, y + o2[1] * 1.8, z + 6.72]], 0.045, 5, 15, [88, 100, 112]);
      O.caja(x + o2[0] * 1.8, y + o2[1] * 1.8, z + 6.6, r, 0.3, 0.13, 0.08, 15, [255, 236, 205], 4);
      FAROLAS.push(x + o2[0] * 1.8, y + o2[1] * 1.8, z + 6.55, 0.22, 3);
    } else {
      O.torno(x, y, z - 0.1, [[0.1, 0], [0.09, 1.1], [0.12, 1.12], [0.12, 1.16]], 6, 9, [150, 112, 74]);
      O.torno(x, y, z + 1.06, [[0.1, 0], [0.1, 0.22]], 6, 15, [255, 206, 130], 4);
      O.torno(x, y, z + 1.28, [[0.15, 0], [0, 0.1]], 6, 9, [150, 112, 74]);
      FAROLAS.push(x, y, z + 1.18, 0.11, 4);
    }
  }
  for (const [s0, s1, u0, u1, h] of P.rampas) {
    const n = 6;
    for (let k = 0; k < n; k++) {
      const a2 = s0 + (s1 - s0) * k / n, b = s0 + (s1 - s0) * (k + 1) / n - 1e-3, A2 = P.desde(a2, u0, {}), B3 = P.desde(a2, u1, {}), D = P.desde(b, u1, {}), E2 = P.desde(b, u0, {}), w = u1 - u0;
      const V = (o2, z = 0) => [o2.x, o2.y, o2.z + 0.015 + z];
      O.q(V(B3), V(D), V(E2), V(A2), a2 / 2.4, 0, b / 2.4, w / 2.4, 9, [255, 236, 200]);
      if (k % 2) {
        const m = (u0 + u1) / 2, cs = min(1.5, w * 0.3), X = (q2, u) => {
          const o2 = P.desde(q2, u, {});
          return [o2.x, o2.y, o2.z + 0.03];
        }, L_ = (b - a2) * 0.9;
        for (const e2 of [-1, 1]) {
          const q2 = [X(a2, m + e2 * cs), X(a2 + L_ * 0.45, m + e2 * cs), X(b - 0.02, m), X(a2 + L_ * 0.55, m)];
          e2 > 0 ? O.q(q2[0], q2[1], q2[2], q2[3], 0, 0, 0.3, 0.1, 15, ORO, 0, 4) : O.q(q2[3], q2[2], q2[1], q2[0], 0, 0, 0.3, 0.1, 15, ORO, 0, 4);
        }
      }
      for (const e2 of [0, 1]) {
        const f = e2 ? u1 : u0, g3 = e2 ? u1 - 0.35 : u0 + 0.35, X = P.desde(a2, min(f, g3), {}), Y = P.desde(a2, max(f, g3), {}), S2 = P.desde(b, max(f, g3), {}), Q = P.desde(b, min(f, g3), {});
        O.q(V(Y, 0.02), V(S2, 0.02), V(Q, 0.02), V(X, 0.02), 0, 0, 0.3, 0.1, 15, k % 2 ? ORO : AZ);
        const G = P.desde(a2, f, {}), H2 = P.desde(b, f, {}), z02 = P.alto(a2, f) - P.rampa(a2, f), z12 = P.alto(b, f) - P.rampa(b, f);
        const q2 = [[G.x, G.y, z02 - 0.3], [H2.x, H2.y, z12 - 0.3], [H2.x, H2.y, H2.z + 0.015], [G.x, G.y, G.z + 0.015]];
        e2 ? O.q(...q2, a2 / 2.4, 0, b / 2.4, h / 2.4, 9, [225, 180, 130]) : O.q(q2[1], q2[0], q2[3], q2[2], a2 / 2.4, 0, b / 2.4, h / 2.4, 9, [225, 180, 130]);
      }
    }
    const e = s1 - 1e-3, A = P.desde(e, u0, {}), B2 = P.desde(e, u1, {}), z0 = P.alto(s1 + 0.01, u0), z1 = P.alto(s1 + 0.01, u1);
    O.q([A.x, A.y, z0 - 0.4], [B2.x, B2.y, z1 - 0.4], [B2.x, B2.y, B2.z + 0.015], [A.x, A.y, A.z + 0.015], 0, 0, (u1 - u0) / 2.4, (h + 0.4) / 2.4, 9, [150, 108, 70]);
  }
  const arco = (s, sg, c1, c2, alto = 6.4) => {
    const i = P.idx(s), A = p(s, -P.ml[i] - 0.5), B2 = p(s, P.mr[i] + 0.45), z0 = min(A.z, B2.z), r = atan2(B2.y - A.y, B2.x - A.x), L = hypot(B2.x - A.x, B2.y - A.y);
    for (const o2 of [A, B2]) {
      for (const [a2, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) O.tubo([[o2.x + a2 * 0.22 * cos(r) - b * 0.22 * sin(r), o2.y + a2 * 0.22 * sin(r) + b * 0.22 * cos(r), z0 - 0.2], [o2.x + a2 * 0.22 * cos(r) - b * 0.22 * sin(r), o2.y + a2 * 0.22 * sin(r) + b * 0.22 * cos(r), z0 + alto + 1.2]], 0.035, 5, 15, [214, 218, 222]);
      for (let k = 0; k < 9; k++) {
        const z = z0 + k * 0.85, t = k % 2 ? 1 : -1;
        O.tubo([[o2.x - t * 0.22 * cos(r) + 0.22 * sin(r), o2.y - t * 0.22 * sin(r) - 0.22 * cos(r), z], [o2.x + t * 0.22 * cos(r) + 0.22 * sin(r), o2.y + t * 0.22 * sin(r) - 0.22 * cos(r), z + 0.85]], 0.02, 4, 15, [214, 218, 222]);
        O.tubo([[o2.x - t * 0.22 * cos(r) - 0.22 * sin(r), o2.y - t * 0.22 * sin(r) + 0.22 * cos(r), z], [o2.x + t * 0.22 * cos(r) - 0.22 * sin(r), o2.y + t * 0.22 * sin(r) + 0.22 * cos(r), z + 0.85]], 0.02, 4, 15, [214, 218, 222]);
      }
      O.caja(o2.x, o2.y, z0 - 0.1, r, 0.45, 0.45, 0.5, 15, c1);
    }
    const cx = (A.x + B2.x) / 2, cy = (A.y + B2.y) / 2;
    O.caja(cx, cy, z0 + alto, r, L / 2 + 0.3, 0.16, 1.5, 15, c1);
    const f = [cos(r + PI / 2), sin(r + PI / 2)], n = Math.round(L / 6.2), w = L / n;
    for (const e of [-1, 1]) for (let k = 0; k < n; k++) {
      const g3 = sg[k % sg.length], u = g3 % 2 / 2, v = 1 - floor(g3 / 2) / 8, a2 = -L / 2 + k * w + 0.1, b = a2 + w - 0.2, X = (t) => cx + cos(r) * t + f[0] * e * 0.18, Y = (t) => cy + sin(r) * t + f[1] * e * 0.18, z = z0 + alto + 0.06, q2 = [[X(a2), Y(a2), z], [X(b), Y(b), z], [X(b), Y(b), z + 1.38], [X(a2), Y(a2), z + 1.38]];
      e < 0 ? O.q(...q2, u + 4e-3, v - 0.123, u + 0.496, v - 2e-3, 31, [255, 255, 255], 0, 3) : O.q(q2[1], q2[0], q2[3], q2[2], u + 4e-3, v - 0.123, u + 0.496, v - 2e-3, 31, [255, 255, 255], 0, 3);
    }
    for (let k = 0; k <= L / 0.8; k++) {
      const t = -L / 2 + k * 0.8;
      O.torno(cx + cos(r) * t, cy + sin(r) * t, z0 + alto - 0.08, [[0, -0.08], [0.07, 0], [0, 0.08]], 5, 15, k % 2 ? [255, 210, 120] : [255, 240, 210], 4);
    }
  };
  arco(40, [13, 11], AZ, ORO);
  arco(1052, [5, 8], [120, 28, 34], ORO, 6.2);
  arco(1866, [10, 9], [27, 31, 58], ORO, 5.8);
  const BAN = [[214, 38, 61], [255, 210, 63], [28, 90, 170], [245, 245, 240], [20, 140, 120], [240, 120, 40]], cruza = (s, luz, z = 5.6) => {
    const i = P.idx(s), A = p(s, -P.ml[i] - 0.6), B2 = p(s + (hash(s) - 0.5) * 5, P.mr[i] + 0.6), n = 26, h = max(A.z, B2.z) + z, pt = (t) => [mez(A.x, B2.x, t), mez(A.y, B2.y, t), h - 1.15 * 4 * t * (1 - t)];
    const L = [];
    for (let k = 0; k <= 12; k++) L.push(pt(k / 12));
    O.tubo(L, 0.012, 3, 15, [40, 40, 44]);
    for (let k = 0; k < n; k++) {
      const a2 = pt((k + 0.12) / n), b = pt((k + 0.88) / n), m = pt((k + 0.5) / n), c = BAN[(k + floor(s)) % 6];
      if (luz && k % 2) {
        O.torno(m[0], m[1], m[2] - 0.1, [[0, -0.075], [0.065, 0], [0, 0.075]], 5, 15, [[255, 206, 120], [255, 150, 90], [150, 220, 255]][k % 3], 4);
      } else {
        m[2] -= 0.46;
        C2.t(a2, m, b, [0.1, 0.1], [0.1, 0.1], [0.1, 0.1], 15, c, 0, 8, 255, [0.02, 0.12, 0.02]);
      }
    }
  };
  for (let s = 1872; s < 2030; s += 17) cruza(s, 1);
  for (let s = 2052; s < 2180; s += 21) cruza(s, s % 2 < 1, 6);
  for (let s = 1350; s < 1440; s += 18) cruza(s, 1, 5);
  for (let s = 76; s < 330; s += 62) cruza(s, 0, 7);
  for (let s = 1640; s < 1760; s += 26) cruza(s, 1, 6.6);
  const copa = (x, y, z, r, n, c, sem) => {
    for (let k = 0; k < n; k++) {
      const a2 = hash(sem, k) * TAU, e = hash(sem, k + 50) * 1.9 - 0.75, d = r * (0.25 + 0.5 * hash(sem, k + 99)), cx = x + cos(a2) * d * cos(e * 0.7), cy = y + sin(a2) * d * cos(e * 0.7), cz = z + e * r * 0.52, s = r * (0.62 + 0.35 * hash(sem, k + 7)), t = hash(sem, k + 3) * PI, i = (hash(sem, k + 4) - 0.5) * 1.5, ux = cos(t), uy = sin(t), vx = -sin(t) * sin(i), vy = cos(t) * sin(i), vz = cos(i), q2 = (a3, b) => [cx + (ux * a3 + vx * b) * s, cy + (uy * a3 + vy * b) * s, cz + vz * b * s], v0 = C2.n;
      const f = 0.72 + 0.4 * (e + 0.75) / 1.9;
      C2.q(q2(-1, -1), q2(1, -1), q2(1, 1), q2(-1, 1), 0, 0, 1, 1, 29, [c[0] * f, c[1] * f, c[2] * f], sem & 255, 8, 255, 0.1);
      for (let w = 0; w < 4; w++) {
        const o2 = (v0 + w) * 28 + 12, F = (v0 + w) * 7, nx = C2.f[F] - x, ny = C2.f[F + 1] - y, nz = C2.f[F + 2] - z + r * 0.5, l = hypot(nx, ny, nz) || 1;
        C2.i8[o2] = nx / l * 127;
        C2.i8[o2 + 1] = ny / l * 127;
        C2.i8[o2 + 2] = nz / l * 127;
      }
    }
  };
  const palma = (x, y, z, h, sem) => {
    const L = [];
    for (let k = 0; k <= 5; k++) L.push([x + sin(k * 0.3 + sem) * 0.16 * k / 5, y + cos(k * 0.4 + sem) * 0.16 * k / 5, z - 0.2 + h * k / 5]);
    O.tubo(L, 0.19, 7, 9, [150, 124, 92]);
    const t = L[5], n = 15;
    for (let k = 0; k < n; k++) {
      const a2 = k / n * TAU + hash(sem, k), e = 0.85 - 1.25 * (k % 3) / 2, l = 2.5 + hash(sem, k + 9) * 0.8, w = 0.42, dx = cos(a2), dy = sin(a2);
      let A = t;
      for (let g3 = 1; g3 <= 3; g3++) {
        const f = g3 / 3, B2 = [t[0] + dx * l * f * cos(e * 0.5), t[1] + dy * l * f * cos(e * 0.5), t[2] + l * (e * f * 0.55 - f * f * 0.95)], q2 = w * (g3 === 3 ? 0.35 : 1), pr = w * (g3 === 1 ? 0.4 : 1);
        C2.q([A[0] - dy * pr, A[1] + dx * pr, A[2] - pr * 0.35], [A[0], A[1], A[2]], [B2[0], B2[1], B2[2]], [B2[0] - dy * q2, B2[1] + dx * q2, B2[2] - q2 * 0.35], 0.3, 0, 0.6, 0.9, 30, [150, 200, 110], 0, 8, 255, [0.03 * (g3 - 1), 0.03 * (g3 - 1), 0.03 * g3, 0.03 * g3]);
        C2.q([A[0], A[1], A[2]], [A[0] + dy * pr, A[1] - dx * pr, A[2] - pr * 0.35], [B2[0] + dy * q2, B2[1] - dx * q2, B2[2] - q2 * 0.35], [B2[0], B2[1], B2[2]], 0.3, 0, 0.6, 0.9, 30, [170, 215, 120], 0, 8, 255, [0.03 * (g3 - 1), 0.03 * (g3 - 1), 0.03 * g3, 0.03 * g3]);
        A = B2;
      }
    }
  };
  const arb = await infla(J2.arb.d);
  for (let i = 0; i < J2.arb.n; i++) {
    const [x, y, z, h, t] = arb.subarray(i * 5, i * 5 + 5);
    if (t === 1) palma(x, y, z, h * 0.9, i);
    else {
      const r = h * (t === 2 ? 0.34 : 0.38), ti = t === 2 ? [[120, 170, 96], [150, 178, 92], [104, 150, 100]][i % 3] : [[196, 210, 130], [176, 206, 126], [214, 206, 128]][i % 3];
      O.tubo([[x, y, z - 0.3], [x + 0.1, y, z + h * 0.35], [x + 0.18, y + 0.1, z + h * 0.7]], h * 0.028 + 0.03, 6, 9, [128, 104, 80]);
      copa(x, y, z + h * 0.72, r, t === 2 ? 9 : 11, ti, i);
    }
  }
  for (let s = 52; s < 300; s += 15.5) {
    const i = P.idx(s), o2 = p(s, -P.ml[i] - 3.4), z = suelo(o2.x, o2.y);
    O.tubo([[o2.x, o2.y, z - 0.2], [o2.x + 0.22, o2.y + 0.1, z + 1.5], [o2.x + 0.1, o2.y - 0.1, z + 2.7]], 0.11, 6, 9, [128, 104, 80]);
    copa(o2.x, o2.y, z + 3.4, 1.75, 9, [150, 186, 118], floor(s));
    O.torno(o2.x, o2.y, z, [[0.95, -0.1], [1, 0.34], [0.86, 0.36], [0.82, 0.28]], 12, 11, [200, 196, 184]);
  }
  for (let j = 0; j < P.N; j++) for (const d of [-1, 1]) {
    const T2 = d > 0 ? P.der : P.izq;
    if (T2[j] !== 3) continue;
    for (let q2 = 0; q2 < 3; q2++) {
      const m = d > 0 ? P.mr[j] : P.ml[j], w = d > 0 ? P.wr[j] : P.wl[j], u = d * (q2 ? w + 0.7 + (m - w - 0.8) * hash(j * 3 + q2, d) : m + 1 + 5 * hash(j, d + 9)), o2 = p(j * P.ds + hash(j, q2) * 2, u), z = q2 ? o2.z - P.rampa(o2.s || 0, u) : suelo(o2.x, o2.y), s = 0.42 + 0.45 * hash(j, q2 + 20), a2 = hash(j, q2 + 30) * PI, g3 = [170 + 70 * hash(j, q2), 215, 140];
      for (const e of [0, PI / 2]) {
        const c = cos(a2 + e) * s, k = sin(a2 + e) * s;
        C2.q([o2.x - c, o2.y - k, z - 0.06], [o2.x + c, o2.y + k, z - 0.06], [o2.x + c, o2.y + k, z + s * 1.5], [o2.x - c, o2.y - k, z + s * 1.5], 0, 0, 1, 1, 30, g3, 0, 8, 255, [0, 0, 0.11, 0.11]);
      }
    }
  }
  const barco = (x, y, r, l, vela, c, sem) => {
    const z = mar, S2 = [[-0.5, 0.17, 0.2], [-0.25, 0.2, 0.17], [0.1, 0.19, 0.17], [0.36, 0.1, 0.21], [0.5, 0, 0.26]], X = (a2, b, h) => [x + (a2 * cos(r) - b * sin(r)) * l, y + (a2 * sin(r) + b * cos(r)) * l, z + h * l];
    for (let k = 0; k < 4; k++) {
      const [a2, w, h] = S2[k], [b, v, g3] = S2[k + 1];
      for (const d of [-1, 1]) {
        const q2 = [X(a2, d * w * 0.7, -0.03), X(b, d * v * 0.6, -0.03), X(b, d * v, g3), X(a2, d * w, h)];
        d < 0 ? O.q(...q2, 0, 0, 0.5, 0.3, 15, c) : O.q(q2[1], q2[0], q2[3], q2[2], 0, 0, 0.5, 0.3, 15, c);
        const t = [X(a2, d * w, h), X(b, d * v, g3), X(b, d * v * 0.9, g3 + 0.02), X(a2, d * w * 0.9, h + 0.02)];
        d < 0 ? O.q(...t, 0, 0, 0.5, 0.1, 9, [220, 170, 110]) : O.q(t[1], t[0], t[3], t[2], 0, 0, 0.5, 0.1, 9, [220, 170, 110]);
      }
      O.q(X(a2, -w * 0.92, h * 0.8), X(b, -v * 0.92, g3 * 0.8), X(b, v * 0.92, g3 * 0.8), X(a2, w * 0.92, h * 0.8), 0, 0, 1, 0.5, 9, [232, 196, 150]);
    }
    O.q(X(-0.5, 0.17, 0.2), X(-0.5, -0.17, 0.2), X(-0.5, -0.12, -0.03), X(-0.5, 0.12, -0.03), 0, 0, 0.3, 0.2, 15, c.map((v) => v * 0.9));
    O.caja(...X(-0.06, 0, 0.15), r, l * 0.16, l * 0.1, l * 0.13, 15, [238, 238, 234]);
    O.caja(...X(-0.02, 0, 0.19), r, l * 0.125, l * 0.104, l * 0.05, 15, [38, 52, 66]);
    if (vela) {
      O.tubo([X(0.08, 0, 0.15), X(0.08, 0, 1.35)], 0.05, 5, 15, [226, 228, 230]);
      O.tubo([X(0.08, 0, 0.34), X(-0.42, 0, 0.33)], 0.05, 5, 15, [226, 228, 230]);
      O.tubo([X(0.06, 0, 0.38), X(-0.4, 0, 0.37)], 0.13, 6, 15, [[40, 80, 140], [180, 50, 50], [230, 226, 214]][sem % 3]);
      O.tubo([X(0.08, 0, 1.33), X(0.49, 0, 0.27)], 0.012, 3, 15, GR);
      O.tubo([X(0.08, 0, 1.33), X(-0.49, 0, 0.22)], 0.012, 3, 15, GR);
    }
  };
  let nb = 0;
  for (const g3 of J2.pan) {
    for (let k = 0; k + 3 < g3.length; k += 2) {
      const [a2, b, c, d] = [g3[k], g3[k + 1], g3[k + 2], g3[k + 3]], l = hypot(c - a2, d - b);
      if (l < 1.5) continue;
      const r = atan2(d - b, c - a2);
      O.caja((a2 + c) / 2, (b + d) / 2, mar + 0.1, r, l / 2, 0.75, 0.42, 9, [214, 178, 136]);
      for (let t = 5; t < l - 3; t += 6.6) for (const e of [-1, 1]) {
        const h = hash(floor(a2 + t * 3), floor(b + e));
        if (h < 0.74 && nb < 130) {
          const L = 5.5 + h * 7, x = a2 + cos(r) * t - sin(r) * e * (L * 0.5 + 1.1), y = b + sin(r) * t + cos(r) * e * (L * 0.5 + 1.1);
          if (suelo(x, y) < mar - 0.5) {
            barco(x, y, r + e * PI / 2 + (h - 0.4) * 0.1, L, h > 0.22, [[240, 240, 236], [244, 244, 240], [30, 66, 116], [190, 50, 46], [236, 232, 220], [38, 116, 110]][floor(h * 47) % 6], floor(h * 97));
            nb++;
          }
        }
      }
    }
  }
  {
    const x = -266, y = -89, z = suelo(x, y);
    O.torno(x, y, z - 0.1, [[3.6, 0], [3.7, 0.55], [3.35, 0.6], [3.3, 0.3], [1.3, 0.3], [1.1, 1.2], [1.35, 1.3], [0.8, 1.5], [0.7, 3], [0.95, 3.1], [0.9, 3.4], [0, 3.42]], 20, 11, [214, 206, 188]);
    O.torno(x, y, z + 3.4, [[0.32, 0], [0.36, 0.5], [0.26, 1], [0.34, 1.35], [0.13, 1.62], [0.17, 1.8], [0.14, 2], [0, 2.1]], 10, 15, [70, 96, 82]);
    O.tubo([[x + 0.3, y, z + 4.7], [x + 0.62, y, z + 5.3], [x + 0.6, y, z + 6.4]], 0.05, 5, 15, [70, 96, 82]);
    O.caja(x + 0.6, y, z + 6.1, 0, 0.26, 0.035, 0.07, 15, [70, 96, 82]);
  }
  const terraza = (s, d, n) => {
    for (let k = 0; k < n; k++) {
      const i = P.idx(s + k * 4.2), m = d > 0 ? P.mr[i] : P.ml[i], o2 = p(s + k * 4.2, d * (m + 2.7 + 1.6 * hash(k, s))), z = suelo(o2.x, o2.y), c = [[196, 52, 48], [244, 236, 214], [24, 98, 84], [238, 176, 46]][floor(hash(s, k) * 4)];
      O.torno(o2.x, o2.y, z, [[0.26, 0], [0.05, 0.08], [0.03, 2.5]], 6, 15, GR);
      const n8 = 8, r = 1.45;
      for (let q2 = 0; q2 < n8; q2++) {
        const a2 = q2 / n8 * TAU, b = (q2 + 1) / n8 * TAU, A = [o2.x + cos(a2) * r, o2.y + sin(a2) * r, z + 2.15], B2 = [o2.x + cos(b) * r, o2.y + sin(b) * r, z + 2.15], T2 = [o2.x, o2.y, z + 2.62], cc = q2 % 2 ? c : [246, 242, 232];
        O.t(A, B2, T2, [0, 0], [0.2, 0], [0.1, 0.3], 15, cc);
        O.t(B2, A, T2, [0, 0], [0.2, 0], [0.1, 0.3], 15, cc.map((v) => v * 0.6));
      }
      O.torno(o2.x + 0.1, o2.y + 0.1, z, [[0.05, 0], [0.05, 0.7], [0.42, 0.7], [0.42, 0.74], [0, 0.745]], 10, 9, [190, 150, 104]);
      for (let q2 = 0; q2 < 3; q2++) {
        const a2 = q2 * 2.1 + s;
        O.caja(o2.x + cos(a2) * 0.85, o2.y + sin(a2) * 0.85, z, a2, 0.2, 0.2, 0.45, 9, [150, 100, 60]);
        O.caja(o2.x + cos(a2) * 1.04, o2.y + sin(a2) * 1.04, z + 0.45, a2, 0.025, 0.2, 0.45, 9, [150, 100, 60]);
      }
      O.torno(o2.x + 0.12, o2.y, z + 0.745, [[0.042, 0], [0.042, 0.19], [0.015, 0.25], [0.015, 0.32], [0, 0.32]], 6, 15, [36, 92, 40]);
    }
  };
  terraza(1378, -1, 5);
  terraza(1668, -1, 4);
  terraza(1744, -1, 5);
  terraza(362, -1, 4);
  terraza(2292, -1, 5);
  const tonel = (x, y, z, r, e = 1) => {
    O.torno(x, y, z, [[0.3 * e, 0], [0.375 * e, 0.24 * e], [0.4 * e, 0.46 * e], [0.375 * e, 0.68 * e], [0.3 * e, 0.92 * e], [0.27 * e, 0.9 * e], [0, 0.88 * e]], 12, 9, [188, 128, 74], 0, r);
    for (const h of [0.13, 0.32, 0.6, 0.79]) {
      const q2 = h < 0.46 ? 0.3 + 0.1 * (h / 0.46) ** 0.6 : 0.3 + 0.1 * ((0.92 - h) / 0.46) ** 0.6;
      O.torno(x, y, z + h * e, [[(q2 + 0.012) * e, -0.025], [(q2 + 0.016) * e, 0.025]], 12, 15, [70, 72, 76]);
    }
  };
  for (const [s, d, n] of [[470, -1, 4], [586, 1, 6], [1296, 1, 5], [2016, 1, 8], [2226, 1, 5], [2412, 1, 9], [370, -1, 5]]) for (let k = 0; k < n; k++) {
    const i = P.idx(s + k * 1), m = d > 0 ? P.mr[i] : P.ml[i], o2 = p(s + k * 1, d * (m + 0.95)), z = max(suelo(o2.x, o2.y), o2.z - 0.3);
    tonel(o2.x, o2.y, z, k);
    if (k % 2 && k < n - 1) {
      const q2 = p(s + k + 0.5, d * (m + 0.95));
      tonel(q2.x, q2.y, z + 0.92, k + 2);
    }
  }
  J2.fogueras = [];
  for (const [x, y, e] of [[62, -318, 1.25], [-31, -236, 1], [-352, -214, 1.1], [-120, 372, 1.2]]) {
    const z = max(suelo(x, y), mar + 0.1);
    for (let k = 0; k < 13; k++) {
      const a2 = k / 13 * TAU, r = 1.5 * e;
      O.tubo([[x + cos(a2) * r, y + sin(a2) * r, z - 0.1], [x + cos(a2 + 0.4) * 0.14, y + sin(a2 + 0.4) * 0.14, z + (2.7 + 0.5 * hash(k)) * e]], 0.09 * e, 5, 9, [96, 66, 44]);
    }
    for (let k = 0; k < 10; k++) {
      const a2 = k / 10 * TAU;
      O.caja(x + cos(a2) * 2.2 * e, y + sin(a2) * 2.2 * e, z - 0.1, a2, 0.24, 0.3, 0.34, 11, [130, 126, 118]);
    }
    J2.fogueras.push([x, y, z + 0.5, e]);
  }
}
var W3, GR, ORO, AZ, FAROLAS;
var init_atrezo = __esm({
  "../web/js/atrezo.js"() {
    init_datos();
    init_base();
    W3 = [246, 246, 242];
    GR = [120, 122, 120];
    ORO = [244, 190, 60];
    AZ = [28, 74, 150];
    FAROLAS = [];
  }
});

// ../web/js/juego.js
init_gl();

// ../web/js/render.js
init_gl();

// ../web/js/glsl.js
var COMUN = `
uniform vec3 uCam,uSol,uSolC,uCenit,uHor,uHorS,uReb,uNoct; uniform float uT,uNoche,uVent,uMoj,uNieb,uRelamp,uMax; uniform vec4 uZona;
const float PI=3.14159265;
float h1(float n){return fract(sin(n*12.9898)*43758.5453);} float h2(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 lin(vec3 c){return c*c*(c*.305306+.682171)+c*.012523;}
// luz del cielo que llega de una dirección media
vec3 cieloAmb(vec3 d){ float a=max(dot(d.xy,normalize(uSol.xy)),0.); vec3 c=mix(uHor,uCenit,smoothstep(-.05,.85,d.z)); c+=uHorS*a*a*(1.-abs(d.z)*.7); return mix(uReb,c,smoothstep(-.6,.15,d.z))+uNoct*uRelamp*(.4+.6*max(d.z,0.)); }
// lo que se refleja en algo pulido
vec3 cieloEsp(vec3 r,float ro){ vec3 c=cieloAmb(r); float s=max(dot(r,uSol),0.); float e=mix(900.,6.,sqrt(ro)); return c+uSolC*pow(s,e)*(e*.02+.05)*.35; }
vec3 niebla(vec3 c,vec3 p,float dist){ vec3 d=(p-uCam)/max(dist,.01); float h=max((p.z+uCam.z)*.5+6.,0.); float f=1.-exp(-dist*uNieb*exp(-h*.022)); float m=max(dot(d,uSol),0.); vec3 nc=mix(uHor,uCenit,.18)+uHorS*(.32*m*m+.75*pow(m,9.)); nc+=uNoct*uRelamp*.5; return mix(c,nc,f); }
`;
var VOLUMEN = `
uniform sampler3D tVol,tLuz;
vec3 volUV(vec3 p,float alt){ float k=log(max(alt-.2,0.)/.75+1.)/.52; return vec3((p.xy-uZona.xy)/(uZona.zw-uZona.xy),(k+.5)/8.); }
// cielo visible (armónicos) + luz de farolas: devuelve irradiancia
vec3 luzAmb(vec3 p,vec3 n,float alt,out float vis){ vec3 q=volUV(p+n*.7,alt+n.z*.35); vec4 v=texture(tVol,q); vec3 c=vec3(v.y-.5,v.z-.5,v.w*.5); vis=clamp(v.x*.42+1.16*dot(c,n)*.9+.06,0.,1.); vec3 d=normalize(c*2.+n*.55+vec3(0,0,.08)); vec3 l=texture(tLuz,q).rgb; l*=l*1.6;
  vec3 e=cieloAmb(d)*vis; e+=(uReb*.75+uHor*.10)*(1.-vis)*(.35+.65*v.x)*(.7-.3*n.z); return e+l*uNoche; }
`;
var SOMBRA = `
uniform sampler2DShadow tSom,tSomD; uniform mat4 uSM,uSMd; uniform vec2 uSomT; uniform float uSomD;
float sombra(vec3 p,vec3 n,vec2 fc){ vec3 q=(uSM*vec4(p+n*(.14+.34*(1.-max(dot(n,uSol),0.)))+uSol*.10,1.)).xyz*.5+.5; float s=1.; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){
#ifdef BARATO
  s=texture(tSom,vec3(q.xy,q.z-.0006));
#else
  float a=h2(floor(fc))*6.283; vec2 r=vec2(cos(a),sin(a))*uSomT*1.25; s=(texture(tSom,vec3(q.xy+r,q.z-.0006))+texture(tSom,vec3(q.xy-r,q.z-.0006))+texture(tSom,vec3(q.xy+vec2(-r.y,r.x)*1.9,q.z-.0006))+texture(tSom,vec3(q.xy+vec2(r.y,-r.x)*1.9,q.z-.0006)))*.25;
#endif
  }
#ifndef BARATO
  vec3 d=(uSMd*vec4(p+n*.02,1.)).xyz*.5+.5; if(d.x>.01&&d.x<.99&&d.y>.01&&d.y<.99&&d.z<1.){ vec2 o=vec2(uSomD); float k=(texture(tSomD,vec3(d.xy+o,d.z-.0012))+texture(tSomD,vec3(d.xy-o,d.z-.0012))+texture(tSomD,vec3(d.xy+vec2(o.x,-o.y),d.z-.0012))+texture(tSomD,vec3(d.xy+vec2(-o.x,o.y),d.z-.0012)))*.25; s=min(s,k); }
#endif
  return s; }
// oclusión de contacto de los karts bajo cielo cubierto: el mapa de sombras mira desde el sol, así que se añade una mancha
uniform vec4 uKar[8];
float bajoKart(vec3 p){ float o=1.; for(int i=0;i<8;i++){ vec4 k=uKar[i]; vec2 d=p.xy-k.xy; float r=dot(d,d); if(r<9.){ float a=max(p.z-k.z+.4,0.); float h=max(k.z-p.z,0.); float c=cos(k.w),s=sin(k.w); vec2 q=vec2(d.x*c+d.y*s,-d.x*s+d.y*c)/vec2(1.45,.95); o*=1.-.78*exp(-dot(q,q)*1.7)*exp(-h*1.6); } } return o; }
`;
var ESPEC = `
float ggx(float nh,float r){ float a=r*r; a*=a; float d=nh*nh*(a-1.)+1.; return a/(PI*d*d+1e-5); }
vec3 brillo(vec3 n,vec3 v,vec3 l,float r,vec3 f0){ vec3 h=normalize(v+l); float nh=max(dot(n,h),0.),nl=max(dot(n,l),0.),nv=max(dot(n,v),.05),vh=max(dot(v,h),0.); float k=(r+1.)*(r+1.)/8.; vec3 f=f0+(1.-f0)*pow(max(1.-vh,0.),5.); return f*min(ggx(nh,r),40.)*nl/(4.*(nv*(1.-k)+k)*(nl*(1.-k)+k)+1e-4)*nl; }
`;
var VS_MUNDO = `layout(location=0) in vec3 aP; layout(location=1) in vec4 aN; layout(location=2) in vec2 aUv; layout(location=3) in uvec4 aM; layout(location=4) in vec4 aC;
uniform mat4 uVP; uniform float uT; uniform vec3 uViento; out vec3 vP,vN; out vec2 vUv; out vec4 vC; flat out uvec4 vM; out float vAlt;
void main(){ vec3 p=aP; if(aN.w>0.){ float f=p.x*.31+p.y*.27; p.xy+=uViento.xy*aN.w*(.55+.45*sin(uT*(1.7+uViento.z)+f)+.25*sin(uT*4.7+f*3.1+p.z)); p.z-=aN.w*.12*sin(uT*2.3+f*2.); }
 vP=p; vN=aN.xyz; vUv=aUv/1024.; vC=aC; vM=aM; vAlt=float(aM.y)*.25; gl_Position=uVP*vec4(p,1.); }`;
var FS_MUNDO = COMUN + VOLUMEN + SOMBRA + ESPEC + `
uniform sampler2DArray tA,tN; uniform vec4 uPlano; in vec3 vP,vN; in vec2 vUv; in vec4 vC; flat in uvec4 vM; in float vAlt; out vec4 o;
void main(){
#ifdef REFLEJO
  if(dot(vP,uPlano.xyz)+uPlano.w<-.04) discard;
#endif
  float cp=float(vM.x); vec4 A=texture(tA,vec3(vUv,cp));
#ifdef CORTE
  float ld=length(vP-uCam); if(vM.x==28u&&ld>14.){ if(A.a<.12+.8*h2(gl_FragCoord.xy)) discard; } else if(vM.x!=15u&&A.a<mix(.40,vM.x==30u?.80:.52,smoothstep(8.,55.,ld))) discard; if(vM.x==30u&&vC.r<.98&&h2(floor(vP.xy*3.))<smoothstep(55.,120.,ld)) discard; float em=0.;
#else
  float em=A.a;
#endif
  vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist; vec3 N=normalize(vN);
#ifdef CORTE
  if((vM.w&8u)==0u&&!gl_FrontFacing) N=-N;
#endif
#ifdef BARATO
  vec4 B=vec4(.5,.5,.6,texture(tN,vec3(vUv,cp)).a); vec3 n=N;
#else
  vec4 B=texture(tN,vec3(vUv,cp)); vec3 T=abs(N.z)<.9?normalize(vec3(-N.y,N.x,0.)):vec3(1,0,0),Bt=cross(N,T); vec2 xy=(B.xy*2.-1.)*1.15; vec3 n=normalize(N+T*xy.x+Bt*xy.y);
#endif
  vec3 al=lin(A.rgb)*mix(vec3(1.),lin(vC.rgb),B.a); float sem=float(vM.z)/255.;
  // suciedad al pie y variación grande para que nada se repita
  float gr=vn(vP.xy*.23+vP.z*.31); al*=.86+.22*gr; al*=mix(1.,.72+.28*smoothstep(0.,1.6,vAlt+gr*.8),step(abs(N.z),.6));
  float ro=B.z; float llu=uMoj*(.35+.65*max(N.z,0.)); al*=1.-.34*llu*(1.-em); ro=mix(ro,ro*.45,llu);
  float vis; vec3 E=luzAmb(vP,n,vAlt,vis)*vC.a; float nl=dot(n,uSol); float s=nl>0.?sombra(vP,N,gl_FragCoord.xy):0.;
#ifdef CORTE
  if((vM.w&8u)!=0u){ float tr=max(-dot(N,uSol)*.5+.5,0.); s=sombra(vP,uSol,gl_FragCoord.xy); nl=mix(max(nl,0.),tr,.55); al*=1.08; }
#endif
  vec3 c=al*(E+uSolC*max(nl,0.)*s);
#ifndef BARATO
  vec3 f0=vec3(.04); vec3 R=reflect(-V,n); float fr=pow(clamp(1.-dot(n,V),0.,1.),5.); vec3 sp=(f0+(max(vec3(1.-ro),f0)-f0)*fr); float cie=mix(smoothstep(.0,.5,vis),1.,ro);
  vec3 rf=cieloEsp(normalize(R+vec3(0,0,.12)),ro); if(em>.0&&ro<.2){ rf=mix(rf,rf*(.55+.9*vn(R.xy*7.+vP.xy*.1)),.6); sp=vec3(.06)+.8*fr; } c+=rf*sp*cie*(1.-ro*.75)*step(.0,1.-ro); c+=uSolC*s*brillo(n,V,uSol,max(ro,.12),f0);
#endif
  if((vM.w&1u)!=0u&&em>0.){ // ventanas y escaparates: cada una con su costumbre
    vec2 cel=floor(vUv+vec2(0.,1e-3)); float r=(vM.w&2u)!=0u?0.:h2(cel+floor(sem*91.)); float on=(vM.w&2u)!=0u?mix(.55,1.,uVent):smoothstep(.0,.12,uVent*1.05-r); vec3 tono=mix(vec3(1.,.63,.30),vec3(1.,.80,.55),h1(r*17.)); if(h1(r*31.+3.)>.93) tono=vec3(.45,.65,1.); vec3 tie=mix(vec3(1.25,.95,.62),mix(vec3(.75,1.05,1.2),vec3(1.2,.75,.85),h1(sem*47.)),step(.45,h1(sem*113.))*.75); vec3 tx=(vM.w&2u)!=0u?lin(A.rgb)*1.5*tie:tono*.9*(.55+.45*lin(A.rgb)*3.); c+=tx*em*on*uVent*1.7; }
  if((vM.w&4u)!=0u) c+=lin(vC.rgb)*(1.5+4.*uVent)*(.35+uVent);
  c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),dist); }`;
var VS_PROF = `layout(location=0) in vec3 aP; layout(location=2) in vec2 aUv; layout(location=3) in uvec4 aM; uniform mat4 uVP; out vec2 vUv; flat out float vL; void main(){ vUv=aUv/1024.; vL=float(aM.x); gl_Position=uVP*vec4(aP,1.); }`;
var FS_PROF = `uniform sampler2DArray tA; in vec2 vUv; flat in float vL; void main(){
#ifdef CORTE
 if(abs(vL-15.)>.5&&texture(tA,vec3(vUv,vL)).a<.42) discard;
#endif
}`;
var MOJADO = `
uniform sampler2D tRef,tLuzS,tCieS; uniform vec2 uRes; uniform vec4 uPlano; uniform float uRefl,uLluvia; uniform vec4 uFaro[4]; uniform vec4 uFaroD[4];
// ondas de las gotas: anillos que nacen, crecen y se apagan, en dos rejillas desfasadas
vec2 gotas(vec2 p,float f){ vec2 n=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(k==0?3.1:5.3)+float(k)*17.3,c=floor(q),u=fract(q); vec2 r=h22(c+float(k)*7.); float t=fract(uT*(1.1+r.x*.7)+r.y); if(h1(r.x*91.+floor(uT*(1.1+r.x*.7)+r.y))<f){ vec2 d=u-(.3+.4*r); float l=length(d); float w=l-t*.42; n+=d/max(l,.02)*sin(w*62.)*exp(-w*w*420.)*(1.-t)*(1.-t); } } return n; }
// devuelve color final de un suelo: al albedo, ro rugosidad, n normal, agua 0..1, film 0..1
vec3 sueloLuz(vec3 P,vec3 N,vec3 n,vec3 al,float ro,float agua,float film,vec4 lm,float s,vec3 V,float dist,vec2 rip){
  float cie=lm.a; vec3 E=cieloAmb(normalize(vec3(0.,0.,.9)+n*.35))*cie+(uReb*.8+uHor*.16)*(1.-cie)+lm.rgb*uNoche; float osc=1.-.20*max(film,agua); vec3 ab=al*osc*mix(1.,.70,agua);
  vec3 c=ab*(E+uSolC*max(dot(n,uSol),0.)*s);
  // faros
  for(int i=0;i<4;i++){ vec4 f=uFaro[i]; if(f.w<=0.) continue; vec3 L=f.xyz-P; float d2=dot(L,L); if(d2<1600.){ float d=sqrt(d2); L/=d; float co=dot(-L,uFaroD[i].xyz); float k=smoothstep(.72,.98,co)*f.w/(6.+d2)*smoothstep(1600.,400.,d2); vec3 fc=vec3(1.,.86,.62)*k*46.; c+=ab*fc*(max(dot(n,L),0.)+.12); c+=fc*brillo(normalize(n+vec3(rip,0.)),V,L,mix(max(ro,.35),.18,max(agua,film*.7)),vec3(.03))*1.4; } }
  float re=mix(ro,.05,max(agua,film*.62)); vec3 nr=normalize(mix(n,N,agua*.96)+vec3(rip*(.55*agua+.12*film),0.)); float nv=max(dot(nr,V),0.),fi=film*(1.-agua); float F=.02+.98*pow(max(1.-nv,0.),mix(5.,3.5,fi)); F*=mix(1.-re*.92,1.,agua); vec3 R=reflect(-V,nr); R.z=abs(R.z);
  vec3 rf=cieloEsp(R,re)*mix(.25,1.,cie);
#ifndef BARATO
  if(uRefl>0.){ float pl=abs(dot(P,uPlano.xyz)+uPlano.w); float w=uRefl*exp(-pl*1.5)*smoothstep(130.,60.,dist); if(w>.01){ vec2 uv=gl_FragCoord.xy/uRes; vec2 ds=(nr.xy-N.xy)*vec2(.55,.9)*min(5./dist+.05,.32); uv+=ds; float lo=mix(4.2*re+.6,.0,agua)+.35*fi,q=mix(mix(.018,.036,fi),.0015,agua); uv.y+=(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))-.5)*q*fi; vec3 r=textureLod(tRef,uv,lo).rgb*.30; r+=textureLod(tRef,uv+vec2(0.,q),lo).rgb*.21; r+=textureLod(tRef,uv-vec2(0.,q),lo).rgb*.21; r+=textureLod(tRef,uv+vec2(0.,q*2.3),lo+.4).rgb*.14; r+=textureLod(tRef,uv-vec2(0.,q*2.3),lo+.4).rgb*.14; rf=mix(rf,min(r,vec3(24.)),w*max(agua,smoothstep(.0,.35,film))); } }
#endif
  c+=rf*F*mix(mix(.35,1.35,film),1.,agua); c+=uSolC*s*brillo(normalize(mix(n,nr,.7)),V,uSol,mix(max(ro*.9,.3),mix(.22,.07,agua),max(film,agua)),vec3(.03))*mix(.7,1.,film); return c; }
`;
var VS_PISTA = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aS; layout(location=3) in vec4 aK; uniform mat4 uVP; out vec3 vP,vN; out vec4 vS; out vec4 vK; void main(){ vP=aP; vN=aN; vS=aS; vK=aK; gl_Position=uVP*vec4(aP,1.); }`;
var FS_PISTA = COMUN + VOLUMEN + SOMBRA + ESPEC + MOJADO + `
uniform sampler2DArray tA,tN; uniform sampler2D tCha,tHue; uniform float uL,uAgua,uCurvaMeta; uniform vec4 uCha; uniform vec3 uTurbo[8]; in vec3 vP,vN; in vec4 vS,vK; out vec4 o;
vec3 capa(float c,vec2 m,float t,out vec4 B){ vec2 uv=vec2(m.x,-m.y)/t; vec4 A=texture(tA,vec3(uv,c)); B=texture(tN,vec3(uv,c)); return lin(A.rgb); }
float aa(float d,float w){ return clamp(.5-d/max(w,1e-4),0.,1.); }
void main(){ float s=vS.x,u=vS.y,l=vS.z; vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist,N=normalize(vN); vec2 fw=max(fwidth(vS.xy),vec2(1e-4)); float wu=fw.y,ws=fw.x;
  vec3 dy=normalize(vec3(-N.x*N.y,1.-N.y*N.y,-N.y*N.z)); vec3 dPs=dFdx(vP)*dFdy(vS.y)-dFdy(vP)*dFdx(vS.y); vec3 tS=normalize(dPs*sign(dFdx(vS.x)*dFdy(vS.y)-dFdy(vS.x)*dFdx(vS.y))+1e-6); vec3 tU=normalize(cross(tS,N));
  float cal=aa(abs(l)-1.,fwidth(l)); vec4 B1,B2; float cf=vK.x,ca=vK.y; float tm=cf<.5?4.:cf<1.5?2.4:cf<2.5?2.4:cf<3.5?3.:2.;
  vec3 a1=capa(cf,vec2(u,s),tm,B1); float ta=ca<4.5?1.6:ca<5.5?3.:2.4; vec3 a2=capa(ca,vec2(u,s),ta,B2);
  if(cf>1.5&&cf<2.5){ // el Muro: banda clara junto al mar, dientes cada 6,3 m y su hilada (medidas del paseo real)
    float t=vS.w; float ban=aa(t-5.8,wu); float m=mod(s,6.3); float die=aa(t-8.1,wu)*aa(5.8-t,wu)*aa(abs(m-3.15)-.25,ws); float hil=aa(abs(m-2.65)-.1,ws)*aa(5.8-t,wu); a1*=mix(vec3(.80,.76,.72),vec3(1.34,1.30,1.22),max(ban,max(die,hil*.8))); }
  if(cf>2.5&&cf<3.5){ float m=mod(s,3.75); a1*=mix(vec3(1.),vec3(1.05,.66,.52),aa(abs(m-1.9)-.125,ws)*smoothstep(.45,.55,abs(l))); }
  vec3 al=mix(a2,a1,cal); vec4 B=mix(B2,B1,cal); float ro=B.z; float gr=vn(vec2(u*.35,s*.11)),g2=vn(vec2(u*1.7,s*.6)); al*=.80+.34*gr;
  // rodadas: la goma oscurece y pule la trazada
  float asf=step(cf,1.5); al*=1.-.16*smoothstep(.75,.2,abs(l))*g2;
  // línea de borde y eje
  float hw=abs(l)>.12?abs(u)/abs(l):99.; float eb=aa(abs(abs(u)-(hw-.42))-.07,wu)*asf; float desg=smoothstep(.18,.5,g2+gr*.4); al=mix(al,vec3(.62,.61,.57),eb*desg*.85);
  float eje=aa(abs(u)-.065,wu)*aa(abs(mod(s,9.)-4.5)-1.6,ws)*step(cf,.5); al=mix(al,vec3(.66,.65,.60),eje*desg*.8);
  // pianos azules y amarillos en el interior de las curvas
  float cur=vK.w; float pi=aa(abs(abs(u)-(hw-.38))-.42,wu)*step(.5,abs(cur))*step(0.,u*-cur); float fr=step(.5,fract(s/2.6)); vec3 pc=mix(vec3(.93,.62,.04),vec3(.02,.12,.42),smoothstep(.5-ws*.4,.5+ws*.4,abs(fract(s/2.6)-.5)*2.)); al=mix(al,pc*(.7+.4*g2),pi*.94); ro=mix(ro,.42,pi);
  // salida: ajedrezado y parrilla
  float dm=s-uCurvaMeta; if(abs(dm)<3.){ vec2 q=floor(vec2(u/.8,(dm+3.)/.8)); float ch=mod(q.x+q.y,2.); float z=aa(abs(dm)-1.6,ws)*cal; al=mix(al,mix(vec3(.02),vec3(.82),ch),z*.95); }
  if(dm<-3.&&dm>-34.){ float k=-dm-5.; float f=floor(k/3.6); float x=mod(f,2.)<.5?-2.6:2.6; float q=k-f*3.6; float c=max(aa(abs(q-.4)-.07,ws)*aa(abs(u-x)-1.05,wu),aa(abs(abs(u-x)-1.05)-.06,wu)*aa(abs(q-1.1)-.75,ws)); al=mix(al,vec3(.80),c*.9*step(f,7.)); }
  // turbos: flechas encendidas que corren
  vec3 emi=vec3(0.); for(int i=0;i<8;i++){ vec2 q=vec2(u-uTurbo[i].y,s-uTurbo[i].x); if(abs(q.x)<1.9&&q.y>-.3&&q.y<5.3){ float m=aa(abs(q.x)-uTurbo[i].z,wu)*aa(abs(q.y-2.5)-2.5,ws); float f=fract((q.y-abs(q.x)*.9)/1.25-uT*2.2); float k=smoothstep(.06,.14,f)*smoothstep(.62,.5,f); al=mix(al,vec3(.015,.05,.13),m); vec3 tc=mix(vec3(1.,.55,.05),vec3(.1,.75,1.),step(.5,fract(uTurbo[i].x*.037))); emi+=tc*m*(k*3.2+.12); float bd=aa(abs(abs(q.x)-uTurbo[i].z+.10)-.07,wu)*aa(abs(q.y-2.5)-2.5,ws); emi+=tc*bd*1.8; ro=mix(ro,.3,m); } }
  // agua: la misma tabla que lee la física, afinada con ruido
  vec2 cu=vec2((u-uCha.x)/uCha.y,s/uL); float ba=texture(tCha,cu).r+(vn(vec2(u,s)*2.3)-.5)*.045; float hu=0.; vec4 hue=texture(tHue,vec2((u+14.)/28.,s/uL)); float ni=uAgua; float ag=smoothstep(ni,ni+.045,ba-hue.g*.10)*step(.001,uMoj); ag*=mix(.35,1.,cal);
  float film=uMoj*(.55+.45*smoothstep(ni-.22,ni,ba)); film*=1.-.62*hue.g; al*=1.-.55*hue.r;
  vec2 xy=(B.xy*2.-1.)*1.2; vec3 n=normalize(N+tU*xy.x+tS*xy.y);
  vec2 rip=vec2(0.); if(uLluvia>0.&&dist<42.) rip=gotas(vP.xy,uLluvia)*smoothstep(42.,16.,dist); rip+=vec2(sin(dot(vP.xy,vec2(1.3,2.1))+uT*1.9),cos(dot(vP.xy,vec2(-1.9,1.1))+uT*1.6))*.004*ag;
  vec2 zu=(vP.xy-uZona.xy)/(uZona.zw-uZona.xy); vec3 ln=texture(tLuzS,zu).rgb; vec4 lm=vec4(ln*ln*1.6,texture(tCieS,zu).r); float so=sombra(vP,N,gl_FragCoord.xy); float ok=bajoKart(vP); lm.rgb*=ok; lm.a*=ok;
  vec3 c=sueloLuz(vP,N,n,al,ro,ag,film,lm,so,V,dist,rip); c+=emi*(1.+uVent); c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),dist); }`;
var VS_TERR = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat4 uVP; out vec3 vP,vN; void main(){ vP=aP; vN=aN; gl_Position=uVP*vec4(aP,1.); }`;
var FS_TERR = COMUN + VOLUMEN + SOMBRA + ESPEC + MOJADO + `
uniform sampler2DArray tA,tN; uniform sampler2D tRep; uniform float uMar; in vec3 vP,vN; out vec4 o;
void main(){
#ifdef REFLEJO
  if(dot(vP,uPlano.xyz)+uPlano.w<-.04) discard;
#endif
  vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist,N=normalize(vN); vec2 zu=(vP.xy-uZona.xy)/(uZona.zw-uZona.xy); vec3 w=texture(tRep,zu).rgb; float w4=max(0.,1.-w.r-w.g-w.b); vec2 m=vec2(vP.x,-vP.y);
  vec3 al=vec3(0.); vec4 B=vec4(0.); vec4 t;
  if(w.r>.02){ al+=lin(texture(tA,vec3(m/4.,0.)).rgb)*w.r; B+=texture(tN,vec3(m/4.,0.))*w.r; } if(w.g>.02){ al+=lin(texture(tA,vec3(m/3.,3.)).rgb)*w.g; B+=texture(tN,vec3(m/3.,3.))*w.g; } if(w.b>.02){ vec3 h=lin(texture(tA,vec3(m/3.,5.)).rgb); h*=mix(vec3(1.05,.92,.55),vec3(.72,.95,.8),vn(vP.xy*.045))*(.75+.5*vn(vP.xy*.19)); al+=h*w.b; B+=texture(tN,vec3(m/3.,5.))*w.b; }
  if(w4>.02){ float ro=max(smoothstep(.9,.72,N.z),smoothstep(-2.2,-1.4,vP.z)); if(N.z<.72){ m=vec2(abs(N.x)>abs(N.y)?vP.y:vP.x,-vP.z); } vec3 r=lin(texture(tA,vec3(m/6.,7.)).rgb),a=lin(texture(tA,vec3(m/3.,8.)).rgb); al+=mix(a,r*.9,ro)*w4; B+=mix(texture(tN,vec3(m/3.,8.)),texture(tN,vec3(m/6.,7.)),ro)*w4; }
  float sw=max(w.r+w.g+w.b+w4,.01); al/=sw; B/=sw; vec2 xy=(B.xy*2.-1.)*1.1; vec3 n=normalize(N+vec3(xy,0.)); float ro=B.z; float pla=smoothstep(.93,.985,N.z)*(w.r+w.g); float ch=vn(vP.xy*.16)*.6+vn(vP.xy*.47)*.4;
  float ag=pla*uMoj*smoothstep(.70-.22*uMoj,.74-.2*uMoj,ch); float film=uMoj*mix(.35,.85,pla); float ori=smoothstep(1.1,.05,vP.z-uMar)*w4; film=max(film,ori); al*=1.-.25*ori;
  vec3 ln=texture(tLuzS,zu).rgb; vec4 lm=vec4(ln*ln*1.6,texture(tCieS,zu).r); float so=sombra(vP,N,gl_FragCoord.xy); vec2 rip=vec2(0.);
#ifndef BARATO
  if(uLluvia>0.&&dist<34.) rip=gotas(vP.xy,uLluvia)*smoothstep(34.,12.,dist)*pla;
#endif
  vec3 c=sueloLuz(vP,N,n,al,ro,ag,film*.8,lm,so,V,dist,rip); c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),dist); }`;
var FS_LEJOS = COMUN + `in vec3 vP,vN; out vec4 o; void main(){ vec3 D=vP-uCam; float dist=length(D); vec3 N=normalize(vN); float k=vn(vP.xy*.004),q=vn(vP.xy*.021),z=vn(vP.xy*.09); vec3 al=mix(vec3(.050,.085,.030),vec3(.095,.11,.045),k); al=mix(al,vec3(.16,.15,.14),smoothstep(.62,.72,q)*step(vP.z,46.)*.8*z); al=mix(al,vec3(.13,.115,.095),smoothstep(.86,.7,N.z)); vec3 c=al*(cieloAmb(N)*.9+uSolC*max(dot(N,uSol),0.)); c+=vec3(1.,.66,.34)*step(.93,h2(floor(vP.xy*.06)))*smoothstep(.55,.7,q)*uVent*.35*step(vP.z,60.); c=niebla(c,vP,dist); o=vec4(c,dist); }`;
var VS_MAR = `layout(location=0) in vec2 aP; uniform mat4 uVP; uniform vec3 uCam; uniform float uMar; out vec3 vP; void main(){ vec2 p=aP*aP*sign(aP)*5200.+uCam.xy; vP=vec3(p,uMar); gl_Position=uVP*vec4(vP,1.); }`;
var FS_MAR = COMUN + ESPEC + `uniform sampler2D tOla,tFondo; uniform float uOleaje,uMar; uniform vec4 uPlano; in vec3 vP; out vec4 o;
void main(){
#ifdef REFLEJO
  if(dot(vP,uPlano.xyz)+uPlano.w<-.04) discard;
#endif
  vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist; vec2 p=vP.xy; float lj=1./(1.+dist*.012); vec4 f=texture(tFondo,(p-uZona.xy)/(uZona.zw-uZona.xy)); bool den=all(greaterThan(p,uZona.xy))&&all(lessThan(p,uZona.zw)); float pr=den?f.r*12.:12.; float cos_=den?f.g*60.:60.; float pto=den?f.b:0.;
  float am=mix(1.,.22,pto)*uOleaje; vec2 n=(texture(tOla,p*.021+uT*vec2(-.011,-.016)).xy-.5)*1.5+(texture(tOla,p*.063+uT*vec2(.021,-.031)).xy-.5)*1.1; float esp=0.;
#ifndef BARATO
  n+=(texture(tOla,p*.19+uT*vec2(-.05,-.041)).xy-.5)*.8*lj; esp=texture(tOla,p*.031+uT*vec2(-.004,-.012)).b;
#endif
  vec3 N=normalize(vec3(n*am*(.32+.45*lj),1.)); float nv=max(dot(N,V),.02); float F=.02+.98*pow(max(1.-nv,0.),5.); vec3 R=reflect(-V,N); R.z=abs(R.z)+.02; vec3 rf=cieloEsp(normalize(R),.12);
  vec3 hondo=mix(vec3(.012,.060,.075),vec3(.045,.185,.175),exp(-pr*.32)); vec3 aren=vec3(.34,.28,.19); vec3 ab=cieloAmb(vec3(0,0,1)); vec3 agua=hondo*(ab+uSolC*.25)*1.5; agua=mix(aren*(ab*.8+uSolC*.2),agua,1.-exp(-pr*1.15));
  vec3 c=mix(agua,rf,F); c+=min(uSolC*brillo(N,V,uSol,.16+.16*(1.-lj),vec3(.02)),vec3(9.));
  // rompiente: tres filas de espuma que avanzan hacia tierra
  float re=0.; if(den&&pto<.5){ float d=cos_+esp*5.+2.2*sin(p.x*.06+p.y*.05); float t=uT*.105; for(int k=0;k<3;k++){ float ph=fract(t+float(k)/3.); float x=mix(34.,-1.5,ph); float an=mix(1.1,3.6,ph)*(1.+uOleaje*.5); float b=smoothstep(an,0.,d-x)*smoothstep(-an*2.8,-.2,d-x); re=max(re,b*smoothstep(0.,.18,ph)*smoothstep(1.,.86,ph)); } re=max(re,smoothstep(1.6,.2,cos_+.7*sin(uT*.8+p.x*.2)+esp)*.85); re*=smoothstep(.30,.80,esp+re*.35)*.9; }
  float bor=smoothstep(.74,.97,esp)*max(uOleaje-.6,0.)*(1.-pto)*.35*lj; vec3 es=vec3(.80,.85,.88)*(ab*.8+uSolC*.22); c=mix(c,es,clamp(re+bor,0.,.94)); c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),dist); }`;
var VS_CIELO = `uniform mat4 uIVP; uniform vec3 uCam; out vec3 vD; void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.; vec4 a=uIVP*vec4(p,1.,1.); vD=a.xyz/a.w-uCam; gl_Position=vec4(p,1.,1.); }`;
var NUBES = `
uniform sampler2D tNA,tNB; uniform float uMezN,uGiroN,uArco,uDisco; uniform vec4 uRayo;
vec3 cieloVer(vec3 d,out float sol){ float e=max(d.z,0.); float mu=dot(d,uSol); vec2 h=normalize(d.xy+1e-5); float a=max(dot(h,normalize(uSol.xy)),0.);
  vec3 g=mix(uHor,uCenit,pow(smoothstep(0.,.9,e),.52)); g+=uHorS*(pow(a,3.)*exp(-e*5.5)*.85+.55*pow(max(mu,0.),24.)+.22*pow(max(mu,0.),5.)*exp(-e*2.)); sol=smoothstep(.99982,.99994,mu);
  float el=asin(clamp(d.z,0.,1.)); vec2 uv=vec2(atan(d.y,d.x)/6.2831853+uGiroN,1.-pow(el/1.5707963,1./1.7)); vec2 dx=dFdx(uv),dy=dFdy(uv); dx.x-=floor(dx.x+.5); dy.x-=floor(dy.x+.5); vec3 n=mix(textureGrad(tNA,uv,dx,dy).rgb,textureGrad(tNB,uv,dx,dy).rgb,uMezN); float T=n.b; vec3 luz=uSolC*.62+uHorS*.35; vec3 amb=mix(uHor,uCenit,.45)*1.25+uReb*.3;
  vec3 c=g*T+luz*n.r*n.r*4.*1.05+amb*n.g*1.15; c+=uNoct*uRelamp*(1.-T)*(.25+3.2*exp(-dot(d.xy-uRayo.xy,d.xy-uRayo.xy)*9.)); sol*=T*T*uDisco;
  // l'arcu la vieya: 42° alrededor del punto opuesto al sol, rojo por fuera; el segundo, a 51° y al revés
  if(uArco>0.){ float an=degrees(acos(clamp(-mu,-1.,1.))); vec3 q1=(vec3(an)-vec3(42.3,41.4,40.5))/.62,q2=vec3(an)-vec3(50.4,51.6,53.0); vec3 r1=exp(-q1*q1),r2=exp(-q2*q2)*.32; c+=(r1+r2+vec3(.10)*smoothstep(42.,38.,an))*uArco*(uSolC*.16+.10)*smoothstep(-.02,.06,d.z); }
  c=mix(c,mix(uHor,uCenit,.18)+uHorS*(.32*pow(max(mu,0.),2.)+.75*pow(max(mu,0.),9.)),exp(-e*26.)*.85); return c; }
`;
var FS_CIELO = COMUN + NUBES + `in vec3 vD; out vec4 o; void main(){ vec3 d=normalize(vD); float s; vec3 c=cieloVer(d,s); c+=uSolC*s*22.; c+=(h2(gl_FragCoord.xy)-.5)*.004; o=vec4(min(c,vec3(60.)),9000.); }`;
var VS_HALO = `layout(location=0) in vec2 aQ; layout(location=1) in vec4 aL; layout(location=2) in float aT; uniform mat4 uVP; uniform vec3 uCam,uDer,uArr; uniform float uNoche,uNieb,uT; out vec2 v; out vec4 vCo; void main(){ vec3 d=aL.xyz-uCam; float l=length(d); float r=aL.w*(5.5+uNieb*1400.)*(1.+l*.004); vec3 p=aL.xyz-d/l*.35+(uDer*aQ.x+uArr*aQ.y)*r; v=aQ; vec3 c=aT<.5?vec3(1.,.80,.55):aT<1.5?vec3(1.,.78,.5):aT<2.5?vec3(1.,.64,.32):aT<3.5?vec3(1.,.72,.42):vec3(1.,.6,.28); float k=uNoche*(.92+.08*sin(uT*3.+aL.x*7.))*smoothstep(260.,120.,l); vCo=vec4(c,k); gl_Position=k>.01?uVP*vec4(p,1.):vec4(2.,2.,2.,1.); }`;
var FS_HALO = `in vec2 v; in vec4 vCo; out vec4 o; void main(){ float r=dot(v,v); if(r>1.) discard; float k=1.-sqrt(r); float g=k*k*k*.42+pow(max(1.-r*9.,0.),2.)*2.6; o=vec4(vCo.rgb*g*vCo.a,0.); }`;
var FS_BAJA = `uniform sampler2D tC; uniform vec2 uPx; uniform float uPri; in vec2 v; out vec4 o; vec3 s(vec2 d){ vec3 c=texture(tC,v+d*uPx).rgb; return clamp(c,0.,60.); }
void main(){ vec3 a=s(vec2(-2,2)),b=s(vec2(0,2)),c=s(vec2(2,2)),d=s(vec2(-2,0)),e=s(vec2(0)),f=s(vec2(2,0)),g=s(vec2(-2,-2)),h=s(vec2(0,-2)),i=s(vec2(2,-2)),j=s(vec2(-1,1)),k=s(vec2(1,1)),l=s(vec2(-1,-1)),m=s(vec2(1,-1)); vec3 r=e*.125+(a+c+g+i)*.03125+(b+d+f+h)*.0625+(j+k+l+m)*.125; if(!(r.r+r.g+r.b<1e6)) r=vec3(0.); if(uPri>0.){ float q=max(r.r,max(r.g,r.b)); r*=smoothstep(uPri*.55,uPri*1.9,q); r=r/(1.+q*.06); } o=vec4(r,1.); }`;
var FS_SUBE = `uniform sampler2D tC; uniform vec2 uPx; uniform float uK; in vec2 v; out vec4 o; void main(){ vec4 d=vec4(1,1,-1,0)*uPx.xyxy; vec3 c=texture(tC,v-d.xy).rgb+texture(tC,v-d.wy).rgb*2.+texture(tC,v-d.zy).rgb+texture(tC,v+d.zw).rgb*2.+texture(tC,v).rgb*4.+texture(tC,v+d.xw).rgb*2.+texture(tC,v+d.zy).rgb+texture(tC,v+d.wy).rgb*2.+texture(tC,v+d.xy).rgb; o=vec4(c/16.*uK,1.); }`;
var FS_RAYOS = `uniform sampler2D tC; uniform vec2 uSolP; uniform float uAsp; in vec2 v; out vec4 o; float h2(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} void main(){ vec2 d=(uSolP-v)/22.*.92; vec2 p=v+d*h2(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.; for(int i=0;i<22;i++){ vec4 s=texture(tC,p); float k=step(2500.,abs(s.a)); vec2 e=(p-uSolP)*vec2(uAsp,1.); c+=min(s.rgb,vec3(9.))*k*w*exp(-dot(e,e)*10.); w*=.955; p+=d; } o=vec4(c/22.,1.); }`;
var FS_FINAL = `uniform sampler2D tC,tB,tR,tG; uniform mat4 uIVP,uPVP; uniform vec3 uCam,uTinteS,uTinteL,uFlash; uniform vec2 uRes,uPxC; uniform float uExp,uBloom,uRayK,uMB,uT,uGotas,uCA,uVin,uSat,uCont,uFol,uAfila,uFX,uRadial; uniform vec2 uCentro; in vec2 v; out vec4 o;
float h2(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);} vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); q+=dot(q,q.yzx+33.33); return fract((q.xx+q.yz)*q.zy);}
vec3 sano(vec3 c){ return c.r+c.g+c.b<1e6?clamp(c,0.,60.):vec3(0.); }   // un píxel que no es un número no contagia a los de al lado
vec3 lee(vec2 u){ return sano(texture(tC,u).rgb); }
// gotas en la lente: unas quietas que se evaporan y otras que resbalan
vec3 gota(vec2 u,float t){ vec2 a=vec2(uRes.x/uRes.y,1.); vec3 r=vec3(0.); for(int k=0;k<2;k++){ float es=k==0?7.:13.; vec2 q=u*a*es+float(k)*5.7; q.y+=t*(k==0?.32:0.)*(.6+h2(vec2(floor(q.x),3.))); vec2 c=floor(q),f=fract(q)-.5; vec2 h=h22(c+float(k)*11.); float vi=fract(t*(.13+.1*h.x)+h.y); if(h2(c+9.+floor(t*(.13+.1*h.x)+h.y))<uGotas*.55){ vec2 d=f-(h-.5)*.55; d.y*=k==0?.82:1.; float ra=(k==0?.24:.17)*(.55+.45*h.x)*smoothstep(0.,.06,vi)*smoothstep(1.,.35,vi); float l=length(d); float m=smoothstep(ra,ra*.72,l); r.xy+=-d/max(ra,.01)*m*.055*(1.+l/max(ra,.01)); r.z=max(r.z,m); } } return r; }
vec3 aces(vec3 x){ x*=.72; vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081; return a/b; }
void main(){ vec2 u=v; vec3 gt=vec3(0.); if(uGotas>.01){ gt=gota(v,uT); u+=gt.xy; }
  vec4 b=texture(tC,u); float d=abs(b.a); vec3 c=sano(b.rgb); vec2 vel=vec2(0.);
  // desenfoque por la velocidad real de cada píxel: se reproyecta con la cámara anterior. Los karts (profundidad negativa) salen nítidos
  vec4 q=uIVP*vec4(u*2.-1.,1.,1.); vec3 dir=normalize(q.xyz/q.w-uCam); vec4 p=uPVP*vec4(uCam+dir*min(d,9000.),1.); vec2 pv=p.xy/p.w*.5+.5; vel=(u-pv)*uMB; float vl=length(vel*uRes); vel*=min(1.,uRes.y*.045/max(vl,1e-3)); vel+=(u-uCentro)*uRadial*smoothstep(.10,.62,length((u-uCentro)*vec2(uRes.x/uRes.y,1.)));
  float jit=h2(gl_FragCoord.xy+fract(uT)*61.); vec2 ce=(u-.5)*uCA*2.; float mv=b.a>0.?1.:0.; vel*=mv; if(dot(vel*uRes,vel*uRes)>1.||uCA>.0008){ vec3 w=vec3(.35); c*=.35; for(int i=0;i<8;i++){ float t=(float(i)+jit)/8.; vec4 s=texture(tC,u-vel*(t-.5)+ce*(t-.5)); float k=mix(1.,step(0.,s.a),mv); vec3 es=clamp(vec3(t*2.4-.7,1.35-abs(t-.5)*2.6,1.7-t*2.4),0.,1.); es=mix(vec3(1.),es,smoothstep(.0008,.003,uCA))*k; c+=sano(s.rgb)*es; w+=es; } c/=w; }
  if(uAfila>0.){ vec3 m=(lee(u+vec2(uPxC.x,0.))+lee(u-vec2(uPxC.x,0.))+lee(u+vec2(0.,uPxC.y))+lee(u-vec2(0.,uPxC.y)))*.25; vec3 l=log(1.+c)-log(1.+m); c*=1.+clamp(l*uAfila*3.,-.16,.22); }
  if(!(c.r+c.g+c.b<1e6)) c=vec3(0.); c+=texture(tB,u).rgb*uBloom; c+=texture(tR,u).rgb*uRayK; c+=uFlash; c=mix(c,c*1.06+.012*gt.z,gt.z);
  c*=uExp; float vg=dot((v-.5)*vec2(.85,1.),(v-.5)*vec2(.85,1.)); c*=1.-uVin*smoothstep(.10,.62,vg);
  float lu=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(lu),c,uSat); c*=mix(uTinteS,uTinteL,smoothstep(.02,.65,lu)); c=aces(max(c,0.)); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),clamp((uCont-1.)*3.+.10,0.,.6)); c+=(h2(gl_FragCoord.xy+fract(uT*7.3)*91.)-.5)*.018; o=vec4(c,1.); }`;
var VS_FIG = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aU; layout(location=3) in uvec4 aB; layout(location=4) in vec4 aW; uniform mat4 uVP; uniform vec4 uB[90]; out vec3 vP,vO; out vec4 vU; out vec3 r0,r1,r2;
void main(){ vec4 a=vec4(0.),b=vec4(0.),c=vec4(0.); for(int i=0;i<4;i++){ float w=aW[i]; int k=int(aB[i])*3; a+=uB[k]*w; b+=uB[k+1]*w; c+=uB[k+2]*w; } vec4 p=vec4(aP*2.0479375,1.); vO=p.xyz; vP=vec3(dot(a,p),dot(b,p),dot(c,p));
#ifdef LIGERA
 vec3 n=aN; r0=normalize(vec3(dot(a.xyz,n),dot(b.xyz,n),dot(c.xyz,n))); r1=r2=r0;
#else
 r0=a.xyz; r1=b.xyz; r2=c.xyz;
#endif
 vU=aU; gl_Position=uVP*vec4(vP,1.); }`;
var FS_FIG = COMUN + VOLUMEN + SOMBRA + ESPEC + `
uniform sampler2D tC,tNo,tR; uniform vec4 uPlano,uAura; uniform vec3 uGolpe,uDer,uArr; uniform float uSueloZ,uFan,uBrilla,uFoco; uniform vec4 uFaro[4]; uniform vec4 uFaroD[4]; in vec3 vP,vO; in vec4 vU; in vec3 r0,r1,r2; out vec4 o;
#ifndef LIGERA
// Los ojos no van en la textura: se dibujan aquí, sobre el globo, y por eso miran, parpadean, guiñan y se marean.
// uOj: centro y altura del párpado, radios e inclinación (derecho e izquierdo). uOc: colores, y en la cuarta el iris, la pupila y la pestaña. uCa: lo que sienten
uniform vec4 uOj[4],uOc[5],uCa[3];
bool ojo(vec3 P,float px,inout vec3 al,inout float ro,inout vec3 nr,inout float em){
 int i=P.x<0.?2:0; vec4 e=uOj[i],r=uOj[i+1]; if(r.x<=0.) return false; vec3 d=(P-e.xyz)/r.xyz; float k=length(d); if(k>1.13||d.y<0.) return false; d/=k; vec2 q=d.xz; float R0=length(q),aa=clamp(px/r.x*.70,.010,.25); if(R0>.84+aa) return false;
 vec3 fu=al,c; float fb=smoothstep(.84,.40,R0),ro0=ro,s=P.x<0.?-1.:1.,ri=uOc[0].w,pu=uOc[1].w*uCa[1].z,md=i>0&&uCa[2].y>.5?1.:uCa[1].w,E=.05,sk=0.; if(i>0){ ri*=uOc[3].w; pu*=uOc[4].w; } vec3 bl=uOc[0].rgb,pe=uOc[3].rgb; c=bl*(1.-.45*smoothstep(-.05,.95,q.y));
 if(md>.5&&md<1.5){ float y=q.y-(.26-1.05*q.x*q.x); c=mix(mix(fu,uOc[4].rgb,.22*fb),pe,smoothstep(.13+aa,.13-aa,abs(y))*smoothstep(.72,.66,abs(q.x))); sk=1.; }
 else if(md>1.5&&md<2.5){ float w=fract(atan(q.y,q.x*s)/6.2832+R0*2.5-uCa[2].x*1.5); c=mix(bl*.95,pe,smoothstep(.17+aa,.17-aa,abs(w-.5))); c=mix(c,pe,smoothstep(.76-aa,.76+aa,R0)); }
 else {
  vec2 g=vec2(-s*.06,-.02)+uCa[1].xy; float ov=mix(r.z/r.x,1.,.45); vec2 w=vec2(q.x-g.x,(q.y-g.y)*ov); float R=length(w);
  if(md>2.5){ float z=abs(mod(atan(w.x,w.y)+.6283+sin(uCa[2].x*5.)*.25,1.2566)-.6283),es=R*(cos(z)+2.0*sin(z))/(ri*1.22); c=mix(c,vec3(.75,.16,.0),smoothstep(1.+aa*2.,1.-aa*2.,es)); c=mix(c,vec3(1.,.70,.06),smoothstep(.80+aa*2.,.80-aa*2.,es)); E=mix(E,.55,step(es,.95)); }
  else { vec3 a=uOc[1].rgb,b=uOc[2].rgb,ir=mix(a,b,smoothstep(-.50*ri,.60*ri,w.y)); ir=mix(ir,b*.22,smoothstep(ri*.78,ri*.98,R)); float me=smoothstep(.26,0.,abs(length(w+vec2(0.,.10*ri))/ri-.60))*smoothstep(.05*ri,-.6*ri,w.y); ir=mix(ir,min(a*1.5+.10,vec3(1.)),me*.7); float Rp=mix(R,length(w*vec2(1.8,.87)),step(9.,uOc[2].w)); ir=mix(ir,vec3(.010,.006,.016),smoothstep(pu+aa,pu-aa,Rp)); c=mix(c,ir,smoothstep(ri+aa,ri-aa,R)); E=mix(E,.12,smoothstep(ri+aa,ri-aa,R));
   float b1=smoothstep(.30*ri+aa,.30*ri-aa,length((w-ri*vec2(-.34,.40))*vec2(1.,.87))),b2=smoothstep(.14*ri+aa,.14*ri-aa,length(w-ri*vec2(.36,-.42))); c=mix(c,vec3(1.),b1); c=mix(c,vec3(1.),b2*.75); E=max(E,max(b1*.62,b2*.35)); }
  // pestaña, párpado de arriba y de abajo
  float pg=mod(uOc[2].w,10.),T0=(e.w>1.05?1.3:e.w)+r.w*r.x/r.z*q.x*s,T1=(i>0?uCa[0].y:uCa[0].x)+uCa[0].z*q.x*s-.12*q.x*q.x,T=min(T0,T1),B1=uCa[0].w+.36*q.x*q.x,ln=max(max(q.y-T,(B1-q.y)+.045-pg),R0-.84-.40*smoothstep(.30,-.35,q.y)); float pz=smoothstep(-pg-.02-aa,-pg+.02+aa,ln); c=mix(c,pe,pz); E*=1.-pz; if(T1<1.1||B1>-1.05){ sk=max(smoothstep(-aa,aa,q.y-T1),smoothstep(-aa,aa,B1-q.y)); c=mix(c,mix(fu,uOc[4].rgb,q.y<B1?0.:.66*fb*smoothstep(1.05,.05,q.y-T1)),sk);
   c=mix(c,pe,smoothstep(.40,.14,(i>0?uCa[0].y:uCa[0].x)-uCa[0].w)*smoothstep(.085+aa,.085-aa,abs(q.y-max(T1,B1)+.03))*smoothstep(.80,.70,R0)); } } // la sombra del párpado se apaga hacia el borde: si no, parecía una tirita
 float bo=smoothstep(.84-aa,.84+aa,R0); al=mix(c,fu,bo); ro=mix(mix(.07,.5,sk),ro0,bo); em=E*(1.-max(sk,bo)); nr=normalize(mix(d/r.xyz,nr*length(d/r.xyz),max(bo,sk*.65))); return sk+bo<.5; }
#endif
void main(){
#ifdef REFLEJO
 if(dot(vP,uPlano.xyz)+uPlano.w<-.04) discard;
#endif
 if(uFan>0.&&fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<uFan) discard;
 vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist; float alt=max(vP.z-uSueloZ,0.);
#ifdef LIGERA
 vec3 al=lin(vU.rgb); float ro=.55,ao=1.,me=0.,em=vU.a; vec3 n=normalize(r0);
#else
 float px=length(fwidth(vO)); vec3 al=lin(texture(tC,vU.xy).rgb); vec3 q=texture(tNo,vU.xy).xyz*2.-1.; vec3 m=texture(tR,vU.xy).rgb; float ro=m.r,ao=m.g,me=clamp((m.b-.5)*2.,0.,1.)*step(.51,m.b),em=m.b<.5?m.b/.49:0.;
 bool oj=ojo(vO,px,al,ro,q,em); if(oj){ me=0.; ao=max(ao,.75); } vec3 n=normalize(vec3(dot(r0,q),dot(r1,q),dot(r2,q)));
#endif
 float vis; vec3 E=luzAmb(vP,n,alt,vis)*(.42+.58*ao); float s=sombra(vP,n,gl_FragCoord.xy); float nl=dot(n,uSol); const vec3 LU=vec3(.30,.55,.15); vec3 SC=mix(uSolC,vec3(dot(uSolC,LU)),.50); E=mix(E,vec3(dot(E,LU)),.42); float w=smoothstep(.65,1.,uMoj); ro=mix(ro,ro*.5+.02,w); al*=1.-.12*w;
 vec3 df=al*(1.-me); vec3 c=df*(E+SC*max((nl+.30)/1.30,0.)*mix(s,1.,.12)); vec3 f0=mix(vec3(.045),al,me); vec3 R=reflect(-V,n); float nv=clamp(dot(n,V),0.,1.),fr=pow(1.-nv,5.); vec3 F=f0+(max(vec3(1.-ro),f0)-f0)*fr;
 vec3 rf=cieloEsp(normalize(R),ro)*(R.z>-.1?1.:.55)*mix(vis,1.,.35); c+=rf*F*ao*(1.-ro*.55); c+=SC*s*brillo(n,V,uSol,max(ro,.10),f0)*ao;
 // luces de las farolas que dan de lado, y el contraluz que separa la figura del fondo
 vec3 l=texture(tLuz,volUV(vP,alt)).rgb; l*=l*1.6*uNoche; c+=l*F*2.2*ao; float bo=pow(1.-nv,2.6); c+=bo*(cieloAmb(vec3(0,0,1))*.42+l*.5+uSolC*.10*max(dot(-V,uSol),0.))*(.4+.6*al)*ao*1.25;
#ifndef LIGERA
 for(int i=0;i<4;i++){ vec4 f=uFaro[i]; if(f.w<=0.) continue; vec3 L=f.xyz-vP; float d2=dot(L,L); if(d2<900.&&d2>1.6){ float d=sqrt(d2); L/=d; float k=smoothstep(.72,.98,dot(-L,uFaroD[i].xyz))*f.w/(6.+d2)*30.; c+=(df+F*.4)*vec3(1.,.86,.62)*k*max(dot(n,L),0.); } }
#endif
 // foco de escenario: una luz blanda que va con la cámara, para que se les vea la cara y el color con cualquier cielo
 vec3 FO=normalize(V*.85-uDer*.50+uArr*.62); float lf=max((dot(n,FO)+.30)/1.30,0.); c+=df*vec3(1.,.98,.95)*uFoco*lf*(.55+.45*ao);
#ifndef LIGERA
 c+=vec3(1.)*uFoco*.35*ao*brillo(n,V,FO,max(ro,.22),f0);
 if(oj){ float li=clamp(dot(E+SC*max(nl*.5+.5,0.)*mix(s,1.,.4),vec3(.33))+uFoco*.9*lf,.22,1.05); c=mix(c,al*li,.70); }
#endif
 { float q=max(c.r,max(c.g,c.b)); c/=1.+max(q-.80,0.)*.55; }
 c+=al*em*em*(1.1+3.4*uVent+uBrilla*3.); c+=uAura.rgb*(.035+1.25*bo)*uAura.a; c=mix(c,uGolpe*3.,clamp(max(uGolpe.r,max(uGolpe.g,uGolpe.b)),0.,1.)*(.35+.65*bo));
 c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),-dist); }`;
var FS_FIGS = `in vec3 vP; void main(){}`;
var VS_PART = COMUN + VOLUMEN + `layout(location=0) in vec2 aQ; layout(location=1) in vec4 aP; layout(location=2) in vec4 aV; layout(location=3) in vec4 aC; layout(location=4) in vec4 aT; uniform mat4 uVP; uniform vec3 uDer,uArr,uVCam; out vec2 v; out vec4 vC; flat out float vT,vR,vG; out vec3 vL; out float vD,vZ;
void main(){ vec3 p=aP.xyz; float t=aP.w>0.?abs(aT.x):0.; vT=t; float r=abs(aP.w); vR=r; vG=aV.w; vec3 d=p-uCam; float dist=length(d); vec3 off;
 // lo que se estira, se estira según cómo se mueve visto desde la cámara: una gota que va con el kart es una gota, no una aguja
 vec3 ve=aV.xyz-(t<8.5&&aV.w<1.?uVCam:vec3(0.)); float lv=length(ve);
#ifdef MASCARA
 if(!(t>.5&&t<2.5||t>8.5)){ gl_Position=vec4(2.,2.,2.,1.); return; }
#endif
 if(t>3.5&&t<4.5){ off=vec3(aQ*r,.03); } else if(aV.w>0.&&lv>.01){ vec3 e=ve/lv; vec3 l=normalize(cross(e,d)+1e-5); off=e*aQ.y*max(r,aV.w*lv)+l*aQ.x*r; } else { float c=cos(aT.y),s=sin(aT.y); vec2 q=mat2(c,s,-s,c)*aQ; if(t>2.5&&t<3.5||t>5.5&&t<6.5) q.x*=cos(aT.y*1.7+aT.w*6.); off=(uDer*q.x+uArr*q.y)*r; }
 vec3 w=p+off; v=aQ; vC=aC; vD=dist; vZ=w.z-aT.z; if(t>8.5) vG=aT.y*3.1; vec3 q=volUV(p,max(p.z-aT.z,.3)); vec3 l=textureLod(tLuz,q,0.).rgb; l*=l*1.6; float vs=textureLod(tVol,q,0.).x; vL=(cieloAmb(vec3(0,0,1))*.62+uHor*.3)*mix(.45,1.,vs)+l*uNoche*1.5+uSolC*.22*vs; gl_Position=uVP*vec4(w,1.); }`;
var FS_PART = COMUN + `in vec2 v; in vec4 vC; flat in float vT,vR,vG; in vec3 vL; in float vD,vZ; out vec4 o;
// lámina de agua: nace en la rueda (abajo del cuadro) y se abre en abanico; con la edad se rasga en hilos y gotas. Devuelve opacidad, borde e hilos
vec3 lamina(vec2 v,float ed,float se){ vec2 q=vec2(v.x,v.y+1.62); float an=atan(q.x,q.y)*2.3,ra=(length(q)-.62)*.5; float hi=vn(vec2(an*2.7+se,ra*1.5-ed*1.5)),fi=vn(vec2(an*8.5+se*3.,ra*3.0-ed*3.6)),go=vn(vec2(an*19.+se*5.,ra*21.-ed*9.)); float m=hi*.54+fi*.46+(go-.5)*mix(.08,.95,smoothstep(.22,.92,ra)); float th=.24+.44*ra+.62*ed*ed; float f=smoothstep(th,th+.20,m)*smoothstep(-.04,.14,ra)*smoothstep(1.02,.74,ra)*smoothstep(1.,.70,abs(v.x)); float hl=1.-abs(2.*fi-1.); return vec3(f,smoothstep(th+.26,th+.03,m),hl*hl*hl*hl); }
void main(){ float r=length(v); vec3 c; float a=vC.a; float t=vT;
#ifdef MASCARA
 // segunda pasada: solo apunta la distancia en negativo, como los karts, para que el desenfoque no convierta el agua y las chispas en rayas
 if(t>8.5){ if(vD<4.4||lamina(v,1.-vC.a,vG).x<.55) discard; } else if(abs(v.x)>.85||a<.12) discard; o=vec4(0.,0.,0.,-vD); return;
#else
 if(t<.5){ float n=vn(v*2.3+vC.rg*40.+uT*.4); a*=smoothstep(1.,.1,r+n*.45-.15); c=vC.rgb*vL; }                                  // humo y rociada
 else if(t<1.5){ float e=max(1.-abs(v.x),0.); float l=smoothstep(1.,-.6,v.y)*smoothstep(-1.,-.8,v.y); c=vC.rgb*(pow(e,3.)*3.+pow(e,12.)*8.)*l*a; o=vec4(c,0.); return; }           // chispa
 else if(t<2.5){ float x2=min(v.x*v.x,1.),e=1.-x2,l=max(1.-abs(v.y)*v.y*v.y,0.); float f=e*l; a*=f*.62; c=vC.rgb*vL*(.55+.75*x2*x2)+vL*2.6*smoothstep(.30,.0,length(vec2(v.x+.32,(v.y-.45)*.8))); }  // gota: clara por el borde, con su brillo
 else if(t<3.5){ if(max(abs(v.x),abs(v.y))>.92) discard; c=lin(vC.rgb)*(vL*1.3+.12); a=vC.a; }                                               // confeti
 else if(t<4.5){ float g=vG>0.?vG:.07,w=abs(r-.90)*vR; a*=smoothstep(g,g*.15,w)*smoothstep(1.,.96,r); a+=vC.a*.35*smoothstep(g*.8,g*.1,abs(r-.62)*vR); a*=smoothstep(3.2,6.,vD); c=vC.rgb*vL*1.5; }                      // anillo: grosor en metros
 else if(t<5.5){ float k=max(1.-r,0.); c=vC.rgb*(k*k*1.2+pow(k,6.)*3.)*a*smoothstep(0.,.45,vZ); o=vec4(c,0.); return; }                                              // destello
 else if(t<6.5){ float e=length(v*vec2(1.9,1.)+vec2(.35*v.y*v.y,0.)); if(e>.95) discard; c=lin(vC.rgb)*vL*1.2; }                              // hoja o pluma
 else if(t<7.5){ float n=vn(vec2(v.x*2.4,v.y*1.8-uT*7.)+vC.b*30.); float f=smoothstep(1.,.15,length(v*vec2(1.25+.7*max(v.y,0.),.95))+n*.55-.2); vec3 k=mix(vec3(1.,.22,.03),vec3(1.,.78,.30),f*f); k=mix(k,vC.rgb,step(.5,vC.g-vC.r)); c=k*f*f*4.5*a; o=vec4(c,f*a*.12); return; }     // llama
 else if(t<8.5){ float k=smoothstep(1.,.93,r)*(1.-smoothstep(.78,.45,r)*.72); vec3 n=vec3(v,sqrt(max(1.-r*r,0.))); c=vC.rgb*(vL*.8+.3)+pow(max(n.x*.5+n.y*.6+n.z*.3,0.),18.)*2.; a*=k; } // burbuja
 else { float ed=1.-vC.a; vec3 l=lamina(v,ed,vG); a=min(l.x*(.20+.46*l.y+.40*l.z),1.)*smoothstep(1.,.45,ed)*smoothstep(2.5,5.2,vD); c=vL*(vec3(.50,.62,.70)+vec3(.85)*l.y+vec3(1.5,1.55,1.6)*l.z); }                             // lámina: casi transparente por dentro, con hilos brillantes y borde de espuma
 a*=smoothstep(.0,.22,vZ+.06)*smoothstep(.45,1.5,vD); float f=1.-exp(-vD*uNieb); c=mix(c,mix(uHor,uCenit,.18),f); if(a<.004) discard; o=vec4(c*a,a);
#endif
}`;
var VS_LLU = COMUN + VOLUMEN + `layout(location=0) in vec2 aQ; layout(location=1) in vec4 aR; uniform mat4 uVP; uniform vec3 uViento,uVCam; uniform float uLluvia,uCae; out vec2 v; out vec3 vL; out float vA;
void main(){ vec3 B=vec3(26.,26.,15.); vec3 g=vec3(uViento.xy*3.4,-1.)*(11.+4.*aR.w); vec3 p=aR.xyz*B+vec3(uViento.xy*3.4*uCae,-uCae)*(11.+4.*aR.w); p=mod(p-uCam+B*.5,B)-B*.5+uCam; vec3 rel=(g-uVCam)*.026; vec3 d=p-uCam; float dist=length(d); vec3 l=normalize(cross(rel,d)+1e-5); vec3 w=p+rel*aQ.y*.5+l*aQ.x*(.0042+dist*.0011); v=aQ; vec3 q=volUV(p,max(p.z-uCam.z+2.2,.4)); vec3 k=textureLod(tLuz,q,0.).rgb; vL=(uHor*.55+uCenit*.35)+k*k*1.6*uNoche*2.6+uNoct*uRelamp*.8; vA=step(aR.w*.999,uLluvia)*smoothstep(.5,2.5,dist)*smoothstep(13.,8.,dist)*.34*min(1.,.03/length(rel)*8.); gl_Position=vA>.001?uVP*vec4(w,1.):vec4(2.,2.,2.,1.); }`;
var FS_LLU = `in vec2 v; in vec3 vL; in float vA; out vec4 o; void main(){ float a=vA*(1.-v.x*v.x)*(1.-v.y*v.y); o=vec4(vL*a,a*.35); }`;
var VS_MINI = `layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC; layout(location=3) in vec4 iP; layout(location=4) in vec4 iQ; layout(location=5) in vec4 iC; uniform mat4 uVP; uniform float uT,uAnimo,uLluvia; out vec3 vP,vN; out vec4 vC; out float vZ0;
vec3 gira(vec3 v,vec4 q){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
void main(){ vec3 p=aP,n=aN; vec4 c=aC; vZ0=iC.a;
#ifdef GENTE
 // iQ: rumbo, fase, color de ropa, paraguas. aC.a dice qué parte es: .1 cuerpo, .3 brazo izq., .5 brazo dcho., .7 cabeza, .9 paraguas
 float f=iQ.y*6.283,b=max(0.,sin(uT*(6.+3.*iQ.z)+f)); float an=uAnimo*(.55+.45*iQ.z); float par=aC.a; float llu=step(.30,uLluvia)*step(.42,iQ.w); if(par>.8){ float s=llu; p=vec3(p.xy*s,mix(1.2,p.z,s)); } if(par>.2&&par<.6){ float s=par<.4?-1.:1.; float al=mix(.25+.2*sin(uT*2.+f),2.75+.4*sin(uT*11.+f*3.+s),clamp(an*1.3-.15,0.,1.)); if(s>0.&&llu>.5) al=2.6; vec3 h=vec3(s*.19,0.,1.32); vec3 q=p-h; float ca=cos(al*s),sa=sin(al*s); p=h+vec3(q.x*ca-q.z*sa,q.y,q.x*sa+q.z*ca); n=vec3(n.x*ca-n.z*sa,n.y,n.x*sa+n.z*ca); } p.z+=b*an*.30; float ln=sin(uT*2.3+f)*.05*(1.+an); p.x+=ln*p.z; float r=iQ.x,cc=cos(r),ss=sin(r); p=vec3(p.x*cc-p.y*ss,p.x*ss+p.y*cc,p.z); n=vec3(n.x*cc-n.y*ss,n.x*ss+n.y*cc,n.z); if(par<.2&&aC.r>.9) { float rj=step(.5,fract(p.z*7.)); c.rgb=iC.rgb; if(iQ.z>.70) c.rgb=mix(vec3(.82,.05,.07),vec3(.93),step(.5,fract(atan(aP.y,aP.x)*1.6))); } if(par>.8) c.rgb=iC.brg; vP=p*iP.w+iP.xyz; vN=n;
#elif defined(AVE)
 // iC.r: fase del aleteo; iC.g: alas abiertas 0..1; aC.a: envergadura con signo
 float w=(aC.a-.5)*2.; float ab=iC.g; float fl=sin(iC.r)*.75*ab; float x=abs(w); if(x>.02){ float s=sign(w); float q=x*(.25+.75*ab); p.x=s*(.06+q*.62)*mix(.35,1.,ab)+0.; float a1=fl*q; p.z+=sin(a1)*q*.62+(x>.5?sin(fl*1.1-.5*ab)*(x-.5)*.45:0.)+(1.-ab)*x*.02; p.y-=(1.-ab)*x*.34+ab*max(x-.5,0.)*.30; } vP=gira(p,iQ)*iP.w+iP.xyz; vN=gira(n,iQ); c.a=0.;
#else
 vP=gira(p,iQ)*iP.w+iP.xyz; vN=gira(n,iQ); c.rgb*=iC.rgb;
#endif
 vC=c; gl_Position=uVP*vec4(vP,1.); }`;
var FS_MINI = COMUN + VOLUMEN + SOMBRA + ESPEC + `uniform vec4 uPlano; uniform float uMet; in vec3 vP,vN; in vec4 vC; in float vZ0; out vec4 o; void main(){
#ifdef REFLEJO
 if(dot(vP,uPlano.xyz)+uPlano.w<-.04) discard;
#endif
 vec3 D=vP-uCam; float dist=length(D); vec3 V=-D/dist,n=normalize(vN); if(dot(n,V)<0.) n=-n; vec3 al=lin(vC.rgb); float vis; vec3 E=luzAmb(vP,n,max(vP.z-vZ0,0.),vis); float s=sombra(vP,n,gl_FragCoord.xy); vec3 c=al*(1.-uMet)*(E+uSolC*max(dot(n,uSol)*.85+.15,0.)*s);
#if !defined(GENTE)
 vec3 R=reflect(-V,n); float fr=pow(clamp(1.-dot(n,V),0.,1.),4.); vec3 f0=mix(vec3(.05),al,uMet); c+=(f0+(1.-f0)*fr*.6)*cieloEsp(R,.25)*mix(vis,1.,.4); c+=uSolC*s*brillo(n,V,uSol,.25,f0); 
 float em=vC.a; c+=al*em*(1.6+2.*uVent); c+=fr*al*.35;
#else
 c+=pow(clamp(1.-dot(n,V),0.,1.),3.)*cieloAmb(vec3(0,0,1))*.18;
#endif
 c=niebla(c,vP,dist); o=vec4(min(c,vec3(60.)),dist); }`;
var VS_EST = `layout(location=0) in vec2 aQ; layout(location=1) in vec4 aR; uniform mat4 uVP; uniform vec3 uCam,uCen; uniform float uT; out float vA;
void main(){ float t=uT*.33; vec3 r=aR.xyz*2.-1.; float s1=sin(t*1.7+r.x*2.6),s2=cos(t*1.3+r.y*3.1),s3=sin(t*2.1+r.z*2.2+r.x*1.7); vec3 p=vec3(r.x*(34.+16.*s2)+18.*sin(t+r.y*1.5),r.y*(24.+13.*s3)+14.*cos(t*.8+r.z*2.),r.z*(7.+5.*s1)+8.*sin(t*1.1+r.x*2.2)+5.*s2*r.y); p.xy=mat2(cos(t*.5),sin(t*.5),-sin(t*.5),cos(t*.5))*p.xy; p+=uCen+vec3(60.*sin(t*.31),40.*cos(t*.23),6.*sin(t*.5)); vec3 d=normalize(p-uCam),l=normalize(cross(d,vec3(0,0,1))); float al=sin(uT*15.+aR.w*40.); float z=.42; vec3 w=p+l*aQ.x*z+vec3(0,0,1)*(aQ.y*.10+abs(aQ.x)*al*.24); vA=length(p-uCam); gl_Position=uVP*vec4(w,1.); }`;
var FS_EST = COMUN + `in float vA; out vec4 o; void main(){ vec3 c=mix(vec3(.02,.02,.025),mix(uHor,uCenit,.18),1.-exp(-vA*uNieb*.8)); o=vec4(c,vA); }`;

// ../web/js/render.js
init_base();
init_atrezo();

// ../web/js/pista.js
init_base();
var CH = { w: 48, h: 2048, u0: -14, du: 28 };
var Pista = class {
  constructor(P) {
    Object.assign(this, P);
    const N = this.N;
    this.ds = this.L / N;
    this.nx = new Float32Array(N);
    this.ny = new Float32Array(N);
    this.ml = new Float32Array(N);
    this.mr = new Float32Array(N);
    this.pend = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      this.nx[i] = this.ty[i];
      this.ny[i] = -this.tx[i];
      this.ml[i] = this.wl[i] + this.al[i];
      this.mr[i] = this.wr[i] + this.ar[i];
      this.pend[i] = (this.z[(i + 1) % N] - this.z[mod(i - 1, N)]) / (2 * this.ds);
    }
    this.rampas = [[1100, 1112, -7.4, 7.4, 2.5], [1391, 1399, -6.2, 6.2, 1.25], [206, 214, 3.6, 8.3, 1.15], [1716, 1724, -14.6, -9.4, 1.3]];
    this.turbos = [[118, -3.2], [636, 0], [1062, 3], [1300, 4.2], [1500, 4.6], [1712, -12], [1968, -3], [2330, 4.4]].map(([s, u]) => ({ s, u, w: 1.7, l: 5 }));
    this.cajas = [];
    for (const [s, us] of [[262, [-6, -3, 0, 3, 6]], [806, [-5.4, -1.8, 1.8, 5.4]], [1478, [-6, -3, 0, 3, 6]], [2092, [-4.4, -1.5, 1.5, 4.4]]]) for (const u of us) this.cajas.push({ s, u, t: 0, fase: hash(s, u * 10) });
    this.monedas = [];
    const m = (s, u, alto = 0) => this.monedas.push({ s: mod(s, this.L), u, alto, t: 0, n: this.monedas.length });
    for (let i = 0; i < 6; i++) m(150 + i * 5, 6.6);
    for (let i = 0; i < 5; i++) m(217 + i * 5, 6, 2.6 - (i - 1.4) ** 2 * 0.35);
    for (let i = 0; i < 6; i++) m(505 + i * 6, -4 - i * 0.35);
    for (let i = 0; i < 6; i++) m(690 + i * 6, Math.sin(i * 0.9) * 4);
    for (let i = 0; i < 7; i++) m(960 + i * 6, -6 + i * 2);
    for (let i = 0; i < 7; i++) m(1120 + i * 6.2, 0, 3.4 - (i - 2.2) ** 2 * 0.22);
    for (let i = 0; i < 6; i++) m(1318 + i * 5, -4.6);
    for (let i = 0; i < 6; i++) m(1560 + i * 6, 5.6);
    for (let i = 0; i < 6; i++) m(1690 + i * 5, -12);
    for (let i = 0; i < 6; i++) m(1880 + i * 6, i % 2 ? 2.4 : -2.4);
    for (let i = 0; i < 6; i++) m(2150 + i * 6, 3 - i);
    for (let i = 0; i < 6; i++) m(2398 + i * 5, -5.8);
    this.curvas = [];
    {
      let c = null;
      for (let i = 0; i < N; i++) {
        const k = this.k[i], R6 = 1 / max(abs(k), 1e-5);
        if (R6 < 34) {
          if (!c) c = { a: i * this.ds, d: k > 0 ? -1 : 1 };
          c.b = i * this.ds;
        } else if (c && i * this.ds - c.b > 10) {
          this.curvas.push(c);
          c = null;
        }
      }
      if (c) this.curvas.push(c);
    }
    this.paneles = [];
    for (const c of this.curvas) for (let s = c.a - 3; s <= c.b + 5; s += 5.4) {
      const i = this.idx(s), u = c.d > 0 ? -this.ml[i] + 0.3 : this.mr[i] - 0.3, q2 = this.desde(s, u, {}), e = this.desde(s - 15, 0, {});
      this.paneles.push({ x: q2.x, y: q2.y, z: q2.z + 1.95, h: Math.atan2(e.ty, e.tx), d: c.d, n: this.paneles.length });
    }
    this.charcos();
  }
  // Charcos: la misma tabla la leen la física y el sombreador del suelo
  charcos() {
    const { w, h, u0, du } = CH, A = this.cuenca = new Float32Array(w * h), per = (x, y, nx, ny, sd) => {
      const X = x * nx, Y = y * ny, i = floor(X), j = floor(Y), f = X - i, g3 = Y - j, a2 = f * f * (3 - 2 * f), b = g3 * g3 * (3 - 2 * g3), H2 = (p, q2) => hash(p * 7919 + sd, mod(q2, ny));
      return mez(mez(H2(i, j), H2(i + 1, j), a2), mez(H2(i, j + 1), H2(i + 1, j + 1), a2), b);
    };
    for (let j = 0; j < h; j++) {
      const s = (j + 0.5) / h * this.L, i = floor(s / this.ds) % this.N, t = this.tr[i], pen = sat(1 - abs(this.pend[i]) * 9), wl = this.wl[i], wr = this.wr[i], pe = this.per[i];
      for (let q2 = 0; q2 < w; q2++) {
        const u = u0 + (q2 + 0.5) / w * du, x = (q2 + 0.5) / w, y = (j + 0.5) / h;
        let b = per(x, y, 5, 230, 3) * 0.55 + per(x, y, 10, 520, 9) * 0.3 + per(x, y, 3, 90, 17) * 0.25;
        const borde = max(exp(-(((u + wl - 0.8) / 1.5) ** 2)), exp(-(((u - wr + 0.8) / 1.5) ** 2)));
        b += borde * 0.16 - u * pe * 0.25;
        b = b * (0.35 + 0.65 * pen) + (t === 5 || t === 6 ? 0.05 : 0) + (t === 0 ? 0.03 : 0);
        if (t === 3) b -= 0.06;
        A[j * w + q2] = b;
      }
    }
    const pon2 = (s, u, rs, ru, k) => {
      const jc = s / this.L * h, qc = (u - u0) / du * w, rj = rs / this.L * h, rq = ru / du * w;
      for (let j = floor(jc - rj * 1.6); j <= jc + rj * 1.6; j++) for (let q2 = max(0, floor(qc - rq * 1.6)); q2 <= min(w - 1, qc + rq * 1.6); q2++) {
        const d = ((j - jc) / rj) ** 2 + ((q2 - qc) / rq) ** 2, o3 = mod(j, h) * w + q2;
        A[o3] = max(A[o3], k * exp(-d * 1.1) + A[o3] * 0.25);
      }
    };
    for (const [s, u, rs, ru, k] of [[36, 3, 16, 3.4, 1.05], [92, -4, 20, 3, 1], [176, 1, 14, 4, 1.02], [330, -2, 18, 3.5, 1], [420, 2, 16, 3, 1.02], [540, -4.5, 13, 2.6, 1], [1330, -4, 12, 2.6, 1], [1450, 2, 18, 4, 1.05], [1580, -3, 20, 3.4, 1.04], [1700, 1, 22, 5, 1.06], [1905, -2, 16, 2.6, 1.03], [2036, -4, 11, 2.6, 1], [2120, 2, 15, 2.6, 1], [2300, 0, 18, 4, 1.02], [2424, -5.6, 9, 2.4, 1]]) pon2(s, u, rs, ru, k);
    const o2 = Float32Array.from(A).sort();
    this.umbral = (f) => o2[lim(floor((1 - f) * (o2.length - 1)), 0, o2.length - 1)];
    let lo = o2[floor(o2.length * 0.02)], hi = o2[o2.length - 1];
    this.chLo = lo;
    this.chHi = hi;
    this.chByte = new Uint8Array(w * h);
    for (let i = 0; i < A.length; i++) this.chByte[i] = sat((A[i] - lo) / (hi - lo)) * 255;
    this.nivel = 0.5;
  }
  ponAgua(f) {
    this.nivel = this.umbral(lim(f, 0, 0.6));
    this.fr = f;
  }
  // f: fracción de la calzada con agua
  charco(s, u) {
    const { w, h, u0, du } = CH, x = (u - u0) / du * w - 0.5, y = mod(s, this.L) / this.L * h - 0.5;
    if (x < 0 || x > w - 1) return 0;
    const i = min(floor(x), w - 2), j = floor(y), f = x - i, g3 = y - j, a2 = mod(j, h) * w + i, b = mod(j + 1, h) * w + i, A = this.cuenca, v = mez(mez(A[a2], A[a2 + 1], f), mez(A[b], A[b + 1], f), g3);
    return sat((v - this.nivel) / 0.11);
  }
  idx(s) {
    return floor(mod(s, this.L) / this.ds) % this.N;
  }
  lee(k, s) {
    const q2 = mod(s, this.L) / this.ds, i = floor(q2) % this.N, f = q2 - floor(q2), a2 = this[k];
    return a2[i] * (1 - f) + a2[(i + 1) % this.N] * f;
  }
  // muestra más próxima buscando alrededor de la anterior
  ubica(x, y, i, o2) {
    const N = this.N;
    let b = 1e18, k = i;
    for (let q2 = -14; q2 <= 14; q2++) {
      const j2 = mod(i + q2, N), dx2 = x - this.x[j2], dy2 = y - this.y[j2], d = dx2 * dx2 + dy2 * dy2;
      if (d < b) {
        b = d;
        k = j2;
      }
    }
    const dx = x - this.x[k], dy = y - this.y[k];
    let a2 = dx * this.tx[k] + dy * this.ty[k];
    o2.i = k;
    const j = a2 >= 0 ? k : mod(k - 1, N), n = (j + 1) % N, ex = this.x[n] - this.x[j], ey = this.y[n] - this.y[j], t = sat(((x - this.x[j]) * ex + (y - this.y[j]) * ey) / (ex * ex + ey * ey));
    o2.f = t;
    o2.j = j;
    const nx = mez(this.nx[j], this.nx[n], t), ny = mez(this.ny[j], this.ny[n], t), l = Math.hypot(nx, ny);
    o2.nx = nx / l;
    o2.ny = ny / l;
    o2.u = (x - mez(this.x[j], this.x[n], t)) * o2.nx + (y - mez(this.y[j], this.y[n], t)) * o2.ny;
    o2.s = (j + t) * this.ds;
    return o2;
  }
  desde(s, u, o2 = {}) {
    const q2 = mod(s, this.L) / this.ds, j = floor(q2) % this.N, n = (j + 1) % this.N, t = q2 - floor(q2), nx = mez(this.nx[j], this.nx[n], t), ny = mez(this.ny[j], this.ny[n], t), l = Math.hypot(nx, ny);
    o2.nx = nx / l;
    o2.ny = ny / l;
    o2.x = mez(this.x[j], this.x[n], t) + o2.nx * u;
    o2.y = mez(this.y[j], this.y[n], t) + o2.ny * u;
    o2.z = this.alto(s, u);
    o2.tx = -o2.ny;
    o2.ty = o2.nx;
    o2.i = j;
    return o2;
  }
  rampa(s, u) {
    s = mod(s, this.L);
    for (const [a2, b, c, d, h] of this.rampas) if (s >= a2 && s < b && u >= c && u <= d) {
      const t = (s - a2) / (b - a2);
      return h * t * (0.55 + 0.45 * t);
    }
    return 0;
  }
  alto(s, u) {
    const q2 = mod(s, this.L) / this.ds, i = floor(q2) % this.N, n = (i + 1) % this.N, f = q2 - floor(q2), z = mez(this.z[i], this.z[n], f), p = mez(this.per[i], this.per[n], f), l = mez(this.ml[i], this.ml[n], f), r = mez(this.mr[i], this.mr[n], f);
    return z + p * lim(u, -l, r) + this.bordillo(i, u) + this.rampa(s, u);
  }
  bordillo(i, u) {
    const t = this.tr[i];
    if (t === 3 || t === 2 && this.izq[i] === 3) return 0;
    const a2 = this.wl[i], b = this.wr[i];
    return u < 0 ? paso(a2 - 0.1, a2 + 0.25, -u) * (this.al[i] > 0.9 ? 0.11 : 0) : paso(b - 0.1, b + 0.25, u) * (this.ar[i] > 0.9 ? 0.11 : 0);
  }
  // qué piso: 0 calzada, 1 acera, 2 hierba; y su agarre
  piso(s, u) {
    const i = this.idx(s), f = u < 0 ? -u - this.wl[i] : u - this.wr[i];
    if (f < 0) return 0;
    const l = u < 0 ? this.izq[i] : this.der[i];
    return l === 3 ? f > 0.4 ? 2 : 0 : 1;
  }
};

// ../web/js/render.js
var ACIMUT = (90 - 67.6) * PI / 180;
var ALTURA = 11 * PI / 180;
var SOL = [cos(ACIMUT) * cos(ALTURA), sin(ACIMUT) * cos(ALTURA), sin(ALTURA)];
var NIVELES = [
  { n: "Baja", ms: 0, ref: 0, som: 2048, dpr: 1, esc: 0.8, bloom: 4, ray: 0, mb: 0 },
  { n: "Media", ms: 2, ref: 0.34, som: 2048, dpr: 1.4, esc: 1, bloom: 5, ray: 1, mb: 1 },
  { n: "Alta", ms: 4, ref: 0.45, som: 4096, dpr: 1.8, esc: 1, bloom: 5, ray: 1, mb: 1 },
  { n: "Máxima", ms: 4, ref: 0.6, som: 4096, dpr: 2.4, esc: 1, bloom: 6, ray: 1, mb: 1 }
];
var Pintor = class {
  constructor(cv) {
    this.cv = cv;
    this.q = 2;
    this.escala = 1;
    this.T = {};
    this.VP = mat4();
    this.V = mat4();
    this.PR = mat4();
    this.IVP = mat4();
    this.PVP = mat4();
    this.VPr = mat4();
    this.SM = mat4();
    this.SMd = mat4();
    this.capas = [];
    this.w = this.h = 0;
    this.cam = [0, 0, 0];
    this.faros = new Float32Array(16);
    this.farosD = new Float32Array(16);
    this.kar = new Float32Array(32);
    this.stats = {};
  }
  prepara() {
    const P = (n, v, f, d) => new Prog(n, v, f, d), g3 = this.P = {
      op: P("mundo", VS_MUNDO, FS_MUNDO),
      co: P("recorte", VS_MUNDO, FS_MUNDO, "CORTE"),
      opR: P("mundoR", VS_MUNDO, FS_MUNDO, "REFLEJO BARATO"),
      coR: P("recorteR", VS_MUNDO, FS_MUNDO, "REFLEJO BARATO CORTE"),
      pi: P("pista", VS_PISTA, FS_PISTA),
      te: P("terreno", VS_TERR, FS_TERR),
      teR: P("terrenoR", VS_TERR, FS_TERR, "REFLEJO BARATO"),
      le: P("lejos", VS_TERR, FS_LEJOS),
      ma: P("mar", VS_MAR, FS_MAR),
      maR: P("marR", VS_MAR, FS_MAR, "REFLEJO BARATO"),
      ci: P("cielo", VS_CIELO, FS_CIELO),
      ha: P("halo", VS_HALO, FS_HALO),
      pr: P("prof", VS_PROF, FS_PROF),
      prC: P("profC", VS_PROF, FS_PROF, "CORTE"),
      ba: P("baja", VS_PANT, FS_BAJA),
      su: P("sube", VS_PANT, FS_SUBE),
      ra: P("rayos", VS_PANT, FS_RAYOS),
      fi: P("final", VS_PANT, FS_FINAL)
    };
    return g3;
  }
  mundo(M, J2, Pi) {
    this.M = M;
    this.J = J2;
    this.Pi = Pi;
    this.zona = new Float32Array(J2.meta.zona);
    this.mar = J2.meta.mar;
    this.verA = new Uint8Array(M.NC + 1);
    this.lista = [];
    {
      const n = 72, v = new Float32Array((n + 1) ** 2 * 2), I = new Uint16Array(n * n * 6);
      let o2 = 0;
      for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
        v[o2++] = i / n * 2 - 1;
        v[o2++] = j / n * 2 - 1;
      }
      o2 = 0;
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
        const k = j * (n + 1) + i;
        I.set([k, k + 1, k + n + 2, k, k + n + 2, k + n + 1], o2);
        o2 += 6;
      }
      this.marM = { vao: malla([[bufer(v), 8, [[0, 2, gl.FLOAT, 0, 0]]]], bufer(I, gl.ELEMENT_ARRAY_BUFFER)), n: I.length };
    }
    {
      const n = FAROLAS.length / 5, d = new Float32Array(FAROLAS), q2 = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
      this.halo = { vao: malla([[bufer(q2), 8, [[0, 2, gl.FLOAT, 0, 0]]], [bufer(d), 20, [[1, 4, gl.FLOAT, 0, 0, 1], [2, 1, gl.FLOAT, 0, 16, 1]]]]), n };
    }
    this.T.cha = textura({ w: CH.w, h: CH.h, fmt: "r8", datos: Pi.chByte, repS: false, rep: true });
    this.ucha = [CH.u0, CH.du, 0, 0];
    this.tur = new Float32Array(24);
    Pi.turbos.forEach((t, i) => this.tur.set([t.s, t.u, t.w], i * 3));
    this.T.hue = this.T.negro = textura({ w: 1, h: 1, fmt: "rgba8", datos: new Uint8Array([0, 0, 0, 255]) });
    this.olas();
    this.fondo();
    this.sombraFija();
  }
  olas() {
    const n = 256, h = new Float32Array(n * n), r = azar(9), W = [];
    for (let k = 0; k < 46; k++) {
      const m = 2 + floor(r() * r() * 26), t = r() * TAU;
      W.push([Math.round(m * cos(t)), Math.round(m * sin(t)), r() * TAU, 1 / m ** 1.15]);
    }
    for (const [a1, b, f, am] of W) {
      const sx = new Float32Array(n), cx = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        sx[i] = sin(i / n * a1 * TAU + f);
        cx[i] = cos(i / n * a1 * TAU + f);
      }
      for (let j = 0; j < n; j++) {
        const s = sin(j / n * b * TAU), c = cos(j / n * b * TAU);
        for (let i = 0; i < n; i++) {
          const v = sx[i] * c + cx[i] * s;
          h[j * n + i] += am * (1 - 1.6 * abs(v) + v * 0.4);
        }
      }
    }
    let lo = 1e9, hi = -1e9;
    for (const v of h) {
      lo = min(lo, v);
      hi = max(hi, v);
    }
    const D = new Uint8Array(n * n * 4);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const g3 = (x, y) => h[mod(y, n) * n + mod(x, n)], dx = (g3(i + 1, j) - g3(i - 1, j)) * 2.6, dy = (g3(i, j + 1) - g3(i, j - 1)) * 2.6, l = hypot(dx, dy, 1), o2 = (j * n + i) * 4;
      D[o2] = (-dx / l * 0.5 + 0.5) * 255;
      D[o2 + 1] = (-dy / l * 0.5 + 0.5) * 255;
      D[o2 + 2] = ((g3(i, j) - lo) / (hi - lo)) ** 1.6 * 255;
      D[o2 + 3] = 255;
    }
    this.T.ola = textura({ w: n, h: n, datos: D, mip: true, rep: true, an: 4 });
  }
  fondo() {
    const Z = this.Z, { nx, ny, z } = Z, m = this.mar, D = new Float32Array(nx * ny), O = new Uint8Array(nx * ny * 4);
    for (let i = 0; i < D.length; i++) D[i] = z[i] > m ? 0 : 1e4;
    const f = (i, j, a2, b, c) => {
      const p = i + a2, q2 = j + b;
      if (p >= 0 && q2 >= 0 && p < nx && q2 < ny) D[j * nx + i] = min(D[j * nx + i], D[q2 * nx + p] + c);
    };
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      f(i, j, -1, 0, 1);
      f(i, j, 0, -1, 1);
      f(i, j, -1, -1, 1.414);
      f(i, j, 1, -1, 1.414);
    }
    for (let j = ny - 1; j >= 0; j--) for (let i = nx - 1; i >= 0; i--) {
      f(i, j, 1, 0, 1);
      f(i, j, 0, 1, 1);
      f(i, j, 1, 1, 1.414);
      f(i, j, -1, 1, 1.414);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, x = Z.x0 + i * Z.res, y = Z.y0 + j * Z.res, p = sat((-285 - x) / 12) * sat((185 - y + (x + 480) * -0.2) / 30);
      O[k * 4] = sat((m - z[k]) / 12) * 255;
      O[k * 4 + 1] = sat(D[k] * Z.res / 60) * 255;
      O[k * 4 + 2] = p * 255;
      O[k * 4 + 3] = 255;
    }
    this.T.fondo = textura({ w: nx, h: ny, datos: O });
  }
  sombraFija() {
    const n = min(NIVELES[this.q].som, EXT.tex), w = n, h = n / 2, [x0, y0, x1, y1] = this.zona, c = [(x0 + x1) / 2, (y0 + y1) / 2, 10], V = mirar(mat4(), [c[0] + SOL[0] * 900, c[1] + SOL[1] * 900, c[2] + SOL[2] * 900], c, [0, 0, 1]);
    let l = 1e9, r = -1e9, b = 1e9, t = -1e9;
    const P = this.Pi;
    for (let i = 0; i < P.N; i += 4) for (const u of [-60, 60]) for (const z of [-6, 34]) {
      const x = P.x[i] + P.nx[i] * u, y = P.y[i] + P.ny[i] * u, zz = P.z[i] + z, a2 = V[0] * x + V[4] * y + V[8] * zz + V[12], e = V[1] * x + V[5] * y + V[9] * zz + V[13];
      l = min(l, a2);
      r = max(r, a2);
      b = min(b, e);
      t = max(t, e);
    }
    mul(this.SM, orto(mat4(), l, r, b, t, 100, 1700), V);
    const L = this.fs ||= lienzo(w, h, { fmt: null, tprof: 24 });
    a(L);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.5, 3);
    gl.disable(gl.CULL_FACE);
    const M = this.M;
    for (const [p, m] of [[this.P.pr, M.op], [this.P.prC, M.co]]) {
      p.usa({ uVP: this.SM, tA: this.T.A });
      gl.bindVertexArray(m.vao);
      gl.drawElements(gl.TRIANGLES, m.tris * 3, gl.UNSIGNED_INT, 0);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    this.T.som = L.prof;
    this.somT = [1 / w, 1 / h];
  }
  // tamaños: se rehacen si cambia la pantalla, la calidad o la escala dinámica
  mide(w, h) {
    const N = NIVELES[this.q], W = max(16, Math.round(w * this.escala * N.esc)), H2 = max(16, Math.round(h * this.escala * N.esc));
    if (this.w === W && this.h === H2 && this.qh === this.q) return;
    this.w = W;
    this.h = H2;
    this.qh = this.q;
    for (const k of ["hdr", "ref", "ray"]) {
      borraLienzo(this[k]);
      this[k] = null;
    }
    (this.blo || []).forEach(borraLienzo);
    this.blo = [];
    const f = EXT.hf ? "f16" : "rgba8";
    this.hdr = lienzo(W, H2, { fmt: f, prof: true, ms: N.ms });
    if (N.ref) this.ref = lienzo(max(8, Math.round(W * N.ref)), max(8, Math.round(H2 * N.ref)), { fmt: f, prof: true, mip: true });
    let a1 = W, b = H2;
    for (let i = 0; i < N.bloom && min(a1, b) > 12; i++) {
      a1 = max(4, a1 >> 1);
      b = max(4, b >> 1);
      this.blo.push(lienzo(a1, b, { fmt: f }));
    }
    if (N.ray) this.ray = lienzo(max(4, W >> 2), max(4, H2 >> 2), { fmt: f });
    if (!this.somd) {
      this.somd = lienzo(1024, 1024, { fmt: null, tprof: 24 });
      this.T.somd = this.somd.prof;
    }
  }
  // celdas a la vista: visibilidad horneada del tramo y luego el cono de la cámara
  visibles(s) {
    const { vis, visB, ng, NC: NC2 } = this.M, { zona, ncx, ncy, cel } = this.J.meta, A = this.verA, L = this.lista;
    A.fill(0);
    L.length = 0;
    const g3 = floor(mod(s, this.Pi.L) / this.Pi.L * ng);
    for (const d of [-1, 0, 1, 2]) {
      const o2 = mod(g3 + d, ng) * visB;
      for (let c = 0; c < NC2; c++) if (vis[o2 + (c >> 3)] & 128 >> (c & 7)) A[c] = 1;
    }
    const m = this.VP, pl = [];
    for (const [i, q2] of [[0, 1], [0, -1]]) pl.push([m[3] + q2 * m[i], m[7] + q2 * m[4 + i], m[11] + q2 * m[8 + i], m[15] + q2 * m[12 + i]]);
    pl.push([m[3] + m[2], m[7] + m[6], m[11] + m[10], m[15] + m[14]]);
    for (let c = 0; c < NC2; c++) {
      if (!A[c]) continue;
      const x = zona[0] + c % ncx * cel, y = zona[1] + floor(c / ncx) * cel;
      let ok = 1;
      for (const p of pl) {
        const X = p[0] > 0 ? x + cel + 6 : x - 6, Y = p[1] > 0 ? y + cel + 6 : y - 6, Zz = p[2] > 0 ? 62 : -8;
        if (p[0] * X + p[1] * Y + p[2] * Zz + p[3] < 0) {
          ok = 0;
          break;
        }
      }
      if (ok) L.push(c);
      else A[c] = 0;
    }
    L.push(NC2);
    this.todo = L;
    return L;
  }
  celdas(m, L) {
    const R6 = m.R, t = m.corto ? gl.UNSIGNED_SHORT : gl.UNSIGNED_INT, b = m.corto ? 2 : 4;
    gl.bindVertexArray(m.vao);
    let i = 0;
    while (i < L.length) {
      let o2 = R6[L[i] * 2], n = R6[L[i] * 2 + 1], j = i + 1;
      while (j < L.length && R6[L[j] * 2] === o2 + n) {
        n += R6[L[j] * 2 + 1];
        j++;
      }
      if (n) {
        gl.drawElements(gl.TRIANGLES, n, t, o2 * b);
        this.stats.dc++;
        this.stats.tri += n / 3;
      }
      i = j;
    }
  }
  camara(c) {
    this.cam = c.ojo;
    mirar(this.V, c.ojo, c.hacia, c.arriba);
    perspectiva(this.PR, c.fov, this.hdr ? this.w / this.h : 1, 0.22, 6e3, c.dy || 0);
    this.PVPant ||= mat4();
    this.PVPant.set(this.VP);
    mul(this.VP, this.PR, this.V);
    inversa(this.IVP, this.VP);
    if (!this.hayAnt) {
      this.PVPant.set(this.VP);
      this.hayAnt = 1;
    }
    this.der = [this.V[0], this.V[4], this.V[8]];
    this.arr = [this.V[1], this.V[5], this.V[9]];
    this.fre = [-this.V[2], -this.V[6], -this.V[10]];
  }
  comunes(E2) {
    const T2 = this.T;
    return this.U = { uVP: this.VP, uIVP: this.IVP, uCam: this.cam, uSol: SOL, uSolC: E2.sol, uCenit: E2.cenit, uHor: E2.hor, uHorS: E2.horS, uReb: E2.reb, uNoct: [0.62, 0.74, 1], uT: E2.t, uNoche: E2.noche, uVent: E2.vent, uMoj: E2.moj, uNieb: E2.nieb, uRelamp: E2.relamp, uMax: 60, uZona: this.zona, uViento: E2.viento, tVol: T2.vol, tLuz: T2.luz, tSom: T2.som, tSomD: T2.somd, uSM: this.SM, uSMd: this.SMd, uSomT: this.somT, uSomD: 1 / 1024 * 1.1, uKar: this.kar, tA: T2.A, tN: T2.N, tCha: T2.cha, uCha: this.ucha, tHue: T2.hue, uL: this.Pi.L, uAgua: E2.aguaT, uTurbo: this.tur, uCurvaMeta: 40, tLuzS: T2.luzS, tCieS: T2.cieS, tRep: T2.rep, uRefl: this.ref ? 1 : 0, uLluvia: E2.lluvia, uFaro: this.faros, uFaroD: this.farosD, uRes: [this.w, this.h], uMar: this.mar, uOleaje: E2.oleaje, tOla: T2.ola, tFondo: T2.fondo, tNA: T2[E2.nA], tNB: T2[E2.nB], uMezN: E2.mezN, uGiroN: E2.giroN, uArco: E2.arco, uDisco: E2.disco, uRayo: E2.rayo || [0, 0, 0, 0], uDer: this.der, uArr: this.arr, uPlano: [0, 0, 1, 1e4], tRef: this.ref ? this.ref.tex : T2.negro };
  }
  escena(ref) {
    const U = this.U, P = this.P, M = this.M, L = this.lista;
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(ref ? gl.FRONT : gl.BACK);
    if (!ref) {
      P.pi.usa(U);
      gl.bindVertexArray(M.cinta.vao);
      const N = this.Pi.N, i = floor(mod(this.s, this.Pi.L) / this.Pi.ds), dib = (a1, b) => gl.drawElements(gl.TRIANGLES, (b - a1) * M.cinta.porS, gl.UNSIGNED_SHORT, a1 * M.cinta.porS * 2), a0 = i - 24, b0 = i + 330;
      if (this.libre) dib(0, N);
      else if (a0 < 0) {
        dib(0, b0);
        dib(N + a0, N);
      } else if (b0 > N) {
        dib(a0, N);
        dib(0, b0 - N);
      } else dib(a0, b0);
    }
    (ref ? P.opR : P.op).usa(U);
    this.celdas(M.op, L);
    (ref ? P.teR : P.te).usa(U);
    this.celdas(M.terr, L);
    for (const c of this.capas) c.opaco && c.opaco(this, ref);
    gl.disable(gl.CULL_FACE);
    (ref ? P.coR : P.co).usa(U);
    this.celdas(M.co, L);
    if (!ref) {
      P.le.usa(U);
      gl.bindVertexArray(M.lejos.vao);
      gl.drawElements(gl.TRIANGLES, M.lejos.n, gl.UNSIGNED_SHORT, 0);
    }
    if (!ref) {
      P.ma.usa(U);
      gl.bindVertexArray(this.marM.vao);
      gl.drawElements(gl.TRIANGLES, this.marM.n, gl.UNSIGNED_SHORT, 0);
    }
    P.ci.usa(U);
    gl.depthMask(false);
    pantalla();
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    P.ha.usa(U);
    gl.bindVertexArray(this.halo.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.halo.n);
    for (const c of this.capas) c.claro && c.claro(this, ref);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  }
  reflejo(E2) {
    const U = this.U, R6 = this.ref;
    if (!R6) return;
    const { p, n } = E2.plano, d = -punto(n, p), m = mat4();
    m[0] = 1 - 2 * n[0] * n[0];
    m[4] = -2 * n[0] * n[1];
    m[8] = -2 * n[0] * n[2];
    m[12] = -2 * n[0] * d;
    m[1] = m[4];
    m[5] = 1 - 2 * n[1] * n[1];
    m[9] = -2 * n[1] * n[2];
    m[13] = -2 * n[1] * d;
    m[2] = m[8];
    m[6] = m[9];
    m[10] = 1 - 2 * n[2] * n[2];
    m[14] = -2 * n[2] * d;
    const V2 = mul(mat4(), this.V, m), VP = mul(mat4(), this.PR, V2), k = punto(n, this.cam) + d, cam = [this.cam[0] - 2 * n[0] * k, this.cam[1] - 2 * n[1] * k, this.cam[2] - 2 * n[2] * k];
    U.uPlano = [...n, d];
    const g3 = { VP: U.uVP, I: U.uIVP, c: U.uCam, d: U.uDer, a: U.uArr };
    U.uVP = VP;
    U.uIVP = inversa(mat4(), VP);
    U.uCam = cam;
    U.uDer = [V2[0], V2[4], V2[8]];
    U.uArr = [V2[1], V2[5], V2[9]];
    U.uRefl = 0;
    U.tRef = this.T.negro;
    const lis = this.lista;
    const { zona, ncx, cel } = this.J.meta;
    this.lista = lis.filter((c) => c === this.M.NC || hypot(zona[0] + (c % ncx + 0.5) * cel - cam[0], zona[1] + (floor(c / ncx) + 0.5) * cel - cam[1]) < 250);
    a(R6);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    this.escena(true);
    gl.bindTexture(gl.TEXTURE_2D, R6.tex.h);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.lista = lis;
    U.uVP = g3.VP;
    U.uIVP = g3.I;
    U.uCam = g3.c;
    U.uDer = g3.d;
    U.uArr = g3.a;
    U.uRefl = 1;
    U.tRef = R6.tex;
  }
  dibuja(E2, s) {
    this.s = s;
    this.stats = { dc: 0, tri: 0 };
    this.visibles(s);
    const U = this.comunes(E2), P = this.P;
    for (const c of this.capas) c.antes && c.antes(this, E2);
    this.reflejo(E2);
    a(this.hdr);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    this.escena(false);
    resuelve(this.hdr);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    this.post(E2);
  }
  post(E2) {
    const P = this.P, B2 = this.blo, C2 = this.hdr.tex;
    let src = C2, w = this.w, h = this.h;
    for (let i = 0; i < B2.length; i++) {
      a(B2[i]);
      P.ba.usa({ tC: src, uPx: [1 / w, 1 / h], uPri: i ? 0 : 1.15 });
      pantalla();
      src = B2[i].tex;
      w = B2[i].w;
      h = B2[i].h;
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = B2.length - 1; i > 0; i--) {
      a(B2[i - 1]);
      P.su.usa({ tC: B2[i].tex, uPx: [1 / B2[i].w, 1 / B2[i].h], uK: 0.92 });
      pantalla();
    }
    gl.disable(gl.BLEND);
    let rk = 0, sp = [0, 0];
    if (this.ray) {
      const v = this.VP, q2 = [SOL[0] * 4e3 + this.cam[0], SOL[1] * 4e3 + this.cam[1], SOL[2] * 4e3 + this.cam[2]], W = v[3] * q2[0] + v[7] * q2[1] + v[11] * q2[2] + v[15];
      if (W > 0) {
        sp = [(v[0] * q2[0] + v[4] * q2[1] + v[8] * q2[2] + v[12]) / W * 0.5 + 0.5, (v[1] * q2[0] + v[5] * q2[1] + v[9] * q2[2] + v[13]) / W * 0.5 + 0.5];
        const f = sat(1.35 - max(abs(sp[0] - 0.5), abs(sp[1] - 0.5)) * 1.3);
        rk = f * E2.rayos;
      }
      if (rk > 0.01) {
        a(this.ray);
        P.ra.usa({ tC: C2, uSolP: sp, uAsp: this.w / this.h });
        pantalla();
      }
    }
    const N = NIVELES[this.q];
    a(null);
    P.fi.usa({ tC: C2, tB: B2[0].tex, tR: rk > 0.01 ? this.ray.tex : this.T.negro, uIVP: this.IVP, uPVP: this.PVPant, uCam: this.cam, uTinteS: E2.tinS, uTinteL: E2.tinL, uFlash: E2.flash, uRes: [gl.drawingBufferWidth, gl.drawingBufferHeight], uPxC: [1 / this.w, 1 / this.h], uExp: E2.expo, uBloom: E2.bloom, uRayK: rk, uMB: N.mb && EXT.hf ? E2.mb : 0, uT: E2.t % 1e3, uGotas: E2.gotas, uCA: E2.ca, uVin: E2.vin, uSat: E2.sat, uCont: E2.cont, uAfila: 0.3, uRadial: N.mb ? E2.radial : 0, uCentro: E2.centro || [0.5, 0.5] });
    pantalla();
  }
};

// ../web/js/mundo.js
init_gl();
init_datos();

// ../web/js/ciudad.js
init_gl();
init_datos();
init_base();
var TILE = [4, 2.4, 2.4, 3, 1.6, 3, 3, 6, 3, 2.4, 4, 3, 2, 2.4, 3, 4];
var MODU = { 16: [2.7, 2.75, 0.82, 0.95, 1.88, 2.32], 17: [2.7, 2.75, 0.8, 0.04, 1.9, 2.3], 18: [2.7, 2.75, 0, 0.78, 2.7, 2.46], 19: [2.9, 3.35, 0.92, 0.08, 1.98, 2.6], 20: [3.4, 2.95, 0.95, 0.95, 2.45, 2.35], 21: [3.4, 2.95, 0.24, 0.05, 3.16, 2.42], 22: [3.4, 2.95, 0.03, 0.98, 3.37, 2.33], 23: [3.3, 3.3, 0.22, 0.8, 3.08, 2.42], 24: [3.4, 4, 0.1, 0.38, 3.3, 2.88], 25: [3.1, 3.9, 0.79, 0, 2.31, 2.86], 26: [3.4, 3.6, 0.12, 0, 3.28, 2.75], 27: [1.4, 3.2, 0.3, 0.12, 1.1, 2.9] };
var Obra = class {
  // montón de vértices con las caras repartidas por celdas
  constructor(n, celda, alto) {
    this.max = n;
    this.b = new ArrayBuffer(n * 28);
    this.f = new Float32Array(this.b);
    this.i16 = new Int16Array(this.b);
    this.i8 = new Int8Array(this.b);
    this.u8 = new Uint8Array(this.b);
    this.n = 0;
    this.celda = celda;
    this.alto = alto;
    this.cel = /* @__PURE__ */ new Map();
  }
  v(x, y, z, nx, ny, nz, u, v, cp, sem, fl, r, g3, b, ao = 255, sway = 0) {
    if (this.n >= this.max) {
      const nb = new ArrayBuffer(this.max * 2 * 28);
      new Uint8Array(nb).set(this.u8);
      this.max *= 2;
      this.b = nb;
      this.f = new Float32Array(nb);
      this.i16 = new Int16Array(nb);
      this.i8 = new Int8Array(nb);
      this.u8 = new Uint8Array(nb);
    }
    const i = this.n++, a2 = i * 7, s = i * 28;
    this.f[a2] = x;
    this.f[a2 + 1] = y;
    this.f[a2 + 2] = z;
    this.i8[s + 12] = nx * 127;
    this.i8[s + 13] = ny * 127;
    this.i8[s + 14] = nz * 127;
    this.i8[s + 15] = sway * 127;
    this.i16[a2 * 2 + 8] = lim(u * 1024, -32767, 32767);
    this.i16[a2 * 2 + 9] = lim(v * 1024, -32767, 32767);
    this.u8[s + 20] = cp;
    this.u8[s + 21] = lim((z - this.alto(x, y)) * 4, 0, 255);
    this.u8[s + 22] = sem;
    this.u8[s + 23] = fl;
    this.u8[s + 24] = r;
    this.u8[s + 25] = g3;
    this.u8[s + 26] = b;
    this.u8[s + 27] = ao;
    return i;
  }
  lista(x, y) {
    const c = this.fija ?? this.celda(x, y);
    let l = this.cel.get(c);
    if (!l) this.cel.set(c, l = []);
    return l;
  }
  // cuadrilátero a,b,c,d (antihorario visto de fuera); uv de esquina a esquina
  q(a2, b, c, d, u0, v0, u1, v1, cp, col2, sem = 0, fl = 0, ao = 255, sway = 0) {
    const ex = b[0] - a2[0], ey = b[1] - a2[1], ez = b[2] - a2[2], fx = d[0] - a2[0], fy = d[1] - a2[1], fz = d[2] - a2[2];
    let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx;
    const l = hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    const s4 = Array.isArray(sway) ? sway : [sway, sway, sway, sway], i = this.v(a2[0], a2[1], a2[2], nx, ny, nz, u0, -v0, cp, sem, fl, ...col2, ao, s4[0]);
    this.v(b[0], b[1], b[2], nx, ny, nz, u1, -v0, cp, sem, fl, ...col2, ao, s4[1]);
    this.v(c[0], c[1], c[2], nx, ny, nz, u1, -v1, cp, sem, fl, ...col2, ao, s4[2]);
    this.v(d[0], d[1], d[2], nx, ny, nz, u0, -v1, cp, sem, fl, ...col2, ao, s4[3]);
    this.lista((a2[0] + c[0]) / 2, (a2[1] + c[1]) / 2).push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  t(a2, b, c, ua, ub, uc, cp, col2, sem = 0, fl = 0, ao = 255, sway = [0, 0, 0]) {
    const ex = b[0] - a2[0], ey = b[1] - a2[1], ez = b[2] - a2[2], fx = c[0] - a2[0], fy = c[1] - a2[1], fz = c[2] - a2[2];
    let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx;
    const l = hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    const i = this.v(...a2, nx, ny, nz, ua[0], -ua[1], cp, sem, fl, ...col2, ao, sway[0]);
    this.v(...b, nx, ny, nz, ub[0], -ub[1], cp, sem, fl, ...col2, ao, sway[1]);
    this.v(...c, nx, ny, nz, uc[0], -uc[1], cp, sem, fl, ...col2, ao, sway[2]);
    this.lista(a2[0], a2[1]).push(i, i + 1, i + 2);
  }
  // caja orientada: centro de la base, ejes en planta, medias medidas y alto
  caja(x, y, z, r, hx, hy, h, cp, col2, fl = 0, sem = 0, tapa = true, esc = 0) {
    const c = cos(r), s = sin(r), P = (a2, b, k) => [x + a2 * c - b * s, y + a2 * s + b * c, z + k], T2 = esc || TILE[cp] || 1, q2 = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]];
    for (let i = 0; i < 4; i++) {
      const a2 = q2[i], b = q2[(i + 1) % 4], L = hypot(b[0] - a2[0], b[1] - a2[1]);
      this.q(P(...a2, 0), P(...b, 0), P(...b, h), P(...a2, h), 0, 0, L / T2, h / T2, cp, col2, sem, fl);
    }
    if (tapa) this.q(P(-hx, -hy, h), P(hx, -hy, h), P(hx, hy, h), P(-hx, hy, h), 0, 0, 2 * hx / T2, 2 * hy / T2, cp, col2, sem, fl);
  }
  // torno: perfil [[radio, z], …]
  torno(x, y, z, per, n, cp, col2, fl = 0, ra = 0) {
    const B2 = [];
    for (let j = 0; j < per.length; j++) {
      const [r, h] = per[j], a2 = per[max(0, j - 1)], b = per[min(per.length - 1, j + 1)], dr = b[0] - a2[0], dz = b[1] - a2[1], l = hypot(dr, dz) || 1, nr = dz / l, nz = -dr / l;
      B2.push(this.n);
      for (let i = 0; i <= n; i++) {
        const t = ra + i / n * TAU, c = cos(t), s = sin(t);
        this.v(x + c * r, y + s * r, z + h, c * nr, s * nr, nz, i / n * 2, -h, cp, 0, fl, ...col2);
      }
    }
    const L = this.lista(x, y);
    for (let j = 0; j < per.length - 1; j++) for (let i = 0; i < n; i++) {
      const a2 = B2[j] + i, b = B2[j + 1] + i;
      L.push(a2, a2 + 1, b + 1, a2, b + 1, b);
    }
  }
  // tubo por una lista de puntos
  tubo(P, r, n, cp, col2, fl = 0) {
    let ant = null;
    for (let k = 0; k < P.length; k++) {
      const a2 = P[max(0, k - 1)], b = P[min(P.length - 1, k + 1)], d = [b[0] - a2[0], b[1] - a2[1], b[2] - a2[2]], l = hypot(...d) || 1;
      d[0] /= l;
      d[1] /= l;
      d[2] /= l;
      const up = abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1], s = [d[1] * up[2] - d[2] * up[1], d[2] * up[0] - d[0] * up[2], d[0] * up[1] - d[1] * up[0]], ls = hypot(...s) || 1;
      s[0] /= ls;
      s[1] /= ls;
      s[2] /= ls;
      const w = [s[1] * d[2] - s[2] * d[1], s[2] * d[0] - s[0] * d[2], s[0] * d[1] - s[1] * d[0]], i0 = this.n;
      for (let i = 0; i <= n; i++) {
        const t = i / n * TAU, c = cos(t), e = sin(t), nx = s[0] * c + w[0] * e, ny = s[1] * c + w[1] * e, nz = s[2] * c + w[2] * e;
        this.v(P[k][0] + nx * r, P[k][1] + ny * r, P[k][2] + nz * r, nx, ny, nz, i / n * 0.3, k * 0.5, cp, 0, fl, ...col2);
      }
      if (ant !== null) {
        const L = this.lista(P[k][0], P[k][1]);
        for (let i = 0; i < n; i++) {
          const p = ant + i, q2 = i0 + i;
          L.push(p, q2, q2 + 1, p, q2 + 1, p + 1);
        }
      }
      ant = i0;
    }
  }
  sube(ncel) {
    let tot = 0;
    for (const l of this.cel.values()) tot += l.length;
    const I = new Uint32Array(tot), R6 = new Uint32Array((ncel + 1) * 2);
    let o2 = 0;
    for (let c = 0; c <= ncel; c++) {
      const l = this.cel.get(c);
      R6[c * 2] = o2;
      if (l) {
        I.set(l, o2);
        o2 += l.length;
      }
      R6[c * 2 + 1] = o2 - R6[c * 2];
    }
    const vb = bufer(new Uint8Array(this.b, 0, this.n * 28)), ib = bufer(I, gl.ELEMENT_ARRAY_BUFFER), M = { vao: malla([[vb, 28, [[0, 3, gl.FLOAT, 0, 0], [1, 4, gl.BYTE, 1, 12], [2, 2, gl.SHORT, 0, 16], [3, 4, gl.UNSIGNED_BYTE, 0, 20, 0, 1], [4, 4, gl.UNSIGNED_BYTE, 1, 24]]]], ib), R: R6, tris: tot / 3, verts: this.n, ncel };
    this.b = this.f = this.i16 = this.i8 = this.u8 = null;
    this.cel.clear();
    return M;
  }
};
var BL = [255, 255, 255];
var col = (h, k = 1) => [1, 3, 5].map((i) => min(255, parseInt(h.slice(i, i + 2), 16) * k));
async function levanta(J2, P, Z, avisa = () => {
}) {
  const { zona, cel, ncx, ncy, mar } = J2.meta, NC2 = ncx * ncy, celda = (x, y) => {
    const i = floor((x - zona[0]) / cel), j = floor((y - zona[1]) / cel);
    return i < 0 || j < 0 || i >= ncx || j >= ncy ? NC2 : j * ncx + i;
  };
  const suelo = (x, y) => {
    let fx = (x - Z.x0) / Z.res, fy = (y - Z.y0) / Z.res;
    if (fx < 0 || fy < 0 || fx >= Z.nx - 1 || fy >= Z.ny - 1) return -2;
    const i = floor(fx), j = floor(fy);
    fx -= i;
    fy -= j;
    const o2 = j * Z.nx + i, z = Z.z;
    return (z[o2] * (1 - fx) + z[o2 + 1] * fx) * (1 - fy) + (z[o2 + Z.nx] * (1 - fx) + z[o2 + Z.nx + 1] * fx) * fy;
  };
  const O = new Obra(62e4, celda, suelo), C2 = new Obra(9e4, celda, suelo), R6 = azar(77), LUC = [];
  const nf = J2.nf, FI = await infla(J2.fi), FB = await infla(J2.fb), fi = (k, i) => FI[k * nf + i] / 25, fb = (k, i) => FB[k * nf + i], TOLDO = ["#c43d3d", "#1f6f5c", "#e0a526", "#21527e", "#7a2f56", "#d8d2c2"];
  for (let i = 0; i < nf; i++) {
    const x0 = fi(0, i), y0 = fi(1, i), x1 = fi(2, i), y1 = fi(3, i), z0 = fi(4, i), zt = fi(5, i), hid = fi(6, i), g0 = fi(7, i), g1 = fi(8, i), gf = fb(0, i) / 10, pis = fb(1, i), nb = fb(2, i), e = fb(3, i), T2 = [fb(4, i), fb(5, i), fb(6, i)], se = fb(7, i), fl = fb(8, i), sE = fb(9, i), det = fl & 1, com = fl & 2, incl = fl & 4, alm = fl & 8;
    const L = hypot(x1 - x0, y1 - y0), dx = (x1 - x0) / L, dy = (y1 - y0) / L, nx = dy, ny = -dx, zr = (g0 + g1) / 2, W = (a2, z, s = 0) => [x0 + dx * a2 + nx * s, y0 + dy * a2 + ny * s, z], Hh = (k) => hash(sE * 131 + i, k), He = (k) => hash(sE, k + 900), oc = (z) => z < hid - 0.2;
    const muro = (a2, b, za, zb, cp, c = T2, s = 0) => {
      za = max(za, hid);
      if (zb - za < 0.05 || b - a2 < 0.03) return;
      const t = TILE[cp] || 1;
      O.q(W(a2, za, s), W(b, za, s), W(b, zb, s), W(a2, zb, s), a2 / t, za / t, b / t, zb / t, cp, c, sE);
    }, base = e === 3 ? 11 : e === 2 && He(1) < 0.45 ? 12 : 10, cb = base === 12 ? [255, 244, 236] : T2;
    const banda = (a2, b, z, h, s, c, cp = 15) => {
      if (oc(z)) return;
      O.q(W(a2, z, s), W(b, z, s), W(b, z + h, s), W(a2, z + h, s), 0, 0, (b - a2) / 4, h / 4, cp, c);
      O.q(W(a2, z + h, s), W(b, z + h, s), W(b, z + h), W(a2, z + h), 0, 0, (b - a2) / 4, 0.1, cp, c);
      if (det) O.q(W(a2, z), W(b, z), W(b, z, s), W(a2, z, s), 0, 0, (b - a2) / 4, 0.1, cp, c, 0, 0, 130);
    };
    if (!nb) {
      muro(0, L, z0, zt, base, cb);
      if (!incl && zt > hid) muro(0, L, zt, zt + 0.7, 15, [205, 200, 190]);
      continue;
    }
    const mg = min(0.25, L * 0.04), bw = (L - mg * 2) / nb, ph = pis ? (zt - zr - gf) / pis : 0;
    muro(0, L, z0, zr, base === 12 ? 11 : base, cb.map((v) => v * 0.8));
    if (mg > 0.02) {
      muro(0, mg, zr, zt, base, cb);
      muro(L - mg, L, zr, zt, base, cb);
    }
    const gal = e === 0 ? He(2) < 0.3 : e === 1 ? He(2) < 0.28 : false, capaP = (b, p) => {
      const h = Hh(b * 17 + p * 5);
      if (e === 0) return gal && p > 0 ? 18 : (b + p) % 2 && He(3) < 0.6 || h < 0.18 ? 17 : 16;
      if (e === 1) return gal && (b === 0 || b === nb - 1 || nb < 3) ? 18 : p === pis - 1 && He(4) < 0.4 ? 16 : 19;
      if (e === 2) {
        const v = floor(He(5) * 3), c = (b + (v === 1 ? 1 : 0)) % (v === 2 ? 3 : 2);
        return c === 0 ? 21 : v === 2 && c === 2 ? 22 : 20;
      }
      if (e === 3) return He(6) < 0.5 ? 19 : 27;
      return 20;
    };
    if (!det) {
      const n0 = max(1, nb), cp = e === 4 ? 26 : com ? 24 : e === 0 ? 25 : 20;
      if (!oc(zr + gf)) O.q(W(mg, zr), W(L - mg, zr), W(L - mg, zr + gf), W(mg, zr + gf), 0, 0, n0, 1, cp, T2, sE, 1);
      for (let p = 0; p < pis; p++) {
        const za = zr + gf + p * ph;
        if (oc(za + ph)) continue;
        const c = capaP(p % 2, p);
        O.q(W(mg, za), W(L - mg, za), W(L - mg, za + ph), W(mg, za + ph), 0, p, n0, p + 1, c, T2, sE, 1);
        if (c === 21 && nb < 20) banda(mg, L - mg, za - 0.1, 1.05, 0.9, He(7) < 0.5 ? [232, 230, 224] : T2);
      }
    } else {
      const hueco = (a2, za, w, h, cp, prof, flg = 1, sem = se, k = 0) => {
        const [mw, mh, ox0, oy0, ox1, oy1] = MODU[cp], u = (v2) => a2 + v2 / mw * w, v = (q3) => za + q3 / mh * h, a0 = u(ox0), a1 = u(ox1), v0 = v(oy0), v1 = v(oy1), q2 = (p0, p1, q0, q1) => {
          if (p1 - p0 > 0.01 && q1 - q0 > 0.01) O.q(W(p0, q0), W(p1, q0), W(p1, q1), W(p0, q1), (p0 - a2) / w, (q0 - za) / h, (p1 - a2) / w, (q1 - za) / h, cp, T2, sem, 0);
        };
        q2(a2, a2 + w, za, v0);
        q2(a2, a2 + w, v1, za + h);
        q2(a2, a0, v0, v1);
        q2(a1, a2 + w, v0, v1);
        const g3 = [205, 198, 184], D = -prof;
        O.q(W(a0, v0), W(a0, v1), W(a0, v1, D), W(a0, v0, D), 0, 0, 0.3, 0.1, 15, g3, 0, 0, 170);
        O.q(W(a1, v1), W(a1, v0), W(a1, v0, D), W(a1, v1, D), 0, 0, 0.3, 0.1, 15, g3, 0, 0, 170);
        O.q(W(a0, v1), W(a1, v1), W(a1, v1, D), W(a0, v1, D), 0, 0, 0.3, 0.1, 15, g3, 0, 0, 120);
        O.q(W(a1, v0), W(a0, v0), W(a0, v0, D), W(a1, v0, D), 0, 0, 0.3, 0.1, 15, g3, 0, 0, 235);
        const uA = cp === 24 ? [0.03, 0.51, 0.49, 0.97][k & 3] : ox0 / mw, uB = cp === 24 ? [0.49, 0.97, 0.03, 0.51][k & 3] : ox1 / mw;
        O.q(W(a0, v0, D), W(a1, v0, D), W(a1, v1, D), W(a0, v1, D), uA, oy0 / mh, uB, oy1 / mh, cp, T2, sem, flg);
      };
      const balcon = (a0, a1, z, vuelo, cc) => {
        banda(a0, a1, z - 0.16, 0.16, vuelo, [200, 194, 182]);
        O.q(W(a1, z - 0.16), W(a1, z), W(a1, z, vuelo), W(a1, z - 0.16, vuelo), 0, 0, 0.1, 0.1, 15, cc);
        O.q(W(a0, z), W(a0, z - 0.16), W(a0, z - 0.16, vuelo), W(a0, z, vuelo), 0, 0, 0.1, 0.1, 15, cc);
        const n = max(1, Math.round(a1 - a0));
        C2.q(W(a0, z, vuelo - 0.04), W(a1, z, vuelo - 0.04), W(a1, z + 0.98, vuelo - 0.04), W(a0, z + 0.98, vuelo - 0.04), 0, 0, n, 1, 28, BL);
        C2.q(W(a0, z), W(a0, z, vuelo - 0.04), W(a0, z + 0.98, vuelo - 0.04), W(a0, z + 0.98), 0, 0, vuelo, 1, 28, BL);
        C2.q(W(a1, z, vuelo - 0.04), W(a1, z), W(a1, z + 0.98), W(a1, z + 0.98, vuelo - 0.04), 0, 0, vuelo, 1, 28, BL);
      };
      const sid = com && se % 6 === 1, por = floor(Hh(3) * nb), hb = min(gf, sid ? 3.5 : com ? 4.1 : 3.9);
      for (let b = 0; b < nb; b++) {
        const a2 = mg + b * bw, cp = e === 4 ? 26 : sid ? 23 : com ? b === por && nb > 2 ? 25 : 24 : b === por ? 25 : e === 3 ? 25 : e === 0 ? Hh(b + 40) < 0.3 ? 26 : 16 : Hh(b + 40) < 0.5 ? 26 : 20;
        const ti = cp === 24 ? col(TOLDO[se % 6]) : T2;
        if (cp === 23) {
          O.q(W(a2, zr), W(a2 + bw, zr), W(a2 + bw, zr + hb), W(a2, zr + hb), 0, 0, 1, 1, 23, T2, se, 3);
        } else {
          const s0 = T2.slice();
          if (cp === 24) {
            T2[0] = ti[0];
            T2[1] = ti[1];
            T2[2] = ti[2];
          }
          hueco(a2, zr, bw, hb, cp, cp === 24 ? 0.28 : cp === 25 ? 0.3 : 0.16, cp === 24 ? 3 : 1, se, floor(Hh(b + 70) * 4));
          T2[0] = s0[0];
          T2[1] = s0[1];
          T2[2] = s0[2];
        }
      }
      if (hb < gf) muro(mg, L - mg, zr + hb, zr + gf, base, cb);
      if (com) {
        const z = zr + min(hb - 0.35, 3.05), ct = TOLDO[(se >> 2) % 6];
        if (Hh(8) < 0.7 && !sid) {
          const n = max(2, floor((L - mg * 2) / 0.55));
          for (let k = 0; k < n; k++) {
            const a3 = mg + k * (L - 2 * mg) / n, b = a3 + (L - 2 * mg) / n, c = k % 2 ? [240, 236, 226] : col(ct);
            O.q(W(a3, z - 0.55, 1.35), W(b, z - 0.55, 1.35), W(b, z), W(a3, z), 0, 0, 0.1, 0.4, 15, c);
            O.q(W(a3, z - 0.75, 1.36), W(b, z - 0.75, 1.36), W(b, z - 0.55, 1.35), W(a3, z - 0.55, 1.35), 0, 0, 0.1, 0.1, 15, c);
            O.q(W(b, z - 0.55, 1.34), W(a3, z - 0.55, 1.34), W(a3, z - 0.01), W(b, z - 0.01), 0, 0, 0.1, 0.4, 15, c.map((v2) => v2 * 0.7), 0, 0, 170);
          }
        }
        const w = min(3.6, L - 0.6), a2 = L / 2 - w / 2, sg = sid ? [0, 3, 7][se % 3] : [1, 2, 4, 5, 6, 12, 14, 15][se % 8], zs = zr + hb + 0.02 - (sid ? 0.62 : 0.9), u = sg % 2 / 2, v = 1 - floor(sg / 2) / 8;
        O.q(W(a2, zs, 0.09), W(a2 + w, zs, 0.09), W(a2 + w, zs + w / 4 * 0.9, 0.09), W(a2, zs + w / 4 * 0.9, 0.09), u + 4e-3, v - 0.125 + 2e-3, u + 0.496, v - 2e-3, 31, BL, se, 0);
      }
      if (e === 1 || e === 3) banda(0, L, zr + gf - 0.12, 0.22, 0.14, e === 3 ? T2 : [228, 219, 200]);
      for (let p = 0; p < pis; p++) {
        const za = zr + gf + p * ph;
        if (oc(za + ph)) continue;
        for (let b = 0; b < nb; b++) {
          const a2 = mg + b * bw, cp = capaP(b, p);
          if (cp === 18 && (e === 1 || Hh(b * 3 + 5) < 0.8)) {
            const s = 0.62, z1 = za + ph;
            O.q(W(a2, za, s), W(a2 + bw, za, s), W(a2 + bw, z1, s), W(a2, z1, s), 0, 0, 1, 1, 18, T2, se + p, 1);
            O.q(W(a2, za), W(a2, za, s), W(a2, z1, s), W(a2, z1), 0, 0, 0.22, 1, 18, T2, se + p, 1);
            O.q(W(a2 + bw, za, s), W(a2 + bw, za), W(a2 + bw, z1), W(a2 + bw, z1, s), 0, 0, 0.22, 1, 18, T2, se + p, 1);
            if (!p || e === 0 && p === 1) O.q(W(a2, za), W(a2 + bw, za), W(a2 + bw, za, s), W(a2, za, s), 0, 0, 0.5, 0.2, 15, [220, 214, 202], 0, 0, 110);
            if (p === pis - 1) O.q(W(a2, z1, s), W(a2 + bw, z1, s), W(a2 + bw, z1), W(a2, z1), 0, 0, 0.5, 0.2, 15, [150, 150, 150]);
          } else {
            hueco(a2, za, bw, ph, cp, cp === 21 ? 0.5 : 0.2);
            if (cp === 17) balcon(a2 + 0.25, a2 + bw - 0.25, za + 0.04, 0.75, [190, 184, 172]);
            else if (cp === 19 && (p === 0 || (b + p) % 2 === 0)) balcon(a2 + 0.3, a2 + bw - 0.3, za + 0.06, 0.62, [214, 206, 190]);
            else if (cp === 21) {
              const v = floor(He(8) * 3), s = 1.15, z = za - 0.04, cc = v === 0 ? [236, 234, 228] : v === 1 ? T2 : [206, 214, 216];
              banda(a2, a2 + bw, z - 0.16, 0.18, s, [222, 218, 208]);
              O.q(W(a2, z, s - 0.02), W(a2 + bw, z, s - 0.02), W(a2 + bw, z + 1, s - 0.02), W(a2, z + 1, s - 0.02), 0, 0, bw / 4, 0.25, 15, cc, 0, 0, 235);
              O.q(W(a2, z), W(a2, z, s - 0.02), W(a2, z + 1, s - 0.02), W(a2, z + 1), 0, 0, 0.3, 0.25, 15, cc, 0, 0, 200);
              O.q(W(a2 + bw, z, s - 0.02), W(a2 + bw, z), W(a2 + bw, z + 1), W(a2 + bw, z + 1, s - 0.02), 0, 0, 0.3, 0.25, 15, cc, 0, 0, 200);
              if (Hh(b * 7 + p) < 0.3) {
                const c = col(TOLDO[floor(He(9) * 6)]);
                O.q(W(a2, za + ph - 1.1, 1.3), W(a2 + bw, za + ph - 1.1, 1.3), W(a2 + bw, za + ph - 0.2), W(a2, za + ph - 0.2), 0, 0, 0.5, 0.3, 15, c);
              }
            }
          }
        }
        if (e === 1 && p < pis - 1) banda(0, L, za + ph - 0.06, 0.1, 0.07, [226, 217, 198]);
      }
      if (e === 1) {
        banda(-0.1, L + 0.1, zt - 0.34, 0.16, 0.26, [230, 222, 204]);
        banda(-0.2, L + 0.2, zt - 0.18, 0.2, 0.46, [236, 229, 212]);
      }
    }
    if (!incl && zt > hid) {
      muro(0, L, zt, zt + (e === 2 ? 0.95 : 0.6), e === 3 ? 11 : 15, e === 3 ? T2 : [214, 209, 198]);
      if (alm) for (let a2 = 0.3; a2 < L - 0.5; a2 += 1.5) {
        O.q(W(a2, zt + 0.6), W(a2 + 0.8, zt + 0.6), W(a2 + 0.8, zt + 1.5), W(a2, zt + 1.5), 0, 0, 0.3, 0.3, 11, T2);
        O.q(W(a2 + 0.8, zt + 0.6, -0.5), W(a2, zt + 0.6, -0.5), W(a2, zt + 1.5, -0.5), W(a2 + 0.8, zt + 1.5, -0.5), 0, 0, 0.3, 0.3, 11, T2);
        O.q(W(a2, zt + 1.5), W(a2 + 0.8, zt + 1.5), W(a2 + 0.8, zt + 1.5, -0.5), W(a2, zt + 1.5, -0.5), 0, 0, 0.3, 0.2, 11, T2);
        O.q(W(a2, zt + 0.6, -0.5), W(a2, zt + 0.6), W(a2, zt + 1.5), W(a2, zt + 1.5, -0.5), 0, 0, 0.2, 0.3, 11, T2);
        O.q(W(a2 + 0.8, zt + 0.6), W(a2 + 0.8, zt + 0.6, -0.5), W(a2 + 0.8, zt + 1.5, -0.5), W(a2 + 0.8, zt + 1.5), 0, 0, 0.2, 0.3, 11, T2);
      }
    }
  }
  await avisa(0.35);
  {
    const p = await infla(J2.tej.p), v = await infla(J2.tej.v), ix = await infla(J2.tej.i), n = J2.tej.n, nv = J2.tej.nv;
    let ov = 0, oi = 0;
    for (let k = 0; k < n; k++) {
      const cp = p[k], c = [p[n + k], p[2 * n + k], p[3 * n + k]], a2 = p[4 * n + k], b = p[5 * n + k], V = (i) => [v[ov + i] / 25, v[nv + ov + i] / 25, v[2 * nv + ov + i] / 25], T2 = TILE[cp];
      for (let t = 0; t < b; t++) {
        let A = V(ix[oi + t * 3]), B2 = V(ix[oi + t * 3 + 1]), D = V(ix[oi + t * 3 + 2]);
        const nz = (B2[0] - A[0]) * (D[1] - A[1]) - (B2[1] - A[1]) * (D[0] - A[0]), gx = (B2[1] - A[1]) * (D[2] - A[2]) - (B2[2] - A[2]) * (D[1] - A[1]), gy = (B2[2] - A[2]) * (D[0] - A[0]) - (B2[0] - A[0]) * (D[2] - A[2]);
        if (nz < 0 && cp === 14) [B2, D] = [D, B2];
        let ux = 1, uy = 0;
        const h = hypot(gx, gy);
        if (h > 0.02 * abs(nz)) {
          ux = -gy / h * Math.sign(nz || 1);
          uy = gx / h * Math.sign(nz || 1);
        }
        const UV = (q2) => {
          const s = q2[0] * ux + q2[1] * uy, w = h > 0.02 * abs(nz) ? hypot(-q2[0] * uy + q2[1] * ux, 0) * (-q2[0] * uy + q2[1] * ux < 0 ? -1 : 1) : q2[1];
          return [s / T2 % 16, w * 1.12 / T2 % 16];
        };
        const ua = UV(A), F = (q2) => {
          const w = UV(q2);
          return [ua[0] % 1 + (w[0] - ua[0]), ua[1] % 1 + (w[1] - ua[1])];
        };
        O.t(A, B2, D, F(A), F(B2), F(D), cp, c, k & 255);
      }
      ov += a2;
      oi += b * 3;
    }
  }
  {
    const v = await infla(J2.mo.v), c = await infla(J2.mo.c);
    for (let k = 0; k < J2.mo.n; k++) {
      const o2 = k * 15, V = (i) => [v[o2 + i * 5], v[o2 + i * 5 + 1], v[o2 + i * 5 + 2]], U = (i) => [v[o2 + i * 5 + 3], v[o2 + i * 5 + 4]];
      O.t(V(0), V(1), V(2), U(0), U(1), U(2), c[k * 4], [c[k * 4 + 1], c[k * 4 + 2], c[k * 4 + 3]], 9, c[k * 4] === 27 ? 1 : 0);
    }
  }
  await avisa(0.5);
  const { viste: viste2 } = await Promise.resolve().then(() => (init_atrezo(), atrezo_exports));
  await viste2({ J: J2, P, Z, O, C: C2, R: R6, suelo, LUC, col, celda, NC: NC2, mar });
  await avisa(0.75);
  const terr = await terreno(J2, celda, NC2), cinta = pistaMalla(P), lejos = await monte(J2);
  const M = { op: O.sube(NC2), co: C2.sube(NC2), terr, cinta, lejos, NC: NC2, celda, suelo, LUC, vis: await infla(J2.vis), visB: Math.ceil(NC2 / 8), ng: J2.meta.ng };
  await avisa(1);
  return M;
}
async function terreno(J2, celda, NC2) {
  const v = await infla(J2.terr.v), F = await infla(J2.terr.i), n = J2.terr.nv, p = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    p[i * 6] = v[i] / 40;
    p[i * 6 + 1] = v[n + i] / 40;
    p[i * 6 + 2] = v[2 * n + i] / 40;
  }
  const cs = /* @__PURE__ */ new Map();
  for (let k = 0; k < F.length; k += 3) {
    const a2 = F[k] * 6, b = F[k + 1] * 6, c = F[k + 2] * 6, ex = p[b] - p[a2], ey = p[b + 1] - p[a2 + 1], ez = p[b + 2] - p[a2 + 2], fx = p[c] - p[a2], fy = p[c + 1] - p[a2 + 1], fz = p[c + 2] - p[a2 + 2], nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx;
    for (const q2 of [a2, b, c]) {
      p[q2 + 3] += nx;
      p[q2 + 4] += ny;
      p[q2 + 5] += nz;
    }
    const ce = celda((p[a2] + p[b] + p[c]) / 3, (p[a2 + 1] + p[b + 1] + p[c + 1]) / 3);
    let l = cs.get(ce);
    if (!l) cs.set(ce, l = []);
    l.push(F[k], F[k + 1], F[k + 2]);
  }
  for (let i = 0; i < n; i++) {
    const o3 = i * 6 + 3, l = hypot(p[o3], p[o3 + 1], p[o3 + 2]) || 1;
    p[o3] /= l;
    p[o3 + 1] /= l;
    p[o3 + 2] /= l;
  }
  const I = new Uint16Array(F.length), R6 = new Uint32Array((NC2 + 1) * 2);
  let o2 = 0;
  for (let c = 0; c <= NC2; c++) {
    const l = cs.get(c);
    R6[c * 2] = o2;
    if (l) {
      I.set(l, o2);
      o2 += l.length;
    }
    R6[c * 2 + 1] = o2 - R6[c * 2];
  }
  return { vao: malla([[bufer(p), 24, [[0, 3, gl.FLOAT, 0, 0], [1, 3, gl.FLOAT, 0, 12]]]], bufer(I, gl.ELEMENT_ARRAY_BUFFER)), R: R6, ncel: NC2, tris: F.length / 3, corto: true };
}
function pistaMalla(P) {
  const K = 17, N = P.N, v = new Float32Array((N + 1) * K * 14);
  let o2 = 0;
  const CA = [4, 3, 3, 5, 4, 3, 3, 4, 4, 3], CF = [2, 3, 0, 0, 0, 1, 3, 3, 0, 0];
  for (let j = 0; j <= N; j++) {
    const i = j % N, s = j * P.ds, wl = P.wl[i], wr = P.wr[i], ml = P.ml[i], mr = P.mr[i], t = P.tr[i], U = [-ml - 1.1, -ml, -wl - 0.3, -wl - 0.08, -wl, -wl * 0.72, -wl * 0.42, -wl * 0.18, 0, wr * 0.18, wr * 0.42, wr * 0.72, wr, wr + 0.08, wr + 0.3, mr, mr + 1.1];
    let cu = 0;
    for (let q2 = -7; q2 <= 7; q2++) {
      const k = P.k[mod(i + q2, N)];
      if (abs(k) > abs(cu)) cu = k;
    }
    const cv = abs(cu) > 0.017 && t !== 0 ? Math.sign(cu) : 0;
    for (let q2 = 0; q2 < K; q2++) {
      const u = U[q2], z = P.z[i] + P.per[i] * lim(u, -ml, mr) + P.bordillo(i, u), x = P.x[i] + P.nx[i] * u, y = P.y[i] + P.ny[i] * u, pe = P.pend[i], pr = P.per[i], n = [-P.tx[i] * pe - P.nx[i] * pr, -P.ty[i] * pe - P.ny[i] * pr, 1], l = hypot(...n), L = P.izq[i] === 3 && u < 0 || P.der[i] === 3 && u > 0;
      v.set([x, y, z, n[0] / l, n[1] / l, n[2] / l, s, u, u < 0 ? u / wl : u / wr, mr - u, CF[t], L ? 5 : CA[t], u < 0 ? P.izq[i] : P.der[i], cv], o2);
      o2 += 14;
    }
  }
  const I = new Uint16Array(N * (K - 1) * 6);
  o2 = 0;
  for (let j = 0; j < N; j++) for (let q2 = 0; q2 < K - 1; q2++) {
    const a2 = j * K + q2, b = a2 + 1, c = a2 + K, d = c + 1;
    I[o2++] = a2;
    I[o2++] = b;
    I[o2++] = d;
    I[o2++] = a2;
    I[o2++] = d;
    I[o2++] = c;
  }
  return { vao: malla([[bufer(v), 56, [[0, 3, gl.FLOAT, 0, 0], [1, 3, gl.FLOAT, 0, 12], [2, 4, gl.FLOAT, 0, 24], [3, 4, gl.FLOAT, 0, 40]]]], bufer(I, gl.ELEMENT_ARRAY_BUFFER)), n: I.length, porS: (K - 1) * 6 };
}
async function monte(J2) {
  const { nx, ny, x0, y0, paso: paso2, z } = J2.lejos, h = await infla(z), v = new Float32Array(nx * ny * 6), H2 = (i, j) => h[lim(j, 0, ny - 1) * nx + lim(i, 0, nx - 1)] / 10;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const o2 = (j * nx + i) * 6, gx = (H2(i + 1, j) - H2(i - 1, j)) / (2 * paso2), gy = (H2(i, j + 1) - H2(i, j - 1)) / (2 * paso2), l = hypot(gx, gy, 1);
    v.set([x0 + i * paso2, y0 + j * paso2, H2(i, j) - 2.5, -gx / l, -gy / l, 1 / l], o2);
  }
  const I = [], [a0, b0, a1, b1] = J2.meta.zona;
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const x = x0 + (i + 0.5) * paso2, y = y0 + (j + 0.5) * paso2;
    if (max(H2(i, j), H2(i + 1, j), H2(i, j + 1), H2(i + 1, j + 1)) < -5.2) continue;
    if (x > a0 + 70 && x < a1 - 70 && y > b0 + 70 && y < b1 + 60) continue;
    const a2 = j * nx + i;
    I.push(a2, a2 + 1, a2 + nx + 1, a2, a2 + nx + 1, a2 + nx);
  }
  return { vao: malla([[bufer(v), 24, [[0, 3, gl.FLOAT, 0, 0], [1, 3, gl.FLOAT, 0, 12]]]], bufer(new Uint16Array(I), gl.ELEMENT_ARRAY_BUFFER)), n: I.length };
}

// ../web/js/mundo.js
async function cargaMundo(G, avisa = () => {
}, baja = false) {
  const N = ["reparto.webp", "luz_suelo.webp", "cielo_suelo.webp", "vol_cielo.webp", "vol_luz.webp", "cielo_alba.webp", "cielo_tormenta.webp", "cielo_claro.webp", "mat_a0.webp", "mat_n0.webp", "mat_a1.webp", "mat_n1.webp", "mat_a2.webp", "mat_n2.webp", "mat_a3.webp", "mat_n3.webp", "mat_m.webp"];
  let hechos = 0;
  const tot = N.length + 1, cuenta = (p) => p.then((r) => {
    avisa("datos", ++hechos / tot);
    return r;
  });
  const pJ = cuenta(json("ciudad.json")), im = Object.fromEntries(N.map((n) => [n, cuenta(imagen(n))]));
  const J2 = await pJ, P = new Pista(await pista(J2)), Z = await relieve(J2), T2 = G.T;
  G.Z = Z;
  const lisa = async (n, o2) => textura({ ...((b) => ({ w: b.width, h: b.height, datos: b }))(await mapa(await im[n], { imageOrientation: "flipY" })), ...o2 });
  const directa = async (n, o2) => textura({ ...((b) => ({ w: b.width, h: b.height, datos: b }))(await mapa(await im[n])), ...o2 });
  T2.rep = await directa("reparto.webp", { mip: true, an: 4 });
  T2.luzS = await directa("luz_suelo.webp", {});
  T2.cieS = await directa("cielo_suelo.webp", { fmt: "rgba8" });
  for (const [k, n] of [["nAlba", "cielo_alba.webp"], ["nTor", "cielo_tormenta.webp"], ["nCla", "cielo_claro.webp"]]) T2[k] = await directa(n, { repS: true, mip: true });
  const vol = async (n, f) => {
    const b = await im[n];
    return f(b);
  }, t3 = (fmt) => textura({ w: 256, h: 320, d: 8, fmt });
  T2.luz = t3("rgba8");
  {
    const b = await mapa(await im["vol_luz.webp"]);
    await cortes(T2.luz, b, 0);
  }
  T2.vol = await unido(await im["vol_cielo.webp"]);
  async function cortes(t, b, y0) {
    for (let k = 0; k < 8; k++) {
      const s = await createImageBitmap(b, k % 2 * 256, y0 + (k >> 1) * 320, 256, 320, { premultiplyAlpha: "none", colorSpaceConversion: "none" });
      gl.bindTexture(gl.TEXTURE_3D, t.h);
      gl.texSubImage3D(gl.TEXTURE_3D, 0, 0, 0, k, 256, 320, 1, gl.RGBA, gl.UNSIGNED_BYTE, s);
      s.close?.();
    }
  }
  async function unido(blob) {
    const b = await mapa(blob), A = t3("rgba8"), B2 = t3("rgba8"), R6 = t3("rgba8");
    await cortes(A, b, 0);
    await cortes(B2, b, 1280);
    const { Prog: Prog2, VS_PANT: VS_PANT2, pantalla: pantalla2 } = await Promise.resolve().then(() => (init_gl(), gl_exports)), p = new Prog2("une", VS_PANT2, "uniform sampler3D tX,tY; uniform float uK; in vec2 v; out vec4 o; void main(){ ivec3 q=ivec3(gl_FragCoord.xy,uK); o=vec4(texelFetch(tX,q,0).rgb,texelFetch(tY,q,0).r); }"), f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.viewport(0, 0, 256, 320);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    for (let k = 0; k < 8; k++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, R6.h, 0, k);
      p.usa({ tX: A, tY: B2, uK: k });
      pantalla2();
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(f);
    gl.deleteTexture(A.h);
    gl.deleteTexture(B2.h);
    return R6;
  }
  const z = baja ? 256 : 512, op = { w: z, h: z, d: 32, capas: true, mip: true, rep: true, an: baja ? 2 : 6 };
  T2.A = textura({ ...op });
  T2.N = textura({ ...op });
  for (let r = 0; r < 4; r++) for (const [t, n] of [[T2.A, "mat_a"], [T2.N, "mat_n"]]) {
    const b = await mapa(await im[n + r + ".webp"]);
    for (let k = 0; k < 8; k++) {
      const s = await trozo(b, k * 512, 0, 512, 512, z);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, t.h);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, r * 8 + k, z, z, 1, gl.RGBA, gl.UNSIGNED_BYTE, s);
      s.close?.();
    }
    b.close?.();
    avisa("materiales", (r + 1) / 4);
  }
  {
    const { Prog: Prog2, VS_PANT: VS_PANT2, pantalla: pantalla2 } = await Promise.resolve().then(() => (init_gl(), gl_exports)), b = await mapa(await im["mat_m.webp"]), X = textura({ w: b.width, h: b.height, datos: b, lin: false }), p = new Prog2("mascara", VS_PANT2, "uniform sampler2D tX; uniform vec3 uK; in vec2 v; out vec4 o; void main(){ ivec2 q=ivec2(uK.xy+gl_FragCoord.xy*uK.z); float a=texelFetch(tX,q,0).r; if(uK.z>1.) a=(a+texelFetch(tX,q-ivec2(1,0),0).r+texelFetch(tX,q-ivec2(0,1),0).r+texelFetch(tX,q-ivec2(1,1),0).r)*.25; o=vec4(0.,0.,0.,a); }"), f = gl.createFramebuffer();
    b.close?.();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.viewport(0, 0, z, z);
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.colorMask(false, false, false, true);
    gl.clearColor(0, 0, 0, 0);
    for (let k = 0; k < 16; k++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T2.A.h, 0, k);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    for (const [t, fila] of [[T2.A, 0], [T2.N, 2]]) for (let k = 0; k < 16; k++) {
      gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t.h, 0, 16 + k);
      p.usa({ tX: X, uK: [k % 8 * 512, (fila + (k >> 3)) * 512, 512 / z] });
      pantalla2();
    }
    gl.colorMask(true, true, true, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(f);
    gl.deleteTexture(X.h);
  }
  for (const t of [T2.A, T2.N]) {
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, t.h);
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  }
  const M = await levanta(J2, P, Z, async (f) => {
    avisa("ciudad", f);
    await new Promise((r) => setTimeout(r));
  });
  return { J: J2, P, Z, M };
}

// ../web/js/clima.js
init_base();
var k3 = (c, k) => c.map((v) => v * k);
var ESTADOS = {
  alba: { sol: k3([1, 0.6, 0.32], 2.9), cenit: [0.2, 0.34, 0.62], hor: [0.72, 0.58, 0.53], horS: [0.95, 0.44, 0.17], reb: [0.26, 0.2, 0.16], noche: 0.42, vent: 0.34, moj: 0.62, agua: 0.13, lluvia: 0, nieb: 125e-5, oleaje: 0.75, rayos: 0.4, expo: 1.02, bloom: 0.34, vin: 0.25, sat: 1.12, cont: 1.05, tinS: [0.92, 0.97, 1.1], tinL: [1.05, 1, 0.94], disco: 1, arco: 0, viento: [0.35, 0.25, 0], gotas: 0 },
  orbayu: { sol: k3([1, 0.72, 0.5], 0.55), cenit: [0.3, 0.36, 0.42], hor: [0.5, 0.54, 0.57], horS: [0.26, 0.2, 0.14], reb: [0.19, 0.19, 0.185], noche: 0.72, vent: 0.62, moj: 0.86, agua: 0.22, lluvia: 0.42, nieb: 26e-4, oleaje: 1, rayos: 0.34, expo: 1.32, bloom: 0.42, vin: 0.27, sat: 1.04, cont: 1.05, tinS: [0.94, 1, 1.06], tinL: [1.02, 1, 0.97], disco: 0.1, arco: 0, viento: [0.7, 0.4, 0.3], gotas: 0.35 },
  tormenta: { sol: [0.02, 0.02, 0.03], cenit: [0.078, 0.108, 0.158], hor: [0.15, 0.196, 0.245], horS: [0.07, 0.075, 0.07], reb: [0.058, 0.068, 0.085], noche: 1.25, vent: 1, moj: 1, agua: 0.36, lluvia: 1, nieb: 36e-4, oleaje: 1.7, rayos: 0, expo: 1.55, bloom: 0.58, vin: 0.3, sat: 1.1, cont: 1.08, tinS: [0.86, 0.98, 1.16], tinL: [1.05, 1, 0.94], disco: 0, arco: 0, viento: [1.3, 0.8, 0.9], gotas: 0.8 },
  claro: { sol: k3([1, 0.64, 0.36], 3.1), cenit: [0.21, 0.37, 0.66], hor: [0.66, 0.58, 0.55], horS: [0.9, 0.46, 0.2], reb: [0.25, 0.21, 0.17], noche: 0.5, vent: 0.45, moj: 1, agua: 0.34, lluvia: 0.14, nieb: 15e-4, oleaje: 1.2, rayos: 0.44, expo: 1.12, bloom: 0.36, vin: 0.24, sat: 1.18, cont: 1.05, tinS: [0.92, 0.97, 1.1], tinL: [1.05, 1, 0.95], disco: 1, arco: 1, viento: [0.6, 0.4, 0.2], gotas: 0.25 }
};
var TEXN = { alba: "nAlba", orbayu: "nTor", tormenta: "nTor", claro: "nCla" };
var GUIONES = { sanxuan: [[0, "alba"], [0.2, "alba"], [0.4, "orbayu"], [0.5, "orbayu"], [0.62, "tormenta"], [0.8, "tormenta"], [0.9, "claro"], [1.2, "claro"]], alba: [[0, "alba"], [2, "alba"]], orbayu: [[0, "orbayu"], [2, "orbayu"]], tormenta: [[0, "tormenta"], [2, "tormenta"]] };
var Clima = class {
  constructor() {
    this.E = JSON.parse(JSON.stringify(ESTADOS.alba));
    this.guion = "sanxuan";
    this.av = 0;
    this.t = 0;
    this.rel = 0;
    this.prox = 4;
    this.rayo = [0, 0, 0, 0];
    this.trueno = null;
  }
  // av: avance de la carrera del jugador; dt: segundos
  paso(av, dt, rnd = Math.random) {
    const G = GUIONES[this.guion];
    let i = 0;
    while (i < G.length - 2 && av > G[i + 1][0]) i++;
    const [a0, n0] = G[i], [a1, n1] = G[i + 1], f = paso(0, 1, (av - a0) / (a1 - a0)), A = ESTADOS[n0], B2 = ESTADOS[n1], E2 = this.E;
    for (const k in A) {
      const x = A[k], y = B2[k];
      if (Array.isArray(x)) for (let q2 = 0; q2 < 3; q2++) E2[k][q2] = mez(x[q2], y[q2], f);
      else E2[k] = mez(x, y, f);
    }
    E2.nA = TEXN[n0];
    E2.nB = TEXN[n1];
    E2.mezN = f;
    this.t += dt;
    E2.t = this.t;
    E2.giroN = this.t * 45e-5;
    this.fase = f < 0.5 ? n0 : n1;
    const to = sat((E2.lluvia - 0.55) / 0.45);
    this.trueno = null;
    if (to > 0.1) {
      this.prox -= dt * (0.4 + to);
      if (this.prox < 0) {
        this.prox = 3.2 + rnd() * 6;
        this.rel = 0.7 + rnd() * 0.6;
        const a2 = rnd() * 6.28;
        this.rayo = [Math.cos(a2) * 0.8, Math.sin(a2) * 0.8, 0, this.rel];
        this.trueno = { fuerza: this.rel, dist: 0.25 + rnd() * 1.6 };
        this.ti = 0;
      }
    }
    this.ti = (this.ti ?? 9) + dt;
    const p = this.ti;
    E2.relamp = this.rel * (exp(-p * 14) + 0.75 * exp(-((p - 0.13) ** 2) * 900) + 0.5 * exp(-max(p - 0.22, 0) * 7) * (p > 0.22 ? 1 : 0)) * (p < 1.2 ? 1 : 0);
    E2.rayo = this.rayo;
    E2.flash = [E2.relamp * 0.02, E2.relamp * 0.024, E2.relamp * 0.032];
    E2.trueno = this.trueno;
    E2.mb = E2.mb ?? 0;
    E2.radial = E2.radial ?? 0;
    E2.ca = E2.ca ?? 0;
    return E2;
  }
};

// ../web/js/fisica.js
init_base();
var DT = 1 / 120;
var META = 40;
var RADIO = 0.98;
var C = {
  VMAX: 37.5,
  ACE: 22,
  FRENO: 38,
  MU: 54,
  VIRA: 28.5,
  KL: 15,
  KLD: 5.7,
  MUD: 82,
  G: 27,
  GIRO: 15,
  // VIRA: lo que se puede girar sin derrapar (m/s² de lado); a fondo son unos 49 m de radio, y media docena de curvas piden menos
  NIV: [0.32, 0.78, 1.4],
  TUR: [[1.05, 11], [1.9, 14.5], [2.9, 18]],
  // derrape: umbrales de carga y premio (segundos, m/s de más)
  SALTO: 2.3,
  TRUCO: [0.95, 9],
  REBUFO: [1.15, 7.5],
  ACERA: 0.93,
  HIERBA: 0.7
};
var Kart = class {
  constructor(p, i) {
    this.p = p;
    this.i = i;
    this.reinicia();
  }
  reinicia() {
    Object.assign(this, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, rum: 0, wr: 0, idx: 0, s: 0, u: 0, aire: 0, tAire: 0, der: 0, carga: 0, niv: 0, tur: 0, turV: 0, turMax: 1, dir: 0, dirS: 0, bot: 0, botA: 0, freno: 0, gas: 1, vf: 0, vl: 0, vel: 0, acF: 0, acL: 0, nor: [0, 0, 1], charco: 0, piso: 0, tromp: 0, trompD: 0, inmune: 0, vuelta: 0, av: 0, avMax: 0, puesto: 1, truco: 0, trucoT: 0, trucoN: "", buf: 0, reb: 0, rebT: 0, monedas: 0, fin: 0, tFin: 0, esc: 0, tVuelta: 0, tMejor: 0, tCarrera: 0, factor: 1, sinDer: 0, coyote: 0, vib: 0, ayuda: 0, fant: 0, imTurbo: 0, folixa: 0, lento: 0, pat: 0, vzAnt: 0, hopT: 0, tMuro: 9 });
    this.o = {};
    this.ant = null;
  }
  pon(P, s, u) {
    const o2 = P.desde(s, u, {});
    this.x = o2.x;
    this.y = o2.y;
    this.z = o2.z;
    this.rum = atan2(o2.ty, o2.tx);
    this.idx = o2.i;
    this.s = mod(s, P.L);
    this.u = u;
    this.vuelta = 0;
    this.av = this.avMax = s - META;
    this.guarda();
  }
  guarda() {
    const a2 = this.ant ||= {};
    a2.x = this.x;
    a2.y = this.y;
    a2.z = this.z;
    a2.rum = this.rum;
    a2.gx = this.gx || 0;
  }
  turbo(seg, v, cl = "turbo") {
    if (seg > this.tur || v > this.turV) {
      this.turMax = max(seg, 0.1);
    }
    this.tur = max(this.tur, seg);
    this.turV = max(this.tur > 0 ? this.turV : 0, v);
    this.imTurbo = 1;
    return cl;
  }
};
var n3 = [0, 0, 1];
var Fisica = class {
  constructor(P) {
    this.P = P;
    this.ev = [];
    this.lluvia = 0;
    this.t = 0;
  }
  suceso(t, k, d = {}) {
    this.ev.push(Object.assign({ t, k }, d));
  }
  // un paso de un kart; e: {dir, bot (derrape/salto), freno}
  kart(k, e, dt, parado = 0) {
    const P = this.P, p = k.p, w0 = sqrtm(p.peso);
    k.guarda();
    if (parado) {
      k.dir = amort(k.dir, e.dir, 14, dt);
      k.vf = k.vel = 0;
      k.acF = k.acL = 0;
      k.wr = 0;
      const z = P.alto(k.s, k.u);
      k.z = z;
      return;
    }
    k.tCarrera += k.fin ? 0 : dt;
    k.tVuelta += dt;
    k.tMuro += dt;
    k.inmune = max(0, k.inmune - dt);
    k.lento = max(0, k.lento - dt);
    k.sinDer = max(0, k.sinDer - dt);
    k.fant = max(0, k.fant - dt);
    k.folixa = max(0, k.folixa - dt);
    const libre = k.tromp <= 0;
    let dir = libre ? e.dir : 0;
    k.dir = amort(k.dir, dir, 20 / w0, dt);
    const pul = e.bot && !k.botA;
    k.botA = e.bot;
    if (pul) k.buf = 0.13;
    else k.buf = max(0, k.buf - dt);
    if (k.tromp > 0) {
      k.tromp -= dt;
      k.gx = k.trompD * paso(0, 1, 1 - k.tromp / k.trompT) * PI * 2 * k.trompN;
      if (k.tromp <= 0) {
        k.gx = 0;
        k.ant.gx = 0;
        k.inmune = 1.6;
      }
    }
    const c = cos(k.rum), s = sin(k.rum);
    let vf = k.vx * c + k.vy * s, vl = k.vx * s - k.vy * c;
    const v0 = hypot(k.vx, k.vy);
    const ch = k.aire ? 0 : P.charco(k.s, k.u);
    k.charco = ch;
    const pi = k.piso = k.aire ? 0 : P.piso(k.s, k.u);
    const F = P.tr[k.idx];
    k.vib = [0.1, 0.18, 0.06, 0.1, 0.06, 0.42, 0.18, 0.16, 0.06, 0.06][F] + (pi === 1 ? 0.25 : pi === 2 ? 0.6 : 0);
    const enT = k.tur > 0 || k.folixa > 0;
    let agar = (1 - 0.4 * ch) * (1 - 0.07 * this.lluvia) * (pi === 2 ? 0.82 : 1) * (F === 5 ? 0.96 : 1);
    let vm = C.VMAX * p.vel * k.factor * (1 + min(k.monedas, 10) * 35e-4);
    if (pi === 1) vm *= enT ? 1 : C.ACERA;
    if (pi === 2) vm *= enT ? 0.97 : p.hierba ? 0.93 : C.HIERBA;
    if (ch > 0.3 && !enT) vm *= 1 - 0.05 * ch;
    if (k.lento > 0) vm *= 0.62;
    if (k.folixa > 0) vm += 7;
    let ace = C.ACE * p.ace;
    if (k.tur > 0) {
      k.tur -= dt;
      const f = min(1, k.tur / 0.35);
      vm += k.turV * (0.35 + 0.65 * f);
      ace = 50;
      if (k.tur <= 0) {
        k.turV = 0;
        k.imTurbo = 0;
      }
    }
    if (!k.aire) {
      let a2 = 0;
      if (!libre) a2 = -vf * 1.5;
      else if (e.freno) a2 = vf > 0.5 ? -C.FRENO : vf > -8 ? -12 : 0;
      else if (vf < vm) {
        const ve = max(vf, k.der ? v0 * 0.985 : 0);
        a2 = ve < vm ? ace * (1 - (max(ve, 0) / vm) ** 2.2) + (k.tur > 0 ? 4 : 0) : 0;
      } else a2 = -(vf - vm) * 1.9 - 1.5;
      if (e.tope && !e.freno && libre && !k.der && vf > e.tope) a2 = min(a2, max(-24, -(vf - e.tope) * 5));
      const pe = P.pend[k.idx] * (c * P.tx[k.idx] + s * P.ty[k.idx]);
      a2 -= pe * C.G * 0.34;
      vf += a2 * dt;
      k.acF = amort(k.acF, a2, 10, dt);
      if (libre && k.buf > 0 && !k.der && vf > 13 && k.sinDer <= 0 && !e.freno) {
        k.buf = 0;
        k.vz = C.SALTO;
        k.aire = 1;
        k.tAire = 0;
        k.hop = 1;
        k.hopB = 0.45;
        k.z += 0.02;
        this.suceso("salto", k, { v: vf });
      }
      k.hopB = max(0, (k.hopB || 0) - dt);
      if (libre && e.bot && !k.der && k.hopB > 0 && vf > 13 && max(abs(dir), abs(k.dir)) > 0.16) {
        k.der = sign(abs(dir) > 0.16 ? dir : k.dir);
        k.carga = 0;
        k.niv = 0;
        k.hopB = 0;
        this.suceso("derrape", k, { d: k.der });
      }
      if (k.der && (!e.bot || vf < 11 || !libre)) this.suelta(k, libre && vf >= 11);
      let w;
      if (k.der) {
        const q3 = lim(k.dir * k.der * 1.05, -1, 1);
        const inw = q3 > 0 ? q3 : q3 * 0.92;
        w = k.der * (1.02 + 0.86 * inw) * lim(34 / max(v0, 18), 0.8, 1.45) * p.giro;
        const an = atan2(-vl * k.der, max(vf, 1));
        w = mez(w, k.der * min(abs(k.acL) / max(v0, 8), 2.4) * (1 - 0.8 * paso(0.58, 0.92, an)), paso(0.34, 0.62, an));
        const sl = abs(vl), ga = sl / 8.5 * (0.62 + 0.55 * max(q3, 0)) * (1 + 0.55 * ch) * p.der;
        k.carga += dt * lim(ga, 0.15, 1.9);
        const n = k.carga > C.NIV[2] ? 3 : k.carga > C.NIV[1] ? 2 : k.carga > C.NIV[0] ? 1 : 0;
        if (n > k.niv) {
          k.niv = n;
          this.suceso("nivel", k, { n });
        }
      } else {
        const wm = min(3, C.VIRA * agar / max(v0, 7)) * p.giro;
        w = k.dir * wm * (vf < 0 ? -1 : 1) * sat(abs(vf) / 5);
      }
      if (!libre) w = 0;
      k.wr = amort(k.wr, w, C.GIRO / w0 * (k.der ? 0.62 : 1), dt);
      k.rum = giro(k.rum - k.wr * dt);
      const c2 = cos(k.rum), s2 = sin(k.rum);
      let wx = c * vf + s * vl, wy = s * vf - c * vl;
      vf = wx * c2 + wy * s2;
      vl = wx * s2 - wy * c2;
      const vA = hypot(vf, vl), mu = (k.der ? C.MUD : C.MU) * agar * (libre ? 1 : 0.5), kl = (k.der ? C.KLD : C.KL) * (1 - 0.35 * ch), fl = mu * (1 - exp(-abs(vl) * kl / mu));
      const dv = min(abs(vl), fl * dt) * sign(vl);
      vl -= dv;
      k.acL = amort(k.acL, -dv / dt, 14, dt);
      const vB = hypot(vf, vl);
      if (vB > 0.1 && libre) {
        const f = mez(vB, vA, k.der ? 0.9 : 0.93) / vB;
        vf *= f;
        vl *= f;
      }
      k.pat = abs(vl);
      k.vx = c2 * vf + s2 * vl;
      k.vy = s2 * vf - c2 * vl;
    } else {
      k.tAire += dt;
      const g3 = C.G * (p.aire && !k.hop ? 0.84 : 1);
      k.vz -= g3 * dt;
      const w = k.dir * (k.hop ? 1.9 : 0.85);
      k.wr = amort(k.wr, w, 6, dt);
      k.rum = giro(k.rum - k.wr * dt);
      const c2 = cos(k.rum), s2 = sin(k.rum), v = hypot(k.vx, k.vy), a2 = atan2(k.vy, k.vx) + giro(k.rum - atan2(k.vy, k.vx)) * (1 - exp(-1.5 * dt));
      if (v > 1) {
        const v2 = v * exp(-0.045 * dt);
        k.vx = cos(a2) * v2;
        k.vy = sin(a2) * v2;
      }
      vf = k.vx * c2 + k.vy * s2;
      vl = k.vx * s2 - k.vy * c2;
      k.acL = amort(k.acL, 0, 5, dt);
      k.acF = amort(k.acF, 0, 5, dt);
      k.pat = 0;
      if (!k.hop && libre && k.buf > 0 && !k.truco && k.tAire > 0.07) {
        k.buf = 0;
        k.truco = 1;
        k.trucoT = 0;
        k.trucoN = abs(dir) > 0.3 ? dir > 0 ? "barrena" : "tirabuzon" : e.arr ? "mortal" : ["mortal", "superman", "aguila", "peonza"][(k.nTru = (k.nTru || 0) + 1 + k.i % 2) % 4];
        this.suceso("truco", k, { n: k.trucoN });
      }
      if (k.truco) k.trucoT += dt;
      if (k.der && !e.bot) this.suelta(k, 1);
    }
    k.x += k.vx * dt;
    k.y += k.vy * dt;
    const o2 = P.ubica(k.x, k.y, k.idx, k.o);
    const sA = k.s;
    k.idx = o2.i;
    k.s = o2.s;
    k.u = o2.u;
    const mr = P.mr[k.idx] - 0.74, ml = -P.ml[k.idx] + 0.74, fuera = k.u > mr ? k.u - mr : k.u < ml ? k.u - ml : 0;
    if (fuera) {
      const sg = sign(fuera), vn = (k.vx * o2.nx + k.vy * o2.ny) * sg;
      k.x -= o2.nx * fuera;
      k.y -= o2.ny * fuera;
      k.u -= fuera;
      if (vn > 0) {
        const re = vn > 3 ? 0.3 : 0.05;
        k.vx -= o2.nx * sg * vn * (1 + re);
        k.vy -= o2.ny * sg * vn * (1 + re);
        const tx = -o2.ny, ty = o2.nx, vt = k.vx * tx + k.vy * ty, pe = min(0.42, vn * 0.021);
        k.vx -= tx * vt * pe;
        k.vy -= ty * vt * pe;
        const rt = atan2(ty * sign(vt || 1), tx * sign(vt || 1));
        k.rum = giro(k.rum + giro(rt - k.rum) * min(0.55, 0.1 + vn * 0.03));
        if (vn > 1.6) {
          this.suceso("muro", k, { imp: vn, vt, lado: sg, x: k.x + o2.nx * sg * 0.8, y: k.y + o2.ny * sg * 0.8, z: k.z + 0.35 });
          if (k.der && vn > 5) {
            k.der = 0;
            k.carga = 0;
            k.niv = 0;
            this.suceso("pierde", k);
          }
          k.tMuro = 0;
          if (vn > 5.5 && k.tur > 0) k.tur *= 0.4;
        } else if (abs(vt) > 12) this.suceso("roce", k, { v: abs(vt), lado: sg, x: k.x + o2.nx * sg * 0.8, y: k.y + o2.ny * sg * 0.8, z: k.z + 0.3 });
      }
    }
    const zg = P.alto(k.s, k.u);
    if (!k.aire) {
      const vg = (zg - k.z) / dt, bal = k.z + k.vz * dt - 0.5 * C.G * dt * dt;
      if (bal > zg + 0.05 && k.vz - vg > 2.4) {
        k.aire = 1;
        k.tAire = 0;
        k.hop = 0;
        k.z = bal;
        k.v0z = k.vz;
        this.suceso("vuela", k, { vz: k.vz, v: vf });
      } else {
        k.vz = mez(k.vz, lim(vg, -30, 22), 0.22);
        k.z = zg;
      }
    } else {
      k.z += k.vz * dt;
      if (k.z <= zg) {
        const vi = -(k.vz - P.pend[k.idx] * vf);
        k.z = zg;
        k.aire = 0;
        const tr = k.truco, ta = k.tAire;
        k.truco = 0;
        if (!k.hop || vi > 5) this.suceso("aterriza", k, { imp: max(vi, 0), ta, truco: tr ? k.trucoN : "", perf: k.buf > 0 && ta > 0.3 && !tr });
        if (tr) {
          const q3 = min(1.5, 0.55 + ta * 0.55);
          k.turbo(C.TRUCO[0] * q3, C.TRUCO[1]);
          this.suceso("turbo", k, { por: "truco", f: q3 });
        }
        k.vz = P.pend[k.idx] * vf;
        k.hop = 0;
        k.v0z = 0;
      }
    }
    const i = k.idx, pf = P.pend[i], pl = P.per[i];
    n3[0] = -P.tx[i] * pf - P.nx[i] * pl;
    n3[1] = -P.ty[i] * pf - P.ny[i] * pl;
    const l = hypot(n3[0], n3[1], 1), q2 = 1 - exp(-(k.aire ? 1.6 : 13) * dt);
    k.nor[0] += (n3[0] / l - k.nor[0]) * q2;
    k.nor[1] += (n3[1] / l - k.nor[1]) * q2;
    k.nor[2] += (1 / l - k.nor[2]) * q2;
    k.vf = vf;
    k.vl = vl;
    k.vel = hypot(k.vx, k.vy);
    if (!k.aire) for (const t of P.turbos) {
      const d2 = mod(k.s - t.s, P.L);
      if (d2 < t.l + 0.5 && abs(k.u - t.u) < t.w + 0.45) {
        if (k.pad !== t) {
          k.pad = t;
          k.turbo(1.05, 10.5);
          this.suceso("turbo", k, { por: "suelo", f: 1 });
        }
      } else if (k.pad === t) k.pad = null;
    }
    let d = k.s - sA;
    if (d > P.L / 2) d -= P.L;
    else if (d < -P.L / 2) d += P.L;
    k.av += d;
    if (k.av > k.avMax) {
      const a2 = Math.floor(k.avMax / P.L), b = Math.floor(k.av / P.L);
      k.avMax = k.av;
      if (b > a2) {
        const t = k.tVuelta;
        if (b > 0) {
          k.vuelta = b;
          if (!k.tMejor || t < k.tMejor) k.tMejor = t;
        }
        k.tVuelta = 0;
        this.suceso("vuelta", k, { n: b, tv: t });
      }
    }
    k.contra = vf > 6 && c * P.tx[i] + s * P.ty[i] < -0.35 ? (k.contra || 0) + dt : 0;
  }
  suelta(k, bien) {
    const n = k.niv;
    if (bien && n) {
      const [t, v] = C.TUR[n - 1];
      k.turbo(t, v);
      this.suceso("turbo", k, { por: "derrape", n, f: n / 3 });
    } else this.suceso("finder", k, { n });
    k.der = 0;
    k.carga = 0;
    k.niv = 0;
    k.sinDer = 0.06;
  }
  tumba(k, fuerza = 1, dirx = 0, diry = 0) {
    if (k.tromp > 0 || k.inmune > 0) return false;
    k.tromp = k.trompT = 1.05 + 0.25 * fuerza;
    k.trompN = fuerza > 0.8 ? 2 : 1;
    k.trompD = hashS(k.i + this.t * 60) > 0.5 ? 1 : -1;
    k.der = 0;
    k.carga = 0;
    k.niv = 0;
    k.tur = 0;
    k.vx *= 0.55;
    k.vy *= 0.55;
    k.vx += dirx * 5 * fuerza;
    k.vy += diry * 5 * fuerza;
    if (!k.aire) {
      k.aire = 1;
      k.hop = 1;
      k.tAire = 0;
      k.vz = 4.5 * fuerza;
      k.z += 0.03;
    }
    this.suceso("tumbo", k, { f: fuerza });
    return true;
  }
  // choques entre karts: impulso según las masas
  choques(K) {
    for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) {
      const a2 = K[i], b = K[j], dx = b.x - a2.x, dy = b.y - a2.y, d = hypot(dx, dy);
      if (d > RADIO * 2 || d < 1e-4 || abs(a2.z - b.z) > 1.3 || a2.fant > 0 || b.fant > 0) continue;
      const nx = dx / d, ny = dy / d, ma = a2.p.peso * (a2.folixa > 0 ? 3 : 1), mb = b.p.peso * (b.folixa > 0 ? 3 : 1), sm = ma + mb, so = RADIO * 2 - d;
      a2.x -= nx * so * mb / sm;
      a2.y -= ny * so * mb / sm;
      b.x += nx * so * ma / sm;
      b.y += ny * so * ma / sm;
      const vr = (a2.vx - b.vx) * nx + (a2.vy - b.vy) * ny;
      if (vr > 0) {
        const J2 = (1.62 * vr + 1.6) / (1 / ma + 1 / mb);
        a2.vx -= J2 / ma * nx;
        a2.vy -= J2 / ma * ny;
        b.vx += J2 / mb * nx;
        b.vy += J2 / mb * ny;
        if (vr > 0.8) this.suceso("choque", a2, { b, imp: vr, x: (a2.x + b.x) / 2, y: (a2.y + b.y) / 2, z: (a2.z + b.z) / 2 + 0.4, nx, ny });
      }
    }
  }
  rebufo(k, K, dt) {
    let bien = null;
    if (!k.aire && k.vel > 24) for (const o2 of K) {
      if (o2 === k) continue;
      const dx = o2.x - k.x, dy = o2.y - k.y, c = cos(k.rum), s = sin(k.rum), f = dx * c + dy * s, l = abs(dx * s - dy * c);
      if (f > 2.2 && f < 15 && l < 1.15 && o2.vel > 20) {
        bien = o2;
        break;
      }
    }
    if (bien) {
      k.reb += dt * mez(1.1, 0.75, 0.5);
      if (k.reb > C.REBUFO[0]) {
        k.reb = 0;
        k.turbo(1.1, C.REBUFO[1]);
        this.suceso("turbo", k, { por: "rebufo", f: 0.6 });
      }
    } else k.reb = max(0, k.reb - dt * 1.8);
    k.enReb = !!bien;
  }
};
var sqrtm = (m) => Math.sqrt(m);
var hashS = (x) => {
  const s = sin(x * 12.9898) * 43758.5453;
  return s - Math.floor(s);
};

// ../web/js/ia.js
init_base();
var DER = { R: 125, i1: 0.75, i2: 0.49, v: 1.3, m: 0.23, s: 0.056, f: 0.15, t: 0.7 };
var NIVEL = { suave: { f: 0.885, der: 0.3, err: 1.4, reac: 0.15, goma: 0.06, afl: 2.8 }, normal: { f: 0.995, der: 0.6, err: 1, reac: 0.1, goma: 0.065, afl: 2.6 }, fuerte: { f: 1.02, der: 0.95, err: 0.55, reac: 0.06, goma: 0.045, afl: 1.2 }, piloto: { f: 1.03, der: 1, err: 0.15, reac: 0.03, goma: 0 } };
var Piloto = class {
  constructor(k, niv, rnd) {
    this.k = k;
    this.n = NIVEL[niv];
    this.r = rnd;
    this.off = (rnd() - 0.5) * 2.4;
    this.des = 0;
    this.pd = 0;
    this.dir = 0;
    this.bot = 0;
    this.t = rnd() * 50;
    this.obj = 1 + rnd() * 3;
    this.tru = 0;
    this.caza = 0.5 + rnd() * 0.5;
    this.atasco = 0;
    this.e = { dir: 0, bot: 0, freno: 0 };
    this.sem = Math.floor(rnd() * 1e3);
  }
  paso(P, K, dt, jug, peligros = []) {
    const k = this.k, n = this.n, e = this.e;
    this.t += dt;
    const v = max(k.vel, 6), s = k.s;
    let des = this.off + ruido1(this.t * 0.35, this.sem) * 1.3 * n.err;
    for (const o2 of K) {
      if (o2 === k) continue;
      let ds = mod(o2.s - s, P.L);
      if (ds > P.L / 2) ds -= P.L;
      if (ds > 0.5 && ds < 13 && o2.vel < k.vel + 2) {
        const du = o2.u - k.u;
        if (abs(du) < 2.1) des += (du > 0 ? -1 : 1) * (2.6 - abs(du)) * (1 - ds / 15) * 1.3;
      }
    }
    if (jug && jug !== k) {
      const at = jug.av - k.av, du = k.u - jug.u;
      if (at > 0.8 && at < 9 && abs(du) < 2.6) des += (du >= 0 ? 1 : -1) * (2.9 - abs(du)) * 0.9 * sat((9 - at) / 2);
    }
    for (const h of peligros) {
      let ds = mod(h.s - s, P.L);
      if (ds < 24 && ds > 0.5) {
        const du = h.u - (P.lee("ln", h.s) + this.des);
        if (abs(du) < 2) des += (du > 0 ? -1 : 1) * 2.4 * (1 - ds / 28);
      }
    }
    this.des = amort(this.des, des, 2.4, dt);
    const L = 5 + v * mez(0.3, 0.36, n.err * 0.5), rv = v > 4 ? atan2(k.vy, k.vx) : k.rum, q2 = this.q ||= {}, gi = C.VIRA * k.p.giro * (1 - 0.4 * k.charco), mira = (d) => {
      const s2 = s + d, i2 = P.idx(s2), li2 = lim(P.lee("ln", s2) + this.des, -P.wl[i2] + 1.5, P.wr[i2] - 1.5);
      P.desde(s2, li2, q2);
      const dx = q2.x - k.x, dy = q2.y - k.y;
      return -2 * sin(giro(atan2(dy, dx) - rv)) / max(hypot(dx, dy), 4);
    };
    const li = lim(P.lee("ln", s + L) + this.des, -P.wl[P.idx(s + L)] + 1.5, P.wr[P.idx(s + L)] - 1.5), c1 = mira(L), an = giro(atan2(q2.y - k.y, q2.x - k.x) - k.rum), av = giro(atan2(q2.y - k.y, q2.x - k.x) - rv), wreq = c1 * v;
    let pide = c1;
    for (const f of [0.46, 0.62, 0.78]) {
      const c = mira(6 + v * f);
      if (abs(c) > abs(pide)) pide = c;
    }
    let dir = k.der ? lim((wreq * k.der / (lim(34 / v, 0.8, 1.45) * k.p.giro) - 1.02) / 0.86, -1, 1) * k.der : lim(-an * 3.2 - k.wr * 0.15, -1, 1);
    dir += ruido1(this.t * 1.7, this.sem + 5) * 0.1 * n.err;
    let ka = 0, sg = 0;
    for (let d = v * 0.1; d < v * 0.8; d += 4) {
      const c = P.lee("kl", s + d);
      if (abs(c) > abs(ka)) {
        ka = c;
        sg = d;
      }
    }
    const cu = -sign(ka), R6 = 1 / max(abs(ka), 1e-4), gr = C.VIRA * k.p.giro * 0.97, D = this.der ||= DER;
    let bot = 0, ese = 0;
    for (let d = sg + 14; d < sg + 78; d += 8) if (P.lee("kl", s + d) * ka < 0 && abs(P.lee("kl", s + d)) > 85e-4) ese = 1;
    if (!k.der && !k.aire && R6 < (ese ? v * v / gr * 0.96 : max(D.R, v * v / gr * 1.15)) && sg < v * (R6 < 34 ? D.i1 : D.i2) && !this.pd && v > 18 && abs(k.u - li) < 6) {
      this.pd = this.r() < n.der ? 1 : -1;
      if (this.pd < 0) this.pdT = 1.2;
    }
    if (this.pd > 0) {
      bot = 1;
      if (!k.der) {
        dir = lim(cu * max(0.45, abs(dir)), -1, 1);
        if ((this.pdE = (this.pdE || 0) + dt) > 0.5) {
          this.pd = 0;
          this.pdE = 0;
        }
      } else {
        this.pdE = 0;
        const s32 = s + v * D.v, q3 = P.desde(s32, lim(P.lee("ln", s32) + this.des, -P.wl[P.idx(s32)] + 1.5, P.wr[P.idx(s32)] - 1.5), this.q3 ||= {}), b3 = atan2(q3.y - k.y, q3.x - k.x), a3 = -(giro(b3 - k.rum) * (1 - D.m) + giro(b3 - atan2(k.vy, k.vx)) * D.m) * k.der, fal = min(...C.NIV.map((q4) => q4 > k.carga ? q4 - k.carga : 9));
        if (a3 < D.s && k.carga > 0.12 && (fal > D.f || a3 < D.s - 0.14) || a3 < -0.24 || sign(-av) !== k.der && abs(av) > 0.22) {
          bot = 0;
          this.pd = -1;
          this.pdT = D.t;
          this.ld = k.der;
        }
      }
    } else if (this.pd < 0) {
      this.pdT -= dt;
      if (this.pdT < 0 || cu === -this.ld && R6 < 60 && sg < v * 0.5 && !k.der) {
        this.pd = 0;
        this.ld = 0;
      }
    }
    if (k.aire && !k.hop && k.tAire > 0.12 && k.v0z > 1) {
      if (!this.tru) this.tru = this.r() < n.der * 0.9 ? 1 : -1;
      bot = this.tru > 0 && k.tAire > 0.16 ? 1 : 0;
    } else if (!k.aire) this.tru = 0;
    let fr = 0;
    for (let d = 6; d < v * v / 60 + 14; d += 5) {
      const c = abs(P.lee("kl", s + d)), vc = Math.sqrt((k.der || this.pd > 0 ? 62 : gr * 0.9) / max(c, 1e-4));
      if (v > vc + 1.2 && (v * v - vc * vc) / (2 * 31) > d - 8) {
        fr = 1;
        break;
      }
    }
    e.tope = !k.der && this.pd < 1 && v > 16 && abs(pide) * v * v > gi * 1.35 ? Math.sqrt(gi * 1.35 / abs(pide)) : 0;
    if (k.vel < 3 && !k.fin && k.tCarrera > 3) {
      this.atasco += dt;
      if (this.atasco > 1.2) {
        fr = 1;
        dir = -dir;
        if (this.atasco > 2.2) this.atasco = 0;
      }
    } else if (k.vel > 6) this.atasco = 0;
    this.dir = amort(this.dir, dir, 1 / max(n.reac, 0.02), dt);
    e.dir = lim(this.dir, -1, 1);
    e.bot = bot;
    e.freno = fr;
    if (jug) {
      const d = lim((k.av - jug.av) / 80, -1, n.afl || 1);
      k.factor = n.f * (1 - d * n.goma) * (1 + ruido1(this.t * 0.12, this.sem + 9) * 0.012 * n.err);
    } else k.factor = n.f;
    return e;
  }
};

// ../web/js/personajes.js
var H = (h, ore, x = []) => ({ hombro: h, ore, extras: x });
var ELENCO = [
  {
    id: "trasgu",
    n: "Trasgu",
    kart: "La Madreña",
    col: "#f03030",
    peso: 0.86,
    vel: 0.97,
    ace: 1.08,
    giro: 1.04,
    der: 1.06,
    voz: 1.45,
    anc: 0.92,
    lema: "Rompe la vajilla de noche y la carrera de día.",
    bio: "Duende casero, cojo y con la mano izquierda agujereada. Para echarlo hay que pedirle un imposible: ganarle, por ejemplo.",
    frases: ["¡Jejeje!", "¡Quita, ho!", "¡Pa casa!"],
    ...H(0.94, [[0.25, -0.015, 1.14], [0.655, -0.12, 1.35], 1.25], [["X1", "CAB", [0.078, -0.095, 1.67], [0.2, -0.187, 1.743], "cadena"], ["X2", "X1", [0.2, -0.187, 1.743], [0.367, -0.322, 1.618], "cadena"]])
  },
  {
    id: "xana",
    n: "Xana",
    kart: "La Fonte",
    col: "#ffb92a",
    peso: 0.84,
    vel: 0.98,
    ace: 1.05,
    giro: 1.09,
    der: 1.02,
    voz: 1.7,
    anc: 0.8,
    lema: "Sale al alba de San Xuan a peinarse. Hoy, a ganar.",
    bio: "Hada de las fuentes. Guarda madejas de oro bajo el agua y se peina con un peñe que hoy hace de alerón.",
    frases: ["¡Ay, probe!", "¡Alla vou!", "¡Qué guapu!"],
    ...H(0.8, [[0.235, -0.02, 1.115], [0.42, -0.11, 1.235], 0.6], [["X1", "CAB", [0, -0.34, 1.01], [0, -0.48, 0.63], "cadena"], ["X2", "X1", [0, -0.49, 0.61], [0, -0.68, 0.46], "cadena"]])
  },
  {
    id: "cuelebre",
    n: "Cuélebre",
    kart: "L'Ayalga",
    col: "#14b890",
    peso: 1.16,
    vel: 1.04,
    ace: 0.93,
    giro: 0.95,
    der: 0.98,
    voz: 0.7,
    anc: 1,
    lema: "Tien les ales pequeñes y el genio grande.",
    bio: "Serpiente con alas que custodia tesoros en las cuevas. Cuando envejece se va al mar; este aún es un guaje, y la corona no es suya.",
    frases: ["¡Grrrá!", "¡Ye mío!", "¡Fueu!"],
    ...H(0.93, [[0.19, -0.03, 1.19], [0.44, -0.14, 1.25], 0.9], [["X1", "TOR", [-0.14, -0.2, 0.86], [-0.4, -0.36, 1.14], "alaI"], ["X2", "X1", [-0.4, -0.36, 1.14], [-0.74, -0.52, 1.06], "puntaI"], ["X3", "TOR", [0.14, -0.2, 0.86], [0.4, -0.36, 1.14], "alaD"], ["X4", "X3", [0.4, -0.36, 1.14], [0.74, -0.52, 1.06], "puntaD"], ["X5", "CAD", [0, -0.55, 0.66], [0.06, -0.82, 0.8], "cadena"], ["X6", "X5", [0.06, -0.82, 0.8], [0.02, -1.1, 1.05], "cadena"], ["LEN", "MAN", [-4e-3, 0.335, 1.02], [-0.025, 0.408, 0.918], "cadena"]])
  },
  {
    id: "nuberu",
    n: "Nuberu",
    kart: "La Nubona",
    col: "#4a5af0",
    peso: 1.1,
    vel: 1.03,
    ace: 0.95,
    giro: 0.97,
    der: 1,
    voz: 0.62,
    anc: 1.12,
    lema: "Si llueve, ye cosa mía.",
    bio: "Señor de las tormentas. Viaja sentado en la nube, con chubasquero y un sombrerón que no se quita ni en la ducha.",
    frases: ["¡Truena!", "¡Al agua!", "¡Aire!"],
    ...H(1.06, [[0.262, -5e-3, 1.105], [0.32, -0.01, 1.13], 0.3], [["X1", "MAN", [0, 0.16, 0.88], [0, 0.2, 0.72], "cadena"], ["X2", "X1", [0, 0.19, 0.7], [0, 0.195, 0.52], "cadena"], ["X3", "CAB", [0.01, -0.164, 1.71], [0.11, -0.49, 1.79], "cadena"], ["X4", "CAB", [-0.2, 0.25, 1.015], [-0.262, 0.15, 1.135], "cadena"], ["X5", "CAB", [0.2, 0.25, 1.015], [0.262, 0.15, 1.135], "cadena"]])
  },
  {
    id: "busgosu",
    n: "Busgosu",
    kart: "El Tueru",
    col: "#8ac83a",
    peso: 1.2,
    vel: 1.02,
    ace: 0.94,
    giro: 0.94,
    der: 0.97,
    voz: 0.55,
    anc: 1.24,
    hierba: 1,
    lema: "El monte ye de quien lu cuida.",
    bio: "Guardián del bosque, medio hombre y medio cabra. Lleva un raitán de copiloto y en la hierba no hay quien lo pare.",
    frases: ["¡Beeee!", "¡Fuera!", "¡Al monte!"],
    ...H(1.22, [[0.245, -0.015, 1.185], [0.5, -0.075, 1.03], 0.8], [["X2", "CAD", [0, -0.24, 0.5], [0, -0.45, 0.64], "cadena"], ["X3", "CAB", [-0.215, 0.01, 1.495], [-0.215, 0.01, 1.64], "pajaro"]])
  },
  {
    id: "dianu",
    n: "Diañu Burlón",
    kart: "El Tonel",
    col: "#e0249a",
    peso: 0.94,
    vel: 1,
    ace: 1.02,
    giro: 1.02,
    der: 1.1,
    voz: 1.1,
    anc: 0.9,
    lema: "Te presta el sitio… y te lo quita.",
    bio: "Diablo menor y bromista: se vuelve caballo, cabra o niño para reírse de quien vuelve de la romería.",
    frases: ["¡Ja, ja!", "¡Picaste!", "¡Caisti!"],
    ...H(0.94, [[0.22, -0.01, 1.145], [0.5, -0.11, 1.315], 1.05], [["X1", "CAD", [0, -0.22, 0.47], [0.04, -0.44, 0.48], "cadena"], ["X2", "X1", [0.04, -0.44, 0.48], [0.1, -0.62, 0.66], "cadena"], ["X3", "X2", [0.119, -0.72, 0.87], [0.055, -0.79, 1.1], "cadena"], ["X4", "CAB", [-0.27, -0.08, 1.52], [-0.16, -0.49, 1.8], "cadena"], ["LEN", "MAN", [0.045, 0.28, 0.985], [0.06, 0.318, 0.875], "cadena"]])
  },
  {
    id: "ventolin",
    n: "Ventolín",
    kart: "La Gaita",
    col: "#3fb8f0",
    peso: 0.8,
    vel: 0.96,
    ace: 1.1,
    giro: 1.07,
    der: 1.03,
    voz: 1.9,
    anc: 0.8,
    aire: 1,
    lema: "Lleva suspiros de amor; hoy lleva prisa.",
    bio: "Espíritu del viento bueno. Vuela más que nadie en los saltos. Y su motor suena a gaita: lo ye.",
    frases: ["¡Yiiija!", "¡Volando!", "¡Fiuuu!"],
    ...H(0.82, [[0.24, -0.01, 1.095], [0.39, -0.08, 1.205], 0.7], [["X1", "TOR", [-0.1, -0.17, 0.84], [-0.3, -0.26, 1.02], "alaI"], ["X2", "X1", [-0.3, -0.26, 1.02], [-0.6, -0.4, 1.2], "puntaI"], ["X3", "TOR", [0.1, -0.17, 0.84], [0.3, -0.26, 1.02], "alaD"], ["X4", "X3", [0.3, -0.26, 1.02], [0.6, -0.4, 1.2], "puntaD"], ["X5", "CAB", [0, -0.06, 1.55], [0.03, -0.105, 1.735], "cadena"], ["X6", "TOR", [0.06, -0.12, 0.88], [0.12, -0.38, 0.93], "cadena"], ["X7", "X6", [0.12, -0.38, 0.93], [0.16, -0.7, 0.88], "cadena"]])
  },
  {
    id: "guaxa",
    n: "La Guaxa",
    kart: "El Pote",
    col: "#9a4af0",
    peso: 1,
    vel: 1.01,
    ace: 1,
    giro: 1,
    der: 1,
    voz: 1.25,
    anc: 1,
    lema: "Un solo diente, pero bien afilado.",
    bio: "Bruja vieja que entra por el ojo de la cerradura. Corre dentro de un pote de fabada que nunca se enfría.",
    frases: ["¡Ñaca!", "¡Al pote!", "¡Jiii!"],
    ...H(0.92, [[0.225, -0.01, 1.115], [0.455, -0.095, 1.175], 0.8], [["X1", "CAB", [0.05, 0.06, 1.53], [0.17, 0.065, 1.63], "cadena"], ["X4", "CAB", [-0.05, 0.06, 1.53], [-0.17, 0.065, 1.63], "cadena"], ["X2", "CAD", [0, -0.2, 0.66], [0, -0.42, 0.5], "cadena"], ["X3", "X2", [0, -0.42, 0.5], [0.03, -0.64, 0.42], "cadena"]])
  }
];
var B = Object.fromEntries(["CHA", "VOL", "RDI", "RDD", "RTI", "RTD", "CAD", "TOR", "CAB", "BI", "AI", "BD", "AD", "PI", "EI", "PD", "ED", "X1", "X2", "X3", "X4", "X5", "X6", "X7", "CJI", "CJD", "MAN", "ORI", "ORD", "LEN"].map((k, i) => [k, i]));
var NHU = 30;
var EJES = { RDI: [-0.665, 0.72, 0.3], RDD: [0.665, 0.72, 0.3], RTI: [-0.695, -0.62, 0.335], RTD: [0.695, -0.62, 0.335], VOL: [0, 0.455, 0.762] };
function pose(p) {
  const h = p.hombro;
  return { CAD: [0, -0.09, 0.47], TOR: [0, -0.07, 0.6], CAB: [0, -0.035, 0.95], BI: [-0.215 * h, -0.04, 0.785], AI: [-0.345 * h, 0.13, 0.62], BD: [0.215 * h, -0.04, 0.785], AD: [0.345 * h, 0.13, 0.62], MI: [-0.16, 0.415, 0.752], MD: [0.16, 0.415, 0.752], PI: [-0.105, -0.02, 0.44], EI: [-0.165, 0.3, 0.52], PD: [0.105, -0.02, 0.44], ED: [0.165, 0.3, 0.52], FI: [-0.14, 0.58, 0.36], FD: [0.14, 0.58, 0.36], CJI: [-0.11, 0.24, 1.33], CJD: [0.11, 0.24, 1.33], MAN: [0, -0.02, 1.05], LEN: [0, 0.12, 0.97], ORI: [-p.ore[0][0], p.ore[0][1], p.ore[0][2]], ORD: p.ore[0] };
}
var CON = { trasgu: "el Trasgu", xana: "la Xana", cuelebre: "el Cuélebre", nuberu: "el Nuberu", busgosu: "el Busgosu", dianu: "el Diañu Burlón", ventolin: "el Ventolín", guaxa: "la Guaxa", a: (id) => ("a " + CON[id]).replace(/^a el /, "al ").replace(" Burlón", ""), de: (id) => ("de " + CON[id]).replace(/^de el /, "del "), El: (id) => (CON[id][0].toUpperCase() + CON[id].slice(1)).replace(" Burlón", "") };

// ../web/js/anima.js
init_base();
var I3 = () => [1, 0, 0, 0, 1, 0, 0, 0, 1];
var mm = (a2, b) => [a2[0] * b[0] + a2[1] * b[3] + a2[2] * b[6], a2[0] * b[1] + a2[1] * b[4] + a2[2] * b[7], a2[0] * b[2] + a2[1] * b[5] + a2[2] * b[8], a2[3] * b[0] + a2[4] * b[3] + a2[5] * b[6], a2[3] * b[1] + a2[4] * b[4] + a2[5] * b[7], a2[3] * b[2] + a2[4] * b[5] + a2[5] * b[8], a2[6] * b[0] + a2[7] * b[3] + a2[8] * b[6], a2[6] * b[1] + a2[7] * b[4] + a2[8] * b[7], a2[6] * b[2] + a2[7] * b[5] + a2[8] * b[8]];
var mv = (a2, v) => [a2[0] * v[0] + a2[1] * v[1] + a2[2] * v[2], a2[3] * v[0] + a2[4] * v[1] + a2[5] * v[2], a2[6] * v[0] + a2[7] * v[1] + a2[8] * v[2]];
var rx = (a2) => {
  const c = cos(a2), s = sin(a2);
  return [1, 0, 0, 0, c, -s, 0, s, c];
};
var ry = (a2) => {
  const c = cos(a2), s = sin(a2);
  return [c, 0, s, 0, 1, 0, -s, 0, c];
};
var rz = (a2) => {
  const c = cos(a2), s = sin(a2);
  return [c, -s, 0, s, c, 0, 0, 0, 1];
};
var d3 = (a2, b) => [a2[0] - b[0], a2[1] - b[1], a2[2] - b[2]];
var s3 = (a2, b, k = 1) => [a2[0] + b[0] * k, a2[1] + b[1] * k, a2[2] + b[2] * k];
var l3 = (a2) => hypot(a2[0], a2[1], a2[2]);
var u3 = (a2) => {
  const l = l3(a2) || 1;
  return [a2[0] / l, a2[1] / l, a2[2] / l];
};
var x3 = (a2, b) => [a2[1] * b[2] - a2[2] * b[1], a2[2] * b[0] - a2[0] * b[2], a2[0] * b[1] - a2[1] * b[0]];
var p3 = (a2, b) => a2[0] * b[0] + a2[1] * b[1] + a2[2] * b[2];
var floor3 = Math.floor;
function lleva(a2, b) {
  a2 = u3(a2);
  b = u3(b);
  const v = x3(a2, b), c = p3(a2, b);
  if (c < -0.9995) return rx(PI);
  const k = 1 / (1 + c), [x, y, z] = v;
  return [c + x * x * k, x * y * k - z, x * z * k + y, x * y * k + z, c + y * y * k, y * z * k - x, x * z * k - y, y * z * k + x, c + z * z * k];
}
var PALOS = [[0, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1], [3, 5, 1], [4, 6, 1], [0, 7, 1], [0, 8, 1], [7, 9, 1], [8, 10, 1], [0, 2, 0.5], [3, 4, 0.35], [7, 8, 0.35], [2, 3, 0.12], [2, 4, 0.12], [1, 7, 0.15], [1, 8, 0.15]];
var Anima = class {
  constructor(p, i) {
    this.p = p;
    this.i = i;
    const P = this.P = pose(p);
    this.piv = Array.from({ length: NHU }, () => [0, 0, 0]);
    for (const k in EJES) this.piv[B[k]] = EJES[k];
    for (const k in P) if (B[k] !== void 0) this.piv[B[k]] = P[k];
    for (const [h, , pv] of p.extras) this.piv[B[h]] = pv;
    this.M = new Float32Array(NHU * 12);
    this.R = Array.from({ length: NHU }, I3);
    this.X = Array.from({ length: NHU }, () => [0, 0, 0]);
    const w = 1 / sqrt(p.peso);
    this.mAl = new Muelle(1.7 * w, 0.42, 0.5);
    this.mCa = new Muelle(1.9 * w, 0.4, 0.3);
    this.mTo = new Muelle(1.35 * w, 0.34, -0.4);
    this.mTc = new Muelle(1.6 * w, 0.36, -0.3);
    this.mCz = new Muelle(2.1 * w, 0.45, 0.2);
    this.mCg = new Muelle(2.4 * w, 0.7, 0);
    this.mSq = new Muelle(3.1 * w, 0.26, 0);
    this.mZ = new Muelle(2.6 * w, 0.32, 0);
    this.mVo = new Muelle(4.2, 0.62, 0.6);
    this.mGr = new Muelle(1.5 * w, 0.5, 0.4);
    this.cad = p.extras.filter((e) => e[4] === "cadena").map(([h, pa, a2, b]) => ({ h: B[h], pa: B[pa], a: a2, b, L: l3(d3(b, a2)), dir: d3(b, a2), q: null, qa: null }));
    this.alas = p.extras.filter((e) => /^(ala|punta)/.test(e[4]));
    this.paj = p.extras.find((e) => e[4] === "pajaro");
    this.cara = new Float32Array([1.3, 1.3, 0, -1.3, 0, 0, 1, 0, 0, 0, 0, 0]);
    this.mCe = new Muelle(4.2, 0.42, 0.8);
    this.mCi = new Muelle(3.8, 0.5, 0.5);
    this.mBo = new Muelle(5.2, 0.38, 1);
    this.mPu = new Muelle(3, 0.5, 0, 1);
    this.mOI = new Muelle(3.1 * w, 0.16, -0.6);
    this.mOD = new Muelle(3.3 * w, 0.16, -0.6);
    this.mOv = new Muelle(2.7 * w, 0.18, -0.4);
    this.ojo = [0, 0];
    this.vis = [0, 0];
    this.tvis = 0;
    this.lid = [1.3, 1.3];
    this.haba = 0;
    this.asus = 0;
    this.salP = 0;
    this.t = i * 1.7;
    this.par = 2 + i * 0.37;
    this.gesto = null;
    this.tg = 0;
    this.rue = [0, 0, 0, 0];
    this.sus = [0, 0, 0, 0];
    this.trapo = null;
    this.vuelta = 1;
    this.mira = 0;
    this.az = hash(i, 77) * 100;
  }
  haz(g3, dur = 1, v = Math.random()) {
    if (this.gesto && this.gesto.n === "fin") return;
    this.gesto = { n: g3, d: dur, v };
    this.tg = 0;
  }
  // k: estado del kart ya interpolado; dt: tiempo de juego
  paso(k, dt, pista2) {
    this.t += dt;
    const { p, P } = this, t = this.t, R6 = this.R, X = this.X, piv = this.piv;
    const fw = [cos(k.rum), sin(k.rum), 0], up = k.nor, ri = u3(x3(fw, up)), fo = x3(up, ri), K = [ri[0], fo[0], up[0], ri[1], fo[1], up[1], ri[2], fo[2], up[2]];
    this.K = K;
    const pk = [k.x, k.y, k.z];
    this.pk = pk;
    const v = k.vel, vn = v / 38, aire = k.aire ? 1 : 0;
    const vib = (sin(t * 71 + this.az) * 0.6 + sin(t * 113)) * 22e-4 * (1 + 3 * k.vib * vn) * (k.para ? 0.5 : 1);
    const roll = this.mAl.paso(lim(k.acL * 36e-4, -0.17, 0.17) + k.rolX, dt), pit = this.mCa.paso(lim(-k.acF * 32e-4, -0.13, 0.15) + k.pitX + aire * 0.02, dt), sq = this.mSq.paso(k.squ, dt), bz = this.mZ.paso(k.reb, dt), gx = k.giroX || 0;
    const e = lim(1 + sq, 0.62, 1.4), eh = 1 / sqrt(e), Rc = mm(mm(rz(gx), rx(pit + (k.volX || 0))), ry(roll + (k.volY || 0)));
    this.esc = [eh, eh, e];
    R6[0] = Rc;
    X[0] = [0, 0, bz + vib + (k.salto || 0)];
    const enC = (h, pv, pa) => {
      const o2 = d3(pv, piv[pa] || [0, 0, 0]);
      X[h] = s3(X[pa], mv(R6[pa], pa === 0 ? [o2[0] * eh, o2[1] * eh, o2[2] * e] : o2));
    };
    piv[0] = [0, 0, 0.25];
    X[0] = s3(X[0], [0, 0, 0.25]);
    const dir = lim(k.dir * 0.52, -0.62, 0.62);
    for (let q2 = 0; q2 < 4; q2++) {
      const h = 2 + q2, de = q2 < 2, r = de ? 0.3 : 0.335;
      this.rue[q2] = (this.rue[q2] + k.vf * dt / r * (k.patina && !de ? 1.5 : 1)) % TAU;
      const a2 = EJES[["RDI", "RDD", "RTI", "RTD"][q2]], ob = aire ? -0.1 : k.sus[q2];
      this.sus[q2] = amort(this.sus[q2], ob, aire ? 9 : 26, dt);
      R6[h] = mm(mm(rz(gx), rz(de ? -dir : 0)), rx(-this.rue[q2]));
      if (!(q2 & 1)) R6[h] = mm(R6[h], rz(PI));
      X[h] = mv(rz(gx), [a2[0], a2[1], a2[2] + this.sus[q2] + (k.salto || 0)]);
      if (k.volX || k.volY) {
        const q3 = mv(mm(rx(k.volX || 0), ry(k.volY || 0)), d3(a2, [0, 0, 0.3]));
        X[h] = s3(q3, [0, 0, 0.3 + (k.salto || 0)]);
        R6[h] = mm(mm(rx(k.volX || 0), ry(k.volY || 0)), R6[h]);
      }
    }
    const vo = this.mVo.paso(k.dir * 1.25, dt);
    enC(1, piv[1], 0);
    const inc = rx(-0.62), incT = rx(0.62);
    R6[1] = mm(R6[0], mm(mm(inc, ry(vo)), incT));
    let g3 = this.gesto, gk = 0;
    if (g3) {
      this.tg += dt;
      const f = this.tg / g3.d;
      gk = g3.n === "fin" ? paso(0, 0.25, this.tg) : paso(0, 0.16, f) * paso(1, 0.78, f);
      if (f >= 1 && g3.n !== "fin") {
        this.gesto = null;
        g3 = null;
      }
    }
    const dro = k.der ? k.der * 0.16 : 0, lt = this.mTo.paso(lim(-k.acL * 6e-3, -0.42, 0.42) - dro, dt), ct = this.mTc.paso(lim(k.acF * 5e-3, -0.3, 0.34) + (k.turbo ? -0.16 : 0) + aire * 0.1, dt), gc = this.mCg.paso(lim(-k.dir * 0.55 + k.mira * 1, -1.25, 1.25), dt), lc = this.mCz.paso(-lt * 0.75 - roll, dt), gt = this.mGr.paso(-k.dir * 0.2, dt), res = sin(t * 2.1 + this.i) * 0.012;
    let tor = mm(mm(rz(gt), ry(lt)), rx(ct + res)), cab = mm(mm(rz(gc), ry(lc)), rx(-ct * 0.7 + res * 1.5 + (k.susto || 0))), brI = null, brD = null, piA = 0, alz = 0;
    if (g3) {
      const s = g3.v < 0.5 ? -1 : 1, o2 = sin(this.tg * 13), w = this.tg;
      if (g3.n === "puño") {
        brD = [0.55, 0.2 + 0.05 * o2, 1.38 + 0.1 * abs(o2)];
        tor = mm(tor, ry(-0.12 * gk));
      } else if (g3.n === "alegria" || g3.n === "fin" && k.gana) {
        brI = [-0.62, 0.06 + 0.06 * o2, 1.36 + 0.13 * o2];
        brD = [0.62, 0.06 - 0.06 * o2, 1.36 - 0.13 * o2];
        tor = mm(tor, mm(rx(-0.14 * gk), ry(0.12 * gk * sin(w * 6.5))));
        cab = mm(cab, mm(rx(0.16 * gk), rz(0.3 * gk * sin(w * 3.3))));
        alz = 0.07 * abs(sin(w * 6.5));
      } else if (g3.n === "fin") {
        brI = [-0.37, 0.17, 1.03];
        brD = [0.37, 0.17, 1.03];
        tor = mm(tor, rx(-0.12 * gk));
        cab = mm(cab, mm(rx(-0.1 * gk), rz(0.2 * sin(w * 4))));
      } else if (g3.n === "superman") {
        tor = mm(tor, rx(0.75 * gk));
        piA = 1.35 * gk;
        alz = 0.24 * gk;
      } else if (g3.n === "aguila") {
        brI = [-0.7, -0.02, 1.02 + 0.1 * o2];
        brD = [0.7, -0.02, 1.02 + 0.1 * o2];
        tor = mm(tor, rx(-0.3 * gk));
        alz = 0.1 * gk;
      } else if (g3.n === "saludo") {
        const q2 = [0.56 + 0.07 * o2, 0.12, 1.32];
        s > 0 ? brD = q2 : brI = [-q2[0], q2[1], q2[2]];
        tor = mm(tor, ry(s * -0.08 * gk));
        cab = mm(cab, mm(rz(s * -0.06 * gk), ry(s * 0.18 * gk)));
      } else if (g3.n === "lanza") {
        const f = this.tg / g3.d;
        brD = f < 0.35 ? [0.42, -0.36, 1.22] : [0.26, 0.74, 1.1];
        tor = mm(tor, mm(rz(f < 0.35 ? -0.5 * gk : 0.35 * gk), rx(f < 0.35 ? -0.18 : 0.28 * gk)));
      } else if (g3.n === "golpe") {
        tor = mm(tor, mm(rx(0.42 * gk * g3.v), ry((g3.v - 0.5) * 0.9 * gk)));
        cab = mm(cab, mm(rz(sin(w * 16) * 0.55 * gk), rx(0.3 * gk)));
        brI = [-0.46, 0.16, 1.05 + 0.1 * o2];
        brD = [0.46, 0.16, 1.05 - 0.1 * o2];
      } else if (g3.n === "espera") {
        cab = mm(cab, rz(sin(w * 1.7) * 0.4));
      }
    }
    const cuelga = (h, pa, r) => {
      enC(h, piv[h], pa);
      R6[h] = mm(R6[pa], r);
    };
    cuelga(6, 0, rx(piA * 0.55));
    X[6][2] += alz;
    cuelga(7, 6, mm(rx(-piA * 0.55), tor));
    cuelga(8, 7, cab);
    const mira3 = [1, 1, 1];
    for (const [a2, b, f] of [[13, 14, "FI"], [15, 16, "FD"]]) {
      cuelga(a2, 6, rx(-piA * 0.9));
      cuelga(b, a2, rx(piA * 0.4));
    }
    const aro = (s) => {
      const m = s < 0 ? P.MI : P.MD, o2 = d3(m, piv[1]);
      return s3(X[1], mv(R6[1], o2));
    };
    for (const [s, hb, ha, br] of [[-1, 9, 10, brI], [1, 11, 12, brD]]) {
      cuelga(hb, 7, I3());
      const S2 = X[hb], c0 = s < 0 ? P.BI : P.BD, e0 = s < 0 ? P.AI : P.AD, m0 = s < 0 ? P.MI : P.MD, a2 = l3(d3(e0, c0)), b = l3(d3(m0, e0));
      let T2 = aro(s);
      if (br) {
        const q2 = s3(X[6], mv(R6[0], d3(br, piv[6])));
        T2 = [mez(T2[0], q2[0], gk), mez(T2[1], q2[1], gk), mez(T2[2], q2[2], gk)];
      }
      let D = d3(T2, S2), L = l3(D);
      const Lm = lim(L, abs(a2 - b) + 0.02, a2 + b - 4e-3);
      D = u3(D);
      const ca = lim((a2 * a2 + Lm * Lm - b * b) / (2 * a2 * Lm), -1, 1), h = a2 * sqrt(1 - ca * ca), pista_ = mv(R6[7], br ? [s * 0.8, -0.55, -0.35] : [s * 0.75, -0.25, -0.62]), n = u3(s3(pista_, D, -p3(pista_, D))), E2 = s3(s3(S2, D, a2 * ca), n, h), Hh = s3(S2, D, Lm);
      R6[hb] = mm(lleva(mv(R6[7], d3(e0, c0)), d3(E2, S2)), R6[7]);
      X[ha] = E2;
      R6[ha] = mm(lleva(mv(R6[hb], d3(m0, e0)), d3(Hh, E2)), R6[hb]);
    }
    for (let h = 0; h < NHU; h++) {
      X[h] = s3(pk, mv(K, X[h]));
      R6[h] = mm(K, R6[h]);
    }
    if (this.trapo) this.pasoTrapo(k, dt, pista2);
    this.rostro(k, dt, vn, aire, roll, bz);
    this.flecos(k, dt, K, aire, vn);
    const M = this.M;
    for (let h = 0; h < NHU; h++) {
      const r = R6[h], q2 = piv[h], o2 = h * 12;
      let a2 = r;
      if (h === 0) a2 = [r[0] * eh, r[1] * eh, r[2] * e, r[3] * eh, r[4] * eh, r[5] * e, r[6] * eh, r[7] * eh, r[8] * e];
      const T2 = X[h];
      for (let f = 0; f < 3; f++) {
        M[o2 + f * 4] = a2[f * 3];
        M[o2 + f * 4 + 1] = a2[f * 3 + 1];
        M[o2 + f * 4 + 2] = a2[f * 3 + 2];
        M[o2 + f * 4 + 3] = T2[f] - (a2[f * 3] * q2[0] + a2[f * 3 + 1] * q2[1] + a2[f * 3 + 2] * q2[2]);
      }
    }
    return M;
  }
  // ---- la cara: qué siente según lo que pasa, y con eso los ojos, las cejas, la boca y las orejas ----
  rostro(k, dt, vn, aire, roll, bz) {
    const R6 = this.R, X = this.X, C2 = this.cara, g3 = this.gesto && this.gesto.n, t = this.t, mar = !!this.trapo || k.tromp > 0;
    this.asus = max(0, this.asus - dt);
    this.haba = max(0, this.haba - dt);
    if (g3 === "golpe") this.asus = max(this.asus, 0.5);
    let e;
    if (mar) e = [1.3, 0, -1.3, 0.03, -0.35, 0.34, 1, 2];
    else if (g3 === "fin") e = k.gana ? [1.3, 0, -0.75, 0.026, -0.15, 0.3 + 0.1 * sin(t * 15), 1.05, sin(t * 1.9) > -0.2 ? 1 : 0] : [0.42, -0.55, -1.3, 0.01, -0.75, -0.05, 1.15, 0];
    else if (this.asus > 0) e = [1.3, 0, -1.3, 0.038, -0.25, 0.36, 0.55, 0];
    else if (k.folixa > 0) e = [1.3, 0, -1.3, 0.03, -0.1, 0.3 + 0.08 * sin(t * 17), 1, 3];
    else if (g3 === "alegria") e = [1.3, 0, -0.7, 0.028, -0.15, 0.3 + 0.1 * sin(t * 14), 1.1, 1];
    else if (g3 === "puño") e = [0.62, 0.45, -1, -0.014, 0.5, 0.24 + 0.1 * abs(sin(t * 12)), 0.85, 0];
    else if (g3 === "lanza") e = [0.75, 0.35, -1, -8e-3, 0.35, 0.28, 0.85, 0];
    else if (aire && !k.hop) e = [1.3, 0, -1.3, 0.034, -0.1, 0.32, 0.72, 0];
    else if (k.turbo) e = [1.3, 0.05, -1.05, 0.02, 0.12, 0.3 + 0.04 * sin(t * 31), 0.8, 0];
    else if (k.der) e = [0.66, 0.28, -0.92, -8e-3, 0.38, 0.06, 0.95, 0];
    else if (g3 === "saludo") e = [1.3, 0, -1, 0.026, -0.12, 0.22 + 0.08 * sin(t * 9), 1.1, 0];
    else e = [1.3, 0, -1.3, 4e-3 * sin(t * 0.9), 0.04 * sin(t * 0.53), 0.015 * sin(t * 1.3), 1 + 0.05 * sin(t * 0.7), 0];
    if (this.haba > 0) e[5] = max(e[5], 0.1) + 0.16 * abs(sin(t * 21)) * min(1, this.haba * 5);
    this.tvis -= dt;
    if (this.tvis < 0) {
      this.tvis = 0.5 + hash(t * 31, this.i) * 1.9;
      const q2 = hash(t * 17, this.i + 3);
      this.vis = q2 < 0.45 ? [0, 0] : [(hash(t * 13, this.i) - 0.5) * 0.62, (hash(t * 11, this.i) - 0.5) * 0.34];
    }
    const re = 1 - min(1, vn * 1.2), vx = lim(k.dir * 0.3 + (k.mira || 0) * -0.5 + this.vis[0] * (0.35 + 0.65 * re), -0.34, 0.34), vz = lim(this.vis[1] * (0.3 + 0.7 * re) + (aire ? -0.12 : 0), -0.2, 0.2);
    this.ojo[0] = amort(this.ojo[0], vx, 22, dt);
    this.ojo[1] = amort(this.ojo[1], vz, 22, dt);
    this.par -= dt;
    if (this.par < -0.2) this.par = 1.3 + hash(t * 60, this.i) * 3.4 * (hash(t * 7, 5) < 0.2 ? 0.05 : 1);
    const ci = this.par < 0 ? paso(0, -0.07, this.par) * paso(-0.2, -0.1, this.par) : 0, gu = g3 === "saludo" ? paso(0.35, 0.45, this.tg) * paso(1.15, 1, this.tg) : 0;
    for (let i = 0; i < 2; i++) {
      const c = e[7] ? 0 : max(ci, i === 1 ? gu : 0);
      this.lid[i] = amort(this.lid[i], e[0], 16, dt);
      C2[i] = mez(min(this.lid[i], 1.12), -0.44, c);
    }
    C2[2] = amort(C2[2], e[1], 14, dt);
    C2[3] = mez(amort(this.baj ?? -1.3, e[2], 14, dt), -0.52, max(ci, 0));
    this.baj = amort(this.baj ?? -1.3, e[2], 14, dt);
    C2[4] = this.ojo[0];
    C2[5] = this.ojo[1];
    C2[6] = max(0.3, this.mPu.paso(e[6], dt));
    C2[7] = e[7];
    C2[8] = t % 1e3;
    C2[9] = gu;
    const ce = this.mCe.paso(e[3], dt), ci2 = this.mCi.paso(e[4], dt), bo = max(-0.06, this.mBo.paso(e[5], dt)), cb = X[8], Rc = R6[8], pone = (h, r, o2) => {
      const q2 = d3(this.piv[h], this.piv[8]);
      X[h] = s3(cb, mv(Rc, o2 ? s3(q2, o2) : q2));
      R6[h] = mm(Rc, r);
    };
    const gp = max(ci, 0) * -0.012;
    pone(24, ry(ci2 * 0.62), [0, 0, ce + gp + 0.01 * gu]);
    pone(25, ry(-ci2 * 0.62), [0, 0, ce + gp - 0.02 * gu]);
    pone(26, rx(-bo));
    X[29] = s3(X[26], mv(R6[26], d3(this.piv[29], this.piv[26])));
    R6[29] = R6[26];
    const f = this.p.ore[2], tri = g3 === "fin" && !k.gana ? 0.55 : 0, ar = this.asus > 0 || g3 === "alegria" ? -0.28 : 0, atr = (vn * 0.42 + (k.turbo ? 0.16 : 0)) * f, tem = sin(t * 27 + this.az) * 0.035 * vn, v = this.mOv.paso(bz * 2.4 + tri + ar, dt), oi = this.mOI.paso(roll * 1.6, dt), od = this.mOD.paso(roll * 1.6, dt);
    pone(27, mm(rz(atr + tem), ry(-(v + tem) * f + oi * f)), null);
    pone(28, mm(rz(-atr + tem), ry((v - tem) * f + od * f)), null);
    if (this.paj) {
      const [h, pa, a2] = this.paj, H2 = B[h], Q = B[pa];
      this.salP = max(0, this.salP - dt);
      if (this.salP <= 0) this.salP = 0.5 + hash(t * 19, 4) * 1.8;
      const q2 = this.salP < 0.22 ? sin(this.salP / 0.22 * PI) : 0, al = 0.035 * q2 + max(0, bz) * 0.5 + (aire ? 0.1 : 0) + (mar ? 0.22 + 0.08 * sin(t * 9) : 0), A = s3(X[Q], mv(R6[Q], d3(a2, this.piv[Q])));
      X[H2] = s3(A, mv(R6[Q], [0, 0, al]));
      R6[H2] = mm(R6[Q], mm(rz(0.5 * sin(floor3(t * 0.8) * 2.4) + (mar ? t * 9 : 0)), rx(q2 * 0.25)));
    }
  }
  // gorros, melenas, barbas, rabos y bufandas: cadenas con inercia, gravedad y viento. Alas, con aleteo.
  flecos(k, dt, K, aire, vn) {
    const R6 = this.R, X = this.X, vi = mv(K, [0, 1, 0]), n = max(1, Math.ceil(dt / 85e-4)), h = dt / n;
    for (const c of this.cad) {
      const pa = c.pa, A = s3(X[pa], mv(R6[pa], d3(c.a, this.piv[pa]))), Rp = R6[pa], rep = s3(A, mv(Rp, c.dir));
      X[c.h] = A;
      if (!c.q || l3(d3(c.q, A)) > 3) {
        c.q = rep.slice();
        c.qa = rep.slice();
        c.A = A;
      }
      const A0 = c.A || A;
      c.A = A;
      for (let q2 = 0; q2 < n; q2++) {
        const f = (q2 + 1) / n, Af = [mez(A0[0], A[0], f), mez(A0[1], A[1], f), mez(A0[2], A[2], f)], rp = s3(Af, mv(Rp, c.dir)), v = d3(c.q, c.qa);
        c.qa = c.q.slice();
        const am = exp(-3.4 * h), ond = sin(this.t * 11 + c.h * 1.9) * 0.5 + sin(this.t * 17.3 + c.h) * 0.35;
        let nq = s3(c.q, v, am);
        nq = s3(nq, vi, -k.vel * 0.55 * h * h * 9 * c.L);
        nq[2] -= 7.5 * h * h * (c.L > 0.15 ? 1 : 0.6);
        nq = s3(nq, mv(K, [ond * vn, 0, ond * vn * 0.6]), h * h * 26);
        nq = s3(nq, d3(rp, nq), 1 - exp(-(6.5 + 5 * (1 - vn)) * h));
        let D = d3(nq, Af);
        const l = l3(D) || 1;
        nq = s3(Af, D, c.L / l);
        const rd = u3(d3(rp, Af)), cd = p3(u3(d3(nq, Af)), rd);
        if (cd < 0.15) nq = s3(nq, d3(rp, nq), 0.25);
        c.q = nq;
      }
      R6[c.h] = mm(lleva(mv(Rp, c.dir), d3(c.q, A)), Rp);
    }
    if (this.alas.length) {
      const fr = this.p.id === "ventolin" ? 3.1 : 2.2, am = aire ? 0.62 : 0.1 + 0.1 * vn, ab = aire ? -0.42 : 0.18, f = this.t * TAU * (aire ? fr : fr * 0.8);
      for (const [h2, pa, a2, b, cl] of this.alas) {
        const H2 = B[h2], Q = B[pa], s = cl.endsWith("I") ? -1 : 1, ex = cl.startsWith("punta"), an = s * ((ab + am * sin(f - (ex ? 0.9 : 0))) * (ex ? 1.15 : 1));
        X[H2] = s3(X[Q], mv(R6[Q], d3(a2, this.piv[Q])));
        R6[H2] = mm(R6[Q], mm(ry(an), rz(s * (aire ? 0.28 : -0.16) * (ex ? 0.7 : 1))));
      }
    }
  }
  // ---- muñeco de trapo: once puntos unidos por palos (Verlet), con suelo, rozamiento y barreras ----
  sale(k, imp, pista2) {
    const R6 = this.R, X = this.X, P = this.P, pt = (h2, q2) => s3(X[h2], mv(R6[h2], d3(q2, this.piv[h2]))), Q = [pt(6, P.CAD), pt(7, [0, -0.05, 0.78]), pt(8, [0, 0.02, 1.16]), pt(9, P.AI), pt(11, P.AD), pt(10, P.MI), pt(12, P.MD), pt(13, P.EI), pt(15, P.ED), pt(14, P.FI), pt(16, P.FD)], rep = [P.CAD, [0, -0.05, 0.78], [0, 0.02, 1.16], P.AI, P.AD, P.MI, P.MD, P.EI, P.ED, P.FI, P.FD], g3 = [imp[0] * 0.3 + (hash(this.t * 99, 1) - 0.5) * 7, imp[1] * 0.3 + (hash(this.t * 99, 2) - 0.5) * 7, (hash(this.t * 99, 3) - 0.5) * 9], c = Q[1], h = 1 / 120;
    this.trapo = { t: 0, d: 1.35, pr: h, Q: Q.map((q2) => {
      const r = d3(q2, c), w = x3(g3, r), v = s3(imp, w);
      return { p: q2.slice(), a: s3(q2, v, -h), r: 0.1 };
    }), L: PALOS.map(([a2, b, d]) => [a2, b, l3(d3(rep[a2], rep[b])), d]), i: k.idx, golpes: 0 };
    this.trapo.Q[2].r = 0.24;
    this.trapo.Q[0].r = 0.15;
    this.trapo.Q[1].r = 0.16;
  }
  pasoTrapo(k, dt, pista2) {
    const T2 = this.trapo, h = 1 / 120;
    T2.t += dt;
    T2.ac = (T2.ac || 0) + min(dt, 0.05);
    while (T2.ac > h) {
      T2.ac -= h;
      for (const q3 of T2.Q) {
        const v = d3(q3.p, q3.a), am = 0.9985;
        q3.a = q3.p.slice();
        q3.p = [q3.p[0] + v[0] * am, q3.p[1] + v[1] * am, q3.p[2] + v[2] * am - 21 * h * h];
      }
      for (let it = 0; it < 5; it++) {
        for (const [a2, b, L, d] of T2.L) {
          const A = T2.Q[a2], C2 = T2.Q[b], D = d3(C2.p, A.p), l = l3(D) || 1e-6;
          if (d < 0.2 && l > L * 0.72) continue;
          const f2 = (l - L) / l * 0.5 * d;
          A.p = s3(A.p, D, f2);
          C2.p = s3(C2.p, D, -f2);
        }
      }
      const o2 = T2.o ||= {};
      pista2.ubica(T2.Q[0].p[0], T2.Q[0].p[1], T2.i, o2);
      T2.i = o2.i;
      for (const q3 of T2.Q) {
        const dx = q3.p[0] - T2.Q[0].p[0], dy = q3.p[1] - T2.Q[0].p[1], u = o2.u + dx * o2.nx + dy * o2.ny, s = o2.s + dx * -o2.ny + dy * o2.nx, z = pista2.alto(s, u) + q3.r;
        if (q3.p[2] < z) {
          const vz = q3.p[2] - q3.a[2];
          if (vz < -0.02 && q3 === T2.Q[1]) {
            T2.golpes++;
            T2.choque = -vz / h;
          }
          q3.p[2] = z;
          q3.a[2] = z + min(0, vz) * 0.38;
          q3.a[0] = mez(q3.a[0], q3.p[0], 0.1);
          q3.a[1] = mez(q3.a[1], q3.p[1], 0.1);
        }
        const mx = pista2.mr[o2.i] - 0.15, mn = -pista2.ml[o2.i] + 0.15, e = u > mx ? mx - u : u < mn ? mn - u : 0;
        if (e) {
          const m = lim(e, -0.4, 0.4);
          q3.p[0] += o2.nx * m;
          q3.p[1] += o2.ny * m;
        }
      }
    }
    const q2 = T2.Q.map((a2) => a2.p), R6 = this.R, X = this.X, P = this.P, f = paso(T2.d - 0.22, T2.d, T2.t), R0 = R6.map((r) => r), X0 = X.map((r) => r), S2 = this.K;
    const arr = u3(d3(q2[1], q2[0])), lat = u3(d3(q2[4], q2[3])), fre = u3(x3(arr, lat)), la2 = x3(fre, arr), Rt = [la2[0], fre[0], arr[0], la2[1], fre[1], arr[1], la2[2], fre[2], arr[2]];
    const pon2 = (h2, r, piv, ref, en) => {
      R6[h2] = r;
      X[h2] = s3(en, mv(r, d3(piv, ref)));
    };
    pon2(6, Rt, this.piv[6], P.CAD, q2[0]);
    pon2(7, Rt, this.piv[7], [0, -0.05, 0.78], q2[1]);
    const Rh = mm(lleva(mv(Rt, [0, 0, 1]), d3(q2[2], q2[1])), Rt);
    pon2(8, Rh, this.piv[8], [0, 0.02, 1.16], q2[2]);
    for (const [hb, ha, a2, b, m, s] of [[9, 10, 3, 5, "I", -1], [11, 12, 4, 6, "D", 1]]) {
      const c0 = P["B" + m], e0 = P["A" + m], m0 = P["M" + m], Sh = s3(X[7], mv(R6[7], d3(c0, this.piv[7])));
      X[hb] = Sh;
      R6[hb] = mm(lleva(mv(Rt, d3(e0, c0)), d3(q2[a2], Sh)), Rt);
      X[ha] = q2[a2];
      R6[ha] = mm(lleva(mv(R6[hb], d3(m0, e0)), d3(q2[b], q2[a2])), R6[hb]);
    }
    for (const [ha, hb, a2, b, m] of [[13, 14, 7, 9, "I"], [15, 16, 8, 10, "D"]]) {
      const c0 = P["P" + m], e0 = P["E" + m], m0 = P["F" + m], C2 = s3(X[6], mv(R6[6], d3(c0, this.piv[6])));
      X[ha] = C2;
      R6[ha] = mm(lleva(mv(Rt, d3(e0, c0)), d3(q2[a2], C2)), Rt);
      X[hb] = q2[a2];
      R6[hb] = mm(lleva(mv(R6[ha], d3(m0, e0)), d3(q2[b], q2[a2])), R6[ha]);
    }
    this.lejosTrapo = q2[1];
    if (f > 0) for (let h2 = 6; h2 < 17; h2++) {
      X[h2] = [mez(X[h2][0], X0[h2][0], f), mez(X[h2][1], X0[h2][1], f), mez(X[h2][2], X0[h2][2], f)];
      const a2 = R6[h2], b = R0[h2], c = a2.map((v, i) => mez(v, b[i], f)), r0 = u3([c[0], c[3], c[6]]), t1 = [c[1], c[4], c[7]], r1 = u3(s3(t1, r0, -p3(t1, r0))), r2 = x3(r0, r1);
      R6[h2] = [r0[0], r1[0], r2[0], r0[1], r1[1], r2[1], r0[2], r1[2], r2[2]];
    }
    if (T2.t >= T2.d) {
      this.trapo = null;
      this.vuelve = 1;
    }
  }
};

// ../web/js/figuras.js
init_gl();
init_datos();
init_base();
var CARA0 = new Float32Array([1.3, 1.3, 0, -1.3, 0, 0, 1, 0, 0, 0, 0, 0]);
var Figuras = class {
  constructor() {
    this.m = {};
    this.lista = [];
  }
  prepara(G) {
    this.P = { fi: new Prog("figura", VS_FIG, FS_FIG), li: new Prog("ligera", VS_FIG, FS_FIG, "LIGERA"), re: new Prog("ligeraR", VS_FIG, FS_FIG, "LIGERA REFLEJO BARATO"), so: new Prog("figSom", VS_FIG, FS_FIGS, "LIGERA") };
  }
  async carga(id, tam = 1024) {
    let m = this.m[id];
    if (!m) {
      m = this.m[id] = { id };
      m.p = (async () => {
        const J2 = await json(id + ".json"), D = {};
        await Promise.all(["v", "nr", "uv", "f", "bi", "bw", "lv", "lnr", "lc", "lf", "lbi", "lbw"].map(async (k) => {
          const [t, s] = J2[k];
          D[k] = await infla([t === "i1" ? "u1" : t, s]);
        }));
        const n = J2.n, Q = 32767 / 2.0479375, dom = (bi, bw, i) => {
          let k = 0;
          for (let q2 = 1; q2 < 4; q2++) if (bw[i * 4 + q2] > bw[i * 4 + k]) k = q2;
          return bi[i * 4 + k];
        }, junta = (N, v, nr, u, us, bi, bw, f) => {
          const co = new Int32Array(N).fill(-1);
          let M = N;
          if (!J2.sr) for (let i = 0; i < N; i++) {
            const h = dom(bi, bw, i);
            if (h === 2 || h === 4) co[i] = M++;
          }
          const b = new ArrayBuffer(M * 24), i16 = new Int16Array(b), u16 = new Uint16Array(b), u8 = new Uint8Array(b);
          const pon2 = (d, i, h) => {
            const o2 = d * 12, q2 = d * 24, e = h ? EJES[["RDI", "RDD", "RTI", "RTD"][h - 2]] : [0, 0, 0];
            for (let k = 0; k < 3; k++) {
              i16[o2 + k] = v[k * N + i] + e[k] * Q;
              u8[q2 + 8 + k] = nr[k * N + i];
            }
            if (us) {
              u16[o2 + 6] = u[i];
              u16[o2 + 7] = u[N + i];
            } else u8.set(u.subarray(i * 4, i * 4 + 4), q2 + 12);
            if (h) {
              u8.set([h, 0, 0, 0, 255, 0, 0, 0], q2 + 16);
            } else {
              u8.set(bi.subarray(i * 4, i * 4 + 4), q2 + 16);
              u8.set(bw.subarray(i * 4, i * 4 + 4), q2 + 20);
            }
          };
          for (let i = 0; i < N; i++) {
            if (co[i] < 0) pon2(i, i, 0);
            else {
              const h = dom(bi, bw, i);
              pon2(i, i, h);
              pon2(co[i], i, h + 1);
            }
          }
          const F = Array.from(f);
          for (let t = 0; t < f.length; t += 3) if (co[f[t]] >= 0) F.push(co[f[t]], co[f[t + 1]], co[f[t + 2]]);
          return [b, new Uint16Array(F)];
        };
        const ats = (us) => [[0, 3, gl.SHORT, 1, 0], [1, 3, gl.BYTE, 1, 8], us ? [2, 2, gl.UNSIGNED_SHORT, 1, 12] : [2, 4, gl.UNSIGNED_BYTE, 1, 12], [3, 4, gl.UNSIGNED_BYTE, 0, 16, 0, 1], [4, 4, gl.UNSIGNED_BYTE, 1, 20]];
        const [v1, f1] = junta(n, D.v, D.nr, D.uv, 1, D.bi, D.bw, D.f), [v2, f2] = junta(J2.ln, D.lv, D.lnr, D.lc, 0, D.lbi, D.lbw, D.lf);
        m.vao = malla([[bufer(v1), 24, ats(1)]], bufer(f1, gl.ELEMENT_ARRAY_BUFFER));
        m.n = f1.length;
        m.vaoL = malla([[bufer(v2), 24, ats(0)]], bufer(f2, gl.ELEMENT_ARRAY_BUFFER));
        m.nL = f2.length;
        m.oj = new Float32Array(J2.oj || 16);
        m.oc = new Float32Array((J2.oc || Array(20).fill(0)).map((v, i) => i % 4 < 3 ? v ** 2.2 : v));
      })();
    }
    await m.p;
    if ((m.tam || 0) < tam) {
      const vi = m.t;
      m.tam = tam;
      const t = {};
      await Promise.all(["a", "n", "r"].map(async (k) => {
        const b = await mapa(await imagen(`${id}_${k}.webp`), ...tam < 1024 ? [{ resizeWidth: tam, resizeHeight: tam, resizeQuality: "high" }] : []);
        t[k] = textura({ w: tam, h: tam, datos: b, mip: true, an: 4 });
        b.close?.();
      }));
      m.t = t;
      if (vi) for (const k in vi) gl.deleteTexture(vi[k].h);
    }
    return m;
  }
  suelta(id, tam = 512) {
    const m = this.m[id];
    if (m && m.tam > tam) {
      const v = m.t;
      m.tam = 0;
      return this.carga(id, tam);
    }
  }
  // cada figura: {id, M (matrices), pos, z0 (suelo), aura, golpe, cara, fant, prot}
  antes(G, E2) {
    G.dSom = 0;
    const L = this.lista;
    if (!L.length) return;
    const c = L[0].foco || L[0].pos;
    if (E2.sol[0] < 0.15) {
      if (!this.vacio) {
        a(G.somd);
        gl.depthMask(true);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        this.vacio = 1;
      }
      return;
    }
    this.vacio = 0;
    const V = mirar(mat4(), [c[0] + SOL[0] * 60, c[1] + SOL[1] * 60, c[2] + SOL[2] * 60], c, [0, 0, 1]);
    mul(G.SMd, orto(mat4(), -17, 17, -5.5, 5.5, 20, 100), V);
    a(G.somd);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.2, 2);
    gl.disable(gl.CULL_FACE);
    const P = this.P.so.usa({ uVP: G.SMd });
    for (const f of L) {
      if (hypot(f.pos[0] - c[0], f.pos[1] - c[1]) > 20 || f.fant > 0.5) continue;
      P.pon("uB", f.M);
      const m = this.m[f.id];
      if (!m.vaoL) continue;
      gl.bindVertexArray(m.vaoL);
      gl.drawElements(gl.TRIANGLES, m.nL, gl.UNSIGNED_SHORT, 0);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  opaco(G, ref) {
    const U = G.U, L = this.lista;
    let act = null;
    for (const f of L) {
      const m = this.m[f.id];
      if (!m || !m.vaoL || f.fant > 0.97) continue;
      const c = G.cam, dx = f.pos[0] - c[0], dy = f.pos[1] - c[1], dz = f.pos[2] - c[2], d = hypot(dx, dy, dz);
      if (!ref && dx * G.fre[0] + dy * G.fre[1] + dz * G.fre[2] < (f.gig ? -30 : -2.5)) continue;
      if (ref && d > 70 && !f.gig) continue;
      const cerca = !ref && m.t && (f.prot || d < 26), P = ref ? this.P.re : cerca ? this.P.fi : this.P.li;
      if (P !== act) {
        P.usa(U);
        act = P;
      }
      P.pon("uB", f.M);
      P.pon("uSueloZ", f.z0);
      P.pon("uGolpe", f.golpe || [0, 0, 0]);
      P.pon("uAura", f.aura || [0, 0, 0, 0]);
      P.pon("uFan", f.fant || 0);
      P.pon("uBrilla", f.brilla || 0);
      P.pon("uFoco", f.foc ?? 0.1);
      if (cerca) {
        P.pon("tC", m.t.a);
        P.pon("tNo", m.t.n);
        P.pon("tR", m.t.r);
        P.pon("uOj", m.oj);
        P.pon("uOc", m.oc);
        P.pon("uCa", f.cara || CARA0);
        gl.bindVertexArray(m.vao);
        gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0);
        G.stats.tri += m.n / 3;
      } else {
        gl.bindVertexArray(m.vaoL);
        gl.drawElements(gl.TRIANGLES, m.nL, gl.UNSIGNED_SHORT, 0);
        G.stats.tri += m.nL / 3;
      }
      G.stats.dc++;
    }
  }
};

// ../web/js/vida.js
init_gl();
init_base();
var Q4 = () => bufer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
var quat = (x, y, z, a2) => {
  const s = sin(a2 / 2);
  return [x * s, y * s, z * s, cos(a2 / 2)];
};
var qmul = (a2, b) => [a2[3] * b[0] + a2[0] * b[3] + a2[1] * b[2] - a2[2] * b[1], a2[3] * b[1] - a2[0] * b[2] + a2[1] * b[3] + a2[2] * b[0], a2[3] * b[2] + a2[0] * b[1] - a2[1] * b[0] + a2[2] * b[3], a2[3] * b[3] - a2[0] * b[0] - a2[1] * b[1] - a2[2] * b[2]];
var T_ = { HUMO: 0, CHISPA: 1, GOTA: 2, CONFETI: 3, ANILLO: 4, DESTELLO: 5, HOJA: 6, LLAMA: 7, BURBUJA: 8, LAMINA: 9 };
var Particulas = class {
  constructor(n = 1500) {
    this.max = n;
    this.n = 0;
    this.d = new Float32Array(n * 16);
    const a2 = (k) => this[k] = new Float32Array(n);
    ["x", "y", "z", "vx", "vy", "vz", "r", "dr", "cr", "cg", "cb", "ca", "v", "vm", "g", "f", "ti", "rot", "vr", "zs", "bo", "es", "al"].forEach(a2);
    this.cal = 1;
    this.w = [0, 0];
  }
  prepara() {
    this.P = new Prog("partic", VS_PART, FS_PART);
    this.M = new Prog("particM", VS_PART, FS_PART, "MASCARA");
    this.vc = [0, 0, 0];
    this.b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.b);
    gl.bufferData(gl.ARRAY_BUFFER, this.d.byteLength, gl.DYNAMIC_DRAW);
    this.vao = malla([[Q4(), 8, [[0, 2, gl.FLOAT, 0, 0]]], [this.b, 64, [[1, 4, gl.FLOAT, 0, 0, 1], [2, 4, gl.FLOAT, 0, 16, 1], [3, 4, gl.FLOAT, 0, 32, 1], [4, 4, gl.FLOAT, 0, 48, 1]]]]);
  }
  // o: {t,x,y,z,vx,vy,vz,r,dr,c:[r,g,b],a,vida,g,f(rozamiento),zs(suelo),bo(rebote),es(estirado)}
  echa(o2) {
    let i = this.n;
    if (i >= this.max) {
      i = floor(Math.random() * this.max);
    } else this.n++;
    this.x[i] = o2.x;
    this.y[i] = o2.y;
    this.z[i] = o2.z;
    this.vx[i] = o2.vx || 0;
    this.vy[i] = o2.vy || 0;
    this.vz[i] = o2.vz || 0;
    this.r[i] = o2.r;
    this.dr[i] = o2.dr || 0;
    this.cr[i] = o2.c[0];
    this.cg[i] = o2.c[1];
    this.cb[i] = o2.c[2];
    this.ca[i] = this.al[i] = o2.a ?? 1;
    this.v[i] = this.vm[i] = o2.vida;
    this.g[i] = o2.g || 0;
    this.f[i] = o2.f || 0;
    this.ti[i] = o2.t;
    this.rot[i] = o2.rot ?? Math.random() * TAU;
    this.vr[i] = o2.vr || 0;
    this.zs[i] = o2.zs ?? -99;
    this.bo[i] = o2.bo || 0;
    this.es[i] = o2.es || 0;
  }
  paso(dt) {
    const w = this.w;
    for (let i = 0; i < this.n; ) {
      this.v[i] -= dt;
      if (this.v[i] <= 0) {
        const j = --this.n;
        if (i !== j) for (const k of ["x", "y", "z", "vx", "vy", "vz", "r", "dr", "cr", "cg", "cb", "ca", "v", "vm", "g", "f", "ti", "rot", "vr", "zs", "bo", "es", "al"]) this[k][i] = this[k][j];
        continue;
      }
      const e = exp(-this.f[i] * dt);
      this.vx[i] = (this.vx[i] - w[0]) * e + w[0];
      this.vy[i] = (this.vy[i] - w[1]) * e + w[1];
      this.vz[i] = this.vz[i] * e - this.g[i] * dt;
      this.x[i] += this.vx[i] * dt;
      this.y[i] += this.vy[i] * dt;
      this.z[i] += this.vz[i] * dt;
      this.r[i] += this.dr[i] * dt;
      this.rot[i] += this.vr[i] * dt;
      if (this.z[i] < this.zs[i] + 0.02 && this.vz[i] < 0) {
        if (this.bo[i] > 0) {
          this.z[i] = this.zs[i] + 0.02;
          this.vz[i] *= -this.bo[i];
          this.vx[i] *= 0.72;
          this.vy[i] *= 0.72;
          this.vr[i] *= 0.5;
          if (abs(this.vz[i]) < 0.5) {
            this.vz[i] = 0;
            this.g[i] = 0;
            this.vx[i] *= 0.3;
            this.vy[i] *= 0.3;
          }
        } else if (this.ti[i] === 2) this.v[i] = min(this.v[i], 0.02);
      }
      i++;
    }
  }
  claro(G, ref) {
    if (ref || !this.n) return;
    const d = this.d, n = this.n;
    let lam = 0;
    for (let i = 0; i < n; i++) {
      const o2 = i * 16, k = this.v[i] / this.vm[i], t = this.ti[i], a2 = this.al[i] * (t === 9 ? k : t === 0 ? min(1, k * 1.6) * min(1, (1 - k) * 12 + 0.25) : t === 4 ? k : t === 3 || t === 6 ? min(1, k * 5) : min(1, k * 2.2));
      d[o2] = this.x[i];
      d[o2 + 1] = this.y[i];
      d[o2 + 2] = this.z[i];
      d[o2 + 3] = max(this.r[i], 1e-3);
      if (t === 9) {
        d[o2 + 4] = this.cr[i];
        d[o2 + 5] = this.cg[i];
        d[o2 + 6] = this.cb[i];
        d[o2 + 7] = 1e-3;
        lam = 1;
      } else {
        d[o2 + 4] = this.vx[i];
        d[o2 + 5] = this.vy[i];
        d[o2 + 6] = this.vz[i];
        d[o2 + 7] = this.es[i];
        if (t === 1 || t === 2) lam = 1;
      }
      d[o2 + 8] = this.cr[i];
      d[o2 + 9] = this.cg[i];
      d[o2 + 10] = this.cb[i];
      d[o2 + 11] = a2;
      d[o2 + 12] = t;
      d[o2 + 13] = this.rot[i];
      d[o2 + 14] = this.zs[i] < -90 ? this.z[i] - 1 : this.zs[i];
      d[o2 + 15] = i % 7 / 7;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, this.b);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, d, 0, n * 16);
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
    this.P.usa(G.U, { uVCam: this.vc });
    gl.bindVertexArray(this.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    G.stats.dc++;
    if (lam && G.q > 0) {
      gl.blendFuncSeparate(gl.ZERO, gl.ONE, gl.ONE, gl.ZERO);
      this.M.usa(G.U, { uVCam: this.vc });
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
      G.stats.dc++;
    }
  }
};
var Lluvia = class {
  constructor(n = 1500) {
    this.n = n;
    this.cae = 0;
    this.vc = [0, 0, 0];
  }
  prepara() {
    this.P = new Prog("lluvia", VS_LLU, FS_LLU);
    this.E = new Prog("estornino", VS_EST, FS_EST);
    const r = azar(4), d = new Float32Array(this.n * 4);
    for (let i = 0; i < d.length; i++) d[i] = r();
    this.vao = malla([[Q4(), 8, [[0, 2, gl.FLOAT, 0, 0]]], [bufer(d), 16, [[1, 4, gl.FLOAT, 0, 0, 1]]]]);
    const e = new Float32Array(620 * 4);
    for (let i = 0; i < 620; i++) {
      let x, y, z;
      do {
        x = r() * 2 - 1;
        y = r() * 2 - 1;
        z = r() * 2 - 1;
      } while (x * x + y * y + z * z > 1);
      e.set([x * 0.5 + 0.5, y * 0.5 + 0.5, z * 0.5 + 0.5, r()], i * 4);
    }
    this.vaoE = malla([[Q4(), 8, [[0, 2, gl.FLOAT, 0, 0]]], [bufer(e), 16, [[1, 4, gl.FLOAT, 0, 0, 1]]]]);
    this.cen = [-120, 400, 52];
    this.cal = 1;
  }
  claro(G, ref) {
    const U = G.U;
    if (!ref && U.uLluvia < 0.6) {
      gl.disable(gl.BLEND);
      gl.depthMask(true);
      this.E.usa(U, { uCen: this.cen });
      gl.bindVertexArray(this.vaoE);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, floor(620 * this.cal));
      gl.enable(gl.BLEND);
      gl.depthMask(false);
    }
    if (ref || U.uLluvia < 0.02) return;
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
    this.P.usa(U, { uVCam: this.vc, uCae: this.cae });
    gl.bindVertexArray(this.vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, floor(this.n * this.cal));
    G.stats.dc++;
  }
};
var Mini = class {
  constructor() {
    this.v = [];
    this.i = [];
  }
  p(x, y, z, nx, ny, nz, c, a2 = 0) {
    this.v.push(x, y, z, nx, ny, nz, c[0], c[1], c[2], a2);
    return this.v.length / 10 - 1;
  }
  torno(per, n, c, a2 = 0, m = null) {
    const b = this.v.length / 10, M = m || ((p) => p);
    for (let j = 0; j < per.length; j++) {
      const [r, z, cc] = per[j], A = per[max(0, j - 1)], B2 = per[min(per.length - 1, j + 1)], dr = B2[0] - A[0], dz = B2[1] - A[1], l = hypot(dr, dz) || 1;
      for (let i = 0; i <= n; i++) {
        const t = i / n * TAU, P = M([cos(t) * r, sin(t) * r, z]), O = M([0, 0, 0]), N = M([cos(t) * dz / l, sin(t) * dz / l, -dr / l]);
        const k = typeof c === "function" ? c(t, z, j) : cc || c;
        this.p(P[0], P[1], P[2], N[0] - O[0], N[1] - O[1], N[2] - O[2], k, a2);
      }
    }
    for (let j = 0; j < per.length - 1; j++) for (let i = 0; i < n; i++) {
      const q2 = b + j * (n + 1) + i;
      this.i.push(q2, q2 + 1, q2 + n + 2, q2, q2 + n + 2, q2 + n + 1);
    }
    return this;
  }
  bola(r, n, c, a2 = 0, m = null, sz = 1) {
    const P = [];
    for (let j = 0; j <= n; j++) {
      const t = j / n * PI;
      P.push([sin(t) * r, -cos(t) * r * sz]);
    }
    return this.torno(P, max(6, floor(n * 1.5)), c, a2, m);
  }
  caja(x, y, z, hx, hy, hz2, c, a2 = 0) {
    for (const [n, u, v] of [[[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, 1]], [[0, 1, 0], [-1, 0, 0], [0, 0, 1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [1, 0, 0], [0, -1, 0]]]) {
      const b = this.v.length / 10;
      for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) this.p(x + (n[0] + u[0] * s + v[0] * t) * hx, y + (n[1] + u[1] * s + v[1] * t) * hy, z + (n[2] + u[2] * s + v[2] * t) * hz2, ...n, c, a2);
      this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    return this;
  }
  tri(a2, b, c, col2, al = [0, 0, 0]) {
    const e = [b[0] - a2[0], b[1] - a2[1], b[2] - a2[2]], f = [c[0] - a2[0], c[1] - a2[1], c[2] - a2[2]], n = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], l = hypot(...n) || 1, k = this.v.length / 10;
    [a2, b, c].forEach((q2, i) => this.p(...q2, n[0] / l, n[1] / l, n[2] / l, col2, al[i]));
    this.i.push(k, k + 1, k + 2);
    return this;
  }
  sube(n) {
    const v = bufer(new Float32Array(this.v)), I = bufer(new Uint16Array(this.i), gl.ELEMENT_ARRAY_BUFFER), d = new Float32Array(n * 12), b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d.byteLength, gl.DYNAMIC_DRAW);
    return { vao: malla([[v, 40, [[0, 3, gl.FLOAT, 0, 0], [1, 3, gl.FLOAT, 0, 12], [2, 4, gl.FLOAT, 0, 24]]], [b, 48, [[3, 4, gl.FLOAT, 0, 0, 1], [4, 4, gl.FLOAT, 0, 16, 1], [5, 4, gl.FLOAT, 0, 32, 1]]]], I), n: this.i.length, d, b, max: n, c: 0 };
  }
};
var mete = (m, x, y, z, s, q2, r = 1, g3 = 1, b = 1, z0 = z) => {
  if (m.c >= m.max) return;
  m.d.set([x, y, z, s, q2[0], q2[1], q2[2], q2[3], r, g3, b, z0], m.c++ * 12);
};
var Menudo = class {
  // pinta mallitas por instancias
  constructor() {
    this.L = [];
  }
  prepara() {
    this.P = new Prog("mini", VS_MINI, FS_MINI);
    this.PR = new Prog("miniR", VS_MINI, FS_MINI, "REFLEJO BARATO");
    this.G = new Prog("gente", VS_MINI, FS_MINI, "GENTE");
    this.A = new Prog("ave", VS_MINI, FS_MINI, "AVE");
  }
  opaco(G, ref) {
    const U = G.U;
    let u = null;
    gl.disable(gl.CULL_FACE);
    for (const [m, tipo, met] of this.L) {
      if (!m.c || ref && tipo) continue;
      const P = ref ? this.PR : tipo === "gente" ? this.G : tipo === "ave" ? this.A : this.P;
      if (P !== u) {
        P.usa(U, { uAnimo: this.animo || 0 });
        u = P;
      }
      P.pon("uMet", met || 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
      if (!ref) gl.bufferSubData(gl.ARRAY_BUFFER, 0, m.d, 0, m.c * 12);
      gl.bindVertexArray(m.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0, m.c);
      G.stats.dc++;
      G.stats.tri += m.n / 3 * m.c;
    }
    gl.enable(gl.CULL_FACE);
  }
};
var Gaviotas = class {
  constructor(P, suelo) {
    this.P = P;
    const r = azar(31);
    this.L = [];
    const g3 = (s, u, n, alto) => {
      for (let i = 0; i < n; i++) {
        const q2 = P.desde(s + (r() - 0.5) * 13, u + (alto ? 0 : (r() - 0.5) * 5), {});
        this.L.push({ hx: q2.x, hy: q2.y, hz: q2.z + (alto || 0.02), x: q2.x, y: q2.y, z: q2.z + (alto || 0.02), vx: 0, vy: 0, vz: 0, r: r() * TAU, f: r() * 9, ab: 0, e: 0, t: r() * 5, g: s, al: alto, m: 0.85 + r() * 0.4 });
      }
    };
    for (const s of [70, 112, 168, 240, 292, 345]) {
      g3(s, P.mr[P.idx(s)] + 0.05, 4, 1.06);
    }
    g3(92, -3, 7, 0);
    g3(262, 5, 6, 0);
    g3(470, P.mr[P.idx(470)] + 0.05, 6, 0.98);
    g3(552, 3, 8, 0);
    g3(1530, P.mr[P.idx(1530)], 5, 0.96);
    g3(1620, 4, 7, 0);
    g3(1760, P.mr[P.idx(1760)], 5, 0.96);
    g3(1715, -6, 8, 0);
    this.vol = [];
    for (let i = 0; i < 14; i++) this.vol.push({ a: r() * TAU, R: 30 + r() * 70, c: r() < 0.6 ? [20, -150] : [-330, 40], z: 18 + r() * 26, w: (0.12 + r() * 0.1) * (r() < 0.5 ? -1 : 1), f: r() * 9, m: 1 + r() * 0.4 });
    this.grito = null;
  }
  malla() {
    const M = new Mini(), B2 = [0.94, 0.95, 0.95], G = [0.55, 0.6, 0.66], N = [0.08, 0.08, 0.09], O = [0.95, 0.62, 0.12];
    const rot = (p) => [p[0], p[2], p[1]];
    M.torno([[0, -0.3], [0.035, -0.24], [0.075, -0.1], [0.085, 0.04], [0.055, 0.16], [0.052, 0.2], [0.058, 0.25], [0.04, 0.3], [0, 0.32]].map((q2) => [q2[0], q2[1]]), 7, (t, z) => z < -0.18 ? B2 : sin(t) > 0.35 && z < 0.15 ? G : B2, 0.5, (p) => [p[0], p[2], p[1] * 0.9]);
    M.tri([-0.015, 0.31, 0], [0.015, 0.31, 0], [0, 0.4, -0.02], O, [0.5, 0.5, 0.5]);
    const ala = (s) => {
      const al = (x) => 0.5 + s * x * 0.5, X = [0, 0.28, 0.5, 0.78, 1], F = [0.1, 0.11, 0.1, 0.05, -0.1], T2 = [-0.1, -0.12, -0.1, -0.1, -0.16];
      for (let k = 0; k < 4; k++) {
        const c = k === 3 ? N : G, a2 = [X[k] * s * 0.1, F[k], 0.05], b = [X[k + 1] * s * 0.1, F[k + 1], 0.05], d = [X[k] * s * 0.1, T2[k], 0.045], e = [X[k + 1] * s * 0.1, T2[k + 1], 0.045];
        M.tri(a2, b, e, c, [al(X[k]), al(X[k + 1]), al(X[k + 1])]);
        M.tri(a2, e, d, c, [al(X[k]), al(X[k + 1]), al(X[k])]);
      }
    };
    ala(1);
    ala(-1);
    M.tri([-0.05, -0.26, 0.02], [0.05, -0.26, 0.02], [0, -0.4, 0.01], B2, [0.5, 0.5, 0.5]);
    return this.m = M.sube(130);
  }
  paso(dt, jug, K, cam, rnd = Math.random) {
    const m = this.m;
    m.c = 0;
    this.grito = null;
    let huyen = 0;
    for (const b of this.L) {
      const d = hypot(b.x - cam[0], b.y - cam[1]);
      if (d > 150 && b.e === 0) continue;
      b.t -= dt;
      if (b.e === 0) {
        b.ab = max(0, b.ab - dt * 5);
        if (b.t < 0) {
          b.t = 1 + rnd() * 4;
          b.r += (rnd() - 0.5) * 1.6;
        }
        let mu = null;
        for (const k of K) {
          const e = hypot(k.x - b.x, k.y - b.y);
          if (e < 6 + k.vel * 0.24) {
            mu = k;
            break;
          }
        }
        if (mu) {
          b.e = 1;
          b.t = 5 + rnd() * 3;
          const a2 = atan2(b.y - mu.y, b.x - mu.x) + (rnd() - 0.5) * 1.1, v = 5 + rnd() * 4;
          b.vx = cos(a2) * v + mu.vx * 0.3;
          b.vy = sin(a2) * v + mu.vy * 0.3;
          b.vz = 4.5 + rnd() * 4;
          huyen++;
          b.r = atan2(b.vy, b.vx);
          if (!this.grito || rnd() < 0.3) this.grito = b;
        }
      } else {
        b.ab = min(1, b.ab + dt * 6);
        const sube = b.t > 1.5;
        if (sube) {
          b.vz = amort(b.vz, 1.4 + 2.4 * sat(b.t - 4), 0.7, dt);
          const w = sin(b.f + b.t) * 0.6;
          const c = cos(w * dt), s = sin(w * dt);
          [b.vx, b.vy] = [b.vx * c - b.vy * s, b.vx * s + b.vy * c];
        } else {
          const dx = b.hx - b.x, dy = b.hy - b.y, dz = b.hz - b.z, l = hypot(dx, dy, dz);
          if (l < 0.4) {
            b.e = 0;
            b.x = b.hx;
            b.y = b.hy;
            b.z = b.hz;
            b.t = 2;
          } else {
            const v = min(11, 2 + l * 1.3);
            b.vx = amort(b.vx, dx / l * v, 1.8, dt);
            b.vy = amort(b.vy, dy / l * v, 1.8, dt);
            b.vz = amort(b.vz, dz / l * v, 1.8, dt);
            if (l < 3) {
              b.x = amort(b.x, b.hx, 2.5, dt);
              b.y = amort(b.y, b.hy, 2.5, dt);
              b.z = amort(b.z, b.hz, 2.5, dt);
            }
          }
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.z += b.vz * dt;
        b.r = atan2(b.vy, b.vx);
        b.f += dt * (b.vz > 1 ? 17 : 10);
      }
      const inc = b.e ? lim(b.vz * 0.05, -0.5, 0.6) : 0;
      mete(m, b.x, b.y, b.z + (b.e ? 0 : 0.1), b.m * 1.25, qmul(quat(0, 0, 1, b.r - PI / 2), quat(1, 0, 0, inc)), b.f, b.ab, 0, this.P ? b.hz - (b.al || 0) : b.z);
    }
    for (const v of this.vol) {
      v.a += v.w * dt;
      v.f += dt * (5 + 3 * sin(v.a * 5));
      const x = v.c[0] + cos(v.a) * v.R, y = v.c[1] + sin(v.a) * v.R;
      mete(m, x, y, v.z + 2 * sin(v.a * 3), v.m * 1.5, qmul(quat(0, 0, 1, v.a + (v.w > 0 ? 0 : PI)), quat(0, 1, 0, -v.w * 3)), v.f, 1, 0, v.z - 14);
    }
    return huyen;
  }
};
var Publico = class {
  constructor(P, suelo) {
    this.P = P;
    const r = azar(8), L = this.L = [];
    const zona = (a2, b, d, den, f0 = 0.55) => {
      for (let s = a2; s < b; s += den) {
        const i = P.idx(s), ab = d > 0 ? P.abD[i] : P.abI[i], t = d > 0 ? P.der[i] : P.izq[i];
        if (!ab || t === 1 || t === 2) continue;
        for (let f = 0; f < 2; f++) {
          if (r() < 0.28) continue;
          const o2 = P.desde(s + r() * den * 0.7, d * ((d > 0 ? P.mr[i] : P.ml[i]) + f0 + f * 0.85 + r() * 0.25), {}), z = max(suelo(o2.x, o2.y), -4);
          L.push([o2.x, o2.y, z, 0.92 + r() * 0.16, atan2(o2.ny, o2.nx) + PI / 2 * -1 + (d > 0 ? PI : 0) + (r() - 0.5) * 0.5, r(), r(), r(), ...[[0.85, 0.2, 0.18], [0.15, 0.35, 0.7], [0.95, 0.8, 0.2], [0.9, 0.9, 0.88], [0.2, 0.55, 0.35], [0.55, 0.25, 0.5], [0.95, 0.5, 0.2], [0.12, 0.14, 0.18]][floor(r() * 8)], z]);
        }
      }
    };
    zona(4, 120, -1, 1.05);
    zona(200, 300, -1, 1.6);
    zona(372, 480, -1, 1.1);
    zona(560, 600, 1, 1.2);
    zona(1060, 1118, 1, 1.1, 1);
    zona(1060, 1118, -1, 1.2, 1);
    zona(1160, 1215, -1, 1.2, 1);
    zona(1400, 1450, 1, 1.2);
    zona(1655, 1760, -1, 1);
    zona(1850, 1900, 1, 1.3);
    zona(2010, 2060, 1, 1);
    zona(2190, 2230, 1, 1.2);
    zona(2285, 2440, -1, 1.2);
    zona(2380, 2440, 1, 1);
    this.sig = 0;
  }
  malla() {
    const M = new Mini(), PI_ = [0.86, 0.66, 0.52], RO = [1, 1, 1], PA = [0.16, 0.18, 0.25], PE = [0.22, 0.14, 0.09], m = (x, y, z) => (p) => [p[0] + x, p[1] + y, p[2] + z];
    for (const s of [-1, 1]) M.torno([[0, 0], [0.075, 0.02], [0.07, 0.45], [0.095, 0.82]], 5, PA, 0.1, m(s * 0.085, 0, 0));
    M.torno([[0.15, 0.78], [0.165, 0.95], [0.19, 1.25], [0.15, 1.4], [0.06, 1.45]], 7, RO, 0.1);
    for (const s of [-1, 1]) M.torno([[0.05, -0.56], [0.052, -0.28], [0.062, 0]], 5, (t, z) => z < -0.42 ? PI_ : [0.92, 0.92, 0.92], s < 0 ? 0.3 : 0.5, m(s * 0.19, 0, 1.32));
    M.bola(0.125, 6, PI_, 0.7, m(0, 0, 1.6), 1.12);
    M.bola(0.135, 6, PE, 0.7, m(0, -0.022, 1.635), 1);
    M.torno([[0.012, 0], [0.012, 1.1]], 4, [0.2, 0.2, 0.2], 0.95, m(0.24, 0.06, 1.3));
    M.torno([[0.62, 0], [0.45, 0.16], [0.2, 0.26], [0, 0.29]], 8, [1, 1, 1], 0.95, m(0.2, 0.04, 2.14));
    return this.m = M.sube(260);
  }
  paso(cam, fre) {
    const m = this.m;
    if (this.sig-- > 0) return;
    this.sig = 5;
    m.c = 0;
    const max22 = this.lim || 95;
    for (const g3 of this.L) {
      const dx = g3[0] - cam[0], dy = g3[1] - cam[1], d = dx * dx + dy * dy;
      if (d > max22 * max22 || dx * fre[0] + dy * fre[1] < -4) continue;
      if (m.c >= m.max) break;
      m.d.set([g3[0], g3[1], g3[2], g3[3], g3[4], g3[5], g3[6], g3[7], g3[8], g3[9], g3[10], g3[11]], m.c++ * 12);
    }
  }
};

// ../web/js/objetos.js
init_base();
var OBJ = {
  sidra: { n: "Culín", d: "Turbo de sidra dulce", usos: 1, c: "#e8b83a" },
  botella: { n: "Botella", d: "Tres culinos", usos: 3, c: "#4f9a3c" },
  oriciu: { n: "Oriciu", d: "Déjalo atrás: pincha", usos: 1, c: "#5b3a6e" },
  bolu: { n: "Bolu", d: "Rueda recto y rebota", usos: 1, c: "#b5793f" },
  fabes: { n: "Fabes", d: "Tres, y buscan al de delante", usos: 3, c: "#f0e2c0" },
  gaviota: { n: "Gaviota", d: "Persigue al siguiente y le roba", usos: 1, c: "#dfe8ee" },
  gaitazu: { n: "Gaitazu", d: "Barre a quien tengas cerca", usos: 1, c: "#c0305a" },
  truenu: { n: "Truenu", d: "Rayo a todos los de delante", usos: 1, c: "#ffd93a" },
  sumiciu: { n: "Sumiciu", d: "Desapareces y robas", usos: 1, c: "#8fd8d2" }
};
var TAB = { sidra: [2, 4, 3], botella: [0, 1.6, 4], oriciu: [6, 2, 0], bolu: [4, 4, 1], fabes: [1.5, 3.5, 2.5], gaviota: [0, 2.6, 2.6], gaitazu: [2.4, 2, 0.8], truenu: [0, 0.25, 1.7], sumiciu: [1.6, 1.4, 1.2] };
var sortea = (f, r) => {
  const w = Object.entries(TAB).map(([k, [a2, b, c]]) => [k, f < 0.5 ? mez(a2, b, f * 2) : mez(b, c, f * 2 - 1)]);
  let t = w.reduce((s, x) => s + x[1], 0) * r();
  for (const [k, v] of w) {
    t -= v;
    if (t <= 0) return k;
  }
  return "sidra";
};
var Objetos = class {
  constructor(P, F, rnd) {
    this.P = P;
    this.F = F;
    this.r = rnd;
    this.L = [];
    this.id = 0;
  }
  limpia() {
    this.L.length = 0;
    for (const c of this.P.cajas) c.t = 0;
    for (const m of this.P.monedas) m.t = 0;
  }
  // recoger, ruleta y uso
  kart(k, dt, n, usa, atras) {
    const P = this.P, F = this.F;
    k.usaT = max(0, (k.usaT || 0) - dt);
    if (k.rul > 0) {
      k.rul -= dt;
      if (k.rul <= 0) {
        k.obj = sortea((k.puesto - 1) / max(1, n - 1), this.r);
        k.usos = OBJ[k.obj].usos;
        F.suceso("objeto", k, { o: k.obj });
      }
    }
    if (k.tromp <= 0) for (const c of P.cajas) {
      if (c.t > 0) continue;
      const d = mod(k.s - c.s + 3, P.L) - 3;
      if (abs(d) < 1.7 && abs(k.u - c.u) < 1.55 && k.z - P.alto(c.s, c.u) < 2.2) {
        c.t = 3.2;
        F.suceso("caja", k, { c });
        if (!k.obj && !(k.rul > 0)) k.rul = k.humano ? 0.85 : 1.3;
      }
    }
    const im = k.folixa > 0 ? 5 : 0;
    for (const m of P.monedas) {
      if (m.t > 0) continue;
      const d = mod(k.s - m.s + 8, P.L) - 8;
      if (abs(d) < 1.35 + im && abs(k.u - m.u) < 1.25 + im && abs(k.z + 0.5 - P.alto(m.s, m.u) - m.alto - 0.6) < 1.5 + im) {
        m.t = k.humano ? 14 : 5;
        if (k.monedas < 10) k.monedas++;
        F.suceso("moneda", k, { m });
      }
    }
    if (usa && k.obj && k.usaT <= 0 && k.tromp <= 0) {
      k.usaT = 0.32;
      const o2 = k.obj;
      this.lanza(k, o2, atras);
      if (--k.usos <= 0) {
        k.obj = null;
        k.usos = 0;
      }
    }
  }
  lanza(k, o2, atras) {
    const F = this.F, P = this.P, c = cos(k.rum), s = sin(k.rum), e = { id: ++this.id, o: o2, k, t: 0, x: k.x, y: k.y, z: k.z + 0.4, s: k.s, u: k.u, i: k.idx, vx: 0, vy: 0, vz: 0, r: 0.5, rot: 0, reb: 0, o2: {} };
    F.suceso("usa", k, { o: o2 });
    if (o2 === "sidra" || o2 === "botella") {
      k.turbo(1.55, 14);
      F.suceso("turbo", k, { por: "sidra", f: 1 });
      return;
    }
    if (o2 === "oriciu") {
      const d = atras === false ? 1 : -1;
      if (d > 0) {
        e.vx = k.vx + c * 15;
        e.vy = k.vy + s * 15;
        e.vz = 7;
        e.aire = 1;
      } else {
        e.x -= c * 1.9;
        e.y -= s * 1.9;
      }
      e.vida = 45;
      e.r = 0.55;
      this.L.push(e);
      return;
    }
    if (o2 === "bolu") {
      const d = atras === true ? -1 : 1, v = 25 + max(k.vel, 22) * (d > 0 ? 1 : 0.2);
      e.x += c * d * 2.1;
      e.y += s * d * 2.1;
      e.vx = c * d * v;
      e.vy = s * d * v;
      e.vida = 8;
      e.r = 0.52;
      this.L.push(e);
      return;
    }
    if (o2 === "fabes") {
      e.x += c * 1.8;
      e.y += s * 1.8;
      e.v = max(k.vel, 24) + 19;
      e.vx = c * e.v;
      e.vy = s * e.v;
      e.vida = 4.5;
      e.r = 0.42;
      e.busca = this.delante(k, 60);
      this.L.push(e);
      return;
    }
    if (o2 === "gaviota") {
      e.z += 3;
      e.busca = this.delante(k, 1e9);
      e.vida = 11;
      e.v = 60;
      e.r = 0.8;
      this.L.push(e);
      return;
    }
    if (o2 === "gaitazu") {
      F.suceso("gaitazu", k);
      for (const q2 of this.K) {
        if (q2 === k) continue;
        const dx = q2.x - k.x, dy = q2.y - k.y, d = hypot(dx, dy);
        if (d < 13 && abs(q2.z - k.z) < 5) {
          q2.vx += dx / d * 13;
          q2.vy += dy / d * 13;
          if (F.tumba(q2, 0.75, dx / d, dy / d)) F.suceso("diana", k, { v: q2, o: o2 });
        }
      }
      for (const x of this.L) if (x.k !== k && hypot(x.x - k.x, x.y - k.y) < 14) x.vida = 0;
      return;
    }
    if (o2 === "truenu") {
      F.suceso("truenu", k);
      for (const q2 of this.K) if (q2.av > k.av && !q2.fin && q2.inmune <= 0 && q2.folixa <= 0 && q2.fant <= 0) {
        F.suceso("rayo", q2, { por: k });
        if (F.tumba(q2, 0.5)) {
          q2.lento = 2.6;
          q2.inmune = max(q2.inmune, 2.6);
        }
      }
      return;
    }
    if (o2 === "sumiciu") {
      k.fant = 5;
      const v = this.K.filter((q2) => q2 !== k && q2.obj && !q2.fin).sort((a2, b) => abs(a2.av - k.av) - abs(b.av - k.av))[0];
      if (v) {
        k.robado = [v.obj, v.usos, 0.9];
        v.obj = null;
        v.usos = 0;
        F.suceso("roba", k, { v });
      }
    }
  }
  delante(k, lim2) {
    return this.K.filter((q2) => q2 !== k && !q2.fin && q2.av > k.av && q2.av - k.av < lim2).sort((a2, b) => a2.av - b.av)[0] || null;
  }
  paso(dt, K) {
    this.K = K;
    const P = this.P, F = this.F;
    for (const c of P.cajas) c.t = max(0, c.t - dt);
    for (const m of P.monedas) m.t = max(0, m.t - dt);
    for (const k of K) if (k.robado) {
      k.robado[2] -= dt;
      if (k.robado[2] <= 0) {
        if (!k.obj) {
          k.obj = k.robado[0];
          k.usos = k.robado[1];
          F.suceso("objeto", k, { o: k.obj });
        }
        k.robado = null;
      }
    }
    for (const e of this.L) {
      e.t += dt;
      e.vida -= dt;
      const o2 = P.ubica(e.x, e.y, e.i, e.o2);
      e.i = o2.i;
      e.s = o2.s;
      e.u = o2.u;
      const zg = P.alto(e.s, e.u);
      if (e.o === "bolu") {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        const v = hypot(e.vx, e.vy);
        e.rot += v * dt / 0.5;
        const mr = P.mr[e.i] - 0.5, ml = -P.ml[e.i] + 0.5, f = e.u > mr ? 1 : e.u < ml ? -1 : 0;
        if (f) {
          const vn = (e.vx * o2.nx + e.vy * o2.ny) * f;
          if (vn > 0) {
            e.vx -= 2 * vn * o2.nx * f;
            e.vy -= 2 * vn * o2.ny * f;
            e.reb++;
            F.suceso("rebota", e.k, { x: e.x, y: e.y, z: e.z, n: e.reb, imp: vn });
            if (e.reb > 5) e.vida = 0;
          }
        }
        e.vz -= 27 * dt;
        e.z += e.vz * dt;
        if (e.z < zg + 0.5) {
          e.vz = max(0, P.pend[e.i] * (e.vx * P.tx[e.i] + e.vy * P.ty[e.i]));
          e.z = zg + 0.5;
        }
      } else if (e.o === "oriciu") {
        if (e.aire) {
          e.x += e.vx * dt;
          e.y += e.vy * dt;
          e.vz -= 27 * dt;
          e.z += e.vz * dt;
          if (e.z < zg + 0.3) {
            e.aire = 0;
            F.suceso("posa", e.k, { x: e.x, y: e.y, z: zg });
          }
        } else e.z = zg + 0.3;
      } else if (e.o === "fabes") {
        const b = e.busca;
        let a2 = atan2(e.vy, e.vx), ob = atan2(P.ty[e.i], P.tx[e.i]) + sat(abs(e.u) - 3) * 0.06 * (e.u > 0 ? 1 : -1);
        if (b && !b.fin) {
          const dx = b.x - e.x, dy = b.y - e.y, d = hypot(dx, dy);
          if (d < 34) ob = atan2(dy, dx);
          if (d > 70) e.busca = null;
        }
        a2 += lim(giro(ob - a2), -4.2 * dt, 4.2 * dt);
        e.vx = cos(a2) * e.v;
        e.vy = sin(a2) * e.v;
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        e.z = max(zg + 0.4, e.z - 6 * dt);
        e.rot += dt * 14;
        if (e.u > P.mr[e.i] - 0.3 || e.u < -P.ml[e.i] + 0.3) {
          e.vida = 0;
          F.suceso("rebota", e.k, { x: e.x, y: e.y, z: e.z, n: 9, imp: 12 });
        }
      } else if (e.o === "gaviota") {
        const b = e.busca;
        if (!b || b.fin) {
          e.vida = min(e.vida, 1);
          e.z += 9 * dt;
        } else {
          let ds = b.av - (e.av ??= e.k.av);
          const v = lim(b.vel + 16, 40, 66);
          if (ds > 24) {
            e.av += v * dt;
            const q2 = P.desde(e.av + META, P.lee("ln", e.av + META) * 0.6 + sin(e.t * 2.3) * 2, {});
            const f = 1 - exp(-7 * dt);
            e.x += (q2.x - e.x) * f;
            e.y += (q2.y - e.y) * f;
            e.z += (q2.z + 3.6 + sin(e.t * 5) * 0.4 - e.z) * f;
            e.rum = atan2(q2.ty, q2.tx);
          } else {
            const dx = b.x - e.x, dy = b.y - e.y, dz = b.z + 1.2 - e.z, d = hypot(dx, dy, dz), w = b.vel + 13;
            e.pica = 1;
            e.x += dx / d * w * dt;
            e.y += dy / d * w * dt;
            e.z += dz / d * w * dt;
            e.rum = atan2(dy, dx);
          }
        }
      }
      if (e.vida > 0) for (const q2 of K) {
        if (q2 === e.k && e.t < (e.o === "oriciu" ? 0.9 : 0.7) || q2.fin || e.o === "gaviota" && q2 !== e.busca) continue;
        if (hypot(q2.x - e.x, q2.y - e.y) < e.r + 0.85 && abs(q2.z + 0.5 - e.z) < 1.5) {
          if (q2.fant > 0) continue;
          const v = hypot(e.vx, e.vy) || 1;
          if (q2.folixa > 0) {
            e.vida = 0;
            F.suceso("rompe", q2, { x: e.x, y: e.y, z: e.z, o: e.o });
            break;
          }
          const dio = F.tumba(q2, e.o === "oriciu" ? 0.7 : 1, e.vx / v, e.vy / v);
          if (dio) {
            if (e.o === "gaviota") {
              q2.monedas = max(0, q2.monedas - 4);
              if (q2.obj) {
                q2.obj = null;
                q2.usos = 0;
              }
            }
            F.suceso("diana", e.k, { v: q2, o: e.o, x: e.x, y: e.y, z: e.z });
          } else F.suceso("rompe", q2, { x: e.x, y: e.y, z: e.z, o: e.o });
          e.vida = 0;
          break;
        }
      }
    }
    for (let i = this.L.length - 1; i >= 0; i--) if (this.L[i].vida <= 0) this.L.splice(i, 1);
  }
  // decide la máquina
  piensa(k, dt) {
    if (!k.obj) {
      k.pie = 0;
      return 0;
    }
    k.pie = (k.pie || 0) + dt;
    if (k.pie < 0.8 + hash(k.i, this.id) * 1.8) return 0;
    const o2 = k.obj, d = this.K.map((q2) => q2 === k ? 1e9 : q2.av - k.av), cer = d.filter((x) => abs(x) < 9).length, ade = min(...d.filter((x) => x > 0).concat(1e9)), atr = min(...d.filter((x) => x < 0).map((x) => -x).concat(1e9));
    if (k.pie > 9) return 1;
    if (o2 === "sidra" || o2 === "botella") return abs(this.P.lee("k", k.s + 15)) < 0.012 && k.tur <= 0 ? 1 : 0;
    if (o2 === "oriciu") return atr < 16 ? 1 : 0;
    if (o2 === "bolu" || o2 === "fabes") return ade < 32 && ade > 3 ? 1 : 0;
    if (o2 === "gaitazu") return cer ? 1 : 0;
    return k.pie > 2 ? 1 : 0;
  }
};
function mallas(Mini2) {
  const H2 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), R6 = {}, ov = [];
  for (let j = 0; j <= 16; j++) {
    const t = j / 16 * PI;
    ov.push([sin(t) * (0.44 - 0.06 * cos(t)) * 1.02, -cos(t) * 0.6]);
  }
  const pin = [["#d7263d", "#ffd23f", "#1b998b"], ["#2e4b9b", "#f4f1e6", "#f46036"], ["#1b998b", "#ffd23f", "#d7263d"]][0].map(H2);
  R6.guevo = new Mini2().torno(ov, 24, (t, z) => {
    const a2 = z / 0.6, b = abs(a2), zz = abs(t / TAU * 8 % 1 - 0.5) * 2;
    if (b < 0.1) return pin[1];
    if (b < 0.16) return [1, 1, 1];
    if (b < 0.46) return a2 > 0.2 + 0.18 * zz && a2 < 0.3 + 0.18 * zz || a2 < -0.2 - 0.18 * zz && a2 > -0.3 - 0.18 * zz ? [1, 1, 1] : a2 > 0 ? pin[0] : pin[2];
    if (b < 0.54) return pin[1];
    return (floor(t / TAU * 12) + floor(b * 14)) % 2 ? pin[0] : H2("#f4f1e6");
  }, 0.1).sube(40);
  R6.moneda = new Mini2().torno([[0, 0.035], [0.17, 0.035], [0.2, 0.05], [0.27, 0.055], [0.3, 0.03], [0.3, -0.03], [0.27, -0.055], [0.2, -0.05], [0.17, -0.035], [0, -0.035]], 18, (t, z, j) => (j === 1 || j === 8) && cos(t * 4) > 0.2 ? H2("#c98a1c") : H2("#f6c33c"), 0.12, (p) => [p[0], p[2], p[1]]).sube(90);
  {
    const m = new Mini2();
    m.bola(0.3, 8, H2("#3b2148"), 0.02, null, 0.8);
    for (let i = 0; i < 60; i++) {
      const y = 1 - (i + 0.5) / 60 * 2, a2 = i * 2.39996, r = Math.sqrt(1 - y * y), n = [cos(a2) * r, sin(a2) * r, y * 0.85], u = abs(n[2]) > 0.8 ? [1, 0, 0] : [0, 0, 1], s = [n[1] * u[2] - n[2] * u[1], n[2] * u[0] - n[0] * u[2], n[0] * u[1] - n[1] * u[0]], w = [s[1] * n[2] - s[2] * n[1], s[2] * n[0] - s[0] * n[2], s[0] * n[1] - s[1] * n[0]], P = (q2) => [0, 1, 2].map((k) => n[k] * 0.26 + s[k] * q2[0] * 0.032 + w[k] * q2[1] * 0.032), tip = n.map((v) => v * (0.5 + 0.1 * (i * 7 % 5) / 5)), t = [[1, 0], [-0.5, 0.87], [-0.5, -0.87]].map(P);
      for (let k = 0; k < 3; k++) m.tri(t[k], t[(k + 1) % 3], tip, i % 3 ? H2("#6b3f86") : H2("#8f5fae"), [0, 0, 0.25]);
    }
    R6.oriciu = m.sube(30);
  }
  R6.bolu = new Mini2().bola(0.5, 12, (t, z) => abs(z) < 0.05 ? H2("#d7263d") : floor((t + z * 2) * 5) % 3 ? H2("#b5793f") : H2("#9a6230"), 0.02).sube(16);
  R6.faba = new Mini2().torno(ov.map(([r, z]) => [r * 0.62, z * 0.85]), 12, (t, z) => sin(t) > 0.5 && abs(z) < 0.16 ? H2("#c9a06a") : H2("#f6ecd4"), 0.06, (p) => {
    const b = p[2] * p[2] * 0.55;
    return [p[0], p[1] - b, p[2]];
  }).sube(40);
  {
    const m = new Mini2(), az = H2("#0b2a5b"), am = H2("#ffd23f");
    m.caja(0, 0, 0, 1.55, 0.05, 0.6, az, 0.06);
    m.caja(0, -0.02, 0.63, 1.6, 0.07, 0.045, H2("#f4f1e6"), 0.2);
    m.caja(0, -0.02, -0.63, 1.6, 0.07, 0.045, H2("#f4f1e6"), 0.2);
    for (const x of [-1.2, 1.2]) m.caja(x, 0.04, -1.1, 0.05, 0.05, 0.55, H2("#3a4450"));
    for (const y of [-0.058, 0.058]) for (let k = 0; k < 3; k++) {
      const x0 = -1.18 + k * 0.82, w = 0.34, h = 0.42, z = 0.47, al = [0.95, 0.95, 0.95], t = (a2, b, c) => y < 0 ? m.tri(a2, b, c, am, al) : m.tri(a2, c, b, am, al);
      t([x0, y, z], [x0 + h, y, 0], [x0 + w, y, z]);
      t([x0 + w, y, z], [x0 + h, y, 0], [x0 + h + w, y, 0]);
      t([x0, y, -z], [x0 + w, y, -z], [x0 + h, y, 0]);
      t([x0 + w, y, -z], [x0 + h + w, y, 0], [x0 + h, y, 0]);
    }
    R6.panel = m.sube(64);
  }
  return R6;
}

// ../web/js/folixa.js
init_base();
var ACC = { nivel1: ["Derrape", 40], nivel2: ["Derrape de oro", 90], nivel3: ["¡Derrape San Xuan!", 170], roza: ["Por los pelos", 60], rebufo: ["Rebufo", 80], truco: ["Truco", 110], perf: ["Aterrizaje fino", 70], chapuzon: ["Chapuzón", 55], moneda: ["Ayalga", 12], diana: ["¡Diana!", 150], adelanta: ["Adelantamiento", 120], salida: ["Salida perfecta", 160], gaviotas: ["¡Fuera, gaviotas!", 45], muro: ["Al filo", 65], ola: ["Bajo la ola", 160], serpe: ["Debaxo del Cuélebre", 220] };
var Folixa = class {
  constructor(aviso) {
    this.aviso = aviso;
    this.reinicia();
  }
  reinicia() {
    this.m = 0;
    this.p = 0;
    this.t = 0;
    this.tm = 1;
    this.jarra = 0;
    this.total = 0;
    this.mejor = 0;
    this.maxM = 0;
    this.u = {};
    this.lista = {};
  }
  suma(a2, k = 1, det) {
    const [n, v] = ACC[a2], ps = v * k;
    const rep = this.u[a2] || 0;
    this.u[a2] = min(3, rep + 1);
    if (a2 !== "moneda" || this.m > 0) {
      if (a2 !== "moneda") this.m = min(9, this.m + (this.m < 1 ? 1 : rep > 1.4 ? 0.25 : rep > 0.6 ? 0.5 : 1));
      this.p += ps * (rep > 1.4 ? 0.35 : rep > 0.6 ? 0.6 : 1);
      this.tm = max(1.9, 3.5 - floor(this.m) * 0.19);
      this.t = this.tm;
      this.lista[a2] = (this.lista[a2] || 0) + 1;
      this.maxM = max(this.maxM, floor(this.m));
      this.aviso(a2 === "moneda" ? "moneda" : "accion", { a: a2, n: det || n, p: Math.round(ps), m: max(1, floor(this.m)) });
    }
  }
  paso(dt, folixando) {
    for (const k in this.u) this.u[k] = max(0, this.u[k] - dt * 0.28);
    if (this.t > 0) {
      this.t -= dt;
      if (this.t <= 0) this.cobra();
    }
    if (folixando > 0) this.jarra = max(0, folixando / 6.5);
  }
  cobra() {
    const m = max(1, floor(this.m)), s = Math.round(this.p * m);
    if (s > 0) {
      this.total += s;
      this.mejor = max(this.mejor, s);
      const lleno = this.jarra >= 1;
      this.jarra = min(1, this.jarra + min(0.55, s / 2600));
      this.aviso("cobra", { s, m, lleno: !lleno && this.jarra >= 1 });
    }
    this.m = 0;
    this.p = 0;
    this.t = 0;
  }
  pierde() {
    if (this.p > 0) {
      const s = Math.round(this.p * max(1, floor(this.m)));
      this.aviso("pierde", { s, m: floor(this.m) });
    }
    this.m = 0;
    this.p = 0;
    this.t = 0;
  }
};

// ../web/js/camara.js
init_base();
var Camara = class {
  constructor(P) {
    this.P = P;
    this.ojo = [0, 0, 5];
    this.hacia = [0, 0, 0];
    this.arriba = [0, 0, 1];
    this.fov = 1;
    this.dy = 0;
    this.reinicia();
  }
  reinicia() {
    this.rum = null;
    this.trauma = 0;
    this.zS = new Muelle(1.75, 0.78, 0.2);
    this.fv = new Muelle(1.5, 0.62, 0);
    this.al = new Muelle(1.35, 0.7, 0);
    this.bot = new Muelle(4.2, 0.28, 0);
    this.lat = new Muelle(1.2, 0.8, 0);
    this.dist = 5.4;
    this.emp = 0;
    this.t = 0;
    this.o = {};
    this.i = 0;
    this.dirSac = [0, 0];
  }
  golpe(a2, dx = 0, dy = 0) {
    this.trauma = min(1, this.trauma + a2);
    this.dirSac = [dx, dy];
  }
  bote(v) {
    this.bot.golpe(v);
  }
  empuja(k) {
    this.emp = max(this.emp, k);
  }
  sigue(k, dt, vert, red = 1) {
    this.t += dt;
    const P = this.P, v = k.vel, vn = v / 40, cv = v > 3 ? atan2(k.vy, k.vx) : k.rum;
    const obj = k.rum + giro(cv - k.rum) * (k.der ? 0.62 : 0.35);
    if (this.rum === null) {
      this.rum = obj;
      this.zS.fija(k.z);
      this.fv.fija(0);
    }
    const e = giro(obj - this.rum);
    this.rum = giro(this.rum + e * (1 - exp(-(k.tromp > 0 ? 1.6 : 5.4 + abs(e) * 5) * dt)));
    this.emp = max(0, this.emp - dt * 1.4);
    const tu = k.tur > 0 ? sat(k.tur / 0.4) : 0, fo = k.folixa > 0 ? 1 : 0;
    const fv = this.fv.paso((vn * vn * 0.17 + tu * 0.13 + fo * 0.06 + this.emp * 0.1) * red, dt), base = vert ? 1.24 : 1.02;
    this.fov = base + fv * (vert ? 0.75 : 1);
    const D = (vert ? 5.7 : 5) + (vn * 0.55 - tu * 0.45 + (k.aire ? 0.8 : 0));
    this.dist = amort(this.dist, D, tu ? 5 : 2.6, dt);
    const z = this.zS.paso(k.z, dt), la = this.lat.paso(k.der ? k.der * -0.75 : -k.dir * 0.3, dt), c = cos(this.rum), s = sin(this.rum), h = (vert ? 3.05 : 2.12) + (k.aire ? 0.25 : 0), px = k.x - c * this.dist + s * la, py = k.y - s * this.dist - c * la;
    const pz = z + h + this.bot.paso(0, dt);
    this.ojo = [px, py, pz];
    const o2 = P.ubica(px, py, k.idx, this.o), m = 0.5, mx = P.mr[o2.i] - m, mn = -P.ml[o2.i] + m;
    const pared = (q2) => (q2 > 0 ? P.der[o2.i] : P.izq[o2.i]) === 0;
    if (o2.u > mx && pared(1)) {
      this.ojo[0] -= o2.nx * (o2.u - mx);
      this.ojo[1] -= o2.ny * (o2.u - mx);
    } else if (o2.u < mn && pared(-1)) {
      this.ojo[0] -= o2.nx * (o2.u - mn);
      this.ojo[1] -= o2.ny * (o2.u - mn);
    }
    const zg = P.alto(o2.s, lim(o2.u, -P.ml[o2.i], P.mr[o2.i])) + 0.75;
    if (this.ojo[2] < zg) this.ojo[2] = zg;
    const ad = 5.5 + v * 0.1, zt = mez(z, k.z, 0.35) + (vert ? 1.2 : 1.02);
    this.hacia = [k.x + c * ad + k.nor[0] * 0.2, k.y + s * ad, zt + P.pend[k.idx] * (c * P.tx[k.idx] + s * P.ty[k.idx]) * ad * (k.aire ? 0.35 : 0.8)];
    this.trauma = max(0, this.trauma - dt * (1.5 + this.trauma * 0.8));
    const T2 = this.t, a2 = this.trauma ** 2 * red, vi = (k.aire ? 0 : k.vib * vn * 0.02 + vn * vn * 6e-3 + tu * 8e-3) * red;
    const n = (f, q2) => ruido1(T2 * f, q2), sx = a2 * 0.34 * n(17, 1) + vi * n(23, 2), sy = a2 * 0.3 * n(19, 3) + vi * n(27, 4), sr = a2 * 0.1 * n(13, 5) + vi * 0.25 * n(15, 6), rx2 = -s, ry2 = c;
    this.ojo[0] += rx2 * sx + this.dirSac[0] * a2 * 0.25;
    this.ojo[1] += ry2 * sx + this.dirSac[1] * a2 * 0.25;
    this.ojo[2] += sy;
    this.hacia[0] += rx2 * sx * 1.7;
    this.hacia[1] += ry2 * sx * 1.7;
    this.hacia[2] += sy * 1.6;
    const ro = this.al.paso(lim(k.acL * -11e-4 + (k.der || 0) * -0.02, -0.1, 0.1) * red, dt) + sr, r = [s, -c, 0];
    this.arriba = norma([r[0] * sin(ro), r[1] * sin(ro), cos(ro)]);
    this.dy = vert ? -0.11 : -0.1;
  }
  // tomas fijas y paseos: título, elección, presentación y meta
  toma(ojo, hacia, fov, dt = 1, k = 1e3) {
    const f = 1 - exp(-k * dt);
    for (let i = 0; i < 3; i++) {
      this.ojo[i] += (ojo[i] - this.ojo[i]) * f;
      this.hacia[i] += (hacia[i] - this.hacia[i]) * f;
    }
    this.fov = this.fov + (fov - this.fov) * f;
    this.arriba = [0, 0, 1];
    this.dy = 0;
  }
};

// ../web/js/efectos.js
init_gl();
init_base();
var NIVC = [[0.8, 0.9, 1], [0.22, 0.72, 1], [1, 0.55, 0.1], [1, 0.22, 0.72]];
var R = Math.random;
var rr = (a2, b) => a2 + (b - a2) * R();
var g = () => (R() + R() + R() - 1.5) * 0.8;
var Efectos = class {
  constructor(J2) {
    this.J = J2;
    this.ac = new Float32Array(64);
    this.pausa = 0;
    this.lente = 0;
    this.olaT = 6;
    this.ola = null;
    this.hu = [];
    this.t = 0;
  }
  prepara() {
    this.PH = new Prog("huella", "layout(location=0) in vec4 aP; out vec4 vC; layout(location=1) in vec4 aC; void main(){ vC=aC; gl_Position=vec4(aP.xy,0.,1.); }", "in vec4 vC; out vec4 o; void main(){ o=vC; }");
    this.L = lienzo(192, 4096, { fmt: "rgba8" });
    gl.bindTexture(gl.TEXTURE_2D, this.L.tex.h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    this.hb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.hb);
    gl.bufferData(gl.ARRAY_BUFFER, 64 * 6 * 32, gl.DYNAMIC_DRAW);
    this.hv = malla([[this.hb, 32, [[0, 4, gl.FLOAT, 0, 0], [1, 4, gl.FLOAT, 0, 16]]]]);
    this.limpia();
  }
  limpia() {
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.L.f);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  // huellas en coordenadas de pista: goma (rojo) y rastro seco (verde). Se quedan de una vuelta para otra
  huellas(dt) {
    const L = this.P_ = this.J.P.L, h = this.hu;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.L.f);
    gl.viewport(0, 0, 192, 4096);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.BLEND);
    gl.bindVertexArray(this.hv);
    this.hd = (this.hd || 0) + dt;
    if (this.hd > 0.5) {
      const k = exp(-this.hd * (0.045 + 0.22 * this.J.E.lluvia));
      this.hd = 0;
      gl.blendColor(k, k, k, k);
      gl.blendFunc(gl.ZERO, gl.CONSTANT_ALPHA);
      const q2 = new Float32Array([-1, -1, 0, 0, 0, 0, 0, 0, 3, -1, 0, 0, 0, 0, 0, 0, -1, 3, 0, 0, 0, 0, 0, 0]);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.hb);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, q2);
      this.PH.usa();
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (h.length) {
      const n = min(h.length, 64), d = new Float32Array(n * 48);
      for (let i = 0; i < n; i++) {
        const [s0, u0, s1, u1, a2, b] = h[i], w = 0.16, X = (u) => (u + 14) / 28 * 2 - 1, Y = (s) => s / L * 2 - 1;
        const V = [[u0 - w, s0], [u0 + w, s0], [u1 + w, s1], [u0 - w, s0], [u1 + w, s1], [u1 - w, s1]];
        V.forEach((q2, k) => d.set([X(q2[0]), Y(q2[1]), 0, 0, a2, b, 0, 1], (i * 6 + k) * 8));
      }
      gl.blendEquation(gl.MAX);
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.hb);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, d);
      this.PH.usa();
      gl.drawArrays(gl.TRIANGLES, 0, n * 6);
      gl.blendEquation(gl.FUNC_ADD);
      h.length = 0;
    }
    gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  cad(i, tasa, dt) {
    this.ac[i] += tasa * dt;
    const n = floor(this.ac[i]);
    this.ac[i] -= n;
    return min(n, 14);
  }
  rueda(k, q2) {
    const a2 = EJES[["RDI", "RDD", "RTI", "RTD"][q2]], c = cos(k.rum), s = sin(k.rum);
    return [k.x + s * a2[0] + c * a2[1], k.y - c * a2[0] + s * a2[1], k.z + 0.05];
  }
  chispas(x, y, z, n, v, c, nx = 0, ny = 0, zs = z - 0.4, l = 1) {
    const P = this.J.part;
    n = n * P.cal;
    for (let i = 0; i < n; i++) {
      const a2 = R() * TAU, e = R(), w = v * (0.25 + 0.9 * R() * R());
      P.echa({ t: T_.CHISPA, x, y, z, vx: cos(a2) * w * 0.8 - nx * v * 0.7 * e, vy: sin(a2) * w * 0.8 - ny * v * 0.7 * e, vz: rr(0.1, 0.8) * w + 1, r: rr(0.018, 0.04) * l, es: 0.035, c: [c[0] * rr(0.8, 1.2), c[1] * rr(0.7, 1.2), c[2]], vida: rr(0.18, 0.55) * l, g: 20, f: 0.8, zs, bo: 0.42 });
    }
  }
  // efectos continuos de cada kart
  kart(k, i, dt, cerca) {
    const J2 = this.J, P = J2.part, E2 = J2.E, v = k.vel, pro = k.humano, b = i * 8, wet = E2.moj, zg = J2.P.alto(k.s, k.u);
    const base = pro ? 1 : cerca ? 0.55 : 0.18;
    if (!cerca && !pro) {
      this.ant(k);
      return;
    }
    if (!k.aire && v > 6) {
      const ch = k.charco, vn = v / 38, tu = k.tur > 0 ? 1.35 : 1;
      const ta = (wet * 20 + ch * 80) * vn * vn * base * P.cal;
      for (let q2 = 2; q2 < 4; q2++) {
        const [x, y, z] = this.rueda(k, q2);
        let n = this.cad(b + q2, ta, dt);
        while (n--) {
          const l = (q2 === 2 ? -1 : 1) * rr(0.1, 1) * (1 + ch * 3), s = sin(k.rum), c = cos(k.rum);
          P.echa({ t: T_.GOTA, x: x + g() * 0.2, y: y + g() * 0.2, z, vx: k.vx * rr(0.25, 0.6) + s * l * 2.2, vy: k.vy * rr(0.25, 0.6) - c * l * 2.2, vz: rr(1.2, 4.2) * vn * (1 + ch), r: rr(0.01, 0.024), es: 0.01, c: [0.85, 0.92, 0.98], a: 0.9, vida: rr(0.3, 0.7), g: 17, f: 1.1, zs: zg });
        }
        n = this.cad(b + q2 - 2, (wet * 11 + ch * 26) * vn * vn * base * P.cal, dt);
        while (n--) P.echa({ t: T_.HUMO, x, y, z: z + 0.1, vx: k.vx * rr(0.35, 0.62), vy: k.vy * rr(0.35, 0.62), vz: rr(0.4, 1.6), r: rr(0.16, 0.32), dr: rr(1, 2.1), c: [0.86, 0.9, 0.94], a: 0.1 + 0.08 * ch, vida: rr(0.35, 0.8), f: 2.2, zs: zg });
      }
      if (ch > 0.12) for (let q2 = 0; q2 < 4; q2++) {
        this.lt ||= new Float32Array(32);
        const z = i * 4 + q2;
        this.lt[z] += ch * vn * vn * (q2 < 2 ? 9 : 22) * base * (0.12 + 0.88 * P.cal) * dt;
        while (this.lt[z] >= 1) {
          this.lt[z]--;
          this.lamina(k, q2, (0.45 + 0.75 * ch) * vn, q2 < 2 ? 0.75 : 1, zg);
        }
      }
      if (ch > 0.45 && (k.chA || 0) <= 0.45 && v > 14) this.salpica(k, ch);
      k.chA = ch;
      if (k.der) {
        const sl = abs(k.vl), c = NIVC[k.niv], q2 = k.der > 0 ? 2 : 3;
        for (const w of [q2, 5 - q2]) {
          const [x, y, z] = this.rueda(k, w), f = w === q2 ? 1 : 0.4;
          let n = this.cad(b + 4, sl * (2.2 + k.niv * 2.6) * base * f * P.cal, dt);
          while (n--) {
            const c0 = cos(k.rum), s0 = sin(k.rum);
            P.echa({ t: T_.CHISPA, x, y, z, vx: k.vx * 0.55 - c0 * rr(2, 6) + s0 * k.der * -rr(1, 5) + g() * 3, vy: k.vy * 0.55 - s0 * rr(2, 6) - c0 * k.der * -rr(1, 5) + g() * 3, vz: rr(1.5, 5 + k.niv * 1.4), r: rr(0.016, 0.03) * (1 + k.niv * 0.28), es: 0.034, c, vida: rr(0.16, 0.42) * (1 + k.niv * 0.2), g: 21, f: 0.7, zs: zg, bo: 0.45 });
          }
          if (wet < 0.75 || R() < 0.3) {
            n = this.cad(b + 5, sl * 1.5 * base * f * (1.2 - wet) * P.cal, dt);
            while (n--) P.echa({ t: T_.HUMO, x, y, z: z + 0.08, vx: k.vx * 0.3 + g(), vy: k.vy * 0.3 + g(), vz: rr(0.3, 1.1), r: rr(0.14, 0.28), dr: rr(0.9, 1.7), c: k.niv ? c.map((v2) => 0.55 + v2 * 0.4) : [0.75, 0.75, 0.76], a: 0.22, vida: rr(0.5, 1.1), f: 2.4, zs: zg });
          }
        }
      }
      if (k.piso === 2 && v > 10) {
        let n = this.cad(b + 6, vn * 34 * base, dt);
        while (n--) {
          const [x, y, z] = this.rueda(k, 2 + (R() < 0.5));
          P.echa({ t: T_.HOJA, x, y, z, vx: k.vx * 0.3 + g() * 3, vy: k.vy * 0.3 + g() * 3, vz: rr(2, 5.5), r: rr(0.04, 0.08), c: R() < 0.8 ? [0.38, 0.58, 0.18] : [0.45, 0.33, 0.2], vida: rr(0.4, 0.9), g: 12, f: 1.6, vr: rr(-14, 14), zs: zg });
        }
      }
    } else k.chA = 1;
    if (k.tur > 0 || k.folixa > 0) {
      const c = cos(k.rum), s = sin(k.rum), f = sat(k.tur * 3) * (0.6 + k.turV / 20);
      for (const l of [-1, 1]) {
        let n = this.cad(b + 7, 62 * base * f, dt);
        while (n--) P.echa({ t: T_.LLAMA, x: k.x - c * 1.02 + s * 0.24 * l, y: k.y - s * 1.02 - c * 0.24 * l, z: k.z + 0.42, vx: k.vx - c * rr(4, 9), vy: k.vy - s * rr(4, 9), vz: rr(-0.2, 0.8), r: rr(0.12, 0.2) * (0.8 + f * 0.5), dr: -0.35, c: k.turC || [1, 0.5, 0.1], vida: rr(0.08, 0.17), rot: 0 });
      }
    }
    if (k.folixa > 0) {
      let n = this.cad(40 + i, 70 * base, dt);
      while (n--) this.confeti(k.x + g(), k.y + g(), k.z + rr(0.2, 1.4), k.vx * 0.5, k.vy * 0.5, 1, zg);
    }
    this.ant(k);
  }
  ant(k) {
    const J2 = this.J, a2 = k.ha;
    if (a2 && !k.aire && k.vel > 5 && abs(k.s - a2[0]) < 6) {
      const dr = k.der ? sat(abs(k.vl) / 9) * 0.9 : k.acF < -20 ? 0.5 : k.tur > 0.9 && k.turV > 9 ? 0.35 : 0, se = J2.E.moj > 0.3 ? 0.55 * sat(k.vel / 20) : 0;
      const rel = k.rum - Math.atan2(J2.P.ty[k.idx], J2.P.tx[k.idx]), w = 0.66 * cos(rel), e = 0.62 * sin(rel);
      for (const l of [-1, 1]) this.hu.push([a2[0], a2[1] + l * w + e * 0.8, k.s, k.u + l * w + e * 0.8, dr * (l === -k.der || !k.der ? 1 : 0.55), se]);
    }
    k.ha = [k.s, k.u];
  }
  // lámina: la cortina de agua que abre una rueda. Sale hacia fuera, hacia arriba y un poco atrás, y se rasga sola
  lamina(k, q2, F, s, zg) {
    const P = this.J.part, [x, y, z] = this.rueda(k, q2), l = q2 & 1 ? 1 : -1, c = cos(k.rum), n = sin(k.rum), fu = rr(0.55, 1), ar = rr(0.4, 0.95), at = rr(0.05, 0.55), m = hypot(fu, ar, at), dx = (n * l * fu - c * at) / m, dy = (-c * l * fu - n * at) / m, dz = ar / m, r = rr(0.3, 0.55) * (0.45 + 0.65 * F) * s;
    P.echa({ t: T_.LAMINA, x: x + dx * r * 0.9, y: y + dy * r * 0.9, z: z + dz * r * 0.9 - 0.04, vx: k.vx * rr(0.74, 0.9) + dx * rr(2, 4.6) * F, vy: k.vy * rr(0.74, 0.9) + dy * rr(2, 4.6) * F, vz: dz * rr(1.6, 3.6) * F, r, dr: rr(1.5, 2.7) * (0.5 + F * 0.55) * s, c: [dx, dy, dz], vida: rr(0.22, 0.4) * (0.75 + 0.35 * F), g: 6, f: 1.1, zs: zg });
  }
  salpica(k, f) {
    const J2 = this.J, P = J2.part, v = k.vel, F = f * (v / 38) ** 2, n = 40 * F * (k.humano ? 1 : 0.4) * P.cal, zg = k.z;
    const c = cos(k.rum), s = sin(k.rum);
    for (let i = 0; i < n; i++) {
      const l = R() < 0.5 ? -1 : 1;
      P.echa({ t: T_.GOTA, x: k.x + c * 0.7 + s * l * 0.6, y: k.y + s * 0.7 - c * l * 0.6, z: k.z + 0.1, vx: k.vx * rr(0.5, 0.95) + s * l * rr(2, 9) * (0.5 + F), vy: k.vy * rr(0.5, 0.95) - c * l * rr(2, 9) * (0.5 + F), vz: rr(2, 7.5) * (0.4 + F * 0.8), r: rr(0.012, 0.036), es: 0.01, c: [0.85, 0.92, 0.98], a: 0.95, vida: rr(0.4, 0.95), g: 19, f: 0.7, zs: zg });
    }
    for (let i = 0; i < (k.humano ? 8 : 4) * (0.2 + 0.8 * P.cal); i++) this.lamina(k, i % 4, 0.7 + F * 0.6, rr(1, 1.7), zg);
    for (let i = 0; i < 5 * F; i++) P.echa({ t: T_.HUMO, x: k.x + g(), y: k.y + g(), z: k.z + 0.3, vx: k.vx * 0.6 + g() * 3, vy: k.vy * 0.6 + g() * 3, vz: rr(1, 3), r: rr(0.3, 0.5), dr: rr(2, 4), c: [0.88, 0.92, 0.96], a: 0.14, vida: rr(0.4, 0.9), f: 1.8, zs: zg });
    for (let i = 0; i < 3; i++) P.echa({ t: T_.ANILLO, x: k.x + g(), y: k.y + g(), z: zg + 0.03, r: 0.3, dr: rr(3, 6), es: 0.05, c: [0.8, 0.88, 0.95], a: 0.5, vida: rr(0.35, 0.6), zs: zg - 1 });
    J2.audio.uno("charco", k, F);
    if (k.humano) {
      this.lente = min(1, this.lente + F * 0.75);
      J2.cam.golpe(0.1 * F);
      J2.vibra(8);
      if (k.der) J2.fol.suma("chapuzon", 0.6 + F * 0.6);
    }
  }
  confeti(x, y, z, vx, vy, n, zs, f = 1) {
    const C2 = [[0.98, 0.82, 0.15], [0.05, 0.32, 0.75], [0.88, 0.15, 0.22], [0.98, 0.98, 0.95], [0.1, 0.65, 0.5], [0.95, 0.45, 0.15]];
    for (let i = 0; i < n; i++) this.J.part.echa({ t: T_.CONFETI, x, y, z, vx: vx + g() * 5 * f, vy: vy + g() * 5 * f, vz: rr(1, 6) * f, r: rr(0.035, 0.065), c: C2[floor(R() * 6)], vida: rr(1.2, 3), g: 5.5, f: 1.6, vr: rr(-12, 12), zs, bo: 0.05 });
  }
  para(t) {
    this.pausa = max(this.pausa, t * (this.J.op.sacudida ? 1 : 0.4));
  }
  // sucesos de la física
  suceso(e) {
    const J2 = this.J, k = e.k, yo = k.humano, P = J2.part, A = J2.audio, cam = J2.cam, d = hypot(k.x - J2.yo.x, k.y - J2.yo.y);
    const cerca = d < 60, an = J2.an[k.i], zg = k.z;
    switch (e.t) {
      case "muro": {
        const f = sat(e.imp / 22);
        if (cerca) {
          this.chispas(e.x, e.y, e.z, 6 + f * 60, 5 + f * 11, [1, 0.75, 0.35], e.lado * J2.P.nx[k.idx], e.lado * J2.P.ny[k.idx], zg);
          if (f > 0.25) for (let i = 0; i < 5 * f + 1; i++) P.echa({ t: T_.HUMO, x: e.x, y: e.y, z: e.z, vx: g() * 3, vy: g() * 3, vz: rr(0.5, 2), r: 0.2, dr: 1.6, c: [0.7, 0.68, 0.65], a: 0.3, vida: rr(0.4, 0.9), f: 2, zs: zg });
          A.uno("muro", k, f);
          an.mSq.golpe(-f * 5);
          an.mAl.golpe(e.lado * f * 6);
          if (f > 0.35) an.haz("golpe", 0.7, R());
        }
        if (yo) {
          cam.golpe(0.12 + f * 0.75, J2.P.nx[k.idx] * e.lado, J2.P.ny[k.idx] * e.lado);
          if (f > 0.2) this.para(0.018 + f * 0.085);
          J2.vibra(20 + f * 60);
          if (e.imp > 6.5) J2.fol.pierde();
        }
        break;
      }
      case "roce":
        if (cerca && R() < 0.6) {
          this.chispas(e.x, e.y, e.z, 2, 3 + e.v * 0.1, [1, 0.7, 0.3], e.lado * J2.P.nx[k.idx], e.lado * J2.P.ny[k.idx], zg);
          if (yo) {
            cam.golpe(0.012);
            A.uno("roce", k, e.v / 45);
          }
        }
        break;
      case "choque": {
        const f = sat(e.imp / 14), b = e.b, ay = yo || b.humano;
        if (!cerca) break;
        this.chispas(e.x, e.y, e.z, 5 + f * 34, 4 + f * 8, [1, 0.85, 0.5], 0, 0, zg);
        P.echa({ t: T_.DESTELLO, x: e.x, y: e.y, z: e.z, r: 0.5 + f * 1.1, c: [1, 0.9, 0.7], a: 0.5 + f * 0.6, vida: 0.1 });
        A.uno("choque", k, f);
        for (const [q2, s] of [[k, 1], [b, -1]]) {
          const a2 = J2.an[q2.i];
          a2.mSq.golpe(-f * 4);
          a2.mAl.golpe(s * f * 5 * (R() < 0.5 ? 1 : -1));
          if (f > 0.3) a2.haz("golpe", 0.5, R());
          q2.mira = s;
        }
        if (ay) {
          cam.golpe(0.08 + f * 0.45, e.nx, e.ny);
          if (f > 0.25) this.para(0.012 + f * 0.06);
          J2.vibra(12 + f * 40);
        }
        break;
      }
      case "salto":
        an.mSq.golpe(1.6);
        if (cerca) A.uno("salto", k, 0.5);
        break;
      case "derrape":
        an.mSq.golpe(-1.2);
        if (yo) A.uno("engancha", k, 0.6);
        break;
      case "nivel": {
        const c = NIVC[e.n];
        if (cerca) {
          for (let q2 = 2; q2 < 4; q2++) {
            const [x, y, z] = this.rueda(k, q2);
            this.chispas(x, y, z, 9 + e.n * 9, 5 + e.n * 2, c, 0, 0, zg, 1.2);
            P.echa({ t: T_.DESTELLO, x, y, z: z + 0.1, r: 0.5 + e.n * 0.22, c, a: 1.1, vida: 0.16 });
          }
          k.golpeC = [c[0] * 0.5, c[1] * 0.5, c[2] * 0.5];
          k.golpeT = 0.1;
        }
        if (yo) {
          A.nivel(e.n);
          cam.golpe(0.04 * e.n);
          J2.vibra(6 + e.n * 5);
          J2.ui.nivel(e.n);
        }
        break;
      }
      case "turbo": {
        const F = { derrape: e.f, suelo: 0.75, truco: 0.55 * e.f, rebufo: 0.6, sidra: 1, salida: 1.1 }[e.por] || 0.6;
        k.turC = e.por === "derrape" ? NIVC[e.n] : e.por === "sidra" ? [1, 0.82, 0.25] : e.por === "suelo" ? [0.2, 0.8, 1] : [1, 0.5, 0.1];
        an.mCa.golpe(F * 2.4);
        an.mSq.golpe(F * 1.2);
        if (cerca) {
          const c = cos(k.rum), s = sin(k.rum);
          for (let i = 0; i < 16 * F * P.cal; i++) P.echa({ t: T_.LLAMA, x: k.x - c * 1.1, y: k.y - s * 1.1, z: k.z + 0.45, vx: k.vx * 0.7 - c * rr(3, 10) + g() * 3, vy: k.vy * 0.7 - s * rr(3, 10) + g() * 3, vz: g() * 3, r: rr(0.2, 0.4), dr: 0.3, c: k.turC, vida: rr(0.12, 0.3), rot: 0 });
          A.uno("turbo", k, F);
        }
        if (yo) {
          cam.empuja(F);
          cam.golpe(0.1 + F * 0.12);
          J2.vibra(14 + F * 18);
          if (e.por === "derrape") J2.fol.suma("nivel" + e.n);
          if (e.por === "rebufo") J2.fol.suma("rebufo");
          J2.ui.turbo(F);
          this.ca = 22e-4 * F;
        }
        break;
      }
      case "vuela":
        an.mSq.golpe(1.5);
        if (yo) A.uno("vuela", k, sat(e.vz / 9));
        break;
      case "truco":
        an.haz(e.n === "superman" ? "superman" : e.n === "aguila" ? "aguila" : "alegria", 0.75, R());
        if (cerca) {
          A.uno("truco", k, 0.8);
          for (let i = 0; i < 14; i++) P.echa({ t: T_.DESTELLO, x: k.x + g(), y: k.y + g(), z: k.z + rr(0.2, 1.4), vx: k.vx * 0.9 + g() * 3, vy: k.vy * 0.9 + g() * 3, vz: k.vz + g() * 3, r: rr(0.05, 0.14), c: [1, 0.85, 0.3], vida: rr(0.25, 0.5) });
        }
        if (yo) J2.vibra(10);
        break;
      case "aterriza": {
        const f = sat(e.imp / 17);
        an.mSq.golpe(-f * 9 - 0.6);
        an.mZ.golpe(-f * 1.6);
        if (cerca) {
          const wet = J2.E.moj;
          for (let i = 0; i < 18 * f * P.cal + 2; i++) {
            const a2 = R() * TAU, w = rr(2, 7) * (0.4 + f);
            P.echa({ t: T_.HUMO, x: k.x + cos(a2) * 0.6, y: k.y + sin(a2) * 0.6, z: zg + 0.12, vx: k.vx * 0.5 + cos(a2) * w, vy: k.vy * 0.5 + sin(a2) * w, vz: rr(0.2, 1.1), r: rr(0.16, 0.3), dr: rr(1, 2.4), c: wet > 0.5 ? [0.85, 0.89, 0.93] : [0.66, 0.6, 0.52], a: 0.24, vida: rr(0.35, 0.85), f: 3, zs: zg });
          }
          P.echa({ t: T_.ANILLO, x: k.x, y: k.y, z: zg + 0.04, vx: k.vx * 0.5, vy: k.vy * 0.5, r: 0.5, dr: 5 + 7 * f, es: 0.16, c: [0.9, 0.92, 0.95], a: 0.5 * f + 0.1, vida: 0.34, zs: zg - 1 });
          A.uno("aterriza", k, f);
        }
        if (yo) {
          cam.golpe(f * 0.42);
          cam.bote(-f * 4.2);
          if (f > 0.5) this.para(f * 0.045);
          J2.vibra(15 + f * 35);
          if (e.truco) J2.fol.suma("truco", 0.5 + e.ta, { mortal: "Mortal", superman: "Supermán", aguila: "L'Águila", peonza: "Peonza", barrena: "Barrena", tirabuzon: "Tirabuzón" }[e.truco]);
          else if (e.perf) {
            J2.fol.suma("perf");
            k.turbo(0.6, 7);
          }
        }
        break;
      }
      case "tumbo": {
        an.sale(k, [k.vx * 0.93 + g() * 3, k.vy * 0.93 + g() * 3, 6.5 + 4.5 * e.f + R() * 2], J2.P);
        k.golpeC = [1, 1, 1];
        k.golpeT = 0.07;
        if (cerca) {
          this.chispas(k.x, k.y, k.z + 0.6, 34, 10, [1, 0.8, 0.4], 0, 0, zg);
          P.echa({ t: T_.DESTELLO, x: k.x, y: k.y, z: k.z + 0.8, r: 2.4, c: [1, 0.9, 0.7], a: 1.2, vida: 0.12 });
          for (let i = 0; i < 12; i++) P.echa({ t: T_.HUMO, x: k.x + g(), y: k.y + g(), z: k.z + 0.5, vx: g() * 5, vy: g() * 5, vz: rr(1, 4), r: 0.3, dr: 2, c: [0.95, 0.93, 0.9], a: 0.4, vida: rr(0.4, 0.9), f: 2.5, zs: zg });
          if (k.monedas > 0) {
            const n = min(3, k.monedas);
            k.monedas -= n;
            for (let i = 0; i < n * 3; i++) P.echa({ t: T_.DESTELLO, x: k.x, y: k.y, z: k.z + 0.8, vx: g() * 8, vy: g() * 8, vz: rr(4, 9), r: 0.16, c: [1, 0.75, 0.2], vida: rr(0.6, 1.1), g: 18, zs: zg, bo: 0.5 });
          }
          A.uno("tumbo", k, 1);
          A.voz(k, 1);
        }
        if (yo) {
          cam.golpe(0.85);
          this.para(0.11);
          J2.vibra(90);
          J2.fol.pierde();
          J2.ui.aviso("¡Al suelu!", "mal");
        }
        break;
      }
      case "moneda": {
        if (cerca) for (let i = 0; i < 6; i++) P.echa({ t: T_.DESTELLO, x: k.x + g() * 0.5, y: k.y + g() * 0.5, z: k.z + rr(0.5, 1.3), vx: k.vx * 0.85 + g() * 3, vy: k.vy * 0.85 + g() * 3, vz: rr(1, 4), r: rr(0.05, 0.12), c: [1, 0.8, 0.25], vida: rr(0.2, 0.45), g: 6 });
        if (yo) {
          A.moneda(k.monedas);
          J2.fol.suma("moneda");
          J2.ui.moneda(k.monedas);
          J2.vibra(4);
        }
        break;
      }
      case "caja": {
        const o2 = J2.P.desde(e.c.s, e.c.u, {}), C2 = [[0.85, 0.15, 0.22], [0.98, 0.82, 0.25], [0.1, 0.6, 0.5], [0.97, 0.96, 0.92]];
        if (cerca || yo) {
          for (let i = 0; i < 26 * P.cal; i++) P.echa({ t: i % 2 ? T_.CONFETI : T_.HOJA, x: o2.x + g() * 0.3, y: o2.y + g() * 0.3, z: o2.z + 1 + g() * 0.4, vx: k.vx * rr(0.3, 0.8) + g() * 6, vy: k.vy * rr(0.3, 0.8) + g() * 6, vz: rr(1, 7), r: rr(0.05, 0.13), c: C2[i % 4], vida: rr(0.5, 1.2), g: 15, f: 1, vr: rr(-16, 16), zs: o2.z, bo: 0.3 });
          P.echa({ t: T_.DESTELLO, x: o2.x, y: o2.y, z: o2.z + 1, vx: k.vx * 0.6, vy: k.vy * 0.6, r: 1.2, c: [1, 0.9, 0.6], vida: 0.12 });
          A.uno("guevo", k, 0.8);
        }
        if (yo) {
          cam.golpe(0.05);
          J2.vibra(8);
        }
        break;
      }
      case "objeto":
        if (yo) {
          J2.ui.objeto(e.o);
          A.uno("objeto", k, 0.7);
        }
        break;
      case "usa":
        an.haz("lanza", 0.5);
        if (cerca) A.uno("usa", k, 0.7);
        break;
      case "rebota":
        if (hypot(e.x - J2.yo.x, e.y - J2.yo.y) < 45) {
          this.chispas(e.x, e.y, e.z, 12, 6, [1, 0.75, 0.4], 0, 0, e.z - 0.5);
          A.punto("rebota", e.x, e.y, sat(e.imp / 40));
        }
        break;
      case "diana": {
        an.haz("puño", 0.8);
        if (yo) {
          J2.fol.suma("diana", 1, "Le das " + CON.a(e.v.p.id));
          this.para(0.05);
          A.uno("diana", k, 1);
          J2.vibra(30);
        }
        if (e.v.humano) J2.ui.aviso(CON.El(k.p.id) + " te dio con " + ({ oriciu: "un oriciu", bolu: "un bolu", fabes: "una faba", gaviota: "la gaviota", gaitazu: "un gaitazu" }[e.o] || "algo"), "mal");
        if (R() < 0.6) A.voz(k, 0.8);
        break;
      }
      case "rompe":
        this.chispas(e.x, e.y, e.z, 26, 9, [1, 0.6, 0.9], 0, 0, zg);
        if (cerca) A.uno("choque", k, 0.7);
        break;
      case "gaitazu":
        for (let i = 0; i < 3; i++) P.echa({ t: T_.ANILLO, x: k.x, y: k.y, z: k.z + 0.2 + i * 0.5, vx: k.vx, vy: k.vy, r: 0.8, dr: 26 - i * 4, es: 0.55, c: [1, 0.45, 0.62], a: 0.9, vida: 0.5 + i * 0.06, zs: zg - 2 });
        for (let i = 0; i < 40 * P.cal; i++) {
          const a2 = R() * TAU;
          P.echa({ t: T_.DESTELLO, x: k.x, y: k.y, z: k.z + 0.7, vx: k.vx + cos(a2) * 22, vy: k.vy + sin(a2) * 22, vz: rr(-1, 4), r: rr(0.1, 0.25), c: [1, 0.5, 0.7], vida: rr(0.25, 0.5), f: 1.5 });
        }
        if (cerca) {
          A.uno("gaitazu", k, 1);
          cam.golpe(yo ? 0.45 : 0.3 * (1 - d / 60));
        }
        if (yo) this.para(0.05);
        break;
      case "truenu":
        J2.clima.rel = 1.5;
        J2.clima.ti = 0;
        J2.clima.rayo = [cos(k.rum) * 0.7, sin(k.rum) * 0.7, 0, 1.5];
        A.trueno(1.4, 0.1);
        cam.golpe(0.35);
        if (yo) J2.ui.aviso("¡Truenu!", "bien");
        break;
      case "rayo": {
        if (cerca || yo) {
          let x = k.x, y = k.y, z = k.z + 22;
          for (let i = 0; i < 14; i++) {
            const nx = k.x + g() * 1.6 * (1 - i / 14), ny = k.y + g() * 1.6 * (1 - i / 14), nz = k.z + 22 * (1 - (i + 1) / 14);
            P.echa({ t: T_.CHISPA, x: (x + nx) / 2, y: (y + ny) / 2, z: (z + nz) / 2, vx: (nx - x) * 0.01, vy: (ny - y) * 0.01, vz: (nz - z) * 0.01, r: 0.12, es: 72, c: [0.75, 0.85, 1.3], a: 2, vida: rr(0.1, 0.22) });
            x = nx;
            y = ny;
            z = nz;
          }
          this.chispas(k.x, k.y, k.z + 0.5, 30, 9, [0.6, 0.8, 1.2], 0, 0, zg);
        }
        if (yo) J2.ui.aviso(CON.El(e.por.p.id) + " te manda un truenu", "mal");
        break;
      }
      case "roba":
        if (yo) J2.ui.aviso("El Sumiciu roba " + CON.a(e.v.p.id), "bien");
        if (e.v.humano) {
          J2.ui.aviso(CON.El(k.p.id) + " te roba el objeto", "mal");
          J2.ui.objeto(null);
        }
        A.uno("sumiciu", k, 1);
        break;
      case "pierde":
        if (yo) A.uno("pierde", k, 0.5);
        break;
      case "vuelta":
        J2.vueltaDe(k, e);
        break;
    }
  }
  // el mar en San Pedro: con temporal, las olas saltan la balaustrada y barren la calzada
  olas(dt) {
    const J2 = this.J, P = J2.part, E2 = J2.E, f = sat((E2.oleaje - 0.9) / 0.8);
    this.olaT -= dt * (0.35 + f);
    const s0 = [448, 482, 516, 552];
    if (this.olaT < 0 && J2.serpe.e === "fuera") {
      this.olaT = 2.6 + R() * 3.4;
      const s = s0[floor(R() * 4)], ds = mod(s - J2.yo.s + 60, J2.P.L) - 60;
      if (ds < 170) this.ola = { s, t: 0, f: 0.35 + f * rr(0.7, 1.15), n: 0, da: 0 };
    }
    const o2 = this.ola;
    if (!o2) return;
    o2.t += dt;
    const i = J2.P.idx(o2.s), m = J2.P.mr[i], q2 = J2.P.desde(o2.s, m + 0.8, {}), nx = -q2.nx, ny = -q2.ny;
    if (o2.t < 0.42) {
      let n = min(24, this.cad(50, 340 * o2.f * P.cal, dt));
      while (n--) {
        const l = g() * 9, e = R();
        P.echa({ t: e < 0.6 ? T_.GOTA : T_.HUMO, x: q2.x + q2.tx * l, y: q2.y + q2.ty * l, z: q2.z - 1.5 + R(), vx: nx * rr(1, 10) * o2.f + g() * 2, vy: ny * rr(1, 10) * o2.f + g() * 2, vz: rr(9, 17) * o2.f ** 0.5, r: e < 0.6 ? rr(0.03, 0.075) : rr(0.5, 1), dr: e < 0.6 ? 0 : rr(1.4, 3), es: e < 0.6 ? 0.012 : 0, c: [0.9, 0.94, 0.96], a: e < 0.6 ? 0.95 : 0.3, vida: rr(1, 1.9), g: 17, f: 0.35, zs: q2.z - (abs(l) < 9 ? 0 : 3) });
        if (e < 0.22) {
          const u = rr(0.05, 0.55), m2 = hypot(u, 1), r = rr(0.9, 1.7) * (0.6 + 0.6 * o2.f);
          P.echa({ t: T_.LAMINA, x: q2.x + q2.tx * l + nx * u * r, y: q2.y + q2.ty * l + ny * u * r, z: q2.z - 0.8 + r * 0.8, vx: nx * rr(2, 9) * o2.f, vy: ny * rr(2, 9) * o2.f, vz: rr(6, 11) * o2.f ** 0.5, r, dr: rr(1.6, 3), c: [nx * u / m2, ny * u / m2, 1 / m2], vida: rr(0.6, 1.05), g: 15, f: 0.4, zs: q2.z - 2 });
        }
      }
      if (!o2.so) {
        o2.so = 1;
        J2.audio.punto("ola", q2.x, q2.y, o2.f);
      }
    }
    if (o2.t > 0.7 && o2.t < 1.7 && f > 0.15) for (const k of J2.K) {
      const d = abs(mod(k.s - o2.s + 50, J2.P.L) - 50);
      if (d < 9 && k.u > -2 && !k.olaT && !k.aire && k.folixa <= 0) {
        k.olaT = 1;
        const F = o2.f * (1 - d / 12);
        k.vx += nx * 9 * F;
        k.vy += ny * 9 * F;
        J2.F.suceso("charco", k);
        this.salpica(k, 1);
        if (k.humano) {
          this.lente = 1;
          J2.cam.golpe(0.4 * F);
          J2.fol.suma("ola");
        }
      }
    }
    if (o2.t > 2.2) {
      this.ola = null;
      for (const k of J2.K) k.olaT = 0;
    }
  }
  fogatas(dt) {
    const J2 = this.J, P = J2.part, c = J2.cam.ojo;
    (J2.W.J.fogueras || []).forEach(([x, y, z, e], i) => {
      const d = hypot(x - c[0], y - c[1]);
      if (d > 120) return;
      let n = this.cad(52 + i, 42 * (d < 60 ? 1 : 0.5) * P.cal, dt);
      while (n--) P.echa({ t: T_.LLAMA, x: x + g() * 0.8 * e, y: y + g() * 0.8 * e, z: z + R() * 0.6, vx: g() * 0.6 + J2.E.viento[0], vy: g() * 0.6, vz: rr(2.2, 4.4) * e, r: rr(0.5, 0.95) * e, dr: -0.35, c: [1, 0.5, 0.1], vida: rr(0.4, 0.85), rot: 0 });
      if (R() < dt * 16) P.echa({ t: T_.CHISPA, x: x + g(), y: y + g(), z: z + 2, vx: g() * 2 + J2.E.viento[0] * 2, vy: g() * 2, vz: rr(3, 7), r: 0.03, es: 0.03, c: [1, 0.5, 0.15], vida: rr(0.8, 2), g: -0.6, f: 0.5 });
      if (R() < dt * 4) P.echa({ t: T_.HUMO, x, y, z: z + 3 * e, vx: J2.E.viento[0] * 2, vy: J2.E.viento[1] * 2, vz: 2.2, r: 0.7, dr: 0.9, c: [0.28, 0.27, 0.27], a: 0.24, vida: 3, f: 0.3 });
    });
  }
};

// ../web/js/audio.js
init_base();
var hz = (m) => 440 * 2 ** ((m - 69) / 12);
var R2 = Math.random;
var rr2 = (a2, b) => a2 + (b - a2) * R2();
var _ = -1;
var MEL = [
  [74, _, 78, 81, _, 78, 74, 76, 78, 76, _, 74],
  [76, _, 79, 76, _, 72, 74, 76, 74, 72, _, _],
  [71, _, 74, 79, _, 74, 71, 74, 79, 78, _, 76],
  [74, _, _, 69, _, _, 74, _, 76, 78, _, 79],
  [81, _, 78, 74, _, 78, 81, 83, 81, 78, _, 74],
  [76, _, 79, 84, _, 79, 76, 79, 76, 72, _, 76],
  [74, 76, 74, 71, _, 67, 69, 71, 72, 76, _, 72],
  [74, _, _, 74, _, _, 74, _, _, _, _, _],
  [79, _, 78, 79, _, 83, 81, _, 79, 78, _, 76],
  [78, _, 76, 74, _, 78, 81, _, 78, 74, _, _],
  [76, _, 74, 72, _, 76, 79, _, 76, 72, _, _],
  [71, 72, 74, 71, _, 67, 71, _, 74, 79, _, _],
  [79, _, 78, 79, _, 83, 81, _, 83, 84, _, 83],
  [81, _, 78, 81, _, 86, 81, 78, 74, 78, _, _],
  [76, 79, 76, 72, 76, 72, 74, _, 72, 71, _, 69],
  [74, _, _, 74, _, 76, 74, _, _, _, _, _]
];
var ACO = [38, 36, 31, 38, 38, 36, 31, 38, 31, 38, 36, 31, 31, 38, 36, 38];
var TRI = { 38: [62, 66, 69], 36: [60, 64, 67], 31: [59, 62, 67] };
var Audio_ = class {
  constructor() {
    this.on = false;
    this.vm = 0.8;
    this.ve = 1;
    this.int = 0;
    this.obj = { menor: 0, filtro: 1 };
    this.n = 0;
    this.K = null;
  }
  arranca() {
    if (this.on) {
      this.c.resume?.();
      return;
    }
    const C2 = window.AudioContext || window.webkitAudioContext;
    if (!C2) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";
    } catch (e2) {
    }
    const c = this.c = new C2({ latencyHint: "interactive" });
    this.on = true;
    c.resume?.();
    const G = (v, d2) => {
      const g3 = c.createGain();
      g3.gain.value = v;
      g3.connect(d2);
      return g3;
    };
    this.G = G;
    const lim2 = c.createDynamicsCompressor();
    lim2.threshold.value = -9;
    lim2.ratio.value = 12;
    lim2.attack.value = 3e-3;
    lim2.release.value = 0.16;
    const tope = c.createWaveShaper(), cv0 = new Float32Array(1025);
    for (let i = 0; i < 1025; i++) {
      const x = (i / 512 - 1) * 1.6, m = abs(x);
      cv0[i] = Math.sign(x) * (m < 0.7 ? m : 0.7 + 0.28 * Math.tanh((m - 0.7) / 0.28));
    }
    tope.curve = cv0;
    tope.connect(c.destination);
    const sal = G(0.92 / 1.6, tope);
    lim2.connect(sal);
    this.sal = sal;
    this.mas = G(1, lim2);
    this.bE = G(this.ve, this.mas);
    this.fM = c.createBiquadFilter();
    this.fM.type = "lowpass";
    this.fM.frequency.value = 18e3;
    this.fM.Q.value = 0.6;
    this.bM = G(this.vm * 0.78, this.mas);
    this.fM.connect(this.bM);
    const n = c.sampleRate * 2, b = this.ru = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = R2() * 2 - 1;
    const br = this.rb = c.createBuffer(1, n, c.sampleRate), e = br.getChannelData(0);
    let q2 = 0;
    for (let i = 0; i < n; i++) {
      q2 = (q2 + (R2() * 2 - 1) * 0.02) / 1.02;
      e[i] = q2 * 3.5;
    }
    const li = floor(c.sampleRate * 1.5), im = c.createBuffer(2, li, c.sampleRate);
    for (let h = 0; h < 2; h++) {
      const x = im.getChannelData(h);
      let lp = 0;
      for (let i = 0; i < li; i++) {
        const k = i / li;
        lp += (R2() * 2 - 1 - lp) * mez(0.7, 0.12, k);
        x[i] = lp * (1 - k) ** 2.6 * (i < 900 ? i / 900 : 1);
      }
    }
    const cv = c.createConvolver();
    cv.buffer = im;
    this.rev = G(0.5, cv);
    cv.connect(G(0.5, this.mas));
    const bucle = (buf, tipo, f, Q, dst = this.bE) => {
      const s = c.createBufferSource();
      s.buffer = buf;
      s.loop = true;
      const fi = c.createBiquadFilter();
      fi.type = tipo;
      fi.frequency.value = f;
      fi.Q.value = Q;
      const g3 = G(0, dst);
      s.connect(fi);
      fi.connect(g3);
      s.start(0, R2() * 1.5);
      return { g: g3.gain, f: fi.frequency, s };
    };
    this.L = { viento: bucle(b, "bandpass", 500, 0.5), goma: bucle(b, "bandpass", 1050, 5), goma2: bucle(b, "bandpass", 1650, 9), agua: bucle(b, "highpass", 3200, 0.4), lluvia: bucle(b, "bandpass", 5200, 0.35), grave: bucle(br, "lowpass", 220, 0.5), mar: bucle(br, "lowpass", 620, 0.3), gente: bucle(b, "bandpass", 780, 1.1), fuego: bucle(br, "bandpass", 900, 0.4), firme: bucle(br, "bandpass", 140, 1.2) };
    this.motores = [this.motor(1), this.motor(0), this.motor(0)];
    this.musica();
    if (this.cal) sal.gain.value = 0;
  }
  motor(yo) {
    const c = this.c, G = this.G, sh = c.createWaveShaper(), cu = new Float32Array(257);
    for (let i = 0; i < 257; i++) {
      const x = i / 128 - 1;
      cu[i] = Math.tanh(x * 2.6);
    }
    sh.curve = cu;
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.value = 900;
    f.Q.value = 1.4;
    const p = c.createStereoPanner ? c.createStereoPanner() : G(1, this.bE), g3 = G(0, p);
    if (p.pan) p.connect(this.bE);
    sh.connect(f);
    f.connect(g3);
    const O = [["sawtooth", 1, 0.5], ["square", 0.5, 0.42], ["sawtooth", 1.503, yo ? 0.22 : 0.1]].map(([t, m, v]) => {
      const o2 = c.createOscillator();
      o2.type = t;
      const a2 = G(v, sh);
      o2.connect(a2);
      o2.start();
      return { o: o2, m, a: a2 };
    });
    return { O, f, g: g3.gain, p: p.pan, fr: 60 };
  }
  // sonido de motor de cada quién: la gaita del Ventolín suena a gaita
  tono(id) {
    return { ventolin: [220, 1, 3600, 0.5], nuberu: [62, 0.8, 1e3, 1.05], guaxa: [78, 0.9, 1300, 0.95], busgosu: [68, 0.85, 1100, 1.05], cuelebre: [72, 0.9, 1200, 1], xana: [118, 1.1, 2600, 0.66], trasgu: [108, 1.1, 2200, 0.78], dianu: [90, 1, 1800, 0.86] }[id] || [88, 1, 1700, 0.9];
  }
  marcha(J2, dt) {
    if (!this.on) return;
    const c = this.c, t = c.currentTime, k = J2.yo, L = this.L, S2 = (p, v2, q2 = 0.05) => p.setTargetAtTime(v2, t, q2), v = k.vel, vn = v / 38, E2 = J2.E, ju = J2.fase === "carrera" || J2.fase === "salida" || J2.fase === "meta" ? 1 : 0, su = k.aire ? 0 : 1, ra = J2.pausado ? 0 : 1;
    const mo = ju * ra;
    S2(L.viento.g, vn * vn * 0.16 * mo);
    S2(L.viento.f, 300 + v * 22);
    const sl = k.der ? sat(abs(k.vl) / 14) : sat((abs(k.vl) - 3) / 10);
    S2(L.goma.g, sl * su * 0.8 * (1 - E2.moj * 0.55) * mo, 0.03);
    S2(L.goma.f, 820 + sl * 420 + k.niv * 60);
    S2(L.goma2.g, sl * su * 0.42 * (1 - E2.moj * 0.5) * mo, 0.03);
    S2(L.goma2.f, 1500 + sl * 500 + sin(t * 31) * 60);
    S2(L.agua.g, vn * su * (E2.moj * 0.055 + k.charco * 0.14) * mo, 0.04);
    S2(L.lluvia.g, E2.lluvia * 0.11 * ra);
    S2(L.grave.g, E2.lluvia * 0.1 * ra);
    S2(L.mar.g, (0.05 + 0.06 * E2.oleaje) * sat(1.25 - J2.marD / 60) * (1 + 0.5 * sin(t * 0.55)) * ra);
    S2(L.gente.g, (0.04 + 0.38 * J2.animo) * sat(1.2 - J2.genD / 40) * ra, 0.15);
    S2(L.gente.f, 700 + 300 * J2.animo);
    S2(L.fuego.g, 0.3 * sat(1 - J2.fueD / 30) * ra);
    S2(L.firme.g, k.vib * vn * su * 0.55 * mo);
    const pon2 = (m, q2, yo, vol) => {
      const [f0, mu, lp, ga] = this.tono(q2.p.id), gaita = q2.p.id === "ventolin", vv = q2.vel, mar = min(4, floor(vv / 10.5)), en = (vv - mar * 10.5) / 10.5, rpm = gaita ? [1, 1.122, 1.26, 1.335, 1.5][mar] : (0.72 + 0.34 * mar * 0.55 + en * 0.62) * (q2.tur > 0 ? 1.16 : 1) * (q2.aire ? 1.12 : 1), ob = f0 * mu * rpm * (gaita ? 1 : 1.45);
      m.fr += (ob - m.fr) * (1 - exp(-(gaita ? 22 : 9) * dt));
      let dop = 1;
      if (!yo) {
        const dx = q2.x - k.x, dy = q2.y - k.y, d = hypot(dx, dy) || 1, ap = -((q2.vx - k.vx) * dx + (q2.vy - k.vy) * dy) / d;
        dop = lim(1 + ap / 150, 0.8, 1.25);
        if (m.p) S2(m.p, lim((dx * sin(k.rum) - dy * cos(k.rum)) / 9, -0.9, 0.9));
        vol *= sat(1 - d / 48) ** 1.6;
      }
      for (const o2 of m.O) S2(o2.o.frequency, m.fr * o2.m * dop * (1 + (R2() - 0.5) * 6e-3), 0.02);
      S2(m.f.frequency, lp * (0.7 + 0.9 * en + (q2.tur > 0 ? 0.8 : 0)), 0.04);
      S2(m.g, vol * ga * (q2.tromp > 0 ? 0.4 : 1) * mo, 0.05);
    };
    pon2(this.motores[0], k, 1, 0.105 + 0.06 * vn);
    const ce = J2.K.filter((q2) => q2 !== k).sort((a2, b) => hypot(a2.x - k.x, a2.y - k.y) - hypot(b.x - k.x, b.y - k.y));
    pon2(this.motores[1], ce[0], 0, 0.13);
    pon2(this.motores[2], ce[1], 0, 0.1);
    const fi = J2.pausado ? 420 : k.tromp > 0 ? 620 : k.aire && k.tAire > 0.22 ? 1500 : 18e3;
    S2(this.fM.frequency, fi, fi > 9e3 ? 0.12 : 0.06);
  }
  // ---- sonidos sueltos ----
  sitio(x, y, v) {
    const J2 = this.J, k = J2.yo, dx = x - k.x, dy = y - k.y, d = hypot(dx, dy), p = this.c.createStereoPanner ? this.c.createStereoPanner() : null, g3 = this.G(v * sat(1.1 - d / 65) ** 1.5, this.bE);
    if (p) {
      p.pan.value = lim((dx * sin(k.rum) - dy * cos(k.rum)) / 12, -0.85, 0.85);
      p.connect(g3);
      return p;
    }
    return g3;
  }
  t(dst, tipo, f0, f1, d, g3, t0 = 0, at = 4e-3) {
    const c = this.c, t = c.currentTime + t0, o2 = c.createOscillator(), a2 = c.createGain();
    o2.type = tipo;
    o2.frequency.setValueAtTime(max(f0, 1), t);
    if (f1 !== f0) o2.frequency.exponentialRampToValueAtTime(max(f1, 1), t + d);
    a2.gain.setValueAtTime(0, t);
    a2.gain.linearRampToValueAtTime(g3, t + at);
    a2.gain.exponentialRampToValueAtTime(8e-4, t + d);
    o2.connect(a2);
    a2.connect(dst);
    o2.start(t);
    o2.stop(t + d + 0.02);
    return o2;
  }
  r(dst, tipo, f0, f1, Q, d, g3, t0 = 0, at = 3e-3) {
    const c = this.c, t = c.currentTime + t0, s = c.createBufferSource(), f = c.createBiquadFilter(), a2 = c.createGain();
    s.buffer = this.ru;
    f.type = tipo;
    f.Q.value = Q;
    f.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + d);
    a2.gain.setValueAtTime(0, t);
    a2.gain.linearRampToValueAtTime(g3, t + at);
    a2.gain.exponentialRampToValueAtTime(8e-4, t + d);
    s.connect(f);
    f.connect(a2);
    a2.connect(dst);
    s.start(t, R2() * 1.4);
    s.stop(t + d + 0.02);
  }
  uno(q2, k, f = 1) {
    if (!this.on || this.mudo) return;
    const now = this.c.currentTime;
    this.ult ||= {};
    const cl = q2 + (k.humano ? "y" : "");
    if (now - (this.ult[cl] || 0) < (q2 === "roce" ? 0.05 : 0.035)) return;
    this.ult[cl] = now;
    const D = this.sitio(k.x, k.y, k.humano ? 1 : 0.75), v = 0.9 + R2() * 0.2, F = 0.25 + 0.75 * f;
    switch (q2) {
      case "muro":
        this.r(D, "lowpass", 900 * v, 160, 0.8, 0.1 + 0.16 * f, 0.75 * F);
        this.t(D, "sine", 130 * v, 42, 0.12 + 0.15 * f, 0.75 * F);
        this.r(D, "bandpass", 2300 * v, 1300, 1.4, 0.09 + 0.2 * f, 1.1 * F);
        this.t(D, "triangle", 560 * v, 300, 0.07 + 0.12 * f, 0.55 * F, 2e-3);
        if (f > 0.4) this.r(D, "bandpass", 4200 * v, 2600, 5, 0.3, 0.5 * f, 0.03);
        break;
      case "choque":
        this.t(D, "sine", 190 * v, 62, 0.13 + 0.08 * f, 0.7 * F);
        this.r(D, "bandpass", 1500 * v, 800, 1, 0.07 + 0.1 * f, 1.2 * F);
        this.t(D, "triangle", 740 * v, 430 * v, 0.09, 0.55 * F);
        break;
      case "roce":
        this.r(D, "bandpass", 3400 * v, 2600, 3, 0.07, 0.5 * f);
        break;
      case "salto":
        this.t(D, "triangle", 430 * v, 880 * v, 0.1, 0.32);
        this.r(D, "bandpass", 1400, 2400, 1.2, 0.07, 0.2);
        break;
      case "engancha":
        this.r(D, "bandpass", 1900 * v, 1100, 3, 0.12, 0.55);
        break;
      case "turbo":
        this.r(D, "bandpass", 420, 2900 * v, 0.8, 0.3 + 0.3 * f, 1.3 * F, 0, 0.03);
        this.t(D, "sawtooth", 165 * v, 520 * v, 0.3 + 0.1 * f, 0.3 * F, 0, 0.02);
        this.t(D, "sine", 62, 38, 0.26, 0.5 * F);
        break;
      case "vuela":
        this.r(D, "bandpass", 700, 2100, 0.7, 0.45, 0.55 * F, 0, 0.1);
        break;
      case "truco":
        [0, 4, 7, 12].forEach((s, i) => this.t(D, "triangle", hz(this.nota(74 + s)), hz(this.nota(74 + s)), 0.16, 0.42, i * 0.055));
        this.r(D, "bandpass", 900, 3e3, 1, 0.3, 0.4, 0, 0.08);
        break;
      case "aterriza":
        this.t(D, "sine", 120 * v, 40, 0.16 + 0.1 * f, 0.85 * F);
        this.r(D, "bandpass", 900 * v, 420, 0.7, 0.12 + 0.1 * f, 1.1 * F);
        this.r(D, "bandpass", 2300 * v, 1800, 4, 0.07, 0.5 * f, 0.03);
        this.t(D, "triangle", 430 * v, 210, 0.08, 0.4 * F);
        break;
      case "charco":
        this.r(D, "bandpass", 2400 * v, 520, 0.5, 0.22 + 0.26 * f, 0.55 * F, 0, 0.012);
        this.r(D, "highpass", 4200, 2600, 0.5, 0.3, 0.16 * f, 0.03);
        this.t(D, "sine", 95, 50, 0.12, 0.3 * f);
        break;
      case "tumbo":
        this.t(D, "sawtooth", 640 * v, 70, 0.55, 0.22);
        this.t(D, "sine", 160, 36, 0.3, 0.9);
        this.r(D, "bandpass", 1500, 500, 0.7, 0.34, 1.4);
        this.t(D, "square", 520 * v, 130, 0.3, 0.16);
        [0, 0.16, 0.3].forEach((x, i) => this.t(D, "triangle", 900 - i * 180, 520 - i * 90, 0.1, 0.1, x + 0.12));
        break;
      case "guevo":
        this.r(D, "highpass", 2600 * v, 3800, 1, 0.06, 0.5);
        this.r(D, "bandpass", 1500 * v, 900, 5, 0.09, 0.4, 0.02);
        this.t(D, "triangle", hz(this.nota(81)), hz(this.nota(86)), 0.16, 0.16, 0.03);
        break;
      case "objeto":
        [0, 7, 12].forEach((s, i) => this.t(D, "square", hz(this.nota(74 + s)), hz(this.nota(74 + s)), 0.13, 0.22, i * 0.06));
        break;
      case "usa":
        this.r(D, "bandpass", 800, 2600 * v, 1.2, 0.16, 0.8, 0, 0.02);
        this.t(D, "triangle", 380 * v, 820 * v, 0.12, 0.3);
        break;
      case "diana":
        [0, 5, 9, 12].forEach((s, i) => this.t(D, "square", hz(this.nota(79) + 0) * 2 ** (s / 12), hz(this.nota(79)) * 2 ** (s / 12), 0.14, 0.22, i * 0.05));
        break;
      case "gaitazu":
        for (const n of [62, 69, 74, 78, 81]) this.t(D, "sawtooth", hz(n) * 0.96, hz(n), 0.7, 0.1, 0, 0.02);
        this.t(D, "sine", 90, 34, 0.5, 0.8);
        this.r(D, "bandpass", 500, 2600, 0.7, 0.5, 1.4, 0, 0.03);
        break;
      case "sumiciu":
        this.t(D, "sine", 900, 140, 0.5, 0.22);
        this.t(D, "sine", 1360, 210, 0.5, 0.12, 0.03);
        break;
      case "pierde":
        this.t(D, "triangle", 480, 200, 0.2, 0.34);
        break;
    }
  }
  punto(q2, x, y, f = 1) {
    if (!this.on || this.mudo) return;
    const D = this.sitio(x, y, 1), v = 0.9 + R2() * 0.2;
    if (q2 === "gaviota") {
      const b = 1050 * v;
      for (let i = 0; i < 2 + floor(R2() * 3); i++) {
        this.t(D, "sawtooth", b * 1.25, b * 0.82, 0.16, 0.05 * f, i * 0.19, 0.02);
        this.t(D, "sine", b * 2.4, b * 1.7, 0.16, 0.05 * f, i * 0.19, 0.02);
      }
    } else if (q2 === "ola") {
      this.r(D, "lowpass", 1800, 260, 0.5, 1.5, 0.8 * f, 0, 0.06);
      this.r(D, "highpass", 2600, 1800, 0.4, 1.8, 0.22 * f, 0.35, 0.3);
      this.t(D, "sine", 62, 30, 0.6, 0.8 * f);
    } else if (q2 === "zarpazo") {
      this.t(D, "sine", 110, 30, 0.45, 1);
      this.r(D, "bandpass", 700, 240, 0.7, 0.4, 1.5);
      this.r(D, "bandpass", 2600, 1200, 2, 0.18, 0.8, 0.01);
      this.t(D, "triangle", 380, 150, 0.16, 0.6);
    } else if (q2 === "rebota") {
      this.t(D, "sine", 300 * v, 150, 0.1, 0.5 * f + 0.1);
      this.r(D, "bandpass", 1200, 800, 3, 0.06, 0.3);
    }
  }
  // rugido: garganta de sierra con temblor, pasada por dos formantes que se cierran
  rugido(x, y, f = 1) {
    if (!this.on || this.mudo) return;
    const c = this.c, k = this.J.yo, d = hypot(x - k.x, y - k.y), v = f * sat(1.25 - d / 230), D = this.G(v, this.bE), t = c.currentTime + 0.02 + d / 900, du = 1.7;
    D.connect(this.rev);
    for (const [f0, f1, ty, g0] of [[92, 47, "sawtooth", 0.55], [139, 70, "square", 0.3], [61, 33, "sawtooth", 0.6]]) {
      const o2 = c.createOscillator(), a2 = c.createGain(), m = c.createOscillator(), mg = c.createGain(), b1 = c.createBiquadFilter();
      o2.type = ty;
      o2.frequency.setValueAtTime(f0 * 0.7, t);
      o2.frequency.linearRampToValueAtTime(f0, t + 0.18);
      o2.frequency.exponentialRampToValueAtTime(f1, t + du);
      m.frequency.value = 27 + R2() * 9;
      mg.gain.value = 0.45 * g0;
      m.connect(mg);
      mg.connect(a2.gain);
      a2.gain.setValueAtTime(0, t);
      a2.gain.linearRampToValueAtTime(g0, t + 0.16);
      a2.gain.setValueAtTime(g0, t + du * 0.55);
      a2.gain.linearRampToValueAtTime(1e-4, t + du);
      b1.type = "bandpass";
      b1.Q.value = 2.2;
      b1.frequency.setValueAtTime(420, t);
      b1.frequency.linearRampToValueAtTime(980, t + 0.3);
      b1.frequency.exponentialRampToValueAtTime(330, t + du);
      o2.connect(a2);
      const g22 = this.G(0.35, D);
      a2.connect(g22);
      a2.connect(b1);
      b1.connect(D);
      o2.start(t);
      m.start(t);
      o2.stop(t + du + 0.1);
      m.stop(t + 1e-3 + du * 0.62);
      mg.gain.setTargetAtTime(0, t + du * 0.5, 0.05);
    }
    this.r(D, "bandpass", 700, 1900, 0.8, 1.3, 1.1, d / 900, 0.2);
    this.r(D, "lowpass", 300, 90, 0.7, 1.6, 1.2, d / 900, 0.1);
  }
  trueno(f, dist) {
    if (!this.on || this.mudo) return;
    const D = this.G(1, this.mas), t0 = dist * 1.6;
    this.r(D, "lowpass", 1500 / (1 + dist), 90, 0.5, 0.5 + dist, 0.5 * f / (1 + dist * 0.6), t0, 0.01);
    this.r(D, "lowpass", 260, 60, 0.7, 2.6 + dist, 0.75 * f / (1 + dist * 0.3), t0 + 0.08, 0.2);
    this.t(D, "sine", 52, 28, 1.4, 0.5 * f / (1 + dist), t0 + 0.02, 0.03);
  }
  voz(k, f = 1) {
    if (!this.on || this.mudo || hypot(k.x - this.J.yo.x, k.y - this.J.yo.y) > 45) return;
    const c = this.c, D = this.sitio(k.x, k.y, 0.5 * f), t0 = c.currentTime + 0.02, p = 150 * k.p.voz, n = 2 + floor(R2() * 2);
    const o2 = c.createOscillator(), g3 = this.G(0, D);
    o2.type = "sawtooth";
    const fs = [[700, 1100], [420, 1900], [500, 850], [330, 2250]].map((a2) => a2), f1 = c.createBiquadFilter(), f2 = c.createBiquadFilter();
    f1.type = f2.type = "bandpass";
    f1.Q.value = 7;
    f2.Q.value = 9;
    o2.connect(f1);
    o2.connect(f2);
    f1.connect(g3);
    f2.connect(g3);
    let t = t0;
    for (let i = 0; i < n; i++) {
      const d = rr2(0.09, 0.16), [a2, b] = fs[floor(R2() * 4)];
      f1.frequency.setValueAtTime(a2, t);
      f2.frequency.setValueAtTime(b, t);
      o2.frequency.setValueAtTime(p * rr2(0.9, 1.5), t);
      o2.frequency.exponentialRampToValueAtTime(p * rr2(0.8, 1.7), t + d);
      g3.gain.setValueAtTime(1e-4, t);
      g3.gain.linearRampToValueAtTime(1.6, t + 0.02);
      g3.gain.linearRampToValueAtTime(1e-4, t + d);
      t += d + 0.025;
    }
    o2.start(t0);
    o2.stop(t + 0.02);
  }
  // premios afinados con el acorde que suena
  nota(n) {
    const d = this.obj.menor > 0.5 && n % 12 === 6 ? -1 : 0;
    return n + d + (this.trans || 0);
  }
  moneda(n) {
    if (!this.on || this.mudo) return;
    const T2 = TRI[this.aco || 38], D = this.bE, m = this.nota(T2[n % 3] + 24 + 12 * floor(n / 5));
    this.t(D, "square", hz(m), hz(m), 0.05, 0.05);
    this.t(D, "square", hz(m + 7), hz(m + 7), 0.22, 0.06, 0.05);
  }
  nivel(n) {
    if (!this.on || this.mudo) return;
    const T2 = TRI[this.aco || 38], D = this.bE;
    for (let i = 0; i < n + 1; i++) {
      const m = this.nota(T2[i % 3] + 12 * (1 + floor(i / 3)) + (n - 1) * 5);
      this.t(D, "triangle", hz(m), hz(m), 0.2, 0.16, i * 0.045);
      this.t(D, "square", hz(m), hz(m), 0.12, 0.035, i * 0.045);
    }
  }
  combo(m) {
    if (!this.on || this.mudo) return;
    const E_ = [62, 64, 66, 67, 69, 71, 72, 74, 76, 78], n = this.nota(E_[min(m, 9)] + 12);
    this.t(this.bE, "triangle", hz(n), hz(n), 0.13, 0.13);
    this.t(this.bE, "sine", hz(n + 12), hz(n + 12), 0.2, 0.07, 0.03);
  }
  ui(q2) {
    if (!this.on) return;
    const D = this.bE;
    if (q2 === "toca") this.t(D, "triangle", 620, 880, 0.06, 0.14);
    else if (q2 === "pasa") this.t(D, "triangle", 480, 560, 0.05, 0.1);
    else if (q2 === "cobra") [0, 4, 7, 12, 16].forEach((s, i) => this.t(D, "square", hz(this.nota(74) + s), hz(this.nota(74) + s), 0.1, 0.05, i * 0.05));
    else if (q2 === "pierde") {
      this.t(D, "sawtooth", 300, 90, 0.4, 0.12);
    } else if (q2 === "pita") this.t(D, "square", 520, 520, 0.16, 0.12);
    else if (q2 === "ya") {
      this.t(D, "square", 1040, 1040, 0.55, 0.14);
      this.t(D, "sine", 80, 40, 0.4, 0.6);
    } else if (q2 === "lleno") [0, 7, 12, 19, 24].forEach((s, i) => this.t(D, "sawtooth", hz(62 + s), hz(62 + s), 0.3, 0.06, i * 0.07));
  }
  // ---- música ----
  musica() {
    const c = this.c, G = this.G, P = this.M = {};
    const capa = (n, v = 0) => P[n] = G(v, this.fM);
    ["bordon", "bajo", "bombo", "pandero", "acorde", "gaita", "segunda", "fuzz"].forEach((n) => capa(n));
    P.gaita.connect(this.rev);
    P.segunda.connect(this.rev);
    P.acorde.connect(this.rev);
    P.pandero.connect(this.rev);
    const re = new Float32Array(18), im = new Float32Array([0, 0.8, 1, 0.95, 0.85, 0.9, 0.55, 0.5, 0.42, 0.3, 0.3, 0.2, 0.18, 0.12, 0.1, 0.08, 0.05, 0.04]);
    const w = this.wG = c.createPeriodicWave(re, im), voz = (dst, v) => {
      const o2 = c.createOscillator();
      o2.setPeriodicWave(w);
      const h = c.createBiquadFilter();
      h.type = "highpass";
      h.frequency.value = 420;
      const q2 = c.createBiquadFilter();
      q2.type = "peaking";
      q2.frequency.value = 1700;
      q2.gain.value = 7;
      q2.Q.value = 1;
      const g3 = G(v, dst);
      o2.connect(h);
      h.connect(q2);
      q2.connect(g3);
      const l = c.createOscillator(), lg = c.createGain();
      l.frequency.value = 5.6;
      lg.gain.value = 4;
      l.connect(lg);
      lg.connect(o2.detune);
      l.start();
      o2.start();
      return { o: o2, g: g3.gain };
    };
    this.vG = voz(P.gaita, 0);
    this.vS = voz(P.segunda, 0);
    this.vF = [voz(P.gaita, 0)];
    this.vF[0].o.detune.value = 9;
    for (const [m, v] of [[50, 0.1], [57, 0.055], [38, 0.08]]) {
      const o2 = c.createOscillator();
      o2.setPeriodicWave(w);
      const f = c.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = 900;
      const g3 = G(v, P.bordon);
      o2.connect(f);
      f.connect(g3);
      o2.frequency.value = hz(m);
      o2.start();
      (this.bor ||= []).push([o2, m]);
    }
    this.pasoM = 0;
    this.sig = c.currentTime + 0.1;
    this.bpm = 132;
    this.reloj = setInterval(() => this.programa(), 55);
  }
  programa() {
    if (!this.on || this.c.state !== "running") return;
    const c = this.c;
    if (this.sig < c.currentTime - 0.3) this.sig = c.currentTime + 0.05;
    while (this.sig < c.currentTime + 0.16) {
      if (this.toca !== 0) this.nota12(this.pasoM, this.sig);
      this.sig += 60 / this.bpm / 3;
      this.pasoM = (this.pasoM + 1) % 192;
    }
  }
  // cuánto suena cada capa según la intensidad (niveles medidos para que la gaita mande también en el altavoz del móvil)
  mezcla(I, menu) {
    const p = (a2, b) => paso(a2, b, I);
    return { bordon: 1 * (1 - 0.4 * p(0.5, 1)), bajo: 1.26 * p(0.1, 0.28), bombo: 0.8 * p(0.18, 0.36), pandero: 2.3 * p(0.28, 0.5), acorde: 1.5 * p(0.05, 0.2), gaita: (menu ? 0.46 : 0.58) * p(0.34, 0.56), segunda: 0.33 * p(0.62, 0.82), fuzz: 0.84 * p(0.74, 0.95) };
  }
  humor(o2, dt) {
    if (!this.on) return;
    const t = this.c.currentTime;
    this.int += (o2.int - this.int) * (1 - exp(-1.4 * dt));
    this.obj.menor = o2.menor;
    const I = this.int, S2 = (n, v) => this.M[n].gain.setTargetAtTime(v, t, 0.25), tt = 0;
    this.bpm += ((o2.ultima ? 143 : 132) * (o2.folixa ? 1.05 : 1) - this.bpm) * (1 - exp(-1 * dt));
    if ((o2.ultima ? 2 : 0) !== this.trans && this.pasoM % 12 === 0) {
      this.trans = o2.ultima ? 2 : 0;
      for (const [q2, m] of this.bor || []) q2.frequency.setTargetAtTime(hz(m + this.trans), t, 0.05);
    }
    const g3 = this.mezcla(I, o2.menu);
    for (const n in g3) S2(n, g3[n]);
  }
  nota12(n, t) {
    const c = this.c, co = floor(n / 12), s = n % 12, M = this.M, d = 60 / this.bpm / 3, me = this.obj.menor > 0.5, tr = this.trans || 0, a2 = ACO[co], I = this.int;
    this.aco = a2;
    const fx = (m2) => m2 + (me && m2 % 12 === 6 ? -1 : 0) + tr, hum = (R2() - 0.5) * 6e-3;
    t += max(0, hum);
    const nt = (dst, tipo, f, du, g3, at = 4e-3, lp) => {
      const o2 = c.createOscillator(), e = c.createGain();
      o2.type = tipo;
      o2.frequency.value = f;
      let q2 = o2;
      if (lp) {
        const fi = c.createBiquadFilter();
        fi.type = "lowpass";
        fi.frequency.setValueAtTime(lp, t);
        fi.frequency.exponentialRampToValueAtTime(lp * 0.3, t + du);
        o2.connect(fi);
        q2 = fi;
      }
      e.gain.setValueAtTime(0, t);
      e.gain.linearRampToValueAtTime(g3, t + at);
      e.gain.exponentialRampToValueAtTime(1e-3, t + du);
      q2.connect(e);
      e.connect(dst);
      o2.start(t);
      o2.stop(t + du + 0.02);
    }, ru = (dst, tipo, f, Q, du, g3) => {
      const q2 = c.createBufferSource(), fi = c.createBiquadFilter(), e = c.createGain();
      q2.buffer = this.ru;
      fi.type = tipo;
      fi.frequency.value = f;
      fi.Q.value = Q;
      e.gain.setValueAtTime(g3, t);
      e.gain.exponentialRampToValueAtTime(1e-3, t + du);
      q2.connect(fi);
      fi.connect(e);
      e.connect(dst);
      q2.start(t, R2());
      q2.stop(t + du + 0.02);
    };
    const m = MEL[co][s];
    if (m > 0) {
      const f = hz(fx(m)), g3 = this.vG;
      if (s % 3 === 0 && R2() < 0.5) {
        g3.o.frequency.setValueAtTime(hz(fx(m) + 2), t);
        g3.o.frequency.setValueAtTime(f, t + 0.028);
      } else g3.o.frequency.setValueAtTime(f, t);
      this.vF[0].o.frequency.setValueAtTime(f, t);
      for (const v of [g3, this.vF[0]]) {
        v.g.setTargetAtTime(v === g3 ? 0.3 : 0.16, t, 6e-3);
      }
      const L = TRI[a2], h = L.map((x) => x + 12).filter((x) => x < m - 2).pop() || m - 5;
      this.vS.o.frequency.setValueAtTime(hz(fx(h)), t);
      this.vS.g.setTargetAtTime(0.3, t, 8e-3);
    } else if (m === 0) {
      this.vG.g.setTargetAtTime(0, t, 0.02);
    }
    if ([1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1][s]) nt(M.bajo, "sawtooth", hz(a2 + tr + (s === 5 || s === 11 ? 12 : s === 3 ? 7 : 0)), d * 1.6, 0.55, 4e-3, 620 + 500 * I);
    if (s % 6 === 0 || I > 0.7 && s % 3 === 0 || s === 11 && co % 4 === 3) {
      const o2 = c.createOscillator(), e = c.createGain();
      o2.frequency.setValueAtTime(150, t);
      o2.frequency.exponentialRampToValueAtTime(44, t + 0.1);
      e.gain.setValueAtTime(0.95, t);
      e.gain.exponentialRampToValueAtTime(1e-3, t + 0.22);
      o2.connect(e);
      e.connect(M.bombo);
      o2.start(t);
      o2.stop(t + 0.24);
      ru(M.bombo, "highpass", 2500, 0.5, 0.012, 0.22);
    }
    if (s % 6 === 3 || co % 8 === 7 && s > 6) {
      ru(M.bombo, "bandpass", 1900, 0.7, 0.13, s % 6 === 3 ? 0.55 : 0.3);
      nt(M.bombo, "triangle", 196, 0.1, 0.35);
    }
    ru(M.pandero, "highpass", 7200, 0.8, s % 3 === 0 ? 0.055 : 0.035, s % 3 === 0 ? 0.34 : s % 3 === 2 ? 0.22 : 0.1);
    if (s % 6 === 3) ru(M.pandero, "bandpass", 5200, 1.5, 0.1, 0.3);
    if (s % 3 === 2 || s === 0) for (const x of TRI[a2]) nt(M.acorde, "square", hz(fx(x)), d * (s === 0 ? 1.8 : 0.9), 0.1, 8e-3, 1900);
    if (s % 3 === 0 || I > 0.9 && s % 3 === 2) for (const x of [a2 + 12, a2 + 19]) nt(M.fuzz, "sawtooth", hz(x + tr), d * 1.5, 0.32, 3e-3, 2300);
  }
  calla(v) {
    this.cal = v;
    if (this.on) this.sal.gain.setTargetAtTime(v ? 0 : 0.92 / 1.6, this.c.currentTime, 0.05);
  }
  volumen(vm, ve) {
    this.vm = vm;
    this.ve = ve;
    if (this.on) {
      this.bM.gain.setTargetAtTime(vm * 0.78, this.c.currentTime, 0.05);
      this.bE.gain.setTargetAtTime(ve, this.c.currentTime, 0.05);
    }
  }
};

// ../web/js/mandos.js
init_base();
var Mandos = class {
  constructor(J2, zona) {
    this.J = J2;
    this.z = zona;
    this.dir = 0;
    this.bot = 0;
    this.freno = 0;
    this.arr = 0;
    this.tg = null;
    this.td = null;
    this.k = {};
    this.usa = 0;
    this.fie = 0;
    this.atras = void 0;
    this.R = 46;
    this.x0 = 0;
    this.x = 0;
    this.toques = 0;
    this.pul = 0;
    const o2 = { passive: false }, el = zona;
    el.addEventListener("pointerdown", (e) => this.baja(e), o2);
    addEventListener("pointermove", (e) => this.mueve(e), o2);
    for (const n of ["pointerup", "pointercancel"]) addEventListener(n, (e) => this.sube(e), o2);
    for (const n of ["touchstart", "touchmove", "gesturestart", "contextmenu", "dblclick", "selectstart"]) el.addEventListener(n, (e) => e.preventDefault(), o2);
    const MA = { ArrowLeft: "i", KeyA: "i", ArrowRight: "d", KeyD: "d", ArrowDown: "f", KeyS: "f", ArrowUp: "u", KeyW: "u", Space: "b", KeyK: "b", ShiftLeft: "o", ShiftRight: "o", KeyE: "o", KeyL: "o", KeyF: "x", Enter: "x" };
    this.MA = MA;
    addEventListener("keydown", (e) => {
      const m = MA[e.code];
      if (e.code === "Escape" || e.code === "KeyP") {
        J2.alternaPausa();
        return;
      }
      if (!m || !J2.jugando()) return;
      e.preventDefault();
      if (!this.k[m]) {
        if (m === "o") {
          this.usa = 1;
          this.atras = this.k.f ? true : void 0;
        }
        if (m === "x") this.fie = 1;
        if (m === "b") this.pul++;
      }
      this.k[m] = 1;
      this.tec = 1;
    });
    addEventListener("keyup", (e) => {
      const m = MA[e.code];
      if (m) this.k[m] = 0;
    });
    addEventListener("blur", () => {
      this.k = {};
      this.suelta();
    });
  }
  suelta() {
    this.tg = this.td = null;
    this.J.ui.guia?.(0);
  }
  baja(e) {
    const J2 = this.J;
    if (!J2.jugando()) return;
    e.preventDefault();
    try {
      this.z.setPointerCapture(e.pointerId);
    } catch (_2) {
    }
    this.tac = e.pointerType !== "mouse" || this.tac;
    const iz = e.clientX < innerWidth * 0.5 !== !!J2.op.zurdo;
    if (iz) {
      if (this.tg !== null) return;
      this.tg = e.pointerId;
      this.x0 = this.x = e.clientX;
      this.y0 = e.clientY;
      this.toques++;
      J2.ui.guia?.(1, e.clientX, e.clientY, 0);
    } else {
      this.td = e.pointerId;
      this.pul++;
      this.lat = [[performance.now(), e.clientY]];
      this.lan = 0;
      J2.ui.zonaD?.(1);
    }
  }
  // golpe seco del pulgar derecho: arriba lanza delante; abajo, atrás. Sin soltar el derrape
  golpe(e) {
    const L = this.lat, t = performance.now();
    if (!L) return;
    L.push([t, e.clientY]);
    while (L.length > 2 && t - L[0][0] > 160) L.shift();
    const d = e.clientY - L[0][1];
    if (this.lan) {
      if (abs(d) < 8 || t - this.lan > 420) this.lan = 0;
      return;
    }
    if (abs(d) > 40) {
      this.lan = t;
      this.usa = 1;
      this.atras = d > 0;
      this.toqG = 1;
    }
  }
  mueve(e) {
    if (e.pointerId === this.td) this.golpe(e);
    if (e.pointerId !== this.tg) return;
    e.preventDefault?.();
    const R6 = this.R * (this.J.op.sens || 1);
    this.x = e.clientX;
    let d = this.x - this.x0;
    if (d > R6) this.x0 = this.x - R6;
    else if (d < -R6) this.x0 = this.x + R6;
    this.arrY = this.y0 - e.clientY;
    this.J.ui.guia?.(1, this.x0, this.y0, lim(d / R6, -1, 1));
  }
  sube(e) {
    if (e.pointerId === this.tg) {
      this.tg = null;
      this.arrY = 0;
      this.J.ui.guia?.(0);
    }
    if (e.pointerId === this.td) {
      this.td = null;
      this.J.ui.zonaD?.(0);
    }
  }
  lee(dt) {
    const k = this.k, R6 = this.R * (this.J.op.sens || 1);
    let dir = 0, bot = 0, fr = 0;
    if (this.tg !== null) {
      const d = lim((this.x - this.x0) / R6, -1, 1), a2 = abs(d);
      dir = a2 < 0.06 ? 0 : sign(d) * ((a2 - 0.06) / 0.94) ** 1.25;
    }
    const kd = (k.d ? 1 : 0) - (k.i ? 1 : 0);
    this.kd = (this.kd || 0) + lim(kd - (this.kd || 0), -dt * (kd ? 7 : 11), dt * (kd ? 7 : 11));
    if (abs(this.kd) > 0.02 || kd) dir = this.kd;
    bot = this.td !== null || k.b ? 1 : 0;
    fr = this.freT || k.f ? 1 : 0;
    let arr = k.u || (this.arrY || 0) > 40 ? 1 : 0;
    const G = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const g3 of G) {
      if (!g3 || !g3.connected) continue;
      const x = g3.axes[0] || 0, p = (i) => g3.buttons[i]?.pressed;
      if (abs(x) > 0.12) dir = sign(x) * ((abs(x) - 0.12) / 0.88) ** 1.3;
      if (p(14)) dir = -1;
      if (p(15)) dir = 1;
      if (p(5) || p(7) || p(0)) {
        if (!this.gb) this.pul++;
        this.gb = 1;
        bot = 1;
      } else this.gb = 0;
      if (p(1) || p(6)) fr = 1;
      const o2 = p(2) || p(4);
      if (o2 && !this.go) {
        this.usa = 1;
        this.atras = (g3.axes[1] || 0) > 0.5 ? true : (g3.axes[1] || 0) < -0.5 ? false : void 0;
      }
      this.go = o2;
      const x32 = p(3);
      if (x32 && !this.gx) this.fie = 1;
      this.gx = x32;
      const st = p(9);
      if (st && !this.gs) this.J.alternaPausa();
      this.gs = st;
      if ((g3.axes[1] || 0) < -0.5 || p(12)) arr = 1;
    }
    this.dir = dir;
    this.bot = bot;
    this.freno = fr;
    this.arr = arr;
    return this;
  }
};

// ../web/js/iconos.js
var T = "#0b1d33";
var S = (d, x = "") => `<svg viewBox="0 0 100 100" ${x}><g stroke="${T}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${d}</g></svg>`;
var ICO = {
  sidra: S(`<path d="M22 20h56l-9 62q-1 6-7 6H38q-6 0-7-6z" fill="#dfeef2" fill-opacity=".85"/><path d="M28 60q22-9 44-2l-3.500 24q-1 6-7 6H38.500q-6 0-7-6z" fill="#f2c230"/><path d="M28 60q22-9 44-2" fill="none" stroke="#fff" stroke-width="6"/><circle cx="44" cy="73" r="3" fill="#fff" stroke="none"/><circle cx="57" cy="69" r="2.400" fill="#fff" stroke="none"/><circle cx="52" cy="80" r="2" fill="#fff" stroke="none"/><path d="M34 28l5 30" stroke="#fff" stroke-width="5" opacity=".9"/>`),
  botella: S(`<path d="M41 8h18v20q0 7 6 13t6 15v30q0 8-8 8H37q-8 0-8-8V56q0-9 6-15t6-13z" fill="#3f9a45"/><path d="M31 58h38v22H31z" fill="#f8edcf"/><path d="M38 66l5 7 5-10 5 10 5-9" fill="none" stroke="#c8352c" stroke-width="4"/><rect x="39" y="6" width="22" height="9" rx="2" fill="#c98a4b"/><path d="M37 50q2-6 6-10" stroke="#c9f0b8" stroke-width="5" fill="none"/>`),
  oriciu: S(`<path d="${Array.from({ length: 16 }, (_2, i) => {
    const a2 = i / 16 * 6.283, b = a2 + 0.196, r = i % 2 ? 45 : 39, f = (q2, l) => (50 + Math.cos(q2) * l).toFixed(1) + " " + (52 + Math.sin(q2) * l).toFixed(1);
    return (i ? "L" : "M") + f(a2, r) + "L" + f(b, 26);
  }).join("")}z" fill="#8a4fb0"/><circle cx="50" cy="52" r="21" fill="#5f2f82" stroke-width="4"/><path d="M41 47q3-7 10-7" stroke="#d9b3f2" stroke-width="5" fill="none"/>`),
  bolu: S(`<circle cx="50" cy="52" r="36" fill="#c98a45"/><path d="M16 44q34 14 68 0v14q-34 14-68 0z" fill="#d8322a"/><path d="M27 33q8-10 20-11" stroke="#f6d8a8" stroke-width="6" fill="none"/><path d="M30 78q18 8 38 1" stroke="#8a5722" stroke-width="4" fill="none"/>`),
  fabes: S(`<path d="M18 36q2-20 20-19 16 1 15 16 0 7-8 9t-8 9q-1 9-10 7Q15 55 18 36z" fill="#fff6e2"/><path d="M55 26q14-10 25 2 9 11-1 23-5 5-12 1t-11 0q-8 4-12-4-4-12 11-22z" fill="#f4e4c0"/><path d="M34 68q8-14 24-8 6 3 12-1 8-4 11 5 3 14-13 22-15 7-28-1-11-8-6-17z" fill="#fffaf0"/><path d="M28 30q3-6 9-5M64 32q5-3 9 1M44 74q5-6 13-4" stroke="#fff" stroke-width="4.500" fill="none"/>`),
  gaviota: S(`<path d="M12 78q2-26 18-34 2-24 24-26 17-1 24 14 3 6 2 12l-8 4q-2 24-18 32t-42-2z" fill="#f6fafb"/><path d="M78 30l18 8q2 6-4 7l-16 0z" fill="#f6a623"/><circle cx="64" cy="34" r="5" fill="${T}" stroke="none"/><path d="M14 74q14-22 38-18-4 18-30 22z" fill="#a9b9c6"/><path d="M57 25l12 3" stroke-width="5"/>`),
  gaitazu: S(`<path d="M60 34L78 8M50 34L58 6M70 42L92 26" stroke-width="13"/><path d="M60 34L78 8M50 34L58 6M70 42L92 26" stroke="#d9a441" stroke-width="6"/><path d="M20 52q2-22 28-22t32 20q2 22-18 32-20 8-34-6-9-10-8-24z" fill="#b5243f"/><path d="M34 74L16 94" stroke-width="13"/><path d="M34 74L16 94" stroke="#d9a441" stroke-width="6"/><path d="M32 46q6-8 16-8" stroke="#f08a9c" stroke-width="6" fill="none"/><path d="M52 52l5 8 9 1-7 6 2 9-9-4-8 4 2-9-7-6 9-1z" fill="#f6c33c" stroke-width="3.500"/>`),
  truenu: S(`<path d="M24 54q-16-2-14-17 2-13 17-12 5-16 23-15 16 1 20 14 19-3 21 13 1 16-16 17z" fill="#8fa6c4"/><path d="M54 40L32 66h15l-9 28 32-36H54l10-18z" fill="#ffd93a"/><path d="M28 34q3-6 10-6" stroke="#dbe7f3" stroke-width="5" fill="none"/>`),
  sumiciu: S(`<path d="M22 88V46q0-30 28-30t28 30v42l-10-9-9 9-9-9-9 9-9-9z" fill="#9fe3dc" fill-opacity=".55" stroke-dasharray="9 8"/><circle cx="40" cy="46" r="7" fill="${T}" stroke="none"/><circle cx="62" cy="46" r="7" fill="${T}" stroke="none"/><path d="M42 62q9 7 18 0" fill="none"/>`),
  ayalga: S(`<circle cx="50" cy="50" r="40" fill="#f6c33c"/><circle cx="50" cy="50" r="28" fill="#ffdd6e" stroke-width="4"/><path d="M50 50q-2-16 12-18M50 50q15 6 9 20M50 50q-13 10-22 0" fill="none" stroke="#a8690f" stroke-width="7"/>`),
  son: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11"/></svg>`,
  mudo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M16 9.500l5 5M21 9.500l-5 5"/></svg>`,
  pausa: `<svg viewBox="0 0 24 24"><path d="M7 4.500v15M17 4.500v15" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,
  freno: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="4"/><path d="M8 11q-6 13 0 26M40 11q6 13 0 26" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><path d="M24 17v9" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="31.500" r="2.700" fill="currentColor"/></svg>`,
  jarra: `<svg viewBox="0 0 60 84" class="jarra"><defs><clipPath id="jcl"><path d="M6 6h48l-6 68q-1 6-7 6H19q-6 0-7-6z"/></clipPath></defs><path d="M6 6h48l-6 68q-1 6-7 6H19q-6 0-7-6z" fill="#cfe4ea" fill-opacity=".20"/><g clip-path="url(#jcl)"><g class="liq"><path class="ond" d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0V100H-60z" fill="#f3bf2e"/><path class="ond b" d="M-60 0q15-7 30 0t30 0 30 0 30 0 30 0 30 0" fill="none" stroke="#fff6d8" stroke-width="4"/></g></g><path d="M6 6h48l-6 68q-1 6-7 6H19q-6 0-7-6z" fill="none" stroke="#fff" stroke-width="3.500" stroke-linejoin="round"/><path d="M14 16l4 42" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>`
};

// ../web/js/interfaz.js
init_base();
var R3 = Math.random;
var rr3 = (a2, b) => a2 + (b - a2) * R3();
var tiempo = (t) => {
  if (!isFinite(t) || t <= 0) return "–";
  const m = floor(t / 60), s = t - m * 60;
  return m + ":" + (s < 10 ? "0" : "") + s.toFixed(2).replace(".", ",");
};
var mil = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var Interfaz = class {
  constructor(J2) {
    this.J = J2;
    this.e = {};
    for (const id of ["hud", "pos", "posn", "poso", "vue", "tie", "ven", "mapa", "puntos", "combo", "cm", "cp", "ct", "dice", "vel", "veln", "aya", "ayan", "obj", "obji", "objn", "obje", "fie", "fiei", "fre", "pau", "guia", "guiab", "zd", "cuenta", "rev", "reva", "pista", "carga", "cargab", "cargat", "titulo", "elige", "res", "ajustes", "ayuda", "creditos", "pausa", "retar", "chapa", "vigneta", "salta", "aviso2", "letrero"]) this.e[id] = document.getElementById(id);
    this.v = {};
    const E2 = this.e;
    E2.pau.innerHTML = ICO.pausa;
    E2.fre.innerHTML = ICO.freno;
    E2.fiei.innerHTML = ICO.jarra;
    E2.aya.insertAdjacentHTML("afterbegin", ICO.ayalga);
    this.liq = E2.fiei.querySelector(".liq");
    this.lis = [];
    this.mov = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const M = J2.mandos = J2.mandos || {};
    const toca = (el, f, g3) => {
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_2) {
        }
        f(e);
      }, { passive: false });
      for (const n of ["pointerup", "pointercancel"]) el.addEventListener(n, (e) => {
        e.stopPropagation();
        g3 && g3(e);
      });
      for (const n of ["touchstart", "contextmenu", "dblclick"]) el.addEventListener(n, (e) => e.preventDefault(), { passive: false });
    };
    const pulgar = (e) => J2.mandos.baja(e);
    toca(E2.obj, (e) => {
      const o2 = J2.yo?.obj, dir = o2 === "bolu" || o2 === "oriciu";
      clearTimeout(this.oh);
      if (!o2) {
        pulgar(e);
        return;
      }
      this.od = { y: e.clientY, dir, mov: 0 };
      if (!dir) {
        J2.mandos.usa = 1;
        J2.mandos.atras = void 0;
      }
      E2.obj.classList.add("on");
      this.oh = setTimeout(() => {
        if (this.od && !this.od.mov) {
          this.od = null;
          E2.obj.classList.remove("on");
          pulgar(e);
        }
      }, dir ? 230 : 130);
    }, (e) => {
      clearTimeout(this.oh);
      E2.obj.classList.remove("on");
      const d = this.od;
      this.od = null;
      if (d && d.dir) {
        const v = e.clientY - d.y;
        J2.mandos.usa = 1;
        J2.mandos.atras = v > 26 ? true : v < -26 ? false : void 0;
      }
    });
    E2.obj.addEventListener("pointermove", (e) => {
      if (this.od && abs(e.clientY - this.od.y) > 10) this.od.mov = 1;
    });
    toca(E2.fie, (e) => {
      if (J2.fol.jarra >= 1 && J2.yo.folixa <= 0) J2.mandos.fie = 1;
      else pulgar(e);
    });
    toca(E2.fre, () => {
      J2.mandos.freT = 1;
      E2.fre.classList.add("on");
    }, () => {
      J2.mandos.freT = 0;
      E2.fre.classList.remove("on");
    });
    toca(E2.pau, () => J2.alternaPausa());
  }
  pon(id, k, v) {
    const q2 = id + k;
    if (this.v[q2] === v) return false;
    this.v[q2] = v;
    const e = this.e[id];
    if (k === "t") e.textContent = v;
    else if (k[0] === ".") e.classList.toggle(k.slice(1), !!v);
    else e.style.setProperty(k, v);
    return true;
  }
  anima(el, kf, o2) {
    if (!el.animate) return;
    return el.animate(kf, typeof o2 === "number" ? { duration: o2, easing: "cubic-bezier(.2,1.4,.4,1)" } : o2);
  }
  ver(q2) {
    for (const id of ["titulo", "elige", "res", "retar", "ajustes", "ayuda", "creditos", "pausa", "carga"]) this.e[id].classList.toggle("ver", id === q2);
  }
  // ---- marcador ----
  mapaBase() {
    const P = this.J.P, c = this.e.mapa, D = min(devicePixelRatio || 1, 3), W = c.clientWidth || 112, H2 = c.clientHeight || 112;
    for (const k2 of [c, this.e.puntos]) {
      k2.width = W * D;
      k2.height = H2 * D;
    }
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const an = -0.12, ca = Math.cos(an), sa = Math.sin(an), X = (x, y) => x * ca - y * sa, Y = (x, y) => x * sa + y * ca;
    for (let i = 0; i < P.N; i++) {
      const x = X(P.x[i], P.y[i]), y = Y(P.x[i], P.y[i]);
      x0 = min(x0, x);
      x1 = max(x1, x);
      y0 = min(y0, y);
      y1 = max(y1, y);
    }
    const m = 9 * D, k = min((c.width - 2 * m) / (x1 - x0), (c.height - 2 * m) / (y1 - y0)), ox = (c.width - (x1 - x0) * k) / 2, oy = (c.height - (y1 - y0) * k) / 2;
    this.mp = (x, y) => [ox + (X(x, y) - x0) * k, c.height - oy - (Y(x, y) - y0) * k];
    this.D = D;
    const g3 = c.getContext("2d");
    g3.clearRect(0, 0, c.width, c.height);
    g3.lineJoin = g3.lineCap = "round";
    const tr = () => {
      g3.beginPath();
      for (let i = 0; i <= P.N; i += 2) {
        const q3 = this.mp(P.x[i % P.N], P.y[i % P.N]);
        i ? g3.lineTo(...q3) : g3.moveTo(...q3);
      }
      g3.closePath();
    };
    tr();
    g3.strokeStyle = "rgba(8,20,38,.42)";
    g3.lineWidth = 7.5 * D;
    g3.stroke();
    tr();
    g3.strokeStyle = "#fff";
    g3.lineWidth = 3.2 * D;
    g3.stroke();
    const q2 = P.desde(40, 0, {}), a2 = this.mp(q2.x - q2.nx * 26, q2.y - q2.ny * 26), b = this.mp(q2.x + q2.nx * 26, q2.y + q2.ny * 26);
    g3.strokeStyle = "#ffc93a";
    g3.lineWidth = 3 * D;
    g3.beginPath();
    g3.moveTo(...a2);
    g3.lineTo(...b);
    g3.stroke();
    this.gp = this.e.puntos.getContext("2d");
  }
  mapaPuntos() {
    const g3 = this.gp, J2 = this.J, D = this.D;
    if (!g3) return;
    g3.clearRect(0, 0, g3.canvas.width, g3.canvas.height);
    const L = J2.solo ? [J2.yo] : J2.K.slice().sort((a2, b) => (a2 === J2.yo) - (b === J2.yo) || b.puesto - a2.puesto);
    if (J2.fg && J2.fg.f.fant < 0.99) {
      const [x, y] = this.mp(J2.fg.v.x, J2.fg.v.y);
      g3.beginPath();
      g3.arc(x, y, 4 * D, 0, 7);
      g3.fillStyle = "#8fe0d6";
      g3.fill();
      g3.lineWidth = 1.3 * D;
      g3.strokeStyle = "#0b1d33";
      g3.stroke();
    }
    for (const k of L) {
      const [x, y] = this.mp(k.x, k.y), yo = k === J2.yo;
      g3.beginPath();
      g3.arc(x, y, (yo ? 5.6 : 3.7) * D, 0, 7);
      g3.fillStyle = k.p.col;
      g3.fill();
      g3.lineWidth = (yo ? 2.4 : 1.3) * D;
      g3.strokeStyle = yo ? "#fff" : "#0b1d33";
      g3.stroke();
    }
  }
  cuadro(dt) {
    const J2 = this.J, k = J2.yo, E2 = this.e, f = J2.fol;
    this.n = (this.n || 0) + 1;
    this.pon("hud", ".solo", J2.solo);
    if (this.pon("posn", "t", String(k.puesto))) {
      const sube = k.puesto < (this.pa || 9);
      if (this.pa && J2.fase === "carrera") this.anima(E2.pos, [{ transform: `scale(${sube ? 1.7 : 0.7}) rotate(${rr3(-9, 9)}deg)` }, { transform: "none" }], sube ? 420 : 260);
      this.pa = k.puesto;
      E2.pos.dataset.p = k.puesto <= 3 ? k.puesto : "x";
    }
    const vu = lim(k.vuelta + 1, 1, J2.op.vueltas);
    const ul = vu === J2.op.vueltas && vu > 1;
    this.pon("vue", "t", ul ? "Última vuelta" : J2.modo === "crono" && !J2.retado ? "Vuelta " + vu : `Vuelta ${vu}/${J2.op.vueltas}`);
    this.pon("vue", ".ul", ul);
    if (this.n % 4 === 0) {
      this.pon("tie", "t", tiempo(k.tCarrera || 1e-3));
      this.pon("ayan", "t", String(k.monedas));
    }
    if (this.n % 3 === 0) {
      this.pon("veln", "t", String(Math.round(k.vel * 3.6)));
      this.mapaPuntos();
    }
    this.pon("vel", "--v", (sat(k.vel / 52) * 100).toFixed(0) + "%");
    if (k.rul > 0) {
      this.rt = (this.rt || 0) - dt;
      if (this.rt <= 0) {
        this.rt = 0.075;
        const l2 = Object.keys(OBJ);
        this.ri = ((this.ri || 0) + 1 + floor(R3() * 3)) % l2.length;
        E2.obji.innerHTML = ICO[l2[this.ri]];
        J2.audio.ui("pasa");
      }
      this.pon("obj", ".lleno", 1);
      this.v.oo = 1;
    } else if (this.v.oo === 1 && !k.obj) {
      this.v.oo = 0;
      E2.obji.innerHTML = "";
      this.pon("obj", ".lleno", 0);
    }
    this.pon("objn", "t", k.obj && k.usos > 1 ? "×" + k.usos : "");
    this.fj = mez(this.fj ?? 0, f.jarra, 1 - Math.exp(-7 * dt));
    const l = (1 - this.fj) * 74 + 5;
    if (abs(l - (this.v.liq ?? -9)) > 0.3) {
      this.v.liq = l;
      this.liq.style.transform = `translateY(${l.toFixed(1)}px)`;
    }
    this.pon("fie", ".listo", f.jarra >= 1 && k.folixa <= 0);
    this.pon("fie", ".va", k.folixa > 0);
    const m = floor(f.m);
    if (this.cob > 0) this.cob -= dt;
    this.pon("combo", ".cobra", this.cob > 0);
    this.pon("combo", ".ver", m >= 1 && f.t > 0 || this.cob > 0);
    if (m >= 1) this.pon("ct", "--t", sat(f.t / f.tm).toFixed(3));
    this.pon("vigneta", "opacity", (J2.vin || 0).toFixed(2));
    this.pon("pista", ".contra", k.contra > 0.8);
  }
  // El combo y los avisos viven en la esquina: se enteran de reojo y no tapan la calzada
  accion(d) {
    const E2 = this.e, m = d.m;
    this.cob = 0;
    E2.cm.textContent = "×" + m;
    E2.combo.style.setProperty("--h", ["#fff", "#fff", "#ffe08a", "#ffc93a", "#ffab45", "#ff8f4a", "#ff7a6b", "#ff7fae", "#d79bff", "#8fd4ff"][min(m, 9)]);
    E2.cp.textContent = mil(this.J.fol.p);
    this.anima(E2.cm, [{ transform: `scale(${(1.22 + min(m, 9) * 0.02 + R3() * 0.06).toFixed(2)})` }, { transform: "none" }], 240);
    this.dice(d.n);
    this.J.audio.combo(m);
  }
  cobra(d) {
    const E2 = this.e;
    if (d.s > 40) {
      this.cob = 0.95;
      E2.cp.textContent = "+" + mil(d.s);
      this.anima(E2.cp, [{ transform: `scale(${min(1.45, 1.15 + d.s / 5e3).toFixed(2)})` }, { transform: "none" }], 260);
      this.anima(E2.fie, [{ transform: "scale(1.16)" }, { transform: "none" }], 300);
    }
    if (d.s > 260) this.J.audio.ui("cobra");
    if (d.lleno) {
      this.J.audio.ui("lleno");
      this.J.vibra(30);
    }
  }
  pierde(d) {
    if (d.s > 60) {
      const E2 = this.e;
      this.J.audio.ui("pierde");
      E2.combo.style.setProperty("--h", "#ff9b91");
      this.cob = 0;
      this.anima(E2.combo, [{ transform: "none", opacity: 1 }, { transform: "translateX(-14px)", opacity: 0 }], { duration: 240, easing: "ease-in" });
    }
  }
  nivel(n) {
    this.pon("zd", "--c", ["#fff", "#5bc8ff", "#ff9a2e", "#ff4db8"][n]);
    this.anima(this.e.zd, [{ opacity: 0.85 }, { opacity: 0 }], { duration: 320 });
  }
  turbo(f) {
    this.destello(["255,190,80", "120,210,255", "255,230,150"][floor(R3() * 3)], 0.1 + 0.1 * f, 240);
  }
  destello(c, a2, d) {
    const v = this.e.chapa;
    v.style.background = `radial-gradient(ellipse at 50% 60%,rgba(${c},0) 35%,rgba(${c},${a2}) 100%)`;
    this.anima(v, [{ opacity: 1 }, { opacity: 0 }], { duration: d, easing: "ease-out" });
  }
  moneda(n) {
    this.pon("ayan", "t", String(n));
    this.anima(this.e.aya, [{ transform: `scale(1.28) rotate(${rr3(-6, 6)}deg)` }, { transform: "none" }], 200);
  }
  objeto(o2) {
    const E2 = this.e;
    if (!o2) {
      E2.obji.innerHTML = "";
      this.pon("obj", ".lleno", 0);
      this.v.oo = 0;
      E2.obje.classList.remove("ver");
      return;
    }
    E2.obji.innerHTML = ICO[o2];
    this.v.oo = 1;
    this.pon("obj", ".lleno", 1);
    this.anima(E2.obji, [{ transform: "scale(1.35)" }, { transform: "none" }], 260);
    if ((this.vis ||= {})[o2] === void 0) {
      this.vis[o2] = 1;
      E2.obje.textContent = OBJ[o2].n;
      E2.obje.classList.add("ver");
      clearTimeout(this.to);
      this.to = setTimeout(() => E2.obje.classList.remove("ver"), 1500);
    }
  }
  // al coger algo, solo el dibujo en su botón; el nombre, debajo y la primera vez
  dice(t, c = "", d = 1500) {
    const e = this.e.dice, a2 = performance.now();
    if (!c && a2 < (this.pri || 0)) return;
    this.pri = c === "mal" ? a2 + 900 : 0;
    e.textContent = t;
    e.className = "ver " + c;
    this.anima(e, [{ transform: "translateX(-8px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 150, easing: "ease-out" });
    clearTimeout(this.td);
    this.td = setTimeout(() => e.classList.remove("ver"), d);
  }
  aviso(t, c = "") {
    this.dice(t, c, 1700);
  }
  vuelta(t) {
    this.dice("Vuelta en " + tiempo(t), "", 2600);
    this.anima(this.e.vue, [{ transform: "scale(1.3)" }, { transform: "none" }], 420);
  }
  pie(t, d = 3200) {
    const e = this.e.aviso2;
    e.textContent = t;
    e.classList.add("ver");
    this.e.hud.classList.add("conpie");
    clearTimeout(this.tp);
    this.tp = setTimeout(() => {
      e.classList.remove("ver");
      this.e.hud.classList.remove("conpie");
    }, d);
  }
  guia(on, x, y, d) {
    const e = this.e.guia;
    this.pon("guia", ".on", on);
    if (on) {
      e.style.transform = `translate(${x}px,${y}px)`;
      this.e.guiab.style.transform = `translateX(${(d * 34).toFixed(1)}px)`;
    }
  }
  zonaD(on) {
    this.pon("zd", ".on", on);
  }
  llama(on) {
    this.pon("zd", ".llama", on);
  }
  letrero(on, x, y, d) {
    this.pon("letrero", ".ver", !!on);
    if (on) {
      const e = this.e.letrero, n = this.J.fg.n;
      if (this.v.ln !== n) {
        this.v.ln = n;
        e.textContent = n;
      }
      e.style.transform = `translate(${(x * innerWidth).toFixed(1)}px,${(y * innerHeight).toFixed(1)}px) translate(-50%,-100%) scale(${lim(16 / d, 0.62, 1).toFixed(2)})`;
    }
  }
  ventaja(d) {
    const e = this.e.ven;
    if (d === null) {
      e.textContent = "";
      return;
    }
    if (!isFinite(d) || abs(d) > 60) return;
    e.textContent = (d <= 0 ? "−" : "+") + abs(d).toFixed(2).replace(".", ",");
    e.classList.toggle("bien", d <= 0);
  }
  rev(r) {
    this.pon("rev", ".ver", r >= 0);
    if (r >= 0) {
      const f = min(r / 1.12, 1);
      this.e.reva.style.transform = `translateX(${(f * 100).toFixed(1)}%)`;
    }
  }
  numero(t, c = "") {
    const e = this.e.cuenta;
    e.className = "cuenta " + c;
    e.textContent = t;
    this.anima(e, [{ transform: "translate(-50%,-50%) scale(1.5)", opacity: 0 }, { transform: "translate(-50%,-50%) scale(1)", opacity: 1, offset: 0.25 }, { transform: "translate(-50%,-50%) scale(.98)", opacity: 1, offset: 0.72 }, { transform: "translate(-50%,-50%) scale(.9)", opacity: 0 }], { duration: c === "ya" ? 620 : 900, easing: "ease-out", fill: "forwards" });
  }
};

// ../web/js/menu.js
init_datos();

// ../web/js/reto.js
init_base();
var CASA = "https://marioeducastur.github.io/juegos/folixa-kart/";
var round = Math.round;
var CIELOS = ["sanxuan", "alba", "orbayu", "tormenta"];
var NIVS = ["suave", "normal", "fuerte", "piloto"];
var LETRAS = " ABCDEFGHIJKLMNÑOPQRSTUVWXYZabcdefghijklmnñopqrstuvwxyzÁÉÍÓÚÜÇáéíóúüçḤḥḶḷ0123456789-.'!¡?¿";
var PASO = 6;
var QS = 0.8;
var QU = 0.25;
var QR = 0.14;
var QH = 0.35;
var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
var limpia = (t) => [...String(t || "").normalize("NFC")].filter((c) => LETRAS.includes(c)).join("").replace(/\s+/g, " ").trim().slice(0, 12);
var Cod = class {
  constructor() {
    this.lo = 0;
    this.r = 4294967295;
    this.ca = 0;
    this.nc = 1;
    this.b = [];
  }
  bit(p, i, v) {
    const l = (this.r >>> 12) * p[i];
    if (!v) {
      this.r = l;
      p[i] += 4096 - p[i] >> 4;
    } else {
      this.lo += l;
      this.r -= l;
      p[i] -= p[i] >> 4;
    }
    while (this.r < 16777216) {
      this.r *= 256;
      this.sube();
    }
    return v;
  }
  sube() {
    if (this.lo < 4278190080 || this.lo >= 4294967296) {
      const c = this.lo >= 4294967296 ? 1 : 0;
      let t = this.ca;
      do {
        this.b.push(t + c & 255);
        t = 255;
      } while (--this.nc);
      this.ca = floor(this.lo % 4294967296 / 16777216);
    }
    this.nc++;
    this.lo = this.lo % 16777216 * 256;
  }
  fin() {
    for (let i = 0; i < 5; i++) this.sube();
    const b = this.b.slice(1);
    while (b.length && !b[b.length - 1]) b.pop();
    return b;
  }
};
var Dec = class {
  constructor(b) {
    this.b = b;
    this.i = 0;
    this.r = 4294967295;
    this.c = 0;
    for (let k = 0; k < 4; k++) this.c = this.c * 256 + (b[this.i++] || 0);
  }
  bit(p, i) {
    const l = (this.r >>> 12) * p[i];
    let v = 0;
    if (this.c < l) {
      this.r = l;
      p[i] += 4096 - p[i] >> 4;
    } else {
      this.c -= l;
      this.r -= l;
      p[i] -= p[i] >> 4;
      v = 1;
    }
    while (this.r < 16777216) {
      this.r *= 256;
      this.c = this.c * 256 + (this.b[this.i++] || 0);
    }
    return v;
  }
};
var PREV = [[725, 2165, 1441, 1208, 1138, 1348, 1429, 1483, 1513, 1602, 1639, 1627, 1645, 1731, 1750, 1771, 1760, 1794, 1783, 1788, 1784, 1787, 1790, 1792, 1795], [158, 2050, 329, 494, 456, 529, 542, 565, 606, 672, 587, 678, 680, 766, 719, 766, 842, 878, 964, 936, 1011, 1098, 1195, 1177, 1276], [2905, 2072, 2821, 2294, 2127, 2195], [3999, 1963, 1552, 1175, 1199, 1345, 1478, 1818, 1684, 1652, 1708, 1683, 1730, 1768, 1777, 1805, 1842, 1898, 1917, 1959]];
var ctx = (i) => {
  const a2 = new Uint16Array(40).fill(2048);
  PREV[i].forEach((v, k) => {
    a2[k] = v;
  });
  return a2;
};
var llano = new Uint16Array(1);
var crudo = (C2, n, v) => {
  let x = 0;
  for (let i = n - 1; i >= 0; i--) {
    llano[0] = 2048;
    x = x * 2 + C2.bit(llano, 0, v === void 0 ? 0 : floor(v / 2 ** i) & 1);
  }
  return x;
};
var ent = (C2, p, v) => {
  const e = v !== void 0;
  if (!C2.bit(p, 0, e ? +(v !== 0) : 0)) return 0;
  const s = C2.bit(p, 1, e ? +(v < 0) : 0);
  let m = 1;
  const a2 = abs(v);
  while (m < 24 && C2.bit(p, 1 + min(m, 24), e ? +(a2 > m) : 0)) m++;
  if (m === 24) {
    let k = 0;
    if (e) {
      const q2 = a2 - 24;
      crudo(C2, 12, min(q2, 4095));
      k = min(q2, 4095);
    } else k = crudo(C2, 12);
    m += k;
  }
  return s ? -m : m;
};
function cose(P, r) {
  const C2 = new Cod(), n = floor(r.d.length / 4), D = r.d, L = P.L;
  crudo(C2, 3, 1);
  crudo(C2, 3, max(0, ELENCO.findIndex((p) => p.id === r.id)));
  crudo(C2, 1, r.vueltas === 3 ? 1 : 0);
  crudo(C2, 2, max(0, CIELOS.indexOf(r.cielo)));
  crudo(C2, 1, r.modo === "crono" ? 1 : 0);
  crudo(C2, 2, max(0, NIVS.indexOf(r.nivel)));
  crudo(C2, 3, lim((r.p || 1) - 1, 0, 7));
  crudo(C2, 17, lim(round(r.t * 100), 0, 131071));
  crudo(C2, 10, lim(round(r.fol / 100) || 0, 0, 1023));
  const nom = [...limpia(r.nombre)];
  crudo(C2, 4, nom.length);
  for (const c of nom) crudo(C2, 7, LETRAS.indexOf(c));
  const m = min(1023, max(2, Math.ceil((n - 1) / PASO) + 1)), fin = lim(n - 1 - (m - 2) * PASO, 1, PASO);
  crudo(C2, 10, m);
  crudo(C2, 3, fin);
  const A = [0, 1, 2, 3].map(ctx);
  let s1 = 0, v1 = 0, u1 = 0, w1 = 0, r1 = 0, h1 = 0, ab = 0, an = null, su = 0;
  for (let k = 0; k < m; k++) {
    const i = min(k * PASO, n - 1) * 4, s = D[i] / 10;
    if (an !== null) {
      let x = s - an;
      if (x < -L / 2) x += L;
      else if (x > L / 2) x -= L;
      ab += x;
    } else ab = s;
    an = s;
    const u = D[i + 1] / 20, qs = round(ab / QS), qu = round(u / QU);
    const j = min(i / 4 + 1, n - 1) * 4, ha = P.desde(s, 0, {}), rt = atan2(ha.ty, ha.tx);
    let dS = D[j] / 10 - s;
    if (dS < -L / 2) dS += L;
    const hv = atan2(-(D[j + 1] - D[i + 1]) / 20, max(dS, 0.3)), qr = lim(round(giro(D[i + 3] / 200 - rt - hv) / QR), -40, 40), qh = lim(round((D[i + 2] / 20 - P.alto(s, u)) / QH), 0, 60);
    ent(C2, A[0], qs - s1 - v1);
    v1 = qs - s1;
    s1 = qs;
    ent(C2, A[1], qu - u1 - w1);
    w1 = qu - u1;
    u1 = qu;
    ent(C2, A[2], qr - r1);
    r1 = qr;
    ent(C2, A[3], qh - h1);
    h1 = qh;
    su = su * 31 + qs + qu * 7 + qr * 3 + qh >>> 0;
  }
  crudo(C2, 8, su & 255);
  globalThis.RETO_A?.push(A);
  const b = C2.fin();
  let t = "";
  for (let i = 0; i < b.length; i += 3) {
    const v = b[i] << 16 | (b[i + 1] || 0) << 8 | (b[i + 2] || 0);
    t += B64[v >> 18] + B64[v >> 12 & 63] + (i + 1 < b.length ? B64[v >> 6 & 63] : "") + (i + 2 < b.length ? B64[v & 63] : "");
  }
  return t;
}
function descose(P, t) {
  try {
    if (!/^[\w-]{20,3000}$/.test(t)) return null;
    const b = [];
    for (let i = 0; i < t.length; i += 4) {
      const q2 = [0, 1, 2, 3].map((k) => B64.indexOf(t[i + k] || "A")), v = q2[0] << 18 | q2[1] << 12 | q2[2] << 6 | q2[3];
      b.push(v >> 16 & 255);
      if (i + 2 < t.length) b.push(v >> 8 & 255);
      if (i + 3 < t.length) b.push(v & 255);
    }
    const C2 = new Dec(b);
    if (crudo(C2, 3) !== 1) return null;
    const r = { id: ELENCO[crudo(C2, 3)].id, vueltas: crudo(C2, 1) ? 3 : 2, cielo: CIELOS[crudo(C2, 2)], modo: crudo(C2, 1) ? "crono" : "carrera", nivel: NIVS[crudo(C2, 2)], p: crudo(C2, 3) + 1, t: crudo(C2, 17) / 100, fol: crudo(C2, 10) * 100 };
    const l = crudo(C2, 4);
    let nom = "";
    for (let i = 0; i < l; i++) nom += LETRAS[crudo(C2, 7)] || "";
    r.nombre = limpia(nom) || "Alguien";
    const m = crudo(C2, 10), fin = lim(crudo(C2, 3), 1, PASO);
    if (m < 20 || r.t < 60) return null;
    const A = [0, 1, 2, 3].map(ctx), K = [];
    let s1 = 0, v1 = 0, u1 = 0, w1 = 0, r1 = 0, h1 = 0, su = 0;
    for (let k = 0; k < m; k++) {
      v1 += ent(C2, A[0]);
      s1 += v1;
      w1 += ent(C2, A[1]);
      u1 += w1;
      r1 += ent(C2, A[2]);
      h1 += ent(C2, A[3]);
      su = su * 31 + s1 + u1 * 7 + r1 * 3 + h1 >>> 0;
      const S2 = s1 * QS, U = u1 * QU;
      if (!(abs(S2) < 9e3 && abs(U) < 40)) return null;
      K.push([S2, U, r1 * QR, h1 * QH]);
    }
    if (crudo(C2, 8) !== (su & 255)) return null;
    const d = r.d = [], hz2 = (k, c) => K[lim(k, 0, m - 1)][c], cr = (k, f, c) => {
      const a2 = hz2(k - 1, c), p = hz2(k, c), q2 = hz2(k + 1, c), e = hz2(k + 2, c);
      return p + 0.5 * f * (q2 - a2 + f * (2 * a2 - 5 * p + 4 * q2 - e + f * (3 * (p - q2) + e - a2)));
    };
    for (let k = 0; k < m - 1; k++) for (let j = 0, N = k === m - 2 ? fin + 1 : PASO; j < N; j++) {
      const f = j / (k === m - 2 ? fin : PASO), s = cr(k, f, 0), ix = P.idx(s), u = lim(cr(k, f, 1), -P.ml[ix] + 0.7, P.mr[ix] - 0.7), s2 = cr(k, f + 0.02, 0), u2 = cr(k, f + 0.02, 1), q2 = P.desde(s, 0, {}), h = K[k][3] * (1 - f) + K[k + 1][3] * f, sl = K[k][2] * (1 - f) + K[k + 1][2] * f;
      d.push(round(mod(s, P.L) * 10), round(u * 20), round((P.alto(s, u) + h) * 20), round(giro(atan2(q2.ty, q2.tx) + atan2(-(u2 - u), max(s2 - s, 0.01)) + sl) * 200));
    }
    return r;
  } catch (e) {
    return null;
  }
}

// ../web/js/menu.js
init_base();
var lee = (k, d) => {
  try {
    const v = localStorage.getItem("folixa." + k);
    return v === null ? d : JSON.parse(v);
  } catch (e) {
    return d;
  }
};
var pon = (k, v) => {
  try {
    localStorage.setItem("folixa." + k, JSON.stringify(v));
  } catch (e) {
  }
};
var TIEMPOS = [["sanxuan", "San Xuan", "Alba, orbayu, tormenta y claro"], ["alba", "Alba", "Seco y dorado"], ["orbayu", "Orbayu", "Lluvia fina"], ["tormenta", "Tormenta", "Solo para valientes"]];
var NIV = [["suave", "Suave"], ["normal", "Normal"], ["fuerte", "Fuerte"], ["piloto", "Bravu"]];
var mil2 = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
var CONSEJOS = ["Las curvas cerradas piden derrape: quien no derrapa, levanta el pie.", "Al acabar, reta a alguien: le mandas tu fantasma en un enlace.", "Los charcos agarran menos, pero cargan antes el derrape.", "Con la jarra llena, tócala: vas más deprisa y apartas a quien pilles.", "En el aire, toca a la derecha: el truco da turbo al caer.", "Pégate detrás de otro kart: el rebufo te lanza.", "La rampa pegada a la barandilla del Muro da más, y perdona menos.", "Un golpe tira todo el combo. Cobra antes de arriesgar.", "En San Pedro, con temporal, las olas saltan a la calzada."];
var Menu = class {
  constructor(J2) {
    this.J = J2;
    const $ = this.$ = (q2) => document.querySelector(q2);
    this.cs = $("#consejo");
    this.cs.textContent = CONSEJOS[floor(Math.random() * CONSEJOS.length)];
    $("#cargaj").innerHTML = ICO.jarra;
    this.liq = $("#cargaj .liq");
    this.liq.style.transform = "translateY(82px)";
    this.h = {};
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-h]");
      if (!b) return;
      J2.audio.arranca();
      J2.audio.ui("toca");
      const [a2, v] = b.dataset.h.split(":");
      this[a2] ? this[a2](v, b) : 0;
    });
    document.addEventListener("pointerdown", () => {
      if (J2.listo) J2.audio.arranca();
    }, { passive: true });
    $("#salta").addEventListener("click", () => {
      if (J2.fase === "intro") J2.alSalir();
    });
    $("#fichas").innerHTML = ELENCO.map((p) => `<button class="ficha" data-h="elige:${p.id}" data-id="${p.id}" style="--c:${p.col}" aria-label="${p.n}"><img src="${retrato(p.id)}" alt="" width="96" height="96" draggable="false"><i></i></button>`).join("");
    $("#cosas").innerHTML = Object.keys(OBJ).map((k) => `<li>${ICO[k]}<b>${OBJ[k].n}</b><span>${OBJ[k].d}</span></li>`).join("");
    this.pinta();
    this.ajusta();
    if (/\/juegos\//.test(location.pathname)) $("#mas").hidden = false;
  }
  progreso(t) {
    this.pr = max(this.pr || 0, t);
    this.liq.style.transform = `translateY(${(82 - 74 * this.pr).toFixed(1)}px)`;
    this.$("#cargat").textContent = Math.round(this.pr * 100) + " %";
  }
  falla(t, r) {
    this.J.ui?.ver("carga");
    this.$("#cargat").textContent = "";
    this.cs.textContent = t;
    if (r) this.$("#carga").addEventListener("click", () => location.reload());
  }
  abre(id) {
    this.act = id;
    this.J.ui.ver(id);
    document.body.dataset.p = id || "juego";
    if (id === "elige") this.pinta();
    if (id === "ajustes") this.ajusta();
    if (id === "titulo") this.tarjeta();
  }
  // --- navegación ---
  jugar() {
    this.J.reto ? this.J.aceptaReto() : this.J.alElegir();
  }
  noreto() {
    this.J.dejaReto(1);
    this.tarjeta();
  }
  nivelNuevo() {
    const o2 = this.J.op;
    o2.nivel = this.nivN || o2.nivel;
    this.J.guarda();
    this.J.alCorrer();
  }
  correr() {
    this.J.alCorrer();
  }
  inicio() {
    this.J.guarda();
    this.J.alTitulo();
  }
  otra() {
    this.J.alCorrer();
  }
  sigue() {
    this.J.pausa(false);
  }
  reinicia() {
    this.J.pausado = false;
    this.J.alCorrer();
  }
  cambia() {
    this.J.alElegir();
  }
  abrir(v) {
    this.vuelve = this.act;
    this.abre(v);
  }
  cierra() {
    this.J.guarda();
    this.abre(this.vuelve || "titulo");
  }
  elige(id) {
    if (id === this.J.op.yo) return;
    const a2 = ELENCO.findIndex((p) => p.id === this.J.op.yo), b = ELENCO.findIndex((p) => p.id === id);
    this.J.elegir(id, b > a2 ? 1 : -1);
    this.pinta(1);
  }
  mueve(d) {
    const i = ELENCO.findIndex((p) => p.id === this.J.op.yo);
    this.elige(ELENCO[mod(i + +d, ELENCO.length)].id);
  }
  op(v) {
    const [k, x] = v.split("="), o2 = this.J.op, T2 = { vueltas: [2, 3], nivel: NIV.map((n) => n[0]), tiempo: TIEMPOS.map((n) => n[0]), modo: ["carrera", "crono"] }[k];
    o2[k] = x !== void 0 ? isNaN(x) ? x : +x : T2[mod(T2.indexOf(o2[k]) + 1, T2.length)];
    this.J.guarda();
    this.pinta();
  }
  pinta(mov) {
    const o2 = this.J.op, p = ELENCO.find((q2) => q2.id === o2.yo) || ELENCO[0], $ = this.$, ga = lee("gana", {});
    $("#nom").textContent = p.n;
    $("#kar").textContent = p.kart;
    $("#lem").textContent = p.bio;
    const f = (v, a2, b) => Math.round(sat((v - a2) / (b - a2)) * 100);
    $("#dat").innerHTML = [["Punta", f(p.vel, 0.94, 1.05)], ["Salida", f(p.ace, 0.9, 1.12)], ["Giro", f(p.giro, 0.92, 1.1)], ["Derrape", f(p.der, 0.94, 1.12)], ["Peso", f(p.peso, 0.74, 1.24)]].map(([n, v]) => `<div><span>${n}</span><i style="--v:${max(12, v)}%"></i></div>`).join("");
    document.documentElement.style.setProperty("--yo", p.col);
    document.querySelectorAll(".ficha").forEach((b) => {
      const y = b.dataset.id === o2.yo;
      b.classList.toggle("on", y);
      b.classList.toggle("gano", !!ga[b.dataset.id]);
      if (y && b.offsetParent) {
        const c = b.parentElement;
        c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.clientWidth / 2, behavior: mov ? "smooth" : "auto" });
      }
    });
    $("#fog").textContent = `${ELENCO.filter((q2) => ga[q2.id]).length}/8`;
    $("#o_modo").textContent = o2.modo === "crono" ? "Contra el reloj" : "Carrera";
    $("#o_vueltas").textContent = o2.vueltas + " vueltas";
    $("#o_nivel").textContent = o2.modo === "crono" ? "–" : NIV.find((n) => n[0] === o2.nivel)[1];
    $("#o_tiempo").textContent = TIEMPOS.find((n) => n[0] === o2.tiempo)[1];
    const r = lee("rec", {})[o2.vueltas + o2.tiempo];
    $("#ereto").hidden = !this.J.retado;
    $("#eopc").hidden = !!this.J.retado;
    if (this.J.retado) {
      const q2 = this.J.reto;
      $("#ereto").innerHTML = "<b></b><span></span>";
      $("#ereto").firstChild.textContent = `Baja de ${tiempo(q2.t)} para ganar a ${q2.nombre}`;
      $("#ereto").lastChild.textContent = `${q2.vueltas} vueltas, ${TIEMPOS.find((n) => n[0] === q2.cielo)[1]}, ${q2.modo === "crono" ? "sin rivales" : "nivel " + NIV.find((n) => n[0] === q2.nivel)[1].toLowerCase()}`;
    }
    $("#record").textContent = this.J.retado ? "" : r ? "Tu mejor tiempo: " + tiempo(r) : "";
    if (mov) this.J.ui.anima($("#nom"), [{ transform: "translateX(26px)", opacity: 0 }, { transform: "none", opacity: 1 }], 240);
  }
  ajusta() {
    this.$("#mudo").innerHTML = this.J.op.mudo ? ICO.mudo : ICO.son;
    const o2 = this.J.op, S2 = (k, n, l) => `<div class="fila"><span>${n}</span><div class="seg">${l.map(([v, t]) => `<button data-h="aj:${k}=${v}" class="${String(o2[k]) === String(v) ? "on" : ""}">${t}</button>`).join("")}</div></div>`, D = (k, n) => `<label class="fila"><span>${n}</span><input type="range" min="0" max="1" step=".05" value="${o2[k]}" data-k="${k}"></label>`;
    this.$("#aj").innerHTML = D("musica", "Música") + D("efectos", "Efectos") + S2("ayuda", "Ayuda al volante", [[0, "No"], [1, "Suave"], [2, "Total"]]) + S2("sens", "Recorrido del pulgar", [[0.75, "Corto"], [1, "Medio"], [1.4, "Largo"]]) + S2("zurdo", "Girar con", [[0, "Izquierda"], [1, "Derecha"]]) + S2("sacudida", "Sacudidas", [[0, "Pocas"], [1, "Todas"]]) + S2("vibra", "Vibración", [[0, "No"], [1, "Sí"]]) + (document.documentElement.requestFullscreen && window.top === window ? S2("completa", "Pantalla completa", [[0, "No"], [1, "Sí"]]) : "") + S2("calidad", "Imagen", [["auto", "Auto"], [0, "Baja"], [1, "Media"], [2, "Alta"], [3, "Máx."]]) + `<p class="nota">${this.J.fps ? `Ahora: ${Math.round(this.J.fps)} fps, calidad ${["baja", "media", "alta", "máxima"][this.J.G.q]}, resolución al ${Math.round(this.J.G.escala * 100)} %` : ""}</p>`;
    this.$("#aj").querySelectorAll("input").forEach((i) => i.addEventListener("input", () => {
      o2[i.dataset.k] = +i.value;
      this.J.audio.volumen(o2.musica, o2.efectos);
      this.J.guarda();
    }));
    document.body.classList.toggle("zurdo", !!o2.zurdo);
  }
  mudo() {
    const o2 = this.J.op;
    o2.mudo = o2.mudo ? 0 : 1;
    this.J.guarda();
    this.J.audio.calla(o2.mudo);
    this.ajusta();
  }
  aj(v) {
    const [k, x] = v.split("="), o2 = this.J.op;
    o2[k] = isNaN(x) ? x : +x;
    this.J.guarda();
    if (k === "completa" && !o2.completa && document.fullscreenElement) document.exitFullscreen();
    if (k === "calidad") this.J.calidad(x === "auto" ? this.J.calidadInicial() : +x);
    this.ajusta();
  }
  // --- retos por enlace ---
  tarjeta() {
    const J2 = this.J, $ = this.$, r = J2.reto, c = $("#tret");
    c.hidden = !r && !J2.retoMal;
    $("#bjug").textContent = r ? "Aceptar el reto" : "A correr";
    c.classList.toggle("mal", !r);
    if (r) {
      $("#trim").hidden = false;
      $("#trim").src = retrato(r.id);
      $("#trn").textContent = `${r.nombre} te reta`;
      $("#trd").textContent = `${r.modo === "crono" ? "" : r.p + ".º en "}${tiempo(r.t)} con ${CON[r.id]}`;
    } else if (J2.retoMal) {
      $("#trim").hidden = true;
      $("#trn").textContent = "Ese reto llegó cortado";
      $("#trd").textContent = "Pide que te manden el enlace otra vez, entero.";
    }
  }
  textoReto() {
    const J2 = this.J, u = this.ult, q2 = J2.retado && J2.reto, d = q2 ? q2.t - u.t : 0;
    return q2 ? d > 0 ? `${q2.nombre}, te gané por ${d.toFixed(2).replace(".", ",")} s en Folixa Kart: ${tiempo(u.t)} con ${CON[u.id]}. ¿Revancha?` : `${q2.nombre}, me ganaste por ${(-d).toFixed(2).replace(".", ",")} s en Folixa Kart. A ver si me ganas otra vez:` : `Te reto en Folixa Kart: ${u.modo === "crono" ? "" : u.p + ".º en "}${tiempo(u.t)} con ${CON[u.id]} por Gijón. ¿Me ganas?`;
  }
  enlace() {
    const u = this.ult;
    if (!u) return null;
    const aqui = /^https?:$/.test(location.protocol) && /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname);
    return (aqui ? location.origin + location.pathname : CASA) + "#r=" + cose(this.J.P, { ...u, nombre: this.nombre });
  }
  abreRetar() {
    const $ = this.$;
    this.nombre = limpia(lee("nombre", ""));
    $("#renom").value = this.nombre;
    $("#retx").textContent = this.textoReto();
    $("#realt").hidden = !!navigator.share;
    $("#renota").textContent = "Tu nombre y tu carrera van dentro del enlace. No se guardan en ningún sitio.";
    $("#recaja").hidden = true;
    this.vuelve = this.act;
    this.abre("retar");
  }
  apunta() {
    const i = this.$("#renom"), n = limpia(i.value);
    if (!n) {
      i.focus();
      this.J.ui.anima(i, [{ transform: "translateX(-8px)" }, { transform: "translateX(8px)" }, { transform: "none" }], { duration: 240 });
      return false;
    }
    this.nombre = n;
    i.value = n;
    i.blur();
    pon("nombre", n);
    return true;
  }
  async manda() {
    if (!this.apunta()) return;
    const url = this.enlace(), text = this.textoReto();
    if (navigator.share) {
      try {
        await navigator.share({ title: "Folixa Kart", text, url });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    this.$("#realt").hidden = false;
    this.copia();
  }
  async copia() {
    if (!this.apunta()) return;
    const t = this.textoReto() + " " + this.enlace(), n = this.$("#renota"), c = this.$("#recaja");
    try {
      await navigator.clipboard.writeText(t);
      n.textContent = "Copiado. Pégalo en WhatsApp o donde quieras.";
    } catch (e) {
      c.hidden = false;
      c.value = t;
      c.focus();
      c.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (_2) {
      }
      n.textContent = ok ? "Copiado. Pégalo en WhatsApp o donde quieras." : "Mantén pulsado sobre el texto y cópialo.";
    }
  }
  wasap() {
    if (!this.apunta()) return;
    window.open("https://wa.me/?text=" + encodeURIComponent(this.textoReto() + " " + this.enlace()), "_blank", "noopener");
  }
  // --- presentación, llegada y resultados ---
  presenta(on = 1) {
    this.$("#presenta").classList.toggle("ver", !!on);
    this.$("#salta").classList.toggle("ver", !!on);
    if (on) {
      const o2 = this.J.op;
      this.$("#prt").textContent = this.J.retado ? "Contra " + this.J.reto.nombre : "Circuitu del Muro";
      this.$("#prs").textContent = this.J.retado ? `Hay que bajar de ${tiempo(this.J.reto.t)}` : `${o2.vueltas} vueltas · ${TIEMPOS.find((n) => n[0] === o2.tiempo)[1]} · 2,4 km de Gijón`;
    }
  }
  llegada(p) {
    const e = this.$("#llega"), J2 = this.J, q2 = J2.retado && J2.reto;
    if (q2) {
      const g3 = J2.yo.tFin < q2.t;
      e.innerHTML = `<b class="p${g3 ? 1 : 2} men">${g3 ? "¡Ganaste!" : "Casi…"}</b><span></span>`;
      e.lastChild.textContent = `${g3 ? "Le sacas" : "Te faltaron"} ${Math.abs(q2.t - J2.yo.tFin).toFixed(2).replace(".", ",")} s`;
    } else e.innerHTML = p ? `<b class="p${p}">${p}<i>º</i></b><span>${["", "¡Ganaste!", "¡Por un pelo!", "¡Al podiu!", "Casi, ho", "A mitá de tabla", "Mañana más", "Con calma", "Pero qué guapo el paseo"][p]}</span>` : `<b class="p1">${tiempo(this.J.yo.tFin)}</b><span>¡Meta!</span>`;
    e.classList.add("ver");
    this.J.ui.anima(e, [{ transform: "translate(-50%,-50%) scale(1.35)", opacity: 0 }, { transform: "translate(-50%,-50%)", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.3,1)" });
    setTimeout(() => e.classList.remove("ver"), 3300);
  }
  resultados(L) {
    const J2 = this.J, o2 = J2.op, yo = L.find((x) => x.yo), f = J2.fol, cl = o2.vueltas + o2.tiempo, rec = lee("rec", {}), t = yo.t, mej = !rec[cl] || t < rec[cl];
    if (mej) {
      rec[cl] = +t.toFixed(3);
      pon("rec", rec);
    }
    const mf = lee("fol", 0), mfn = f.total > mf;
    if (mfn) pon("fol", f.total);
    pon("portal", { puntos: max(mf, f.total) });
    let nu = 0;
    if (!J2.solo && yo.p === 1) {
      const g3 = lee("gana", {});
      if (!g3[o2.yo]) {
        g3[o2.yo] = 1;
        pon("gana", g3);
        nu = 1;
      }
    }
    if (J2.solo) this.guardaFantasma(mej);
    this.ult = { id: o2.yo, vueltas: o2.vueltas, cielo: o2.tiempo, modo: J2.modo, nivel: o2.nivel, p: yo.p, t, fol: f.total, d: J2.graba };
    const $ = this.$, q2 = J2.retado && J2.reto, rr6 = $("#rr");
    rr6.hidden = !q2;
    if (q2) {
      const g3 = t < q2.t;
      rr6.className = g3 ? "gana" : "";
      rr6.textContent = g3 ? `¡Ganaste a ${q2.nombre} por ${(q2.t - t).toFixed(2).replace(".", ",")} s!` : `${q2.nombre} te ganó por ${(t - q2.t).toFixed(2).replace(".", ",")} s`;
    }
    const i = NIV.findIndex((n) => n[0] === o2.nivel), sube = !J2.solo && !q2 && yo.p <= 2 && i < 3, baja = !J2.solo && !q2 && yo.p >= 7 && i > 0, bn = $("#rniv");
    this.nivN = sube ? NIV[i + 1][0] : baja ? NIV[i - 1][0] : null;
    bn.hidden = !this.nivN;
    if (this.nivN) bn.textContent = sube ? `Subir a rivales ${["", "normales", "fuertes", "bravos"][i + 1]}` : `Bajar a rivales ${["suaves", "normales", "fuertes"][i - 1]}`;
    $("#rotra").textContent = q2 ? "Revancha" : "Otra";
    $("#rretar").hidden = !(J2.graba.length > 400);
    $("#rt").textContent = J2.solo ? tiempo(t) : yo.p + "º";
    $("#rs").textContent = J2.solo ? mej ? "¡Tu mejor tiempo!" : "Tu mejor: " + tiempo(rec[cl]) : ["", "Foguera encendida", "A un suspiro", "Podiu", "Bien peleao", "Bien peleao", "Quedan culinos", "Quedan culinos", "Quedan culinos"][yo.p];
    $("#rl").innerHTML = J2.solo ? "" : L.map((x) => `<li class="${x.yo ? "yo" : ""}" style="--c:${x.k.p.col}"><b>${x.p}</b><img src="${retrato(x.k.p.id)}" alt="" width="40" height="40"><span>${x.k.p.n.replace(" Burlón", "")}</span><i>${x.p === 1 ? tiempo(x.t) : "+" + (x.t - L[0].t).toFixed(1).replace(".", ",")}</i></li>`).join("");
    $("#rd").innerHTML = [["Folixa", mil2(f.total), mfn && f.total], ["Mejor combo", "×" + max(1, f.maxM) + " · " + mil2(f.mejor)], ["Mejor vuelta", tiempo(yo.k.tMejor)], J2.solo ? ["Vueltas", o2.vueltas] : ["Adelantamientos", J2.estad.adel], ["Tiempo", tiempo(t), mej]].map(([a2, b, r]) => `<div><span${r ? ' class="re"' : ""}>${a2}${r ? " récord" : ""}</span><b>${b}</b></div>`).join("") + (nu ? `<p class="nuevo">Encendiste la foguera ${CON.de(yo.k.p.id)}: ${ELENCO.filter((q3) => lee("gana", {})[q3.id]).length} de 8</p>` : "");
    this.abre("res");
  }
  // --- fantasma del mejor tiempo ---
  fantasma() {
    return lee("fan." + this.J.op.vueltas + this.J.op.tiempo, null);
  }
  grabaFantasma(dt) {
    const J2 = this.J, k = J2.yo;
    this.gt = (this.gt || 0) + dt;
    if (J2.graba.length === 0) this.gt = 1;
    if (this.gt >= 0.1 && !k.fin) {
      this.gt = J2.graba.length ? this.gt - 0.1 : 0;
      J2.graba.push(Math.round(k.s * 10), Math.round(k.u * 20), Math.round(k.z * 20), Math.round(k.rum * 200));
    }
  }
  guardaFantasma(m) {
    const J2 = this.J;
    if (m && J2.graba.length < 14e3) pon("fan." + J2.op.vueltas + J2.op.tiempo, { id: J2.op.yo, d: J2.graba });
  }
};

// ../web/js/serpe.js
init_base();
var E = 14;
var NC = 12;
var R4 = Math.random;
var rr4 = (a2, b) => a2 + (b - a2) * R4();
var g2 = () => (R4() + R4() + R4() - 1.5) * 0.8;
var SB = 478;
var Serpe = class {
  constructor(J2) {
    this.J = J2;
    const P = J2.P;
    this.mar = J2.W.J.meta.mar;
    this.M = new Float32Array(24 * 12);
    this.f = { id: "serpe", M: this.M, pos: [0, 0, 0], z0: this.mar, aura: [0.3, 0.55, 0.75, 0.3], golpe: [0, 0, 0], guino: 0, fant: 0, prot: 1, brilla: 0, gig: 1 };
    const q2 = P.desde(SB, P.mr[P.idx(SB)] + 17, {});
    this.b = [q2.x, q2.y, this.mar - 3];
    this.al = [q2.tx, q2.ty, 0];
    this.no = [-q2.nx, -q2.ny, 0];
    this.zc = P.alto(SB, 0);
    this.h = [0, 0, 0].map((v, i) => new Muelle(0.95, 0.62, 0.25, this.b[i]));
    this.mi = [new Muelle(1.5, 0.8, 0), new Muelle(1.5, 0.8, 0), new Muelle(1.5, 0.8, 0)];
    this.bo = new Muelle(3.2, 0.4, 0);
    this.ab = new Muelle(2.2, 0.4, 0);
    this.bal = new Muelle(1.1, 0.35, 0);
    this.S = Array.from({ length: 40 }, () => [0, 0, 0]);
    this.fin();
  }
  fin() {
    this.e = "fuera";
    this.t = 0;
    this.en = 0;
    this.at = null;
    this.enf = 0;
    this.k = 0;
    this.vis = 0;
  }
  // dónde quiere estar la cabeza cuando no ataca
  reposo(o2) {
    const t = this.t0 || 0, k = this.k, b = this.b, a2 = 3.2 * sin(t * 0.55) + 1.1 * sin(t * 1.27), f = mez(1, 21 + 2.6 * sin(t * 0.47), k), z = mez(this.mar - 7, this.zc + 9.6 + 0.8 * sin(t * 0.9), k);
    for (let i = 0; i < 3; i++) o2[i] = b[i] + this.al[i] * (a2 + 6) + this.no[i] * f;
    o2[2] = z;
    return o2;
  }
  paso(dt) {
    const J2 = this.J, P = J2.P, yo = J2.yo, F = J2.F, A = J2.audio, part = J2.part, to = J2.E.lluvia > 0.55, fa = J2.fase, vale = fa === "carrera" || fa === "titulo" || fa === "meta";
    if (dt <= 0) return;
    this.t += dt;
    this.t0 = (this.t0 || 0) + dt;
    const refe = fa === "titulo" ? J2.orden?.[0] || yo : yo;
    if (!vale) {
      if (this.e !== "fuera") this.fin();
      return;
    }
    const sy = refe.s;
    if (this.e === "fuera") {
      if (to && sy > 338 && sy < 425 && this.ult !== refe.vuelta + "·" + J2.nCar) {
        this.ult = refe.vuelta + "·" + J2.nCar;
        this.e = "sale";
        this.t = 0;
        this.h.forEach((m2, i) => m2.fija([this.b[0], this.b[1], this.mar - 7][i]));
        J2.clima.rel = 1.25;
        J2.clima.ti = 0;
        const d2 = norma([this.b[0] - yo.x, this.b[1] - yo.y, 0]);
        J2.clima.rayo = [d2[0] * 0.92, d2[1] * 0.92, 0, 1.25];
        A.trueno(1.2, 0.35);
        if (fa === "carrera" && yo.humano) {
          J2.ui.dice(yo.p.id === "cuelebre" ? "¡Ye el to güelu!" : "¡El Cuélebre vieyu!", "mal", 2600);
          J2.vibra(60);
        }
      }
      return;
    }
    const sube = this.e !== "hunde";
    this.k = amort(this.k, sube ? 1 : 0, sube ? 1.5 : 1.3, dt);
    if (this.e === "sale") {
      if (this.t > 0.75 && !this.ru) {
        this.ru = 1;
        this.ruge(1);
      }
      if (this.t > 2.2) {
        this.e = "mira";
        this.ru = 0;
      }
    }
    if (this.e === "hunde" && this.t > 3) {
      this.fin();
      return;
    }
    if (this.e === "mira") {
      const L = P.L, viene = J2.K.some((k) => !k.fin && (!J2.solo || k === yo) && ((d2) => d2 > -190 && d2 < 45)(mod(k.s - SB + L / 2, L) - L / 2));
      this.solo_ = viene ? 0 : (this.solo_ || 0) + dt;
      if (this.solo_ > 0.8 || !to && !viene) {
        this.e = "hunde";
        this.t = 0;
      }
    }
    this.en -= dt;
    if (this.e === "mira" && !this.at && this.en < 0) {
      let me = null;
      for (const k of J2.K) {
        if (k.fin || J2.solo && k !== yo || k.tromp > 0) continue;
        const s = k.s + k.vel * 0.98;
        if (s > SB - 9 && s < SB + 24 && k.s < SB + 2 && (!me || k === yo)) me = k;
      }
      if (me) {
        const s = me.s + me.vel * 0.98, ti = { suave: 4.2, normal: 2.1, fuerte: 1.1, piloto: 0.5 }[J2.op.nivel] || 2, i = P.idx(s), u = lim(me.u + (me === yo ? rr4(-ti, ti) : rr4(-1.8, 1.8)), -P.wl[i] + 1.4, P.wr[i] - 1.4), q2 = P.desde(s, u, {});
        this.at = { t: 0, s: mod(s, P.L), u, p: [q2.x, q2.y, q2.z], k: me, da: 0 };
      }
    }
    const H2 = this.reposo(this.H ||= [0, 0, 0]);
    let boca = 0.1 + 0.05 * sin(this.t0 * 2), ab = 0.15;
    const at = this.at;
    if (at) {
      at.t += dt;
      const t = at.t, p = at.p;
      if (R4() < dt * 30) part.echa({ t: T_.ANILLO, x: p[0], y: p[1], z: p[2] + 0.06, r: 3 * (1.25 - t * 0.5), dr: -2.2, es: 0.42, c: [1, 0.22, 0.08], a: 0.9 * sat(t * 4), vida: 0.22, zs: p[2] - 1 });
      if (t < 0.62) {
        const f = paso(0, 0.52, t);
        H2[0] += -this.no[0] * 5 * f;
        H2[1] += -this.no[1] * 5 * f;
        H2[2] += 3.6 * f;
        boca = 0.25 + 0.75 * f;
        ab = 1;
      } else if (t < 1.18) {
        const f = paso(0.6, 0.96, t);
        H2[0] = mez(H2[0], p[0], f);
        H2[1] = mez(H2[1], p[1], f);
        H2[2] = mez(H2[2] + 3.6, p[2] + 2.9, f);
        boca = t < 0.94 ? 1 : 0.05;
        ab = 1;
      } else if (t > 1.65) {
        this.at = null;
        this.en = rr4(1.5, 2.3);
      }
      if (!at.da && t > 0.97) {
        at.da = 1;
        this.muerde(at);
      }
    } else if (this.enf > 0) {
      this.enf -= dt;
      boca = 0.9 + 0.1 * sin(this.t0 * 31);
      ab = 1;
    }
    const rig = at && at.t > 0.6 && at.t < 1.2;
    for (let i = 0; i < 3; i++) {
      if (rig) {
        const m2 = this.h[i];
        m2.y = amort(m2.y, H2[i], 15, dt);
        m2.v *= 0.8;
        m2.xp = H2[i];
      } else this.h[i].paso(H2[i], dt);
    }
    const h = this.h.map((m2) => m2.y), ob = at ? at.p : [refe.x, refe.y, refe.z + 1], d = norma(resta(ob, h));
    const m = this.mi.map((w, i) => w.paso(d[i], dt));
    this.jaw = this.bo.paso(boca, dt);
    this.fla = this.ab.paso(ab, dt);
    this.huesos(h, norma([m[0], m[1], lim(m[2], -0.95, 0.35)]));
    this.espuma(dt);
    if (yo.humano && fa === "carrera" && !yo.fin) {
      const x = mod(yo.s - SB + P.L / 2, P.L) - P.L / 2;
      if (this.xa !== void 0 && this.xa < 8 && x >= 8 && x < 30 && yo.tromp <= 0 && !yo.sal) J2.fol.suma("serpe");
      this.xa = x;
    }
  }
  ruge(f) {
    const J2 = this.J, d = hypot(this.b[0] - J2.yo.x, this.b[1] - J2.yo.y), h = this.h;
    this.enf = 1.25 * f;
    J2.audio.rugido(h[0].y, h[1].y, f);
    if (J2.fase === "carrera") {
      J2.cam.golpe(0.42 * f * sat(1.25 - d / 260));
      J2.vibra(80 * f);
    }
    J2.animo = 1;
  }
  muerde(at) {
    const J2 = this.J, p = at.p, part = J2.part, yo = J2.yo, d = hypot(p[0] - yo.x, p[1] - yo.y);
    for (let i = 0; i < 46 * part.cal; i++) {
      const a2 = R4() * TAU, w = rr4(3, 13);
      part.echa({ t: i % 3 ? T_.GOTA : T_.HUMO, x: p[0] + cos(a2), y: p[1] + sin(a2), z: p[2] + 0.2, vx: cos(a2) * w, vy: sin(a2) * w, vz: rr4(2, 9), r: i % 3 ? rr4(0.03, 0.08) : rr4(0.4, 0.8), dr: i % 3 ? 0 : 2.6, es: i % 3 ? 0.012 : 0, c: [0.8, 0.86, 0.9], a: i % 3 ? 0.9 : 0.3, vida: rr4(0.5, 1.2), g: i % 3 ? 17 : 0, f: i % 3 ? 0.5 : 2, zs: p[2] });
    }
    J2.fx.chispas(p[0], p[1], p[2] + 0.3, 40, 12, [1, 0.7, 0.35], 0, 0, p[2]);
    for (let i = 0; i < 3; i++) part.echa({ t: T_.ANILLO, x: p[0], y: p[1], z: p[2] + 0.05, r: 1, dr: 15 - i * 3, es: 0.34, c: [0.9, 0.92, 0.95], a: 0.7, vida: 0.42 + i * 0.07, zs: p[2] - 1 });
    J2.audio.punto("zarpazo", p[0], p[1], 1);
    if (d < 90) {
      J2.cam.golpe(0.75 * sat(1.1 - d / 90));
      if (d < 14) J2.fx.para(0.05);
      J2.vibra(70);
    }
    for (const k of J2.K) {
      if (J2.solo && k !== yo || k.fin) continue;
      const ds = mod(k.s - at.s + J2.P.L / 2, J2.P.L) - J2.P.L / 2, du = k.u - at.u, r = hypot(ds, du);
      if (r < 2.75 && k.z - p[2] < 3) {
        if (k.folixa > 0) {
          this.enf = 1.4;
          if (k === yo) {
            J2.fol.suma("diana", 2.2, "¡Pa que muerdas!");
            this.ruge(0.8);
          }
        } else if (J2.F.tumba(k, 1.1, (k.x - p[0]) / (r + 0.5), (k.y - p[1]) / (r + 0.5)) && k === yo) J2.ui.aviso("¡Mordióte!", "mal");
      } else if (r < 9 && !k.aire) {
        k.vx += (k.x - p[0]) / r * 4 * (1 - r / 10);
        k.vy += (k.y - p[1]) / r * 4 * (1 - r / 10);
        if (k === yo) {
          J2.fol.suma("roza", 1.6, "A un diente");
          J2.fx.lente = max(J2.fx.lente, 0.5);
        }
      }
    }
  }
  // cuello: curva de Hermite de la base a la cabeza, repartida por longitud; cada hueso, un marco
  huesos(h, mira) {
    const b = this.b, M = this.M, S2 = this.S, n = S2.length, up = [0, 0, 1], T0 = [this.no[0] * -13, this.no[1] * -13, 34], hf = norma([mira[0], mira[1], 0]), cu = norma([mira[0] * 0.75, mira[1] * 0.75, mira[2] * 0.4 + 0.32]), T1 = [cu[0] * 26, cu[1] * 26, cu[2] * 26 - 4];
    let L = 0;
    this.lg ||= new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), t2 = t * t, t3 = t2 * t, a2 = 2 * t3 - 3 * t2 + 1, c = t3 - 2 * t2 + t, d = -2 * t3 + 3 * t2, e = t3 - t2, on = sin(this.t0 * 2.1 - t * 5) * 0.55 * t * (1 - t) * 4, q3 = S2[i];
      for (let k = 0; k < 3; k++) q3[k] = b[k] * a2 + T0[k] * c + h[k] * d + T1[k] * e + this.al[k] * on;
      if (i) L += hypot(q3[0] - S2[i - 1][0], q3[1] - S2[i - 1][1], q3[2] - S2[i - 1][2]);
      this.lg[i] = L;
    }
    const pon2 = (j, r, f, u, p, pv2) => {
      for (let k = 0; k < 3; k++) {
        const o2 = j * 12 + k * 4, x = r[k] * E, y = f[k] * E, z = u[k] * E;
        M[o2] = x;
        M[o2 + 1] = y;
        M[o2 + 2] = z;
        M[o2 + 3] = p[k] - x * pv2[0] - y * pv2[1] - z * pv2[2];
      }
    };
    let q2 = 0;
    for (let j = 0; j < NC; j++) {
      const l = L * j / (NC - 1);
      while (q2 < n - 2 && this.lg[q2 + 1] < l) q2++;
      const f = sat((l - this.lg[q2]) / (this.lg[q2 + 1] - this.lg[q2] || 1)), A = S2[q2], B2 = S2[q2 + 1], p = [mez(A[0], B2[0], f), mez(A[1], B2[1], f), mez(A[2], B2[2], f)], u = norma(resta(B2, A));
      let w = hf;
      const t = j / (NC - 1);
      w = norma([mez(this.no[0], hf[0], t * t), mez(this.no[1], hf[1], t * t), 0]);
      let r = cruz(w, u);
      const lr = hypot(...r);
      r = lr > 0.05 ? r.map((v) => v / lr) : this.al;
      const fr = cruz(u, r);
      pon2(j, r, fr, u, p, [0, 0, -0.3 + 1.5 * j / (NC - 1)]);
      if (j === NC - 1) this.pu = p;
    }
    const rx2 = norma(cruz(mira, up)), uh = cruz(rx2, mira), pv = [0, 0, 1.22], P0 = this.pu;
    const ro = 0.1 * sin(this.t0 * 1.1), r2 = rx2.map((v, i) => v * cos(ro) + uh[i] * sin(ro)), u2 = cruz(r2, mira);
    pon2(12, r2, mira, u2, P0, pv);
    const hu = (o2) => [0, 1, 2].map((k) => P0[k] + (r2[k] * (o2[0] - pv[0]) + mira[k] * (o2[1] - pv[1]) + u2[k] * (o2[2] - pv[2])) * E);
    const gj = -(this.jaw * 0.62 - 0.1), cj = cos(gj), sj = sin(gj), pj = [0, 0.06, 1.235];
    pon2(13, r2, mira.map((v, k) => v * cj + u2[k] * sj), u2.map((v, k) => v * cj - mira[k] * sj), hu(pj), pj);
    for (const [j, s] of [[14, -1], [15, 1]]) {
      const an = s * (0.75 - 1 * this.fla + 0.05 * sin(this.t0 * 9)), ca = cos(an), sa = sin(an), pf = [s * 0.155, -0.02, 1.3];
      pon2(j, r2.map((v, k) => v * ca + mira[k] * sa), mira.map((v, k) => v * ca - r2[k] * sa), u2, hu(pf), pf);
    }
    for (let j = 16; j < 24; j++) M.copyWithin(j * 12, 0, 12);
    {
      const c = this.J.cam.ojo, dc = hypot(h[0] - c[0], h[1] - c[1], h[2] - c[2]);
      this.f.fant = 0.62 * (1 - paso(5, 11.5, dc));
    }
    this.f.pos[0] = h[0];
    this.f.pos[1] = h[1];
    this.f.pos[2] = h[2];
    this.f.aura[3] = 0.22 + 0.9 * sat(this.J.E.relamp);
    this.f.brilla = 0.3 + this.jaw * 0.5;
  }
  espuma(dt) {
    const P = this.J.part, b = this.b, c = this.J.cam.ojo, d = hypot(b[0] - c[0], b[1] - c[1]);
    if (d > 230) return;
    const v = abs(this.h[2].v) * 0.06, ag = this.e === "sale" ? 1 : this.e === "hunde" ? 0.8 : 0.22 + v;
    this.ac = (this.ac || 0) + dt * 95 * min(1.3, ag) * P.cal;
    while (this.ac > 1) {
      this.ac--;
      const a2 = R4() * TAU, r = E * 0.23, q2 = R4();
      P.echa({ t: q2 < 0.45 ? T_.HUMO : T_.GOTA, x: b[0] + cos(a2) * r, y: b[1] + sin(a2) * r, z: this.mar + 0.2, vx: cos(a2) * rr4(1, 5) * ag, vy: sin(a2) * rr4(1, 5) * ag, vz: rr4(2, 13) * (0.35 + ag * 0.65), r: q2 < 0.45 ? rr4(0.7, 1.6) : rr4(0.05, 0.13), dr: q2 < 0.45 ? 1.6 : 0, es: q2 < 0.45 ? 0 : 0.012, c: [0.86, 0.91, 0.95], a: q2 < 0.45 ? 0.26 : 0.9, vida: rr4(0.7, 1.6), g: 13, f: 0.4, zs: this.mar });
    }
    if (R4() < dt * 5) P.echa({ t: T_.ANILLO, x: b[0] + g2(), y: b[1] + g2(), z: this.mar + 0.12, r: E * 0.25, dr: rr4(4, 8), es: 0.22, c: [0.85, 0.9, 0.95], a: 0.5, vida: rr4(0.9, 1.5), zs: this.mar - 1 });
  }
};

// ../web/js/juego.js
init_base();
var LS = { lee(k, d) {
  try {
    const v = localStorage.getItem("folixa." + k);
    return v === null ? d : JSON.parse(v);
  } catch (e) {
    return d;
  }
}, pon(k, v) {
  try {
    localStorage.setItem("folixa." + k, JSON.stringify(v));
  } catch (e) {
  }
} };
var VIRA = C.VIRA;
var sqrt2 = Math.sqrt;
var N8 = ELENCO.length;
var R5 = Math.random;
var rr5 = (a2, b) => a2 + (b - a2) * R5();
var Juego = class {
  constructor(cv, o2 = {}) {
    this.cv = cv;
    this.o = o2;
    if (LS.lee("v", 1) < 2) {
      try {
        for (const k of Object.keys(localStorage)) if (/^folixa\.(rec$|fan\.)/.test(k)) localStorage.removeItem(k);
      } catch (e) {
      }
      LS.pon("v", 2);
    }
    this.op = Object.assign({ vueltas: 2, nivel: "suave", tiempo: "sanxuan", calidad: "auto", musica: 0.8, efectos: 1, sacudida: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1, ayuda: 1, vibra: 1, completa: navigator.maxTouchPoints > 0 ? 1 : 0, zurdo: 0, sens: 1, yo: "trasgu", modo: "carrera" }, LS.lee("op", {}));
    this.fase = "carga";
    this.modo = "carrera";
    this.tempo = 1;
    this.tp = 1;
    this.ac = 0;
    this.animo = 0.2;
    this.marD = 12;
    this.genD = 40;
    this.fueD = 99;
    this.vin = 0;
    this.pausado = false;
    this.t = 0;
    this.tf = 0;
    this.cu = 0;
    this.exS = 1;
    this.lad = 0;
    this.llegados = 0;
    this.peligros = [];
    this.audio = new Audio_();
    this.audio.J = this;
    this.audio.volumenes = 1;
    this.clima = new Clima();
    this.E = this.clima.E;
    this.med = { n: 0, s: 0, ok: 0, tope: 0, prev: 0 };
  }
  guarda() {
    LS.pon("op", this.opAnt ? { ...this.op, ...this.opAnt } : this.op);
  }
  // ---- retos: llegan en la dirección, detrás de la almohadilla ----
  leeReto() {
    const m = /[#&]r=([^&]*)/.exec(location.hash);
    if (!m) return;
    const r = descose(this.P, m[1]);
    this.reto = r;
    this.retoMal = !r;
  }
  aceptaReto() {
    const r = this.reto, o2 = this.op;
    if (!r) return this.alElegir();
    this.opAnt = { vueltas: o2.vueltas, tiempo: o2.tiempo, modo: o2.modo, nivel: o2.nivel };
    Object.assign(o2, { vueltas: r.vueltas, tiempo: r.cielo, modo: r.modo, nivel: r.nivel });
    this.retado = 1;
    this.alElegir();
  }
  dejaReto(olvida) {
    if (this.opAnt) {
      Object.assign(this.op, this.opAnt);
      this.opAnt = null;
    }
    this.retado = 0;
    if (olvida) {
      this.reto = null;
      this.retoMal = 0;
      try {
        history.replaceState(null, "", location.pathname + location.search);
      } catch (e) {
      }
    }
  }
  vibra(ms) {
    if (this.op.vibra && this.fase !== "titulo") try {
      navigator.vibrate?.(ms);
    } catch (e) {
    }
  }
  jugando() {
    return !this.pausado && (this.fase === "carrera" || this.fase === "salida");
  }
  // pantalla completa donde se puede (Android y ordenador); en el iPhone, añadiéndolo a la pantalla de inicio
  completa() {
    const e = document.documentElement;
    if (this.op.completa && e.requestFullscreen && !document.fullscreenElement && window.top === window) e.requestFullscreen({ navigationUI: "hide" }).catch(() => {
    });
  }
  // ---- arranque ----
  calidadInicial() {
    const q2 = this.op.calidad;
    if (q2 !== "auto") return +q2;
    const nu = navigator.hardwareConcurrency || 4, me = navigator.deviceMemory || 4, ios = /iP(hone|ad)|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
    let r = "";
    try {
      const e = gl.getExtension("WEBGL_debug_renderer_info");
      r = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : "";
    } catch (e) {
    }
    if (/SwiftShader|llvmpipe|Mali-[4T]|Adreno \(TM\) [345]\d\d/i.test(r)) return 0;
    if (ios) return 2;
    if (/Adreno \(TM\) (7[3-9]|8)\d|Mali-G7[1-9]\d|Mali-G[7-9]\d\d|Immortalis|Apple|NVIDIA|Radeon/i.test(r)) return 2;
    return nu >= 8 && me >= 6 ? 2 : nu >= 6 ? 1 : 0;
  }
  async arranca() {
    const gl2 = crea(this.cv), ui = this.ui = new Interfaz(this);
    this.menu = new Menu(this);
    this.mandos = Object.assign(new Mandos(this, document.getElementById("toque")), {});
    if (!gl2) {
      this.menu.falla("Este navegador no tiene WebGL 2, que es lo que dibuja el juego. Prueba con Chrome o Safari al día.");
      return;
    }
    this.cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this.muerto = 1;
      this.menu.falla("El móvil soltó la gráfica (suele pasar al cambiar de app). Toca para volver a cargar.", 1);
    });
    const G = this.G = new Pintor(this.cv);
    G.q = this.o.q ?? this.calidadInicial();
    G.prepara();
    const fig = this.fig = new Figuras();
    fig.prepara(G);
    const q2 = G.q, part = this.part = new Particulas([500, 1e3, 1700, 2200][q2]);
    part.prepara();
    const llu = this.llu = new Lluvia([500, 1e3, 1600, 2200][q2]);
    llu.prepara();
    const men = this.men = new Menudo();
    men.prepara();
    const fx = this.fx = new Efectos(this);
    fx.prepara();
    this.tam();
    const pr = {};
    const av = (k, f) => {
      pr[k] = f;
      const t = (pr.datos || 0) * 0.4 + (pr.gente || 0) * 0.28 + (pr.materiales || 0) * 0.1 + (pr.ciudad || 0) * 0.16;
      this.menu.progreso(t, k);
    };
    let ng = 0;
    const gente = Promise.all(ELENCO.map((p) => fig.carga(p.id, 512).then(() => av("gente", ++ng / N8))));
    const W = this.W = await cargaMundo(G, av, q2 === 0);
    const P = this.P = W.P;
    this.F = new Fisica(P);
    this.cam = new Camara(P);
    G.mundo(W.M, W.J, P);
    G.T.hue = fx.L.tex;
    const Z = W.Z, suelo = this.suelo = (x, y) => {
      const a2 = lim((x - Z.x0) / Z.res, 0, Z.nx - 1.001), b = lim((y - Z.y0) / Z.res, 0, Z.ny - 1.001), i = floor(a2), j = floor(b), f = a2 - i, g3 = b - j, o2 = j * Z.nx + i, z = Z.z;
      return mez(mez(z[o2], z[o2 + 1], f), mez(z[o2 + Z.nx], z[o2 + Z.nx + 1], f), g3);
    };
    const gav = this.gav = new Gaviotas(P, suelo), pub = this.pub = new Publico(P, suelo), m = this.mm = mallas(Mini);
    men.L = [[m.guevo, "", 0.15], [m.moneda, "", 0.85], [m.oriciu, "", 0.05], [m.bolu, "", 0], [m.faba, "", 0], [m.panel, "", 0], [gav.malla(), "ave", 0], [pub.malla(), "gente", 0]];
    pub.lim = [45, 70, 95, 110][q2];
    part.cal = [0.35, 0.65, 1, 1][q2];
    llu.cal = 1;
    G.capas = [fig, men, llu, part];
    this.K = ELENCO.map((p, i) => new Kart(p, i));
    this.an = ELENCO.map((p, i) => new Anima(p, i));
    {
      const vz = this.audio.voz.bind(this.audio);
      this.audio.voz = (k, f) => {
        if (this.an[k.i]) this.an[k.i].haba = 0.55;
        return vz(k, f);
      };
    }
    this.vis = this.K.map((k) => Object.assign(Object.create(k), { sus: [0, 0, 0, 0], mira: 0, susto: 0, reb: 0, salto: 0, squ: 0, rolX: 0, pitX: 0, volX: 0, volY: 0, giroX: 0, turbo: false, gana: 0, patina: 0, para: 0, i: k.i }));
    fig.lista = this.K.map((k) => ({ id: k.p.id, M: this.an[k.i].M, pos: [0, 0, 0], z0: 0, aura: [0, 0, 0, 0], golpe: [0, 0, 0], guino: 0, fant: 0, prot: 0, brilla: 0 }));
    this.todas = fig.lista.slice();
    this.serpe = new Serpe(this);
    this.nCar = 0;
    this.ob = new Objetos(P, this.F, R5);
    this.fol = new Folixa((t, d) => this.avisoFolixa(t, d));
    this.yo = this.K[ELENCO.findIndex((p) => p.id === this.op.yo)] || this.K[0];
    await gente;
    this.audio.volumen(this.op.musica, this.op.efectos);
    this.audio.calla(this.op.mudo);
    ui.mapaBase();
    addEventListener("resize", () => {
      this.tamT = 2;
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (this.fase === "carrera" || this.fase === "salida") this.pausa(true);
        this.audio.c?.suspend?.();
      } else this.audio.c?.resume?.();
      this.ant = 0;
    });
    {
      const t0 = performance.now(), T2 = Prog.todos;
      let n;
      while ((n = T2.filter((q3) => !q3.listo()).length) && performance.now() - t0 < 25e3) {
        this.menu.progreso(1 - 0.06 * n / T2.length, "luces");
        await new Promise((r) => setTimeout(r, 40));
      }
    }
    this.leeReto();
    addEventListener("hashchange", () => {
      if (this.jugando() || this.fase === "intro" || this.fase === "meta") return;
      if (this.retado) this.dejaReto();
      this.leeReto();
      if (this.reto || this.retoMal) this.alTitulo();
    });
    this.alTitulo();
    this.guionF = "tormenta";
    for (const pg of Prog.todos) {
      pg.acaba();
    }
    this.part.echa({ t: 0, x: 0, y: 0, z: -90, r: 0.1, c: [0, 0, 0], vida: 0.05 });
    this.tic(1 / 60);
    this.guionF = null;
    this.tic(1 / 60);
    this.menu.progreso(1, "listo");
    this.listo = 1;
    this.pSerpe = this.fig.carga("serpe", q2 > 0 ? 1024 : 512);
    if (!this.o.para) {
      const f = (t) => {
        requestAnimationFrame(f);
        if (this.muerto) return;
        const d = this.ant ? (t - this.ant) / 1e3 : 1 / 60;
        this.ant = t;
        if (d <= 0) return;
        this.mideFps(d);
        this.tic(min(d, 0.1));
      };
      requestAnimationFrame(f);
    }
    return this;
  }
  tam() {
    const G = this.G, r = this.cv.getBoundingClientRect(), d = min(devicePixelRatio || 1, NIVELES[G.q].dpr) * (this.o.dpr || 1), w = max(16, Math.round(r.width * d)), h = max(16, Math.round(r.height * d));
    if (this.cv.width !== w || this.cv.height !== h) {
      this.cv.width = w;
      this.cv.height = h;
      G.hayAnt = 0;
    }
    G.mide(w, h);
    this.vert = r.height > r.width;
    document.body.classList.toggle("vert", this.vert);
  }
  calidad(q2) {
    const G = this.G;
    G.q = q2;
    this.part.cal = [0.35, 0.65, 1, 1][q2];
    this.pub.lim = [45, 70, 95, 110][q2];
    G.escala = 1;
    this.tam();
  }
  // resolución dinámica: si el móvil no llega, baja píxeles antes que fotogramas; si sobra, los recupera
  mideFps(d) {
    const m = this.med, G = this.G;
    if (d > 0.25) return;
    m.n++;
    m.s += d;
    this.fps = amort(this.fps || 60, 1 / d, 2, d);
    if (m.n < 45) return;
    const ms = m.s / m.n * 1e3;
    m.n = m.s = 0;
    if (this.op.calidad !== "auto" || this.pausado) return;
    if (++m.ok < 3) return;
    const ob = m.ob ||= 16.7;
    if (ms > ob * 1.17 && ms < 160) {
      m.inu = m.baja && m.prev / ms < 1.05 ? (m.inu || 0) + 1 : 0;
      if (m.inu >= 2 && abs(ms - 33.3) < 2.4 && ob < 20) {
        m.ob = 33.3;
        m.inu = m.baja = 0;
        G.escala = 1;
        this.tam();
        return;
      }
      m.prev = ms;
      m.baja = 1;
      m.bien = 0;
      m.ok = 1;
      if (G.escala > 0.56) {
        G.escala = max(0.55, G.escala - (ms > ob * 1.6 ? 0.18 : 0.09));
        this.tam();
      } else if (G.q > 0) {
        G.escala = 0.8;
        this.calidadQ(G.q - 1);
      }
    } else if (ms < ob * 1.05) {
      m.baja = 0;
      if (m.ob > 20 && ms < 20) m.ob = 16.7;
      m.bien = (m.bien || 0) + 1;
      if (m.bien > (m.sube || 6) && G.escala < 1) {
        G.escala = min(1, G.escala + 0.06);
        m.bien = 0;
        m.sube = min(40, (m.sube || 6) * 1.6);
        this.tam();
      }
    } else m.baja = 0;
  }
  calidadQ(q2) {
    const e = this.G.escala;
    this.calidad(q2);
    this.G.escala = e;
    this.tam();
  }
  // ---- fases ----
  parrilla(yo, puesto = 5) {
    const o2 = this.K.filter((k) => k !== yo);
    for (let i = o2.length - 1; i > 0; i--) {
      const j = floor(R5() * (i + 1));
      [o2[i], o2[j]] = [o2[j], o2[i]];
    }
    if (yo) o2.splice(puesto, 0, yo);
    o2.forEach((k, i) => {
      k.reinicia();
      k.humano = k === yo && this.fase !== "titulo";
      k.obj = null;
      k.usos = 0;
      k.rul = 0;
      k.robado = null;
      k.turC = null;
      k.golpeT = 0;
      k.ha = null;
      k.lugar = 0;
      k.pad = null;
      k.pon(this.P, META - 6.6 - i * 3.6, i % 2 ? 2.6 : -2.6);
      k.puesto = i + 1;
      const a2 = this.an[k.i];
      a2.gesto = null;
      a2.trapo = null;
      for (const c of a2.cad) c.q = null;
    });
    this.pilotos = this.K.map((k) => new Piloto(k, this.fase === "titulo" ? "normal" : this.op.nivel, azar(floor(R5() * 1e9))));
    this.ob.limpia();
    this.fol.reinicia();
    this.part.n = 0;
    this.llegados = 0;
    this.nCar++;
    this.serpe.fin();
    this.serpe.ult = "";
    this.fx.ola = null;
    this.F.ev.length = 0;
    this.ac = 0;
    this.F.t = 0;
    this.fx.limpia();
  }
  alTitulo() {
    if (this.retado) this.dejaReto();
    this.fase = "titulo";
    this.modo = "carrera";
    this.yo = this.K[floor(R5() * N8)];
    this.parrilla(this.yo, 3);
    this.fig.lista = this.todas;
    this.tf = 0;
    this.tempo = 1;
    this.cam.reinicia();
    this.tv = null;
    this.vueltasT = 3;
    this.menu.abre("titulo");
    this.ui.pon("hud", ".ver", 0);
    this.pausado = false;
    this.animo = 0.3;
  }
  alElegir() {
    this.fase = "elige";
    this.tf = 0;
    this.fig.lista = this.todas;
    const k = this.yo = this.K[ELENCO.findIndex((p) => p.id === this.op.yo)];
    for (const q2 of this.K) {
      q2.reinicia();
      q2.humano = 0;
      q2.pon(this.P, 20, 0);
      q2.obj = null;
    }
    this.part.n = 0;
    this.ob.limpia();
    this.menu.abre("elige");
    this.ui.pon("hud", ".ver", 0);
    this.elegir(this.op.yo, 0);
    this.caIn = 1;
  }
  elegir(id, d = 1) {
    const v = this.yo;
    this.op.yo = id;
    this.yo = this.K[ELENCO.findIndex((p) => p.id === id)];
    const k = this.yo, a2 = this.an[k.i];
    k.pon(this.P, 20, 0);
    k.rum = ACIMUT - 0.62;
    k.guarda();
    this.fig.lista = [this.todas[k.i]];
    for (const c of a2.cad) c.q = null;
    this.elT = 0;
    this.elD = d;
    a2.gesto = null;
    a2.haz("saludo", 1.7, R5());
    this.fig.carga(id, this.G.q > 0 ? 1024 : 512);
    if (v && v !== k) this.fig.suelta(v.p.id, 512);
  }
  async alCorrer() {
    this.guarda();
    this.modo = this.op.modo;
    this.audio.arranca();
    this.completa();
    this.fase = "intro";
    this.tf = 0;
    this.yo = this.K[ELENCO.findIndex((p) => p.id === this.op.yo)];
    this.parrilla(this.yo, this.modo === "crono" ? 0 : 5);
    this.fig.lista = this.modo === "crono" ? this.todas.filter((f) => f.id === this.op.yo) : this.todas;
    this.solo = this.modo === "crono";
    this.graba = [];
    this.fg = null;
    this.gui = LS.lee("carreras", 0) < 3 ? { ok: 0, n: 0, c: null, s: 0 } : null;
    if (this.solo || this.retado) {
      const fa = this.retado ? this.reto : this.menu.fantasma();
      if (fa && fa.d && fa.d.length > 40) {
        const p = ELENCO.find((q2) => q2.id === fa.id) || ELENCO[0], an = new Anima(p, 9), kk = new Kart(p, 9), v = Object.assign(Object.create(kk), { sus: [0, 0, 0, 0], mira: 0, susto: 0, reb: 0, salto: 0, squ: 0, rolX: 0, pitX: 0, volX: 0, volY: 0, giroX: 0, turbo: false, gana: 0, patina: 0, para: 0 });
        this.fg = { d: fa.d, n: this.retado ? fa.nombre : "", an, v, i: 0, av: 0, f: { id: p.id, M: an.M, pos: [0, 0, 0], z0: 0, aura: [0.35, 0.75, 1, 0.5], golpe: [0, 0, 0], cara: an.cara, fant: 0.6, prot: 0, brilla: 0 } };
        this.fig.carga(p.id, 512);
        this.fig.lista = [...this.fig.lista, this.fg.f];
      }
    }
    this.clima.guion = this.op.tiempo;
    this.clima.rel = 0;
    this.tempo = 1;
    this.tp = 1;
    this.pausado = false;
    this.menu.abre(null);
    this.ui.pon("hud", ".ver", 0);
    this.ui.objeto(null);
    this.ui.ventaja(null);
    this.ui.v = { ...this.ui.v, posnt: null };
    this.ui.pa = 0;
    this.rev = 0;
    this.cuN = -1;
    this.adel = 0;
    this.antPu = this.yo.puesto;
    this.cam.reinicia();
    this.G.hayAnt = 0;
    this.fx.lente = 0;
    this.fx.pausa = 0;
    this.record = 0;
    this.estad = { adel: 0 };
    this.fig.carga(this.op.yo, this.G.q > 0 ? 1024 : 512);
    this.an.forEach((a2) => {
      a2.gesto = null;
    });
    this.ui.mapaBase();
    this.menu.presenta();
    if (this.o.rapido) this.tf = 99;
  }
  alSalir() {
    this.fase = "salida";
    this.tf = 0;
    this.cuN = -1;
    this.rev = 0;
    this.cam.reinicia();
    this.G.hayAnt = 0;
    this.ui.pon("hud", ".ver", 1);
    this.menu.presenta(0);
    const p = LS.lee("carreras", 0);
    if (p < 3) this.ui.pie("Mantén pulsado a la derecha y que el ¡Ya! te pille en verde", 3400);
  }
  meta() {
    const k = this.yo;
    this.ui.letrero(0);
    this.ui.llama(0);
    this.fase = "meta";
    this.tf = 0;
    this.tempo = 0.32;
    this.fol.cobra();
    this.mandos.suelta();
    this.ui.pon("hud", ".ver", 0);
    const g3 = k.lugar <= 3;
    this.menu.llegada(this.solo ? 0 : k.lugar);
    this.an[k.i].haz("fin", 99, R5());
    this.cam.golpe(0.25);
    this.audio.ui(g3 ? "cobra" : "pasa");
    this.vibra(60);
    for (let i = 0; i < 90 * this.part.cal; i++) this.fx.confeti(k.x + rr5(-6, 6) + k.vx * 0.4, k.y + rr5(-6, 6) + k.vy * 0.4, k.z + rr5(1, 5), k.vx * 0.5, k.vy * 0.5, 1, k.z, 1.3);
    this.audio.voz(k, 1.2);
    this.orb = k.rum + PI + 0.6;
    LS.pon("carreras", LS.lee("carreras", 0) + 1);
  }
  alternaPausa() {
    if (this.fase === "carrera" || this.fase === "salida") this.pausa(!this.pausado);
  }
  pausa(v) {
    if (this.pausado === v) return;
    this.pausado = v;
    this.ui.letrero(0);
    this.mandos.suelta();
    this.menu.abre(v ? "pausa" : null);
    this.ui.pon("hud", ".ver", !v);
    if (v) this.audio.ui("toca");
    this.G.hayAnt = 0;
  }
  vueltaDe(k, e) {
    if (e.n < 1) return;
    const n = this.fase === "titulo" ? 99 : this.op.vueltas;
    if (k === this.yo && k.humano && e.n < n) {
      this.ui.vuelta(e.tv);
      this.audio.uno("objeto", k, 1);
      this.animo = 1;
    }
    if (e.n >= n && !k.fin) {
      k.fin = 1;
      k.tFin = k.tCarrera;
      k.lugar = ++this.llegados;
      if (k === this.yo && k.humano) this.meta();
      else this.an[k.i].haz("fin", 6, R5());
    }
  }
  avisoFolixa(t, d) {
    const ui = this.ui;
    if (t === "accion") {
      ui.accion(d);
      if (this.gui && /^nivel/.test(d.a)) this.gui.ok++;
      this.animo = min(1, this.animo + 0.1 + d.m * 0.03);
    } else if (t === "cobra") {
      ui.cobra(d);
      this.animo = min(1, this.animo + 0.2);
    } else if (t === "pierde") {
      ui.pierde(d);
    }
  }
  alFolixa() {
    const k = this.yo, f = this.fol;
    f.jarra = 1;
    k.folixa = 6.5;
    k.tromp = 0;
    k.gx = 0;
    k.turbo(1.2, 9);
    this.F.suceso("turbo", k, { por: "suelo", f: 1 });
    this.audio.uno("gaitazu", k, 0.8);
    this.ui.destello("255,120,210", 0.5, 500);
    this.cam.golpe(0.4);
    this.cam.empuja(1);
    this.fx.para(0.09);
    this.fx.confeti(k.x, k.y, k.z + 1, k.vx, k.vy, floor(60 * this.part.cal), k.z, 1.6);
    this.an[k.i].haz("alegria", 1.4, R5());
    this.vibra(80);
    this.animo = 1;
  }
  // ---- un paso fijo de física ----
  fijo() {
    const { P, F, K, ob, yo, mandos: M } = this, par = this.fase === "salida" || this.fase === "intro" || this.fase === "elige";
    F.lluvia = this.E.lluvia;
    F.t += DT;
    const vivos = this.solo ? [yo] : K;
    this.peligros.length = 0;
    for (const e of ob.L) if (e.o === "oriciu") this.peligros.push(e);
    if (this.serpe.at) this.peligros.push(this.serpe.at);
    for (const k of vivos) {
      let e;
      const auto = !k.humano || k.fin;
      if (auto) {
        e = this.pilotos[k.i].paso(P, vivos, DT, this.fase === "titulo" ? null : yo, this.peligros);
        if (k.fin) {
          k.factor *= 0.72;
          e.bot = 0;
        }
      } else {
        e = this.em ||= { dir: 0, bot: 0, freno: 0, arr: 0 };
        e.dir = M.dir;
        e.bot = M.bot;
        e.freno = M.freno;
        e.arr = M.arr;
        if (!par) this.auxilio(e, k);
      }
      F.kart(k, e, DT, par ? 1 : 0);
      if (!par) F.rebufo(k, vivos, DT);
      if (!par && !k.fin && !this.solo) {
        let u = 0, at;
        if (auto) {
          u = ob.K ? ob.piensa(k, DT) : 0;
        } else if (M.usa) {
          u = 1;
          at = M.atras;
          M.usa = 0;
          if (!k.obj && !(k.rul > 0)) M.atras = void 0;
        }
        ob.kart(k, DT, N8, u, at);
      } else if (!par && this.solo) ob.kart(k, DT, N8, 0);
    }
    if (!par) {
      F.choques(vivos);
      ob.paso(DT, vivos);
    }
  }
  // ayuda al volante: endereza con el dedo quieto y levanta el pie antes de una curva que sin derrapar no cabe. En «total» lleva además parte de la curva. Derrapando no se mete
  auxilio(e, k) {
    const a2 = this.op.ayuda;
    e.tope = 0;
    if (!a2 || k.aire || k.tromp > 0) return;
    const P = this.P, L = 8 + k.vel * 0.36, i = P.idx(k.s + L);
    let u = lim(k.u, -P.wl[i] + 2, P.wr[i] - 2);
    if (a2 > 1) u = mez(u, P.lee("ln", k.s + L), 0.7);
    const q2 = P.desde(k.s + L, u, this.qa ||= {}), an = giro(atan2(q2.y - k.y, q2.x - k.x) - k.rum);
    if (k.der || e.bot) return;
    if (a2 > 1) e.dir = lim(e.dir * 0.8 + lim(-an * 2.3, -0.9, 0.9) * (1 - 0.45 * abs(e.dir)), -1, 1);
    else e.dir = lim(e.dir + lim(-an * 1.5, -0.4, 0.4) * (1 - sat(abs(e.dir) * 2.4)), -1, 1);
    const v = k.vel, q22 = P.ubica(k.x + k.vx * 0.6, k.y + k.vy * 0.6, P.idx(k.s + v * 0.5), this.qb ||= {}), vu = k.vx * q22.nx + k.vy * q22.ny, mg = 2.6, fu = vu > 0 ? max(0, q22.u - (P.mr[q22.i] - mg)) * sat(vu / 2) : -max(0, -q22.u - (P.ml[q22.i] - mg)) * sat(-vu / 2);
    if (fu) e.dir = lim(e.dir - fu * 0.45, -1, 1);
    const g3 = VIRA * k.p.giro * (1 - 0.3 * k.charco), bu = abs(k.u - P.lee("ln", k.s)) < 1.6 && a2 < 2;
    let tope = 99;
    for (let d = 0; d < v * 0.95; d += 5) {
      const R6 = 1 / max(abs(P.lee("k", k.s + d)), 1e-4), vc = sqrt2(g3 * (bu ? max(R6 + 2, 0.94 / max(abs(P.lee("kl", k.s + d)), 1e-4)) : R6)) * 0.9;
      tope = min(tope, sqrt2(vc * vc + 34 * max(d - 4, 0)));
    }
    if (tope < v) e.tope = tope;
  }
  puestos() {
    const v = this.K;
    const L = v.slice().sort((a2, b) => (b.fin ? 1e6 - b.lugar : b.av) - (a2.fin ? 1e6 - a2.lugar : a2.av));
    L.forEach((k, i) => {
      k.puesto = i + 1;
    });
    return L;
  }
  // ---- riesgo y premio: lo que pasa cerca del jugador ----
  riesgos(dt) {
    const k = this.yo, P = this.P, f = this.fol;
    if (this.fase !== "carrera" || k.tromp > 0) return;
    if (k.puesto < this.antPu) {
      const v = this.K.find((q2) => q2 !== k && q2.puesto === k.puesto + 1);
      if (this.tCar > 2.5 && this.t - (this.tAd || -9) > 0.9) {
        this.tAd = this.t;
        this.estad.adel++;
        f.suma("adelanta", 1, v ? "Adelantas " + CON.a(v.p.id) : "");
        if (v && R5() < 0.45) this.audio.voz(v, 0.7);
      }
    }
    this.antPu = k.puesto;
    if (k.vel > 25) for (const q2 of this.K) {
      if (q2 === k || this.solo) continue;
      const dx = q2.x - k.x, dy = q2.y - k.y;
      if (abs(dx) + abs(dy) > 9) {
        q2.roz = 0;
        continue;
      }
      const c = cos(k.rum), s = sin(k.rum), ad = dx * c + dy * s, la = dx * s - dy * c, sg = sign(ad);
      if (q2.lAd && sg !== q2.lAd && abs(la) < 2.75 && this.t - (q2.tCh || -9) > 0.5 && abs(k.vel - q2.vel) > 2.2 && !k.aire) {
        f.suma("roza", 0.7 + sat((2.75 - abs(la)) / 0.8) * 0.8);
        this.audio.uno("vuela", k, 0.8);
      }
      q2.lAd = sg;
    }
    const i = k.idx, hu = min(P.mr[i] - 0.74 - k.u, k.u + P.ml[i] - 0.74);
    if (hu < 0.5 && hu > 0.02 && k.vel > 29 && !k.aire && k.tMuro > 0.8) {
      this.tFi = (this.tFi || 0) + dt;
      if (this.tFi > 0.55) {
        this.tFi = -1.6;
        f.suma("muro", 1);
      }
    } else this.tFi = min(this.tFi || 0, 0) + (this.tFi < 0 ? dt : 0);
  }
  // estado visible de cada kart: interpola la física y añade lo que solo es dibujo
  asoma(k, a2, dt) {
    const v = this.vis[k.i], p = k.ant, P = this.P;
    v.x = mez(p.x, k.x, a2);
    v.y = mez(p.y, k.y, a2);
    v.z = mez(p.z, k.z, a2);
    v.rum = p.rum + giro(k.rum - p.rum) * a2;
    v.turbo = k.tur > 0;
    v.giroX = k.tromp > 0 ? mez(p.gx, k.gx, a2) : 0;
    let vx = 0, vy = 0;
    if (k.truco) {
      const f = paso(0, 1, sat(k.trucoT / 0.62));
      if (k.trucoN === "mortal") vx = -TAU * f;
      else if (k.trucoN === "barrena") vy = TAU * f;
      else if (k.trucoN === "tirabuzon") vy = -TAU * f;
      else if (k.trucoN === "peonza") v.giroX += TAU * f;
    }
    v.volX = vx;
    v.volY = vy;
    v.rolX = k.der ? k.der * -0.05 : 0;
    v.pitX = k.aire && !k.hop ? lim(k.vz * 0.022, -0.22, 0.24) : 0;
    v.para = k.vel < 0.5;
    v.patina = (this.fase === "salida" && k === this.yo ? this.rev > 0.1 : k.vel < 9 && k.acF > 14) ? 1 : 0;
    if (v.patina && k.vel < 0.5) v.vf = 30 * (k === this.yo ? this.rev : 0.5);
    else v.vf = k.vf;
    v.gana = k.fin && k.lugar <= 3 ? 1 : 0;
    v.mira = amort(v.mira, k.mira || 0, 6, dt);
    k.mira = amort(k.mira || 0, 0, 1.6, dt);
    v.susto = amort(v.susto, k.tromp > 0 ? 0.3 : k.aire && !k.hop && k.vz < -8 ? -0.25 : 0, 7, dt);
    const c = this.G.cam, d = hypot(v.x - c[0], v.y - c[1]);
    if (d < 40 && !k.aire) {
      const s0 = k.s, u0 = k.u, z0 = k.z, pf = P.pend[k.idx], pl = P.per[k.idx];
      for (let q2 = 0; q2 < 4; q2++) {
        const lx = q2 & 1 ? 0.68 : -0.68, ly = q2 < 2 ? 0.72 : -0.62;
        v.sus[q2] = lim(P.alto(s0 + ly, u0 + lx) - (z0 + pf * ly + pl * lx), -0.09, 0.1) + k.vib * 0.03 * ruido1(s0 * 1.9 + ly * 3, q2 * 7 + 3) * sat(k.vel / 12);
      }
    }
    return v;
  }
  // ---- piezas: güevos, monedas, objetos sueltos ----
  piezas(dt) {
    const M = this.mm, P = this.P, c = this.G.cam, t = this.t, cer = (x, y, d) => hypot(x - c[0], y - c[1]) < d;
    for (const k in M) M[k].c = 0;
    if (this.fase === "elige") return;
    if (!this.solo) for (const b of P.cajas) {
      const o2 = b.o ||= P.desde(b.s, b.u, {});
      b.e = amort(b.e ?? 1, b.t > 0 ? 0 : 1, b.t > 0 ? 40 : 7, dt);
      if (b.e > 0.02 && cer(o2.x, o2.y, 150)) {
        const f = b.fase * TAU, e = b.e * (1 + 0.14 * sin(min(1, b.e) * PI));
        mete(M.guevo, o2.x, o2.y, o2.z + 1.02 + 0.11 * sin(t * 2.3 + f), 0.95 * e, qmul(quat(0, 0, 1, t * 1.5 + f), quat(1, 0, 0, 0.24)), 1, 1, 1, o2.z);
      }
    }
    for (const b of P.paneles) if (cer(b.x, b.y, 170)) {
      const f = mod(t * 1.7 - b.n * 0.22, 1), l = 0.55 + 1.5 * paso(0, 0.12, f) * paso(0.75, 0.2, f);
      mete(M.panel, b.x, b.y, b.z, 1, b.d > 0 ? quat(0, 0, 1, b.h - PI / 2) : qmul(quat(0, 0, 1, b.h - PI / 2), quat(0, 1, 0, PI)), l, l, l, b.z - 1.9);
    }
    for (const b of P.monedas) {
      if (b.t > 0) continue;
      const o2 = b.o ||= P.desde(b.s, b.u, {});
      if (cer(o2.x, o2.y, 110)) mete(M.moneda, o2.x, o2.y, o2.z + b.alto + 0.62 + 0.05 * sin(t * 3 + b.n), 1.25, quat(0, 0, 1, t * 3.4 + b.n * 0.5), 1, 1, 1, o2.z);
    }
    for (const e of this.ob.L) {
      if (!cer(e.x, e.y, 140)) continue;
      if (e.o === "oriciu") mete(M.oriciu, e.x, e.y, e.z + 0.1, 1.15 + 0.06 * sin(t * 5 + e.id), quat(0, 0, 1, e.id + t * 0.4), 1, 1, 1, e.z - 0.3);
      else if (e.o === "bolu") {
        const a2 = atan2(e.vy, e.vx);
        mete(M.bolu, e.x, e.y, e.z, 1.05, quat(-sin(a2), cos(a2), 0, e.rot * 2), 1, 1, 1, e.z - 0.5);
        this.estela(e, dt, [0.9, 0.85, 0.8]);
      } else if (e.o === "fabes") {
        mete(M.faba, e.x, e.y, e.z + 0.1, 0.75, qmul(quat(0, 0, 1, e.rot), quat(0, 1, 0, 1.2)), 1, 1, 1, e.z - 0.4);
        this.estela(e, dt, [1, 0.95, 0.8]);
      } else if (e.o === "gaviota") mete(this.gav.m, e.x, e.y, e.z, 2.6, qmul(quat(0, 0, 1, (e.rum || 0) - PI / 2), quat(1, 0, 0, e.pica ? -0.5 : 0)), t * 22, e.pica ? 0.45 : 1, 0, e.z - 3);
    }
    for (const k of this.K) if (k.obj === "fabes" && !k.fin && cer(k.x, k.y, 70)) {
      const v = this.vis[k.i];
      for (let i = 0; i < k.usos; i++) {
        const a2 = t * 4.2 + i * TAU / 3;
        mete(M.faba, v.x + cos(a2) * 1.35, v.y + sin(a2) * 1.35, v.z + 0.62 + 0.1 * sin(t * 6 + i), 0.62, qmul(quat(0, 0, 1, a2), quat(0, 1, 0, 0.8)), 1, 1, 1, v.z);
      }
    } else if (k.obj === "oriciu" && k.humano) {
      const v = this.vis[k.i];
      mete(M.oriciu, v.x - cos(v.rum) * 1.55, v.y - sin(v.rum) * 1.55, v.z + 0.4, 0.95, quat(0, 0, 1, t), 1, 1, 1, v.z);
    }
  }
  estela(e, dt, c) {
    if (R5() < dt * 40) this.part.echa({ t: T_.HUMO, x: e.x, y: e.y, z: e.z - 0.2, r: 0.18, dr: 0.8, c, a: 0.25, vida: 0.4, f: 2, zs: e.z - 0.5 });
  }
  // ---- cámaras de televisión, para el título y la meta ----
  tele(k, dt) {
    const P = this.P, L = P.L;
    let c = this.tv;
    if (c) {
      c.t += dt;
      c.ds = mod(k.s - c.s + L / 2, L) - L / 2;
    }
    if (!c || c.t > c.d || c.m === "orilla" && c.ds > 24) {
      const ms = ["orilla", "grua", "morro", "lado", "orilla", "grua"];
      this.nTv = (this.nTv || 0) + 1;
      const m = ms[this.nTv % ms.length];
      const s = k.s + 34 + k.vel * 0.9, i = P.idx(s), sg = R5() < 0.5 ? -1 : 1, u = sg > 0 ? P.mr[i] - 0.7 : -P.ml[i] + 0.7, q2 = P.desde(s, u, {});
      c = this.tv = { t: 0, d: m === "orilla" ? 7 : 4.6 + R5() * 2, m, s, o: [q2.x, q2.y, q2.z + rr5(0.7, 2.4)], a: rr5(0, TAU), sg };
      this.G.hayAnt = 0;
      if (c.m !== "orilla") {
        const cs = [K0(k)];
      }
    }
    const v = this.vis[k.i], cr = cos(k.rum), sr = sin(k.rum), cm = this.cam;
    let ojo, ha = [v.x + k.vx * 0.02, v.y + k.vy * 0.02, v.z + 0.75], fov = 0.8;
    if (c.m === "orilla") {
      ojo = c.o;
      const d = hypot(v.x - ojo[0], v.y - ojo[1]);
      fov = lim(8.5 / d, 0.2, 0.95) * (this.vert ? 1.25 : 1);
    } else if (c.m === "grua") {
      const a2 = k.rum + PI + 0.5 * c.sg + c.t * 0.1 * c.sg;
      ojo = [v.x + cos(a2) * 11, v.y + sin(a2) * 11, v.z + 5.6 - c.t * 0.3];
      ha[0] += cr * 5;
      ha[1] += sr * 5;
      fov = this.vert ? 1.05 : 0.82;
    } else if (c.m === "morro") {
      const l = c.sg * (1.5 - c.t * 0.25);
      ojo = [v.x + cr * 4.4 + sr * l, v.y + sr * 4.4 - cr * l, v.z + 1.15];
      fov = this.vert ? 1.1 : 0.78;
    } else {
      const f = 2.2 - c.t * 0.8;
      ojo = [v.x + sr * c.sg * 4.6 + cr * f, v.y - cr * c.sg * 4.6 + sr * f, v.z + 1];
      fov = this.vert ? 1.05 : 0.75;
    }
    const o2 = P.ubica(ojo[0], ojo[1], k.idx, this.ot ||= {});
    if (c.m !== "orilla") {
      const mx = P.mr[o2.i] - 0.4, mn = -P.ml[o2.i] + 0.4, ex = o2.u > mx && P.der[o2.i] === 0 ? o2.u - mx : o2.u < mn && P.izq[o2.i] === 0 ? o2.u - mn : 0;
      ojo[0] -= o2.nx * ex;
      ojo[1] -= o2.ny * ex;
      ojo[2] = max(ojo[2], P.alto(o2.s, lim(o2.u, -P.ml[o2.i], P.mr[o2.i])) + 0.5);
    }
    cm.toma(ojo, ha, fov);
    this.sCam = o2.s;
  }
  // ---- un fotograma ----
  tic(dtR) {
    if (this.tamT) {
      this.tamT--;
      if (!this.tamT) {
        this.tam();
        this.ui.mapaBase();
      }
    }
    const { fx, F, K, ui, clima, G, P, cam, audio } = this;
    let dt = 0;
    if (!this.pausado) {
      if (fx.pausa > 0) {
        fx.pausa -= dtR;
        this.tp = 0.04;
      } else this.tp = this.tp < this.tempo ? min(this.tempo, this.tp + dtR * 16) : amort(this.tp, this.tempo, 10, dtR);
      dt = dtR * this.tp;
    }
    this.t += dt;
    this.tf += this.pausado ? 0 : dtR;
    this.mandos.lee(dtR);
    this.fases(dtR, dt);
    const yo = this.yo;
    this.ac += dt;
    let n = 0;
    while (this.ac >= DT && n < 16) {
      this.fijo();
      this.ac -= DT;
      n++;
    }
    if (n === 16) this.ac = 0;
    if (this.fase === "carrera") {
      this.tCar = yo.tCarrera;
    }
    if (this.solo) {
      yo.puesto = 1;
    } else if (this.fase !== "elige") this.orden = this.puestos();
    for (let i = 0; i < F.ev.length; i++) {
      const e = F.ev[i];
      if (e.t === "choque") e.k.tCh = e.b.tCh = this.t;
      if (e.t === "choque" && e.k.folixa > 0 !== e.b.folixa > 0 && e.imp > 1.5) {
        const g3 = e.k.folixa > 0 ? e.k : e.b, v = g3 === e.k ? e.b : e.k, l = hypot(v.x - g3.x, v.y - g3.y) || 1;
        if (F.tumba(v, 0.9, (v.x - g3.x) / l, (v.y - g3.y) / l) && g3 === yo) this.fol.suma("diana", 0.7, "Apartas " + CON.a(v.p.id));
      }
      if (this.fase === "elige") continue;
      fx.suceso(e);
    }
    F.ev.length = 0;
    if (this.mandos.fie) {
      this.mandos.fie = 0;
      if (this.fase === "carrera" && this.fol.jarra >= 1 && yo.folixa <= 0) this.alFolixa();
    }
    if (dt > 0) {
      this.riesgos(dt);
      this.fol.paso(dt, yo.folixa);
    }
    const tot = this.op.vueltas * P.L, av = this.fase === "titulo" ? mod(this.tf / 80 + 0.02, 1) : this.fase === "elige" ? 0.02 : this.fase === "intro" || this.fase === "salida" ? 0 : sat(yo.av / tot) * 0.98 + (yo.fin ? 0.02 : 0);
    if (this.fase === "titulo" || this.fase === "elige") clima.guion = this.guionF || "sanxuan";
    const E2 = this.E = clima.paso(this.guionF ? 0.7 : av, dt || 1e-4);
    if (E2.trueno) {
      audio.trueno(E2.trueno.fuerza, E2.trueno.dist);
      if (E2.trueno.dist < 0.6) cam.golpe(0.12 * E2.trueno.fuerza);
    }
    P.ponAgua(E2.agua);
    E2.aguaT = (P.nivel - P.chLo) / (P.chHi - P.chLo);
    const a2 = this.ac / DT, L = this.todas;
    for (const k of K) {
      const f = L[k.i];
      if ((this.solo || this.fase === "elige") && k !== yo) continue;
      const v = this.asoma(k, a2, dt), an = this.an[k.i], d = hypot(v.x - G.cam[0], v.y - G.cam[1]);
      k.adt = (k.adt || 0) + dt;
      if (d < 32 || k === yo || (this.nf + k.i) % (d < 70 ? 2 : 4) === 0) {
        if (dt > 0 || !k.pin) {
          an.paso(v, min(k.adt, 0.06) || 1e-4, P);
          k.pin = 1;
        }
        k.adt = 0;
      }
      k.golpeT = max(0, (k.golpeT || 0) - dtR);
      const g3 = k.golpeT > 0 ? min(1, k.golpeT * 14) : 0, gc = k.golpeC || [1, 1, 1];
      f.golpe[0] = gc[0] * g3;
      f.golpe[1] = gc[1] * g3;
      f.golpe[2] = gc[2] * g3;
      f.pos[0] = v.x;
      f.pos[1] = v.y;
      f.pos[2] = v.z;
      f.z0 = P.alto(k.s, k.u);
      f.cara = an.cara;
      f.foc = { elige: 0.95, titulo: 0.34, intro: 0.4, meta: 0.55, resultados: 0.55 }[this.fase] ?? (k === yo ? 0.2 : 0.13);
      f.fant = k.fant > 0 ? (k === yo ? 0.45 : 0.72) * sat(k.fant * 3) : k.inmune > 0 && k.tromp <= 0 ? sin(this.t * 34) > 0.2 ? 0.5 : 0 : 0;
      if (k !== yo && this.fase !== "titulo" && this.fase !== "elige") f.fant = max(f.fant, 1 - paso(2.7, 4.1, hypot(v.x - this.cam.ojo[0], v.y - this.cam.ojo[1], v.z + 0.6 - this.cam.ojo[2])));
      f.prot = k === yo ? 1 : 0;
      f.brilla = k.tur > 0 ? 1 : 0;
      const A = f.aura;
      if (k.folixa > 0) {
        const h = this.t * 7;
        A[0] = 0.5 + 0.5 * sin(h);
        A[1] = 0.5 + 0.5 * sin(h + 2.1);
        A[2] = 0.5 + 0.5 * sin(h + 4.2);
        A[3] = 0.85 * sat(k.folixa * 2);
      } else if (k.tur > 0) {
        const c = k.turC || [1, 0.5, 0.1];
        A[0] = c[0];
        A[1] = c[1];
        A[2] = c[2];
        A[3] = 0.35 * sat(k.tur * 3);
      } else A[3] = 0;
    }
    this.nf = (this.nf || 0) + 1;
    L[0].foco = this.vis[yo.i] ? [this.vis[yo.i].x, this.vis[yo.i].y, this.vis[yo.i].z] : null;
    this.fig.lista[0].foco = L[0].foco;
    if (this.gui) this.ensena();
    if (dt > 0) {
      for (const k of K) if (this.fase !== "elige" && (!this.solo || k === yo)) {
        const v = this.vis[k.i], d = hypot(k.x - G.cam[0], k.y - G.cam[1]);
        fx.kart(k, k.i, dt, d < 55);
      }
      if (this.fase !== "elige") fx.olas(dt);
      fx.fogatas(dt);
      this.part.w[0] = E2.viento[0] * 1.6;
      this.part.w[1] = E2.viento[1] * 1.6;
      this.part.paso(dt);
    }
    fx.lente = max(0, fx.lente - dtR * 0.55);
    this.camaraFase(dt, dtR);
    this.sombra(dt);
    if (!this.pausado) this.serpe.paso(dt);
    this.ambiente(dt, dtR);
    this.piezas(dt);
    this.pinta(dt, dtR);
    audio.marcha(this, dtR);
    this.musica(dtR);
    if (this.fase === "carrera" || this.fase === "salida") {
      this.vin = amort(this.vin, yo.tromp > 0 ? 0.7 : 0, 5, dtR);
      ui.cuadro(dtR);
    }
    if (this.fase === "carrera") this.menu.grabaFantasma(dt);
  }
  // el fantasma repite tu mejor carrera, muestra a muestra
  sombra(dt) {
    const g3 = this.fg, P = this.P;
    if (!g3) return;
    const t = (this.fase === "carrera" || this.fase === "meta" ? this.yo.tCarrera : 0) / 0.1, n = g3.d.length / 4, i = min(floor(t), n - 2), f = min(t - i, 1), D = g3.d, o2 = i * 4, s0 = D[o2] / 10, ds = giro((D[o2 + 4] / 10 - s0) / P.L * TAU) / TAU * P.L, s = s0 + ds * f, q2 = P.desde(s, mez(D[o2 + 1], D[o2 + 5], f) / 20, this.qg ||= {}), v = g3.v, r0 = D[o2 + 3] / 200;
    v.x = q2.x;
    v.y = q2.y;
    v.z = mez(D[o2 + 2], D[o2 + 6], f) / 20;
    const r1 = r0 + giro(D[o2 + 7] / 200 - r0) * f;
    v.dir = amort(v.dir || 0, lim(-giro(r1 - (v.rum ?? r1)) / max(dt, 4e-3) * 0.5, -1, 1), 6, dt || 0.016);
    v.rum = r1;
    v.vel = v.vf = hypot(ds, 0) / 0.1;
    v.idx = q2.i;
    v.s = s;
    v.u = 0;
    v.aire = v.z > P.alto(s, mez(D[o2 + 1], D[o2 + 5], f) / 20) + 0.12 ? 1 : 0;
    const pf = P.pend[q2.i], nl = hypot(pf, 1);
    v.nor = [-P.tx[q2.i] * pf / nl, -P.ty[q2.i] * pf / nl, 1 / nl];
    if (dt > 0) g3.an.paso(v, dt, P);
    g3.f.pos[0] = v.x;
    g3.f.pos[1] = v.y;
    g3.f.pos[2] = v.z;
    g3.f.z0 = v.z;
    const dc = hypot(v.x - this.cam.ojo[0], v.y - this.cam.ojo[1]);
    g3.f.fant = max(0.55, 1 - paso(2.2, 4, dc));
    if (t > n) g3.f.fant = 1;
    if (g3.n) {
      const m = this.G.VP, X = v.x, Y = v.y, Z = v.z + 2.15, w = m[3] * X + m[7] * Y + m[11] * Z + m[15];
      this.ui.letrero(this.fase === "carrera" && !this.pausado && g3.f.fant < 0.9 && w > 3 && w < 120, (m[0] * X + m[4] * Y + m[8] * Z + m[12]) / w * 0.5 + 0.5, 0.5 - (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / w * 0.5, w);
    }
    if (this.fase === "carrera" && this.nf % 12 === 0 && this.yo.av > 5) {
      const sy = this.yo.s;
      let k = g3.i, m = 1e9, b = k;
      for (let q3 = max(0, k - 20); q3 < min(n - 1, k + 60); q3++) {
        const e = abs(giro((D[q3 * 4] / 10 - sy) / P.L * TAU));
        if (e < m) {
          m = e;
          b = q3;
        }
      }
      g3.i = b;
      const a2 = giro((sy - D[b * 4] / 10) / P.L * TAU) / TAU * P.L, dv = max(1, giro((D[b * 4 + 4] - D[b * 4]) / 10 / P.L * TAU) / TAU * P.L);
      this.ui.ventaja(this.yo.tCarrera - (b + a2 / dv) * 0.1);
    }
  }
  fases(dtR, dt) {
    const yo = this.yo, tf = this.tf;
    if (this.pausado) return;
    if (this.fase === "titulo") {
      if (yo.vuelta >= 3) this.alTitulo();
    } else if (this.fase === "elige") {
      this.elT += dtR;
      const a2 = this.an[yo.i];
      if (this.elT > 4.5) {
        this.elT = 0;
        a2.haz(["saludo", "puño", "alegria", "espera"][floor(R5() * 4)], 1.6, R5());
      }
    } else if (this.fase === "intro") {
      if (tf > 6.2) this.alSalir();
    } else if (this.fase === "salida") {
      const M = this.mandos;
      this.rev = lim(this.rev + (M.bot ? 1 / 0.95 : -1.5) * dtR, 0, 1.12);
      const c = floor(tf / 0.95);
      this.ui.rev(this.rev);
      if (c !== this.cuN) {
        this.cuN = c;
        if (c < 3) {
          this.ui.numero(String(3 - c));
          this.audio.ui("pita");
          this.vibra(10);
        } else {
          this.ui.numero("¡Ya!", "ya");
          this.audio.ui("ya");
          this.vibra(35);
          this.fase = "carrera";
          this.tf = 0;
          this.ui.rev(-1);
          this.tempo = 1;
          this.arrancada();
        }
      }
      if (this.rev > 0.15 && R5() < dtR * 40) {
        const c1 = cos(yo.rum), s1 = sin(yo.rum);
        this.part.echa({ t: T_.HUMO, x: yo.x - c1 * 1.1, y: yo.y - s1 * 1.1, z: yo.z + 0.3, vx: -c1 * 3 * this.rev, vy: -s1 * 3 * this.rev, vz: 0.7, r: 0.14, dr: 1.2, c: this.rev > 1 ? [0.25, 0.25, 0.25] : [0.75, 0.75, 0.78], a: 0.25, vida: 0.8, f: 1.5, zs: yo.z });
      }
    } else if (this.fase === "carrera") {
      if (yo.contra > 1.1 && !this.avC) {
        this.avC = 1;
        this.ui.aviso("¡Vas al revés!", "mal");
      }
      if (yo.contra <= 0) this.avC = 0;
      this.rescata(dtR);
    } else if (this.fase === "meta") {
      if (tf > 1.1) this.tempo = 1;
      if (tf > 3.4) {
        this.fase = "resultados";
        this.tf = 0;
        this.menu.resultados(this.clasifica());
      }
    }
  }
  arrancada() {
    const yo = this.yo, r = this.rev, F = this.F;
    for (const k of this.K) if (k !== yo) {
      if (R5() < 0.55) {
        k.turbo(rr5(0.4, 1.1), 8);
      }
    }
    if (r > 1) {
      this.ui.aviso("¡Calóse!", "mal");
      yo.lento = 0.9;
      yo.vx = yo.vy = 0;
    } else if (r >= 0.64) {
      yo.turbo(1.5, 13);
      F.suceso("turbo", yo, { por: "salida", f: 1 });
      this.fol.suma("salida");
    } else if (r > 0.35) {
      yo.turbo(0.7, 8);
      F.suceso("turbo", yo, { por: "salida", f: 0.5 });
    }
    const c = LS.lee("carreras", 0);
    if (c < 2) setTimeout(() => this.jugando() && this.ui.pie("Arrastra el pulgar izquierdo para girar", 3500), 600), 0;
  }
  // las primeras carreras: se avisa al llegar a la curva, no antes, y se calla en cuanto lo pillas
  ensena() {
    const k = this.yo, g3 = this.gui, P = this.P;
    if (!g3 || this.fase !== "carrera" || k.tromp > 0) return;
    if (g3.ok >= 3 || g3.n > 9) {
      this.gui = null;
      this.ui.llama(0);
      return;
    }
    if (k.der) {
      this.ui.llama(0);
      if (k.niv >= 2 && g3.s < 3 && !g3.sp) {
        g3.s++;
        g3.sp = 1;
        this.ui.pie("¡Suelta!", 1e3);
      }
      return;
    }
    g3.sp = 0;
    const c = P.curvas.find((q2) => {
      const d = mod(q2.a - k.s, P.L);
      return d < k.vel * 0.95 + 4;
    }), en = P.curvas.some((q2) => k.s >= q2.a && k.s <= q2.b);
    if (c && c !== g3.c) {
      g3.c = c;
      g3.n++;
      const M = this.mandos, bt = M.tec && !M.tac ? "el espacio" : this.op.zurdo ? "a la izquierda" : "a la derecha";
      this.ui.pie(g3.n < 3 ? `Para derrapar, mantén pulsado ${bt} y gira` : `Derrapa: pulsa ${bt}`, 2200);
    }
    this.ui.llama(!!c || en);
  }
  // si alguien se queda clavado, vuelve a la calzada
  rescata(dt) {
    const k = this.yo;
    if (k.vel < 2 && k.tromp <= 0 && !this.mandos.freno && k.tCarrera > 2) {
      this.tq = (this.tq || 0) + dt;
      if (this.tq > 2.6) {
        this.tq = 0;
        const q2 = this.P.desde(k.s, 0, {});
        k.x = q2.x;
        k.y = q2.y;
        k.z = q2.z + 0.5;
        k.rum = atan2(q2.ty, q2.tx);
        k.vx = k.vy = k.vz = 0;
        k.guarda();
        k.inmune = 1.5;
        this.G.hayAnt = 0;
      }
    } else this.tq = 0;
  }
  clasifica() {
    const n = this.op.vueltas * this.P.L;
    return (this.orden || this.puestos()).map((k, i) => ({ k, p: i + 1, t: k.fin ? k.tFin : k.tCarrera + (n - k.av) / 38.5 + i * 0.05, yo: k === this.yo })).sort((a2, b) => a2.k.fin && b.k.fin ? a2.k.lugar - b.k.lugar : a2.t - b.t).map((x, i) => ({ ...x, p: i + 1 }));
  }
  // ---- cámara según la fase ----
  camaraFase(dt, dtR) {
    const c = this.cam, k = this.yo, v = this.vis[k.i], P = this.P, red = this.op.sacudida ? 1 : 0.25;
    this.sCam = k.s;
    const cu = sat(this.G.w / this.G.h < 1 ? 1 : 0);
    if (this.fase === "titulo") {
      const li = this.orden ? this.orden[min(2, N8 - 1)] : k;
      this.tvK = !this.tv || this.tv.t > this.tv.d - dtR * 1.5 ? li : this.tvK || li;
      this.tele(this.tvK, dtR);
      return;
    }
    if (this.fase === "elige") {
      if (this.vert && (this.caIn || !(this.nf % 12))) {
        const q2 = (s) => document.querySelector("#elige " + s).getBoundingClientRect(), H2 = innerHeight, y02 = (q2(".quien").bottom + 2) / H2, y12 = (q2("#lem").top - 6) / H2;
        if (y12 - y02 > 0.1) this.hueco = [y02, y12, innerWidth / H2];
      }
      const [y0, y1, an] = this.hueco || [0.1, 0.58, 0.46], z = lim(min((y1 - y0) / 0.446, an / 0.487), 0.55, 1.1);
      this.elZ = this.caIn || !this.elZ ? z : amort(this.elZ, z, 7, dtR);
      const w = this.t * 0.35, R0 = this.vert ? 4.7 / this.elZ : 4.3, a2 = v.rum + 0.34 * sin(w) + 0.1;
      const oj = [v.x + cos(a2) * R0, v.y + sin(a2) * R0, v.z + 1.35], ha = [v.x, v.y, v.z + (this.vert ? 0.82 : 0.72)], lx = this.vert ? 0 : -1.15;
      ha[0] += -sin(a2) * lx;
      ha[1] += cos(a2) * lx;
      const dy = this.vert ? y0 + y1 - 1 + 0.051 * this.elZ : 0;
      c.toma(oj, ha, this.vert ? 0.86 : 0.62, dtR, this.caIn ? 1e3 : 9);
      c.dy = this.elY = this.caIn ? dy : amort(this.elY, dy, 7, dtR);
      this.caIn = 0;
      return;
    }
    if (this.fase === "intro") {
      const t = this.tf, T2 = [2.3, 4.3, 6.4], q2 = P.desde(META, 0, {});
      if (t < T2[0]) {
        const f = t / T2[0], s = 330 - f * 60, p = P.desde(s, P.mr[P.idx(s)] + 26, {}), l = P.desde(s - 90, 0, {});
        c.toma([p.x, p.y, 17 - f * 6], [l.x, l.y, 4], this.vert ? 1.2 : 0.9);
        this.sCam = s - 40;
      } else if (t < T2[1]) {
        const f = (t - T2[0]) / (T2[1] - T2[0]), s = 1070 + f * 26, p = P.desde(s, -4, {}), l = P.desde(s + 40, 2, {});
        c.toma([p.x, p.y, p.z + 2.6 + f * 2.5], [l.x, l.y, l.z + 1.4], this.vert ? 1.2 : 0.9);
        this.sCam = s;
      } else {
        const f = (t - T2[1]) / (T2[2] - T2[1]), s = META + 13 - f * 6, p = P.desde(s, 5.2 - f * 9, {}), l = P.desde(META - 14, 0, {});
        c.toma([p.x, p.y, p.z + 1.1 + f * 0.8], [l.x, l.y, l.z + 1], this.vert ? 1.15 : 0.8);
        this.sCam = s;
      }
      const n = t < T2[0] ? 0 : t < T2[1] ? 1 : 2;
      if (n !== this.nIn) {
        this.nIn = n;
        this.G.hayAnt = 0;
      }
      return;
    }
    if (this.fase === "meta" || this.fase === "resultados") {
      const m = this.fase === "meta", t = this.tf + (m ? 0 : 3.4), a2 = k.rum + PI - paso(0.1, 2.6, t) * (PI - 0.55) - t * 0.05, D = mez(6, this.vert ? 5 : 4.6, paso(0, 2, t)), oj = [v.x + cos(a2) * D, v.y + sin(a2) * D, v.z + mez(2.3, 1.25, paso(0, 2, t))], o2 = P.ubica(oj[0], oj[1], k.idx, this.ot ||= {}), mx = P.mr[o2.i] - 0.4, mn = -P.ml[o2.i] + 0.4, ex = o2.u > mx && P.der[o2.i] === 0 ? o2.u - mx : o2.u < mn && P.izq[o2.i] === 0 ? o2.u - mn : 0;
      oj[0] -= o2.nx * ex;
      oj[1] -= o2.ny * ex;
      oj[2] = max(oj[2], P.alto(o2.s, lim(o2.u, -P.ml[o2.i], P.mr[o2.i])) + 0.6);
      const lx = this.vert ? 0 : -1.25 * paso(2.6, 3.8, t);
      c.toma(oj, [v.x + sin(a2) * lx, v.y - cos(a2) * lx, v.z + 0.85], this.vert ? 1.05 : 0.8);
      c.dy = m ? -0.05 : this.vert ? -0.46 : 0;
      return;
    }
    c.sigue(v, max(dt, 1e-4), this.vert, red, dtR);
  }
  ambiente(dt, dtR) {
    const G = this.G, yo = this.yo, P = this.P, c = this.cam.ojo;
    const h = this.gav.paso(dt, yo, this.fase === "elige" ? [] : this.solo ? [yo] : this.K, c);
    const gr = this.gav.grito;
    if (gr && h > 0) this.audio.punto("gaviota", gr.x, gr.y, 0.5 + min(1, h / 6));
    if (h > 0 && this.fase === "carrera") {
      this.gvN = (this.gvN || 0) + (gr && hypot(gr.x - yo.x, gr.y - yo.y) < 16 ? h : 0);
      if (this.gvN >= 4) {
        this.gvN = -99;
        this.fol.suma("gaviotas");
        setTimeout(() => {
          this.gvN = 0;
        }, 4e3);
      }
      for (let i = 0; i < min(8, h * 2); i++) {
        this.part.echa({ t: T_.HOJA, x: gr.x + rr5(-2, 2), y: gr.y + rr5(-2, 2), z: gr.z + rr5(0.3, 1.4), vx: gr.vx * 0.4 + rr5(-2, 2), vy: gr.vy * 0.4 + rr5(-2, 2), vz: rr5(0, 2.5), r: rr5(0.03, 0.07), c: [0.98, 0.98, 0.98], vida: rr5(1, 2.4), g: 1.6, f: 2.2, vr: rr5(-5, 5), zs: gr.hz - (gr.al || 0) });
      }
    } else if (!h) this.gvN = min(this.gvN || 0, 0) < 0 ? this.gvN : 0;
    this.pub.paso(c, G.fre || [1, 0, 0]);
    this.animo = amort(this.animo, this.fase === "carrera" ? 0.22 + 0.06 * floor(this.fol.m) + (yo.puesto <= 3 ? 0.12 : 0) + (yo.vuelta >= this.op.vueltas - 1 ? 0.12 : 0) + (yo.folixa > 0 ? 0.5 : 0) : this.fase === "meta" ? 1 : 0.3, 0.8, dtR);
    this.men.animo = this.animo;
    if (this.nf % 10 === 0) {
      const s = yo.s;
      this.marDo = s < 610 || s > 2280 || s > 1440 && s < 1850 ? 9 : 70;
      let d = 90;
      for (const g3 of this.pub.L) {
        const e = abs(g3[0] - yo.x) + abs(g3[1] - yo.y);
        if (e < d) d = e;
      }
      this.genDo = d;
      d = 99;
      for (const f of this.W.J.fogueras) d = min(d, hypot(f[0] - yo.x, f[1] - yo.y));
      this.fueDo = d;
    }
    this.marD = amort(this.marD, this.marDo || 9, 2, dtR);
    this.genD = amort(this.genD, this.genDo ?? 40, 3, dtR);
    this.fueD = this.fueDo || 99;
    this.llu.cae += dt;
    const v = this.vis[yo.i];
    const cv = this.fase === "carrera" || this.fase === "salida" ? 1 : 0;
    this.llu.vc = [yo.vx * 0.55 * cv, yo.vy * 0.55 * cv, 0];
    this.part.vc = [yo.vx * cv, yo.vy * cv, 0];
    this.llu.cen = [-95 + sin(this.t * 0.05) * 60, 330 + cos(this.t * 0.04) * 50, 46];
  }
  musica(dtR) {
    const y = this.yo, a2 = this.audio;
    if (!a2.on) return;
    const c = this.fase === "carrera", t = this.fase;
    let i = 0.42;
    if (t === "elige") i = 0.4;
    else if (t === "titulo") i = 0.5;
    else if (t === "intro") i = 0.24;
    else if (t === "salida") i = 0.3;
    else if (t === "meta") i = 0.9;
    else if (t === "resultados") i = 0.5;
    else if (c) {
      i = 0.46 + 0.16 * sat(y.vel / 42) + 0.055 * min(this.fol.m, 5) + (y.puesto <= 2 ? 0.08 : 0) + (y.tur > 0 ? 0.06 : 0) + (y.vuelta >= this.op.vueltas - 1 ? 0.16 : 0) + (y.folixa > 0 ? 0.4 : 0);
      if (y.tromp > 0) i = 0.1;
    }
    a2.humor({ int: sat(i) * (this.pausado ? 0.4 : 1), menor: this.E.lluvia > 0.62 ? 1 : 0, ultima: c && y.vuelta >= this.op.vueltas - 1, folixa: y.folixa > 0, menu: !c }, dtR);
  }
  // ---- dibujo ----
  pinta(dt, dtR) {
    const { G, E: E2, cam: c, yo, P } = this, v = this.vis[yo.i], vn = yo.vel / 38, enC = this.fase === "carrera" || this.fase === "salida";
    G.camara({ ojo: c.ojo.slice(), hacia: c.hacia.slice(), arriba: c.arriba, fov: c.fov, dy: c.dy });
    const s = this.sCam ?? yo.s, kp = this.fase === "titulo" ? this.tvK || yo : yo, i = P.idx(kp.s), en = this.fase === "intro" ? P.desde(s, 0, {}) : null, ii = en ? en.i : i, pe = P.pend[ii], tx = P.tx[ii], ty = P.ty[ii], pl = P.per[ii];
    E2.plano = { p: en ? [en.x, en.y, en.z] : [kp.x, kp.y, P.alto(kp.s, kp.u) - (kp.aire ? 0 : 0)], n: norma([-tx * pe - P.nx[ii] * pl, -ty * pe - P.ny[ii] * pl, 1]) };
    const pv = E2.plano;
    {
      const w = this.nS ||= pv.n.slice(), q2 = this.hayS ? 1 - exp(-9 * dtR) : 1;
      this.hayS = 1;
      for (let j = 0; j < 3; j++) w[j] += (pv.n[j] - w[j]) * q2;
      pv.n = norma(w);
    }
    const tu = yo.tur > 0 && enC ? sat(yo.tur * 2.5) : 0;
    E2.mb = this.pausado || !G.hayAnt ? 0 : lim(0.0105 / max(dtR, 4e-3), 0, 1.7) * (enC ? 1 : 0.55);
    E2.radial = enC ? sat((yo.vel - 27) / 24) * 0.022 + tu * 0.03 + (yo.folixa > 0 ? 0.02 : 0) : 0;
    fxca: {
      const f = this.fx;
      f.ca = amort(f.ca || 0, 0, 5, dtR);
      E2.ca = (enC ? vn * vn * 6e-4 : 0) + f.ca + c.trauma * c.trauma * 6e-3 + (this.vin || 0) * 4e-3;
    }
    const d = norma([c.hacia[0] - c.ojo[0], c.hacia[1] - c.ojo[1], c.hacia[2] - c.ojo[2]]), m = G.VP, X = c.ojo[0] + d[0] * 900, Y = c.ojo[1] + d[1] * 900, Z = c.ojo[2] + d[2] * 900 + 20, W = m[3] * X + m[7] * Y + m[11] * Z + m[15];
    E2.centro = [(m[0] * X + m[4] * Y + m[8] * Z + m[12]) / W * 0.5 + 0.5, (m[1] * X + m[5] * Y + m[9] * Z + m[13]) / W * 0.5 + 0.5];
    const cie = P.cie[P.idx(s)] / 255;
    this.exS = amort(this.exS, mez(1.42, 1, paso(0.25, 0.8, cie)), G.hayAnt ? 2.2 : 1e3, dtR);
    E2.expo *= this.exS * (this.fase === "elige" ? 0.74 : 1);
    E2.gotas = max(E2.gotas * (enC || this.fase === "titulo" ? 1 : 0.4), this.fx.lente) * (this.fase === "elige" ? 0 : 1);
    if (this.vin > 0.02) {
      E2.sat *= 1 - 0.55 * this.vin;
    }
    if (yo.folixa > 0 && enC) {
      E2.sat *= 1.18;
      E2.bloom *= 1.25;
    }
    const L = this.solo || this.fase === "elige" ? [yo] : this.K.slice().sort((a2, b) => hypot(a2.x - c.ojo[0], a2.y - c.ojo[1]) - hypot(b.x - c.ojo[0], b.y - c.ojo[1])), fk = sat((E2.noche - 0.42) * 1.9) * 1.25;
    G.faros.fill(0);
    G.kar.fill(0);
    for (let j = 0; j < 8; j++) {
      const k = L[j], q2 = k && this.vis[k.i];
      if (q2) {
        G.kar.set([q2.x, q2.y, q2.z, q2.rum], j * 4);
        if (j < 4 && k.fant <= 0) {
          const a2 = q2.rum + q2.giroX, cr = cos(a2), sr = sin(a2), n = k.nor;
          G.faros.set([q2.x + cr * 0.95, q2.y + sr * 0.95, q2.z + 0.52, fk * (k === yo ? 1 : 0.7)], j * 4);
          const u = -(n[0] * cr + n[1] * sr) - 0.085;
          G.farosD.set([...norma([cr, sr, u]), 0], j * 4);
        }
      } else G.kar.set([0, 0, -999, 0], j * 4);
    }
    this.fx.huellas(dt);
    const se = this.serpe, lf = this.fig.lista, h = lf.indexOf(se.f);
    if (se.e !== "fuera" && this.fig.m.serpe?.vaoL) {
      if (h < 0) lf.push(se.f);
    } else if (h >= 0) lf.splice(h, 1);
    this.G.dibuja(E2, s);
  }
};
var K0 = (k) => k.i;

// ../web/js/entra.js
var q = new URLSearchParams(location.search);
var o = {};
if (q.has("para")) o.para = 1;
if (q.has("q")) o.q = +q.get("q");
if (q.has("dpr")) o.dpr = +q.get("dpr");
if (q.has("rapido")) o.rapido = 1;
var J = window.J = new Juego(document.getElementById("c"), o);
J.arranca().catch((e) => {
  console.error(e);
  window.__err = e.stack || String(e);
  const c = document.getElementById("consejo");
  if (c) c.textContent = "No se pudo cargar: " + (e.message || e).slice(0, 160);
});
