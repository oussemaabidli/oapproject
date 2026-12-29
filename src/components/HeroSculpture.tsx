import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererString = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererString,
    );
  } catch {
    return true;
  }
}

function createRadialBrushedTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < size; i += 2) {
      const shade = 112 + Math.floor(Math.sin(i * 0.65) * 18 + (i % 5) * 4);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, i, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

const _dummy = new THREE.Object3D();

export function HeroSculpture() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    const isSoftwareGl = detectSoftwareWebGL();

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x07080a, 0.055);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    const computeCameraZ = (aspect: number) =>
      aspect < 1 ? 10.6 : aspect < 1.3 ? 9.8 : 9.4;
    camera.position.set(0, 0.18, computeCameraZ(width / height));

    // Balanced studio lighting: warm key, cool hemisphere fill, cobalt rim
    const hemiLight = new THREE.HemisphereLight(0x9fc2ff, 0x0a0d12, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff0dc, 2.4);
    keyLight.position.set(5.5, 5.2, 6.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 3.6);
    rimLight.position.set(-5.8, 2.2, -3.8);
    scene.add(rimLight);

    const underFill = new THREE.PointLight(0x60a5fa, 2.8, 18);
    underFill.position.set(1.2, -3.0, 4.0);
    scene.add(underFill);

    // Procedural surface relief texture
    const brushedMap = createRadialBrushedTexture();
    brushedMap.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Materials with contrasting roughness & metalness
    const darkTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x151820,
      metalness: 0.94,
      roughness: 0.32,
      bumpMap: brushedMap,
      bumpScale: 0.015,
    });

    const coreDarkAlloyMat = new THREE.MeshStandardMaterial({
      color: 0x1d232f,
      metalness: 0.95,
      roughness: 0.24,
      bumpMap: brushedMap,
      bumpScale: 0.012,
    });

    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: 0xaab4c4,
      metalness: 0.96,
      roughness: 0.2,
      bumpMap: brushedMap,
      bumpScale: 0.01,
    });

    const matteObsidianMat = new THREE.MeshStandardMaterial({
      color: 0x0a0d12,
      metalness: 0.3,
      roughness: 0.74,
    });

    const cobaltAccentMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.65,
      metalness: 0.85,
      roughness: 0.22,
    });

    const opticalGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x93c5fd,
      metalness: 0.08,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.56,
      transparent: true,
      opacity: isSoftwareGl ? 0.24 : 0.28,
      depthWrite: false,
    });

    // Root architectural sculpture assembly
    const assembly = new THREE.Group();
    scene.add(assembly);

    const disposedGeos: THREE.BufferGeometry[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposedGeos.push(g);
      return g;
    };

    // 1. Outer precision architectural reticle ring (ultra-thin hairline silhouette)
    const outerReticleGeo = trackGeo(new THREE.TorusGeometry(2.58, 0.008, 12, 128));
    const outerReticleMesh = new THREE.Mesh(outerReticleGeo, brushedSteelMat);
    assembly.add(outerReticleMesh);

    // 2. Primary outer machined bezel ring
    const outerRingGroup = new THREE.Group();
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(2.12, 0.095, 24, 96));
    const outerRingMesh = new THREE.Mesh(outerRingGeo, darkTitaniumMat);
    outerRingGroup.add(outerRingMesh);

    const outerChamferGeo = trackGeo(new THREE.TorusGeometry(2.22, 0.02, 16, 96));
    const outerChamferMesh = new THREE.Mesh(outerChamferGeo, brushedSteelMat);
    outerRingGroup.add(outerChamferMesh);

    // 36 instanced precision datum ticks seated flush inside outer ring
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.018, 0.12, 0.07));
    const ticks = new THREE.InstancedMesh(tickGeo, brushedSteelMat, 36);
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const isMajor = i % 9 === 0;
      const r = 1.98;
      _dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      _dummy.scale.set(isMajor ? 1.6 : 0.8, isMajor ? 1.4 : 0.72, isMajor ? 1.25 : 1);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ticks.computeBoundingSphere();
    outerRingGroup.add(ticks);

    assembly.add(outerRingGroup);

    // 3. Secondary tilted gimbal ring with flush cobalt arc accents & seated collars
    const midRingGroup = new THREE.Group();
    midRingGroup.rotation.set(0.55, 0.35, 0);

    const midRingGeo = trackGeo(new THREE.TorusGeometry(1.56, 0.068, 20, 84));
    const midRingMesh = new THREE.Mesh(midRingGeo, matteObsidianMat);
    midRingGroup.add(midRingMesh);

    const arcGeo = trackGeo(
      new THREE.TorusGeometry(1.56, 0.075, 16, 48, Math.PI * 0.42),
    );
    const arcA = new THREE.Mesh(arcGeo, cobaltAccentMat);
    arcA.rotation.z = 0.25;
    midRingGroup.add(arcA);

    const arcB = new THREE.Mesh(arcGeo, cobaltAccentMat);
    arcB.rotation.z = Math.PI + 0.25;
    midRingGroup.add(arcB);

    // Seated precision machined collars wrapping the gimbal ring seamlessly
    const collarGeo = trackGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 20));
    const collarLeft = new THREE.Mesh(collarGeo, brushedSteelMat);
    collarLeft.position.set(-1.56, 0, 0);
    midRingGroup.add(collarLeft);

    const collarRight = new THREE.Mesh(collarGeo, brushedSteelMat);
    collarRight.position.set(1.56, 0, 0);
    midRingGroup.add(collarRight);

    assembly.add(midRingGroup);

    // 4. Central composite core: beveled hexagonal titanium housing + smoked glass + dark alloy prism
    const coreGroup = new THREE.Group();

    const plateShape = new THREE.Shape();
    const sides = 6;
    const radius = 0.92;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * radius;
      const y = Math.sin(a) * radius;
      if (i === 0) plateShape.moveTo(x, y);
      else plateShape.lineTo(x, y);
    }
    plateShape.closePath();

    const innerHole = new THREE.Path();
    const holeR = 0.62;
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2 + Math.PI / 6;
      const x = Math.cos(a) * holeR;
      const y = Math.sin(a) * holeR;
      if (i === 0) innerHole.moveTo(x, y);
      else innerHole.lineTo(x, y);
    }
    innerHole.closePath();
    plateShape.holes.push(innerHole);

    const plateGeo = trackGeo(
      new THREE.ExtrudeGeometry(plateShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelThickness: 0.045,
        bevelSize: 0.04,
        bevelSegments: 3,
      }),
    );
    plateGeo.center();

    const frontFrame = new THREE.Mesh(plateGeo, darkTitaniumMat);
    frontFrame.position.z = 0.22;
    coreGroup.add(frontFrame);

    const backFrame = new THREE.Mesh(plateGeo, darkTitaniumMat);
    backFrame.position.z = -0.22;
    coreGroup.add(backFrame);

    // Inner precision concentric ring framing the core prism
    const coreTrackGeo = trackGeo(new THREE.TorusGeometry(1.12, 0.014, 12, 64));
    const coreTrack = new THREE.Mesh(coreTrackGeo, brushedSteelMat);
    coreGroup.add(coreTrack);

    // Dark anodized inner prism crystal with crisp specular facets
    const prismGeo = trackGeo(new THREE.OctahedronGeometry(0.56, 0));
    const innerPrism = new THREE.Mesh(prismGeo, coreDarkAlloyMat);
    innerPrism.scale.set(0.84, 1.08, 0.84);
    coreGroup.add(innerPrism);

    const glassShellGeo = trackGeo(new THREE.OctahedronGeometry(0.76, 0));
    const glassShell = new THREE.Mesh(glassShellGeo, opticalGlassMat);
    glassShell.scale.set(0.92, 1.15, 0.92);
    glassShell.renderOrder = 2;
    coreGroup.add(glassShell);

    // Vertical precision axis bar seated cleanly inside outer reticle diameter
    const axisBarGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 3.12, 16));
    const axisBar = new THREE.Mesh(axisBarGeo, cobaltAccentMat);
    coreGroup.add(axisBar);

    assembly.add(coreGroup);

    // 5. Four disciplined cardinal node caps on the outer reticle ring
    const capGeo = trackGeo(new THREE.OctahedronGeometry(0.048, 0));
    const nodes = new THREE.InstancedMesh(capGeo, cobaltAccentMat, 4);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.58, Math.sin(a) * 2.58, 0);
      _dummy.rotation.set(0, 0, a);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      nodes.setMatrixAt(i, _dummy.matrix);
    }
    nodes.instanceMatrix.needsUpdate = true;
    nodes.computeBoundingSphere();
    outerReticleMesh.add(nodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth interactive state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;
    let targetScroll = 0;
    let smoothScroll = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      targetMouseX = THREE.MathUtils.clamp(nx, -1, 1);
      targetMouseY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const handleScroll = () => {
      targetScroll = THREE.MathUtils.clamp(window.scrollY / 900, 0, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    function renderFrame(dt: number) {
      elapsed += dt;
      smoothMouseX = THREE.MathUtils.damp(smoothMouseX, targetMouseX, 3.8, dt);
      smoothMouseY = THREE.MathUtils.damp(smoothMouseY, targetMouseY, 3.8, dt);
      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.2, dt);

      assembly.rotation.y =
        smoothMouseX * 0.36 + Math.sin(elapsed * 0.18) * 0.16 + smoothScroll * 0.45;
      assembly.rotation.x =
        smoothMouseY * 0.24 - 0.08 + smoothScroll * 0.22;
      assembly.position.y = Math.sin(elapsed * 0.55) * 0.08 - smoothScroll * 0.3;

      outerRingGroup.rotation.z = elapsed * 0.08;
      midRingGroup.rotation.x = 0.55 + elapsed * 0.16;
      midRingGroup.rotation.y = 0.35 - elapsed * 0.12;
      coreGroup.rotation.y = -elapsed * 0.22;
      coreGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.18;
      innerPrism.rotation.y = elapsed * 0.38;
      outerReticleMesh.rotation.z = -elapsed * 0.04;

      renderer.render(scene, camera);
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 85);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 120);
      }
    }

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.max(Math.floor(entry.contentRect.width), 1);
        const h = Math.max(Math.floor(entry.contentRect.height), 1);
        camera.aspect = w / h;
        camera.position.z = computeCameraZ(camera.aspect);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (prefersReduced) {
          renderer.render(scene, camera);
        }
      }
    });
    resizeObserver.observe(container);

    // Initial render
    renderFrame(0.016);

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      renderFrame(dt);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!prefersReduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);

      disposedGeos.forEach((g) => g.dispose());
      darkTitaniumMat.dispose();
      coreDarkAlloyMat.dispose();
      brushedSteelMat.dispose();
      matteObsidianMat.dispose();
      cobaltAccentMat.dispose();
      opticalGlassMat.dispose();
      brushedMap.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) {
    return (
      <div
        className="w-full h-full flex items-center justify-center"
        data-testid="hero-sculpture-fallback"
      >
        <svg
          viewBox="0 0 360 360"
          className="w-72 h-72 md:w-96 md:h-96 text-[#3B82F6]"
          aria-hidden="true"
        >
          <circle cx="180" cy="180" r="142" stroke="rgba(255,255,255,0.14)" strokeWidth="1" fill="none" />
          <circle cx="180" cy="180" r="108" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" fill="none" />
          <polygon
            points="180,98 250,139 250,221 180,262 110,221 110,139"
            stroke="rgba(244,245,247,0.6)"
            strokeWidth="1.5"
            fill="rgba(59,130,246,0.06)"
          />
          <line x1="180" y1="30" x2="180" y2="330" stroke="#3B82F6" strokeWidth="1.5" />
          <circle cx="180" cy="180" r="24" stroke="#60A5FA" strokeWidth="1.5" fill="#07080A" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="w-full h-full"
      aria-label="Interactive 3D architectural sculpture representing OAP Project engineering precision"
    />
  );
}
