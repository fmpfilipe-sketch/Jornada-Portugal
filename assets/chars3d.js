/* Personagens 3D (Mateo e Inês), construídas em código com three.js.
   Estilo desenho animado: sombreado em degraus e contorno preto.
   Cada personagem tem um esqueleto simples (grupos) e animações por nome:
   idle, wave, doubt, happy, worried, celebrate, jump, talk, point, nod. */
import * as THREE from 'three';

const INK = '#1e1a16';
const OUT = 0.011;

/* ---------- materiais ---------- */
function makeGradient() {
  const d = new Uint8Array([155, 155, 155, 255, 212, 212, 212, 255, 255, 255, 255, 255]);
  const t = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
}
const GRAD = makeGradient();
const toonCache = new Map();
function toon(color, key, extra) {
  const k = color + (key || '');
  if (!toonCache.has(k)) toonCache.set(k, new THREE.MeshToonMaterial(Object.assign({ color, gradientMap: GRAD }, extra || {})));
  return toonCache.get(k);
}
const basicCache = new Map();
function basic(color, extra) {
  const k = color + (extra ? JSON.stringify(extra) : '');
  if (!basicCache.has(k)) basicCache.set(k, new THREE.MeshBasicMaterial(Object.assign({ color }, extra || {})));
  return basicCache.get(k);
}
const outlineCache = new Map();
function outlineMat(w) {
  const k = w.toFixed(4);
  if (!outlineCache.has(k)) {
    const m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n\ttransformed += normal * ' + k + ';');
    };
    m.customProgramCacheKey = () => 'outline' + k;
    outlineCache.set(k, m);
  }
  return outlineCache.get(k);
}

/* ---------- peças ---------- */
function part(geo, color, o) {
  o = o || {};
  const mesh = new THREE.Mesh(geo, o.mat || toon(color, o.key, o.extra));
  if (o.outline !== false) mesh.add(new THREE.Mesh(geo, outlineMat(o.ow || OUT)));
  if (o.pos) mesh.position.set(o.pos[0], o.pos[1], o.pos[2]);
  if (o.rot) mesh.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
  if (o.scale) mesh.scale.set(o.scale[0], o.scale[1], o.scale[2]);
  return mesh;
}
const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 8, 18);
const sph = (r, w, h) => new THREE.SphereGeometry(r, w || 24, h || 16);
function disk(r, color, z, xy) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), basic(color));
  m.position.set(xy ? xy[0] : 0, xy ? xy[1] : 0, z);
  return m;
}
/* ponto à superfície da cabeça: yaw (esq./dir.), pitch (positivo = para baixo) */
function anchor(parent, center, yaw, pitch, dist) {
  const g = new THREE.Group();
  g.position.copy(center);
  g.rotation.set(pitch, yaw, 0, 'YXZ');
  parent.add(g);
  const inner = new THREE.Group();
  inner.position.z = dist;
  g.add(inner);
  return inner;
}
function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

/* ---------- texturas desenhadas em canvas ---------- */
function shirtPrint() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#1f2433'; x.font = 'italic 700 34px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  const txt = 'estudar · portugal · estudar · portugal · ';
  const R = 92, n = txt.length;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    x.save(); x.translate(128 + R * Math.cos(a), 128 + R * Math.sin(a)); x.rotate(a + Math.PI / 2);
    x.fillText(txt[i], 0, 0); x.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function ribTexture(base) {
  const c = document.createElement('canvas'); c.width = 64; c.height = 8;
  const x = c.getContext('2d');
  x.fillStyle = base; x.fillRect(0, 0, 64, 8);
  x.fillStyle = 'rgba(120,95,60,0.16)';
  for (let i = 0; i < 64; i += 8) x.fillRect(i, 0, 3, 8);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1);
  return t;
}

