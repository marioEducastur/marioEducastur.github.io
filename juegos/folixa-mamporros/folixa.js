/*
Folixa Mamporros
© 2026 Mario Rodríguez Boya. Todos los derechos reservados (código, diseño y textos).
Gijón, a partir de Gijón 3D: © colaboradores de OpenStreetMap (ODbL); PNOA-LiDAR © Instituto Geográfico Nacional (CC BY 4.0); Dirección General del Catastro (CC BY 4.0).
Canción de la portada, «De Xixón al Urriellu»: hecha con Gemini (Lyria, de Google) a partir de una letra escrita para el juego.
Resto del sonido: FluidR3 GM, de Frank Wen (CC BY 3.0 US); VSCO 2, VCSL, Sonic Pi, Freesound, Kenney, OpenGameArt, Wyzowl y Superpowers (CC0); voz Kokoro (Apache 2.0).
Letras: Kanit y Barlow Condensed (SIL Open Font License 1.1). La lista completa está en el juego, en «Créditos».
*/
// <define:HUELLAS>
var define_HUELLAS_default = { "a_cudillero.mp3": "0f888c14", "a_gijon.mp3": "5496fff7", "a_lagos.mp3": "bdcfaa50", "a_mina.mp3": "c9a4fdda", "a_urriellu.mp3": "fd1bbc9f", "a_uvieu.mp3": "3da00c45", "asturias.json.js": "694ce236", "c_mineru.webp": "e411ece7", "c_nuberu.webp": "b3cc8ea6", "c_osu.webp": "443d69ca", "c_pelayo.webp": "b17ef6aa", "c_trasgu.webp": "9df7557d", "c_xana.webp": "6c7c81a1", "cosas.bin.js": "78e6d54d", "cosas.json.js": "bdee8e88", "cosas_a.webp": "54a5d7d9", "cosas_n.webp": "b1ef56c2", "cosas_o.webp": "197201b8", "cuelebre.bin.js": "f91300ed", "cuelebre.json.js": "18e7c401", "cuelebre_a.webp": "d477ab16", "cuelebre_n.webp": "3db589df", "cuelebre_o.webp": "f937b533", "e_cudillero.bin.js": "ee3f2e9e", "e_cudillero_a.webp": "2c2e3ec2", "e_cudillero_b.webp": "00fe8f2b", "e_cudillero_c.webp": "e74137c0", "e_cudillero_e.webp": "a43c5f0f", "e_cudillero_l.webp": "8001adf5", "e_cudillero_n.webp": "5ee7cb11", "e_cudillero_r.webp": "b4039702", "e_cudillero_z.bin.js": "05d1857e", "e_gijon.bin.js": "2cb55bcb", "e_gijon_a.webp": "124e5a7b", "e_gijon_b.webp": "2f0e9583", "e_gijon_c.webp": "0639a412", "e_gijon_e.webp": "f66c28b2", "e_gijon_l.webp": "4f7ae5e7", "e_gijon_n.webp": "b84c4440", "e_gijon_p.webp": "002a8dc6", "e_gijon_r.webp": "79951663", "e_gijon_z.bin.js": "9746d654", "e_lagos.bin.js": "ce434ce8", "e_lagos_a.webp": "03a6fbf7", "e_lagos_b.webp": "fa81b5c4", "e_lagos_c.webp": "25d3fdc9", "e_lagos_e.webp": "b7a83c85", "e_lagos_l.webp": "d2588a96", "e_lagos_n.webp": "014e7d1b", "e_lagos_r.webp": "c9965cd6", "e_lagos_z.bin.js": "20a40490", "e_mina.bin.js": "de3d91f8", "e_mina_a.webp": "94da62a5", "e_mina_b.webp": "0a5ef713", "e_mina_c.webp": "1c310a49", "e_mina_e.webp": "d5f688f3", "e_mina_l.webp": "1579b322", "e_mina_n.webp": "61d7dbc0", "e_mina_r.webp": "338bb8f1", "e_mina_z.bin.js": "1c30e18e", "e_urriellu.bin.js": "8079026d", "e_urriellu_a.webp": "155da2cd", "e_urriellu_b.webp": "bfd5fabb", "e_urriellu_c.webp": "d766a4ec", "e_urriellu_e.webp": "17a53408", "e_urriellu_l.webp": "45242e5d", "e_urriellu_n.webp": "63782701", "e_urriellu_r.webp": "ccf68d02", "e_urriellu_z.bin.js": "ed14d422", "e_uvieu.bin.js": "126a0458", "e_uvieu_a.webp": "3bd1601c", "e_uvieu_b.webp": "a41057c2", "e_uvieu_c.webp": "690735b9", "e_uvieu_e.webp": "4622618e", "e_uvieu_l.webp": "d5cb03d9", "e_uvieu_n.webp": "5168f797", "e_uvieu_r.webp": "64cc1804", "e_uvieu_z.bin.js": "1a64f2c4", "m_cudillero.mp3": "9784cf97", "m_gijon.mp3": "eb7e51b9", "m_lagos.mp3": "0d63096e", "m_menu.mp3": "9d43441c", "m_mina.mp3": "9e87322e", "m_urriellu.mp3": "7773f726", "m_uvieu.mp3": "eba7b434", "mineru.bin.js": "efb5e4a2", "mineru.json.js": "c6dab813", "mineru_a.webp": "49f2b46f", "mineru_n.webp": "bd74efa1", "mineru_o.webp": "3b1fe516", "musica.json.js": "48ba2705", "nuberu.bin.js": "9a1ab2d4", "nuberu.json.js": "4ba1409b", "nuberu_a.webp": "79c55f82", "nuberu_n.webp": "2cad6a0d", "nuberu_o.webp": "e50b723b", "osu.bin.js": "9b015f30", "osu.json.js": "d41fe800", "osu_a.webp": "e428545b", "osu_n.webp": "20a308bb", "osu_o.webp": "99e53f88", "pelayo.bin.js": "3dba2bc5", "pelayo.json.js": "82caeb58", "pelayo_a.webp": "619f405f", "pelayo_n.webp": "a1c43697", "pelayo_o.webp": "641377e5", "r_mineru.webp": "318eb7d5", "r_nuberu.webp": "3daf913d", "r_osu.webp": "1cf8b14a", "r_pelayo.webp": "030b3230", "r_trasgu.webp": "739df7e7", "r_xana.webp": "c7eff40b", "s_fx.mp3": "fac3c302", "s_gr.mp3": "d238176d", "son.json.js": "b9dd8fce", "t_cudillero.mp3": "9b831245", "t_gijon.mp3": "dfb90d6f", "t_lagos.mp3": "dbb4b934", "t_mina.mp3": "d829ad58", "t_urriellu.mp3": "3ad414d8", "t_uvieu.mp3": "6b0f3cb2", "trasgu.bin.js": "89624c2d", "trasgu.json.js": "dbeb5f89", "trasgu_a.webp": "e934b32f", "trasgu_n.webp": "9192de9a", "trasgu_o.webp": "aaee8798", "v_cudillero.webp": "bbdea9f4", "v_gijon.webp": "c3a6c87c", "v_lagos.webp": "0dc156dc", "v_mina.webp": "ee4e6048", "v_urriellu.webp": "4b7072ac", "v_uvieu.webp": "05a31053", "xana.bin.js": "c4778243", "xana.json.js": "ec039d3b", "xana_a.webp": "af1ac78a", "xana_n.webp": "6aba9ae2", "xana_o.webp": "c2a9b474", "z_com.mp3": "cff3c0b9", "z_mineru.mp3": "ac35390e", "z_nuberu.mp3": "f9a0b282", "z_osu.mp3": "539d28b2", "z_pelayo.mp3": "030402b1", "z_trasgu.mp3": "3e88070e", "z_xana.mp3": "d3a3194b" };

// ../folixa/web/js/datos.js
var dentro = (n) => document.getElementById("f-" + n);
var baul = /* @__PURE__ */ new Map();
var dirs = /* @__PURE__ */ new Map();
var TIPO = { webp: "image/webp", mp3: "audio/mpeg", json: "application/json" };
var tipo = (n) => TIPO[n.split(".").pop()] || "application/octet-stream";
var uno = !!document.querySelector('script[id^="f-"]');
var bytes = 0;
var portal = false ? "" : "202612302056";
var HU = typeof define_HUELLAS_default === "undefined" ? {} : define_HUELLAS_default;
var base;
var dir = (n) => (base ||= portal ? new URL("datos/", document.baseURI).href : new URL("../datos/", import.meta.url).href) + n + (portal && "?v=" + (HU[n] || portal));
var falta = (n) => new Error("No se pudo cargar " + n);
var de64 = (s) => {
  if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer;
  const t = atob(s), u = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i);
  return u.buffer;
};
function desinfla(b, n) {
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], ORD = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  const o = new Uint8Array(n);
  let p = 2, w = 0, h = 0, q2 = 0;
  const bits = (k) => {
    while (h < k) {
      q2 |= b[p++] << h;
      h += 8;
    }
    const v = q2 & (1 << k) - 1;
    q2 >>>= k;
    h -= k;
    return v;
  };
  const arbol = (L2) => {
    const c = new Uint16Array(16), d = new Uint16Array(16), s = new Uint16Array(L2.length);
    for (const l of L2) c[l]++;
    c[0] = 0;
    for (let i = 1; i < 16; i++) d[i] = d[i - 1] + c[i - 1];
    L2.forEach((l, i) => {
      if (l) s[d[l]++] = i;
    });
    return [c, s];
  };
  const lee = ([c, s]) => {
    let k = 0, f = 0, i = 0;
    for (let l = 1; l < 16; l++) {
      k |= bits(1);
      const m2 = c[l];
      if (k - m2 < f) return s[i + (k - f)];
      i += m2;
      f = f + m2 << 1;
      k <<= 1;
    }
    throw new Error("datos dañados");
  };
  const FL = arbol(Array.from({ length: 288 }, (_, i) => i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8)), FD = arbol(Array(30).fill(5));
  for (let fin = 0; !fin; ) {
    fin = bits(1);
    const t = bits(2);
    if (t === 0) {
      h = q2 = 0;
      const l = b[p] | b[p + 1] << 8;
      p += 4;
      o.set(b.subarray(p, p + l), w);
      p += l;
      w += l;
      continue;
    }
    let A2 = FL, D = FD;
    if (t === 2) {
      const a = bits(5) + 257, d = bits(5) + 1, c = bits(4) + 4, L2 = Array(19).fill(0);
      for (let i = 0; i < c; i++) L2[ORD[i]] = bits(3);
      const C2 = arbol(L2), R = [];
      while (R.length < a + d) {
        const s = lee(C2);
        if (s < 16) R.push(s);
        else {
          const v = s === 16 ? R[R.length - 1] : 0;
          for (let k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); k--; ) R.push(v);
        }
      }
      A2 = arbol(R.slice(0, a));
      D = arbol(R.slice(a));
    }
    for (; ; ) {
      const s = lee(A2);
      if (s < 256) o[w++] = s;
      else if (s === 256) break;
      else {
        const l = LB[s - 257] + bits(LE[s - 257]), y = lee(D), d = DB[y] + bits(y < 4 ? 0 : (y >> 1) - 1);
        for (let i = 0; i < l; i++, w++) o[w] = o[w - d];
      }
    }
  }
  return o.buffer;
}
var infla = (b, n) => self.DecompressionStream ? new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer() : desinfla(new Uint8Array(b), n);
async function saca(n) {
  let b = baul.get(n);
  if (b) return b;
  const e = dentro(n);
  if (!e) throw falta(n);
  const u = de64(e.textContent);
  b = new Blob([e.dataset.z ? await infla(u, +e.dataset.z) : u], { type: tipo(n) });
  baul.set(n, b);
  e.remove();
  return b;
}
async function pide(n) {
  if (uno) return saca(n);
  const js = portal && /\.(bin|json)$/.test(n), r = await fetch(dir(js ? n + ".js" : n));
  if (!r.ok) throw falta(n);
  if (!js) return r;
  const t = await r.text(), [d, l] = JSON.parse(t.slice(t.indexOf("["), t.lastIndexOf("]") + 1));
  return new Response(await infla(de64(d), l));
}
function url(n) {
  if (!uno) return dir(n);
  let u = dirs.get(n);
  if (!u) {
    const e = dentro(n);
    if (!e) return "";
    dirs.set(n, u = URL.createObjectURL(new Blob([de64(e.textContent)], { type: tipo(n) })));
    e.remove();
  }
  return u;
}
async function bajaJSON(n) {
  const r = await pide(n);
  return uno ? JSON.parse(await r.text()) : r.json();
}
async function bajaBin(n) {
  if (!uno && !portal && n.endsWith(".bin")) {
    const s = await bajaJSON(n.slice(0, -4) + ".b64.json");
    bytes += s.length;
    return de64(s);
  }
  const b = await (await pide(n)).arrayBuffer();
  bytes += b.byteLength;
  return b;
}
async function bajaImg(n) {
  const r = await pide(n), b = uno ? r : await r.blob();
  bytes += b.size;
  try {
    return await createImageBitmap(b, { colorSpaceConversion: "none", premultiplyAlpha: "none" });
  } catch (e) {
    const im = new Image();
    im.src = URL.createObjectURL(b);
    await im.decode();
    return im;
  }
}

// ../folixa/web/js/gl.js
var gl = null;
var cap = {};
function abreGL(cv2) {
  gl = cv2.getContext("webgl2", { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: !!window.__foto });
  if (!gl) return null;
  cap.half = gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float");
  gl.getExtension("OES_texture_float_linear");
  cap.aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  cap.maxA = cap.aniso ? Math.min(8, gl.getParameter(cap.aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;
  cap.maxT = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  cap.fmt = cap.half ? gl.RGBA16F : gl.RGBA8;
  cap.tipo = cap.half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
  const s = gl.getInternalformatParameter(gl.RENDERBUFFER, cap.fmt, gl.SAMPLES);
  cap.ms = s && s.length ? Math.min(4, s[0]) : 0;
  return gl;
}
function prog(vs, fs, nombre = "") {
  const p = gl.createProgram(), H = "#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;precision highp sampler3D;precision highp sampler2DShadow;\n";
  const sh = (t, s) => {
    const o = gl.createShader(t);
    gl.shaderSource(o, H + s);
    gl.compileShader(o);
    return o;
  };
  const a = sh(gl.VERTEX_SHADER, vs), b = sh(gl.FRAGMENT_SHADER, fs);
  gl.attachShader(p, a);
  gl.attachShader(p, b);
  gl.linkProgram(p);
  const P2 = {
    p,
    u: null,
    listo() {
      if (P2.u) return P2;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        const m2 = nombre + "\n" + (gl.getShaderInfoLog(a) || "") + (gl.getShaderInfoLog(b) || "") + (gl.getProgramInfoLog(p) || "");
        console.error("shader", m2);
        throw new Error("shader " + m2.slice(0, 600));
      }
      P2.u = {};
      let n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS), t = 0;
      gl.useProgram(p);
      for (let i = 0; i < n; i++) {
        const f = gl.getActiveUniform(p, i), k = f.name.replace("[0]", ""), l = gl.getUniformLocation(p, f.name);
        P2.u[k] = l;
        if ([gl.SAMPLER_2D, gl.SAMPLER_3D, gl.SAMPLER_2D_SHADOW].includes(f.type)) {
          gl.uniform1i(l, t);
          P2["t_" + k] = t++;
        }
      }
      return P2;
    },
    usa() {
      P2.listo();
      gl.useProgram(p);
      return P2;
    },
    f(k, ...v) {
      const l = P2.u[k];
      if (l) gl["uniform" + v.length + "f"](l, ...v);
      return P2;
    },
    fv(k, n, v) {
      const l = P2.u[k];
      if (l) gl["uniform" + n + "fv"](l, v);
      return P2;
    },
    i(k, v) {
      const l = P2.u[k];
      if (l) gl.uniform1i(l, v);
      return P2;
    },
    m(k, v) {
      const l = P2.u[k];
      if (l) gl.uniformMatrix4fv(l, false, v);
      return P2;
    },
    m3(k, v) {
      const l = P2.u[k];
      if (l) gl.uniformMatrix3fv(l, false, v);
      return P2;
    },
    t(k, x, tg = gl.TEXTURE_2D) {
      const n = P2["t_" + k];
      if (n !== void 0) {
        gl.activeTexture(gl.TEXTURE0 + n);
        gl.bindTexture(tg, x);
      }
      return P2;
    }
  };
  return P2;
}
function textura(w, h, o = {}) {
  const t = gl.createTexture(), T3 = gl.TEXTURE_2D;
  gl.bindTexture(T3, t);
  const fi = o.fi || gl.RGBA8, f = o.f || gl.RGBA, tp = o.tp || gl.UNSIGNED_BYTE;
  gl.texImage2D(T3, 0, fi, w, h, 0, f, tp, o.datos || null);
  const mn = o.mip ? gl.LINEAR_MIPMAP_LINEAR : o.near ? gl.NEAREST : gl.LINEAR;
  gl.texParameteri(T3, gl.TEXTURE_MIN_FILTER, mn);
  gl.texParameteri(T3, gl.TEXTURE_MAG_FILTER, o.near ? gl.NEAREST : gl.LINEAR);
  gl.texParameteri(T3, gl.TEXTURE_WRAP_S, o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(T3, gl.TEXTURE_WRAP_T, o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  if (o.comp) {
    gl.texParameteri(T3, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(T3, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  }
  if (o.mip) gl.generateMipmap(T3);
  t.w = w;
  t.h = h;
  return t;
}
function deImagen(im, o = {}) {
  const t = gl.createTexture(), T3 = gl.TEXTURE_2D;
  gl.bindTexture(T3, t);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
  gl.texImage2D(T3, 0, o.srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.texParameteri(T3, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(T3, gl.TEXTURE_MIN_FILTER, o.sinmip ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(T3, gl.TEXTURE_WRAP_S, o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  gl.texParameteri(T3, gl.TEXTURE_WRAP_T, o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  if (!o.sinmip) {
    gl.generateMipmap(T3);
    if (cap.aniso) gl.texParameterf(T3, cap.aniso.TEXTURE_MAX_ANISOTROPY_EXT, o.an || cap.maxA);
  }
  t.w = im.width;
  t.h = im.height;
  if (im.close) im.close();
  return t;
}
function lienzo(w, h, o = {}) {
  const tex = textura(w, h, { fi: o.fi || cap.fmt, f: o.f, tp: o.tp || (o.fi ? void 0 : cap.tipo), near: o.near }), f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  let d = null;
  if (o.prof) {
    d = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, d);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
  }
  return { f, tex, d, w, h, borra() {
    gl.deleteFramebuffer(f);
    gl.deleteTexture(tex);
    if (d) gl.deleteRenderbuffer(d);
  } };
}
function lienzoMS(w, h, n) {
  const f = gl.createFramebuffer(), c = gl.createRenderbuffer(), d = gl.createRenderbuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.bindRenderbuffer(gl.RENDERBUFFER, c);
  gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, cap.fmt, w, h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
  gl.bindRenderbuffer(gl.RENDERBUFFER, d);
  gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.DEPTH_COMPONENT24, w, h);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
  const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  return { f, w, h, ok, borra() {
    gl.deleteFramebuffer(f);
    gl.deleteRenderbuffer(c);
    gl.deleteRenderbuffer(d);
  } };
}
var vaoT = null;
function tri() {
  if (!vaoT) vaoT = gl.createVertexArray();
  gl.bindVertexArray(vaoT);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
var VS_T = `out vec2 v;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=p;gl_Position=vec4(p*2.-1.,1.,1.);}`;
function buf(datos, tipo2 = 0, uso = 0) {
  const b = gl.createBuffer();
  const t = tipo2 || gl.ARRAY_BUFFER;
  gl.bindBuffer(t, b);
  gl.bufferData(t, datos, uso || gl.STATIC_DRAW);
  return b;
}

// ../folixa/web/js/mate.js
var PI = Math.PI;
var G2R = Math.PI / 180;
var lim = (x, a, b) => x < a ? a : x > b ? b : x;
var mez = (a, b, t) => a + (b - a) * t;
var esc = (a, b, x) => {
  const t = lim((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
var signo = (x) => x < 0 ? -1 : 1;
var amort = (a, b, k, dt) => mez(b, a, Math.exp(-k * dt));
var rnd = (a = 1, b) => b === void 0 ? Math.random() * a : a + Math.random() * (b - a);
var elige = (a) => a[Math.random() * a.length | 0];
function m3Mul(o, oi, a, ai, b, bi) {
  const a0 = a[ai], a1 = a[ai + 1], a2 = a[ai + 2], a3 = a[ai + 3], a4 = a[ai + 4], a5 = a[ai + 5], a6 = a[ai + 6], a7 = a[ai + 7], a8 = a[ai + 8];
  for (let c = 0; c < 9; c += 3) {
    const x = b[bi + c], y = b[bi + c + 1], z = b[bi + c + 2];
    T9[c] = a0 * x + a3 * y + a6 * z;
    T9[c + 1] = a1 * x + a4 * y + a7 * z;
    T9[c + 2] = a2 * x + a5 * y + a8 * z;
  }
  for (let i = 0; i < 9; i++) o[oi + i] = T9[i];
}
var T9 = new Float64Array(9);
function m3Euler(o, oi, p, w, r) {
  const cp = Math.cos(-p * G2R), sp = Math.sin(-p * G2R), cw = Math.cos(-w * G2R), sw = Math.sin(-w * G2R), cr = Math.cos(r * G2R), sr = Math.sin(r * G2R);
  const a00 = cp, a01 = -sp * cr, a02 = sp * sr, a10 = sp, a11 = cp * cr, a12 = -cp * sr, a20 = 0, a21 = sr, a22 = cr;
  o[oi] = cw * a00 + sw * a20;
  o[oi + 1] = a10;
  o[oi + 2] = -sw * a00 + cw * a20;
  o[oi + 3] = cw * a01 + sw * a21;
  o[oi + 4] = a11;
  o[oi + 5] = -sw * a01 + cw * a21;
  o[oi + 6] = cw * a02 + sw * a22;
  o[oi + 7] = a12;
  o[oi + 8] = -sw * a02 + cw * a22;
}
function m3Eje(o, oi, x, y, z, a) {
  const c = Math.cos(a * G2R), s = Math.sin(a * G2R), t = 1 - c;
  o[oi] = t * x * x + c;
  o[oi + 1] = t * x * y + s * z;
  o[oi + 2] = t * x * z - s * y;
  o[oi + 3] = t * x * y - s * z;
  o[oi + 4] = t * y * y + c;
  o[oi + 5] = t * y * z + s * x;
  o[oi + 6] = t * x * z + s * y;
  o[oi + 7] = t * y * z - s * x;
  o[oi + 8] = t * z * z + c;
}
function base2(o, oi, dx, dy, dz, sx, sy, sz) {
  let l = Math.hypot(dx, dy, dz) || 1;
  dx /= l;
  dy /= l;
  dz /= l;
  let k = sx * dx + sy * dy + sz * dz;
  sx -= k * dx;
  sy -= k * dy;
  sz -= k * dz;
  l = Math.hypot(sx, sy, sz);
  if (l < 1e-5) {
    if (Math.abs(dy) < 0.9) {
      sx = 0;
      sy = 1;
      sz = 0;
    } else {
      sx = 1;
      sy = 0;
      sz = 0;
    }
    k = sx * dx + sy * dy + sz * dz;
    sx -= k * dx;
    sy -= k * dy;
    sz -= k * dz;
    l = Math.hypot(sx, sy, sz);
  }
  sx /= l;
  sy /= l;
  sz /= l;
  o[oi] = dx;
  o[oi + 1] = dy;
  o[oi + 2] = dz;
  o[oi + 3] = sx;
  o[oi + 4] = sy;
  o[oi + 5] = sz;
  o[oi + 6] = dy * sz - dz * sy;
  o[oi + 7] = dz * sx - dx * sz;
  o[oi + 8] = dx * sy - dy * sx;
}
function m3MulT(o, oi, a, ai, b, bi) {
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) T9[c * 3 + r] = a[ai + r] * b[bi + c] + a[ai + 3 + r] * b[bi + 3 + c] + a[ai + 6 + r] * b[bi + 6 + c];
  for (let i = 0; i < 9; i++) o[oi + i] = T9[i];
}
function giroEntre(o, oi, ax, ay, az, bx, by, bz) {
  const c = ax * bx + ay * by + az * bz;
  let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx;
  if (c < -0.9999) {
    o[oi] = -1;
    o[oi + 4] = -1;
    o[oi + 8] = 1;
    o[oi + 1] = o[oi + 2] = o[oi + 3] = o[oi + 5] = o[oi + 6] = o[oi + 7] = 0;
    return;
  }
  const k = 1 / (1 + c);
  o[oi] = c + x * x * k;
  o[oi + 1] = x * y * k + z;
  o[oi + 2] = x * z * k - y;
  o[oi + 3] = x * y * k - z;
  o[oi + 4] = c + y * y * k;
  o[oi + 5] = y * z * k + x;
  o[oi + 6] = x * z * k + y;
  o[oi + 7] = y * z * k - x;
  o[oi + 8] = c + z * z * k;
}
var m4 = () => {
  const m2 = new Float32Array(16);
  m2[0] = m2[5] = m2[10] = m2[15] = 1;
  return m2;
};
function m4Mul(o, a, b) {
  for (let c = 0; c < 16; c += 4) {
    const x = b[c], y = b[c + 1], z = b[c + 2], w = b[c + 3];
    T16[c] = a[0] * x + a[4] * y + a[8] * z + a[12] * w;
    T16[c + 1] = a[1] * x + a[5] * y + a[9] * z + a[13] * w;
    T16[c + 2] = a[2] * x + a[6] * y + a[10] * z + a[14] * w;
    T16[c + 3] = a[3] * x + a[7] * y + a[11] * z + a[15] * w;
  }
  o.set(T16);
  return o;
}
var T16 = new Float32Array(16);
function perspectiva(o, fovy, asp, n, f) {
  const t = 1 / Math.tan(fovy / 2);
  o.fill(0);
  o[0] = t / asp;
  o[5] = t;
  o[10] = (f + n) / (n - f);
  o[11] = -1;
  o[14] = 2 * f * n / (n - f);
  return o;
}
function orto(o, l, r, b, t, n, f) {
  o.fill(0);
  o[0] = 2 / (r - l);
  o[5] = 2 / (t - b);
  o[10] = -2 / (f - n);
  o[12] = -(r + l) / (r - l);
  o[13] = -(t + b) / (t - b);
  o[14] = -(f + n) / (f - n);
  o[15] = 1;
  return o;
}
function mirar(o, ex, ey, ez, tx, ty, tz, ux = 0, uy = 1, uz = 0) {
  let zx = ex - tx, zy = ey - ty, zz = ez - tz, l = 1 / Math.hypot(zx, zy, zz);
  zx *= l;
  zy *= l;
  zz *= l;
  let xx = uy * zz - uz * zy, xy = uz * zx - ux * zz, xz = ux * zy - uy * zx;
  l = 1 / Math.hypot(xx, xy, xz);
  xx *= l;
  xy *= l;
  xz *= l;
  const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
  o[0] = xx;
  o[1] = yx;
  o[2] = zx;
  o[3] = 0;
  o[4] = xy;
  o[5] = yy;
  o[6] = zy;
  o[7] = 0;
  o[8] = xz;
  o[9] = yz;
  o[10] = zz;
  o[11] = 0;
  o[12] = -(xx * ex + xy * ey + xz * ez);
  o[13] = -(yx * ex + yy * ey + yz * ez);
  o[14] = -(zx * ex + zy * ey + zz * ez);
  o[15] = 1;
  return o;
}
function m4Inv(o, m2) {
  const a = m2, b00 = a[0] * a[5] - a[1] * a[4], b01 = a[0] * a[6] - a[2] * a[4], b02 = a[0] * a[7] - a[3] * a[4], b03 = a[1] * a[6] - a[2] * a[5], b04 = a[1] * a[7] - a[3] * a[5], b05 = a[2] * a[7] - a[3] * a[6], b06 = a[8] * a[13] - a[9] * a[12], b07 = a[8] * a[14] - a[10] * a[12], b08 = a[8] * a[15] - a[11] * a[12], b09 = a[9] * a[14] - a[10] * a[13], b10 = a[9] * a[15] - a[11] * a[13], b11 = a[10] * a[15] - a[11] * a[14];
  const d = 1 / (b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06), r = T16;
  r[0] = (a[5] * b11 - a[6] * b10 + a[7] * b09) * d;
  r[1] = (a[2] * b10 - a[1] * b11 - a[3] * b09) * d;
  r[2] = (a[13] * b05 - a[14] * b04 + a[15] * b03) * d;
  r[3] = (a[10] * b04 - a[9] * b05 - a[11] * b03) * d;
  r[4] = (a[6] * b08 - a[4] * b11 - a[7] * b07) * d;
  r[5] = (a[0] * b11 - a[2] * b08 + a[3] * b07) * d;
  r[6] = (a[14] * b02 - a[12] * b05 - a[15] * b01) * d;
  r[7] = (a[8] * b05 - a[10] * b02 + a[11] * b01) * d;
  r[8] = (a[4] * b10 - a[5] * b08 + a[7] * b06) * d;
  r[9] = (a[1] * b08 - a[0] * b10 - a[3] * b06) * d;
  r[10] = (a[12] * b04 - a[13] * b02 + a[15] * b00) * d;
  r[11] = (a[9] * b02 - a[8] * b04 - a[11] * b00) * d;
  r[12] = (a[5] * b07 - a[4] * b09 - a[6] * b06) * d;
  r[13] = (a[0] * b09 - a[1] * b07 + a[2] * b06) * d;
  r[14] = (a[13] * b01 - a[12] * b03 - a[14] * b00) * d;
  r[15] = (a[8] * b03 - a[9] * b01 + a[10] * b00) * d;
  o.set(r);
  return o;
}
function proyecta(m2, x, y, z) {
  const w = m2[3] * x + m2[7] * y + m2[11] * z + m2[15];
  return [(m2[0] * x + m2[4] * y + m2[8] * z + m2[12]) / w, (m2[1] * x + m2[5] * y + m2[9] * z + m2[13]) / w, w];
}

// ../folixa/web/js/sombreadores.js
var COD = `vec3 dec(vec3 e){vec3 x=e*e;return x/(1.004-x);}
vec3 enc(vec3 c){return sqrt(c/(1.+c));}
`;
var RUI = `float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
`;
var LUZ = `uniform vec3 uCam,uSolD,uSolC,uSH[9],uRimD,uRimC;uniform mat4 uSomM;uniform sampler2DShadow uSom;uniform sampler2D uPano;uniform vec4 uPL[4],uPC[4];uniform vec4 uNie;uniform vec2 uNieY;uniform float uT,uSomR;
vec3 shIr(vec3 n){return max(vec3(0),uSH[0]+uSH[1]*n.y+uSH[2]*n.z+uSH[3]*n.x+uSH[4]*n.x*n.y+uSH[5]*n.y*n.z+uSH[6]*(3.*n.z*n.z-1.)+uSH[7]*n.x*n.z+uSH[8]*(n.x*n.x-n.y*n.y));}
vec3 entorno(vec3 d,float r){vec2 u=vec2(atan(d.x,-d.z)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989);return dec(textureLod(uPano,u,r*6.5).rgb);}
float sombra(vec3 p,vec3 n){vec3 q=(uSomM*vec4(p+n*.035,1.)).xyz*.5+.5;if(q.x<.002||q.y<.002||q.x>.998||q.y>.998||q.z>1.)return 1.;float a=ign(gl_FragCoord.xy)*6.2831853,s=0.,c=cos(a),d=sin(a);mat2 R=mat2(c,d,-d,c);vec2 k[6]=vec2[6](vec2(-.33,-.15),vec2(.46,.12),vec2(-.12,.62),vec2(.18,-.71),vec2(-.86,.28),vec2(.78,-.46));for(int i=0;i<6;i++)s+=texture(uSom,vec3(q.xy+R*k[i]*uSomR,q.z-.0009));return s/6.;}
float ggx(float nh,float a){float q=nh*nh*(a*a-1.)+1.;return a*a/(3.14159*q*q+1e-5);}
float vis(float nl,float nv,float a){float k=a*.5;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k)+1e-4);}
vec3 niebla(vec3 c,vec3 p){float d=distance(p,uCam);float f=(1.-exp(-d*uNie.w))*clamp(exp(-(p.y-uNieY.x)*uNieY.y),0.,1.);return mix(c,uNie.rgb,clamp(f,0.,1.));}
`;
var PIEL = `layout(location=0)in vec3 aP;layout(location=1)in uint aM;layout(location=2)in vec2 aN;layout(location=3)in vec2 aU;layout(location=4)in uvec4 aB;layout(location=5)in vec4 aW;
uniform sampler2D uHu;uniform float uFila;uniform vec3 uMn,uMx;uniform mat4 uVP;uniform vec4 uMod,uEsc;
vec3 octD(vec2 e){vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));float t=max(-n.z,0.);n.x+=n.x>=0.?-t:t;n.y+=n.y>=0.?-t:t;return normalize(n);}
void hueso(uint b,out vec4 a,out vec4 c,out vec4 d){int x=int(b)*3,y=int(uFila);a=texelFetch(uHu,ivec2(x,y),0);c=texelFetch(uHu,ivec2(x+1,y),0);d=texelFetch(uHu,ivec2(x+2,y),0);}
void piel(out vec4 r0,out vec4 r1,out vec4 r2){r0=r1=r2=vec4(0);for(int i=0;i<4;i++){float w=aW[i];if(w<=0.)continue;vec4 a,b,c;hueso(aB[i],a,b,c);r0+=a*w;r1+=b*w;r2+=c*w;}}
`;
var VS_FIG = PIEL + `out vec3 vP,vR0,vR1,vR2;out vec2 vU;flat out int vM;out vec3 vL;uniform vec4 uCapa,uEst;out float vC,vPa;
void main(){vec4 a,b,c;piel(a,b,c);{vec4 w9=vec4(equal(aB,uvec4(9u)))+vec4(equal(aB,uvec4(10u)));vPa=dot(aW,w9);}vec3 p=mix(uMn,uMx,aP);vec3 nn=octD(aN);vC=0.;
#ifdef PELO
float oj=smoothstep(.075,.165,length(vec3(p.xy,abs(p.z))-vec3(.300,1.900,.1025)));vC=(float(gl_InstanceID)+1.)*uCapa.x;p+=nn*uCapa.y*vC*oj;p.y-=uCapa.y*.35*vC*vC*oj;vC+=(1.-oj)*1.2;
#endif
vL=p;vec4 q=vec4(p,1.);vec3 w=vec3(dot(a,q),dot(b,q),dot(c,q));w*=uEsc.xyz;w.x*=uMod.w;float cg=cos(uEsc.w),sg=sin(uEsc.w);w=vec3(cg*w.x+sg*w.z,w.y,-sg*w.x+cg*w.z);
vec3 f=vec3(uMod.w,1.,1.);if(uEst.w>.001){vec3 nw=normalize(vec3(dot(a.xyz,nn),dot(b.xyz,nn),dot(c.xyz,nn))*f);float hh=fract(sin(dot(floor(p.yzx*11.),vec3(12.99,78.23,37.7)))*43758.5);w-=uEst.xyz*max(0.,-dot(nw,uEst.xyz)/uEst.w)*(.30+.70*hh);}   // estirón: la parte de atrás se queda atrás
vR0=vec3(a.x,b.x,c.x)*f;vR1=vec3(a.y,b.y,c.y)*f;vR2=vec3(a.z,b.z,c.z)*f;mat3 G=mat3(cg,0.,-sg,0.,1.,0.,sg,0.,cg);vR0=G*vR0;vR1=G*vR1;vR2=G*vR2;
vP=w+uMod.xyz;vU=aU;vM=int(aM&255u);gl_Position=uVP*vec4(vP,1.);}`;
var VS_FIGS = PIEL + `void main(){vec4 a,b,c;piel(a,b,c);vec4 q=vec4(mix(uMn,uMx,aP),1.);vec3 w=vec3(dot(a,q),dot(b,q),dot(c,q))*uEsc.xyz;w.x*=uMod.w;float cg=cos(uEsc.w),sg=sin(uEsc.w);w=vec3(cg*w.x+sg*w.z,w.y,-sg*w.x+cg*w.z);gl_Position=uVP*vec4(w+uMod.xyz,1.);}`;
var FS_NADA = `void main(){}`;
var FS_FIG = COD + RUI + LUZ + `in vec3 vP,vR0,vR1,vR2,vL;in vec2 vU;flat in int vM;in float vC,vPa;out vec4 o;uniform sampler2D uA,uN,uO;uniform sampler3D uP3;uniform vec4 uFl,uAu,uTi;uniform vec3 uFocD,uFocC;uniform float uDis,uLeve,uDet,uPar;uniform vec4 uLin;
void main(){
#ifdef PELO
if(vM!=8)discard;float d3=mix(texture(uP3,vL*4.6).r,texture(uP3,vL*10.).r,smoothstep(.0052,.0022,length(fwidth(vL))));float lar=texture(uP3,vL*.9+.3).g;float al=vC/(.55+.75*lar);if(d3<.30+.62*al)discard;
#endif
vec3 a=texture(uA,vU).rgb;vec3 t=texture(uN,vU).xyz*2.-1.;vec3 q=texture(uO,vU).xyz;
if(vM==9){vec2 b=vec2(vU.x*2.-1.,vU.y);t=normalize(vec3(1.,(b.y-.5)*1.1,-b.x*.6));q=vec3(.62,.36,0.);a=mix(vec3(.060,.008,.010),vec3(.46,.075,.065),smoothstep(.60,.80,b.y+.12*b.x*b.x)*smoothstep(.80,.50,abs(b.x)));   // boca por dentro: lengua y dientes
float k=abs(fract(b.x*3.2)-.5),y=b.y+.10*b.x*b.x+.05*smoothstep(.36,.5,k),d=smoothstep(.40,.35,y)*smoothstep(.86,.74,abs(b.x));a=mix(a,vec3(.80,.74,.62)*(1.-.55*smoothstep(.42,.5,k)),d);q.x=mix(q.x,.85,d);q.y=mix(q.y,.22,d);}
vec3 N=normalize(vR0*t.x+vR1*t.y+vR2*t.z);float ao=mix(q.x,max(q.x,.82),smoothstep(.45,.9,vPa)*uPar),ro=q.y,me=0.,em=0.;if(q.z>.5&&(vM==7||vM==5||vM==1))em=(q.z-.5)*2.;else me=clamp(q.z/.45,0.,1.);if(vM!=4&&vM!=1&&vM!=2&&vM!=6)me=0.;
if(vM==8)a=mix(a,vec3(.330,.158,.055)*(.75+2.6*a.r),smoothstep(.45,.9,vPa)*uPar);a*=.9;a=mix(a,a*uTi.rgb*2.,uTi.a*step(.5,float(vM==1||vM==2)));
#ifndef PELO
{float px=length(fwidth(vL)),de=uDet*smoothstep(.0042,.0011,px);if(de>.02&&vM!=5&&vM!=7&&vM!=9){float h=0.;   // de cerca aparece lo menudo: poros, trama, vetas y arañazos
if(vM==0){float po=texture(uP3,vL*13.).r,g=texture(uP3,vL*4.3).g;h=-.00075*smoothstep(.35,.95,po)+.0004*g;ro=clamp(ro+.16*(g-.5)-.10*po,.18,1.);a*=1.+.10*(g-.5);a.r*=1.+.05*(po-.4);}
else if(vM==1){vec2 k=vec2(vL.x+vL.z*.7,vL.y+vL.z*.25)*1500.;float w=sin(k.x)*sin(k.y),g=texture(uP3,vL*7.).b,m=smoothstep(.0011,.0005,px);h=.00035*w*m+.0006*texture(uP3,vL*9.).g;a*=1.+.16*(g-.5)+.10*w*m;ro=clamp(ro+.12*(g-.5),.3,1.);}
else if(vM==3){float v1=texture(uP3,vec3(vL.x*15.,vL.y*1.3,vL.z*15.)).g,v2=texture(uP3,vec3(vL.x*31.,vL.y*2.1,vL.z*31.)).b;h=.0016*v1+.0007*v2;a*=.80+.42*v1*(.7+.6*v2);ao*=.75+.35*v1;}
else if(vM==4){float v1=texture(uP3,vec3(vL.x*3.,vL.y*21.,vL.z*9.)).b,v2=texture(uP3,vL*5.).g;ro=clamp(ro+.20*(v2-.5)+.14*(v1-.5),.06,1.);h=.00016*v1;a*=.92+.16*v2;}
else{float v1=texture(uP3,vL*17.).r,v2=texture(uP3,vL*5.).g;h=-.0009*smoothstep(.4,.9,v1)+.0006*v2;a*=.90+.20*v2;ro=clamp(ro+.18*(v2-.5),.2,1.);}
vec3 d1=dFdx(vP),d2=dFdy(vP);vec3 r1=cross(d2,N),r2=cross(N,d1);float dd=dot(d1,r1);vec3 gg=sign(dd)*(dFdx(h)*r1+dFdy(h)*r2);N=normalize(abs(dd)*N-gg*de*.9);}}
#endif
#ifdef PELO
float vc=min(vC,1.);ao*=.35+.75*vc;a*=.62+.75*vc;N=normalize(N+.35*(vec3(texture(uP3,vL*7.).rgb)-.5));
#endif
vec3 V=normalize(uCam-vP);float nv=clamp(dot(N,V),.02,1.);float al2=max(ro*ro,.02);vec3 F0=mix(vec3(.04),a,me);if(vM==5)F0=vec3(.05);vec3 dc=a*(1.-me)*.3183;vec3 aoc=pow(vec3(ao),1.-.5*a);
float sh=sombra(vP,N);float nl=dot(N,uSolD);vec3 dif;
if(vM==0||vM==3||vM==8)dif=smoothstep(vec3(-.42,-.20,-.14),vec3(1.05,1.,.98),vec3(nl))*mix(vec3(1.),vec3(sh),.92);else if(vM==1)dif=vec3(clamp((nl+.18)/1.18,0.,1.)*sh);else dif=vec3(max(nl,0.)*sh);
vec3 L=uSolD,H=normalize(L+V);float nlp=max(nl,0.),nh=max(dot(N,H),0.),vh=max(dot(V,H),0.);vec3 F=F0+(1.-F0)*pow(1.-vh,5.);float sp=ggx(nh,al2)*vis(nlp+1e-3,nv,al2)*nlp*sh;
vec3 c=uSolC*(dc*dif*mix(vec3(1.),aoc,.45)+F*min(sp,14.));
vec3 ir=shIr(N);c+=dc*ir*aoc*1.;vec3 R=reflect(-V,N);vec3 Fe=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);float occ=clamp(pow(nv+ao,exp2(-16.*al2-1.))-1.+ao,0.,1.);c+=entorno(R,ro)*Fe*occ*mix(1.,.55,ro);
if(me>.3){float b1=smoothstep(-.15,.95,dot(R,uFocD));b1*=b1;float b2=smoothstep(.42,.95,dot(R,uRimD)),hz=smoothstep(-.20,.10,R.y)*smoothstep(.80,.22,R.y);c+=Fe*occ*(uFocC*.26*b1+uRimC*.17*b2+(uFocC+uRimC)*.040*hz+uFocC*.030);}   // focos de estudio: que el metal no se quede negro de noche
if(vM==1||vM==8){float sn=pow(1.-nv,3.5);c+=a*sn*(ir*.22+uSolC*.05*sh)*ao;}
if(vM==3){vec3 T=normalize(cross(N,cross(vec3(0.,1.,0.),N))+.15*N);float th=dot(T,H);float s1=pow(sqrt(max(1.-th*th,0.)),70.);c+=uSolC*s1*sh*.10*(a+.25)*max(nl+.3,0.);}
for(int i=0;i<4;i++){if(uPC[i].w<=0.)continue;vec3 D=uPL[i].xyz-vP;float d=length(D);float at=max(0.,1.-d/uPL[i].w);at*=at/(1.+.35*d*d);if(at<=0.)continue;D/=d;float n1=max(dot(N,D),0.);vec3 h=normalize(D+V);float s2=ggx(max(dot(N,h),0.),max(al2,.06))*vis(n1+1e-3,nv,al2)*n1;c+=uPC[i].rgb*at*(dc*(n1*.85+.15)*3.+F0*min(s2,8.));}
{float n1=dot(N,uFocD);vec3 h=normalize(uFocD+V);vec3 k=vM==0||vM==3||vM==8?smoothstep(vec3(-.40,-.22,-.16),vec3(1.05),vec3(n1)):vec3(clamp((n1+.12)/1.12,0.,1.));float s3=ggx(max(dot(N,h),0.),max(al2,.03))*vis(max(n1,0.)+1e-3,nv,max(al2,.03))*max(n1,0.);c+=uFocC*(dc*k*aoc+F0*min(s3,7.));}
float fr=pow(1.-nv,2.6);c+=uRimC*fr*smoothstep(-.25,.65,dot(N,uRimD))*(.35+.65*ao)*(.25+a)*(vM==5?.2:1.);
c+=a*em*22.*uLeve;
c=mix(c,uFl.rgb,uFl.a*(.55+.45*fr));float ay=vn(vP.xy*5.+vec2(0.,-uT*3.));c+=uAu.rgb*uAu.a*(pow(1.-nv,1.8)*(1.2+1.3*ay)+.07);
if(uDis>0.){float dn=fb(vL.xy*9.+vL.z*7.);if(dn<uDis)discard;c+=uAu.rgb*6.*smoothstep(uDis+.07,uDis,dn);}
c=niebla(c,vP);o=vec4(c,distance(vP,uCam));}`;
var FS_BAJA = `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uPx;uniform float uPri,uUm;
vec3 lee(vec2 u){vec3 c=min(texture(uX,u).rgb,vec3(60.));return c;}
void main(){vec2 p=uPx;vec3 a=lee(v+p*vec2(-1,-1)),b=lee(v+p*vec2(1,-1)),c=lee(v+p*vec2(-1,1)),d=lee(v+p*vec2(1,1)),e=lee(v);vec3 f=lee(v+p*vec2(-2,0)),g=lee(v+p*vec2(2,0)),h=lee(v+p*vec2(0,-2)),i=lee(v+p*vec2(0,2));
if(uPri>.5){
#define K(x) (1./(1.+max(x.r,max(x.g,x.b))))
float wa=K(a),wb=K(b),wc=K(c),wd=K(d),we=K(e)*2.;vec3 s=(a*wa+b*wb+c*wc+d*wd+e*we)/(wa+wb+wc+wd+we);float m=max(s.r,max(s.g,s.b));float k=clamp(m-uUm+.35,0.,.7);k=k*k/(1.4+1e-4);s*=max(k,m-uUm)/max(m,1e-4);o=vec4(max(s,vec3(0)),1.);}
else o=vec4(e*.2+(a+b+c+d)*.15+(f+g+h+i)*.05,1.);}`;
var FS_SUBE = `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uPx;uniform float uK;void main(){vec2 p=uPx;vec3 s=texture(uX,v).rgb*4.;s+=(texture(uX,v+vec2(p.x,0)).rgb+texture(uX,v-vec2(p.x,0)).rgb+texture(uX,v+vec2(0,p.y)).rgb+texture(uX,v-vec2(0,p.y)).rgb)*2.;s+=texture(uX,v+p).rgb+texture(uX,v-p).rgb+texture(uX,v+vec2(p.x,-p.y)).rgb+texture(uX,v+vec2(-p.x,p.y)).rgb;o=vec4(s*uK/16.,1.);}`;
var FS_RAYOS = RUI + `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uSol;uniform float uAsp,uPaso;void main(){vec2 d=(uSol-v)*uPaso;vec3 s=vec3(0);float w=1.,t=0.;vec2 p=v;for(int i=0;i<10;i++){s+=texture(uX,p).rgb*w;t+=w;w*=.93;p+=d;}o=vec4(s/t,1.);}`;
var FS_MASC = `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uSol;uniform float uAsp,uLej;void main(){vec4 c=texture(uX,v);float far=smoothstep(uLej*.5,uLej,c.a);vec2 q=(v-uSol)*vec2(uAsp,1.);float g=exp(-dot(q,q)*5.);o=vec4(min(c.rgb,vec3(6.))*far*g,1.);}`;
var FS_PDC1 = `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uPx;uniform vec4 uF;float coc(float d){return clamp((d-uF.x)/uF.y,0.,1.)*uF.z+clamp((uF.w-d)/(uF.w*.45),0.,1.)*uF.z;}
void main(){vec4 s=vec4(0);for(int i=0;i<4;i++){vec4 c=texture(uX,v+uPx*(vec2(float(i&1),float(i>>1))-.5));float k=coc(c.a);s+=vec4(min(c.rgb,vec3(24.))*k,k);}o=s*.25;}`;
var FS_PDC2 = `in vec2 v;out vec4 o;uniform sampler2D uX;uniform vec2 uPx;uniform float uR;void main(){vec4 s=texture(uX,v);float k0=s.a;float R=uR;for(int i=0;i<18;i++){float f=(float(i)+.5)/18.;float a=float(i)*2.3999632;s+=texture(uX,v+vec2(cos(a),sin(a))*sqrt(f)*R*uPx);}s/=19.;o=vec4(s.rgb/max(s.a,1e-3),s.a);}`;
var FS_FIN = RUI + `in vec2 v;out vec4 o;uniform sampler2D uX,uB,uR,uD;uniform vec2 uPx;uniform float uT,uAsp,uBK,uRK,uDK,uExp,uSat,uCon,uVin,uGra,uCA,uRB,uBN,uNeg,uVel,uFX;uniform vec2 uRC;uniform vec3 uLift,uGam,uGai,uSoT,uSoL;uniform vec4 uOn[4],uFun;uniform mat4 uInv;uniform vec3 uCam,uTin;
vec3 aces(vec3 x){const mat3 A=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.4329510)+.238081;return clamp(B*(a/b),0.,1.);}
vec3 lee(vec2 u){vec3 c=texture(uX,u).rgb;if(uDK>0.){vec4 d=texture(uD,u);c=mix(c,d.rgb,smoothstep(.04,.42,d.a*uDK));}return c;}
#ifdef FXAA
float lu(vec3 c){return dot(c/(1.+c),vec3(.299,.587,.114));}
vec3 suave(vec2 u){vec3 m=lee(u);vec3 a=lee(u+vec2(-1,-1)*uPx),b=lee(u+vec2(1,-1)*uPx),c=lee(u+vec2(-1,1)*uPx),d=lee(u+vec2(1,1)*uPx);float A=lu(a),B=lu(b),C=lu(c),D=lu(d),M=lu(m);float mn=min(M,min(min(A,B),min(C,D))),mx=max(M,max(max(A,B),max(C,D)));if(mx-mn<max(.045,mx*.12))return m;vec2 g=vec2(-((A+B)-(C+D)),(A+C)-(B+D));float r=1./(min(abs(g.x),abs(g.y))+max((A+B+C+D)*.03125,.0078));g=clamp(g*r,-8.,8.)*uPx;vec3 p=.5*(lee(u+g*(-.16667))+lee(u+g*.16667));vec3 q=p*.5+.25*(lee(u-g*.5)+lee(u+g*.5));float Q=lu(q);return Q<mn||Q>mx?p:q;}
#else
vec3 suave(vec2 u){return lee(u);}
#endif
void main(){vec2 u=v;vec2 as=vec2(uAsp,1.);float cr=0.;
for(int i=0;i<4;i++){if(uOn[i].w==0.)continue;vec2 d=(u-uOn[i].xy)*as;float l=length(d),w=.035+uOn[i].z*.16;float k=(l-uOn[i].z)/w;float f=exp(-k*k*4.)*uOn[i].w;u-=normalize(d+1e-5)/as*f*k*.9;cr+=abs(f)*.5;}
vec2 c0=u-.5;float r2=dot(c0*as,c0*as);vec3 c;float ca=uCA*(.15+r2*2.)+cr*.10;
if(uRB>.001){c=vec3(0);vec2 d=(uRC-u)*uRB;float j=ign(gl_FragCoord.xy);for(int i=0;i<8;i++){float f=(float(i)+j)/8.;c+=lee(u+d*f);}c/=8.;}else if(ca>.0004){vec2 e=c0*ca*.016;vec3 c1=lee(u+e),c2=lee(u+e*.5),c3=suave(u),c4=lee(u-e*.5),c5=lee(u-e);c=vec3((c1.r*1.2+c2.r*1.2+c3.r*.6)/3.,(c2.g*.7+c3.g*1.6+c4.g*.7)/3.,(c5.b*1.2+c4.b*1.2+c3.b*.6)/3.);}else c=suave(u);
vec3 bl=texture(uB,u).rgb;c+=bl*uBK+texture(uR,u).rgb*uRK*uSoL;
if(uVel>.001){vec2 d=(u-uRC)*as;float a=atan(d.y,d.x),l=length(d);float s=h21(vec2(floor(a*46.),floor(uT*18.)));float k=smoothstep(.62,1.,s)*smoothstep(.22,.62,l+.12*s)*uVel;c=mix(c,vec3(3.2),k*.75);}
c=mix(c,uFun.rgb,uFun.a);c*=uExp*(1.-uVin*smoothstep(.12,.95,r2));c=aces(c);c=pow(c,vec3(.45454));
c=c*uGai+uLift*(1.-c);c=pow(max(c,0.),uGam);float l=dot(c,vec3(.2126,.7152,.0722));c+=uSoT*(1.-smoothstep(0.,.5,l));c=mix(vec3(l),c,uSat);c=(c-.5)*uCon+.5;
if(uBN>0.){   // viñeta de impacto: fondo plano con líneas de acción y luchadores a tinta
vec4 h=uInv*vec4(v*2.-1.,1.,1.);vec3 rd=normalize(h.xyz/h.w-uCam);float z=texture(uX,v).a;vec3 P=uCam+rd*z;float m=smoothstep(-1.45,-1.1,P.z)*smoothstep(2.9,2.5,P.z)*step(z,120.);
float g=0.;for(int i=0;i<8;i++){float an=float(i)*.7854;g+=dot(min(texture(uX,v+vec2(cos(an),sin(an))*uPx*(1.2+1.3*float(i&1))).rgb,vec3(8.)),vec3(.28,.58,.14));}g*=.125*uExp;g=g/(1.+g);
vec2 d=(v-uRC)*as;float an=atan(d.y,d.x)*7.32+uNeg*1.7,r=length(d);float i0=floor(an),f=abs(fract(an)-.5)*2.,s1=h21(vec2(i0,3.+uNeg)),s2=h21(vec2(i0,8.+uNeg));float w=clamp((r-.10-.42*s2)*(.9+1.6*s1),0.,.92)*step(.30,s1);float li=smoothstep(w+.03/max(r,.05)*.35,w-.01,f)*step(.002,w);
vec3 fo=uNeg>.5?mix(uTin,vec3(1.,.985,.94),li):mix(vec3(.025,.02,.035),uTin,li);float q=smoothstep(.235,.265,g),q2=smoothstep(.50,.54,g);
vec3 ti=uNeg>.5?mix(vec3(.02,.015,.03),mix(uTin*.55,vec3(1.),q2),q):mix(vec3(.03,.025,.04),mix(uTin,vec3(1.,.985,.94),q2),smoothstep(.13,.16,g));c=mix(c,mix(fo,ti,m),uBN);l=.5;}
uvec3 gz=uvec3(gl_FragCoord.xy,uint(uT*24.))*1664525u+1013904223u;gz.x+=gz.y*gz.z;gz.y+=gz.z*gz.x;gz.z+=gz.x*gz.y;gz^=gz>>16u;gz.x+=gz.y*gz.z;gz.y+=gz.z*gz.x;c+=(float(gz.x>>8u)+float(gz.y>>8u)-16777216.)/16777216.*.5*uGra*(1.2-l);o=vec4(clamp(c,0.,1.),1.);}`;
var VS_PAR = `layout(location=0)in vec4 iP;layout(location=1)in vec4 iC;layout(location=2)in vec4 iD;uniform mat4 uVP;uniform vec3 uDer,uArr;out vec2 v;out vec4 vC;flat out vec4 vD;out vec3 vW;
void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;v=q;vC=iC;vD=iD;float a=iD.x,c=cos(a),s=sin(a);vec2 e=vec2(iD.y,1.)*q*iP.w;vec2 r=vec2(c*e.x-s*e.y,s*e.x+c*e.y);bool su=iD.z>10.5&&iD.z<11.5;vec3 p=iP.xyz+(su?vec3(1.,0.,0.):uDer)*r.x+(su?vec3(0.,0.,-1.):uArr)*r.y;vW=p;gl_Position=uVP*vec4(p,1.);}`;
var FS_PAR = COD + RUI + `in vec2 v;in vec4 vC;flat in vec4 vD;in vec3 vW;out vec4 o;uniform sampler2D uAt;uniform float uT,uSu;uniform vec3 uAmb;
void main(){int t=int(vD.z+.5);vec2 u=(vec2(float(t&3),float(t>>2))+v*.485+.5)*.25;vec4 s=texture(uAt,u);float ad=vD.w;float al=s.a*vC.a;if(uSu>-90.&&ad<.5)al*=smoothstep(uSu-.02,uSu+.35,vW.y);vec3 c=vC.rgb;if(ad<.5)c*=uAmb*(.45+.9*s.r);else c*=s.rgb*1.;if(al<.003)discard;o=vec4(c*al,al*(1.-ad));}`;
var VS_EST = `layout(location=0)in vec3 aP;layout(location=1)in vec3 aU;layout(location=2)in vec4 aC;uniform mat4 uVP;out vec3 v;out vec4 vC;void main(){v=aU;vC=aC;gl_Position=uVP*vec4(aP,1.);}`;
var FS_EST = RUI + `in vec3 v;in vec4 vC;out vec4 o;uniform float uT;void main(){if(v.z<-.5){float q=1.-abs(v.y*2.-1.);float a=q*q*(3.-2.*q)*vC.a;o=vec4(vC.rgb*a,min(a,1.)*.25);return;}float n=vn(vec2(v.x*7.-uT*5.,v.y*5.+v.z*9.));float e=smoothstep(0.,.18,v.y)*smoothstep(1.,.62,v.y);float f=pow(v.x,1.35);float cu=smoothstep(.72,1.,v.y+.10*n);float a=f*(e*(.35+.75*n)+cu*1.1*smoothstep(1.02,.93,v.y))*vC.a;vec3 c=mix(vC.rgb,vec3(1.)*max(vC.r,max(vC.g,vC.b)),cu*.75*f);o=vec4(c*a,a*.25);}`;
var VS_SU = `uniform mat4 uVP;out vec3 vP;void main(){vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;vP=vec3(q.x*14.,0.,q.y*5.);gl_Position=uVP*vec4(vP,1.);}`;
var FS_SU = COD + RUI + LUZ + `in vec3 vP;out vec4 o;void main(){vec2 g=abs(fract(vP.xz)-.5);float l=smoothstep(.47,.5,max(g.x,g.y));vec3 a=mix(vec3(.32,.30,.28),vec3(.12),l);float s=sombra(vP,vec3(0,1,0));vec3 c=a*.3183*(uSolC*max(uSolD.y,0.)*s+shIr(vec3(0,1,0)));o=vec4(c,distance(vP,uCam));}`;
var FS_ATL = RUI + `in vec2 v;out vec4 o;
float seg(vec2 p,vec2 a,vec2 b){vec2 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.));}
void main(){vec2 g=v*4.;int t=int(floor(g.x))+4*int(floor(g.y));vec2 p=fract(g)*2.-1.;p*=1.02;float r=length(p),a=atan(p.y,p.x);vec3 c=vec3(1.);float k=0.;
if(t<4){float n=fb(p*1.7+float(t)*7.3),m=fb(p*4.1+float(t)*3.1+n);float d=r+(.5-n)*.85+(.5-m)*.28;k=smoothstep(.92,.25,d);float s=clamp(.5+.55*(m-.5)*2.+.35*(p.y-p.x*.4),0.,1.);c=vec3(s);}
else if(t==4)k=pow(max(0.,1.-r),2.2);
else if(t==5){float s=max(pow(max(0.,1.-abs(p.x)*9.),2.)*max(0.,1.-abs(p.y)),pow(max(0.,1.-abs(p.y)*9.),2.)*max(0.,1.-abs(p.x)));vec2 q=mat2(.707,.707,-.707,.707)*p;s=max(s,.7*max(pow(max(0.,1.-abs(q.x)*11.),2.)*max(0.,1.-abs(q.y)*1.6),pow(max(0.,1.-abs(q.y)*11.),2.)*max(0.,1.-abs(q.x)*1.6)));k=s+pow(max(0.,1.-r*1.6),3.);}
else if(t==6)k=smoothstep(1.,.0,abs(p.y)*(1.+7.*smoothstep(-.6,1.,p.x)))*smoothstep(1.,.55,abs(p.x));
else if(t==7){float w=.10+.04*vn(vec2(a*5.,1.));k=exp(-pow((r-.80)/w,2.)*3.)+.18*smoothstep(.82,.3,r)*step(r,.84);}
else if(t==8){float n=vn(vec2(a*3.2+9.,2.))*.6+vn(vec2(a*9.,5.))*.4;float s=pow(abs(sin(a*7.+n*4.)),10.);k=smoothstep(1.,.1,r/(.45+.55*n+.25*s))*(.35+.8*s)+pow(max(0.,1.-r*1.9),2.)*1.4;}
else if(t==9){vec2 q=p;q.y+=.25*q.x*q.x-.05;float w=.34*sqrt(max(0.,1.-q.x*q.x*1.05));k=smoothstep(w,w-.08,abs(q.y))*step(abs(p.x),.97);c=vec3(.55+.45*smoothstep(.02,.08,abs(q.y)));c*=.8+.2*p.y;}
else if(t==10){vec2 q=p;q.y*=1.+.35*q.y;k=smoothstep(.62,.50,length(q));float h=smoothstep(.5,.1,length(q-vec2(-.18,.24)));c=vec3(.35+.9*h+.5*smoothstep(.3,.6,length(q)));k*=.55+.45*max(h,smoothstep(.28,.58,length(q)));}
else if(t==11){float n=1.;for(int i=0;i<7;i++){float b=float(i)*.897+.4*h21(vec2(float(i),3.));vec2 e=vec2(cos(b),sin(b)),q=vec2(0);for(int j=0;j<4;j++){vec2 s=q+(e+.75*(vec2(h21(vec2(float(i*7+j),1.)),h21(vec2(float(i*7+j),2.)))-.5))*.27;n=min(n,seg(p,q,s)-.030*(1.-float(j)*.24));q=s;}}k=smoothstep(.022,-.012,n);c=vec3(.0);}
else if(t==12){float n=1.;vec2 q=vec2(0,1.);for(int j=0;j<9;j++){vec2 s=vec2((h21(vec2(float(j),8.))-.5)*.75,1.-float(j+1)*.222);n=min(n,seg(p,q,s));q=s;}k=exp(-n*26.)+.35*exp(-n*7.);k*=smoothstep(1.,.7,abs(p.x));}
else if(t==13){float an=a+r*2.6;float s=.5+.5*sin(an*3.+fb(p*3.)*3.);k=smoothstep(1.,.55,r)*smoothstep(.12,.4,r)*(.25+.75*s);c=vec3(.6+.5*s);}
else if(t==14){vec2 q=abs(p);float s=max(q.x*.9+q.y*.45,q.y);k=smoothstep(.72,.62,s);c=vec3(.5+.5*step(p.y,p.x*.6)+.25*step(.2,p.y));}
else {float s=.55+.32*cos(a*5.);k=smoothstep(s+.05,s-.05,r);c=mix(vec3(1.,.95,.7),vec3(1.),smoothstep(.1,.22,r));}
o=vec4(c,clamp(k,0.,1.));}`;

// ../folixa/web/js/figura.js
var B = { ROOT: 0, PELV: 1, SP1: 2, SP2: 3, NECK: 4, HEAD: 5, JAW: 6, BRL: 7, BRR: 8, LDL: 9, LDR: 10, EYL: 11, EYR: 12, CLL: 13, UAL: 14, FAL: 15, HAL: 16, F1L: 17, F2L: 18, THL: 19, CLR: 20, UAR: 21, FAR: 22, HAR: 23, F1R: 24, F2R: 25, THR: 26, LGL: 27, SHL: 28, FTL: 29, TOL: 30, LGR: 31, SHR: 32, FTR: 33, TOR: 34, WPR: 35, WPL: 36, X0: 37 };
var NP = 50;
var MAXH = 72;
var X = B.X0;
var sk = (b, r) => [30, 90, 150, 210, 270, 330].map((a, i) => ({ b: [b + i * 3, b + i * 3 + 1, b + i * 3 + 2], t: [Math.cos(a * G2R) * r, 0.08, -Math.sin(a * G2R) * r], k: 0.1, d: 0.9, g: 6e-3, falda: 1 }));
var FIS = {
  // cadenas con física: huesos, punta en reposo, rigidez, freno y peso
  pelayo: { c: [{ b: [X, X + 1, X + 2, X + 3], t: [-0.34, 0.18, 0] }, { b: [X + 4, X + 5, X + 6, X + 7], t: [-0.29, 0.18, -0.34] }, { b: [X + 8, X + 9, X + 10, X + 11], t: [-0.29, 0.18, 0.34] }].map((o) => ({ ...o, k: 0.035, d: 0.94, g: 75e-4, capa: 1 })), punta: [1.21, 0, 0], armaL: 0 },
  trasgu: { c: [{ b: [X, X + 1, X + 2, X + 3], t: [-0.39, 1.245, -0.13], k: 0.12, d: 0.9, g: 55e-4 }, { b: [X + 4], t: [-0.07, 1.144, -0.437], k: 0.3, d: 0.84, g: 1e-3 }, { b: [X + 5], t: [-0.07, 1.144, 0.437], k: 0.3, d: 0.84, g: 1e-3 }, { b: [X + 6], t: [-0.175, 0.365, -0.11], k: 0.25, d: 0.85, g: 3e-3 }, { b: [X + 7], t: [-0.175, 0.365, 0.11], k: 0.25, d: 0.85, g: 3e-3 }], punta: [0.62, 0, 0] },
  mineru: { c: [{ b: [X, X + 1], t: [0.25, 1, 0], k: 0.18, d: 0.88, g: 4e-3 }, { b: [X + 2], t: [-0.1, 0.7, -0.2], k: 0.4, d: 0.85, g: 2e-3 }, { b: [X + 3], t: [0.07, 0.72, 0.215], k: 0.25, d: 0.88, g: 4e-3 }], punta: [0.84, 0, 0], armaL: -0.2 },
  xana: { c: [...sk(X, 0.39), { b: [X + 18, X + 19, X + 20, X + 21], t: [-0.21, 0.7, 0], k: 0.05, d: 0.93, g: 6e-3, pelo: 1 }, { b: [X + 22, X + 23, X + 24], t: [0.12, 1.06, -0.15], k: 0.1, d: 0.9, g: 5e-3 }, { b: [X + 25, X + 26, X + 27], t: [0.12, 1.06, 0.15], k: 0.1, d: 0.9, g: 5e-3 }], punta: [0.12, 0, 0] },
  nuberu: { c: [...sk(X, 0.39), { b: [X + 18, X + 19, X + 20, X + 21], t: [0.195, 1.02, 0], k: 0.1, d: 0.9, g: 5e-3 }, { b: [X + 22, X + 23], t: [-0.27, 2.28, -0.08], k: 0.28, d: 0.86, g: 3e-3 }], punta: [1.045, 0, 0], armaL: 0.3 },
  cosas: { c: [], punta: [0, 0, 0] },
  osu: { c: [{ b: [X], t: [0.06, 2.18, -0.26], k: 0.45, d: 0.8, g: 1e-3 }, { b: [X + 1], t: [0.06, 2.18, 0.26], k: 0.45, d: 0.8, g: 1e-3 }, { b: [X + 2, X + 3], t: [-0.27, 0.66, -0.27], k: 0.08, d: 0.92, g: 7e-3 }], punta: [0.1, 0, 0] }
};
var BOCA = { pelayo: [0.172, 1.601, 0.05, 0], xana: [0.172, 1.4455, 0.044, 7.1] };
function conBoca(m2, bin, piezas) {
  const [fr, ym, w, ri] = BOCA[m2.n], F = 7, C2 = 9, nv = F * C2, ni = (F - 1) * (C2 - 1) * 6, B1 = m2.nv * 24, B2 = nv * 24, q2 = new Uint8Array(B1 + B2 + (m2.ni + ni) * 2);
  q2.set(new Uint8Array(bin, 0, B1));
  q2.set(new Uint8Array(bin, B1, m2.ni * 2), B1 + B2);
  const H = new Uint16Array(q2.buffer), N2 = new Int16Array(q2.buffer), I = new Uint16Array(q2.buffer, B1 + B2);
  for (let f = 0, i = m2.nv; f < F; f++) for (let c = 0; c < C2; c++, i++) {
    const v = f / (F - 1), u = c / (C2 - 1) * 2 - 1, z = u * w, j = smooth(0.1, 0.9, v), p = [fr + 3e-3 - 5e-3 * v - 4.6 * z * z - 0.011 * Math.sin(Math.PI * v) * (1 - u * u), ym + 0.012 - 0.026 * v + ri * z * z, z];
    for (let k = 0; k < 3; k++) H[i * 12 + k] = Math.round((p[k] - m2.mn[k]) / (m2.mx[k] - m2.mn[k]) * 65535);
    H[i * 12 + 3] = 9 | piezas << 8;
    N2[i * 12 + 4] = 32767;
    N2[i * 12 + 5] = 0;
    H[i * 12 + 6] = (u + 1) / 2 * 65535;
    H[i * 12 + 7] = v * 65535;
    q2.set([5, 6, 0, 0, Math.round((1 - j) * 255), Math.round(j * 255), 0, 0], i * 24 + 16);
  }
  let n = m2.ni;
  for (let f = 0; f < F - 1; f++) for (let c = 0; c < C2 - 1; c++) {
    const a = m2.nv + f * C2 + c;
    for (const k of [a, a + 1, a + C2, a + 1, a + C2 + 1, a + C2]) I[n++] = k;
  }
  m2.nv += nv;
  m2.ni += ni;
  return q2.buffer;
}
var smooth = (a, b, x) => {
  x = lim((x - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
var cache = {};
function cargaModelo(n, prog2) {
  return cache[n] || (cache[n] = (async () => {
    let [info, bin, a, nm, o] = await Promise.all([bajaJSON(n + ".json"), bajaBin(n + ".bin"), bajaImg(n + "_a.webp"), bajaImg(n + "_n.webp"), bajaImg(n + "_o.webp")]);
    const m2 = { n, nv: info.nv, ni: info.ni, mn: info.mn, mx: info.mx, alto: info.height, nb: info.bones.length, par: info.bones.map((b) => b[1]), r: new Float32Array(info.bones.flatMap((b) => b.slice(2))), nombres: info.bones.map((b) => b[0]), fis: FIS[n] || { c: [], punta: [0.1, 0, 0] } };
    const np = info.pieces.length + (BOCA[n] ? 1 : 0);
    if (BOCA[n]) bin = conBoca(m2, bin, np - 1);
    m2.ta = deImagen(a, { srgb: true });
    m2.tn = deImagen(nm);
    m2.to = deImagen(o);
    const v = gl.createVertexArray();
    gl.bindVertexArray(v);
    buf(new Uint8Array(bin, 0, m2.nv * 24));
    const A2 = (i, c, t, nrm, s, of) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, c, t, nrm, s, of);
    };
    A2(0, 3, gl.UNSIGNED_SHORT, true, 24, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribIPointer(1, 1, gl.UNSIGNED_SHORT, 24, 6);
    A2(2, 2, gl.SHORT, true, 24, 8);
    A2(3, 2, gl.UNSIGNED_SHORT, true, 24, 12);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribIPointer(4, 4, gl.UNSIGNED_BYTE, 24, 16);
    A2(5, 4, gl.UNSIGNED_BYTE, true, 24, 20);
    buf(new Uint16Array(bin, m2.nv * 24, m2.ni), gl.ELEMENT_ARRAY_BUFFER);
    gl.bindVertexArray(null);
    m2.vao = v;
    {
      const I = new Uint16Array(bin, m2.nv * 24, m2.ni), U = new Uint16Array(bin, 0, m2.nv * 12);
      let a2 = -1, z = -1;
      for (let i = 0; i < m2.ni; i += 3) if ((U[I[i] * 12 + 3] & 255) === 8) {
        if (a2 < 0) a2 = i;
        z = i + 3;
      }
      if (n === "osu") m2.pelo = [a2, z - a2, 0.085];
    }
    {
      const I = new Uint16Array(bin, m2.nv * 24, m2.ni), U = new Uint16Array(bin, 0, m2.nv * 12);
      m2.trozo = Array.from({ length: np }, () => [1e9, 0]);
      for (let i = 0; i < m2.ni; i++) {
        const q2 = m2.trozo[U[I[i] * 12 + 3] >> 8];
        q2[0] = Math.min(q2[0], i);
        q2[1] = Math.max(q2[1], i + 1);
      }
      m2.trozo = m2.trozo.map((q2) => [q2[0], q2[1] - q2[0]]);
    }
    if (n === "cosas") return m2;
    const d = (i, j) => Math.hypot(m2.r[i * 3] - m2.r[j * 3], m2.r[i * 3 + 1] - m2.r[j * 3 + 1], m2.r[i * 3 + 2] - m2.r[j * 3 + 2]);
    m2.br1 = d(B.UAR, B.FAR);
    m2.br2 = d(B.FAR, B.HAR);
    m2.pi1 = d(B.LGR, B.SHR);
    m2.pi2 = d(B.SHR, B.FTR);
    m2.AL = m2.br1 + m2.br2;
    m2.LL = m2.pi1 + m2.pi2;
    m2.tob = m2.r[B.FTR * 3 + 1];
    m2.manoArma = [0, 1, 2].map((k) => m2.r[B.WPR * 3 + k] - m2.r[B.HAR * 3 + k]);
    return m2;
  })());
}
var E = new Float64Array(9);
var F0 = new Float64Array(9);
var F1 = new Float64Array(9);
var V = new Float64Array(3);
var Figura = class {
  constructor(m2) {
    this.m = m2;
    const n = m2.nb;
    this.G = new Float64Array(n * 9);
    this.P = new Float64Array(n * 3);
    this.S = new Float32Array(MAXH * 12);
    this.yaw = 22;
    this.nod = [];
    for (const c of m2.fis.c) {
      const N2 = c.b.length, q2 = { c, p: new Float64Array(N2 * 3), v: new Float64Array(N2 * 3), L: [], o: [], d0: [], ini: false };
      for (let i = 0; i < N2; i++) {
        const b = c.b[i] * 3, e = i < N2 - 1 ? [0, 1, 2].map((k) => m2.r[c.b[i + 1] * 3 + k]) : c.t, o = [0, 1, 2].map((k) => e[k] - m2.r[b + k]), l = Math.hypot(...o);
        q2.L.push(l);
        q2.o.push(o);
        q2.d0.push(o.map((x) => x / l));
      }
      this.nod.push(q2);
    }
    for (let i = 0; i < n; i++) {
      this.G[i * 9] = this.G[i * 9 + 4] = this.G[i * 9 + 8] = 1;
    }
  }
  hijo(b, p) {
    const { G: G2, P: P2, m: m2 } = this, r = m2.r, x = r[b * 3] - r[p * 3], y = r[b * 3 + 1] - r[p * 3 + 1], z = r[b * 3 + 2] - r[p * 3 + 2], g2 = p * 9;
    P2[b * 3] = P2[p * 3] + G2[g2] * x + G2[g2 + 3] * y + G2[g2 + 6] * z;
    P2[b * 3 + 1] = P2[p * 3 + 1] + G2[g2 + 1] * x + G2[g2 + 4] * y + G2[g2 + 7] * z;
    P2[b * 3 + 2] = P2[p * 3 + 2] + G2[g2 + 2] * x + G2[g2 + 5] * y + G2[g2 + 8] * z;
  }
  rel(b, p, a, w, r) {
    m3Euler(E, 0, a, w, r);
    m3Mul(this.G, b * 9, this.G, p * 9, E, 0);
    this.hijo(b, p);
  }
  sigue(b, p) {
    for (let i = 0; i < 9; i++) this.G[b * 9 + i] = this.G[p * 9 + i];
    this.hijo(b, p);
  }
  // extremidad de dos huesos: a → b → c hasta el punto t, con el codo o la rodilla hacia (qx,qy,qz)
  dos(a, b, c, tx, ty, tz, qx, qy, qz, polo0) {
    const { G: G2, P: P2, m: m2 } = this, r = m2.r, l1 = Math.hypot(r[b * 3] - r[a * 3], r[b * 3 + 1] - r[a * 3 + 1], r[b * 3 + 2] - r[a * 3 + 2]), l2 = Math.hypot(r[c * 3] - r[b * 3], r[c * 3 + 1] - r[b * 3 + 1], r[c * 3 + 2] - r[b * 3 + 2]);
    const sx = P2[a * 3], sy = P2[a * 3 + 1], sz = P2[a * 3 + 2];
    let dx = tx - sx, dy = ty - sy, dz = tz - sz, d = Math.hypot(dx, dy, dz) || 1e-6;
    dx /= d;
    dy /= d;
    dz /= d;
    d = lim(d, Math.abs(l1 - l2) + 0.02, (l1 + l2) * 0.998);
    const ca = lim((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), sa = Math.sqrt(1 - ca * ca);
    base2(F1, 0, dx, dy, dz, qx, qy, qz);
    const ex = sx + dx * l1 * ca + F1[3] * l1 * sa, ey = sy + dy * l1 * ca + F1[4] * l1 * sa, ez = sz + dz * l1 * ca + F1[5] * l1 * sa, wx = sx + dx * d, wy = sy + dy * d, wz = sz + dz * d, px = F1[3], py = F1[4], pz = F1[5];
    base2(F0, 0, r[b * 3] - r[a * 3], r[b * 3 + 1] - r[a * 3 + 1], r[b * 3 + 2] - r[a * 3 + 2], polo0, 0, 0);
    base2(F1, 0, ex - sx, ey - sy, ez - sz, px, py, pz);
    m3MulT(G2, a * 9, F1, 0, F0, 0);
    base2(F0, 0, r[c * 3] - r[b * 3], r[c * 3 + 1] - r[b * 3 + 1], r[c * 3 + 2] - r[b * 3 + 2], polo0, 0, 0);
    base2(F1, 0, wx - ex, wy - ey, wz - ez, px, py, pz);
    m3MulT(G2, b * 9, F1, 0, F0, 0);
    P2[b * 3] = ex;
    P2[b * 3 + 1] = ey;
    P2[b * 3 + 2] = ez;
    P2[c * 3] = wx;
    P2[c * 3 + 1] = wy;
    P2[c * 3 + 2] = wz;
  }
  brazo(A2, k, der) {
    const { G: G2, P: P2, m: m2 } = this, r = m2.r, s = der ? 1 : -1, CL = der ? B.CLR : B.CLL, UA = der ? B.UAR : B.UAL, FA = der ? B.FAR : B.FAL, HA = der ? B.HAR : B.HAL, F1b = der ? B.F1R : B.F1L, F2b = der ? B.F2R : B.F2L, TH = der ? B.THR : B.THL;
    const y = A2[k + 1], sube = lim(y * 0.9 + 0.1, 0, 1);
    this.rel(CL, B.SP2, 0, lim(A2[k], -1, 1) * -9 * s, -24 * sube * s);
    this.hijo(UA, CL);
    const S2 = UA * 3;
    let tx = P2[S2] + A2[k] * m2.AL, ty = P2[S2 + 1] + y * m2.AL, tz = P2[S2 + 2] + s * A2[k + 2] * m2.AL;
    if (!der && A2[26] > 0 && m2.fis.armaL !== void 0) {
      const g3 = B.WPR * 9, w = B.WPR * 3, o = m2.fis.armaL, q2 = A2[26], ox = P2[w] + G2[g3] * o, oy = P2[w + 1] + G2[g3 + 1] * o, oz = P2[w + 2] + G2[g3 + 2] * o;
      tx += (ox - G2[g3 + 3] * 0.04 - tx) * q2;
      ty += (oy - ty) * q2;
      tz += (oz - tz) * q2;
    }
    const e = A2[k + 3] * G2R, bx = -0.62, by = -0.7 * Math.cos(e) + 0.25 * Math.sin(e), bz = s * (0.38 * Math.cos(e) + 0.95 * Math.sin(e));
    this.dos(UA, FA, HA, tx, ty, tz, bx, by, bz, -1);
    const wm = der ? A2[18] : 0, hx = r[F1b * 3] - r[HA * 3], hy = r[F1b * 3 + 1] - r[HA * 3 + 1], hz = r[F1b * 3 + 2] - r[HA * 3 + 2], fx = P2[HA * 3] - P2[FA * 3], fy = P2[HA * 3 + 1] - P2[FA * 3 + 1], fz = P2[HA * 3 + 2] - P2[FA * 3 + 2];
    if (wm > 0.5) {
      const a = A2[16] * G2R, b = A2[17] * G2R, l = Math.hypot(fx, fy, fz) || 1;
      base2(F0, 0, 1, 0, 0, hx, hy, hz);
      base2(F1, 0, Math.cos(a) * Math.cos(b), Math.sin(a) * Math.cos(b), Math.sin(b), fx / l + bx * 0.35, fy / l + by * 0.35, fz / l + bz * 0.35);
      m3MulT(G2, HA * 9, F1, 0, F0, 0);
    } else {
      m3Euler(E, 0, A2[k + 4] || 0, (A2[k + 5] || 0) * s, 0);
      m3Mul(G2, HA * 9, G2, FA * 9, E, 0);
    }
    const g2 = A2[k + 7];
    m3Eje(E, 0, 1, 0, 0, s * g2 * 82);
    m3Mul(G2, F1b * 9, G2, HA * 9, E, 0);
    this.hijo(F1b, HA);
    m3Eje(E, 0, 1, 0, 0, s * g2 * 92);
    m3Mul(G2, F2b * 9, G2, F1b * 9, E, 0);
    this.hijo(F2b, F1b);
    m3Eje(E, 0, 0.5, 0, 0.866 * -s, s * g2 * 48);
    m3Mul(G2, TH * 9, G2, HA * 9, E, 0);
    this.hijo(TH, HA);
    if (der) this.sigue(B.WPR, HA);
    else this.sigue(B.WPL, m2.par[B.WPL]);
  }
  pierna(A2, k, der) {
    const { P: P2, m: m2 } = this, s = der ? 1 : -1, LG = der ? B.LGR : B.LGL, SH2 = der ? B.SHR : B.SHL, FT = der ? B.FTR : B.FTL, TO = der ? B.TOR : B.TOL;
    this.hijo(LG, B.PELV);
    const pit = A2[k + 3], yaw = A2[k + 5] * s, a = pit * G2R, h = m2.tob, off = Math.max(0, Math.sin(a)) * h * 1.15;
    const w = yaw * 0.5 * G2R + A2[k + 4] * G2R * s;
    if (m2.n === "nuberu") this.dos(LG, SH2, FT, P2[LG * 3] + lim(A2[k] - A2[0], -0.1, 0.05) * m2.LL, P2[LG * 3 + 1] - m2.LL * 0.985, P2[LG * 3 + 2] * 0.8, 1, 0.1, s * 0.1, 1);
    else this.dos(LG, SH2, FT, A2[k] * m2.LL, h + A2[k + 1] * m2.LL + off, s * (A2[k + 2] * m2.LL), Math.cos(w), 0.1, Math.sin(w) + s * 0.1, 1);
    m3Euler(this.G, FT * 9, pit, yaw, 0);
    this.hijo(TO, FT);
    m3Euler(E, 0, -Math.max(0, pit) * 0.8, 0, 0);
    m3Mul(this.G, TO * 9, this.G, FT * 9, E, 0);
  }
  calc(A2) {
    const { G: G2, P: P2, m: m2 } = this, L2 = m2.LL, r = m2.r;
    P2[0] = P2[1] = P2[2] = 0;
    P2[3] = A2[0] * L2;
    P2[4] = r[4] + A2[1] * L2;
    P2[5] = A2[2] * L2;
    m3Euler(G2, 9, A2[3], A2[4], A2[5]);
    this.rel(B.SP1, B.PELV, A2[6] * 0.45, A2[7] * 0.45, A2[8] * 0.45);
    this.rel(B.SP2, B.SP1, A2[6] * 0.55, A2[7] * 0.55, A2[8] * 0.55);
    this.hijo(B.NECK, B.SP2);
    m3Euler(G2, B.HEAD * 9, A2[9], A2[10], A2[11]);
    for (let i = 0; i < 9; i++) G2[36 + i] = (G2[27 + i] + G2[45 + i]) * 0.5;
    base2(G2, 36, G2[36], G2[37], G2[38], G2[39], G2[40], G2[41]);
    this.hijo(B.HEAD, B.NECK);
    this.rel(B.JAW, B.HEAD, A2[40] * 26 - 7, 0, 0);
    const br = A2[41];
    for (const [b, s] of [[B.BRL, -1], [B.BRR, 1]]) {
      m3Eje(E, 0, 1, 0, 0, s * (br < 0 ? -br * 17 : -br * 7));
      m3Mul(G2, b * 9, G2, 45, E, 0);
      this.hijo(b, B.HEAD);
      const y = (br < 0 ? br * 0.01 : br * 0.026) * m2.alto / 1.9;
      P2[b * 3] += G2[48] * y;
      P2[b * 3 + 1] += G2[49] * y;
      P2[b * 3 + 2] += G2[50] * y;
    }
    for (const b of [B.LDL, B.LDR]) this.rel(b, B.HEAD, A2[42] * 62, 0, 0);
    this.cierra = A2[42];
    for (const b of [B.EYL, B.EYR]) this.rel(b, B.HEAD, 0, A2[43] * 28, 0);
    this.brazo(A2, 12, true);
    this.brazo(A2, 20, false);
    this.pierna(A2, 28, true);
    this.pierna(A2, 34, false);
    for (let i = 0; i < 9; i++) G2[i] = i % 4 ? 0 : 1;
    {
      m3Euler(F1, 0, 0, this.yaw, 0);
      if (A2[45] || A2[46] || A2[47]) {
        m3Euler(E, 0, A2[45], A2[46], A2[47]);
        m3Mul(F1, 0, F1, 0, E, 0);
      }
      const cx = P2[3], cy = P2[4], cz = P2[5], ox = A2[48] * L2, oy = A2[49] * L2;
      for (let i = 0; i < B.X0; i++) {
        const x = P2[i * 3] - cx, y = P2[i * 3 + 1] - cy, z = P2[i * 3 + 2] - cz;
        P2[i * 3] = cx + ox + F1[0] * x + F1[3] * y + F1[6] * z;
        P2[i * 3 + 1] = cy + oy + F1[1] * x + F1[4] * y + F1[7] * z;
        P2[i * 3 + 2] = cz + F1[2] * x + F1[5] * y + F1[8] * z;
        m3Mul(G2, i * 9, F1, 0, G2, i * 9);
      }
    }
  }
  // cadenas: un paso de 1/60 s. (mx,my): lo que se ha movido el luchador en sus propios ejes; suelo: altura del suelo respecto a sus pies
  cadenas(mx, my, viento, suelo, t) {
    const { G: G2, P: P2, m: m2 } = this, tp = Math.abs(mx) + Math.abs(my) > 2.5;
    if (tp) mx = my = 0;
    for (const q2 of this.nod) {
      const c = q2.c, N2 = c.b.length, p = q2.p, v = q2.v;
      for (let i = 0; i < N2; i++) {
        const b = c.b[i], pa = m2.par[b];
        if (i === 0) this.hijo(b, pa);
        else {
          P2[b * 3] = p[i * 3 - 3];
          P2[b * 3 + 1] = p[i * 3 - 2];
          P2[b * 3 + 2] = p[i * 3 - 1];
        }
        const g2 = pa * 9, o = q2.o[i], x0 = P2[b * 3], y0 = P2[b * 3 + 1], z0 = P2[b * 3 + 2], rx = x0 + G2[g2] * o[0] + G2[g2 + 3] * o[1] + G2[g2 + 6] * o[2], ry = y0 + G2[g2 + 1] * o[0] + G2[g2 + 4] * o[1] + G2[g2 + 7] * o[2], rz = z0 + G2[g2 + 2] * o[0] + G2[g2 + 5] * o[1] + G2[g2 + 8] * o[2], k = i * 3;
        if (!q2.ini || tp) {
          p[k] = rx;
          p[k + 1] = ry;
          p[k + 2] = rz;
          v[k] = v[k + 1] = v[k + 2] = 0;
        } else {
          let ox = p[k], oy = p[k + 1], oz = p[k + 2], w = viento * (0.55 + 0.45 * Math.sin(t * 0.11 + i * 1.3 + c.b[0])) * 22e-4 * (i + 1);
          ox -= mx * 0.92;
          oy -= my * 0.92;
          let nx = ox + v[k] * c.d + w, ny = oy + v[k + 1] * c.d - c.g, nz = oz + v[k + 2] * c.d + w * 0.35 * Math.sin(t * 0.07 + c.b[0]);
          nx += (rx - nx) * c.k;
          ny += (ry - ny) * c.k;
          nz += (rz - nz) * c.k;
          V[0] = nx;
          V[1] = ny;
          V[2] = nz;
          if (c.falda || c.capa || c.pelo) this.aparta(c);
          if (V[1] < suelo + 0.03) V[1] = suelo + 0.03;
          const L3 = q2.L[i];
          let dx = V[0] - x0, dy = V[1] - y0, dz = V[2] - z0, d = L3 / (Math.hypot(dx, dy, dz) || 1);
          nx = x0 + dx * d;
          ny = y0 + dy * d;
          nz = z0 + dz * d;
          v[k] = lim(nx - ox, -0.16, 0.16);
          v[k + 1] = lim(ny - oy, -0.16, 0.16);
          v[k + 2] = lim(nz - oz, -0.1, 0.1);
          p[k] = nx;
          p[k + 1] = ny;
          p[k + 2] = nz;
        }
        const d0 = q2.d0[i], ax = G2[g2] * d0[0] + G2[g2 + 3] * d0[1] + G2[g2 + 6] * d0[2], ay = G2[g2 + 1] * d0[0] + G2[g2 + 4] * d0[1] + G2[g2 + 7] * d0[2], az = G2[g2 + 2] * d0[0] + G2[g2 + 5] * d0[1] + G2[g2 + 8] * d0[2], L2 = q2.L[i];
        giroEntre(E, 0, ax, ay, az, (p[k] - x0) / L2, (p[k + 1] - y0) / L2, (p[k + 2] - z0) / L2);
        m3Mul(G2, b * 9, E, 0, G2, g2);
      }
      q2.ini = true;
    }
  }
  aparta(c) {
    const P2 = this.P, m2 = this.m, e = m2.alto / 1.9;
    const cap2 = (a, b, r2, atr) => {
      const ax = P2[a * 3], ay = P2[a * 3 + 1], az = P2[a * 3 + 2], bx = P2[b * 3] - ax, by = P2[b * 3 + 1] - ay, bz = P2[b * 3 + 2] - az, t = lim(((V[0] - ax) * bx + (V[1] - ay) * by + (V[2] - az) * bz) / (bx * bx + by * by + bz * bz || 1), 0, 1), x = V[0] - ax - bx * t, y = V[1] - ay - by * t, z = V[2] - az - bz * t, d = Math.hypot(x, y, z);
      if (d < r2 && d > 1e-4) {
        const k = r2 / d;
        V[0] = ax + bx * t + x * k;
        V[1] = ay + by * t + y * k;
        V[2] = az + bz * t + z * k;
      }
    };
    const r = (c.falda ? 0.125 : c.capa ? 0.2 : 0.17) * e;
    if (!c.falda) {
      cap2(B.PELV, B.SP2, r);
      cap2(B.SP2, B.NECK, r * 0.8);
    }
    cap2(B.LGR, B.SHR, r * 0.85);
    cap2(B.LGL, B.SHL, r * 0.85);
    cap2(B.SHR, B.FTR, r * 0.75);
    cap2(B.SHL, B.FTL, r * 0.75);
  }
  piel() {
    const { G: G2, P: P2, S: S2, m: m2 } = this, r = m2.r;
    for (let i = 0; i < m2.nb; i++) {
      const g2 = i * 9, k = i * 3, x = r[k], y = r[k + 1], z = r[k + 2], s = i * 12;
      S2[s] = G2[g2];
      S2[s + 1] = G2[g2 + 3];
      S2[s + 2] = G2[g2 + 6];
      S2[s + 3] = P2[k] - G2[g2] * x - G2[g2 + 3] * y - G2[g2 + 6] * z;
      S2[s + 4] = G2[g2 + 1];
      S2[s + 5] = G2[g2 + 4];
      S2[s + 6] = G2[g2 + 7];
      S2[s + 7] = P2[k + 1] - G2[g2 + 1] * x - G2[g2 + 4] * y - G2[g2 + 7] * z;
      S2[s + 8] = G2[g2 + 2];
      S2[s + 9] = G2[g2 + 5];
      S2[s + 10] = G2[g2 + 8];
      S2[s + 11] = P2[k + 2] - G2[g2 + 2] * x - G2[g2 + 5] * y - G2[g2 + 8] * z;
    }
  }
  punto(b, x = 0, y = 0, z = 0) {
    const { G: G2, P: P2 } = this, g2 = b * 9, k = b * 3;
    return [P2[k] + G2[g2] * x + G2[g2 + 3] * y + G2[g2 + 6] * z, P2[k + 1] + G2[g2 + 1] * x + G2[g2 + 4] * y + G2[g2 + 7] * z, P2[k + 2] + G2[g2 + 2] * x + G2[g2 + 5] * y + G2[g2 + 8] * z];
  }
};

// ../folixa/web/js/render.js
var CERO = [0, 0, 0, 0];
var Motor = class {
  constructor(cv2) {
    this.cv = cv2;
    this.esc = 1;
    this.cal = 2;
    this.t = 0;
    this.P = {};
    const P2 = (n, v, f, d = "") => {
      this.P[n] = prog(d + v, d + f, n);
    };
    P2("fig", VS_FIG, FS_FIG);
    P2("pelo", VS_FIG, FS_FIG, "#define PELO\n");
    P2("figS", VS_FIGS, FS_NADA);
    P2("baja", VS_T, FS_BAJA);
    P2("sube", VS_T, FS_SUBE);
    P2("rayos", VS_T, FS_RAYOS);
    P2("masc", VS_T, FS_MASC);
    P2("pdc1", VS_T, FS_PDC1);
    P2("pdc2", VS_T, FS_PDC2);
    P2("fin", VS_T, FS_FIN, cap.ms ? "" : "#define FXAA\n");
    P2("par", VS_PAR, FS_PAR);
    P2("est", VS_EST, FS_EST);
    P2("atl", VS_T, FS_ATL);
    P2("su", VS_SU, FS_SU);
    this.V = m4();
    this.Pr = m4();
    this.VP = m4();
    this.iVP = m4();
    this.SV = m4();
    this.SP = m4();
    this.SM = m4();
    this.cam = [0, 3, 20];
    this.mira = [0, 3, 0];
    this.fov = 32 * PI / 180;
    this.somT = 2048;
    this.haceSombra();
    this.hu = textura(MAXH * 3, 64, { fi: gl.RGBA32F, f: gl.RGBA, tp: gl.FLOAT, near: true });
    this.pl = new Float32Array(16);
    this.pc = new Float32Array(16);
    this.luces = [];
    this.ondas = [];
    this.onU = new Float32Array(16);
    this.fx = { ca: 0, rb: 0, rc: [0.5, 0.5], bn: 0, neg: 0, vel: 0, fun: [0, 0, 0, 0] };
    this.ruido3();
    this.atlas();
    this.gris = textura(1, 1, { datos: new Uint8Array([128, 128, 128, 255]) });
  }
  haceSombra() {
    const n = this.somT;
    if (this.sT) {
      gl.deleteTexture(this.sT);
      gl.deleteFramebuffer(this.sF);
    }
    this.sT = textura(n, n, { fi: gl.DEPTH_COMPONENT24, f: gl.DEPTH_COMPONENT, tp: gl.UNSIGNED_INT, comp: true });
    this.sF = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sF);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.sT, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
  }
  ruido3() {
    const n = 48, d = new Uint8Array(n * n * n * 4), c = 12, k = n / c, pt = new Float32Array(c * c * c * 3);
    for (let i = 0; i < pt.length; i++) pt[i] = Math.random();
    const im = (i) => (i + c) % c;
    for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const cx = Math.floor(x / k), cy = Math.floor(y / k), cz = Math.floor(z / k);
      let m2 = 9;
      for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let e = -1; e < 2; e++) {
        const q2 = (im(cz + e) * c * c + im(cy + b) * c + im(cx + a)) * 3, dx = cx + a + pt[q2] - x / k, dy = cy + b + pt[q2 + 1] - y / k, dz = cz + e + pt[q2 + 2] - z / k;
        m2 = Math.min(m2, dx * dx + dy * dy + dz * dz);
      }
      const o = (z * n * n + y * n + x) * 4;
      d[o] = lim(255 * (1 - Math.sqrt(m2) * 0.95), 0, 255);
    }
    for (let i = 0; i < n * n * n; i++) {
      const x = i % n, y = (i / n | 0) % n, z = i / n / n | 0, s = Math.PI * 2 / n;
      d[i * 4 + 1] = 127 + 60 * Math.sin(x * s * 2 + 2 * Math.sin(y * s)) + 60 * Math.sin(z * s * 3 + 2 * Math.cos(x * s));
      d[i * 4 + 2] = Math.random() * 255;
      d[i * 4 + 3] = 255;
    }
    const t = this.p3 = gl.createTexture(), T3 = gl.TEXTURE_3D;
    gl.bindTexture(T3, t);
    gl.texImage3D(T3, 0, gl.RGBA8, n, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    gl.texParameteri(T3, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(T3, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    for (const w of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(T3, w, gl.REPEAT);
  }
  atlas() {
    const n = 1024, L2 = lienzo(n, n, { fi: gl.RGBA8, tp: gl.UNSIGNED_BYTE });
    gl.viewport(0, 0, n, n);
    this.P.atl.usa();
    gl.disable(gl.BLEND);
    gl.disable(gl.DEPTH_TEST);
    tri();
    gl.bindTexture(gl.TEXTURE_2D, L2.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    this.at = L2.tex;
  }
  tam(w, h) {
    w = Math.max(64, Math.round(w));
    h = Math.max(64, Math.round(h));
    if (this.w === w && this.h === h && this.msU === this.ms) return;
    this.w = w;
    this.h = h;
    this.msU = this.ms;
    for (const k of ["hdr", "mss", "da", "db", "ra", "rb"]) if (this[k]) {
      this[k].borra();
      this[k] = null;
    }
    if (this.bl) this.bl.forEach((x) => x.borra());
    const n = this.ms === 0 ? 0 : cap.ms;
    this.hdr = lienzo(w, h, { prof: !n });
    if (n) {
      this.mss = lienzoMS(w, h, n);
      if (!this.mss.ok) {
        this.mss.borra();
        this.mss = null;
        cap.ms = 0;
        this.hdr.borra();
        this.hdr = lienzo(w, h, { prof: true });
      }
    }
    const m2 = (d) => [Math.max(2, w >> d), Math.max(2, h >> d)];
    this.da = lienzo(...m2(1));
    this.db = lienzo(...m2(1));
    this.ra = lienzo(...m2(2));
    this.rb = lienzo(...m2(2));
    this.bl = [];
    for (let i = 1; i < 7; i++) this.bl.push(lienzo(...m2(i)));
  }
  camara(e, m2, fov, giro = 0, tx = 0, ty = 0) {
    this.cam = e;
    this.mira = m2;
    this.fov = fov;
    mirar(this.V, ...e, ...m2, Math.sin(giro), Math.cos(giro), 0);
    perspectiva(this.Pr, fov, this.w / this.h, 0.4, 4e3);
    this.Pr[8] += tx;
    this.Pr[9] += ty;
    m4Mul(this.VP, this.Pr, this.V);
    m4Inv(this.iVP, this.VP);
  }
  huesos(lista) {
    const d = this.huD || (this.huD = new Float32Array(MAXH * 12 * 64));
    let i = 0;
    for (const l of lista) {
      d.set(l.fig.S, i * MAXH * 12);
      l.fila = i++;
      if (i > 63) break;
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.hu);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, MAXH * 3, Math.max(1, i), gl.RGBA, gl.FLOAT, d.subarray(0, MAXH * 12 * Math.max(1, i)));
  }
  sombras(E4, lista) {
    const s = E4.sol.d, c = E4.somC || [0, 1, 0], r = E4.somR || 15;
    mirar(this.SV, c[0] + s[0] * 60, c[1] + s[1] * 60, c[2] + s[2] * 60, ...c);
    orto(this.SP, -r, r, -r * 0.8, r * 0.8, 5, 120);
    m4Mul(this.SM, this.SP, this.SV);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sF);
    gl.viewport(0, 0, this.somT, this.somT);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    gl.enable(gl.POLYGON_OFFSET_FILL);
    gl.polygonOffset(1.6, 3);
    if (E4.dibujaSombra) E4.dibujaSombra(this, this.SM);
    const p = this.P.figS.usa();
    p.m("uVP", this.SM).t("uHu", this.hu);
    for (const l of lista) if (!l.sinSombra) this.malla(p, l);
    gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  malla(p, l) {
    const m2 = l.fig.m;
    p.fv("uMn", 3, m2.mn).fv("uMx", 3, m2.mx).f("uFila", l.fila).f("uMod", l.x, l.y, l.z || 0, l.mira).f("uEsc", l.ex || 1, l.ey || 1, l.ez || 1, l.giro || 0);
    gl.bindVertexArray(m2.vao);
    if (l.rango) gl.drawElements(gl.TRIANGLES, l.rango[1], gl.UNSIGNED_SHORT, l.rango[0] * 2);
    else gl.drawElements(gl.TRIANGLES, m2.ni, gl.UNSIGNED_SHORT, 0);
  }
  luz(p, E4) {
    p.fv("uCam", 3, this.cam).fv("uSolD", 3, E4.sol.d).fv("uSolC", 3, E4.sol.c).fv("uSH", 3, E4.sh).fv("uRimD", 3, E4.rim.d).fv("uRimC", 3, E4.rim.c).m("uSomM", this.SM).t("uSom", this.sT).t("uPano", E4.pano || this.gris).fv("uPL", 4, this.pl).fv("uPC", 4, this.pc).fv("uNie", 4, E4.nie || [0, 0, 0, 0]).f("uNieY", ...E4.nieY || [0, 0]).f("uT", this.t).f("uSomR", 2.1 / 2048).fv("uFocD", 3, E4.foco ? E4.foco.d : [0, 1, 0]).fv("uFocC", 3, E4.foco ? E4.foco.c : [0, 0, 0]);
    return p;
  }
  puntos() {
    this.pc.fill(0);
    const c = this.cam;
    this.luces.sort((a, b) => b.i - a.i);
    for (let i = 0; i < Math.min(4, this.luces.length); i++) {
      const l = this.luces[i];
      this.pl.set([l.x, l.y, l.z ?? 0.8, l.r], i * 4);
      const n = l.i * (this.nor || 1);
      this.pc.set([l.c[0] * n, l.c[1] * n, l.c[2] * n, 1], i * 4);
    }
    this.luces.length = 0;
  }
  figuras(E4, lista) {
    const p = this.luz(this.P.fig.usa(), E4);
    p.m("uVP", this.VP).t("uHu", this.hu).f("uLeve", this.leve ?? 1).f("uDet", this.cal > 0 ? 1 : 0).t("uP3", this.p3, gl.TEXTURE_3D);
    gl.enable(gl.CULL_FACE);
    const mat = (p2, l) => {
      const m2 = l.fig.m;
      p2.t("uA", m2.ta).t("uN", m2.tn).t("uO", m2.to).fv("uFl", 4, l.flash || [0, 0, 0, 0]).fv("uAu", 4, l.aura || [0, 0, 0, 0]).fv("uTi", 4, l.tinte || [1, 1, 1, 0]).f("uDis", l.disuelve || 0).f("uEst", ...l.estira || CERO).f("uPar", Math.max(0, Math.min(1, ((l.fig.cierra || 0) - 0.25) / 0.5)));
    };
    for (const l of lista) {
      gl.frontFace(l.mira * (l.espejo || 1) * (this.espejo || 1) < 0 ? gl.CW : gl.CCW);
      mat(p, l);
      this.malla(p, l);
    }
    for (const l of lista) if (l.fig.m.pelo && this.cal > 0 && !(l.disuelve > 0) && this.espejo !== -1) {
      const m2 = l.fig.m, q2 = this.luz(this.P.pelo.usa(), E4), n = this.cal > 1 ? 12 : 7;
      q2.m("uVP", this.VP).t("uHu", this.hu).f("uLeve", this.leve ?? 1).t("uP3", this.p3, gl.TEXTURE_3D).f("uCapa", 1 / n, m2.pelo[2], 0, 0);
      mat(q2, l);
      gl.frontFace(l.mira * (this.espejo || 1) < 0 ? gl.CW : gl.CCW);
      q2.fv("uMn", 3, m2.mn).fv("uMx", 3, m2.mx).f("uFila", l.fila).f("uMod", l.x, l.y, l.z || 0, l.mira).f("uEsc", l.ex || 1, l.ey || 1, l.ez || 1, l.giro || 0);
      gl.bindVertexArray(m2.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, m2.pelo[1], gl.UNSIGNED_SHORT, m2.pelo[0] * 2, n);
    }
    gl.frontFace(gl.CCW);
    gl.disable(gl.CULL_FACE);
  }
  empieza() {
    const L2 = this.mss || this.hdr;
    gl.bindFramebuffer(gl.FRAMEBUFFER, L2.f);
    gl.viewport(0, 0, this.w, this.h);
    gl.clearColor(0, 0, 0, 900);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
  }
  mezcla(si) {
    if (si) {
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE);
      gl.depthMask(false);
    } else {
      gl.disable(gl.BLEND);
      gl.depthMask(true);
    }
  }
  termina(E4, sal = null) {
    const { P: P2, w, h, fx } = this;
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.disable(gl.CULL_FACE);
    if (this.mss) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.mss.f);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.hdr.f);
      gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]);
    }
    const a = (L2, p2) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, L2.f);
      gl.viewport(0, 0, L2.w, L2.h);
      return p2.usa();
    }, g2 = this.gFoto || E4.grado || {};
    let dk = 0;
    if (this.cal > 0 && g2.pdc) {
      dk = 1;
      a(this.da, P2.pdc1).t("uX", this.hdr.tex).f("uPx", 1 / w, 1 / h).f("uF", ...g2.pdc);
      tri();
      a(this.db, P2.pdc2).t("uX", this.da.tex).f("uPx", 1 / this.da.w, 1 / this.da.h).f("uR", (g2.pdcR || 3) * h / 1080 * 0.5 + 0.5);
      tri();
    }
    const b = this.bl, nb = b.length;
    a(b[0], P2.baja).t("uX", this.hdr.tex).f("uPx", 1 / w, 1 / h).f("uPri", 1).f("uUm", g2.um ?? 1.1);
    tri();
    for (let i = 1; i < nb; i++) {
      a(b[i], P2.baja).t("uX", b[i - 1].tex).f("uPx", 1 / b[i - 1].w, 1 / b[i - 1].h).f("uPri", 0).f("uUm", 0);
      tri();
    }
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = nb - 1; i > 0; i--) {
      a(b[i - 1], P2.sube).t("uX", b[i].tex).f("uPx", 1 / b[i].w, 1 / b[i].h).f("uK", 0.92);
      tri();
    }
    gl.disable(gl.BLEND);
    let rk = 0;
    if (this.cal > 0 && E4.rayos) {
      const q2 = proyecta(this.VP, this.cam[0] + E4.sol.d[0] * 500, this.cam[1] + E4.sol.d[1] * 500, this.cam[2] + E4.sol.d[2] * 500), sx = q2[0] * 0.5 + 0.5, sy = q2[1] * 0.5 + 0.5;
      if (q2[2] > 0 && Math.abs(q2[0]) < 1.6 && Math.abs(q2[1]) < 1.8) {
        rk = E4.rayos * lim(1.6 - Math.max(Math.abs(q2[0]), Math.abs(q2[1]) * 0.9), 0, 1);
        a(this.ra, P2.masc).t("uX", this.hdr.tex).f("uSol", sx, sy).f("uAsp", w / h).f("uLej", E4.lejos || 200);
        tri();
        let A2 = this.ra, B2 = this.rb;
        for (const s of [35e-4, 0.03, 0.11]) {
          a(B2, P2.rayos).t("uX", A2.tex).f("uSol", sx, sy).f("uAsp", w / h).f("uPaso", s);
          tri();
          [A2, B2] = [B2, A2];
        }
        this.rT = A2.tex;
      }
    }
    const o = this.onU;
    o.fill(0);
    let n = 0;
    for (const q2 of this.ondas) {
      if (n > 3) break;
      const s = proyecta(this.VP, q2.x, q2.y, q2.z || 0);
      if (s[2] <= 0) continue;
      const e = 1 / (s[2] * Math.tan(this.fov / 2) * 2);
      o.set([s[0] * 0.5 + 0.5, s[1] * 0.5 + 0.5, q2.r * e, q2.f], n * 4);
      n++;
    }
    if (sal) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, sal.f);
      gl.viewport(0, 0, sal.w, sal.h);
    } else {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, this.cv.width, this.cv.height);
    }
    const p = P2.fin.usa();
    p.t("uX", this.hdr.tex).t("uB", b[0].tex).t("uR", rk ? this.rT : this.gris).t("uD", this.db.tex).f("uPx", 1 / w, 1 / h).f("uT", this.t % 97).f("uAsp", w / h).f("uBK", g2.brillo ?? 0.16).f("uRK", rk).f("uDK", dk).f("uExp", (g2.exp ?? 1) * (fx.exp ?? 1)).f("uSat", (g2.sat ?? 1.08) * (fx.sat ?? 1)).f("uCon", g2.con ?? 1.04).f("uVin", g2.vin ?? 0.28).f("uGra", g2.gra ?? 0.035).f("uCA", (g2.ca ?? 0.05) + fx.ca).f("uRB", fx.rb).f("uRC", ...fx.rc).f("uBN", fx.bn).f("uNeg", fx.neg).f("uVel", fx.vel).fv("uLift", 3, g2.lift || [0, 0, 0]).fv("uGam", 3, g2.gam || [1, 1, 1]).fv("uGai", 3, g2.gai || [1, 1, 1]).fv("uSoT", 3, g2.som || [0, 0, 0]).fv("uSoL", 3, E4.rayC || [1, 0.9, 0.75]).fv("uOn", 4, o).fv("uFun", 4, fx.fun).m("uInv", this.iVP).fv("uCam", 3, this.cam).fv("uTin", 3, fx.tin || [1, 0.78, 0.24]);
    tri();
  }
};

// ../folixa/web/js/anim.js
var C = { h: 0, H: 3, s: 6, n: 9, R: 12, W: 16, L: 20, X: 24, P: 28, Q: 34, f: 40, e: 44, r: 45, o: 48 };
function pose(txt, de) {
  const p = de ? Float32Array.from(de) : new Float32Array(NP);
  if (txt) for (const t of txt.trim().split(/\s+/)) {
    let i = C[t[0]];
    if (i === void 0) throw new Error("pose " + t);
    for (const v of t.slice(1).split(",")) {
      if (v !== "") p[i] = +v;
      i++;
    }
  }
  return p;
}
var GUARDIA = {
  pelayo: "h0,-.10 H4,38 s9,6 n3,26 R.40,-.46,.12 W60,12,1,1 L.52,-.32,-.02,-20 X0,0,0,.85 P-.36,0,.12,0,0,50 Q.32,0,.10,0,0,10",
  mineru: "h0,-.13 H6,40 s12,6 n4,26 R.30,-.50,.10 W72,16,1,1 L.48,-.42,.05 X0,0,1,1 P-.38,0,.16,0,0,50 Q.34,0,.14,0,0,14",
  trasgu: "h0,-.20 H12,36 s16,4 n-6,28 R.06,-.40,.42 W122,8,1,1 L.50,-.18,.18 X0,0,0,.35 P-.44,0,.22,0,8,52 Q.42,0,.20,0,8,16 f.25",
  xana: "h0,-.03 H-2,34 s-2,4 n2,28 R.44,-.30,.28 W0,0,0,.12 L.62,-.02,.10 X0,0,0,.12 P-.16,0,.04,8,0,34 Q.18,0,.06,0,0,8",
  nuberu: "h0,-.06 H4,36 s10,4 n4,26 R.42,-.22,.14 W84,10,1,1 L.44,-.42,.16 X0,0,0,.25 P-.24,0,.12,0,0,44 Q.24,0,.10,0,0,10",
  osu: "h0,-.10 H14,34 s16,4 n-8,30 R.46,-.36,.22 W0,0,0,.35 L.60,-.24,.10 X0,0,0,.35 P-.34,0,.10,0,0,42 Q.36,0,.12,0,0,12 f.5"
};
var A = {
  reposo: { n: 84, bucle: 1, k: [[0, ""], [42, "h0,-.026+ s2.5,-2,0+ R0,-.03,.02+ L0,-.03,0+ n1,0+", "s"], [84, "", "s"]] },
  derrapa: { n: 14, b: 4, k: [[0, "h-.14,-.18 H-16,26 s-4,-6 n6,10 R.10,-.20,.45 L.55,-.05,.35 P-.42,0,.16,0,0,50 Q.56,0,.12,-24 "], [14, "", "s"]] },
  impulso: { n: 4, b: 2, k: [[0, "h.02,-.30 H20,34 s18 n-4 R-.10,-.62,.20 L-.05,-.62,.12 P-.30,0,.12,10 Q.26,0,.10 e-.10"]] },
  salto: { n: 18, b: 3, k: [[0, "h0,.02 H4,30 s-6 n-10 R.10,.55,.30 L.34,.42,.14 P-.24,.06,.08,50 Q.24,.46,.10,14 e.14"], [18, "h0,0 H8,32 s2 n2 R.10,.42,.42 L.30,.30,.34 P-.28,.22,.10,36 Q.22,.36,.10,18", "s"]] },
  salto2: { n: 26, b: 3, k: [[0, "h0,0 H10,30 s20 R.3,-.3,.2 L.3,-.3,.1 P-.05,.42,.1,30 Q.24,.55,.1,10 r0 e.08"], [18, "h0,0 H16,30 s34 n14 R.40,-.40,.10 L.42,-.38,.05 P.10,.52,.1,20 Q.28,.58,.1,5 r330", "o"], [26, "h0,0 H8,32 s4 R.10,.35,.42 L.30,.28,.34 P-.26,.20,.10,36 Q.20,.34,.10,18 r360", "s"]] },
  cae: { n: 60, b: 8, bucle: 1, k: [[0, "H5,32 s8 n8,14 R.06,.36,.50 L.24,.34,.44 P-.26,.16,.10,34 Q.18,.30,.12,16"], [30, "H6,32 s9 n9,14 R.02,.42,.48 L.20,.40,.42 P-.28,.20,.12,30 Q.20,.26,.12,20", "s"], [60, "H5,32 s8 n8,14 R.06,.36,.50 L.24,.34,.44 P-.26,.16,.10,34 Q.18,.30,.12,16", "s"]] },
  sinfuerza: { n: 40, b: 6, bucle: 1, k: [[0, "H-8,34 s-6 n-16,14 R-.06,.70,.30 L.06,.70,.24 P-.20,.02,.12,55 Q.12,.10,.12,50 f.5,1"], [20, "H-6,34 s-4 n-14,14 R.02,.72,.34 L.14,.66,.28 P-.14,.06,.12,55 Q.06,.04,.12,50 f.5,1", "s"], [40, "H-8,34 s-6 n-16,14 R-.06,.70,.30 L.06,.70,.24 P-.20,.02,.12,55 Q.12,.10,.12,50 f.5,1", "s"]] },
  aterriza: { n: 12, b: 2, k: [[0, "h.02,-.36 H18,34 s22 n-10 R.10,-.55,.42 L.22,-.55,.34 P-.40,0,.20,0,6,48 Q.36,0,.18,0,6,12 e-.12"], [12, "", "s"]] },
  agacha: { n: 40, b: 5, bucle: 1, k: [[0, "h0,-.40 H20,36 s22 n-10,14 R.30,-.50,.16 L.42,-.44,.06 P-.40,0,.20,14,6,48 Q.34,0,.18,0,6,12"], [20, "h0,-.42 H20,36 s24 n-10,14 R.30,-.52,.18 L.42,-.46,.08 P-.40,0,.20,14,6,48 Q.34,0,.18,0,6,12", "s"], [40, "h0,-.40 H20,36 s22 n-10,14 R.30,-.50,.16 L.42,-.44,.06 P-.40,0,.20,14,6,48 Q.34,0,.18,0,6,12", "s"]] },
  escudo: { n: 30, b: 4, bucle: 1, k: [[0, "h-.03,-.22 H6,24 s14 n10,12 R.36,-.02,-.10 W96,8 L.50,-.04,-.05 f0,-1"], [15, "h-.03,-.235 H6,24 s15 n10,12 R.36,-.03,-.10 W96,8 L.50,-.05,-.05 f0,-1", "s"], [30, "h-.03,-.22 H6,24 s14 n10,12 R.36,-.02,-.10 W96,8 L.50,-.04,-.05 f0,-1", "s"]] },
  rueda: { n: 26, b: 2, k: [[0, "h0,-.34 H24,20 s30 n20 R.30,-.40,.05 L.35,-.40,.05 P-.10,.10,.1,20 Q.20,.12,.1 r0"], [20, "h0,-.44 H36,10 s44 n34 R.40,-.40,.05 L.42,-.40,.05 P.10,.26,.1,20 Q.24,.28,.1 r340", "l"], [26, "h0,-.18 s12 r360", "s"]] },
  ruedaA: { n: 26, b: 2, k: [[0, "h0,-.34 H10,20 s20 n20 R.30,-.40,.05 L.35,-.40,.05 P.10,.10,.1,0 Q.30,.12,.1 r0"], [20, "h0,-.44 H36,10 s44 n34 R.40,-.40,.05 L.42,-.40,.05 P.10,.26,.1,20 Q.24,.28,.1 r-340", "l"], [26, "h0,-.18 s12 r-360", "s"]] },
  esquiva: { n: 24, b: 2, k: [[0, ""], [6, "h-.05,-.10,-.45 H0,95 s-6,40 n0,30 R-.20,-.30,.50 L.10,-.10,.50 P-.20,0,-.2,10,0,60 Q.10,0,.5,20", "o"], [16, "h-.05,-.10,-.45 H0,100 s-6,42 n0,30 R-.20,-.30,.50 L.10,-.10,.50 P-.20,0,-.2,10,0,60 Q.10,0,.5,20", "l"], [24, "", "s"]] },
  esquivaA: { n: 32, b: 2, k: [[0, "H0,60 s0,30 R.2,.0,.2 L.3,-.1,.0 P-.1,.34,.1,30 Q.15,.42,.1 r0,0"], [22, "H0,60 s0,30 R.25,-.2,.1 L.3,-.2,.0 P-.05,.40,.1,30 Q.15,.46,.1 r0,360", "o"], [32, "H6,32 s8 R.06,.36,.50 L.24,.34,.44 P-.26,.16,.10,34 Q.18,.30,.12,16 r0,360", "s"]] },
  duele: { n: 18, b: 1, k: [[0, "h-.08,-.06 H-16,30 s-18,10 n-26,10 R-.14,-.10,.55 L.18,-.05,.45 P-.44,0,.14,0,0,50 Q.36,.06,.1,-14 f.9,1,.75"], [18, "", "s"]] },
  duele2: { n: 18, b: 1, k: [[0, "h-.04,-.22 H26,44 s34,10 n30,10 R.36,-.52,.25 L.44,-.50,.05 P-.40,0,.16 Q.30,0,.12 f1,1,.9"], [18, "", "s"]] },
  vuela: { n: 24, b: 2, bucle: 1, k: [[0, "h0,0 H-26,34 s-22 n-24,10 R.44,.30,.42 L.50,.36,.36 P.36,.42,.1,30 Q.52,.58,.12,24 f1,1,.6"], [12, "h0,0 H-28,34 s-26 n-28,10 R.36,.36,.46 L.44,.42,.40 P.30,.36,.14,30 Q.46,.64,.14,24 f1,1,.6", "s"], [24, "h0,0 H-26,34 s-22 n-24,10 R.44,.30,.42 L.50,.36,.36 P.36,.42,.1,30 Q.52,.58,.12,24 f1,1,.6", "s"]] },
  voltea: { n: 34, b: 3, bucle: 1, k: [[0, "h0,0 H-10,34 s-8 n-10 R.10,.50,.52 L.20,.50,.50 P-.20,.30,.16,40 Q.30,.44,.16,30 f1,1,.6 r0"], [17, "h0,0 H-6,34 s6 n-4 R.24,.30,.56 L.10,.40,.54 P-.10,.44,.16,40 Q.20,.30,.16,30 f1,1,.6 r-180", "l"], [34, "h0,0 H-10,34 s-8 n-10 R.10,.50,.52 L.20,.50,.50 P-.20,.30,.16,40 Q.30,.44,.16,30 f1,1,.6 r-360", "l"]] },
  suelo: { n: 40, b: 3, bucle: 1, k: [[0, "h0,0 H0,20 s-4 n-14,20 R-.10,.30,.60 L-.05,.35,.62 P.02,.06,.14,30 Q.14,.24,.14,10 f.7,1,1 r-86 o0,-1.06"], [20, "h0,0 H0,20 s-6 n-16,20 R-.10,.30,.60 L-.05,.35,.62 P.02,.06,.14,30 Q.14,.24,.14,10 f.6,1,1 r-86 o0,-1.05", "s"], [40, "h0,0 H0,20 s-4 n-14,20 R-.10,.30,.60 L-.05,.35,.62 P.02,.06,.14,30 Q.14,.24,.14,10 f.7,1,1 r-86 o0,-1.06", "s"]] },
  levanta: { n: 24, b: 3, k: [[0, "h0,0 H0,20 s-4 n-14,20 R-.10,.30,.60 L-.05,.35,.62 P.02,.06,.14,30 Q.14,.24,.14,10 r-86 o0,-1.06"], [10, "h0,-.20 H20,30 s30 n10 R-.30,-.70,.30 L.20,-.50,.20 P.10,.10,.14,10 Q.34,.10,.14 r-40 o-.1,-.62", "s"], [17, "h0,-.40 H20,34 s24 R.10,-.55,.3 L.3,-.5,.2 r0 o0,0", "s"], [24, "", "s"]] },
  borde: { n: 50, b: 3, bucle: 1, k: [[0, "h-.05,0 H-4,14 s-4 n-22,8 R.30,.90,-.02 W100,0,0,1 L.30,.90,-.02 X0,0,0,1 P-.10,.04,.06,60 Q.10,.16,.06,50"], [25, "h-.02,0 H-2,14 s-4 n-24,8 R.30,.90,-.02 W100,0,0,1 L.30,.90,-.02 X0,0,0,1 P-.02,.02,.06,60 Q.16,.12,.06,50", "s"], [50, "h-.05,0 H-4,14 s-4 n-22,8 R.30,.90,-.02 W100,0,0,1 L.30,.90,-.02 X0,0,0,1 P-.10,.04,.06,60 Q.10,.16,.06,50", "s"]] },
  sube: { n: 26, b: 3, k: [[0, "h-.05,0 H-4,14 n-22,8 R.30,.90,-.02 W100,0,0,1 L.30,.90,-.02 X0,0,0,1 P-.10,.04,.06,60 Q.10,.16,.06,50"], [12, "h.05,-.10 H40,20 s30 n-20 R.30,-.70,.1 W60,0,0,1 L.30,-.70,.1 P-.40,-.1,.06,60 Q.30,.45,.1,20", "s"], [19, "h0,-.42 H22,34 s24 R.2,-.55,.2 L.3,-.5,.1", "s"], [26, "", "s"]] },
  agarra: { n: 20, b: 2, k: [[0, "h-.04,-.12 H4,34 s6 R.20,-.10,.20 W40,0,0,.1 L.25,-.10,.15 X0,0,0,.1"], ["s", "h.16,-.18 H22,16 s18,-4 n0,8 R.94,-.06,-.12 W40,0,0,.1 L.94,-.06,-.10 X0,0,0,.1 P-.50,0,.12,24 Q.46,0,.12", "o"], ["c", "h.12,-.16 H18,18 s14,-4 R.70,-.10,-.10 W40,0,0,1 L.70,-.10,-.08 X0,0,0,1 P-.48,0,.12,20 Q.44,0,.12", "s"], ["e", "", "s"]] },
  sujeta: { n: 40, b: 3, bucle: 1, k: [[0, "h.02,-.14 H6,26 s4 n0,10 R.66,.06,-.10 W40,0,0,1 L.66,.06,-.08 X0,0,0,1 f0,-1"], [20, "h.02,-.16 H6,26 s5 n0,10 R.66,.04,-.10 W40,0,0,1 L.66,.04,-.08 X0,0,0,1 f0,-1", "s"], [40, "h.02,-.14 H6,26 s4 n0,10 R.66,.06,-.10 W40,0,0,1 L.66,.06,-.08 X0,0,0,1 f0,-1", "s"]] },
  cabezazo: { n: 14, b: 1, k: [[0, "h-.04,-.12 H-8,26 s-12 n-20,10 R.60,.10,-.10 W40,0,0,1 L.60,.10,-.08 X0,0,0,1"], [5, "h.12,-.16 H22,20 s22 n24,8 R.62,.0,-.10 W40,0,0,1 L.62,.0,-.08 X0,0,0,1 f.6,-1", "i"], [14, "h.02,-.14 H6,26 s4 n0,10 R.66,.06,-.10 W40,0,0,1 L.66,.06,-.08 X0,0,0,1", "s"]] },
  lanzaF: { n: 26, b: 2, k: [[0, "h-.10,-.20 H-4,50 s-6,20 R.30,.0,.10 W40,0,0,1 L.40,.0,.05 X0,0,0,1"], ["s", "h.20,-.20 H24,14 s20,-16 R.96,.10,-.05 W40,0,0,0 L.96,.08,-.05 X0,0,0,0 P-.56,0,.12,36 Q.52,0,.12 f1,-1", "i"], ["o", "h.20,-.22 H28,10 s24,-20 R.90,-.20,-.05 W40,0,0,0 L.90,-.20,-.05 X0,0,0,0 P-.56,0,.12,36 Q.52,0,.12 f1,-1", "l"], ["e", "", "s"]] },
  lanzaU: { n: 26, b: 2, k: [[0, "h0,-.38 H20,30 s20 R.50,-.50,-.05 W40,0,0,1 L.50,-.50,-.05 X0,0,0,1"], ["s", "h0,.04 H-6,28 s-16 n-34,10 R.18,.97,.05 W40,0,0,0 L.18,.97,.05 X0,0,0,0 P-.26,0,.12,30 Q.24,0,.12,20 f1 e.10", "i"], ["o", "h0,.03 H-8,28 s-18 n-36,10 R.05,.96,.12 W40,0,0,0 L.08,.96,.10 X0,0,0,0 f1", "l"], ["e", "", "s"]] },
  lanzaD: { n: 28, b: 2, k: [[0, "h0,.0 H-8,30 s-10 R.30,.80,.0 W40,0,0,1 L.30,.80,.0 X0,0,0,1"], ["s", "h.08,-.44 H34,24 s36 n-6 R.55,-.80,-.05 W40,0,0,0 L.55,-.80,-.05 X0,0,0,0 P-.44,0,.16,20 Q.40,0,.16 f1,-1 e-.08", "i"], ["o", "h.08,-.46 H36,24 s38 n-6 R.52,-.84,-.05 W40,0,0,0 L.52,-.84,-.05 X0,0,0,0 P-.44,0,.16,20 Q.40,0,.16 f1,-1", "l"], ["e", "", "s"]] },
  lanzaB: { n: 30, b: 2, k: [[0, "h0,-.20 H0,30 s4 R.60,.05,-.10 W40,0,0,1 L.60,.05,-.08 X0,0,0,1 r0,0"], ["s", "h0,-.24 H16,24 s14 R.92,.12,-.05 W40,0,0,0 L.92,.12,-.05 X0,0,0,0 f1,-1 r0,180", "i"], ["o", "h0,-.24 H20,24 s18 R.86,-.10,-.05 W40,0,0,0 L.86,-.10,-.05 X0,0,0,0 f1,-1 r0,190", "l"], ["e", "r0,360", "s"]] },
  preso: { n: 24, b: 2, bucle: 1, k: [[0, "h0,.04 H-10,30 s-10 n-18,10 R.10,-.30,.45 L.20,-.25,.40 P-.10,.10,.1,50 Q.12,.14,.1,40 f.7,1"], [12, "h0,.04 H-8,34 s-8 n-14,10 R.16,-.34,.40 L.12,-.20,.46 P.02,.14,.1,50 Q-.02,.10,.1,40 f.6,1", "s"], [24, "h0,.04 H-10,30 s-10 n-18,10 R.10,-.30,.45 L.20,-.25,.40 P-.10,.10,.1,50 Q.12,.14,.1,40 f.7,1", "s"]] },
  mareado: { n: 70, b: 8, bucle: 1, k: [[0, "h.04,-.10 H10,34,6 s18,0,8 n16,10,14 R.06,-.85,.16 L.14,-.85,.14 f.6,1,.7"], [35, "h-.04,-.10 H4,34,-6 s14,0,-8 n10,10,-14 R.10,-.85,.12 L.06,-.85,.18 f.6,1,.7", "s"], [70, "h.04,-.10 H10,34,6 s18,0,8 n16,10,14 R.06,-.85,.16 L.14,-.85,.14 f.6,1,.7", "s"]] },
  // ---------- con arma en la mano derecha
  aTajo1: { k: [["a", "h-.04,-.12 H0,54 s2,24 R.02,-.06,.52 W128,42"], ["s", "h.10,-.15 H10,16 s12,-20 n2,10 R.88,-.10,-.04 W6,-8 Q.40,0,.10", "i"], ["o", "h.11,-.15 H11,10 s13,-30 n2,10 R.66,-.22,-.44 W-8,-58 Q.40,0,.10", "o"], ["c", "h.10,-.15 H10,12 s12,-28 R.62,-.24,-.42 W-8,-54 Q.40,0,.10", "l"], ["e", "", "s"]] },
  aTajo2: { k: [["a", "h.06,-.15 H10,8 s12,-34 R.42,-.12,-.52 W14,-86 Q.38,0,.10"], ["s", "h.12,-.15 H8,44 s8,14 R.90,-.02,.24 W8,18 Q.42,0,.10", "i"], ["o", "h.10,-.14 H4,56 s4,30 R.36,.04,.76 W18,94 Q.42,0,.10", "o"], ["c", "h.08,-.14 H4,54 s4,28 R.36,.0,.72 W20,90 Q.40,0,.10", "l"], ["e", "", "s"]] },
  aEstocada: { k: [["a", "h-.14,-.18 H-2,62 s-2,20 R-.26,-.22,.24 W4,4 L.70,-.05,.0 f0,-1"], ["s", "h.26,-.24 H16,18 s14,-26 n-2,8 R.98,-.02,-.04 W1,0 L.10,-.30,.45 P-.62,0,.12,32,0,46 Q.58,0,.12 f.8,-1", "i"], ["o", "h.28,-.25 H17,16 s15,-28 n-2,8 R.98,-.03,-.04 W1,0 L.05,-.30,.48 P-.62,0,.12,34,0,46 Q.58,0,.12 f.8,-1", "l"], ["c", "h.24,-.24 H14,18 s12,-24 R.86,-.08,.0 W3,0 L.15,-.3,.4 P-.60,0,.12,30,0,46 Q.56,0,.12", "s"], ["e", "", "s"]] },
  aRevés: { k: [["a", "h-.10,-.16 H-4,70 s-4,34 R-.34,.10,.66 W160,46 Q.26,.04,.1,-14 f0,-1"], ["s", "h.18,-.20 H14,14 s14,-24 R.94,.0,-.04 W4,0 P-.50,0,.14,26 Q.50,0,.12 f.8,-1", "i"], ["o", "h.20,-.21 H16,2 s16,-42 R.52,-.12,-.66 W-4,-84 P-.50,0,.14,30 Q.50,0,.12 f.8,-1", "o"], ["c", "h.18,-.20 H14,6 s14,-38 R.52,-.16,-.60 W-4,-78 P-.50,0,.14,28 Q.50,0,.12", "l"], ["e", "", "s"]] },
  aArriba: { k: [["a", "h0,-.30 H14,48 s18,26 n-14,12 R.18,-.82,.34 W-60,24"], ["s", "h.04,-.02 H-4,24 s-8,-6 n-24,14 R.62,.62,.04 W58,0 P-.28,0,.12,24 f.7,-1", "i"], ["o", "h.02,.0 H-10,34 s-16,4 n-34,14 R-.06,.97,.12 W128,8 P-.26,0,.12,26 f.7,-1", "o"], ["c", "h.0,-.04 H-8,36 s-12,6 n-26,14 R-.16,.88,.20 W138,14", "l"], ["e", "", "s"]] },
  aBajo: { k: [["a", "h-.08,-.42 H16,56 s16,24 n-10,12 R-.06,-.42,.42 W14,30 P-.40,0,.2,10,6,50 Q.36,0,.18"], ["s", "h.10,-.48 H24,20 s24,-18 n-16,10 R.90,-.66,-.02 W-10,-4 P-.50,0,.2,34,6,50 Q.56,0,.16", "i"], ["o", "h.10,-.48 H24,12 s24,-28 n-16,10 R.66,-.74,-.40 W-8,-52 P-.50,0,.2,34,6,50 Q.56,0,.16", "o"], ["c", "h.06,-.46 H22,18 s22,-20 n-14,10 R.60,-.72,-.34 W-6,-44 P-.48,0,.2,28,6,50 Q.50,0,.16", "l"], ["e", "h0,-.40 H20,36 s22 n-10,14 R.30,-.50,.16 L.42,-.44,.06 P-.40,0,.20,14,6,48 Q.34,0,.18,0,6,12", "s"]] },
  aCarga: { k: [["a", "h-.02,-.18 H18,54 s10,24 R-.20,-.14,.40 W16,16"], ["s", "h.18,-.26 H32,20 s16,-24 n-12,8 R.97,-.06,-.04 W0,0 L.0,-.3,.5 P-.78,.10,.12,56 Q.48,0,.12 f1,-1", "i"], ["o", "h.20,-.26 H32,18 s16,-26 n-12,8 R.97,-.08,-.04 W0,0 L.0,-.3,.5 P-.70,.06,.12,50 Q.36,0,.12 f1,-1", "l"], ["c", "h.12,-.24 H22,22 s14,-20 R.70,-.24,.0 W6,0 P-.50,0,.12,30 Q.42,0,.12", "s"], ["e", "", "s"]] },
  aMazazo: { k: [["a", "h-.18,-.10 H-18,58 s-20,22 n-8,14 R-.22,.88,.14 W172,6 L.42,.12,.30 P-.44,0,.14,0,0,56 Q.34,.14,.10,-22 f.2,-1"], ["s", "h.28,-.34 H32,12 s28,-20 n-14,8 R.90,-.22,-.12 W-24,-2 L.80,-.30,-.2 P-.70,0,.14,40,0,46 Q.66,0,.14 f1,-1 e.05", "i"], ["o", "h.30,-.40 H38,8 s34,-22 n-20,8 R.76,-.62,-.12 W-46,-4 L.70,-.6,-.2 P-.70,0,.14,44,0,46 Q.66,0,.14 f1,-1 e-.06", "o"], ["c", "h.28,-.38 H36,10 s32,-20 n-18,8 R.74,-.64,-.10 W-46,-4 L.70,-.6,-.2 P-.68,0,.14,40,0,46 Q.64,0,.14 f.5,-1", "l"], ["e", "", "s"]] },
  aLuna: { k: [["a", "h-.02,-.38 H18,56 s20,28 n-18,12 R.0,-.84,.44 W-80,30 P-.38,0,.2,0,6,50 Q.34,0,.18 f.2,-1"], ["s", "h.02,.08 H-6,18 s-12,-10 n-36,12 R.48,.86,.0 W74,0 L.2,-.3,.5 P-.20,0,.12,44 Q.20,0,.10,34 f1,-1 e.12", "i"], ["o", "h0,.06 H-14,36 s-20,8 n-40,12 R-.30,.92,.16 W142,8 L.3,-.2,.5 P-.20,0,.12,40 Q.20,0,.10,30 f1,-1 e.05", "o"], ["c", "h0,-.02 H-10,38 s-16,10 n-30,12 R-.36,.80,.24 W152,14 f.5", "l"], ["e", "", "s"]] },
  aGiro: { k: [["a", "h0,-.38 H10,80 s12,34 R-.46,-.40,.58 W186,30 P-.40,0,.2 Q.36,0,.18 f.2,-1 r0,0"], ["s", "h0,-.44 H16,14 s18,-14 R.90,-.56,.0 W-8,0 L.0,-.4,.6 P-.46,0,.22,20 Q.46,0,.2 f1,-1 r0,0", "i"], ["o", "h0,-.44 H16,14 s18,-14 R.90,-.52,.0 W-6,0 L.0,-.4,.6 P-.46,0,.22,20 Q.46,0,.2 f1,-1 r0,-360", "l"], ["c", "h0,-.36 H14,20 s16,-24 R.60,-.56,-.40 W-6,-50 r0,-360", "s"], ["e", "r0,-360", "s"]] },
  aAireN: { k: [["a", "H4,60 s4,26 R-.30,.0,.66 W160,34 P-.12,.36,.12,40 Q.22,.46,.12,16 r0,0"], ["s", "H4,20 s4,-10 R.92,.04,.04 W2,2 L.0,.1,.7 P-.18,.40,.14,40 Q.24,.42,.14,16 r0,0 f.7,-1", "i"], ["o", "H4,20 s4,-10 R.92,.04,.04 W2,2 L.0,.1,.7 P-.18,.40,.14,40 Q.24,.42,.14,16 r0,-360 f.7,-1", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16 r0,-360", "s"]] },
  aAireF: { k: [["a", "H-14,46 s-20,14 n-6 R-.18,.90,.20 W160,8 L.40,.20,.35 P-.34,.24,.10,60 Q.02,.40,.12,40"], ["s", "H16,20 s18,-14 R.92,.12,-.04 W14,0 L.3,-.2,.5 P-.36,.16,.10,50 Q.36,.46,.12,4 f1,-1", "i"], ["o", "H26,14 s30,-18 R.66,-.68,-.08 W-54,-2 L.2,-.2,.6 P-.40,.20,.10,50 Q.30,.44,.12,4 f1,-1", "o"], ["c", "H22,18 s24,-14 R.60,-.70,-.04 W-56,0 P-.36,.2,.10,46 Q.26,.42,.12,8", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  aAireB: { k: [["a", "H10,20 s14,-26 n0,20 R.50,-.10,-.44 W24,-60 P-.10,.30,.12,30 Q.24,.42,.12,10"], ["s", "H-6,58 s-8,44 n0,96 R-.92,.06,.34 W176,16 L.4,.0,.3 P-.40,.24,.12,40 Q.20,.40,.12,10 f1,-1", "i"], ["o", "H-8,66 s-10,54 n0,100 R-.62,-.36,.62 W204,40 L.4,.0,.3 P-.42,.22,.12,40 Q.20,.40,.12,10 f1,-1", "o"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  aAireU: { k: [["a", "H14,40 s16,16 n-20 R.62,-.52,.20 W-30,16 P-.10,.40,.12,20 Q.26,.50,.12,4"], ["s", "H-8,28 s-12,-2 n-36 R.36,.90,.02 W72,0 P-.26,.14,.10,50 Q.14,.24,.12,40 f1,-1 e.08", "i"], ["o", "H-18,36 s-22,8 n-40 R-.66,.70,.14 W162,8 P-.24,.18,.10,50 Q.20,.34,.12,40 f1,-1", "o"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  aAireD: { k: [["a", "H-6,34 s-8 R.12,.80,.10 W-64,0 L.40,.20,.40 P-.12,.50,.14,10 Q.22,.60,.14 f.2,-1"], ["s", "H12,30 s14 n26 R.20,-.90,-.06 W-90,0 L.22,-.80,-.1 P-.20,.44,.16,20 Q.20,.52,.16,6 f1,-1 e.08", "i"], ["o", "H12,30 s14 n26 R.20,-.92,-.06 W-90,0 L.22,-.82,-.1 P-.20,.46,.16,20 Q.20,.54,.16,6 f1,-1 e.04", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  // ---------- a mano (garras, magia, puños)
  mGolpe1: { k: [["a", "h-.03,-.11 H2,30 s4,-8 L.20,-.14,.16"], ["s", "h.10,-.13 H8,54 s10,24 L.98,.04,-.06 X0,0,0,.2 Q.40,0,.10", "i"], ["o", "h.10,-.13 H8,56 s10,26 L.94,.02,-.08 X0,0,0,.2 Q.40,0,.10", "l"], ["e", "", "s"]] },
  mGolpe2: { k: [["a", "h.0,-.13 H2,58 s2,26 R-.06,-.18,.36"], ["s", "h.14,-.16 H12,10 s14,-34 n2,8 R.98,.04,-.10 P-.42,0,.12,30 Q.42,0,.10", "i"], ["o", "h.14,-.16 H12,8 s14,-38 n2,8 R.90,-.02,-.22 P-.42,0,.12,32 Q.42,0,.10", "l"], ["e", "", "s"]] },
  mGolpe3: { k: [["a", "h-.10,-.22 H6,60 s10,26 R-.18,-.60,.34 L.4,-.1,.1 f0,-1"], ["s", "h.18,-.04 H-4,12 s-6,-28 n-14,8 R.78,.52,-.06 L.1,-.3,.5 P-.50,0,.12,36 Q.46,0,.12 f1,-1 e.06", "i"], ["o", "h.16,-.02 H-8,6 s-10,-34 n-18,8 R.54,.80,-.10 L.1,-.3,.5 P-.50,0,.12,38 Q.46,0,.12 f1,-1", "o"], ["e", "", "s"]] },
  mBarre: { k: [["a", "h-.08,-.14 H-2,68 s0,34 R-.40,.26,.68 f.1,-1"], ["s", "h.18,-.20 H14,14 s16,-22 R.94,.0,.06 P-.48,0,.14,26 Q.50,0,.12 f1,-1", "i"], ["o", "h.20,-.22 H18,0 s20,-46 R.48,-.36,-.62 P-.48,0,.14,30 Q.50,0,.12 f1,-1", "o"], ["c", "h.18,-.21 H16,4 s18,-42 R.46,-.40,-.56 P-.48,0,.14,28 Q.50,0,.12", "l"], ["e", "", "s"]] },
  mArriba: { k: [["a", "h0,-.30 H14,48 s18,24 n-14 R.20,-.84,.24 L.3,-.5,.1"], ["s", "h.04,.02 H-6,18 s-10,-12 n-28,12 R.42,.90,.0 L.1,-.4,.5 P-.26,0,.12,28 f.8,-1 e.08", "i"], ["o", "h.02,.02 H-10,30 s-16,4 n-34,12 R-.06,.97,.14 L.1,-.4,.5 P-.26,0,.12,28 f.8,-1", "o"], ["e", "", "s"]] },
  mBajo: { k: [["a", "h-.04,-.42 H16,50 s20,20 n-12,12 R-.05,-.50,.44 P-.40,0,.2,10,6,50 Q.36,0,.18"], ["s", "h.08,-.48 H26,18 s28,-20 n-18,10 R.88,-.72,-.02 P-.50,0,.2,34,6,50 Q.56,0,.16", "i"], ["o", "h.08,-.48 H26,10 s28,-32 n-18,10 R.60,-.80,-.40 P-.50,0,.2,34,6,50 Q.56,0,.16", "o"], ["e", "h0,-.40 H20,36 s22 n-10,14 R.30,-.50,.16 L.42,-.44,.06 P-.40,0,.20,14,6,48 Q.34,0,.18,0,6,12", "s"]] },
  mPlacaje: { k: [["a", "h-.02,-.20 H18,50 s10,20 R-.10,-.4,.4"], ["s", "h.20,-.28 H40,56 s12,22 n-26,10 R.34,-.52,.10 L.50,-.10,.0 P-.80,.10,.12,58 Q.46,0,.12 f1,-1", "i"], ["o", "h.20,-.28 H40,56 s12,22 n-26,10 R.34,-.52,.10 L.50,-.10,.0 P-.70,.04,.12,50 Q.34,0,.12 f1,-1", "l"], ["c", "h.10,-.24 H22,40 s12,8 P-.50,0,.12,30 Q.42,0,.12", "s"], ["e", "", "s"]] },
  mEmpuje: { k: [["a", "h-.18,-.24 H-4,74 s0,28 R-.30,-.36,.30 L.02,-.34,.52 P-.44,0,.14,0,0,56 Q.34,0,.10,-6 f.1,-1"], ["s", "h.26,-.24 H18,22 s16,-6 n-2,10 R.94,.02,-.18 L.94,.0,-.14 P-.68,0,.14,38 Q.60,0,.12 f1,-1 e.04", "i"], ["o", "h.28,-.25 H19,20 s17,-8 n-2,10 R.95,.02,-.18 L.95,.0,-.14 P-.68,0,.14,40 Q.60,0,.12 f1,-1", "l"], ["c", "h.24,-.24 H16,22 s14,-6 R.86,-.04,-.12 L.86,-.06,-.10 P-.66,0,.14,36 Q.58,0,.12", "s"], ["e", "", "s"]] },
  mMartillo: { k: [["a", "h-.16,-.06 H-20,40 s-24,4 n-4,12 R.0,.95,-.02 W0,0,0,1 L.04,.95,-.06 X0,0,0,1 P-.42,0,.14 Q.32,.12,.10,-20 f.6,-1 e.06"], ["s", "h.26,-.36 H34,24 s34,-4 n-20,10 R.80,-.48,-.16 W0,0,0,1 L.80,-.50,-.14 X0,0,0,1 P-.68,0,.14,40 Q.62,0,.14 f1,-1 e-.06", "i"], ["o", "h.26,-.40 H38,24 s40,-4 n-24,10 R.66,-.74,-.16 W0,0,0,1 L.66,-.76,-.14 X0,0,0,1 P-.68,0,.14,42 Q.62,0,.14 f1,-1 e-.08", "o"], ["c", "h.24,-.38 H36,24 s38,-4 n-22,10 R.66,-.74,-.16 W0,0,0,1 L.66,-.76,-.14 X0,0,0,1 P-.66,0,.14,40 Q.60,0,.14", "l"], ["e", "", "s"]] },
  mCielo: { k: [["a", "h0,-.40 H18,40 s22,6 n-20 R.10,-.70,.36 L.24,-.70,.30 P-.38,0,.2 Q.34,0,.18 f.2,-1"], ["s", "h0,.08 H-8,28 s-14 n-38,12 R.12,.97,.10 L.16,.97,.08 P-.20,0,.12,42 Q.20,0,.10,34 f1,-1 e.14", "i"], ["o", "h0,.07 H-10,28 s-16 n-40,12 R.0,.94,.26 L.06,.94,.24 P-.20,0,.12,40 Q.20,0,.10,30 f1,-1 e.06", "o"], ["e", "", "s"]] },
  mAbre: { k: [["a", "h0,-.36 H16,40 s24 n14 R.42,-.30,-.24 L.44,-.30,-.20 f.1,-1"], ["s", "h0,-.42 H8,38 s4 n-14 R-.10,-.40,.92 L.56,-.40,.80 P-.48,0,.24 Q.46,0,.22 f1,-1 e-.06", "i"], ["o", "h0,-.42 H6,38 s0 n-16 R-.14,-.34,.92 L.58,-.34,.80 P-.48,0,.24 Q.46,0,.22 f1,-1", "l"], ["e", "", "s"]] },
  mAireN: { k: [["a", "H6,34 s20 R.30,-.30,.0 L.34,-.30,.0 P.0,.50,.08,10 Q.24,.56,.08 r0,0"], ["s", "H0,34 s-10 n-6 R.10,.20,.92 L.40,.20,.86 P-.44,.16,.24,40 Q.46,.24,.22,10 r0,60 f.8,-1", "i"], ["o", "H0,34 s-10 n-6 R.10,.20,.92 L.40,.20,.86 P-.44,.16,.24,40 Q.46,.24,.22,10 r0,420 f.8,-1", "o"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16 r0,360", "s"]] },
  mAireF: { k: [["a", "H-14,40 s-18,6 R.02,.90,.10 L.08,.90,.06 P-.34,.24,.10,60 Q.02,.40,.12,40"], ["s", "H16,26 s18,-6 R.88,.18,-.10 L.88,.16,-.08 P-.36,.16,.10,50 Q.34,.44,.12,4 f1,-1", "i"], ["o", "H26,22 s30,-6 R.62,-.68,-.10 L.62,-.70,-.08 P-.40,.20,.10,50 Q.30,.44,.12,4 f1,-1", "o"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  mAireB: { k: [["a", "H20,34 s16 P.10,.56,.08,0 Q.26,.56,.10"], ["s", "h0,0 H46,30 s14 n-14,60 R.36,-.20,.40 L.50,-.10,.30 P-1.0,.96,.02,60 Q.22,.44,.12,10 f1,-1", "i"], ["o", "h0,0 H46,30 s14 n-14,60 R.36,-.20,.40 L.50,-.10,.30 P-.98,.92,.02,60 Q.22,.44,.12,10 f1,-1", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  mAireU: { k: [["a", "H16,34 s20 n-10 R.3,-.4,.3 L.3,-.4,.2 P.05,.42,.1,10 Q.26,.52,.1 r0"], ["s", "H-6,30 s-4 n-20 R-.2,-.2,.6 L.1,-.2,.6 P.90,1.20,.02,-20 Q.10,.36,.1,20 r-70 f1,-1", "i"], ["o", "H-6,30 s0 n-10 R-.2,-.2,.6 L.1,-.2,.6 P.70,.90,.02,-10 Q.10,.40,.1,20 r-250 f1,-1", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16 r-360", "s"]] },
  mAireD: { k: [["a", "H-4,34 s10 R.10,.60,.30 L.20,.60,.26 P.0,.56,.08,-10 Q.14,.58,.08,-10 e-.06"], ["s", "H2,34 s2 n20 R-.10,.70,.44 L.10,.72,.40 P-.05,-.10,.06,30 Q.07,-.10,.06,30 f1,-1 e.12", "i"], ["o", "H2,34 s2 n20 R-.10,.72,.44 L.10,.74,.40 P-.05,-.10,.06,30 Q.07,-.10,.06,30 f1,-1 e.08", "l"], ["e", "H6,32 s8 P-.26,.18,.10,34 Q.18,.30,.12,16", "s"]] },
  // ---------- especiales y magia
  lanza: { k: [["a", "h-.12,-.12 H-10,62 s-10,28 R-.46,.36,.50 W120,40 L.70,.10,.0 Q.32,.06,.1,-14"], ["s", "h.16,-.18 H18,14 s18,-26 R.92,.10,-.08 W-10,0 L.10,-.40,.40 P-.50,0,.12,30 Q.46,0,.12 f.8,-1", "i"], ["o", "h.18,-.20 H24,10 s24,-32 R.62,-.44,-.24 W-50,-10 L.10,-.40,.40 P-.50,0,.12,30 Q.46,0,.12 f.6,-1", "o"], ["e", "", "s"]] },
  conjura: { k: [["a", "h-.08,-.14 H-4,58 s-6,20 R-.10,.20,.40 W110,20 L.0,-.10,.30 f0,-1"], ["s", "h.12,-.14 H10,26 s8,-8 R.92,.16,.02 W58,0 L.90,.06,-.06 X0,0,0,.05 P-.40,0,.12,16 Q.40,0,.12 f.9,-1", "i"], ["o", "h.12,-.14 H10,26 s8,-8 R.92,.18,.02 W60,0 L.92,.08,-.06 X0,0,0,.05 P-.40,0,.12,16 Q.40,0,.12 f.9,-1", "l"], ["c", "h.10,-.13 H8,28 s8,-6 R.80,.10,.05 W62,0 L.80,.0,.0 P-.38,0,.12,10 Q.38,0,.12", "s"], ["e", "", "s"]] },
  invoca: { k: [["a", "h0,-.28 H16,38 s20,6 n6 R.22,-.60,.30 W70,20 L.30,-.60,.24 f0,-1"], ["s", "h0,.02 H-6,34 s-10,4 n-26,12 R.16,.95,.14 W92,0 L.20,.86,.20 X0,0,0,.05 P-.24,0,.12,14 f1,-1 e.08", "i"], ["o", "h0,.02 H-6,34 s-10,4 n-28,12 R.16,.96,.14 W92,0 L.20,.88,.20 X0,0,0,.05 P-.24,0,.12,14 f1,-1 e.05", "l"], ["c", "h0,.0 H-4,34 s-8,4 n-20,12 R.18,.80,.18 W92,4 L.24,.70,.22", "s"], ["e", "", "s"]] },
  aplasta: { k: [["a", "h-.04,.06 H-12,38 s-16,8 n-4 R-.04,.94,.10 W150,0 L.06,.88,.0 X0,0,0,.6 f.4,-1 e.08"], ["s", "h.12,-.46 H34,28 s34,0 n-20,10 R.56,-.86,-.10 W-62,0 L.56,-.86,-.08 X0,0,0,.6 P-.46,0,.18,24 Q.44,0,.18 f1,-1 e-.10", "i"], ["o", "h.12,-.48 H36,28 s36,0 n-22,10 R.54,-.90,-.10 W-64,0 L.54,-.90,-.08 X0,0,0,.6 P-.46,0,.18,24 Q.44,0,.18 f1,-1 e-.08", "l"], ["c", "h.10,-.44 H32,28 s32,0 n-18,10 R.52,-.86,-.06 W-62,0 L.52,-.86,-.06 P-.46,0,.18,20 Q.44,0,.18", "s"], ["e", "", "s"]] },
  embiste: { k: [["a", "h-.16,-.26 H10,56 s10,22 R-.30,-.10,.36 W10,10 L.60,-.05,.0 P-.44,0,.14 Q.30,0,.10 f0,-1"], ["s", "h.18,-.24 H36,22 s14,-20 n-22,8 R.96,-.04,-.06 W0,0 L-.10,-.30,.50 P-.86,.24,.10,64 Q-.30,.30,.10,50 f1,-1 e.06", "i"], ["o", "h.18,-.24 H36,20 s14,-22 n-22,8 R.96,-.06,-.06 W0,0 L-.10,-.30,.50 P-.80,.20,.10,64 Q-.34,.26,.10,50 f1,-1 e.04", "l"], ["e", "", "s"]] },
  sube1: { k: [["a", "h0,-.40 H20,44 s22,16 n-24 R.10,-.70,.30 W-40,20 L.3,-.6,.2 f0,-1"], ["s", "h0,0 H-8,24 s-12,-8 n-34,10 R.34,.95,-.02 W84,0 L-.05,-.50,.50 P-.22,.04,.08,60 Q.14,.40,.10,10 f1,-1 e.16", "i"], ["o", "h0,0 H-6,30 s-10,-4 n-30,10 R.24,.97,.02 W88,0 L-.05,-.50,.50 P-.18,.02,.08,60 Q.12,.30,.10,20 f1,-1 e.08", "l"], ["e", "H-4,34 s-2 n-10 R.0,.60,.40 L.1,.56,.34 P-.20,.06,.12,50 Q.12,.14,.12,40", "s"]] },
  gira: { k: [["a", "h0,-.30 H14,60 s14,26 R-.30,-.30,.5 W170,20 L.2,-.4,.3 r0,0 f0,-1"], ["s", "h0,-.08 H4,24 s4,-6 R.90,.06,.10 W2,0 L.10,.10,.90 P-.20,.14,.12,30 Q.22,.20,.12,16 r0,0 f1,-1", "i"], ["o", "h0,-.08 H4,24 s4,-6 R.90,.10,.10 W4,0 L.10,.12,.90 P-.20,.16,.12,30 Q.22,.22,.12,16 r0,-1080 f1,-1", "l"], ["e", "r0,-1080", "s"]] },
  para: { k: [["a", "h-.06,-.20 H4,60 s4,22 R.30,.10,-.02 W104,-10 L.44,.06,.0 f0,-1"], ["s", "h-.06,-.20 H4,60 s4,22 R.32,.12,-.02 W104,-10 L.46,.08,.0 f0,-1", "o"], ["o", "h-.06,-.20 H4,60 s4,22 R.32,.12,-.02 W104,-10 L.46,.08,.0 f0,-1", "l"], ["e", "", "s"]] },
  abrazo: { k: [["a", "h-.10,-.10 H-10,40 s-12 R.20,.40,.80 L.40,.40,.70 f.6,-1"], ["s", "h.22,-.20 H24,20 s20 n-10 R.86,.0,-.30 L.86,.0,-.26 P-.60,0,.14,34 Q.54,0,.14 f1,-1", "i"], ["o", "h.22,-.20 H24,20 s22 n-10 R.70,-.04,-.36 L.70,-.04,-.30 P-.60,0,.14,34 Q.54,0,.14 f1,-1", "l"], ["e", "", "s"]] },
  rugido: { k: [["a", "h-.06,-.24 H20,38 s26 n24 R.10,-.50,.40 L.24,-.50,.34 f0,-1"], ["s", "h.06,-.02 H-12,34 s-20 n-26,10 R-.12,-.10,.86 L.30,-.10,.80 X0,0,0,.1 P-.44,0,.2 Q.42,0,.2 f1,-1 e.08", "i"], ["o", "h.06,-.02 H-10,34 s-18 n-22,10 R-.14,-.06,.88 L.30,-.06,.82 X0,0,0,.1 P-.44,0,.2 Q.42,0,.2 f1,-1 e.05", "l"], ["e", "", "s"]] },
  bebe: { k: [["a", "R.30,.10,-.05 W80,0,0,1 n-6"], ["s", "h0,-.04 H-6,34 s-10 n-30,20 R.28,.42,-.22 W80,0,0,1", "s"], ["o", "h0,-.04 H-6,34 s-10 n-32,20 R.28,.44,-.22 W80,0,0,1", "l"], ["e", "", "s"]] },
  // ---------- victoria y burla
  gana: { n: 120, b: 8, bucle: 1, k: [[0, ""], [16, "h0,-.24 H12,44 s16 R.10,-.50,.40 L.2,-.5,.3", "o"], [30, "h0,.04 H-6,48 s-10,6 n-14,30 R.10,.97,.16 W88,0 L-.02,-.42,.40 X0,0,0,.8 P-.24,0,.16,10 Q.20,0,.14 f.8,.6 e.05", "b"], [75, "h0,.02 H-4,48 s-8,6 n-10,32 R.10,.96,.16 W90,0 L-.02,-.42,.40 X0,0,0,.8 P-.24,0,.16,10 Q.20,0,.14 f.6,.6", "s"], [120, "h0,.04 H-6,48 s-10,6 n-14,30 R.10,.97,.16 W88,0 L-.02,-.42,.40 X0,0,0,.8 P-.24,0,.16,10 Q.20,0,.14 f.8,.6", "s"]] },
  aplaude: { n: 40, b: 8, bucle: 1, k: [[0, "h0,-.04 H2,44 s4 n6,26 R.44,-.20,-.10 W0,0,0,0 L.46,-.20,-.06 X0,0,0,0 f.2"], [20, "h0,-.05 H2,44 s4 n6,26 R.40,-.24,.20 W0,0,0,0 L.42,-.24,.18 X0,0,0,0 f.2", "s"], [40, "h0,-.04 H2,44 s4 n6,26 R.44,-.20,-.10 W0,0,0,0 L.46,-.20,-.06 X0,0,0,0 f.2", "s"]] },
  burla: { n: 70, b: 6, k: [[0, ""], [14, "h0,-.10 H-4,60 s-6,16 n-8,36 R.0,-.40,.50 W120,40 L.70,.10,.10 X0,0,0,.2 f.3,1", "s"], [30, "h0,-.06 H-8,60 s-10,16 n-14,36 R.0,-.40,.50 W120,40 L.62,.30,.10 X0,0,0,.9 f.9,1", "s"], [44, "h0,-.08 H-4,60 s-6,16 n-6,36 R.0,-.40,.50 W120,40 L.72,.06,.10 X0,0,0,.2 f.3,1", "s"], [58, "h0,-.06 H-8,60 s-10,16 n-14,36 R.0,-.40,.50 W120,40 L.62,.30,.10 X0,0,0,.9 f.9,1", "s"], [70, "", "s"]] }
};
var EAS = { l: (t) => t, s: (t) => t * t * (3 - 2 * t), o: (t) => 1 - (1 - t) ** 3, i: (t) => t * t * t, b: (t) => {
  const c = 1.9;
  return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2;
}, h: (t) => t >= 1 ? 1 : 0 };
var comp = /* @__PURE__ */ new Map();
function compila(nom, quien, mv) {
  const id = quien + "|" + nom + "|" + (mv ? mv.s + "," + mv.a + "," + mv.r : "");
  let c = comp.get(id);
  if (c) return c;
  const a = A[nom];
  if (!a) throw new Error("anim " + nom);
  const g2 = pose(GUARDIA[quien]), T3 = mv ? { a: Math.max(1, mv.s * 0.58), s: mv.s, o: mv.s + mv.a, c: mv.s + mv.a + mv.r * 0.42, e: mv.s + mv.a + mv.r } : { a: 6, s: 10, o: 14, c: 20, e: 30 };
  c = { n: mv ? T3.e : a.n || T3.e, bucle: a.bucle, b: a.b || 2, t: [], p: [], e: [], T: T3 };
  for (const [t, s, e] of a.k) {
    const suma = s.includes("+");
    const p = pose(suma ? "" : s, g2);
    if (suma) {
      const d = pose(s.replace(/\+/g, ""));
      for (let i = 0; i < NP; i++) p[i] += d[i];
    }
    c.t.push(typeof t === "number" ? t : T3[t]);
    c.p.push(p);
    c.e.push(EAS[e || "l"]);
  }
  if (mv && c.t[0] > 0) {
    c.t.unshift(0);
    c.p.unshift(null);
    c.e.unshift(EAS.l);
    c.e[1] = EAS.o;
  }
  comp.set(id, c);
  return c;
}
function muestra(c, f, o, desde) {
  if (c.bucle) f = (f % c.n + c.n) % c.n;
  const n = c.t.length;
  let i = 0;
  while (i < n - 1 && f >= c.t[i + 1]) i++;
  const p = c.p[i] || desde;
  if (i >= n - 1) {
    o.set(p);
    return o;
  }
  const q2 = c.p[i + 1], k = c.e[i + 1](lim((f - c.t[i]) / (c.t[i + 1] - c.t[i] || 1), 0, 1));
  for (let j = 0; j < NP; j++) o[j] = p[j] + (q2[j] - p[j]) * k;
  return o;
}
var TAU = Math.PI * 2;
function pie(f, amp, alto, ap) {
  f = (f % 1 + 1) % 1;
  if (f < ap) {
    const u2 = f / ap;
    return [mez(amp, -amp * 1.12, u2), 0, u2 < 0.2 ? mez(-18, 0, u2 / 0.2) : u2 > 0.55 ? mez(0, 48, (u2 - 0.55) / 0.45) : 0];
  }
  const u = (f - ap) / (1 - ap), e = u * u * (3 - 2 * u);
  return [mez(-amp * 1.12, amp, e), alto * Math.sin(Math.PI * Math.pow(u, 0.82)) * (1 - 0.28 * u), mez(58, -18, e)];
}
function carrera(o, g2, f, k, est) {
  o.set(g2);
  const amp = mez(0.3, 0.62, k) * est, ap = mez(0.62, 0.36, k), alt = mez(0.12, 0.62, k), [px, py, pp] = pie(f, amp, alt, ap), [qx, qy, qp] = pie(f + 0.5, amp, alt, ap), s = Math.sin(TAU * f), c2 = Math.cos(TAU * 2 * f + 0.6);
  o[28] = px;
  o[29] = py;
  o[30] = 0.07;
  o[31] = pp;
  o[33] = 16;
  o[34] = qx;
  o[35] = qy;
  o[36] = 0.07;
  o[37] = qp;
  o[39] = 8;
  o[0] = 0.02;
  o[1] = mez(-0.05, -0.13, k) + mez(0.018, 0.055, k) * c2;
  o[3] = mez(6, 24, k);
  o[4] = 24 - s * mez(6, 15, k);
  o[5] = s * 3;
  o[6] = mez(4, 12, k);
  o[7] = s * mez(10, 26, k);
  o[8] = 0;
  o[9] = mez(0, -14, k);
  o[10] = 14;
  const a = Math.cos(TAU * f), br = mez(0.26, 0.62, k);
  if (o[18] < 0.5 || k > 0.3) {
    o[12] = -a * br + 0.06;
    o[13] = -0.62 + 0.24 * a * a * k + Math.max(0, -a) * 0.22 * k;
    o[14] = 0.14;
  }
  if (o[18] > 0.5) {
    o[16] = mez(o[16], 150 - a * 22, k);
    o[17] = 18;
  }
  o[20] = a * br + 0.1;
  o[21] = -0.6 + 0.24 * a * a * k + Math.max(0, a) * 0.22 * k;
  o[22] = 0.14;
  o[40] = 0.15 * k;
  return o;
}

// ../folixa/web/js/luchadores.js
var g = (an, s, a, r, d, ang, kb, kg, x = {}) => ({ an, s, a, r, d, ang, kb, kg, b: "arma", rad: 0.34, fx: "corte", ...x });
var m = (an, s, a, r, d, ang, kb, kg, x = {}) => ({ an, s, a, r, d, ang, kb, kg, b: "manoR", rad: 0.4, fx: "golpe", ...x });
var ORDEN = ["pelayo", "xana", "mineru", "trasgu", "nuberu", "osu"];
var L = {
  pelayo: {
    nombre: "Pelayo",
    apodo: "Rei de los ástures",
    color: [1, 0.78, 0.28],
    css: "#ffc548",
    peso: 96,
    anda: 0.072,
    corre: 0.168,
    dash: 0.19,
    aAire: 85e-4,
    vAire: 0.118,
    grav: 94e-4,
    cae: 0.168,
    caeR: 0.262,
    salto: 0.273,
    corto: 0.19,
    salto2: 0.264,
    saltos: 2,
    ancho: 0.34,
    zancada: 1.9,
    frase: "Echó a un ejército de la peña a pedradas.",
    gana: "¡De Covadonga nun pasa naide!",
    g: {
      jab: [g("aTajo1", 5, 3, 13, 3, 60, 22, 30), g("aTajo2", 5, 3, 13, 3, 60, 22, 30), g("aEstocada", 7, 3, 22, 5.5, 361, 40, 90, { av: 0.05 })],
      lado: g("aRevés", 8, 4, 17, 9.8, 361, 32, 90, { av: 0.03 }),
      arriba: g("aArriba", 6, 6, 17, 8, 88, 40, 95),
      abajo: g("aBajo", 6, 3, 14, 6.5, 40, 28, 78),
      carrera: g("aCarga", 8, 5, 22, 10, 50, 60, 72, { av: 0.19 }),
      sLado: g("aMazazo", 14, 4, 25, 16.5, 361, 30, 98, { av: 0.1, sm: 1 }),
      sArriba: g("aLuna", 12, 7, 27, 14, 88, 34, 96, { sm: 1 }),
      sAbajo: g("aGiro", 9, 11, 23, 12, 28, 32, 92, { sm: 1, dos: 1 }),
      n: g("aAireN", 5, 14, 11, 8.6, 361, 26, 84, { ll: 8 }),
      f: g("aAireF", 11, 5, 20, 12, 361, 24, 92, { ll: 14 }),
      d: g("aAireB", 8, 5, 19, 12.5, 361, 22, 98, { ll: 13, atras: 1 }),
      u: g("aAireU", 7, 7, 19, 10, 80, 26, 90, { ll: 12 }),
      a: g("aAireD", 13, 14, 20, 11, 270, 24, 84, { ll: 20, cae: 0.19 })
    },
    e: { n: { an: "lanza", s: 16, a: 3, r: 24, nom: "Luz de la Victoria", proy: "cruz" }, l: { an: "embiste", s: 12, a: 16, r: 22, nom: "Carga de Covadonga", d: 12, ang: 45, kb: 48, kg: 74, b: "arma", rad: 0.42, fx: "luz", av: 0.3, frena: 1, coraza: 1, sinF: 1 }, u: { an: "gira", s: 6, a: 24, r: 20, nom: "Subida a la Santa Cueva", d: 2.2, ang: 84, kb: 66, kg: 12, b: "arma", rad: 0.46, fx: "luz", multi: 5, sube: 0.25, sinF: 1, fin: { d: 5, ang: 78, kb: 46, kg: 118 } }, a: { an: "para", s: 5, a: 24, r: 20, nom: "Contragolpe", para: 1 } },
    final: { nom: "¡La peña de Covadonga!", tipo: "pelayo", cine: 144 }
  },
  xana: {
    nombre: "La Xana",
    apodo: "Ninfa de la fonte",
    color: [0.25, 0.92, 0.95],
    css: "#3fe3e6",
    peso: 77,
    anda: 0.066,
    corre: 0.15,
    dash: 0.175,
    aAire: 92e-4,
    vAire: 0.126,
    grav: 68e-4,
    cae: 0.126,
    caeR: 0.205,
    salto: 0.238,
    corto: 0.165,
    salto2: 0.236,
    saltos: 2,
    ancho: 0.3,
    zancada: 1.75,
    frase: "Peina la so melena d’oru y nun aguanta ruidos.",
    gana: "La fonte vuelve a tar en calma.",
    g: {
      jab: [m("mGolpe1", 5, 3, 11, 2.5, 60, 20, 30, { b: "manoL", fx: "agua" }), m("mGolpe2", 5, 3, 12, 2.5, 60, 20, 30, { fx: "agua" }), m("mEmpuje", 9, 4, 21, 5, 45, 46, 86, { b: "manos", rad: 0.55, fx: "agua" })],
      lado: m("mBarre", 8, 5, 16, 8.5, 361, 30, 84, { rad: 0.48, al: 0.45, fx: "agua" }),
      arriba: m("mArriba", 7, 6, 16, 7.5, 92, 42, 92, { rad: 0.5, al: 0.4, fx: "agua" }),
      abajo: m("mBajo", 7, 3, 14, 6, 74, 36, 72, { al: 0.4, fx: "agua" }),
      carrera: m("mPlacaje", 8, 6, 22, 8.5, 60, 56, 70, { b: "cuerpo", rad: 0.6, av: 0.17, fx: "agua" }),
      sLado: m("mEmpuje", 16, 5, 27, 15, 361, 28, 97, { b: "manos", rad: 0.72, al: 0.7, sm: 1, fx: "agua" }),
      sArriba: m("mCielo", 13, 8, 27, 13.5, 89, 32, 96, { b: "manos", rad: 0.72, al: 0.6, sm: 1, fx: "agua" }),
      sAbajo: m("mAbre", 10, 5, 26, 12, 30, 32, 88, { b: "suelo", rad: 1.35, sm: 1, fx: "agua", dos: 1 }),
      n: m("mAireN", 6, 16, 12, 7, 361, 26, 82, { b: "cuerpo", rad: 0.92, ll: 8, fx: "agua" }),
      f: m("mAireF", 10, 5, 19, 11, 361, 24, 90, { b: "manos", rad: 0.52, al: 0.4, ll: 13, fx: "agua" }),
      d: m("mAireB", 8, 5, 19, 11.5, 361, 24, 98, { b: "pieR", rad: 0.46, ll: 12, atras: 1, fx: "agua" }),
      u: m("mAireU", 7, 9, 18, 9, 84, 28, 88, { b: "pieR", rad: 0.5, ll: 11, fx: "agua" }),
      a: m("mAireD", 13, 12, 21, 10, 272, 20, 82, { b: "pies", rad: 0.42, ll: 18, fx: "agua" })
    },
    e: { n: { an: "conjura", s: 14, a: 4, r: 24, nom: "Perla d’agua", proy: "perla", carga: 1 }, l: { an: "mEmpuje", s: 16, a: 4, r: 26, nom: "Folada", proy: "ola" }, u: { an: "invoca", s: 8, a: 26, r: 18, nom: "Surtidor", sube: 0.272, sinF: 1, proy: "surtidor", d: 7, ang: 86, kb: 52, kg: 60, b: "suelo", rad: 0.9, fx: "agua", hastaF: 6 }, a: { an: "para", s: 5, a: 22, r: 18, nom: "Espeyu de la fonte", refleja: 1, d: 5, ang: 45, kb: 60, kg: 40, b: "cuerpo", rad: 1.25, fx: "agua", hastaF: 4 } },
    final: { nom: "¡La fonte encantada!", tipo: "xana", cine: 142 }
  },
  mineru: {
    nombre: "El Mineru",
    apodo: "Picador de la Cuenca",
    color: [1, 0.5, 0.14],
    css: "#ff8a2a",
    peso: 109,
    anda: 0.066,
    corre: 0.147,
    dash: 0.172,
    aAire: 78e-4,
    vAire: 0.108,
    grav: 0.0106,
    cae: 0.182,
    caeR: 0.288,
    salto: 0.272,
    corto: 0.195,
    salto2: 0.262,
    saltos: 2,
    ancho: 0.4,
    zancada: 1.75,
    frase: "Baxó al pozu con quince años y subió con esti bigote.",
    gana: "¡Equí pica hasta’l gatu!",
    g: {
      jab: [g("aTajo1", 6, 3, 14, 3.5, 60, 24, 30, { fx: "golpe" }), g("aTajo2", 6, 3, 14, 3.5, 60, 24, 30, { fx: "golpe" }), g("aArriba", 8, 5, 22, 6, 70, 48, 90, { fx: "golpe" })],
      lado: g("aRevés", 10, 4, 22, 10.5, 361, 34, 90, { av: 0.03, fx: "golpe" }),
      arriba: g("aArriba", 8, 6, 20, 10, 88, 42, 90, { fx: "golpe" }),
      abajo: g("aBajo", 8, 3, 17, 8.5, 36, 32, 76, { fx: "golpe" }),
      carrera: m("mPlacaje", 9, 7, 24, 11, 50, 62, 70, { b: "cuerpo", rad: 0.66, av: 0.18 }),
      sLado: g("aMazazo", 19, 4, 31, 20, 361, 32, 99, { av: 0.08, sm: 1, rad: 0.46, fx: "fuego" }),
      sArriba: g("aLuna", 14, 7, 30, 16, 88, 36, 95, { sm: 1, rad: 0.42, fx: "fuego" }),
      sAbajo: g("aGiro", 11, 12, 27, 14.5, 32, 36, 90, { sm: 1, dos: 1, rad: 0.42, fx: "fuego" }),
      n: g("aAireN", 7, 14, 14, 8.4, 361, 28, 84, { ll: 11, fx: "golpe" }),
      f: g("aAireF", 14, 5, 24, 13.5, 361, 26, 94, { ll: 18, fx: "fuego" }),
      d: g("aAireB", 10, 5, 21, 13.5, 361, 26, 98, { ll: 15, atras: 1, fx: "golpe" }),
      u: g("aAireU", 9, 7, 21, 11.5, 82, 30, 90, { ll: 14, fx: "golpe" }),
      a: g("aAireD", 15, 16, 22, 14, 270, 28, 86, { ll: 24, cae: 0.23, fx: "fuego" })
    },
    e: { n: { an: "lanza", s: 16, a: 3, r: 22, nom: "Barrenu", proy: "dinamita" }, l: { an: "agacha", s: 12, a: 42, r: 18, nom: "Vagoneta", d: 11, ang: 48, kb: 62, kg: 70, b: "cuerpo", rad: 0.95, fx: "golpe", av: 0.22, coraza: 1, vagoneta: 1, sinF: 0 }, u: { an: "sube1", s: 10, a: 22, r: 18, nom: "¡Fueu nel pozu!", sube: 0.315, sinF: 1, d: 12, ang: 80, kb: 56, kg: 74, b: "suelo", rad: 1.35, fx: "fuego", hastaF: 3, bum: 1 }, a: { an: "aplasta", s: 18, a: 4, r: 30, nom: "Argayu", proy: "argayo", d: 11, ang: 68, kb: 50, kg: 78, b: "arma", rad: 0.55, fx: "fuego", cae: 0.3 } },
    final: { nom: "¡Grisú!", tipo: "mineru", cine: 150 }
  },
  trasgu: {
    nombre: "El Trasgu",
    apodo: "Duende tocapelotes",
    color: [1, 0.22, 0.22],
    css: "#ff4a42",
    peso: 76,
    anda: 0.084,
    corre: 0.202,
    dash: 0.22,
    aAire: 0.01,
    vAire: 0.134,
    grav: 0.0107,
    cae: 0.178,
    caeR: 0.285,
    salto: 0.296,
    corto: 0.205,
    salto2: 0.286,
    saltos: 2,
    ancho: 0.28,
    zancada: 1.25,
    frase: "Cojea, tien la mano furada y esconde to les tapes de los tupper.",
    gana: "Agora friega tú la vaxella.",
    g: {
      jab: [g("aTajo1", 3, 3, 9, 2.3, 60, 18, 28, { fx: "golpe" }), g("aTajo2", 3, 3, 9, 2.3, 60, 18, 28, { fx: "golpe" }), g("aArriba", 5, 5, 17, 4, 60, 44, 92, { fx: "golpe" })],
      lado: g("aRevés", 6, 4, 14, 8.2, 361, 26, 88, { av: 0.04, fx: "golpe" }),
      arriba: g("aArriba", 5, 6, 13, 6.5, 92, 38, 96, { fx: "golpe" }),
      abajo: m("mBarre", 4, 3, 12, 5, 28, 24, 66, { b: "pieR" }),
      carrera: g("aCarga", 6, 6, 18, 8, 60, 58, 70, { av: 0.22, fx: "golpe" }),
      sLado: g("aMazazo", 13, 4, 25, 15, 361, 28, 100, { av: 0.12, sm: 1, rad: 0.42, fx: "golpe" }),
      sArriba: g("aLuna", 10, 7, 24, 12.5, 88, 32, 98, { sm: 1, rad: 0.42, fx: "golpe" }),
      sAbajo: g("aGiro", 7, 11, 21, 10.5, 28, 28, 92, { sm: 1, dos: 1, rad: 0.4, fx: "golpe" }),
      n: g("aAireN", 4, 13, 10, 7, 361, 24, 82, { ll: 7, fx: "golpe" }),
      f: g("aAireF", 8, 5, 17, 10.6, 361, 22, 92, { ll: 11, fx: "golpe" }),
      d: m("mAireB", 6, 5, 16, 10, 361, 22, 100, { b: "pieR", rad: 0.4, ll: 10, atras: 1 }),
      u: m("mAireU", 5, 9, 15, 8, 84, 26, 90, { b: "pieR", rad: 0.44, ll: 9 }),
      a: g("aAireD", 11, 13, 18, 9.5, 270, 18, 86, { ll: 16, cae: 0.2, fx: "golpe" })
    },
    e: { n: { an: "lanza", s: 8, a: 2, r: 13, nom: "Vaxella voladora", proy: "plato" }, l: { an: "aRevés", s: 16, a: 5, r: 20, nom: "Trastada", d: 10, ang: 50, kb: 50, kg: 80, b: "arma", rad: 0.5, fx: "golpe", tele: 4.6, teleF: [6, 13] }, u: { an: "salto2", s: 8, a: 6, r: 18, nom: "¡Puf!", teleU: 6.8, teleF: [6, 13], sinF: 1, d: 6, ang: 80, kb: 50, kg: 60, b: "cuerpo", rad: 1, fx: "humo", desdeF: 13, hastaF: 16 }, a: { an: "mAbre", s: 10, a: 3, r: 18, nom: "Quesu trampa", proy: "queso" } },
    final: { nom: "¡Casa patas arriba!", tipo: "trasgu", cine: 142 }
  },
  nuberu: {
    nombre: "El Nuberu",
    apodo: "Amu de les tormentes",
    color: [0.45, 0.68, 1],
    css: "#7db4ff",
    peso: 104,
    anda: 0.07,
    corre: 0.168,
    dash: 0.18,
    aAire: 96e-4,
    vAire: 0.124,
    grav: 76e-4,
    cae: 0.138,
    caeR: 0.215,
    salto: 0.246,
    corto: 0.172,
    salto2: 0.225,
    saltos: 3,
    ancho: 0.33,
    zancada: 1.8,
    flota: 1,
    frase: "Si-y caes bien, orbaya. Si no, pedriscu nel coche nuevu.",
    gana: "Mañana, claros y nubes. Pa ti, nubes.",
    g: {
      jab: [g("aTajo2", 5, 3, 12, 3.2, 60, 22, 30, { fx: "rayo" }), g("aTajo1", 5, 3, 12, 3.2, 60, 22, 30, { fx: "rayo" }), g("conjura", 9, 4, 22, 5, 45, 46, 88, { rad: 0.5, fx: "rayo" })],
      lado: g("aEstocada", 7, 4, 15, 10.6, 361, 32, 88, { fx: "rayo" }),
      arriba: g("aArriba", 7, 6, 16, 9.2, 90, 42, 92, { fx: "rayo" }),
      abajo: g("aBajo", 7, 3, 14, 7.4, 32, 28, 74, { fx: "rayo" }),
      carrera: g("aCarga", 9, 6, 24, 9.5, 55, 58, 70, { av: 0.16, fx: "rayo" }),
      sLado: g("aMazazo", 15, 4, 25, 17, 361, 31, 100, { av: 0.06, sm: 1, rad: 0.5, fx: "rayo" }),
      sArriba: g("invoca", 14, 9, 28, 14, 89, 34, 96, { sm: 1, rad: 0.66, fx: "rayo" }),
      sAbajo: g("aGiro", 11, 12, 25, 12.5, 30, 32, 90, { sm: 1, dos: 1, rad: 0.44, fx: "rayo" }),
      n: g("aAireN", 5, 14, 11, 8.4, 361, 26, 84, { ll: 10, fx: "rayo" }),
      f: g("aAireF", 9, 5, 18, 13.2, 361, 25, 93, { ll: 15, fx: "rayo" }),
      d: g("aAireB", 9, 5, 20, 12, 361, 24, 97, { ll: 13, atras: 1, fx: "rayo" }),
      u: g("aAireU", 8, 7, 19, 10, 82, 28, 90, { ll: 12, fx: "rayo" }),
      a: g("aAireD", 15, 12, 22, 12, 270, 24, 84, { ll: 20, fx: "rayo" })
    },
    e: { n: { an: "invoca", s: 16, a: 4, r: 20, nom: "Rayu", proy: "rayo", apunta: 1 }, l: { an: "conjura", s: 14, a: 4, r: 18, nom: "Nube negra", proy: "nube" }, u: { an: "invoca", s: 8, a: 38, r: 14, nom: "Al llombu de la nube", sube: 0.185, sinF: 1, nubeP: 1, sost: 1 }, a: { an: "aplasta", s: 16, a: 40, r: 20, nom: "Pedriscu", proy: "pedrisco" } },
    final: { nom: "¡Tormenta de les gordes!", tipo: "nuberu", cine: 140 }
  },
  osu: {
    nombre: "L’Osu",
    apodo: "El que merendó a Favila",
    color: [1, 0.62, 0.3],
    css: "#e79a4c",
    peso: 114,
    anda: 0.068,
    corre: 0.152,
    dash: 0.182,
    aAire: 74e-4,
    vAire: 0.11,
    grav: 0.0107,
    cae: 0.184,
    caeR: 0.292,
    salto: 0.276,
    corto: 0.198,
    salto2: 0.262,
    saltos: 2,
    ancho: 0.54,
    zancada: 1.7,
    frase: "Añu 739: el rei Favila sal a cazar. L’osu tamién.",
    gana: "Esta corona préstame.",
    g: {
      jab: [m("mGolpe1", 6, 3, 14, 3.4, 60, 24, 30, { b: "manoL", rad: 0.5, fx: "garra" }), m("mGolpe2", 6, 3, 15, 3.4, 60, 24, 30, { rad: 0.5, fx: "garra" }), m("mGolpe3", 9, 5, 25, 6.2, 70, 50, 88, { rad: 0.56, fx: "garra" })],
      lado: m("mBarre", 10, 5, 21, 11, 361, 32, 88, { rad: 0.6, al: 0.2, fx: "garra" }),
      arriba: m("mArriba", 8, 6, 20, 10.5, 88, 42, 88, { rad: 0.62, fx: "garra" }),
      abajo: m("mBajo", 9, 3, 18, 9, 34, 30, 76, { rad: 0.56, fx: "garra" }),
      carrera: m("mPlacaje", 10, 9, 26, 12, 48, 64, 68, { b: "cuerpo", rad: 0.88, av: 0.2 }),
      sLado: m("mMartillo", 20, 4, 33, 19.5, 361, 34, 97, { b: "manos", rad: 0.74, sm: 1, fx: "golpe" }),
      sArriba: m("mCielo", 15, 8, 31, 17, 89, 36, 94, { b: "manos", rad: 0.74, sm: 1, fx: "garra" }),
      sAbajo: m("mAbre", 13, 5, 30, 15.5, 30, 38, 86, { b: "suelo", rad: 1.75, sm: 1, dos: 1 }),
      n: m("mAireN", 8, 16, 16, 8.4, 361, 28, 82, { b: "cuerpo", rad: 1.12, ll: 12, fx: "garra" }),
      f: m("mAireF", 14, 5, 24, 15, 361, 26, 92, { b: "manos", rad: 0.66, ll: 18, fx: "garra" }),
      d: m("mAireB", 11, 5, 22, 14, 361, 26, 97, { b: "pieR", rad: 0.62, ll: 16, atras: 1 }),
      u: m("mAireU", 9, 9, 21, 12, 84, 30, 88, { b: "pieR", rad: 0.62, ll: 14 }),
      a: m("mAireD", 16, 16, 24, 15, 270, 28, 84, { b: "pies", rad: 0.62, ll: 26, cae: 0.24 })
    },
    e: { n: { an: "rugido", s: 18, a: 14, r: 24, nom: "Rugíu", proy: "rugido", coraza: 1 }, l: { an: "abrazo", s: 14, a: 8, r: 28, nom: "Abrazu de Favila", agarra: 1, av: 0.2, b: "manos", rad: 0.8 }, u: { an: "sube1", s: 11, a: 24, r: 18, nom: "Blincu d’osu", sube: 0.325, sinF: 1, d: 11, ang: 78, kb: 54, kg: 76, b: "cuerpo", rad: 1.15, fx: "garra" }, a: { an: "aplasta", s: 19, a: 5, r: 32, nom: "Temblor", d: 12, ang: 84, kb: 56, kg: 72, b: "suelo", rad: 2.5, fx: "golpe", cae: 0.32, temblor: 1 } },
    final: { nom: "¡Fame d’iviernu!", tipo: "osu", cine: 140 }
  }
};
for (const v of Object.values(L.pelayo.g).flat()) if (v.b === "arma") {
  v.rad += 0.06;
  v.d *= 1.04;
}
for (const v of Object.values(L.trasgu.g).flat()) v.d *= 1.01;
for (const v of Object.values(L.mineru.g).flat()) v.d *= 1;
for (const v of Object.values(L.nuberu.g).flat()) v.d *= 1.06;

// ../folixa/web/js/combate.js
var EXP = 33e-4;
var FRE = 56e-4;
var LIBRE = /* @__PURE__ */ new Set(["quieto", "anda", "dash", "corre", "agacha", "derrapa"]);
var Entrada = class {
  constructor() {
    this.x = this.y = 0;
    this.sa = this.at = this.es = this.gu = this.ag = this.bu = false;
  }
};
var Luchador = class {
  constructor(M, id, i, o = {}) {
    this.M = M;
    this.id = id;
    this.d = L[id];
    this.i = i;
    this.o = o;
    this.fig = new Figura(o.modelo);
    this.modelo = o.modelo;
    this.equipo = o.equipo ?? i;
    this.tinte = o.tinte;
    this.vidas = o.vidas ?? 3;
    this.esc = 1;
    this.A = new Float32Array(NP);
    this.Ad = new Float32Array(NP);
    this.Ap = new Float32Array(NP);
    this.guardia = pose(GUARDIA[id]);
    this.A.set(this.guardia);
    this.Ad.set(this.guardia);
    this.e = new Entrada();
    this.pr = {};
    this.bufo = {};
    this.stats = { dado: 0, recibido: 0, ko: 0, caidas: 0, max: 0, tiempo: 0 };
    this.reinicia(o.x || 0, 0, o.mira || 1);
    this.est = "entrada";
    this.fase = 0;
  }
  reinicia(x, y, mira) {
    Object.assign(this, { x, y, px: x, py: y, vx: 0, vy: 0, kx: 0, ky: 0, mira, est: "quieto", t: 0, pct: 0, esc_: 50, saltos: this.d.saltos, suelo: true, plat: null, freno: 0, paro: 0, inv: 0, mv: null, jab: 0, jabT: 0, carga: 0, golpeados: /* @__PURE__ */ new Map(), preso: null, presa: null, borde: null, agarres: 0, furia: 0, final: false, gigante: 0, dano: 0, tirBorde: 0, dj: 0, flash: 0, combo: 0, comboT: 0, ultimo: null, caidaR: false, atrav: 0, proyV: 0, aire: 0, invis: false, pesado: 0 });
    this.anima("reposo");
  }
  // ---- animación
  anima(n, mv = null, b) {
    const c = compila(n, this.id, mv);
    this.Ad.set(this.A);
    this.an = c;
    this.anN = n;
    this.af = 0;
    this.ab = 0;
    this.abN = b ?? c.b;
    this.loco = null;
  }
  posa(f, o) {
    if (this.loco) {
      carrera(o, this.guardia, this.fase + this.loco.v * f, this.loco.k, this.loco.e);
      if (this.d.flota) {
        const g2 = this.guardia, k2 = this.loco.k;
        for (let i = 28; i < 40; i++) o[i] = g2[i];
        o[28] = -0.3 - 0.1 * k2;
        o[29] = 0.1 + 0.05 * k2;
        o[31] = 50;
        o[34] = -0.06 - 0.2 * k2;
        o[35] = 0.14 + 0.05 * k2;
        o[37] = 46;
        o[1] = 0.1 + 0.02 * Math.sin(this.fase * 6.28);
        o[3] = 8 + 14 * k2;
        o[16] = 96 - 20 * k2;
        o[12] = g2[12];
        o[13] = g2[13];
      }
    } else muestra(this.an, this.af + f, o, this.Ad);
    const k = lim((this.ab + f) / (this.abN || 1), 0, 1);
    if (k < 1) for (let i = 0; i < NP; i++) o[i] = this.Ad[i] + (o[i] - this.Ad[i]) * k;
    return o;
  }
  hueso(b, x = 0, y = 0, z = 0) {
    const p = this.fig.punto(b, x, y, z);
    return [this.x + this.mira * p[0] * this.esc, this.y + p[1] * this.esc, p[2] * this.esc];
  }
  centro() {
    return [this.x, this.y + this.modelo.alto * 0.46 * this.esc];
  }
  // ---- botones con memoria de unos fotogramas
  lee(e) {
    const p = this.pr;
    for (const k of ["sa", "at", "es", "gu", "ag", "bu"]) {
      if (e[k] && !p[k]) this.bufo[k] = 7;
      else if (this.bufo[k] > 0 && !this.paro) this.bufo[k]--;
      p[k] = e[k];
    }
    if (Math.abs(e.x) > 0.75 && Math.abs(this.xa || 0) < 0.45) this.flick = 5;
    else if (this.flick > 0) this.flick--;
    if (e.y < -0.7 && (this.ya || 0) > -0.4) this.flickY = 6;
    else if (this.flickY > 0) this.flickY--;
    this.xa = e.x;
    this.ya = e.y;
    this.e = e;
  }
  pulsa(k) {
    if (this.bufo[k] > 0) {
      this.bufo[k] = 0;
      return true;
    }
    return false;
  }
  pon(s) {
    this.est = s;
    this.t = 0;
  }
  // ---- golpes
  ataca(mv, k = "") {
    this.mv = mv;
    this.mvK = k;
    this.golpeados.clear();
    this.pon("ataque");
    this.carga = 0;
    this.hecho = false;
    this.anima(mv.an, mv, 2);
    this.M.ev("ataque", { l: this, mv });
    if (mv.d && !this.suelo && mv.vy) this.vy = mv.vy;
  }
  eligeNormal() {
    const e = this.e, g2 = this.d.g, ax = Math.abs(e.x);
    if (!this.suelo) {
      let k2 = "n";
      if (e.y > 0.5 && e.y >= ax) k2 = "u";
      else if (e.y < -0.5 && -e.y >= ax) k2 = "a";
      else if (ax > 0.35) k2 = signo(e.x) === this.mira ? "f" : "d";
      return this.ataca(g2[k2], k2);
    }
    if (this.est === "dash" && this.t > 3 || this.est === "corre") return this.ataca(g2.carrera, "carrera");
    if (this.jabT > 0 && ax < 0.35 && Math.abs(e.y) < 0.5 && this.jab < 2) {
      this.jab++;
      this.jabT = 0;
      return this.ataca(g2.jab[this.jab], "jab");
    }
    let k = "jab";
    if (e.y > 0.5 && e.y >= ax) k = "arriba";
    else if (e.y < -0.5 && -e.y >= ax) k = "abajo";
    else if (ax > 0.35) {
      k = "lado";
      this.mira = signo(e.x);
    }
    this.dir = k;
    this.pon("prepara");
    const s = { jab: "sLado", lado: "sLado", arriba: "sArriba", abajo: "sAbajo" }[k];
    this.sK = s;
    this.anima(g2[s].an, g2[s], 3);
    if (k === "jab") {
      this.jab = 0;
    }
  }
  especial() {
    const e = this.e, ax = Math.abs(e.x);
    if (this.final && ax < 0.5 && Math.abs(e.y) < 0.5) return this.M.golpeFinal(this);
    let k = "n";
    if (e.y > 0.5 && e.y >= ax) k = "u";
    else if (e.y < -0.5 && -e.y >= ax) k = "a";
    else if (ax > 0.35) {
      k = "l";
      this.mira = signo(e.x);
    }
    const mv = this.d.e[k];
    if (k === "n" && ax > 0.1) this.mira = signo(e.x);
    if (k === "u" && this.usoU) return false;
    if (k === "l" && !this.suelo && this.usoL) return false;
    if (k === "u") this.usoU = true;
    if (k === "l" && !this.suelo) this.usoL = true;
    if (!this.suelo && this.vy < 0 && k !== "a") this.vy *= 0.25;
    this.ataca(mv, "e" + k);
    return true;
  }
  hitbox(mv) {
    const s = this.esc, r = mv.rad * s, al = (mv.al || 0) * s, F = B, o = this.hb || (this.hb = []);
    o.length = 0;
    const p = (b, x) => {
      const q2 = this.hueso(b, x || 0);
      o.push([q2[0] + this.mira * al * (b === F.HAR || b === F.HAL ? 1 : 0) * (mv.ang > 78 && mv.ang < 100 ? 0.1 : 1), q2[1] + (mv.ang > 78 && mv.ang < 100 ? al : 0), r]);
    };
    switch (mv.b) {
      case "arma": {
        const l = this.modelo.fis.punta[0];
        p(F.WPR, l * 0.3);
        p(F.WPR, l * 0.62);
        p(F.WPR, l * 0.94);
        break;
      }
      case "manoR":
        p(F.HAR);
        if (al) {
          const q2 = this.hueso(F.HAR);
          o.push([q2[0], q2[1], r * 0.8]);
        }
        break;
      case "manoL":
        p(F.HAL);
        break;
      case "manos":
        p(F.HAR);
        p(F.HAL);
        break;
      case "pieR":
        p(F.FTR);
        p(F.SHR);
        break;
      case "pies":
        p(F.FTR);
        p(F.FTL);
        break;
      case "cuerpo": {
        const c = this.centro();
        o.push([c[0] + this.mira * 0.25 * s, c[1], r]);
        break;
      }
      case "suelo":
        o.push([this.x + this.mira * 0.2, this.y + 0.35 * s, r]);
        o.push([this.x - this.mira * r * 0.55, this.y + 0.3 * s, r * 0.6]);
        o.push([this.x + this.mira * r * 0.75, this.y + 0.3 * s, r * 0.6]);
        break;
    }
    return o;
  }
  dolor() {
    const a = this.anchoG(), P2 = this.fig.P, s = this.esc, m2 = this.mira;
    const q2 = (b) => [this.x + m2 * P2[b * 3] * s, this.y + P2[b * 3 + 1] * s];
    const h = q2(B.HEAD), p = q2(B.PELV), f1 = q2(B.FTR), f2 = q2(B.FTL);
    return [[p, [h[0], h[1] + 0.16 * s], a], [p, [(f1[0] + f2[0]) / 2, (f1[1] + f2[1]) / 2], a * 0.8]];
  }
  anchoG() {
    return this.d.ancho * this.esc;
  }
  // ---- recibir
  recibe(h, de, x, y, mult = 1) {
    const M = this.M;
    if (this.inv > 0 || this.est === "muerto" || this.invis || M.fin && M.fin.t > 30) return false;
    const dir2 = h.dir ?? (h.dos ? signo(this.x - (de ? de.x : x)) || 1 : de ? h.atras ? -de.mira : de.mira : signo(this.x - x) || 1);
    if (this.est === "ataque" && this.mv.para && this.t >= this.mv.s && this.t < this.mv.s + this.mv.a && de) {
      M.ev("para", { l: this, x: this.x, y: this.y + 1 });
      this.mira = signo(de.x - this.x) || this.mira;
      de.paro = 26;
      this.inv = 20;
      const c = this.d.g.sLado;
      this.ataca({ ...c, s: 5, d: Math.max(9, h.d * 1.35), kb: 48, kg: 92, sm: 0 }, "contra");
      return "parado";
    }
    if (this.est === "escudo" && this.t > 1 || this.est === "escudoG") {
      if (this.t <= 6) {
        M.ev("perfecto", { l: this, x, y });
        if (de) de.paro = 18;
        this.paro = 6;
        this.furia = Math.min(100, this.furia + 8);
        return "parado";
      }
      const d2 = h.d * mult;
      this.esc_ -= d2 * 1.15 + 1;
      this.paro = Math.min(9, 3 + d2 * 0.35 | 0);
      this.golpeE = Math.round(d2 * 0.75 + 3);
      this.kx = dir2 * d2 * 0.01;
      M.ev("bloquea", { l: this, x, y, d: d2 });
      if (this.esc_ <= 0) this.rompe();
      return "escudo";
    }
    let d = h.d * mult * (this.combo > 3 ? 0.85 : 1);
    if (de && de.repe) d *= de.repe(h);
    this.pct = Math.min(999, this.pct + d);
    this.stats.recibido += d;
    if (de) {
      de.stats.dado += d;
      this.ultimo = de;
      this.ultT = 0;
      de.furia = Math.min(100, de.furia + d * 0.55);
    }
    this.furia = Math.min(100, this.furia + d * 0.75);
    for (const q2 of [this, de]) if (q2 && q2.furia >= 100 && !q2.final && !(q2.gigante > 0) && q2.est !== "final" && M.reglas.objetos) {
      q2.final = true;
      M.ev("listo", { l: q2 });
    }
    const p = this.pct, w = this.d.peso * (this.gigante > 0 ? 1.7 : 1);
    let kb = ((p / 10 + p * h.d * mult / 20) * 200 / (w + 100) * 1.4 + 18) * h.kg / 100 + h.kb;
    if (this.est === "agacha") kb *= 0.85;
    if (h.fijo) kb = h.fijo;
    const coraza = this.est === "ataque" && this.mv.coraza && this.t < this.mv.s + this.mv.a && kb < 95 || this.gigante > 0 && kb < 170;
    let ang = h.ang;
    if (ang === 361) ang = this.suelo ? kb < 60 ? 0 : lim((kb - 60) * 2.2, 0, 42) : 43;
    const fuerte = kb > 78, hl = h.hl ?? Math.min(20, Math.round((d / 2.6 + 4) * (h.fx === "rayo" ? 1.35 : 1)));
    this.paro = hl;
    if (de && !h.proy) de.paro = Math.max(de.paro, hl - 1);
    this.flash = 1;
    const mortal = M.predice(this, kb, ang, dir2);
    M.ev("golpe", { l: this, de, x, y, d, kb, ang, dir: dir2, fx: h.fx || "golpe", fuerte, mortal, coraza });
    if (de && this.comboT > 0) this.combo++;
    else this.combo = 1;
    if (coraza) return true;
    if (this.presa) this.suelta();
    if (this.preso) {
      const q2 = this.preso;
      if (!h.lanza) {
        this.kx = this.ky = 0;
        if (h.d < 4) return true;
      }
      q2.presa = null;
      if (q2.est === "sujeta") {
        q2.pon("quieto");
        q2.anima("reposo");
      }
      this.preso = null;
    }
    let a = ang * Math.PI / 180, kx = Math.cos(a) * dir2, ky = Math.sin(a);
    if (fuerte) {
      const e = this.e, c = kx * e.y - ky * e.x;
      const g2 = lim(c, -1, 1) * 0.28;
      [kx, ky] = [kx * Math.cos(g2) - ky * Math.sin(g2), kx * Math.sin(g2) + ky * Math.cos(g2)];
    }
    const v = kb * EXP * (this.suelo && ky < 0 ? 0.8 : 1);
    if (this.suelo && ky < 0) ky = -ky * 0.8;
    this.kx = kx * v;
    this.ky = ky * v;
    this.vx = this.vy = 0;
    this.dano = Math.floor(kb * 0.4);
    this.comboT = this.dano + 14;
    this.mira = -dir2;
    this.mv = null;
    this.borde = null;
    if (ky * v > 0.02 || !this.suelo) {
      this.suelo = false;
      this.plat = null;
    }
    this.kb0 = kb;
    this.pon("vuelo");
    this.fuerte = fuerte;
    this.anima(fuerte ? "vuela" : h.ang > 180 || y < this.y + 0.6 ? "duele2" : "duele", null, 1);
    this.stats.max = Math.max(this.stats.max, this.pct);
    return true;
  }
  rompe() {
    this.esc_ = 0;
    this.pon("mareado");
    this.vy = 0.16;
    this.suelo = false;
    this.plat = null;
    this.kx = 0;
    this.durM = 230;
    this.anima("vuela");
    this.M.ev("rompe", { l: this, x: this.x, y: this.y + 1 });
  }
  suelta() {
    const p = this.presa;
    if (p) {
      p.preso = null;
      if (p.est === "preso") {
        p.pon("quieto");
        p.anima("reposo");
        p.vx = this.mira * 0.06;
      }
      this.presa = null;
    }
  }
  // ---- un paso
  tic(e) {
    this.px = this.x;
    this.py = this.y;
    this.lee(e);
    const d = this.d, M = this.M;
    if (this.flash > 0) this.flash -= 0.12;
    if (this.comboT > 0 && --this.comboT === 0) this.combo = 0;
    this.ultT = (this.ultT || 0) + 1;
    if (this.ultT > 360) this.ultimo = null;
    if (this.paro > 0) {
      this.paro--;
      return;
    }
    if (this.inv > 0) this.inv--;
    if (this.jabT > 0) this.jabT--;
    if (this.tirBorde > 0) this.tirBorde--;
    if (this.atrav > 0) this.atrav--;
    if (this.gigante > 0 && --this.gigante === 0) M.ev("encoge", { l: this });
    this.esc += ((this.gigante > 0 ? 1.75 : 1) - this.esc) * 0.08;
    this.t++;
    this.af++;
    this.ab++;
    if (this.loco) this.fase = (this.fase + this.loco.v) % 1;
    const t = this.t;
    this.stats.tiempo++;
    if (this.est !== "escudo" && this.est !== "mareado") this.esc_ = Math.min(50, this.esc_ + 0.09);
    switch (this.est) {
      case "entrada":
        if (t > 1 && M.empezado) {
          this.pon("quieto");
        }
        break;
      case "quieto":
      case "anda":
      case "dash":
      case "corre":
      case "agacha":
      case "derrapa":
        this.enSuelo(e);
        break;
      case "impulso":
        this.vx *= 0.96;
        if (e.at && e.y > 0.5 && this.pulsa("at")) {
          this.eligeNormal();
          break;
        }
        if (e.es && e.y > 0.5 && this.pulsa("es")) {
          this.especial();
          break;
        }
        if (t >= 4) {
          const c = !(e.sa || this.saltaY && e.y > 0.5);
          this.vy = c ? d.corto : d.salto;
          this.vx = lim(this.vx * 0.85 + e.x * 0.045, -d.vAire * 1.25, d.vAire * 1.25);
          this.suelo = false;
          this.plat = null;
          this.pon("aire");
          this.anima("salto");
          M.ev("salto", { l: this });
        }
        break;
      case "aire":
        this.enAire(e);
        break;
      case "sinfuerza":
        this.deriva(e, 0.75);
        break;
      case "aterriza":
        this.vx *= 0.82;
        if (t >= (this.lag || 4)) {
          this.pon("quieto");
          this.anima("reposo", null, 8);
          this.enSuelo(e);
        }
        break;
      case "prepara": {
        this.vx *= 0.84;
        const g2 = d.g;
        if (!e.at || t >= 60) {
          if (t < 8 && !this.flickS) {
            const k = this.dir;
            if (k === "jab") this.jab = 0;
            this.ataca(k === "jab" ? g2.jab[0] : g2[k], k);
            this.t = this.af = Math.min(t, 3);
          } else this.sueltaSmash();
        } else if (t < 8) {
          if (this.flick > 0 && this.dir === "lado" && t < 2) this.flickS = true;
        } else {
          if (t === 8) M.ev("carga", { l: this });
          this.af = Math.min(this.af, this.an.T.a);
          this.carga = Math.min(1, (t - 8) / 48);
          if (t % 4 === 0) M.ev("cargando", { l: this });
        }
        break;
      }
      case "ataque":
        this.enAtaque(e);
        break;
      case "escudo":
        this.vx *= 0.85;
        if (this.golpeE > 0) {
          this.golpeE--;
          break;
        }
        this.esc_ -= 0.12;
        if (this.esc_ <= 0) {
          this.rompe();
          break;
        }
        if (this.pulsa("ag") || e.at && this.pulsa("at")) {
          this.intentaAgarrar();
          break;
        }
        if (this.pulsa("sa")) {
          this.saltaY = false;
          this.pon("impulso");
          this.anima("impulso");
          break;
        }
        if (Math.abs(e.x) > 0.7 && (this.flick > 0 || t > 4 && Math.abs(e.x) > 0.85)) {
          const s = signo(e.x);
          this.rollS = s;
          this.pon("rueda");
          this.anima(s === this.mira ? "rueda" : "ruedaA");
          this.inv = 0;
          M.ev("rueda", { l: this });
          break;
        }
        if (this.flickY > 0) {
          this.pon("esquiva");
          this.anima("esquiva");
          M.ev("esquiva", { l: this });
          break;
        }
        if (!e.gu && t > 5) {
          this.pon("quieto");
          this.anima("reposo", null, 6);
        }
        break;
      case "rueda": {
        const k = t < 22 ? 0.245 * (1 - t / 26) + 0.02 : 0;
        this.vx = this.rollS * k;
        if (t === 4) this.inv = 15;
        if (t >= 27) {
          this.mira = this.rollS * -1 * (this.anN === "rueda" ? 1 : -1) * (this.anN === "rueda" ? 1 : 1) || this.mira;
          const r = M.cercano(this);
          if (r) this.mira = signo(r.x - this.x) || this.mira;
          this.vx = 0;
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      }
      case "esquiva":
        this.vx *= 0.7;
        if (t === 3) this.inv = 15;
        if (t >= 24) {
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      case "esquivaA":
        if (t === 3) this.inv = 24;
        if (this.dirE) {
          this.vx = this.dirE[0] * Math.max(0, 1 - t / 24);
          this.vy = this.dirE[1] * Math.max(0, 1 - t / 24);
          if (t > 22) this.dirE = null;
        } else this.deriva(e, 1);
        if (t >= 34) {
          this.pon("aire");
          this.anima("cae");
        }
        break;
      case "vuelo":
        if (t > this.dano) {
          this.kx *= 0.9;
          this.ky *= 0.9;
          if (this.suelo) {
            this.pon("quieto");
            this.anima("reposo", null, 8);
          } else {
            this.pon("aire");
            this.anima(this.fuerte ? "voltea" : "cae", null, 6);
            this.voltea = this.fuerte;
          }
        } else if (this.fuerte && t === 14) this.anima("voltea", null, 6);
        if (this.fuerte && t % 3 === 0 && Math.hypot(this.kx, this.ky) > 0.14) M.ev("estelaV", { l: this });
        break;
      case "suelo":
        this.vx *= 0.8;
        this.kx *= 0.8;
        if (t > 8) {
          if (this.pulsa("at")) {
            this.inv = 14;
            this.ataca({ ...d.g.sAbajo, s: 14, a: 6, r: 20, d: 7, kb: 60, kg: 50, sm: 0 }, "alza");
            break;
          }
          if (Math.abs(e.x) > 0.6) {
            this.rollS = signo(e.x);
            this.inv = 20;
            this.pon("rueda");
            this.anima("rueda");
            break;
          }
          if (e.y > 0.4 || this.pulsa("sa") || this.pulsa("gu") || t > 75) {
            this.pon("levanta");
            this.anima("levanta");
            this.inv = 20;
          }
        }
        break;
      case "levanta":
        if (t >= 24) {
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      case "mareado":
        if (this.suelo) {
          if (this.anN !== "mareado") this.anima("mareado");
          this.vx *= 0.8;
          this.durM -= this.bufo.at === 7 || this.bufo.es === 7 || this.bufo.sa === 7 ? 9 : 1;
          if (this.durM <= 0) {
            this.esc_ = 30;
            this.pon("quieto");
            this.anima("reposo", null, 8);
          }
          if (t % 20 === 0) M.ev("estrellas", { l: this });
        }
        break;
      case "agarrando":
        this.vx *= 0.86;
        if (t >= 7 && t < 10 && !this.presa) M.prueba(this);
        if (this.presa) {
          this.pon("sujeta");
          this.anima("sujeta");
        } else if (t >= 30) {
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      case "sujeta":
        this.enPresa(e);
        break;
      case "lanza": {
        const h = this.lz;
        if (t === h.s) {
          const p = this.presa;
          if (p) {
            p.preso = null;
            this.presa = null;
            p.x = this.x + this.mira * 0.9 * this.esc;
            p.y = this.y + 0.5;
            p.suelo = false;
            p.plat = null;
            p.est = "aire";
            p.recibe({ ...h, lanza: 1, dir: h.at ? -this.mira : this.mira }, this, p.x, p.y + 0.9);
            if (h.at) this.mira *= -1;
          }
        }
        if (t >= h.s + h.r) {
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      }
      case "preso": {
        const q2 = this.preso;
        if (!q2 || q2.est === "muerto") {
          this.preso = null;
          this.pon("aire");
          this.anima("cae");
          break;
        }
        this.vx = this.vy = 0;
        const l = 0.62 + q2.anchoG() + this.anchoG() * 0.7;
        this.x = q2.x + q2.mira * l;
        this.y = q2.y + 0.1 * q2.esc;
        this.mira = -q2.mira;
        q2.tPresa -= this.bufo.at === 7 || this.bufo.sa === 7 || this.bufo.es === 7 ? 10 : 1;
        break;
      }
      case "borde":
        this.enBorde(e);
        break;
      case "sube": {
        const b = this.borde;
        const k = lim(t / 22, 0, 1);
        if (b) {
          this.x = mez(b.x + b.s * 0.35, b.x - b.s * 0.9, k * k);
          this.y = mez(b.y - this.altoB(), b.y, Math.min(1, k * 1.5));
        }
        this.vx = this.vy = 0;
        if (t >= 26) {
          this.borde = null;
          this.suelo = true;
          this.pon("quieto");
          this.anima("reposo", null, 5);
        }
        break;
      }
      case "renace": {
        this.vx = this.vy = 0;
        const k = Math.min(1, t / 40);
        this.y = this.renY + 5 * (1 - k) ** 3;
        this.x = this.renX;
        if (t > 45 && (Math.abs(e.x) > 0.4 || Math.abs(e.y) > 0.5 || e.at || e.es || e.sa || e.gu) || t > 190) {
          this.pon("aire");
          this.anima("cae");
          this.inv = 100;
          this.suelo = false;
        }
        break;
      }
      case "final":
        this.vx = this.vy = 0;
        if (t >= this.finD) {
          this.pon(this.suelo ? "quieto" : "aire");
          this.anima(this.suelo ? "reposo" : "cae", null, 6);
          this.inv = 20;
        }
        break;
      case "burla":
        this.vx *= 0.7;
        if (t >= 70 || e.at || e.es || Math.abs(e.x) > 0.5) {
          this.pon("quieto");
          this.anima("reposo", null, 6);
        }
        break;
      case "victoria":
        break;
      case "muerto":
        return;
    }
    this.fisica(e);
  }
  altoB() {
    return this.modelo.alto * 0.93 * this.esc;
  }
  sueltaSmash() {
    const mv = this.d.g[this.sK];
    const c = this.carga;
    this.flickS = false;
    this.ataca(mv, this.sK);
    this.carga = c;
    const s = Math.round(this.an.T.a);
    this.t = this.af = s;
    this.M.ev("suelta", { l: this, c });
  }
  intentaAgarrar() {
    this.pon("agarrando");
    this.anima("agarra", { s: 7, a: 3, r: 20 });
    this.M.ev("ataque", { l: this, mv: { fx: "agarre" } });
  }
  enSuelo(e) {
    const d = this.d, ax = Math.abs(e.x), s = signo(e.x), M = this.M;
    if (this.pulsa("ag") || e.gu && this.pulsa("at")) return this.intentaAgarrar();
    if (this.pulsa("es") && this.especial() !== false) return;
    if (this.pulsa("at")) return this.eligeNormal();
    if (this.pulsa("sa") || this.o.arribaSalta && e.y > 0.6 && !this.yaArr) {
      this.saltaY = !e.sa;
      this.yaArr = true;
      this.pon("impulso");
      this.anima("impulso");
      return;
    }
    if (e.y < 0.4) this.yaArr = false;
    if (e.gu) {
      this.bufo.gu = 0;
      this.pon("escudo");
      this.anima("escudo");
      this.golpeE = 0;
      M.ev("escudo", { l: this });
      return;
    }
    if (this.pulsa("bu")) {
      this.pon("burla");
      this.anima("burla");
      M.ev("burla", { l: this });
      return;
    }
    if (e.y < -0.55 && ax < 0.6) {
      if (this.plat && this.plat.pasa && this.flickY > 0) {
        this.suelo = false;
        this.plat = null;
        this.y -= 0.06;
        this.atrav = 14;
        this.pon("aire");
        this.anima("cae");
        return;
      }
      if (this.est !== "agacha") {
        this.pon("agacha");
        this.anima("agacha");
      }
      this.vx *= 0.82;
      return;
    }
    if (this.est === "agacha") {
      this.pon("quieto");
      this.anima("reposo", null, 5);
    }
    if (this.est === "dash") {
      if (ax > 0.5 && s !== this.dashS && this.t > 2) {
        this.dashS = s;
        this.mira = s;
        this.pon("dash");
        this.vx = s * d.dash;
        M.ev("dash", { l: this });
        return;
      }
      this.mira = this.dashS;
      this.vx += (this.dashS * d.dash - this.vx) * 0.35;
      this.loco = { v: 1.35 * Math.abs(this.vx) / (d.zancada * this.modelo.LL * 1.9), k: 1, e: 1 };
      if (this.t > 11) {
        if (ax > 0.5) {
          this.pon("corre");
        } else {
          this.pon("quieto");
          this.anima("reposo", null, 7);
        }
      }
      return;
    }
    if (this.est === "corre") {
      if (ax < 0.35) {
        this.pon("derrapa");
        this.anima("derrapa");
        M.ev("derrapa", { l: this });
        return;
      }
      if (s !== this.mira) {
        this.mira = s;
        this.pon("derrapa");
        this.anima("derrapa");
        this.gira = s;
        M.ev("derrapa", { l: this });
        return;
      }
      this.vx += (s * d.corre - this.vx) * 0.2;
      this.loco = { v: 1.35 * Math.abs(this.vx) / (d.zancada * this.modelo.LL * 1.9), k: 1, e: 1 };
      const a = Math.floor(this.fase * 2);
      if (a !== this.pisA) {
        this.pisA = a;
        M.ev("pisa", { l: this });
      }
      return;
    }
    if (this.est === "derrapa") {
      this.vx *= 0.86;
      if (this.t > 7) {
        if (ax > 0.5 && this.gira) {
          this.dashS = s;
          this.pon("dash");
          this.fase = 0;
        } else {
          this.pon("quieto");
          this.anima("reposo", null, 6);
        }
        this.gira = 0;
      }
      return;
    }
    if (ax > 0.18) {
      if (this.flick > 0 && ax > 0.75 || ax > 0.92 && this.est === "anda" && this.t > 5) {
        this.dashS = s;
        this.mira = s;
        this.pon("dash");
        this.fase = 0.1;
        this.Ad.set(this.A);
        this.ab = 0;
        this.abN = 3;
        this.vx = s * d.dash * 0.8;
        M.ev("dash", { l: this });
        return;
      }
      this.mira = s;
      if (this.est !== "anda") {
        this.pon("anda");
        this.Ad.set(this.A);
        this.ab = 0;
        this.abN = 5;
      }
      const v = d.anda * Math.min(1, ax * 1.2);
      this.vx += (s * v - this.vx) * 0.25;
      this.loco = { v: 1.1 * Math.abs(this.vx) / (this.modelo.LL * 1.9), k: 0, e: 1 };
      return;
    }
    this.vx *= 0.78;
    if (this.est !== "quieto") {
      this.pon("quieto");
      this.anima("reposo", null, 7);
    }
  }
  deriva(e, k = 1) {
    const d = this.d, v = d.vAire * k;
    if (Math.abs(e.x) > 0.15) {
      const o = e.x * v;
      this.vx += lim(o - this.vx, -d.aAire, d.aAire);
    } else this.vx *= 0.985;
  }
  enAire(e) {
    const d = this.d;
    this.deriva(e);
    if (this.flickY > 0 && this.vy < 0.02 && !this.caidaR) {
      this.caidaR = true;
      this.M.ev("caeR", { l: this });
    }
    if (this.pulsa("es") && this.especial() !== false) return;
    if (this.pulsa("at")) return this.eligeNormal();
    if (this.pulsa("ag")) return this.eligeNormal();
    if (this.pulsa("sa") || this.o.arribaSalta && e.y > 0.6 && !this.yaArr) {
      this.yaArr = true;
      if (this.saltos > 1) {
        this.saltos--;
        this.vy = d.salto2 * (d.saltos > 2 && this.saltos === 1 ? 0.9 : 1);
        this.vx = e.x * d.vAire;
        this.caidaR = false;
        this.kx *= 0.3;
        this.ky = 0;
        this.voltea = false;
        this.pon("aire");
        this.anima("salto2");
        this.M.ev("salto2", { l: this });
        return;
      }
    }
    if (e.y < 0.4) this.yaArr = false;
    if (this.pulsa("gu")) {
      if (!this.usoEsq) {
        this.usoEsq = true;
        const l = Math.hypot(e.x, e.y);
        this.dirE = l > 0.4 ? [e.x / l * 0.21, e.y / l * 0.21] : null;
        if (this.dirE) this.vx = this.vy = 0;
        this.pon("esquivaA");
        this.anima("esquivaA");
        this.M.ev("esquiva", { l: this });
        return;
      }
    }
    if (this.anN === "salto" && this.vy < 0.02) this.anima("cae", null, 10);
    if (this.anN === "salto2" && this.af > 26) this.anima("cae", null, 6);
  }
  enAtaque(e) {
    const mv = this.mv, t = this.t, M = this.M, fin = mv.s + mv.a + mv.r;
    if (!mv) return;
    if (this.suelo) {
      this.vx *= mv.av ? 0.93 : 0.84;
      if (mv.av && t >= mv.s - 3 && t < mv.s + mv.a && !mv.vagoneta) {
        this.vx = this.mira * mv.av * (mv.frena ? 1 : 1 - (t - mv.s + 3) / (mv.a + 6));
        const q2 = this.plat;
        if (mv.frena && q2 && (this.mira > 0 ? this.x + this.vx * 2.5 > q2.x1 : this.x + this.vx * 2.5 < q2.x0)) this.vx = 0;
      }
    } else {
      if (!mv.sube || t > mv.s + mv.a) this.deriva(e, mv.nom ? 0.8 : 1);
      if (mv.av && t >= mv.s && t < mv.s + mv.a) {
        this.vx = this.mira * mv.av;
        this.vy = Math.max(this.vy, -0.01);
      }
    }
    if (mv.vagoneta && t >= mv.s && t < mv.s + mv.a) {
      this.vx = this.mira * mv.av;
      if (t % 2 === 0) M.ev("chispas", { l: this });
      if (this.pulsa("sa")) {
        this.vy = this.d.salto;
        this.suelo = false;
        this.plat = null;
        this.pon("aire");
        this.anima("salto");
        return;
      }
    }
    if (mv.cae && !this.suelo && t >= mv.s) {
      this.vy = -mv.cae;
      this.vx *= 0.8;
      if (mv.nom) {
        this.af = Math.min(this.af, mv.s + 1);
        this.t = Math.min(this.t, mv.s + 1);
      }
    }
    if (mv.sube && t >= mv.s && t < mv.s + mv.a) {
      const k = (t - mv.s) / mv.a;
      this.vy = mv.sube * (mv.sost ? 1 - k * 0.55 : Math.max(0, 1 - k * 1.05));
      this.vx = lim(this.vx + e.x * 0.012, -0.1, 0.1) * (mv.sost ? 1.1 : 1);
      this.suelo = false;
      this.plat = null;
      this.kx = this.ky = 0;
      if (t === mv.s) M.ev("sube", { l: this, mv });
      if (t % 2 === 0) M.ev("subiendo", { l: this, mv });
    }
    if (mv.tele !== void 0 || mv.teleU) {
      const [a, b] = mv.teleF;
      if (t === a) {
        this.invis = true;
        M.ev("puf", { l: this, x: this.x, y: this.y + 0.6 });
        this.vx = this.vy = 0;
        if (mv.teleU) {
          const l = Math.hypot(e.x, e.y);
          this.tD = l > 0.3 ? [e.x / l * mv.teleU, e.y / l * mv.teleU] : [0, mv.teleU];
        } else {
          const q2 = this.suelo && this.plat;
          this.tD = [q2 ? lim(this.x + this.mira * mv.tele, q2.x0 + 0.3, q2.x1 - 0.3) - this.x : this.mira * mv.tele, 0];
        }
      }
      if (t > a && t <= b) {
        this.x += this.tD[0] / (b - a);
        this.y += this.tD[1] / (b - a);
        this.vx = this.vy = 0;
        if (this.tD[1] > 0.1) {
          this.suelo = false;
          this.plat = null;
        }
      }
      if (t === b) {
        this.invis = false;
        M.ev("puf", { l: this, x: this.x, y: this.y + 0.6 });
        const r = M.cercano(this);
        if (mv.tele && r && Math.abs(r.x - this.x) < 2.5) this.mira = signo(r.x - this.x) || this.mira;
      }
      if (t < b) this.vy = Math.max(this.vy, 0);
    }
    if (mv.carga && t >= mv.s - 2 && t < mv.s && e.es && (this.cargaE = (this.cargaE || 0) + 1) < 70) {
      this.t--;
      this.af--;
      if (this.cargaE % 3 === 0) M.ev("cargando", { l: this, magia: 1 });
      return;
    }
    if (mv.apunta && t >= mv.s - 2 && t < mv.s && e.es && (this.cargaE = (this.cargaE || 0) + 1) < 55) {
      this.t--;
      this.af--;
      M.ev("apunta", { l: this, k: this.cargaE });
      return;
    }
    if (mv.proy && t === mv.s && !this.hecho) {
      this.hecho = true;
      M.lanza(mv.proy, this, this.cargaE || 0);
      this.cargaE = 0;
    }
    if (mv.agarra && t >= mv.s && t < mv.s + mv.a && !this.presa) {
      M.prueba(this, true);
      if (this.presa) {
        this.lz = { s: 34, r: 22, d: 9, ang: 45, kb: 62, kg: 72, fx: "golpe" };
        this.pon("lanza");
        this.anima("lanzaD", { s: 34, a: 4, r: 18 });
        M.ev("abrazo", { l: this });
        return;
      }
    }
    const a0 = mv.desdeF ?? mv.s, a1 = mv.hastaF ? a0 + mv.hastaF : mv.s + mv.a;
    if (mv.d && t >= a0 && t < a1) {
      this.posa(0, this.Ap);
      this.fig.calc(this.Ap);
      const mu = mv.multi;
      if (mu && (t - mv.s) % mu === 0) this.golpeados.clear();
      let h = mv;
      if (mu && t >= mv.s + mv.a - 4 && mv.fin) {
        if (t === mv.s + mv.a - 4) this.golpeados.clear();
        h = { ...mv, ...mv.fin };
      }
      M.golpea(this, h, this.hitbox(h), mv.sm ? 1 + this.carga * 0.4 : 1);
    }
    if (mv.temblor && t === mv.s && this.suelo) M.ev("temblor", { l: this });
    if (t === mv.s && mv.sm && this.suelo && mv.an !== "aLuna") M.ev("pisoton", { l: this });
    if (this.mvK === "jab" && t > mv.s + mv.a && this.jab < 2) {
      this.jabT = 14;
      if (this.pulsa("at")) {
        this.jab++;
        this.jabT = 0;
        this.ataca(this.d.g.jab[this.jab], "jab");
        return;
      }
    }
    if (t >= fin) {
      this.mv = null;
      this.cargaE = 0;
      if (this.suelo) {
        this.pon("quieto");
        this.anima("reposo", null, 7);
        this.enSuelo(e);
      } else if (mv.sinF) {
        this.pon("sinfuerza");
        this.anima("sinfuerza");
      } else {
        this.pon("aire");
        this.anima("cae", null, 6);
      }
    }
  }
  enPresa(e) {
    const p = this.presa, M = this.M;
    if (!p || p.est !== "preso") {
      this.presa = null;
      this.pon("quieto");
      this.anima("reposo");
      return;
    }
    this.vx = 0;
    if (this.tPresa <= 0) {
      this.suelta();
      this.pon("quieto");
      this.anima("reposo");
      this.vx = -this.mira * 0.05;
      return;
    }
    if (this.golpeP > 0) {
      if (--this.golpeP === 6) {
        p.pct += 1.6;
        p.flash = 1;
        this.stats.dado += 1.6;
        M.ev("golpe", { l: p, de: this, x: p.x, y: p.y + 1.1, d: 1.6, kb: 5, fx: "golpe", ang: 0, dir: this.mira });
      }
      return;
    }
    if (this.pulsa("at") && Math.abs(e.x) < 0.4 && Math.abs(e.y) < 0.4) {
      this.golpeP = 13;
      this.anima("cabezazo");
      return;
    }
    const z = (an, o) => {
      this.lz = { fx: "golpe", ...o };
      this.pon("lanza");
      this.anima(an, { s: o.s, a: 4, r: o.r - 4 });
      M.ev("lanza", { l: this });
    }, f = this.d.peso / 100;
    if (this.t > 6) {
      if (e.y > 0.55) return z("lanzaU", { s: 13, r: 22, d: 7 * f, ang: 90, kb: 62, kg: 66 });
      if (e.y < -0.55) return z("lanzaD", { s: 15, r: 22, d: 7 * f, ang: 72, kb: 66, kg: 42 });
      if (Math.abs(e.x) > 0.55) {
        if (signo(e.x) === this.mira) return z("lanzaF", { s: 12, r: 20, d: 8 * f, ang: 42, kb: 62, kg: 58 });
        return z("lanzaB", { s: 16, r: 22, d: 9 * f, ang: 45, kb: 60, kg: 68, at: 1 });
      }
    }
  }
  enBorde(e) {
    const b = this.borde, t = this.t;
    this.x = b.x + b.s * (0.34 * this.esc);
    this.y = b.y - this.altoB();
    this.vx = this.vy = 0;
    this.mira = -b.s;
    if (t < 6) return;
    const fu = signo(e.x) === b.s;
    if (this.pulsa("sa")) {
      this.borde = null;
      this.vy = this.d.salto;
      this.vx = -b.s * 0.05;
      this.pon("aire");
      this.anima("salto");
      this.inv = 8;
      this.tirBorde = 20;
      this.M.ev("salto", { l: this });
      return;
    }
    if (this.pulsa("at") || this.pulsa("es")) {
      this.x = b.x - b.s * 0.6;
      this.y = b.y;
      this.suelo = true;
      this.borde = null;
      this.inv = 12;
      this.ataca({ ...this.d.g.lado, s: 13, r: 24 }, "alza");
      return;
    }
    if (this.pulsa("gu")) {
      this.x = b.x - b.s * 0.3;
      this.y = b.y;
      this.suelo = true;
      this.borde = null;
      this.rollS = -b.s;
      this.inv = 22;
      this.pon("rueda");
      this.anima("rueda");
      return;
    }
    if (e.y < -0.6 && this.flickY > 0 || Math.abs(e.x) > 0.7 && fu && t > 14) {
      this.borde = null;
      this.tirBorde = 26;
      this.pon("aire");
      this.anima("cae");
      this.vy = -0.03;
      return;
    }
    if ((e.y > 0.5 || Math.abs(e.x) > 0.5 && !fu) && t > 9) {
      this.inv = 24;
      this.pon("sube");
      this.anima("sube");
      return;
    }
    if (t > 280) {
      this.borde = null;
      this.tirBorde = 40;
      this.pon("aire");
      this.anima("cae");
    }
  }
  fisica(e) {
    if (this.est === "borde" || this.est === "sube" || this.est === "preso" || this.est === "renace" || this.est === "final" && this.quietoF) return;
    const d = this.d, E4 = this.M.esc;
    if (!this.suelo && !(this.est === "esquivaA" && this.dirE)) {
      const f = this.caidaR && this.est === "aire" || this.caidaR && this.est === "ataque" ? d.caeR : d.cae;
      this.vy = Math.max(-f, this.vy - d.grav * (this.est === "ataque" && this.mv && this.mv.nom && !this.mv.sube && this.vy < 0 ? 0.55 : 1));
      if (this.caidaR) this.vy = Math.min(this.vy, -d.caeR * 0.9);
    }
    const kv = Math.hypot(this.kx, this.ky);
    if (kv > 0) {
      const n = Math.max(0, kv - FRE * (this.suelo ? 1.6 : 1)) / kv;
      this.kx *= n;
      this.ky *= n;
    }
    if (this.M.viento) this.vx += this.M.viento * (this.suelo ? 0.12 : 0.5);
    const x0 = this.x, y0 = this.y;
    let nx = x0 + this.vx + this.kx + (this.plat && this.plat.vx || 0), ny = y0 + this.vy + this.ky;
    const w = this.anchoG() * 0.8;
    if (this.suelo) {
      const p = this.plat;
      if (p) {
        ny = p.y;
        if (nx < p.x0 - 0.05 || nx > p.x1 + 0.05) {
          const bordeSeguro = ["escudo", "aterriza", "agacha", "esquiva", "quieto", "prepara", "mareado"].includes(this.est) || this.est === "ataque" && !this.mv.av;
          if (bordeSeguro && Math.abs(this.kx) < 0.06) {
            nx = lim(nx, p.x0, p.x1);
          } else {
            this.suelo = false;
            this.plat = null;
            if (LIBRE.has(this.est)) {
              this.pon("aire");
              this.anima("cae", null, 6);
            } else if (this.est === "rueda" || this.est === "impulso" || this.est === "suelo" || this.est === "levanta") {
              this.pon("aire");
              this.anima("cae", null, 6);
            }
            this.vy = 0;
          }
        }
      }
    } else {
      for (const p of E4.plats) {
        if (this.vy + this.ky > (p.vy || 0) + 1e-3) break;
        const py = p.y, ant = p.y - (p.vy || 0);
        if (p.pasa && (this.atrav > 0 || e.y < -0.6 && this.est !== "ataque" && this.est !== "vuelo")) continue;
        if (y0 >= ant - 0.02 && ny <= py + 1e-3 && nx > p.x0 - w * 0.4 && nx < p.x1 + w * 0.4) {
          ny = py;
          this.toca(p);
          break;
        }
      }
      if (!this.suelo) for (const p of E4.plats) {
        if (p.pasa) continue;
        const t = p.y, b = p.y - (p.alto || 3), h = this.modelo.alto * 0.8 * this.esc;
        if (ny < t - 0.12 && ny + h > b) {
          if (x0 <= p.x0 - w + 0.05 && nx > p.x0 - w) {
            nx = p.x0 - w;
            this.pared(1);
          } else if (x0 >= p.x1 + w - 0.05 && nx < p.x1 + w) {
            nx = p.x1 + w;
            this.pared(-1);
          } else if (x0 > p.x0 - w && x0 < p.x1 + w && y0 + h <= b + 0.05 && ny + h > b) {
            ny = b - h;
            this.vy = Math.min(0, this.vy);
            this.ky = -Math.abs(this.ky) * 0.5;
          }
        }
      }
    }
    this.x = nx;
    this.y = ny;
    if (!this.suelo) {
      this.aire++;
      if (this.vy + this.ky <= 0.02 && this.tirBorde === 0 && this.agarres < 5 && (this.est === "aire" || this.est === "sinfuerza" || this.est === "ataque" && this.mv && (this.t > this.mv.s + this.mv.a || this.mv.sube && this.t > this.mv.s + 8)) && e.y > -0.6) {
        for (const b of E4.bordes) if (!b.de || b.de === this || b.de.est !== "borde") {
          const dx = (this.x - b.x) * b.s, h = b.y - (this.y + this.altoB());
          if (dx > -0.05 && dx < 1.05 * this.esc + 0.1 && h > -0.75 && h < 1) {
            this.borde = b;
            b.de = this;
            this.pon("borde");
            this.anima("borde");
            this.mv = null;
            this.inv = this.agarres ? 6 : 34;
            this.agarres++;
            this.saltos = d.saltos;
            this.usoU = this.usoL = this.usoEsq = false;
            this.caidaR = false;
            this.kx = this.ky = this.vx = this.vy = 0;
            this.M.ev("borde", { l: this });
            break;
          }
        }
      }
    }
  }
  pared(s) {
    this.vx = 0;
    if (this.est === "vuelo" && Math.abs(this.kx) > 0.1) {
      this.kx = Math.abs(this.kx) * -s * 0.7;
      this.M.ev("rebota", { l: this });
    } else this.kx = 0;
  }
  toca(p) {
    const v = this.vy + this.ky;
    this.suelo = true;
    this.plat = p;
    this.aire = 0;
    this.agarres = 0;
    this.caidaR = false;
    this.saltos = this.d.saltos;
    this.usoU = this.usoL = this.usoEsq = false;
    const M = this.M;
    if (this.est === "vuelo" || this.est === "aire" && this.voltea) {
      if (this.fuerte || this.voltea) {
        this.voltea = false;
        if (this.bufo.gu > 0 || this.e.gu && this.t > 4) {
          this.bufo.gu = 0;
          this.kx *= 0.2;
          this.ky = this.vy = 0;
          this.inv = 18;
          M.ev("tecnica", { l: this });
          this.pon("levanta");
          this.t = 10;
          this.anima("levanta");
          this.af = 10;
          return;
        }
        if (this.est === "vuelo" && this.ky + this.vy < -0.13 && !this.reb) {
          this.reb = true;
          this.ky = Math.abs(this.ky) * 0.75 + 0.02;
          this.vy = 0;
          this.suelo = false;
          this.plat = null;
          M.ev("rebota", { l: this });
          return;
        }
        this.reb = false;
        this.ky = this.vy = 0;
        this.kx *= 0.5;
        this.pon("suelo");
        this.anima("suelo");
        M.ev("cae", { l: this, v });
        return;
      }
      this.ky = this.vy = 0;
      return;
    }
    this.vy = 0;
    this.ky = 0;
    const mv = this.mv;
    if (this.est === "ataque" && mv) {
      if (mv.cae && mv.nom) {
        this.t = this.af = mv.s;
        M.ev(mv.temblor ? "temblor" : "pisoton", { l: this });
        return;
      }
      if (mv.nom) return;
      if (this.t > mv.s - 3 && this.t < mv.s + mv.a + mv.r * 0.6) {
        this.lag = mv.ll || 8;
      } else this.lag = 4;
      this.mv = null;
      this.pon("aterriza");
      this.anima("aterriza", null, 2);
      M.ev("aterriza", { l: this, v });
      return;
    }
    if (this.est === "sinfuerza") {
      this.lag = 16;
      this.pon("aterriza");
      this.anima("aterriza");
      M.ev("aterriza", { l: this, v: v * 1.4 });
      return;
    }
    if (this.est === "esquivaA") {
      this.lag = 12;
      this.inv = 0;
      this.pon("aterriza");
      this.anima("aterriza");
      M.ev("aterriza", { l: this, v });
      return;
    }
    if (this.est === "mareado" || this.est === "final") return;
    this.lag = v < -0.2 ? 6 : 3;
    this.pon("aterriza");
    this.anima("aterriza", null, 2);
    M.ev("aterriza", { l: this, v });
  }
};
var segDist = (px, py, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], t = lim(((px - a[0]) * dx + (py - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t);
};
var Mundo = class {
  constructor(esc2, reglas = {}) {
    this.esc = esc2;
    this.ls = [];
    this.pr = [];
    this.t = 0;
    this.evs = [];
    this.reglas = { vidas: 3, tiempo: 0, objetos: 1, ...reglas };
    this.empezado = false;
    this.fin = null;
    this.cine = null;
    this.viento = 0;
    this.sigObj = 420;
    this.crono = this.reglas.tiempo * 60;
    this.lento = 0;
  }
  ev(n, o = {}) {
    o.n = n;
    this.evs.push(o);
  }
  mete(l) {
    this.ls.push(l);
    return l;
  }
  vivos() {
    return this.ls.filter((l) => l.est !== "muerto");
  }
  cercano(l) {
    let m2 = 1e9, r = null;
    for (const o of this.ls) if (o !== l && o.equipo !== l.equipo && o.est !== "muerto") {
      const d = Math.hypot(o.x - l.x, o.y - l.y);
      if (d < m2) {
        m2 = d;
        r = o;
      }
    }
    return r;
  }
  predice(l, kb, ang, dir2) {
    if (kb < 90) return false;
    const a = (ang === 361 ? 43 : ang) * Math.PI / 180, v = kb * EXP;
    let x = l.x, y = l.y, kx = Math.cos(a) * dir2 * v, ky = Math.sin(a) * v, vy = 0;
    const Z = this.esc.zona, n = Math.floor(kb * 0.4);
    for (let i = 0; i < n; i++) {
      const k = Math.hypot(kx, ky), f = Math.max(0, k - FRE) / (k || 1);
      kx *= f;
      ky *= f;
      vy = Math.max(-l.d.cae, vy - l.d.grav);
      x += kx;
      y += ky + vy;
      if (x < Z.x0 || x > Z.x1 || y > Z.y1 || y < Z.y0) return true;
    }
    return false;
  }
  golpea(de, h, bolas, mult = 1) {
    let r = false;
    const amp = (de.gigante > 0 ? 1.35 : 1) * mult * (this.reglas.fuerza?.[de.equipo] || 1);
    for (const l of this.ls) {
      if (l === de || l.equipo === de.equipo || de.golpeados.has(l) || l.est === "muerto" || l === de.presa) continue;
      const c = l.dolor(), a = l.est === "escudo" ? 0.85 * l.esc * (0.45 + 0.55 * l.esc_ / 50) : 0;
      for (const b of bolas) {
        let hit = false;
        for (const [p, q2, R] of c) if (segDist(b[0], b[1], p, q2) < b[2] + R) {
          hit = true;
          break;
        }
        if (!hit && a) {
          const k = l.centro();
          hit = Math.hypot(b[0] - k[0], b[1] - k[1]) < b[2] + a;
        }
        if (hit) {
          const k = l.centro(), x = mez(b[0], k[0], 0.45), y = mez(b[1], k[1], 0.35);
          de.golpeados.set(l, 1);
          if (l.recibe(h, de, x, y, amp)) r = true;
          break;
        }
      }
    }
    for (const p of this.pr) if (p.rompible && p.de !== de && !p.muere) {
      for (const b of bolas) if (Math.hypot(b[0] - p.x, b[1] - p.y) < b[2] + p.r + 0.1) {
        p.golpeado?.(de, h, amp);
        break;
      }
    }
    return r;
  }
  explota(x, y, r, h, de, prop = false) {
    for (const l of this.ls) {
      if (l.est === "muerto" || de && l.equipo === de.equipo && !(prop && l === de)) continue;
      const c = l.centro(), d = Math.hypot(c[0] - x, c[1] - y);
      if (d < r + l.anchoG()) {
        const k = l === de ? 0.5 : 1;
        l.recibe({ ...h, dir: signo(c[0] - x) || 1, proy: 1 }, l === de ? null : de, mez(x, c[0], 0.6), mez(y, c[1], 0.6), k);
      }
    }
  }
  prueba(de, fuerte) {
    const s = de.esc, x = de.x + de.mira * (0.95 + de.anchoG() * 0.5) * s, y = de.y + de.modelo.alto * 0.5 * s;
    for (const l of this.ls) {
      if (l === de || l.equipo === de.equipo || l.inv > 0 || l.invis || l.preso || l.gigante > 0 || ["muerto", "borde", "sube", "renace", "final", "preso", "suelo"].includes(l.est)) continue;
      const c = l.centro();
      if (Math.abs(c[0] - x) < 0.62 * s + l.anchoG() + (fuerte ? 0.3 : 0) && Math.abs(c[1] - y) < 1.15 * s + (fuerte ? 0.3 : 0)) {
        l.suelta();
        de.presa = l;
        l.preso = de;
        l.mv = null;
        l.borde = null;
        l.kx = l.ky = l.vx = l.vy = 0;
        l.pon("preso");
        l.anima("preso");
        de.tPresa = 70 + l.pct * 0.7;
        de.golpeP = 0;
        this.ev("agarra", { l: de, p: l, x: l.x, y: c[1] });
        return;
      }
    }
  }
  // ---- fuera de los límites
  ko(l) {
    const Z = this.esc.zona, x = lim(l.x, Z.x0, Z.x1), y = lim(l.y, Z.y0, Z.y1);
    l.suelta();
    if (l.preso) {
      l.preso.presa = null;
      l.preso = null;
    }
    l.vidas--;
    l.stats.caidas++;
    const de = l.ultimo;
    if (de) de.stats.ko++;
    this.ev("ko", { l, de, x, y, lado: l.x < Z.x0 ? "i" : l.x > Z.x1 ? "d" : l.y > Z.y1 ? "a" : "b" });
    l.x = 0;
    l.y = -90;
    l.px = 0;
    l.py = -90;
    l.vx = l.vy = l.kx = l.ky = 0;
    l.pon("muerto");
    l.tMuerto = 80;
    l.mv = null;
    l.final = false;
    l.gigante = 0;
    l.inv = 0;
    this.compruebaFin();
  }
  compruebaFin() {
    if (this.fin || this.reglas.sinFin) return;
    const eq = new Set(this.ls.filter((l) => l.vidas > 0).map((l) => l.equipo));
    if (eq.size <= 1) {
      this.fin = { t: 0, gana: this.ls.filter((l) => eq.has(l.equipo) && l.vidas > 0) };
      this.ev("fin", { gana: this.fin.gana });
    }
  }
  finTiempo() {
    const v = [...this.ls].filter((l) => l.vidas > 0).sort((a, b) => b.vidas - a.vidas || a.pct - b.pct);
    this.fin = { t: 0, gana: [v[0]], tiempo: true };
    this.ev("fin", { gana: this.fin.gana, tiempo: true });
  }
  tic(ent) {
    this.t++;
    if (this.cine) {
      const c = this.cine;
      c.t++;
      c.paso?.(c.t);
      if (c.t < c.dur) {
        if (c.parar !== false) {
          for (const l of this.ls) {
            l.px = l.x;
            l.py = l.y;
            if (l === c.l) {
              l.af++;
              l.ab++;
            }
          }
          return;
        }
      } else this.cine = null;
    }
    this.esc.tic?.(this);
    if (this.empezado && !this.fin && this.reglas.tiempo) {
      this.crono--;
      if (this.crono === 0) this.finTiempo();
    }
    if (this.fin) this.fin.t++;
    for (const l of this.ls) {
      if (l.est === "muerto") {
        l.px = l.x;
        l.py = l.y;
        if (l.vidas > 0 && --l.tMuerto <= 0) {
          const v = l.vidas, s = l.stats, f = l.furia;
          l.reinicia(this.esc.renace?.[l.i % 4] ?? (l.i - 1.5) * 2.2, 6, l.x < 0 ? 1 : -1);
          l.vidas = v;
          l.stats = s;
          l.furia = f;
          l.renX = l.x;
          l.renY = this.esc.renY || 5.2;
          l.y = l.renY + 5;
          l.py = l.y;
          l.suelo = false;
          l.inv = 300;
          l.pon("renace");
          l.anima("reposo");
          this.ev("renace", { l });
        }
        continue;
      }
      l.tic(ent[l.i] || NADA);
    }
    for (let i = 0; i < this.ls.length; i++) for (let j = i + 1; j < this.ls.length; j++) {
      const a = this.ls[i], b = this.ls[j];
      if (a.suelo && b.suelo && !a.preso && !b.preso && a.est !== "rueda" && b.est !== "rueda" && Math.abs(a.y - b.y) < 0.5) {
        const d = b.x - a.x, m2 = (a.anchoG() + b.anchoG()) * 0.85;
        if (Math.abs(d) < m2) {
          const k = (m2 - Math.abs(d)) * 0.1 * (signo(d) || 1);
          a.x -= k;
          b.x += k;
        }
      }
    }
    const Z = this.esc.zona;
    for (const l of this.ls) {
      if (l.est === "muerto" || l.est === "renace") continue;
      if (l.x < Z.x0 || l.x > Z.x1 || l.y < Z.y0 || l.y > Z.y1 && l.est === "vuelo") this.ko(l);
    }
    for (const p of this.pr) {
      p.px = p.x;
      p.py = p.y;
      p.t++;
      p.tic(this);
    }
    if (this.pr.some((p) => p.muere)) this.pr = this.pr.filter((p) => !p.muere);
    if (this.reglas.objetos && this.empezado && !this.fin && --this.sigObj <= 0) {
      this.sigObj = 480 + rnd(360) | 0;
      this.lanza("objeto", null);
    }
  }
  golpeFinal(l) {
    l.final = false;
    l.furia = 0;
    l.mira = l.mira;
    l.inv = 400;
    this.ev("final", { l });
    l.quietoF = true;
    l.pon("final");
    l.finD = 400;
    this.finales?.(l, this);
    return true;
  }
};
var NADA = new Entrada();

// ../folixa/web/js/proyectiles.js
var sueloEn = (M, x, y) => {
  let b = null;
  for (const p of M.esc.plats) if (x > p.x0 && x < p.x1 && p.y <= y + 0.05 && (!b || p.y > b.y)) b = p;
  return b;
};
var Cosa = class {
  constructor(M, de, o) {
    Object.assign(this, { x: 0, y: 0, z: 0, vx: 0, vy: 0, g: 0, r: 0.3, t: 0, vida: 60, rot: 0, vr: 0, de, tipo: "", dado: /* @__PURE__ */ new Set(), refl: true }, o);
    this.px = this.x;
    this.py = this.y;
    M.pr.push(this);
    M.ev("nace", { p: this });
  }
  tic(M) {
    this.vy -= this.g;
    this.x += this.vx;
    this.y += this.vy;
    this.rot += this.vr;
    this.paso?.(M);
    if (this.muere) return;
    if (this.h) this.choca(M);
    if (this.t > this.vida) this.acaba(M, false);
    const Z = M.esc.zona;
    if (this.x < Z.x0 - 3 || this.x > Z.x1 + 3 || this.y < Z.y0 - 2) this.muere = true;
  }
  choca(M) {
    for (const l of M.ls) {
      if (l === this.de || this.de && l.equipo === this.de.equipo || this.dado.has(l) || l.est === "muerto" || l.invis) continue;
      const c = l.centro(), dx = c[0] - this.x, dy = c[1] - this.y, al = l.modelo.alto * 0.42 * l.esc;
      if (Math.abs(dx) > this.r + l.anchoG() || Math.abs(dy) > this.r + al) continue;
      if (this.refl && l.est === "ataque" && l.mv.refleja && l.t >= l.mv.s && l.t < l.mv.s + l.mv.a || this.refl && l.est === "escudo" && l.t <= 5) {
        this.de = l;
        this.vx = -this.vx * 1.35 || l.mira * 0.2;
        this.vy = Math.abs(this.vy) * 0.4;
        this.t = 0;
        this.fz = (this.fz || 1) * 1.25;
        this.dado.clear();
        M.ev("refleja", { l, x: this.x, y: this.y });
        return;
      }
      this.dado.add(l);
      const r = l.recibe({ ...this.h, proy: 1, dir: this.vx ? signo(this.vx) : signo(dx) || 1 }, this.de, mez(this.x, c[0], 0.5), mez(this.y, c[1], 0.4), (this.fz || 1) * (this.fuerza || 1));
      if (r && !this.atraviesa) {
        this.acaba(M, true);
        return;
      }
    }
  }
  acaba(M, da) {
    if (this.muere) return;
    this.muere = true;
    this.fin?.(M, da);
    M.ev("muere", { p: this, da });
  }
  bota(M, k = 0.45, roz = 0.7) {
    const p = sueloEn(M, this.x, this.py);
    if (p && this.vy <= 0 && this.y - this.r <= p.y && this.py - this.r >= p.y - 0.12) {
      this.y = p.y + this.r;
      if (Math.abs(this.vy) > 0.05) M.ev("bota", { p: this, v: this.vy });
      this.vy = Math.abs(this.vy) * k;
      if (this.vy < 0.03) this.vy = 0;
      this.vx *= roz;
      this.enS = p;
    } else if (this.vy !== 0) this.enS = null;
  }
};
var T = {
  vagon: (M, s) => new Cosa(M, null, { tipo: "vagon", x: -s * 17.5, y: 0.62, vx: s * 0.285, r: 0.86, vida: 150, atraviesa: 1, refl: false, dir: s, h: { d: 13, ang: 48, kb: 58, kg: 68, fx: "golpe" }, paso(M2) {
    if (this.t % 2 === 0 && Math.abs(this.x) < 9.4) M2.ev("chispasV", { p: this });
    if (this.t % 9 === 0) M2.ev("ruedaV", { p: this });
  } }),
  cruz: (M, l) => new Cosa(M, l, { tipo: "cruz", x: l.x + l.mira * 1.1, y: l.y + 1.15, vx: l.mira * 0.225, r: 0.48, vida: 58, vr: 0.16, h: { d: 8.5, ang: 361, kb: 34, kg: 60, fx: "luz" } }),
  perla: (M, l, c) => {
    const k = Math.min(1, c / 65);
    return new Cosa(M, l, { tipo: "perla", x: l.x + l.mira * 0.95, y: l.y + 1.05, vx: l.mira * mez(0.165, 0.13, k), r: mez(0.26, 0.62, k), k, vida: mez(62, 110, k), h: { d: mez(4.4, 13.4, k), ang: 361, kb: mez(22, 34, k), kg: mez(50, 84, k), fx: "agua" } });
  },
  ola: (M, l) => {
    const s = sueloEn(M, l.x, l.y + 0.2), y = s && l.y - s.y < 1.4 ? s.y : l.y;
    return new Cosa(M, l, { tipo: "ola", x: l.x + l.mira * 0.8, y: y + 0.75, vx: l.mira * 0.165, r: 0.72, vida: 52, atraviesa: 1, refl: false, dir: l.mira, h: { d: 7, ang: 48, kb: 58, kg: 44, fx: "agua" } });
  },
  surtidor: (M, l) => new Cosa(M, l, { tipo: "surtidor", x: l.x, y: l.y, y0: l.y, r: 0.6, vida: 34, refl: false, paso() {
    this.x = mez(this.x, l.x, 0.25);
    this.alt = Math.max(0.2, l.y - this.y0);
  } }),
  dinamita: (M, l) => new Cosa(M, l, { tipo: "dinamita", x: l.x + l.mira * 0.8, y: l.y + 1.35, vx: l.mira * 0.165 + l.vx * 0.4, vy: 0.13, g: 85e-4, r: 0.17, vida: 76, vr: -0.22 * l.mira, rompible: 1, paso(M2) {
    this.bota(M2, 0.42, 0.62);
    if (this.enS) this.vr *= 0.7;
    if (this.t % 2 === 0) M2.ev("mecha", { p: this });
    if (this.t > 6) {
      for (const o of M2.ls) if (o.equipo !== this.de.equipo && o.est !== "muerto") {
        const c = o.centro();
        if (Math.abs(c[0] - this.x) < 0.35 + o.anchoG() && Math.abs(c[1] - this.y) < o.modelo.alto * 0.5) {
          this.acaba(M2, true);
          return;
        }
      }
    }
  }, golpeado(o, h) {
    this.de = o;
    this.vx = o.mira * 0.24;
    this.vy = 0.12;
    this.t = Math.min(this.t, 40);
  }, fin(M2) {
    M2.ev("explosion", { x: this.x, y: this.y, r: 1.9 });
    M2.explota(this.x, this.y, 1.9, { d: 13, ang: 62, kb: 50, kg: 76, fx: "fuego" }, this.de, true);
  } }),
  argayo: (M, l) => new Cosa(M, l, { tipo: "nada", x: l.x + l.mira * 1.2, y: l.y, d0: l.mira, r: 0.1, vida: 40, n: 0, refl: false, paso(M2) {
    if (this.t % 5 === 1 && this.n < 5) {
      const s = sueloEn(M2, this.x, this.y + 0.3);
      if (!s || Math.abs(s.y - this.y) > 0.4) {
        this.muere = true;
        return;
      }
      this.n++;
      new Cosa(M2, l, { tipo: "picos", x: this.x, y: this.y + 0.45, r: 0.62, vida: 26, refl: false, atraviesa: 1, k: this.n, rot: rnd(-0.3, 0.3), h: { d: 7 + this.n * 0.6, ang: 74, kb: 48, kg: 66, fx: "golpe" } });
      M2.ev("grieta", { x: this.x, y: this.y, k: this.n });
      this.x += this.d0 * 1.05;
    }
  } }),
  plato: (M, l) => new Cosa(M, l, { tipo: "plato", x: l.x + l.mira * 0.7, y: l.y + 0.85, vx: l.mira * 0.3, vy: 0.028 + Math.max(0, l.e.y) * 0.08, g: 24e-4, r: 0.24, vida: 46, vr: 0.5, h: { d: 4, ang: 361, kb: 16, kg: 38, fx: "loza" }, paso(M2) {
    const s = sueloEn(M2, this.x, this.py);
    if (s && this.y < s.y + 0.05) this.acaba(M2, false);
  } }),
  queso: (M, l) => {
    for (const p of M.pr) if (p.tipo === "queso" && p.de === l) p.acaba(M, false);
    return new Cosa(M, l, { tipo: "queso", x: l.x + l.mira * 0.75, y: l.y + 0.5, vx: l.mira * 0.05, vy: 0.06, g: 8e-3, r: 0.22, vida: 900, refl: false, rompible: 1, golpeado(o) {
      this.de = o;
      this.vx = o.mira * 0.2;
      this.vy = 0.1;
      this.t = 26;
    }, paso(M2) {
      this.bota(M2, 0.2, 0.4);
      if (this.t % 14 === 0) M2.ev("tufo", { p: this });
      if (this.t > 26) {
        for (const o of M2.ls) if (o.equipo !== this.de.equipo && o.est !== "muerto") {
          const c = o.centro();
          if (Math.abs(c[0] - this.x) < 0.55 + o.anchoG() && Math.abs(c[1] - this.y) < o.modelo.alto * 0.6) {
            this.explo = 1;
            this.acaba(M2, true);
            return;
          }
        }
      }
    }, fin(M2) {
      if (!this.explo && this.t < 26) return;
      M2.ev("gas", { x: this.x, y: this.y, r: 1.8 });
      M2.explota(this.x, this.y, 1.8, { d: 11, ang: 74, kb: 54, kg: 70, fx: "gas" }, this.de);
      new Cosa(M2, this.de, { tipo: "nubegas", x: this.x, y: this.y + 0.7, r: 1.5, vida: 100, refl: false, paso(M3) {
        if (this.t % 16 === 0) {
          this.dado.clear();
          M3.ev("gasito", { p: this });
        }
      }, atraviesa: 1, h: { d: 0.9, ang: 90, kb: 0, kg: 0, fijo: 4, fx: "gas", hl: 1 } });
    } });
  },
  rayo: (M, l, c) => {
    const x = l.x + l.mira * (3 + Math.min(1, c / 55) * 5.2);
    return new Cosa(M, l, { tipo: "nada", x, y: l.y, r: 0.1, vida: 14, refl: false, paso(M2) {
      if (this.t === 1) M2.ev("aviso", { x: this.x, y: this.y });
      if (this.t === 8) {
        const s = sueloEn(M2, this.x, 9), y = s ? s.y : l.y - 0.5;
        M2.ev("rayo", { x: this.x, y, y1: y + 13, g: 1 });
        M2.explota(this.x, y + 1.1, 1.15, { d: 13.5, ang: 80, kb: 48, kg: 80, fx: "rayo" }, l);
        for (const o of M2.ls) if (o.equipo !== l.equipo && Math.abs(o.x - this.x) < 0.55 && o.y > y + 1.5 && o.est !== "muerto") o.recibe({ d: 9, ang: 80, kb: 46, kg: 70, fx: "rayo", proy: 1 }, l, o.x, o.y + 1);
      }
    } });
  },
  nube: (M, l) => {
    for (const p of M.pr) if (p.tipo === "nube" && p.de === l) p.acaba(M, false);
    return new Cosa(M, l, { tipo: "nube", x: l.x + l.mira * 1.2, y: l.y + 2.7, vx: l.mira * 0.058, r: 0.8, vida: 190, refl: false, paso(M2) {
      this.vx *= 0.996;
      if (this.t % 34 === 20) {
        const s = sueloEn(M2, this.x, this.y), y = Math.max(s ? s.y : -99, this.y - 4.2);
        M2.ev("rayo", { x: this.x, y, y1: this.y, g: 0.45 });
        for (const o of M2.ls) if (o.equipo !== l.equipo && o.est !== "muerto") {
          const c = o.centro();
          if (Math.abs(c[0] - this.x) < 0.62 + o.anchoG() && c[1] < this.y && c[1] > y - 0.2) o.recibe({ d: 5.4, ang: 82, kb: 42, kg: 30, fx: "rayo", proy: 1 }, l, c[0], c[1]);
        }
      }
    } });
  },
  pedrisco: (M, l) => new Cosa(M, l, { tipo: "nada", x: l.x, y: l.y, r: 0.1, vida: 46, refl: false, paso(M2) {
    if (this.t % 3 === 0) {
      const x = l.x + rnd(-3.4, 3.4);
      new Cosa(M2, l, { tipo: "hielo", x, y: l.y + 7.2, vx: rnd(-0.02, 0.02), vy: -0.16, g: 6e-3, r: 0.22, vida: 70, vr: rnd(-0.3, 0.3), h: { d: 3.2, ang: 60, kb: 24, kg: 34, fx: "hielo" }, paso(M3) {
        const s = sueloEn(M3, this.x, this.py);
        if (s && this.y < s.y + 0.15) this.acaba(M3, false);
      } });
    }
  } }),
  rugido: (M, l) => {
    M.ev("rugido", { l });
    return new Cosa(M, l, { tipo: "nada", x: l.x + l.mira * 1, y: l.y + 1.3, r: 0.7, vida: 15, refl: false, atraviesa: 1, paso(M2) {
      this.x = l.x + l.mira * (1 + this.t * 0.17);
      this.r = 0.7 + this.t * 0.085;
      for (const p of M2.pr) if (p.de && p.de !== l && p.h && Math.hypot(p.x - this.x, p.y - this.y) < this.r + p.r) {
        p.de = l;
        p.vx = l.mira * Math.abs(p.vx || 0.15) * 1.2;
        p.t = 0;
      }
    }, dir: l.mira, h: { d: 9, ang: 40, kb: 58, kg: 58, fx: "onda" } });
  },
  objeto: (M) => {
    const E4 = M.esc, p = elige(E4.plats.filter((p2) => !p2.vx)), que = M.sigTipo || elige(["culin", "culin", "cachopo", "pipa", "cruzv", "pipa"]);
    M.sigTipo = null;
    if (que === "cruzv" && M.pr.some((q2) => q2.tipo === "cruzv")) return;
    return T[que](M, null, rnd(p.x0 + 1, p.x1 - 1));
  },
  culin: (M, _, x) => new Cosa(M, null, { tipo: "culin", x, y: 9, vy: -0.03, g: 3e-3, r: 0.3, vida: 900, refl: false, paso(M2) {
    this.vy = Math.max(-0.085, this.vy);
    this.bota(M2, 0.2, 0.5);
    coge(this, M2, (l) => {
      l.pct = Math.max(0, l.pct - 28);
      M2.ev("cura", { l });
    });
  } }),
  cachopo: (M, _, x) => new Cosa(M, null, { tipo: "cachopo", x, y: 9, vy: -0.03, g: 3e-3, r: 0.34, vida: 900, refl: false, paso(M2) {
    this.vy = Math.max(-0.085, this.vy);
    this.bota(M2, 0.2, 0.5);
    coge(this, M2, (l) => {
      l.cachopo = 600;
      M2.ev("cachopo", { l });
    });
  } }),
  pipa: (M, _, x) => new Cosa(M, null, { tipo: "pipa", x, y: 9, vy: -0.03, g: 9e-3, r: 0.52, vida: 1100, refl: false, rompible: 1, golpeado(o, h, k) {
    this.de = o;
    this.vx = o.mira * (0.16 + h.d * 8e-3 * k);
    this.vy = 0.1;
    this.act = 1;
    this.t = 700;
    M.ev("toc", { p: this });
  }, paso(M2) {
    this.bota(M2, 0.35, this.act ? 0.995 : 0.6);
    this.rot -= this.vx / this.r;
    if (this.act) {
      for (const l of M2.ls) if (l !== this.de && l.est !== "muerto") {
        const c = l.centro();
        if (Math.abs(c[0] - this.x) < this.r + l.anchoG() && Math.abs(c[1] - this.y) < this.r + l.modelo.alto * 0.45) {
          this.acaba(M2, true);
          return;
        }
      }
    }
  }, fin(M2) {
    if (this.t > 1099 && !this.act) return;
    M2.ev("sidrazo", { x: this.x, y: this.y, r: 2.1 });
    M2.explota(this.x, this.y, 2.1, { d: 16, ang: 58, kb: 52, kg: 78, fx: "sidra" }, this.de, false);
  } }),
  cruzv: (M, _, x) => new Cosa(M, null, { tipo: "cruzv", x, y: 7.5, x0: x, r: 0.55, vida: 1500, refl: false, rompible: 1, vidaG: 26, golpeado(o, h, k) {
    if (this.t - (this.tg || -99) < 8) return;
    this.tg = this.t;
    this.vidaG -= h.d * k;
    this.vx = o.mira * 0.1;
    this.vy = 0.05;
    M.ev("cruzGolpe", { p: this });
    if (this.vidaG <= 0) {
      o.final = true;
      this.acaba(M, true);
      M.ev("cruzRota", { l: o, x: this.x, y: this.y });
    }
  }, paso(M2) {
    const Z = M2.esc.zona;
    this.vx = this.vx * 0.97 + Math.sin(this.t * 0.013 + this.x0) * 16e-4;
    this.vy = this.vy * 0.96 + (2.8 + 1.6 * Math.sin(this.t * 0.017) - this.y) * 6e-4;
    this.x = lim(this.x, Z.x0 * 0.5, Z.x1 * 0.5);
  } })
};
function coge(p, M, f) {
  if (p.t < 12) return;
  for (const l of M.ls) {
    if (l.est === "muerto" || l.est === "renace" || l.est === "vuelo") continue;
    const c = l.centro();
    if (Math.abs(c[0] - p.x) < p.r + l.anchoG() && Math.abs(c[1] - p.y) < p.r + l.modelo.alto * 0.5) {
      f(l);
      p.muere = true;
      return;
    }
  }
}
Mundo.prototype.lanza = function(q2, l, c) {
  return T[q2](this, l, c);
};
var rivales = (M, l) => M.ls.filter((o) => o.equipo !== l.equipo && o.est !== "muerto");
var guion = (M, l, dur, paso) => {
  M.pr.push({ x: l.x, y: l.y, t: 0, tipo: "nada", de: l, px: 0, py: 0, tic(M2) {
    paso(this.t, this);
    if (this.t >= dur) this.muere = true;
  } });
};
Mundo.prototype.finales = function(l) {
  const M = this, k = l.d.final.tipo, INTRO = 78;
  l.anima(k === "osu" ? "rugido" : "invoca", { s: 34, a: 40, r: 20 }, 4);
  l.vx = l.vy = l.kx = l.ky = 0;
  M.cine = { l, t: 0, dur: M.reglas.cine === false ? 44 : l.d.final.cine || INTRO, tipo: "intro", parar: true };
  const cen = () => {
    const r = rivales(M, l);
    return r.length ? r.reduce((a, o) => a + o.x, 0) / r.length : l.x + l.mira * 4;
  };
  const baja = (y) => {
    const s = sueloEn(M, 0, 9);
    return s ? s.y : 0;
  }, quieto = (d) => {
    l.finD = d;
    l.t = 0;
  };
  if (k === "osu") {
    quieto(8);
    l.gigante = 520;
    l.inv = 20;
    M.ev("crece", { l });
    guion(M, l, 2, (t) => {
      if (t === 1) {
        for (const o of rivales(M, l)) if (Math.hypot(o.x - l.x, o.y - l.y) < 4) o.recibe({ d: 9, ang: 50, kb: 70, kg: 50, fx: "onda", proy: 1 }, l, o.x, o.y + 1);
      }
    });
    return;
  }
  if (k === "pelayo") {
    quieto(170);
    guion(M, l, 175, (t) => {
      if (t % 9 === 0 && t < 108) {
        const r = elige(rivales(M, l)) || l, x = r === l ? rnd(-8, 8) : r.x + r.vx * 14 + rnd(-1.2, 1.2);
        new Cosa(M, l, { tipo: "roca", x, y: 14, vy: -0.34, g: 4e-3, r: 0.62, vida: 90, vr: rnd(-0.2, 0.2), refl: false, h: { d: 6, ang: 76, kb: 30, kg: 26, fx: "golpe" }, paso(M2) {
          const s = sueloEn(M2, this.x, this.py);
          if (s && this.y < s.y + 0.5) {
            this.acaba(M2, false);
          }
        } });
      }
      if (t === 118) {
        const x = lim(cen(), -9, 9);
        l.xF = x;
        M.ev("cruzCae", { x, y: baja(), t: 24 });
      }
      if (t === 142) {
        M.ev("cruzGolpazo", { x: l.xF, y: baja() });
        M.explota(l.xF, baja() + 1.5, 6.6, { d: 22, ang: 64, kb: 72, kg: 74, fx: "luz", hl: 16 }, l);
      }
    });
    return;
  }
  if (k === "xana") {
    quieto(168);
    const x0 = lim(cen(), -8, 8);
    guion(M, l, 172, (t) => {
      const y0 = baja() + 2.1;
      if (t % 2 === 0 && t < 135) M.ev("remolino", { x: x0, y: baja(), k: t / 135 });
      if (t < 136) for (const o of rivales(M, l)) {
        if (o.inv > 0 || o.est === "renace") continue;
        const dx = x0 - o.x, dy = y0 - o.y - 1;
        if (Math.hypot(dx, dy) < 11) {
          o.x += dx * 0.055 + Math.sin(t * 0.22 + o.i * 2) * 0.16;
          o.y += dy * 0.055;
          o.suelo = false;
          o.plat = null;
          o.vx = o.vy = o.kx = o.ky = 0;
          o.borde = null;
          if (o.est !== "vuelo") {
            o.mv = null;
            o.suelta();
            o.pon("vuelo");
            o.anima("voltea");
          }
          o.dano = 20;
          o.t = 1;
          o.fuerte = true;
          if (t % 8 === 0) {
            o.pct += 1.5;
            o.flash = 0.7;
            l.stats.dado += 1.5;
          }
        }
      }
      if (t === 140) {
        M.ev("estallaAgua", { x: x0, y: y0, r: 6 });
        M.explota(x0, y0, 5.6, { d: 17, ang: 72, kb: 70, kg: 76, fx: "agua", hl: 16 }, l);
      }
    });
    return;
  }
  if (k === "mineru") {
    quieto(170);
    const s0 = l.mira;
    guion(M, l, 172, (t) => {
      if (t === 4) M.ev("grisu", { x: l.x, y: baja() });
      if (t > 34 && t < 136 && t % 9 === 0) {
        const i = (t - 36) / 9, x = l.x + s0 * (1.8 + i * 1.35), x2 = l.x - s0 * (1.8 + i * 1.35);
        for (const q2 of [x, x2]) if (Math.abs(q2) < 15) {
          const y = rnd(0.6, 2.4) + baja();
          M.ev("explosion", { x: q2, y, r: 2.4, q: 1 });
          M.explota(q2, y, 2.3, { d: 7.5, ang: 78, kb: 44, kg: 34, fx: "fuego", hl: 5 }, l);
        }
      }
      if (t === 148) {
        const x = lim(cen(), -9, 9), y = baja() + 1.6;
        M.ev("explosion", { x, y, r: 6.5, g: 1 });
        M.explota(x, y, 6.2, { d: 20, ang: 66, kb: 74, kg: 74, fx: "fuego", hl: 16 }, l);
      }
    });
    return;
  }
  if (k === "trasgu") {
    quieto(190);
    guion(M, l, 195, (t) => {
      if (t < 150 && t % 4 === 0) {
        const r = elige(rivales(M, l)), x = t % 8 === 0 && r ? r.x + rnd(-1.5, 1.5) : rnd(-9, 9);
        new Cosa(M, l, { tipo: elige(["plato", "plato", "madrena", "potin", "culin"]), x, y: 13, vx: rnd(-0.03, 0.03), vy: -0.18, g: 6e-3, r: 0.3, vida: 90, vr: rnd(-0.4, 0.4), refl: false, h: { d: 3.6, ang: 70, kb: 26, kg: 22, fx: "loza" }, paso(M2) {
          const s = sueloEn(M2, this.x, this.py);
          if (s && this.y < s.y + 0.2) this.acaba(M2, false);
        } });
      }
      if (t === 152) {
        const x = lim(cen(), -9, 9);
        new Cosa(M, l, { tipo: "pote", x, y: 15, vy: -0.3, g: 6e-3, r: 1.5, vida: 90, refl: false, vr: 0.02, fin(M2) {
          M2.ev("potazo", { x: this.x, y: baja() });
          M2.explota(this.x, baja() + 1.2, 5.2, { d: 20, ang: 66, kb: 74, kg: 74, fx: "golpe", hl: 16 }, l);
        }, paso(M2) {
          const s = sueloEn(M2, this.x, this.py);
          if (this.y < (s ? s.y : 0) + 1.2) this.acaba(M2, true);
        } });
      }
    });
    return;
  }
  if (k === "nuberu") {
    quieto(180);
    guion(M, l, 182, (t) => {
      if (t === 2) M.ev("oscurece", { d: 180 });
      if (t > 14 && t < 140 && t % 9 === 0) {
        const r = elige(rivales(M, l)), x = r && t % 18 === 0 ? r.x + r.vx * 6 : rnd(-9.5, 9.5), y = baja();
        M.ev("rayo", { x, y, y1: y + 14, g: 0.8 });
        M.explota(x, y + 1.2, 1.7, { d: 6, ang: 80, kb: 42, kg: 28, fx: "rayo", hl: 6 }, l);
      }
      if (t === 154) {
        const x = lim(cen(), -9, 9), y = baja();
        for (const d of [-1.6, 0, 1.6]) M.ev("rayo", { x: x + d, y, y1: y + 15, g: 1.6 });
        M.explota(x, y + 2, 6, { d: 19, ang: 70, kb: 72, kg: 76, fx: "rayo", hl: 18 }, l);
      }
    });
    return;
  }
};

// ../folixa/web/js/escenas.js
var n3 = (v) => {
  const l = Math.hypot(...v);
  return v.map((x) => x / l);
};
var REF = { p: [0, 3.5, 26], tx: Math.tan(40 * G2R), ty: Math.tan(40 * G2R) / 2, cab: 8 * G2R };
var PROY = `uniform vec4 uRef;uniform vec2 uCab;vec3 aFondo(vec3 d){float f=d.y*uCab.y-d.z*uCab.x;float u=d.y*uCab.x+d.z*uCab.y;return vec3(d.x/(f*uRef.x)*.5+.5,.5-u/(f*uRef.y)*.5,f);}
`;
var FS_CIELO = COD + RUI + PROY + `in vec2 v;out vec4 o;uniform sampler2D uC,uE;uniform mat4 uInv;uniform vec3 uCam,uSolD,uTinte;uniform float uT,uVel,uLej;uniform vec3 uSuave;
vec3 cielo(vec3 d){vec3 q=aFondo(d);float s=smoothstep(.03,.25,length(d-uSolD));vec2 fl=vec2(1.,.12)*uVel*s*(.25+max(0.,.62-q.y)*1.6);float a=fract(uT*.021),b=fract(uT*.021+.5);vec2 u=q.xy;vec3 c=mix(dec(texture(uC,u-fl*(a-.5)).rgb),dec(texture(uC,u-fl*(b-.5)).rgb),abs(a-.5)*2.);vec2 e=vec2(atan(d.x,-d.z)*.15915494+.5,acos(clamp(d.y,-1.,1.))*.31830989);vec2 f=smoothstep(vec2(0.),vec2(.05,.07),min(u,1.-u));float k=q.z>0.?f.x*f.y:0.;return mix(dec(textureLod(uE,e,1.).rgb),c,k);}
void main(){vec4 a=uInv*vec4(v*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uCam);vec3 c=cielo(d);float m=max(c.r,max(c.g,c.b));if(m>uSuave.x){c*=(uSuave.x+(m-uSuave.x)/(1.+(m-uSuave.x)*uSuave.y))/m;c=mix(c,vec3(dot(c,vec3(.3,.5,.2))),smoothstep(1.5,9.,m)*.4);}o=vec4(c*uTinte*uSuave.z,uLej);}`;
var VS_FON = `layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;uniform mat4 uVP;out vec2 vU;out vec3 vP;void main(){vU=aU;vP=aP;gl_Position=uVP*vec4(aP,1.);gl_Position.z=min(gl_Position.z,gl_Position.w*.99999);}`;
var FS_FON = COD + `in vec2 vU;in vec3 vP;out vec4 o;uniform sampler2D uL;uniform vec3 uCam,uTinte,uFon;uniform float uT;void main(){vec4 c=texture(uL,vU);if(c.a<.5)discard;vec3 k=dec(c.rgb);float m=max(k.r,max(k.g,k.b));if(m>1.6)k*=.86+.14*sin(uT*3.+vU.x*900.+vU.y*700.);o=vec4(k*uTinte*uFon,distance(vP,uCam));}`;
var FS_AGUA = COD + RUI + PROY + `in vec2 v;out vec4 o;uniform sampler2D uC,uE,uL,uOl,uPr;uniform mat4 uInv,uVP;uniform vec3 uCam,uSolD,uSolC,uHondo,uSome,uTinte;uniform float uT,uNiv,uOla,uLej,uMar,uBri;uniform vec4 uCaja,uZona;uniform vec4 uPL[4],uPC[4];uniform vec4 uNie;
vec3 fondo(vec3 p,vec3 r){vec3 h=p+r*uMar;vec3 q=aFondo(normalize(h-vec3(0.,3.5,26.)));vec2 u=q.xy;vec3 s;vec2 e=vec2(atan(r.x,-r.z)*.15915494+.5,acos(clamp(r.y,-1.,1.))*.31830989);vec3 en=dec(textureLod(uE,e,2.).rgb);if(q.z<=0.)return en;vec3 qs=aFondo(r);vec2 f=smoothstep(vec2(0.),vec2(.06,.08),min(qs.xy,1.-qs.xy));s=mix(en,dec(textureLod(uC,qs.xy,1.5).rgb),f.x*f.y*step(0.,qs.z));vec4 l=textureLod(uL,u,1.3);float in_=step(0.,min(min(u.x,u.y),min(1.-u.x,1.-u.y)));return mix(s,dec(l.rgb),l.a*in_);}
void main(){vec4 a=uInv*vec4(v*2.-1.,1.,1.);vec3 d=normalize(a.xyz/a.w-uCam);float t=(uNiv-uCam.y)/d.y;if(t<=0.||t>9000.)discard;vec3 p=uCam+d*t;vec4 cp=uVP*vec4(p,1.);gl_FragDepth=clamp(cp.z/cp.w*.5+.5,0.,.99999);
float det=1./(1.+t*.010);vec2 q=p.xz;vec3 w1=texture(uOl,q*.031+vec2(uT*.012,uT*.007)).xyz*2.-1.,w2=texture(uOl,q.yx*.0117+vec2(-uT*.0061,uT*.0085)).xyz*2.-1.,w3=texture(uOl,q*.113+vec2(uT*.031,-uT*.022)).xyz*2.-1.;vec2 g=(w1.xy*.55+w2.yx*.75+w3.xy*.35*det)*uOla;float hh=w1.z*.5+w2.z*.5;
float pr=9.;if(uZona.z>0.){vec2 z=(q-uZona.xy)*uZona.zw;if(z.x>0.&&z.y>0.&&z.x<1.&&z.y<1.){pr=texture(uPr,z).r*8.;}}
vec3 N=normalize(vec3(-g.x,1.,-g.y));vec3 V=-d;float nv=max(dot(N,V),.001);N=normalize(mix(N,vec3(0.,1.,0.),clamp(t*.0009,0.,.55)));vec3 R=reflect(d,N);R.y=abs(R.y)+.004;float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);F=mix(F,.55,clamp(t*.0006,0.,.5));
vec3 re=fondo(p,R)*uTinte;vec3 H=normalize(V+uSolD);float nh=max(dot(N,H),0.);float gl=pow(nh,420.)*22.+pow(nh,60.)*.55;vec3 ag=mix(uHondo,uSome,clamp(.32+hh*.7,0.,1.));ag+=uSome*1.6*smoothstep(2.4,.2,pr);ag+=uSolC*.012*max(0.,dot(d,uSolD))*(.4+hh);
vec3 c=mix(ag,min(re,vec3(uBri*12.)),F)+uSolC*gl*.55*uBri;for(int i=0;i<4;i++){if(uPC[i].w<=0.)continue;vec3 D=uPL[i].xyz-p;float l=length(D);vec3 h=normalize(D/l+V);c+=uPC[i].rgb*(pow(max(dot(N,h),0.),90.)*1.6+.02)*max(0.,1.-l/(uPL[i].w*2.5));}
vec2 b=abs(q-uCaja.xy)-uCaja.zw;float ds=length(max(b,0.))+min(max(b.x,b.y),0.);float n=fb(q*1.7+vec2(uT*.35,-uT*.22)),n2=fb(q*.55-uT*.05);float es=smoothstep(.62,.30,ds*.34+n*.75-.10*sin(uT*1.1+q.x*.7))*step(-.3,ds);es=max(es,smoothstep(.35,.9,sin(ds*2.1-uT*1.5+n2*5.)*exp(-ds*.42)*1.5-n*.55)*.55);
if(pr<2.6){float f=fract(pr*1.15+uT*.085+n2*.35);es=max(es,smoothstep(.80,.97,f+n*.20)*smoothstep(2.6,1.4,pr)*.95*smoothstep(.25,.6,n));es=max(es,smoothstep(.30,.02,pr+n*.18-.1*sin(uT*.8+q.x*.1))*.8);}
es+=smoothstep(.70,.90,hh*.65+n*.62)*.35*det*uOla;c=mix(c,(uSolC*.16*max(uSolD.y+.25,0.)+dec(textureLod(uE,vec2(.5,.12),5.).rgb)*.62)*uTinte,clamp(es,0.,1.));
c=mix(c,uNie.rgb,1.-exp(-t*uNie.w));o=vec4(c,t);}`;
var VS_CER = `layout(location=0)in vec3 aP;layout(location=1)in vec2 aU;uniform mat4 uVP;uniform float uT;uniform vec4 uMece,uMov;uniform vec2 uPiv;out vec3 vP;out vec2 vU;void main(){vec3 p=aP;float k=smoothstep(uMece.x,uMece.y,p.y)*uMece.z;p.y+=k*sin(uT*2.3+p.x*1.7+p.z)*.5;p.z+=k*sin(uT*1.7+p.x*.9);p.xy-=uPiv;p.xy=vec2(p.x*uMov.w-p.y*uMov.z,p.x*uMov.z+p.y*uMov.w)+uPiv+uMov.xy;vP=p;vU=aU;gl_Position=uVP*vec4(p,1.);}`;
var FS_CER = COD + RUI + LUZ + `in vec3 vP;in vec2 vU;out vec4 o;uniform sampler2D uA,uN,uB,uR,uRf;uniform float uMoj,uRe,uCon;uniform vec4 uCh,uMov;uniform vec2 uPan;uniform float uEsp;uniform vec4 uSC[8];
void main(){if(uEsp>.5&&vP.y<.03)discard;vec3 a=texture(uA,vU).rgb,N=normalize(texture(uN,vU).xyz*2.-1.);N.xy=vec2(N.x*uMov.w-N.y*uMov.z,N.x*uMov.z+N.y*uMov.w);vec3 L=dec(texture(uB,vU).rgb)*uCon;float r=texture(uR,vU).r;vec3 V=normalize(uCam-vP);
float moj=0.;if(uMoj>0.){float up=smoothstep(.75,.95,N.y);float ch=fb(vP.xz*vec2(.42,.62)+3.7);float ch2=smoothstep(uCh.x,uCh.x+.13,ch)*up;moj=mix(.55*up+.35,1.,ch2)*uMoj;N=normalize(mix(N,vec3(0.,1.,0.),ch2*.96));if(up>.4){float t=uT*1.5;vec2 q=vP.xz*2.6;vec2 i=floor(q),f=fract(q)-.5;float h=h21(i+floor(t+h21(i)*7.));float l=length(f-(h-.5)*.5),k=fract(t+h21(i)*7.);N.xz+=normalize(f+1e-4)*sin(l*34.-k*26.)*smoothstep(.42,.0,abs(l-k*.45)*3.)*(1.-k)*.10*uCh.y;N=normalize(N);}a*=mix(1.,.55,moj);r=mix(r,mix(.32,.045,ch2),moj);}
float nv=clamp(dot(N,V),.02,1.),al=max(r*r,.004);float nl=dot(N,uSolD);float sh=nl>0.?sombra(vP,N):0.;vec3 H=normalize(uSolD+V);float nlp=max(nl,0.);
vec3 cs=vec3(1.);for(int i=0;i<8;i++){if(uSC[i].w<=0.)continue;vec3 d=vP-uSC[i].xyz;float q=dot(d.xz*vec2(1.,1.35),d.xz*vec2(1.,1.35))/(uSC[i].w*uSC[i].w);if(N.y>.4&&d.y<.35&&d.y>-6.)cs*=1.-.62*exp(-q*2.6)*exp(d.y*.75);}
vec3 c=a*(L*cs+uSolC*.3183*nlp*sh);float sp=min(ggx(max(dot(N,H),0.),max(al,.012))*vis(nlp+1e-3,nv,al)*nlp*sh,9.);float F=.04+.96*pow(1.-nv,5.);c+=uSolC*sp*.04;vec3 R=reflect(-V,N);vec3 en=entorno(R,r);float lum=clamp(dot(L,vec3(.4))*1.4,0.,1.);
if(uRe>0.&&moj>.0){vec2 u=gl_FragCoord.xy*uPan+N.xz*vec2(.05,.10);vec4 rf=textureLod(uRf,u,r*5.);en=mix(en,rf.rgb,clamp(rf.a,0.,1.));F=mix(F,.03+.97*pow(1.-nv,4.),moj);lum=1.;c+=en*F*moj*uRe;}else c+=en*F*(1.-r)*lum*.8;
for(int i=0;i<4;i++){if(uPC[i].w<=0.)continue;vec3 D=uPL[i].xyz-vP;float d=length(D);float at=max(0.,1.-d/uPL[i].w);at*=at/(1.+.35*d*d);if(at<=0.)continue;D/=d;float n1=max(dot(N,D),0.);vec3 h=normalize(D+V);c+=uPC[i].rgb*at*(a*n1+min(ggx(max(dot(N,h),0.),max(al,.02))*vis(n1+1e-3,nv,al)*n1*.06,3.));}
c=niebla(c,vP);o=vec4(c,distance(vP,uCam));}`;
var FS_CERS = `in vec3 vP;in vec2 vU;void main(){}`;
var VS_HIE = `layout(location=0)in vec4 aI;uniform mat4 uVP;uniform float uT;uniform vec4 uPis[4];out vec3 vP;out float vH;out float vR;out vec3 vN;void main(){int i=gl_VertexID;float h=float(i>>1)/3.;float s=float(i&1)*2.-1.;float r=fract(aI.w*7.31),an=aI.w*6.2831;float al=mix(.16,.42,fract(aI.w*3.7))*(.7+.6*r);vec2 w=vec2(sin(uT*1.6+aI.x*.55+aI.z*.4)+.5*sin(uT*3.1+aI.x*1.7),.4*sin(uT*1.2+aI.z))*.10;vec2 b=vec2(cos(an),sin(an))*.10+w;for(int k=0;k<4;k++){vec2 d=aI.xz-uPis[k].xy;float q=exp(-dot(d,d)*3.5)*uPis[k].z;b+=normalize(d+1e-3)*q*.30;al*=1.-.55*q;}vec3 p=aI.xyz+vec3(b.x*h*h,al*h*(1.-.25*h),b.y*h*h);p.x+=s*.022*(1.-h*.92)*(1.+r)*cos(an*.35);p.z+=s*.022*(1.-h)*sin(an*.35);vP=p;vH=h;vR=r;vN=normalize(vec3(b.x*2.,1.,b.y*2.+.35));gl_Position=uVP*vec4(p,1.);}`;
var FS_HIE = COD + RUI + LUZ + `in vec3 vP;in float vH,vR;in vec3 vN;out vec4 o;uniform vec3 uG1,uG2;void main(){vec3 a=mix(uG1,uG2,vH*(.6+.6*vR));float s=sombra(vP,vec3(0.,1.,0.));vec3 V=normalize(uCam-vP);float tr=pow(max(dot(-V,uSolD),0.),3.)*.9;vec3 c=a*(uSolC*.3183*s*(max(dot(vN,uSolD),0.)*.8+tr*vH)+shIr(vN)*.3183)*mix(.30,1.15,vH);o=vec4(niebla(c,vP),distance(vP,uCam));}`;
var VS_BAN = `uniform mat4 uVP;uniform vec4 uB;uniform float uT,uAl,uPie;out vec3 vP;out vec2 vU;out vec3 vN;void main(){int i=gl_VertexID/6,c=gl_VertexID%6;if(i>=180){float a=float(c==1||c==2||c==4?1:0)*2.-1.,h=float(c==2||c==4||c==5?1:0);vP=vec3(uB.x-.05+a*.045,mix(uPie,uB.y+.22,h),uB.z-.02);vU=vec2(a*.5+.5,9.);vN=normalize(vec3(a*.9,.1,.6));gl_Position=uVP*vec4(vP,1.);return;}int cx=i%18,cy=i/18;vec2 q=vec2(float(cx+(c==1||c==2||c==4?1:0)),float(cy+(c==2||c==4||c==5?1:0)));vec2 u=q/vec2(18.,10.);float f=u.x;float a=uT*4.2-f*5.5+u.y*.8;float z=sin(a)*.20*f+sin(a*1.7+1.)*.06*f;float dz=(-5.5*cos(a)*.20*f+sin(a)*.20)/1.;vP=uB.xyz+vec3(f*uB.w,-u.y*uB.w*.66-.10*f*f*uB.w+.05*sin(a*.8)*f,z*uB.w*.8);vU=u;vN=normalize(vec3(-dz*.5,.1,1.));gl_Position=uVP*vec4(vP,1.);}`;
var FS_BAN = COD + RUI + LUZ + `in vec3 vP;in vec2 vU;in vec3 vN;out vec4 o;uniform float uTipo;void main(){if(vU.y>5.){vec3 N=normalize(vN),V=normalize(uCam-vP);float s=sombra(vP,N);vec3 l=uSolC*.3183*max(dot(N,uSolD),0.)*s+shIr(N)*.3183;o=vec4(niebla(vec3(.55,.55,.53)*l+uSolC*pow(max(dot(N,normalize(V+uSolD)),0.),60.)*.25*s,vP),distance(vP,uCam));return;}vec2 q=(vU-vec2(.5))*vec2(1.5,1.);q.x+=.04;vec2 a=abs(q);float up=q.y<.06?.30:.36;float wv=mix(.022,.058,clamp(a.y/.3,0.,1.)),wh=mix(.022,.058,clamp(a.x/.25,0.,1.));float d=min(max(a.x-wv,abs(q.y-.02)-.31),max(abs(q.y+.045)-wh,a.x-.25));for(int s=-1;s<2;s++){float f=float(s)*.047;d=min(d,length(vec2(q.x-f,abs(q.y-.02)-.315))-.022);d=min(d,length(vec2(q.y+.045-f,a.x-.255))-.022);}vec3 c=mix(vec3(.86,.60,.05),vec3(.0,.17,.62),smoothstep(-.004,.004,d));if(uTipo>.5)c=mix(vec3(.75,.03,.05),vec3(.9),step(.5,fract(vU.y*2.5)));vec3 N=gl_FrontFacing?vN:-vN;float s=sombra(vP,N);float nl=dot(N,uSolD);vec3 l=uSolC*.3183*(max(nl,0.)+.65*max(-nl,0.))*s+shIr(N)*.3183;o=vec4(niebla(c*l,vP),distance(vP,uCam));}`;
var VS_AVE = `uniform mat4 uVP;layout(location=0)in vec4 aI;layout(location=1)in vec4 aJ;out float vS;out vec3 vP;void main(){int t=gl_VertexID/3,v=gl_VertexID%3;float f=aJ.x;float al=sin(f)*.55*aJ.y+.12;vec3 p;float s=t<2?1.:-1.;vS=t<4?.0:.25;
if(t<4){bool pun=(t&1)==1;float c1=cos(al),s1=sin(al),a2=al-.55*aJ.y*cos(f)-.15;vec3 cod=vec3(-.02,.34*s1,.34*c1),fin=cod+vec3(-.22,.42*sin(a2),.42*cos(a2));if(!pun)p=v==0?vec3(.12,0.,.03):v==1?vec3(-.12,0.,.03):cod+vec3(.05,0.,0.);else p=v==0?cod+vec3(.06,0.,0.):v==1?vec3(-.12,0.,.06)*.6+cod*.6:fin;p.z*=s;if(pun&&v==2)vS=1.;}else{float k=t==4?1.:-1.;p=v==0?vec3(.34,.02,0.):v==1?vec3(-.05,.05*k,.05*k):vec3(-.36,.01,0.);}
float c=cos(aJ.z),n=sin(aJ.z);p*=aI.w;vP=aI.xyz+vec3(c*p.x+n*p.z,p.y,-n*p.x+c*p.z);gl_Position=uVP*vec4(vP,1.);}`;
var FS_AVE = COD + RUI + LUZ + `in float vS;in vec3 vP;out vec4 o;void main(){vec3 N=normalize(cross(dFdx(vP),dFdy(vP)));if(!gl_FrontFacing)N=-N;vec3 a=mix(vec3(.72),vec3(.10),smoothstep(.75,1.,vS));vec3 c=a*.3183*(uSolC*(max(dot(N,uSolD),0.)+.35)+shIr(N));o=vec4(niebla(c,vP),distance(vP,uCam));}`;
var VS_PRE = `uniform mat4 uVP;uniform float uT,uNi;uniform vec4 uPr,uCa;uniform vec2 uCen;out vec2 v;out float vA;float h(float n){return fract(sin(n)*43758.5453);}
void main(){float i=float(gl_InstanceID);vec3 r=vec3(h(i*1.17+.3),h(i*2.31+1.7),h(i*3.73+5.1));float sp=mix(.75,1.25,h(i*5.3+2.));vec2 b=vec2(r.x*2.*uCa.x+uT*uPr.y*sp,r.y*2.*uCa.y-uT*uPr.x*sp);b=mod(b-uCen+uCa.xy,2.*uCa.xy)-uCa.xy+uCen;vec3 p=vec3(b,mix(uCa.z,uCa.w,r.z));if(uNi>.5)p.xy+=vec2(sin(uT*1.3+i),cos(uT*1.1+i*1.7))*.28;
vec2 d=normalize(vec2(uPr.y,-uPr.x)),q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;v=q;vec2 o=uNi>.5?(q.x*vec2(-d.y,d.x)+q.y*d*(1.+length(uPr.xy)*uPr.z))*uPr.w*mix(.5,1.5,h(i*7.7)):d*q.y*uPr.z*sp+vec2(-d.y,d.x)*q.x*uPr.w;p.xy+=o;vA=mix(.35,1.,h(i*9.1));gl_Position=uVP*vec4(p,1.);}`;
var FS_PRE = `in vec2 v;in float vA;out vec4 o;uniform vec4 uCo;uniform float uNi;void main(){float a=uNi>.5?smoothstep(1.,.25,length(v)):(1.-abs(v.x))*(1.-v.y*v.y);a*=uCo.a*vA;o=vec4(uCo.rgb*a,a*(uNi>.5?.9:.25));}`;
var P = null;
var olas = null;
var vacio = null;
function programas() {
  if (P) return;
  const p = (n, v, f) => prog(v, f, n);
  P = { cielo: p("cielo", VS_T, FS_CIELO), fondo: p("fondo", VS_FON, FS_FON), agua: p("agua", VS_T, FS_AGUA), cer: p("cerca", VS_CER, FS_CER), cerS: p("cercaS", VS_CER, FS_CERS), hie: p("hierba", VS_HIE, FS_HIE), ban: p("bandera", VS_BAN, FS_BAN), ave: p("ave", VS_AVE, FS_AVE), pre: p("precip", VS_PRE, FS_PRE) };
  vacio = gl.createVertexArray();
}
function hazOlas(n = 256) {
  const re = new Float64Array(n * n), im = new Float64Array(n * n), G2 = () => {
    let u = 0;
    while (!u) u = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * Math.random());
  };
  const hacer = (f) => {
    re.fill(0);
    im.fill(0);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const kx = x < n / 2 ? x : x - n, ky = y < n / 2 ? y : y - n, k = Math.hypot(kx, ky);
      if (k < 1.5 || k > n * 0.42) continue;
      const i = y * n + x, w = (kx * 0.86 + ky * 0.5) / k, A2 = Math.exp(-18 / (k * k)) / (k * k) * (w * w * 0.85 + 0.15) * Math.exp(-k * k * 4e-4);
      const s = Math.sqrt(A2), a = semG[i * 2] * s, b = semG[i * 2 + 1] * s;
      const q2 = f === 0 ? [a, b] : f === 1 ? [-b * kx, a * kx] : [-b * ky, a * ky];
      re[i] = q2[0];
      im[i] = q2[1];
    }
    fft2(re, im, n);
    return Float64Array.from(re);
  };
  const semG = new Float64Array(n * n * 2);
  for (let i = 0; i < semG.length; i++) semG[i] = G2();
  const h = hacer(0), dx = hacer(1), dy = hacer(2), d = new Uint8Array(n * n * 4);
  const nor = (a) => {
    let s = 0;
    for (const v of a) s += v * v;
    return Math.sqrt(s / a.length);
  };
  const sh = nor(h), sd = nor(dx);
  for (let i = 0; i < n * n; i++) {
    d[i * 4] = lim(127.5 + dx[i] / sd * 38, 0, 255);
    d[i * 4 + 1] = lim(127.5 + dy[i] / sd * 38, 0, 255);
    d[i * 4 + 2] = lim(127.5 + h[i] / sh * 45, 0, 255);
    d[i * 4 + 3] = 255;
  }
  const t = textura(n, n, { datos: d, mip: true, rep: true });
  if (cap.aniso) gl.texParameterf(gl.TEXTURE_2D, cap.aniso.TEXTURE_MAX_ANISOTROPY_EXT, cap.maxA);
  return t;
}
function fft(re, im, n, o, s) {
  for (let i = 1, j = 0; i < n; i++) {
    let b = n >> 1;
    for (; j & b; b >>= 1) j ^= b;
    j ^= b;
    if (i < j) {
      const a = o + i * s, c = o + j * s;
      [re[a], re[c]] = [re[c], re[a]];
      [im[a], im[c]] = [im[c], im[a]];
    }
  }
  for (let l = 2; l <= n; l <<= 1) {
    const a = 2 * PI / l, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += l) {
      let cr = 1, ci = 0;
      for (let k = 0; k < l / 2; k++) {
        const p = o + (i + k) * s, q2 = p + l / 2 * s, tr = re[q2] * cr - im[q2] * ci, ti = re[q2] * ci + im[q2] * cr;
        re[q2] = re[p] - tr;
        im[q2] = im[p] - ti;
        re[p] += tr;
        im[p] += ti;
        const t = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = t;
      }
    }
  }
}
function fft2(re, im, n) {
  for (let y = 0; y < n; y++) fft(re, im, n, y * n, 1);
  for (let x = 0; x < n; x++) fft(re, im, n, x, n);
}
var PLS = [{ x0: -9.4, x1: 9.4, y: 0, alto: 6.5 }, { x0: -6.65, x1: -2.75, y: 2.9, pasa: 1 }, { x0: 2.75, x1: 6.65, y: 2.9, pasa: 1 }, { x0: -2, x1: 2, y: 5.58, pasa: 1 }];
var DEF = {
  gijon: {
    nombre: "Gijón",
    sitio: "Playa de San Lorenzo",
    lema: "Atardecer con pleamar",
    plats: PLS,
    zona: { x0: -21, x1: 21, y0: -8.6, y1: 16 },
    agua: { y: -5.2, hondo: [0.012, 0.045, 0.055], some: [0.03, 0.115, 0.115], ola: 0.2, mar: 170, caja: [0, -1.9, 9.6, 4.2], zona: [-260, -420, 1 / 520, 1 / 440] },
    sol: { d: [-0.2072, 0.0802, -0.975], c: [12.5, 5.95, 1.71] },
    foco: { d: n3([-0.45, 0.5, 0.74]), c: [7.4, 5.9, 4.6] },
    rim: { d: n3([-0.35, 0.45, -0.85]), c: [6, 3.4, 1.5] },
    nie: [0.62, 0.42, 0.26, 25e-5],
    nieY: [-20, 0],
    rayos: 0.16,
    rayC: [1, 0.66, 0.36],
    suave: [1.2, 0.34, 1],
    grado: { exp: 0.56, brillo: 0.085, um: 2.4, sat: 1.12, con: 1.06, vin: 0.3, som: [0.012, 4e-3, 0.02], lift: [0, 0, 0.012], gai: [1.03, 1, 0.965], pdc: [34, 120, 0.55, 0], pdcR: 2.4 },
    mece: [2.55, 2.75, 0.02],
    bandera: [[9.05, 6.9, -5.3, 1.9, 0]],
    aves: 7,
    musica: "gijon"
  }
};
var Escena = class {
  constructor(id) {
    this.id = id;
    const d = this.d = DEF[id];
    Object.assign(this, d);
    for (const k of ["tic", "dibuja", "sombra", "luces", "suceso", "alKO", "precip", "espejo", "reflejar"]) delete this[k];
    this.plats = d.plats.map((p2) => ({ ...p2 }));
    const p = this.plats[0];
    this.bordes = d.bordes ? d.bordes.map((b) => ({ ...b })) : [{ x: p.x0, y: p.y, s: -1 }, { x: p.x1, y: p.y, s: 1 }];
    this.t = 0;
    this.som = null;
    this.tinte = [1, 1, 1];
    this.osc = 0;
    this.somC = d.somC || [0, 1.5, 0];
    this.somR = d.somR || 14;
    this.evs = [];
  }
  tic(M) {
    this.t++;
    for (const b of this.bordes) if (b.de && b.de.borde !== b) b.de = null;
    this.d.tic?.(this, M);
    for (const m2 of this.d.moviles || []) {
      const l = m2.plats || (m2.plat !== void 0 ? [m2.plat] : []);
      if (!l.length) continue;
      const v = (m2.c || m2.f)(this.t, this);
      for (const i of l) {
        const p = this.plats[i], b = this.d.plats[i], y = p.y, x = p.x0;
        p.y = b.y + v[1];
        p.x0 = b.x0 + v[0];
        p.x1 = b.x1 + v[0];
        p.vy = p.y - y;
        p.vx = p.x0 - x;
      }
    }
  }
  async carga(paso = () => {
  }) {
    programas();
    if (!olas && this.d.agua) olas = hazOlas();
    const n = "e_" + this.id, d = this.d;
    let k = 0;
    const T3 = 9, q2 = (p) => p.then((r2) => {
      paso(++k / T3);
      return r2;
    });
    const [c, e, l, z, a, nn, b, r, g2] = await Promise.all([q2(bajaImg(n + "_c.webp")), q2(bajaImg(n + "_e.webp")), d.sinFondo ? null : q2(bajaImg(n + "_l.webp")), d.sinFondo ? null : q2(bajaBin(n + "_z.bin")), q2(bajaImg(n + "_a.webp")), q2(bajaImg(n + "_n.webp")), q2(bajaImg(n + "_b.webp")), q2(bajaImg(n + "_r.webp")), q2(bajaBin(n + ".bin"))]);
    this.tC = deImagen(c, { sinmip: false });
    this.pano = deImagen(e);
    if (l) this.tL = deImagen(l, { an: 2 });
    this.tA = deImagen(a, { srgb: true });
    this.tN = deImagen(nn);
    this.tB = deImagen(b);
    this.tR = deImagen(r);
    if (z) this.relieve(z);
    this.malla(g2);
    if (d.hierba) this.siembra(d.hierba);
    if (d.aves) {
      this.bAve = gl.createBuffer();
      this.vAve = gl.createVertexArray();
      gl.bindVertexArray(this.vAve);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bAve);
      for (let i = 0; i < 2; i++) {
        gl.enableVertexAttribArray(i);
        gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
        gl.vertexAttribDivisor(i, 1);
      }
      gl.bindVertexArray(null);
      this.av = Array.from({ length: d.aves }, (_, i) => ({ a: rnd(6.28), r: rnd(6, 17), y: rnd(5.5, 11), z: rnd(-26, -9), v: rnd(0.1, 0.19) * (i % 2 ? 1 : -1), f: rnd(6), s: rnd(0.8, 1.15), pl: rnd(9) }));
      this.dAve = new Float32Array(8 * 24);
    }
    this.mod = {};
    for (const m2 of d.modelos || []) this.mod[m2] = await cargaModelo(m2);
    if (!this.pr0) this.pr0 = textura(1, 1, { datos: new Uint8Array([255, 255, 255, 255]) });
    if (d.agua && d.agua.zona) {
      const im = await bajaImg(n + "_p.webp");
      this.tP = deImagen(im, { sinmip: true });
    }
    return this;
  }
  relieve(bin) {
    const nx = 200, ny = 100, Z = new Float32Array(bin, 0, (nx + 1) * (ny + 1)), us = new Uint8Array(bin, Z.byteLength), v = new Float32Array((nx + 1) * (ny + 1) * 5), c = Math.cos(REF.cab), s = Math.sin(REF.cab);
    let o = 0;
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const X2 = i / nx * 2 - 1, Y = 1 - j / ny * 2, z0 = Z[j * (nx + 1) + i], ap = this.d.aplana, z = ap ? 1 / mez(1 / z0, 1 / ap[1], ap[0]) : z0, a = X2 * REF.tx, b = Y * REF.ty;
      v[o++] = REF.p[0] + z * a;
      v[o++] = REF.p[1] + z * (s + b * c);
      v[o++] = REF.p[2] + z * (-c + b * s);
      v[o++] = i / nx;
      v[o++] = j / ny;
    }
    const ix = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (us[j * nx + i]) {
      const a = j * (nx + 1) + i;
      ix.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2);
    }
    this.vF = gl.createVertexArray();
    gl.bindVertexArray(this.vF);
    buf(v);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    buf(new Uint32Array(ix), gl.ELEMENT_ARRAY_BUFFER);
    gl.bindVertexArray(null);
    this.nF = ix.length;
  }
  malla(bin) {
    const [nv, ni] = new Uint32Array(bin, 0, 2);
    this.vC = gl.createVertexArray();
    gl.bindVertexArray(this.vC);
    buf(new Uint8Array(bin, 8, nv * 16));
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.UNSIGNED_SHORT, true, 16, 12);
    buf(new Uint32Array(bin, 8 + nv * 16, ni), gl.ELEMENT_ARRAY_BUFFER);
    gl.bindVertexArray(null);
    this.nC = ni;
    const fin = 8 + nv * 16 + ni * 4;
    this.gr = bin.byteLength > fin ? [...new Uint32Array(bin.slice(fin + 4))] : [ni];
  }
  piezas(p) {
    let o = 0;
    const T3 = this.t + (this.al || 0);
    this.gr.forEach((n, i) => {
      const m2 = i && this.d.moviles ? this.d.moviles[i - 1] : null, v = m2 ? m2.f(T3, this) : [0, 0, 0], g2 = m2?.piv || [0, 0];
      p.f("uMov", v[0], v[1], Math.sin(v[2] || 0), Math.cos(v[2] || 0)).f("uPiv", g2[0], g2[1]);
      if (n) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, o * 4);
      o += n;
    });
  }
  siembra(h) {
    const n = h.n, d = new Float32Array(n * 4);
    let k = 0;
    while (k < n) {
      const p = h.zonas[Math.random() * h.zonas.length | 0], x = rnd(p[0], p[1]), z = rnd(p[2], p[3]);
      d.set([x, p[4] + (h.alt ? h.alt(x, z) : 0), z, Math.random()], k * 4);
      k++;
    }
    this.vH = gl.createVertexArray();
    gl.bindVertexArray(this.vH);
    buf(d);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    gl.vertexAttribDivisor(0, 1);
    gl.bindVertexArray(null);
    this.nH = n;
  }
  get sh() {
    return this._sh;
  }
  set sh(v) {
    this._sh = v;
  }
  ref(p) {
    return p.f("uRef", REF.tx, REF.ty, 0, 0).f("uCab", Math.cos(REF.cab), Math.sin(REF.cab)).fv("uTinte", 3, this.tinte);
  }
  dibujaSombra(M, SM) {
    P.cerS.usa().m("uVP", SM).f("uT", M.t).fv("uMece", 4, [...this.d.mece || [99, 100, 0], 0]);
    gl.bindVertexArray(this.vC);
    this.piezas(P.cerS);
    this.d.sombra?.(this, M, SM);
  }
  cercano(M, VP, sombras, esp = 0) {
    const p = M.luz(P.cer.usa(), this), d = this.d;
    p.m("uVP", VP).f("uT", M.t).fv("uMece", 4, [...d.mece || [99, 100, 0], 0]).t("uA", this.tA).t("uN", this.tN).t("uB", this.tB).t("uR", this.tR).t("uRf", this.reflejo ? this.reflejo.tex : M.gris).f("uMoj", d.mojado || 0).f("uRe", this.reflejo ? 1 : 0).f("uCh", d.charco ?? 0.5, d.lluvia ? 1 : 0, 0, 0).f("uPan", 1 / M.w, 1 / M.h).f("uEsp", esp).f("uCon", d.amb ?? 1).fv("uSC", 4, sombras);
    gl.bindVertexArray(this.vC);
    this.piezas(p);
  }
  dibuja(M, lista) {
    const d = this.d, sc = this.sc || (this.sc = new Float32Array(32));
    sc.fill(0);
    let i = 0;
    for (const l of lista) if (i < 8 && !l.cosa) {
      let y = -99;
      for (const p of this.plats) if (l.x > p.x0 - 0.3 && l.x < p.x1 + 0.3 && p.y <= l.y + 0.1) y = Math.max(y, p.y);
      if (y > -90) sc.set([l.x, y + 0.02, 0, 0.85 * (l.ex || 1) * lim(1 - (l.y - y) * 0.16, 0.25, 1) * (l.fig.m.n === "osu" ? 1.5 : 1)], i++ * 4);
    }
    this.cercano(M, M.VP, sc);
    if (this.nH) {
      const p = M.luz(P.hie.usa(), this), pi = new Float32Array(16);
      let k = 0;
      for (const l of lista) if (k < 4 && !l.cosa && l.y < 1) pi.set([l.x, 0, lim(1 - l.y * 1.2, 0, 1), 0], k++ * 4);
      p.m("uVP", M.VP).f("uT", M.t).fv("uPis", 4, pi).fv("uG1", 3, d.hierba.c1).fv("uG2", 3, d.hierba.c2);
      gl.bindVertexArray(this.vH);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 7, M.cal > 1 ? this.nH : this.nH * 0.45 | 0);
    }
    if (d.bandera) {
      const p = M.luz(P.ban.usa(), this).m("uVP", M.VP).f("uT", M.t);
      gl.bindVertexArray(vacio);
      for (const b of d.bandera) {
        p.f("uB", b[0], b[1], b[2], b[3]).f("uTipo", b[4]).f("uPie", b[5] ?? 0);
        gl.drawArrays(gl.TRIANGLES, 0, 1086);
      }
    }
    if (this.av) {
      const D = this.dAve, t = M.t;
      let n = 0;
      for (const a of this.av) {
        a.a += a.v * 0.016;
        a.y += Math.sin(t * 0.31 + a.f) * 4e-3;
        const pl = esc(-0.2, 0.5, Math.sin(t * 0.37 + a.pl)), x = Math.cos(a.a) * a.r, z = a.z + Math.sin(a.a) * a.r * 0.45, r = -Math.atan2(Math.cos(a.a) * 0.45, -Math.sin(a.a)) + (a.v < 0 ? PI : 0);
        D.set([x, a.y, z, a.s, t * 9 + a.f, 1 - pl * 0.93, r, 0], n++ * 8);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, this.bAve);
      gl.bufferData(gl.ARRAY_BUFFER, D.subarray(0, n * 8), gl.DYNAMIC_DRAW);
      M.luz(P.ave.usa(), this).m("uVP", M.VP);
      gl.bindVertexArray(this.vAve);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 18, n);
    }
    d.dibuja?.(this, M);
    if (this.vF) {
      this.ref(P.fondo.usa()).m("uVP", M.VP).t("uL", this.tL).fv("uCam", 3, M.cam).f("uT", M.t).f("uFon", ...d.fondoK || [1, 1, 1]);
      gl.bindVertexArray(this.vF);
      gl.drawElements(gl.TRIANGLES, this.nF, gl.UNSIGNED_INT, 0);
    }
    if (d.agua) {
      const a = d.agua, p = this.ref(P.agua.usa());
      p.t("uC", this.tC).t("uE", this.pano).t("uL", this.tL || M.gris).t("uOl", olas).t("uPr", this.tP || this.pr0).m("uInv", M.iVP).m("uVP", M.VP).fv("uCam", 3, M.cam).fv("uSolD", 3, this.sol.d).fv("uSolC", 3, this.sol.c).fv("uHondo", 3, a.hondo).fv("uSome", 3, a.some).f("uT", M.t).f("uNiv", a.y + (this.marea || 0)).f("uOla", a.ola).f("uMar", a.mar || 200).f("uBri", a.brillo ?? 1).fv("uCaja", 4, a.caja).fv("uZona", 4, a.zona || [0, 0, 0, 0]).fv("uPL", 4, M.pl).fv("uPC", 4, M.pc).fv("uNie", 4, a.nie || [0, 0, 0, 0]);
      gl.bindVertexArray(vacio);
      tri();
    }
    this.cielo(M);
    this.precip(M);
  }
  cielo(M) {
    const d = this.d;
    gl.depthFunc(gl.LEQUAL);
    const p = this.ref(P.cielo.usa());
    p.t("uC", this.tC).t("uE", this.pano).m("uInv", M.iVP).fv("uCam", 3, M.cam).fv("uSolD", 3, this.sol.d).f("uT", M.t).f("uVel", d.nubes ?? 0.035).f("uLej", 2500).f("uSuave", ...d.suave || [1.2, 0.3, 1]);
    this.cieloFondo();
  }
  precip(M) {
    const r = this.d.precip;
    if (!r) return;
    const v = this.vientoV || 0, p = P.pre.usa();
    M.mezcla(true);
    gl.enable(gl.DEPTH_TEST);
    p.m("uVP", M.VP).f("uT", M.t).f("uNi", r.nieve ? 1 : 0).f("uPr", r.vel * (1 + Math.abs(v) * 0.6), (r.viento || 0) + v * (r.empuje || 14), r.largo, r.grosor).f("uCa", ...r.caja).f("uCen", M.cam[0], M.cam[1]).f("uCo", ...r.color);
    gl.bindVertexArray(vacio);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, M.cal > 1 ? r.n : r.n * 0.5 | 0);
    M.mezcla(false);
  }
  // reflejo plano del suelo mojado: se dibuja todo del revés en un lienzo a mitad de tamaño
  reflejar(M, lista) {
    if (!this.d.espejo || M.cal < 1) {
      this.reflejo = null;
      return;
    }
    const w = Math.max(2, M.w >> 1), h = Math.max(2, M.h >> 1);
    if (!this.rfL || this.rfL.w !== w || this.rfL.h !== h) {
      this.rfL?.borra();
      this.rfL = lienzo(w, h, { prof: true });
      gl.bindTexture(gl.TEXTURE_2D, this.rfL.tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    }
    const VP = M.VP, iVP = M.iVP, cam = M.cam, S2 = m4();
    S2[0] = S2[10] = S2[15] = 1;
    S2[5] = -1;
    M.VP = m4Mul(this.vpE || (this.vpE = m4()), VP, S2);
    M.iVP = m4Mul(this.ivE || (this.ivE = m4()), S2, iVP);
    M.cam = [cam[0], -cam[1], cam[2]];
    M.espejo = -1;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.rfL.f);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.depthMask(true);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.BLEND);
    this.reflejo = null;
    this.cercano(M, M.VP, this.sc || new Float32Array(32), 1);
    M.figuras(this, lista);
    if (this.vF) {
      this.ref(P.fondo.usa()).m("uVP", M.VP).t("uL", this.tL).fv("uCam", 3, M.cam).f("uT", M.t).f("uFon", ...this.d.fondoK || [1, 1, 1]);
      gl.bindVertexArray(this.vF);
      gl.drawElements(gl.TRIANGLES, this.nF, gl.UNSIGNED_INT, 0);
    }
    this.cielo(M);
    M.VP = VP;
    M.iVP = iVP;
    M.cam = cam;
    M.espejo = 1;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.rfL.tex);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.reflejo = this.rfL;
  }
  cieloFondo() {
    gl.depthMask(false);
    gl.depthRange(1, 1);
    tri();
    gl.depthRange(0, 1);
    gl.depthMask(true);
  }
};

// ../folixa/web/js/efectos.js
var MAXP = 2200;
var F_ = 26;
var COL = { corte: [2.2, 3, 5.2], golpe: [5, 3.2, 1.2], luz: [6, 4.4, 1.4], agua: [0.9, 3.8, 4.8], fuego: [7, 2.6, 0.5], garra: [5, 1.5, 0.5], rayo: [2.4, 4.2, 9], humo: [2.6, 1.6, 2.6], loza: [4.2, 4.6, 5.4], gas: [2, 3.8, 0.7], onda: [4.6, 3, 1.5], hielo: [2.6, 4.6, 6.4], sidra: [5, 4, 0.9] };
var Efectos = class {
  constructor(M) {
    this.M = M;
    this.d = new Float32Array(MAXP * F_);
    this.n = 0;
    this.b = gl.createBuffer();
    this.v = gl.createVertexArray();
    this.o = new Float32Array(MAXP * 12);
    gl.bindVertexArray(this.v);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.b);
    gl.bufferData(gl.ARRAY_BUFFER, this.o.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 3; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 48, i * 16);
      gl.vertexAttribDivisor(i, 1);
    }
    this.eb = gl.createBuffer();
    this.ev = gl.createVertexArray();
    this.ed = new Float32Array(10 * 9e3);
    gl.bindVertexArray(this.ev);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.eb);
    gl.bufferData(gl.ARRAY_BUFFER, this.ed.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 40, 12);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 40, 24);
    gl.bindVertexArray(null);
    this.est = /* @__PURE__ */ new Map();
    this.rayos = [];
    this.dest = [];
    this.ondas = [];
    this.reloj = [];
    this.sac = 0;
    this.golpeZ = 0;
  }
  limpia() {
    this.n = 0;
    this.est.clear();
    this.rayos.length = this.dest.length = this.ondas.length = this.reloj.length = 0;
    this.sac = 0;
    this.oscuro = 0;
  }
  // p: posición, velocidad, vida (s), tamaños, dibujo del atlas, aditiva, color, opciones
  p(x, y, z, vx, vy, vz, vida, s0, s1, tile, add, c, a = 1, o) {
    if (this.n >= MAXP) {
      this.d.copyWithin(0, F_ * 200, this.n * F_);
      this.n -= 200;
    }
    const d = this.d, k = this.n++ * F_;
    d[k] = x;
    d[k + 1] = y;
    d[k + 2] = z;
    d[k + 3] = vx;
    d[k + 4] = vy;
    d[k + 5] = vz;
    d[k + 6] = 0;
    d[k + 7] = vida;
    d[k + 8] = s0;
    d[k + 9] = s1;
    d[k + 10] = tile;
    d[k + 11] = add;
    d[k + 12] = c[0];
    d[k + 13] = c[1];
    d[k + 14] = c[2];
    d[k + 15] = a;
    d[k + 16] = o?.fr ?? 0;
    d[k + 17] = o?.g ?? 0;
    d[k + 18] = o?.rot ?? 0;
    d[k + 19] = o?.vr ?? 0;
    d[k + 20] = o?.asp ?? 1;
    d[k + 21] = o?.vel ? 1 : 0;
    d[k + 22] = o?.in ?? 0;
    d[k + 23] = o?.est ?? 0;
    d[k + 24] = o?.su ?? -99;
    d[k + 25] = o?.osc ?? 0;
  }
  luz(x, y, c, i, r, vida, z = 1) {
    this.dest.push({ x, y, z, c, i, r, t: 0, v: vida });
  }
  onda(x, y, f, r, vida) {
    this.ondas.push({ x, y, f0: f, R: r, t: 0, v: vida, r: 0, f });
  }
  sacude(s) {
    this.sac = Math.min(1.25, this.sac + s);
  }
  luego(s, f) {
    this.reloj.push([s, f]);
  }
  // ---- recetas
  chispas(x, y, n, c, v = 9, dir2 = null, ab = PI, s = 0.09, vida = 0.4) {
    for (let i = 0; i < n; i++) {
      const a = dir2 === null ? rnd(2 * PI) : dir2 + rnd(-ab, ab), q2 = v * rnd(0.35, 1.15);
      this.p(x, y, rnd(-0.2, 0.5), Math.cos(a) * q2, Math.sin(a) * q2, rnd(-2, 3), vida * rnd(0.5, 1.3), s * rnd(0.5, 1.2), 0, 6, 1, c, 1, { fr: 3.2, g: -9, asp: 3.2, vel: 1, est: 0.06 });
    }
  }
  polvo(x, y, n, c = [0.62, 0.55, 0.46], v = 2, s = 0.5, vida = 0.7, a = 0.42, dir2 = null) {
    for (let i = 0; i < n; i++) {
      const d = dir2 === null ? i & 1 ? 1 : -1 : dir2;
      this.p(x + rnd(-0.2, 0.2), y + rnd(0.05, 0.2), rnd(-0.4, 0.6), d * v * rnd(0.3, 1.2), rnd(0.2, 1.2), rnd(-0.5, 0.5), vida * rnd(0.6, 1.3), s * 0.45, s * rnd(1, 1.7), rnd(4) | 0, 0, c, a, { fr: 3, rot: rnd(6.28), vr: rnd(-1.2, 1.2), in: 0.08, su: y });
    }
  }
  estrella(x, y, s, c, vida = 0.16, t = 8, z = 0.9) {
    this.p(x, y, z, 0, 0, 0, vida, s * 0.55, s * 1.25, t, 1, c, 1, { rot: rnd(6.28) });
    this.p(x, y, z - 0.05, 0, 0, 0, vida * 1.3, s * 1.1, s * 1.8, 4, 1, c.map((v) => v * 0.16), 1);
  }
  anillo(x, y, s, c, vida = 0.3, asp = 1, rot = 0, z = 0.8) {
    this.p(x, y, z, 0, 0, 0, vida, s * 0.25, s, 7, 1, c, 1, { asp, rot });
  }
  agua(x, y, n, v = 6, dir2 = PI / 2, ab = 1.1, s = 0.11) {
    for (let i = 0; i < n; i++) {
      const a = dir2 + rnd(-ab, ab), q2 = v * rnd(0.3, 1.1);
      this.p(x + rnd(-0.2, 0.2), y + rnd(-0.1, 0.2), rnd(-0.4, 0.8), Math.cos(a) * q2, Math.sin(a) * q2, rnd(-1.5, 1.5), rnd(0.35, 0.9), s * rnd(0.5, 1.4), s * 0.3, 10, 0.55, [1.1, 2.4, 2.8], 0.85, { g: -13, fr: 0.6 });
    }
    for (let i = 0; i < n / 4; i++) this.p(x, y, 0.3, rnd(-1.4, 1.4), rnd(0.3, 1.8), 0, rnd(0.4, 0.8), 0.3, rnd(0.8, 1.4), rnd(4) | 0, 0, [1.5, 1.9, 2], 0.22, { fr: 2, rot: rnd(6.28), in: 0.05 });
  }
  fuego(x, y, r) {
    const f = [9, 4.2, 0.9];
    this.estrella(x, y, r * 1.5, [12, 7, 2.4], 0.2, 8, -0.8);
    this.anillo(x, y, r * 1.55, [5, 2.4, 0.7], 0.34);
    this.luz(x, y, [1, 0.52, 0.18], 26, r * 4.2, 0.55);
    this.onda(x, y, 0.02 * Math.min(2.4, r), r * 2.3, 0.42);
    for (let i = 0; i < 12 + r * 5; i++) {
      const a = rnd(6.28), q2 = r * rnd(0.4, 2.5);
      this.p(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2, rnd(-0.7, 0.9), Math.cos(a) * q2, Math.sin(a) * q2 + 0.8, rnd(-1, 1.4), rnd(0.28, 0.62), r * 0.28, r * rnd(0.55, 0.9), rnd(4) | 0, 1, [f[0] * rnd(0.5, 1.1), f[1] * rnd(0.35, 1), f[2] * rnd(0.2, 1)], 0.85, { fr: 3.4, rot: rnd(6.28), vr: rnd(-2, 2) });
    }
    for (let i = 0; i < 7 + r * 3; i++) {
      const a = rnd(6.28), q2 = r * rnd(0.3, 1.3);
      this.p(x + Math.cos(a) * r * 0.3, y + Math.sin(a) * r * 0.3, rnd(-0.9, 0.4), Math.cos(a) * q2, Math.sin(a) * q2 + 1.3, rnd(-0.5, 0.5), rnd(0.8, 1.7), r * 0.4, r * rnd(0.8, 1.35), rnd(4) | 0, 0, [0.16, 0.13, 0.12], 0.62, { fr: 2.2, rot: rnd(6.28), vr: rnd(-0.8, 0.8), in: 0.16, g: 0.5 });
    }
    this.chispas(x, y, 14 + r * 7 | 0, [9, 4, 1], 7 + r * 4, null, PI, 0.1, 0.7);
  }
  rayo(x, y, y1, g2 = 1, x1 = x) {
    const pts = [], n = Math.max(5, (y1 - y) * 1.6 | 0);
    for (let i = 0; i <= n; i++) {
      const t = i / n, s = Math.sin(t * PI) * 0.55 + 0.06;
      pts.push([mez(x, x1, t) + rnd(-s, s) * 0.9, mez(y, y1, t), rnd(-0.2, 0.3)]);
    }
    this.rayos.push({ p: pts, t: 0, v: 0.3 * (0.7 + g2 * 0.4), w: 0.13 * g2 + 0.03, c: [2.6, 4.6, 10] });
    if (g2 > 0.4) for (let k = 0; k < 3; k++) {
      const i = 1 + rnd(n - 2) | 0, a = pts[i], d = rnd(-1, 1) > 0 ? 1 : -1, q2 = [a];
      for (let j = 1; j < 5; j++) q2.push([a[0] + d * j * rnd(0.2, 0.5), a[1] - j * rnd(0.15, 0.5), a[2]]);
      this.rayos.push({ p: q2, t: 0, v: 0.2, w: 0.05 * g2, c: [1.8, 3.4, 8] });
    }
    this.estrella(x, y + 0.2, 1.5 * g2 + 0.5, [4, 7, 14], 0.22, 8, -0.8);
    this.luz(x, y + 1.4, [0.45, 0.68, 1], 34 * g2, 11, 0.34);
    this.chispas(x, y + 0.15, 12 * g2 + 4 | 0, [3, 6, 12], 9, PI / 2, 1.3, 0.08);
    this.onda(x, y + 0.4, 0.014 * g2, 3.2, 0.3);
    this.M.destello = Math.max(this.M.destello || 0, 0.22 * g2);
  }
  gas(x, y, n, s = 0.8, a = 0.34) {
    for (let i = 0; i < n; i++) {
      const b = rnd(6.28), q2 = rnd(0.2, 1.6);
      this.p(x + Math.cos(b) * 0.3, y + Math.sin(b) * 0.2, rnd(-0.6, 0.6), Math.cos(b) * q2, Math.sin(b) * q2 + 0.3, 0, rnd(0.8, 1.6), s * 0.5, s * rnd(1, 1.6), rnd(4) | 0, 0, elige([[0.95, 1.15, 0.32], [0.62, 0.92, 0.22], [1.2, 1.2, 0.5]]), a, { fr: 1.8, rot: rnd(6.28), vr: rnd(-1, 1), in: 0.15 });
    }
  }
  // el resplandor va detrás de los luchadores: así se recortan contra él en vez de desaparecer
  golpe(e, S2) {
    const c = COL[e.fx] || COL.golpe, k = lim(e.kb / 110, 0.12, 1.5), a = (e.ang === 361 ? 40 : e.ang) * G2R, ax = Math.cos(a) * e.dir, dir2 = Math.atan2(Math.sin(a), ax), { x, y } = e;
    if (e.d < 1.2) {
      this.chispas(x, y, 3, c, 4, null, PI, 0.06, 0.25);
      return;
    }
    this.estrella(x, y, 0.6 + k * 1, c.map((v) => v * 0.95), 0.13 + k * 0.07, 8, -0.75);
    this.p(x, y, 1, 0, 0, 0, 0.075, 0.2 + k * 0.2, 0.42 + k * 0.34, 5, 1, [5, 5, 5], 1, { rot: rnd(-0.4, 0.4) });
    if (k > 0.3) this.anillo(x, y, 0.7 + k * 1.4, c.map((v) => v * 0.6), 0.24 + k * 0.1, mez(1, 0.42, 0.6), dir2, -0.6);
    this.chispas(x, y, 5 + k * 20 | 0, c.map((v) => v * 1.4), 5 + k * 11, dir2, 1, 0.07 + k * 0.05, 0.28 + k * 0.2);
    this.chispas(x, y, 3 + k * 7 | 0, [6, 6, 6], 4 + k * 5, dir2 + PI, 0.8, 0.06, 0.25);
    this.luz(x, y, c.map((v) => v / 7), 5 + k * 9, 3.5 + k * 4, 0.2 + k * 0.14);
    if (k > 0.45) this.onda(x, y, 0.01 + k * 0.013, 1.6 + k * 2.2, 0.3);
    this.sacude(0.05 + k * k * 0.42);
    if (e.fx === "agua") this.agua(x, y, 6 + k * 14 | 0, 4 + k * 5, dir2, 0.9);
    if (e.fx === "fuego") {
      for (let i = 0; i < 5 + k * 6; i++) this.p(x, y, 0.4, rnd(-2, 2) + ax * 3, rnd(-1, 3), 0, rnd(0.25, 0.5), 0.25, 0.5 + k * 0.35, rnd(4) | 0, 1, [7, 2.6, 0.5], 0.8, { fr: 3, rot: rnd(6.28), vr: rnd(-3, 3) });
    }
    if (e.fx === "garra") for (let i = -1; i < 2; i++) this.p(x - i * 0.16, y + i * 0.12, 1, 0, 0, 0, 0.2, 0.55 + k * 0.4, 0.7 + k * 0.7, 6, 1, [8, 2.2, 0.7], 1, { rot: dir2 - 0.9 * e.dir, asp: 3.4 });
    if (e.fx === "rayo") this.rayos.push({ p: Array.from({ length: 7 }, (_, i) => [x + rnd(-0.6, 0.6), y + (i - 3) * 0.3, 0.5]), t: 0, v: 0.16, w: 0.05, c: [2.6, 4.6, 10] });
    if (e.fx === "loza") this.trozos(x, y, 7);
    if (e.fx === "gas") this.gas(x, y, 5, 0.6);
    if (e.fx === "hielo") for (let i = 0; i < 7; i++) this.p(x, y, 0.3, rnd(-3, 3), rnd(0, 5), 0, rnd(0.4, 0.8), rnd(0.06, 0.13), 0.03, 14, 0.5, [2.2, 3.4, 4.2], 1, { g: -14, rot: rnd(6), vr: rnd(-9, 9) });
    if (e.mortal) {
      this.sacude(0.8);
      for (let i = 0; i < 4; i++) {
        const b = rnd(6.28), q2 = [];
        for (let j = 0; j < 7; j++) q2.push([x + Math.cos(b) * j * 0.75 + rnd(-0.3, 0.3), y + Math.sin(b) * j * 0.75 + rnd(-0.3, 0.3), 0.8]);
        this.rayos.push({ p: q2, t: 0, v: 0.4, w: 0.12, c: [9, 1.2, 0.8] });
      }
    }
  }
  trozos(x, y, n, c = [1.5, 1.6, 1.8]) {
    for (let i = 0; i < n; i++) this.p(x, y, rnd(-0.2, 0.4), rnd(-4, 4), rnd(1, 6), rnd(-1, 1), rnd(0.4, 0.9), rnd(0.05, 0.12), 0.03, 14, 0, c, 1, { g: -17, rot: rnd(6), vr: rnd(-14, 14) });
  }
  explosionKO(e, c) {
    const { x, y } = e, d = e.lado === "i" ? 0 : e.lado === "d" ? PI : e.lado === "a" ? -PI / 2 : PI / 2, cx = Math.cos(d), cy = Math.sin(d), C2 = c.map((v) => v * 6);
    for (let i = 0; i < 80; i++) {
      const a = d + rnd(-0.1, 0.1) * rnd(0, 2.2), q2 = rnd(9, 46);
      this.p(x, y, rnd(-1, 2), Math.cos(a) * q2, Math.sin(a) * q2, 0, rnd(0.4, 1.1), rnd(0.2, 0.6), 0.02, 6, 1, i % 3 ? C2 : [9, 9, 9], 1, { fr: 1.9, vel: 1, asp: 5, est: 0.05 });
    }
    for (let i = 0; i < 9; i++) this.p(x + cx * i * 1.5, y + cy * i * 1.5, 0.6, cx * 5, cy * 5, 0, 0.7 - i * 0.04, 2.6 - i * 0.15, 3.6, 4, 1, C2.map((v) => v * 0.15), 1);
    this.anillo(x + cx * 1.5, y + cy * 1.5, 6, C2.map((v) => v * 0.7), 0.55);
    this.anillo(x + cx * 3.5, y + cy * 3.5, 4.4, [7, 7, 7], 0.45);
    this.luz(x + cx * 3, y + cy * 3, c, 26, 22, 0.8, 3);
    this.onda(x + cx * 2, y + cy * 2, 0.05, 9, 0.7);
    this.sacude(1);
    for (let i = 0; i < 46; i++) {
      const a = d + rnd(-0.9, 0.9), q2 = rnd(3, 15);
      this.p(x + cx, y + cy, rnd(-1, 2), Math.cos(a) * q2, Math.sin(a) * q2 + 2, 0, rnd(1, 2.4), rnd(0.09, 0.2), 0.08, 14, 0.2, elige([C2.map((v) => v * 0.35), [2.4, 2.4, 2.4], [2.6, 1.9, 0.5]]), 1, { fr: 1.4, g: -5, rot: rnd(6), vr: rnd(-12, 12), osc: 1 });
    }
  }
  // ---- estelas del arma
  estela(id, a, b, c, act) {
    let e = this.est.get(id);
    if (!e) this.est.set(id, e = { p: [], c });
    e.c = c;
    if (act) {
      e.p.push([...a, ...b, 0]);
      if (e.p.length > 16) e.p.shift();
    }
    e.v = 1;
  }
  paso(dt) {
    const d = this.d;
    let n = 0;
    for (let i = 0; i < this.n; i++) {
      const k = i * F_;
      if ((d[k + 6] += dt) >= d[k + 7]) continue;
      const fr = Math.exp(-d[k + 16] * dt);
      d[k + 3] *= fr;
      d[k + 4] = d[k + 4] * fr + d[k + 17] * dt;
      d[k + 5] *= fr;
      if (d[k + 25]) d[k + 3] += Math.sin(d[k + 6] * 7 + i) * 6 * dt;
      d[k] += d[k + 3] * dt;
      d[k + 1] += d[k + 4] * dt;
      d[k + 2] += d[k + 5] * dt;
      d[k + 18] += d[k + 19] * dt;
      if (n !== i) d.copyWithin(n * F_, k, k + F_);
      n++;
    }
    this.n = n;
    for (const l of this.dest) l.t += dt;
    this.dest = this.dest.filter((l) => l.t < l.v);
    for (const r of this.rayos) r.t += dt;
    this.rayos = this.rayos.filter((r) => r.t < r.v);
    for (const o of this.ondas) {
      o.t += dt;
      const k = o.t / o.v;
      o.r = o.R * (1 - (1 - k) ** 3);
      o.f = o.f0 * (1 - k);
    }
    this.ondas = this.ondas.filter((o) => o.t < o.v);
    for (const r of this.reloj) r[0] -= dt;
    for (const r of this.reloj) if (r[0] <= 0) r[1]();
    this.reloj = this.reloj.filter((r) => r[0] > 0);
    for (const [k, e] of this.est) {
      for (const q2 of e.p) q2[6] += dt;
      while (e.p.length && e.p[0][6] > 0.16) e.p.shift();
      if (!e.p.length && !e.v) this.est.delete(k);
      e.v = 0;
    }
    this.sac = Math.max(0, this.sac - dt * (1.6 + this.sac * 1.2));
    for (const l of this.dest) {
      const k = 1 - l.t / l.v;
      this.M.luces.push({ x: l.x, y: l.y, z: l.z, r: l.r, c: l.c, i: l.i * k * k * (this.tenue ?? 1) });
    }
  }
  dibuja(E4) {
    const M = this.M, V3 = M.V, D = this.d, O = this.o, kb = (this.brillo ?? 1) * (this.tenue ?? 1) * (this.M.nor || 1);
    gl.enable(gl.DEPTH_TEST);
    M.mezcla(true);
    let k = 0;
    const ed = this.ed, vert = (x, y, z, u, v, w, r, g2, b, a) => {
      if (k + 10 > ed.length) return;
      ed[k++] = x;
      ed[k++] = y;
      ed[k++] = z;
      ed[k++] = u;
      ed[k++] = v;
      ed[k++] = w;
      ed[k++] = r;
      ed[k++] = g2;
      ed[k++] = b;
      ed[k++] = a;
    };
    for (const e of this.est.values()) {
      const p = e.p, n = p.length;
      if (n < 2) continue;
      const c = e.c, S2 = 4, cr = (a, b, c2, d, t, i) => 0.5 * (2 * b[i] + (c2[i] - a[i]) * t + (2 * a[i] - 5 * b[i] + 4 * c2[i] - d[i]) * t * t + (3 * b[i] - a[i] - 3 * c2[i] + d[i]) * t * t * t);
      let pr = null;
      for (let i = 0; i < n - 1; i++) {
        const A2 = p[Math.max(0, i - 1)], Bq = p[i], Cq = p[i + 1], Dq = p[Math.min(n - 1, i + 2)];
        for (let s = 0; s <= S2; s++) {
          if (s === 0 && i) continue;
          const t = s / S2, q2 = [0, 1, 2, 3, 4, 5].map((j) => cr(A2, Bq, Cq, Dq, t, j)), u = (i + t) / (n - 1), ed_ = 1 - mez(Bq[6], Cq[6], t) / 0.16, al = lim(ed_ * 1.3, 0, 1) * kb;
          if (pr) {
            const [q0, u0, a0] = pr, w = e.p[0][6];
            vert(q0[0], q0[1], q0[2], u0, 0, w, ...c, a0);
            vert(q0[3], q0[4], q0[5], u0, 1, w, ...c, a0);
            vert(q2[0], q2[1], q2[2], u, 0, w, ...c, al);
            vert(q2[0], q2[1], q2[2], u, 0, w, ...c, al);
            vert(q0[3], q0[4], q0[5], u0, 1, w, ...c, a0);
            vert(q2[3], q2[4], q2[5], u, 1, w, ...c, al);
          }
          pr = [q2, u, al];
        }
      }
    }
    for (const r of this.rayos) {
      const f = (1 - r.t / r.v) * (Math.random() > 0.25 ? 1 : 0.45) * kb, c = r.c, P2 = r.p, n = P2.length, N2 = P2.map((p, i) => {
        const a = P2[Math.max(0, i - 1)], b = P2[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
        return [-dy / l, dx / l];
      });
      for (const [W, m2] of [[1.7, 2.4], [7.5, 0.16]]) {
        const w = r.w * (0.6 + f * 0.6) * W, h = c.map((v) => v * m2);
        for (let i = 0; i < n - 1; i++) {
          const a = P2[i], b = P2[i + 1], q2 = N2[i], u = N2[i + 1], k0 = i ? 1 : 0.35, k1 = i < n - 2 ? 1 : 0.35, A2 = [a[0] - q2[0] * w * k0, a[1] - q2[1] * w * k0], B2 = [a[0] + q2[0] * w * k0, a[1] + q2[1] * w * k0], C2 = [b[0] - u[0] * w * k1, b[1] - u[1] * w * k1], E_ = [b[0] + u[0] * w * k1, b[1] + u[1] * w * k1], z = a[2] + 0.4, Z = b[2] + 0.4;
          vert(A2[0], A2[1], z, 1, 0, -1, ...h, f * 2.2);
          vert(B2[0], B2[1], z, 1, 1, -1, ...h, f * 2.2);
          vert(C2[0], C2[1], Z, 1, 0, -1, ...h, f * 2.2);
          vert(C2[0], C2[1], Z, 1, 0, -1, ...h, f * 2.2);
          vert(B2[0], B2[1], z, 1, 1, -1, ...h, f * 2.2);
          vert(E_[0], E_[1], Z, 1, 1, -1, ...h, f * 2.2);
        }
      }
    }
    if (k) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.eb);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, ed.subarray(0, k));
      M.P.est.usa().m("uVP", M.VP).f("uT", M.t);
      gl.bindVertexArray(this.ev);
      gl.drawArrays(gl.TRIANGLES, 0, k / 10);
    }
    for (let i = 0; i < this.n; i++) {
      const q2 = i * F_, o = i * 12, t = D[q2 + 6] / D[q2 + 7], e = 1 - (1 - t) * (1 - t), s = mez(D[q2 + 8], D[q2 + 9], e), fin = D[q2 + 22] ? lim(t / D[q2 + 22], 0, 1) : 1;
      O[o] = D[q2];
      O[o + 1] = D[q2 + 1];
      O[o + 2] = D[q2 + 2];
      O[o + 3] = s;
      O[o + 4] = D[q2 + 12];
      O[o + 5] = D[q2 + 13];
      O[o + 6] = D[q2 + 14];
      O[o + 7] = D[q2 + 15] * fin * (D[q2 + 11] > 0.5 ? (1 - t * t) * kb : Math.min(1, (1 - t) * 1.6));
      if (D[q2 + 21]) {
        const v = Math.hypot(D[q2 + 3], D[q2 + 4]);
        O[o + 8] = Math.atan2(D[q2 + 4], D[q2 + 3]);
        O[o + 9] = D[q2 + 20] + v * D[q2 + 23] * 6;
      } else {
        O[o + 8] = D[q2 + 18];
        O[o + 9] = D[q2 + 20];
      }
      O[o + 10] = D[q2 + 10];
      O[o + 11] = D[q2 + 11];
    }
    if (this.n) {
      gl.bindBuffer(gl.ARRAY_BUFFER, this.b);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, O.subarray(0, this.n * 12));
      const sh = E4.sh, am = [0, 1, 2].map((j) => (sh[j] + sh[3 + j] * 0.4 + sh[6 + j] * 0.3) * 0.36 + E4.sol.c[j] * 0.05);
      M.P.par.usa().m("uVP", M.VP).f("uDer", V3[0], V3[4], V3[8]).f("uArr", V3[1], V3[5], V3[9]).f("uT", M.t).f("uSu", -99).fv("uAmb", 3, am).t("uAt", M.at);
      gl.bindVertexArray(this.v);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, this.n);
    }
    M.mezcla(false);
    M.ondas = this.ondas;
  }
};

// ../folixa/web/js/ia.js
var IA = class {
  constructor(l, nivel = 5) {
    this.l = l;
    this.n = nivel;
    this.e = new Entrada();
    this.t = 0;
    this.plan = "acerca";
    this.esp = 0;
    this.sost = {};
    this.r = Math.round(lim(26 - nivel * 2.6, 2, 26));
    this.mem = [];
  }
  pulsa(k, d = 3) {
    this.sost[k] = d;
  }
  tic(M) {
    const e = this.e, l = this.l, n = this.n, p = n / 9;
    for (const k of ["sa", "at", "es", "gu", "ag", "bu"]) {
      e[k] = this.sost[k] > 0;
      if (this.sost[k] > 0) this.sost[k]--;
    }
    this.t++;
    if (!M.empezado || M.fin) {
      e.x = e.y = 0;
      return e;
    }
    if (this.sostX > 0) {
      this.sostX--;
      return e;
    }
    const r = M.cercano(l);
    if (!r) {
      e.x = e.y = 0;
      return e;
    }
    this.mem.push([r.x, r.y, r.est, r.t, r.mv]);
    if (this.mem.length > this.r + 1) this.mem.shift();
    const v = this.mem[0], E4 = M.esc, P2 = E4.plats[0], dx = v[0] - l.x, dy = v[1] - l.y, ax = Math.abs(dx), s = signo(dx), fuera = l.x < P2.x0 - 0.2 || l.x > P2.x1 + 0.2;
    e.x = 0;
    e.y = 0;
    if (this.esp > 0) this.esp--;
    if (l.est === "preso" || l.est === "mareado") {
      if (Math.random() < 0.12 + p * 0.4) this.pulsa("at", 1);
      return e;
    }
    if (l.est === "vuelo") {
      e.x = -signo(l.x) * p;
      e.y = l.kb0 > 90 ? 0.4 * p : 0;
      if (l.y < 1.2 && Math.random() < p * 0.3) this.pulsa("gu", 2);
      return e;
    }
    if (l.est === "borde") {
      if (l.t > 12 && Math.random() < 0.03 + p * 0.1) {
        const q2 = Math.random();
        if (q2 < 0.45) {
          e.y = 1;
        } else if (q2 < 0.7) this.pulsa("sa", 5);
        else if (q2 < 0.85) this.pulsa("at", 2);
        else this.pulsa("gu", 2);
      }
      return e;
    }
    if (!l.suelo && fuera) {
      const bx = l.x < 0 ? P2.x0 : P2.x1, d = Math.abs(l.x - bx);
      if (l.est === "ataque" && l.mv && l.mv.teleU) {
        const X2 = bx + signo(-l.x) * 0.5 - l.x, Y = P2.y + 0.5 - l.y, q2 = Math.hypot(X2, Y) || 1;
        e.x = X2 / q2;
        e.y = Y / q2;
        return e;
      }
      e.x = signo(bx - l.x);
      const bajo = l.y < P2.y - 0.6;
      if (l.est === "aire" || l.est === "ataque") {
        if (l.saltos > 1 && l.vy < 0.02 && (bajo || d > 4.5) && Math.random() < 0.25 + p * 0.6) this.pulsa("sa", 6);
        else if (!l.usoU && l.vy < 0 && l.y < P2.y - 1.4 - (l.saltos > 1 ? 2.5 : 0) && l.y > -8.2 && Math.random() < 0.2 + p * 0.75) {
          e.y = 1;
          e.x *= d > 1.2 ? 0.55 : 0.2;
          this.pulsa("es", 3);
          this.sostX = 3;
        } else if (l.saltos <= 1 && !l.usoL && d > 4.5 && l.vy < 0 && Math.random() < 0.1 * p) {
          this.pulsa("es", 2);
          this.sostX = 2;
        }
      }
      return e;
    }
    if (l.est === "sujeta") {
      if (l.t > 10 && Math.random() < 0.1 + 0.1 * p) {
        if (Math.random() < 0.35 && !l.golpeP) this.pulsa("at", 2);
        else {
          const haciaFuera = Math.abs(l.x + l.mira * 4) > Math.abs(l.x) ? l.mira : -l.mira;
          if (Math.random() < 0.7) e.x = haciaFuera;
          else e.y = Math.random() < 0.6 ? 1 : -1;
          this.sostX = 3;
        }
      }
      return e;
    }
    if (["sinfuerza", "aterriza", "lanza", "sube", "final", "renace", "suelo", "agarrando"].includes(l.est)) {
      if (l.est === "suelo" && l.t > 14 && Math.random() < 0.1) {
        const q2 = Math.random();
        if (q2 < 0.4) e.x = rnd(-1, 1) > 0 ? 1 : -1;
        else if (q2 < 0.6) this.pulsa("at");
        else e.y = 1;
      }
      if (l.est === "renace" && l.t > 60) e.x = s;
      if (l.est === "sinfuerza") e.x = l.x < P2.x0 + 1 ? 1 : l.x > P2.x1 - 1 ? -1 : s * 0.5;
      return e;
    }
    if (l.est === "prepara") {
      const c = ax < 2.2 && v[2] !== "mareado" ? 12 : 30;
      if (l.t < c && ax < 4) this.sost.at = 1;
      return e;
    }
    if (l.est === "ataque") {
      if (l.mv && l.mv.carga && ax > 5 && Math.random() < 0.9) this.sost.es = 1;
      if (l.mv && l.mv.apunta && l.cargaE < (ax - 3) / 5.2 * 55) this.sost.es = 1;
      if (l.mv && l.mvK === "jab" && ax < 1.8 && l.t > l.mv.s + 2 && Math.random() < 0.3 + 0.4 * p) this.pulsa("at", 1);
      if (!l.suelo) e.x = s;
      return e;
    }
    const amenaza = v[2] === "ataque" && v[4] && v[4].d && v[3] < v[4].s + v[4].a && ax < 2.9 && Math.abs(dy) < 2.2 || M.pr.some((q2) => q2.de && q2.de.equipo !== l.equipo && q2.h && Math.abs(q2.x - l.x) < 2.4 && Math.abs(q2.y - l.y - 1) < 1.6 && (q2.vx ? signo(q2.vx) !== signo(q2.x - l.x) : true));
    if (l.est === "escudo") {
      if (amenaza || l.t < 10) {
        this.sost.gu = 2;
      } else if (ax < 1.6 && Math.random() < 0.5 * p) this.pulsa("ag", 2);
      return e;
    }
    if (amenaza && Math.random() < 0.015 + p * p * 0.2) {
      const q2 = Math.random();
      if (l.suelo) {
        if (q2 < 0.62 && l.esc_ > 16) this.pulsa("gu", 12);
        else if (q2 < 0.82) {
          this.pulsa("sa", 6);
        } else {
          this.pulsa("gu", 2);
          e.x = -s;
          this.sostX = 2;
        }
      } else if (q2 < 0.3) this.pulsa("gu", 2);
      return e;
    }
    if (l.final && Math.random() < 0.03 + 0.05 * p && l.suelo) {
      this.pulsa("es", 2);
      return e;
    }
    let ob = null;
    for (const q2 of M.pr) if ((q2.tipo === "cruzv" || q2.tipo === "culin" && l.pct > 40 || q2.tipo === "cachopo") && !q2.de) {
      const d = Math.hypot(q2.x - l.x, q2.y - l.y - 1);
      if (d < 7 && (!ob || d < ob.d)) ob = { q: q2, d };
    }
    let tx = v[0], ty = v[1];
    if (ob && (ax > 3.2 || ob.q.tipo === "cruzv") && this.t % 400 < 260) {
      tx = ob.q.x;
      ty = ob.q.y - 1;
      if (ob.q.tipo === "cruzv" && ob.d < 1.7 && this.esp <= 0) {
        if (Math.abs(ty - l.y) > 1 && !l.suelo) e.y = 1;
        else e.x = signo(tx - l.x);
        this.pulsa("at", 2);
        this.sostX = 2;
        this.esp = 16;
        return e;
      }
    }
    const Dx = tx - l.x, Dy = ty - l.y, S2 = signo(Dx), A2 = Math.abs(Dx), alc = 1.45 + (l.modelo.fis.punta[0] > 0.3 ? 0.75 : 0.1) * 1;
    if (this.esp <= 0 && !["renace", "muerto"].includes(v[2])) {
      const q2 = Math.random(), ag = 0.1 + 0.55 * p;
      if (l.suelo) {
        if (A2 < alc && Math.abs(Dy) < 1.3 && q2 < ag) {
          const w = Math.random(), mata = v[1] !== void 0 && r.pct > 75;
          if (v[2] === "escudo" && w < 0.6) {
            this.pulsa("ag", 2);
          } else if (v[2] === "mareado" || mata && w < 0.34 + 0.2 * p) {
            e.x = S2;
            this.sostX = 2;
            this.pulsa("at", 24 + rnd(20) | 0);
          } else if (w < 0.3) {
            this.pulsa("at", 2);
          } else if (w < 0.55) {
            e.x = S2;
            this.sostX = 2;
            this.pulsa("at", 2);
          } else if (w < 0.68) {
            e.y = -1;
            this.sostX = 2;
            this.pulsa("at", 2);
          } else if (w < 0.78) {
            this.pulsa("ag", 2);
          } else if (w < 0.9) {
            this.pulsa("sa", 2);
            this.luego = 6;
          } else {
            e.y = -1;
            this.sostX = 2;
            this.pulsa("es", 2);
          }
          this.esp = rnd(8, 46 - 34 * p) | 0;
          return e;
        }
        if (Dy > 1.2 && Dy < 4 && A2 < 1.4 && q2 < ag) {
          if (Dy < 2.6) {
            e.y = 1;
            this.sostX = 2;
            this.pulsa("at", Math.random() < 0.4 ? 14 : 2);
          } else {
            this.pulsa("sa", 6);
            this.luegoU = 1;
          }
          this.esp = 20;
          return e;
        }
        if (A2 > 3.6 && A2 < 9.5 && Math.abs(Dy) < 1.6 && Math.random() < 0.012 + 0.035 * p) {
          const w = Math.random();
          if (w < 0.62) {
            e.x = S2 * 0.15;
            this.pulsa("es", l.d.e.n.carga || l.d.e.n.apunta ? 40 : 2);
          } else {
            e.x = S2;
            this.pulsa("es", 2);
          }
          this.sostX = 2;
          this.esp = rnd(24, 80 - 40 * p) | 0;
          return e;
        }
      } else if (A2 < alc + 0.3 && Math.abs(Dy) < 2 && q2 < ag * 0.9) {
        if (Dy > 0.9) e.y = 1;
        else if (Dy < -1 && !fuera) e.y = -1;
        else e.x = S2;
        this.sostX = 2;
        this.pulsa("at", 2);
        this.esp = rnd(10, 40 - 26 * p) | 0;
        return e;
      }
    }
    if (this.t % 45 === 0) {
      const q2 = Math.random();
      this.plan = q2 < 0.6 + 0.2 * p ? "acerca" : q2 < 0.82 ? "tantea" : "retira";
      if (l.pct > 110 && Math.random() < 0.35) this.plan = "retira";
    }
    let mx = 0;
    if (this.plan === "acerca") mx = A2 > 0.9 ? S2 : 0;
    else if (this.plan === "tantea") mx = A2 > 4 ? S2 : A2 < 2.4 ? -S2 : Math.sin(this.t * 0.09) > 0 ? 0.5 : -0.5;
    else mx = A2 < 5 ? -S2 : 0;
    if (l.x + mx * 1.5 < P2.x0 + 0.6 && l.suelo && mx < 0 && v[0] > l.x - 0.5) mx = 1;
    if (l.x + mx * 1.5 > P2.x1 - 0.6 && l.suelo && mx > 0 && v[0] < l.x + 0.5) mx = -1;
    e.x = mx * (n < 4 ? 0.7 : 1);
    if (l.suelo && Dy > 1.6 && A2 < 5 && Math.random() < 0.03 + 0.06 * p) this.pulsa("sa", 7);
    if (!l.suelo && Dy > 1.4 && l.saltos > 1 && l.vy < 0 && Math.random() < 0.08) this.pulsa("sa", 5);
    if (l.suelo && Dy < -1.4 && l.plat && l.plat.pasa && Math.random() < 0.06 + 0.06 * p) {
      e.x = 0;
      e.y = -1;
      this.sostX = 1;
    }
    if (!l.suelo && Dy < -1.2 && l.vy < 0 && Math.random() < 0.05 * p) e.y = -1;
    if (l.suelo && A2 > 2 && A2 < 5 && Math.random() < 0.012) this.pulsa("sa", 5);
    return e;
  }
};

// ../folixa/web/js/sitios.js
var S = Math.sin;
var vivos = (M) => M.ls.filter((l) => l.est !== "muerto" && !(l.vidas <= 0));
Object.assign(DEF.gijon, {
  tic(e, M) {
    if (!M.empezado || M.fin) return;
    const c = e.t % 1560;
    if (c === 1180) {
      e.lado = Math.random() < 0.5 ? -1 : 1;
      M.ev("marAviso", { x: e.lado * 11.7, y: -5 });
    }
    if (c > 1180 && c < 1290 && c % 5 === 0) M.ev("marSube", { x: e.lado * 11.7, k: (c - 1180) / 110 });
    if (c === 1290) {
      M.ev("marRompe", { x: e.lado * 11.7 });
      e.mojados = /* @__PURE__ */ new Set();
    }
    if (c >= 1290 && c < 1350) {
      const x = e.lado * 11.7;
      if (c % 3 === 0) M.ev("marCae", { x, k: 1 - (c - 1290) / 60 });
      for (const l of vivos(M)) if (Math.abs(l.x - x) < 2.5 && l.y < 5.5 && l.y > -8.4 && l.est !== "borde" && l.est !== "renace") {
        l.vy = Math.max(l.vy, 0.27 * (1 - (c - 1290) / 90));
        l.ky = Math.max(0, l.ky);
        l.kx *= 0.8;
        l.suelo = false;
        l.plat = null;
        if (!e.mojados.has(l)) {
          e.mojados.add(l);
          l.pct += 3;
          l.saltos = l.d.saltos;
          l.usoU = l.usoL = l.usoEsq = false;
          if (l.est === "sinfuerza") {
            l.pon("aire");
            l.anima("salto2");
          }
          M.ev("mojado", { l });
        }
      }
    }
  },
  suceso(e, J, v) {
    const f = J.fx;
    switch (v.n) {
      case "marAviso":
        J.S?.toca("ola", { x: v.x, k: 1.4 });
        J.ui?.aviso("¡Viene el golpe de mar!");
        break;
      case "marSube":
        for (let i = 0; i < 5; i++) f.p(v.x + rnd(-2.4, 2.4), -5.1 + v.k * 0.9, rnd(-1.5, 1.5), rnd(-1, 1), rnd(0.5, 1.5 + v.k * 3), 0, rnd(0.5, 0.9), 0.3, rnd(0.7, 1.3), rnd(4) | 0, 0, [1.5, 1.6, 1.65], 0.5, { rot: rnd(6), in: 0.2 });
        f.sacude(0.02 + v.k * 0.02);
        break;
      case "marRompe":
        f.agua(v.x, -4.6, 120, 21, PI / 2, 0.42, 0.24);
        f.sacude(0.55);
        f.onda(v.x, -2, 0.03, 7, 0.6);
        J.S?.toca("chapuzon", { x: v.x });
        J.S?.toca("ola", { x: v.x, k: 1.5 });
        for (let i = 0; i < 26; i++) f.p(v.x + rnd(-1.6, 1.6), -4.5, rnd(-1.4, 1.2), rnd(-1.5, 1.5), rnd(8, 19), 0, rnd(0.8, 1.4), 0.7, rnd(1.5, 2.6), rnd(4) | 0, 0, [1.7, 1.8, 1.85], 0.62, { fr: 1.6, g: -10, rot: rnd(6), vr: rnd(-1, 1), in: 0.06 });
        break;
      case "marCae":
        f.agua(v.x, -4.2, 14, 17 * v.k + 4, PI / 2, 0.35, 0.2);
        for (let i = 0; i < 3; i++) f.p(v.x + rnd(-1.7, 1.7), rnd(-4, 3), rnd(-1, 1), rnd(-0.6, 0.6), 6 * v.k, 0, rnd(0.4, 0.8), 0.5, rnd(1, 1.8), rnd(4) | 0, 0, [1.7, 1.8, 1.85], 0.45 * v.k, { rot: rnd(6), in: 0.1, g: -8 });
        break;
      case "mojado":
        f.agua(v.l.x, v.l.y + 0.6, 14, 5);
        J.S?.toca("agua", { x: v.l.x });
        break;
    }
  }
});
var barca = (q2) => (t) => [S(t * 0.011 + q2) * 0.16, S(t * 0.019 + q2 * 1.7) * 0.3, S(t * 0.015 + q2 * 2.1) * 0.014];
var col = (t) => S(t * 0.017) * 0.03;
DEF.cudillero = {
  nombre: "Cudillero",
  sitio: "El puerto a la hora azul",
  plats: [{ x0: -7.2, x1: 7.2, y: 0, alto: 6.6 }, { x0: -2.3, x1: 2.3, y: 3, pasa: 1 }, { x0: 8.15, x1: 12.95, y: -0.5, pasa: 1 }, { x0: -12.95, x1: -8.15, y: -0.5, pasa: 1 }],
  zona: { x0: -22, x1: 22, y0: -8.6, y1: 16 },
  moviles: [{ f: barca(1), plat: 3, piv: [-12, -3] }, { f: barca(3.3), plat: 2, piv: [12, -3] }, { f: (t) => [0, 0, col(t)], c: (t) => [6.4 * S(col(t)), 0], plat: 1, piv: [0, 9.4] }],
  agua: { y: -3.8, hondo: [4e-3, 0.013, 0.022], some: [0.012, 0.038, 0.052], ola: 0.15, mar: 90, caja: [0, -1.65, 7.4, 3.9] },
  sol: { d: n3([-0.42, 0.62, 0.66]), c: [4.8, 3.3, 2] },
  foco: { d: n3([0.6, 0.2, 0.78]), c: [1.5, 1.7, 2.6] },
  rim: { d: n3([0.35, 0.5, -0.8]), c: [2.6, 3.6, 6.4] },
  aplana: [0.62, 78],
  nie: [0.1, 0.08, 0.15, 4e-4],
  nieY: [-20, 0],
  rayos: 0,
  suave: [2, 0.1, 1],
  fondoK: [1, 1, 1],
  grado: { exp: 1.3, brillo: 0.085, um: 1.7, sat: 1.12, con: 1.12, vin: 0.36, som: [4e-3, 0, 0.028], lift: [0, 0, 0.014], gai: [1, 0.985, 1.02], pdc: [36, 130, 0.5, 0], pdcR: 2.2 },
  mece: [99, 100, 0],
  aves: 3,
  nubes: 0.02,
  musica: "cudillero",
  polvo: [0.4, 0.36, 0.36]
};
DEF.uvieu = {
  nombre: "Oviedo",
  sitio: "Los tejados de la catedral",
  plats: [{ x0: -8.5, x1: 8.5, y: 0, alto: 7 }, { x0: -7, x1: -3.25, y: 2.76, pasa: 1 }, { x0: 3.25, x1: 7, y: 2.76, pasa: 1 }, { x0: -1.98, x1: 1.98, y: 5.5, pasa: 1 }],
  zona: { x0: -21, x1: 21, y0: -8.6, y1: 16 },
  moviles: [{ f: (t, e) => [0, 0, (e.camA || 0) * S((t - (e.camT || 0)) * 0.085)], piv: [0, 4.74] }],
  sol: { d: n3([0.46, 0.62, 0.62]), c: [1.9, 1.35, 0.85] },
  foco: { d: n3([-0.55, 0.18, 0.82]), c: [1.5, 1.9, 3] },
  rim: { d: n3([-0.4, 0.55, -0.75]), c: [3.2, 4.8, 8.2] },
  mojado: 1,
  charco: 0.47,
  lluvia: 1,
  espejo: 1,
  precip: { n: 1500, vel: 19, viento: -3, largo: 0.42, grosor: 85e-4, caja: [17, 10, -11, 9], color: [0.72, 0.82, 1.05, 0.52] },
  nie: [0.03, 0.03, 0.04, 28e-4],
  nieY: [-20, 0],
  rayos: 0,
  suave: [2, 0.1, 1],
  aplana: [0.45, 80],
  grado: { exp: 1.1, brillo: 0.095, um: 1.5, sat: 1.14, con: 1.17, vin: 0.4, som: [0, 1e-3, 0.016], lift: [0, 0, 8e-3], gai: [1, 0.99, 1.03], pdc: [40, 120, 0.45, 0], pdcR: 2 },
  nubes: 0.05,
  musica: "uvieu",
  polvo: [0.34, 0.36, 0.42],
  tic(e, M) {
    if (e.camA > 0) e.camA *= 0.9955;
    if (!M.empezado || M.fin) return;
    const c = e.t % 1620;
    if (c === 1240) {
      e.camA = 0;
      M.ev("campAviso", { x: 0, y: 5 });
    }
    if (c >= 1300 && c <= 1450 && (c - 1300) % 74 === 0) {
      if (c === 1300) {
        e.camT = e.t;
      }
      e.camA = 0.42;
      M.ev("campanada", { x: 0, y: 4.3, k: (c - 1300) / 74 });
      for (const l of vivos(M)) {
        const dx = l.x || 0.01, dy = l.y + 1 - 4.3, d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / 13);
        if (l.est === "borde" || l.est === "renace" || l.est === "escudo") continue;
        if (l.suelo) l.vx += signo(dx) * 0.13 * k;
        else {
          l.kx += signo(dx) * 0.17 * k;
          l.vy += 0.05 * k;
        }
      }
    }
    if (e.t % 97 === 0 && Math.random() < 0.16) M.ev("relampago", { x: rnd(-9, 9) });
  },
  suceso(e, J, v) {
    const f = J.fx;
    if (v.n === "campAviso") J.ui?.aviso("¡Va a tocar la campana!");
    else if (v.n === "campanada") {
      J.S?.toca("campana", { x: 0, k: 1.2 });
      f.onda(0, 4.3, 0.05, 15, 1);
      for (let i = 0; i < 3; i++) f.luego(i * 0.08, () => f.p(0, 4.3, -0.6, 0, 0, 0, 0.75, 1, 11, 7, 1, [1.5, 1.05, 0.5], 0.6));
      f.sacude(0.32);
    } else if (v.n === "relampago") {
      J.M.destello = Math.max(J.M.destello || 0, 0.24);
      f.luego(0.11, () => {
        J.M.destello = Math.max(J.M.destello, 0.3);
      });
      f.luego(rnd(0.5, 1.6), () => J.S?.toca("trueno", { k: rnd(0.4, 0.9), x: v.x }));
    }
  }
};
var jaula = (s) => (t) => {
  const x = S(t * 82e-4);
  return [0, s * 2.45 * (x * 1.5 - 0.5 * x * x * x), 0];
};
DEF.mina = {
  nombre: "La mina",
  sitio: "Un pozu de la Cuenca",
  plats: [{ x0: -8.6, x1: 8.6, y: 0, alto: 7 }, { x0: -2.6, x1: 2.6, y: 3, pasa: 1 }, { x0: 9.35, x1: 13.25, y: 0, pasa: 1 }, { x0: 9.35, x1: 13.25, y: 3.02, pasa: 1 }, { x0: -13.25, x1: -9.35, y: 0, pasa: 1 }, { x0: -13.25, x1: -9.35, y: 3.02, pasa: 1 }],
  zona: { x0: -22, x1: 22, y0: -9, y1: 16 },
  moviles: [{ f: jaula(1), plats: [4, 5] }, { f: jaula(-1), plats: [2, 3] }],
  sol: { d: n3([-0.38, 0.66, 0.65]), c: [4.6, 3, 1.6] },
  foco: { d: n3([0.55, 0.15, 0.82]), c: [1.4, 1.5, 2] },
  rim: { d: n3([-0.45, 0.6, -0.66]), c: [3, 4.2, 7] },
  aplana: [0.82, 74],
  amb: 1.35,
  nie: [0.045, 0.036, 0.032, 35e-4],
  nieY: [-20, 0],
  rayos: 0,
  suave: [2, 0.1, 1],
  grado: { exp: 1.6, brillo: 0.095, um: 1.5, sat: 1.1, con: 1.08, vin: 0.38, som: [0.01, 4e-3, 0.012], lift: [4e-3, 2e-3, 4e-3], gai: [1.02, 1, 0.97], pdc: [38, 120, 0.5, 0], pdcR: 2.2 },
  musica: "mina",
  polvo: [0.26, 0.23, 0.21],
  tic(e, M) {
    if (e.t % 4 === 0) M.ev("mota");
    if (!M.empezado || M.fin) return;
    const c = e.t % 1260;
    if (c === 980) {
      e.lado = Math.random() < 0.5 ? -1 : 1;
      M.ev("vagAviso", { x: -e.lado * 9, s: e.lado });
    }
    if (c > 980 && c < 1090 && c % 22 === 0) M.ev("vagLuz", { x: -e.lado * 8.6, s: e.lado });
    if (c === 1090) M.lanza("vagon", e.lado);
  },
  suceso(e, J, v) {
    const f = J.fx;
    if (v.n === "mota") f.p(rnd(-11, 11), rnd(-1, 7), rnd(-3, 2.5), rnd(-0.12, 0.12), rnd(-0.1, 0.05), 0, rnd(3, 6), rnd(0.012, 0.03), rnd(0.012, 0.03), 4, 1, [0.9, 0.62, 0.34], rnd(0.2, 0.7), { in: 0.3, osc: 0.02 });
    else if (v.n === "vagAviso") {
      J.ui?.aviso(v.s > 0 ? "¡Vagoneta por la izquierda!" : "¡Vagoneta por la derecha!");
      J.S?.toca("vagoneta", { x: v.x });
    } else if (v.n === "vagLuz") {
      f.p(v.x, 2.4, -3.8, 0, 0, 0, 0.28, 0.9, 1.6, 4, 1, [7, 0.8, 0.3], 1);
      f.luz(v.x, 2.2, [1, 0.12, 0.05], 22, 9, 0.3);
      J.S?.toca("cuenta", { p: 3 });
      f.sacude(0.05);
    } else if (v.n === "chispasV") {
      f.chispas(v.p.x - v.p.dir * 0.8, 0.08, 3, [8, 4.5, 1.2], 8, v.p.dir > 0 ? PI - 0.3 : 0.3, 0.5, 0.07, 0.35);
      f.polvo(v.p.x - v.p.dir * 1.2, 0.05, 1, [0.26, 0.23, 0.21], 2, 0.6, 0.8, 0.4, -v.p.dir);
    } else if (v.n === "ruedaV") {
      J.S?.toca("vagoneta", { x: v.p.x });
      f.sacude(0.07);
    }
  }
};
var V2 = { n: (v) => {
  const l = Math.hypot(...v) || 1;
  return v.map((x) => x / l);
}, x: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], m: (a, b, t) => a.map((x, i) => mez(x, b[i], t)), p: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2] };
var NT = 15;
var orto2 = (T3, R) => {
  const d = V2.p(T3, R), Y = V2.n(R.map((x, i) => x - T3[i] * d));
  return [T3, Y, V2.x(T3, Y)];
};
function cuelebreTic(e, M) {
  const c = e.t % 2280, t = c - 1440;
  if (t < 0) {
    e.cue = null;
    return;
  }
  if (t === 0) {
    e.lado = Math.random() < 0.5 ? -1 : 1;
    e.cue = { h: [e.lado * 12.5, -9, -9.5], a: [e.lado * 12.5, -9, -9.5], d: [-e.lado * 0.5, 0.3, 0.8], b: 0, m: [0, 1, 0], v: 0 };
    M.ev("cueAviso", { x: e.lado * 12.2 });
  }
  const q2 = e.cue;
  if (!q2) return;
  q2.t = t;
  q2.a = [...q2.h];
  q2.da = [...q2.d];
  q2.ba = q2.b;
  const L2 = e.lado, vv = vivos(M);
  let meta = [L2 * 7.4, 8.4, -5.6], k = 0.05, dir2 = [-L2 * 0.55, -0.45, 0.75], boca = 0.12;
  const s = (t - 210) % 170, n = (t - 210) / 170 | 0;
  if (t < 70) {
    meta = [L2 * 12.2, -8, -9.5];
    k = 0.1;
    if (t % 6 === 0) M.ev("cueBurbuja", { x: L2 * 12.2 });
    if (t === 62) M.ev("cueSale", { x: L2 * 12.2 });
  } else if (t < 210) {
    boca = t > 130 && t < 190 ? 1 : 0.12;
    if (t === 134) M.ev("cueRuge", { x: L2 * 7, y: 8 });
  } else if (n < 2) {
    if (s === 0) {
      const o = elige(vv.filter((l) => l.est !== "renace")) || null;
      q2.o = o;
    }
    if (s < 46) {
      const o = q2.o;
      if (o && o.est !== "muerto") q2.m = [lim(o.x, -8.6, 8.6), lim(o.y + 0.8, 0.7, 6.4), 0.1];
      meta = [q2.m[0] + L2 * 2.4, q2.m[1] + 4.6, -4.2];
      k = 0.1;
      boca = lim(s / 30, 0, 1);
      dir2 = V2.n([q2.m[0] - q2.h[0], q2.m[1] - q2.h[1], q2.m[2] - q2.h[2]]);
      if (s === 30) M.ev("cueMira", { x: q2.m[0], y: q2.m[1] });
    } else if (s < 72) {
      meta = q2.m;
      k = 0.3;
      boca = s < 58 ? 1 : 0;
      dir2 = V2.n([q2.m[0] - q2.h[0] - L2 * 0.8, q2.m[1] - q2.h[1] - 0.6, q2.m[2] - q2.h[2] + 1.2]);
      if (s === 58) M.ev("cueMuerde", { x: q2.m[0], y: q2.m[1] });
      if (s >= 52 && s <= 62) {
        q2.dado = s === 52 ? /* @__PURE__ */ new Set() : q2.dado || /* @__PURE__ */ new Set();
        for (const l of vv) if (!q2.dado.has(l) && l.est !== "renace" && Math.abs(l.x - q2.h[0]) < 1.55 && Math.abs(l.y + 0.9 - q2.h[1]) < 1.75) {
          q2.dado.add(l);
          l.recibe({ d: 14, ang: 62, kb: 58, kg: 66, fx: "agua", proy: 1, dir: signo(l.x - q2.h[0]) || -L2 }, null, l.x, l.y + 1);
        }
      }
    } else {
      meta = [L2 * 7.2, 7.6, -5.4];
      k = 0.06;
    }
  } else {
    meta = [L2 * 12.6, -10, -9.6];
    k = 0.035;
    dir2 = [L2 * 0.1, -0.9, 0.3];
    if (t === 640) M.ev("cueSale", { x: L2 * 12.4 });
  }
  for (let i = 0; i < 3; i++) q2.h[i] += (meta[i] - q2.h[i]) * k;
  q2.d = V2.n(V2.m(q2.d, V2.n(dir2), 0.14));
  q2.b += (boca - q2.b) * 0.22;
  if (t > 780) e.cue = null;
}
function cuelebreDibuja(e, J, pon, T3) {
  const q2 = e.cue, mo = e.mod.cuelebre;
  if (!q2 || !mo) return;
  const al = 1 + (e.al || 0), H = V2.m(q2.a, q2.h, al), D = V2.n(V2.m(q2.da, q2.d, al)), L2 = e.lado, tt = T3 * 0.05, B0 = [L2 * 12.6, -9.5, -10], P1 = [L2 * 12.9 + S(tt * 0.8) * 0.5, 1.5 + Math.max(0, H[1]) * 0.55, -10.6], P2 = [H[0] - D[0] * 4.6 + L2 * 1.2, H[1] - D[1] * 3.2 + 2.3 + S(tt) * 0.25, H[2] - D[2] * 4.4 - 1.2], Bz = (u) => {
    const a = 1 - u;
    return [0, 1, 2].map((i) => a * a * a * B0[i] + 3 * a * a * u * P1[i] + 3 * a * u * u * P2[i] + u * u * u * H[i]);
  };
  const pts = Array.from({ length: 49 }, (_, i) => {
    const p = Bz(i / 48);
    const w = S(tt * 1.3 - i * 0.22) * 0.22 * (1 - i / 60);
    return [p[0] + w, p[1], p[2] + w * 0.5];
  }), ac = [0];
  for (let i = 1; i < 49; i++) ac.push(ac[i - 1] + Math.hypot(...pts[i].map((x, k) => x - pts[i - 1][k])));
  const total = ac[48] - 0.55, en = (d) => {
    let i = 1;
    while (i < 48 && ac[i] < d) i++;
    const f = (d - ac[i - 1]) / (ac[i] - ac[i - 1] || 1);
    return V2.m(pts[i - 1], pts[i], lim(f, 0, 1));
  }, paso = total / NT;
  for (let i = 0; i < NT; i++) {
    const a = en(i * paso), b = en((i + 1) * paso), Tn = V2.n(b.map((x, k) => x - a[k])), c = a.map((x, k) => (x + b[k]) / 2), u = i / (NT - 1), r = mez(2.35, 1.42, u ** 0.8), [X3, Y3, Z2] = orto2(Tn, V2.n([0, 0.75, -1]));
    if (c[1] < -7.5) continue;
    pon(mo, 0, [...X3.map((v) => v * paso * 1.12), ...Y3.map((v) => v * r), ...Z2.map((v) => v * r)], ...c);
  }
  {
    const c = en(total * 0.52), f = S(tt * 2.1) * 0.38 + 0.12, es2 = 3.5;
    if (c[1] > -4) for (const s of [-1, 1]) {
      const U = V2.n([s * 0.92, 0.42 + f, -0.18]), Y3 = V2.n([-s * 0.42 - s * f, 0.92, 0.1]), N2 = V2.x(U, Y3);
      pon(mo, 3, [...N2.map((v) => v * es2 * s), ...Y3.map((v) => v * es2), ...U.map((v) => -v * es2)], c[0] + U[0] * es2 * 1.15, c[1] + U[1] * es2 * 1.15 + 0.5, c[2] + U[2] * es2 * 1.15 - 0.4, 1, s > 0 ? 1 : -1);
    }
  }
  const [X2, Y, Z] = orto2(D, [0, 1, 0]), es = 2.05, G2 = [...X2.map((v) => v * es), ...Y.map((v) => v * es), ...Z.map((v) => v * es)];
  pon(mo, 1, G2, ...H);
  pon(mo, 4, G2, ...H);
  const an = q2.b * 0.62 + S(tt * 3) * 0.02, ca = Math.cos(an), sa = S(an), X22 = X2.map((v, i) => v * ca - Y[i] * sa), Y2 = X2.map((v, i) => v * sa + Y[i] * ca);
  pon(mo, 2, [...X22.map((v) => v * es), ...Y2.map((v) => v * es), ...Z.map((v) => v * es)], ...H);
  J.M.luces.push({ x: H[0] + D[0], y: H[1] + 0.4, z: H[2] + D[2] * 1.4, r: 7, c: [1, 0.72, 0.2], i: 5 * q2.b });
}
DEF.lagos = {
  nombre: "Covadonga",
  sitio: "Una mañana en los Lagos",
  podio: -4.3,
  plats: [{ x0: -9.2, x1: 9.2, y: 0, alto: 7 }, { x0: -2.75, x1: 2.75, y: 2.74, pasa: 1 }, { x0: -2.3, x1: 2.3, y: 5.55, pasa: 1 }, { x0: -8.25, x1: -5.05, y: 2.86, pasa: 1 }, { x0: 5.05, x1: 8.25, y: 2.86, pasa: 1 }],
  zona: { x0: -21.5, x1: 21.5, y0: -8.6, y1: 16.5 },
  amb: 1.55,
  agua: { y: -5, brillo: 0.16, hondo: [0.012, 0.07, 0.085], some: [0.06, 0.25, 0.23], ola: 0.085, mar: 170, caja: [0, -2.2, 9.3, 4.3] },
  sol: { d: [0.4808, 0.3584, -0.8002], c: [19.2, 15.8, 11.9] },
  foco: { d: n3([-0.5, 0.42, 0.76]), c: [7.6, 7.8, 8.2] },
  rim: { d: n3([0.45, 0.4, -0.8]), c: [6.5, 6, 4.8] },
  nie: [0.62, 0.78, 0.98, 18e-5],
  nieY: [-20, 0],
  rayos: 0.06,
  rayC: [1, 0.95, 0.85],
  suave: [1.6, 0.22, 1],
  grado: { exp: 0.56, brillo: 0.06, um: 3.4, sat: 1.16, con: 1.06, vin: 0.22, som: [0, 3e-3, 0.012], gai: [1.01, 1, 0.985], pdc: [40, 200, 0.42, 0], pdcR: 2 },
  hierba: { n: 7600, zonas: [[-9.1, 9.1, 1.82, 2.13, 0], [-9.1, 9.1, 1.82, 2.13, 0], [-8.1, -5.2, 0.42, 0.6, 2.82], [5.2, 8.1, 0.42, 0.6, 2.82], [-9, 9, 0.35, 1.9, 0], [-9, 9, 0.35, 1.9, 0], [-9, 9, -0.9, 0.3, 0], [-9, -3, -6, -0.8, 0], [3, 9, -6, -0.8, 0], [-3, 3, -6, -3.6, 0], [-8.1, -5.2, -3.6, 0.5, 2.85], [5.2, 8.1, -3.6, 0.5, 2.85]], alt: (x, z) => z < -3 ? 0.42 * Math.exp(-(((z + 5.6) / 1.3) ** 2)) : z > 1.84 ? -(z - 1.84) * 1.25 : 0, c1: [0.045, 0.11, 0.014], c2: [0.36, 0.52, 0.075] },
  aves: 5,
  nubes: 0.03,
  musica: "lagos",
  polvo: [0.42, 0.46, 0.3],
  modelos: ["cuelebre"],
  cosas: cuelebreDibuja,
  tic(e, M) {
    if (!M.empezado || M.fin) {
      if (e.cue) {
        e.t++;
        cuelebreTic(e, M);
        e.t--;
      }
      return;
    }
    cuelebreTic(e, M);
  },
  suceso(e, J, v) {
    const f = J.fx, a = -4.9;
    if (v.n === "cueAviso") {
      J.ui?.aviso("¡Algo se mueve en el lago!");
      J.S?.toca("temblor", { k: 0.5 });
      f.sacude(0.3);
    } else if (v.n === "cueBurbuja") {
      for (let i = 0; i < 6; i++) f.p(v.x + rnd(-1.8, 1.8), a, -9.5 + rnd(-1, 1), rnd(-0.6, 0.6), rnd(0.6, 2.4), 0, rnd(0.6, 1.1), 0.3, rnd(0.7, 1.3), rnd(4) | 0, 0, [2.2, 2.4, 2.4], 0.6, { in: 0.2, rot: rnd(6) });
      f.sacude(0.05);
    } else if (v.n === "cueSale") {
      for (let i = 0; i < 120; i++) {
        const b = rnd(6.28), q2 = rnd(1, 6);
        f.p(v.x + Math.cos(b) * 0.8, a, -9.4 + S(b) * 0.8, Math.cos(b) * q2, rnd(4, 15), S(b) * q2, rnd(0.7, 1.5), rnd(0.12, 0.35), 0.08, 10, 0.4, [2.4, 3, 3.1], 0.9, { g: -12, fr: 0.5 });
      }
      for (let i = 0; i < 16; i++) f.p(v.x + rnd(-1.6, 1.6), a + 0.4, -9.2, rnd(-2, 2), rnd(2, 8), 0, rnd(0.8, 1.5), 0.9, rnd(2, 3.4), rnd(4) | 0, 0, [2.6, 2.8, 2.8], 0.5, { fr: 1.4, rot: rnd(6), in: 0.08 });
      f.sacude(0.6);
      J.S?.toca("chapuzon", { x: v.x });
    } else if (v.n === "cueRuge") {
      J.S?.toca("cuelebre", { x: v.x });
      J.S?.dice("jefe", 2, 0.9);
      f.onda(v.x, v.y, 0.045, 11, 0.9);
      f.sacude(0.55);
      J.ui?.aviso("¡El Cuélebre!");
    } else if (v.n === "cueMira") {
      f.p(v.x, v.y - 0.6, 0.4, 0, 0, 0, 0.55, 1.7, 0.9, 7, 1, [9, 2.2, 0.6], 0.9, { asp: 1 });
      f.p(v.x, v.y - 0.6, 0.4, 0, 0, 0, 0.55, 0.5, 1.9, 7, 1, [9, 2.2, 0.6], 0.7);
      J.S?.toca("carga");
    } else if (v.n === "cueMuerde") {
      f.estrella(v.x, v.y, 2.2, [8, 7, 5], 0.2, 5);
      f.agua(v.x, v.y, 26, 8);
      f.polvo(v.x, v.y - 0.7, 12, [0.42, 0.46, 0.3], 5, 0.8);
      f.sacude(0.6);
      J.S?.toca("mordisco", { x: v.x });
      J.S?.toca("golpe", { x: v.x, k: 0.7 });
    }
  }
};
DEF.urriellu = {
  nombre: "Picu Urriellu",
  sitio: "La cumbre al ponerse el sol",
  plats: [{ x0: -8.55, x1: 8.55, y: 0, alto: 9 }, { x0: -7.35, x1: -3.3, y: 2.6, pasa: 1 }, { x0: 3.15, x1: 7.2, y: 2.9, pasa: 1 }, { x0: -1.95, x1: 1.95, y: 5.45, pasa: 1 }],
  zona: { x0: -21, x1: 21, y0: -9, y1: 16 },
  sol: { d: n3([-0.52, 0.24, 0.82]), c: [12.6, 7.5, 3.5] },
  foco: { d: n3([0.6, 0.3, 0.74]), c: [2, 2.4, 3.4] },
  rim: { d: n3([0.5, 0.45, -0.74]), c: [4, 5, 8] },
  nie: [0.95, 0.62, 0.52, 0.03],
  nieY: [-7.2, 0.55],
  rayos: 0,
  suave: [1.6, 0.2, 1],
  amb: 0.62,
  grado: { exp: 0.52, brillo: 0.055, um: 3, sat: 1.16, con: 1.17, vin: 0.32, som: [0, 0, 0.016], lift: [0, 0, 3e-3], gai: [1.02, 0.99, 1], pdc: [60, 700, 0.4, 0], pdcR: 1.8 },
  precip: { nieve: 1, n: 520, vel: 1.1, viento: 0.5, empuje: 11, largo: 0.1, grosor: 0.02, caja: [14, 9, -9, 8], color: [1.9, 1.7, 1.7, 0.85] },
  bandera: [[7.35, 9.9, -4.3, 2.1, 0, 7.3]],
  aves: 2,
  nubes: 0.06,
  musica: "urriellu",
  polvo: [1.25, 1.2, 1.25],
  tic(e, M) {
    if (e.t % 26 === 0) M.ev("nubeBaja");
    if (!M.empezado || M.fin) {
      M.viento = 0;
      e.vientoV = (e.vientoV || 0) * 0.97;
      return;
    }
    const c = e.t % 1380;
    if (c === 960) {
      e.lado = Math.random() < 0.5 ? -1 : 1;
      M.ev("vientoAviso", { s: e.lado });
    }
    let k = 0;
    if (c > 1020 && c < 1290) {
      k = Math.min(1, (c - 1020) / 50) * Math.min(1, (1290 - c) / 50);
      if (c % 40 === 0) M.ev("racha", { s: e.lado, k });
      if (c % 2 === 0) M.ev("ventisca", { s: e.lado, k });
    }
    M.viento = k * (e.lado || 1) * 6e-3;
    e.vientoV = (e.lado || 1) * k;
  },
  suceso(e, J, v) {
    const f = J.fx;
    if (v.n === "nubeBaja") {
      const s = Math.random() < 0.5 ? -1 : 1;
      f.p(rnd(-15, 15), rnd(-8.6, -6.2), rnd(-8, 1), 0.5 + (e.vientoV || 0) * 5, 0.05, 0, rnd(5, 8), rnd(2.4, 3.6), rnd(3.6, 5.2), rnd(4) | 0, 0, [1.7, 1.2, 1.15], 0.22, { in: 0.35, rot: rnd(6), vr: rnd(-0.08, 0.08) });
    } else if (v.n === "vientoAviso") {
      J.ui?.aviso(v.s > 0 ? "¡Ventisca hacia la derecha!" : "¡Ventisca hacia la izquierda!");
      J.S?.toca("viento", { k: 1 });
    } else if (v.n === "racha") J.S?.toca("viento", { k: v.k * 0.7 });
    else if (v.n === "ventisca") {
      const x = J.cam.x - v.s * 12;
      for (let i = 0; i < 2; i++) f.p(x + rnd(-2, 2), J.cam.y + rnd(-6, 6), rnd(-3, 4), v.s * rnd(16, 26), rnd(-1.5, 0.5), 0, rnd(0.7, 1.1), rnd(0.5, 1.2), rnd(1.5, 2.8), rnd(4) | 0, 0, [2.2, 1.9, 1.95], 0.16 * v.k, { in: 0.15, rot: rnd(6), asp: 2.4 });
    }
  }
};

// ../folixa/web/js/armonicos.js
var SH = {
  cudillero: [0.3769, 0.2485, 0.4042, 0.2387, 0.1407, 0.2941, -0.0296, 93e-4, 0.0936, 0.0553, 0.0181, 0.015, 0.0155, 37e-4, 49e-4, -35e-4, 34e-4, 0.0143, 0.0201, 0.0161, 3e-3, -31e-4, -27e-4, -24e-4, 0.0362, 0.0297, 0.0159],
  mina: [0.0936, 0.0516, 0.0259, -0.0101, -55e-4, -22e-4, -0.1259, -0.0639, -0.0241, 52e-4, 31e-4, 11e-4, -45e-4, -25e-4, -9e-4, 0.0159, 77e-4, 27e-4, 0.0234, 0.0123, 6e-3, -54e-4, -33e-4, -11e-4, 82e-4, 43e-4, 19e-4],
  lagos: [2.0933, 2.2903, 2.4419, 0.784, 0.885, 1.2472, 0.9507, 0.8439, 0.6887, 1.3109, 1.0667, 0.8219, 0.3995, 0.336, 0.2636, 0.3201, 0.2861, 0.2482, 0.0225, 0.0403, 0.0437, 1.0651, 0.8525, 0.556, 0.6748, 0.6152, 0.4562],
  urriellu: [1.8625, 1.3888, 1.2985, -0.2595, 0.1216, 0.4289, -0.1109, -13e-4, 0.0638, -0.1773, -0.0924, -0.0526, -0.1488, -0.0833, -0.05, -0.0612, -0.0334, -0.036, 0.0294, 0.0242, 0.0115, 0.3049, 0.1642, 0.0987, 0.4381, 0.2864, 0.1707],
  uvieu: [0.221, 0.1908, 0.2102, 0.0519, 0.0688, 0.1154, -0.0976, -0.0547, -0.022, 0.048, 0.051, 0.0601, 0.0211, 0.0255, 0.035, -0.0191, -0.0223, -0.0291, 0.0263, 0.0132, 19e-4, -0.0367, -0.0361, -0.0387, 0.038, 0.0305, 0.0279],
  gijon: [5.0856, 2.8956, 1.5395, -2.7288, -1.1712, -0.0518, -3.5343, -1.3657, -0.2513, -0.7553, -0.2996, -0.0667, 0.3199, 0.1011, 55e-4, 1.5838, 0.5129, 0.0277, 0.7936, 0.3281, 0.0692, 1.1722, 0.4683, 0.1035, -0.3197, -0.0846, -41e-4]
};

// ../folixa/web/js/vida.js
var TAU2 = Math.PI * 2;
var HZ = new Float32Array(NP);
var AM = new Float32Array(NP);
var RE = new Float32Array(NP);
var CA = [];
var muelle = (is, f, z, r) => {
  for (const i of is) {
    HZ[i] = f;
    AM[i] = z;
    RE[i] = r;
    CA.push(i);
  }
};
muelle([0, 1, 2], 7, 0.5, 1.2);
muelle([3, 4, 5], 7, 0.55, 1.2);
muelle([6, 7, 8], 5.5, 0.42, 1.25);
muelle([9, 10, 11], 4.6, 0.36, 0.7);
muelle([12, 13, 14], 7.5, 0.48, 1.25);
muelle([16, 17], 8.5, 0.5, 1.25);
muelle([20, 21, 22], 5.6, 0.4, 1);
muelle([24, 25], 5, 0.4, 0.6);
muelle([40, 41], 9, 0.7, 1);
muelle([44], 6.5, 0.26, 1.1);
var MIRA = { quieto: 1, anda: 1, dash: 0.6, corre: 0.6, derrapa: 0.8, agacha: 0.9, aire: 0.9, impulso: 0.8, aterriza: 0.9, escudo: 0.8, prepara: 0.8, entrada: 0.8, renace: 0.8, ataque: 0.35, sujeta: 0.4 };
var LIBRE2 = /* @__PURE__ */ new Set(["quieto", "anda", "agacha", "entrada", "renace", "escudo", "dash", "corre", "derrapa", "prepara", "ataque"]);
var Vida = class {
  constructor(l) {
    this.V = new Float32Array(NP);
    this.y = new Float32Array(NP);
    this.v = new Float32Array(NP);
    this.x = new Float32Array(NP);
    this.t = -1;
    this.gi = 0;
    this.mira = l.mira;
    this.lx = this.ly = this.lk = 0;
    this.ax = 0;
    this.vx = 0;
    this.re = rnd(9);
    this.fa = rnd(99);
    this.yaw = 22;
  }
  // empujones: un golpe, un bloqueo, una caída… mueven los muelles, no la pose
  empuja(tipo2, k = 1, d = -1) {
    const v = this.v;
    k = Math.min(k, 1.6);
    switch (tipo2) {
      case "golpe":
        v[6] += d * 420 * k;
        v[9] -= d * 520 * k;
        v[10] += rnd(-420, 420) * k;
        v[7] += rnd(-360, 360) * k;
        v[8] += rnd(-260, 260) * k;
        v[0] += d * 1.6 * k;
        v[1] -= 1.1 * k;
        v[44] -= 1.7 * k;
        v[12] -= d * 5 * k;
        v[20] -= d * 6 * k;
        v[21] += 4 * k;
        break;
      case "pega":
        v[6] += 170 * k;
        v[0] -= 0.9 * k;
        v[9] += 210 * k;
        v[44] += 0.7 * k;
        break;
      case "bloquea":
        v[6] -= 260 * k;
        v[1] -= 0.9 * k;
        v[0] -= 1 * k;
        v[9] -= 160 * k;
        break;
      case "aterriza":
        v[1] -= 2.3 * k;
        v[44] -= 1.9 * k;
        v[6] += 190 * k;
        v[9] += 240 * k;
        v[13] -= 5 * k;
        v[21] -= 5 * k;
        break;
      case "salta":
        v[44] += 1.7 * k;
        v[9] += 150 * k;
        break;
    }
  }
  reinicia(A2) {
    this.y.set(A2);
    this.x.set(A2);
    this.v.fill(0);
    this.gi = 0;
  }
  muelles(P2, dt) {
    const { x, y, v } = this, seg = dt / 60, n = Math.max(1, Math.ceil(dt)), h = seg / n;
    for (const i of CA) {
      const w = TAU2 * HZ[i], k1 = 2 * AM[i] / w, k2 = 1 / (w * w), k3 = RE[i] * AM[i] / w, d = lim((P2[i] - x[i]) / seg, -4e3, 4e3), kk = Math.max(k2, h * h * 0.5 + h * k1 * 0.5, h * k1);
      let a = y[i], b = v[i];
      for (let j = 0; j < n; j++) {
        a += h * b;
        b += h * (P2[i] + k3 * d - a - k1 * b) / kk;
      }
      y[i] = a;
      v[i] = b;
      x[i] = P2[i];
    }
  }
  // pose dictada por el director de cine: solo muelles
  plano(P2, T3, corte) {
    if (corte || T3 < this.t || T3 - this.t > 14) this.reinicia(P2);
    else if (T3 > this.t) this.muelles(P2, T3 - this.t);
    this.t = T3;
    const V3 = this.V;
    V3.set(P2);
    for (const i of CA) V3[i] = P2[i] + (this.y[i] - P2[i]) * 0.9;
    return V3;
  }
  // A: pose de la simulación · T: tiempo en fotogramas, con decimales · → pose para dibujar
  aplica(l, A2, T3, rivales2, menu) {
    const V3 = this.V, { y, v, x } = this;
    let dt = T3 - this.t;
    if (this.t < 0 || dt < -0.5 || dt > 14) {
      this.t = T3;
      dt = 0;
      this.reinicia(A2);
      this.mira = l.mira;
    }
    if (dt < 0) dt = 0;
    if (l.paro > 0) {
      this.t = T3;
      dt = 0;
    }
    this.t = T3;
    const est = l.est, seg = dt / 60;
    if (l.mira !== this.mira) {
      this.mira = l.mira;
      if (LIBRE2.has(est)) {
        this.gi = 1;
        this.giV = est === "ataque" || est === "prepara" || est === "dash" ? 1 / 4 : 1 / 7;
      }
    }
    if (this.gi > 0) this.gi = Math.max(0, this.gi - dt * this.giV);
    const g2 = this.gi * this.gi * (3 - 2 * this.gi);
    this.yaw = 22 + 132 * g2;
    const P2 = this.P || (this.P = new Float32Array(NP));
    P2.set(A2);
    const vx = l.vx * l.mira, vy = l.vy, kx = l.kx * l.mira, sue = l.suelo;
    if (dt > 0) {
      const a = (vx - this.vx) / dt;
      this.vx = vx;
      this.ax += (a - this.ax) * Math.min(1, 0.22 * dt);
    }
    const can = lim((l.pct - 45) / 90, 0, 1), libre = est === "quieto" || est === "anda" || est === "escudo" || est === "agacha" || est === "entrada";
    this.re += seg * mez(0.3, 0.85, can);
    const re = Math.sin(this.re * TAU2), ti = T3 / 60 + this.fa;
    if (sue && est !== "ataque") {
      P2[3] += lim(this.ax * 900, -15, 13);
      P2[6] += lim(this.ax * 520, -10, 9);
    }
    if (libre) {
      P2[6] += can * 6 + re * (0.7 + 2.6 * can);
      P2[9] += can * 3 - re * 1.4 * can;
      P2[1] += -0.02 * can + re * 7e-3 * (0.4 + can);
      P2[13] += re * 0.022 * (0.4 + can);
      P2[21] += re * 0.022 * (0.4 + can);
      P2[40] += can * (0.1 + 0.14 * re);
      P2[41] += 0.35 * can;
    }
    if (est === "quieto" || est === "entrada") {
      const a = Math.sin(ti * 0.9), b = Math.sin(ti * 0.53 + 1.7);
      P2[0] += 0.018 * a;
      P2[5] += 1.5 * a;
      P2[8] -= 2 * a;
      P2[4] += 3 * b;
      P2[10] += 4 * Math.sin(ti * 0.71) * (menu ? 2 : 1);
      P2[9] += 2 * Math.sin(ti * 1.13);
    }
    if (!sue && (est === "aire" || est === "sinfuerza")) {
      P2[3] += lim(vx * 55, -10, 12);
      const c = lim(-vy * 1.5, -0.16, 0.34);
      P2[13] += c;
      P2[21] += c;
      P2[14] += Math.abs(c) * 0.4;
      P2[22] += Math.abs(c) * 0.4;
    }
    if (est === "vuelo") {
      const a = lim((kx + vx) * 1.15, -0.42, 0.42), b = lim((l.ky + vy) * 1.15, -0.42, 0.42);
      P2[12] -= a;
      P2[13] -= b;
      P2[20] -= a;
      P2[21] -= b;
      P2[28] -= a * 0.7;
      P2[34] -= a * 0.7;
      P2[9] += a * 40;
      P2[44] += lim(Math.hypot(kx + vx, l.ky + vy) * 0.32, 0, 0.11);
    }
    if (!sue && est === "aire") P2[44] += lim(Math.abs(vy) * 0.22, 0, 0.05);
    let bx = 0, by = 0, qu = 0;
    const k = MIRA[est] || 0;
    if (k > 0 && !menu) {
      let m2 = 1e9, r = null;
      for (const o of rivales2) if (o !== l && o.equipo !== l.equipo && o.est !== "muerto") {
        const q2 = Math.hypot(o.x - l.x, o.y - l.y);
        if (q2 < m2) {
          m2 = q2;
          r = o;
        }
      }
      if (r) {
        const dx = (r.x - l.x) * l.mira, dy = r.y + r.modelo.alto * 0.72 * r.esc - l.y - l.modelo.alto * 0.86 * l.esc;
        if (dx > -0.3) {
          bx = lim(-Math.atan2(dy, Math.max(dx, 0.7)) * 180 / Math.PI, -42, 38);
          by = -4;
        } else {
          by = 62;
          bx = lim(-Math.atan2(dy, Math.max(-dx, 0.7)) * 180 / Math.PI, -30, 26) * 0.7;
        }
        qu = k;
      }
    }
    const s = Math.min(1, dt * 0.16);
    this.lx += (bx - this.lx) * s;
    this.ly += (by - this.ly) * s;
    this.lk += (qu - this.lk) * s;
    P2[9] += this.lx * 0.62 * this.lk;
    P2[10] += this.ly * this.lk;
    P2[6] += this.lx * 0.14 * this.lk;
    P2[7] += this.ly * 0.22 * this.lk;
    P2[43] += lim(this.ly * 0.012, -0.5, 0.8) * this.lk + (libre ? 0.22 * Math.sin(ti * 0.83) * Math.sin(ti * 2.1) : 0);
    if (dt > 0) this.muelles(P2, dt);
    let cu = 1, br = 0.85, ar = 0.75;
    if (est === "ataque" && l.mv) {
      const m2 = l.mv, e = l.t;
      if (e >= m2.s - 3 && e <= m2.s + m2.a) {
        br = ar = 0.12;
        cu = 0.55;
      }
    } else if (est === "agarra" || est === "sujeta" || est === "preso" || est === "borde" || est === "sube") {
      br = ar = 0.1;
      cu = 0.5;
    } else if (est === "suelo" || est === "levanta" || est === "rueda") {
      br = ar = cu = 0.35;
    }
    V3.set(P2);
    for (const i of CA) {
      const w = i >= 16 && i < 18 ? ar : i >= 12 && i < 15 || i >= 20 && i < 26 ? br : cu;
      V3[i] = P2[i] + (y[i] - P2[i]) * w;
    }
    V3[1] = Math.max(V3[1], -0.52);
    V3[44] = lim(V3[44], -0.24, 0.3);
    V3[40] = lim(V3[40], 0, 1.15);
    return V3;
  }
};

// ../folixa/web/js/cine.js
var E2 = { l: (t) => t, s: (t) => t * t * (3 - 2 * t), o: (t) => 1 - (1 - t) ** 3, i: (t) => t * t * t, b: (t) => 1 + 2.9 * (t - 1) ** 3 + 1.9 * (t - 1) ** 2 };
var n32 = (v) => {
  const l = Math.hypot(...v);
  return v.map((x) => x / l);
};
var plana = (c, k = 1) => {
  const a = new Float32Array(27);
  for (let i = 0; i < 3; i++) {
    a[i] = c[i] * k;
    a[3 + i] = c[i] * k * 0.35;
  }
  return a;
};
var FS_CIELO2 = RUI + `in vec2 v;out vec4 o;uniform mat4 uInv;uniform vec3 uCam;uniform float uT,uK,uM;uniform int uQ;
float cresta(float a,float k,float s){return (fb(vec2(a*k+s,s))-.5)*.55+(1.-abs(vn(vec2(a*k*2.3+s,3.))*2.-1.))*.20;}
void main(){vec4 h=uInv*vec4(v*2.-1.,1.,1.);vec3 d=normalize(h.xyz/h.w-uCam);float az=atan(d.x*uM,-d.z),el=asin(clamp(d.y,-1.,1.));vec3 c=vec3(0);
if(uQ==0){   // Covadonga: peñas a contraluz y la luz que se abre arriba
c=mix(vec3(1.9,.86,.26),vec3(.16,.13,.30),smoothstep(-.10,.95,el));vec2 q=vec2(az,el-1.05);float r=length(q),a=atan(q.x,-q.y);float ra=pow(vn(vec2(a*5.,uT*.35)),2.)*.8+pow(vn(vec2(a*13.+4.,uT*.6)),3.)*.9;c+=vec3(3.4,2.2,.8)*ra*exp(-r*1.05)*(.35+uK);c+=vec3(6.,4.4,1.8)*exp(-r*r*7.)*(.35+uK);
float nb=fb(vec2(az*2.2+uT*.05,el*4.5));c=mix(c,vec3(2.2,1.25,.55)*(.35+nb),smoothstep(.48,.80,nb)*.62*smoothstep(-.05,.35,el));
for(int i=0;i<3;i++){float f=float(i);float y=cresta(az,1.3+f*.7,f*7.3)*(1.15-f*.18)+.26-f*.20;float m=smoothstep(.004,-.004,el-y);c=mix(c,mix(vec3(.62,.30,.20),vec3(.045,.030,.050),(f+1.)/3.)*(1.+.7*exp(-abs(el-y)*20.)),m);}}
else if(uQ==1){   // la fonte: agua por dentro
c=mix(vec3(.004,.05,.09),vec3(.12,.95,1.05),smoothstep(-.7,1.1,el));vec2 q=vec2(az,el-1.25);float a=atan(q.x,-q.y),r=length(q);float ra=pow(vn(vec2(a*7.,uT*.5)),2.2)+.6*pow(vn(vec2(a*17.,uT*.8)),3.);c+=vec3(.35,1.7,1.8)*ra*exp(-r*.9)*(.5+uK);
vec2 p=vec2(az,el)*7.;float w=0.;for(int i=0;i<3;i++){p+=vec2(sin(p.y*1.3+uT*1.1),cos(p.x*1.2-uT*.9));w+=pow(1.-abs(sin(p.x+p.y*.7)),7.);}c+=vec3(.10,.55,.6)*w*.22;c+=vec3(.2,1.1,1.2)*uK*exp(-el*el*3.);}
else if(uQ==2){   // la galería: carbón, polvo y, al final, fuego
float n=fb(vec2(az*5.,el*5.));c=vec3(.010,.009,.010)+vec3(.05,.04,.035)*pow(n,3.)*2.;float en=smoothstep(.05,0.,abs(fract(az*1.6+.5)-.5)-.055)*.6;c+=vec3(.035,.018,.008)*en;
float r=length(vec2(az,el*1.2));float f=fb(vec2(az*3.,el*3.-uT*1.4)+fb(vec2(az*7.+uT,el*7.))*1.2);float b=uK*1.75-r+.75*(f-.5);float g=fb(vec2(az*8.-uT*.3,el*8.-uT*2.2)+f*2.);vec3 fu=mix(vec3(.55,.035,.004),vec3(2.5,.72,.09),smoothstep(.0,.60,b));fu=mix(fu,vec3(4.6,2.7,.95),smoothstep(.75,1.55,b));fu*=mix(.10,1.45,smoothstep(.28,.72,.55*f+.45*g));c=mix(c,fu,smoothstep(-.03,.14,b)*step(.001,uK));c+=vec3(.55,.16,.03)*uK*exp(-r*1.4);}
else if(uQ==3){   // cocina patas arriba: azulejos que giran
float r=length(vec2(az,el)),a=atan(az,el)+r*1.2-uT*.7*(1.+uK);vec2 g=vec2(a*2.546,log(r+.02)*3.2-uT*2.2);vec2 f=abs(fract(g)-.5);float k=mod(floor(g.x)+floor(g.y),2.);c=mix(vec3(.95,.10,.09),vec3(1.35,1.18,.92),k);c*=.55+.45*smoothstep(.5,.40,max(f.x,f.y));c*=mix(.20,1.05,smoothstep(.02,1.1,r));c+=vec3(1.4,.35,.2)*exp(-r*2.6)*(.3+uK);}
else if(uQ==4){   // la tormenta por dentro
float n=fb(vec2(az*2.6+uT*.55,el*3.4-uT*.10)+fb(vec2(az*4.-uT*.4,el*5.))*1.1),m=fb(vec2(az*6.-uT*.9,el*8.));c=mix(vec3(.018,.026,.055),vec3(.20,.26,.42),smoothstep(.30,.85,n))*(.55+.7*m);float t0=floor(uT*7.),q=h21(vec2(t0,2.)),fl=step(.62-.35*uK,q)*(1.-fract(uT*7.));vec2 p0=vec2(h21(vec2(t0,5.))-.5,h21(vec2(t0,9.))*.7-.1)*vec2(1.8,1.);float r=length(vec2(az,el)-p0);c+=vec3(.75,1.25,2.9)*fl*exp(-r*2.6)*(.20+n*1.7);
float x=az-p0.x-(fb(vec2(el*7.,t0))-.5)*.55;c+=vec3(4.,6.6,13.)*fl*exp(-abs(x)*105.)*step(p0.y-1.4,el)*uK;float ll=vn(vec2(az*95.+el*22.,el*3.4+uT*15.));c+=vec3(.16,.22,.34)*smoothstep(.80,.98,ll)*.55;}
else{   // el monte nevado y la luna de invierno
c=mix(vec3(.16,.24,.44),vec3(.008,.014,.045),smoothstep(-.1,.95,el));vec2 q=vec2(az,el-.42);float r=length(q);float cr=fb(q*9.);c+=vec3(.42,.55,.85)*exp(-max(r-.30,0.)*3.6);c=mix(c,vec3(2.5,2.65,2.85)*(.62+.55*cr),smoothstep(.305,.295,r));float nb=fb(vec2(az*2.+uT*.04,el*6.));c=mix(c,vec3(.10,.13,.24),smoothstep(.50,.8,nb)*.7);
for(int i=0;i<4;i++){float f=float(i),k=13.-f*2.6,m=0.,ni=0.;for(int j=0;j<2;j++){float x=az*k+f*3.7+float(j)*.5,id=floor(x)+float(j)*57.,h0=h21(vec2(id,f)),hh=.26+.34*h0,ba=-.34-f*.10,hr=(el-ba)/hh,fx=abs(fract(x)-.5+.12*(h0-.5))*2.;float pis=fract(hr*(7.+3.*h0)),w=(1.-hr)*(.62+.38*(1.-pis))*.92+.03*vn(vec2(el*160.,az*160.));float q=smoothstep(.0,.05,w-fx)*step(hr,1.);m=max(m,max(q,step(el,ba)));ni=max(ni,q*smoothstep(.45,.95,1.-pis)*smoothstep(.0,.4,fx/max(w,.01)));}vec3 b=mix(vec3(.13,.18,.32),vec3(.010,.016,.034),(f+1.)/4.);b+=vec3(.42,.52,.74)*ni*(.55-f*.12);c=mix(c,b,m);}}
o=vec4(c,900.);}`;
var G = {
  pelayo: {
    luz: { sol: [[-0.35, 0.86, 0.36], [15, 11, 5.4]], foco: [[0.7, 0.1, 0.7], [1.5, 1.7, 2.6]], rim: [[-0.5, 0.5, -0.7], [22, 14, 5]], sh: [[0.55, 0.42, 0.4], 1], exp: 0.62 },
    P: [
      { d: 42, c: [[0.52, 0.89, 1.46, 0.05, 0.838, 24], [0.4, 0.865, 1.16, 0.05, 0.845, 22]], p: [[0, "n12,34 R.44,-.10,-.42 W90,-4,1,1 f0,-1,1"], [0.42, "n12,34 R.44,-.10,-.42 W90,-4,1,1 f0,-1,1"], [0.62, "n-2,30 R.44,-.06,-.42 W90,-4,1,1 f0,-1,0", "o"], [1, "n-3,28 R.44,-.02,-.42 W90,-4,1,1 f0,-1,0", "s"]], ev: { 22: (c, l) => c.brillo(l, B.HEAD, [9, 7, 3]) } },
      { d: 50, q: 0, k: [0.1, 0.9], c: [[1.55, 0.13, 2.45, 0.1, 0.66, 42], [0.45, 0.05, 2.95, 0.08, 0.92, 45]], v: 5, p: [[0, "h0,-.34 H20,44 s18 n16,20 R.30,-.52,.12 W30,14,1,1 L.40,-.30,.10 f0,-1,.3"], [0.2, "h0,-.36 H22,44 s20 n16,20 R.24,-.56,.16 W20,18,1,1 L.42,-.34,.10 f0,-1,.3", "s"], [0.44, "h0,.03 H-7,30 s-12 n-24,12 R.10,.97,.06 W93,0,1,1 L.52,-.30,.34 P-.34,0,.14,0,0,40 Q.30,0,.12 f1,-1", "b"], [1, "h0,.03 H-8,28 s-13 n-26,10 R.08,.98,.06 W92,0,1,1 L.56,-.26,.36 P-.34,0,.14,0,0,40 Q.30,0,.12 f1,-1", "s"]], ev: { 21: (c, l) => {
        c.punta(l, 1.15, [12, 8.6, 3.2], 2.2);
        c.J.fx.sacude(0.5);
      } }, tic: (c, l, t) => {
        if (t > 21) c.sube([6, 4.2, 1.4], 3);
      } },
      { d: 52, q: 0, k: [0.9, 1.7], sinF: 1, c: [[0.4, -0.35, 5.6, 0, 1.55, 46], [0, -0.3, 4.5, 0, 1.72, 46]], cosas: (c, u, t) => [["cruzv", 0, 3.45 - 0.55 * u, -0.6, 0.02 * Math.sin(t * 0.1), 1.9 + 0.35 * u, -PI / 2 + Math.sin(t * 0.05) * 0.45], ...[0, 1, 2, 3, 4, 5, 6].map((i) => ["roca", (i - 3) * 0.95 + i % 2 * 0.3, 7.5 - (u * 7 + i * 1.37) % 5.2 * 2, -1.8 + i % 3 * 1.2, t * 0.07 + i, 0.75 + i % 3 * 0.3, i])], tic: (c, l, t) => {
        const f = c.J.fx, y = 3.45;
        f.p(c.x, y + c.y0, -0.9, 0, 0, 0, 1e-4, 4.6, 4, 4, 1, [2.6, 1.8, 0.6], 1);
        f.p(c.x, y + c.y0, -0.8, 0, 0, 0, 1e-4, 3.6 + Math.sin(t * 0.3) * 0.3, 3, 5, 1, [3.4, 2.5, 1], 1, { rot: t * 0.012 });
        c.sube([6, 4.2, 1.4], 2, 3);
        if (t % 5 === 0) f.sacude(0.12);
      } }
    ]
  },
  xana: {
    luz: { sol: [[0.25, 0.92, 0.3], [4.5, 11, 12]], foco: [[0.55, -0.1, 0.8], [2.2, 3.2, 3.8]], rim: [[0.4, 0.4, -0.8], [3, 16, 18]], sh: [[0.24, 0.62, 0.7], 1], exp: 0.6 },
    P: [
      { d: 42, q: 1, k: [0.1, 0.5], v: -7, c: [[0.36, 0.89, 1.5, 0.04, 0.845, 24], [0.22, 0.87, 1.16, 0.04, 0.85, 22]], p: [[0, "n10,38 f0,.3,1"], [0.46, "n8,36 f0,.2,1", "s"], [0.62, "n-3,32 f0,-.4,0", "o"], [1, "n-4,30 f.1,-.6,0", "s"]], ev: { 24: (c, l) => c.brillo(l, B.HEAD, [2, 8, 9]) }, tic: (c, l, t) => c.burbujas(2, 1) },
      { d: 56, q: 1, k: [0.4, 1], v: -10, c: [[-1.9, 0.62, 2.9, 0, 0.62, 38], [1.5, 0.42, 3.1, 0, 0.66, 38]], oy: [0, 0.42], p: [[0, "h0,-.10 H6,40 s8 n12,30 R.30,-.50,.40 L.30,-.50,.40"], [0.35, "h0,0 H-4,36 s-4 n-6,26 R.40,-.05,.72 L.40,-.05,.72 P-.10,.06,.03,50 Q.10,.14,.04,40", "s"], [0.75, "h0,0 H-12,34 s-14 n-26,20 R.20,.72,.52 L.20,.72,.52 P-.12,.08,.03,58 Q.06,.18,.04,48 f.4,-.6", "o"], [1, "h0,0 H-12,34 s-15 n-28,20 R.18,.78,.50 L.18,.78,.50 P-.12,.08,.03,58 Q.06,.18,.04,48 f.4,-.6", "s"]], tic: (c, l, t) => {
        c.cintas(t);
        c.burbujas(3, 2.2);
      } },
      { d: 44, q: 1, k: [1, 2.2], v: -6, yaw: [40, 62], c: [[2, 0.55, 2.3, 0, 0.6, 38], [1.7, 0.5, 1.7, 0.1, 0.62, 44]], oy: [0.42, 0.3], p: [[0, "h-.06,-.10 H-6,20 s-10 n-8 R-.10,.10,.40 L-.10,.10,.40 P-.20,.06,.03,50 Q.14,.10,.04,30"], [0.3, "h-.10,-.12 H-10,20 s-14 n-6 R-.24,.06,.40 L-.24,.06,.40 P-.22,.06,.03,50 Q.14,.10,.04,30 f0,-1", "s"], [0.48, "h.12,-.10 H14,10 s14 n-6 R.97,.02,-.06 L.97,.02,-.06 P-.40,.06,.03,60 Q.26,.10,.04,20 f1,-1", "i"], [1, "h.13,-.10 H15,10 s15 n-6 R.97,.0,-.06 L.97,.0,-.06 P-.40,.06,.03,60 Q.26,.10,.04,20 f1,-1", "l"]], ev: { 20: (c, l) => {
        c.J.fx.sacude(0.8);
        c.J.S?.toca("chapuzon");
      } }, tic: (c, l, t) => {
        c.burbujas(2, 2);
        if (t > 19) c.ola(l);
      } }
    ]
  },
  mineru: {
    luz: { sol: [[-0.2, 0.55, 0.8], [0.5, 0.4, 0.32]], foco: [[0.85, 0.15, 0.5], [3.4, 1.9, 0.9]], rim: [[-0.4, 0.25, -0.88], [7, 3.2, 1]], sh: [[0.1, 0.085, 0.08], 1], exp: 0.86 },
    P: [
      { d: 44, q: 2, k: [0, 0], leve: (t) => t < 14 ? 0.02 : t < 17 ? 1 : t < 21 ? 0.05 : 1, c: [[0.62, 0.8, 1.62, 0.07, 0.785, 27], [0.5, 0.79, 1.3, 0.07, 0.79, 25]], p: [[0, "n26,30 R.10,-.90,.45 W20,0,1,1 f0,-1,.5"], [0.4, "n26,30 R.10,-.90,.45 W20,0,1,1 f0,-1,.5", "s"], [0.66, "n-3,28 R.10,-.90,.45 W20,0,1,1 f0,-1,0", "o"], [1, "n-4,28 R.10,-.90,.45 W20,0,1,1 f.1,-1,0", "s"]], ev: { 14: (c) => c.J.S?.toca("chispa"), 21: (c, l) => {
        c.J.S?.toca("chispa");
        c.brillo(l, B.HEAD, [8, 6, 3.4], 0.16);
      } }, tic: (c, l, t) => c.polvillo(1) },
      { d: 46, q: 2, k: [0, 0], c: [[1.1, 0.66, 1.9, 0.24, 0.63, 33], [0.95, 0.68, 1.6, 0.26, 0.66, 31]], p: [[0, "n16,30 R.34,-.60,.20 L.60,-.05,-.20 X0,0,0,1 f0,-1,.2"], [0.5, "n12,28 R.34,-.60,.20 L.66,.10,-.24 X0,0,0,1 f0,-1,.1", "s"], [0.72, "n-2,34 R.34,-.60,.20 L.64,.12,-.22 X0,0,0,1 f.35,.4,0", "o"], [1, "n-4,38 R.34,-.60,.20 L.64,.12,-.22 X0,0,0,1 f.45,.6,.1", "s"]], cosas: (c, u, t, l) => {
        const h = c.mano(l, B.HAL, 0.06);
        return [["dinamita", (h[0] - c.x) * c.m, h[1] - c.y0 + 0.06, h[2] + 0.05, 0.15, 1.15, 0]];
      }, ev: { 6: (c) => c.J.S?.toca("mecha") }, tic: (c, l, t) => {
        c.polvillo(1);
        if (t > 6) {
          const h = c.mano(l, B.HAL, 0.06), f = c.J.fx, z = h[2] + 0.1, y = h[1] + 0.36 - t * 2e-3;
          for (let i = 0; i < 4; i++) {
            const a = rnd(6.28), q2 = rnd(0.5, 2.6);
            f.p(h[0], y, z, Math.cos(a) * q2, Math.sin(a) * q2 + 0.6, rnd(-1, 1.5), rnd(0.12, 0.35), 0.016, 4e-3, 6, 1, [14, 8, 2.4], 1, { vel: 1, asp: 3, g: -4 });
          }
          f.p(h[0], y, z, 0, 0, 0, 1e-4, rnd(0.14, 0.22), 0.1, 5, 1, [12, 8, 3], 1, { rot: rnd(6) });
          c.J.M.luces.push({ x: h[0], y, z: z + 0.25, r: 3, c: [1, 0.6, 0.25], i: rnd(0.9, 1.7) });
        }
      } },
      { d: 60, q: 2, k: [0.05, 0.92], ek: "o", yaw: [78, 78], giraS: 1, luz: { rim: [[0, 0.42, -0.9], [30, 11, 2.4]], sol: [[-0.2, 0.55, 0.8], [1.1, 0.62, 0.36]] }, c: [[0.35, 0.34, 4.1, 0.05, 0.56, 36], [0.28, 0.24, 3.1, 0.05, 0.6, 38]], anda: 0.55, p: [[0, "n6,8 f0,-1,.25"], [1, "n4,8 f0,-1,.25"]], ev: { 7: (c) => {
        c.J.fx.sacude(1);
        c.J.S?.toca("explosion", { k: 1.6 });
        c.J.M.fx.rb = 0.1;
      } }, tic: (c, l, t) => {
        c.ascuas(4);
        if (t > 6 && t % 6 === 0) c.J.fx.sacude(0.12);
      } }
    ]
  },
  trasgu: {
    luz: { sol: [[0.45, 0.55, 0.7], [9, 7.6, 6]], foco: [[-0.6, -0.35, 0.7], [2.6, 1, 0.8]], rim: [[0.3, 0.5, -0.8], [16, 5, 4]], sh: [[0.62, 0.42, 0.4], 1], exp: 0.6 },
    P: [
      { d: 42, q: 3, k: [0, 0.2], c: [[0.45, 0.5, 1.35, 0.05, 0.6, 31], [0.32, 0.54, 1.08, 0.05, 0.62, 31]], gira: 0.12, p: [[0, "n-4,24,14 f.2,-1,.2,-.9 R.16,-.80,.34"], [0.35, "n-6,30,-14 f.3,-1,.1,.9 R.16,-.80,.34", "s"], [0.55, "n-16,24,8 f1,-1,.2,0 R.16,-.76,.34 L.40,-.40,.20", "o"], [0.78, "n-12,24,-6 f.8,-1,.3,0 R.16,-.80,.34 L.40,-.44,.20", "s"], [1, "n-16,24,7 f1,-1,.3,0 R.16,-.76,.34 L.40,-.40,.20", "s"]], ev: { 14: (c, l) => c.J.S?.voz(l.id, "ri", 0) } },
      { d: 48, q: 3, k: [0.2, 0.7], c: [[0.6, 0.5, 3, 0, 0.62, 38], [-0.5, 0.66, 2.6, 0, 0.62, 40]], oy: [0, 0.75], giros: [0, 900], p: [[0, "h0,-.36 H18,30 s20 n6 R.2,-.6,.4 L.2,-.6,.4 f.6,-1"], [0.22, "h0,0 H0,0 s-6 n-8 R.5,.6,.6 L.5,.6,.6 P-.16,.10,.1,50 Q.16,.16,.1,40 f1,-1", "b"], [1, "h0,0 H0,0 s-8 n-10 R.5,.66,.6 L.5,.66,.6 P-.18,.12,.1,50 Q.18,.18,.1,40 f1,-1", "s"]], cosas: (c, u, t) => c.corro(t, u), ev: { 10: (c) => c.J.S?.toca("puf") } },
      { d: 52, q: 3, k: [0.7, 0.3], c: [[1.1, 0.4, 4.9, 0.62, 0.78, 40], [1, 0.34, 4.4, 0.62, 0.66, 38]], p: [[0, "n-34,20 f.8,.9 R.10,.70,.30 L.40,.30,.30"], [0.38, "n-30,20 f1,1 R.10,.74,.30 L.40,.34,.30", "s"], [0.52, "h-.06,-.26 H-8,20 s-6 n-4,40 R-.02,.40,.36 L.05,.40,.40 f1,1,1", "o"], [1, "h-.06,-.24 H-6,20 s-6 n-2,44 R-.02,.42,.36 L.05,.42,.40 f.9,1,.5", "s"]], cosas: (c, u, t) => {
        const k = lim(u / 0.46, 0, 1), y = u < 0.46 ? mez(8, 0.8, k * k) : 0.8 + Math.abs(Math.sin((u - 0.46) * 16)) * 0.16 * Math.exp(-(u - 0.46) * 9);
        return [["pote", 1.75, y, 0, 0.12 * Math.sin(t * 0.5) * Math.exp(-Math.max(0, u - 0.46) * 6), 1.75, 0.5], ...c.corro(t, u, 1).slice(0, 5)];
      }, ev: { 24: (c) => {
        c.J.fx.sacude(1.2);
        c.J.S?.toca("campana");
        c.J.S?.toca("temblor");
        c.J.fx.polvo(c.x + c.m * 1.75, c.y0, 26, [0.8, 0.6, 0.5], 6, 0.8, 0.9, 0.5);
        c.J.M.fx.rb = 0.08;
      } } }
    ]
  },
  nuberu: {
    luz: { sol: [[0.3, 0.85, 0.42], [3.4, 4.6, 7.6]], foco: [[0.7, 0, 0.7], [0.9, 1.2, 2.1]], rim: [[-0.35, 0.5, -0.8], [9, 14, 26]], sh: [[0.2, 0.26, 0.42], 1], exp: 0.72 },
    P: [
      { d: 42, q: 4, k: [0.1, 0.3], v: 4, c: [[0.62, 0.68, 1.62, 0.08, 0.72, 26], [0.46, 0.675, 1.26, 0.08, 0.725, 24]], leve: (t) => t < 20 ? 0.02 : t < 24 ? 2 : 1, p: [[0, "n34,24 R.40,-.24,.42 W86,4,1,1 f0,-1,1"], [0.42, "n34,24 R.40,-.24,.42 W86,4,1,1 f0,-1,1", "s"], [0.64, "n-4,26 R.40,-.22,.42 W86,4,1,1 f0,-1,0", "o"], [1, "n-6,26 R.40,-.22,.42 W86,4,1,1 f.2,-1,0", "s"]], ev: { 20: (c) => {
        c.relampago(1);
        c.J.S?.toca("trueno", { k: 0.5 });
      } } },
      { d: 50, q: 4, k: [0.3, 0.8], v: 9, c: [[1.6, 0.1, 2.4, 0.08, 0.6, 42], [0.6, 0.05, 2.9, 0.06, 0.78, 44]], p: [[0, "h0,-.30 H18,40 s16 n14,24 R.34,-.40,.16 W84,14,1,1 L.44,-.42,.16 f0,-1"], [0.22, "h0,-.32 H20,40 s18 n14,24 R.30,-.46,.18 W80,16,1,1 L.44,-.44,.16 f0,-1", "s"], [0.44, "h0,.03 H-7,30 s-12 n-22,14 R.12,.72,.08 W92,0,1,1 L.46,.30,.62 X0,0,0,0 f1,-1", "b"], [1, "h0,.03 H-8,28 s-13 n-24,12 R.10,.76,.08 W91,0,1,1 L.44,.36,.64 X0,0,0,0 f1,-1", "s"]], ev: { 21: (c, l) => {
        const p = c.puntaDe(l, 1.05);
        c.J.fx.rayo(p[0], p[1], p[1] + 7, 1.6);
        c.relampago(1.4);
        c.J.fx.sacude(0.8);
        c.J.S?.toca("rayo", { k: 1 });
      }, 33: (c, l) => {
        const p = c.puntaDe(l, 1.05);
        c.J.fx.rayo(p[0], p[1], p[1] + 7, 1.1, p[0] + 1.6);
        c.relampago(0.8);
        c.J.S?.toca("chispa");
      } }, tic: (c, l, t) => {
        if (t > 21) {
          const p = c.puntaDe(l, 1.05);
          c.J.fx.p(p[0], p[1], p[2], 0, 0, 0, 1e-4, rnd(0.7, 1.2), 1, 5, 1, [5, 8, 16], 1, { rot: rnd(6) });
          c.J.M.luces.push({ x: p[0], y: p[1], z: 0.6, r: 6, c: [0.5, 0.7, 1], i: rnd(10, 26) });
        }
      } },
      { d: 48, q: 4, k: [1, 1.6], v: 12, c: [[2.2, 0.05, 6.4, 0, 1.15, 40], [1.4, 0, 5.2, 0, 1.05, 42]], oy: [1.1, 1.5], p: [[0, "h0,0 H-6,26 s-10 n-10,16 R.30,.60,.60 W70,20,1,1 L.30,.60,.60 X0,0,0,0 P-.14,.06,.08,50 Q.12,.12,.08,40 f1,-1"], [1, "h0,0 H-8,26 s-12 n-12,16 R.24,.72,.56 W80,16,1,1 L.24,.72,.56 X0,0,0,0 P-.14,.06,.08,50 Q.12,.12,.08,40 f1,-1", "s"]], tic: (c, l, t) => {
        c.nubes(l);
        if (t % 7 === 2) {
          const x = c.x + rnd(-4.5, 4.5);
          c.J.fx.rayo(x, c.y0 - 2.4, c.y0 + 7, rnd(0.7, 1.5));
          c.relampago(rnd(0.4, 1));
          c.J.fx.sacude(0.25);
          if (t % 14 === 2) c.J.S?.toca("rayo", { k: rnd(0.4, 1) });
        }
      } }
    ]
  },
  osu: {
    luz: { sol: [[-0.45, 0.62, 0.62], [4.2, 4.8, 6.4]], foco: [[0.75, 0.1, 0.6], [3, 2.2, 1.5]], rim: [[0.25, 0.55, -0.8], [15, 18, 26]], sh: [[0.26, 0.31, 0.44], 1], exp: 0.74 },
    P: [
      { d: 42, q: 5, k: [0, 0], c: [[0.95, 0.76, 1.95, 0.16, 0.755, 28], [0.8, 0.755, 1.6, 0.16, 0.76, 27]], p: [[0, "n10,34 f.1,-1,1"], [0.4, "n10,34 f.15,-1,1", "s"], [0.6, "n-2,32 f.35,-1,0", "o"], [1, "n-6,30 f.75,-1,0", "s"]], ev: { 20: (c, l) => {
        c.J.S?.toca("rugido", { l, k: 0.6 });
      } }, tic: (c, l, t) => {
        c.nieve(2);
        if (t > 20) c.vaho(l, 2);
      } },
      { d: 48, q: 5, k: [0, 0], v: 3, c: [[1.7, 0.08, 2.9, 0.15, 0.42, 42], [0.9, 0.03, 3.4, 0.05, 0.72, 44]], p: [[0, "h.16,-.46 H58,34 s16 n-40,20 R.66,-.72,.24 L.66,-.72,.24 P-.44,0,.12,20,0,40 Q-.10,0,.14,10 f.4,-1"], [0.22, "h.14,-.48 H62,34 s18 n-42,20 R.66,-.70,.24 L.66,-.70,.24 P-.44,0,.12,20,0,40 Q-.10,0,.14,10 f.3,-1", "s"], [0.56, "h0,.02 H-8,30 s-12 n-18,18 R.42,.62,.62 L.42,.62,.62 P-.34,0,.14,0,0,40 Q.34,0,.14 f.9,-1", "b"], [1, "h0,.02 H-10,28 s-14 n-20,16 R.36,.72,.60 L.36,.72,.60 P-.34,0,.14,0,0,40 Q.34,0,.14 f1,-1", "s"]], ev: { 26: (c) => {
        c.J.fx.sacude(0.5);
        c.J.S?.toca("pisoton");
      } }, tic: (c) => c.nieve(3) },
      { d: 50, q: 5, k: [0, 0], v: 5, yaw: [70, 74], c: [[0.3, 0.66, 3.7, 0, 0.74, 40], [0.15, 0.74, 2.9, 0, 0.79, 50]], centro: 1, escala: [1, 1.22], p: [[0, "h-.06,-.10 H-14,10 s-14 n-24 R.10,.30,.60 L.10,.30,.60 f.1,-1,.5"], [0.26, "h-.08,-.10 H-18,10 s-18 n-28 R.06,.34,.60 L.06,.34,.60 f.1,-1,.6", "s"], [0.42, "h.16,-.14 H20,6 s14 n-22 R.60,.36,.62 L.60,.36,.62 P-.40,0,.18,20,0,40 Q.40,0,.18 f1.1,-1,0", "i"], [1, "h.18,-.15 H22,6 s15 n-24 R.62,.32,.64 L.62,.32,.64 P-.40,0,.18,20,0,40 Q.40,0,.18 f1.1,-1,0", "l"]], ev: { 19: (c, l) => {
        c.J.fx.sacude(1.2);
        c.J.S?.toca("rugido", { l, k: 2 });
        c.J.M.fx.rb = 0.12;
      } }, tic: (c, l, t) => {
        c.nieve(3);
        if (t > 18) {
          c.vaho(l, 5, 6);
          if (t % 4 === 0) c.J.fx.sacude(0.28);
          if (t % 9 === 1) {
            const h = l.hueso(B.HEAD);
            c.J.fx.p(h[0], h[1], h[2] + 0.5, 0, 0, 0, 0.4, 0.3, 3.4, 7, 1, [1.4, 1.2, 1.1], 0.55);
          }
        }
      } }
    ]
  }
};
var DUR_CINE = Object.fromEntries(Object.entries(G).map(([k, v]) => [k, v.P.reduce((a, p) => a + p.d, 0)]));
var PR = null;
var Cine = class {
  constructor(J, l) {
    this.J = J;
    this.l = l;
    this.g = G[l.id];
    this.i = -1;
    this.t = 0;
    this.tt = 0;
    this.x = l.x;
    this.y0 = l.y;
    this.m = l.mira;
    this.obj = [];
    this.dur = DUR_CINE[l.id];
    this.base = pose(GUARDIA[l.id]);
    this.A = new Float32Array(NP);
    this.rel = 0;
    if (!PR) PR = prog(VS_T, FS_CIELO2, "cielo");
    this.K = this.g.P.map((p) => (p.p || [[0, ""]]).map(([u, s, e]) => [u, pose(s, this.base), E2[e || "l"]]));
    this.sig();
  }
  sig() {
    this.i++;
    this.t = 0;
    this.corte = true;
    this.p = this.g.P[this.i];
    if (!this.p) return this.fin = true;
    if (this.i) {
      this.J.fx.limpia();
      this.J.M.fx.rb = 0.05;
    }
    this.E = this.entorno();
  }
  // luz de estudio para cada plano
  entorno() {
    const b = this.J.esc, L2 = { ...this.g.luz, ...this.p.luz }, q2 = this.p.q;
    if (q2 === void 0) return b;
    const e = Object.create(b), n = 1;
    Object.assign(e, { sol: { d: n32([L2.sol[0][0] * this.m, L2.sol[0][1], L2.sol[0][2]]), c: L2.sol[1].map((v) => v * n) }, foco: { d: n32([L2.foco[0][0] * this.m, L2.foco[0][1], L2.foco[0][2]]), c: L2.foco[1] }, rim: { d: n32([L2.rim[0][0] * this.m, L2.rim[0][1], L2.rim[0][2]]), c: L2.rim[1] }, sh: plana(...L2.sh), nie: [0, 0, 0, 0], nieY: [0, 0], rayos: 0, dibujaSombra: null, somC: [this.x, this.y0 + 1.2, 0], somR: 3.2, grado: { ...b.grado, exp: L2.exp, pdc: [30, 900, 0.16, 0.25], pdcR: 2, con: 1.1, sat: 1.12, vin: 0.42, um: 2.4, brillo: 0.075, lift: [0, 0, 0], gai: [1, 1, 1], gam: [1, 1, 1], som: [0, 0, 4e-3] } });
    return e;
  }
  tic(d) {
    if (this.fin) return;
    const p = this.p, a = this.t;
    this.t += d;
    this.tt += d;
    for (const k in p.ev) if (+k > a - 1e-6 && +k <= this.t && a < +k + 1e-6 && !(a === +k)) p.ev[k](this, this.l);
    if (Math.floor(this.t) !== Math.floor(a)) p.tic?.(this, this.l, Math.floor(this.t));
    if (this.rel > 0) this.rel = Math.max(0, this.rel - d * 0.09);
    if (this.t >= p.d) this.sig();
  }
  get u() {
    return lim(this.t / this.p.d, 0, 1);
  }
  // pose del luchador en este instante
  posa(f) {
    const p = this.p, l = this.l, u = this.u, A2 = this.A, K = this.K[this.i];
    if (p.anda) carrera(A2, this.base, this.t * p.anda / 34, 0, 1);
    let i = 0;
    while (i < K.length - 1 && u >= K[i + 1][0]) i++;
    const a = K[i], b = K[Math.min(i + 1, K.length - 1)], k = b === a ? 0 : b[2](lim((u - a[0]) / (b[0] - a[0] || 1), 0, 1));
    for (let j = 0; j < NP; j++) {
      const v = a[1][j] + (b[1][j] - a[1][j]) * k;
      if (p.anda) {
        if (j >= 9 && j < 12 || j >= 40 && j < 44) A2[j] = v;
      } else A2[j] = v;
    }
    if (p.giros) A2[46] = mez(...p.giros, E2.o(u));
    if (p.gira) A2[11] += Math.sin(this.t * 0.35) * 4;
    const V3 = l.vi.plano(A2, 1e6 + this.tt, this.corte);
    f.yaw = p.yaw ? mez(...p.yaw, u) : 24;
    f.calc(V3);
    const n = this.corte ? 30 : 1;
    for (let q2 = 0; q2 < n; q2++) f.cadenas(0, this.corte ? 0 : -(this.oyA(u) - (this.oy_ ?? this.oyA(u))) * 1, (p.v ?? 1.2) * 1, -3, this.tt + q2);
    this.oy_ = this.oyA(u);
    f.piel();
    f.yaw = 22;
    this.corte = false;
    return V3;
  }
  oyA(u) {
    return this.p.oy ? mez(...this.p.oy, E2.s(u)) : 0;
  }
  lugar() {
    return [this.x, this.y0 + this.oyA(this.u), this.p.escala ? mez(...this.p.escala, E2.o(lim((this.u - 0.3) / 0.5, 0, 1))) : 1];
  }
  camara(R, sx, sy, ver) {
    const p = this.p, l = this.l, a = p.c[0], b = p.c[1], k = E2.s(this.u), h = l.modelo.alto * l.esc * this.lugar()[2], q2 = a.map((v, i) => mez(v, b[i], k)), m2 = this.m, oy = this.y0 + this.oyA(this.u), z = q2[2] * l.esc * (ver ? 1.18 : 1);
    let fov = q2[5];
    if (ver) fov = Math.min(68, fov * 1.35);
    const dx = ver ? q2[3] : q2[3] + z * Math.tan(fov * G2R / 2) * 0.3 * (p.centro ? 0 : 1) * (p.sinF ? 0 : 1);
    R.camara([this.x + m2 * (q2[0] + dx - q2[3]) + sx, oy + q2[1] * h + sy, z], [this.x + m2 * dx + sx * 0.5, oy + q2[4] * h + sy * 0.5, 0], fov * G2R, p.gira ? Math.sin(this.t * 0.06) * p.gira : 0);
  }
  fondo(R) {
    const p = this.p;
    if (p.q === void 0) return;
    gl.disable(gl.DEPTH_TEST);
    gl.depthMask(false);
    gl.disable(gl.BLEND);
    const k = mez(...p.k, E2[p.ek || "s"](this.u));
    PR.usa().m("uInv", R.iVP).fv("uCam", 3, R.cam).f("uT", 20 + this.tt / 60).f("uK", k + this.rel * 0.25).f("uM", this.m).i("uQ", p.q);
    tri();
    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
  }
  // ---- recetas
  mano(l, b, x = 0) {
    const p = l.fig.punto(b, x), [X2, Y, s] = this.lugar();
    return [X2 + this.m * p[0] * l.esc * s, Y + p[1] * l.esc * s, p[2] * l.esc * s];
  }
  puntaDe(l, x) {
    return this.mano(l, B.WPR, x);
  }
  brillo(l, b, c, s = 0.5) {
    const h = this.mano(l, b, 0.1);
    this.J.fx.p(h[0] + this.m * 0.06, h[1] + 0.13, h[2] + 0.3, 0, 0, 0, 0.42, s * 0.3, s * 1.5, 5, 1, c, 1, { rot: 0.2, vr: 1.2 });
    this.J.S?.fx("t_luz", 0, { g: 0.4 });
  }
  punta(l, x, c, s) {
    const h = this.puntaDe(l, x), f = this.J.fx;
    f.p(h[0], h[1], h[2] + 0.1, 0, 0, 0, 0.6, s * 0.5, s * 1.6, 5, 1, c, 1, { vr: 0.6 });
    f.p(h[0], h[1], h[2], 0, 0, 0, 0.5, s * 0.4, s * 2.4, 7, 1, c.map((v) => v * 0.4), 1);
    f.luz(h[0], h[1], [1, 0.8, 0.4], 30, 8, 0.7, 0.8);
  }
  sube(c, n, r = 1.8) {
    for (let i = 0; i < n; i++) this.J.fx.p(this.x + rnd(-r, r), this.y0 + rnd(-0.6, 2.2), rnd(-1.4, 1.2), rnd(-0.2, 0.2), rnd(1.2, 3.6), 0, rnd(0.5, 1.1), rnd(0.012, 0.035), 6e-3, 6, 1, c, 1, { vel: 1, asp: 2.6, in: 0.1 });
  }
  burbujas(n, r) {
    for (let i = 0; i < n; i++) this.J.fx.p(this.x + rnd(-r, r) * 1.3, this.y0 + rnd(0, 2.4), rnd(-1.2, 0.8), rnd(-0.1, 0.1), rnd(0.4, 1.3), 0, rnd(0.6, 1.4), rnd(0.012, 0.05), rnd(0.02, 0.07), 10, 0.75, [0.9, 2.3, 2.6], 0.8, { osc: 0.5, in: 0.15 });
  }
  cintas(t) {
    const f = this.J.fx, y0 = this.y0 + this.oyA(this.u);
    for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) {
      const u = (t + j / 3) * 0.055, a = u * 5.2 + k * 2.094, h = (u * 0.9 + k * 0.33) % 1.25 * 2, r = 0.72 + 0.22 * Math.sin(h * 2.4 + k);
      f.p(this.x + Math.cos(a) * r, y0 + 0.1 + h, Math.sin(a) * r, 0, 0.35, 0, 0.42, 0.13, 0.02, 10, 0.6, [0.9, 2.8, 3.2], 0.95);
      f.p(this.x + Math.cos(a) * r, y0 + 0.1 + h, Math.sin(a) * r, 0, 0.35, 0, 0.3, 0.22, 0.05, 4, 1, [0.12, 0.6, 0.7], 1);
    }
  }
  ola(l) {
    const f = this.J.fx, [X2, Y] = this.lugar(), h = l.modelo.alto;
    for (let i = 0; i < 16; i++) {
      const a = rnd(6.28), q2 = rnd(0.2, 2.2);
      f.p(X2 + this.m * rnd(0.6, 1), Y + h * 0.66 + rnd(-0.3, 0.3), 0.6 + rnd(-0.2, 0.3), this.m * rnd(1.6, 4.2) + Math.cos(a) * q2, Math.sin(a) * q2 + 0.4, rnd(2.2, 5), rnd(0.25, 0.5), rnd(0.05, 0.14), rnd(0.12, 0.3), rnd() < 0.5 ? 10 : rnd(4) | 0, rnd() < 0.5 ? 0.55 : 0.1, elige([[1.1, 3, 3.3], [1.8, 2.8, 3], [0.5, 1.9, 2.2]]), 0.9, { rot: rnd(6), g: -2 });
    }
  }
  polvillo(n) {
    for (let i = 0; i < n; i++) this.J.fx.p(this.x + rnd(-1.2, 1.4), this.y0 + rnd(0.8, 2.3), rnd(-0.6, 0.9), rnd(-0.08, 0.08), rnd(-0.12, 0.05), 0, rnd(1, 2), 6e-3, 6e-3, 4, 1, [1.6, 1.2, 0.8], 0.8, { in: 0.4, osc: 0.2 });
  }
  ascuas(n) {
    for (let i = 0; i < n; i++) {
      const a = rnd(6.28);
      this.J.fx.p(this.x + rnd(-2.2, 2.2), this.y0 + rnd(-0.2, 2.6), rnd(-2.4, 0.6), Math.cos(a) * 0.8, rnd(0.4, 2.2), rnd(0.8, 3.4), rnd(0.5, 1.1), rnd(0.012, 0.035), 4e-3, 6, 1, [12, 4.4, 0.9], 1, { vel: 1, asp: 2.2, osc: 0.4 });
    }
  }
  nieve(n) {
    for (let i = 0; i < n; i++) this.J.fx.p(this.x + rnd(-3, 3), this.y0 + rnd(1, 4), rnd(-2, 1.4), rnd(-0.9, -0.2), rnd(-1.1, -0.5), 0, rnd(1, 2), rnd(0.012, 0.03), 0.015, 4, 0.6, [2.2, 2.5, 3], 0.9, { in: 0.2, osc: 0.4 });
  }
  vaho(l, n, v = 1.6) {
    const [X2, Y, s] = this.lugar(), h = this.mano(l, B.HEAD, 0.34);
    for (let i = 0; i < n; i++) this.J.fx.p(h[0], h[1] - 0.02, h[2] + 0.1, this.m * rnd(0.4, 1) * v * (v > 3 ? 0.35 : 1), rnd(-0.3, 0.4), v > 3 ? rnd(1.5, 4) : rnd(-0.1, 0.4), rnd(0.35, 0.8), 0.05, rnd(0.2, 0.5) * s, rnd(4) | 0, 0, [1.5, 1.65, 1.95], v > 3 ? 0.12 : 0.18, { fr: 1.6, rot: rnd(6), vr: rnd(-1, 1) });
  }
  nubes(l) {
    const f = this.J.fx, y = this.y0 + this.oyA(this.u);
    for (let i = 0; i < 3; i++) f.p(this.x + rnd(-3.6, 3.6), y - 0.2 + rnd(-0.7, 0.15), rnd(-1.2, 1.2), rnd(-0.6, 0.6), 0.1, 0, rnd(0.8, 1.5), rnd(0.5, 0.9), rnd(1, 1.6), rnd(4) | 0, 0, elige([[0.3, 0.36, 0.52], [0.55, 0.62, 0.82], [0.16, 0.19, 0.3]]), 0.7, { in: 0.3, rot: rnd(6), vr: rnd(-0.4, 0.4) });
  }
  relampago(k) {
    this.rel = Math.max(this.rel, k);
    this.J.M.destello = Math.max(this.J.M.destello || 0, 0.22 * k);
  }
  corro(t, u, sig = 0) {
    return Array.from({ length: 9 }, (_, i) => {
      const a = i * 0.698 + t * 0.085, r = 1.25 + 0.3 * Math.sin(i * 2.1), y = 0.35 + i % 3 * 0.62 + 0.18 * Math.sin(t * 0.12 + i);
      return [["plato", "potin", "plato", "madrena", "plato", "culin", "plato", "potin", "madrena"][i], Math.cos(a) * r, y + (sig ? 0.4 : u * 0.5), Math.sin(a) * r, t * 0.11 + i, 1, a + i];
    });
  }
};

// ../folixa/web/js/repite.js
var MAX = 260;
var E3 = (t) => t * t * (3 - 2 * t);
var Cinta = class {
  constructor() {
    this.f = [];
    this.ev = [];
    this.cs = [];
  }
  suceso(e, M) {
    const l = e.l;
    this.ev.push({ t: M.t, e: { ...e }, x: l?.x, y: l?.y, m: l?.mira });
  }
  // una foto por fotograma: pose ya dibujada, sitio y lo que hiciera cada cual
  foto(M, T3, ls) {
    const a = this.f;
    if (a.length && T3 <= a[a.length - 1].t) return;
    let q2 = a.length > 8 && a[0].t < T3 - MAX ? a.shift() : null;
    if (!q2 || q2.l.length !== ls.length) q2 = { l: ls.map(() => ({ V: new Float32Array(NP) })) };
    q2.t = T3;
    q2.cs = this.cs;
    this.cs = [];
    ls.forEach((l, i) => {
      const o = q2.l[i];
      o.V.set(l.vi ? l.vi.V : l.A);
      o.x = l.rx ?? l.x;
      o.y = l.ry ?? l.y;
      o.m = l.mira;
      o.yaw = l.vi ? l.vi.yaw : 22;
      o.e = l.esc;
      o.est = l.est;
      o.et = l.t;
      o.mv = l.mv;
      o.fl = l.flash;
      o.no = l.est === "muerto" || l.invis;
      o.sue = l.suelo;
    });
    a.push(q2);
    while (this.ev.length && this.ev[0].t < T3 - MAX) this.ev.shift();
  }
  // El golpe que mandó fuera al último en caer: el que ya iba a serlo o, si no, el último que recibió antes de irse
  golpe() {
    const E4 = this.ev;
    let k = E4.length - 1;
    while (k >= 0 && E4[k].e.n !== "ko") k--;
    if (k < 0) return null;
    const l = E4[k].e.l, tk = E4[k].t;
    let otro = null;
    for (let i = k; i >= 0 && E4[i].t > tk - 190; i--) {
      const e = E4[i].e;
      if (e.n !== "golpe" || e.l !== l || !e.de || e.de === l || (e.kb || 0) < 30) continue;
      if (e.mortal) return E4[i];
      otro ||= E4[i];
    }
    return otro;
  }
};
var Repite = class {
  constructor(J, cinta, q2) {
    this.J = J;
    this.c = cinta;
    this.q = q2;
    const F = cinta.f;
    this.th = q2.t;
    this.l = q2.e.l;
    this.de = q2.e.de;
    this.dir = q2.e.dir || 1;
    const ko = cinta.ev.find((v) => v.e.n === "ko" && v.e.l === this.l && v.t >= q2.t);
    this.tk = ko ? ko.t : F[F.length - 1].t;
    this.T = Math.max(F[0].t + 1, this.th - 46);
    this.fin_ = Math.min(F[F.length - 1].t, this.tk + 26);
    this.i = 0;
    this.ie = cinta.ev.findIndex((v) => v.t > this.T);
    if (this.ie < 0) this.ie = cinta.ev.length;
    this.corte = true;
    this.r = 0;
    this.cam = null;
    this.pl = 0;
    this.vel = 1;
  }
  velo(t) {
    const d = t - this.th;
    return d < -16 ? 0.95 : d < -3 ? mez(0.55, 0.2, (d + 16) / 13) : d < 9 ? 0.16 : d < 20 ? mez(0.16, 1, (d - 9) / 11) : 1.05;
  }
  tic(dt) {
    this.r += dt;
    this.vel = this.velo(this.T);
    this.J.S && (this.J.S.rate = lim(0.45 + this.vel * 0.55, 0.5, 1));
    this.T += dt * 60 * this.vel;
    {
      const F = this.c.f;
      let i = this.i;
      while (i < F.length - 2 && F[i + 1].t <= this.T) i++;
      if (F[i + 1] && F[i + 1].t - F[i].t > 8 && this.T > F[i].t + 1) this.T = F[i + 1].t;
    }
    const ev = this.c.ev;
    while (this.ie < ev.length && ev[this.ie].t <= this.T) {
      const v = ev[this.ie++], l = v.e.l;
      let g2;
      if (l) {
        g2 = [l.x, l.y, l.mira];
        l.x = v.x;
        l.y = v.y;
        l.mira = v.m;
      }
      this.J.suceso(v.e, true);
      if (l) [l.x, l.y, l.mira] = g2;
    }
    const pl = this.T > this.th + 7 && this.fin_ - this.th > 24 ? 1 : 0;
    if (pl !== this.pl) {
      this.pl = pl;
      this.corte = true;
      this.J.fx.limpia();
    }
    if (this.T >= this.fin_) {
      if (this.J.S) this.J.S.rate = 1;
      return false;
    }
    return true;
  }
  par() {
    const F = this.c.f;
    while (this.i < F.length - 2 && F[this.i + 1].t <= this.T) this.i++;
    const a = F[this.i], b = F[Math.min(this.i + 1, F.length - 1)];
    return [a, b, b === a ? 0 : lim((this.T - a.t) / (b.t - a.t || 1), 0, 1)];
  }
  // deja a cada luchador como estaba en ese instante
  pon(M, cadena) {
    const [a, b, k] = this.par(), out = [];
    M.ls.forEach((l, i) => {
      const p = a.l[i], q2 = b.l[i];
      if (!p || p.no) {
        l.repNo = true;
        return;
      }
      l.repNo = false;
      const V3 = l.vi.V, salto = q2.no || Math.abs(q2.x - p.x) > 3 || q2.m !== p.m, w = salto ? 0 : k;
      for (let j = 0; j < NP; j++) V3[j] = p.V[j] + (Math.abs(q2.V[j] - p.V[j]) > 200 ? 0 : (q2.V[j] - p.V[j]) * w);
      const x = mez(p.x, q2.x, w), y = mez(p.y, q2.y, w), f = l.fig, an = l.repA, dx = an ? x - an[0] : 0, dy = an ? y - an[1] : 0;
      f.yaw = mez(p.yaw, q2.yaw, w);
      f.calc(V3);
      const n = this.corte && !an ? 12 : 1;
      for (let z = 0; z < n; z++) f.cadenas(Math.abs(dx) > 1 ? 0 : p.m * dx / p.e, Math.abs(dy) > 1 ? 0 : dy / p.e, 0.6 * p.m, p.sue ? 0 : -3, this.T + z);
      f.piel();
      f.yaw = 22;
      l.repA = [x, y];
      out.push([l, p, x, y, V3]);
    });
    return [out, a.cs || []];
  }
  // primero los dos juntos, girando hacia quien recibe; después, pegada al que sale volando
  camara(R, ver, sx, sy) {
    const [a, b, k] = this.par(), i = this.l.i, j = this.de.i, V3 = a.l[i], W = b.l[i], D = a.l[j], q2 = this.q.e, d = this.dir, asp = R.w / R.h, es = this.J.esc, hV = this.l.modelo.alto * V3.e, hD = this.de.modelo.alto * (D ? D.e : 1), su = es.plats[0].y;
    let P2, T3, fov, s;
    if (!this.pl) {
      const u = E3(lim((this.T - this.th + 46) / 53, 0, 1)), an = mez(-0.12, 0.5, u) * d, xd = D && !D.no ? D.x : q2.x, yd = D && !D.no ? D.y : V3.y, xv = V3.no ? q2.x : V3.x, yv = V3.no ? q2.y - hV / 2 : V3.y;
      let x0 = Math.min(xv - hV * 0.34, xd - hD * 0.36), x1 = Math.max(xv + hV * 0.34, xd + hD * 0.36);
      let y0 = Math.min(yv, yd), y1 = Math.max(yv + hV, yd + hD);
      if (y1 - y0 > 5) {
        if (yv > yd) y0 = y1 - 5;
        else y1 = y0 + 5;
      }
      fov = mez(40, 33, u);
      const t = Math.tan(fov * G2R / 2);
      if (x1 - x0 > 9) {
        if (xv > xd) x0 = x1 - 9;
        else x1 = x0 + 9;
      }
      const z = lim(Math.max((y1 - y0) * 0.5 / (t * 0.8), (x1 - x0) * 0.5 / (t * asp * 0.88)) + 0.4, 3.1, 14), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      P2 = [cx + Math.sin(an) * z, cy + mez(0.16, -0.1, u) * z, Math.cos(an) * z];
      T3 = [cx, cy + 0.04, 0];
      s = this.corte ? 1 : 0.22;
    } else {
      const v = lim((this.T - this.th - 7) / 34, 0, 1), x = V3.no ? this.ux ?? q2.x : this.ux = W.no ? V3.x : mez(V3.x, W.x, k), y = V3.no ? this.uy ?? q2.y : this.uy = W.no ? V3.y : mez(V3.y, W.y, k), fu = V3.no ? lim((this.T - this.tk) / 10, 0, 1) : 0, z = (mez(2.7, 4.5, v) + fu * 8) * Math.max(1, hV / 1.7) * (ver ? 1.55 : 1);
      fov = mez(46, 52, v);
      P2 = [x * (1 - fu * 0.25) + d * mez(0.45, 1.5, v) * (1 - fu), y + hV * 0.5 - mez(0.25, 0.95, v) * (1 - fu), z];
      T3 = [x - d * 0.2, y + hV * 0.52, 0];
      s = this.corte ? 1 : V3.no ? 0.2 : 0.9;
    }
    const c = this.cam || (this.cam = { p: [...P2], t: [...T3], f: fov });
    for (let n = 0; n < 3; n++) {
      c.p[n] += (P2[n] - c.p[n]) * s;
      c.t[n] += (T3[n] - c.t[n]) * s;
    }
    c.f += (fov - c.f) * s;
    this.corte = false;
    const mn = this.pl ? es.d.agua ? es.d.agua.y + 0.5 : su - 7 : su + 0.22;
    R.camara([c.p[0] + sx, Math.max(mn, c.p[1]) + sy, c.p[2]], [c.t[0] + sx * 0.5, c.t[1] + sy * 0.5, 0], c.f * G2R, d * (this.pl ? -0.08 : 0.03));
  }
};

// ../folixa/web/js/juego.js
var COSA = { plato: 0, dinamita: 1, vagoneta: 2, cachopo: 3, culin: 4, queso: 5, madrena: 6, pote: 7, pipa: 8, cruzv: 9, hielo: 10, roca: 11, picos: 11, potin: 12 };
var TINTES = [null, [1.5, 0.55, 0.35, 0.85], [0.45, 1.25, 0.5, 0.85], [1.1, 0.5, 1.5, 0.85]];
var Juego = class {
  constructor(motor, sonido, ui) {
    this.M = motor;
    this.S = sonido;
    this.ui = ui;
    this.fx = new Efectos(motor);
    this.cinta = new Cinta();
    this.esc = null;
    this.mundo = null;
    this.acu = 0;
    this.vel = 1;
    this.lentoT = 0;
    this.cam = { x: 0, y: 3, d: 24 };
    this.modo = "menu";
    this.t = 0;
    this.sacX = this.sacY = 0;
    this.pausa = false;
    this.pool = [];
    this.escenas = {};
    this.zoomKO = 0;
    this.sinSacudida = false;
  }
  async preparaCosas() {
    this.cosas = await cargaModelo("cosas");
    for (let i = 0; i < 44; i++) this.pool.push({ fig: { S: new Float32Array(MAXH * 12), m: this.cosas }, cosa: true, mira: 1, x: 0, y: 0 });
  }
  async escena(id, paso) {
    if (this.escenas[id]) return this.escenas[id];
    const e = new Escena(id);
    e.sh = new Float32Array(SH[id]);
    await e.carga(paso);
    this.escenas[id] = e;
    return e;
  }
  suelta(id) {
    for (const k in this.escenas) if (k !== id) {
      const e = this.escenas[k];
      for (const t of ["tC", "pano", "tL", "tA", "tN", "tB", "tR", "tP"]) if (e[t]) gl.deleteTexture(e[t]);
      for (const v of ["vF", "vC", "vH", "vAve"]) if (e[v]) gl.deleteVertexArray(e[v]);
      delete this.escenas[k];
    }
  }
  // ---- montar un combate: {escena, luchadores:[{id, ia:nivel|0, mando, equipo}], vidas, tiempo, objetos}
  async monta(c, paso = () => {
  }) {
    this.suelta(c.escena);
    const n = c.luchadores.length + 2;
    let k = 0;
    const q2 = (p) => p.then((r) => {
      k++;
      paso(k / n);
      return r;
    });
    const ms = await Promise.all(c.luchadores.map((l) => q2(cargaModelo(l.id))));
    const e = await q2(this.escena(c.escena));
    if (!this.cosas) await q2(this.preparaCosas());
    Object.assign(e, { plats: DEF[c.escena].plats.map((p) => ({ ...p })), t: 0, osc: 0, tinte: [1, 1, 1], cue: null, camA: 0, camT: 0, vientoV: 0, lado: 1 });
    for (const b of e.bordes) b.de = null;
    this.esc = e;
    const M = this.mundo = new Mundo(e, { vidas: c.vidas ?? 3, tiempo: c.tiempo ?? 0, objetos: c.objetos ?? 1, sinFin: c.sinFin, fuerza: c.fuerza, cine: this.conCine !== false });
    this.cineF = null;
    this.M.leve = 1;
    this.conf = c;
    const N2 = c.luchadores.length, xs = N2 === 2 ? [-4.2, 4.2] : N2 === 3 ? [-5.5, 0, 5.5] : [-6.4, -2.2, 2.2, 6.4], cu = {};
    this.ias = [];
    c.luchadores.forEach((l, i) => {
      const v = cu[l.id] = (cu[l.id] ?? -1) + 1;
      const q3 = M.mete(new Luchador(M, l.id, i, { modelo: ms[i], x: xs[i], mira: xs[i] <= 0 ? 1 : -1, vidas: c.vidas ?? 3, equipo: l.equipo ?? i, tinte: TINTES[v % 4], arribaSalta: l.arribaSalta }));
      q3.color = l.color;
      q3.ia = l.ia || 0;
      this.ias[i] = l.ia ? new IA(q3, l.ia) : null;
      if (c.pct && c.pct[i]) q3.pct = c.pct[i];
    });
    this.M.nor = lim(0.58 / (e.d.grado.exp || 0.56), 0.5, 1.35);
    this.fx.limpia();
    this.M.fx = Object.assign(this.M.fx, { ca: 0, rb: 0, bn: 0, neg: 0, vel: 0, exp: 1, sat: 1 });
    this.M.fx.fun = [0, 0, 0, 0];
    this.vel = 1;
    this.lentoT = 0;
    this.acu = 0;
    this.finT = 0;
    this.zoomKO = 0;
    this.podio = null;
    this.modo = "combate";
    this.cinta = new Cinta();
    this.rep = null;
    this.enRep = false;
    this.fx.tenue = 1;
    this.cam = { x: 0, y: 3, d: 26 };
    this.intro = 0;
    this.pausa = false;
    return M;
  }
  // el ganador, en el centro del escenario y con la cámara a sus pies
  alPodio(l) {
    const M = this.mundo;
    for (const o of M.ls) if (o !== l) {
      o.est = "muerto";
      o.invis = true;
      o.vidas = 0;
    }
    M.pr.length = 0;
    M.cine = null;
    this.fx.limpia();
    const x = this.esc.d.podio ?? 0, y = this.esc.plats[0].y;
    l.reinicia(x, y, 1);
    if (l.vi) l.vi.t = -1;
    l.gigante = 0;
    l.esc = 1;
    l.pon("victoria");
    l.anima("gana", null, 1);
    l.hc = false;
    this.podio = { l, t: 0, ya: 1, k: l.id === "osu" ? 1.28 : l.id === "trasgu" ? 0.82 : 1 };
    this.esc.cue = null;
  }
  empieza(intro = true) {
    this.introD = intro ? 4.6 : 0.01;
    this.intro = this.introD;
    this.mundo.ls.forEach((l) => {
      l.pon("entrada");
      l.anima("reposo");
    });
    if (intro) this.S?.dice(this.esc.id, 2, 0.35);
  }
  entradas(leer) {
    return this.mundo.ls.map((l, i) => this.ias[i] ? this.ias[i].tic(this.mundo) : leer(i));
  }
  // ---- fotograma
  fotograma(dt, leer) {
    dt = Math.min(dt, 0.1);
    this.t += dt;
    const M = this.mundo, R = this.M;
    if (!this.esc) return;
    if (this.pausa) dt = 0;
    R.t += dt;
    let pasos = 0;
    if (this.rep) {
      if (!this.rep.tic(dt)) return this.finRep();
      this.fx.paso(dt * Math.max(0.22, this.rep.vel));
      this.esc.al = 0;
      const q2 = this.lista(0, 0, dt);
      this.camara(dt, 0);
      if (!this.mudo) this.dibuja(q2, dt);
      return;
    }
    if (M && (this.modo === "combate" || this.modo === "menu")) {
      if (this.modo === "combate" && this.intro > 0) {
        const a = this.intro;
        this.intro -= dt;
        const c = [3, 2, 1].find((k) => a > k * 0.55 && this.intro <= k * 0.55);
        if (c && this.introD > 1) {
          this.ui?.cuenta(c);
          this.S?.toca("cuenta", { p: c });
        }
        if (this.intro <= 0) {
          M.empezado = true;
          this.ui?.cuenta(0);
          this.S?.toca("folixa");
          this.fx.sacude(0.3);
        }
      }
      if (this.lentoT > 0) {
        this.lentoT -= dt;
        if (this.lentoT <= 0) this.vel = 1;
      }
      this.acu += dt * 60 * this.vel;
      while (this.acu >= 1 && pasos < 5) {
        this.acu -= 1;
        pasos++;
        M.tic(this.modo === "menu" ? [] : this.entradas(leer));
        if (this.modo === "combate") for (const e of M.evs) {
          this.cinta.suceso(e, M);
          this.med?.suceso(e);
          this.suceso(e);
        }
        M.evs.length = 0;
      }
      if (pasos >= 5) this.acu = 0;
      if (M.fin) this.finT += dt;
      else if (this.modo === "combate" && !M.reglas.sinFin && (this.tenT = (this.tenT || 0) + dt) > 0.5) {
        this.tenT = 0;
        const v = M.ls.filter((l) => l.vidas > 0), u = v.filter((l) => l.vidas === 1);
        this.S?.tensa(M.empezado && u.length ? u.some((l) => l.pct > 70) || u.length === v.length ? 1 : 0.7 : 0);
      }
    }
    const al = lim(this.acu, 0, 1);
    if (this.cineF) {
      const q2 = this.cineF;
      if (M?.cine?.l === q2.l && !q2.fin) q2.tic(M.cine.t + al - q2.tt);
      if (!M?.cine || q2.fin) this.acabaCine();
    }
    this.fx.paso(dt * (this.modo === "combate" ? Math.max(this.vel, 0.25) : 1));
    this.esc.al = al - 1;
    const lista = this.lista(al, pasos, dt);
    if (this.modo === "combate" && M && !this.cineF && dt > 0 && !(M.fin && this.finT > 0.9)) this.cinta.foto(M, M.t + al, M.ls);
    this.camara(dt, al);
    if (!this.mudo) this.dibuja(lista, dt);
    else {
      if (this.bnT > 0) this.bnT -= dt;
      this.M.fx.rb = amort(this.M.fx.rb, 0, 7, dt);
      this.M.fx.ca = amort(this.M.fx.ca, 0, 6, dt);
    }
  }
  // ---- repetición del golpe que decide
  repite(f) {
    const q2 = this.conCine === false || this.mundo.reglas.sinFin ? null : this.cinta.golpe();
    if (!q2 || !this.cinta.f.length || q2.t < this.cinta.f[0].t + 6) return f();
    this.fx.limpia();
    this.zoomKO = 0;
    this.vel = 1;
    this.lentoT = 0;
    for (const l of this.mundo.ls) l.repA = null;
    this.rep = new Repite(this, this.cinta, q2);
    this.repF = f;
    this.fx.tenue = 0.34;
    this.M.destello = 0.5;
    this.M.fx.rb = 0.12;
    this.S?.toca("telon");
    this.ui?.rep?.(true);
  }
  finRep() {
    if (!this.rep) return;
    const f = this.repF;
    this.rep = this.repF = null;
    this.fx.tenue = 1;
    if (this.S) this.S.rate = 1;
    this.fx.limpia();
    this.ui?.rep?.(false);
    for (const l of this.mundo.ls) if (l.vi) l.vi.t = -1;
    this.corteCam = true;
    f?.();
  }
  acabaCine() {
    this.cineF = null;
    this.M.leve = 1;
    this.fx.limpia();
    this.corteCam = true;
    this.M.destello = 0.55;
    this.M.fx.rb = 0.1;
    this.ui?.finCine?.();
  }
  lista(al, pasos, dt) {
    const M = this.mundo, out = [];
    if (!M) return out;
    let np = 0;
    const cosa = (k2, x, y, z, rot, esc2 = 1, G2 = null, giroY = 0) => {
      if (np >= this.pool.length) return null;
      if (this.modo === "combate" && !this.rep && !this.cineF) this.cinta.cs.push([k2, x, y, z, rot, esc2, G2, giroY]);
      const o = this.pool[np++], i = COSA[k2], r = this.cosas.r;
      o.fig.m = this.cosas;
      const a = r[i * 3], b = r[i * 3 + 1], c = r[i * 3 + 2], S2 = o.fig.S, s = i * 12;
      let m2;
      if (G2) m2 = G2;
      else {
        const C2 = Math.cos(rot), D = Math.sin(rot), e = Math.cos(giroY), f = Math.sin(giroY);
        m2 = [C2 * e, D * e, -f, -D, C2, 0, C2 * f, D * f, e];
      }
      for (let q2 = 0; q2 < 3; q2++) {
        S2[s + q2 * 4] = m2[q2];
        S2[s + q2 * 4 + 1] = m2[3 + q2];
        S2[s + q2 * 4 + 2] = m2[6 + q2];
        S2[s + q2 * 4 + 3] = -(m2[q2] * a + m2[3 + q2] * b + m2[6 + q2] * c);
      }
      Object.assign(o, { x, y, z, mira: 1, ex: esc2, ey: esc2, ez: esc2, rango: this.cosas.trozo[i], flash: null, aura: null, espejo: 1, giro: 0, disuelve: 0 });
      out.push(o);
      return o;
    };
    const sitio = (T4) => {
      this.esc.d.cosas?.(this.esc, this, (mo, i, m2, x, y, z, e = 1, esp = 1, ex) => {
        if (np >= this.pool.length || !mo) return;
        const o = this.pool[np++], r = mo.r, S2 = o.fig.S, a = r[i * 3], b = r[i * 3 + 1], c = r[i * 3 + 2], s = i * 12;
        o.fig.m = mo;
        for (let q2 = 0; q2 < 3; q2++) {
          S2[s + q2 * 4] = m2[q2];
          S2[s + q2 * 4 + 1] = m2[3 + q2];
          S2[s + q2 * 4 + 2] = m2[6 + q2];
          S2[s + q2 * 4 + 3] = -(m2[q2] * a + m2[3 + q2] * b + m2[6 + q2] * c);
        }
        Object.assign(o, { x, y, z, mira: 1, ex: e, ey: e, ez: e, rango: mo.trozo[i], flash: null, aura: null, espejo: esp, giro: 0, disuelve: 0, ...ex });
        out.push(o);
      }, T4);
    };
    if (this.rep) {
      const [L_, cs] = this.rep.pon(M);
      for (const [l, p, x, y, V3] of L_) {
        const s = 1 + V3[44], e = p.e, g2 = [l.est, l.t, l.mv, l.mira];
        l.rx = x;
        l.ry = y;
        out.push({ fig: l.fig, x, y, z: 0, mira: p.m, ex: e / Math.sqrt(s), ey: e * s, ez: e / Math.sqrt(s), flash: p.fl > 0 ? [2, 1.85, 1.7, p.fl * 0.4] : null, aura: null, tinte: l.o.tinte, l });
        l.est = p.est;
        l.t = p.et;
        l.mv = p.mv;
        l.mira = p.m;
        this.trazo(l, l.fig, x, y);
        [l.est, l.t, l.mv, l.mira] = g2;
      }
      for (const c of cs) cosa(...c);
      sitio(M.t + al);
      return out;
    }
    if (this.cineF) {
      const C2 = this.cineF, l = C2.l, f = l.fig, V3 = C2.posa(f), [X2, Y, q2] = C2.lugar(), s = 1 + V3[44], e = l.esc * q2;
      l.rx = X2;
      l.ry = Y;
      l.hc = false;
      if (!C2.p.sinF) out.push({ fig: f, x: X2, y: Y, z: 0, mira: l.mira, ex: e / Math.sqrt(s), ey: e * s, ez: e / Math.sqrt(s), flash: null, aura: null, tinte: l.o.tinte, l });
      for (const [k2, x, y, z, rot, esc2, gi] of C2.p.cosas?.(C2, C2.u, C2.t, l) || []) cosa(k2, C2.x + C2.m * x, C2.y0 + y, z, rot, esc2, null, gi);
      return out;
    }
    for (const l of M.ls) {
      if (l.est === "muerto") {
        l.tAnt = null;
        continue;
      }
      const a = l.paro > 0 || M.cine && M.cine.l !== l && M.cine.parar ? 0 : al;
      let x = mez(l.px, l.x, l.paro > 0 ? 1 : al), y = mez(l.py, l.y, l.paro > 0 ? 1 : al);
      if (l.paro > 0 && l.est === "vuelo") {
        x += (l.paro & 1 ? 1 : -1) * 0.045 * Math.min(1, l.paro / 6);
      }
      if (l.est === "prepara" && l.t > 8) x += rnd(-0.012, 0.012) * (1 + l.carga);
      const f = l.fig;
      if (!(this.pausa && l.hc)) {
        l.posa(l.est === "prepara" && l.t >= 8 ? 0 : a, l.A);
        if (l.est === "vuelo" && l.fuerte) {
          const v = Math.atan2(l.ky + l.vy, Math.abs(l.kx));
          l.A[45] += lim(v * 40, -50, 50);
        }
        if (this.parpadeo(l)) l.A[42] = Math.max(l.A[42], 1);
        const vi = l.vi || (l.vi = new Vida(l)), V3 = vi.aplica(l, l.A, M.t + (l.paro > 0 ? 1 : a), M.ls, this.modo === "menu");
        f.yaw = vi.yaw;
        f.calc(V3);
        const t = l.tAnt, dx = t ? x - t[0] : 0, dy = t ? y - t[1] : 0;
        if (pasos && !(l.paro > 0)) {
          const k2 = Math.min(3, pasos);
          for (let i = 0; i < k2; i++) f.cadenas(l.mira * dx / k2 / l.esc, dy / k2 / l.esc, (this.esc.d.viento || 0.5) * l.mira * (this.esc.d.vientoX || 1), l.suelo ? 0 : -3, M.t + i);
          l.tAnt = [x, y];
          l.hc = true;
        } else if (!l.hc || dt === 0) {
          f.cadenas(0, 0, 0, l.suelo ? 0 : -3, M.t);
          l.tAnt = [x, y];
          l.hc = true;
        } else f.cadenas(0, 0, 0, l.suelo ? 0 : -3, M.t);
        f.piel();
        f.yaw = 22;
      }
      const s = 1 + (l.vi ? l.vi.V[44] : l.A[44]), c = l.d.color;
      l.rx = x;
      l.ry = y;
      if (l.invis) continue;
      let au = null;
      const pul = 0.5 + 0.5 * Math.sin(this.t * 9);
      if (l.final) au = [c[0] * 1.6, c[1] * 1.6, c[2] * 1.6, 0.9 + pul * 0.6];
      else if (l.gigante > 0) au = [1.6, 0.7, 0.2, 0.8 + pul * 0.5];
      else if (l.cachopo > 0) au = [1.6, 1, 0.25, 0.55 + pul * 0.4];
      else if (l.est === "prepara" && l.t > 8) au = [2.2, 1.6, 0.5, l.carga * (0.8 + pul)];
      else if (l.inv > 0 && l.est !== "final") au = [0.8, 0.9, 1.2, 0.35 + 0.35 * (M.t >> 1 & 1)];
      else if (l.est === "final") au = [c[0] * 2, c[1] * 2, c[2] * 2, 0.8];
      if (au) au[3] *= 0.25 + 0.75 * (this.M.nor || 1);
      let es = null;
      {
        const qx = l.est === "muerto" ? 0 : l.vx + l.kx, qy = l.suelo ? 0 : l.vy + l.ky, q2 = Math.hypot(qx, qy), um = l.est === "vuelo" ? 0.17 : l.est === "esquivaA" || l.est === "ataque" || l.est === "dash" ? 0.15 : 0.24;
        if (q2 > um && !(l.paro > 0)) {
          const k2 = Math.min(0.42, (q2 - um) * 2.6);
          es = [qx / q2 * k2, qy / q2 * k2, 0, k2];
        }
      }
      out.push({ fig: f, estira: es, x, y, z: l.est === "suelo" ? 0.1 : 0, mira: l.mira, ex: l.esc / Math.sqrt(s), ey: l.esc * s, ez: l.esc / Math.sqrt(s), flash: l.flash > 0 ? [2, 1.85, 1.7, l.flash * (this.foto ? 0.1 : 0.5)] : null, aura: au, tinte: l.o.tinte, l });
      if (l.pct > 99 && pasos && this.modo === "combate" && (l.humo = (l.humo || 0) + pasos) > (l.pct > 149 ? 3 : 6)) {
        l.humo = 0;
        const h = l.modelo.alto * l.esc;
        this.fx.p(x + rnd(-0.22, 0.22), y + h * rnd(0.35, 0.9), rnd(-0.3, 0.2), -l.vx * 8 + rnd(-0.2, 0.2), rnd(0.9, 1.7), 0, rnd(0.7, 1.2), 0.2, rnd(0.55, 0.95), rnd(4) | 0, 0, [0.2, 0.18, 0.18], l.pct > 149 ? 0.62 : 0.46, { rot: rnd(6.28), vr: rnd(-1.5, 1.5), in: 0.15, fr: 0.8 });
        if (l.pct > 149) this.fx.p(x + rnd(-0.25, 0.25), y + h * rnd(0.3, 0.9), 0.2, rnd(-0.8, 0.8), rnd(1.4, 2.8), 0, rnd(0.3, 0.6), 0.06, 0.02, 6, 1, [6, 2.4, 0.5], 1, { vel: 1, asp: 2.4 });
      }
      if (l.cachopo > 0) {
        const g2 = B.WPR * 9, G2 = f.G, w = f.punto(B.WPR, 0.42, 0, 0), m2 = l.mira, R = [G2[g2] * m2, G2[g2 + 1], G2[g2 + 2], G2[g2 + 3] * m2, G2[g2 + 4], G2[g2 + 5], G2[g2 + 6] * m2, G2[g2 + 7], G2[g2 + 8]];
        const o = cosa("cachopo", x + m2 * w[0] * l.esc, y + w[1] * l.esc, w[2] * l.esc, 0, 1.25 * l.esc, R);
        if (o) o.espejo = m2;
      }
      if (l.mv && l.mv.vagoneta && l.t > 4 && l.t < l.mv.s + l.mv.a + 6) cosa("vagoneta", x, y + 0.02 + Math.abs(Math.sin(M.t * 0.9)) * 0.03, 0, Math.sin(M.t * 0.7) * 0.03, 1.12);
      this.trazo(l, f, x, y);
    }
    const fx = this.fx, T3 = M.t + al;
    for (const p of M.pr) {
      const x = mez(p.px, p.x, al), y = mez(p.py, p.y, al), r = p.rot + p.vr * al;
      switch (p.tipo) {
        case "plato":
          cosa("plato", x, y, 0, r * 0.3 + 0.35, 1, null, T3 * 0.5);
          break;
        case "dinamita":
        case "madrena":
        case "potin":
        case "hielo":
          cosa(p.tipo, x, y, 0, r, p.tipo === "hielo" ? 0.95 : p.tipo === "dinamita" ? 1 : 1.15);
          break;
        case "queso":
          cosa("queso", x, y - 0.02, 0, 0, 1.1, null, 0.7);
          break;
        case "pipa":
          cosa("pipa", x, y, 0, r, 1.05, null, PI / 2);
          break;
        case "roca":
          cosa("roca", x, y, 0, r, 1.05);
          break;
        case "vagon":
          cosa("vagoneta", x, y - 0.6 + Math.abs(Math.sin(T3 * 0.9)) * 0.02, -0.1, Math.sin(T3 * 0.8) * 0.02, 1.18, null, PI / 2 * 0);
          this.M.luces.push({ x: x + p.dir * 1.6, y: y + 0.5, z: 0.8, r: 9, c: [1, 0.72, 0.36], i: 9 });
          break;
        case "pote":
          cosa("pote", x, y, 0, 0.06 * Math.sin(T3 * 0.2), 1.9);
          break;
        case "cachopo":
          cosa("cachopo", x, y + 0.1 + 0.06 * Math.sin(T3 * 0.08), 0, 0, 1.1, null, T3 * 0.03);
          fx.p(x, y + 0.1, -0.3, 0, 0, 0, 1e-4, 1.2, 1.2, 4, 1, [0.7, 0.45, 0.1], 1);
          break;
        case "culin":
          cosa("culin", x, y + 0.08, 0, p.de ? r : 0, 1.15, null, p.de ? 0 : T3 * 0.02);
          if (!p.de) fx.p(x, y + 0.1, -0.3, 0, 0, 0, 1e-4, 1, 1, 4, 1, [0.35, 0.55, 0.1], 1);
          break;
        case "cruzv": {
          const cz = cosa("cruzv", x, y, 0, 0.1 * Math.sin(T3 * 0.05), 1, null, -PI / 2 + Math.sin(T3 * 0.03) * 0.8), h = 0.5 + 0.5 * Math.sin(T3 * 0.12), nr = this.M.nor || 1;
          if (cz) cz.flash = [1.9 * nr, 1.25 * nr, 0.34 * nr, 0.26 + h * 0.14];
          fx.p(x, y, -0.4, 0, 0, 0, 1e-4, 1.9 + h * 0.3, 2, 4, 1, [1.8, 1.25, 0.35], 1);
          fx.p(x, y, -0.35, 0, 0, 0, 1e-4, 1.6 + h * 0.4, 1.6, 5, 1, [2.6, 2, 0.8], 0.8, { rot: T3 * 0.01 });
          this.M.luces.push({ x, y, z: 0.8, r: 7, c: [1, 0.75, 0.3], i: 5 + h * 3 });
          break;
        }
        case "picos": {
          const k2 = Math.min(1, p.t / 4) * (p.t > 18 ? 1 - (p.t - 18) / 8 : 1);
          cosa("roca", x, y - 0.75 + k2 * 0.75, 0, p.rot + PI / 2, 0.85 + p.k * 0.08);
          break;
        }
        case "cruz": {
          const C2 = COL.luz, q2 = 1 - Math.max(0, p.t - 46) / 12;
          for (let i = 0; i < 2; i++) fx.p(x, y, 0.1, 0, 0, 0, 1e-4, i ? 0.3 : 0.62, 0.6, 5, 1, i ? [9, 8, 5] : C2, q2, { rot: r, asp: 1 });
          fx.p(x, y, 0, 0, 0, 0, 1e-4, 1.1, 1, 4, 1, C2.map((v) => v * 0.3), q2);
          this.M.luces.push({ x, y, z: 0.5, r: 5, c: [1, 0.75, 0.25], i: 6 });
          break;
        }
        case "perla": {
          const s = p.r * 1.25, C2 = COL.agua;
          fx.p(x, y, 0.1, 0, 0, 0, 1e-4, s, s, 10, 0.35, [1, 2.6, 3], 0.95, { rot: Math.sin(T3 * 0.2) * 0.2, asp: 1 + 0.08 * Math.sin(T3 * 0.5) });
          fx.p(x, y, 0, 0, 0, 0, 1e-4, s * 2, s * 2, 4, 1, C2.map((v) => v * 0.24), 1);
          fx.p(x, y, 0.15, 0, 0, 0, 1e-4, s * 1.1, 1, 13, 1, C2.map((v) => v * 0.3), 0.8, { rot: -T3 * 0.25 });
          this.M.luces.push({ x, y, z: 0.5, r: 5, c: [0.2, 0.8, 1], i: 5 });
          break;
        }
        case "nube": {
          for (let i = 0; i < 3; i++) fx.p(x + rnd(-0.75, 0.75), y + rnd(-0.16, 0.22), rnd(-0.4, 0.5), 0, 0, 0, rnd(0.22, 0.4), rnd(0.5, 0.8), 0.8, rnd(4) | 0, 0, elige([[0.3, 0.33, 0.42], [0.5, 0.55, 0.68], [0.18, 0.2, 0.27]]), 0.7, { rot: rnd(6), in: 0.25 });
          if (Math.random() < 0.1) fx.p(x + rnd(-0.6, 0.6), y, 0.5, 0, 0, 0, 0.1, 0.5, 0.5, 11, 1, [3, 5, 10], 1);
          break;
        }
        case "nubegas":
          break;
      }
    }
    sitio(T3);
    const k = M.ls.filter((l) => l.est === "escudo" || l.est === "escudoG");
    for (const l of k) {
      const c = l.centro(), s = 0.55 + 0.75 * l.esc_ / 50, r = l.modelo.alto * 0.62 * l.esc * s, h = l.golpeE > 0 ? 1.6 : 1, C2 = l.d.color;
      fx.p(l.rx, c[1], 0.5, 0, 0, 0, 1e-4, r * 1.12, r, 7, 1, [C2[0] * 1.6 * h, C2[1] * 1.6 * h, C2[2] * 1.6 * h], 0.85);
      fx.p(l.rx, c[1], 0.45, 0, 0, 0, 1e-4, r * 1.05, r, 13, 1, [C2[0] * 0.5 * h, C2[1] * 0.5 * h, C2[2] * 0.5 * h], 0.55, { rot: this.t * 1.5 });
      fx.p(l.rx, c[1], 0.4, 0, 0, 0, 1e-4, r * 1.25, r, 4, 1, [C2[0] * 0.35, C2[1] * 0.35, C2[2] * 0.35], 0.8);
    }
    for (const l of M.ls) {
      if (l.est === "renace") {
        for (let i = 0; i < 2; i++) fx.p(l.rx + rnd(-0.8, 0.8), l.ry - 0.12 + rnd(-0.1, 0.05), rnd(-0.4, 0.5), 0, 0, 0, 0.35, 0.5, 0.7, rnd(4) | 0, 0, [2.6, 2.8, 3.1], 0.5, { in: 0.3, rot: rnd(6) });
        fx.p(l.rx, l.ry + 3, -0.4, 0, 0, 0, 1e-4, 1.1, 1, 4, 1, [1.2, 1.4, 1.8], 0.8, { asp: 0.35 });
      }
      if (l.cachopo > 0) l.cachopo -= pasos;
      if (l.d.flota && !l.suelo === false && l.est !== "muerto" && pasos && M.t % 3 === 0) fx.p(l.x + rnd(-0.45, 0.45), l.y + 0.06, rnd(-0.3, 0.3), -l.vx * 20, 0.1, 0, 0.6, 0.35, 0.6, rnd(4) | 0, 0, [0.75, 0.82, 1], 0.35, { in: 0.2, rot: rnd(6) });
    }
    return out;
  }
  // la estela del arma, la mano o el pie mientras pegan
  trazo(l, f, x, y) {
    const mv = l.mv;
    if (mv && l.est === "ataque" && l.t >= mv.s - 3 && l.t <= mv.s + mv.a + 3 && !mv.vagoneta && mv.an !== "conjura") {
      const C2 = COL[l.cachopo > 0 ? "fuego" : mv.fx] || COL.corte, k = mv.b, W = (b, X2) => {
        const p = f.punto(b, X2 || 0);
        return [x + l.mira * p[0] * l.esc, y + p[1] * l.esc, p[2] * l.esc];
      }, q2 = C2.map((v) => v * (mv.sm || mv.nom ? 0.75 : 0.5));
      if (k === "arma") {
        const u = f.m.fis.punta[0];
        this.fx.estela(l.i + "a", W(B.WPR, u * 0.35), W(B.WPR, u * 1.03), q2, 1);
      } else if (k === "manoR" || k === "manos") {
        const p = W(B.HAR), o = W(B.FAR), d = [p[0] + (p[0] - o[0]) * 0.8, p[1] + (p[1] - o[1]) * 0.8, p[2]];
        this.fx.estela(l.i + "r", [mez(o[0], p[0], 0.6), mez(o[1], p[1], 0.6), p[2]], d, q2, 1);
        if (k === "manos") {
          const a = W(B.HAL), b = W(B.FAL);
          this.fx.estela(l.i + "l", [mez(b[0], a[0], 0.6), mez(b[1], a[1], 0.6), a[2]], [a[0] + (a[0] - b[0]) * 0.8, a[1] + (a[1] - b[1]) * 0.8, a[2]], q2, 1);
        }
      } else if (k === "manoL") {
        const a = W(B.HAL), b = W(B.FAL);
        this.fx.estela(l.i + "l", [mez(b[0], a[0], 0.5), mez(b[1], a[1], 0.5), a[2]], [a[0] + (a[0] - b[0]) * 0.7, a[1] + (a[1] - b[1]) * 0.7, a[2]], q2, 1);
      } else if (k === "pieR" || k === "pies") {
        const a = W(B.FTR), b = W(B.SHR);
        this.fx.estela(l.i + "p", [mez(b[0], a[0], 0.5), mez(b[1], a[1], 0.5), a[2]], [a[0] + (a[0] - b[0]) * 0.45, a[1] + (a[1] - b[1]) * 0.45, a[2]], q2, 1);
      }
    }
  }
  parpadeo(l) {
    l.pp = l.pp ?? rnd(200);
    return l.mundoT = (l.mundoT || 0) + 1, (l.mundoT + l.pp * 7) % 210 < 7;
  }
  // ---- cámara
  camara(dt, al) {
    const M = this.mundo, R = this.M, c = this.cam, asp = R.w / R.h, ver = asp < 0.95;
    if (this.foto) {
      this.foto.camara(R, asp);
      R.fx.vel = R.fx.ca = R.fx.rb = R.fx.bn = 0;
      R.fx.fun[3] = 0;
      return;
    }
    if (this.rep) {
      const s2 = this.sinSacudida ? 0 : this.fx.sac * this.fx.sac * 0.05, T4 = this.t * 31;
      R.fx.vel = 0;
      this.rep.camara(R, ver, Math.sin(T4) * s2, Math.sin(T4 * 1.13 + 4) * s2);
      return;
    }
    if (this.cineF) {
      const s2 = this.sinSacudida ? 0 : this.fx.sac * this.fx.sac, T4 = this.t * 31, a = s2 * 0.055, h = this.t * 1.3;
      R.fx.vel = R.fx.bn = 0;
      R.fx.sat = 1;
      this.cineF.camara(R, (Math.sin(T4) * 0.6 + Math.sin(T4 * 2.3) * 0.4) * a + Math.sin(h) * 6e-3, (Math.sin(T4 * 1.13 + 4) * 0.6 + Math.sin(T4 * 2.6 + 1) * 0.4) * a + Math.sin(h * 1.37) * 6e-3, ver);
      return;
    }
    let fov = (ver ? 44 : 31) * G2R, tx = 0, ty = 3, d = 25, k = 5;
    if (this.modo !== "combate") {
      this.camLibre?.(dt);
      return;
    }
    const vivos2 = M.ls.filter((l) => l.est !== "muerto" && !(l.vidas <= 0));
    if (vivos2.length) {
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      const Z = this.esc.zona;
      for (const l of vivos2) {
        const x = lim(l.x, Z.x0 + 3, Z.x1 - 3), y = lim(l.y, -5, Z.y1 - 4), h = l.modelo.alto * l.esc;
        x0 = Math.min(x0, x - 1.5 - (l.mira < 0 ? 1 : 0));
        x1 = Math.max(x1, x + 1.5 + (l.mira > 0 ? 1 : 0));
        y0 = Math.min(y0, y - 0.8);
        y1 = Math.max(y1, y + h + 0.6);
      }
      const tn = Math.tan(fov / 2);
      d = Math.max((x1 - x0) / 2 / (tn * asp) + 1.5, (y1 - y0) / 2 / tn * 1.16 + 0.8, ver ? 11.5 : innerHeight < 500 ? 9.4 : 10.4);
      d = Math.min(d, ver ? 44 : 33);
      tx = (x0 + x1) / 2;
      ty = (y0 + y1) / 2 + d * tn * (ver ? 0 : -0.06);
      const L2 = Math.max(0, 13.5 - d * tn * asp * 0.62);
      tx = lim(tx, -L2 - 1, L2 + 1);
      ty = lim(ty, Math.min(4, -4.6 + d * tn * 0.8), 9);
    }
    let ez = 0, ex = 0, ey = 0.35, gi = 0;
    const cine = M.cine;
    if (cine && cine.tipo === "intro") {
      const l = cine.l, t = cine.t / cine.dur, s2 = esc(0, 0.16, t) * (1 - esc(0.9, 1, t));
      const h = l.modelo.alto * 0.62;
      tx = mez(tx, l.x + l.mira * 0.35, s2);
      ty = mez(ty, l.y + h, s2);
      d = mez(d, 5.2 - t * 0.7, s2);
      ex = l.mira * 1.5 * s2;
      gi = l.mira * -0.1 * s2;
      k = 14;
      fov = mez(fov, 34 * G2R, s2);
      R.fx.vel = s2 * 0.8;
      R.fx.sat = mez(1, 0.75, s2);
    } else R.fx.vel = amort(R.fx.vel, 0, 6, dt);
    if (this.zoomKO > 0) {
      this.zoomKO -= dt;
      const z = this.zP, s2 = esc(0, 0.12, this.zD - this.zoomKO) * esc(0, 0.16, this.zoomKO);
      tx = mez(tx, z[0], s2);
      ty = mez(ty, z[1], s2);
      d = mez(d, 6.2, s2);
      gi = 0.07 * s2 * z[2];
      k = 20;
    }
    if (this.podio) {
      const p = this.podio, l = p.l, tn = Math.tan(fov / 2);
      d = (ver ? 7.4 : 6.2) * p.k - Math.min(0.7, p.t * 0.06);
      tx = l.x + (ver ? 0 : d * tn * asp * 0.44);
      ty = l.y + l.modelo.alto * l.esc * 0.52 - (ver ? d * tn * 0.34 : 0);
      ex = -0.9 + Math.sin(p.t * 0.35) * 0.5;
      ey = -0.25;
      p.t += dt;
      k = 5;
      if (p.ya) {
        c.x = tx;
        c.y = ty;
        c.d = d * 1.25;
        c.ex = ex;
        c.gi = 0;
        p.ya = 0;
      }
      if (dt) for (let i = 0, n = p.t < 0.1 ? 24 : 2, h = p.t < 0.1 ? 0.3 : 5.2; i < n; i++) this.fx.p(l.x + rnd(-5, 7), l.y + rnd(h, 5.2), rnd(-2.4, 1.6), rnd(-0.5, 0.5), rnd(-1.6, -0.8), 0, 4.2, rnd(0.05, 0.085), 0.05, 14, 0.12, elige([l.d.color.map((v) => v * 2.2 * (R.nor || 1)), [2.6, 2.5, 2.3], [2.6, 1.9, 0.5]].map((q2) => q2.map((v) => v * (R.nor || 1)))), 1, { fr: 0.2, rot: rnd(6), vr: rnd(-9, 9), osc: 0.35 });
    } else if (M.fin && this.finT > 1.6 && M.fin.gana?.[0]) {
      const l = M.fin.gana[0], s2 = esc(1.6, 3, this.finT);
      tx = mez(tx, l.x + l.mira * 0.3, s2);
      ty = mez(ty, l.y + l.modelo.alto * 0.58, s2);
      d = mez(d, ver ? 8.5 : 6.4, s2);
      ex = l.mira * 1.3 * s2;
      k = 3.5;
    }
    if (this.intro > 0 && this.introD > 1) {
      const t = 1 - this.intro / this.introD, n = M.ls.length, ini = 0.22, fin = 0.8;
      if (t < ini) {
        const s2 = esc(0, 1, t / ini);
        c.x = mez(-3.6, -1.4, s2);
        c.y = mez(6.6, 4.2, s2);
        c.d = mez(34, 26.5, s2);
        ex = -2.4 * (1 - s2);
        k = 0;
      } else if (t < fin) {
        const i = Math.min(n - 1, (t - ini) / (fin - ini) * n | 0), l = M.ls[i], q2 = (t - ini) / (fin - ini) * n % 1;
        if (this.pres !== i) {
          this.pres = i;
          c.x = l.x - l.mira * 0.5;
          c.y = l.y + l.modelo.alto * 0.55;
          c.d = 6.4;
          this.ui?.presenta(l);
        }
        tx = l.x + l.mira * (0.1 + q2 * 0.5);
        ty = l.y + l.modelo.alto * 0.6;
        d = 5.6;
        ex = l.mira * (2.2 - q2);
        k = 5;
      } else {
        if (this.pres !== -1) {
          this.pres = -1;
          this.ui?.presenta(null);
        }
        k = 6;
      }
    } else this.pres = null;
    if (this.corteCam) {
      this.corteCam = false;
      c.x = tx;
      c.y = ty;
      c.d = d * 0.94;
      c.ex = c.gi = 0;
      c.fov = fov;
    }
    c.x = amort(c.x, tx, k, dt);
    c.y = amort(c.y, ty, k, dt);
    c.d = amort(c.d, d, k * 0.75, dt);
    c.ex = amort(c.ex || 0, ex, Math.max(6, k), dt);
    c.gi = amort(c.gi || 0, gi, 9, dt);
    c.fov = amort(c.fov || fov, fov, 10, dt);
    const s = this.sinSacudida ? 0 : this.fx.sac * this.fx.sac, T3 = this.t * 31, sh = (f, o) => Math.sin(T3 * f + o) * 0.6 + Math.sin(T3 * f * 2.3 + o * 2.1) * 0.4, amp = s * c.d * 0.02;
    const sx = sh(1, 0) * amp, sy = sh(1.13, 4) * amp;
    R.camara([c.x * 0.9 + c.ex + sx, c.y + ey + sy, c.d + ez], [c.x + sx * 0.6, c.y + sy * 0.6, 0], c.fov, c.gi + sh(0.9, 7) * s * 0.025, 0, ver ? 0 : 0);
  }
  dibuja(lista, dt) {
    const R = this.M, E4 = this.esc, F = R.fx;
    F.rb = amort(F.rb, 0, 7, dt);
    F.ca = amort(F.ca, 0, 6, dt);
    if (this.bnT > 0) {
      this.bnT -= dt;
      F.bn = this.bnT > 0 ? 1 : 0;
      F.neg = this.bnT > 0.066 ? 1 : 0;
    } else F.bn = 0;
    R.destello = Math.max(0, (R.destello || 0) - dt * 1.6);
    const g2 = this.sinDestellos ? 0 : R.destello;
    F.fun[0] = 3;
    F.fun[1] = 3.4;
    F.fun[2] = 4.4;
    F.fun[3] = 0;
    this.osc = amort(this.osc || 0, this.cineF ? this.cineF.p.q === void 0 ? 0.45 : 0 : this.fx.oscuro > 0 || this.mundo?.cine?.tipo === "intro" ? 1 : 0, this.cineF ? 40 : 6, dt);
    if (this.fx.oscuro > 0) this.fx.oscuro -= dt;
    F.exp = (1 - 0.52 * this.osc) * (1 + Math.min(0.75, g2 * 1.5));
    if (this.cineF && !this.cineF.fin) {
      const C2 = this.cineF, K = C2.E, ce = C2.p.q === void 0;
      R.leve = C2.p.leve ? C2.p.leve(C2.t) : 1;
      const nor = R.nor;
      if (!ce) R.nor = 1;
      R.puntos();
      R.huesos(lista);
      R.sombras(K, lista);
      R.empieza();
      if (!ce) C2.fondo(R);
      R.figuras(K, lista);
      if (ce) E4.dibuja(R, lista);
      this.fx.dibuja(K);
      R.termina(K);
      R.nor = nor;
      return;
    }
    E4.d.luces?.(E4, R);
    R.puntos();
    R.huesos(lista);
    R.sombras(E4, lista);
    E4.reflejar?.(R, lista);
    R.empieza();
    R.figuras(E4, lista);
    E4.dibuja(R, lista);
    this.fx.dibuja(E4);
    R.termina(E4);
  }
  ralentiza(v, t) {
    if (this.enRep) return;
    this.vel = v;
    this.lentoT = t;
  }
  // ---- cada suceso del combate, en imagen y sonido
  suceso(e, rep) {
    if (rep) {
      if (e.n === "fin" || e.n === "final" || e.n === "renace" || e.n === "listo") return;
      const u = this.ui, S3 = this.S;
      this.ui = null;
      this.enRep = true;
      if (S3) S3.callado = true;
      try {
        this.suceso(e);
      } finally {
        this.ui = u;
        this.enRep = false;
        if (S3) S3.callado = false;
      }
      return;
    }
    const fx = this.fx, S2 = this.S, l = e.l, M = this.mundo, s = (n, o) => S2?.toca(n, { x: e.x ?? l?.x ?? 0, ...o }), px = l ? l.x : e.x, py = l ? l.y : e.y, pol = this.esc.d.polvo || [0.62, 0.55, 0.46];
    switch (e.n) {
      case "golpe": {
        fx.golpe(e, S2);
        const k = lim(e.kb / 110, 0, 1.4);
        l.vi?.empuja("golpe", 0.35 + k * 0.8, (e.dir || 1) * l.mira);
        if (e.de && e.de !== l) e.de.vi?.empuja("pega", 0.4 + k * 0.7);
        s("golpe", { k, fx: e.fx, d: e.d, de: e.de?.id, arma: e.de?.mv?.b === "arma", mortal: e.mortal && l.vidas > 0 });
        if (!e.mortal && e.kb > 92) S2?.dice("meco", 1, 0.12);
        else if (l.combo === 6) S2?.dice("combo", 1);
        if (l.ia === 0 && e.d > 6) this.ui?.vibra(12 + k * 30);
        this.ui?.pct(l, e.d);
        if (e.fuerte && e.d > 9) {
          this.M.fx.ca = Math.min(0.4, 0.1 + k * 0.2);
          s("queja", { l });
        }
        if (e.mortal && l.vidas > 0) {
          const ult = l.vidas === 1 && !M.reglas.sinFin && new Set(M.ls.filter((q3) => q3.vidas > 0).map((q3) => q3.equipo)).size === 2;
          this.bnT = this.sinDestellos ? 0 : 0.13;
          {
            const t = (e.de || l).d.color, x = Math.max(...t);
            this.M.fx.tin = t.map((v) => (v / x) ** 1.25);
          }
          this.M.fx.rb = 0.22;
          const q2 = this.M.fx.rc;
          q2[0] = 0.5;
          q2[1] = 0.5;
          if (this.enRep) break;
          if (ult) {
            this.zP = [e.x, e.y, e.dir];
            this.zD = this.zoomKO = 0.85;
            this.ralentiza(0.12, 0.75);
            s("final_golpe");
          } else {
            l.paro += 6;
            if (e.de) e.de.paro += 6;
          }
        }
        break;
      }
      case "ataque": {
        const m2 = e.mv;
        s(m2.fx === "agarre" ? "agarre" : "zas", { k: m2.sm ? 1 : m2.nom ? 0.8 : 0.35, fx: m2.fx });
        if (m2.nom) this.ui?.especial?.(l, m2.nom);
        break;
      }
      case "suelta":
        s("zas", { k: 1, fx: l.mv?.fx });
        s("grito", { l });
        break;
      case "carga":
        s("carga");
        break;
      case "cargando": {
        const c = l.centro(), a = rnd(6.28), r = 1.5, C2 = e.magia ? COL.agua : [6, 4.4, 1.4];
        fx.p(c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, 0.3, -Math.cos(a) * 5, -Math.sin(a) * 5, 0, 0.28, 0.1, 0.03, 6, 1, C2, 1, { vel: 1, asp: 3 });
        if (e.magia) {
          const h = l.hueso(B.HAR, 0.1);
          fx.p(h[0], h[1], 0.5, 0, 0, 0, 0.09, 0.3 + (l.cargaE || 0) * 8e-3, 0.3, 10, 0.5, [1, 2.6, 3], 0.9);
        }
        break;
      }
      case "apunta":
        fx.p(l.x + l.mira * (3 + Math.min(1, e.k / 55) * 5.2), l.y + 0.1, 0.3, 0, 0, 0, 0.06, 0.6, 0.6, 7, 1, [2, 4, 9], 0.9, { asp: 1 });
        break;
      case "aviso":
        fx.p(e.x, e.y + 0.15, 0.3, 0, 0, 0, 0.16, 0.3, 1, 7, 1, [2.4, 4.6, 10], 1);
        break;
      case "pisoton":
        fx.polvo(px + l.mira * 0.7, py, 12, pol, 5, 0.7, 0.7, 0.5);
        fx.sacude(0.26);
        fx.p(px + l.mira * 1.1, py + 0.06, 0.6, 0, 0, 0, 1.4, 1, 1.05, 11, 0, [0.05, 0.04, 0.04], 0.5, { asp: 1.6 });
        s("pisoton");
        break;
      case "temblor":
        fx.polvo(px, py, 26, pol, 8, 0.9, 0.9, 0.55);
        fx.sacude(0.62);
        fx.onda(px, py + 0.3, 0.03, 4.5, 0.45);
        fx.anillo(px, py + 0.15, 3.4, [4, 2.6, 1.2], 0.4, 1);
        fx.trozos(px, py + 0.1, 14, pol.map((v) => v * 0.8));
        s("temblor");
        break;
      case "salto":
        l.vi?.empuja("salta", 1);
        fx.polvo(px, py, 5, pol, 1.8, 0.4, 0.45, 0.35);
        s("salto", { l });
        break;
      case "salto2":
        l.vi?.empuja("salta", 0.8);
        fx.anillo(px, py + 0.1, 0.9, l.d.color.map((v) => v * 2.6), 0.28, 1);
        for (let i = 0; i < 6; i++) fx.p(px + rnd(-0.3, 0.3), py + 0.1, 0.2, rnd(-2, 2), rnd(-3, -1), 0, 0.35, 0.12, 0.02, 4, 1, l.d.color.map((v) => v * 3), 1);
        s("salto2");
        break;
      case "aterriza": {
        const k = lim(-e.v / 0.25, 0, 1.3);
        l.vi?.empuja("aterriza", 0.25 + k * 0.8);
        if (k > 0.25) fx.polvo(px, py, 3 + k * 6 | 0, pol, 1.6 + k * 2, 0.35 + k * 0.25, 0.5, 0.4);
        s("aterriza", { k });
        break;
      }
      case "cae":
        fx.polvo(px, py, 12, pol, 3.5, 0.7, 0.7, 0.5);
        fx.sacude(0.2);
        s("cae");
        break;
      case "rebota":
        fx.polvo(px, py, 10, pol, 4, 0.6, 0.6, 0.5);
        fx.estrella(px, py + 0.4, 0.8, [5, 4, 2]);
        fx.sacude(0.25);
        s("cae");
        break;
      case "dash":
        fx.polvo(px - l.mira * 0.4, py, 5, pol, 3, 0.45, 0.45, 0.4, -l.mira);
        s("dash");
        break;
      case "derrapa":
        fx.polvo(px + l.mira * 0.4, py, 5, pol, 2, 0.4, 0.5, 0.4, l.mira);
        s("derrapa");
        break;
      case "pisa":
        fx.polvo(px, py, 1, pol, 0.8, 0.28, 0.4, 0.25, -l.mira);
        s("paso", { l });
        break;
      case "rueda":
        fx.polvo(px, py, 5, pol, 2, 0.4, 0.5, 0.35);
        s("dash");
        break;
      case "esquiva":
        s("esquiva");
        break;
      case "caeR":
        fx.p(px, py + 1.4, 0.6, 0, 0, 0, 0.18, 0.35, 0.9, 5, 1, [6, 6, 7], 1);
        s("caeR");
        break;
      case "listo":
        S2?.dice("final", 2, 0.1);
        break;
      case "escudo":
        s("escudo");
        break;
      case "bloquea":
        l.vi?.empuja("bloquea", 1);
        fx.estrella(e.x, e.y, 0.7, l.d.color.map((v) => v * 4));
        fx.chispas(e.x, e.y, 8, l.d.color.map((v) => v * 4), 6);
        s("bloquea");
        break;
      case "perfecto":
      case "tecnica": {
        const c = l.centro();
        fx.estrella(c[0], c[1], 1.8, [8, 8, 9], 0.22, 5);
        fx.anillo(c[0], c[1], 2.4, [5, 6, 8], 0.3);
        fx.luz(c[0], c[1], [0.8, 0.9, 1], 16, 6, 0.3);
        s("perfecto");
        if (e.n === "perfecto") S2?.dice("perfecto", 1, 0.1);
        this.ui?.aviso(e.n === "perfecto" ? "¡Perfecto!" : "¡Aguantó!", l);
        break;
      }
      case "rompe": {
        const c = l.centro();
        fx.estrella(c[0], c[1], 3, l.d.color.map((v) => v * 6), 0.3);
        fx.trozos(c[0], c[1], 24, l.d.color.map((v) => v * 2));
        fx.onda(c[0], c[1], 0.035, 4, 0.45);
        fx.sacude(0.6);
        this.ralentiza(0.35, 0.35);
        s("rompe");
        S2?.dice("roto", 1, 0.2);
        this.ui?.aviso("¡Escudo roto!", l);
        break;
      }
      case "estrellas": {
        const c = l.hueso(B.HEAD);
        for (let i = 0; i < 3; i++) {
          const a = this.t * 3 + i * 2.1;
          fx.p(c[0] + Math.cos(a) * 0.5, c[1] + 0.55, Math.sin(a) * 0.4, 0, 0, 0, 0.34, 0.14, 0.14, 15, 0.6, [3, 2.6, 0.8], 1, { vr: 4 });
        }
        break;
      }
      case "agarra":
        s("agarre2");
        fx.estrella(e.x, e.y, 0.6, [4, 4, 4]);
        break;
      case "abrazo":
        this.ui?.vibra(40);
        s("rugido", { l });
        break;
      case "lanza":
        s("zas", { k: 0.7 });
        break;
      case "borde":
        fx.p(px, l.borde.y, 0.5, 0, 0, 0, 0.2, 0.3, 0.8, 5, 1, [5, 5, 6], 1);
        s("borde");
        break;
      case "para":
        fx.estrella(e.x, e.y, 2.2, [9, 7, 2.5], 0.25, 5);
        fx.anillo(e.x, e.y, 3, [6, 4.6, 1.6], 0.35);
        this.ralentiza(0.25, 0.28);
        s("perfecto");
        this.ui?.aviso("¡Contra!", l);
        break;
      case "refleja":
        fx.anillo(e.x, e.y, 2.2, COL.agua, 0.3);
        fx.estrella(e.x, e.y, 1.1, COL.agua);
        s("refleja");
        break;
      case "puf":
        for (let i = 0; i < 18; i++) {
          const a = rnd(6.28), q2 = rnd(0.5, 3);
          fx.p(e.x + rnd(-0.2, 0.2), e.y + rnd(-0.3, 0.5), rnd(-0.4, 0.6), Math.cos(a) * q2, Math.sin(a) * q2, 0, rnd(0.4, 0.8), 0.3, rnd(0.6, 1.1), rnd(4) | 0, 0, elige([[1.6, 0.5, 0.55], [0.7, 0.28, 0.5], [1.4, 1.2, 1.2]]), 0.75, { fr: 3, rot: rnd(6), vr: rnd(-2, 2) });
        }
        fx.estrella(e.x, e.y, 1, [6, 2, 2]);
        s("puf");
        break;
      case "sube":
        if (e.mv.bum) {
          fx.fuego(px, py + 0.2, 1.5);
          fx.sacude(0.4);
          s("explosion", { k: 0.8 });
        }
        if (l.id === "xana") {
          fx.agua(px, py + 0.1, 26, 9);
          s("agua");
        }
        if (l.id === "osu") {
          fx.polvo(px, py, 16, pol, 5, 0.8);
          fx.sacude(0.25);
          s("rugido", { l });
        }
        if (l.id === "nuberu") s("trueno", { k: 0.3 });
        if (l.id === "pelayo") s("zas", { k: 1, fx: "luz" });
        break;
      case "subiendo": {
        const w = l.id;
        if (w === "xana") {
          fx.agua(px, py - 0.2, 5, 3, -PI / 2, 0.5);
        } else if (w === "mineru") {
          for (let i = 0; i < 3; i++) fx.p(px + rnd(-0.2, 0.2), py, rnd(-0.2, 0.3), rnd(-1, 1), rnd(-5, -2), 0, 0.35, 0.25, 0.5, rnd(4) | 0, 1, [6, 2.4, 0.5], 0.8, { fr: 2, rot: rnd(6) });
          fx.p(px, py, 0, 0, -1, 0, 0.8, 0.3, 0.7, rnd(4) | 0, 0, [0.2, 0.17, 0.16], 0.5, { rot: rnd(6) });
        } else if (w === "nuberu") {
          for (let i = 0; i < 3; i++) fx.p(px + rnd(-0.6, 0.6), py - 0.1 + rnd(-0.15, 0.1), rnd(-0.4, 0.5), 0, -0.6, 0, 0.5, 0.5, 0.8, rnd(4) | 0, 0, [0.6, 0.66, 0.82], 0.6, { rot: rnd(6), in: 0.15 });
        } else if (w === "osu") fx.p(px, py + 0.5, 0, 0, -3, 0, 0.25, 0.4, 0.7, 6, 1, [5, 2.4, 0.8], 0.8, { rot: PI / 2, asp: 2 });
        else fx.chispas(px, py + 1, 2, COL.luz, 4);
        break;
      }
      case "nace": {
        const p = e.p;
        if (p.tipo === "ola") s("ola");
        if (p.tipo === "perla") s("agua", { k: 0.6 });
        if (p.tipo === "cruz") s("luz");
        if (p.tipo === "plato") s("plato");
        if (p.tipo === "nube") s("trueno", { k: 0.15 });
        if (p.tipo === "cruzv") {
          this.ui?.aviso("¡La Cruz de la Victoria!");
          s("cruz");
        }
        break;
      }
      case "muere": {
        const p = e.p;
        if (p.tipo === "plato" || p.tipo === "madrena" || p.tipo === "potin" || p.tipo === "culin" && p.de) {
          fx.trozos(p.x, p.y, 9, p.tipo === "madrena" ? [0.8, 0.5, 0.25] : p.tipo === "culin" ? [0.3, 1.4, 0.5] : void 0);
          if (!e.da) s("loza", { x: p.x });
        }
        if (p.tipo === "hielo") {
          fx.trozos(p.x, p.y, 7, [2, 2.8, 3.4]);
          s("hielo", { x: p.x });
        }
        if (p.tipo === "perla") {
          fx.agua(p.x, p.y, 14, 5, PI / 2, PI);
          fx.anillo(p.x, p.y, 1.6, COL.agua, 0.3);
          s("agua", { x: p.x });
        }
        if (p.tipo === "cruz") fx.chispas(p.x, p.y, 14, COL.luz, 7);
        if (p.tipo === "roca") {
          fx.polvo(p.x, p.y - 0.3, 10, pol, 4, 0.8);
          fx.trozos(p.x, p.y, 12, [0.6, 0.56, 0.5]);
          fx.sacude(0.22);
          s("pisoton", { x: p.x });
        }
        break;
      }
      case "mecha":
        fx.chispas(e.p.x, e.p.y + 0.2, 2, [8, 5, 1.5], 3, PI / 2, 1, 0.06, 0.2);
        break;
      case "bota":
        s("toc", { x: e.p.x, k: 0.4 });
        break;
      case "toc":
        s("toc", { x: e.p.x, k: 1 });
        fx.polvo(e.p.x, e.p.y - 0.4, 4, pol);
        break;
      case "chispas":
        fx.chispas(px - l.mira * 0.5, py + 0.08, 3, [8, 4.5, 1.2], 7, l.mira > 0 ? PI - 0.3 : 0.3, 0.5, 0.07, 0.3);
        if (M.t % 10 === 0) s("vagoneta");
        break;
      case "explosion":
        fx.fuego(e.x, e.y, e.r);
        fx.sacude(e.g ? 1 : 0.22 + e.r * 0.1);
        if (e.g) {
          this.M.destello = 0.5;
          this.M.fx.rb = 0.16;
        }
        s("explosion", { k: e.g ? 1.6 : e.q ? 0.6 : 0.9 });
        break;
      case "gas":
        fx.gas(e.x, e.y, 30, 1, 0.5);
        fx.anillo(e.x, e.y, 2.2, COL.gas, 0.35);
        s("gas");
        break;
      case "gasito":
        fx.gas(e.p.x, e.p.y, 7, 0.8, 0.3);
        break;
      case "tufo":
        fx.gas(e.p.x, e.p.y + 0.25, 1, 0.22, 0.4);
        break;
      case "grieta":
        fx.p(e.x, e.y + 0.08, 0.5, 0, 0, 0, 1.5, 0.9, 0.95, 11, 0, [0.05, 0.04, 0.04], 0.6, { asp: 1.5, rot: rnd(-0.2, 0.2) });
        fx.polvo(e.x, e.y, 7, pol, 2.4, 0.7);
        fx.trozos(e.x, e.y + 0.2, 6, [0.6, 0.55, 0.5]);
        fx.sacude(0.16);
        s("pisoton", { x: e.x, k: 0.5 });
        break;
      case "rayo":
        fx.rayo(e.x, e.y, e.y1, e.g);
        fx.sacude(0.12 + e.g * 0.3);
        s("rayo", { x: e.x, k: e.g });
        break;
      case "rugido": {
        const c = l.centro();
        for (let i = 0; i < 4; i++) fx.luego(i * 0.07, () => fx.p(c[0] + l.mira * (1 + i * 0.7), c[1] + 0.4, 0.5, l.mira * 6, 0, 0, 0.3, 0.5 + i * 0.3, 1.2 + i * 0.4, 7, 1, [4.6, 3, 1.5], 0.9, { asp: 0.5 }));
        fx.onda(c[0] + l.mira * 1.4, c[1] + 0.3, 0.035, 3.4, 0.5);
        fx.sacude(0.4);
        s("rugido", { l });
        break;
      }
      case "sidrazo":
        fx.estrella(e.x, e.y, 2, [9, 7, 2]);
        fx.anillo(e.x, e.y, 2.8, COL.sidra, 0.35);
        for (let i = 0; i < 50; i++) {
          const a = rnd(6.28), q2 = rnd(2, 11);
          fx.p(e.x, e.y, rnd(-0.5, 0.8), Math.cos(a) * q2, Math.sin(a) * q2 + 2, 0, rnd(0.4, 1), rnd(0.07, 0.16), 0.03, 10, 0.5, [3, 2.5, 0.6], 0.9, { g: -14, fr: 0.7 });
        }
        fx.trozos(e.x, e.y, 18, [0.7, 0.42, 0.2]);
        fx.onda(e.x, e.y, 0.03, 3.6, 0.4);
        fx.sacude(0.5);
        s("explosion", { k: 0.6 });
        s("agua");
        break;
      case "cura": {
        const c = l.centro();
        for (let i = 0; i < 20; i++) fx.p(c[0] + rnd(-0.6, 0.6), c[1] + rnd(-0.9, 0.6), rnd(-0.2, 0.5), 0, rnd(1, 2.6), 0, rnd(0.5, 1), 0.12, 0.02, 5, 1, [1.6, 4, 1], 1);
        s("cura");
        this.ui?.aviso("¡Un culín! −28 %", l);
        break;
      }
      case "cachopo":
        s("cachopo");
        this.ui?.aviso("¡Cachopo!", l);
        fx.estrella(px, py + 1, 1.8, [7, 4.6, 1.2], 0.25, 5);
        break;
      case "cruzGolpe":
        fx.golpe({ x: e.p.x, y: e.p.y, kb: 40, d: 5, ang: 90, dir: 1, fx: "luz" });
        s("cruzG", { x: e.p.x });
        break;
      case "cruzRota":
        fx.estrella(e.x, e.y, 3, [10, 8, 3], 0.35, 5);
        fx.trozos(e.x, e.y, 26, [2.4, 1.8, 0.5]);
        fx.anillo(e.x, e.y, 4, COL.luz, 0.5);
        fx.luz(e.x, e.y, [1, 0.8, 0.35], 40, 14, 0.6);
        fx.sacude(0.5);
        this.ralentiza(0.3, 0.3);
        s("cruzR");
        this.ui?.aviso("¡Golpe final listo!", l);
        break;
      case "final": {
        const cine = M.reglas.cine !== false && !!l.d.final.cine;
        this.ui?.golpeFinal(l, cine);
        s("final", { l, d: cine ? 0.78 : 0.35 });
        if (cine) {
          this.fx.limpia();
          this.cineF = new Cine(this, l);
          break;
        }
        this.M.fx.rb = 0.12;
        const c = l.centro();
        fx.luego(0.25, () => {
          fx.estrella(c[0], c[1], 3, l.d.color.map((v) => v * 6), 0.4, 5);
          fx.anillo(c[0], c[1], 5, l.d.color.map((v) => v * 4), 0.6);
          for (let i = 0; i < 60; i++) {
            const a = rnd(6.28), q2 = rnd(2, 12);
            fx.p(c[0], c[1], rnd(-1, 1), Math.cos(a) * q2, Math.sin(a) * q2, 0, rnd(0.4, 1), rnd(0.1, 0.3), 0.02, 6, 1, l.d.color.map((v) => v * 5), 1, { vel: 1, asp: 3, fr: 2 });
          }
        });
        break;
      }
      case "crece":
        fx.anillo(px, py + 1, 6, [6, 3, 1], 0.6);
        fx.sacude(0.8);
        this.M.fx.rb = 0.15;
        s("rugido", { l, k: 1.6 });
        break;
      case "encoge":
        s("puf");
        break;
      case "oscurece":
        this.fx.oscuro = e.d / 60;
        break;
      case "grisu":
        for (let i = 0; i < 50; i++) fx.p(rnd(-9, 9), e.y + rnd(0, 2), rnd(-2, 2), rnd(-0.6, 0.6), rnd(0, 0.5), 0, rnd(1, 2.4), 0.8, rnd(1.2, 2), rnd(4) | 0, 0, [0.5, 0.6, 0.35], 0.22, { in: 0.3, rot: rnd(6) });
        s("gas");
        break;
      case "cruzCae":
        for (let i = 0; i < 24; i++) fx.luego(i / 60, () => {
          const y = mez(18, e.y + 2.2, (i / 23) ** 2);
          fx.p(e.x, y, 0, 0, 0, 0, 0.1, 3.4, 3.4, 5, 1, [9, 7, 2.4], 1);
          fx.p(e.x, y + 4, 0, 0, 0, 0, 0.2, 2, 2, 4, 1, [3, 2.2, 0.7], 0.7, { asp: 0.4 });
        });
        s("luz", { k: 1.5 });
        break;
      case "cruzGolpazo":
        fx.fuego(e.x, e.y + 1.4, 3.2);
        fx.estrella(e.x, e.y + 2.2, 8, [12, 9, 3.4], 0.5, 5);
        for (let i = 0; i < 3; i++) fx.luego(i * 0.08, () => fx.anillo(e.x, e.y + 1.4, 9 + i * 2, [7, 5, 1.8], 0.55));
        for (let i = -6; i <= 6; i++) fx.p(e.x + i * 0.9, e.y + 5, -0.3, 0, 2, 0, 0.7 + rnd(0.4), 0.5, 0.3, 4, 1, [5, 3.8, 1.2], 0.8, { asp: 0.12 });
        for (let i = 0; i < 14; i++) fx.p(e.x + rnd(-0.3, 0.3), e.y + rnd(0, 9), 0, 0, 0, 0, 0.55, 1.4, 0.8, 4, 1, [6, 4.6, 1.6], 0.8, { asp: 0.5 });
        fx.sacude(1.2);
        this.M.destello = 0.6;
        this.M.fx.rb = 0.22;
        s("explosion", { k: 1.6 });
        break;
      case "remolino": {
        for (let i = 0; i < 9; i++) {
          const h = rnd(0, 6.5), a = M.t * 0.3 + i * 0.7 + h, r = 0.5 + h * 0.42;
          fx.p(e.x + Math.cos(a) * r, e.y + h, Math.sin(a) * r * 0.8, -Math.sin(a) * 7, 2.2, Math.cos(a) * 4, 0.3, 0.34, 0.5, rnd() < 0.5 ? 10 : rnd(4) | 0, 0.35, [0.9, 2.4, 2.9], 0.55, { rot: rnd(6) });
        }
        fx.agua(e.x, e.y + 0.1, 4, 5);
        if (M.t % 12 === 0) {
          s("ola", { x: e.x });
          fx.sacude(0.12);
        }
        break;
      }
      case "estallaAgua":
        for (let i = 0; i < 140; i++) {
          const a = rnd(6.28), q2 = rnd(3, 17);
          fx.p(e.x, e.y, rnd(-1, 1), Math.cos(a) * q2, Math.sin(a) * q2 + 2, rnd(-2, 2), rnd(0.5, 1.3), rnd(0.1, 0.3), 0.05, 10, 0.55, [1.1, 2.6, 3.1], 0.9, { g: -10, fr: 1 });
        }
        fx.estrella(e.x, e.y, 6, COL.agua.map((v) => v * 2.4), 0.4);
        for (let i = 0; i < 3; i++) fx.luego(i * 0.07, () => fx.anillo(e.x, e.y, 8 + i * 2, COL.agua, 0.5));
        fx.onda(e.x, e.y, 0.07, 11, 0.7);
        fx.sacude(1.1);
        this.M.destello = 0.35;
        s("agua", { k: 2 });
        s("explosion", { k: 1 });
        break;
      case "potazo":
        fx.polvo(e.x, e.y, 34, pol, 10, 1.2, 1.1, 0.6);
        for (let i = 0; i < 60; i++) {
          const a = rnd(0.3, 2.8), q2 = rnd(3, 13);
          fx.p(e.x, e.y + 1, rnd(-0.6, 1), Math.cos(a) * q2, Math.sin(a) * q2, 0, rnd(0.5, 1.2), rnd(0.08, 0.2), 0.05, 10, 0.1, elige([[1.6, 0.5, 0.15], [2.4, 1.9, 1.1]]), 1, { g: -15 });
        }
        fx.estrella(e.x, e.y + 1, 5, [9, 5, 1.6], 0.35);
        fx.onda(e.x, e.y + 0.5, 0.06, 9, 0.6);
        fx.sacude(1.2);
        this.M.fx.rb = 0.2;
        s("campana");
        s("temblor");
        break;
      case "estelaV": {
        const c = l.centro(), v = Math.hypot(l.kx, l.ky);
        fx.p(c[0], c[1], -0.2, 0, 0.3, 0, 0.55, 0.35, 0.3 + v * 1.6, rnd(4) | 0, 0, [1.1, 1.08, 1.05], 0.5, { rot: rnd(6), in: 0.05 });
        if (v > 0.26) fx.p(c[0], c[1], 0, -l.kx * 12, -l.ky * 12, 0, 0.22, 0.16, 0.04, 6, 1, l.ultimo ? l.ultimo.d.color.map((q2) => q2 * 3) : [4, 4, 4], 1, { vel: 1, asp: 5 });
        break;
      }
      case "ko": {
        const c = e.de ? e.de.d.color : [1, 1, 1];
        if (this.esc.d.agua && e.lado === "b") {
          const y = this.esc.d.agua.y, x = lim(e.x, -18, 18);
          fx.agua(x, y, 70, 13, PI / 2, 0.5, 0.2);
          fx.p(x, y + 2, 0, 0, 3, 0, 0.6, 1.4, 2.2, 4, 1, [1.4, 2.4, 2.8], 0.9, { asp: 0.4 });
          s("chapuzon");
        }
        fx.explosionKO({ ...e, x: lim(e.x, this.esc.zona.x0 + 1, this.esc.zona.x1 - 1) }, c);
        s("ko", { l });
        if (!M.reglas.sinFin && !M.fin) {
          if (l.vidas === 1) S2?.dice("ultima", 2, 1);
          else if (l.vidas > 1) S2?.dice(this.esc.d.agua && e.lado === "b" ? "agua" : "fuera", 1, 0.5);
        }
        this.ui?.ko(l, e.de, e.lado);
        if (l.ia === 0) this.ui?.vibra(160);
        this.M.fx.ca = 1.2;
        this.esc.d.alKO?.(this.esc, this, e);
        break;
      }
      case "renace":
        s("renace");
        break;
      case "fin":
        this.ralentiza(0.22, 1.1);
        this.M.fx.rb = 0.18;
        s("fin");
        S2?.tensa(0);
        S2?.dice(e.tiempo ? "tiempo" : "acabose", 3, 0.35);
        this.ui?.fin(e);
        break;
      case "burla":
        s("burla", { l });
        break;
      default:
        this.esc.d.suceso?.(this.esc, this, e);
    }
  }
};

// ../folixa/web/js/sonido.js
var DUR = {};
var SALA = {
  menu: [1.1, 0.5, 0.2, []],
  gijon: [0.9, 0.5, 0.18, [[0.19, 0.35]]],
  cudillero: [1.5, 0.45, 0.26, [[0.16, 0.45], [0.31, 0.3]]],
  uvieu: [2, 0.5, 0.3, [[0.13, 0.5], [0.24, 0.35]]],
  mina: [2.9, 0.22, 0.42, [[0.07, 0.6]]],
  lagos: [1.6, 0.4, 0.24, [[0.42, 0.55], [0.83, 0.35]]],
  urriellu: [2.2, 0.45, 0.28, [[0.55, 0.6], [1.05, 0.38], [1.6, 0.2]]]
};
var SUELO = { gijon: "piedra", cudillero: "madera", uvieu: "piedra", mina: "piedra", lagos: "hierba", urriellu: "nieve" };
var SUELTOS = {
  gijon: [[0.07, "gaviota", 0.2]],
  cudillero: [[0.04, "gaviota", 0.12], [0.09, "crujido", 0.22]],
  uvieu: [[0.035, "trueno_l", 0.3]],
  mina: [[0.2, "gota", 0.35], [0.05, "crujido", 0.2], [0.03, "roca", 0.12]],
  lagos: [[0.05, "vaca", 0.16], [0.03, "oveya", 0.1]],
  urriellu: [[0.05, "graya", 0.18], [0.05, "viento", 0.4]]
};
var PAUSA = { paso: 0.07, chispas: 0.1, golpe: 0.02, zas: 0.03, vagoneta: 0.12, chispa: 0.08, mecha: 0.3 };
var MUS = 0.62;
var VOZ = 0.62;
var abre = (c, b) => new Promise((ok, no) => {
  const p = c.decodeAudioData(b, ok, no);
  p?.catch?.(no);
});
var Sonido = class {
  constructor() {
    this.on = false;
    this.vS = 0.9;
    this.vM = 0.55;
    this.vV = 0.9;
    this.ult = {};
    this.toma_ = {};
    this.bufs = {};
    this.cintas = {};
    this.camX = 0;
    this.sitio = "menu";
    this.habla = 0;
  }
  // baja y descodifica la canción y las cintas mientras se mira la portada: al primer toque tienen que sonar ya
  calienta() {
    const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, C2 = window.AudioContext || window.webkitAudioContext;
    let o = null;
    try {
      const c = new C2(), r = c.sampleRate;
      c.close();
      o = new O(2, 1, r);
    } catch (e) {
    }
    this.pre = {};
    this.preIdx = bajaJSON("son.json").catch(() => null);
    if (o) for (const n of ["m_menu", "s_gr", "s_fx", "z_com"]) this.pre[n] = bajaBin(n + ".mp3").then((b) => abre(o, b)).catch(() => null);
  }
  async suena(n) {
    const b = await this.pre?.[n];
    if (this.pre) this.pre[n] = null;
    return b && b.sampleRate === this.c.sampleRate ? b : abre(this.c, await bajaBin(n + ".mp3"));
  }
  // el navegador solo deja sonar tras un toque: aquí nace todo
  arranca() {
    if (this.c) {
      if (this.c.state !== "running") this.c.resume();
      return;
    }
    const C2 = window.AudioContext || window.webkitAudioContext;
    if (!C2) return;
    const c = this.c = new C2({ latencyHint: "interactive" }), G2 = (v) => {
      const g2 = c.createGain();
      g2.gain.value = v;
      return g2;
    };
    const lim_ = c.createDynamicsCompressor();
    lim_.threshold.value = -5;
    lim_.knee.value = 4;
    lim_.ratio.value = 12;
    lim_.attack.value = 2e-3;
    lim_.release.value = 0.12;
    const sale = G2(0.82);
    lim_.connect(sale).connect(c.destination);
    this.__lim = sale;
    const pega = c.createDynamicsCompressor();
    pega.threshold.value = -15;
    pega.knee.value = 10;
    pega.ratio.value = 3;
    pega.attack.value = 6e-3;
    pega.release.value = 0.14;
    pega.connect(G2(0.5)).connect(lim_);
    this.gS = G2(this.vS);
    this.gS.connect(pega);
    this.gV = G2(this.vV * VOZ);
    this.gV.connect(lim_);
    this.filtro = c.createBiquadFilter();
    this.filtro.type = "lowpass";
    this.filtro.frequency.value = 2e4;
    this.filtro.Q.value = 0.4;
    this.gD = G2(1);
    this.gM = G2(this.vM * MUS);
    this.gM.connect(this.filtro).connect(this.gD).connect(lim_);
    this.rv = c.createConvolver();
    this.gR = G2(0.2);
    this.rv.connect(this.gR).connect(this.gS);
    this.acustica(this.sitio);
    this.on = true;
    this.trae();
    if (this.pend) {
      const p = this.pend;
      this.pend = null;
      this.musica(p);
    }
    if (this.pendA) {
      const p = this.pendA;
      this.pendA = null;
      this.ambiente(...p);
    }
  }
  acustica(id) {
    this.sitio = SALA[id] ? id : "menu";
    if (!this.c) return;
    const c = this.c, [cola, brillo, k, ecos] = SALA[this.sitio], L2 = Math.ceil(c.sampleRate * (cola + 0.1)), ir = c.createBuffer(2, L2, c.sampleRate);
    for (let q2 = 0; q2 < 2; q2++) {
      const d = ir.getChannelData(q2);
      let lp = 0;
      for (let i = 0; i < L2; i++) {
        const t = i / c.sampleRate, a = Math.exp(-6.9 * t / cola);
        lp += (Math.random() * 2 - 1 - lp) * Math.max(0.05, brillo * (1 - 0.7 * t / cola));
        d[i] = lp * a * (t < 0.012 ? t / 0.012 : 1);
      }
      for (const [t, g2] of ecos) {
        let l = 0;
        const i0 = Math.floor((t + q2 * 7e-3) * c.sampleRate);
        for (let i = 0; i < 700 && i0 + i < L2; i++) {
          l += (Math.random() * 2 - 1 - l) * 0.35;
          d[i0 + i] += l * g2 * Math.exp(-i / 170) * 2.4;
        }
      }
    }
    this.rv.buffer = ir;
    this.gR.gain.value = k;
  }
  volumen(s, m2, v = this.vV) {
    this.vS = s;
    this.vM = m2;
    this.vV = v;
    if (!this.c) return;
    const T3 = this.c.currentTime;
    this.gS.gain.setTargetAtTime(s, T3, 0.05);
    this.gM.gain.setTargetAtTime(m2 * MUS, T3, 0.1);
    this.gV.gain.setTargetAtTime(v * VOZ, T3, 0.05);
  }
  // ---- cintas: un mp3 con muchos sonidos y su índice. El chasquido del principio dice cuánto retardo mete el descodificador
  cinta(n) {
    return this.cintas[n] ||= (async () => {
      const b = await this.suena(n), d = b.getChannelData(0), N2 = Math.min(d.length, Math.floor(b.sampleRate * 0.24));
      let i = 0, m2 = 0;
      for (let q2 = 0; q2 < N2; q2++) {
        const a = Math.abs(d[q2]);
        if (a > m2) {
          m2 = a;
          i = q2;
        }
      }
      return this.cintas[n].lista = { b, d: m2 > 0.05 ? i / b.sampleRate - 0.1 : 0 };
    })().catch((e) => {
      this.cintas[n] = null;
      throw e;
    });
  }
  async trae() {
    try {
      this.idx = await this.preIdx || await bajaJSON("son.json");
      await this.cinta("s_gr");
      this.saludo();
      await this.cinta("s_fx");
      if (this.pendR) this.reparto(this.pendR);
      await this.cinta("z_com");
      if (this.saluda && this.vM < 0.02) {
        this.saluda = 0;
        this.toca("presenta");
        this.dice("titulo", 3, 0.6);
      }
    } catch (e) {
      console.warn("sonido", e.message || e);
    }
  }
  // al entrar, el golpe de platillo cae con el primer «¡Folixa!» de la canción
  saludo() {
    if (!this.saluda || !this.tGolpe || !this.cintas.s_gr?.lista || !this.idx || this.vM < 0.02) return;
    this.saluda = 0;
    const d = this.tGolpe - 0.52 - this.c.currentTime;
    if (d > -0.03) this.toca("presenta", { d: Math.max(0, d) });
  }
  reparto(ids) {
    this.pendR = ids;
    if (this.on) for (const id of new Set(ids)) this.cinta("z_" + id).catch(() => {
    });
  }
  // ---- salida: posición, sala y volumen
  sal(x, rev = 0.25, bus = this.gS) {
    const c = this.c, g2 = c.createGain();
    let o = g2;
    if (c.createStereoPanner && x !== null) {
      const p = c.createStereoPanner();
      p.pan.value = lim((x - this.camX) / 13, -0.8, 0.8);
      g2.connect(p);
      o = p;
    }
    o.connect(bus);
    if (rev) {
      const r = c.createGain();
      r.gain.value = rev;
      o.connect(r).connect(this.rv);
    }
    return g2;
  }
  corte(cinta, t, o, { g: g2 = 1, v = 1, d = 0, max = 99 } = {}) {
    const q2 = this.cintas[cinta]?.lista;
    if (!q2 || !t) return null;
    const c = this.c, s = c.createBufferSource(), h = c.createGain(), T3 = c.currentTime + d, D = Math.min(t[1], max);
    v *= this.rate || 1;
    s.buffer = q2.b;
    s.playbackRate.value = v;
    h.gain.value = g2;
    if (D < t[1]) {
      h.gain.setValueAtTime(g2, T3 + D / v - 0.05);
      h.gain.linearRampToValueAtTime(0, T3 + D / v);
    }
    s.connect(h).connect(o);
    s.start(T3, Math.max(0, t[0] + q2.d), D + 0.03);
    return s;
  }
  // una de las tomas de un efecto, sin repetir la última, con tono y fuerza algo distintos cada vez
  fx(n, x, { g: g2 = 1, v = 1, rev = 0.25, d = 0, st = 0.05, max } = {}) {
    const I = this.idx;
    if (!I) return null;
    const gr = !I.fx[n], L2 = I.fx[n] || I.gr[n];
    if (!L2) return null;
    let i = Math.floor(Math.random() * L2.length);
    if (L2.length > 1 && i === this.toma_[n]) i = (i + 1) % L2.length;
    this.toma_[n] = i;
    return this.corte(gr ? "s_gr" : "s_fx", L2[i], this.sal(gr ? null : x, rev), { g: g2 * rnd(0.9, 1.05), v: v * rnd(1 - st, 1 + st), d, max });
  }
  // ---- voces
  voz(id, k, x = 0, { g: g2 = 1, v = 1, rev = 0.12, d = 0 } = {}) {
    const t = this.idx?.z[id]?.[k];
    if (!t) return false;
    return !!this.corte("z_" + id, t, this.sal(x, rev, this.gV), { g: g2, v: v * rnd(0.98, 1.02), d });
  }
  interjeccion(l, x, tipos, prob = 1, g2 = 1) {
    if (!l || Math.random() > prob) return;
    const T3 = this.c.currentTime;
    if (T3 - (l.tVoz || 0) < 0.42) return;
    let k = elige(tipos);
    if (k === l.kVoz) k = elige(tipos);
    l.kVoz = k;
    if (this.voz(l.id, k, x, { g: g2, v: l.gigante > 0 ? 0.72 : 1 })) l.tVoz = T3;
  }
  // el comentarista: una frase cada vez; las importantes cortan a las demás
  dice(k, prio = 1, d = 0) {
    if (!this.on || this.callado || this.c.state !== "running") return false;
    const t = this.idx?.z.com?.[k];
    if (!t || !this.cintas.z_com?.lista) return false;
    const T3 = this.c.currentTime + d;
    if (T3 < this.habla && (prio < (this.prio || 0) || prio === this.prio && prio < 3)) return false;
    if (prio < 2 && T3 - (this.ultCom || -9) < 4.5) return false;
    if (this.frase && T3 < this.habla) {
      const f = this.frase;
      f.g.gain.setTargetAtTime(0, T3, 0.02);
    }
    const g2 = this.sal(null, 0.1, this.gV);
    this.frase = { g: g2, s: this.corte("z_com", t, g2, { g: 1, d }) };
    this.habla = T3 + Math.max(0.3, t[1] - 1.25);
    this.prio = prio;
    this.ultCom = T3;
    this.baja(this.mus === "menu" ? 0.5 : 0.62, Math.max(0.3, t[1] - 1), d);
    return true;
  }
  baja(v, t, d = 0) {
    const g2 = this.gD?.gain, T3 = this.c.currentTime + d;
    if (!g2) return;
    g2.cancelScheduledValues(T3);
    g2.setTargetAtTime(v, T3, 0.03);
    g2.setTargetAtTime(1, T3 + t, 0.22);
  }
  enfoca(t = 0.8, f = 420) {
    if (!this.on) return;
    const q2 = this.filtro.frequency, T3 = this.c.currentTime;
    q2.cancelScheduledValues(T3);
    q2.setValueAtTime(Math.min(q2.value, 9e3), T3);
    q2.exponentialRampToValueAtTime(f, T3 + 0.07);
    q2.setValueAtTime(f, T3 + t);
    q2.exponentialRampToValueAtTime(19e3, T3 + t + 0.55);
  }
  // ---- cada suceso del juego
  toca(n, p = {}) {
    if (!this.on || this.c.state !== "running" || !this.idx) return;
    const T3 = this.c.currentTime;
    if (T3 - (this.ult[n] || -9) < (PAUSA[n] ?? 0.04)) return;
    this.ult[n] = T3;
    const k = p.k ?? 1, x = p.x || 0, l = p.l, id = l?.id, F = (q2, o) => this.fx(q2, x, o);
    switch (n) {
      case "golpe": {
        const g2 = 0.62 + k * 0.4, arma = p.arma, de = p.de;
        if (p.mortal) {
          F("imp_x", { g: 1, rev: 0.5 });
          this.baja(0.45, 0.35);
        } else if (k > 0.72) {
          F("imp_l", { g: g2, rev: 0.4 });
          this.baja(0.6, 0.18);
        } else if (k > 0.34) F("imp_m", { g: g2, rev: 0.28 });
        else F("imp_s", { g: g2 * 1.05, rev: 0.16 });
        const t = { corte: "t_corte", garra: "t_garra", agua: "t_agua", fuego: "t_fuego", rayo: "t_rayo", loza: "t_loza", hielo: "t_hielo", luz: "t_luz", gas: "t_gas" }[p.fx] || (arma ? { trasgu: "t_sarten", mineru: "t_pico", nuberu: "t_vara" }[de] : null);
        if (t) F(t, { g: 0.45 + k * 0.4, rev: 0.3 });
        if (arma && de === "mineru" && p.fx === "fuego") F("t_pico", { g: 0.6 });
        break;
      }
      case "zas":
        F(k > 0.85 ? "zas_l" : k > 0.6 ? "zas_m" : "zas_s", { g: 0.9, rev: 0.08 });
        if (p.fx === "corte" || p.fx === "luz") F("filo", { g: 0.5 + k * 0.4, rev: 0.12 });
        if (p.fx === "agua") F("t_agua", { g: 0.14, v: 1.3 });
        break;
      case "salto":
        F("salto", { g: 0.9, rev: 0.06 });
        if (l) this.interjeccion(l, x, ["es0", "es1"], 0.12, 0.4);
        break;
      case "salto2":
        F("salto2", { g: 1, rev: 0.1 });
        if (l) this.interjeccion(l, x, ["es0", "es1"], 0.2, 0.45);
        break;
      case "aterriza":
        F(id === "osu" ? "pisada_g" : "aterriza", { g: 0.35 + k * 0.7, rev: 0.08 });
        break;
      case "cae":
        F("cae", { rev: 0.2 });
        break;
      case "paso":
        if (id === "trasgu") F("zapata", { g: 0.8, rev: 0.06 });
        else if (id === "osu") F("pisada_g", { g: 0.75, rev: 0.05 });
        else F("paso_" + (SUELO[this.sitio] || "piedra"), { g: id === "xana" ? 0.4 : id === "mineru" ? 1.1 : 0.85, v: id === "mineru" ? 0.88 : 1, rev: 0.06 });
        break;
      case "dash":
        F("dash", { rev: 0.05 });
        break;
      case "derrapa":
        F("derrapa", { rev: 0.05 });
        break;
      case "esquiva":
        F("esquiva", { rev: 0.08 });
        break;
      case "borde":
        F("borde", { rev: 0.1 });
        break;
      case "caeR":
        F("zas_s", { v: 0.8, g: 0.8 });
        break;
      case "escudo":
        F("escudo", { g: 0.8 });
        break;
      case "bloquea":
        F("bloquea", { g: 0.95 });
        break;
      case "perfecto":
        F("perfecto", { rev: 0.45 });
        break;
      case "refleja":
        F("refleja", { rev: 0.35 });
        break;
      case "rompe":
        F("rompe", { rev: 0.4 });
        this.baja(0.5, 0.4);
        break;
      case "agarre":
        F("zas_s", { v: 0.85 });
        break;
      case "agarre2":
        F("agarre2", { g: 1 });
        break;
      case "explosion":
        if (k > 1.2) {
          F("explosion_l", { rev: 0.5 });
          this.baja(0.4, 0.7);
        } else F("explosion_s", { g: 0.55 + k * 0.45, rev: 0.4, v: 1.1 - k * 0.12 });
        break;
      case "rayo":
        F("trueno", { g: 0.4 + k * 0.5, rev: 0.45, v: 1.12 - k * 0.1 });
        F("t_rayo", { g: 0.5 });
        break;
      case "trueno":
        if (k < 0.25) F("trueno_l", { g: 0.5, v: 1.3, max: 1.2 });
        else F("trueno", { g: 0.3 + k * 0.6, rev: 0.5 });
        break;
      case "agua":
        F(k > 1.4 ? "chapuzon" : "agua", { g: 0.5 + k * 0.4, rev: 0.25 });
        break;
      case "ola":
        F("ola", { g: 1, rev: 0.2, max: 1.3 });
        break;
      case "chapuzon":
        F("chapuzon", { rev: 0.35 });
        break;
      case "luz":
        F("t_luz", { g: 0.5 * k, rev: 0.4 });
        break;
      case "plato":
        F("plato", { g: 0.9 });
        break;
      case "loza":
        F("t_loza", { g: 0.75, rev: 0.25 });
        break;
      case "hielo":
        F("t_hielo", { g: 0.75, rev: 0.25 });
        break;
      case "puf":
        F("puf", { rev: 0.25 });
        if (id === "trasgu") this.interjeccion(l, x, ["ri"], 0.3, 0.7);
        break;
      case "gas":
        F("t_gas", { g: 1, rev: 0.2 });
        break;
      case "toc":
        F("toc", { g: 0.5 + k * 0.5 });
        break;
      case "vagoneta":
        F("vagoneta", { g: 0.9, rev: 0.2 });
        break;
      case "chispa":
      case "mecha":
        F(n, { g: 0.6 });
        break;
      case "roca":
        F("roca", { g: 0.8, rev: 0.3 });
        break;
      case "silbido":
        F("silbido", { g: 0.8 });
        break;
      case "pisoton":
        F("pisoton", { g: 0.5 + k * 0.45, rev: 0.3 });
        break;
      case "temblor":
        F("temblor", { rev: 0.45 });
        this.baja(0.55, 0.4);
        break;
      case "carga":
        F("carga", { g: 0.9 });
        break;
      case "mordisco":
        F("mordisco", { rev: 0.35 });
        break;
      case "queja":
        this.interjeccion(l, x, ["ay0", "ay1", "ay2"], 0.8, 0.8);
        break;
      case "grito":
        this.interjeccion(l, x, this.idx.z[id]?.at0 ? ["at0", "at1", "at2", "es0", "es1"] : ["es0", "es1"], 0.72, 0.85);
        break;
      case "rugido":
        if (id && id !== "osu") {
          F("cuelebre", { rev: 0.5 });
          break;
        }
        F(k > 1.4 ? "cuelebre" : "rugido", { g: Math.min(1, 0.8 + k * 0.1), v: k > 1.4 ? 1.12 : 1, rev: 0.4 });
        break;
      case "cuelebre":
        F("cuelebre", { rev: 0.6 });
        this.baja(0.5, 0.8);
        break;
      case "burla":
        if (l) this.voz(id, "burla", x, { g: 1, rev: 0.15 });
        break;
      case "gana":
        if (l) this.voz(id, "gana", 0, { rev: 0.12, d: p.d || 0 });
        break;
      case "elegido":
        if (p.id) this.voz(p.id, "elige", 0, { g: 0.95, rev: 0.12, d: p.d || 0 });
        break;
      case "cura":
        F("cura", { rev: 0.2 });
        break;
      case "cachopo":
        F("cachopo", { rev: 0.15 });
        break;
      case "cruz":
        F("cruz", { rev: 0.5 });
        this.dice("cruz", 1, 0.25);
        break;
      case "cruzG":
        F("cruzG", { rev: 0.35 });
        break;
      case "cruzR":
        F("cruzR", { rev: 0.4 });
        this.baja(0.5, 0.8);
        break;
      case "campana":
        F("campana", { rev: 0.4 });
        break;
      case "final":
        F("final", { rev: 0.4 });
        this.baja(0.25, 1.7);
        this.enfoca(1.5, 700);
        if (l) this.voz(id, "final", 0, { d: p.d ?? 0.35, rev: 0.25 });
        break;
      case "final_golpe":
        F("final_golpe", { rev: 0.35 });
        this.baja(0.12, 1.5);
        this.enfoca(1.4, 260);
        F("uuu", { g: 0.8, d: 0.12 });
        break;
      case "ko":
        F("ko", { rev: 0.4 });
        this.baja(0.4, 0.8);
        if (l) this.voz(id, "cae", x, { g: 0.9, rev: 0.4 });
        F("vitor_s", { g: 0.75, d: 0.35 });
        break;
      case "renace":
        F("renace", { rev: 0.3 });
        break;
      case "fin":
        F("vitor_l", { g: 0.95, d: 0.5 });
        F("folixa", { g: 0.7, d: 0.05 });
        break;
      case "uuu":
        F("uuu", { g: 0.6 * k });
        break;
      case "foto":
        F("foto", { rev: 0 });
        break;
      case "presenta":
        F("presenta", { rev: 0.2, d: p.d || 0 });
        if (p.a) {
          this.dice(p.a, 3, 0.55);
          if (p.b) this.dice2(p.b, 1.62);
        }
        break;
      case "telon":
        F("telon", { rev: 0.2 });
        break;
      case "cuenta":
        F("cuenta", { g: 0.8, v: 1 });
        this.dice("c" + (p.p || 1), 3);
        break;
      case "folixa":
        F("folixa", { rev: 0.2 });
        F("folisha", { g: 0.8, d: 0.12 });
        this.dice("folisha", 4);
        break;
      case "canta":
        if (id) F("canta_" + id, { g: 0.9, d: p.d || 0, st: 0 });
        break;
      case "mueve":
        F("mueve", { rev: 0, g: 0.8 });
        break;
      case "elige":
        F("elige", { rev: 0.1 });
        break;
      case "vuelve":
        F("vuelve", { rev: 0 });
        break;
      case "viento":
        F("viento", { g: 0.8 * k });
        break;
    }
  }
  dice2(k, d) {
    const t = this.idx?.z.com?.[k];
    if (t && this.on) {
      const g2 = this.sal(null, 0.1, this.gV);
      this.corte("z_com", t, g2, { d });
      this.habla = Math.max(this.habla, this.c.currentTime + d + t[1] - 1.25);
    }
  }
  // ---- música en bucle, con una segunda capa que entra en la última vida
  async bufer(n) {
    let b = this.bufs[n];
    if (b) return b;
    b = this.bufs[n] = await this.suena(n);
    const K = Object.keys(this.bufs);
    if (K.length > 5) delete this.bufs[K.find((q2) => q2 !== n && !q2.endsWith("_menu")) ?? K[0]];
    return b;
  }
  // la del menú es una canción: entra por el estribillo y, en el podio (falta: segundos hasta que toque cantar), por el último
  async musica(n, falta2) {
    if (!this.on) {
      this.pend = n;
      return;
    }
    if (this.mus === n) return;
    this.mus = n;
    const c = this.c;
    if (this.fuente) {
      const { g: g2, s } = this.fuente;
      g2.gain.setTargetAtTime(0, c.currentTime, 0.3);
      setTimeout(() => s.forEach((q2) => {
        try {
          q2.stop();
        } catch (e) {
        }
      }), 1800);
      this.fuente = null;
    }
    if (!n) return;
    try {
      const conT = !!DUR["t_" + n], [b, t] = await Promise.all([this.bufer("m_" + n), conT ? this.bufer("t_" + n).catch(() => null) : null]);
      if (this.mus !== n) return;
      const K = DUR[n]?.dur ? DUR[n] : { ini: 0.25, dur: DUR[n], entra: 0.25 }, e = falta2 === void 0 ? K.entra : Math.max(K.ini, K.gana - falta2), g2 = c.createGain(), T3 = c.currentTime + 0.06, s = [];
      const pon = (buf2, D, sal, ini = 0.25, e2 = 0.25) => {
        const q2 = c.createBufferSource();
        q2.buffer = buf2;
        q2.loop = true;
        if (D) {
          q2.loopStart = ini;
          q2.loopEnd = ini + D;
        }
        q2.connect(sal);
        q2.start(T3, e2);
        s.push(q2);
      };
      g2.gain.value = 0;
      g2.gain.setTargetAtTime(K.vol || 1, T3, K.golpe && falta2 === void 0 ? 0.01 : 0.2);
      g2.connect(this.gM);
      pon(b, K.dur, g2, K.ini, e);
      const gt = c.createGain();
      gt.gain.value = 0;
      gt.connect(g2);
      if (t) pon(t, DUR["t_" + n], gt);
      this.fuente = { s, g: g2, gt, v: 0 };
      if (K.golpe) {
        this.tGolpe = T3 + K.golpe - e;
        this.saludo();
      }
    } catch (e) {
      this.mus = null;
    }
  }
  // el podio: el comentarista dice quién gana, el ganador suelta su frase y entra el estribillo
  podio(l) {
    this.dice("gana", 4, 0.1);
    this.dice2(l.id, 0.72);
    if (this.vM < 0.02) {
      this.toca("canta", { l, d: 1.7 });
      this.toca("gana", { l, d: 4.9 });
      return;
    }
    this.toca("gana", { l, d: 1.75 });
    const t = this.idx?.z[l.id]?.gana, f = 1.75 + (t ? Math.max(0.6, t[1] - 0.9) : 0.6) + 0.12;
    this.musica("menu", f);
    this.lejos(0.4);
    if (this.on && this.c.state === "running") this.baja(0.5, f - 0.3);
  }
  tensa(v) {
    const f = this.fuente;
    if (!f || Math.abs(f.v - v) < 0.05) return;
    f.v = v;
    f.gt.gain.setTargetAtTime(v * 0.95, this.c.currentTime, v ? 0.5 : 0.9);
  }
  // ---- ambiente del sitio
  async ambiente(id, k = 1) {
    if (id !== this.sitio) this.acustica(id);
    if (!this.on) {
      this.pendA = [id, k];
      return;
    }
    if (this.amb?.id === id) return this.lejos(k);
    const c = this.c;
    if (this.amb) {
      const a = this.amb;
      clearInterval(a.i);
      a.g.gain.setTargetAtTime(0, c.currentTime, 0.35);
      setTimeout(() => {
        try {
          a.s?.stop();
        } catch (e) {
        }
      }, 2200);
    }
    const g2 = c.createGain(), A2 = this.amb = { id, g: g2, k };
    g2.gain.value = 0;
    g2.connect(this.gS);
    if (!SUELTOS[id]) return;
    A2.i = setInterval(() => {
      if (c.state !== "running" || document.hidden) return;
      for (const [p, n, v] of SUELTOS[id]) if (Math.random() < p) this.fx(n, this.camX + rnd(-12, 12), { g: v * A2.k * rnd(0.6, 1.2), rev: 0.6, st: 0.1 });
    }, 1e3);
    try {
      const b = await this.bufer("a_" + id);
      if (this.amb !== A2) return;
      const s = c.createBufferSource(), D = this.idx?.amb?.[id] || 16;
      s.buffer = b;
      s.loop = true;
      s.loopStart = 0.25;
      s.loopEnd = 0.25 + D;
      s.connect(g2);
      s.start(0, 0.25 + rnd(0, D * 0.8));
      g2.gain.setTargetAtTime(A2.k, c.currentTime, 0.9);
      A2.s = s;
    } catch (e) {
    }
  }
  lejos(k) {
    const A2 = this.amb;
    if (A2) {
      A2.k = k;
      if (A2.s) A2.g.gain.setTargetAtTime(k, this.c.currentTime, 0.6);
    }
  }
  agacha(v, t = 0.1) {
    if (this.fuente) this.gM.gain.setTargetAtTime(this.vM * MUS * v, this.c.currentTime, t);
  }
};

// ../folixa/web/js/entrada.js
var T1 = { KeyA: "i", KeyD: "d", KeyW: "a", KeyS: "b", KeyJ: "at", KeyK: "es", Space: "sa", KeyL: "gu", KeyI: "ag", KeyU: "bu" };
var T1b = { ArrowLeft: "i", ArrowRight: "d", ArrowUp: "a", ArrowDown: "b", KeyZ: "at", KeyX: "es", KeyC: "gu", KeyV: "ag" };
var T2 = { ArrowLeft: "i", ArrowRight: "d", ArrowUp: "a", ArrowDown: "b", Numpad1: "at", Numpad2: "es", Numpad0: "sa", Numpad3: "gu", Numpad5: "ag", Period: "at", Slash: "es", Comma: "gu", ShiftRight: "sa", KeyM: "ag", Minus: "es" };
var Mandos = class {
  constructor(raiz) {
    this.k = /* @__PURE__ */ new Set();
    this.dos = false;
    this.tac = { x: 0, y: 0, b: {} };
    this.usaTac = false;
    this.raiz = raiz;
    this.e = [new Entrada(), new Entrada(), new Entrada(), new Entrada()];
    addEventListener("keydown", (e) => {
      if (e.target.closest?.("input,select")) return;
      if ((e.code.startsWith("Arrow") || e.code === "Space") && this.activo) e.preventDefault();
      this.k.add(e.code);
      this.usaTac = false;
      if (!e.repeat) this.tecla?.(e.code);
    });
    addEventListener("keyup", (e) => this.k.delete(e.code));
    addEventListener("blur", () => this.k.clear());
  }
  tactil(zona, palo, bola, botones) {
    let id = null, ox = 0, oy = 0;
    const R = 52, fin = () => {
      id = null;
      this.tac.x = this.tac.y = 0;
      palo.classList.remove("va");
      bola.style.transform = "";
    };
    const mueve = (e) => {
      let dx = e.clientX - ox, dy = e.clientY - oy;
      const l = Math.hypot(dx, dy);
      if (l > R * 1.25) {
        ox += dx * (1 - R * 1.25 / l);
        oy += dy * (1 - R * 1.25 / l);
        dx = e.clientX - ox;
        dy = e.clientY - oy;
        palo.style.left = ox + "px";
        palo.style.top = oy + "px";
      }
      const q2 = Math.min(1, l / R);
      const a = Math.atan2(dy, dx);
      this.tac.x = l < 9 ? 0 : Math.cos(a) * q2;
      this.tac.y = l < 9 ? 0 : -Math.sin(a) * q2;
      const m2 = Math.min(l, R);
      bola.style.transform = `translate(${Math.cos(a) * m2}px,${Math.sin(a) * m2}px)`;
    };
    zona.addEventListener("pointerdown", (e) => {
      if (id !== null) return;
      e.preventDefault();
      this.usaTac = true;
      id = e.pointerId;
      try {
        zona.setPointerCapture(id);
      } catch (_) {
      }
      ox = e.clientX;
      oy = e.clientY;
      palo.style.left = ox + "px";
      palo.style.top = oy + "px";
      palo.classList.add("va");
      this.toque?.();
    });
    zona.addEventListener("pointermove", (e) => {
      if (e.pointerId === id) mueve(e);
    });
    for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) zona.addEventListener(t, (e) => {
      if (e.pointerId === id) fin();
    });
    const den = /* @__PURE__ */ new Map(), pon = () => {
      const s = new Set(den.values());
      for (const b of botones) {
        const k = b.dataset.b, on = s.has(b);
        if (!!this.tac.b[k] !== on) {
          this.tac.b[k] = on;
          b.classList.toggle("va", on);
        }
      }
    }, bus = (e) => {
      let m2 = null, md = 1e9;
      for (const b of botones) {
        const r = b.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / (r.width / 2);
        if (d < md) {
          md = d;
          m2 = b;
        }
      }
      return md < 1.45 ? m2 : null;
    };
    const caja = botones[0].parentElement;
    caja.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.usaTac = true;
      try {
        caja.setPointerCapture(e.pointerId);
      } catch (_) {
      }
      den.set(e.pointerId, bus(e));
      pon();
      this.toque?.();
    });
    caja.addEventListener("pointermove", (e) => {
      if (den.has(e.pointerId)) {
        const b = bus(e);
        if (b) den.set(e.pointerId, b);
        pon();
      }
    });
    for (const t of ["pointerup", "pointercancel", "lostpointercapture"]) caja.addEventListener(t, (e) => {
      den.delete(e.pointerId);
      pon();
    });
  }
  teclas(e, ms) {
    let x = 0, y = 0;
    for (const m2 of ms) for (const c in m2) if (this.k.has(c)) {
      const v = m2[c];
      if (v === "i") x -= 1;
      else if (v === "d") x += 1;
      else if (v === "a") y += 1;
      else if (v === "b") y -= 1;
      else e[v] = true;
    }
    if (x || y) {
      e.x = lim(x, -1, 1);
      e.y = lim(y, -1, 1);
    }
    return e;
  }
  mando(e, i) {
    const g2 = (navigator.getGamepads?.() || [])[i];
    if (!g2 || !g2.connected) return false;
    const b = (n) => g2.buttons[n]?.pressed;
    let x = g2.axes[0] || 0, y = -(g2.axes[1] || 0);
    if (Math.hypot(x, y) < 0.22) x = y = 0;
    if (b(14)) x = -1;
    if (b(15)) x = 1;
    if (b(12)) y = 1;
    if (b(13)) y = -1;
    if (x || y) {
      e.x = x;
      e.y = y;
    }
    e.at = e.at || b(0);
    e.es = e.es || b(1);
    e.sa = e.sa || b(2) || b(3);
    e.gu = e.gu || b(6) || b(7);
    e.ag = e.ag || b(4) || b(5);
    e.bu = e.bu || b(8);
    const s = b(9);
    if (s && !this.st) this.tecla?.("Escape");
    this.st = s;
    const cx = g2.axes[2] || 0, cy = -(g2.axes[3] || 0);
    if (Math.hypot(cx, cy) > 0.6) {
      e.x = cx;
      e.y = cy;
      e.at = true;
    }
    return true;
  }
  lee(i) {
    const e = this.e[i];
    e.x = e.y = 0;
    e.sa = e.at = e.es = e.gu = e.ag = e.bu = false;
    const r = this.remotos;
    if (r) {
      if (r[i]) return this.sala.lee(r[i], e);
      i = r.slice(0, i).filter((q2) => !q2).length;
    }
    if (i === 0) {
      this.teclas(e, this.dos ? [T1] : [T1, T1b]);
      this.mando(e, 0);
      const t = this.tac;
      if (t.x || t.y) {
        e.x = t.x;
        e.y = t.y;
      }
      for (const k in t.b) if (t.b[k]) e[k] = true;
    } else if (i === 1) {
      this.teclas(e, [T2]);
      this.mando(e, 1);
    } else this.mando(e, i);
    return e;
  }
};

// ../folixa/web/js/interfaz.js
var $ = (s) => document.querySelector(s);
var ret = (id) => url(`r_${id}.webp`);
var cara = (id) => url(`c_${id}.webp`);
var el = (t, c, h) => {
  const e = document.createElement(t);
  if (c) e.className = c;
  if (h !== void 0) e.innerHTML = h;
  return e;
};
var AT = '<svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg>';
var enFrase = (n) => n.replace(/^(El |La |L’)/, (a) => a.toLowerCase());
var RUTA = [
  { esc: "gijon", nom: "Gijón", riv: ["mineru"], n: 2, txt: "La cosa empieza en San Lorenzo, con la marea subiendo." },
  { esc: "cudillero", nom: "Cudillero", riv: ["trasgu"], n: 3, txt: "En Cudillero algo revuelve las redes del puerto." },
  { esc: "uvieu", nom: "Oviedo", riv: ["nuberu"], n: 4, txt: "Llueve sobre los tejados de Vetusta. Alguien lo ha pedido." },
  { esc: "mina", nom: "La mina", riv: ["mineru", "trasgu"], n: 3, txt: "Al fondo del pozo te esperan dos." },
  { esc: "lagos", nom: "Los Lagos", riv: ["xana"], n: 6, txt: "Los Lagos están demasiado tranquilos." },
  { esc: "urriellu", nom: "El Urriellu", riv: ["osu"], n: 8, txt: "Arriba del Urriellu aguarda el último, y trae hambre." }
];
var HX = { mineru: 0.765, nuberu: 0.737, osu: 0.493, pelayo: 0.692, trasgu: 0.645, xana: 0.494 };
var foto = (id) => `<img src="${ret(id)}" alt="" style="--hx:${-HX[id] * 100}%">`;
var UI = class {
  ret(id) {
    return ret(id);
  }
  constructor(app2) {
    this.a = app2;
    this.m = $("#menus");
    this.av = $("#avisos");
    this.sel = { yo: "pelayo", dos: "xana", riv: ["azar"], n: 5, vidas: 3, objetos: 1, tiempo: 0 };
    try {
      Object.assign(this.sel, JSON.parse(localStorage.folixa_sel || "{}"));
    } catch (e) {
    }
    this.precarga();
    $("#bpausa").onclick = () => this.a.pausa(true);
  }
  guarda() {
    try {
      localStorage.folixa_sel = JSON.stringify(this.sel);
    } catch (e) {
    }
  }
  precarga() {
    this.imgs = ORDEN.flatMap((id) => [ret(id), cara(id)].map((u) => {
      const i = new Image();
      i.src = u;
      return i;
    }));
  }
  pinta(id, clase, html) {
    this.m.innerHTML = "";
    const s = el("section", clase, html);
    s.id = id;
    this.m.append(s);
    this.act = id;
    s.querySelectorAll("[data-va]").forEach((b) => b.onclick = () => {
      this.a.S.toca(b.dataset.s || "elige");
      this[b.dataset.va](b.dataset.x);
    });
    return s;
  }
  nada() {
    this.m.innerHTML = "";
    this.act = null;
  }
  cab(t, va, ex = "") {
    return `<div class="cab"><button class="atras" data-va="${va}" data-s="vuelve" aria-label="Volver">${AT}</button><h2>${t}</h2>${ex}</div>`;
  }
  titulo() {
    const s = this.pinta("titulo", "sombra", '<h1 class="logo">Folixa</h1><p class="lema">Mamporros por Asturias</p><p class="toca">Toca para entrar</p>');
    const go = () => {
      this.a.S.saluda = 1;
      this.a.S.arranca();
      this.a.S.musica("menu");
      this.a.S.ambiente("gijon", 0.3);
      this.principal();
    };
    s.onclick = go;
    this.tecla = go;
  }
  principal() {
    this.tecla = null;
    this.a.volver();
    this.pinta("principal", "sombra", `<div class="lista"><h1 class="logo" style="font-size:clamp(52px,12vmin,112px);margin-bottom:.12em">Folixa</h1><button class="bot p" data-va="ruta"><span>La Ruta</span><small>Seis combates, de Gijón al Urriellu</small></button><button class="bot s" data-va="libre"><span>Folixa libre</span><small>Tú eliges sitio, rivales y reglas</small></button>${this.a.sala?.hay ? this.a.sala.otros("pantalla").length ? '<button class="bot m" data-va="mandoS"><span>Ser mando</span><small>Hay una pantalla esperando jugadores</small></button>' : '<button class="bot m" data-va="salaS"><span>Móviles como mando</span><small>Juega en esta pantalla con los móviles de la gente</small></button>' : ""}<button class="bot" data-va="entrena"><span>Entrenamiento</span></button><div class="fila"><button class="bot f" data-va="como" style="font-size:24px"><span>Cómo se juega</span></button><button class="bot f" data-va="ajustes" style="font-size:24px"><span>Ajustes</span></button><button class="bot f" data-va="creditos" style="font-size:24px"><span>Créditos</span></button><claude-share hidden><button class="bot f" style="font-size:24px"><span>Compartir</span></button></claude-share>${portal ? '<a class="bot f" href="../" style="font-size:24px"><span>Más juegos</span></a>' : ""}</div></div>`);
  }
  // ---- elegir luchador
  eligeUno(tit, va, act, ok, bot) {
    const s = this.pinta("elige", "fondo", this.cab(tit, va) + `<div class="reja">${ORDEN.map((id) => `<button class="car" data-id="${id}" style="--q:${L[id].css}">${foto(id)}<b>${L[id].nombre}</b></button>`).join("")}</div><div class="pie"><div class="inf"></div><button class="bot p ok"><span>${bot}</span></button></div>`), v = (id) => {
      act = id;
      const d = L[id];
      s.querySelectorAll(".car").forEach((c) => c.classList.toggle("va", c.dataset.id === id));
      s.querySelector(".inf").innerHTML = `<h3 style="--q:${d.css}">${d.nombre}</h3><p><b>${d.apodo}.</b> ${d.frase}</p><p class="esp">${["n", "l", "u", "a"].map((k) => d.e[k].nom).join(" · ")}</p>`;
    };
    s.querySelectorAll(".car").forEach((c) => c.onclick = () => {
      if (c.dataset.id === act) return ok(act);
      this.a.S.toca("mueve");
      this.a.S.reparto([c.dataset.id]);
      this.a.S.dice(c.dataset.id, 3);
      v(c.dataset.id);
    });
    s.querySelector(".ok").onclick = () => {
      this.a.S.toca("elige");
      this.a.S.toca("elegido", { id: act, d: 0.08 });
      ok(act);
    };
    v(act);
  }
  // ---- móviles como mando
  mandoS() {
    const p = this.a.sala.otros("pantalla")[0];
    if (p) this.a.sala.serMando(p.peer);
    else this.principal();
  }
  salaS() {
    const S2 = this.a.sala, e = this.sel;
    if (S2.papel !== "pantalla") S2.abre();
    const ms = S2.mandos(), n = ms.length, maq = Math.min(e.maq ?? 1, 4 - Math.max(n, 1)), ops = (k, t, l) => `<div class="op"><span>${t}</span><div>${l.map(([v, x]) => `<button data-k="${k}" data-v="${v}" class="${String(k === "maq" ? maq : e[k]) === String(v) ? "va" : ""}">${x}</button>`).join("")}</div></div>`;
    const s = this.pinta("salaS", "fondo", this.cab("Móviles como mando", "salaFin", `<button class="bot p" data-va="salaVa" ${n + maq > 1 && n ? "" : "hidden"}><span>Elegir sitio</span></button>`) + `<p style="max-width:62ch">En cada móvil: abre este mismo juego con tu cuenta de Claude y pulsa <b style="color:var(--s)">Ser mando</b>. Caben cuatro, y si alguien se va, sigue la máquina.</p><div class="huecos">${[0, 1, 2, 3].map((i) => {
      const id = ms[i]?.presence.id;
      return id ? `<div class="hueco" style="--q:${L[id].css}">${foto(id)}<span>J${i + 1}: ${L[id].nombre}</span></div>` : i < n + maq ? '<div class="hueco" style="--q:#567"><span style="padding-bottom:22%;font:italic 900 52px/1 var(--k)">?</span><span>Máquina</span></div>' : '<div class="hueco no">+</div>';
    }).join("")}</div><div class="fila ops">${ops("maq", "Rivales de la máquina", [0, 1, 2, 3].filter((v) => v <= 4 - Math.max(n, 1)).map((v) => [v, v]))}${ops("n", "Su nivel", [[1, "Paisanín"], [3, "Fácil"], [5, "Normal"], [7, "Duro"], [9, "Xixón"]])}${ops("vidas", "Vidas", [[1, 1], [2, 2], [3, 3], [5, 5]])}</div>`);
    s.style.alignContent = "start";
    s.style.gap = "16px";
    s.querySelectorAll(".op button").forEach((b) => b.onclick = () => {
      e[b.dataset.k] = +b.dataset.v;
      this.a.S.toca("mueve");
      this.guarda();
      this.salaS();
    });
  }
  salaVa() {
    this.enSala = true;
    this.sitios();
  }
  salaFin() {
    this.enSala = false;
    this.a.sala.cierra();
    this.principal();
  }
  // ---- folixa libre
  libre() {
    this.enSala = false;
    this.eligeUno("Elige luchador", "principal", this.sel.yo, (id) => {
      this.sel.yo = id;
      this.guarda();
      this.reglas();
    }, "Siguiente");
  }
  reglas() {
    const e = this.sel, h = (id) => id === "azar" ? `<div class="hueco" style="--q:#dc2434"><span style="padding-bottom:22%;font:italic 900 52px/1 var(--k)">?</span><span>Al azar</span></div>` : `<div class="hueco" style="--q:${L[id].css}">${foto(id)}<span>${L[id].nombre}</span></div>`, ops = (k, t, l) => `<div class="op"><span>${t}</span><div>${l.map(([v, n]) => `<button data-k="${k}" data-v="${v}" class="${String(e[k] === true ? 1 : e[k] ?? "") === String(v) ? "va" : ""}">${n}</button>`).join("")}</div></div>`;
    const s = this.pinta("libre", "fondo", this.cab("Rivales y reglas", "libre", '<button class="bot p" data-va="sitios"><span>Elegir sitio</span></button>') + `<div class="huecos">${h(e.yo).replace("</span></div>", " (tú)</span></div>")}${e.dosj ? `<button data-dos>${h(e.dos).replace("</span></div>", " (J2)</span></div>")}</button>` : ""}${e.riv.map((r, i) => `<button data-i="${i}">${h(r)}</button>`).join("")}${e.riv.length + (e.dosj ? 1 : 0) < 3 ? '<button data-mas><div class="hueco no">+</div></button>' : ""}</div><p>Toca un rival para cambiarlo.${e.riv.length + (e.dosj ? 1 : 0) > 1 ? ' <button data-menos style="text-decoration:underline">Quitar uno</button>' : ""}</p><div class="fila ops">${ops("n", "Nivel de los rivales", [[1, "Paisanín"], [3, "Fácil"], [5, "Normal"], [7, "Duro"], [9, "Xixón"]])}${ops("vidas", "Vidas", [[1, 1], [2, 2], [3, 3], [5, 5]])}${ops("objetos", "Objetos", [[1, "Sí"], [0, "No"]])}${ops("tiempo", "Tiempo", [[0, "Sin límite"], [180, "3 min"]])}${ops("dosj", "Segundo jugador", [["", "No"], [1, "Teclado o mando"]])}</div>`);
    const sig = (r) => {
      const l = ["azar", ...ORDEN];
      return l[(l.indexOf(r) + 1) % l.length];
    };
    s.querySelectorAll("[data-i]").forEach((b) => b.onclick = () => {
      e.riv[b.dataset.i] = sig(e.riv[b.dataset.i]);
      this.a.S.toca("mueve");
      this.guarda();
      this.reglas();
    });
    const m2 = s.querySelector("[data-mas]");
    if (m2) m2.onclick = () => {
      e.riv.push("azar");
      this.a.S.toca("elige");
      this.guarda();
      this.reglas();
    };
    const q2 = s.querySelector("[data-menos]");
    if (q2) q2.onclick = () => {
      e.riv.pop();
      this.guarda();
      this.reglas();
    };
    const d2 = s.querySelector("[data-dos]");
    if (d2) d2.onclick = () => {
      e.dos = ORDEN[(ORDEN.indexOf(e.dos) + 1) % 6];
      this.a.S.toca("mueve");
      this.guarda();
      this.reglas();
    };
    s.querySelectorAll(".op button").forEach((b) => b.onclick = () => {
      const k = b.dataset.k, v = b.dataset.v;
      e[k] = k === "dosj" ? !!v : +v;
      if (k === "dosj" && v && e.riv.length > 2) e.riv.length = 2;
      this.a.S.toca("mueve");
      this.guarda();
      this.reglas();
    });
  }
  sitios() {
    const s = this.pinta("sitiosS", "fondo", this.cab("¿Dónde?", this.enSala ? "salaS" : "reglas") + `<div class="sitios" style="margin-top:14px">${Object.entries(DEF).filter(([, d]) => !d.oculto).map(([k, d]) => `<button class="sitio" data-e="${k}" style="background-image:url(${url(`v_${k}.webp`)})"><span><b>${d.nombre}</b>${d.sitio}</span></button>`).join("")}</div>`);
    s.style.alignContent = "start";
    s.querySelectorAll(".sitio").forEach((b) => b.onclick = () => {
      this.a.S.toca("elige");
      const e = this.sel, az = [...ORDEN].sort(() => Math.random() - 0.5), dado = (r) => r === "azar" ? az.pop() : r;
      if (this.enSala) {
        const ms = this.a.sala.mandos();
        if (!ms.length) return this.salaS();
        const q2 = az.filter((id) => !ms.some((p) => p.presence.id === id));
        return this.a.lucha({ escena: b.dataset.e, vidas: e.vidas, tiempo: 0, objetos: 1, luchadores: [...ms.map((p) => ({ id: p.presence.id, ia: 0, peer: p.peer })), ...Array.from({ length: Math.min(e.maq ?? 1, 4 - ms.length) }, () => ({ id: q2.pop(), ia: e.n }))], modo: "sala" });
      }
      this.a.lucha({ escena: b.dataset.e, vidas: e.vidas, tiempo: e.tiempo, objetos: e.objetos, luchadores: [{ id: e.yo, ia: 0 }, ...e.dosj ? [{ id: e.dos, ia: 0 }] : [], ...e.riv.map((r) => ({ id: dado(r), ia: e.n }))], modo: "libre" });
    });
  }
  entrena() {
    this.eligeUno("¿Con quién entrenas?", "principal", this.sel.yo, (id) => {
      this.sel.yo = id;
      this.guarda();
      this.a.lucha({ escena: "gijon", vidas: 99, objetos: 0, sinFin: true, luchadores: [{ id, ia: 0 }, { id: id === "mineru" ? "pelayo" : "mineru", ia: 0, quieto: true }], modo: "entrena" });
    }, "Entrenar");
  }
  // ---- la ruta
  ruta() {
    this.eligeUno("¿Quién hace la Ruta?", "principal", this.sel.yo, (id) => {
      this.sel.yo = id;
      this.guarda();
      this.a.R = { id, k: 0, pct: 0, t: 0 };
      this.mapa();
    }, "Empezar");
  }
  async mapa() {
    this.a.volver();
    const R = this.a.R, geo = this.geo || (this.geo = await bajaJSON("asturias.json").catch(() => null)), p = RUTA[R.k], d = DEF[p.esc] || DEF.gijon, P2 = (k) => geo ? geo.sitios[k] : [0, 0];
    const pts = RUTA.map((r) => P2(r.esc));
    const mapa = geo ? `<svg viewBox="${geo.caja}" preserveAspectRatio="xMidYMid meet"><path class="tierra" d="${geo.d}"/><path class="ruta" d="M${pts.map((q2) => q2.join(",")).join("L")}"/>${pts.map((q2, i) => `<circle class="pto ${i < R.k ? "hecho" : i === R.k ? "toca" : ""}" cx="${q2[0]}" cy="${q2[1]}" r="${i === R.k ? 9 : 6}"/><text x="${q2[0]}" y="${q2[1] + (geo.lado?.[RUTA[i].esc] ?? -14) * (innerHeight > innerWidth ? 1.5 : 1)}" text-anchor="middle">${RUTA[i].nom}</text>`).join("")}</svg>` : "";
    const riv = p.riv.filter((r) => r !== R.id || p.riv.length === 1).map((r) => r === R.id ? ORDEN.find((o) => o !== R.id && o !== "osu") : r);
    this.pinta("mapa", "fondo", this.cab(`Etapa ${R.k + 1} de ${RUTA.length}: ${p.nom}`, "principal") + mapa + `<div class="pie"><div><h3 style="--q:var(--s)">${riv.map((r) => L[r].nombre).join(" y ")}</h3><p>${p.txt}${DEF[p.esc] ? "" : " (Este escenario está en camino: de momento, se lucha en Gijón.)"}</p></div><button class="bot p" data-va="etapa"><span>¡Allá voy!</span></button></div>`);
    R.riv = riv;
  }
  etapa() {
    const R = this.a.R, p = RUTA[R.k];
    this.a.lucha({ escena: DEF[p.esc] ? p.esc : "gijon", vidas: R.k === 5 ? 3 : 2, objetos: 1, luchadores: [{ id: R.id, ia: 0, equipo: 0 }, ...R.riv.map((id) => ({ id, ia: p.n, equipo: 1 }))], modo: "ruta" });
  }
  // ---- ajustes, ayuda y créditos
  ajustes(x) {
    const a = this.a, c = a.cfg, sn = (k, n, p = "") => `<div class="op"><span>${n}${p ? `<small>${p}</small>` : ""}</span><div>${[["1", "Sí"], ["0", "No"]].map(([v, t]) => `<button data-k="${k}" data-v="${v}" class="${(c[k] !== false && !!c[k]) === (v === "1") ? "va" : ""}">${t}</button>`).join("")}</div></div>`, vol = (id, k, n) => `<label class="op"><span>${n}</span><input id="${id}" type="range" min="0" max="1" step=".05" value="${c[k]}"></label>`;
    const s = this.pinta("ajustes", "", this.cab("Ajustes", x === "pausa" ? "pausaM" : "principal") + vol("vm", "musica", "Música") + vol("vs", "efectos", "Efectos") + vol("vv", "voces", "Voces") + `<div class="op"><span>Calidad de imagen</span><div>${[["auto", "Automática"], ["alta", "Alta"], ["media", "Media"], ["baja", "Baja"]].map(([v, n]) => `<button data-c="${v}" class="${c.calidad === v ? "va" : ""}">${n}</button>`).join("")}</div></div>` + sn("cine", "Escenas y repetición del golpe final") + sn("temblor", "Temblor de cámara") + sn("destellos", "Destellos y viñetas de impacto") + sn("verFps", "Ver fotogramas por segundo") + (a.med?.db ? sn("medir", "Guardar cómo va el juego", "Fluidez, aparato, navegador y resultado de cada combate. Se queda en los datos de esta página, donde solo lo lee quien la edita.") : ""));
    s.querySelector("#vm").oninput = (e) => {
      c.musica = +e.target.value;
      a.aplica();
    };
    s.querySelector("#vs").oninput = (e) => {
      c.efectos = +e.target.value;
      a.aplica();
      a.S.toca("mueve");
    };
    s.querySelector("#vv").oninput = (e) => {
      c.voces = +e.target.value;
      a.aplica();
      a.S.dice(["meco", "combo", "folisha"][Math.random() * 3 | 0], 3);
    };
    const y = s.scrollTop, otra = () => {
      const t = this.capa?.scrollTop ?? s.scrollTop;
      a.aplica();
      this.ajustes(x);
      const n = document.querySelector("#ajustes");
      if (n) n.scrollTop = t || y;
    };
    s.querySelectorAll("[data-c]").forEach((b) => b.onclick = () => {
      c.calidad = b.dataset.c;
      otra();
    });
    s.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => {
      c[b.dataset.k] = b.dataset.v === "1";
      otra();
    });
  }
  como(x) {
    this.pinta("como", "", this.cab("Cómo se juega", x === "pausa" ? "pausaM" : "principal") + `<div class="txt"><p>Cada golpe sube el <b>porcentaje</b> del rival. Cuanto más alto, más lejos sale volando. Gana quien lo saque del escenario.</p><table><tr><td><b>Golpe</b></td><td>Toque: rápido. Mantener: cargado, para rematar. Cambia con la dirección y en el aire.</td></tr><tr><td><b>Especial</b></td><td>Cuatro por luchador: quieto, de lado, arriba y abajo. El de <b>arriba te salva</b> si te tiran fuera.</td></tr><tr><td><b>Salto</b></td><td>Dos seguidos (el Nuberu, tres). Toque corto, salto corto. Abajo en una plataforma, la atraviesas.</td></tr><tr><td><b>Escudo</b></td><td>Se gasta si lo aguantas. Escudo y dirección: rodar. En el aire: esquiva. Justo a tiempo, bloqueo perfecto.</td></tr><tr><td><b>Agarre</b></td><td>Atraviesa el escudo. Después, dirección para lanzar.</td></tr><tr><td><b>Golpe final</b></td><td>Con la barra dorada llena o al romper la <b>Cruz de la Victoria</b>: especial sin dirección.</td></tr></table><p>Teclado: <kbd>A</kbd> <kbd>D</kbd> <kbd>W</kbd> <kbd>S</kbd> o flechas para moverse, <kbd>Espacio</kbd> salto, <kbd>J</kbd> golpe, <kbd>K</kbd> especial, <kbd>L</kbd> escudo, <kbd>I</kbd> agarre, <kbd>Esc</kbd> pausa. Segundo jugador: flechas y <kbd>,</kbd> <kbd>.</kbd> <kbd>-</kbd> <kbd>M</kbd> <kbd>Mayús der.</kbd> También valen mandos.</p></div>`);
  }
  creditos() {
    this.pinta("creditos", "", this.cab("Créditos", "principal") + this.a.creditos);
  }
  pausaM() {
    this.pinta("pausa", "", `<h2 style="font-size:clamp(40px,10vmin,80px)">Pausa</h2><button class="bot p" data-va="sigue"><span>Seguir</span></button><button class="bot f" data-va="fotoM"><span>Modo foto</span></button><button class="bot f" data-va="como" data-x="pausa"><span>Cómo se juega</span></button><button class="bot f" data-va="ajustes" data-x="pausa"><span>Ajustes</span></button><button class="bot f" data-va="deja"><span>Dejar el combate</span></button>`);
  }
  fotoM() {
    this.a.foto.abre();
  }
  sigue() {
    this.a.pausa(false);
  }
  deja() {
    this.a.pausa(false);
    this.a.S.musica("menu");
    this.a.S.ambiente("gijon", 0.3);
    if (this.enSala && this.a.sala.papel) {
      this.a.volver();
      this.a.sala.di({ est: "sala", j: {} });
      this.salaS();
    } else this.principal();
  }
  // ---- cartel del combate
  versus(c) {
    const v = $("#versus"), d = DEF[c.escena], ls = c.luchadores;
    v.className = ls.length > 2 ? "muchos" : "";
    v.querySelector(".fonV").style.backgroundImage = `url(${url(`v_${c.escena}.webp`)})`;
    v.querySelector(".lados").innerHTML = ls.map((l, i) => `<div class="lado${i >= ls.length / 2 ? " inv" : ""}" style="--q:${L[l.id].css};--i:${i};--hx:${-HX[l.id] * 100}%"><img src="${ret(l.id)}" alt=""><span><small>${L[l.id].apodo}</small>${L[l.id].nombre}</span></div>`).join("");
    v.querySelector(".sitV b").textContent = d.nombre;
    v.querySelector(".sitV span").textContent = d.sitio;
    v.querySelector(".barV i").style.width = "4%";
    v.hidden = false;
    void v.offsetWidth;
    clearTimeout(this.tv);
    this.a.S.reparto(ls.map((l) => l.id));
    this.a.S.toca("presenta", ls.length === 2 ? { a: ls[0].id, b: ls[1].id } : { a: c.escena });
  }
  telon(color, f) {
    const t = $("#telon");
    t.style.setProperty("--q", color);
    t.className = "";
    void t.offsetWidth;
    t.className = "va";
    setTimeout(f, 430);
    setTimeout(() => t.className = "", 1e3);
  }
  versusFin() {
    const v = $("#versus");
    if (v.hidden) return;
    v.classList.add("fin");
    this.a.S.toca("telon");
    clearTimeout(this.tv);
    this.tv = setTimeout(() => {
      v.hidden = true;
      v.querySelector(".lados").innerHTML = "";
    }, 640);
  }
  // ---- marcador
  marcador(M, tac) {
    const f = $("#fichas");
    f.innerHTML = "";
    f.className = tac ? "t" : "";
    this.f = M.ls.map((l) => {
      const e = el("div", "ficha", `<div class="ret" style="background-image:url(${cara(l.id)})"></div><div class="dat"><span class="pct">0<small>%</small></span><div class="nom"><span>${l.quien || l.d.nombre}</span><span class="vid">${M.reglas.sinFin ? "" : "<i></i>".repeat(Math.min(5, l.vidas))}</span></div><div class="fur"><i></i></div></div>`);
      e.style.setProperty("--q", l.d.css);
      f.append(e);
      return { e, p: e.querySelector(".pct"), v: e.querySelectorAll(".vid i"), u: e.querySelector(".fur i"), n: -1, k: -1, s: 0 };
    });
    const fu = $("#fuera");
    fu.innerHTML = "";
    this.fu = M.ls.map((l) => {
      const i = el("i");
      i.style.setProperty("--q", l.d.css);
      i.style.backgroundImage = `url(${cara(l.id)})`;
      i.hidden = true;
      fu.append(i);
      return i;
    });
    $("#hud").hidden = false;
    $("#reloj").hidden = !M.reglas.tiempo;
  }
  tic(M, dt, J) {
    M.ls.forEach((l, i) => {
      const f = this.f[i];
      if (!f) return;
      const n = Math.floor(l.pct);
      if (n !== f.n) {
        f.n = n;
        const h = n < 40 ? [252, 244 - n * 0.9, 224 - n * 3] : n < 100 ? [252, 208 - (n - 40) * 2, 104 - (n - 40)] : [Math.max(150, 252 - (n - 100) * 0.9), Math.max(18, 88 - (n - 100) * 0.9), Math.max(24, 44 - (n - 100) * 0.3)];
        f.p.innerHTML = `${n}<small>%</small>`;
        f.p.style.color = `rgb(${h.map((v2) => v2 | 0)})`;
      }
      if (f.s > 0) {
        f.s = Math.max(0, f.s - dt * 4);
        const a = f.s * f.s;
        f.p.style.transform = `translate(${(Math.random() - 0.5) * 16 * a}px,${(Math.random() - 0.5) * 16 * a}px) scale(${1 + 0.28 * a})`;
      }
      if (l.vidas !== f.k) {
        f.k = l.vidas;
        f.v.forEach((v2, j) => v2.classList.toggle("no", j >= l.vidas));
        f.e.classList.toggle("ko", l.vidas <= 0);
      }
      const u = l.final ? 100 : l.furia;
      f.u.style.width = u + "%";
      f.e.classList.toggle("listo", !!l.final);
      const m2 = this.fu[i], v = J.M.VP;
      let o = true;
      if (l.est !== "muerto" && !M.fin) {
        const x = l.x, y = l.y + 0.9, w = v[3] * x + v[7] * y + v[15], X2 = (v[0] * x + v[4] * y + v[12]) / w, Y = (v[1] * x + v[5] * y + v[13]) / w;
        if (Math.abs(X2) > 1.02 || Math.abs(Y) > 1.04) {
          o = false;
          m2.style.left = Math.max(0.05, Math.min(0.95, X2 * 0.5 + 0.5)) * 100 + "%";
          m2.style.top = Math.max(0.09, Math.min(0.8, 0.5 - Y * 0.5)) * 100 + "%";
        }
      }
      if (m2.hidden !== o) m2.hidden = o;
    });
    if (M.reglas.tiempo) {
      const s = Math.max(0, Math.ceil(M.crono / 60));
      if (s !== this.sg) {
        this.sg = s;
        $("#reloj").textContent = `${s / 60 | 0}:${String(s % 60).padStart(2, "0")}`;
      }
    }
  }
  pct(l, d) {
    const f = this.f?.[l.i];
    if (f) f.s = Math.min(1.3, 0.4 + d / 14);
  }
  cuenta(n) {
    const c = $("#cuenta");
    c.innerHTML = "";
    if (n === null) return;
    c.append(el("b", n ? "" : "l", n ? String(n) : "¡Folixa!"));
    clearTimeout(this.tc);
    this.tc = setTimeout(() => c.innerHTML = "", n ? 620 : 1250);
  }
  aviso(t, l) {
    const p = el("p", "", t);
    if (l) p.style.color = l.d.css;
    this.av.append(p);
    while (this.av.children.length > 2) this.av.firstChild.remove();
    setTimeout(() => p.remove(), 1500);
  }
  presenta(l) {
    const p = $("#presenta");
    if (!l) return p.classList.remove("va");
    p.classList.remove("va");
    setTimeout(() => {
      p.style.setProperty("--q", l.d.css);
      p.firstChild.textContent = l.d.nombre;
      p.lastChild.textContent = l.d.apodo;
      p.classList.add("va");
    }, 90);
  }
  golpeFinal(l, cine) {
    const c = $("#corte");
    c.style.setProperty("--q", l.d.css);
    c.querySelector("small").textContent = l.d.nombre;
    c.querySelector("b").textContent = l.d.final.nom;
    c.className = "";
    void c.offsetWidth;
    c.className = "va " + (cine ? "cine" : "corto");
    document.body.classList.toggle("encine", !!cine);
    clearTimeout(this.tf);
    if (!cine) this.tf = setTimeout(() => c.className = "", 1200);
  }
  rep(si) {
    const c = $("#corte");
    if (si) {
      c.style.setProperty("--q", "#fff6e4");
      c.querySelector("small").textContent = "Toca para saltarla";
      c.querySelector("b").textContent = "Repetición";
      c.className = "va repe";
      document.body.classList.add("encine");
    } else this.finCine();
  }
  finCine() {
    $("#corte").className = "";
    document.body.classList.remove("encine");
  }
  especial() {
  }
  vibra(ms) {
    try {
      if (this.a.cfg.vibra !== false) navigator.vibrate?.(ms);
    } catch (e) {
    }
  }
  ko(l, de, lado) {
    if (de && !this.a.J.mundo.fin) this.aviso(`${de.d.nombre} manda ${("a " + enFrase(l.d.nombre)).replace("a el ", "al ")} ${lado === "b" ? this.a.J.esc.d.agua ? "al agua" : "al fondu" : "a tomar vientos"}`, de);
  }
  fin(e) {
    this.cuenta(null);
    const c = $("#cuenta");
    c.append(el("b", "l", e.tiempo ? "¡Tiempo!" : "¡Acabose!"));
    setTimeout(() => c.innerHTML = "", 1500);
    setTimeout(() => this.a.acaba(e), this.a.J.conCine !== false && !e.tiempo && this.a.J.cinta.golpe() ? 2300 : 3400);
  }
  resultado(o) {
    const M = o.M, g2 = o.g, s = this.pinta("fin", "", `<h2 style="--q:${g2.d.css}">${o.tit || "¡Gana " + enFrase(g2.d.nombre) + "!"}</h2><p class="frase">${o.sub || g2.d.gana}</p><table><tr><th></th>${M.ls.map((l) => `<th>${l.d.nombre}</th>`).join("")}</tr><tr><td>Daño</td>${M.ls.map((l) => `<td>${Math.round(l.stats.dado)} %</td>`).join("")}</tr><tr><td>Rivales fuera</td>${M.ls.map((l) => `<td>${l.stats.ko}</td>`).join("")}</tr></table><div class="fila">${o.bots}</div>`);
    return s;
  }
  otra() {
    this.a.lucha(this.a.J.conf);
  }
  ayuda(t) {
    $("#ayuda").innerHTML = t || "";
  }
};

// ../folixa/web/js/foto.js
var ACAB = {
  natural: ["Natural", {}],
  cine: ["Cine", { sat: 0.94, con: 1.16, vin: 0.46, som: [0, 0.014, 0.03], gai: [1.05, 0.99, 0.9], brillo: 1.5, franjas: 1 }],
  tinta: ["Blanco y negro", { sat: 0, con: 1.26, vin: 0.52, som: [0, 0, 0], lift: [0, 0, 0], gai: [1, 1, 1], gra: 0.075 }],
  postal: ["Postal antigua", { sat: 0.74, con: 0.93, vin: 0.6, som: [0.03, 0.016, 0], lift: [0.055, 0.045, 0.02], gai: [1.05, 0.99, 0.82], gra: 0.07 }],
  folixa: ["Folixa", { sat: 1.42, con: 1.12, vin: 0.3, gai: [1.02, 1, 1.02], brillo: 1.7 }]
};
var $2 = (s) => document.querySelector(s);
var Foto = class {
  constructor(app2) {
    this.a = app2;
    this.ac = "natural";
    this.pulsos = /* @__PURE__ */ new Map();
    this.baja = window.claude ? null : { save: async ({ filename, data }) => {
      const e = document.createElement("a");
      e.href = URL.createObjectURL(data);
      e.download = filename;
      document.body.append(e);
      e.click();
      e.remove();
      setTimeout(() => URL.revokeObjectURL(e.href), 9e3);
    } };
    window.claude?.use?.("downloads").then((d) => {
      this.baja = d;
      const b = $2("#foto .guarda");
      if (b) b.hidden = !d;
    }).catch(() => {
    });
  }
  abre() {
    const a = this.a, J = a.J, c = J.camU || { m: [J.cam.x, 1.6, 0], d: 9 }, M = J.mundo, viv = M.ls.filter((l) => l.est !== "muerto"), f = viv[0];
    const x = f ? viv.reduce((s2, l) => s2 + l.x, 0) / viv.length : 0, y = f ? viv.reduce((s2, l) => s2 + l.y, 0) / viv.length + 1 : 1.5, sep = f ? Math.max(...viv.map((l) => Math.abs(l.x - x))) : 3, v = a.M.w < a.M.h;
    this.c = { x: lim(x, -10, 10), y: lim(y, 0.4, 9), d: lim((sep * 2 + 3.4) * (v ? 2 : 1.12), 4.2, 20), g: 0.22, p: 0.1, r: 0 };
    J.foto = this;
    J.fx.brillo = 0.36;
    a.M.gFoto = null;
    this.pon(this.ac);
    a.ui.nada();
    const s = a.ui.pinta("foto", "", `<div class="lienzoF" aria-label="Arrastra para girar, pellizca o usa la rueda para acercar"></div><div class="arribaF"><button class="atras cierraF" aria-label="Volver"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg></button><p>Arrastra para girar. Con dos dedos, acercas y mueves.</p></div><button class="avanza">Avanzar un instante</button><div class="abajoF"><div class="chips">${Object.entries(ACAB).map(([k, [n]]) => `<button data-a="${k}" class="${k === this.ac ? "va" : ""}">${n}</button>`).join("")}</div><button class="bot p guarda" ${this.baja ? "" : "hidden"}><span>Guardar foto</span></button></div>`);
    s.querySelector(".cierraF").onclick = () => {
      a.S.toca("vuelve");
      this.cierra();
    };
    s.querySelectorAll("[data-a]").forEach((b) => b.onclick = () => {
      a.S.toca("mueve");
      this.pon(b.dataset.a);
      s.querySelectorAll("[data-a]").forEach((q2) => q2.classList.toggle("va", q2 === b));
    });
    s.querySelector(".guarda").onclick = () => this.guarda();
    const av = s.querySelector(".avanza"), un = () => {
      if (J.mundo.fin) return;
      J.pausa = false;
      J.mudo = true;
      J.fotograma(1 / 60, (i) => a.mandos.lee(i));
      J.mudo = false;
      J.pausa = true;
    };
    let ti = 0;
    av.onpointerdown = (e) => {
      av.setPointerCapture?.(e.pointerId);
      un();
      clearInterval(ti);
      ti = setInterval(un, 85);
    };
    av.onpointerup = av.onpointercancel = av.onlostpointercapture = () => clearInterval(ti);
    this.gestos(s.querySelector(".lienzoF"));
    $2("#hud").hidden = true;
    clearTimeout(this.tp);
    this.tp = setTimeout(() => s.querySelector(".arribaF p")?.classList.add("va"), 4200);
  }
  cierra() {
    const a = this.a;
    a.J.foto = null;
    a.J.fx.brillo = 1;
    a.M.gFoto = null;
    $2("#hud").hidden = false;
    document.body.classList.remove("franjas");
    a.pausa(true);
  }
  pon(k) {
    this.ac = k;
    document.body.classList.toggle("franjas", !!ACAB[k][1].franjas);
  }
  gestos(e) {
    const P2 = this.pulsos, c = this.c;
    P2.clear();
    const esc2 = () => c.d * Math.tan(this.fov / 2) * 2 / innerHeight;
    let ant = null;
    e.onpointerdown = (v) => {
      e.setPointerCapture(v.pointerId);
      P2.set(v.pointerId, [v.clientX, v.clientY, v.button === 2 || v.shiftKey]);
      ant = null;
    };
    e.onpointerup = e.onpointercancel = (v) => {
      P2.delete(v.pointerId);
      ant = null;
    };
    e.onpointermove = (v) => {
      const o = P2.get(v.pointerId);
      if (!o) return;
      const dx = v.clientX - o[0], dy = v.clientY - o[1];
      o[0] = v.clientX;
      o[1] = v.clientY;
      if (P2.size === 1) {
        if (o[2]) {
          c.x = lim(c.x - dx * esc2(), -11, 11);
          c.y = lim(c.y + dy * esc2(), 0.2, 10);
        } else {
          c.g = lim(c.g - dx * 42e-4, -0.66, 0.66);
          c.p = lim(c.p + dy * 34e-4, -0.1, 0.46);
        }
      } else if (P2.size === 2) {
        const [a, b] = [...P2.values()], m2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (ant) {
          c.d = lim(c.d * ant.l / Math.max(l, 1), 2.1, 25);
          c.x = lim(c.x - (m2[0] - ant.m[0]) * esc2(), -11, 11);
          c.y = lim(c.y + (m2[1] - ant.m[1]) * esc2(), 0.2, 10);
        }
        ant = { m: m2, l };
      }
    };
    e.onwheel = (v) => {
      c.d = lim(c.d * Math.exp(v.deltaY * 11e-4), 2.1, 25);
    };
  }
  camara(M, asp) {
    const c = this.c, cp = Math.cos(c.p), p = [c.x + Math.sin(c.g) * cp * c.d, Math.max(0.22, c.y + Math.sin(c.p) * c.d), Math.cos(c.g) * cp * c.d];
    this.fov = (asp < 0.95 ? 40 : 29) * G2R;
    M.camara(p, [c.x, c.y, 0], this.fov, 0, 0, 0);
    const g2 = this.a.J.esc.d.grado, q2 = ACAB[this.ac][1], d = c.d;
    M.gFoto = { ...g2, ...q2, exp: g2.exp, con: (q2.con ?? 1) * (q2.con ? 1 : g2.con ?? 1), brillo: (g2.brillo ?? 0.1) * (q2.brillo || 1), sat: q2.sat === void 0 ? g2.sat : q2.sat * (q2.sat ? g2.sat ?? 1 : 0), pdc: [d + 1.6, d * 1.5 + 3, 0.95, Math.max(0.5, d * 0.72)], pdcR: 3.4 };
  }
  async guarda() {
    const a = this.a, M = a.M, cv2 = M.cv, w = M.w, h = M.h, b0 = $2("#foto .guarda span");
    if (!this.baja || this.oc) return;
    this.oc = true;
    b0.textContent = "Revelando…";
    try {
      const k = Math.min(2, Math.sqrt(37e5 / (w * h))), W = Math.round(w * k), H = Math.round(h * k);
      cv2.width = W;
      cv2.height = H;
      M.tam(W, H);
      a.J.fotograma(0, () => null);
      const L2 = document.createElement("canvas"), fr = document.body.classList.contains("franjas") && W > H;
      L2.width = W;
      L2.height = H;
      const x = L2.getContext("2d");
      x.drawImage(cv2, 0, 0);
      cv2.width = w;
      cv2.height = h;
      M.tam(w, h);
      if (fr) {
        const b = Math.max(0, (H - W / 2.35) / 2);
        x.fillStyle = "#000";
        x.fillRect(0, 0, W, b);
        x.fillRect(0, H - b, W, b);
      }
      const u = Math.min(W, H) / 100, d = a.J.esc.d;
      x.textAlign = "right";
      x.shadowColor = "rgba(0,0,0,.6)";
      x.shadowBlur = u * 1.2;
      x.fillStyle = "#fcf4e0";
      x.font = `italic 900 ${u * 5.2}px Kanit`;
      const y = H - u * 6.2;
      x.fillText("FOLIXA", W - u * 3.4, y);
      x.fillStyle = "#f5c83c";
      x.font = `600 ${u * 2.9}px "Barlow Condensed"`;
      x.fillText(`${d.nombre}. ${d.sitio}`, W - u * 3.4, y + u * 3.4);
      const bl = await new Promise((r) => L2.toBlob(r, "image/jpeg", 0.93));
      a.S.toca("foto");
      await this.baja.save({ filename: `folixa-${a.J.esc.id}.jpg`, data: bl });
      b0.textContent = "Guardada";
    } catch (e) {
      b0.textContent = e?.code === "declined" ? "Guardar foto" : "No se pudo guardar";
    }
    this.oc = false;
    setTimeout(() => {
      if (b0.isConnected) b0.textContent = "Guardar foto";
    }, 1800);
  }
};

// ../folixa/web/js/sala.js
var $3 = (s) => document.querySelector(s);
var BOT = ["at", "es", "sa", "gu", "ag"];
var num = (v) => Number.isFinite(+v) ? +v : 0;
var Sala = class {
  constructor(app2) {
    this.a = app2;
    this.r = null;
    this.papel = null;
    this.ent = /* @__PURE__ */ new Map();
    this.cont = {};
    this.ant = "";
    window.claude?.use?.("room").then((r) => {
      if (!r) return;
      this.r = r;
      r.onPeers(() => this.cambia(), () => {
        this.r = null;
        this.cambia();
      });
      r.onConnection?.(() => this.cambia());
    }).catch(() => {
    });
  }
  get hay() {
    return !!(this.r && this.r.connected());
  }
  otros(papel) {
    return this.r ? this.r.peers().filter((p) => !p.sameTab && p.kind !== "agent" && p.presence && p.presence.papel === papel) : [];
  }
  get yo() {
    return this.r?.peers().find((p) => p.sameTab)?.peer;
  }
  mandos() {
    const y = this.yo;
    return this.otros("mando").filter((p) => p.presence.de === y && ORDEN.includes(p.presence.id)).sort((a, b) => num(a.presence.t) - num(b.presence.t)).slice(0, 4);
  }
  di(o) {
    this.r?.presence(o).catch(() => {
    });
  }
  cambia() {
    const ui = this.a.ui;
    if (!ui) return;
    const f = `${this.hay}|${this.otros("pantalla").length}|${this.papel === "pantalla" ? this.mandos().map((p) => p.peer + p.presence.id).join() : ""}`;
    if (f !== this.ant) {
      this.ant = f;
      if (ui.act === "principal") ui.principal();
      else if (ui.act === "salaS") ui.salaS();
    }
    if (this.papel === "mando") {
      const h = this.otros("pantalla").find((p) => p.peer === this.host);
      this.pintaMando(h);
    }
  }
  // ---- en la pantalla grande
  abre() {
    this.papel = "pantalla";
    this.di({ papel: "pantalla", est: "sala", j: {}, t: Date.now() });
  }
  cierra() {
    if (!this.papel) return;
    this.papel = null;
    this.di({ papel: null, est: null, j: null, de: null, id: null, x: null, y: null, m: null, n: null, t: null });
    this.a.mandos.remotos = null;
  }
  lee(peer, e) {
    let s = this.ent.get(peer);
    if (!s) this.ent.set(peer, s = { n: {}, q: {} });
    const p = this.r?.peers().find((q2) => q2.peer === peer)?.presence;
    if (!p) return e;
    e.x = lim(num(p.x), -1, 1);
    e.y = lim(num(p.y), -1, 1);
    const m2 = num(p.m) | 0, n = p.n && typeof p.n === "object" ? p.n : {};
    BOT.forEach((k, i) => {
      const c = num(n[k]);
      if (s.n[k] === void 0) s.n[k] = c;
      if (c !== s.n[k]) {
        s.n[k] = c;
        s.q[k] = 3;
      }
      e[k] = !!(m2 >> i & 1) || s.q[k] > 0;
      if (s.q[k] > 0) s.q[k]--;
    });
    return e;
  }
  tic() {
    const R = this.a.mandos.remotos, J = this.a.J, M = J.mundo;
    if (!R || !M || this.papel !== "pantalla") return;
    const v = new Set(this.r?.peers().map((p) => p.peer) || []);
    R.forEach((p, i) => {
      if (!p || !M.ls[i]) return;
      const hay = v.has(p);
      if (!hay && !J.ias[i]) {
        J.ias[i] = new IA(M.ls[i], 5);
        J.ias[i].suple = true;
        this.a.ui.aviso("Se fue un mando: sigue la máquina", M.ls[i]);
      } else if (hay && J.ias[i]?.suple) J.ias[i] = null;
    });
    if ((this.tt = (this.tt || 0) + 1) % 10) return;
    const j = {};
    R.forEach((p, i) => {
      const l = M.ls[i];
      if (p && l) j[p] = [Math.floor(l.pct), l.vidas, Math.round(l.stats.recibido || 0), l.final ? 1 : 0];
    });
    const f = JSON.stringify(j);
    if (f !== this.fj) {
      this.fj = f;
      this.di({ j, est: M.fin ? "fin" : "lucha" });
    }
  }
  // ---- en el móvil que hace de mando
  serMando(host) {
    const a = this.a;
    this.papel = "mando";
    this.host = host;
    this.id = a.ui.sel.yo;
    this.t0 = Date.now();
    a.quieto = true;
    a.ui.pinta("mandoS", "", '<div class="cabM"><button class="atras salM" aria-label="Dejar de ser mando"><svg viewBox="0 0 24 24"><path d="M15 4 7 12l8 8"/></svg></button><img alt=""><div><b></b><span></span></div><button class="cambiaM">Cambiar</button></div>');
    $3("#tactil").hidden = false;
    $3("#tactil").classList.add("solo");
    $3(".salM").onclick = () => {
      a.S.toca("vuelve");
      this.dejaMando();
    };
    $3(".cambiaM").onclick = () => {
      this.id = ORDEN[(ORDEN.indexOf(this.id) + 1) % ORDEN.length];
      a.S.toca("mueve");
      this.pintaMando();
      this.envia(true);
    };
    this.pintaMando();
    this.envia(true);
    const b = () => {
      if (this.papel !== "mando") return;
      this.envia();
      requestAnimationFrame(b);
    };
    b();
  }
  dejaMando() {
    $3("#tactil").classList.remove("solo");
    $3("#tactil").hidden = true;
    this.cierra();
    this.a.quieto = false;
    this.a.ui.principal();
  }
  pintaMando(h) {
    const s = $3("#mandoS");
    if (!s) return;
    const d = L[this.id], p = h?.presence, j = p?.j?.[this.yo];
    s.style.setProperty("--q", d.css);
    const im = s.querySelector("img"), u = this.a.ui.ret(this.id);
    if (im.getAttribute("src") !== u) im.src = u;
    s.querySelector("b").textContent = j ? `${num(j[0])} %` : d.nombre;
    s.querySelector("span").textContent = h === void 0 && this.r && !this.otros("pantalla").some((q2) => q2.peer === this.host) ? "La pantalla ya no está" : !p || p.est === "sala" ? "Listo. Empieza la pantalla grande" : p.est === "fin" ? "Combate terminado" : j ? `${d.nombre}. Vidas: ${num(j[1])}${j[3] ? ". ¡Golpe final listo!" : ""}` : d.apodo;
    s.querySelector(".cambiaM").hidden = !!j && p.est === "lucha";
    if (j) {
      if (this.dg !== void 0 && num(j[2]) > this.dg) this.a.ui.vibra(Math.min(90, 18 + (num(j[2]) - this.dg) * 4));
      this.dg = num(j[2]);
    }
  }
  envia(ya) {
    const t = this.a.mandos.tac, c = this.cont;
    let m2 = 0;
    BOT.forEach((k, i) => {
      const v = !!t.b[k];
      if (v) m2 |= 1 << i;
      if (v && !this["p" + k]) c[k] = (c[k] || 0) + 1;
      this["p" + k] = v;
    });
    const x = Math.round(t.x * 100) / 100, y = Math.round(t.y * 100) / 100, f = `${x},${y},${m2},${JSON.stringify(c)}`;
    if (f === this.fe && !ya) return;
    this.fe = f;
    this.di({ papel: "mando", de: this.host, id: this.id, x, y, m: m2, n: { ...c }, t: this.t0 });
  }
};

// ../folixa/web/js/medidor.js
var VER = "dos";
var N = 9e3;
var orden = (a, n) => Float32Array.from(a.subarray(0, n)).sort();
var r1 = (v) => Math.round(v * 10) / 10;
var Medidor = class {
  constructor(app2) {
    this.a = app2;
    this.db = null;
    this.dt = new Float32Array(N);
    this.cp = new Float32Array(N);
    this.err = [];
    this.lu = [];
    this.t0 = performance.now();
    this.sucio = false;
    this.va = null;
    this.fps = 0;
    this.cero();
    addEventListener("error", (e) => this.fallo(`${e.message} (${String(e.filename || "").split("/").pop()}:${e.lineno})`));
    addEventListener("unhandledrejection", (e) => this.fallo(String(e.reason?.message || e.reason)));
    globalThis.claude?.use?.("db").then((d) => {
      if (!d) return;
      this.db = d;
      this.guarda();
    }).catch(() => {
    });
  }
  cero() {
    this.n = this.cn = this.cs = 0;
    this.lar = 0;
    this.uso = {};
    this.vista = 0;
  }
  fallo(t) {
    if (this.err.length < 12) {
      this.err.push(t.slice(0, 220));
      this.sucio = true;
      this.guarda();
    }
  }
  // cada fotograma: milisegundos desde el anterior y lo que tardó el código
  tic(dt, cpu) {
    this.vista = this.vista ? this.vista * 0.94 + dt * 0.06 : dt;
    this.fps = 1e3 / this.vista;
    if (dt > 1e3) return;
    const a = this.a, J = a.J;
    if (J.modo === "combate" && !J.pausa && !J.mundo?.fin) {
      if (J.cineF) {
        this.cn++;
        this.cs += dt;
      } else {
        if (this.n < N) {
          this.dt[this.n] = dt;
          this.cp[this.n++] = cpu;
        }
        if (dt > 50) this.lar++;
      }
    }
    if (a.cfg.verFps) {
      if ((this.k = (this.k || 0) + 1) % 20 === 0) this.pinta();
    } else if (this.caja) {
      this.caja.remove();
      this.caja = null;
    }
  }
  pinta() {
    if (!this.caja) {
      this.caja = document.createElement("div");
      this.caja.id = "fps";
      document.body.append(this.caja);
    }
    const c = document.querySelector("#c");
    this.caja.textContent = `${Math.round(this.fps)} fps, ${c.width} × ${c.height}, ${["baja", "media", "alta"][this.a.M.cal] || "alta"}`;
  }
  // golpes que usa cada jugador humano, para saber cómo se juega de verdad
  suceso(e) {
    const l = e.l;
    if (!l || l.ia !== 0) {
      if (e.n === "golpe" && e.de && e.de.ia === 0) this.uso.acierto = (this.uso.acierto || 0) + 1;
      return;
    }
    const u = this.uso, s = (k) => u[k] = (u[k] || 0) + 1;
    if (e.n === "ataque" && e.mv) s(e.mv.nom ? "esp_" + (l.mvK || "") : e.mv.sm ? "golpazo" : l.suelo ? "golpe" : "aereo");
    else if (["escudo", "agarra", "perfecto", "rueda", "esquiva", "salto", "salto2", "final", "rompe", "dash"].includes(e.n)) s(e.n);
    else if (e.n === "ko") s("cae_" + e.lado);
  }
  aparato() {
    let g2 = "";
    try {
      const x = gl.getExtension("WEBGL_debug_renderer_info");
      g2 = gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER);
    } catch (e) {
    }
    const n = navigator;
    return { gpu: String(g2).slice(0, 120), nav: n.userAgent.slice(0, 200), nucleos: n.hardwareConcurrency || 0, memoria: n.deviceMemory || 0, tactil: this.a.tac, ventana: [innerWidth, innerHeight], dpr: r1(devicePixelRatio || 1) };
  }
  // al acabar (o dejar) un combate
  combate(e) {
    const J = this.a.J, M = J.mundo, c = this.a.conf, n = this.n;
    if (!M || !c || n < 60) {
      this.cero();
      return;
    }
    const d = orden(this.dt, n), p = orden(this.cp, n), q2 = (o, k) => r1(o[Math.min(n - 1, n * k | 0)]), cv2 = document.querySelector("#c");
    let suma = 0;
    for (let i = 0; i < n; i++) suma += d[i];
    this.lu.push({ modo: c.modo, sitio: c.escena, dura: Math.round(M.t / 60), acaba: e ? e.tiempo ? "tiempo" : "ko" : "dejado", gana: e?.gana?.[0]?.id || null, fps: r1(n / suma * 1e3), ms: { medio: q2(d, 0.5), p95: q2(d, 0.95), p99: q2(d, 0.99), peor: q2(d, 1) }, codigo: { medio: q2(p, 0.5), p95: q2(p, 0.95) }, tirones: this.lar, cine: this.cn ? r1(this.cs / this.cn) : null, cal: this.a.M.cal, esc: r1(this.a.esc * 100) / 100, lienzo: [cv2.width, cv2.height], bajadas: this.a.baj || 0, son: this.a.S.c?.state || "no", quien: M.ls.map((l, i) => ({ id: l.id, ia: c.luchadores[i]?.ia || 0, dado: Math.round(l.stats.dado || 0), caidas: l.stats.caidas || 0, ko: l.stats.ko || 0, vidas: l.vidas })), uso: this.uso });
    if (this.lu.length > 30) this.lu.shift();
    this.cero();
    this.sucio = true;
    this.guarda();
  }
  arranque(ms) {
    this.carga = Math.round(ms);
    this.sucio = true;
    this.guarda();
  }
  async guarda() {
    if (!this.db || !this.sucio || this.va || this.a.cfg.medir === false) return;
    this.sucio = false;
    const c = this.a.cfg;
    this.id ||= (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-").slice(0, 19) + "-" + Math.random().toString(36).slice(2, 6);
    this.ini ||= (/* @__PURE__ */ new Date()).toISOString();
    const o = { ver: VER, empieza: this.ini, ultima: (/* @__PURE__ */ new Date()).toISOString(), carga: this.carga || null, aparato: this.aparato(), ajustes: { calidad: c.calidad, cine: c.cine, temblor: c.temblor, destellos: c.destellos }, combates: this.lu, fallos: this.err };
    try {
      this.va = this.db.doc("medidas/" + this.id).set(o);
      await this.va;
    } catch (e) {
      this.mal = (this.mal || 0) + 1;
      if (this.mal > 2 || e?.code !== "unavailable") this.db = null;
      else this.sucio = true;
    }
    this.va = null;
    if (this.sucio && !this.mal) this.guarda();
  }
};

// ../folixa/web/js/principal.js
var $4 = (s) => document.querySelector(s);
var cv = $4("#c");
var q = new URLSearchParams(location.search);
var carga = $4("#carga");
var barra = (k, t) => {
  $4("#barra i").style.width = $4("#versus .barV i").style.width = Math.round(k * 100) + "%";
  if (t) $4("#cargat").textContent = t;
};
var FR = ["Escanciando…", "Subiendo la marea…", "Afilando la fabada…", "Llamando a las gaviotas…", "Rebozando el cachopo…", "Afinando la gaita…", "Despertando al osu…"];
var App = class {
  constructor() {
    this.cfg = { musica: 0.55, efectos: 0.9, voces: 0.9, calidad: "auto", cine: true, medir: true, verFps: false, temblor: true, destellos: !matchMedia("(prefers-reduced-motion:reduce)").matches };
    try {
      Object.assign(this.cfg, JSON.parse(localStorage.folixa_cfg || "{}"));
    } catch (e) {
    }
    this.S = new Sonido();
    this.mandos = new Mandos();
    this.mandos.tactil($4("#zona"), $4("#palo"), $4("#palo i"), [...document.querySelectorAll("#botones button")]);
    this.tac = matchMedia("(pointer:coarse)").matches || "ontouchstart" in window;
    this.esc = 1;
    this.ms = [];
    this.mandos.toque = () => this.S.arranca();
    this.mandos.tecla = (c) => {
      this.S.arranca();
      if (this.J.rep) return this.salRep?.();
      if (this.J.modo === "combate" && !this.ui.act && (c === "Escape" || c === "KeyP")) this.pausa(true);
      else if (this.ui.act === "foto" && c === "Escape") this.foto.cierra();
      else if (this.ui.act === "pausa" && (c === "Escape" || c === "KeyP")) this.pausa(false);
      else if (this.ui.tecla && (c === "Enter" || c === "Space")) this.ui.tecla();
    };
    addEventListener("visibilitychange", () => {
      if (document.hidden) {
        if (this.J?.modo === "combate" && !this.ui.act && !this.J.mundo.fin) this.pausa(true);
        this.S.c?.suspend?.();
      } else this.S.c?.resume?.();
    });
    addEventListener("resize", () => this.tam());
    document.addEventListener("contextmenu", (e) => e.preventDefault());
    document.addEventListener("gesturestart", (e) => e.preventDefault());
  }
  async inicia() {
    if (!abreGL(cv)) {
      barra(0, "Este navegador no ofrece WebGL 2, que hace falta para el juego.");
      return;
    }
    cv.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      location.reload();
    });
    let fi = 0;
    const it = setInterval(() => barra(this.k || 0, FR[++fi % FR.length]), 1700);
    this.M = new Motor(cv);
    this.ui = new UI(this);
    this.J = new Juego(this.M, this.S, this.ui);
    this.foto = new Foto(this);
    this.sala = this.mandos.sala = new Sala(this);
    this.med = new Medidor(this);
    this.J.med = this.med;
    this.aplica();
    this.tam();
    Object.assign(DUR, await bajaJSON("musica.json").catch(() => ({})));
    await this.fondoMenu((k) => {
      this.k = k;
      barra(k);
    });
    clearInterval(it);
    barra(1);
    this.ui.titulo();
    this.S.calienta();
    carga.classList.add("fin");
    setTimeout(() => carga.hidden = true, 600);
    this.med.arranque(performance.now());
    this.ant = performance.now();
    this.len = -6;
    requestAnimationFrame((t) => this.bucle(t));
    if (q.has("auto")) this.auto();
    window.__app = this;
  }
  aplica() {
    const c = this.cfg;
    this.S.volumen(c.efectos, c.musica, c.voces);
    if (this.J) {
      this.J.sinSacudida = !c.temblor;
      this.J.sinDestellos = !c.destellos;
      this.J.conCine = c.cine;
      if (this.J.mundo) this.J.mundo.reglas.cine = c.cine;
    }
    this.cal = c.calidad;
    if (this.M) {
      this.M.cal = c.calidad === "baja" ? 0 : c.calidad === "media" ? 1 : 2;
      this.M.ms = c.calidad === "baja" ? 0 : void 0;
    }
    this.esc = c.calidad === "baja" ? 0.6 : c.calidad === "media" ? 0.8 : 1;
    this.ms.length = 0;
    this.tam();
    try {
      localStorage.folixa_cfg = JSON.stringify(c);
    } catch (e) {
    }
  }
  tam() {
    if (!this.M) return;
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 3), tope = this.cal === "alta" ? 32e5 : this.tac ? 15e5 : 21e5;
    let s = dpr * this.esc;
    const px = w * h * s * s;
    if (px > tope * this.esc * this.esc) s *= Math.sqrt(tope * this.esc * this.esc / px);
    const W = Math.round(w * s), H = Math.round(h * s);
    if (cv.width !== W || cv.height !== H) {
      cv.width = W;
      cv.height = H;
    }
    this.M.tam(W, H);
  }
  mide(dt) {
    if (this.cal !== "auto" || window.__foto) return;
    if (this.J.cineF || this.J.rep) {
      this.ms.length = this.len = 0;
      return;
    }
    if (dt > 85 && dt < 1500) {
      this.len = (this.len || 0) + 1;
      if (this.len > 5 && this.M.cal > 0) {
        this.esc = 0.5;
        this.M.cal = 0;
        this.M.ms = 0;
        this.M.somT = 1024;
        this.M.haceSombra();
        this.tam();
        this.len = this.ms.length = 0;
        return;
      }
      if (this.len > 8 && this.M.cal === 0 && this.esc > 0.34) {
        this.esc = 0.34;
        this.tam();
        this.len = this.ms.length = 0;
        return;
      }
    } else this.len = 0;
    const m2 = this.ms;
    m2.push(dt);
    if (m2.length < 50) return;
    const o = [...m2].sort((a, b) => a - b)[25];
    m2.length = 0;
    if (o > 21.5 && this.esc > 0.5) {
      this.esc = Math.max(0.5, this.esc * (o > 32 ? 0.74 : 0.86));
      this.baj = (this.baj || 0) + 1;
      if (this.baj === 3) this.M.cal = 1;
      if (this.baj === 5) {
        this.M.cal = 0;
        this.M.somT = 1024;
        this.M.haceSombra();
      }
      this.tam();
      this.bien = 0;
    } else if (o < 14 && this.esc < 1 && (this.bien = (this.bien || 0) + 1) > 5) {
      this.esc = Math.min(1, this.esc * 1.1);
      this.bien = 0;
      this.tam();
    }
  }
  bucle(t) {
    requestAnimationFrame((t2) => this.bucle(t2));
    const dt = (t - this.ant) / 1e3;
    this.ant = t;
    if (this.quieto) return;
    this.mide(dt * 1e3);
    const p = performance.now();
    this.paso(dt);
    this.med.tic(dt * 1e3, performance.now() - p);
  }
  paso(dt) {
    this.S.camX = this.J.cam.x;
    this.J.fotograma(dt, (i) => this.mandos.lee(i));
    if (this.J.modo === "combate" && this.J.mundo) {
      this.ui.tic(this.J.mundo, dt, this.J);
      this.consejos(dt);
      this.sala.tic();
    }
  }
  // ---- fondo de los menús
  async fondoMenu(paso) {
    const J = this.J, ids = ["pelayo", "xana", "trasgu"];
    await J.monta({ escena: "gijon", vidas: 9, objetos: 0, luchadores: ids.map((id) => ({ id })) }, paso);
    this.enMenu();
  }
  enMenu() {
    const J = this.J, M = J.mundo;
    J.modo = "menu";
    J.intro = 0;
    M.empezado = false;
    [[4.9, -1], [3.35, -1], [6.35, -1]].forEach(([x, m2], i) => {
      const l = M.ls[i];
      if (l) {
        l.reinicia(x, 0, m2);
        l.pon("entrada");
        l.anima("reposo");
        l.fase = i * 23;
        l.px = x;
      }
    });
    let t = 0;
    J.camLibre = (dt) => {
      t += dt;
      const v = this.M.w < this.M.h, a = Math.sin(t * 0.13), b = Math.sin(t * 0.19);
      if (v) this.M.camara([4.7 + a * 0.5, 1.3 + b * 0.12, 9.6], [4.8, 1.25, 0], 40 * G2R, 0, 0, -0.3);
      else this.M.camara([3 + a * 0.7, 1.15 + b * 0.12, 8.2], [3.15 + a * 0.1, 1.62, 0], 27 * G2R, 0, 0, 0);
    };
    $4("#hud").hidden = true;
    $4("#tactil").hidden = true;
    this.mandos.activo = false;
  }
  volver() {
    if (this.J.modo === "menu") return;
    if (this.med.n > 600 && !this.J.mundo.fin) this.med.combate(null);
    else this.med.cero();
    $4("#hud").hidden = true;
    $4("#tactil").hidden = true;
    this.J.modo = "menu";
    this.M.fx.exp = this.M.fx.sat = 1;
    this.M.fx.vel = 0;
    this.J.pausa = false;
    const e = this.J.esc?.id;
    if (e !== "gijon" || this.J.mundo.ls.length !== 3 || this.J.mundo.ls[0].id !== "pelayo") {
      carga.hidden = false;
      carga.classList.remove("fin");
      barra(0, FR[Math.random() * FR.length | 0]);
      this.fondoMenu((k) => barra(k)).then(() => {
        carga.classList.add("fin");
        setTimeout(() => carga.hidden = true, 500);
      });
    } else this.enMenu();
  }
  // ---- combates
  async lucha(c) {
    this.conf = c;
    this.ui.nada();
    this.quieto = true;
    this.ui.versus(c);
    const t0 = performance.now(), espera = (ms) => new Promise((r) => setTimeout(r, ms));
    await espera(q.has("auto") ? 30 : 760);
    try {
      await this.J.monta(c, (k) => barra(k));
    } catch (e) {
      console.error(e);
      this.ui.versusFin();
      carga.hidden = false;
      carga.classList.remove("fin");
      barra(0, "No se pudo cargar el escenario. Comprueba la conexión y vuelve a probar.");
      setTimeout(() => {
        carga.classList.add("fin");
        setTimeout(() => carga.hidden = true, 500);
        this.quieto = false;
        this.J.modo = "menu";
        this.volver();
        this.ui.principal();
      }, 2600);
      return;
    }
    barra(1);
    if (!q.has("auto")) await espera(Math.max(0, 1900 - (performance.now() - t0)));
    this.mandos.remotos = c.luchadores.some((l) => l.peer) ? c.luchadores.map((l) => l.peer || (l.ia ? "" : null)) : null;
    const M = this.J.mundo;
    M.ls.forEach((l, i) => {
      const d = c.luchadores[i];
      l.quien = d.peer ? `J${i + 1}` : !d.ia && !d.quieto ? c.luchadores.filter((x) => !x.ia).length > 1 && c.modo !== "entrena" ? `Jugador ${i + 1}` : "Tú" : null;
      l.o.arribaSalta = !this.tac && i === 0;
    });
    this.mandos.dos = c.luchadores.filter((x) => !x.ia && !x.quieto).length > 1;
    this.mandos.activo = true;
    this.ui.marcador(M, this.tac);
    $4("#tactil").hidden = !this.tac;
    this.ant = performance.now();
    this.quieto = false;
    this.ms.length = 0;
    this.len = -6;
    this.J.empieza(c.modo !== "entrena" && !q.has("sinintro"));
    this.S.musica(c.escena);
    this.S.ambiente(c.escena);
    this.ui.versusFin();
    this.con = { t: 0, i: 0 };
    this.ui.ayuda("");
  }
  pausa(si) {
    if (si && this.J.modo !== "combate") return;
    this.J.pausa = si;
    this.S.agacha(si ? 0.35 : 1);
    $4("#tactil").hidden = si || !this.tac;
    if (si) this.ui.pausaM();
    else this.ui.nada();
  }
  consejos(dt) {
    const c = this.con;
    if (!c || this.J.mundo.fin || !this.J.mundo.empezado) return;
    c.t += dt;
    const T3 = this.tac, L_ = this.conf.modo === "entrena" ? [["Palanca y salto: muévete. Dos saltos seguidos llegan a lo más alto.", 7], ["<b>Golpe</b> cambia con la dirección. Mantenlo para cargarlo.", 8], ["<b>Especial</b> tiene cuatro versiones. Con arriba, vuelas.", 8], ["Escudo y dirección: ruedas. Escudo y golpe: agarras.", 8], ["", 1]] : [["Sube su porcentaje y sácalo del escenario.", 5], [T3 ? "Mantén <b>Golpe</b> para cargar un golpazo." : "Mantén <b>J</b> para cargar un golpazo.", 6], ["Si te tiran fuera: salto y <b>especial hacia arriba</b>.", 6], ["", 1]];
    let v = 0;
    try {
      v = +localStorage.folixa_pistas || 0;
    } catch (e) {
    }
    if (this.conf.modo !== "entrena" && v > 2) {
      this.con = null;
      return;
    }
    if (c.i < L_.length && c.t > (c.s || 0.6)) {
      this.ui.ayuda(L_[c.i][0]);
      c.s = c.t + L_[c.i][1];
      c.i++;
      if (c.i === L_.length) {
        this.con = null;
        try {
          localStorage.folixa_pistas = v + 1;
        } catch (e) {
        }
      }
    }
  }
  acaba(e) {
    if (this.ui.act || this.J.rep) return;
    this.med.combate(e);
    const sal = () => {
      if (this.J.rep && this.J.rep.r > 0.45) this.J.finRep();
    };
    addEventListener("pointerdown", sal);
    this.salRep = sal;
    this.J.repite(() => {
      removeEventListener("pointerdown", sal);
      this.acaba2(e);
    });
  }
  acaba2(e) {
    if (this.ui.act) return;
    const g2 = e.gana[0] || this.J.mundo.ls[0];
    $4("#tactil").hidden = true;
    $4("#hud").hidden = true;
    this.S.toca("telon");
    this.ui.telon(g2.d.css, () => {
      this.J.alPodio(g2);
      this.S.podio(g2);
      this.resumen(e, g2);
    });
  }
  resumen(e, g2) {
    const J = this.J, M = J.mundo, c = this.conf;
    const b = (t, f, k = "f") => `<button class="bot ${k}" data-va="${f}"><span>${t}</span></button>`;
    if (c.modo === "ruta") {
      const R = this.R, yo = e.gana.some((l) => l.i === 0);
      R.t += M.t / 60;
      if (yo) {
        R.k++;
        if (R.k >= RUTA.length) {
          let m2 = 1e9;
          try {
            m2 = +localStorage.folixa_rec || 1e9;
            if (R.t < m2) localStorage.folixa_rec = R.t;
          } catch (x) {
          }
          const f = (s) => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, "0")}`;
          this.ui.resultado({ M, g: g2, tit: "¡Asturias ye tuya!", sub: `${L[R.id].nombre} ha hecho la Ruta en ${f(R.t)}${R.t < m2 && m2 < 1e8 ? ", récord" : ""}. ${g2.d.gana}`, bots: b("Menú", "deja", "p") });
        } else this.ui.resultado({ M, g: g2, bots: b("Siguiente etapa", "mapa", "p") });
      } else this.ui.resultado({ M, g: g2, bots: b("Otra vez", "otra", "p") + b("Dejar la Ruta", "deja") });
    } else this.ui.resultado({ M, g: g2, bots: b("Revancha", "otra", "p") + (c.modo === "sala" ? b("Sala", "deja") : b("Cambiar", "reglas") + b("Menú", "deja")) });
  }
  get creditos() {
    return `<div class="txt"><p><b>Folixa</b> es un juego de Mario Rodríguez Boya. Personajes, escenarios, animación, efectos visuales y partituras están hechos con código, sin modelos de terceros.</p><p>La canción de la portada, «De Xixón al Urriellu», está hecha con Gemini (Lyria, de Google) a partir de una letra escrita para el juego.</p><p>En el resto de la música, los instrumentos son grabaciones libres: VSCO 2 y VCSL, de Versilian Studios (CC0), las muestras de Sonic Pi (CC0) y FluidR3 GM (CC BY 3.0 US), afinadas y mezcladas para el juego. Los golpes, el mar, la lluvia y el público salen de grabaciones CC0 de Freesound, Kenney, OpenGameArt, Wyzowl y Superpowers. Las voces son sintéticas, hechas con el modelo Kokoro (Apache 2.0), y ninguna imita a una persona real.</p><p>La costa, los edificios y las medidas de San Pedro salen de su proyecto Gijón 3D: © colaboradores de OpenStreetMap (ODbL), PNOA-LiDAR © Instituto Geográfico Nacional (CC BY 4.0) y Catastro (CC BY 4.0). Tipografías Kanit y Barlow Condensed (SIL Open Font License).</p><p>El Trasgu, la Xana, el Nuberu y el Cuélebre son de la mitología asturiana. Pelayo ganó en Covadonga hacia el 722, y la crónica cuenta que a su hijo Favila lo mató un oso en el 739. La Cruz de la Victoria es del año 908.</p><p>Fuera de Gijón, los sitios son versiones libres: en los Lagos hay cabañas, no hórreos, y la galería no copia ningún pozo real.</p><p>Para la parte visual se siguieron ideas de prompts populares en X: el «Gauntlet Loop» de @mattshumer_ (un crítico duro y comparar a ciegas), la luz que rebota y la caza de fallos «de ordenador» que recoge @0xMovez, los tres puntos de luz y la oclusión horneada de @LexnLin, las imperfecciones y sombras de contacto de @TokenGremlin y el «que cada fotograma parezca de estudio» de @Lionieio.</p></div>`;
  }
  auto() {
    const [a, b, e] = (q.get("auto") || "pelayo,trasgu,gijon").split(",");
    this.lucha({ escena: e, vidas: +(q.get("v") || 3), objetos: 1, luchadores: [{ id: a, ia: +(q.get("n") || 7) }, { id: b, ia: +(q.get("n") || 7) }, ...q.get("mas") ? q.get("mas").split(",").map((id) => ({ id, ia: 7 })) : []], modo: "libre" });
  }
};
var app = new App();
app.inicia().catch((e) => {
  console.error(e);
  barra(0, "Algo falló al arrancar: " + (e.message || e));
});
