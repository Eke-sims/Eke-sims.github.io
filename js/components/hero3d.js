/**
 * ============================================================================
 * THREE.JS 3D PORTRAIT STAGE
 * Renders the user's transparent studio portrait on a layered 3D plane with
 * subtle pointer-driven architectural parallax and wireframe depth frames.
 * Falls back cleanly to the static <img> if WebGL or reduced motion is active.
 * ============================================================================
 */

export async function initHeroPortrait3D(containerId) {
  const stage = document.getElementById(containerId);
  if (!stage) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  let THREE;
  try {
    THREE = await import('https://unpkg.com/three@0.170.0/build/three.module.js');
  } catch {
    return;
  }

  const canvas = stage.querySelector('.hero-3d-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return;
  }

  const width = stage.clientWidth || 440;
  const height = stage.clientHeight || 520;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
  camera.position.set(0, 0, 5.2);

  const group = new THREE.Group();
  scene.add(group);

  // Subtle architectural wireframe backdrop planes
  const frameGeo = new THREE.PlaneGeometry(2.65, 3.35);
  const frameEdges = new THREE.EdgesGeometry(frameGeo);
  const backFrame = new THREE.LineSegments(
    frameEdges,
    new THREE.LineBasicMaterial({ color: 0x0b6366, transparent: true, opacity: 0.35 })
  );
  backFrame.position.set(-0.14, -0.06, -0.35);
  group.add(backFrame);

  const midFrame = new THREE.LineSegments(
    frameEdges,
    new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 })
  );
  midFrame.position.set(0.1, 0.08, -0.18);
  group.add(midFrame);

  // Load portrait texture
  const loader = new THREE.TextureLoader();
  loader.load(
    './images/portrait-eke.png',
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      const aspect = texture.image ? texture.image.width / texture.image.height : 0.777;
      const planeH = 3.25;
      const planeW = planeH * aspect;

      const portraitGeo = new THREE.PlaneGeometry(planeW, planeH);
      const portraitMat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        alphaTest: 0.02
      });
      const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
      portraitMesh.position.set(0, -0.12, 0.1);
      group.add(portraitMesh);

      stage.classList.add('is-webgl-ready');
    },
    undefined,
    () => {
      // Keep static fallback visible on texture load error
    }
  );

  // Pointer parallax (clamped, subtle)
  let targetRotX = 0;
  let targetRotY = 0;

  stage.addEventListener('pointermove', (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetRotY = nx * 0.16;
    targetRotX = -ny * 0.1;
  });

  stage.addEventListener('pointerleave', () => {
    targetRotX = 0;
    targetRotY = 0;
  });

  const onResize = () => {
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let rafId;
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
    group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
    renderer.render(scene, camera);
  };
  animate();

  window.addEventListener('pagehide', () => {
    cancelAnimationFrame(rafId);
    renderer.dispose();
  });
}