/* ---------- esqueleto base ---------- */
function skeleton(dims) {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const J = {};
  J.body = body;
  J.hips = new THREE.Group(); J.hips.position.y = dims.hipY; body.add(J.hips);
  J.spine = new THREE.Group(); J.hips.add(J.spine);
  J.chest = new THREE.Group(); J.chest.position.y = dims.chestY; J.spine.add(J.chest);
  J.neck = new THREE.Group(); J.neck.position.y = dims.neckY; J.chest.add(J.neck);
  J.head = new THREE.Group(); J.head.position.y = 0.05 + (dims.headLift || 0); J.neck.add(J.head);
  for (const s of [1, -1]) {
    const k = s > 0 ? 'L' : 'R';
    const sh = new THREE.Group(); sh.position.set(s * dims.shX, dims.shY, 0); J.chest.add(sh);
    const el = new THREE.Group(); el.position.y = -dims.upper; sh.add(el);
    const wr = new THREE.Group(); wr.position.y = -dims.fore; el.add(wr);
    J['sh' + k] = sh; J['el' + k] = el; J['wr' + k] = wr;
    const hp = new THREE.Group(); hp.position.set(s * dims.legX, -0.02, 0); J.hips.add(hp);
    const kn = new THREE.Group(); kn.position.y = -dims.thigh; hp.add(kn);
    const an = new THREE.Group(); an.position.y = -dims.shin; kn.add(an);
    J['hip' + k] = hp; J['kn' + k] = kn; J['an' + k] = an;
  }
  return { root, J };
}

function hand(wr, skin, s) {
  const h = part(sph(0.058), skin, { scale: [0.82, 1.08, 0.66], pos: [0, -0.045, 0] });
  wr.add(h);
  wr.add(part(cap(0.018, 0.035), skin, { pos: [s * 0.042, -0.03, 0.022], rot: [0.3, 0, s * 0.5], ow: 0.008 }));
}

function shoe(an, color, sole) {
  const g = new THREE.Group(); g.position.set(0, -0.045, 0.035); an.add(g);
  g.add(part(cap(0.062, 0.12), color, { rot: [Math.PI / 2, 0, 0], scale: [1.08, 1, 0.82] }));
  g.add(part(cap(0.066, 0.13), sole, { rot: [Math.PI / 2, 0, 0], scale: [1.12, 1, 0.32], pos: [0, -0.04, 0.0] }));
  g.add(part(new THREE.BoxGeometry(0.05, 0.012, 0.06), sole, { pos: [0, 0.052, 0.05], rot: [-0.35, 0, 0], ow: 0.006 }));
}

/* ---------- rosto ---------- */
function face(J, o) {
  const R = o.R, C = new THREE.Vector3(0, o.headCY, 0);
  const head = part(sph(R, 40, 28), o.skin, { pos: [0, o.headCY, 0], scale: [1.02, 1.04, 1] });
  J.head.add(head);
  J.head.add(part(sph(0.058), o.skin, { pos: [R * 0.98, o.headCY - 0.01, 0], scale: [0.45, 1, 0.8] }));
  J.head.add(part(sph(0.058), o.skin, { pos: [-R * 0.98, o.headCY - 0.01, 0], scale: [0.45, 1, 0.8] }));
  // pescoço
  J.neck.add(part(cap(o.neckR || 0.062, o.neckLen || 0.08), o.skin, { pos: [0, o.neckY || 0.03, 0] }));

  const F = { eyes: [], brows: [] };
  for (const s of [1, -1]) {
    const a = anchor(J.head, C, s * 0.34, 0.1, R - 0.03);
    const g = new THREE.Group(); a.add(g);
    g.add(part(sph(0.074, 24, 18), '#ffffff', { scale: [1, 1.14, 0.42], ow: 0.012, key: 'eyewhite' }));
    const ir = new THREE.Group(); ir.position.z = 0.032; g.add(ir);
    if (o.irisRing) { ir.add(disk(0.054, o.irisRing, 0)); ir.add(disk(0.045, o.iris, 0.0005)); }
    else ir.add(disk(0.054, o.iris, 0));
    ir.add(disk(0.03, '#140b06', 0.001));
    ir.add(disk(0.016, '#ffffff', 0.002, [0.019, 0.023]));
    ir.add(disk(0.008, '#ffffff', 0.002, [-0.016, -0.018]));
    if (o.lashes) {
      const l = part(cap(0.009, 0.085), INK, { rot: [0, 0, Math.PI / 2 + s * 0.12], pos: [0, 0.08, 0.012], outline: false });
      g.add(l);
      g.add(part(cap(0.007, 0.024), INK, { rot: [0, 0, s * -0.9], pos: [s * 0.07, 0.072, 0.01], outline: false }));
    }
    F.eyes.push({ g, ir });
    const b = anchor(J.head, C, s * 0.34, -0.24, R + 0.004);
    const brow = part(cap(o.browR, 0.085), o.browColor, { rot: [0, 0, Math.PI / 2], ow: 0.006 });
    b.add(brow);
    F.brows.push({ m: brow, s, a: b });
    // bochechas
    const ch = anchor(J.head, C, s * 0.6, 0.3, R + 0.002);
    const blush = new THREE.Mesh(new THREE.CircleGeometry(0.046, 24), basic('#ee8f86', { transparent: true, opacity: 0.38, depthWrite: false }));
    ch.add(blush);
  }
  // nariz
  const n = anchor(J.head, C, 0, 0.26, R - 0.008);
  n.add(part(sph(0.032), o.skin, { scale: [1, 0.85, 0.9], ow: 0.007, key: 'nose', extra: {} }));
  // boca
  const ma = anchor(J.head, C, 0, 0.45, R + 0.003);
  const mouth = new THREE.Group(); ma.add(mouth);
  const mw = new THREE.Group(); mw.scale.setScalar(1.3); mouth.add(mw);
  mw.add(new THREE.Mesh(new THREE.CircleGeometry(0.08, 32, Math.PI, Math.PI), basic(INK)));
  const inside = new THREE.Mesh(new THREE.CircleGeometry(0.069, 32, Math.PI, Math.PI), basic('#7a2430')); inside.position.z = 0.001; mw.add(inside);
  const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.03, 20), basic('#df6b78')); tongue.position.set(0, -0.046, 0.0015); mw.add(tongue);
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(0.112, 0.024), basic('#ffffff')); teeth.position.set(0, -0.012, 0.002); mw.add(teeth);
  F.mouth = mouth;
  return F;
}

