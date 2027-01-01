/*
  Gorila vs 100 hombres.
  © 2026 Mario Rodríguez Boya. Todos los derechos reservados. No se permite copiar, modificar ni redistribuir este código sin autorización del autor.
*/
(() => {
  "use strict";
  const { sqrt, cos, sin, PI, max, min, pow, atan2, abs, random, round, floor, exp } = Math, TAU = PI * 2;

  // ---------------------------------------------------------------- portada: el título y los brochazos de los botones
  (()=>{
  let seed=5;
  function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
  const logo=document.getElementById('logo'),pen=logo.getContext('2d')
  function distressed(g,w,h,amount,grain){
    g.save()
    g.globalCompositeOperation="destination-out"
    for(let i=0;i<amount;i++){
      const x=w*rand(),y=h*rand(),n=Math.pow(rand(),3)*2.1*grain+.5
      g.globalAlpha=rand()*.95
      g.fillRect(x,y,n*1.1,n)
      if(i%70===0){
        g.globalAlpha=.72
        for(let j=0;j<20;j++)g.fillRect(x+rand()*n*10,y+rand()*n*8,rand()*n,rand()*n*2)
      }
    }
    for(let i=0;i<65;i++){
      let x=rand()*w,y=rand()*h,z=rand()*67
      g.globalAlpha=rand()*.85
      g.beginPath();g.moveTo(x,y);g.lineTo(x-z,y+z*.74);g.lineTo(x-z+rand()*4,y+z*.74);g.fill()
    }
    g.restore()
  }
  function title(){
    let g=pen
    g.clearRect(0,0,logo.width,logo.height)
    g.save()
    g.translate(78,57)
    g.transform(1,-.036,-.084,1,0,0)
    function word(s,x,y,w,h,paint,face='Anton'){
      g.save();g.font='380px '+face+', Impact, sans-serif'
      const m=g.measureText(s)
      g.translate(x,y)
      g.scale(w/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),h/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent))
      const gradient=g.createLinearGradient(0,0,0,385)
      paint.forEach((c,i)=>gradient.addColorStop(i/(paint.length-1),c))
      g.fillStyle=gradient; g.fillText(s,m.actualBoundingBoxLeft,m.actualBoundingBoxAscent)
      g.restore()
    }
    word('GORILA',0,0,1192,410,['#fffdf2','#f9f4e3','#e6dec6'])
    word('100 HOMBRES',220,444,972,209,['#ffae28','#ff7711','#ef4d0c'])
    g.save();g.translate(-11,459);g.rotate(-.16)
    word('VS',0,0,212,182,['#fffcea','#fff1d2'],'Marker')
    g.restore()
    g.fillStyle='#ff8a14'
    for(let i=0;i<18;i++){
      let y=630+rand()*15
      g.beginPath();g.moveTo(rand()*39,y+rand()*16);g.lineTo(120,y-27);g.lineTo(212+rand()*13,y-36);g.lineTo(132,y-29+rand()*7);g.fill()
    }
    g.restore()
    distressed(g,1300,725,19600,1.9)
  }
  const b=document.createElement('canvas');b.width=1000;b.height=230
  const p=b.getContext('2d')
  function brush(name,colors) {
    p.clearRect(0,0,1000,230)
    const d=p.createLinearGradient(20,0,70,230)
    colors.forEach((c,i)=>d.addColorStop([0,.42,.9,1][i],c))
    p.fillStyle=d;p.strokeStyle=d
    for(let j=0;j<2;j++){
      p.save();p.translate(14,18+j*6);p.transform(1,-.01,-.16,1,0,0)
      for(let i=0;i<780;i++){
        let y=rand()*185,x=20+rand()**3*80+(185-y)*.06,w=955-Math.pow(rand(),3)*90
        if(i%3===0){x+=30;w-=25}
        p.fillRect(x,y,w-x,rand()*7)
      }
      for(let i=0;i<240;i++){
        p.globalAlpha=.38+rand()*.6
        let y=rand()*211-8,x=25+rand()*85
        p.fillRect(x+rand()*620,y,rand()*200,rand()*4)
        if(i%2===0)p.fillRect(x+815,y+rand()*10-8,rand()*55,rand()*3)
      }
      p.restore()
    }
    distressed(p,1000,230,1900,1.3)
    document.documentElement.style.setProperty(name,'url('+b.toDataURL()+')')
  }
  brush('--swash',['#ffb62f','#ff9716','#ff7411','#e94b04'])
  brush('--swash2',['#fffdf2','#f7efd8','#e9dcb9','#cdb98a'])
  Promise.all(['Anton','Marker'].map(f=>document.fonts.load('84px '+f))).then(title,title)
  let stars=document.getElementById('sparks')
  for(let i=0;i<36;i++){
    let sp=document.createElement('i');sp.style.cssText='left:'+rand()*100+'%;bottom:'+rand()*68+'%;animation-delay:-'+rand()*9+'s;animation-duration:'+(3+rand()*6)+'s;--sz:'+(1+rand()*2.5)+'px;';stars.append(sp)
  }
})();

  // ---------------------------------------------------------------- cuerpos y dibujo: todo se pinta punto a punto en un lienzo, sin WebGL
  var clamp = (a, b, c) => max(b, min(c, a));
  var I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0];
  function mul(a, b) {
    let r = [];
    for (let i = 0; i < 12; i += 4) {
      for (let j = 0; j < 4; j++) r[i + j] = a[i] * b[j] + a[i + 1] * b[j + 4] + a[i + 2] * b[j + 8] + (j === 3 ? a[i + 3] : 0);
    }
    return r;
  }
  function frame(p, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    let c = cos(ry), s = sin(ry), a = cos(rx), b = sin(rx), u = cos(rz), v = sin(rz);
    return mul(p, [c * u + s * b * v, s * b * u - c * v, s * a, x, a * v, a * u, -b, y, c * b * v - s * u, c * b * u + s * v, c * a, z]);
  }
  function pt(m, x, y, z) {
    return [m[0] * x + m[1] * y + m[2] * z + m[3], m[4] * x + m[5] * y + m[6] * z + m[7], m[8] * x + m[9] * y + m[10] * z + m[11]];
  }
  var seed = 4183;
  function rand() {
    seed = 1664525 * seed + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  var tint = (a, t) => min(255, (a >> 16) * t) << 16 | min(255, (a >> 8 & 255) * t) << 8 | min(255, (a & 255) * t);
  // los puntos ya colocados en pantalla. Uno para todos: son cien cuerpos distintos y así caben en la memoria rápida
  var placed = new Float32Array(8192 * 6);
  var Body = class {
    constructor(detail = 1) {
      this.detail = detail;   // con menos de 1, los mismos cuerpos con menos caras
      this.buf = [];
      this.faces = [];
      this.bones = [];
      this.parts = [];
      this.coat = [];
      this.follicles = [];
    }
    part() {
      let id = this.bones.length;
      this.bones.push(I);
      this.parts.push(this.buf.length);
      this.follicles.push(this.coat.length);
      return id;
    }
    vertex(x, y, z, nx, ny, nz, col, factor = 1) {
      const len = 1 / (sqrt(nx * nx + ny * ny + nz * nz) || 1);
      this.buf.push(x, y, z, nx * len, ny * len, nz * len, (col >> 16) * factor, (col >> 8 & 255) * factor, (col & 255) * factor);
      return this.buf.length / 9 - 1;
    }
    // Rings from the foot of the profile upwards. Each has height, two radii, forward and lateral offsets and shade.
    shape(rows, color, n = 12, t = null, hair = 0) {
      if (this.detail < 1) n = max(5, round(n * this.detail));
      const off = this.buf.length / 9;
      for (let i = 0; i < rows.length; i++) {
        const [y, rx, rz, dz = 0, dx = 0, m = 1] = rows[i], lo = rows[max(0, i - 1)], hi = rows[min(rows.length - 1, i + 1)];
        const step = hi[0] - lo[0] || 1e-5;
        for (let j = 0; j < n; j++) {
          const a = 2 * PI * j / n, cosA = cos(a), sinA = sin(a);
          let x = dx + rx * cosA, z = dz + rz * sinA;
          let nx = cosA, nz = sinA * (rx / max(rz, 1e-4) || 1);
          let ny = -((hi[1] - lo[1]) * cosA * nx + (hi[2] - lo[2]) * sinA * nz + ((hi[3] || 0) - (lo[3] || 0)) * nz + ((hi[4] || 0) - (lo[4] || 0)) * nx) / step;
          if (!rx && !rz) {
            nx = nz = 0;
            ny = i === 0 ? -1 : 1;
          }
          let co = typeof color === "function" ? color(x, y, z) : color;
          const base = t ? pt(t, x, y, z) : [x, y, z];
          if (t) {
            const nn = pt(t, nx, ny, nz);
            nx = nn[0] - t[3];
            ny = nn[1] - t[7];
            nz = nn[2] - t[11];
          }
          const b = this.vertex(...base, nx, ny, nz, co, m * (hair ? 0.87 + rand() * 0.22 : 1));
          if (i) {
            const c = b - j + (j + 1) % n;
            this.faces.push(b - n, b, c, c, c - n, b - n);
          }
        }
      }
      if (hair) {
        let buf = this.buf;
        for (let i = 0; i < hair; i++) {
          let row = rand() * (rows.length - 1) | 0, j = rand() * n | 0;
          let a = off + row * n + j, b = off + row * n + (j + 1) % n, c = b + n;
          if (rand() < 0.5) b = a + n;
          let f = rand(), g = rand();
          if (f + g > 1) {
            f = 1 - f;
            g = 1 - g;
          }
          const mix2 = (k) => buf[a * 9 + k] * (1 - f - g) + buf[b * 9 + k] * f + buf[c * 9 + k] * g;
          let u = mix2(3), v = mix2(4), w = mix2(5), x = mix2(0), y = mix2(1);
          let l = (0.074 + rand() * 0.14) * (hair < 1400 ? 0.69 : 1), swirl = 0.1 * Math.sin(x * 16 + y * 7);
          let tip = 0.39 + rand() * 0.51;
          this.coat.push(a * 6, b * 6, c * 6, f, g, l * (u * (tip + 0.17) + swirl + rand() * 0.26 - 0.13), l * (v * tip - 0.86), l * (w * tip - 0.15 + rand() * 0.16), 0.49 + rand() ** 1.5 * 1.04, rand() ** 7);
        }
      }
    }
    oval(x, y, z, w, h, d, color, n = 10, l = 6, rx = 0, ry = 0, rz = 0, hair = 0) {
      let rows = [];
      if (this.detail < 1) l = max(4, round(l * this.detail));
      for (let i = 0; i <= l; i++) {
        let a = PI * i / l, k = i === l ? 0 : sin(a);
        rows.push([-cos(a) * h, k * w, k * d, 0, 0, 0.91 - 0.09 * cos(a)]);
      }
      this.shape(rows, color, n, frame(I, x, y, z, rx, ry, rz), hair);
    }
    finish() {
      this.parts.push(this.buf.length);
      this.follicles.push(this.coat.length);
      this.coat = new Float32Array(this.coat);
      this.buf = new Float32Array(this.buf);
      this.faces = new Uint16Array(this.faces);
      return this;
    }
  };
  var Raster = class {
    constructor(width, height, bytes) {
      this.w = width;
      this.h = height;
      this.z = new Float32Array(width * height);
      this.colors = bytes || new Uint8ClampedArray(width * height * 4);
      this.words = new Uint32Array(this.colors.buffer, this.colors.byteOffset, width * height);
    }
    clear() {
      this.z.fill(-130);
    }
    render(body, cx, cy, scale2, slope = 0.44, side = 0, fury = 0, flash = 0) {
      this.words.fill(0);
      this.clear();
      const c = { cx, cy: cy - scale2 * 10 * slope, cos: cos(side), sin: -sin(side), cp: sqrt(1 - slope * slope), sp: slope, f: scale2 * 10 };
      c.cy = cy;
      this.actor(body, c, { x: 0, v: 0, d: 10 }, 1, fury, flash, 1);
      return this.colors;
    }
    actor(body, camera, pos, size, fury = 0, flash = 0, hairStep = 1, stained = null) {
      const { cx, cy, f, cos: av, sin: sv, cp, sp } = camera;
      const px = pos.x, py = pos.v, pz = pos.d;
      let v = body.buf, out = placed, faces = body.faces, p = 0;
      const lx = -0.488, ly = 0.785, lz = -0.391;
      const animal = body.coat.length > 0, hidden = animal ? -0.3 : -0.62, fade2 = clamp((pz - 12) * 9e-3, 0, 0.24);
      const tone = this.tone, ta = tone ? tone.a : 0, tk = 1 - ta, toneR = ta ? tone.r * ta : 0, toneG = ta ? tone.g * ta : 0, toneB = ta ? tone.b * ta : 0;
      const sun = (pos.sun ?? 1) * (tone ? tone.sun : 1);
      for (let i = 0; i < body.bones.length; i++) {
        const tr = body.bones[i];
        for (let j = body.parts[i], end = body.parts[i + 1]; j < end; j += 9) {
          let x = v[j], y = v[j + 1], z = v[j + 2];
          let u = x * tr[0] + y * tr[1] + z * tr[2] + tr[3], b = x * tr[4] + y * tr[5] + z * tr[6] + tr[7], w = x * tr[8] + y * tr[9] + z * tr[10] + tr[11];
          let depth = w * av - u * sv, eyeDepth = pz - (depth * cp + b * sp) * size;
          let proj = f / max(0.26, eyeDepth);
          out[p++] = cx + (px + (u * av + w * sv) * size) * proj;
          out[p++] = cy + (py + (depth * sp - b * cp) * size) * proj;
          out[p++] = -eyeDepth;
          x = v[j + 3];
          y = v[j + 4];
          z = v[j + 5];
          let nx = x * tr[0] + y * tr[1] + z * tr[2], ny = x * tr[4] + y * tr[5] + z * tr[6], nz = x * tr[8] + y * tr[9] + z * tr[10];
          let eye = sp * ny + cp * (nz * av - nx * sv);
          if (eye < hidden) {   // de espaldas: casi no se ve, basta con un tono apagado
            out[p++] = v[j + 6] * 0.5 * tk + toneR;
            out[p++] = v[j + 7] * 0.5 * tk + toneG;
            out[p++] = v[j + 8] * 0.5 * tk + toneB;
            continue;
          }
          let diffuse = max(0, nx * lx + ny * ly + nz * lz);
          let rim = 1 - min(1, Math.abs(eye));
          rim *= rim;
          rim *= rim;
          let spec = max(0, ny * 0.887 + nx * -0.38 + nz * 0.243);
          spec *= spec;
          spec *= spec;
          spec *= spec;
          spec *= spec;
          let glint = (rim * (diffuse * 0.69 + 0.045) + spec * (animal ? 0.155 : 0.105)) * sun;
          let ambient = (animal ? 0.48 : 0.615) + 0.156 * ny + 0.028 * nz;
          let shade2 = (ambient + diffuse * 1.02 * sun) * (1 - fade2) * (animal ? 1 : 1 - 0.26 * max(0, 1 - b * 3));
          let fire = rim * fury;
          out[p++] = min(255, (v[j + 6] * (shade2 + fury * 0.16) + glint * 246 + fade2 * 179 + 4) * tk + toneR + fire * 220 + flash * 130);
          out[p++] = min(255, (v[j + 7] * shade2 + glint * 232 + fade2 * 177 + 4) * tk + toneG + fire * 64 + flash * 94);
          out[p++] = min(255, (v[j + 8] * (shade2 + 0.044 - 0.119 * diffuse) + glint * 198 + fade2 * 144 + 5) * tk + toneB + flash * 69);
        }
      }
      if (stained) stained(body);
      let buf = this.words, dep = this.z, W = this.w, H = this.h;
      for (let fi = 0; fi < faces.length; fi += 3) {
        const a = faces[fi] * 6, b = faces[fi + 1] * 6, c = faces[fi + 2] * 6;
        const x = out[a], y = out[a + 1], bx = out[b], by = out[b + 1], xx = out[c], yy = out[c + 1];
        const U = bx - x, V = by - y, S = xx - x, T = yy - y, det = U * T - V * S;
        if (det >= -8e-3 || out[a + 2] > -0.25) continue;
        const x0 = max(0, Math.ceil(min(x, bx, xx))), x1 = min(W - 1, Math.floor(max(x, bx, xx))), y0 = max(0, Math.ceil(min(y, by, yy))), y1 = min(H - 1, Math.floor(max(y, by, yy)));
        if (x0 > x1 || y0 > y1) continue;
        const inv = 1 / det, ax = T * inv, ay = -S * inv, qx = -V * inv, qy = U * inv, dx = x0 - x;
        const az = out[a + 2], zd = out[b + 2] - az, ze = out[c + 2] - az;
        for (let iy = y0; iy <= y1; iy++) {
          let pp = ax * dx + ay * (iy - y), qq = qx * dx + qy * (iy - y);
          let i = iy * W + x0;
          for (let ix = x0; ix <= x1; ix++, i++, pp += ax, qq += qx) {
            if (pp < -1e-5 || qq < -1e-5 || pp + qq > 1.00001) continue;
            let z = az + pp * zd + qq * ze;
            if (z > dep[i]) {
              dep[i] = z;
              let k = 1 - pp - qq;
              let r = k * out[a + 3] + pp * out[b + 3] + qq * out[c + 3];
              let g = k * out[a + 4] + pp * out[b + 4] + qq * out[c + 4];
              let blue = k * out[a + 5] + pp * out[b + 5] + qq * out[c + 5];
              buf[i] = 4278190080 | blue << 16 | g << 8 | r;
            }
          }
        }
      }
      if (!animal) return;
      const hair = body.coat;
      for (let bone = 0; bone < body.bones.length; bone++) {
        const tr = body.bones[bone];
        for (let i = body.follicles[bone], end = body.follicles[bone + 1]; i < end; i += hairStep * 10) {
          const a = hair[i], b = hair[i + 1], c = hair[i + 2], q = hair[i + 3], r = hair[i + 4], l = 1 - q - r;
          let x = out[a] * l + out[b] * q + out[c] * r + 0.5, y = out[a + 1] * l + out[b + 1] * q + out[c + 1] * r + 0.5;
          let z = out[a + 2] * l + out[b + 2] * q + out[c + 2] * r + 0.028;
          if (x < 0 || y < 0 || x >= W || y >= H || z < dep[(y | 0) * W + (x | 0)] - 0.16) continue;
          let xx = hair[i + 5], yy = hair[i + 6], zz = hair[i + 7];
          let u = xx * tr[0] + yy * tr[1] + zz * tr[2], v2 = xx * tr[4] + yy * tr[5] + zz * tr[6], w = xx * tr[8] + yy * tr[9] + zz * tr[10];
          let forward = w * av - u * sv, proj = -f * size / z, dx = (u * av + w * sv) * proj, dy = (forward * sp - v2 * cp) * proj, dz = (forward * cp + v2 * sp) * size;
          const n = max(Math.abs(dx), Math.abs(dy), 1) | 0;
          dx /= n;
          dy /= n;
          dz /= n;
          let k = hair[i + 8], s = hair[i + 9] * 20;
          let R = min(255, (out[a + 3] * l + out[b + 3] * q + out[c + 3] * r) * k + s);
          let G = min(255, (out[a + 4] * l + out[b + 4] * q + out[c + 4] * r) * k + s);
          let B = min(255, (out[a + 5] * l + out[b + 5] * q + out[c + 5] * r) * k + s * 0.96);
          let color = 4278190080 | B << 16 | G << 8 | R;
          for (let j = 0; j <= n; j++, x += dx, y += dy, z += dz) {
            const index = (y | 0) * W + (x | 0);
            if (x >= 0 && x < W && y >= 0 && y < H && z > dep[index]) {
              dep[index] = z;
              buf[index] = color;
            }
          }
        }
      }
    }
  };

  // ---------------------------------------------------------------- combate
  // Aquí no se dibuja nada: solo posiciones, golpes y vida. Cada cosa que pasa se cuenta con emit(), y la oyen la cámara, el sonido y el marcador.
  var SLAM = 7;
  var DASH = 3.1;
  var FURY = 4.8;
  var ARENA = 14.4;
  // Una fila por dificultad: fácil, normal y brutal. Los números salen de simular miles de partidas con jugadores de distinto nivel.
  //   crowd   cuántos van a por ti a la vez, y grow, cada cuántos tumbados se suma uno más
  //   hit     vida que quita un puñetazo; rest, segundos a salvo después de recibir un golpe
  //   turn    segundos entre un ataque y el siguiente; wind, lo que tardan en soltar el puño (1 = lo normal); pace, lo que corren
  //   tough   de cada uno, cuántos aguantan más de un golpe
  //   stones  piedras por segundo; stoneHit, lo que quita una; lead, cuánto se adelantan a tu carrera
  //   grips   cuántos se te pueden agarrar a la vez; bite, la vida por segundo que quita cada uno
  //   rush    ganas de embestir de los forzudos; rushHit, lo que quita su topetazo; heal, lo que cura un plátano
  var LEVELS = [
    { crowd: 6, grow: 40, hit: 5, rest: 0.5, turn: 0.1, wind: 0.95, pace: 0.98, tough: 0.5, stones: 0.35, stoneHit: 6, lead: 0.5, grips: 2, bite: 1.2, rush: 0.6, rushHit: 9, heal: 20 },
    { crowd: 8, grow: 40, hit: 7, rest: 0.33, turn: 0.05, wind: 0.75, pace: 1.05, tough: 0.85, stones: 0.65, stoneHit: 9, lead: 0.9, grips: 4, bite: 1.6, rush: 1, rushHit: 15, heal: 15 },
    { crowd: 9, grow: 40, hit: 9, rest: 0.28, turn: 0.045, wind: 0.68, pace: 1.13, tough: 0.8, stones: 0.85, stoneHit: 11, lead: 1, grips: 6, bite: 2, rush: 1.5, rushHit: 17, heal: 12 }
  ];
  // Las primeras partidas van de menos a más: la primera se parece a esta fila y cada una se acerca un poco más a la dificultad elegida.
  // Los peligros también llegan de uno en uno: al principio nadie embiste ni se agarra. En Brutal no hay rodaje, que para eso se elige
  var GENTLE = { crowd: 4, grow: 60, hit: 3, rest: 0.9, turn: 0.38, wind: 1.55, pace: 0.86, tough: 0.1, stones: 0.14, stoneHit: 4, lead: 0, grips: 0, bite: 0.6, rush: 0, rushHit: 5, heal: 30 };
  function softened(t, ease) {
    if (!ease) return t;
    const soft = {};
    for (const key in t) soft[key] = t[key] + (GENTLE[key] - t[key]) * ease;
    soft.grips = ease > 0.5 ? 0 : round(soft.grips);
    if (ease > 0.6) soft.rush = 0;
    return soft;
  }
  // El modo sin fin arranca entre fácil y normal, y cada oleada aprieta un poco más, también por encima de brutal.
  //   step, lo que sube por oleada; hit, lo que crece cada golpe; hp, cada cuántas oleadas aguantan un golpe más
  var CLIMB = { step: 0.27, hit: 0.07, hp: 4 };
  function tuning(level, wave) {
    if (!wave) return LEVELS[level];
    const k = min(6, 0.2 + CLIMB.step * (wave - 1)), i = min(1, floor(k)), a = LEVELS[i], b = LEVELS[i + 1], t = {};
    for (const key in a) t[key] = a[key] + (b[key] - a[key]) * (k - i);
    return Object.assign(t, { grow: 1e9, hit: t.hit * (1 + CLIMB.hit * (wave - 1)), crowd: min(28, t.crowd), rest: max(0.26, t.rest), turn: max(0.05, t.turn), wind: max(0.62, t.wind), tough: min(0.8, t.tough), grips: min(7, round(t.grips)), heal: max(9, t.heal) });
  }
  var turn = (a, b, k) => a + atan2(sin(b - a), cos(b - a)) * min(1, k);
  var range = (a, b) => a + (b - a) * random();
  var stepDown = (a, d) => max(0, a - d);
  var dist = (a, b) => sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2);
  var stamina = (r, tough) => r < tough * 0.35 ? 3 : r < tough ? 2 : 1;
  function limit(actor, radius) {
    const r = sqrt(actor.x * actor.x + actor.z * actor.z);
    if (r > radius) {
      actor.x *= radius / r;
      actor.z *= radius / r;
    }
  }
  // dónde se cuelgan: los primeros, de las patas y los costados; los demás, a la espalda. Ángulo desde el frente, distancia y altura
  var HOLDS = [[2.35, 1.5, 0], [-2.35, 1.5, 0], [1.45, 1.62, 0], [-1.45, 1.62, 0], [2.86, 1.06, 1.02], [-2.86, 1.06, 1.06], [3.14, 1.5, 0.05]];
  // Mejoras del modo sin fin: al acabar cada oleada eliges una de tres.
  //   max, cuántas veces se puede coger; with, con cuáles se multiplica; big, las que solo salen cada cinco oleadas
  var PERKS = {
    fists: { max: 2, with: ["reach", "bowl", "giant"] },
    reach: { max: 2, with: ["fists", "giant"] },
    quake: { max: 2, with: ["haste", "seismic"] },
    haste: { max: 2, with: ["quake"] },
    dash: { max: 2, with: ["seismic"] },
    bowl: { max: 2, with: ["fists"] },
    hide: { max: 3, with: ["leech"] },
    hunger: { max: 2, with: ["rage"] },
    rage: { max: 2, with: ["fury", "roar", "beast", "hunger"] },
    fury: { max: 2, with: ["rage", "roar"] },
    roar: { max: 1, with: ["rage", "fury"] },
    leech: { max: 2, with: ["hide"] },
    swift: { max: 2, with: [] },
    bat: { max: 1, with: ["rage"] },
    rest: { max: 99, with: [] },
    double: { max: 99, with: [] },
    giant: { max: 1, big: true, with: ["fists", "reach"] },
    seismic: { max: 1, big: true, with: ["dash", "quake"] },
    beast: { max: 1, big: true, with: ["rage", "fury"] },
    feast: { max: 99, big: true, with: ["hunger"] }
  };
  // a más combo, más deprisa se llena la furia
  var STREAKS = [10, 25, 50, 100];
  var streak = (combo) => STREAKS.filter((n) => combo >= n).length;
  // cuántos hombres distintos hay: los del montón y los forzudos
  var REGULARS = 87;
  var STRONGMEN = 13;
  function shuffled(n) {
    const list = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = floor(random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }
  var Battle = class {
    constructor(level = 1, notify = () => {
    }, mode = "cien", ease = 0) {
      this.level = level;
      this.ease = level === 2 && mode === "cien" ? 0 : ease;   // rodaje: 1 en la primera partida, 0 cuando ya se sabe jugar
      this.mode = mode;
      this.notify = notify;
      this.hero = {
        x: 0,
        z: 0,
        y: 0,
        angle: PI,
        aim: PI,
        step: 0,
        move: 0,
        action: "",
        progress: 0,
        side: 1,
        hurt: 0,
        hp: 100,
        immune: 0,
        slam: 0,
        dash: 0,
        serial: 0,
        swings: 0,
        px: 0,
        pz: 0,
        vx: 0,
        vz: 0
      };
      this.men = [];
      this.stones = [];
      this.fruit = [];
      this.serial = 0;
      this.plain = shuffled(REGULARS);   // en qué orden van saliendo: hasta que no han salido todos, no se repite ninguno
      this.strong = shuffled(STRONGMEN);
      this.strongSerial = 0;
      this.age = 0;
      this.time = 0;
      this.ko = 0;
      this.combo = 0;
      this.comboTime = 0;
      this.bestCombo = 0;
      this.energy = 0;
      this.fury = 0;
      this.win = false;
      this.over = false;
      this.endTime = 0;
      this.hitStop = 0;
      this.request = { punch: 0, slam: 0, dash: 0 };
      this.nextRush = 0;
      this.attackLock = 0;
      this.stoneClock = 3.2;
      this.surge = 0;
      this.grips = 0;
      this.bitten = 0;
      this.beat = 0;
      this.wave = 0;
      this.waveSize = 0;
      this.toSpawn = 0;
      this.spawnClock = 0;
      this.pause = 0;
      this.nextFruit = 18;
      this.furyFull = FURY;
      this.instinct = 1;   // la remontada: una por partida, y en el modo sin fin, otra cada cuatro oleadas
      this.splits = [];    // a qué segundo cayó cada quinto hombre: con la mejor partida se hace el fantasma
      this.slow = 0;
      this.perks = {};
      this.picks = 0;
      this.choosing = null;
      this.girth = 1;
      this.crews = shuffled(CREWS.length);
      if (ease) this.crews.sort((a, b) => (b === 1) - (a === 1));   // para empezar, los del flotador, que son los más fáciles
      this.crew = null;
      if (mode === "sinfin") {
        this.pause = 0.01;
        this.tune = softened(tuning(1, 1), this.ease);
        return;
      }
      const t = this.tune = softened(tuning(level), this.ease);
      for (let [count, r] of [[8, 7.65], [15, 12], [29, 16.75], [48, 19.4]]) {
        for (let i = 0; i < count; i++) {
          const j = this.serial, elite = j > 20 && j % 6 === 0;
          const e = this.man((i + range(-0.68, 0.68)) * TAU / count + r * 0.65, r + range(-2.01, 2.14), elite);
          e.hp = e.maxHp = elite ? 5 : stamina(j * 0.618 % 1, t.tough);
          this.men.push(e);
        }
      }
    }
    owned(key) {
      return this.perks[key] || 0;
    }
    man(angle, radius, elite, dressed) {
      const id = this.serial++;
      const look = dressed !== void 0 ? dressed : elite ? REGULARS + this.strong[this.strongSerial++ % STRONGMEN] : this.plain[(id - this.strongSerial) % REGULARS];
      const more = this.wave ? floor((this.wave - 1) / CLIMB.hp) : 0, hp = elite ? 5 + 2 * more : stamina(random(), this.tune.tough) + more;
      return {
        id,
        x: sin(angle) * radius,
        z: cos(angle) * radius,
        y: 0,
        angle: angle + PI,
        phase: range(0, TAU),
        look,
        helmet: !!looks[look].helmet,   // aguanta un golpe flojo
        float: looks[look].float ? 1 : 0,   // rebota
        gift: looks[look].gift || 0,   // lleva comida
        elite,
        hp,
        maxHp: hp,
        scale: elite ? 1.245 : range(1.053, 1.18),
        speed: range(3.2, 4.7) * (elite ? 1.08 : 1),
        base: angle,
        home: radius,
        active: false,
        vx: 0,
        vz: 0,
        vy: 0,
        move: 0,
        step: range(0, 8),
        wind: 0,
        punch: 0,
        wait: range(0.1, 0.7),
        stun: 0,
        flash: 0,
        fall: 0,
        dead: false,
        landed: false,
        last: -1,
        spin: 0,
        flight: 0,
        flip: 1,
        carried: false,
        bounce: 0,
        restAngle: angle,
        latched: 0,
        circle: random() < 0.5 ? 1 : -1,
        cast: 0,
        aim: 0,
        run: 0,
        dir: 0,
        prone: 0,
        rushWait: range(1.5, 5)
      };
    }
    press(key) {
      this.request[key] = 0.42;
    }
    count(test) {
      let n = 0;
      for (const e of this.men) if (test(e)) n++;
      return n;
    }
    emit(name, x, z, data = {}) {
      this.notify(name, { x, z, ...data });
    }
    target(input2, r = 6) {
      let h = this.hero, best = null, score = 1e6;
      for (const e of this.men) {
        if (e.dead || e.carried || e.y > 1.3) continue;
        const d = dist(e, h) || 0.01;
        if (d > r) continue;
        const alignment = ((e.x - h.x) * input2.x + (e.z - h.z) * input2.z) / d;
        const value = d - 0.97 * alignment - (e.latched ? 1.41 : 0) - (e.wind > 0 ? 0.92 : 0) + (e.stun > 0 ? 0.11 : 0);
        if (value < score) {
          score = value;
          best = e;
        }
      }
      return best;
    }
    act(key, input2, moving) {
      let h = this.hero, target = this.target(input2, key === "dash" ? 35 : 6.4);
      h.grab = false;
      h.fresh = this.request[key] > 0;   // recién pulsado, no mantenido
      this.passenger = null;
      h.action = key;
      h.progress = 0;
      h.serial++;
      this.request[key] = 0;
      h.aim = key === "dash" && moving ? atan2(input2.x, input2.z) : target ? atan2(target.x - h.x, target.z - h.z) : moving ? atan2(input2.x, input2.z) : h.angle;
      if (key === "punch") {
        h.side *= -1;
        h.swings++;
        h.heavy = h.swings % 3 === 0;
        if (h.heavy && target && !target.latched && !target.run && !(target.elite && target.hp > 2) && dist(target, h) < 4.4) {
          h.grab = true;
          this.passenger = target;
        }
        h.duration = (h.grab ? 0.84 : h.heavy ? 0.64 : 0.47) * (this.fury ? 0.78 : 1);
        h.lunge = target ? clamp(dist(target, h) - 2.15, 0, 1.3) : 0;
        this.emit("swing", h.x, h.z, { heavy: h.heavy });
      } else if (key === "slam") {
        h.duration = 0.87;
        h.slam = h.slamFull = SLAM * 0.72 ** this.owned("haste");
        h.immune = max(h.immune, 0.7);
        this.emit("leap", h.x, h.z);
      } else {
        h.duration = 0.385;
        h.dash = h.dashFull = DASH * 0.65 ** this.owned("dash");
        h.immune = max(h.immune, 0.42);
        this.emit("rush", h.x, h.z, { angle: h.aim });
      }
    }
    toss(e, dx, dz, power, up) {
      e.vx = power * dx;
      e.vz = power * dz;
      e.vy = up;
      e.carried = false;
      e.latched = 0;
      e.wind = 0;
      e.punch = 0;
      e.cast = e.aim = e.run = e.prone = 0;
      e.stun = e.dead ? 1.8 : 1.04;
      e.flight = 0;
      e.bounce = 0;
      e.wait = 0.39;
      e.flip = random() > 0.74 ? 1 : -1;
      e.spin = range(1.1, 4.98) * (random() < 0.52 ? -1 : 1);
      e.restAngle = e.angle + e.spin * 0.54;
    }
    fell(e) {
      e.hp = 0;
      e.dead = true;
      e.helmet = false;
      this.ko++;
      if (this.ko % 5 === 0) this.splits.push(round(this.time * 10) / 10);
      if (e.float) e.projectile = 6;
      if (e.gift) {
        e.gift = 0;
        this.fruit.push({ x: e.x, z: e.z, age: 0, turn: range(0, TAU) });
        this.emit("gift", e.x, e.z);
      }
      if (this.fury && this.owned("beast")) this.fury = min(this.furyFull, this.fury + 0.35);
      if (this.owned("leech")) this.hero.hp = min(100, this.hero.hp + 0.3 * this.owned("leech"));
    }
    charge(n) {
      if (!this.fury) this.energy += n * (1 + 0.35 * this.owned("rage")) * (1 + 0.1 * streak(this.combo));
    }
    enrage(time) {
      const h = this.hero;
      this.energy = 0;
      this.fury = this.furyFull = time;
      this.emit("fury", h.x, h.z, { roar: this.owned("roar") });
      if (this.owned("roar")) this.strike("roar");
    }
    // con un pie en la tumba sale la furia: da una oportunidad de darle la vuelta
    rescue() {
      const h = this.hero;
      if (h.hp <= 0 || h.hp > 20 || !this.instinct) return;
      this.instinct = 0;
      h.immune = 1.1;
      this.emit("instinct", h.x, h.z);
      this.enrage(3.4);
    }
    // el casco se lleva el primer golpe; si es flojo, el hombre ni se entera
    dent(e, dx, dz, hard) {
      if (!e.helmet) return false;
      e.helmet = false;
      this.emit("helmet", e.x, e.z, { dx, dz, who: e });
      if (hard) return false;
      e.wind = e.punch = e.flight = e.vx = e.vz = e.vy = 0;
      e.stun = 0.34;
      return true;
    }
    score(n, time = 2) {
      const before = streak(this.combo);
      this.combo += n;
      if (streak(this.combo) > before) this.emit("streak", this.hero.x, this.hero.z, { rank: streak(this.combo), combo: this.combo });
      this.comboTime = max(this.comboTime, time);
      this.bestCombo = max(this.bestCombo, this.combo);
    }
    release() {
      const h = this.hero, e = this.passenger;
      if (!e || !e.carried) return;
      this.passenger = null;
      e.carried = false;
      e.last = h.serial;
      const a = h.aim - h.side * 1.065, sx = sin(a), sz = cos(a);
      e.x = h.x + sx * 2.35;
      e.z = h.z + sz * 2.35;
      e.y = 2.16;
      this.fell(e);
      this.toss(e, sx, sz, 16.9, 5.25);
      e.spin *= 1.83;
      e.projectile = max(e.projectile || 0, 1 + 2 * this.owned("bowl"));
      this.score(1, 2.25);
      this.hitStop = 0.043;
      this.emit("throw", e.x, e.z, { dx: sx, dz: sz, who: e });
    }
    strike(kind) {
      // tremor es el terremoto pequeño de la embestida sísmica, y roar, el rugido que tumba
      const h = this.hero, tremor = kind === "tremor", roar = kind === "roar", slam = kind === "slam" || tremor || roar, dash = kind === "dash", big = this.owned("giant");
      const wide = 1 + 0.22 * this.owned("quake") + 0.1 * big, long = 1 + 0.16 * this.owned("reach") + 0.12 * big, extra = this.owned("fists") + big;
      const rangeHit = roar ? 5 : tremor ? 3.3 * wide : slam ? 4.8 * wide : (dash ? 2.36 : h.heavy ? 3.5 : 3.05) * long;
      if (kind === "punch" && h.fresh) this.bat();
      if (kind === "slam") this.stones = this.stones.filter((s) => {   // el terremoto parte las piedras que van a caer dentro
        if (s.mine || s.T - s.t > 0.7 || dist({ x: s.tx, z: s.tz }, h) > rangeHit) return true;
        this.emit("shatter", s.x, s.z, { y: s.y });
        return false;
      });
      let victims = [];
      const sx = sin(h.aim), sz = cos(h.aim);
      for (let e of this.men) {
        if (e.dead || e.carried || e.last === h.serial && !roar || e.y > 1.58) continue;
        let dx = e.x - h.x, dz = e.z - h.z, d = sqrt(dx * dx + dz * dz) || 1e-3;
        if (d > rangeHit) continue;
        let dot = (dx * sx + dz * sz) / d;
        if (!e.latched && !slam && !dash && dot < (h.heavy ? -0.1 : 0.29)) continue;
        victims.push({ e, dx: dx / d, dz: dz / d, d, hit: roar ? 1 : slam ? (!tremor && d < 2.7 * wide ? 2 : 1) + big : 1 + extra });
      }
      if (!slam && !dash) {
        victims.sort((a, b) => a.d - b.d);
        victims.length = min(victims.length, (h.heavy ? 3 : 2) + this.owned("reach"));
      }
      let count = victims.length;
      if (slam && !roar) this.emit("quake", h.x, h.z, { power: count, angle: h.angle, small: tremor });
      if (!dash && !slam) this.emit("arc", h.x, h.z, { angle: h.aim, side: h.side, heavy: h.heavy });
      if (!count) return;
      this.score(count);
      const held = this.count((e) => e.latched);
      for (let { e, dx, dz, hit } of victims) {
        e.last = h.serial;
        if (this.dent(e, dx, dz, slam || dash || h.heavy)) continue;
        e.hp -= hit + (this.fury > 0 ? 1 : 0) + (e.elite && h.heavy && !dash ? 1 : 0);
        e.flash = 0.062;
        e.active = true;
        this.charge(2.43);
        if (e.elite && e.hp > 0 && !slam && !dash && !h.heavy) {
          // los forzudos encajan un golpe suelto sin inmutarse
          this.emit("impact", e.x, e.z, { dx, dz, ko: false, who: e });
          continue;
        }
        e.wind = 0;
        e.punch = 0;
        const dead = e.hp <= 0;
        if (dead) this.fell(e);
        let power = dead ? range(7.7, 12.7) * (slam ? 1.34 : 1) : slam ? 9 : 6.5;
        this.toss(e, dx + (dash ? 0.52 * sx : 0), dz + (dash ? 0.52 * sz : 0), power, dead ? slam ? range(6.2, 9.3) : range(3.76, 6.83) : slam ? 3.3 : 1.75);
        if (!dead) e.stun = slam ? 1.15 : 0.48;
        this.emit("impact", e.x, e.z, { dx, dz, ko: dead, who: e });
      }
      if (held > 1 && !this.count((e) => e.latched)) this.emit("free", h.x, h.z, { count: held });
      if (!dash && !tremor) this.hitStop = slam ? 0.058 : h.heavy ? 0.04 : 0.024;
      this.emit("hit", h.x, h.z, { count, big: slam || h.heavy });
    }
    // devolver una piedra de un puñetazo: hay que soltarlo justo antes de que caiga, no vale tenerlo pulsado
    bat() {
      const h = this.hero, time = this.owned("bat") ? 0.5 : 0.3;
      for (const s of this.stones) {
        if (s.mine || s.T - s.t > time || dist({ x: s.tx, z: s.tz }, h) > 2.7) continue;
        const to = s.by && !s.by.dead && !s.by.latched ? s.by : this.target({ x: sin(h.aim), z: cos(h.aim) }, 15) || { x: h.x + sin(h.aim) * 8, z: h.z + cos(h.aim) * 8 };
        Object.assign(s, { mine: true, x0: s.x, z0: s.z, y0: s.y, tx: to.x, tz: to.z, t: 0, T: 0.45, top: 0.35 });
        this.hitStop = 0.07;
        this.charge(15);
        this.score(1);
        this.emit("bat", s.x, s.z, { y: s.y });
      }
    }
    hurt(amount, angle, by) {
      let h = this.hero;
      if (h.immune > 0 || this.over) return false;
      amount = Math.ceil(amount * (this.fury ? 0.5 : 1) * 0.82 ** (this.owned("hide") + this.owned("giant")));
      h.hp = max(0, h.hp - amount);
      h.immune = this.tune.rest;
      h.hurt = 0.32;
      this.charge(3);
      this.emit("hurt", h.x, h.z, { angle, damage: amount, by });
      this.rescue();
      return true;
    }
    control(dt, input2) {
      let h = this.hero;
      let mag = sqrt(input2.x * input2.x + input2.z * input2.z), moving = mag > 0.08;
      // cada hombre colgado pesa
      let speed = (this.fury ? 8.7 : 7.4) * (1 + 0.12 * this.owned("swift")) * min(1, mag) * max(0.45, 1 - 0.11 * this.grips);
      const x0 = h.x, z0 = h.z;
      h.hurt = stepDown(h.hurt, dt);
      h.immune = stepDown(h.immune, dt);
      h.slam = stepDown(h.slam, dt);
      h.dash = stepDown(h.dash, dt);
      if (!h.action || h.action === "punch" && h.progress > (h.grab ? 0.74 : 0.53)) {
        if (this.request.slam && !h.slam) this.act("slam", input2, moving);
        else if (this.request.dash && !h.dash) this.act("dash", input2, moving);
        else if (!h.action && (this.request.punch || input2.punch)) this.act("punch", input2, moving);
      }
      for (let k in this.request) this.request[k] = stepDown(this.request[k], dt);
      h.y = 0;
      if (!h.action) {
        const lock = !moving ? this.target(input2, 3.6) : null;
        if (moving) h.aim = atan2(input2.x, input2.z);
        else if (lock) h.aim = atan2(lock.x - h.x, lock.z - h.z);
        else h.aim = h.angle;
      } else {
        const k = h.progress, u = h.progress = min(1, k + dt / h.duration);
        const sx = sin(h.aim), sz = cos(h.aim);
        if (h.action === "dash") {
          let d = 8.14 * (cos(PI * k) - cos(PI * u)) * 0.5;
          h.x += sx * d;
          h.z += sz * d;
          limit(h, ARENA);
          speed = 0;
          this.strike("dash");
        } else if (h.action === "punch") {
          const l = h.lunge * (clamp(u * 2.35, 0, 1) - clamp(k * 2.35, 0, 1));
          h.x += sx * l;
          h.z += sz * l;
          speed *= this.fury ? 0.66 : 0.46;
          if (h.grab && this.passenger) {
            const e = this.passenger;
            if (k < 0.212 && u >= 0.212 && !e.dead && !e.latched && dist(h, e) < 4.77) {
              e.caughtX = e.x;
              e.caughtZ = e.z;
              e.carried = true;
              e.wind = 0;
              e.punch = 0;
              e.cast = e.aim = e.run = 0;
              this.emit("grab", h.x, h.z, { side: h.side });
            }
            if (e.carried) {
              e.x = h.x;
              e.z = h.z;
              e.y = 1.41;
            }
            if (k < 0.611 && u >= 0.611) this.release();
          }
          let contact = h.grab ? 0.6 : 0.448;
          if (k < contact && u >= contact) this.strike("punch");
        } else {
          h.y = 1.53 * max(0, sin(min(1, u / 0.62) * PI));
          speed *= u < 0.6 ? 0.46 : 0.1;
          if (k < 0.62 && u >= 0.62) this.strike("slam");
        }
        if (u >= 1) {
          if (h.action === "dash" && this.owned("seismic")) this.strike("tremor");
          h.action = "";
          h.progress = 0;
        }
      }
      h.angle = turn(h.angle, h.aim, dt * (h.action ? 24 : 15));
      h.move += (min(1, speed * 0.3) - h.move) * min(1, dt * 11);
      if (moving) {
        h.x += input2.x / mag * speed * dt;
        h.z += input2.z / mag * speed * dt;
        h.step += dt * speed * 1.89;
      }
      // el empujón de un forzudo
      h.x += h.px * dt;
      h.z += h.pz * dt;
      h.px *= max(0, 1 - dt * 5.5);
      h.pz *= max(0, 1 - dt * 5.5);
      limit(h, ARENA);
      const k = min(1, dt * 7);
      h.vx += ((h.x - x0) / dt - h.vx) * k;
      h.vz += ((h.z - z0) / dt - h.vz) * k;
      if (this.energy >= 100) {
        h.hp = min(100, h.hp + 4);
        this.enrage(FURY + 2 * this.owned("fury"));
      }
      this.girth += ((this.owned("giant") ? 1.16 : 1) - this.girth) * min(1, dt * 3);
    }
    dispatch() {
      const h = this.hero, t = this.tune;
      let active = 0, available = [];
      for (let e of this.men) if (!e.dead) {
        let d = dist(h, e);
        if (d < 3.86) e.active = true;
        if (e.active) active++;
        else {
          e.priority = d + random() * 4;
          available.push(e);
        }
      }
      this.alive = active + available.length;
      let desired = floor(t.crowd * (this.surge ? 1.4 : 1)) + floor(this.ko / t.grow);
      if (active < desired) {
        available.sort((a, b) => a.priority - b.priority);
        for (let i = 0; i < min(desired - active, available.length); i++) available[i].active = true;
      }
    }
    // los del corro tiran piedras: levantan el brazo, sale la piedra y en el suelo se ve dónde va a caer
    missiles(dt) {
      const h = this.hero, t = this.tune;
      this.stoneClock -= dt * t.stones * (this.surge ? 1.5 : 1);
      if (this.stoneClock <= 0) {
        this.stoneClock = range(0.7, 1.3);
        const from = this.men.filter((e) => !e.dead && !e.elite && !e.latched && !e.stun && !e.carried && !e.wind && !e.cast && dist(e, h) > 6.5 && dist(e, h) < 18);
        if (from.length && this.alive > 4) {
          const e = from[floor(random() * from.length)];
          e.cast = 0.62;
          this.emit("cast", e.x, e.z);
        }
      }
      let n = 0;
      for (const s of this.stones) {
        s.t += dt;
        const u = min(1, s.t / s.T);
        s.x = s.x0 + (s.tx - s.x0) * u;
        s.z = s.z0 + (s.tz - s.z0) * u;
        s.y = (s.y0 ?? 1.9) * (1 - u) + 4 * s.top * u * (1 - u);
        if (u < 1) {
          this.stones[n++] = s;
          continue;
        }
        this.emit("crash", s.x, s.z);
        if (s.mine) {   // devuelta: tumba a los que pille donde cae
          const reach = this.owned("bat") ? 3 : 2;
          for (const f of this.men) {
            const d = dist(f, s) || 1e-3;
            if (f.dead || f.carried || d > reach) continue;
            f.hp -= 3 + this.owned("fists");
            f.latched = 0;
            const dead = f.hp <= 0, dx = (f.x - s.x0) / 8, dz = (f.z - s.z0) / 8;
            if (dead) this.fell(f);
            this.toss(f, (f.x - s.x) / d + dx * 0.5, (f.z - s.z) / d + dz * 0.5, 6.5, 5);
            this.score(1);
            this.emit("impact", f.x, f.z, { ko: dead, dx, dz, who: f });
          }
          continue;
        }
        if (dist(s, h) < 1.45 && h.y < 0.9) this.hurt(t.stoneHit, atan2(s.tx - s.x0, s.tz - s.z0), "piedra");
        for (const f of this.men) {   // y si cae en uno de los suyos, peor para él
          if (f.dead || f.carried || f.latched || f.elite || dist(f, s) > 0.95) continue;
          const a = range(0, TAU);
          if (this.dent(f, sin(a), cos(a))) continue;
          f.hp--;
          const dead = f.hp <= 0;
          if (dead) this.fell(f);
          this.toss(f, sin(a), cos(a), 3.4, 3.1);
          this.emit("impact", f.x, f.z, { ko: dead, dx: sin(a) * 0.3, dz: cos(a) * 0.3, who: f });
        }
      }
      this.stones.length = n;
    }
    throwStone(e) {
      const h = this.hero, t = this.tune, d = dist(e, h), T = clamp(d / 12.5, 0.78, 1.3), a = range(0, TAU), r = range(0, 0.75);
      const p = { x: h.x + h.vx * T * t.lead + sin(a) * r, z: h.z + h.vz * T * t.lead + cos(a) * r };
      limit(p, ARENA);
      this.stones.push({ x0: e.x, z0: e.z, x: e.x, z: e.z, y: 1.9, tx: p.x, tz: p.z, t: 0, T, top: 1.5 + d * 0.11, by: e, spin: range(-9, 9), size: range(0.17, 0.25) });
      e.punch = 0.275;
      this.emit("stone", e.x, e.z);
    }
    fruits(dt) {
      const h = this.hero;
      let n = 0;
      for (const f of this.fruit) {
        f.age += dt;
        if (dist(f, h) < 1.9 && f.age > 0.3) {
          // el mismo plátano vale para dos cosas: si te falta vida, cura; si no, llena la furia. El dorado, las dos
          const heal = f.gold ? 45 : round(this.tune.heal * (1 + 0.5 * this.owned("hunger"))), rage = f.gold || h.hp > 92;
          if (f.gold || !rage) h.hp = min(100, h.hp + heal);
          if (rage) this.charge(f.gold ? 100 : 50);
          this.emit("eat", f.x, f.z, { heal: rage && !f.gold ? 0 : heal, gold: f.gold });
        } else if (f.age < (f.gold ? 9 : 16)) this.fruit[n++] = f;
      }
      this.fruit.length = n;
      if (this.mode === "cien" && this.ko >= this.nextFruit && this.ko < 92) {
        this.nextFruit += 20;
        this.dropFruit(random() < 0.12);
      }
    }
    dropFruit(gold = false) {
      const h = this.hero, far = gold ? 8.5 : 5.5;
      let p = { x: 0, z: 0 };
      for (let i = 0; i < 12; i++) {
        const a = range(0, TAU), r = range(2, 10.5);
        p = { x: sin(a) * r, z: cos(a) * r };
        if (dist(p, h) > far) break;
      }
      this.fruit.push({ ...p, age: 0, turn: range(0, TAU), gold });
      this.emit("fruit", p.x, p.z, { gold });
    }
    // modo sin fin: cada oleada sale corriendo de la selva por dos o tres sitios
    waves(dt) {
      if (this.pause > 0) {
        this.pause -= dt;
        if (this.pause <= 0) {
          if (this.picks) {
            this.choosing = this.deal();
            this.emit("choose", 0, 0, { cards: this.choosing });
            return;
          }
          this.wave++;
          // en el modo sin fin el rodaje dura cuatro oleadas: si durase más, la primera marca sería imposible de superar
          this.tune = softened(tuning(1, this.wave), this.ease * max(0, 1 - (this.wave - 1) / 4));
          // cada tres oleadas viene una cuadrilla, y cada una pide pelear de otra manera
          const crew = this.crew = this.wave % 3 ? null : CREWS[this.crews[(this.wave / 3 - 1) % CREWS.length]];
          if (crew) this.tune.stones *= crew.stones || 1;
          this.waveSize = this.toSpawn = round(min(56, 10 + 5 * this.wave) * (crew ? crew.size : 1) * (this.doubled ? 1.7 : 1));
          if (this.wave % 4 === 1 && this.wave > 1) this.instinct = 1;
          this.waveStart = this.ko;
          this.spawnClock = 0;
          this.doors = Array.from({ length: 2 + this.wave % 3 }, () => range(0, TAU));
          this.men = this.men.filter((e) => !(e.landed && e.fall > 9));
          this.emit("wave", 0, 0, { wave: this.wave, crew });
          if (this.wave > 1) for (let i = 0; i <= this.owned("hunger"); i++) this.dropFruit(!i && random() < 0.14);
        }
        return;
      }
      if (this.toSpawn) {
        this.spawnClock -= dt;
        while (this.toSpawn && this.spawnClock <= 0) {
          this.spawnClock += 0.1;
          const crew = this.crew, n = this.waveSize - this.toSpawn--, elite = crew ? !!crew.strong : this.wave > 1 && n % max(4, 9 - floor(this.wave / 2)) === 3;
          const a = this.doors[n % this.doors.length] + range(-0.34, 0.34), e = this.man(a, 21.2, elite, crew && !elite ? crew.looks[n % crew.looks.length] : void 0);
          if (crew) {
            e.speed *= crew.speed || 1;
            if (crew.frail) e.hp = e.maxHp = 1;
          }
          e.home = range(6.5, max(9.5, 15.5 - this.wave * 0.6));   // el corro se va cerrando
          e.base = a + range(-1.1, 1.1);
          e.fresh = 1.6;
          this.men.push(e);
          if (this.wave > 4 && this.toSpawn === this.waveSize >> 1) this.dropFruit();
        }
      } else if (!this.alive) {
        this.pause = 2.5;
        this.beat = 2.2;
        this.hero.hp = min(100, this.hero.hp + 8);
        this.picks = this.doubled ? 2 : 1;
        this.doubled = false;
        this.emit("clear", this.hero.x, this.hero.z, { wave: this.wave });
      }
    }
    // tres cartas distintas. Si vas justo de vida suele salir la cura, y se procura que alguna combine con lo que ya tienes
    deal() {
      const free = (k) => this.owned(k) < PERKS[k].max, big = this.wave % 5 === 0 && this.picks === 1;
      let pool = Object.keys(PERKS).filter((k) => free(k) && !!PERKS[k].big === big && k !== "rest" && k !== "double");
      const cards = [], take = (k) => {
        cards.push(k);
        pool = pool.filter((q) => q !== k);
      };
      const some = (list) => list[floor(random() * list.length)];
      if (!big) {
        if (this.hero.hp < 50 && random() < 0.7) take("rest");
        else if (this.wave > 1 && random() < 0.35) take("double");
        const pairs = pool.filter((k) => PERKS[k].with.some((q) => this.owned(q)));
        if (pairs.length && random() < 0.6) take(some(pairs));
      }
      while (cards.length < 3 && pool.length) take(some(pool));
      if (cards.length < 3 && !cards.includes("rest")) cards.push("rest");
      return cards.sort(() => random() - 0.5);
    }
    choose(key) {
      if (!this.choosing || !this.choosing.includes(key)) return false;
      const h = this.hero;
      this.choosing = null;
      this.picks--;
      this.pause = 0.01;
      if (key === "rest") h.hp = min(100, h.hp + 40);
      else if (key === "double") this.doubled = true;
      else if (key === "feast") {
        h.hp = 100;
        for (let i = 0; i < 5; i++) this.dropFruit();
      } else this.perks[key] = this.owned(key) + 1;
      return true;
    }
    opponents(dt) {
      const h = this.hero, t = this.tune;
      this.nextRush -= dt;
      this.attackLock = stepDown(this.attackLock, dt);
      if (this.nextRush <= 0) {
        this.nextRush = 0.3;
        this.dispatch();
      }
      let rushing = this.count((e) => e.aim || e.run);
      this.grips = this.count((e) => e.latched);
      for (let e of this.men) {
        if (e.carried || e.landed && e.fall > 13) continue;
        e.flash = stepDown(e.flash, dt);
        e.punch = stepDown(e.punch, dt);
        if (e.dead || e.stun > 0) {
          if (!e.landed) {
            e.flight += dt;
            e.stun = stepDown(e.stun, dt);
            e.x += e.vx * dt;
            e.z += e.vz * dt;
            limit(e, e.dead ? 21.95 : 20);
            e.y += e.vy * dt;
            e.vy -= 20.5 * dt;
            if (e.projectile && e.y < 1.98) {
              for (let f of this.men) {
                if (f === e || f.dead || f.carried || dist(e, f) > 1.21 || f.stun) continue;
                f.hp -= 1 + this.owned("fists");
                const dead = f.hp <= 0;
                if (dead) this.fell(f);
                this.toss(f, e.vx * 0.12, e.vz * 0.12, 5.12, 3.58);
                e.projectile--;
                this.score(1);
                this.emit("impact", f.x, f.z, { ko: dead, dx: f.vx * 0.2, dz: f.vz * 0.2, who: f });
                break;
              }
            }
            if (e.y <= 0) {
              e.y = 0;
              if (e.dead && e.float && e.bounce < 4 && e.vy < -2) {   // con flotador, sale botando
                e.vy = max(3.6, -e.vy * 0.72);
                e.bounce++;
                this.emit("boing", e.x, e.z);
              } else if (e.dead) {
                e.projectile = 0;
                if (!e.bounce && e.vy < -4.4) {
                  e.vy = -e.vy * 0.24;
                  e.bounce = 1;
                  e.vx *= 0.49;
                  e.vz *= 0.49;
                  this.emit("dust", e.x, e.z, { power: 1, who: e });
                } else {
                  e.landed = true;
                  e.vy = 0;
                  this.emit("dust", e.x, e.z, { power: 0.44, who: e });
                }
              } else e.vy = 0;
            }
            let drag = max(0, 1 - dt * (e.dead ? e.float ? 0.3 : 0.87 : 3.26));
            e.vx *= drag;
            e.vz *= drag;
            if (!e.stun && !e.dead) e.y = 0;
          } else e.fall += dt;
          continue;
        }
        let dx = h.x - e.x, dz = h.z - e.z, d = sqrt(dx * dx + dz * dz) || 1e-3;
        e.wait = stepDown(e.wait, dt);
        let spd = 0;
        if (e.latched) {
          const [hold, reach, lift] = HOLDS[e.slot];
          e.latched = stepDown(e.latched, dt);
          e.climb = min(1, e.climb + dt * 4);
          e.x = h.x + sin(h.angle + hold) * reach * this.girth;
          e.z = h.z + cos(h.angle + hold) * reach * this.girth;
          e.y = h.y + lift * e.climb;
          e.angle = h.angle + hold + PI;
          e.punch = 0;
          e.move = 0;
          this.bitten += t.bite * (this.fury ? 0.4 : 1) * dt;
          if (!e.latched) {
            e.y = 0;
            e.wait = 1.12;
            e.stun = 0.3;
            e.vx = e.vz = e.vy = 0;
          }
          continue;
        }
        if (e.run > 0) {
          // embestida de un forzudo: va en línea recta y se lleva por delante a quien pille
          e.run -= dt;
          spd = 13.5;
          e.x += sin(e.dir) * spd * dt;
          e.z += cos(e.dir) * spd * dt;
          limit(e, 20);
          for (const f of this.men) {
            if (f === e || f.dead || f.stun || f.carried || f.latched || f.elite || dist(e, f) > 1.15) continue;
            const side = (f.x - e.x) * cos(e.dir) - (f.z - e.z) * sin(e.dir) > 0 ? 1 : -1, dx = cos(e.dir) * side + sin(e.dir) * 0.4, dz = sin(e.dir) * -side + cos(e.dir) * 0.4;
            const dead = !this.dent(f, dx, dz, true) && --f.hp <= 0;   // se lleva por delante a los suyos
            if (dead) this.fell(f);
            this.toss(f, dx, dz, 5.4, dead ? 4.4 : 2.6);
            this.emit("impact", f.x, f.z, { ko: dead, dx, dz, who: f });
          }
          // esquivarlo por los pelos frena el tiempo un instante y da furia
          if (!e.missed && dist(e, h) < 2.7 && h.action === "dash") {
            e.missed = true;
            this.slow = 0.5;
            this.charge(18);
            this.emit("dodge", h.x, h.z);
          }
          if (dist(e, h) < 1.95 && h.y < 0.9) {
            if (this.hurt(t.rushHit, e.dir, "forzudo")) {
              h.px = sin(e.dir) * 11;
              h.pz = cos(e.dir) * 11;
              this.emit("ram", h.x, h.z);
            }
            e.run = 0;
            e.wait = 0.9;
          } else if (e.run <= 0) {
            e.run = 0;
            e.stun = e.prone = 1.25;   // si falla, se va de bruces y queda vendido
            e.vx = sin(e.dir) * 4;
            e.vz = cos(e.dir) * 4;
            e.vy = e.flight = 0;
            this.emit("trip", e.x, e.z);
          }
        } else if (e.aim > 0) {
          e.aim -= dt;
          if (e.aim > 0.16) e.dir = e.angle = turn(e.angle, atan2(dx, dz), dt * 9);
          if (e.aim <= 0) {
            e.aim = 0;
            e.run = 0.68;
            e.missed = false;
            this.emit("charge", e.x, e.z, { angle: e.dir });
          }
        } else if (e.cast > 0) {
          e.cast -= dt;
          e.angle = turn(e.angle, atan2(dx, dz), dt * 12);
          if (e.cast <= 0) {
            e.cast = 0;
            this.throwStone(e);
          }
        } else if (e.wind > 0) {
          e.wind -= dt;
          e.angle = turn(e.angle, atan2(dx, dz), dt * 5);
          if (d > 1.95) {
            spd = 2.9 * t.pace;
            e.x += spd * dt * dx / d;
            e.z += spd * dt * dz / d;
          }
          if (e.wind <= 0) {
            e.wind = 0;
            e.punch = 0.275;
            e.wait = range(1.09, 2.03);
            if (d < (e.elite ? 3.06 : 2.79) && dx * sin(e.angle) + dz * cos(e.angle) > d * 0.25) {
              if (!e.elite && this.grips < t.grips && !h.immune && d < 2.6 && random() < 0.42) {
                const used = this.men.filter((f) => f.latched).map((f) => f.slot);
                e.slot = HOLDS.findIndex((_, i) => !used.includes(i));
                e.latched = range(3.2, 4.4);
                e.climb = 0;
                this.grips++;
                this.emit("grip", h.x, h.z, { count: this.grips });
              } else this.hurt(t.hit + (e.elite ? 3 : 0), e.angle, "puño");
            }
          }
        } else if (!e.punch) {
          e.angle = turn(e.angle, atan2(dx, dz), dt * 8.9);
          if (!e.active && d < 4.2) e.active = true;
          if (e.active) {
            const reach = e.elite ? 2.24 : 2.04;
            if (e.elite) e.rushWait -= dt * t.rush;
            if (e.elite && e.rushWait <= 0 && d > 4.2 && d < 10.5 && rushing < 1 + this.level * (this.wave ? 1 + this.wave / 5 : 1)) {
              rushing++;
              e.rushWait = range(4, 8);
              e.aim = 0.86 * t.wind;
              e.dir = e.angle;
              this.emit("aim", e.x, e.z);
            } else if (d < reach + 0.28 && !e.wait && this.attackLock <= 0) {
              e.wind = e.windDuration = range(0.365, 0.65) * t.wind;
              this.attackLock = t.turn;
            } else if (d > reach + 0.04) {
              let side = d > 4.5 ? 0.24 * e.circle * sin(this.age + e.phase) : 0.08 * e.circle;
              const ahead = min(0.9, d / 7) * t.lead;
              dx += h.vx * ahead;
              dz += h.vz * ahead;
              d = sqrt(dx * dx + dz * dz) || 1e-3;
              spd = min((d - reach) * 6.5, e.speed * t.pace * (1 + min(this.ko, 100) * 33e-4) * (this.surge ? 1.22 : 1) * (e.fresh > 0 ? 1.7 : 1));
              e.x += spd * dt * (dx + dz * side) / d;
              e.z += spd * dt * (dz - dx * side) / d;
            }
          } else {
            const r = e.home * (this.wave ? 0.94 : 0.947 - 0.36 * (this.ko / 100)) + 3.28 * sin(this.age * 0.61 + e.phase);
            let a = e.base + 0.193 * sin(this.age * 0.64 + e.phase) + 0.091 * e.circle * sin(this.age + e.phase);
            let ax = sin(a) * r + 0.29 * h.x - e.x, az = cos(a) * r + 0.29 * h.z - e.z;
            const length = sqrt(ax * ax + az * az) || 1e-3;
            spd = min(length * 1.55, e.fresh > 0 ? 7.5 : 2.72);
            e.x += spd * dt * ax / length;
            e.z += spd * dt * az / length;
          }
          if (e.fresh > 0) e.fresh -= dt;
        }
        e.move = spd;
        e.step += dt * (spd * 2.83 + min(1, spd) * 1.75);
      }
      if (this.bitten >= 1) {
        const n = floor(this.bitten);
        this.bitten -= n;
        h.hp = max(0, h.hp - n);
        this.emit("bite", h.x, h.z, { damage: n, by: "agarre" });
        this.rescue();
      }
      this.crowd();
    }
    // que nadie se meta dentro de nadie. Ordenados por x, cada uno solo mira a sus vecinos
    crowd() {
      const h = this.hero, m = this.men.filter((e) => !(e.dead || e.carried || e.latched)).sort((a, b) => a.x - b.x);
      for (let i = 0; i < m.length; i++) {
        const e = m[i];
        for (let j = i + 1; j < m.length; j++) {
          let f = m[j];
          let dx2 = f.x - e.x, dz2 = f.z - e.z;
          if (dx2 > 1.2) break;
          if (dx2 * dx2 + dz2 * dz2 > 1.28) continue;
          let len = sqrt(dx2 * dx2 + dz2 * dz2) || 1e-3;
          let gap = 0.451 * (e.scale + f.scale);
          if (len < gap) {
            let delta = (gap - len) * 0.504 / len;
            e.x -= dx2 * delta;
            e.z -= dz2 * delta;
            f.x += dx2 * delta;
            f.z += dz2 * delta;
          }
        }
        let dx = e.x - h.x, dz = e.z - h.z, d = sqrt(dx * dx + dz * dz) || 1e-3;
        const body = 1.78 * this.girth;
        if (d < body) {
          let c = body / d;
          e.x = h.x + c * dx;
          e.z = h.z + c * dz;
        }
        limit(e, 21.32);
      }
    }
    tick(dt, input2) {
      this.age += dt;
      if (this.over) {
        this.endTime += dt;
        if (this.win) {
          this.opponents(dt * (this.endTime < 0.64 ? 0.46 : 1));
          this.hero.angle = turn(this.hero.angle, this.finalYaw ?? -0.21, dt * 5.2);
        }
        return;
      }
      if (this.age < 0.95 || this.choosing) return;
      this.time += dt;
      this.comboTime = stepDown(this.comboTime, dt);
      if (!this.comboTime) this.combo = 0;
      this.fury = stepDown(this.fury, dt);
      this.beat = input2.punch || this.hero.move > 0.4 ? 0 : stepDown(this.beat, dt);
      const surge = this.wave ? this.time % 17 > 13 && this.wave > 2 : this.ko >= 88 || this.time % 14 > 11 && this.ko < 75;
      if (surge && !this.surge) this.emit(!this.wave && this.ko >= 88 ? "last" : "surge", 0, 0);
      this.surge = surge;
      this.control(dt, input2);
      this.opponents(dt);
      this.missiles(dt);
      this.fruits(dt);
      if (this.mode === "sinfin") this.waves(dt);
      if (this.beat > 0.2 && this.facing !== void 0) this.hero.angle = this.hero.aim = turn(this.hero.angle, this.facing, dt * 6);   // se vuelve hacia ti
      const win = this.mode === "cien" && this.ko >= 100;
      if (win || this.hero.hp <= 0) {
        this.over = true;
        this.win = win;
        this.hero.action = "";
        this.hero.y = 0;
        this.hero.move = 0;
        this.hero.hurt = 0;
        this.emit(this.win ? "win" : "loss", this.hero.x, this.hero.z);
      }
    }
  };

  // ---------------------------------------------------------------- el gorila
  function makeGorilla() {
    const m = new Body(), o = m.oval.bind(m), shape = m.shape.bind(m);
    const black = 723210, fur = 2368291, shoulder = 2631464, leather = 3748917;
    const saddle = (x, y, z) => {
      const g = clamp((-z - 0.04) * 1.45, 0, 1) * clamp((1.99 - y) * 1.52, 0, 1) * clamp((y + 0.47) * 2.8, 0, 1);
      return tint(2631464, 1 + g * (2.25 + 0.51 * Math.cos(x * 3 - y * 2)));
    };
    m.torso = m.part();
    shape([[-0.59, 0, 0, -0.52], [-0.43, 0.58, 0.5, -0.51], [-0.18, 0.79, 0.69, -0.38], [0.19, 0.87, 0.79, -0.23], [0.55, 0.986, 0.88, -0.14], [0.83, 1.08, 0.96, -0.08], [1.18, 1.28, 0.985, -0.01], [1.47, 1.33, 0.95, 0.01], [1.76, 1.23, 0.86, 0.06], [1.98, 1.001, 0.79, 0.08], [2.25, 0.78, 0.62, 0.22], [2.4, 0.4, 0.37, 0.31], [2.45, 0, 0, 0.4]], saddle, 30, null, 14300);
    o(0, 0.82, 0.39, 0.91, 1.08, 0.51, 3156778, 16, 10);
    for (let s of [-1, 1]) {
      o(0.514 * s, 1.38, 0.697, 0.69, 0.512, 0.265, leather, 15, 9, 0, s * 0.14, s * 0.16);
      o(0.75 * s, 0.61, 0.13, 0.31, 0.61, 0.44, 2368294, 10, 7, 0, 0, -s * 0.33, 610);
    }
    m.head = m.part();
    shape([[-0.76, 0, 0, 0], [-0.5, 0.51, 0.45, 0.05], [-0.06, 0.74, 0.75, 0.03], [0.42, 0.64, 0.65, -0.05], [0.79, 0.44, 0.46, -0.1], [1, 0.22, 0.29, -0.16], [1.07, 0, 0, -0.18]], (x, y, z) => y > 0.34 ? 3681574 : 2368290, 21, null, 3270);
    for (let s of [-1, 1]) {
      o(s * 0.65, 0.06, 0, 0.19, 0.23, 0.095, leather, 12, 8, 0.1, s * 0.35);
      o(s * 0.7, 0.06, 0.044, 0.094, 0.142, 0.08, black, 10, 5);
      o(s * 0.46, -0.07, 0.27, 0.295, 0.62, 0.43, 1973276, 14, 9, 0.2, s * 0.4, -s * 0.23, 1110);
      o(s * 0.278, 0.128, 0.625, 0.29, 0.232, 0.13, 1117714, 14, 9, 0.31);
      o(s * 0.239, 0.093, 0.751, 0.086, 0.047, 0.046, 11300665, 12, 6, 0, 0, s * 0.25);
      o(s * 0.23, 0.094, 0.8, 0.04, 0.05, 0.024, 525830, 8, 5);
      o(s * 0.25, 0.117, 0.815, 0.018, 0.018, 0.015, 15981499, 6, 4);
      o(s * 0.264, 0.274, 0.682, 0.332, 0.123, 0.179, 3617843, 12, 7, 0, s * 0.22, s * 0.27);
      o(s * 0.355, -0.133, 0.65, 0.174, 0.198, 0.136, 4076857, 10, 7, 0, s * 0.4, s * 0.4);
    }
    o(0, -0.301, 0.744, 0.445, 0.311, 0.34, 4670272, 16, 8);
    o(0, -0.444, 0.929, 0.39, 0.185, 0.16, black, 14, 6);
    o(0, -0.101, 0.817, 0.318, 0.18, 0.229, 2697003, 14, 8);
    o(0, -0.065, 0.938, 0.313, 0.134, 0.141, 4800580, 16, 8);
    for (let s of [-1, 1]) {
      o(s * 0.138, -0.098, 1.052, 0.085, 0.057, 0.035, 460553, 10, 6, 0, 0, s * 0.24);
      shape([[-0.634, 3e-3, 3e-3, 1.092, s * 0.224], [-0.56, 0.04, 0.04, 1.08, s * 0.228], [-0.431, 0.065, 0.062, 1.045, s * 0.232], [-0.394, 0.048, 0.045, 1.037, s * 0.232]], 16770738, 8);
    }
    for (let i = -2; i <= 2; i++) o(i * 0.068, -0.451, 1.073, 0.04, 0.056, 0.036, 15254683, 6, 4);
    m.jaw = m.part();
    o(0, -0.114, 0.2, 0.386, 0.216, 0.318, 3485749, 14, 8);
    o(0, -0.066, 0.231, 0.34, 0.12, 0.246, 2102810, 14, 8);
    o(0, 3e-3, 0.23, 0.29, 0.078, 0.199, 8204338, 12, 6);
    o(0, -0.046, 0.42, 0.29, 0.08, 0.113, 5588810, 14, 6);
    for (let s of [-1, 1]) shape([[0, 0.05, 0.057, 0.373, s * 0.278], [0.149, 0, 0, 0.384, s * 0.286]], 14334093, 7);
    m.limbs = [];
    for (let s of [-1, 1]) {
      let l = { s };
      m.limbs.push(l);
      l.upper = m.part();
      shape([[-1.53, 0, 0], [-1.34, 0.36, 0.4, -0.01], [-1.07, 0.464, 0.486], [-0.68, 0.56, 0.597], [-0.28, 0.627, 0.682], [-0.03, 0.674, 0.744], [0.31, 0.569, 0.625], [0.55, 0.37, 0.38], [0.659, 0, 0]], (x, y, z) => z < -0.3 && y > -0.5 ? 3486512 : shoulder, 19, null, 3090);
      o(s * 0.1, -0.288, -0.018, 0.619, 0.79, 0.611, 2433828, 12, 7, 0, 0, 0, 1220);
      o(0, -0.642, 0.244, 0.438, 0.625, 0.397, 1644568, 10, 7, 0, 0, 0, 655);
      l.lower = m.part();
      shape([[-1.49, 0, 0], [-1.353, 0.349, 0.32], [-1.156, 0.425, 0.385], [-0.739, 0.535, 0.516], [-0.48, 0.572, 0.564], [-0.19, 0.57, 0.53], [0.106, 0.446, 0.423], [0.253, 0.279, 0.269], [0.33, 0, 0]], (x, y, z) => z < -0.2 ? 2368293 : 1644569, 19, null, 3630);
      l.hand = m.part();
      o(0, -0.108, 0.039, 0.461, 0.366, 0.382, 2499361, 12, 8, 0.2);
      for (let i = 0; i < 4; i++) {
        let x = (i - 1.5) * 0.212;
        o(x, -0.226, 0.218, 0.14, 0.245 - i * 8e-3, 0.214, 4341318, 9, 6, 0.22, 0, -x * 0.2);
        o(x, -0.349, 0.11, 0.119, 0.14, 0.17, 3157040, 8, 5);
        o(x, -0.191, 0.381, 0.097, 0.061, 0.037, 5393488, 7, 4);
      }
      o(-s * 0.353, -0.135, 0.145, 0.159, 0.229, 0.264, leather, 10, 7, 0.44, 0, -s * 0.48);
      l.thigh = m.part();
      o(0, -0.22, -0.06, 0.531, 0.746, 0.604, 2565671, 15, 9, 0.06, 0, 0, 2280);
      o(0, -0.564, 0.026, 0.419, 0.516, 0.498, 1710360, 12, 7);
      l.calf = m.part();
      shape([[-0.785, 0, 0], [-0.62, 0.26, 0.264], [-0.25, 0.346, 0.403, -0.068], [0.047, 0.36, 0.36], [0.243, 0, 0]], fur, 14, null, 1230);
      l.foot = m.part();
      o(0, -0.059, 0.157, 0.306, 0.192, 0.527, 2631463, 10, 6);
      for (let j = 0; j < 4; j++) o((j - 1.5) * 0.15, -0.114, 0.536, 0.092, 0.114, 0.19, leather, 7, 4);
    }
    return m.finish();
  }
  var smooth = (t) => (t = clamp(t, 0, 1)) * t * (3 - 2 * t);
  function poseGorilla(m, g, t) {
    const h = g.hero, step = h.step, run = h.move, at = h.action, u = h.progress;
    const side = h.side, swing = at === "punch", quake = at === "slam", dash = at === "dash";
    const grapple = swing && h.grab, pull = grapple ? sin(PI * smooth((u - 0.04) / 0.71)) : 0;
    const jab = swing ? sin(PI * smooth((u - 0.025) / 0.93)) : 0;
    const cross = swing ? sin(PI * smooth((u - 0.19) / 0.78)) : 0;
    const back = swing ? sin(PI * smooth(u / 0.41)) : 0;
    const lift = quake ? smooth(u / 0.33) * (1 - smooth((u - 0.4) / 0.215)) : 0;
    const hit = quake ? sin(PI * smooth((u - 0.45) / 0.55)) : 0;
    const rush = dash ? sin(PI * (0.19 + 0.7 * u)) : 0;
    const walk = cos(step) * run * (1 - jab * 0.84 - lift * 0.98) * (1 - rush * 0.74);
    const breath = sin(t * 3.1) * 0.056;
    const roar = max(clamp((1.15 - g.age) * 1.8, 0, 1), clamp((g.fury - 3.9) * 2, 0, 1), g.win ? 1 : 0);
    const beat = g.beat > 0 && !at ? smooth(g.beat * 3.2) * smooth((2.2 - g.beat) * 4.5) * (1 - run) : 0, drum = t * 24;
    const defeat = g.over && !g.win ? smooth(g.endTime * 2) : 0;
    const bound = run * (0.07 - 0.131 * cos(step * 2));
    const hips = frame(I, 0, 1.47 + bound - 0.25 * hit - 0.24 * rush - 0.76 * defeat, -0.24, 0, h.angle, 0);
    const torso = frame(hips, 0, breath + 0.08 * jab, 0.04, 0.371 + 0.32 * hit + 0.21 * rush - 0.65 * lift - 0.44 * roar - 0.58 * beat * (1 - roar * 0.6) + 0.7 * defeat - 0.16 * h.hurt - 0.32 * jab - 0.31 * pull + 0.08 * run * cos(step * 2), 0.204 * walk + side * (back * 0.53 - cross * (grapple ? 1.32 : 0.76)), walk * 0.081 + side * 0.157 * jab);
    let bones = m.bones;
    bones[m.torso] = torso;
    bones[m.head] = frame(torso, 0, 1.814 + breath, 0.91, -0.324 - 0.08 * roar - 0.2 * lift + 0.085 * hit - 0.21 * rush, -0.13 * walk + side * (cross * 0.59 - back * 0.35), -0.03 * cos(t * 2.35));
    bones[m.jaw] = frame(bones[m.head], 0, -0.48, 0.582, 0.023 + 0.692 * roar + 0.27 * jab + 0.36 * lift + 0.21 * rush);
    for (let l of m.limbs) {
      const s = l.s, wind = s === side ? 1 : 0, kick = walk * s;
      let roll = frame(torso, s * 1.104, 1.32 + 0.07 * lift, 0.105, 0, -s * (cross * 0.45 - back * 0.5) * wind, 0);
      // al golpearse el pecho, cada brazo va entre «puño en el pecho» y «puño fuera», uno cada vez
      const chest = 0.5 + 0.5 * sin(drum + (s > 0 ? 0 : PI)), to = (a, near, far) => a + (far + (near - far) * chest - a) * beat;
      bones[l.upper] = frame(roll, 0, 0, 0, to(-0.18 + kick * 0.78 - jab * (wind ? 1.32 : 0.39) + back * wind * 0.62 - 2.67 * lift - rush * 0.86 - 0.4 * hit - 0.33 * roar - 0.55 * pull * wind, -0.62, -0.82), to(0.09 * s, -0.315 * s, -0.306 * s), to(s * (0.208 + 0.39 * lift + 0.58 * back * wind + 0.138 * roar - 0.19 * rush + 0.23 * pull * wind), 0.833 * s, 0.99 * s));
      bones[l.lower] = frame(bones[l.upper], 0, -1.23, 0, to(-0.725 - 0.51 * max(0, kick) - 0.12 * lift + 0.64 * jab * wind - 0.6 * rush + 0.29 * hit + 0.09 * pull * wind, -2.16, -1.69), to(-s * 0.025, -0.29 * s, -0.304 * s), to(-s * (0.316 + 0.14 * cross * wind + 0.31 * rush), -0.339 * s, -0.291 * s));
      bones[l.hand] = frame(bones[l.lower], 0, -1.326, 0, 0.43 - 0.45 * jab * wind - 0.31 * lift, 0, s * 0.059);
      bones[l.thigh] = frame(hips, s * 0.48, 0.08, -0.57, -0.691 - kick * 0.8 - 0.36 * lift - 0.46 * defeat, 0, s * 0.266);
      bones[l.calf] = frame(bones[l.thigh], 0, -0.904, 0, 1.046 + 0.53 * max(0, kick) + 0.53 * lift, -0.21 * s, -s * 0.221);
      bones[l.foot] = frame(bones[l.calf], 0, -0.657, 0, -0.36 + kick * 0.41, 0.35 * s);
      const hand = bones[l.hand], foot = bones[l.foot];
      const press = clamp(1 - abs(kick) * 1.8, 0, 1) * (1 - jab) * (1 - rush) * (1 - lift) * (1 - roar) * (1 - beat);
      const dh = beat > 0.3 ? 0 : max(0.426 - hand[7], min(0, 0.473 - hand[7]) * press);
      hand[7] += dh;
      bones[l.lower][7] += dh * 0.53;
      bones[l.upper][7] += dh * 0.13;
      const df = max(0, 0.209 - foot[7]);
      foot[7] += df;
      bones[l.calf][7] += df * 0.65;
    }
  }
  function grip(m, side) {
    return pt(m.bones[m.limbs[side === 1 ? 1 : 0].hand], 0, -0.13, 0.14);
  }

  // ---------------------------------------------------------------- cien hombres distintos (y las cuadrillas)
  // Ochenta y siete del montón y trece forzudos. De rojo solo van los forzudos, para que se les vea venir.
  //   top, top2, top3    colores de la prenda de arriba (sin top, a pecho descubierto) y print, su dibujo
  //   sleeve             0 sin mangas, 1 cortas, 2 largas; arms, su color si es otro
  //   hem                0 por dentro del pantalón, 1 por fuera, 2 abrigo hasta el muslo; puff, lo que abulta
  //   open               color de lo que asoma por delante; neck, si solo asoma por el cuello
  //   legs, cut          color y largo del pantalón: long, short, knee (bermudas), slip, flared
  //   fat, buff, tall    barriga, músculo y estatura
  var SKIN = [0xf2c19c, 0xe7a97e, 0xd6946a, 0xc4825a, 0xa86a45, 0x8a5236, 0x6b3f2b, 0x532f22, 0xe88d6e];   // el último, quemado por el sol
  var HAIR = { black: 0x1d1c15, brown: 0x4a3223, chestnut: 0x765c32, blond: 0xc48a48, ginger: 0xa24e1e, grey: 0x8f8f8a, white: 0xdad6ce };
  // los que vienen con el uniforme puesto
  // el tono de piel va repartido a propósito, para que ningún oficio quede ligado a ninguno
  var TRADES = [
    // oficina y calle
    { s: 1, hair: "brown", hairdo: "side", glasses: 1, top: 0xe6e6e6, sleeve: 2, tie: 0x2c598e, legs: 0x474a4e, belt: 0x1c1b1a, shoe: 0x1c1817 },
    { s: 6, hair: "grey", hairdo: "side", top: 0x223045, sleeve: 2, hem: 1, puff: 0.016, open: 0xeaebee, neck: 1, tie: 0x8b1832, legs: 0x223045, shoe: 0x181410 },
    { s: 4, hair: "black", hairdo: "crop", beard: "goatee", top: 0x5a5e66, sleeve: 2, hem: 1, puff: 0.016, open: 0xbfd3e4, neck: 1, tie: 0x1f2937, legs: 0x5a5e66, shoe: 0x27141e },
    // venía de Nochevieja
    { s: 2, hair: "black", hairdo: "quiff", top: 0x1a1a1e, sleeve: 2, hem: 1, puff: 0.016, open: 0xf2f2f2, bow: 0xa92d26, legs: 0x1a1a1e, shoe: 0x121212, hat: "party", hatColor: 0xe8b43c, hat2: 0x3eb3c0 },
    // guardaespaldas
    { s: 0, hairdo: "bald", glasses: 2, top: 0x151618, sleeve: 2, hem: 1, puff: 0.018, open: 0xececec, neck: 1, tie: 0x151618, legs: 0x151618, shoe: 0x0f0f0f, buff: 0.8, tall: 1.05 },
    // profesor, con coderas
    { s: 5, hair: "grey", hairdo: "fringe", beard: "full", glasses: 1, top: 0x82703f, sleeve: 2, elbow: 0x503024, hem: 1, puff: 0.016, open: 0xc9c2ab, neck: 1, tie: 0x405137, legs: 0x4d4332, shoe: 0x503024 },
    // cocina y sala
    { s: 2, hair: "black", hairdo: "crop", beard: "tache", top: 0xf1f1f1, sleeve: 2, hem: 1, apron: 0xe1e1e1, legs: 0x363740, print: "buttons", top2: 0x282828, shoe: 0x1d1d1d, hat: "chef", hatColor: 0xf4f4f4, fat: 1, gift: 1 },
    { s: 1, hair: "black", hairdo: "side", top: 0xededed, sleeve: 2, vest: 0x1e1e24, bow: 0x18181a, apron: 0x1e1e24, legs: 0x1e1e24, shoe: 0x141414, fat: -0.4 },
    // obra y taller
    { s: 3, hair: "brown", beard: "stubble", hairdo: "crop", top: 0x8e8e8e, sleeve: 1, hem: 1, vest: 0xea701d, bands: 0xdddddd, legs: 0x3f5070, boot: 0x8a6241, shoe: 0x8a6241, hat: "helmet", hatColor: 0xf3b41b, fat: 1.1 },
    { s: 0, hair: "ginger", hairdo: "crop", glasses: 1, top: 0x7c9bc6, sleeve: 2, vest: 0xcce921, bands: 0xe4e4e4, legs: 0x8b7a5a, boot: 0x6d3d35, shoe: 0x6d3d35, hat: "helmet", hatColor: 0xf0f0f0 },
    { s: 1, hair: "brown", hairdo: "crop", beard: "stubble", top: 0x2d4672, sleeve: 2, legs: 0x2d4672, belt: 0x200d20, shoe: 0x242637, hat: "capBack", hatColor: 0x343434, boot: 0x242637 },
    { s: 5, hair: "black", hairdo: "curly", top: 0xedece8, sleeve: 1, hem: 1, print: "paint", top2: 0x2e8bd0, top3: 0xe79d3c, bib: 0xe8e7e3, legs: 0xe8e7e3, shoe: 0xc8c8c8, hat: "cap", hatColor: 0xe8e7e3 },
    // campo y monte
    { s: 2, hair: "grey", hairdo: "fringe", beard: "tache", top: 0xc9ae71, print: "checks", top2: 0x3f6d85, sleeve: 2, bib: 0x3c5a6c, legs: 0x3c5a6c, boot: 0x5a402c, shoe: 0x5a402c, hat: "straw", hatColor: 0xd9bb62, fat: 0.7 },
    { s: 0, hair: "ginger", hairdo: "crop", beard: "long", top: 0x2e5e40, print: "checks", top2: 0x1a2222, sleeve: 2, legs: 0x455679, boot: 0x70462d, shoe: 0x70462d, hat: "beanie", hatColor: 0x404040, buff: 0.6, tall: 1.05 },
    { s: 7, hair: "black", hairdo: "crop", beard: "tache", top: 0xc2b373, sleeve: 1, belt: 0x5c412a, legs: 0xb4a566, cut: "short", sock: 0xd1c5a2, sockTop: -0.1, boot: 0x6a4a2a, shoe: 0x6a4a2a, hat: "brim", hatColor: 0xb5a565, pack: 0x666633 },
    { s: 3, hair: "black", hairdo: "crop", beard: "stubble", top: 0x6e7652, sleeve: 2, vest: 0x99835d, legs: 0x555646, boot: 0x3a3736, shoe: 0x3a3736, hat: "bucket", hatColor: 0x808652 },
    // gaitero, con su montera picona
    { s: 1, hair: "chestnut", hairdo: "side", top: 0xeeede5, sleeve: 2, vest: 0x252d30, trim: 0xa22625, belt: 0xa22922, wide: 1, legs: 0x272526, cut: "knee", sock: 0xe8eae3, sockTop: 0, shoe: 0x251a10, hat: "montera", hatColor: 0x1d1b18 },
    // mar
    { s: 2, hair: "white", hairdo: "crop", beard: "full", top: 0xe8e3da, print: "hoops", top2: 0x233254, sleeve: 2, hem: 1, legs: 0x283646, shoe: 0x303030, hat: "beanie", hatColor: 0x233254 },
    { s: 4, hair: "black", hairdo: "long", top: 0x202228, top2: 0x2c95a5, print: "panels", sleeve: 2, legs: 0x202228, bare: 1, buff: 0.5 },
    { s: 3, hair: "black", hairdo: "crop", top: 0x1e1e21, top2: 0xe6c320, print: "panels", sleeve: 2, legs: 0x1e1e21, bare: 1, glasses: 3 },
    // playa: con flotador, turista y culturista
    { s: 0, hair: "brown", hairdo: "fringe", legs: 0x2fa0b0, cut: "short", bare: 1, float: 0xdc3c32, fat: 1.3, tall: 0.95, chest: 1 },
    { s: 8, hair: "grey", hairdo: "fringe", beard: "stubble", glasses: 2, top: 0x239297, top2: 0xf2af3e, top3: 0xeef4f5, print: "flowers", sleeve: 1, hem: 1, legs: 0xcabba7, cut: "knee", sock: 0xf1f1f1, sockTop: -0.22, shoe: 0x745333, hat: "straw", hatColor: 0xe5d2ae, camera: 1, fat: 1.2 },
    { s: 4, hair: "black", hairdo: "crop", legs: 0x4b117d, cut: "slip", bare: 1, buff: 1.1, fat: -0.3 },
    // deporte
    { s: 1, hair: "brown", hairdo: "side", top: 0x1f65ab, top2: 0xf2f2f2, print: "stripes", sleeve: 1, hem: 1, legs: 0xeaeaea, cut: "short", sock: 0x1f65ab, sockTop: -0.06, shoe: 0x1d1d1d },
    { s: 3, hair: "black", hairdo: "crop", top: 0x69bd40, sleeve: 2, hem: 1, legs: 0x252930, cut: "short", sock: 0x69bd40, sockTop: -0.06, gloves: 0xe8e9f6, shoe: 0x212121, tall: 1.05 },
    { s: 2, hair: "black", hairdo: "crop", top: 0x1c1c1c, top2: 0xe8e8e8, print: "stripes", sleeve: 1, legs: 0x1c1c1c, cut: "short", sock: 0x1c1c1c, sockTop: -0.06, shoe: 0x141414 },
    { s: 2, hair: "chestnut", hairdo: "afro", band: 0xf2f2f2, top: 0x5c308c, top2: 0xf2b344, sleeve: 0, hem: 1, trim: 0xf2b344, legs: 0x5c308c, side: 0xf2b344, cut: "knee", sock: 0xededed, sockTop: -0.26, shoe: 0xe6e6e6, tall: 1.08, fat: -0.3 },
    { s: 0, hair: "ginger", hairdo: "shaved", beard: "tache", legs: 0x2866b5, side: 0xe2e2e2, cut: "knee", gloves: 0x244bc3, glove: 1, boot: 0xe6e6e6, shoe: 0xe6e6e6, buff: 0.9 },
    { s: 3, hair: "black", hairdo: "crop", top: 0xededed, sleeve: 2, hem: 1, puff: 0.018, open: 0xc4825a, neck: 1, belt: 0x1a1a1a, legs: 0xededed, bare: 1 },
    { s: 6, hair: "black", hairdo: "curly", band: 0xeeeeee, top: 0xf1f1f1, sleeve: 1, collar: 0x4a8eaa, legs: 0xf1f1f1, cut: "short", sock: 0xf1f1f1, sockTop: -0.26, shoe: 0xe6e6e6 },
    { s: 7, hair: "black", hairdo: "crop", top: 0xf3d610, top2: 0x2b2b2b, sleeve: 1, legs: 0x1e1e1e, cut: "knee", shoe: 0xe8e8e8, sock: 0xf2f2f2, sockTop: -0.24, hat: "bike", hatColor: 0xf0f0f0, hat2: 0x2b2b2b, glasses: 2, fat: -0.7 },
    { s: 1, hair: "blond", hairdo: "crop", top: 0xd1f725, sleeve: 0, hem: 1, dorsal: 1, legs: 0x1c1e1f, cut: "slip", sock: 0xeeeeee, sockTop: -0.3, shoe: 0xf26826, fat: -0.9, tall: 1.03 },
    // dos ruedas
    { s: 1, hair: "grey", hairdo: "long", beard: "long", glasses: 2, top: 0x1b1b1c, sleeve: 2, hem: 1, puff: 0.02, open: 0x939393, legs: 0x2b3132, boot: 0x18181a, shoe: 0x18181a, hat: "bandana", hatColor: 0x282828, fat: 1.2 },
    { s: 2, hairdo: "bald", top: 0x202632, top2: 0xeeeeee, print: "panels", sleeve: 2, hem: 1, puff: 0.014, legs: 0x202632, side: 0xeeeeee, boot: 0x18181a, shoe: 0x18181a, hat: "moto", hatColor: 0xebebeb, hat2: 0x1f65ab },
    { s: 1, hair: "brown", hairdo: "crop", beard: "stubble", top: 0x4a4f50, sleeve: 2, hem: 1, puff: 0.014, legs: 0x252628, box: 0x743cb0, hat: "bike", hatColor: 0x743cb0, hat2: 0x252628, shoe: 0xe0e0e0, gift: 1 },
    // música y pelos
    { s: 0, hair: "black", mohawk: 0x3fdb3a, hairdo: "mohawk", top: 0x1e1e1e, sleeve: 0, hem: 1, open: 0x8d8d8d, legs: 0x334356, torn: 1, boot: 0x1a1a1a, shoe: 0x1a1a1a, fat: -0.6, ink: 1 },
    { s: 2, hair: "black", hairdo: "long", beard: "goatee", top: 0x18181a, sleeve: 1, hem: 1, vest: 0x43567e, legs: 0x191919, boot: 0x18181a, shoe: 0x18181a, ink: 1 },
    { s: 1, hair: "chestnut", hairdo: "long", band: 0xd99c41, beard: "full", glasses: 4, top: 0xf2b34e, top2: 0xab5db2, top3: 0x2990c9, print: "dye", sleeve: 1, hem: 1, legs: 0x6683ae, cut: "flared", shoe: 0x7e5c37, fat: -0.5 },
    // bata, bomberos, pijama, nieve
    { s: 7, hair: "black", hairdo: "side", glasses: 1, top: 0xf1f3f5, sleeve: 2, hem: 2, open: 0x4b9d8a, legs: 0x4b9d8a, shoe: 0xe6e6e6 },
    { s: 0, hair: "white", hairdo: "wild", beard: "tache", glasses: 1, top: 0xeaeaea, sleeve: 2, hem: 2, open: 0x8a647a, neck: 1, tie: 0x3a3a3a, legs: 0x555555, shoe: 0x303030, tall: 0.95 },
    { s: 4, hair: "black", hairdo: "crop", beard: "tache", top: 0x242a3a, sleeve: 2, hem: 1, puff: 0.02, bands: 0xe6c320, legs: 0x242a3a, ankle: 0xe6c320, boot: 0x18181a, shoe: 0x18181a, hat: "fire", hatColor: 0xeeebb2, hat2: 0xe6c320, buff: 0.4 },
    { s: 5, hair: "black", hairdo: "wild", top: 0x9fc4e0, top2: 0xe7eaf1, print: "stripes", sleeve: 2, hem: 1, legs: 0x9fc4e0, side: 0xe7eaf1, shoe: 0x6e657c },
    { s: 6, hair: "black", hairdo: "crop", glasses: 3, top: 0xe69223, print: "quilt", sleeve: 2, hem: 1, puff: 0.034, legs: 0x25375c, boot: 0x464646, shoe: 0x464646, hat: "beanie", hatColor: 0x239297, hat2: 0xf2f2f2, scarf: 0xf2f2f2 },
    { s: 2, hair: "grey", hairdo: "crop", beard: "full", top: 0xd8d6ba, sleeve: 2, hem: 2, puff: 0.02, belt: 0xc5bb8a, neck: 1, open: 0xd6946a, legs: 0xd6946a, cut: "short", shoe: 0xc5bb8a, fat: 0.5 }
  ];
  // los demás mezclan: parte de arriba, pantalón, cabeza y complexión
  var TOPS = [
    { top: 0xe5e5e5, sleeve: 1, hem: 1 }, { top: 0x283c5a, sleeve: 1, hem: 1 }, { top: 0x397d42, sleeve: 1, hem: 1, print: "hoops", top2: 0xe6e6e6 }, { top: 0x5f9a5f, sleeve: 2, hem: 1, puff: 0.022, hood: 1 },
    { top: 0xe0a648, sleeve: 1, hem: 1 }, { top: 0x2e566f, sleeve: 1, collar: 0xe6e6e6, belt: 0x493623 }, { top: 0x8cb1af, sleeve: 2, print: "checks", top2: 0xe4e4e4, hem: 1 }, { top: 0x3f3b66, sleeve: 2, hem: 1, puff: 0.016, open: 0xe4e4e4 },
    { top: 0xf0f0f0, sleeve: 0, hem: 1 }, { top: 0xa787c1, sleeve: 2, hem: 1, puff: 0.012, high: 1 }, { top: 0x212121, sleeve: 1, hem: 1 }, { top: 0x88a0dd, sleeve: 1, hem: 1, print: "hoops", top2: 0x3a3441 },
    { top: 0x557799, sleeve: 2, hem: 1, puff: 0.016, open: 0x222222 }, { top: 0xc89f67, sleeve: 2, belt: 0x503024 }, { top: 0x708f82, sleeve: 1, hem: 1, arms: 0xe5e5e5 }, { top: 0x34374d, sleeve: 2, hem: 1, puff: 0.03, print: "quilt" },
    { top: 0xa8c7ce, sleeve: 1, collar: 0x3e453a, hem: 1 }, { top: 0xe6b35e, sleeve: 2, hem: 1, puff: 0.022, hood: 2 }, { top: 0x235764, sleeve: 0, hem: 1 }, { top: 0x8b9188, sleeve: 2, hem: 1, puff: 0.012 },
    { top: 0xe6e6e6, sleeve: 1, hem: 1, arms: 0x283c5a }, { top: 0x505050, sleeve: 2, hem: 1, puff: 0.022, hood: 2 }, { top: 0x477a9a, sleeve: 1, hem: 1, print: "checks", top2: 0xe5e5e5 }
  ];
  var LEGS = [
    { legs: 0x334a5c }, { legs: 0xb49c70 }, { legs: 0x595959, cut: "knee", sock: 0xe6e6e6, sockTop: -0.26 }, { legs: 0x212126 }, { legs: 0x5c5e4b, pockets: 1 }, { legs: 0x5e75a4, torn: 1 },
    { legs: 0x252f44, side: 0xe6e6e6 }, { legs: 0xc2ab83, cut: "knee", sock: 0x212121, sockTop: -0.26 }, { legs: 0x474c5c }, { legs: 0x8a8063, side: 0x212121 }, { legs: 0x2f3353, cut: "short", sock: 0xe6e6e6, sockTop: -0.2 }, { legs: 0x765e5a, pockets: 1 }, { legs: 0x1c293b }
  ];
  var HEADS = [
    { hair: "brown", hairdo: "crop" }, { hair: "black", hairdo: "quiff", beard: "stubble" }, { hairdo: "bald", beard: "full", hair: "black" }, { hair: "blond", hairdo: "side" }, { hair: "black", hairdo: "crop", hat: "cap", hatColor: 0x283c5a },
    { hair: "grey", hairdo: "fringe", glasses: 1 }, { hair: "chestnut", hairdo: "long", beard: "stubble" }, { hair: "black", hairdo: "afro" }, { hair: "ginger", hairdo: "curly", beard: "full" }, { hair: "brown", hairdo: "bun", beard: "full" },
    { hair: "black", hairdo: "shaved", beard: "goatee" }, { hair: "white", hairdo: "side", beard: "tache" }, { hair: "brown", hairdo: "crop", hat: "capBack", hatColor: 0xe6e6e6 }, { hair: "black", hairdo: "curly", glasses: 1 }, { hair: "chestnut", hairdo: "quiff", glasses: 2 },
    { hairdo: "bald", hair: "grey", glasses: 1, beard: "goatee" }, { hair: "black", hairdo: "crop", phones: 0xe69223 }, { hair: "grey", hairdo: "crop", hat: "beret", hatColor: 0x262626, beard: "tache" }, { hair: "blond", hairdo: "ponytail", beard: "full" }
  ];
  var BUILDS = [{}, { fat: 0.8 }, { fat: -0.7, tall: 1.05 }, { buff: 0.5 }, { fat: 1.3, tall: 0.97 }, { tall: 0.93 }, { fat: -0.4 }, { fat: 0.4, tall: 1.06 }, { fat: 0.5, tall: 0.94 }];
  var SHOES = [0xe6e6e6, 0x212121, 0x70462d, 0x2f4f4f, 0xbfbfbf, 0x464646, 0xe69223];
  // los forzudos: todos grandes y todos de rojo
  var STRONG = [
    { s: 2, hair: "brown", hairdo: "crop", beard: "full", top: 0xaf2a20, print: "hoops", top2: 0x5d1612, sleeve: 1, legs: 0x2f4f4f, shoe: 0x212121 },
    { s: 1, hairdo: "bald", hair: "black", beard: "long", top: 0xb12225, sleeve: 0, legs: 0x252628, boot: 0x18181a, shoe: 0x18181a, ink: 1 },
    { s: 0, hair: "black", hairdo: "mohawk", mohawk: 0xe3b232, top: 0xb82828, sleeve: 0, legs: 0x545f3a, pockets: 1, boot: 0x1d1d1d, shoe: 0x1d1d1d },
    { s: 5, hair: "black", hairdo: "crop", beard: "goatee", top: 0xbb2227, sleeve: 1, legs: 0x2b3132, hat: "bandana", hatColor: 0x1e1e1e, shoe: 0xe6e6e6 },
    // de circo
    { s: 1, hair: "brown", hairdo: "side", beard: "tache", top: 0xc2282a, print: "hoops", top2: 0xeaeaea, sleeve: 0, legs: 0xc2282a, cut: "short", belt: 0x5a402c, wide: 1, boot: 0x301a18, shoe: 0x301a18, chest: 1 },
    { s: 3, hair: "black", hairdo: "crop", beard: "stubble", top: 0xab1f26, sleeve: 2, puff: 0.022, hood: 2, legs: 0x2b2b2b, shoe: 0xe6e6e6 },
    { s: 6, hair: "black", hairdo: "afro", top: 0xc3272f, sleeve: 1, legs: 0x334a5c, shoe: 0xe6e6e6 },
    // luchador enmascarado
    { s: 3, hairdo: "bald", hat: "mask", hatColor: 0xb82828, hat2: 0xf2f2f2, legs: 0xb82828, cut: "slip", side: 0xf2f2f2, boot: 0xb82828, shoe: 0xb82828 },
    { s: 2, hair: "blond", hairdo: "ponytail", beard: "full", top: 0xb32128, sleeve: 0, legs: 0x474a4e, boot: 0x4a2622, shoe: 0x4a2622, ink: 1 },
    { s: 0, hair: "ginger", hairdo: "crop", beard: "long", top: 0xb82828, print: "checks", top2: 0x48181e, sleeve: 2, legs: 0x334a5c, boot: 0x70462d, shoe: 0x70462d, hat: "beanie", hatColor: 0x343434 },
    { s: 1, hair: "chestnut", hairdo: "shaved", band: 0xf2f2f2, top: 0xb2222a, print: "hoops", top2: 0x1e1e1e, sleeve: 1, legs: 0x1e1e1e, cut: "short", sock: 0xb2222a, sockTop: -0.06, shoe: 0x18181a },
    { s: 4, hair: "black", hairdo: "quiff", top: 0xbd2829, sleeve: 2, puff: 0.014, high: 1, legs: 0xbd2829, side: 0xf2f2f2, shoe: 0xe6e6e6 },
    { s: 7, hair: "black", hairdo: "shaved", beard: "full", top: 0xbb2227, sleeve: 0, legs: 0x1e1e1e, side: 0xbb2227, shoe: 0xe6e6e6 }
  ].map((l, i) => ({ buff: 1, fat: [0.35, 0.6, 0, 0.2, 0.3, 0.5, 0.2, 0.9, 0.3, 0.6, 0.5, 0.4, 0.1][i], ...l }));
  var looks = TRADES.slice();
  for (let i = 0; looks.length < REGULARS; i++) {
    const head = HEADS[i * 7 % HEADS.length], legs = LEGS[i * 5 % LEGS.length];
    const s = (i * 3 + (i >> 3)) % 8, fair = ["blond", "ginger", "chestnut"].includes(head.hair);
    looks.push({ s, shoe: SHOES[i * 4 % SHOES.length], ...TOPS[i % TOPS.length], ...legs, ...head, ...BUILDS[i * 2 % BUILDS.length], ...(s > 3 && fair ? { hair: "black" } : {}) });
  }
  looks.push(...STRONG);
  // Cuadrillas del modo sin fin: de uniforme, y cada una pide pelear de otra manera
  function crew(n, make) {
    return Array.from({ length: n }, (_, i) => looks.push({ s: (i * 5 + 1) % 8, hair: ["black", "brown", "grey", "chestnut"][i % 4], hairdo: ["crop", "shaved", "side", "curly", "bald"][i % 5], beard: [void 0, "stubble", "full", void 0, "tache"][i % 5], ...make(i), ...BUILDS[i * 4 % BUILDS.length] }) - 1);
  }
  var CREWS = [
    // con casco: los golpes flojos no les hacen nada
    { name: "LA OBRA", tip: "¡Llevan casco! Embiste o aplasta", size: 1, looks: crew(8, (i) => ({ top: [0x8e8e8e, 0x7c9bc6, 0x3b5a7a, 0xd8d2c0][i % 4], sleeve: 1 + (i & 1), hem: 1, vest: [0xea6f1d, 0xccd921][i & 1], bands: 0xe4e4e4, legs: [0x3f5070, 0x8b7a5a, 0x3a3f46][i % 3], boot: 0x7a4a2a, shoe: 0x7a4a2a, hat: "helmet", hatColor: [0xf3b41b, 0xf0f0f0, 0xf3b41b, 0x2f7fd0][i % 4] })) },
    // con flotador: salen botando y tumban a los de alrededor
    { name: "LOS DOMINGUEROS", tip: "¡Van con flotador! Úsalos de bolos", size: 1.35, looks: crew(8, (i) => ({ legs: [0x2fa0b0, 0xe0892a, 0x3a5fc0, 0x3c9a4e][i % 4], cut: "short", bare: 1, chest: i & 1, float: [0xe23b34, 0xf2c230, 0x2f9fd8, 0xea6fae][i % 4], glasses: i % 3 === 0 ? 2 : 0, ...(i % 4 === 2 ? { hat: "straw", hatColor: 0xe5d27e } : {}) })) },
    // corredores: caen al primer golpe, pero llegan todos de golpe
    { name: "LA SAN SILVESTRE", tip: "¡Corren mucho y caen pronto!", size: 1.5, speed: 1.45, frail: 1, looks: crew(8, (i) => ({ top: [0xd1f825, 0x2fd0e0, 0xff8a1f, 0xf0f0f0][i % 4], sleeve: 0, hem: 1, dorsal: 1, legs: [0x1c1c1f, 0x22304a][i & 1], cut: i % 3 ? "short" : "slip", sock: 0xf0f0f0, sockTop: -0.28, shoe: [0xf26a2e, 0x35d06a, 0xe8e8e8][i % 3], band: i & 1 ? 0xf2f2f2 : void 0, beard: void 0 })) },
    // gente del campo con buena puntería
    { name: "LA PEDREA", tip: "¡Llueven piedras! Devuélvelas", size: 0.9, stones: 3.4, looks: crew(8, (i) => ({ top: [0xc9ae7d, 0x6d8a4a, 0xa85f3a, 0xe0d8c4][i % 4], print: i & 1 ? "checks" : void 0, top2: 0xf0e8d8, sleeve: 2, legs: [0x4b5a3a, 0x6b5238, 0x3c5a78][i % 3], ...(i & 1 ? {} : { bib: [0x4b5a3a, 0x6b5238, 0x3c5a78][i % 3] }), boot: 0x5a402c, shoe: 0x5a402c, hat: ["straw", "beret", "straw", "cap"][i % 4], hatColor: [0xd9bb62, 0x26262a, 0xe5d27e, 0x4b5a3a][i % 4] })) },
    // solo forzudos
    { name: "EL GIMNASIO", tip: "¡Todos forzudos! Que embistan a los suyos", size: 0.42, strong: 1, looks: [] }
  ];
  // a quien lleva casco se le cae con el primer golpe: la misma persona, a cabeza descubierta
  var HELMETS = ["helmet", "bike", "moto", "fire"];
  for (let i = 0, n = looks.length; i < n; i++) if (HELMETS.includes(looks[i].hat)) {
    looks[i].helmet = 1;
    looks[i].bareheaded = looks.push({ ...looks[i], helmet: 0, hat: void 0, bareheaded: void 0 }) - 1;
  }

  // ---------------------------------------------------------------- los hombres
  var between = (a, b, t) => {
    const part = (s) => round((a >> s & 255) * (1 - t) + (b >> s & 255) * t) << s;
    return part(16) | part(8) | part(0);
  };
  // el tronco de arriba abajo: altura y los dos radios
  var TRUNK = [[-0.1, 0.2, 0.146], [-0.016, 0.208, 0.151], [0.04, 0.209, 0.155], [0.095, 0.203, 0.151], [0.145, 0.192, 0.136], [0.23, 0.18, 0.134], [0.373, 0.218, 0.14], [0.457, 0.242, 0.162], [0.548, 0.242, 0.141], [0.596, 0.198, 0.124], [0.652, 0.086, 0.093]];
  // viste al hombre número who. low: para verlo de lejos, solo lo que cambia la silueta o el color
  function rival(who, low, detail) {
    const L = looks[who], b = new Body(detail), fat = L.fat || 0, buff = L.buff || 0, belly = max(0, fat), lean = 1 + 0.13 * min(0, fat);
    const skin = SKIN[L.s], hair = HAIR[L.hair] || 0x1d1c15, puff = L.puff || 0, side = low ? 6 : 11, round2 = low ? 7 : 16;
    const arm = lean * (1 + 0.28 * buff + 0.13 * belly), leg = lean * (1 + 0.13 * buff + 0.12 * belly);
    const shape = (rows, color, n = side, t = null) => b.shape(rows, color, n, t);
    // un bulto; los menudos no se hacen de lejos
    const o = (x, y, z, w, h, d, color, rx = 0, ry = 0, rz = 0) => {
      const size = max(w, h, d);
      if (low ? size > 0.09 : detail === 1 || size > 0.02) b.oval(x, y, z, w, h, d, color, low ? 6 : size > 0.1 ? 11 : 7, low ? 4 : size > 0.1 ? 6 : 4, rx, ry, rz);
    };
    const thick = (rows, k, more = 0) => rows.map(([y, x, z, ...rest]) => [y, x && x * k + more, z && z * k + more, ...rest]);
    const ring = (y, more = 0) => {
      let i = 1;
      while (i < TRUNK.length - 1 && TRUNK[i][0] < y) i++;
      const p = TRUNK[i - 1], q = TRUNK[i], u = clamp((y - p[0]) / (q[0] - p[0]), 0, 1);
      const pot = exp(-(((y - 0.15) / 0.18) ** 2)) * belly, chest = clamp((y - 0.22) * 5, 0, 1) * buff;
      return [y, (p[1] + (q[1] - p[1]) * u) * lean * (1 + 0.4 * pot + 0.13 * chest) + more, (p[2] + (q[2] - p[2]) * u) * lean * (1 + 0.6 * pot + 0.22 * chest) + more, 0.075 * pot + 0.012 * chest];
    };
    const tube = (y0, y1, more, color, step = low ? 0.16 : 0.058, n = round2) => {
      const rows = [], k = max(1, round((y1 - y0) / step));
      for (let i = 0; i <= k; i++) rows.push(ring(y0 + (y1 - y0) * i / k, typeof more === "function" ? more(i) : more));
      shape(rows, color, n);
    };
    const ahead = (y, more = 0) => {
      const r = ring(y, more);
      return r[2] + r[3];
    };
    const col = (x, z) => round(atan2(z, x) * 16 / TAU);
    const folds = (c) => low ? c : (x, y, z) => tint(c, 1 - 0.1 * sin(y * 32 + x * 9) * sin(x * 38 - z * 19) - 0.4 * abs(x));
    const bareArm = L.ink ? (x, y, z) => sin(y * 34 + x * 30 + who) + sin(z * 41 - y * 15) > 0.35 ? between(skin, 0x253854, 0.62) : skin : skin;
    const jeans = L.legs, shirt = L.top ?? skin, tucked = L.top === void 0 || !L.hem && !puff;
    // la tela de arriba, con su dibujo
    const prints = {
      checks: (x, y, z) => round(y * 17) + col(x, z) & 1 ? shirt : L.top2,
      stripes: (x, y, z) => col(x, z) & 1 ? shirt : L.top2,
      flowers: (x, y, z) => [shirt, shirt, L.top2, L.top3][abs(round(y * 18) * 7 + col(x, z) * 5 + (round(y * 18) >> 1)) % 4],
      paint: (x, y, z) => [shirt, shirt, shirt, L.top2, shirt, L.top3, shirt][abs(round(y * 18) * 3 + col(x, z) * 5) % 7],
      dye: (x, y, z) => [shirt, L.top2, L.top3][floor(30 + sqrt(x * x + (y - 0.36) ** 2) * 17 + 0.3 * col(x, z)) % 3],
      panels: (x, y, z) => abs(x) > 0.15 && abs(z) < 0.11 ? L.top2 : shirt
    };
    // de lejos no se distingue el dibujo: basta con el color que resulta
    const blend = { checks: 0.45, stripes: 0.45, flowers: 0.25, dye: 0.4, paint: 0.12 }[L.print], plain = low && blend ? between(shirt, L.top2, blend) : shirt;
    const cloth = !low && prints[L.print] || folds(plain);
    const opening = (y) => L.neck ? (y > 0.5 ? 0.11 : y > 0.36 ? 0.06 : 0) : 0.1;
    const outside = (x, y, z) => {
      if (L.open !== void 0 && z > 0 && abs(x) < opening(y)) return L.open;
      if (L.bib !== void 0 && (y < 0.17 || z > 0 && abs(x) < 0.13 && y < 0.43 || z < 0 && abs(x) < 0.07 && y < 0.5)) return L.bib;
      if (L.apron !== void 0 && y < 0.42 && z > 0 && abs(x) < 0.19) return L.apron;
      return typeof cloth === "function" ? cloth(x, y, z) : cloth;
    };

    // ---- tronco
    b.core = b.part();
    shape([[-0.13, 0, 0], [-0.075, 0.17 * leg, 0.13 * leg], ring(-0.01), ring(0.05)], jeans, low ? 7 : 12);
    if (L.top === void 0) {
      const fur = L.chest ? between(skin, hair, 0.5) : skin;
      tube(0.045, 0.652, 0, (x, y, z) => z > 0.03 && abs(x) < 0.12 && y > 0.1 && y < 0.56 ? fur : tint(skin, 1 - 0.3 * abs(x)));
      if (!low) for (const s of [-1, 1]) {
        o(s * 0.095 * lean, 0.465, ahead(0.47) - 0.05, 0.094, 0.066, 0.05 + 0.024 * buff, (x, y, z) => L.chest && abs(x) < 0.05 ? fur : tint(skin, 1.03), 0.2, s * 0.35);
        if (buff > 0.6) for (const y of [0.16, 0.25, 0.33]) o(s * 0.042, y, ahead(y) - 0.016, 0.044, 0.04, 0.022, tint(skin, 0.99));
      }
      o(0, 0.13, ahead(0.13), 0.013, 0.016, 6e-3, tint(skin, 0.5));
    } else {
      const quilt = L.print === "quilt" && !low;
      tube(tucked ? 0.03 : L.hem === 2 ? -0.06 : -0.075, 0.652, quilt ? (i) => puff + (i & 1 ? 0.014 : -4e-3) : puff + (tucked ? 0 : 6e-3), outside, quilt ? 0.045 : void 0);
      if (L.print === "hoops") for (let y = low ? 0.06 : 0; y < 0.55; y += low ? 0.17 : 0.1) tube(y, y + (low ? 0.07 : 0.042), puff + 0.011, L.top2, 0.05);
      if (L.print === "buttons") for (const y of [0.24, 0.34, 0.44]) for (const s of [-1, 1]) o(s * 0.055, y, ahead(y, puff + 4e-3), 0.013, 0.013, 8e-3, L.top2);
      if (L.hem === 2) {   // la bata o el albornoz, hasta medio muslo
        const r = ring(0.02, puff + 0.014);
        shape([[-0.42, 0.315 * leg, 0.28 * leg, 0.015], [-0.2, 0.298 * leg, 0.25 * leg, 0.01], [-0.06, 0.262 * leg, 0.205 * leg, 0.01], [0.03, r[1], r[2], r[3]]], (x, y, z) => z > 0 && abs(x) < 0.1 && !L.belt ? tint(L.legs, 0.8) : tint(plain, 0.96), low ? 7 : 14);
      }
    }
    if (L.vest !== void 0) tube(-0.05, 0.6, puff + 0.02, (x, y, z) => z > 0 && abs(x) < (L.trim ? 0.1 : 0.06) ? (L.apron !== void 0 && y < 0.3 ? L.vest : shirt) : L.trim && (z > 0 && abs(x) < 0.16 || y < 0) ? L.trim : L.vest);
    if (L.trim !== void 0 && L.vest === void 0) tube(-0.06, -0.02, puff + 0.016, L.trim);
    if (L.bands !== void 0) for (const y of [0.1, 0.3]) tube(y, y + 0.045, puff + 0.032, L.bands, 0.05);
    if (L.belt !== void 0) tube(0.015, L.wide ? 0.13 : L.hem ? 0.075 : 0.055, puff + (L.hem ? 0.024 : 0.013), L.belt, 0.05);
    if (L.belt !== void 0 && L.hem) for (const s of [-1, 1]) o(s * 0.035, -0.08, ahead(0.04, puff + 0.03), 0.018, 0.11, 0.01, L.belt, 0, 0, s * 0.16);
    if (L.apron !== void 0) o(0, -0.15, 0.15 + 0.05 * belly, 0.215, 0.27, 0.05, L.apron);
    if (L.bib !== void 0) for (const s of [-1, 1]) o(s * 0.1, 0.49, ahead(0.5) - 0.018, 0.022, 0.1, 0.02, L.bib, -0.35);
    if (L.tie !== void 0) {
      const f = (y) => ahead(y, puff + 2e-3);
      shape([[0.17, 0, 0, f(0.17)], [0.21, 0.034, 0.012, f(0.21)], [0.34, 0.03, 0.012, f(0.34)], [0.53, 0.019, 0.012, f(0.53)], [0.575, 0.027, 0.018, f(0.57)], [0.6, 0, 0, f(0.59)]].map(([y, x, z, d]) => [y, x * (low ? 1.5 : 1), z, d]), L.tie, low ? 4 : 7);
    }
    if (L.bow !== void 0) for (const s of [-1, 1]) o(s * 0.036, 0.585, ahead(0.58, puff) + 0.006, 0.038, 0.026, 0.016, L.bow, 0, 0, s * 0.25);
    shape([[0.601, 0.081 + 0.02 * buff, 0.09 + 0.014 * buff], [0.732, 0.082 + 0.012 * buff, 0.092, 0.032]], tint(skin, 0.77));
    if (L.top !== void 0) {
      if (L.high) shape([[0.6, 0.11, 0.115, 6e-3], [0.66, 0.1, 0.112, 0.016], [0.7, 0.096, 0.108, 0.024]], tint(shirt, 0.85), low ? 7 : 12);
      else if (!low) b.oval(0, 0.635, 0.019, 0.123, 0.021, 0.113, L.collar ?? tint(L.open !== void 0 && !L.neck ? L.open : L.open ?? shirt, 0.72), 10, 4, 0.27);
    }
    if (L.hood === 1) o(0, 0.63, -0.1, 0.13, 0.075, 0.085, tint(shirt, 0.86));
    if (L.scarf !== void 0) {
      b.oval(0, 0.66, 0.03, 0.135, 0.05, 0.135, L.scarf, low ? 7 : 12, 5, 0.16);
      o(0.07, 0.47, ahead(0.47, puff) + 0.01, 0.036, 0.16, 0.016, L.scarf, -0.1);
    }
    if (L.pack !== void 0) {
      o(0, 0.35, -0.24 - 0.02 * belly, 0.155, 0.22, 0.11, L.pack);
      o(0, 0.25, -0.34 - 0.02 * belly, 0.1, 0.09, 0.05, tint(L.pack, 0.84));
    }
    if (L.box !== void 0) {   // la mochila cuadrada de los repartos
      const turned = frame(I, 0, 0.36, -0.33, 0, PI / 4), d = b.detail;
      b.detail = 1;
      b.shape([[-0.25, 0, 0], [-0.25, 0.27, 0.27], [0.25, 0.27, 0.27], [0.25, 0, 0]], (x, y) => y > 0.2 || y < -0.2 ? tint(L.box, 0.9) : L.box, 4, turned);
      b.detail = d;
      o(0, 0.36, -0.53, 0.12, 0.09, 0.012, 0xf2f2f2);
    }
    if (L.pack !== void 0 || L.box !== void 0) for (const s of [-1, 1]) o(s * 0.145, 0.44, ahead(0.44, puff) - 0.04, 0.022, 0.15, 0.03, tint(L.pack ?? L.box, 0.7), -0.12, s * 0.5);
    if (L.float !== void 0) {
      const r = ring(0.1), rows = [], n = low ? 5 : 8;
      for (let i = 0; i <= n; i++) {
        const a = -1.9 + 3.8 * i / n;
        rows.push([0.1 + 0.088 * sin(a), r[1] + 0.055 + 0.088 * cos(a), r[2] + 0.055 + 0.088 * cos(a), r[3]]);
      }
      shape(rows, (x, y, z) => floor((atan2(z, x) + PI) * 8 / TAU + 0.01) & 1 ? 0xf2f2f2 : L.float, low ? 8 : 16);
    }
    if (L.camera) {
      const z = ahead(0.3, puff) + 0.03;
      b.oval(0, 0.3, z, 0.07, 0.05, 0.04, 0x1e1e1e, 7, 4);
      o(0, 0.3, z + 0.035, 0.028, 0.028, 0.03, 0x666666);
      for (const s of [-1, 1]) o(s * 0.07, 0.45, ahead(0.45, puff) + 4e-3, 9e-3, 0.13, 8e-3, 0x1e1e1e, -0.1, 0, -s * 0.35);
    }
    if (L.dorsal) o(0, 0.33, ahead(0.33, puff), 0.085, 0.066, 0.014, 0xf2f2f2);

    // ---- cabeza
    b.head = b.part();
    const mask = L.hat === "mask", jaw = L.beard === "stubble" ? between(skin, hair, 0.34) : skin, face = mask ? L.hatColor : skin;
    shape(low ? [[-0.168, 0.045, 0.054, 0.057], [-0.1, 0.1, 0.112, 0.03], [0.04, 0.113, 0.14, 7e-3], [0.12, 0.09, 0.106, -0.012], [0.153, 0, 0]] : [[-0.168, 0.045, 0.054, 0.057], [-0.127, 0.086 + 8e-3 * belly, 0.098, 0.039], [-0.07, 0.104 + 0.01 * belly, 0.12, 0.022], [-0.036, 0.112, 0.131, 0.013], [0.048, 0.112, 0.14, 6e-3], [0.112, 0.1, 0.115, -0.012], [0.153, 0, 0]], (x, y, z) => y < -0.05 && z > -0.03 && !mask ? jaw : L.hairdo === "shaved" && (y > 0.07 || z < -0.02 && y > -0.05) ? between(skin, hair, 0.5) : face);
    if (!low) {
      o(0, -0.045, 0.141, 0.024 + 4e-3 * (who % 3), 0.044, 0.035, face);
      for (const s of [-1, 1]) {
        o(s * 0.109, -0.022, -0.011, 0.023, 0.052, 0.035, face);
        if (mask) o(s * 0.046, -0.016, 0.131, 0.034, 0.026, 0.012, L.hat2, 0, s * 0.3, s * 0.3);
        o(0.05 * s, 1e-3, 0.131, 0.043, 0.012, 0.014, mask ? L.hat2 : L.hairdo === "bald" && !L.hair ? 0x241b15 : tint(hair, 0.9), 0, s * 0.32, s * 0.22);
        o(0.046 * s, -0.019, 0.135, 0.018, 9e-3, 0.012, 0x221916);
      }
      o(0, -0.098, 0.124, 0.044, 9e-3, 0.012, tint(skin, 0.46));
    }
    if (L.beard === "full") b.oval(0, -0.118, 0.052, 0.1, 0.062, 0.098, hair, low ? 6 : 11, low ? 4 : 6, 0.22);
    if (L.beard === "long") {
      b.oval(0, -0.118, 0.052, 0.101, 0.064, 0.099, hair, low ? 6 : 11, low ? 4 : 6, 0.22);
      b.oval(0, -0.215, 0.09, 0.07, 0.13, 0.052, hair, low ? 5 : 9, low ? 4 : 6, 0.08);
    }
    if (L.beard === "goatee") o(0, -0.137, 0.112, 0.038, 0.042, 0.03, hair);
    if (L.beard === "tache" || L.beard === "goatee") for (const s of [-1, 1]) o(s * 0.03, -0.078, 0.138, 0.038, 0.013, 0.016, hair, 0, s * 0.3, -s * (L.beard === "tache" ? 0.22 : 0.5));
    const lens = L.glasses;
    if (lens) for (const s of [-1, 1]) {
      const big = lens === 3 ? 1.5 : lens === 4 ? 1.15 : 1;
      if (lens !== 2) o(s * 0.047, -0.016, 0.139, 0.042 * big, 0.033 * big, 9e-3, lens === 3 ? 0xe6c320 : lens === 4 ? 0xb58a4c : 0x222222, 0, s * 0.28);
      o(s * 0.047, -0.016, lens === 2 ? 0.14 : 0.1425, (lens === 2 ? 0.042 : 0.033) * big, (lens === 2 ? 0.029 : 0.025) * big, 0.01, lens === 2 ? 0x141414 : lens === 3 ? 0x4a8eaa : lens === 4 ? 0xeabd80 : 0xc4d1d9, 0, s * 0.28);
      o(s * 0.108, -8e-3, 0.07, 7e-3, 8e-3, 0.072, lens === 3 ? 0x1e1e1e : 0x222222);
    }
    // el pelo
    const hat = L.hat, cap = ["helmet", "fire", "moto", "bike", "chef", "beanie", "bandana", "mask"].includes(hat), d = L.hairdo;
    if (d !== "bald" && d !== "shaved" && d !== "fringe" && d !== "mohawk" && hat !== "mask" && hat !== "moto") {
      const top = cap ? [[0.057, 0.121, 0.131, -0.011], [0.08, 0, 0, -0.01]] : [[0.057, 0.123, 0.131, -0.011], [0.097, 0.12, 0.143, -6e-3], [0.153, 0.086, 0.096, -0.024], [0.189, 0, 0]];
      shape([[-0.093, 0.099, 0.068, -0.063], [-0.021, 0.121, 0.092, -0.041], ...top], hair);
    }
    if (d === "fringe") shape([[-0.08, 0.1, 0.07, -0.06], [-0.01, 0.122, 0.1, -0.038], [0.04, 0.119, 0.112, -0.03], [0.066, 0.1, 0.1, -0.03]], hair);
    if (!cap && !hat) {
      if (d === "quiff") o(0, 0.15, 0.045, 0.108, 0.064, 0.1, tint(hair, 1.2), -0.3, 0, 0.1);
      if (d === "side") b.oval(0.02, 0.137, 0.03, 0.12, 0.058, 0.108, tint(hair, 1.15), low ? 6 : 10, low ? 3 : 5, -0.2, 0, 0.24);
      if (d === "curly") for (const [x, y, z] of [[0, 0.175, 0], [0.08, 0.14, 0.04], [-0.08, 0.14, 0.04], [0.085, 0.13, -0.06], [-0.085, 0.13, -0.06], [0, 0.14, 0.085], [0, 0.13, -0.11]]) b.oval(x, y, z, 0.066, 0.056, 0.066, tint(hair, 1 + x), low ? 5 : 7, low ? 3 : 4);
      if (d === "afro") b.oval(0, 0.1, -0.035, 0.205, 0.185, 0.19, hair, low ? 7 : 13, low ? 5 : 9);
      if (d === "wild") for (const [x, y, z, r] of [[0.13, 0.07, -0.03, 0.5], [-0.13, 0.07, -0.03, -0.5], [0.07, 0.17, -0.02, 0.2], [-0.07, 0.17, -0.02, -0.2], [0, 0.1, -0.14, 0]]) b.oval(x, y, z, 0.06, 0.1, 0.06, tint(hair, 1.02), low ? 5 : 7, low ? 3 : 4, 0, 0, -r);
      if (d === "bun") o(0, 0.18, -0.1, 0.058, 0.055, 0.058, hair);
    }
    if (d === "ponytail") {
      b.oval(0, 0.03, -0.17, 0.045, 0.05, 0.05, hair, low ? 5 : 7, 4);
      b.oval(0, -0.1, -0.185, 0.038, 0.14, 0.036, hair, low ? 5 : 7, 4, -0.1);
    }
    if (d === "long") shape([[-0.3, 0.085, 0.035, -0.085], [-0.2, 0.13, 0.055, -0.075], [-0.06, 0.137, 0.09, -0.055], [0.05, 0.128, 0.12, -0.025]], hair, low ? 7 : 11);
    if (d === "mohawk") {
      shape([[-0.05, 0.104, 0.09, -0.045], [0.04, 0.116, 0.118, -0.022], [0.1, 0.104, 0.118, -0.014], [0.157, 0, 0]], between(skin, hair, 0.45));
      for (let i = 0; i < 5; i++) b.oval(0, 0.168 - 0.014 * (i - 1.6) ** 2, 0.085 - i * 0.052, 0.022, 0.085, 0.034, tint(L.mohawk, 1 - 0.1 * (i & 1)), low ? 4 : 6, low ? 3 : 4, 0.45 - 0.34 * i);
    }
    if (L.band !== void 0) shape([[0.035, 0.126, 0.147, -4e-3], [0.078, 0.126, 0.147, -6e-3]], L.band, low ? 7 : 12);
    if (L.phones !== void 0) {
      shape([[-0.02, 0.016, 0.02, 0], [0, 0.016, 0.02, 0]], L.phones, 5);
      for (const s of [-1, 1]) b.oval(s * 0.13, -0.015, -0.005, 0.034, 0.062, 0.056, L.phones, 7, 4);
      b.oval(0, 0.06, -0.01, 0.138, 0.15, 0.022, 0x222222, low ? 6 : 12, low ? 4 : 7);
    }
    // y lo que lleve encima
    const c = L.hatColor, n = low ? 7 : 12;
    if (hat === "cap" || hat === "capBack" || hat === "fire") {
      const s = hat === "capBack" ? -1 : 1, up = hat === "fire" ? 0.02 : 0;
      shape([[0.035, 0.13, 0.154], [0.119 + up, 0.126, 0.15], [0.182 + up, 0.087, 0.107], [0.197 + up, 0, 0]], c, n);
      b.oval(0, 0.05, 0.149 * s, 0.112, 0.016, 0.097, hat === "fire" ? L.hat2 : tint(c, 0.86), low ? 6 : 10, 3, 0.13 * s);
      if (hat === "fire") b.oval(0, 0.19, -0.01, 0.022, 0.04, 0.14, L.hat2, 6, 4);
    }
    if (hat === "helmet" || hat === "bike") {
      shape([[0.03, 0.142, 0.17], [0.1, 0.141, 0.168], [0.16, 0.112, 0.134], [0.196, 0.058, 0.07], [0.208, 0, 0]], hat === "bike" ? (x) => abs(x) < 0.05 ? c : L.hat2 : c, n);
      if (hat === "helmet") {
        shape([[0.02, 0.172, 0.215, 0.018], [0.045, 0.14, 0.166]], tint(c, 0.9), n);
        o(0, 0.18, 0, 0.018, 0.034, 0.12, tint(c, 1.08));
      }
    }
    if (hat === "chef") shape([[0.04, 0.128, 0.152], [0.13, 0.13, 0.152], [0.17, 0.168, 0.186], [0.25, 0.184, 0.198], [0.31, 0.15, 0.16], [0.335, 0, 0]], c, n);
    if (hat === "beanie") {
      shape([[0.01, 0.133, 0.155, -4e-3], [0.09, 0.136, 0.158, -6e-3], [0.16, 0.108, 0.126, -0.014], [0.205, 0.055, 0.062, -0.02], [0.218, 0, 0, -0.02]], c, n);
      shape([[0.005, 0.141, 0.164, -4e-3], [0.06, 0.143, 0.166, -4e-3]], tint(c, 0.8), n);
      if (L.hat2 !== void 0) b.oval(0, 0.235, -0.02, 0.046, 0.046, 0.046, L.hat2, 7, 4);
    }
    if (hat === "straw" || hat === "brim" || hat === "bucket") {
      const wide = hat === "bucket" ? 0.2 : hat === "straw" ? 0.3 : 0.27, drop = hat === "bucket" ? 0.05 : 0.014;
      shape([[0.062 - drop, wide, wide * 1.06], [0.075, 0.136, 0.158], [0.14, 0.128, 0.15], [0.19, 0.1, 0.118], [0.205, 0, 0]], c, n + 2);
      if (hat !== "bucket") shape([[0.076, 0.143, 0.165], [0.112, 0.139, 0.161]], tint(c, 0.42), n + 2);
    }
    if (hat === "beret") b.oval(0.02, 0.135, -8e-3, 0.155, 0.048, 0.16, c, low ? 7 : 12, low ? 4 : 6, -0.12, 0, -0.13);
    if (hat === "montera") {
      shape([[0.045, 0.131, 0.152], [0.12, 0.129, 0.148], [0.22, 0.072, 0.088, 6e-3], [0.345, 0, 0, 0.022]], c, n);
      shape([[0.04, 0.137, 0.158], [0.095, 0.137, 0.157]], tint(c, 1.5), n);
    }
    if (hat === "party") {
      shape([[0.12, 0.09, 0.1, -0.01], [0.24, 0.05, 0.055, -0.016], [0.4, 0, 0, -0.03]], (x, y) => y > 0.2 && y < 0.3 ? L.hat2 : c, n);
      b.oval(0, 0.4, -0.03, 0.03, 0.03, 0.03, 0xf2f2f2, 6, 4);
    }
    if (hat === "bandana") {
      shape([[0.025, 0.128, 0.15, -4e-3], [0.1, 0.125, 0.147, -6e-3], [0.155, 0.088, 0.1, -0.02], [0.178, 0, 0, -0.02]], c, n);
      o(0.02, 0, -0.17, 0.035, 0.05, 0.02, c, 0.3);
    }
    if (hat === "moto") {
      b.oval(0, 0.01, 0, 0.168, 0.2, 0.19, (x, y) => abs(x) < 0.05 && y > 0 ? L.hat2 : c, low ? 8 : 14, low ? 6 : 10);
      b.oval(0, 0.012, 0.084, 0.152, 0.07, 0.124, 0x161616, low ? 6 : 12, low ? 4 : 6);
    }
    if (L.hood === 2) shape([[-0.19, 0.12, 0.13, -0.035], [-0.08, 0.15, 0.15, -0.04], [0.05, 0.152, 0.155, -0.04], [0.14, 0.12, 0.13, -0.045], [0.195, 0.04, 0.05, -0.05], [0.205, 0, 0, -0.05]], tint(shirt, 0.92), low ? 7 : 13);

    // ---- brazos y piernas
    b.limbs = [];
    const sleeve = L.top === void 0 ? 0 : L.sleeve, arms = L.arms ?? plain, thighs = L.cut || "long", covered = thighs === "long" || thighs === "flared";
    const trouser = (x, y, z) => tint(jeans, 0.9 + 0.13 * sin(y * 39 + 8 * x));
    if (low) for (const s of [-1, 1]) {
      // de lejos, una sola pieza por hueso y el color según la altura
      const l = { s }, end = covered ? -1 : { short: -0.3, knee: -0.43, slip: -0.1 }[thighs], top = L.sock === void 0 ? -1 : L.sockTop ?? -0.2;
      b.limbs.push(l);
      l.up = b.part();
      shape(thick([[-0.374, 0.061, 0.063], [-0.2, 0.09, 0.098], [-0.1, 0.106, 0.114], [0.05, 0.106, 0.102], [0.105, 0, 0]], arm, sleeve ? puff * 0.7 : 0), (x, y) => sleeve === 2 || sleeve === 1 && y > -0.15 ? arms : skin);
      l.lo = b.part();
      shape(thick([[-0.327, 0.049, 0.048], [-0.1, 0.08, 0.08], [0.068, 0, 0]], arm, sleeve === 2 ? 6e-3 + puff * 0.6 : 0), sleeve === 2 ? tint(arms, 0.93) : skin);
      shape(thick([[-0.444, 0, 0, 0.035], [-0.38, 0.074, 0.075, 0.023], [-0.307, 0.062, 0.059]], L.glove ? 1.55 : 1), L.gloves ?? skin, 5);
      l.thigh = b.part();
      shape(thick(covered ? [[-0.537, 0.07, 0.077], [-0.43, 0.104, 0.11], [-0.12, 0.132, 0.148], [0.077, 0, 0]] : [[-0.537, 0.06, 0.067], [end - 0.02, 0.1, 0.113], [end + 0.02, 0.124, 0.14], [-0.03, 0.128, 0.151], [0.077, 0, 0]], leg), (x, y) => y > end ? jeans : skin);
      l.shin = b.part();
      shape(thick(covered ? [[-0.438, 0.088, 0.086], [-0.3, 0.096, 0.104, -0.01], [-0.1, 0.097, 0.116, -0.024], [0.086, 0, 0]] : [[-0.438, 0.055, 0.061], [-0.28, 0.07, 0.08, -0.01], [-0.1, 0.083, 0.096, -0.022], [0.07, 0, 0]], leg, L.boot === void 0 ? 0 : 6e-3), (x, y) => L.boot !== void 0 && y < -0.25 ? L.boot : covered ? jeans : y < top + 0.01 ? L.sock : skin);
      l.shoe = b.part();
      shape([[-0.128, 0.085, 0.16, 0.069], [-0.05, 0.086, 0.158, 0.062], [0.051, 0.078, 0.09]], L.bare ? skin : L.shoe ?? 0x292321);
    }
    else for (const s of [-1, 1]) {
      const l = { s };
      b.limbs.push(l);
      l.up = b.part();
      shape(thick([[-0.374, 0.06, 0.062], [-0.295, 0.075, 0.078], [-0.142, 0.092, 0.1], [-0.021, 0.089, 0.092]], arm, sleeve === 2 ? puff * 0.8 : 0), sleeve === 2 ? arms : bareArm);
      if (sleeve) shape(thick([[-0.19, 0.102, 0.113], [-0.126, 0.109, 0.114], [-9e-3, 0.11, 0.122], [0.062, 0.104, 0.099], [0.105, 0, 0]], arm, puff * 0.7), L.print === "checks" ? (x, y) => round(y * 18) & 1 ? shirt : L.top2 : arms);
      else shape(thick([[-0.17, 0.088, 0.096], [-0.09, 0.103, 0.11], [0, 0.106, 0.116], [0.06, 0.098, 0.094], [0.1, 0, 0]], arm), bareArm);
      if (L.print === "hoops" && sleeve) for (const y of sleeve === 2 ? [-0.3, -0.2, -0.1] : [-0.16, -0.07]) shape(thick([[y, 0.1, 0.108], [y + 0.04, 0.108, 0.116]], arm, 8e-3), L.top2);
      l.lo = b.part();
      shape(thick([[-0.327, 0.049, 0.048], [-0.176, 0.062, 0.07], [-0.093, 0.081, 0.082], [2e-3, 0.069, 0.061], [0.068, 0, 0]], arm, sleeve === 2 ? 6e-3 + puff * 0.6 : 0), sleeve === 2 ? tint(arms, 0.93) : bareArm);
      if (L.elbow !== void 0) o(0, 0, -0.06, 0.05, 0.07, 0.04, L.elbow);
      if (L.print === "hoops" && sleeve === 2) for (const y of [-0.29, -0.19, -0.09]) shape(thick([[y, 0.066, 0.068], [y + 0.04, 0.072, 0.074]], arm, 0.014), L.top2);
      const hand = L.gloves ?? skin, fist = L.glove ? 1.55 : 1;
      o(0, -0.356 - 0.03 * (fist - 1), 0.016, 0.068 * fist, 0.096 * fist, 0.073 * fist, hand);
      o(-s * 0.041 * fist, -0.329, 0.062 * fist, 0.035 * fist, 0.057 * fist, 0.032 * fist, hand);
      l.thigh = b.part();
      const full = [[-0.537, 0.064, 0.071], [-0.449, 0.102, 0.108], [-0.278, 0.113, 0.131], [-0.122, 0.132, 0.148], [-0.026, 0.127, 0.151], [0.077, 0, 0]];
      if (covered) shape(thick(full, leg), L.torn ? (x, y, z) => y < -0.4 && z > 0.03 ? skin : jeans : jeans);
      else {
        const end = { short: -0.3, knee: -0.43, slip: -0.1 }[thighs], flare = thighs === "slip" ? 4e-3 : 0.02;
        shape(thick([[-0.537, 0.058, 0.066], [-0.449, 0.083, 0.09], [-0.278, 0.1, 0.116], [-0.122, 0.12, 0.137], [-0.02, 0.118, 0.14], [0.06, 0, 0]], leg), skin);
        shape(thick([[end, thighs === "knee" ? 0.108 : 0.118, thighs === "knee" ? 0.12 : 0.136], [end * 0.55, 0.126, 0.144], [-0.026, 0.127, 0.151], [0.077, 0, 0]], leg, flare * 0.8), jeans);
      }
      if (L.pockets) o(0.1 * s * leg, -0.26, 0.01, 0.03, 0.085, 0.085, tint(jeans, 1.12));
      const stripe = L.side !== void 0;
      if (stripe) o(s * 0.122 * leg, thighs === "slip" ? -0.05 : -0.2, 0, 0.02, thighs === "slip" ? 0.07 : 0.22, 0.03, L.side, 0, 0, s * 0.04);
      l.shin = b.part();
      if (covered) {
        const wide = thighs === "flared" ? 0.045 : 0;
        shape(thick([[-0.438, 0.087 + wide, 0.084 + wide], [-0.373, 0.092 + wide * 0.8, 0.099 + wide * 0.8], [-0.185, 0.101, 0.116, -0.024], [-0.107, 0.097, 0.116, -0.024], [0.024, 0.103, 0.108], [0.086, 0, 0]], leg), L.torn ? (x, y, z) => y > -0.05 && z > 0.05 ? skin : trouser(x, y, z) : trouser);
        if (stripe) o(s * 0.1 * leg, -0.2, -0.015, 0.018, 0.22, 0.026, L.side);
      } else {
        shape(thick([[-0.438, 0.05, 0.056], [-0.34, 0.056, 0.064, -4e-3], [-0.2, 0.078, 0.092, -0.024], [-0.1, 0.082, 0.095, -0.022], [0.024, 0.08, 0.087], [0.07, 0, 0]], leg), skin);
        if (L.sock !== void 0) {
          const t = L.sockTop ?? -0.2, r = t > -0.25 ? 0.088 : 0.07;
          shape(thick([[-0.438, 0.057, 0.063], [-0.32, 0.066, 0.074, -6e-3], ...(t > -0.25 ? [[-0.2, 0.086, 0.1, -0.024]] : []), [t, r, r * 1.14, -0.02]], leg), L.sock);
        }
      }
      if (L.ankle !== void 0) shape(thick([[-0.3, 0.1, 0.11, -0.014], [-0.25, 0.104, 0.115, -0.018]], leg, 6e-3), L.ankle);
      if (L.boot !== void 0) shape(thick([[-0.44, 0.088, 0.1], [-0.33, 0.094, 0.104, -6e-3], [covered ? -0.27 : -0.2, 0.1, 0.113, -0.018]], leg, 0.01), L.boot);
      l.shoe = b.part();
      if (L.bare) {
        shape([[-0.128, 0.07, 0.135, 0.06], [-0.075, 0.072, 0.14, 0.055], [-0.014, 0.06, 0.1, 0.03], [0.051, 0.05, 0.06]], skin);
        for (let i = 0; i < 4; i++) o((i - 1.5) * 0.033, -0.1, 0.195 - 8e-3 * abs(i - (s > 0 ? 0 : 3)), 0.02, 0.022, 0.03, tint(skin, 1.05));
      } else {
        shape([[-0.128, 0.085, 0.155, 0.069], [-0.065, 0.087, 0.163, 0.065], [-0.014, 0.083, 0.137, 0.051], [0.051, 0.078, 0.09]], L.shoe ?? 0x292321);
        o(0, -0.107, 0.077, 0.089, 0.044, 0.17, L.shoe > 1e7 || who % 4 === 1 ? 0xc8c8c8 : 0x161512);
      }
    }
    return b.finish();
  }
  function poseRival(b, e, t) {
    const k = e.id * 21.43, phase = e.step, run = min(1, e.move * 0.36), idle = sin(t * 3.1 + k);
    const wind = e.wind ? sin(0.48 + 1.18 * (1 - e.wind / e.windDuration)) : 0;
    const punch = e.punch ? sin(PI * (e.punch / 0.275) ** 1.68) : 0;
    const cast = e.cast ? smooth((0.62 - e.cast) / 0.36) : 0;   // levanta la piedra
    const crouch = e.aim ? 1 : 0, tackle = e.run > 0 ? 1 : 0;   // forzudo: se agacha y embiste
    const cling = e.latched ? 1 : 0, high = cling && e.y > 0.4 ? 1 : 0, busy = max(cast, crouch, tackle, cling);   // colgado del gorila
    const prone = e.prone && !e.dead ? smooth((1.25 - e.stun) * 5) * smooth(e.stun * 3) : 0;   // de bruces, tras fallar la embestida
    const dead = e.dead || e.carried, air = dead ? 1 : e.stun ? min(1, e.stun * 4) : 0;
    const down = e.landed ? 1 : 0, swing = sin(phase) * run * (1 - air), wobble = cos(phase * 2) * run;
    const slump = clamp((e.flight - 0.295) * 1.55, 0, 1) * air;
    let y = 1 + 0.017 * idle - 0.026 * (1 + sin(k)) * (1 - run) + run * (-0.036 - 0.079 * cos(phase * 2)) - 0.081 * wind - 0.101 * punch;
    let a = e.angle + 0.17 * idle * (1 - run) * (1 - air), rx = 0.05 * run, rz = 0.022 * swing;
    if (air) {
      const kick = e.flip || -1;
      const near = clamp((e.flight - 0.385) * 3.2, 0, 1);
      if (e.carried) {
        rx = e.tilt;
        rz = e.roll;
        a = e.twist;
        y = 0;
      } else if (e.landed) {
        rx = kick * 1.54;
        rz = 0.065 * sin(k);
        a = e.restAngle;
        y = 0.142;
      } else if (dead) {
        const blend = clamp(e.y * 1.65, 0, 1);
        rx = kick * (1.55 * near + (1 - near) * min(1.34, e.flight * 4.4) + blend * e.flight * e.spin);
        rz = cos(k) * e.flight * 4 * blend;
        a += e.spin * e.flight * 0.56 * (1 - near) + near * (e.restAngle - e.angle);
        y = 0.185 + 0.84 * max(0, 1 - e.flight * 2.9);
      } else {
        rx = -air * 0.47 * (1 - prone) + 1.47 * prone;
        y -= air * 0.09 + prone * 0.77;
      }
    } else if (busy) {
      rx += 0.5 * crouch + 0.6 * tackle - 0.16 * cast + cling * (high ? 0.3 : -0.2 + 0.07 * sin(t * 13 + k));
      y -= 0.2 * crouch + 0.1 * tackle;
      a += cling * 0.12 * sin(t * 11 + k);
    }
    const r = frame(I, 0, y, 0, rx, a, rz);
    let core = frame(r, 0, 0, 0, (1 - air) * (0.056 + 0.18 * run + 0.037 * cos(k) + 0.21 * punch - 0.16 * wind + 0.016 * idle) + air * (1 - down) * 0.27, 0.311 * swing + 0.73 * wind - 0.827 * punch + 0.5 * cast + 0.17 * idle * (1 - air), 0.06 * swing - 0.14 * wind);
    let bones = b.bones;
    bones[b.core] = core;
    bones[b.head] = frame(core, 0, 0.799, 0.041, 0.046 - 0.125 * run - 0.18 * air, -0.175 * swing - 0.46 * wind + 0.57 * punch + 0.062 * idle);
    for (let l of b.limbs) {
      let s = l.s, kick = s * swing, front = s === 1 ? 1 : 0, spin = air * sin(k + s + e.flight * 6);
      let rot = frame(core, 0.223 * s, 0.528, 6e-3, 0, -s * 0.174 * (1 - down), 0);
      const guard = e.active ? 0.7 : 0.13 + (1 + cos(k + s * 0.72)) * 0.163;
      let up = -0.069 + 0.16 * sin(k + s * 0.45 + t * 1.3) + 0.93 * kick - guard * 0.31 - (1 - front) * 0.36 * wind + front * wind * 0.68 - (front * 1.67 + (1 - front) * 0.18) * punch;
      let fore = -0.34 + 0.227 * cos(k - s * 0.5 + t * 1.25) - 0.72 * run - 0.31 * kick - guard * 0.97 - 1.11 * wind + 1.064 * front * punch - 0.53 * (1 - front) * punch;
      if (busy && !air) {
        const arm = front * cast, both = max(crouch, tackle, cling);
        up = up * (1 - max(arm, both)) - 2.85 * arm + crouch * 0.75 - tackle * 1.5 - cling * (high ? 2.25 : 1.62 + 0.1 * sin(t * 12 + k + s));
        fore = fore * (1 - max(arm, both)) - 0.7 * arm - crouch * 1.25 - tackle * 0.35 - cling * (high ? 0.55 : 0.28);
      }
      bones[l.up] = frame(rot, 0, 0, 0, up * (1 - air) + (-0.96 * air + spin * 1.25) * (1 - down), 0.04 * s, s * (down ? 0.19 + 1.94 * (0.5 + 0.5 * cos(k * 1.4 + s * 2.9)) ** 2 : 0.143 + 0.075 * idle + 0.08 * cos(k + s) + 0.17 * wind + air * (0.82 + 0.59 * sin(k + s * 3.81)) + 0.47 * slump));
      bones[l.lo] = frame(bones[l.up], 0, -0.331, 0, fore * (1 - air) - air * (1 - down) * (0.64 + 0.54 * spin), -s * 0.2, -s * (down ? 0.8 * cos(k + s * 1.83) : 0.116 + 0.25 * wind + 0.19 * guard));
      const hang = high * (0.5 + 0.28 * sin(t * 9 + k + s * 1.4));
      const thigh = -0.9 * hang - 0.55 * crouch * (front ? 1 : -0.3) + (-0.206 - 0.81 * kick - 0.2 * (1 - run) * s * cos(k) - 0.43 * front * wind - 0.41 * front * punch) * (1 - air);
      bones[l.thigh] = frame(r, 0.106 * s, -8e-3, 0, thigh + air * (1 - down) * (-0.51 + 0.7 * spin), 0, s * (0.091 + 0.121 * (1 - run) + 0.18 * air * (1 + 0.78 * sin(k + s))));
      let bent = max(0, -cos(phase) * s) * run;
      bones[l.shin] = frame(bones[l.thigh], 0, -0.457, 0, (0.39 + 1.12 * bent + 1.3 * hang + 0.5 * crouch) * (1 - air) + air * (1 - down) * (0.64 - 0.38 * spin), 0, -s * (0.076 + down * 0.27 * sin(k + s)));
      bones[l.shoe] = frame(bones[l.shin], 0, -0.408, 0, -0.204 - 0.38 * bent + 0.28 * kick, s * 0.13);
      if (!air && !high) {
        let step = clamp(0.104 - bones[l.shoe][7], -0.047, 0.162);
        bones[l.shoe][7] += step;
        bones[l.shin][7] += step * 0.69;
      }
    }
  }
  // la mano buena, para saber dónde va la piedra
  function palm(b) {
    return pt(b.bones[b.limbs[1].lo], 0.02, -0.42, 0.09);
  }

  // ---------------------------------------------------------------- piedras, plátanos y cascos
  var helmets = {};
  function makeHelmet(color, kind) {
    const key = kind + color;
    if (helmets[key]) return helmets[key];
    const b = new Body();
    b.core = b.part();
    const round2 = kind === "moto" ? [[-0.19, 0.1, 0.11], [-0.1, 0.165, 0.18], [0.02, 0.17, 0.19], [0.13, 0.12, 0.14], [0.2, 0, 0]] : [[-0.09, 0.142, 0.17], [-0.02, 0.141, 0.168], [0.04, 0.112, 0.134], [0.076, 0.058, 0.07], [0.088, 0, 0]];
    b.shape(round2, color, 11);
    if (kind === "helmet" || kind === "fire") b.shape([[-0.1, 0.172, 0.215, 0.018], [-0.075, 0.14, 0.166]], tint(color, 0.9), 11);
    b.shape([[-0.088, 0, 0], [-0.0879, 0.135, 0.16]].reverse(), 0x2a2622, 11);
    return helmets[key] = b.finish();
  }
  function makeStone() {
    const b = new Body();
    b.core = b.part();
    b.shape([[-0.5, 0, 0], [-0.43, 0.27, 0.24, 0.02], [-0.16, 0.5, 0.44, -0.03, 0.03], [0.14, 0.46, 0.5, 0.04, -0.03], [0.37, 0.28, 0.27, -0.02, 0.05], [0.46, 0, 0]], (x, y, z) => tint(9143151, 0.82 + 0.2 * sin(x * 9 + y * 7) * cos(z * 8)), 8);
    return b.finish();
  }
  function makeFruit() {
    const b = new Body();
    b.core = b.part();
    for (let i = 0; i < 4; i++) {
      const rows = [], n = 9;
      for (let j = 0; j <= n; j++) {
        const u = j / n, r = j === 0 || j === n ? 0 : 0.105 * min(1, sin(PI * (u * 0.9 + 0.05)) * 1.25 + 0.12);
        rows.push([0.44 - u * 0.92, r, r * 1.08, 0.5 * sin(PI * u * 0.97) - 0.1 * u, 0, u < 0.1 || u > 0.93 ? 0.34 : 0.92 + 0.12 * sin(u * PI)]);
      }
      b.shape(rows.reverse(), (x, y) => y > 0.37 ? 7755264 : 16699939, 7, frame(I, 0, 0, 0, -0.25 + (i % 2) * 0.14, (i - 1.5) * 0.3, 0));
    }
    b.oval(0, 0.5, 0.02, 0.1, 0.13, 0.1, 6044184, 7, 5);
    return b.finish();
  }

  // ---------------------------------------------------------------- el claro y la selva
  var pack = (r, g, b) => 4278190080 | min(255, b) << 16 | min(255, g) << 8 | min(255, r);
  function mix(a, b, t) {
    const u = 256 - t;
    return 4278190080 | (a & 16711935) * u + (b & 16711935) * t >>> 8 & 16711935 | (a & 65280) * u + (b & 65280) * t >>> 8 & 65280;
  }
  function light(a, x) {
    return 4278190080 | (a & 16711935) * x >>> 8 & 16711935 | (a & 65280) * x >>> 8 & 65280;
  }
  var scale = 32;
  var diam = 64;
  var N = diam * scale;
  var edge = 28;
  var clamp8 = (t) => t < 0 ? 0 : t > 255 ? 255 : t | 0;
  function noise(x, z) {
    return sin(0.8 * x - z * 0.3) + 0.85 * cos(0.69 * z + 0.44 * x) + 0.7 * sin(x * 1.35 + z * 1.62) + 0.36 * cos(z * 3.71 - x * 2.48);
  }
  function shade(x, z, r, n) {
    return clamp(1 - clamp((r - 12 + n * 1.99) / 8, 0, 1) * 0.39 - clamp((r + n * 0.84 - 22) / 4.3, 0, 1) * 0.31, 0.245, 1);
  }
  function localSun(x, z) {
    return shade(x, z, sqrt(x * x + z * z), noise(x, z));
  }
  function mirror(x) {
    const v = abs(x);
    return (v < 14 ? x : Math.sign(x) * (10.5 + abs((v - 14) % 7 - 3.5))) / 28 + 0.5;
  }
  // Preparar el suelo son cuatro millones de puntos: se hace a ratos de pocos milisegundos para no congelar la portada.
  // Si ya has pulsado Jugar, sin tantas pausas
  var pace = { slice: 12 };
  async function landscape(tex, jungle) {
    let clock = performance.now();
    const breathe = () => new Promise((done) => setTimeout(done)).then(() => clock = performance.now());
    const map = new Uint32Array(N * N);
    let s = 48589;
    const rand3 = () => (s = Math.imul(s, 1664525) + 1013904223 >>> 0) / 4294967296;
    const grass = [];
    const { w, h, data } = tex;
    for (let j = 0, k = 0; j < N; j++) for (let i = (performance.now() - clock > pace.slice && await breathe(), 0); i < N; i++, k++) {
      const x = (i - N * 0.5) / scale, z = (j - N * 0.5) / scale, r = sqrt(x * x + z * z);
      if (r > 29) continue;
      let n = noise(x, z);
      let u = mirror(x + clamp(abs(x) - 12, 0, 1) * n * 0.47) * (w - 1), v = mirror(z + clamp(abs(z) - 12, 0, 1) * n * 0.62) * (h - 1);
      let index = (v | 0) * w + (u | 0), a = data[index];
      let detail = (a & 255) - (a >> 8 & 255);
      let sun = shade(x, z, r, n);
      let lum = sun * (0.93 + 0.061 * rand3() + 0.042 * n);
      let red = (a & 255) * lum + 6, green = (a >> 8 & 255) * lum + 7, blue = (a >> 16 & 255) * lum + 7;
      if (detail < 12) {
        green = green * 1.026;
        blue += 4;
      }
      map[k] = pack(red, green, blue);
      if (detail < 14 && r > 4 && rand3() < (r > 17 ? 55e-4 : 16e-4) && green > 43) {
        grass.push({ x, z, h: (0.036 + rand3() * 0.16) * (r > 22 ? 4.6 : r > 18 ? 2 : 1), bright: pack(red * 1.14 + 12, green * 1.14 + 11, blue * 1.11), dark: pack(red * 0.71, green * 0.79, blue * 0.61) });
      }
    }
    let mips = [map];
    for (let n = N; n > 256; n >>= 1) {
      const orig = mips.at(-1), small = new Uint32Array(n * n / 4);
      for (let j = 0, k = 0; j < n; j += 2) for (let i = (performance.now() - clock > pace.slice && await breathe(), 0); i < n; i += 2, k++) {
        let m = j * n + i;
        small[k] = mix(mix(orig[m], orig[m + 1], 128), mix(orig[m + n], orig[m + n + 1], 128), 128);
      }
      mips.push(small);
    }
    const jw = jungle.w, jh = jungle.h, band = jw >> 4, wj = jw - band;
    const leaves = new Uint32Array(wj * jh);
    for (let j = 0, k = 0; j < jh; j++) for (let i = (performance.now() - clock > pace.slice && await breathe(), 0); i < wj; i++, k++) {
      let idx = j * jw + i, a = jungle.data[idx];
      if (i < band) a = mix(jungle.data[idx + wj], a, i * 256 / band | 0);
      leaves[k] = pack((a & 255) * 0.91 + 8, (a >> 8 & 255) * 0.93 + 10, (a >> 16 & 255) * 0.89 + 9);
    }
    return { mips, leaves, jh, jw: wj, grass };
  }
  function location(c, x, z, y = 0) {
    const X = x - c.x, Z = z - c.z, Y = c.y - y, L = X * c.sin - Z * c.cos;
    return { x: X * c.cos + Z * c.sin, v: Y * c.cp - L * c.sp, d: L * c.cp + Y * c.sp };
  }
  function project(c, x, z, y = 0) {
    const a = location(c, x, z, y), k = c.f / max(0.1, a.d);
    return { x: c.cx + a.x * k, y: c.cy + a.v * k, s: k, d: a.d };
  }
  // mezcla la bruma de la distancia con el color de la hora; devuelve el color y cuánto
  var veil = { color: 0, amount: 0 };
  function veiled(r, g, b, haze, tone) {
    const h = haze / 256 * (1 - tone.a), a = h + tone.a;
    if (a < 0.004) {
      veil.amount = 0;
      return veil;
    }
    veil.color = pack((r * h + tone.r * tone.a) / a, (g * h + tone.g * tone.a) / a, (b * h + tone.b * tone.a) / a);
    veil.amount = a * 256 | 0;
    return veil;
  }
  var wall;
  function terrain(screen, c, scene, tone, ease) {
    let W = screen.w, H = screen.h, buf = screen.words;
    const { sin: sv, cos: av, sp, cp, x: ox, z: oz, y: height, cx, cy, f } = c;
    const { leaves, jh, jw, mips } = scene;
    const minY = clamp(cy - sp / cp * f, 0, H) | 0;
    // La selva, al fondo: cada columna tiene su distancia y su trozo de foto, y se pinta por filas, que es como mejor lee la memoria
    if (!wall || wall.w !== W) wall = { w: W, foot: new Int32Array(W), step: new Float32Array(W), den: new Float32Array(W), col: new Int32Array(W), color: new Uint32Array(W), haze: new Int32Array(W) };
    const { foot, step: steps, den: dens, col: cols, color: colors, haze: hazes } = wall, row = jh * 0.986, taper = sp / max(f, 1);
    let low = 0;
    for (let x = 0; x < W; x++) {
      let a = (x - cx) / f, s = a * cp, b = a * height * sp;
      let dx = sv + s * av, dz = -av + s * sv, u = ox + av * b, v = oz + sv * b;
      let A = dx * dx + dz * dz, B = dx * u + dz * v, C = u * u + v * v - edge * edge;
      let len = (-B + sqrt(max(0, B * B - A * C))) / A;
      let depth = cp * len + sp * height;
      let floorY = min(H, Math.ceil(cy + f * (height * cp - len * sp) / max(depth, 0.05)) + 2);
      let azimuth = atan2(u + dx * len, -(v + dz * len));
      const haze = veiled(175, 177, 135, clamp8((len - 10) * 0.81), tone);
      foot[x] = floorY;
      steps[x] = jh * depth / (f * 19.58) * cp;
      dens[x] = cp - (floorY - cy) / f * sp;
      cols[x] = (azimuth / TAU + 1.12) * jw * 3 % jw | 0;
      colors[x] = haze.color;
      hazes[x] = haze.amount;
      if (floorY > low) low = floorY;
    }
    const skip = ease.wall;
    for (let j = 0; j < low; j++) for (let x = 0, k = j * W; x < W; x += skip, k += skip) {
      const q = foot[x] - j;
      if (q <= 0) continue;
      let line = row - q * steps[x] / (dens[x] + q * taper) | 0;
      if (line < 0) line = -line;
      if (line >= jh) line %= jh;
      const value = mix(leaves[line * jw + cols[x]], colors[x], hazes[x]);
      buf[k] = value;
      if (skip === 2) buf[k + 1] = value;
    }
    for (let j = minY; j < H; j++) {
      const v = (j - cy) / f, den = sp + cp * v;
      if (den <= 1e-5) continue;
      const d = height / den, L = (d - height * sp) / cp, ds = d / f;
      const along = ox * sv - oz * av + L;
      if (abs(along) > edge) continue;
      let span = sqrt(edge * edge - along * along), offset = ox * av + oz * sv;
      let first = max(0, Math.ceil(cx + (-span - offset) / ds)), last2 = min(W - 1, floor(cx + (span - offset) / ds));
      if (first > last2) continue;
      let level = ds * scale * max(1, d / height * 0.74);
      let mip = level > 7 ? 3 : level > 3.32 ? 2 : level > 1.65 ? 1 : 0;
      let map = mips[mip], n = N >> mip, res = scale >> mip, slope = (first - cx) * ds;
      let u = (ox + L * sv + slope * av + 32) * res, vv = (oz - L * av + slope * sv + 32) * res;
      let du = ds * av * res, dv = ds * sv * res, k = j * W + first;
      const { color: hazeColor, amount: haze } = veiled(162, 166, 133, clamp8((d - 13) * 0.67), tone);
      // de cerca la textura va muy ampliada: se calcula un punto de cada dos y el de en medio es la media
      const near = level < ease.ground, inc = near ? 2 : 1;
      if (near) {
        du *= 2;
        dv *= 2;
      }
      let before = -1;
      for (let x = first; x <= last2; x += inc, k += inc, u += du, vv += dv) {
        let i = (vv | 0) * n + (u | 0), fx = u * 256 & 255, fy = vv * 256 & 255;
        let a = mix(map[i], map[i + 1], fx), b = mix(map[i + n], map[i + n + 1], fx);
        let value = mix(a, b, fy);
        if (haze) value = mix(value, hazeColor, haze);
        buf[k] = value;
        if (near) {
          if (before !== -1) buf[k - 1] = 4278190080 | ((value & 16711422) >>> 1) + ((before & 16711422) >>> 1);
          before = value;
          if (x === last2 - 1) buf[k + 1] = value;
        }
      }
    }
    const dusk = pack(tone.r, tone.g, tone.b), dark = tone.a * 256 | 0;
    for (let g of scene.grass) {
      const X = g.x - ox, Z = g.z - oz, L = X * sv - Z * av;
      if (L < 0.4) continue;
      let s = f / (L * cp + height * sp), x = cx + (X * av + Z * sv) * s | 0;
      if (x < 0 || x >= W) continue;
      let y = cy + (height * cp - L * sp) * s | 0, l = s * g.h | 0;
      if (y - l >= H || y < 0 || l < 1) continue;
      for (let i = 0; i < 3; i++) {
        let wind = i === 1 ? 0.021 : i === 0 ? -0.47 : 0.38;
        for (let j = 0; j < l; j++) {
          let xx = x + (wind * j | 0), k = (y - j) * W + xx;
          if (xx >= 0 && xx < W && k >= 0 && k < buf.length) {
            let value = j > l * 0.5 ? g.bright : g.dark;
            if (dark) value = mix(value, dusk, dark);
            buf[k] = value;
            if (l > 7 && j < l * 0.72) buf[k + 1] = value;
          }
        }
      }
    }
  }
  // señales en el suelo, debajo de la gente. test(x, z) recibe la distancia al centro y dice cuánto color poner, de 0 a 255
  function mark(screen, c, x, z, radius, color, test) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < 10; i++) {
      const p = project(c, x + sin(i * TAU / 10) * radius * 1.08, z + cos(i * TAU / 10) * radius * 1.08);
      if (p.d < 1) return;
      x0 = min(x0, p.x);
      x1 = max(x1, p.x);
      y0 = min(y0, p.y);
      y1 = max(y1, p.y);
    }
    const W = screen.w, buf = screen.words;
    x0 = max(0, floor(x0));
    x1 = min(W - 1, Math.ceil(x1));
    y1 = min(screen.h - 1, Math.ceil(y1));
    for (let j = max(0, floor(y0)); j <= y1; j++) {
      const v = (j - c.cy) / c.f, den = c.sp + c.cp * v;
      if (den <= 1e-4) continue;
      const d = c.y / den, L = (d - c.y * c.sp) / c.cp, ds = d / c.f, s = (x0 - c.cx) * ds;
      let wx = c.x + L * c.sin + s * c.cos - x, wz = c.z - L * c.cos + s * c.sin - z;
      for (let i = x0, k = j * W + x0; i <= x1; i++, k++, wx += ds * c.cos, wz += ds * c.sin) {
        const a = test(wx, wz);
        if (a > 1) buf[k] = mix(buf[k], color, a | 0);
      }
    }
  }
  var Shadows = class {
    constructor(w, h) {
      this.w = w;
      this.h = h;
      this.mask = new Uint8Array(w * h);
    }
    clear() {
      this.mask.fill(0);
    }
    ellipse(x, y, rx, ry, alpha, soft = 0.19) {
      const W = this.w, H = this.h, mask = this.mask;
      if (rx < 0.4 || ry < 0.22) return;
      let lx = max(0, Math.ceil(x - rx)), hx = min(W - 1, floor(x + rx));
      let iy = 1 / (ry * ry), ix = 1 / (rx * rx);
      let a = max(0, Math.ceil(y - ry)), b = min(H - 1, floor(y + ry));
      for (let j = a; j <= b; j++) {
        let yy = 1 - (j - y) * (j - y) * iy, k = j * W + lx;
        for (let i = lx; i <= hx; i++, k++) {
          let u = yy - (i - x) * (i - x) * ix;
          if (u > 0) {
            let opacity = alpha * min(1, u / soft);
            if (opacity > mask[k]) mask[k] = opacity;
          }
        }
      }
    }
    cast(c, x, z, y, w, a) {
      const p = project(c, x + 0.619 * y, z + 0.49 * y);
      let r = w * p.s;
      this.ellipse(p.x, p.y, r, r * clamp(c.y / p.d, 0.19, 0.95), a, 0.18 + min(0.6, y * 0.072));
    }
    character(c, body, e, unit, ape, simple) {
      const sun = localSun(e.x, e.z);
      const a = clamp((200 * sun + 33) / (1 + e.y * 0.15), 52, 191);
      let p = project(c, e.x, e.z);
      if (p.d < 0.4) return;
      let w = (ape ? 1.94 : e.landed ? 1.12 : 0.535) * unit * p.s;
      this.ellipse(p.x, p.y, w, w * clamp(c.y / p.d, 0.22, 0.93), 215 / (1 + e.y * 3), 1);
      if (simple) {   // a lo lejos basta con la sombra del cuerpo
        for (let h = 0.3; h < 1.8; h += 0.3) this.cast(c, e.x, e.z, e.y + h * unit, 0.2 * unit, a);
        return;
      }
      for (let j = 0; j < body.bones.length; j++) {
        const m = body.bones[j], t = ape ? (j - 3) % 6 : (j - 2) % 5;
        let radius, len;
        if (ape) {
          if (j === 0) {
            radius = 1.04;
            len = -1.52;
          } else if (j === 1) {
            radius = 0.69;
            len = -0.42;
          } else if (j === 2) continue;
          else {
            radius = [0.61, 0.56, 0.45, 0.51, 0.33, 0.31][t];
            len = [1.17, 1.31, 0.24, 0.89, 0.53, 0.26][t];
          }
        } else {
          if (j === 0) {
            radius = 0.249;
            len = -0.52;
          } else if (j === 1) {
            radius = 0.157;
            len = 0;
          } else {
            radius = [0.107, 0.09, 0.13, 0.119, 0.1][t];
            len = [0.331, 0.365, 0.454, 0.403, 0.096][t];
          }
        }
        const n = 1 + Math.ceil(abs(len) / (radius * 1.42));
        for (let i = 0; i < n; i++) {
          let h = n === 1 ? 0 : len * i / (n - 1);
          let x = e.x + (m[3] - m[1] * h) * unit, y = max(0.025, e.y + (m[7] - m[5] * h) * unit), z = e.z + (m[11] - m[9] * h) * unit;
          this.cast(c, x, z, y, radius * unit, a);
          if (y < radius * unit + 0.14) this.cast(c, x, z, 0.025, radius * unit * 1.29, 215);
        }
      }
    }
    apply(buf) {
      let m = this.mask;
      for (let i = 0; i < m.length; i++) if (m[i] > 0) buf[i] = light(buf[i], 256 - m[i]) + 197124;
    }
  };

  // ---------------------------------------------------------------- la sangre
  // Las manchas se pintan en la propia foto del suelo: duran toda la partida y, una vez puestas, dibujarlas no cuesta nada
  var SPLAT = 96;
  // una salpicadura: el charco del centro, los chorretones y las gotas sueltas. Devuelve cuánto tapa cada punto, de 0 a 255
  function splat(rays) {
    const mask = new Uint8Array(SPLAT * SPLAT), half = SPLAT / 2;
    const dot = (x, y, r) => {
      x = (x + 1) * half;
      y = (y + 1) * half;
      r *= half;
      for (let j = max(0, floor(y - r - 1)); j <= min(SPLAT - 1, y + r + 1); j++) for (let i = max(0, floor(x - r - 1)); i <= min(SPLAT - 1, x + r + 1); i++) {
        const v = clamp((r - sqrt((i - x) ** 2 + (j - y) ** 2)) * 0.7 + 0.5, 0, 1) * 255;
        if (v > mask[j * SPLAT + i]) mask[j * SPLAT + i] = v;
      }
    };
    for (let i = 0; i < 7; i++) {
      const a = rand2(0, TAU), d = rand2(0, 0.24);
      dot(sin(a) * d, cos(a) * d, rand2(0.15, 0.31));
    }
    for (let i = 0; i < rays; i++) {
      const a = (i + rand2(-0.4, 0.4)) * TAU / rays, long = rand2(0.4, 0.88);
      for (let d = 0.2; d < long; d += 0.03) dot(sin(a) * d, cos(a) * d, 0.09 * (1 - d / long) + 0.014);
      dot(sin(a) * long, cos(a) * long, rand2(0.02, 0.07));
    }
    for (let i = 0; i < 16; i++) {
      const a = rand2(0, TAU), d = rand2(0.48, 0.95);
      dot(sin(a) * d, cos(a) * d, 0.012 + random() ** 2 * 0.045);
    }
    return mask;
  }
  var Stains = class {
    constructor(mips) {
      this.mips = mips;
      this.arts = Array.from({ length: 6 }, (_, i) => splat(7 + i));
      this.saved = new Map();   // los trozos de suelo limpio que se han ido manchando, de dos metros de lado
    }
    keep(tile) {
      if (this.saved.has(tile)) return;
      this.saved.set(tile, this.mips.map((map, m) => {
        const s = 64 >> m, n = N >> m, from = (tile >> 5) * s * n + (tile & 31) * s, part = new Uint32Array(s * s);
        for (let j = 0; j < s; j++) part.set(map.subarray(from + j * n, from + j * n + s), j * s);
        return part;
      }));
    }
    // entre oleadas la tierra se bebe parte de la sangre: si no, en una partida larga no se vería el suelo ni sus avisos
    fade(k) {
      const t = k * 256 | 0;
      for (const [tile, parts] of this.saved) parts.forEach((part, m) => {
        const s = 64 >> m, n = N >> m, from = (tile >> 5) * s * n + (tile & 31) * s, map = this.mips[m];
        for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) {
          const at = from + j * n + i, clean = part[j * s + i];
          if (map[at] !== clean) map[at] = mix(map[at], clean, t);
        }
      });
    }
    // suelo limpio para la partida siguiente
    clean() {
      for (const [tile, parts] of this.saved) parts.forEach((part, m) => {
        const s = 64 >> m, n = N >> m, from = (tile >> 5) * s * n + (tile & 31) * s;
        for (let j = 0; j < s; j++) this.mips[m].set(part.subarray(j * s, j * s + s), from + j * n);
      });
      this.saved.clear();
    }
    // r, el radio; a y long, hacia dónde se estira y cuánto; cover, cuánto tapa
    add(x, z, r, a = rand2(0, TAU), long = 1, cover = 0.9, art = floor(random() * 6)) {
      const reach = r * max(1, long) * scale, cx = (x + 32) * scale, cz = (z + 32) * scale;
      let x0 = Math.ceil(cx - reach), x1 = floor(cx + reach), y0 = Math.ceil(cz - reach), y1 = floor(cz + reach);
      if (x0 < 96 || y0 < 96 || x1 > N - 96 || y1 > N - 96 || x0 > x1 || y0 > y1) return;
      for (let j = y0 >> 6; j <= y1 >> 6; j++) for (let i = x0 >> 6; i <= x1 >> 6; i++) this.keep(j * 32 + i);
      const mask = this.arts[art], map = this.mips[0], half = SPLAT / 2, s = sin(a), c = cos(a), ku = half / (r * long * scale), kv = half / (r * scale), wet = 58 * localSun(x, z);
      for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
        const dx = i - cx, dz = j - cz, u = (dx * s + dz * c) * ku + half | 0, v = (dx * c - dz * s) * kv + half | 0;
        if (u < 0 || v < 0 || u >= SPLAT || v >= SPLAT) continue;
        const k = mask[v * SPLAT + u] * cover | 0;
        if (k < 6) continue;
        const o = map[j * N + i], lum = ((o & 255) * 3 + (o >> 8 & 255) * 4 + (o >> 16 & 255)) / 8;
        map[j * N + i] = mix(o, pack(wet + lum * 0.62, lum * 0.07 + 2, lum * 0.06 + 3), k);
      }
      for (let m = 1; m < this.mips.length; m++) {
        const big = this.mips[m - 1], small = this.mips[m], n = N >> m;
        x0 >>= 1;
        x1 >>= 1;
        y0 >>= 1;
        y1 >>= 1;
        for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
          const k = (2 * j * n + i) * 2;
          small[j * n + i] = mix(mix(big[k], big[k + 1], 128), mix(big[k + 2 * n], big[k + 2 * n + 1], 128), 128);
        }
      }
    }
  };
  // tiñe un hueso de un cuerpo ya colocado. how(x, y, z) dice cuánto, de 0 a 1, y red, lo vivo que es el rojo
  function dye(body, bone, tone, red, how) {
    const v = body.buf, out = placed, base = red * (1 - tone.a) * (0.4 + 0.6 * tone.sun);
    for (let j = body.parts[bone], end = body.parts[bone + 1], p = j / 9 * 6 + 3; j < end; j += 9, p += 6) {
      const a = how(v[j], v[j + 1], v[j + 2]);
      if (a <= 0) continue;
      const lum = (out[p] * 3 + out[p + 1] * 4 + out[p + 2]) / 8;
      out[p] += (base + lum * 0.45 - out[p]) * a;
      out[p + 1] += (lum * 0.07 - out[p + 1]) * a;
      out[p + 2] += (lum * 0.06 - out[p + 2]) * a;
    }
  }
  // a los hombres, la camisa y la cara, a manchas distintas para cada uno
  var bloodied = (e, tone) => (body) => {
    const q = e.id * 1.7, g = e.gore;
    dye(body, body.core, tone, 72, (x, y, z) => clamp(0.55 * sin(x * 13 + q) + 0.5 * sin(y * 15 - q * 2.3) + 0.3 * sin(z * 17 + q) + y * 0.9 - 1.25 + g * 1.35, 0, 0.92));
    dye(body, body.head, tone, 66, (x, y, z) => clamp(z * 4.2 + 0.42 * sin(x * 31 + q) + 0.42 * sin(y * 36 - q) - 0.85 + g * 0.72, 0, 0.88));
  };
  // al gorila, los puños: cuantos más tumba, más rojos, sobre todo los nudillos
  var redhanded = (ko, tone) => (body) => {
    const k = 1 - exp(-ko / 18);
    for (const l of body.limbs) {
      dye(body, l.hand, tone, 44, (x, y, z) => k * clamp(0.3 + 0.62 * sin(x * 27 + y * 19) * cos(z * 23 - x * 9) + (z > 0.24 || y < -0.3 ? 0.38 : 0), 0, 0.92));
      dye(body, l.lower, tone, 52, (x, y, z) => k * clamp(-y * 1.3 - 1.15 + 0.5 * sin(x * 13 + z * 11 + y * 9), 0, 0.85));
    }
  };

  // ---------------------------------------------------------------- la cámara y la escena
  var pictures = { "clear": "img/claro.webp", "jungle": "img/selva.webp" };
  var rand2 = (a, b) => a + random() * (b - a);
  var sat = (n) => min(1, max(0, n));
  var fade = (t) => (t = sat(t)) * t * (3 - 2 * t);
  var diff = (a, b) => atan2(sin(b - a), cos(b - a));
  function canvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  }
  var load = (name) => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const w = image.width, h = image.height;
      const c = canvas(w, h), p = c.getContext("2d", { willReadFrequently: true });
      p.drawImage(image, 0, 0);
      const data = new Uint32Array(p.getImageData(0, 0, w, h).data.buffer);
      c.width = c.height = 1;
      resolve({ w, h, data });
    };
    image.onerror = reject;
    image.src = pictures[name];
  });
  async function assets() {
    const [ground, treeline] = await Promise.all(["clear", "jungle"].map(load));
    const scene = await landscape(ground, treeline);
    // los cien hombres, en su versión de lejos; también a ratos, para no congelar la portada
    scene.men = [];
    for (let clock = performance.now(); scene.men.length < REGULARS + STRONGMEN; ) {
      if (performance.now() - clock > pace.slice) {
        await new Promise((done) => setTimeout(done));
        clock = performance.now();
      }
      scene.men.push(rival(scene.men.length, true, 1));
    }
    return scene;
  }
  // Las horas del modo sin fin: cambian cada dos oleadas. a es cuánto tiñe el color y sun cuánto alumbra el sol
  var HOURS = [{ r: 0, g: 0, b: 0, a: 0, sun: 1 }, { r: 120, g: 42, b: 4, a: 0.22, sun: 0.95 }, { r: 12, g: 24, b: 66, a: 0.47, sun: 0.42 }, { r: 92, g: 44, b: 84, a: 0.24, sun: 0.66 }];
  var hourOf = (wave) => wave ? floor((wave - 1) / 2) % HOURS.length : 0;
  function smokeTexture(n, night = 0) {
    const [red, green, blue] = [[202, 161, 114], [127, 93, 60], [150, 14, 12]][n];
    let c = canvas(128, 128), p = c.getContext("2d"), img = p.createImageData(128, 128);
    const vec = Float32Array.from({ length: 1024 }, () => random() - 0.5);
    function noise2(x, y) {
      x += 64;
      y += 64;
      let u = x % 1, v = y % 1, i = (x | 0) + (y | 0) * 32;
      return (vec[i & 1023] * (1 - u) + vec[i + 1 & 1023] * u) * (1 - v) + (vec[i + 32 & 1023] * (1 - u) + vec[i + 33 & 1023] * u) * v;
    }
    for (let y = 0, k = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
      let i = (x - 64) / 64, j = (y - 64) / 64, r = sqrt(i * i + j * j);
      let noiseVal = noise2(i * 3, j * 3) * 0.74 + noise2(i * 8, j * 8) * 0.49 + noise2(i * 18, j * 18) * 0.235 + noise2(i * 34, j * 34) * 0.15;
      let l = 1 + noiseVal * 0.43 - j * 0.173;
      img.data[k++] = red * l * (1 - 0.62 * night);
      img.data[k++] = green * l * (1 - 0.52 * night);
      img.data[k++] = blue * l * (1 - 0.14 * night);
      img.data[k++] = sat((1 - r) * 1.17 + noiseVal - 0.13) * 255 * sat((1 - r) * 4);
    }
    p.putImageData(img, 0, 0);
    return c;
  }
  // Calidades, de mejor a peor: puntos que se dibujan, hasta dónde van los hombres con todo el detalle y con la mitad, cuánto pelo
  // se salta y cuánto se ahorra en el suelo y en la selva. Si dibujar tarda demasiado, se baja un escalón
  var QUALITY = [
    { pixels: 65e4, dpr: 2, near: 10.4, mid: 14, hair: 1, ground: 0.85, wall: 1 },
    { pixels: 48e4, dpr: 1.6, near: 8.4, mid: 13, hair: 2, ground: 1.2, wall: 1 },
    { pixels: 35e4, dpr: 1.28, near: 0, mid: 12, hair: 2, ground: 1.7, wall: 2 },
    { pixels: 24e4, dpr: 1.05, near: 0, mid: 10, hair: 3, ground: 1.7, wall: 2 }
  ];
  var Director = class {
    constructor() {
      this.yaw = -0.94;
      this.x = 0;
      this.z = 0;
      this.spin = 0;
      this.manual = 0;
      this.pull = 0;
      this.shift = 0;
      this.height = 0;
    }
    aim(dx, dy) {
      this.spin = 0;
      this.yaw -= dx * 3.1;
      this.height = clamp(this.height + dy * 6, -2.14, 2.4);
      this.manual = 2.9;
    }
    relative(input2) {
      let x = input2.x, z = input2.z, c = cos(this.yaw), s = sin(this.yaw);
      input2.x = x * c - z * s;
      input2.z = x * s + z * c;
    }
    frame(g, W, H, dt, hit, shake) {
      const h = g.hero, opening = 1 - fade(g.age / 1.35), portrait = 1 - fade((W / H - 0.5) / 0.91);
      const follow = (a, b, k) => a + (b - a) * (1 - exp(-dt * k));
      let tx = h.x, tz = h.z;
      let r = sqrt(tx * tx + tz * tz);
      this.manual = max(0, this.manual - dt);
      let desired = this.yaw;
      if (!this.manual) {
        let ax = 0, az = 0;
        for (let e of g.men) {
          if (e.dead || e.carried) continue;
          let dx = e.x - h.x, dz = e.z - h.z, d = sqrt(dx * dx + dz * dz) || 1e-3;
          let w = (e.active ? 1 : 0.14) / (d + 0.3);
          ax += dx / d * w;
          az += dz / d * w;
        }
        let move = h.move, pressure = clamp((r - 5) / 8, 0, 1);
        if (!g.over) {
          let s = sin(this.yaw), c = cos(this.yaw);
          let bias = 0.82 + move * 1.52;
          let x = ax + bias * s - tx * 0.12 * pressure, z = az - bias * c - tz * 0.12 * pressure;
          if (h.action === "dash") {
            x += sin(h.aim) * 0.54;
            z += cos(h.aim) * 0.54;
          }
          desired = atan2(x, -z);
          if (r > 13.7 && s * tx - c * tz > r * 0.71) desired = atan2(-tx, tz);
          if (abs(diff(this.yaw, desired)) < 0.142) desired = this.yaw;
        }
        this.height = follow(this.height, 0, 0.7);
      }
      if (!this.manual && g.age < 1.32) desired = -0.94 * opening;
      let speed = r > 13.1 ? 1.32 : 1.04;
      let turn2 = clamp(diff(this.yaw, desired) * 1.41, -speed, speed);
      if (h.move > 0.54 && r < 12.5 && g.age > 1.3) turn2 *= 0.28;
      this.spin = follow(this.spin, turn2, 5.7);
      if (!this.manual) this.yaw += this.spin * dt;
      g.facing = -this.yaw;
      if (g.over && !g.finalYaw) g.finalYaw = -this.yaw;
      let power = h.action ? sin(h.progress * PI) : 0;
      const charge = h.action === "dash" ? power : 0, leap = h.action === "slam" ? power : 0, grab = h.action === "punch" && h.grab ? power : 0;
      this.pull = follow(this.pull, charge * 1.25 + leap * 1.86 - grab * 0.65 - hit * 0.47, 10);
      let targetShift = h.action === "punch" ? h.side * power * (h.grab ? 0.372 : 0.096) : 0;
      this.shift = follow(this.shift, targetShift, 7.3);
      let sv = sin(this.yaw + this.shift), av = cos(this.yaw + this.shift);
      this.x = follow(this.x, tx, 13.2);
      this.z = follow(this.z, tz, 13.2);
      if (abs(this.x - tx) > 2.38) this.x = tx + clamp(this.x - tx, -2.38, 2.38);
      if (abs(this.z - tz) > 2.38) this.z = tz + clamp(this.z - tz, -2.38, 2.38);
      const proud = fade(g.beat * 1.6) * fade((2.2 - g.beat) * 3);
      const D = 8.85 + 4 * (g.girth - 1) + this.pull - 1.15 * proud - (1.825 - 1.6 * portrait) * opening - 0.45 * portrait - (g.win ? fade(g.endTime / 1.48) * 1.84 : 0);
      const high = 6.63 + 2.6 * (g.girth - 1) + this.height - 1.9 * proud - (3.16 - 1.7 * portrait) * opening + 0.36 * leap - 0.43 * grab - 1.01 * portrait + 0.087 * h.move * cos(h.step * 2) - (g.win ? fade(g.endTime / 1.63) * 2.77 : 0);
      const focal = H * (1.105 - 0.471 * portrait);
      const pitch = atan2(high, D) - atan2(H * (0.311 - 0.128 * portrait + 0.078 * opening - 0.03 * leap), focal);
      const jitter = shake * H;
      return {
        x: this.x - D * sv,
        z: this.z + D * av,
        y: high,
        cos: av,
        sin: sv,
        sp: sin(pitch),
        cp: cos(pitch),
        cx: W * 0.5 + jitter * rand2(-0.79, 0.79) + H * 0.018 * h.move * sin(h.step),
        cy: H * 0.5 + jitter * rand2(-1, 1) - hit * 0.018 * H,
        f: focal
      };
    }
  };
  var World = class {
    constructor(screen, art2, quality = 0) {
      this.screen = screen;
      this.d = screen.getContext("2d", { alpha: false });
      this.scene = art2;
      this.hero = makeGorilla();
      this.quality = quality;
      this.rivals = [art2.men, [], []];   // de lejos, a media distancia y de cerca
      this.dusts = [smokeTexture(0), smokeTexture(1), smokeTexture(0), smokeTexture(2)];
      this.nightDusts = [smokeTexture(0, 1), smokeTexture(1, 1), smokeTexture(0, 1), smokeTexture(2, 1)];
      this.stains = new Stains(art2.mips);
      this.blood = true;
      this.stone = makeStone();
      this.bunch = makeFruit();
      this.reset();
    }
    reset() {
      this.shake = 0;
      this.effects = [];
      this.kick = 0;
      this.lastStep = -1;
      this.blur = 0;
      this.drip = 0;
      this.stains.clean();
      this.tone = { ...HOURS[0] };
      this.cam = new Director();
      this.resize();
    }
    resize() {
      let w = this.screen.clientWidth || innerWidth, h = this.screen.clientHeight || innerHeight;
      const q = QUALITY[this.quality], scale2 = min(q.dpr, devicePixelRatio || 1, sqrt(q.pixels / (w * h)));
      this.resizePending = false;
      if (this.w === round(scale2 * w) && this.h === round(scale2 * h)) return;
      this.screen.width = this.w = round(scale2 * w);
      this.screen.height = this.h = round(scale2 * h);
      this.imageData = this.d.createImageData(this.w, this.h);
      this.raster = new Raster(this.w, this.h, this.imageData.data);
      this.shadows = new Shadows(this.w, this.h);
    }
    // un escalón menos de calidad; dice si quedaba alguno
    ease() {
      if (this.quality >= QUALITY.length - 1) return false;
      this.quality++;
      return this.resizePending = true;
    }
    // los de cerca se visten la primera vez que se les ve, y no más de uno por fotograma, que si no da tirones
    dressed(look, near) {
      const made = this.rivals[near][look];
      if (!made && !near) return this.rivals[0][look] = rival(look, true, 1);   // las cuadrillas, al vuelo
      if (made || this.busy && this.rivals[0][look]) return made || this.rivals[near - 1][look] || this.rivals[0][look];
      this.busy = !this.opening;
      return this.rivals[near][look] = rival(look, false, near === 1 ? 0.6 : 1);
    }
    effect(kind, obj, life) {
      this.effects.push({ kind, ...obj, life, age: 0 });
    }
    smoke(x, z, count, size = 1, speed = 1, y = 0.16) {
      for (let i = 0; i < count; i++) {
        const a = rand2(0, TAU), v = rand2(0.3, 2.68) * speed;
        this.effect("dust", { x, z, y, dx: v * sin(a), dz: v * cos(a), dy: rand2(0.46, 2.21) * size ** 0.41, w: rand2(0.87, 1.95) * size, rot: rand2(-0.66, 0.66), art: i % 3 }, rand2(0.41, 0.89) * size ** 0.4);
      }
    }
    debris(x, z, n, intensity, y = 0.11) {
      for (let j = 0; j < n; j++) {
        const a = rand2(0, TAU), v = rand2(2.5, 9.8) * intensity;
        this.effect("stone", { x, z, y, dx: v * sin(a), dz: v * cos(a), dy: rand2(2.1, 10.66) * intensity, w: (0.014 + random() ** 4 * 0.201) * intensity, spin: rand2(-10, 10), tilt: rand2(-3, 3), dark: j % 3 === 0 }, rand2(0.49, 1.24));
      }
    }
    // n gotas que salen de (x, y, z), sobre todo hacia donde iba el golpe
    bleed(x, y, z, dx, dz, n, power = 1) {
      for (let i = 0; i < n; i++) {
        const a = rand2(0, TAU), v = rand2(0.2, 2.5) * power, k = rand2(0.4, 5.6) * power;
        this.effect("blood", { x: x + rand2(-0.14, 0.14), z: z + rand2(-0.14, 0.14), y: y + rand2(-0.2, 0.22), dx: dx * k + v * sin(a), dz: dz * k + v * cos(a), dy: rand2(0.5, 5.7) * power ** 0.7, w: 0.014 + random() ** 3 * 0.05, color: pack(rand2(104, 168), rand2(3, 11), rand2(3, 10)) }, 3);
      }
    }
    mist(x, y, z, n, size) {
      for (let i = 0; i < n; i++) this.effect("dust", { x: x + rand2(-0.2, 0.2), z: z + rand2(-0.2, 0.2), y, dx: rand2(-1.6, 1.6), dz: rand2(-1.6, 1.6), dy: rand2(0.1, 1.2), w: rand2(0.7, 1.3) * size, rot: 0, art: 3 }, rand2(0.18, 0.34));
    }
    tooth(x, y, z, dx, dz) {
      this.effect("stone", { x, y, z, dx: dx * 2.4 + rand2(-2, 2), dz: dz * 2.4 + rand2(-2, 2), dy: rand2(4, 8), w: 0.042, spin: rand2(-16, 16), tilt: rand2(-3, 3), tooth: true }, 1.4);
    }
    gore(k, e) {
      const { x, z, dx = 0, dz = 0, who } = e;
      if (k === "impact") {
        who.gore = min(1, (who.gore || 0) + (e.ko ? 0.62 : 0.4));
        this.bleed(x, 1.35, z, dx, dz, e.ko ? 15 : 7, e.ko ? 1.1 : 0.8);
        this.mist(x, 1.35, z, e.ko ? 3 : 1, e.ko ? 1 : 0.7);
        if (e.ko && random() < 0.35) this.tooth(x, 1.7, z, dx, dz);
      } else if (k === "throw") {
        who.gore = 1;
        this.bleed(x, 2.1, z, dx, dz, 16, 1.3);
        this.mist(x, 2.1, z, 3, 1.1);
        this.tooth(x, 2.3, z, dx, dz);
      } else if (k === "dust" && who) {
        // al caer deja un salpicón; donde se queda, un charco que crece debajo del pecho
        if (e.power > 0.7) {
          this.stains.add(x, z, rand2(0.35, 0.6), atan2(who.vx, who.vz), 1.35);
          this.bleed(x, 0.2, z, who.vx * 0.12, who.vz * 0.12, 5, 0.6);
        } else {
          const side = (who.flip || -1) * 0.5;
          this.effect("pool", { x: x + side * sin(who.restAngle), z: z + side * cos(who.restAngle), y: 0, dx: 0, dz: 0, dy: 0, w: rand2(0.42, 0.66), turn: rand2(0, TAU), art: floor(random() * 6), next: 0 }, 1.9);
        }
      } else if (k === "hurt") {
        this.bleed(x - 0.8 * sin(e.angle), 1.6, z - 0.8 * cos(e.angle), 0.4 * sin(e.angle), 0.4 * cos(e.angle), min(12, 3 + e.damage * 0.6), 0.8);
      } else if (k === "bite") this.bleed(x + rand2(-0.9, 0.9), 1.5, z + rand2(-0.9, 0.9), 0, 0, 2, 0.5);
    }
    sparks(x, y, z, n, speed, color) {
      for (let i = 0; i < n; i++) this.effect("spark", { x, z, y: y + rand2(-0.3, 0.3), dx: rand2(-1, 1) * speed, dz: rand2(-1, 1) * speed, dy: rand2(0.2, 1) * speed, w: rand2(0.03, 0.09), color }, rand2(0.25, 0.7));
    }
    onEvent(k, e) {
      const { x, z, big } = e;
      if (this.blood) this.gore(k, e);
      if (k === "helmet") {
        // sale volando y el hombre se queda a cabeza descubierta
        const look = looks[e.who.look];
        this.effect("helmet", { x, z, y: 2 * e.who.scale, dx: e.dx * 4 + rand2(-1.5, 1.5), dz: e.dz * 4 + rand2(-1.5, 1.5), dy: rand2(5, 7.5), rx: 0, ry: rand2(0, TAU), spin: rand2(5, 12), body: makeHelmet(look.hatColor, look.hat), falls: 0 }, 5);
        if (look.bareheaded !== void 0) e.who.look = look.bareheaded;
        this.sparks(x, 2, z, 8, 3, "#fff3c4");
      } else if (k === "bat") {
        this.shake = 0.018;
        this.kick = 0.9;
        this.sparks(x, e.y, z, 22, 6, "#fff3c4");
        this.debris(x, z, 10, 0.5, e.y);
      } else if (k === "shatter") {
        this.debris(x, z, 18, 0.55, e.y);
        this.smoke(x, z, 3, 0.8, 1.6, e.y);
      } else if (k === "gift") {
        this.sparks(x, 1.2, z, 16, 3, "#ffe15a");
      } else if (k === "clear") {
        if (this.blood) this.stains.fade(0.4);
      } else if (k === "boing") {
        this.smoke(x, z, 3, 0.7, 1.9);
      } else if (k === "instinct") {
        this.shake = 0.03;
        this.kick = 1.2;
        this.smoke(x, z, 16, 1.7, 5.5, 0.5);
      } else if (k === "fury" && e.roar) {
        this.smoke(x, z, 14, 1.4, 6, 0.9);
      } else if (k === "impact") {
        this.smoke(x, z, 3, 0.67, 1.58, 0.89);
        this.debris(x, z, 6, 0.46);
      } else if (k === "quake") {
        const less = e.small ? 0.5 : 1;
        this.shake = 0.034 * less;
        this.kick = 1.2 * less;
        this.blur = less;
        let a = e.angle, p = cos(a), q = sin(a);
        for (let side of [-1, 1]) {
          let fx = x + 0.96 * q + side * 1.63 * p, fz = z + 0.96 * p - side * 1.63 * q;
          this.smoke(fx, fz, round(13 * less), 2.36, 5.25, 0.25);
          this.debris(fx, fz, round(52 * less * less), 1.21, 0.2);
          this.smoke(fx + side * 1.91 * p, fz - side * 1.91 * q, 6, 1.51, 2.14, 0.28);
        }
      } else if (k === "throw") {
        this.shake = 0.014;
        this.kick = 0.67;
        this.blur = 0.47;
        this.smoke(x, z, 6, 1, 1.8);
      } else if (k === "rush") {
        this.shake = 9e-3;
        this.blur = 0.85;
        this.smoke(x, z, 8, 1.48, 2.3);
        this.debris(x, z, 22, 0.55);
      } else if (k === "dust") {
        this.smoke(x, z, e.power > 0.7 ? 4 : 2, 0.91 * e.power, 1.89);
        if (e.power > 0.7) this.debris(x, z, 5, 0.36);
      } else if (k === "hit" || k === "hurt") {
        this.shake = max(this.shake, big ? 0.015 : 9e-3);
        this.kick = max(this.kick, big ? 0.71 : 0.36);
      } else if (k === "leap") {
        this.smoke(x, z, 7, 0.95, 1.7);
      } else if (k === "crash") {
        this.shake = max(this.shake, 6e-3);
        this.smoke(x, z, 6, 1.05, 2.4);
        this.debris(x, z, 16, 0.62);
      } else if (k === "charge") {
        this.smoke(x, z, 5, 1.1, 1.9);
      } else if (k === "ram") {
        this.shake = 0.03;
        this.kick = 1;
        this.blur = 0.7;
        this.smoke(x, z, 10, 1.5, 3.2, 0.9);
      } else if (k === "trip") {
        this.smoke(x, z, 7, 1.1, 2.2);
        this.debris(x, z, 12, 0.5);
      } else if (k === "free") {
        this.kick = max(this.kick, 0.8);
      } else if (k === "eat") {
        for (let i = 0; i < (e.gold ? 40 : 14); i++) this.effect("spark", { x, z, y: rand2(0.3, 1.6), dx: rand2(-1.6, 1.6), dz: rand2(-1.6, 1.6), dy: rand2(1.4, 4.2), w: rand2(0.04, 0.09), color: e.heal ? "#ffe15a" : "#ff8a3a" }, rand2(0.45, 0.9));
      }
    }
    advance(g, dt) {
      this.blur *= exp(-dt * 6.4);
      this.shake *= exp(-dt * 10.4);
      this.kick *= exp(-dt * 7.7);
      const h = g.hero;
      let step = floor(h.step / PI);
      if (h.action === "dash" || h.move > 0.35 && step !== this.lastStep) {
        this.smoke(h.x, h.z, 2, h.action === "dash" ? 1.04 : 0.56, 1.74);
        if (h.action === "dash") this.debris(h.x, h.z, 2, 0.48);
        this.lastStep = step;
      }
      // con poca vida va dejando un rastro de gotas
      if (this.blood && h.hp < 30 && !g.over && (this.drip -= dt) <= 0) {
        this.drip = 0.1 + h.hp * 0.014;
        this.bleed(h.x + rand2(-0.7, 0.7), 1, h.z + rand2(-0.7, 0.7), 0, 0, 1, 0.3);
      }
      // los plátanos dorados echan chispas
      for (const f of g.fruit) if (f.gold && random() < dt * 22) this.effect("spark", { x: f.x + rand2(-0.6, 0.6), z: f.z + rand2(-0.6, 0.6), y: rand2(0.3, 1.4), dx: 0, dz: 0, dy: rand2(0.8, 2), w: rand2(0.03, 0.06), color: "#fff3b0" }, 0.7);
      const a = this.effects;
      let n = 0;
      for (let i = 0; i < a.length; i++) {
        let m = a[i];
        m.age += dt;
        if (m.age > m.life) continue;
        m.x += m.dx * dt;
        m.z += m.dz * dt;
        m.y += m.dy * dt;
        if (m.kind === "pool") {
          m.next -= dt;
          if (m.next <= 0) {
            m.next = 0.15;
            this.stains.add(m.x, m.z, m.w * (0.4 + 0.6 * fade(m.age / m.life)), m.turn, 1.15, 0.42, m.art);
          }
        } else if (m.kind === "helmet") {
          m.dy -= dt * 21.4;
          m.rx += m.spin * dt;
          if (m.y < 0.12 && m.dy < 0) {
            m.y = 0.12;
            m.dy *= ++m.falls > 2 ? 0 : -0.45;
            m.dx *= 0.5;
            m.dz *= 0.5;
            m.spin *= 0.4;
            if (m.falls > 2) m.spin = m.dx = m.dz = 0;
          }
        } else if (m.kind === "blood") {
          m.dy -= dt * 21.4;
          if (m.y < 0.03) {
            this.stains.add(m.x, m.z, m.w * rand2(2.6, 4.6) + 0.02, atan2(m.dx, m.dz), 1 + min(1.7, sqrt(m.dx * m.dx + m.dz * m.dz) * 0.17));
            continue;
          }
        } else if (m.kind === "dust" || m.kind === "spark") {
          let d = max(0, 1 - dt * 3.31);
          m.dx *= d;
          m.dz *= d;
          m.dy *= 1 - dt * 1.53;
        } else {
          m.dy -= dt * 21.4;
          m.tilt += dt * m.spin;
          if (m.y < -0.01) continue;
        }
        a[n++] = m;
      }
      a.length = n;
    }
    // las gotas se pintan dentro de la escena, con su estela, para que los cuerpos las tapen
    drops(c) {
      const { w: W, h: H, z: dep, words: buf } = this.raster, t = this.tone, dusk = pack(t.r, t.g, t.b), dark = t.a * 256 | 0, sun = (0.45 + 0.55 * t.sun) * 256 | 0;
      for (const m of this.effects) {
        if (m.kind !== "blood") continue;
        const p = project(c, m.x, m.z, m.y);
        if (p.d < 1.2) continue;
        const o = project(c, m.x - m.dx * 0.024, m.z - m.dz * 0.024, m.y - m.dy * 0.024), r = max(0.75, p.s * m.w), z = 0.25 - p.d;
        const n = min(16, Math.ceil(max(abs(o.x - p.x), abs(o.y - p.y)) / max(0.9, r * 0.6))), color = mix(light(m.color, sun), dusk, dark);
        for (let i = 0; i <= n; i++) {
          const u = n ? i / n : 0, x = p.x + (o.x - p.x) * u, y = p.y + (o.y - p.y) * u, q = r * (1 - 0.72 * u) + 0.15;
          for (let j = max(0, Math.ceil(y - q)); j <= min(H - 1, y + q); j++) {
            const half = sqrt(max(0, q * q - (j - y) * (j - y)));
            for (let l = max(0, Math.ceil(x - half)); l <= min(W - 1, x + half); l++) if (z > dep[j * W + l]) buf[j * W + l] = color;
          }
        }
        if (r < 1.9) continue;
        // las gordas, con sombra por abajo y un brillo arriba
        const shady = light(color, 150), shine = mix(color, 0xffbebeff, 120), R = floor(r);
        for (let j = -R; j <= R; j++) for (let l = -R; l <= R; l++) {
          const far = l * l + j * j, x = p.x + l | 0, y = p.y + j | 0, i = y * W + x;
          if (far > r * r || x < 0 || y < 0 || x >= W || y >= H || z <= dep[i]) continue;
          const u = (l + 0.35 * r) ** 2 + (j + 0.38 * r) ** 2;
          if (u < r * r * 0.07) buf[i] = shine;
          else if (u > r * r * 0.95) buf[i] = shady;
        }
      }
    }
    particles(c) {
      let d = this.d, W = this.w, H = this.h, zbuf = this.raster.z;
      const dusts = this.tone.a > 0.3 && this.tone.b < 90 ? this.nightDusts : this.dusts;
      d.save();
      for (let m of this.effects) {
        if (m.kind === "blood" || m.kind === "pool" || m.kind === "helmet") continue;
        let p = project(c, m.x, m.z, m.y);
        if (p.d < 1.4) continue;
        let k = m.age / m.life;
        let w = p.s * m.w, smoke = m.kind === "dust";
        if (p.x < -w || p.x > W + w || p.y < -w || p.y > H + w) continue;
        let hidden = zbuf[(p.y | 0) * W + (p.x | 0)] > -p.d + 0.19;
        if (smoke) {
          w *= 1.24 * sqrt(0.31 + 1.62 * k);
          d.globalAlpha = (hidden ? 0.19 : 0.68) * (1 - k) ** 1.35;
          d.drawImage(dusts[m.art], p.x - w * 0.55, p.y - w * 0.5, w * 1.1, w);
        } else if (m.kind === "spark") {
          d.globalAlpha = min(1, (1 - k) * 2);
          d.fillStyle = m.color || "#ffe15a";
          d.fillRect(p.x - w, p.y - w, w * 2, w * 2);
        } else {
          if (hidden || w < 0.46) continue;
          d.globalAlpha = min(1, (1 - k) * 5);
          if (w < 2) {
            d.fillStyle = m.tooth ? "#fff6de" : m.dark ? "#211812" : "#473720";
            d.fillRect(p.x, p.y, w * 1.73, w * 1.18);
            continue;
          }
          let cs = cos(m.tilt) * w, sn = sin(m.tilt) * w;
          d.setTransform(cs, sn, -sn, cs, p.x, p.y);
          d.fillStyle = m.tooth ? "#d8ccae" : m.dark ? "#211914" : "#493624";
          d.beginPath();
          d.moveTo(-1, -0.28);
          d.lineTo(-0.52, -0.72);
          d.lineTo(0.65, -0.65);
          d.lineTo(1, 0.41);
          d.lineTo(0.16, 0.76);
          d.lineTo(-0.84, 0.48);
          d.fill();
          d.beginPath();
          d.moveTo(-1, -0.28);
          d.lineTo(-0.52, -0.72);
          d.lineTo(0.65, -0.65);
          d.lineTo(-0.11, -0.04);
          d.fillStyle = m.tooth ? "#fffbee" : "#967351";
          d.fill();
          d.resetTransform();
        }
      }
      d.restore();
    }
    // lo que hay que ver venir: dónde cae cada piedra, por dónde embiste un forzudo y dónde hay un plátano
    signs(g, c) {
      const screen = this.raster, h = g.hero;
      for (const f of g.fruit) {
        const pulse = 46 + 26 * sin(g.age * 5 + f.turn);
        const wide = f.gold ? 2.1 : 1.5;
        mark(screen, c, f.x, f.z, wide, f.gold ? 0xffb8f6ff : 0xff4fe2ff, (x, z) => {
          const q = (x * x + z * z) / (wide * wide);
          return q > 1 ? 0 : (1 - q) * pulse + (q > 0.78 ? 62 : 0);
        });
      }
      for (const e of g.men) {
        if (!(e.aim > 0 || e.run > 0) || e.dead) continue;
        const ready = e.run > 0 ? 1 : 1 - e.aim / 0.86, sx = sin(e.dir), sz = cos(e.dir), long = e.run > 0 ? e.run * 13.5 : 9.2, flow = g.age * 3.4;
        mark(screen, c, e.x + sx * long * 0.5, e.z + sz * long * 0.5, long * 0.5 + 0.9, 0xff2038ff, (x, z) => {
          const a = (x * sx + z * sz) / long + 0.5, b = abs(x * sz - z * sx);
          if (a < 0 || a > 1 || b > 0.86) return 0;
          const arrow = (a * long * 0.62 - b * 0.55 - flow) % 1;
          return ((b > 0.72 ? 165 : 30 + 46 * ready) + ((arrow + 1) % 1 < 0.34 ? 54 : 0)) * (1.1 - a * 0.55);
        });
      }
      for (const s of g.stones) {
        // un aro que se va cerrando: cuando llega al círculo, cae la piedra. Se pone blanco cuando se puede devolver
        if (s.mine) continue;
        const u = s.t / s.T, ring = 3.3 - 1.85 * u, seen = min(1, u * 6), left = s.T - s.t, ripe = left < (g.owned("bat") ? 0.72 : 0.52) && left > 0.19 && dist({ x: s.tx, z: s.tz }, h) < 2.7;
        mark(screen, c, s.tx, s.tz, 3.4, ripe ? 0xffd8fbff : 0xff2a86ff, (x, z) => {
          const q = sqrt(x * x + z * z);
          return (abs(q - ring) < 0.1 ? 235 : q > 1.45 ? 0 : q > 1.28 ? 205 : 40 + 70 * u) * seen;
        });
      }
    }
    // piedras en la mano, piedras en el aire y plátanos
    things(g, c, hands) {
      const screen = this.raster, shadows = this.shadows, list = [];
      for (const s of g.stones) list.push({ body: this.stone, x: s.x, y: s.y, z: s.z, size: s.size * (s.mine ? 2.7 : 2.1), rx: s.t * s.spin * (s.mine ? 3 : 1), ry: s.t * 3, flash: s.mine ? 0.5 : 0.16 });
      for (const m of this.effects) if (m.kind === "helmet") list.push({ body: m.body, x: m.x, y: m.y, z: m.z, size: 1.12, rx: m.rx, ry: m.ry, flash: 0 });
      for (const q of hands) list.push({ body: this.stone, ...q, size: 0.4, rx: 0, ry: 0, flash: 0.1 });
      for (const f of g.fruit) {
        const late = f.age > (f.gold ? 6.5 : 12.5) && sin(f.age * 16) < -0.1, drop = fade(f.age / 0.45);
        if (!late) list.push({ body: this.bunch, x: f.x, y: 0.72 + 0.1 * sin(g.age * 3.2 + f.turn) + (1 - drop) * 5, z: f.z, size: f.gold ? 1.5 : 1.06, rx: 0, ry: g.age * (f.gold ? 3.4 : 1.9) + f.turn, flash: f.gold ? 0.55 + 0.25 * sin(g.age * 9) : 0.1 + 0.08 * sin(g.age * 5) });
      }
      for (const o of list) shadows.cast(c, o.x, o.z, max(0.05, o.y), o.size * 0.5, 190);
      return list.map((o) => () => {
        const pos = location(c, o.x, o.z, o.y);
        if (pos.d < 1.4) return;
        o.body.bones[0] = frame(I, 0, 0, 0, o.rx, o.ry, 0);
        screen.actor(o.body, c, pos, o.size, 0, o.flash);
      });
    }
    paint(g, dt, shakeOn) {
      const h = g.hero, W = this.w, H = this.h, q = QUALITY[this.quality], size = 0.91 * g.girth;
      const hour = HOURS[hourOf(g.wave)];
      for (const k in hour) this.tone[k] += (hour[k] - this.tone[k]) * min(1, dt * 0.75);
      this.raster.tone = this.tone;
      this.advance(g, dt);
      let c = this.cam.frame(g, W, H, dt, shakeOn ? this.kick : 0, shakeOn ? this.shake : 0);
      this.camera = c;
      this.busy = false;
      this.opening = !dt;
      let screen = this.raster, shadows = this.shadows;
      terrain(screen, c, this.scene, this.tone, q);
      this.signs(g, c);
      screen.clear();
      shadows.clear();
      if (g.age < 0.95) poseGorilla(this.hero, { ...g, hero: { ...h, angle: 0.9 + (PI - 0.9) * fade((g.age - 0.28) / 0.67) } }, g.age);
      else poseGorilla(this.hero, g, g.age);
      let records = [], hands = [];
      for (let e of g.men) {
        if (e.landed && e.fall > 12) continue;
        let x = e.x, z = e.z, y = e.y;
        if (e.carried) {
          let v = grip(this.hero, h.side), blend = fade((h.progress - 0.21) / 0.113);
          x = e.caughtX * (1 - blend) + (h.x + v[0] * size) * blend;
          y = 1 + (h.y + v[1] * size - 1) * blend;
          z = e.caughtZ * (1 - blend) + (h.z + v[2] * size) * blend;
          e.tilt = (1.07 + h.progress * 1.9) * blend;
          e.roll = h.side * 1.26 * blend;
          e.twist = h.angle - h.side * h.progress * 3;
        }
        let pos = location(c, x, z, y);
        if (pos.d < 1.7) continue;
        let sx = c.cx + c.f * pos.x / pos.d, sy = c.cy + c.f * pos.v / pos.d, s = c.f / pos.d;
        if (sx < -s * 1.7 || sx > W + s * 1.7 || sy < -s * 1.7 || sy > H + s * 2.83) continue;
        if (e.landed) y -= 0.32 * fade((e.fall - 9) / 3);
        pos = location(c, x, z, y);
        pos.sun = localSun(x, z);
        const far = pos.d > q.mid || e.landed;
        let body = this.dressed(e.look, far ? 0 : pos.d > q.near ? 1 : 2);
        poseRival(body, e, g.age);
        let radius = e.scale * (looks[e.look].tall || 1);
        if (e.cast) {
          const q = palm(body);
          hands.push({ x: x + q[0] * radius, y: y + q[1] * radius, z: z + q[2] * radius });
        }
        shadows.character(c, body, e.carried ? { x, y, z } : e, radius, false, far && !e.landed && !e.dead);
        records.push({ e, pos, body, radius, bones: body.bones.slice() });
      }
      shadows.character(c, this.hero, h, size, true);
      const things = this.things(g, c, hands);
      shadows.apply(screen.words);
      let here = location(c, h.x, h.z, h.y);
      here.sun = localSun(h.x, h.z);
      screen.actor(this.hero, c, here, size, g.fury ? 0.51 : 0, max(0, h.hurt - 0.23) * 2.01, q.hair, this.blood && g.ko ? redhanded(g.ko, this.tone) : null);
      for (let { e, pos, body, radius, bones } of records) {
        body.bones = bones;
        screen.actor(body, c, pos, radius, 0, e.flash * 3.21 + (e.aim > 0 ? 0.16 + 0.16 * sin(g.age * 30) : 0), 1, e.gore ? bloodied(e, this.tone) : null);
      }
      for (const draw of things) draw();
      if (this.blood) this.drops(c);
      if (shakeOn && this.blur > 0.155) {
        let buf = screen.words, b = this.blur / H * 8, mid = H * 0.55, r = H * 0.33;
        for (let y = 1; y < H - 1; y++) {
          let sy = round(y - (y - mid) * b) * W;
          for (let x = 0, k = y * W; x < W; x++, k++) {
            let dx = x - W * 0.5;
            if (abs(dx) < r && abs(y - mid) < r) continue;
            let aa = buf[k], bb = buf[sy + round(x - dx * b)];
            buf[k] = 4278190080 | ((aa & 16711422) >>> 1) + ((aa & 16579836) >>> 2) + ((bb & 16579836) >>> 2);
          }
        }
      }
      this.d.putImageData(this.imageData, 0, 0);
      this.particles(c);
    }
  };

  // ---------------------------------------------------------------- sonido
  // Cinco grabaciones, que se piden cuando ya han llegado las imágenes, y lo demás se calcula al vuelo
  var fetchTrack = (key) => fetch("sonido/" + key + ".mp3").then((r) => r.ok ? r.arrayBuffer() : null);
  var Sound = class {
    constructor(options2, after) {
      this.options = options2;
      this.buffers = {};
      this.active = false;
      this.paused = true;
      this.data = {};
      for (const n of ["golpe", "rugido", "tierra", "bosque", "templo"]) this.data[n] = after = after.then(() => fetchTrack(n)).catch(() => null);
    }
    unlock() {
      try {
        if (!this.ctx) {
          const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)();
          this.bus = c.createGain();
          this.bus.gain.value = this.options.sound ? 0.78 : 0;
          let compressor = c.createDynamicsCompressor();
          compressor.threshold.value = -12;
          compressor.knee.value = 7;
          compressor.ratio.value = 5;
          compressor.attack.value = 3e-3;
          compressor.release.value = 0.16;
          this.bus.connect(compressor).connect(c.destination);
          this.noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
          const arr = this.noise.getChannelData(0);
          for (let i = 0; i < arr.length; i++) arr[i] = Math.random() * 2 - 1;
          for (let key in this.data) this.data[key].then((data) => {
            if (data) c.decodeAudioData(data, (b) => {
              this.buffers[key] = b;
              if (key === "templo" || key === "bosque") this.music();
              else if (key === "rugido" && this.roarPending && !this.paused) {
                this.roarPending = false;
                this.roar();
              }
            }, () => {
            });
          });
        }
        if (this.ctx.state !== "running") this.ctx.resume().catch(() => {
        });
      } catch {
      }
    }
    set(active, paused = false) {
      this.active = active;
      this.paused = paused;
      if (!this.ctx) return;
      this.bus.gain.setTargetAtTime(this.options.sound && !paused ? 0.78 : 0, this.ctx.currentTime, 0.022);
      this.music();
      if (!active) this.roarPending = false;
    }
    music() {
      if (!this.ctx) return;
      const want = this.options.sound && this.options.music && this.active;
      if (this.ost && !want) {
        this.ost.stop();
        this.ost = null;
      }
      if (want && this.buffers.templo && !this.ost) {
        const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
        s.buffer = this.buffers.templo;
        s.loop = true;
        g.gain.value = 0.34;
        s.connect(g).connect(this.bus);
        s.start();
        this.ost = s;
      }
      const natural = this.active && this.options.sound;
      if (!natural && this.forest) {
        this.forest.stop();
        this.forest = null;
      }
      if (natural && !this.forest && this.buffers.bosque) {
        this.forest = this.sample("bosque", 0.52, 1, true);
      }
    }
    sample(name, volume, tone, loop2 = false) {
      if (!this.buffers[name]) return null;
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = this.buffers[name];
      s.playbackRate.value = tone;
      s.loop = loop2;
      g.gain.value = volume;
      s.connect(g).connect(this.bus);
      s.start();
      return s;
    }
    roar(rate = 0.77) {
      if (!this.ctx || !this.options.sound) return;
      if (!this.buffers.rugido) {
        this.roarPending = true;
        return;
      }
      const s = this.ctx.createBufferSource(), g = this.ctx.createGain();
      s.buffer = this.buffers.rugido;
      s.playbackRate.value = rate;
      g.gain.value = 0.88;
      s.connect(g).connect(this.bus);
      s.start();
    }
    fx(key) {
      const c = this.ctx;
      if (!c || !this.options.sound || this.paused) return;
      const burst = (start2, end, duration, volume, noise2 = false, delay = 0, type = "sine") => {
        const s = noise2 ? c.createBufferSource() : c.createOscillator(), v = c.createGain(), t = c.currentTime + delay;
        let freq;
        if (noise2) {
          const f = c.createBiquadFilter();
          f.type = "lowpass";
          f.Q.value = 1.1;
          s.buffer = this.noise;
          s.connect(f).connect(v);
          freq = f.frequency;
        } else {
          s.type = type;
          s.connect(v);
          freq = s.frequency;
        }
        freq.setValueAtTime(start2, t);
        freq.exponentialRampToValueAtTime(end, t + duration);
        v.gain.setValueAtTime(1e-3, t);
        v.gain.exponentialRampToValueAtTime(volume, t + 8e-3);
        v.gain.exponentialRampToValueAtTime(1e-4, t + duration);
        v.connect(this.bus);
        s.start(t);
        s.stop(t + duration + 0.01);
      };
      const tone = 0.91 + 0.2 * Math.random();
      if (key === "swing") burst(250 * tone, 1850, 0.29, 0.145, true, 0.065);
      if (key === "throw") {
        this.sample("golpe", 0.91, 0.54);
        burst(177, 1160, 0.42, 0.28, true);
      }
      if (key === "grab") burst(250, 79, 0.24, 0.31, true);
      if (key === "dust" && (!this.landed || c.currentTime - this.landed > 0.102)) {
        this.landed = c.currentTime;
        this.sample("golpe", 0.17, tone * 0.62);
      }
      if (key === "hit") {
        this.sample("golpe", 0.95, 0.84 * tone);
        burst(159 * tone, 37, 0.34, 0.57);
        burst(2950, 149, 0.27, 0.14, true);
        burst(314, 64, 0.082, 0.14, false, 0.017);
      }
      if (key === "splat" && !(c.currentTime - this.wet < 0.07)) {
        this.wet = c.currentTime;
        burst(1750 * tone, 210, 0.15, 0.3, true, 0.012);
        burst(520 * tone, 95, 0.1, 0.2, true, 0.055);
      }
      if (key === "hurt") {
        burst(155, 57, 0.29, 0.32);
        burst(680, 95, 0.41, 0.42, true);
      }
      if (key === "quake" || key === "loss" || key === "win") {
        this.sample("tierra", 0.94, tone);
        burst(133, 29, 0.82, 0.76);
        burst(8700, 71, 0.87, 0.49, true);
        burst(83, 27, 0.73, 0.45, false, 0.19);
      }
      if (key === "rush" || key === "leap") {
        burst(160, 1200, 0.46, 0.39, true);
        burst(1800, 120, 0.35, 0.28, true, 0.139);
      }
      if (key === "win" || key === "fury") this.roar(0.69);
      if (key === "instinct") burst(60, 240, 0.5, 0.4, false, 0, "sawtooth");
      if (key === "stone") burst(520, 1500, 0.32, 0.1, true);
      if (key === "crash") {
        this.sample("golpe", 0.5, 1.2 * tone);
        burst(1900, 130, 0.2, 0.26, true);
        burst(140, 46, 0.17, 0.34);
      }
      if (key === "bat") {
        this.sample("golpe", 1, 1.5);
        burst(1500, 420, 0.1, 0.34, false, 0, "triangle");
        burst(600, 4200, 0.28, 0.24, true, 0.03);
      }
      if (key === "helmet") [[1870, 0.16], [2790, 0.11], [3610, 0.07]].forEach(([f, v]) => burst(f * tone, f * 0.93 * tone, 0.26, v, false, 0, "triangle"));
      if (key === "shatter") {
        this.sample("golpe", 0.45, 1.6);
        burst(3200, 300, 0.22, 0.26, true);
      }
      if (key === "boing" && !(c.currentTime - this.bounced < 0.09)) {
        this.bounced = c.currentTime;
        burst(170 * tone, 560 * tone, 0.2, 0.2);
      }
      if (key === "dodge") burst(400, 3600, 0.34, 0.3, true);
      if (key === "gift") [587, 880, 1175].forEach((f, i) => burst(f, f * 1.01, 0.18, 0.13, false, i * 0.07, "triangle"));
      if (key === "pick") [440, 660, 990].forEach((f, i) => burst(f, f * 1.01, 0.26, 0.15, false, i * 0.05, "triangle"));
      if (key.startsWith("streak")) {
        const rank = +key.slice(-1);
        for (let i = 0; i <= rank; i++) burst(392 * 1.189 ** (i * 2 + rank), 392 * 1.189 ** (i * 2 + rank) * 1.01, 0.15, 0.1, false, i * 0.05, "triangle");
      }
      if (key === "grip") {
        burst(230 * tone, 96, 0.15, 0.22, false, 0, "triangle");
        burst(900, 240, 0.13, 0.14, true);
      }
      if (key === "free") {
        burst(190, 620, 0.26, 0.2, false, 0, "triangle");
        burst(500, 3400, 0.3, 0.2, true);
      }
      if (key === "bite" && !(c.currentTime - this.bitten < 0.34)) {
        this.bitten = c.currentTime;
        burst(118 * tone, 62, 0.13, 0.26);
      }
      if (key === "aim") {   // un forzudo coge carrerilla
        burst(74, 190, 0.6, 0.17, false, 0, "sawtooth");
        for (let i = 0; i < 3; i++) burst(210, 70, 0.07, 0.24, false, 0.1 + i * 0.16);
      }
      if (key === "charge") burst(300, 1500, 0.6, 0.27, true);
      if (key === "ram") {
        this.sample("golpe", 1, 0.5);
        this.sample("tierra", 0.5, 1.3);
        burst(170, 34, 0.45, 0.7);
      }
      if (key === "trip") {
        this.sample("golpe", 0.55, 0.7);
        burst(620, 90, 0.34, 0.2, true);
      }
      if (key === "fruit") [660, 880].forEach((f, i) => burst(f, f * 1.01, 0.16, 0.1, false, i * 0.09, "triangle"));
      if (key === "eat") [523, 659, 784, 1047].forEach((f, i) => burst(f, f * 1.01, 0.17, 0.15, false, i * 0.065, "triangle"));
      if (key === "wave" || key === "last") {   // tambores en la selva
        for (const [at, f] of [[0, 1], [0.24, 1], [0.36, 1.22], [0.48, 1], [0.84, 0.84]]) {
          burst(128 * f, 47 * f, 0.34, 0.62, false, at);
          burst(900, 120, 0.09, 0.12, true, at);
        }
      }
      if (key === "clear") {   // se golpea el pecho
        for (let i = 0; i < 13; i++) {
          burst(i % 2 ? 205 : 178, 92, 0.11, 0.42, false, 0.16 + i * 0.131);
          burst(1100, 260, 0.05, 0.1, true, 0.16 + i * 0.131);
        }
        this.roar(0.82);
      }
      if (key === "beat") [0, 0.19].forEach((at, i) => burst(i ? 62 : 74, 38, 0.15, 0.5, false, at));   // queda poca vida
      if (key === "record") [523, 659, 784, 1047, 1319].forEach((f, i) => burst(f, f * 1.01, 0.3, 0.13, false, i * 0.09, "triangle"));
      if (key === "tap") {
        burst(390, 105, 0.085, 0.18);
        burst(2800, 470, 0.08, 0.08, true);
      }
    }
  };

  // ---------------------------------------------------------------- menús, mandos y marcador
  var $ = (id) => document.getElementById(id);
  var clock = (n) => String(floor(n / 60)).padStart(2, "0") + ":" + String(floor(n % 60)).padStart(2, "0");
  var LEVEL_NAMES = ["Fácil", "Normal", "Brutal"];
  // cien: lo mejor en cada dificultad (tumbados y, si los tumbaste a todos, el tiempo). top es el récord que enseña la portada de Juegos
  var options = { level: 1, music: true, sound: true, shake: !matchMedia("(prefers-reduced-motion: reduce)").matches, blood: true, cien: [], sinfin: 0, oleada: 0, top: 0, plays: 0, ghosts: {} };
  // rodaje: las cinco primeras partidas van de menos a más
  var WARMUP = 5;
  var ease = () => max(0, 0.7 - 0.15 * options.plays);
  try {
    Object.assign(options, JSON.parse(localStorage.getItem("gorila-2") || "{}"));
  } catch {
  }
  var save = () => {
    try {
      localStorage.setItem("gorila-2", JSON.stringify(options));
    } catch {
    }
  };
  var record = (level) => options.cien[level] || { best: 0, quick: 0 };
  // un reto llega en el enlace: ?reto=143. No hay servidor ni se guarda nada de nadie
  var dare = min(99999, max(0, parseInt(new URLSearchParams(window.location.search).get("reto"), 10) || 0));
  var view;
  var battle;
  var mode = "menu";
  var game = "cien";
  var last = 0;
  var frameId;
  var callTime = 0;
  var accum = 0;
  var frames = 0;
  var drawCost = 0;
  var told = {};
  var pulse = 0;
  var queue = [];
  var hint = 0;
  var art = assets().catch(() => null);
  var sfx = new Sound(options, art);
  var icon = (id) => '<svg><use href="#' + id + '"/></svg>';
  var input = { x: 0, z: 0, punch: false };
  var pad = { x: 0, z: 0 };
  var held = /* @__PURE__ */ new Set();
  var keys = /* @__PURE__ */ new Set();
  var movePointer = null;
  var padCenter;
  var lookPointer = null;
  var lookX = 0;
  var lookY = 0;
  function updateHome() {
    const r = record(options.level);
    $("level").innerHTML = "<span>" + LEVEL_NAMES[options.level].toUpperCase() + "</span>" + icon("turn") + "<b>" + (r.quick ? clock(r.quick) : r.best + "/100") + "</b>";
    $("level").setAttribute("aria-label", "Dificultad: " + LEVEL_NAMES[options.level] + ". " + (r.quick ? "Mejor tiempo, " + clock(r.quick) : "Récord, " + r.best + " de 100") + ". Toca para cambiarla");
    $("endlessBest").innerHTML = dare > options.sinfin ? "RETO <b>" + dare + "</b>" : options.sinfin ? "RÉCORD <b>" + options.sinfin + "</b>" : "¿CUÁNTOS AGUANTAS?";
    $("sound").innerHTML = icon(options.sound ? "vol" : "mute");
    $("sound").setAttribute("aria-label", options.sound ? "Desactivar sonido" : "Activar sonido");
  }
  function soundState() {
    save();
    updateHome();
    sfx.set(!!battle, mode === "pause" || mode === "helpPause");
  }
  function click() {
    sfx.unlock();
    sfx.fx("tap");
  }
  function openBox(kind, heading, body, close = true) {
    $("layer").hidden = false;
    $("layer").firstElementChild.className = "panel " + kind;
    $("dismiss").hidden = !close;
    $("modalBody").innerHTML = '<h2 id="modalHeading">' + heading + "</h2>" + body;
    $("layer").firstElementChild.scrollTop = 0;
    $("home").inert = true;
    $("game").inert = true;
  }
  function hideBox() {
    $("layer").hidden = true;
    $("home").inert = false;
    $("game").inert = false;
  }
  function closeBox() {
    if (mode === "pause") return resume();
    if (mode === "helpPause") return pauseScreen();
    if (mode === "result" || mode === "error") return home();
    if (mode === "loading" || mode === "pick") return;
    hideBox();
    mode = "menu";
    updateHome();
  }
  function button(id, title, css = "primary", ico = "") {
    return '<button id="' + id + '" class="' + css + '"><span>' + (ico ? icon(ico) : "") + title + "</span></button>";
  }
  function how() {
    mode = mode === "pause" ? "helpPause" : "help";
    const mobile = matchMedia("(pointer:coarse)").matches || innerWidth < 950;
    const lines = [
      ["stick", "Movimiento", mobile ? "Pulgar izquierdo para andar y derecho para girar la cámara." : "WASD o flechas. Arrastra para girar la cámara."],
      ["fist", "Golpe", mobile ? "Mantén pulsado. Cada tres golpes lanzas a uno por los aires." : "Mantén espacio. Cada tres golpes lanzas a uno por los aires."],
      ["i-dash", "Embestida", (mobile ? "" : "Tecla E. ") + "Te saca del corro y te quita de encima a los que se agarran."],
      ["i-slam", "Terremoto", (mobile ? "" : "Tecla Q. ") + "Derriba a todos los que te rodean."],
      ["ring", "Apártate", "Donde hay un círculo naranja cae una piedra. Por la franja roja embiste un forzudo."],
      ["banana", "Plátanos", "Devuelven vida. Si la tienes llena, dan furia."]
    ];
    openBox("how", "CÓMO JUGAR", '<div class="guide">' + lines.map(([id, n, t]) => "<div>" + icon(id) + "<span><b>" + n.toUpperCase() + "</b>" + t + "</span></div>").join("") + '</div><div class="note">Con la barra roja llena entras en furia: pegas más y te duele la mitad.</div>' + button("doneHelp", mode === "helpPause" ? "VOLVER" : "JUGAR"));
    $("doneHelp").onclick = mode === "helpPause" ? pauseScreen : () => start("cien");
  }
  function settings() {
    mode = "settings";
    let rows = [["sound", "Sonido"], ["music", "Música"], ["shake", "Sacudidas"], ["blood", "Sangre"]];
    openBox("settings", "AJUSTES", rows.map(([k, t]) => '<button id="opt-' + k + '" class="setting" role="switch" aria-checked="' + options[k] + '">' + t + "<i></i></button>").join("") + '<div class="setting">Dificultad</div><div class="level">' + LEVEL_NAMES.map((l, i) => '<button data-idx="' + i + '" class="' + (options.level === i ? "selected" : "") + '" aria-pressed="' + (options.level === i) + '">' + l + "</button>").join("") + "</div>" + button("doneSettings", "LISTO"));
    for (let [k] of rows) {
      const el = $("opt-" + k);
      el.onclick = () => {
        options[k] = !options[k];
        el.setAttribute("aria-checked", options[k]);
        soundState();
        click();
      };
    }
    const levels = document.querySelectorAll(".level button");
    for (let b of levels) b.onclick = () => {
      for (let n of levels) {
        n.classList.toggle("selected", n === b);
        n.setAttribute("aria-pressed", n === b);
      }
      options.level = +b.dataset.idx;
      save();
      click();
    };
    $("doneSettings").onclick = closeBox;
  }
  function home() {
    mode = "menu";
    stopLoop();
    resetInput();
    battle = null;
    hideBox();
    $("game").hidden = true;
    $("home").hidden = false;
    soundState();
  }
  function pauseScreen() {
    if (!battle || battle.over) return;
    mode = "pause";
    stopLoop();
    resetInput();
    sfx.set(true, true);
    openBox("pause", "PAUSA", button("go", "CONTINUAR", "primary", "play") + button("info", "Cómo jugar", "plain") + button("again", "Reiniciar partida", "plain") + button("exit", "Menú principal", "plain") + '<button class="round" id="pauseSound" aria-label="Cambiar sonido">' + icon(options.sound ? "vol" : "mute") + "</button>");
    $("go").onclick = resume;
    $("info").onclick = how;
    $("again").onclick = () => start();
    $("exit").onclick = home;
    $("pauseSound").onclick = () => {
      options.sound = !options.sound;
      soundState();
      $("pauseSound").innerHTML = icon(options.sound ? "vol" : "mute");
    };
  }
  function resume() {
    mode = "play";
    hideBox();
    sfx.unlock();
    sfx.set(true);
    last = performance.now();
    schedule();
  }
  // entre oleadas: una carta de tres. El color dice de qué va: ataque, aguante, furia o apuesta
  var CARDS = {
    fists: ["Puños de piedra", "Cada golpe vale por uno más", "fist", "hit"],
    reach: ["Brazos largos", "Llegas más lejos y das a uno más", "c-reach", "hit"],
    quake: ["Gran terremoto", "Alcanza a los de más lejos", "i-slam", "hit"],
    haste: ["Pies de plomo", "El terremoto se recarga antes", "c-clock", "hit"],
    dash: ["Embestida ágil", "La embestida se recarga antes", "i-dash", "hit"],
    bowl: ["Bolos", "El que lanzas tumba a dos más", "c-bowl", "hit"],
    bat: ["Bateador", "Devuelves piedras con más margen, y tumban a más", "ring", "hit"],
    hide: ["Piel gruesa", "Los golpes te quitan menos", "c-hide", "life"],
    hunger: ["Más hambre", "Los plátanos curan más y cae otro por oleada", "banana", "life"],
    leech: ["Segundo aire", "Recuperas vida con cada hombre que tumbas", "c-drop", "life"],
    rest: ["Siesta", "Recuperas 40 de vida ahora mismo", "c-heart", "life"],
    swift: ["Pies ligeros", "Corres más", "c-swift", "life"],
    rage: ["Sangre caliente", "La furia se llena antes", "fire", "rage"],
    fury: ["Furia larga", "La furia dura dos segundos más", "fire", "rage"],
    roar: ["Rugido", "Al entrar en furia derribas a los de cerca", "vol", "rage"],
    double: ["Doble o nada", "La próxima oleada trae casi el doble. Si la superas, eliges dos cartas", "c-dice", "risk"],
    giant: ["Gigante", "Creces: pegas más, llegas más lejos y te duele menos", "c-giant", "big"],
    seismic: ["Embestida sísmica", "Cada embestida acaba en un temblor", "i-slam", "big"],
    beast: ["Furia sin freno", "Cada hombre que tumbas alarga la furia", "fire", "big"],
    feast: ["Banquete", "Toda la vida y cinco plátanos", "banana", "big"]
  };
  var roman = (n) => ["", "", " II", " III"][n] || "";
  var build = () => Object.entries(battle.perks).map(([k, n]) => CARDS[k][0] + roman(n)).join(" · ");
  // las manos siguen aporreando cuando sale un cuadro: durante un instante no se puede tocar nada
  function hold(ms) {
    const body = $("modalBody");
    body.classList.add("held");
    setTimeout(() => body.classList.remove("held"), ms);
  }
  function pick(cards) {
    mode = "pick";
    resetInput();
    const second = battle.picks < (battle.lastPicks || 1);
    battle.lastPicks = battle.picks;
    const big = cards.some((k) => PERKS[k].big);
    const face = (k) => {
      const [name, text, ico, kind] = CARDS[k], n = battle.owned(k), top = PERKS[k].max, ally = PERKS[k].with.find((q) => battle.owned(q));
      return '<button class="card ' + kind + '" data-key="' + k + '">' + icon(ico) + "<span><b>" + name + (top < 9 ? roman(n + 1) : "") + "</b><small>" + text + "</small>" + (ally ? "<em>Combina con " + CARDS[ally][0] + "</em>" : "") + "</span></button>";
    };
    openBox("pick", second ? "Y OTRA MÁS" : big ? "MEJORA GRANDE" : "ELIGE UNA", '<div class="cards">' + cards.map(face).join("") + "</div>" + (build() ? '<div class="note">Llevas: ' + build() + "</div>" : '<div class="note">Te dura toda la partida.</div>'), false);
    hold(420);
    for (const b of document.querySelectorAll(".card")) b.onclick = () => take(b.dataset.key);
  }
  function take(key) {
    if (mode !== "pick" || $("modalBody").classList.contains("held") || !battle.choose(key)) return;
    sfx.fx("pick");
    told.build = true;
    resume();
  }
  var tally = (...cells) => '<div class="summary">' + cells.map(([n, t]) => "<div><strong>" + n + "</strong><small>" + t + "</small></div>").join("") + "</div>";
  function finish() {
    mode = "result";
    resetInput();
    sfx.set(false);
    const g = battle, trained = g.ease > 0;
    options.top = max(options.top, g.ko);
    // quien se defiende avanza más deprisa en el rodaje
    options.plays = min(WARMUP, options.plays + (g.win || g.ko >= 60 ? 1 : 0.5));
    const spirit = { s: g.splits, t: g.time, k: g.ko };
    const warm = trained ? '<div class="note">' + (ease() > 0 ? "Rodaje: la próxima aprieta algo más." : "Se acabó el rodaje: ahora va en serio.") + "</div>" : "";
    const near = (n, of) => '<div class="near"><i style="width:' + min(100, 100 * n / of).toFixed(1) + '%"></i></div>';
    if (g.mode === "sinfin") {
      const fresh = g.ko > options.sinfin, before = options.sinfin;
      options.sinfin = max(options.sinfin, g.ko);
      if (fresh) options.ghosts.sinfin = spirit;
      const close = !fresh && before - g.ko <= max(5, before * 0.12);
      options.oleada = max(options.oleada, g.wave);
      const message = dare && g.ko > dare ? "¡Reto superado! Eran " + dare + "." : dare && dare > before ? (g.ko === dare ? "Te faltó 1" : "Te faltaron " + (dare + 1 - g.ko)) + " para superar el reto." : fresh ? "¡Nuevo récord!" : close ? (before === g.ko ? "¡Has igualado tu récord!" : "¡Casi! Te quedaste a " + (before - g.ko) + " de tu récord.") : "Tu récord: " + options.sinfin + ".";
      save();
      updateHome();
      openBox("result endless", g.ko + (g.ko === 1 ? " HOMBRE" : " HOMBRES"), "<p>" + (g.ko === 1 ? "hizo" : "hicieron") + " falta para tumbar al gorila. <b>" + message + "</b></p>" + tally([g.wave, "OLEADA"], [clock(g.time), "TIEMPO"], ["×" + g.bestCombo, "COMBO MÁX."]) + (before && !fresh ? near(g.ko, before) : "") + (build() ? '<div class="note build">' + build() + "</div>" : "") + button("again", "OTRA PARTIDA") + '<div class="pair">' + button("dare", "RETAR", "sub", "share") + button("exit", "MENÚ", "sub") + "</div>" + warm, false);
      $("dare").onclick = () => share(g.ko);
    } else {
      const r = record(g.level), quicker = g.win && (!r.quick || g.time < r.quick), better = g.ko > r.best;
      if (better || quicker) options.ghosts["cien" + g.level] = spirit;
      options.cien = [0, 1, 2].map((i) => i === g.level ? { best: max(r.best, g.ko), quick: quicker ? g.time : r.quick } : record(i));
      save();
      updateHome();
      const message = g.win ? quicker ? "¡Nuevo mejor tiempo!" : "Mejor tiempo: " + clock(r.quick) + "." : better ? "¡Nuevo récord!" : "Tu récord: " + r.best + ".";
      const few = 100 - g.ko <= 12;
      openBox("result", g.win ? "¡VICTORIA!" : few ? "¡CASI!" : "DERROTA", "<p>" + (g.win ? "Ni cien hombres han podido contigo." : 100 - g.ko === 1 ? "Solo te quedaba uno." : (few ? "Solo te quedaban " : "Te quedaban ") + (100 - g.ko) + ".") + " <b>" + message + "</b></p>" + tally([g.ko + "/100", LEVEL_NAMES[g.level].toUpperCase()], [clock(g.time), "TIEMPO"], ["×" + g.bestCombo, "COMBO MÁX."]) + (g.win ? "" : near(g.ko, 100)) + button("again", "OTRA PARTIDA") + '<div class="pair">' + button("more", "SIN FIN", "sub", "loop") + button("exit", "MENÚ", "sub") + "</div>" + warm, false);
      $("more").onclick = () => start("sinfin");
    }
    $("again").onclick = () => start(game, true);
    $("exit").onclick = home;
    hold(350);
  }
  // retar es mandar un enlace con tu marca
  async function share(n) {
    const url = (window.location.protocol.startsWith("http") ? window.location.origin + window.location.pathname : "https://marioeducastur.github.io/juegos/gorila-vs-100/") + "?reto=" + n;
    const text = "Hicieron falta " + n + " hombres para tumbar a mi gorila. ¿Aguantas más?";
    const say = (t) => $("dare") && ($("dare").firstElementChild.textContent = t);
    try {
      if (navigator.share) return await navigator.share({ title: "Gorila vs 100 hombres", text, url });
      await navigator.clipboard.writeText(text + " " + url);
      say("ENLACE COPIADO");
    } catch (e) {
      if (e.name !== "AbortError") prompt("Copia el enlace del reto:", url);
    }
  }
  function dared() {
    mode = "dare";
    openBox("dare", "¿PUEDES CON " + dare + "?", "<p>Hicieron falta <b>" + dare + " hombres</b> para tumbar al gorila de quien te reta. Aguanta más que él.</p>" + button("accept", "ACEPTAR", "primary", "play") + button("dareHow", "Cómo jugar", "plain"));
    $("accept").onclick = () => start("sinfin");
    $("dareHow").onclick = how;
  }
  function callout(title, n, hot = false) {
    callTime = n;
    $("callout").hidden = false;
    $("callout").textContent = title;
    $("callout").classList.toggle("hot", hot);
    $("callout").style.opacity = 1;
  }
  // este espera a que acabe el que haya
  var after = (title, n, hot) => queue.push([title, n, hot]);
  // cada aviso, una vez por partida
  function tell(key, title, n = 1.3, wait = false) {
    if (told[key]) return;
    told[key] = true;
    if (wait && callTime > 0.2) after(title, n, true);
    else callout(title, n, true);
  }
  var buzz = (n) => options.shake && navigator.vibrate?.(n);
  function event(k, e) {
    view.onEvent(k, e);
    sfx.fx(k === "streak" ? k + e.rank : k);
    if (options.blood && (k === "throw" || k === "impact" && e.ko)) sfx.fx("splat");
    if (k === "instinct") told.instinct = battle.time;
    if (k === "fury") told.instinct === battle.time ? callout("¡REMONTADA!", 1.5, true) : callout("¡FURIA!", 1.05, true);
    if (k === "last") callout("¡ÚLTIMOS RIVALES!", 1.2);
    if (k === "surge") callout("¡AVALANCHA!", 0.86);
    if (k === "wave") {
      callout("OLEADA " + e.wave + (e.crew ? " · " + e.crew.name : ""), e.crew ? 1.9 : 1.5, true);
      if (e.crew) after(e.crew.tip, 2);
    }
    if (k === "choose") pick(e.cards);
    if (k === "streak" && e.rank > 1) tell("streak" + e.rank, ["", "", "×25 ¡IMPARABLE!", "×50 ¡SALVAJE!", "×100 ¡LEYENDA!"][e.rank], 1.1);
    if (k === "bat") callout("¡DEVUELTA!", 0.8, true);
    if (k === "dodge") callout("¡POR LOS PELOS!", 0.8, true);
    if (k === "gift") callout("¡LLEVABA COMIDA!", 1);
    if (k === "helmet" && !battle.crew) tell("helmet", "¡ESE LLEVABA CASCO!", 1);
    if (k === "clear") callout("¡OLEADA SUPERADA!", 1.6);
    if (k === "stone") tell("stone", "¡OJO A LAS PIEDRAS!");
    if (k === "aim") tell("aim", "¡UN FORZUDO COGE CARRERILLA!");
    if (k === "grip" && e.count === 2) tell("grip", "¡SACÚDETELOS!");
    if (k === "fruit") e.gold ? (callTime > 0.2 ? after : callout)("¡PLÁTANO DORADO!", 1.2, true) : tell("fruit", "¡UN PLÁTANO!", 1, true);
    if (k === "eat") callout(e.gold ? "¡VIDA Y FURIA!" : e.heal ? "+" + e.heal + " DE VIDA" : "¡MÁS FURIA!", 0.8);
    if (k === "hurt") buzz(16);
    if (k === "quake" && !e.small || k === "ram") buzz(34);
    if (k === "bat") buzz(24);
    if (k === "impact" && e.ko && game === "sinfin") milestone(battle.ko);
    if (k === "loss" || k === "win") {
      $("controls").style.opacity = 0;
      $("callout").hidden = true;
    }
  }
  // superar el reto, o tu propio récord, se celebra en el momento
  function milestone(n) {
    const key = dare && n > dare && !told.dare ? "dare" : options.sinfin > 9 && n > options.sinfin && !told.best ? "best" : "";
    if (!key) return;
    tell(key, key === "dare" ? "¡RETO SUPERADO!" : "¡NUEVO RÉCORD!", 1.8);
    sfx.fx("record");
  }
  function setText(node, value) {
    if (node.textContent !== String(value)) node.textContent = value;
  }
  function cool(key, time, period) {
    const button2 = $(key);
    button2.classList.toggle("waiting", time > 0);
    button2.classList.toggle("call", !time && battle.grips > 1);
    if (time > 0) button2.style.setProperty("--cool", (100 * (1 - time / period)).toFixed(1) + "%");
    else button2.style.removeProperty("--cool");
    setText(button2.querySelector("i"), time > 0 ? Math.ceil(time) : "");
  }
  var hour = -1;
  function hud(dt) {
    const h = battle.hero, endless = battle.mode === "sinfin";
    setText($("healthVal"), h.hp);
    setText($("time"), clock(battle.time));
    setText($("kos"), endless ? battle.ko : 100 - battle.ko);
    setText($("left"), endless ? dare && battle.ko <= dare ? "RETO " + dare : "OLEADA " + max(1, battle.wave) : "QUEDAN");
    $("enemyHealth").style.transform = "scaleX(" + (endless ? battle.waveSize ? clampOpacity((battle.alive + battle.toSpawn) / battle.waveSize) : 1 : (100 - battle.ko) / 100) + ")";
    setText($("chain"), battle.combo > 1 ? "×" + battle.combo : "");
    $("chain").className = "r" + streak(battle.combo);
    $("chain").style.opacity = min(1, battle.comboTime * 2.7);
    $("chain").style.setProperty("--left", min(1, battle.comboTime / 2).toFixed(2));
    $("health").style.transform = "scaleX(" + h.hp / 100 + ")";
    $("health").classList.toggle("low", h.hp < 31);
    $("energy").style.transform = "scaleX(" + (battle.fury > 0 ? battle.fury / battle.furyFull : min(1, battle.energy / 100)) + ")";
    $("game").classList.toggle("enraged", battle.fury > 0);
    setText($("rage").lastElementChild, battle.fury > 0 ? "FURIA · " + Math.ceil(battle.fury) + " s" : "FURIA");
    $("damage").style.opacity = clampOpacity(h.hurt * 2.5 + battle.grips * 0.07 + (h.hp < 25 ? 0.32 + 0.14 * Math.cos(battle.age * 6) : 0));
    cool("slam", h.slam, h.slamFull);
    cool("dash", h.dash, h.dashFull);
    race();
    coach(dt);
    pulse -= dt;
    if (h.hp < 25 && !battle.over && pulse <= 0) {
      pulse = 0.5 + h.hp * 0.016;
      sfx.fx("beat");
    }
    if (hour !== hourOf(battle.wave)) $("sky").className = "sky" + (hour = hourOf(battle.wave));
    callTime -= dt;
    if (callTime <= 0 && queue.length && !battle.over) callout(...queue.shift());
    if (callTime <= 0) $("callout").hidden = true;
    else $("callout").style.opacity = clampOpacity(callTime * 4.2);
  }
  var clampOpacity = (v) => max(0, min(1, v));
  // el fantasma: cuántos hombres llevas de más o de menos que en tu mejor partida, a esta misma hora
  function race() {
    const best = options.ghosts[battle.mode === "sinfin" ? "sinfin" : "cien" + battle.level];
    if (!best || battle.time < 3 || battle.over) return setText($("pace"), "");
    const t = battle.time, i = best.s.findIndex((s) => s > t), from = i > 0 ? best.s[i - 1] : 0;
    const then = t >= best.t ? best.k : i < 0 ? best.s.length * 5 : floor(i * 5 + 5 * (t - from) / (best.s[i] - from || 1));
    const ahead = battle.ko - then;
    setText($("pace"), ahead > 0 ? "▲" + ahead : ahead < 0 ? "▼" + -ahead : "=");
    $("pace").className = ahead < 0 ? "behind" : "";
    if (ahead > 4 && t > 12) tell("ahead", "¡VAS MEJOR QUE EN TU RÉCORD!", 1.5);
  }
  // en las dos primeras partidas, pistas de una en una y solo cuando vienen a cuento
  function coach(dt) {
    hint -= dt;
    if (options.plays > 1.5 || battle.over || callTime > 0 || hint > 0) return;
    const h = battle.hero, close = battle.count((e) => !e.dead && dist(e, h) < 3.8), say = (key, text, id) => {
      if (told[key]) return false;
      tell(key, text, 2.2);
      hint = 5;
      if (id) {
        $(id).classList.add("show");
        setTimeout(() => $(id).classList.remove("show"), 2600);
      }
      return true;
    };
    if (battle.time > 0.6 && !battle.ko && !h.swings && say("c-punch", "MANTÉN PULSADO EL PUÑO", "punch")) return;
    if (close >= 4 && !h.slam && say("c-slam", "TE RODEAN: ¡TERREMOTO!", "slam")) return;
    if (h.hp < 55 && battle.fruit.length && say("c-fruit", "¡A POR EL PLÁTANO!")) return;
    if (battle.time > 16 && !h.dash && close >= 2) say("c-dash", "SAL DE AHÍ: EMBISTE", "dash");
  }
  var backupFrame = 0;
  function stopLoop() {
    cancelAnimationFrame(frameId);
    clearTimeout(backupFrame);
  }
  function schedule() {
    frameId = requestAnimationFrame(loop);
    backupFrame = setTimeout(loop, Math.max(8, 33 - (performance.now() - last)));
  }
  function loop() {
    stopLoop();
    const now = performance.now();
    if (now - last < 9 && mode === "play") {
      schedule();
      return;
    }
    if (mode !== "play") return;
    let dt = min(0.08, max(0, (now - last) / 1e3));
    last = now;
    input.x = pad.x + Number(keys.has("KeyD") || keys.has("ArrowRight")) - Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    input.z = pad.z + Number(keys.has("KeyS") || keys.has("ArrowDown")) - Number(keys.has("KeyW") || keys.has("ArrowUp"));
    input.punch = held.size > 0 || keys.has("Space");
    view.cam.relative(input);
    let gap = min(dt, battle.hitStop);
    battle.hitStop -= gap;
    battle.slow = max(0, battle.slow - dt);
    let slow = battle.slow ? 0.35 : options.shake && view.kick > 0.56 ? 0.68 : 1;
    accum += (dt - gap) * slow;
    while (accum >= 1 / 60) {
      if (mode !== "play") {   // ha salido una carta a mitad
        accum = 0;
        break;
      }
      battle.tick(1 / 60, input);
      accum -= 1 / 60;
    }
    const tick = performance.now();
    if (view.resizePending) view.resize();
    view.paint(battle, dt, options.shake);
    hud(dt);
    if (battle.age > 0.28) {
      drawCost += min(80, performance.now() - tick);
      frames++;
      if (frames >= 25) {
        if (drawCost / frames > 20 && view.ease()) {
          options.calidad = view.quality;
          save();
        }
        drawCost = 0;
        frames = 0;
      }
    }
    if (battle.endTime > (battle.win ? 1.95 : 1)) return finish();
    schedule();
  }
  // again: repetir tras perder entra directo, sin la presentación
  async function start(which = game, again = false) {
    if (mode === "loading") return;
    game = which;
    mode = "loading";
    sfx.unlock();
    sfx.set(true);
    stopLoop();
    resetInput();
    hideBox();
    if (!view) {
      const b = $(game === "sinfin" ? "endless" : "start"), label = b.firstElementChild.innerHTML;
      pace.slice = 50;
      $("start").disabled = $("endless").disabled = true;
      b.firstElementChild.textContent = "CARGANDO…";
      let contents = await art;
      if (!contents) contents = await assets().catch(() => null);
      $("start").disabled = $("endless").disabled = false;
      b.firstElementChild.innerHTML = label;
      if (!contents) {
        mode = "error";
        sfx.set(false);
        openBox("err", "SIN CONEXIÓN", "<p>No se pudo cargar la selva.</p>" + button("retry", "REINTENTAR"));
        $("retry").onclick = () => {
          mode = "menu";
          start();
        };
        art = assets().catch(() => null);
        return;
      }
      view = new World($("world"), contents, max(0, (options.calidad || 0) - 1));   // un escalón mejor que la última vez, por si aquel día iba lento por otra cosa
    }
    $("game").hidden = false;
    $("home").hidden = true;
    $("controls").style.opacity = 1;
    told = {};
    queue = [];
    pulse = 0;
    hint = 0;
    battle = new Battle(options.level, event, game, ease());
    if (again) battle.age = 0.7;
    $("game").classList.toggle("novice", options.plays < 3);
    view.blood = options.blood;
    view.reset();
    sfx.roar();
    mode = "play";
    accum = 0;
    view.paint(battle, 0, false);
    hud(0);
    last = performance.now();
    drawCost = 0;
    frames = 0;
    callTime = 0;
    $("callout").hidden = true;
    schedule();
    if (document.hidden) pauseScreen();
  }
  function releaseStick() {
    movePointer = null;
    pad.x = pad.z = 0;
    $("nub").style.transform = "";
    $("joystick").style.transform = "";
  }
  function resetInput() {
    releaseStick();
    lookPointer = null;
    held.clear();
    keys.clear();
    for (let id of ["punch", "slam", "dash"]) $(id).classList.remove("held");
  }
  function updateStick(e) {
    if (e.pointerId !== movePointer) return;
    let dx = e.clientX - padCenter.x, dz = e.clientY - padCenter.y;
    let raw = sqrt(dx * dx + dz * dz) || 1, amount = min(1, raw / padCenter.r);
    pad.x = dx / raw * amount;
    pad.z = dz / raw * amount;
    $("nub").style.transform = "translate(" + pad.x * padCenter.r + "px," + pad.z * padCenter.r + "px)";
  }
  $("joystickZone").addEventListener("pointerdown", (e) => {
    if (mode !== "play" || movePointer !== null) return;
    e.preventDefault();
    movePointer = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    const b = $("joystick").getBoundingClientRect(), R = b.width * 0.5;
    let x = b.x + R, y = b.y + R;
    if (Math.hypot(e.clientX - x, e.clientY - y) > R * 1.12) {
      const X = max(R + 4, min(innerWidth * 0.46, e.clientX)), Y = min(innerHeight - R - 2, max(R + 21, e.clientY));
      $("joystick").style.transform = "translate(" + (X - x) + "px," + (Y - y) + "px)";
      x = X;
      y = Y;
    }
    padCenter = { x, y, r: b.width * 0.303 };
    updateStick(e);
  });
  $("joystickZone").addEventListener("pointermove", updateStick);
  for (let type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    $("joystickZone").addEventListener(type, (e) => {
      if (e.pointerId === movePointer) releaseStick();
    });
  }
  for (let id of ["punch", "slam", "dash"]) {
    const b = $(id);
    b.addEventListener("pointerdown", (e) => {
      if (mode !== "play" || battle.over) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      if (id === "punch") held.add(e.pointerId);
      b.classList.add("held");
      battle.press(id);
    });
    for (let type of ["pointerup", "pointercancel", "lostpointercapture"]) {
      b.addEventListener(type, (e) => {
        held.delete(e.pointerId);
        b.classList.remove("held");
      });
    }
    b.onclick = (e) => {
      if (e.detail === 0 && battle && mode === "play") battle.press(id);
    };
  }
  window.addEventListener("keydown", (e) => {
    if (mode === "pick" && /^(Digit|Numpad)[1-3]$/.test(e.code)) return document.querySelectorAll(".card")[e.code.slice(-1) - 1]?.click();
    if (mode === "result" && e.code === "KeyR" && !e.repeat) return $("again").click();
    if (["Escape", "KeyP"].includes(e.code) && !e.repeat) {
      if (mode === "play") pauseScreen();
      else if (mode !== "menu") closeBox();
      return;
    }
    if (mode !== "play") return;
    let action = { Space: "punch", KeyQ: "slam", KeyE: "dash", ShiftLeft: "dash" }[e.code];
    if (action || e.code.startsWith("Arrow")) e.preventDefault();
    if (action && !e.repeat) battle.press(action);
    keys.add(e.code);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  $("start").onclick = () => start("cien");
  $("endless").onclick = () => start("sinfin");
  $("level").onclick = () => {
    options.level = (options.level + 1) % 3;
    save();
    updateHome();
    click();
  };
  $("how").onclick = () => {
    click();
    how();
  };
  $("sound").onclick = () => {
    options.sound = !options.sound;
    soundState();
    click();
  };
  $("settings").onclick = () => {
    click();
    settings();
  };
  $("pauser").onclick = pauseScreen;
  $("dismiss").onclick = closeBox;
  $("layer").onclick = (e) => {
    if (e.target === $("layer") && !$("dismiss").hidden) closeBox();
  };
  window.addEventListener("blur", () => {
    resetInput();
    if (mode === "play") pauseScreen();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (mode === "play") pauseScreen();
      if (sfx.ctx) sfx.ctx.suspend().catch(() => {
      });
    }
  });
  window.addEventListener("resize", () => {
    releaseStick();
    if (view && battle) {
      if (mode === "play") view.resizePending = true;
      else {
        view.resize();
        view.paint(battle, 0, false);
      }
    }
  });
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("gesturestart", (e) => e.preventDefault());
  var look = $("cameraZone");
  look.addEventListener("pointerdown", (e) => {
    if (mode !== "play" || lookPointer !== null || battle.over) return;
    e.preventDefault();
    lookPointer = e.pointerId;
    lookX = e.clientX;
    lookY = e.clientY;
    look.setPointerCapture(e.pointerId);
  });
  look.addEventListener("pointermove", (e) => {
    if (e.pointerId !== lookPointer || !view || mode !== "play") return;
    view.cam.aim((e.clientX - lookX) / innerWidth, (e.clientY - lookY) / innerHeight);
    lookX = e.clientX;
    lookY = e.clientY;
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    look.addEventListener(type, (e) => {
      if (e.pointerId === lookPointer) lookPointer = null;
    });
  }
  $("vuelta").hidden = !window.location.pathname.includes("/juegos/");
  updateHome();
  if (dare) dared();
})();
