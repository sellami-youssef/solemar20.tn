import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, RotateCcw, Film, Box } from 'lucide-react';
import { Language, UI_COPY } from '../data/solemarData';
import { SolemarLogo } from './SolemarLogo';

interface Mattress3DExperienceProps {
  lang: Language;
  onExploreCatalog: () => void;
}

const VIDEO_CALLOUTS = {
  fr: [
    {
      index: '01',
      title: 'Matelas Plaisir — Finition Stretch',
      desc: 'Plateau matelassé tissé avec motifs géométriques bleus, poignées latérales et badge officiel SOLEMAR.',
    },
    {
      index: '02',
      title: 'Ressorts en sachet',
      desc: 'Suspension indépendante en ressorts ensachés offrant un soutien point par point et zéro transfert de mouvement.',
    },
    {
      index: '03',
      title: 'Plaque de mousse polyuréthane de haute résistance',
      desc: 'Couche technique bleue haute résilience assurant stabilité lombaire, aération et durabilité.',
    },
    {
      index: '04',
      title: 'Plateau matelassé en ouate et une plaque de mousse avec tissu stretch',
      desc: 'Multicouche ergonomique (feutre, ouate rose confort, mousse et tissu stretch) épousant chaque courbe du corps.',
    },
  ],
  ar: [
    {
      index: '01',
      title: 'مرتبة بليزير — تشطيب ستريتش',
      desc: 'سطح مبطن بنسيج مطاطي، مقابض جانبية وشعار سوليمار الرسمي.',
    },
    {
      index: '02',
      title: 'نوابض مغلفة (Ressorts en sachet)',
      desc: 'نوابض مستقلة داخل أكياس قماشية لدعم دقيق ومنع انتقال الحركة.',
    },
    {
      index: '03',
      title: 'لوح إسفنج بولي يوريثان عالي المقاومة',
      desc: 'طبقة تقنية زرقاء عالية المرونة تضمن ثبات العمود الفقري والتهوية المستمرة.',
    },
    {
      index: '04',
      title: 'سطح مبطن بالقطن ولوح إسفنج مع نسيج ستريتش',
      desc: 'طبقات مريحة متعددة تمنح نعومة فائقة وتكيّفاً مثالياً مع شكل الجسم.',
    },
  ],
};

const _dummy = new THREE.Object3D();
const _camTarget = new THREE.Vector3(0, 0.15, 0);

function createPlaisirTopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE9E0';
  ctx.fillRect(0, 0, 1024, 768);

  ctx.fillStyle = 'rgba(180, 165, 148, 0.12)';
  for (let y = 0; y < 768; y += 6) {
    ctx.fillRect(0, y, 1024, 1);
  }

  ctx.strokeStyle = '#C9BBAE';
  ctx.lineWidth = 2.4;
  for (let i = 0; i < 8; i++) {
    const baseY = 50 + i * 95;
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 1024; x += 32) {
      const wave = Math.sin(x * 0.009 + i * 0.85) * 24;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = '#1E3A6D';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const bandPositions = [180, 390, 610, 830];
  bandPositions.forEach((bx) => {
    ctx.beginPath();
    let curX = bx;
    ctx.moveTo(curX, 20);
    for (let y = 20; y < 748; y += 85) {
      curX = curX === bx ? bx + 55 : bx - 35;
      ctx.lineTo(curX, y + 42);
    }
    ctx.stroke();

    ctx.strokeStyle = '#4B638E';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 8]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#1E3A6D';
    ctx.lineWidth = 7;
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSideBandTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#D5C7B6';
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#B8A692';
  ctx.lineWidth = 1.2;
  const step = 20;
  for (let x = -128; x < 640; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 128, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, 128);
    ctx.lineTo(x + 128, 0);
    ctx.stroke();
  }

  ctx.fillStyle = '#9E8C78';
  for (let y = 10; y < 128; y += step) {
    for (let x = 10; x < 512; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = '#EAE2D7';
  ctx.fillRect(0, 0, 512, 6);
  ctx.fillRect(0, 122, 512, 6);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBendableLayer(
  width: number,
  thickness: number,
  depth: number,
  material: THREE.Material,
): { mesh: THREE.Mesh; baseY: Float32Array } {
  const geo = new THREE.BoxGeometry(width, thickness, depth, 28, 1, 18);
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  const baseY = new Float32Array(posAttr.count);
  for (let i = 0; i < posAttr.count; i++) {
    baseY[i] = posAttr.getY(i);
  }
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, baseY };
}

function applyLayerCurvature(
  mesh: THREE.Mesh,
  baseY: Float32Array,
  bendAmount: number,
  halfW: number,
  halfD: number,
) {
  const geo = mesh.geometry;
  const posAttr = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const nx = x / halfW;
    const nz = z / halfD;
    const curl = (nx * nx * 0.68 + nz * nz * 0.32) * bendAmount;
    posAttr.setY(i, baseY[i] + curl);
  }
  posAttr.needsUpdate = true;
  geo.computeVertexNormals();
}

export const Mattress3DExperience: React.FC<Mattress3DExperienceProps> = ({
  lang,
  onExploreCatalog,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasMountRef = useRef<HTMLDivElement>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualOverride, setManualOverride] = useState<number | null>(null);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'video'>('3d');
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const scrollTargetRef = useRef(0);
  const requestRenderRef = useRef<(() => void) | null>(null);

  const copy = UI_COPY[lang].threeD;
  const callouts = VIDEO_CALLOUTS[lang];

  const effectiveProgress = manualOverride !== null ? manualOverride : scrollProgress;
  const activeStageIndex =
    effectiveProgress < 0.22
      ? 0
      : effectiveProgress < 0.52
        ? 1
        : effectiveProgress < 0.76
          ? 2
          : 3;

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = rect.height - (window.innerHeight || 0);
      if (totalScrollable <= 0) return;
      const clamped = THREE.MathUtils.clamp(-rect.top / totalScrollable, 0, 1);
      const raw = Number.isFinite(clamped) ? clamped : 0;
      setScrollProgress(raw);
      if (manualOverride === null) {
        scrollTargetRef.current = raw;
        requestRenderRef.current?.();
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [manualOverride]);

  useEffect(() => {
    if (manualOverride !== null) {
      scrollTargetRef.current = manualOverride;
      requestRenderRef.current?.();
    }
  }, [manualOverride]);

  useEffect(() => {
    if (viewMode !== '3d') return;
    const container = canvasMountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    let currentAspect = width / Math.max(height, 1);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => setWebglUnavailable(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      currentAspect < 0.85 ? 42 : 36,
      currentAspect,
      0.1,
      50,
    );
    camera.position.set(2.9, 1.55, 3.85);
    camera.lookAt(_camTarget);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff7ed, 0x78685a, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.0);
    keyLight.position.set(4.2, 7.0, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfde2e4, 0.55);
    fillLight.position.set(-4.0, 2.5, -2.5);
    scene.add(fillLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const topTex = createPlaisirTopTexture();
    topTex.anisotropy = maxAniso;
    const sideTex = createSideBandTexture();
    sideTex.anisotropy = maxAniso;

    const topCoverMat = new THREE.MeshPhysicalMaterial({
      map: topTex,
      roughness: 0.78,
      metalness: 0.0,
      sheen: 0.55,
      sheenRoughness: 0.65,
      sheenColor: new THREE.Color('#FFFFFF'),
    });

    const waddingCreamMat = new THREE.MeshStandardMaterial({
      color: '#EAE3D9',
      roughness: 0.88,
      metalness: 0.0,
    });

    const pinkComfortMat = new THREE.MeshStandardMaterial({
      color: '#E69BB4',
      roughness: 0.82,
      metalness: 0.0,
    });

    const whiteFoamMat = new THREE.MeshStandardMaterial({
      color: '#F5F2EC',
      roughness: 0.84,
      metalness: 0.0,
    });

    const blueFoamMat = new THREE.MeshStandardMaterial({
      color: '#6AB3E3',
      roughness: 0.74,
      metalness: 0.02,
    });

    const charcoalFeltMat = new THREE.MeshStandardMaterial({
      color: '#3F444D',
      roughness: 0.92,
      metalness: 0.0,
    });

    const pocketCylinderMat = new THREE.MeshPhysicalMaterial({
      color: '#F4F3F0',
      roughness: 0.76,
      metalness: 0.0,
      sheen: 0.4,
    });

    const sideBandMat = new THREE.MeshStandardMaterial({
      map: sideTex,
      roughness: 0.85,
      metalness: 0.0,
    });

    const badgeMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.3,
      metalness: 0.15,
    });

    const badgeAccentMat = new THREE.MeshStandardMaterial({
      color: '#E1007A',
      roughness: 0.35,
      metalness: 0.1,
    });

    const mattressGroup = new THREE.Group();
    scene.add(mattressGroup);

    const W = 2.8;
    const D = 1.95;

    const baseTrayGroup = new THREE.Group();
    const bottomSlab = new THREE.Mesh(
      new THREE.BoxGeometry(W, 0.14, D),
      sideBandMat,
    );
    bottomSlab.position.y = -0.24;
    bottomSlab.castShadow = true;
    bottomSlab.receiveShadow = true;
    baseTrayGroup.add(bottomSlab);

    const wallH = 0.28;
    const wallT = 0.12;
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(W, wallH, wallT), sideBandMat);
    frontWall.position.set(0, -0.03, D / 2 - wallT / 2);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(W, wallH, wallT), sideBandMat);
    backWall.position.set(0, -0.03, -D / 2 + wallT / 2);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, D - wallT * 2), sideBandMat);
    leftWall.position.set(-W / 2 + wallT / 2, -0.03, 0);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, D - wallT * 2), sideBandMat);
    rightWall.position.set(W / 2 - wallT / 2, -0.03, 0);

    [frontWall, backWall, leftWall, rightWall].forEach((w) => {
      w.castShadow = true;
      w.receiveShadow = true;
      baseTrayGroup.add(w);
    });

    const handleGeo = new THREE.BoxGeometry(0.32, 0.045, 0.025);
    const leftHandle = new THREE.Mesh(handleGeo, sideBandMat);
    leftHandle.position.set(-0.78, -0.06, D / 2 + 0.01);
    const rightHandle = new THREE.Mesh(handleGeo, sideBandMat);
    rightHandle.position.set(0.78, -0.06, D / 2 + 0.01);
    baseTrayGroup.add(leftHandle, rightHandle);

    const badgeGeo = new THREE.CylinderGeometry(0.065, 0.065, 0.018, 24);
    badgeGeo.rotateX(Math.PI / 2);
    badgeGeo.scale(1.65, 1, 1);
    const ovalBadge = new THREE.Mesh(badgeGeo, badgeMat);
    ovalBadge.position.set(0, -0.06, D / 2 + 0.012);
    const badgeDot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.022, 0.02), badgeAccentMat);
    badgeDot.position.set(0, -0.06, D / 2 + 0.014);
    baseTrayGroup.add(ovalBadge, badgeDot);

    mattressGroup.add(baseTrayGroup);

    const cols = 12;
    const rows = 8;
    const springCount = cols * rows;
    const pocketGeo = new THREE.CylinderGeometry(0.088, 0.088, 0.27, 16);
    const pocketsInstanced = new THREE.InstancedMesh(pocketGeo, pocketCylinderMat, springCount);
    pocketsInstanced.castShadow = true;
    pocketsInstanced.receiveShadow = true;

    let pIdx = 0;
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        const px = ((c / (cols - 1)) - 0.5) * (W - 0.36);
        const pz = ((r / (rows - 1)) - 0.5) * (D - 0.34);
        _dummy.position.set(px, -0.02, pz);
        _dummy.rotation.set(0, 0, 0);
        _dummy.scale.setScalar(1);
        _dummy.updateMatrix();
        pocketsInstanced.setMatrixAt(pIdx++, _dummy.matrix);
      }
    }
    pocketsInstanced.instanceMatrix.needsUpdate = true;
    pocketsInstanced.computeBoundingSphere();
    mattressGroup.add(pocketsInstanced);

    const layerDefs = [
      { thick: 0.016, mat: charcoalFeltMat, restY: 0.125, maxLift: 0.18, bend: 0.12 },
      { thick: 0.068, mat: blueFoamMat, restY: 0.168, maxLift: 0.34, bend: 0.15 },
      { thick: 0.036, mat: whiteFoamMat, restY: 0.222, maxLift: 0.50, bend: 0.17 },
      { thick: 0.024, mat: pinkComfortMat, restY: 0.254, maxLift: 0.65, bend: 0.19 },
      { thick: 0.022, mat: waddingCreamMat, restY: 0.278, maxLift: 0.80, bend: 0.22 },
      { thick: 0.034, mat: topCoverMat, restY: 0.308, maxLift: 0.98, bend: 0.28 },
    ];

    const bendableLayers = layerDefs.map((def) => {
      const created = createBendableLayer(W - 0.02, def.thick, D - 0.02, def.mat);
      created.mesh.position.y = def.restY;
      mattressGroup.add(created.mesh);
      return { ...def, ...created };
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let currentProgress = 0;
    let lastBendApplied = -1;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function stepAndRender() {
      renderDirty = false;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const target = scrollTargetRef.current;
      currentProgress = THREE.MathUtils.damp(currentProgress, target, 6.2, delta);

      const explodeFactor = THREE.MathUtils.smoothstep(currentProgress, 0.08, 0.48);

      // On narrow mobile viewports, scale mattress down slightly and pull camera back so it stays crisp and small with full margins
      const isNarrow = currentAspect < 0.85;
      const mobileScale = isNarrow ? 0.72 : currentAspect < 1.1 ? 0.88 : 1.0;
      mattressGroup.scale.setScalar(mobileScale);

      const needsVertexUpdate = Math.abs(explodeFactor - lastBendApplied) > 0.002;
      bendableLayers.forEach((layer, i) => {
        const stagger = THREE.MathUtils.clamp((explodeFactor * 1.25) - (5 - i) * 0.05, 0, 1);
        layer.mesh.position.y = layer.restY + stagger * layer.maxLift;
        if (needsVertexUpdate) {
          applyLayerCurvature(
            layer.mesh,
            layer.baseY,
            stagger * layer.bend,
            (W - 0.02) / 2,
            (D - 0.02) / 2,
          );
        }
      });
      if (needsVertexUpdate) lastBendApplied = explodeFactor;

      const closeupBlend = THREE.MathUtils.smoothstep(currentProgress, 0.7, 0.96);
      const orbitAngle = THREE.MathUtils.lerp(0.88, Math.PI / 2 - 0.06, closeupBlend);
      const baseRadius = THREE.MathUtils.lerp(4.4, 3.15, closeupBlend);
      const camRadius = isNarrow ? baseRadius * 1.32 : baseRadius;
      const camY = THREE.MathUtils.lerp(1.55 + explodeFactor * 0.15, 0.45, closeupBlend);

      camera.position.set(
        Math.cos(orbitAngle) * camRadius + closeupBlend * (isNarrow ? 0.2 : 0.38),
        camY,
        Math.sin(orbitAngle) * camRadius,
      );

      _camTarget.set(
        closeupBlend * (isNarrow ? 0.08 : 0.22),
        THREE.MathUtils.lerp(0.16 + explodeFactor * 0.22, 0.24, closeupBlend),
        0,
      );
      camera.lookAt(_camTarget);

      renderer.render(scene, camera);

      const settled = Math.abs(currentProgress - target) < 0.0015;
      const done = () => {
        renderBusy = false;
        if (!settled || renderDirty) requestRender();
      };

      if (isSoftwareGl) afterDraw(done);
      else done();
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(stepAndRender);
    }

    requestRenderRef.current = requestRender;
    requestRender();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      currentAspect = w / Math.max(h, 1);
      camera.fov = currentAspect < 0.85 ? 42 : 36;
      camera.aspect = currentAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      [topTex, sideTex, envTexture].forEach((t) => t.dispose());
      [
        topCoverMat,
        waddingCreamMat,
        pinkComfortMat,
        whiteFoamMat,
        blueFoamMat,
        charcoalFeltMat,
        pocketCylinderMat,
        sideBandMat,
        badgeMat,
        badgeAccentMat,
      ].forEach((m) => m.dispose());

      bendableLayers.forEach((l) => l.mesh.geometry.dispose());
      pocketGeo.dispose();
      bottomSlab.geometry.dispose();
      handleGeo.dispose();
      badgeGeo.dispose();

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [viewMode]);

  const activeCallout = callouts[activeStageIndex] || callouts[0];

  return (
    <section
      ref={sectionRef}
      aria-label={copy.title}
      className="relative h-[220vh] md:h-[300vh] text-slate-900"
      style={{
        background:
          'radial-gradient(circle at 50% 44%, #E6D8CA 0%, #BEA894 55%, #8D7663 100%)',
      }}
    >
      <div className="sticky top-0 h-[85vh] md:h-screen w-full overflow-hidden">
        {viewMode === '3d' ? (
          <div
            ref={canvasMountRef}
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-[#9F8A78]">
            <video
              src="/assets/aistudio/matelas_plaisir_5851a220.mp4"
              controls
              autoPlay
              loop
              playsInline
              className="w-full h-full object-contain max-h-screen"
            />
          </div>
        )}

        {webglUnavailable && viewMode === '3d' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#9F8A78] p-8 text-center text-white">
            <div className="max-w-md space-y-4">
              <p className="text-xs font-bold tracking-widest text-[#E1007A]">MATELAS PLAISIR</p>
              <h3 className="font-display text-3xl font-semibold">{activeCallout.title}</h3>
              <p className="text-sm text-white/85">{activeCallout.desc}</p>
            </div>
          </div>
        )}

        {/* Top HUD — compact on mobile so center 3D mattress stays completely clear */}
        {viewMode === '3d' && (
          <div className="relative z-10 pointer-events-none max-w-[1280px] mx-auto px-4 sm:px-8 pt-6 md:pt-20 flex flex-row items-start justify-between gap-3">
            <div className="max-w-[200px] sm:max-w-md space-y-1">
              <p className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#E1007A]">
                {copy.kicker}
              </p>
              <h2 className="font-display text-lg sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#1E1B18] leading-tight">
                {copy.title}
              </h2>
            </div>

            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-2 sm:gap-3 bg-white/88 border border-white/60 rounded-xl px-2.5 py-1.5 sm:px-4 sm:py-2.5 shadow-sm shrink-0">
                <div className="text-right leading-tight">
                  <p className="text-[8px] sm:text-[10px] font-semibold tracking-[0.22em] text-slate-600">
                    MATELAS
                  </p>
                  <p className="text-xs sm:text-lg font-extrabold tracking-tight text-[#1E1B18]">
                    PLAISIR
                  </p>
                </div>
                <span
                  className="w-4 h-4 sm:w-7 sm:h-7 border-[2.5px] sm:border-[3px] border-[#E1007A] rotate-45 inline-block shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Desktop Callout Box (hidden on small mobile so mattress stays 100% visible) */}
              <div className="hidden md:block pointer-events-auto max-w-xs bg-[#1E1B18]/88 text-white border border-white/15 rounded-xl p-4 space-y-1.5 shadow-xl">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#F9A8D4] tabular-nums">
                  <span>ÉTAPE {activeCallout.index} / 04</span>
                  <span>{Math.round(effectiveProgress * 100)}%</span>
                </div>
                <h3 className="text-sm font-bold leading-snug">{activeCallout.title}</h3>
                <p className="text-xs text-slate-200 leading-relaxed">{activeCallout.desc}</p>
              </div>
            </div>
          </div>
        )}

        {/* Bottom-Left Official SOLEMAR Logo Watermark (desktop) */}
        <div className="hidden md:block absolute bottom-6 left-6 z-10 pointer-events-none rounded-xl overflow-hidden shadow-sm">
          <SolemarLogo className="scale-75 origin-bottom-left" />
        </div>

        {/* Collapsible Unified Bottom Control Dock + Compact Mobile Callout */}
        <div className="absolute bottom-3 sm:bottom-5 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-20 sm:w-[min(860px,92vw)] flex flex-col items-center">
          {/* Compact 1-line Mobile Stage Readout */}
          {viewMode === '3d' && (
            <div className="md:hidden w-full mb-2 bg-[#1E1B18]/88 text-white rounded-lg px-3 py-2 flex items-center justify-between gap-2 border border-white/15">
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-[#F9A8D4] tabular-nums">
                  ÉTAPE {activeCallout.index}/04 · {Math.round(effectiveProgress * 100)}%
                </p>
                <p className="text-xs font-semibold truncate">{activeCallout.title}</p>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="mb-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-t-lg bg-[#1E1B18]/92 border border-b-0 border-white/15 text-[11px] font-medium text-slate-200 hover:text-white transition-colors cursor-pointer"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إظهار التحكم 3D' : 'Contrôles 3D'}</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إخفاء' : 'Masquer'}</span>
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="w-full bg-[#1E1B18]/92 text-white border border-white/15 rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-2.5 sm:gap-3.5">
              {viewMode === '3d' && (
                <div className="flex items-center gap-2.5 w-full lg:w-auto flex-1">
                  <label
                    htmlFor="solemar-3d-scrubber"
                    className="text-[11px] font-medium text-slate-200 whitespace-nowrap"
                  >
                    {lang === 'ar' ? 'تفكيك' : '3D'}
                  </label>
                  <input
                    id="solemar-3d-scrubber"
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={effectiveProgress}
                    onChange={(e) => setManualOverride(parseFloat(e.target.value))}
                    className="w-full accent-[#E1007A] cursor-pointer"
                  />
                  {manualOverride !== null && (
                    <button
                      type="button"
                      onClick={() => setManualOverride(null)}
                      title={lang === 'ar' ? 'مزامنة التمرير' : 'Synchroniser au scroll'}
                      className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-200 bg-white/10 hover:bg-white/20 rounded-md whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      <span>Auto</span>
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between w-full lg:w-auto gap-2">
                <div className="flex items-center gap-1 bg-white/10 p-1 rounded-lg border border-white/10 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      viewMode === '3d'
                        ? 'bg-[#E1007A] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <Box className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? '3D' : '3D Scroll'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('video')}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      viewMode === 'video'
                        ? 'bg-[#E1007A] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'الفيديو' : 'Vidéo'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onExploreCatalog}
                  className="px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold bg-white text-[#1E1B18] hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'ar' ? 'الموديلات' : 'Voir les gammes'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