/* ---------- MATEO ---------- */
export function buildMateo() {
  const D = { hipY: 0.86, chestY: 0.22, neckY: 0.27, shX: 0.245, shY: 0.2, upper: 0.27, fore: 0.24, legX: 0.1, thigh: 0.38, shin: 0.36 };
  const { root, J } = skeleton(D);
  const skin = '#efc29c', jacket = '#b97b3a', tee = '#f1e8d8', jeans = '#93a6b8', shoes = '#e8d6b2', hair = '#4a2a17';

  // calças
  J.hips.add(part(sph(0.2), jeans, { scale: [1.14, 0.55, 0.76], pos: [0, 0.0, 0] }));
  for (const k of ['L', 'R']) {
    J['hip' + k].add(part(cap(0.088, 0.33), jeans, { pos: [0, -0.19, 0] }));
    J['kn' + k].add(part(cap(0.076, 0.31), jeans, { pos: [0, -0.17, 0] }));
    shoe(J['an' + k], shoes, '#fbf7ef');
  }
  // t-shirt
  J.spine.add(part(cap(0.19, 0.2), tee, { pos: [0, 0.25, 0], scale: [1.16, 1, 0.72] }));
  const print = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ map: shirtPrint(), transparent: true, depthWrite: false }));
  print.position.set(0, 0.25, 0.142); J.spine.add(print);
  // casaco aberto
  const gap = 0.95;
  J.spine.add(part(new THREE.CylinderGeometry(0.207, 0.228, 0.47, 40, 1, true, gap / 2, Math.PI * 2 - gap), jacket,
    { pos: [0, 0.165, 0], scale: [1.16, 1, 0.8], extra: { side: THREE.DoubleSide }, key: 'jacket2' }));
  J.spine.add(part(new THREE.SphereGeometry(0.207, 40, 12, Math.PI / 2 + gap / 2, Math.PI * 2 - gap, 0, Math.PI / 2), jacket,
    { pos: [0, 0.4, 0], scale: [1.16, 0.5, 0.8], extra: { side: THREE.DoubleSide }, key: 'jacket2' }));
  for (const s of [1, -1]) {
    // gola
    J.spine.add(part(new THREE.BoxGeometry(0.1, 0.022, 0.09), jacket, { pos: [s * 0.085, 0.47, 0.085], rot: [0.6, s * 0.5, s * -0.5] }));
    // bolsos
    const t = s * 0.88, rr = 0.207;
    J.spine.add(part(new THREE.BoxGeometry(0.085, 0.075, 0.012), '#a96c2f', { pos: [Math.sin(t) * rr * 1.16, 0.3, Math.cos(t) * rr * 0.8 + 0.004], rot: [0, t * 0.9, 0], ow: 0.006 }));
  }
  for (let i = 0; i < 4; i++) {
    const t = -gap / 2 - 0.06, y = 0.06 + i * 0.1, r = 0.207 + (0.228 - 0.207) * (1 - (y - 0.165 + 0.235) / 0.47);
    J.spine.add(part(sph(0.011), '#f3e6c8', { pos: [Math.sin(t) * r * 1.16, y, Math.cos(t) * r * 0.8 + 0.006], ow: 0.004 }));
  }
  // braços
  for (const k of ['L', 'R']) {
    const s = k === 'L' ? 1 : -1;
    J['sh' + k].add(part(sph(0.075), jacket, { scale: [1, 0.9, 1] }));
    J['sh' + k].add(part(cap(0.066, 0.25), jacket, { pos: [0, -0.135, 0] }));
    J['el' + k].add(part(cap(0.06, 0.2), jacket, { pos: [0, -0.115, 0] }));
    J['el' + k].add(part(new THREE.CylinderGeometry(0.064, 0.064, 0.05, 20), '#a96c2f', { pos: [0, -0.215, 0] }));
    hand(J['wr' + k], skin, s);
  }
  const F = face(J, { R: 0.3, headCY: 0.24, skin, iris: '#5b3519', browR: 0.026, browColor: '#3a2113' });

  // cabelo encaracolado
  const C = new THREE.Vector3(0, 0.24, 0), R = 0.3;
  const capM = part(new THREE.SphereGeometry(R * 1.05, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, { pos: [0, 0.24, 0], rot: [-0.42, 0, 0] });
  J.head.add(capM);
  J.head.add(part(sph(R * 0.98), hair, { pos: [0, 0.21, -0.075], scale: [1.02, 0.95, 0.9] }));
  const rnd = rng(7);
  const sizes = [0.058, 0.07, 0.082].map(r => sph(r, 14, 10));
  const tor = new THREE.TorusGeometry(0.045, 0.02, 8, 18);
  for (let i = 0; i < 95; i++) {
    const th = Math.pow(rnd(), 0.8) * 1.35, ph = rnd() * Math.PI * 2;
    const front = Math.cos(ph);
    if (front > 0.4 && th > 0.68) continue;
    const d = R * (1.06 + rnd() * 0.05);
    const v = new THREE.Vector3(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)).multiplyScalar(d);
    if (v.z < -0.05) v.y -= 0.03;
    const m = part(sizes[(rnd() * 3) | 0], hair, { ow: 0.009 });
    m.position.copy(C).add(v);
    J.head.add(m);
    if (rnd() < 0.35) {
      const t = part(tor, '#5c3620', { ow: 0.006, key: 'curl' });
      t.position.copy(C).add(v.clone().multiplyScalar(1.07));
      t.lookAt(t.position.clone().add(v));
      J.head.add(t);
    }
  }
  // franja de caracóis na testa
  for (let i = 0; i < 9; i++) {
    const ph = -0.95 + i * (1.9 / 8), th = 0.66 + Math.sin(i * 1.7) * 0.05;
    const v = new THREE.Vector3(Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)).multiplyScalar(R * 1.04);
    const m = part(sizes[1], hair, { ow: 0.009 }); m.position.copy(C).add(v); J.head.add(m);
    const t = part(tor, '#5c3620', { ow: 0.006, key: 'curl' }); t.position.copy(C).add(v.clone().multiplyScalar(1.08));
    t.lookAt(t.position.clone().add(v)); J.head.add(t);
  }
  // patilhas
  for (const s of [1, -1]) J.head.add(part(sizes[0], hair, { pos: [s * 0.285, 0.24, 0.04], scale: [0.7, 1.3, 0.8], ow: 0.008 }));

  return finish(root, J, F, D);
}

