try {
  const canvas = document.getElementById('bg3d');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 32;

  const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const nodeCount = 75;
  const nodes = [];
  const positions = new Float32Array(nodeCount * 3);

  for (let i = 0; i < nodeCount; i++) {
    const x = (Math.random() - 0.5) * 56;
    const y = (Math.random() - 0.5) * 36;
    const z = (Math.random() - 0.5) * 24;
    nodes.push({ x, y, z, vx: (Math.random() - 0.5) * 0.025, vy: (Math.random() - 0.5) * 0.025 });
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
  }

  const pointGeo = new THREE.BufferGeometry();
  pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pointMat = new THREE.PointsMaterial({ color: 0xe879f9, size: 0.28, transparent: true, opacity: 0.85 });
  const points = new THREE.Points(pointGeo, pointMat);
  scene.add(points);

  const lineGeo = new THREE.BufferGeometry();
  const lineMat = new THREE.LineBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.24 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  let mx = 0, my = 0;
  window.addEventListener('mousemove', (e) => {
    mx = (e.clientX / window.innerWidth - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function animate() {
    requestAnimationFrame(animate);
    const linePositions = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes[i].x += nodes[i].vx;
      nodes[i].y += nodes[i].vy;
      if (Math.abs(nodes[i].x) > 28) nodes[i].vx *= -1;
      if (Math.abs(nodes[i].y) > 18) nodes[i].vy *= -1;
      positions[i * 3] = nodes[i].x;
      positions[i * 3 + 1] = nodes[i].y;

      for (let j = i + 1; j < nodeCount; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 9.5) {
          linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }
    pointGeo.attributes.position.needsUpdate = true;
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    camera.position.x += (mx * 2 - camera.position.x) * 0.03;
    camera.position.y += (-my * 2 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
} catch (e) {}
