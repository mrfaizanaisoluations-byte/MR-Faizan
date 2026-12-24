window.addEventListener('DOMContentLoaded', () => {
  try {
    const canvas = document.getElementById('bg3d');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Rotating 3D Icosahedron Core + Rings
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(9, 2),
      new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.22 })
    );
    core.position.set(8, 0, -4);
    scene.add(core);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(12.5, 0.07, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.35 })
    );
    ring1.position.set(8, 0, -4);
    ring1.rotation.x = 1.1;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(14.5, 0.06, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0xe11d48, transparent: true, opacity: 0.28 })
    );
    ring2.position.set(8, 0, -4);
    ring2.rotation.y = 0.8;
    scene.add(ring2);

    // Live Constellation Nodes & Connecting Lines
    const nodeCount = 70;
    const nodes = [];
    const positions = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 58;
      const y = (Math.random() - 0.5) * 36;
      const z = (Math.random() - 0.5) * 20;
      nodes.push({ x, y, z, vx: (Math.random() - 0.5) * 0.035, vy: (Math.random() - 0.5) * 0.035 });
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }

    const pointGeo = new THREE.BufferGeometry();
    pointGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const points = new THREE.Points(pointGeo, new THREE.PointsMaterial({ color: 0xe879f9, size: 0.32, transparent: true, opacity: 0.9 }));
    scene.add(points);

    const lineGeo = new THREE.BufferGeometry();
    const lines = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0x9333ea, transparent: true, opacity: 0.28 }));
    scene.add(lines);

    let mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function animate() {
      requestAnimationFrame(animate);
      core.rotation.y += 0.003;
      core.rotation.x += 0.0015;
      ring1.rotation.z -= 0.0025;
      ring2.rotation.x += 0.002;

      const linePositions = [];
      for (let i = 0; i < nodeCount; i++) {
        nodes[i].x += nodes[i].vx;
        nodes[i].y += nodes[i].vy;
        if (Math.abs(nodes[i].x) > 29) nodes[i].vx *= -1;
        if (Math.abs(nodes[i].y) > 18) nodes[i].vy *= -1;
        positions[i * 3] = nodes[i].x;
        positions[i * 3 + 1] = nodes[i].y;

        for (let j = i + 1; j < nodeCount; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 10) {
            linePositions.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
          }
        }
      }
      pointGeo.attributes.position.needsUpdate = true;
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

      camera.position.x += (mx * 2.2 - camera.position.x) * 0.04;
      camera.position.y += (-my * 2.2 - camera.position.y) * 0.04;
      camera.lookAt(scene.position);
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  } catch (e) { console.error(e); }
});