/* ---------- INÊS ---------- */
export function buildInes() {
  const D = { headLift: 0.12, hipY: 0.84, chestY: 0.21, neckY: 0.26, shX: 0.225, shY: 0.19, upper: 0.26, fore: 0.23, legX: 0.092, thigh: 0.37, shin: 0.355 };
  const { root, J } = skeleton(D);
  const skin = '#e2ab83', sweater = '#f0e6d4', pants = '#243559', shoes = '#f6f3ec', hair = '#3b2417', gold = '#d9a93f';
  const rib = ribTexture(sweater);

  // calças com bainha dobrada
  J.hips.add(part(sph(0.19), pants, { scale: [1.1, 0.58, 0.76], pos: [0, 0.01, 0] }));
  for (const k of ['L', 'R']) {
    J['hip' + k].add(part(cap(0.083, 0.33), pants, { pos: [0, -0.19, 0] }));
    J['kn' + k].add(part(cap(0.068, 0.25), pants, { pos: [0, -0.15, 0] }));
    J['kn' + k].add(part(new THREE.CylinderGeometry(0.074, 0.074, 0.05, 20), '#2e426d', { pos: [0, -0.29, 0] }));
    J['kn' + k].add(part(cap(0.036, 0.05), skin, { pos: [0, -0.33, 0], ow: 0.006 }));
    shoe(J['an' + k], shoes, '#ffffff');
  }
  // camisola de malha
  J.spine.add(part(cap(0.175, 0.17), sweater, { pos: [0, 0.23, 0], scale: [1.12, 1, 0.75], mat: toon('#ffffff', 'rib', { map: rib }) }));
  J.spine.add(part(new THREE.TorusGeometry(0.095, 0.02, 10, 32), sweater, { pos: [0, 0.46, 0.005], rot: [Math.PI / 2 - 0.2, 0, 0] }));
  // cinto
  J.spine.add(part(new THREE.CylinderGeometry(0.178, 0.178, 0.045, 36), '#6d3f22', { pos: [0, 0.035, 0], scale: [1.12, 1, 0.76] }));
  const buckle = new THREE.Group(); buckle.position.set(0, 0.035, 0.137); J.spine.add(buckle);
  buckle.add(part(new THREE.BoxGeometry(0.052, 0.04, 0.01), gold, { ow: 0.005 }));
  buckle.add(part(new THREE.BoxGeometry(0.03, 0.02, 0.012), '#6d3f22', { outline: false }));
  // colar
  J.neck.add(part(new THREE.TorusGeometry(0.07, 0.0045, 6, 40, Math.PI), gold, { pos: [0, -0.01, 0.0], rot: [Math.PI / 2 + 0.9, 0, Math.PI], ow: 0.002 }));
  J.chest.add(part(sph(0.012), gold, { pos: [0, 0.185, 0.105], ow: 0.004 }));
  // braços: manga até meio do antebraço
  for (const k of ['L', 'R']) {
    const s = k === 'L' ? 1 : -1;
    J['sh' + k].add(part(sph(0.068), '#ffffff', { mat: toon('#ffffff', 'rib', { map: rib }) }));
    J['sh' + k].add(part(cap(0.064, 0.24), sweater, { pos: [0, -0.13, 0], mat: toon('#ffffff', 'rib', { map: rib }) }));
    J['el' + k].add(part(cap(0.064, 0.07), sweater, { pos: [0, -0.04, 0], mat: toon('#ffffff', 'rib', { map: rib }) }));
    J['el' + k].add(part(cap(0.042, 0.15), skin, { pos: [0, -0.14, 0] }));
    hand(J['wr' + k], skin, s);
  }
  const F = face(J, { R: 0.285, headCY: 0.23, skin, iris: '#5f97c9', irisRing: '#2a5683', browR: 0.017, browColor: '#2c1a10', lashes: true, neckR: 0.079, neckLen: 0.14, neckY: 0.09 });

  // cabelo ondulado pelos ombros, risca ao lado
  const C = new THREE.Vector3(0, 0.23, 0), R = 0.285;
  J.head.add(part(new THREE.SphereGeometry(R * 1.045, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.5), hair, { pos: [0, 0.23, 0], rot: [-0.55, 0, 0.1] }));
  J.head.add(part(sph(R * 1.0), hair, { pos: [0, 0.2, -0.12], scale: [1.1, 1.1, 0.8] }));
  // madeixa da risca, caída para o lado
  J.head.add(part(new THREE.TorusGeometry(0.15, 0.06, 12, 24, Math.PI * 0.9), hair, { pos: [0.02, 0.36, 0.13], rot: [-0.55, 0.15, 0.25], scale: [1.25, 1, 0.8] }));
  for (const s of [1, -1]) {
    for (let i = 0; i < 8; i++) {
      const f = i / 7;
      const y = 0.32 - f * 0.55;
      const x = s * (0.27 + 0.04 * f + 0.022 * Math.sin(i * 1.4));
      const z = 0.06 - 0.09 * f;
      J.head.add(part(sph(0.078 - 0.012 * f, 16, 12), hair, { pos: [x, y, z], scale: [0.9, 1.15, 1], ow: 0.009 }));
    }
    J.head.add(part(sph(0.07, 16, 12), hair, { pos: [s * 0.325, -0.27, -0.05], scale: [1.1, 0.8, 1.1], ow: 0.009 }));
    // brincos de argola
    J.head.add(part(new THREE.TorusGeometry(0.03, 0.006, 8, 24), gold, { pos: [s * 0.282, 0.11, 0.06], rot: [0, s * 1.2, 0], ow: 0.003 }));
  }
  for (let i = 0; i < 5; i++) {
    J.head.add(part(sph(0.085, 16, 12), hair, { pos: [-0.18 + i * 0.09, -0.24 - Math.sin(i * 1.3) * 0.02, -0.18], ow: 0.009 }));
  }
  root.scale.setScalar(0.97);
  return finish(root, J, F, D);
}

