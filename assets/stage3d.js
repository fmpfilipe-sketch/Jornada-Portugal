/* Desenha o Mateo e a Inês em 3D por cima dos lugares marcados no palco (.c3d).
   Um só canvas transparente cobre a janela; cada personagem é desenhada no
   retângulo do seu lugar. Se o 3D falhar, os desenhos 2D continuam visíveis. */
import * as THREE from 'three';
import { buildMateo, buildInes } from './chars3d.js';

const stageEl = document.getElementById('stage');
if (stageEl) start();

function start() {
  let renderer;
  try {
    const canvas = document.createElement('canvas');
    canvas.className = 'stage3d';
    document.body.appendChild(canvas);
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (e) { return; }
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;

  const BUILD = { mateo: buildMateo, ep: buildInes };
  const pool = { mateo: [], ep: [] };
  const live = new Map(); // elemento -> instância

  function makeInstance(who) {
    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd9c9a8, 1.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(2, 4, 5); scene.add(key);
    const cam = new THREE.PerspectiveCamera(18, 0.5, 0.1, 50);
    const ch = BUILD[who]();
    scene.add(ch.root);
    return { who, scene, cam, ch };
  }
  function acquire(who) { return pool[who].pop() || makeInstance(who); }

  function resize() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  }
  window.addEventListener('resize', resize); resize();

  let last = performance.now(), shown = false;
  function frame(now) {
    requestAnimationFrame(frame);
    try { draw(now); } catch (e) { document.body.classList.remove('has3d'); console.error(e); }
  }
  function draw(now) {
    const dt = Math.min(0.25, (now - last) / 1000); last = now;
    const els = Array.from(stageEl.querySelectorAll('.c3d'));
    // liberta instâncias cujo lugar desapareceu
    for (const [el, inst] of live) if (!els.includes(el)) { live.delete(el); pool[inst.who].push(inst); }
    renderer.setScissorTest(false);
    renderer.clear();
    if (!els.length) return;
    const H = window.innerHeight;
    const sr = stageEl.getBoundingClientRect();
    renderer.setScissorTest(true);
    for (const el of els) {
      const who = el.dataset.who;
      if (!BUILD[who]) continue;
      let inst = live.get(el);
      if (!inst) {
        inst = acquire(who); live.set(el, inst);
        inst.ch.root.rotation.y = el.dataset.face === 'left' ? -0.3 : el.dataset.face === 'right' ? 0.3 : 0;
      }
      inst.ch.play(el.dataset.anim || 'idle');
      inst.ch.update(dt);
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      // área de desenho um pouco maior que o lugar, para os braços caberem
      const h = r.height * 1.12;
      const w = Math.max(r.width, h * 0.8);
      const left = r.left + r.width / 2 - w / 2;
      const bottom = r.bottom + r.height * 0.015;
      const top = bottom - h;
      inst.cam.aspect = w / h;
      inst.cam.position.set(0, 1.25, 7.2);
      inst.cam.lookAt(0, 1.08, 0);
      // enquadra 2,25 unidades de altura (personagem ~2,1)
      inst.cam.fov = 2 * Math.atan(1.18 / 7.2) * 180 / Math.PI;
      inst.cam.updateProjectionMatrix();
      renderer.setViewport(left, H - bottom, w, h);
      const sx = Math.max(left, sr.left), sy = Math.max(top, sr.top);
      const ex = Math.min(left + w, sr.right), ey = Math.min(bottom, sr.bottom);
      if (ex <= sx || ey <= sy) continue;
      renderer.setScissor(sx, H - ey, ex - sx, ey - sy);
      renderer.render(inst.scene, inst.cam);
    }
    if (!shown) { shown = true; document.body.classList.add('has3d'); }
  }
  requestAnimationFrame(frame);
}
