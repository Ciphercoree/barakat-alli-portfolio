import * as THREE from 'three';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Film, filmIds } from './screens.js';

/* A ring of 8 curved "screens" on a big cylinder; the camera sits inside it. */
export function initHero({ RM, MOBILE }) {
  const canvas = document.querySelector('.ring');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, MOBILE ? 1.5 : 2));
  renderer.setClearColor(0x07080c, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x07080c, 8, 26);
  const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
  const R = 11;
  camera.position.set(0, 0.6, R * 0.42);
  camera.lookAt(0, 0.2, -R);

  const ids = MOBILE ? filmIds.slice(0, 5) : filmIds;
  const N = ids.length;
  const ring = new THREE.Group();
  ring.rotation.x = 0.04;
  scene.add(ring);

  const films = [];
  const slot = (Math.PI * 2) / N;
  const arcW = slot * 0.86;                  // angular width of one screen
  const height = (arcW * R) * (380 / 640);   // keep the film aspect
  ids.forEach((id, i) => {
    const film = new Film(id, MOBILE ? 448 : 640, MOBILE ? 266 : 380);
    const tex = new THREE.CanvasTexture(film.canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    // bend a plane onto the inside of the cylinder
    const geo = new THREE.PlaneGeometry(arcW * R, height, 32, 1);
    const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++) {
      const a = pos.getX(k) / R;
      pos.setXYZ(k, Math.sin(a) * R, pos.getY(k), -Math.cos(a) * R);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(0.62, 0.64, 0.7), side: THREE.FrontSide, fog: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.y = -i * slot;
    ring.add(mesh);
    films.push({ film, tex });
  });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.8 ? 74 : 58;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  let running = false, last = performance.now(), acc = 0, raf = 0;
  const speed = 0.045; // rad/s
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    ring.rotation.y += speed * dt;
    acc += dt;
    if (acc > 1 / 30) {           // update textures at 30fps; videos play at 1.35x (Film.speed)
      films.forEach(({ film, tex }) => { film.tick(acc); tex.needsUpdate = true; });
      acc = 0;
    }
    renderer.render(scene, camera);
  }
  const start = () => { if (running || RM) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  if (RM) { films.forEach(({ tex }) => (tex.needsUpdate = true)); renderer.render(scene, camera); return; }
  // pause when the hero is fully covered / off screen
  ScrollTrigger.create({
    trigger: '#s-hero', start: 'top bottom', end: 'bottom bottom',
    onToggle: (s) => (s.isActive ? start() : stop()),
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : scrollY < innerHeight * 2 && start()));
  start();
}