/* ---------- animação ---------- */
const JOINTS = ['body', 'hips', 'spine', 'chest', 'neck', 'head', 'shL', 'elL', 'wrL', 'shR', 'elR', 'wrR', 'hipL', 'knL', 'anL', 'hipR', 'knR', 'anR'];

function base() {
  const p = {};
  for (const j of JOINTS) p[j] = [0, 0, 0];
  p.y = 0; p.mouth = 0.22; p.smile = 1; p.browUp = 0; p.browIn = 0; p.browAsym = 0; p.lookX = 0; p.lookY = 0; p.grin = 0; p.squint = 0;
  return p;
}
function breathe(p, t, ph) {
  const b = Math.sin(t * 1.7 + ph);
  p.chest[0] += -0.015 * b;
  p.spine[2] += 0.018 * Math.sin(t * 0.7 + ph);
  p.head[0] += 0.025 * Math.sin(t * 0.9 + ph);
  p.head[2] += 0.03 * Math.sin(t * 0.6 + ph * 2);
  p.shL[2] += 0.13 + 0.015 * b; p.shR[2] -= 0.13 + 0.015 * b;
  p.elL[0] -= 0.14; p.elR[0] -= 0.14;
  p.lookX = 0.15 * Math.sin(t * 0.37 + ph); p.lookY = 0.08 * Math.sin(t * 0.29 + ph);
  return p;
}
function talking(t) { return 0.22 + 0.5 * Math.abs(Math.sin(t * 10.5) * Math.sin(t * 3.3 + 1)); }

