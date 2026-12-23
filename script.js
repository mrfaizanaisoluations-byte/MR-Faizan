try {
  const canvas = document.getElementById('bg3d');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 26;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(8.5, 2),
    new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.22 })
  );
  core.position.set(7.5, 0.5, -3);
  scene.add(core);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(11.5, 0.06, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xc084fc, transparent: true, opacity: 0.32 })
  );
  ring.position.set(7.5, 0.5, -3);
  ring.rotation.x = 1.1;
  scene.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(13.5, 0.05, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xfb7185, transparent: true, opacity: 0.25 })
  );
  ring2.position.set(7.5, 0.5, -3);
  ring2.rotation.y = 0.9;
  scene.add(ring2);

  const count = 240;
  const pos = new Float32Array(count * 3);
  const cols = new Float32Array(count * 3);
  const palette = [new THREE.Color(0x60a5fa), new THREE.Color(0xc084fc), new THREE.Color(0xfb7185)];

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 58;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 38;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 32;
    const c = palette[i % palette.length];
    cols[i * 3] = c.r;
    cols[i * 3 + 1] = c.g;
    cols[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.85 }));
  scene.add(particles);

  let mx = 0, my = 0;
  window.addEventListener('mousemove', function(e) {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    core.rotation.y += 0.0025;
    core.rotation.x += 0.0012;
    ring.rotation.z -= 0.002;
    ring2.rotation.x += 0.0018;
    particles.rotation.y += 0.0007;
    camera.position.x += (mx * 1.6 - camera.position.x) * 0.04;
    camera.position.y += (-my * 1.6 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', function() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
} catch (e) {}