export const POSES = {
  idle(t, ph) { return breathe(base(), t, ph); },
  happy(t, ph) {
    const p = breathe(base(), t, ph);
    p.y = 0.03 * Math.abs(Math.sin(t * 3.6));
    p.shL[2] += 0.15; p.shR[2] -= 0.15; p.elL[0] -= 0.25; p.elR[0] -= 0.25;
    p.head[2] += 0.07 * Math.sin(t * 1.8);
    p.mouth = 0.62; p.browUp = 0.02;
    return p;
  },
  wave(t, ph) {
    const p = breathe(base(), t, ph);
    p.shR = [-0.15, 0, -1.95]; p.elR = [0, 0, -(0.45 + 0.4 * Math.sin(t * 8.5))]; p.wrR = [0, 0, -0.2];
    p.head[2] -= 0.1; p.spine[2] += 0.04;
    p.mouth = 0.62; p.browUp = 0.02;
    return p;
  },
  doubt(t, ph) {
    const p = breathe(base(), t, ph);
    p.shR = [-0.95, 0.2, -0.2]; p.elR = [-1.95, 0, 0.25]; p.wrR = [0.3, 0, 0];
    p.shL = [-0.55, 0, 0.18]; p.elL = [-1.25, 0.6, 0]; p.wrL = [0, 0, 0];
    p.head[2] += 0.13; p.head[0] += 0.04; p.head[1] = 0.12 * Math.sin(t * 0.5 + ph);
    p.lookX = -0.35; p.lookY = 0.35;
    p.mouth = 0.1; p.smile = 0.4; p.browAsym = 1;
    return p;
  },
  worried(t, ph) {
    const p = breathe(base(), t, ph);
    p.shL = [-0.65, 0, 0.32]; p.shR = [-0.65, 0, -0.32]; p.elL = [-2.0, -0.4, 0]; p.elR = [-2.0, 0.4, 0];
    p.head[0] += 0.08; p.head[2] += 0.04 * Math.sin(t * 2.2);
    p.body = [0, 0, 0.02 * Math.sin(t * 9)];
    p.mouth = 0.25; p.smile = -1; p.browIn = 1; p.lookY = -0.1;
    return p;
  },
  celebrate(t, ph) {
    const p = breathe(base(), t, ph);
    const j = Math.max(0, Math.sin(t * 5.5));
    p.y = 0.13 * j;
    p.shL = [-0.2, 0, 2.35 + 0.12 * Math.sin(t * 11)]; p.shR = [-0.2, 0, -2.35 - 0.12 * Math.sin(t * 11 + 1)];
    p.elL = [0, 0, -0.35]; p.elR = [0, 0, 0.35];
    p.hipL[0] = p.hipR[0] = -0.35 * (1 - j); p.knL[0] = p.knR[0] = 0.6 * (1 - j); p.anL[0] = p.anR[0] = -0.25 * (1 - j);
    p.mouth = 0.95; p.browUp = 0.03;
    return p;
  },
  // aos pulos, braços no ar e sorriso rasgado
  jump(t, ph) {
    const p = breathe(base(), t, ph);
    const c = (t * 0.8) % 1;
    const air = c >= 0.25 && c < 0.75 ? (c - 0.25) / 0.5 : -1;
    let a, k;
    if (air >= 0) {
      k = 0; a = 0.38 * Math.sin(Math.PI * air);
      p.y = 0.28 * 4 * air * (1 - air);
      p.head[0] = -0.12 * Math.sin(Math.PI * air);
    } else {
      const u = c >= 0.75 ? (c - 0.75) / 0.5 : (c + 0.25) / 0.5;
      k = Math.sin(Math.PI * u); a = 0.5 * k;
      p.y = -0.74 * (1 - Math.cos(a));
      p.chest[0] = 0.1 * k; p.head[0] = -0.05 * k;
    }
    p.hipL[0] = p.hipR[0] = -a; p.knL[0] = p.knR[0] = 2 * a; p.anL[0] = p.anR[0] = -a;
    p.hipL[2] = 0.06; p.hipR[2] = -0.06;
    const up = 2.6 - 0.15 * k, w = 0.08 * Math.sin(t * 12);
    p.shL = [-0.1, 0, up + w]; p.shR = [-0.1, 0, -up + w];
    p.elL = [0, 0, -0.15]; p.elR = [0, 0, 0.15];
    p.wrL = [0, 0, 0.3 * Math.sin(t * 14)]; p.wrR = [0, 0, -0.3 * Math.sin(t * 14 + 0.6)];
    p.head[2] = 0.08 * Math.sin(t * 2.6);
    p.lookX = 0; p.lookY = 0.25;
    p.mouth = 1; p.grin = 1; p.squint = 0.55; p.browUp = 0.04;
    return p;
  },
  talk(t, ph) {
    const p = breathe(base(), t, ph);
    p.shR = [-0.35 + 0.1 * Math.sin(t * 1.9), 0, -0.3]; p.elR = [-1.3 + 0.3 * Math.sin(t * 2.6), 0.4, 0]; p.wrR = [0, 0, -0.4 + 0.2 * Math.sin(t * 2.6)];
    p.shL = [-0.3 + 0.1 * Math.sin(t * 1.6 + 2), 0, 0.3]; p.elL = [-1.15 + 0.3 * Math.sin(t * 2.2 + 1), -0.4, 0]; p.wrL = [0, 0, 0.4];
    p.head[0] += 0.05 * Math.sin(t * 2.3); p.head[2] += 0.05 * Math.sin(t * 1.4);
    p.mouth = talking(t); p.browUp = 0.012 * Math.sin(t * 2.3);
    return p;
  },
  point(t, ph) {
    const p = breathe(base(), t, ph);
    p.shR = [-0.4, 0, -1.25 + 0.04 * Math.sin(t * 2)]; p.elR = [-0.2, 0, -0.1]; p.wrR = [0, 0, -0.15];
    p.shL = [-0.25, 0, 0.25]; p.elL = [-1.0 + 0.2 * Math.sin(t * 2.4), -0.3, 0];
    p.head[1] = -0.22; p.head[2] -= 0.06; p.spine[1] = -0.12;
    p.lookX = -0.4;
    p.mouth = talking(t); p.browUp = 0.015;
    return p;
  },
  nod(t, ph) {
    const p = breathe(base(), t, ph);
    p.head[0] += 0.13 * Math.max(0, Math.sin(t * 3.2));
    p.shL[2] += 0.05; p.shR[2] -= 0.05; p.elL[0] -= 0.2; p.elR[0] -= 0.2;
    p.mouth = 0.45; p.browUp = 0.01;
    return p;
  }
};

function lerpPose(a, b, w) {
  const p = {};
  for (const k in a) {
    if (Array.isArray(a[k])) p[k] = [a[k][0] + (b[k][0] - a[k][0]) * w, a[k][1] + (b[k][1] - a[k][1]) * w, a[k][2] + (b[k][2] - a[k][2]) * w];
    else p[k] = a[k] + (b[k] - a[k]) * w;
  }
  return p;
}

function finish(root, J, F, D) {
  // sombra no chão
  const sh = new THREE.Mesh(new THREE.CircleGeometry(0.34, 32), basic('#000000', { transparent: true, opacity: 0.16, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.002; sh.scale.set(1, 0.55, 1);
  root.add(sh);

  const ph = Math.random() * 10;
  let cur = 'idle', prev = null, blendT = 0, nextBlink = 1 + Math.random() * 3, blinkT = -1, clock = 0;
  const api = {
    root,
    get anim() { return cur; },
    play(name) {
      if (!POSES[name] || name === cur) return;
      prev = cur; cur = name; blendT = 0;
    },
    update(dt) {
      clock += dt;
      let pose = POSES[cur](clock, ph);
      if (prev) {
        blendT += dt / 0.4;
        if (blendT >= 1) prev = null;
        else { const w = blendT * blendT * (3 - 2 * blendT); pose = lerpPose(POSES[prev](clock, ph), pose, w); }
      }
      for (const j of JOINTS) { const r = pose[j]; J[j].rotation.set(r[0], r[1], r[2]); }
      J.body.position.y = pose.y;
      // boca
      const open = Math.max(0.06, pose.mouth);
      F.mouth.scale.set((0.55 + 0.45 * Math.min(1, open * 1.4)) * (1 + 0.32 * (pose.grin || 0)), open, 1);
      F.mouth.rotation.z = pose.smile < 0 ? Math.PI : 0;
      F.mouth.position.y = pose.smile < 0 ? -0.02 : 0;
      // sobrancelhas
      for (const b of F.brows) {
        b.a.position.y = 0;
        const asym = pose.browAsym * (b.s > 0 ? 0.25 : -0.12);
        b.m.rotation.z = Math.PI / 2 - b.s * (pose.browIn * 0.28) + asym;
        b.m.position.y = pose.browUp + pose.browAsym * (b.s > 0 ? 0.015 : -0.004);
      }
      // olhos: piscar e olhar
      nextBlink -= dt;
      if (nextBlink <= 0 && blinkT < 0) { blinkT = 0; nextBlink = 2.2 + Math.random() * 3; }
      let lid = 1;
      if (blinkT >= 0) { blinkT += dt; const k = blinkT / 0.14; lid = k < 1 ? Math.abs(1 - 2 * k) : 1; if (k >= 1) blinkT = -1; }
      for (const e of F.eyes) {
        e.g.scale.y = Math.max(0.08, Math.min(lid, 1 - 0.45 * (pose.squint || 0)));
        e.ir.position.x = 0.012 * pose.lookX * -1;
        e.ir.position.y = 0.012 * pose.lookY;
      }
    }
  };
  // olhar: valores positivos de lookX = olhar para a direita do ecrã
  return api;
}
