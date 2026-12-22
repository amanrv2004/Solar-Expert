import React, { useEffect, useRef } from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../data/content';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import { useDeviceTier } from '../hooks/useDeviceTier';

// Helper: Procedural monocrystalline solar panel texture
function createSolarCellTexture(THREE) {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#0d3673');
  grad.addColorStop(0.5, '#1760c4');
  grad.addColorStop(1, '#092452');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const cols = 6;
  const rows = 10;
  const pad = 6;
  const cw = (w - pad * (cols + 1)) / cols;
  const ch = (h - pad * (rows + 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = pad + c * (cw + pad);
      const y = pad + r * (ch + pad);
      const cg = ctx.createLinearGradient(x, y, x + cw, y + ch);
      cg.addColorStop(0, '#0b2c60');
      cg.addColorStop(0.5, '#1961c4');
      cg.addColorStop(1, '#082047');
      ctx.fillStyle = cg;
      ctx.fillRect(x, y, cw, ch);

      ctx.fillStyle = '#e6f3ff';
      const chSize = 3;
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + chSize, y); ctx.lineTo(x, y + chSize); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + cw, y); ctx.lineTo(x + cw - chSize, y); ctx.lineTo(x + cw, y + chSize); ctx.fill();

      ctx.strokeStyle = 'rgba(220, 240, 255, 0.5)';
      ctx.lineWidth = 1;
      for (let b = 1; b <= 3; b++) {
        const bx = x + (cw * b) / 4;
        ctx.beginPath();
        ctx.moveTo(bx, y);
        ctx.lineTo(bx, y + ch);
        ctx.stroke();
      }
    }
  }

  ctx.strokeStyle = 'rgba(240, 248, 255, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(1.5, 1.5, w - 3, h - 3);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

// Helper: Heavy Indian summer dust storm deposit canvas
function createDustBaseCanvas() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, 'rgba(182, 138, 82, 0.95)');
  baseGrad.addColorStop(0.5, 'rgba(156, 114, 66, 0.92)');
  baseGrad.addColorStop(1, 'rgba(176, 132, 78, 0.96)');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 95; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const rad = 22 + Math.random() * 92;
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(118, 82, 42, ${0.26 + Math.random() * 0.3})`);
    g.addColorStop(1, 'rgba(118, 82, 42, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 48; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = `rgba(244, 236, 218, ${0.35 + Math.random() * 0.42})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + Math.random() * 8, 2 + Math.random() * 6, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < 2200; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(92, 62, 32, 0.4)' : 'rgba(235, 212, 170, 0.42)';
    ctx.fillRect(x, y, 2, 2);
  }

  return canvas;
}

// Helper: Soft billowing dust cloud puff texture (for realistic dust storm wall!)
function createDustCloudTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 12, c, c, c);
  g.addColorStop(0, 'rgba(196, 148, 88, 0.85)');
  g.addColorStop(0.42, 'rgba(176, 128, 72, 0.5)');
  g.addColorStop(0.75, 'rgba(164, 118, 66, 0.16)');
  g.addColorStop(1, 'rgba(164, 118, 66, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Helper: Soft round sand grain sprite texture (no ugly sharp square particles!)
function createSoftDotTexture(THREE, colorHex = '#e6c28b') {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;
  const g = ctx.createRadialGradient(c, c, 1, c, c, c);
  g.addColorStop(0, colorHex);
  g.addColorStop(0.55, colorHex);
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, c, 0, Math.PI * 2);
  ctx.fill();
  return new THREE.CanvasTexture(canvas);
}

// Helper: Glowing daytime sun halo
function createSunHaloTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255, 252, 224, 1)');
  g.addColorStop(0.24, 'rgba(255, 212, 64, 0.85)');
  g.addColorStop(0.55, 'rgba(255, 194, 14, 0.25)');
  g.addColorStop(1, 'rgba(255, 194, 14, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// Helper: Concrete terrace surface
function createConcreteTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#dfe6ee';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1200; i++) {
    const v = 205 + Math.floor(Math.random() * 40);
    ctx.fillStyle = `rgba(${v}, ${v + 2}, ${v + 5}, 0.35)`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 3, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Helper: Articulated 3D Solar Expert technician (navy polo + yellow trim)
function buildTechnician(THREE, castShadow) {
  const root = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xc98b63, roughness: 0.65 });
  const poloMat = new THREE.MeshStandardMaterial({ color: 0x0b2345, roughness: 0.56 });
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xffc20e, roughness: 0.4, metalness: 0.1 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e2e46, roughness: 0.78 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x15191f, roughness: 0.7 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1715, roughness: 0.85 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0d1522, roughness: 0.1, metalness: 0.92 });
  const tankMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.35, metalness: 0.2 });

  const shadowify = (mesh) => {
    mesh.castShadow = castShadow;
    mesh.receiveShadow = castShadow;
    return mesh;
  };

  const buildLeg = (xOff) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOff, 0.9, 0);
    const thigh = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.48, 12), pantsMat));
    thigh.position.y = -0.24;
    legPivot.add(thigh);
    const shin = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.08, 0.42, 12), pantsMat));
    shin.position.y = -0.62;
    legPivot.add(shin);
    const boot = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.3), bootMat));
    boot.position.set(0, -0.84, -0.04);
    legPivot.add(boot);
    return legPivot;
  };

  const leftLeg = buildLeg(-0.14);
  const rightLeg = buildLeg(0.14);
  root.add(leftLeg, rightLeg);

  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.94, 0);
  root.add(torsoPivot);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.29), bootMat);
  belt.position.y = 0.04;
  torsoPivot.add(belt);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.04), yellowMat);
  buckle.position.set(0, 0.04, -0.15);
  torsoPivot.add(buckle);

  const chest = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.23, 0.64, 14), poloMat));
  chest.position.y = 0.38;
  chest.scale.set(1.06, 1, 0.72);
  torsoPivot.add(chest);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 18), yellowMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.71;
  torsoPivot.add(collar);

  const badge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.02), yellowMat);
  badge.position.set(0.1, 0.46, -0.19);
  torsoPivot.add(badge);

  const tank = shadowify(new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.46, 0.16), tankMat));
  tank.position.set(0, 0.4, 0.24);
  torsoPivot.add(tank);
  const tankCap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 10), yellowMat);
  tankCap.position.set(0, 0.66, 0.24);
  torsoPivot.add(tankCap);

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.76, 0);
  torsoPivot.add(headPivot);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 10), skinMat);
  neck.position.y = 0.03;
  headPivot.add(neck);
  const head = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 16), skinMat));
  head.position.y = 0.22;
  head.scale.set(0.95, 1.05, 0.98);
  headPivot.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), hairMat);
  hair.position.y = 0.24;
  headPivot.add(hair);
  const capCrown = shadowify(new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), poloMat));
  capCrown.position.y = 0.265;
  headPivot.add(capCrown);
  const capBrim = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.025, 0.22), yellowMat);
  capBrim.position.set(0, 0.26, -0.18);
  capBrim.rotation.x = 0.12;
  headPivot.add(capBrim);
  const shades = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.04), glassMat);
  shades.position.set(0, 0.21, -0.165);
  headPivot.add(shades);

  const buildArm = (xOff) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOff, 0.62, 0);
    const sleeve = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.08, 0.24, 10), poloMat));
    sleeve.position.y = -0.11;
    armPivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.083, 0.083, 0.04, 10), yellowMat);
    cuff.position.y = -0.22;
    armPivot.add(cuff);
    const forearm = shadowify(new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.056, 0.42, 10), skinMat));
    forearm.position.set(0, -0.4, -0.06);
    forearm.rotation.x = 0.35;
    armPivot.add(forearm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), yellowMat);
    hand.position.set(0, -0.58, -0.14);
    armPivot.add(hand);
    return armPivot;
  };

  const leftArm = buildArm(-0.28);
  const rightArm = buildArm(0.28);
  // Correct right-hand rule: +X swings -Y forward toward -Z; +Z swings left arm inward (+X)
  leftArm.rotation.x = 1.18;
  leftArm.rotation.z = 0.34;
  rightArm.rotation.x = 1.02;
  rightArm.rotation.z = -0.34;
  torsoPivot.add(leftArm, rightArm);

  const leftHand = leftArm.children[leftArm.children.length - 1];
  const rightHand = rightArm.children[rightArm.children.length - 1];

  return {
    root,
    leftLeg,
    rightLeg,
    torsoPivot,
    headPivot,
    leftArm,
    rightArm,
    leftHand,
    rightHand,
    tank,
  };
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function Hero3D({ lang, copy }) {
  const runwayRef = useRef(null);
  const canvasHostRef = useRef(null);
  const { reducedMotion, isLowPower, webglSupported, isMobile } = useDeviceTier();

  const useStaticFallback = reducedMotion || !webglSupported;
  const isHi = lang === 'hi';

  useEffect(() => {
    if (useStaticFallback) return undefined;

    let cancelled = false;
    let rafId = 0;
    let cleanupFns = [];

    const init = async () => {
      const [THREE, gsapMod, scrollMod] = await Promise.all([
        import('three'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled || !canvasHostRef.current || !runwayRef.current) return;

      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = scrollMod.ScrollTrigger || scrollMod.default;
      gsap.registerPlugin(ScrollTrigger);

      const host = canvasHostRef.current;
      const width = host.clientWidth || window.innerWidth;
      const height = host.clientHeight || window.innerHeight;
      const isPortrait = width < 768;

      const renderer = new THREE.WebGLRenderer({
        antialias: !isLowPower,
        powerPreference: isLowPower ? 'low-power' : 'high-performance',
        alpha: false,
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isLowPower ? 1.25 : 2));
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      if (!isLowPower) {
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      }
      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const skyClearColor = new THREE.Color(0xbfe3fb);
      const skyStormColor = new THREE.Color(0xc29258);
      const skyCleanColor = new THREE.Color(0xcceaff);
      scene.background = skyClearColor.clone();
      scene.fog = new THREE.FogExp2(0xbfe3fb, 0.02);

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      const baseCamPos = { x: -3.0, y: 3.9, z: 10.8 };
      const lookTarget = new THREE.Vector3(0.85, 0.88, 0.45);

      const fitCamera = (w, h) => {
        const aspect = w / Math.max(h, 1);
        const portrait = w < 768 || aspect < 0.85;
        if (portrait) {
          // Zoom out dynamically on mobile portrait so ALL solar panels + man fit cleanly!
          const desiredSpan = 9.4; // Full array width (7.02m) + bucket & margin
          const vFovDeg = 54;
          const tanHalfV = Math.tan(((vFovDeg * Math.PI) / 180) / 2);
          const dist = Math.min(24, Math.max(16.5, desiredSpan / (2 * tanHalfV * aspect)));
          camera.fov = vFovDeg;
          baseCamPos.x = 1.4;
          baseCamPos.y = 5.4;
          baseCamPos.z = dist;
          // Aim slightly upward so panels sit comfortably in the lower half below headline text
          lookTarget.set(1.4, 2.55, -0.35);
        } else {
          camera.fov = 42;
          baseCamPos.x = -3.0;
          baseCamPos.y = 3.9;
          baseCamPos.z = 10.8;
          lookTarget.set(0.85, 0.88, 0.45);
        }
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        camera.position.set(baseCamPos.x, baseCamPos.y, baseCamPos.z);
        camera.lookAt(lookTarget);
      };

      fitCamera(width, height);

      // Lighting
      const hemi = new THREE.HemisphereLight(0xf0f9ff, 0xa8b9cc, 1.35);
      scene.add(hemi);

      const sunLight = new THREE.DirectionalLight(0xfff5d4, 2.85);
      sunLight.position.set(6, 10, -5);
      if (!isLowPower) {
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.set(1024, 1024);
        sunLight.shadow.camera.near = 2;
        sunLight.shadow.camera.far = 28;
        sunLight.shadow.camera.left = -9;
        sunLight.shadow.camera.right = 9;
        sunLight.shadow.camera.top = 7;
        sunLight.shadow.camera.bottom = -7;
        sunLight.shadow.bias = -0.0008;
      }
      scene.add(sunLight);

      const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.9);
      rimLight.position.set(-7, 4, 7);
      scene.add(rimLight);

      // Rising Morning Sun + Halo
      const sunHaloTex = createSunHaloTexture(THREE);
      const sunCoreMat = new THREE.MeshBasicMaterial({ color: 0xffe46b });
      const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(0.88, 24, 24), sunCoreMat);
      sunMesh.position.set(4.5, 2.2, -11.5);
      scene.add(sunMesh);

      const haloSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sunHaloTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.95,
        })
      );
      haloSprite.scale.set(7.5, 7.5, 1);
      sunMesh.add(haloSprite);

      // Rooftop terrace slab + parapet
      const concreteTex = createConcreteTexture(THREE);
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(26, 0.5, 20),
        new THREE.MeshStandardMaterial({
          map: concreteTex,
          color: 0xe6edf4,
          roughness: 0.9,
          metalness: 0.02,
        })
      );
      roof.position.set(0.8, -0.25, -0.2);
      roof.receiveShadow = true;
      scene.add(roof);

      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(26, 0.95, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.85 })
      );
      backWall.position.set(0.8, 0.45, -9.8);
      scene.add(backWall);

      // Solar Array Group
      const arrayGroup = new THREE.Group();
      arrayGroup.position.set(1.4, 0, -0.45);
      scene.add(arrayGroup);

      const cellTex = createSolarCellTexture(THREE);
      const dustBaseCanvas = createDustBaseCanvas();

      const cols = isLowPower ? 3 : 4;
      const rows = 2;
      const panelW = 1.65;
      const panelH = 1.2;
      const gapX = 0.14;
      const gapZ = 1.95;
      const tiltAngle = 0.44;
      const totalWidth = cols * panelW + (cols - 1) * gapX;
      const minX = -totalWidth / 2;
      const maxX = totalWidth / 2;

      const frameMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.72, roughness: 0.28 });
      const standMat = new THREE.MeshStandardMaterial({ color: 0x8aa0b8, metalness: 0.62, roughness: 0.42 });
      const cellMat = new THREE.MeshStandardMaterial({
        map: cellTex,
        roughness: 0.45,
        metalness: 0.12,
      });

      // Dynamic Canvas Dust Mask (Clean -> Covered by Dust Storm -> Wiped Clean by Man!)
      const dustMaskCanvas = document.createElement('canvas');
      dustMaskCanvas.width = 1024;
      dustMaskCanvas.height = 512;
      const dustMaskCtx = dustMaskCanvas.getContext('2d');
      dustMaskCtx.clearRect(0, 0, 1024, 512);

      const dustTex = new THREE.CanvasTexture(dustMaskCanvas);
      dustTex.colorSpace = THREE.SRGBColorSpace;
      const dustMat = new THREE.MeshStandardMaterial({
        map: dustTex,
        transparent: true,
        opacity: 0.95,
        roughness: 0.96,
        metalness: 0.02,
        depthWrite: false,
      });

      const panelGeo = new THREE.BoxGeometry(panelW, 0.06, panelH);
      const cellGeo = new THREE.PlaneGeometry(panelW - 0.08, panelH - 0.08);
      const legFrontGeo = new THREE.BoxGeometry(0.08, 0.55, 0.08);
      const legBackGeo = new THREE.BoxGeometry(0.08, 1.05, 0.08);

      for (let r = 0; r < rows; r++) {
        const zCenter = (r - 0.5) * gapZ;
        const rowGroup = new THREE.Group();
        rowGroup.position.set(0, 0.82, zCenter);
        rowGroup.rotation.x = tiltAngle;
        arrayGroup.add(rowGroup);

        const railGeo = new THREE.BoxGeometry(totalWidth + 0.12, 0.07, 0.09);
        const rail = new THREE.Mesh(railGeo, standMat);
        rail.position.set(0, -0.06, -0.25);
        rowGroup.add(rail);
        const rail2 = rail.clone();
        rail2.position.set(0, -0.06, 0.25);
        rowGroup.add(rail2);

        for (let c = 0; c < cols; c++) {
          const xCenter = minX + panelW / 2 + c * (panelW + gapX);
          const frame = new THREE.Mesh(panelGeo, frameMat);
          frame.position.set(xCenter, 0, 0);
          frame.castShadow = !isLowPower;
          frame.receiveShadow = !isLowPower;
          rowGroup.add(frame);

          const face = new THREE.Mesh(cellGeo, cellMat);
          face.rotation.x = -Math.PI / 2;
          face.position.set(xCenter, 0.032, 0);
          rowGroup.add(face);

          const dustSliceGeo = new THREE.PlaneGeometry(panelW - 0.08, panelH - 0.08);
          const uv = dustSliceGeo.attributes.uv;
          const u0 = c / cols;
          const u1 = (c + 1) / cols;
          for (let i = 0; i < uv.count; i++) {
            uv.setX(i, u0 + uv.getX(i) * (u1 - u0));
          }
          uv.needsUpdate = true;

          const dustMesh = new THREE.Mesh(dustSliceGeo, dustMat);
          dustMesh.rotation.x = -Math.PI / 2;
          dustMesh.position.set(xCenter, 0.039, 0);
          rowGroup.add(dustMesh);

          const frontLeg = new THREE.Mesh(legFrontGeo, standMat);
          frontLeg.position.set(xCenter, 0.27, zCenter + 0.48);
          arrayGroup.add(frontLeg);
          const backLeg = new THREE.Mesh(legBackGeo, standMat);
          backLeg.position.set(xCenter, 0.52, zCenter - 0.48);
          arrayGroup.add(backLeg);
        }
      }

      // =====================================================================
      // ACT 2: HEAVY DUST STORM (Cloud Wall + Swirling Sand + Gust Streaks)
      // =====================================================================
      const softSandTex = createSoftDotTexture(THREE, '#e8c48a');
      const dustCloudTex = createDustCloudTexture(THREE);

      // 1) Dense swirling 3D sand grains
      const windCount = isLowPower ? 200 : 620;
      const windPos = new Float32Array(windCount * 3);
      const windSpeeds = new Float32Array(windCount);
      for (let i = 0; i < windCount; i++) {
        windPos[i * 3] = (Math.random() - 0.5) * 20;
        windPos[i * 3 + 1] = 0.1 + Math.random() * 6.0;
        windPos[i * 3 + 2] = (Math.random() - 0.5) * 12;
        windSpeeds[i] = 6.5 + Math.random() * 8.5;
      }
      const windGeo = new THREE.BufferGeometry();
      windGeo.setAttribute('position', new THREE.BufferAttribute(windPos, 3));
      const windMat = new THREE.PointsMaterial({
        map: softSandTex,
        color: 0xd9a868,
        size: isLowPower ? 0.26 : 0.22,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const windPoints = new THREE.Points(windGeo, windMat);
      scene.add(windPoints);

      // 2) Rolling Dust Storm Cloud Puffs sweeping across foreground & panels
      const cloudSprites = [];
      const cloudCount = isLowPower ? 7 : 16;
      for (let i = 0; i < cloudCount; i++) {
        const mat = new THREE.SpriteMaterial({
          map: dustCloudTex,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        });
        const sp = new THREE.Sprite(mat);
        const scale = 3.6 + Math.random() * 3.8;
        sp.scale.set(scale * 1.45, scale * 0.85, 1);
        sp.position.set(
          (Math.random() - 0.5) * 20,
          0.9 + Math.random() * 3.4,
          -2.5 + Math.random() * 7.5
        );
        sp.userData = {
          speed: 5.5 + Math.random() * 5.2,
          baseY: sp.position.y,
          maxOpacity: 0.42 + Math.random() * 0.28,
        };
        scene.add(sp);
        cloudSprites.push(sp);
      }

      // 3) Fast horizontal wind gust ribbons
      const streakMat = new THREE.MeshBasicMaterial({
        color: 0xe6c186,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const streaks = [];
      const streakCount = isLowPower ? 6 : 15;
      for (let i = 0; i < streakCount; i++) {
        const mesh = new THREE.Mesh(
          new THREE.PlaneGeometry(3.2 + Math.random() * 2.6, 0.05 + Math.random() * 0.07),
          streakMat
        );
        mesh.position.set(
          (Math.random() - 0.5) * 18,
          0.7 + Math.random() * 4.2,
          -2.2 + Math.random() * 6.5
        );
        mesh.userData = { speed: 10 + Math.random() * 7, baseY: mesh.position.y };
        scene.add(mesh);
        streaks.push(mesh);
      }

      // =====================================================================
      // ACT 3: MAN WITH ALIGNED WATER-FED SOLAR BRUSH KIT
      // =====================================================================
      const cleanerGroup = new THREE.Group();
      cleanerGroup.visible = false;
      arrayGroup.add(cleanerGroup);

      // Technician standing comfortably in front of the front solar row
      const tech = buildTechnician(THREE, !isLowPower);
      tech.root.position.set(0, 0, 2.25);
      tech.root.scale.setScalar(1.08);
      cleanerGroup.add(tech.root);

      // Small yellow wash bucket grounded on the terrace near the array corner
      const bucketGroup = new THREE.Group();
      const bucketBody = new THREE.Mesh(
        new THREE.CylinderGeometry(0.2, 0.16, 0.34, 16),
        new THREE.MeshStandardMaterial({ color: 0xffc20e, roughness: 0.38, metalness: 0.08 })
      );
      bucketBody.position.y = 0.17;
      bucketBody.castShadow = !isLowPower;
      bucketGroup.add(bucketBody);
      const bucketWater = new THREE.Mesh(
        new THREE.CircleGeometry(0.185, 16),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.1, metalness: 0.4 })
      );
      bucketWater.rotation.x = -Math.PI / 2;
      bucketWater.position.y = 0.31;
      bucketGroup.add(bucketWater);
      bucketGroup.position.set(minX - 0.82, 0, 1.85);
      arrayGroup.add(bucketGroup);

      // Helper: align any Y-axis cylinder between two local Vector3 points (never breaks with parent transforms!)
      const upAxis = new THREE.Vector3(0, 1, 0);
      const tmpDir = new THREE.Vector3();
      const orientSegment = (mesh, startPt, endPt, extraLen = 0) => {
        tmpDir.subVectors(endPt, startPt);
        const len = Math.max(0.01, tmpDir.length());
        mesh.position.addVectors(startPt, endPt).multiplyScalar(0.5);
        mesh.scale.set(1, len + extraLen, 1);
        tmpDir.normalize();
        mesh.quaternion.setFromUnitVectors(upAxis, tmpDir);
      };

      // Chrome telescopic water-fed pole (local Y axis for quaternion alignment)
      const poleMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.029, 1, 10),
        new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.86, roughness: 0.18 })
      );
      cleanerGroup.add(poleMesh);

      // Two black rubber grip sleeves locked under each hand + yellow locking clamp collar
      const gripMat = new THREE.MeshStandardMaterial({ color: 0x16202e, roughness: 0.82 });
      const frontGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.22, 10), gripMat);
      const rearGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.22, 10), gripMat);
      const clampCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.07, 10),
        new THREE.MeshStandardMaterial({ color: 0xffc20e, roughness: 0.35 })
      );
      const endCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 10, 10),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.4 })
      );
      cleanerGroup.add(frontGrip, rearGrip, clampCollar, endCap);

      // Connected 2-segment blue water hose from backpack side outlet -> hip -> pole rear cap
      const hoseMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.42 });
      const hoseSeg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 1, 8), hoseMat);
      const hoseSeg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 1, 8), hoseMat);
      const hoseElbow = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), hoseMat);
      cleanerGroup.add(hoseSeg1, hoseSeg2, hoseElbow);

      // Compact realistic handheld microfiber brush head (flush on the panel surface!)
      const brushHead = new THREE.Group();
      brushHead.rotation.x = tiltAngle;
      cleanerGroup.add(brushHead);

      // Soft white bristle base touching the glass
      const bristleTrim = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.035, 0.25),
        new THREE.MeshStandardMaterial({ color: 0xe6f7ff, roughness: 0.9 })
      );
      bristleTrim.position.y = 0.018;
      brushHead.add(bristleTrim);

      // Sky-blue microfiber pad
      const padMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.84, 0.065, 0.22),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.85, metalness: 0.04 })
      );
      padMesh.position.y = 0.06;
      brushHead.add(padMesh);

      // Yellow protective housing cap + black swivel socket
      const capMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.052, 0.18),
        new THREE.MeshStandardMaterial({ color: 0xffc20e, roughness: 0.32, metalness: 0.2 })
      );
      capMesh.position.y = 0.105;
      brushHead.add(capMesh);

      const swivelSocket = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.048, 0.08, 10),
        gripMat
      );
      swivelSocket.position.set(0, 0.145, 0.04);
      swivelSocket.rotation.x = 0.35;
      brushHead.add(swivelSocket);

      // Dual tiny spray nozzles
      const nozzleGeo = new THREE.CylinderGeometry(0.016, 0.02, 0.045, 8);
      nozzleGeo.rotateX(Math.PI / 2);
      const nozzleL = new THREE.Mesh(nozzleGeo, gripMat);
      nozzleL.position.set(-0.24, 0.1, -0.1);
      const nozzleR = nozzleL.clone();
      nozzleR.position.x = 0.24;
      brushHead.add(nozzleL, nozzleR);

      // Gentle water-spray mist directly from the dual nozzles onto the panel
      const waterTex = createSoftDotTexture(THREE, '#d8f4ff');
      const sprayCount = isLowPower ? 55 : 140;
      const sprayPositions = new Float32Array(sprayCount * 3);
      const spraySeeds = new Float32Array(sprayCount);
      for (let i = 0; i < sprayCount; i++) {
        spraySeeds[i] = Math.random();
        sprayPositions[i * 3] = (Math.random() - 0.5) * 0.85;
        sprayPositions[i * 3 + 1] = 0.06;
        sprayPositions[i * 3 + 2] = -0.15;
      }
      const sprayGeo = new THREE.BufferGeometry();
      sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPositions, 3));
      const sprayMat = new THREE.PointsMaterial({
        map: waterTex,
        color: 0xe6f8ff,
        size: isLowPower ? 0.15 : 0.13,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
      brushHead.add(sprayPoints);

      const state = {
        p: 0,
        targetP: 0,
        lastKey: '',
        pointerX: 0,
        pointerY: 0,
        smoothPX: 0,
        smoothPY: 0,
      };

      // Reversible procedural dust painter (Clean -> Storm Coated -> Wiped Clean!)
      const updateDustCanvas = (dustFillRatio, cleanEraseRatio) => {
        const key = `${dustFillRatio.toFixed(3)}_${cleanEraseRatio.toFixed(3)}`;
        if (key === state.lastKey) return;
        state.lastKey = key;

        const w = dustMaskCanvas.width;
        const h = dustMaskCanvas.height;
        dustMaskCtx.clearRect(0, 0, w, h);

        if (dustFillRatio <= 0.002) {
          dustTex.needsUpdate = true;
          return;
        }

        const fillX = dustFillRatio * w;
        const soft = 85;
        dustMaskCtx.save();
        dustMaskCtx.beginPath();
        dustMaskCtx.rect(0, 0, Math.min(w, fillX + soft), h);
        dustMaskCtx.clip();
        dustMaskCtx.drawImage(dustBaseCanvas, 0, 0);
        if (dustFillRatio < 0.995) {
          dustMaskCtx.globalCompositeOperation = 'destination-out';
          const grad = dustMaskCtx.createLinearGradient(Math.max(0, fillX - soft), 0, fillX + soft, 0);
          grad.addColorStop(0, 'rgba(0,0,0,0)');
          grad.addColorStop(1, 'rgba(0,0,0,1)');
          dustMaskCtx.fillStyle = grad;
          dustMaskCtx.fillRect(Math.max(0, fillX - soft), 0, soft * 2, h);
        }
        dustMaskCtx.restore();

        if (cleanEraseRatio > 0.002) {
          const wipeX = cleanEraseRatio * w;
          const edge = 42;
          dustMaskCtx.save();
          dustMaskCtx.globalCompositeOperation = 'destination-out';
          dustMaskCtx.fillStyle = '#000';
          dustMaskCtx.fillRect(0, 0, Math.max(0, wipeX - edge), h);
          const fadeGrad = dustMaskCtx.createLinearGradient(
            Math.max(0, wipeX - edge),
            0,
            wipeX + edge * 0.4,
            0
          );
          fadeGrad.addColorStop(0, 'rgba(0,0,0,1)');
          fadeGrad.addColorStop(1, 'rgba(0,0,0,0)');
          dustMaskCtx.fillStyle = fadeGrad;
          dustMaskCtx.fillRect(Math.max(0, wipeX - edge), 0, edge * 1.4, h);
          dustMaskCtx.restore();
        }

        dustTex.needsUpdate = true;
      };

      updateDustCanvas(0, 0);

      // Desktop scrubs with scroll; Mobile auto-plays the FULL 3-act animation on a loop!
      const autoLoopMode = isMobile;
      const loopDuration = 15.0; // seconds per full Sun -> Dust Storm -> Clean loop
      const st = !autoLoopMode
        ? ScrollTrigger.create({
            trigger: runwayRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.65,
            onUpdate: (self) => {
              state.targetP = self.progress;
            },
          })
        : null;

      const onPointerMove = (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        state.pointerX = Math.max(-1, Math.min(1, nx));
        state.pointerY = Math.max(-1, Math.min(1, ny));
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const onResize = () => {
        if (!canvasHostRef.current) return;
        const w = canvasHostRef.current.clientWidth || window.innerWidth;
        const h = canvasHostRef.current.clientHeight || window.innerHeight;
        fitCamera(w, h);
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize, { passive: true });

      const clock = new THREE.Clock();
      const tempSky = new THREE.Color();
      const sunClearCol = new THREE.Color(0xffe46b);
      const sunStormCol = new THREE.Color(0xf29f4b);
      const handCenter = new THREE.Vector3();
      const leftHandLocal = new THREE.Vector3();
      const rightHandLocal = new THREE.Vector3();
      const brushSocketLocal = new THREE.Vector3();
      const poleDir = new THREE.Vector3();
      const poleEndPt = new THREE.Vector3();
      const tankPortLocal = new THREE.Vector3();
      const hipPointLocal = new THREE.Vector3();
      const frontGripPt = new THREE.Vector3();
      const rearGripPt = new THREE.Vector3();
      const clampPt = new THREE.Vector3();

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;

        if (autoLoopMode) {
          // Smooth continuous 3-act loop on mobile phones (resets cleanly without reverse lerp!)
          const cycle = (t % loopDuration) / loopDuration;
          state.p = cycle;
          state.targetP = cycle;
        } else {
          state.p += (state.targetP - state.p) * 0.14;
        }
        const p = state.p;

        // 3-Act timeline:
        // Act 1 (Sun Rise):   0.00 -> 0.26
        // Act 2 (Dust Storm): 0.26 -> 0.62
        // Act 3 (Man Cleans): 0.62 -> 1.00
        const sunRiseT = clamp01(p / 0.26);
        const stormInT = clamp01((p - 0.24) / 0.18);
        const stormOutT = clamp01((p - 0.54) / 0.14);
        const stormIntensity = stormInT * (1 - stormOutT); // Strong rolling dust storm!
        const dustFill = clamp01((p - 0.26) / 0.26);
        const cleanT = clamp01((p - 0.62) / 0.34);

        // 1. Sky & dense storm fog
        if (p < 0.56) {
          tempSky.copy(skyClearColor).lerp(skyStormColor, stormIntensity);
        } else {
          tempSky.copy(skyStormColor).lerp(skyCleanColor, clamp01((p - 0.54) / 0.16));
        }
        scene.background.copy(tempSky);
        scene.fog.color.copy(tempSky);
        scene.fog.density = 0.018 + stormIntensity * 0.054;

        // 2. Rising Sun (turns warm hazy amber inside the dust storm!)
        const sunX = 1.6 + sunRiseT * 3.8 + cleanT * 1.1;
        const sunY = 2.0 + sunRiseT * 3.3 + Math.sin(t * 0.3) * 0.1;
        sunMesh.position.set(sunX, sunY, -11.5);
        sunCoreMat.color.copy(sunClearCol).lerp(sunStormCol, stormIntensity);
        sunLight.position.set(sunX + 1.5, sunY + 2.5, -3 + cleanT * 3);
        sunLight.intensity = 2.8 - stormIntensity * 1.45;
        haloSprite.material.opacity = 0.95 - stormIntensity * 0.52;
        const haloSize = 6.2 + sunRiseT * 2.2;
        haloSprite.scale.set(haloSize, haloSize, 1);

        // 3. ACT 2: Rolling Dust Storm (Sand Grains + Dust Cloud Wall + Gust Ribbons!)
        windMat.opacity = stormIntensity * 0.95;
        streakMat.opacity = stormIntensity * 0.44;
        if (stormIntensity > 0.01) {
          const arr = windGeo.attributes.position.array;
          for (let i = 0; i < windCount; i++) {
            arr[i * 3] += windSpeeds[i] * dt * (1.2 + stormIntensity * 1.4);
            arr[i * 3 + 1] += Math.sin(t * 3.6 + i) * 0.02;
            if (arr[i * 3] > 10.5) {
              arr[i * 3] = -10.5;
              arr[i * 3 + 1] = 0.15 + Math.random() * 5.6;
            }
          }
          windGeo.attributes.position.needsUpdate = true;

          streaks.forEach((m, idx) => {
            m.position.x += m.userData.speed * dt;
            m.position.y = m.userData.baseY + Math.sin(t * 4.2 + idx) * 0.22;
            if (m.position.x > 11) m.position.x = -11;
          });
        }

        cloudSprites.forEach((sp, idx) => {
          sp.material.opacity = stormIntensity * sp.userData.maxOpacity;
          if (stormIntensity > 0.01) {
            sp.position.x += sp.userData.speed * dt * (0.9 + stormIntensity * 0.8);
            sp.position.y = sp.userData.baseY + Math.sin(t * 1.8 + idx) * 0.25;
            if (sp.position.x > 12) sp.position.x = -12;
          }
        });

        // 4. Panel Dust Mask (Clean -> Storm Coated -> Wiped Clean!)
        updateDustCanvas(dustFill, cleanT);

        // 5. ACT 3: Man walks in & scrubs smoothly with a COMPACT HANDHELD BRUSH!
        const manActive = p > 0.58;
        cleanerGroup.visible = manActive;
        const enterT = clamp01((p - 0.58) / 0.04);
        const travelStart = minX - 2.6;
        const activeX =
          p < 0.62
            ? travelStart + (minX + 0.1 - travelStart) * enterT
            : minX + 0.1 + (maxX - minX - 0.2) * cleanT;

        if (manActive) {
          cleanerGroup.position.x = activeX;

          // Smooth up-and-down scrubbing motion along the tilted front panel slope
          const sweepCycle = Math.sin(cleanT * 26 + t * 2.2);
          const zLocal = sweepCycle * 0.42;
          const frontRowZ = 0.975;
          const surfaceOffset = 0.036;
          const bY = 0.82 + surfaceOffset * Math.cos(tiltAngle) - zLocal * Math.sin(tiltAngle);
          const bZ = frontRowZ + surfaceOffset * Math.sin(tiltAngle) + zLocal * Math.cos(tiltAngle);
          const brushX = Math.cos(cleanT * 26 + t * 2.2) * 0.14;

          brushHead.position.set(brushX, bY, bZ);
          brushHead.rotation.y = Math.cos(cleanT * 26 + t * 2.2) * 0.06;

          // Natural walk cycle + synchronized arms reaching forward onto the pole
          const walkPhase = cleanT * 28 + enterT * 5;
          const isMoving = p > 0.58 && p < 0.985;
          const stride = isMoving ? 0.38 : 0;
          tech.leftLeg.rotation.x = Math.sin(walkPhase) * stride;
          tech.rightLeg.rotation.x = -Math.sin(walkPhase) * stride;
          tech.root.position.y = Math.abs(Math.sin(walkPhase)) * (isMoving ? 0.055 : 0.008);
          tech.torsoPivot.rotation.x = 0.22 + sweepCycle * 0.06;
          tech.torsoPivot.rotation.y = Math.sin(walkPhase) * 0.05;
          tech.leftArm.rotation.x = 1.24 - sweepCycle * 0.14;
          tech.leftArm.rotation.z = 0.36;
          tech.rightArm.rotation.x = 0.96 - sweepCycle * 0.14;
          tech.rightArm.rotation.z = -0.36;
          tech.headPivot.rotation.x = 0.24;
          tech.headPivot.rotation.y = brushX * 0.65;

          // Update world matrices so we read EXACT live hand & socket positions in cleanerGroup space!
          cleanerGroup.updateMatrixWorld(true);
          tech.leftHand.getWorldPosition(leftHandLocal);
          cleanerGroup.worldToLocal(leftHandLocal);
          tech.rightHand.getWorldPosition(rightHandLocal);
          cleanerGroup.worldToLocal(rightHandLocal);

          swivelSocket.getWorldPosition(brushSocketLocal);
          cleanerGroup.worldToLocal(brushSocketLocal);

          // Center of grip between both hands
          handCenter.addVectors(leftHandLocal, rightHandLocal).multiplyScalar(0.5);
          poleDir.subVectors(handCenter, brushSocketLocal).normalize();

          // Rear end cap extends cleanly 0.38m behind the rear hand grip
          poleEndPt.copy(handCenter).addScaledVector(poleDir, 0.38);

          // Align telescopic chrome pole EXACTLY from brush socket -> through hands -> rear cap!
          orientSegment(poleMesh, brushSocketLocal, poleEndPt);
          endCap.position.copy(poleEndPt);

          // Place rubber grip sleeves right around BOTH hands & yellow locking collar near front
          frontGripPt.copy(handCenter).addScaledVector(poleDir, -0.14);
          rearGripPt.copy(handCenter).addScaledVector(poleDir, 0.14);
          clampPt.copy(brushSocketLocal).addScaledVector(poleDir, 0.42); // 0.42m up from brush
          frontGrip.position.copy(frontGripPt);
          frontGrip.quaternion.copy(poleMesh.quaternion);
          rearGrip.position.copy(rearGripPt);
          rearGrip.quaternion.copy(poleMesh.quaternion);
          clampCollar.position.copy(clampPt);
          clampCollar.quaternion.copy(poleMesh.quaternion);

          // Connect water hose cleanly from backpack tank right-side outlet -> hip curve -> pole end cap!
          tankPortLocal.set(0.16, -0.18, 0.02);
          tech.tank.localToWorld(tankPortLocal);
          cleanerGroup.worldToLocal(tankPortLocal);
          hipPointLocal.set(0.28, 0.94, 2.02);
          orientSegment(hoseSeg1, tankPortLocal, hipPointLocal);
          orientSegment(hoseSeg2, hipPointLocal, poleEndPt);
          hoseElbow.position.copy(hipPointLocal);

          // Water spray mist right from the dual nozzles onto the panel glass
          const activeSpray = cleanT > 0.02 && cleanT < 0.97;
          sprayMat.opacity = activeSpray ? 0.88 : Math.max(0, sprayMat.opacity - 0.06);
          if (sprayMat.opacity > 0.02) {
            const posArr = sprayGeo.attributes.position.array;
            for (let i = 0; i < sprayCount; i++) {
              const phase = (t * 2.8 + spraySeeds[i]) % 1;
              const nozzleX = i % 2 === 0 ? -0.24 : 0.24;
              posArr[i * 3] = nozzleX + (spraySeeds[i] - 0.5) * 0.46;
              posArr[i * 3 + 1] = 0.07 + Math.sin(phase * Math.PI) * 0.12;
              posArr[i * 3 + 2] = -0.1 - phase * 0.46;
            }
            sprayGeo.attributes.position.needsUpdate = true;
          }
        }

        // Subtle pointer parallax + gentle wind shake at peak dust storm!
        state.smoothPX += (state.pointerX - state.smoothPX) * 0.05;
        state.smoothPY += (state.pointerY - state.smoothPY) * 0.05;
        const shakeX = Math.sin(t * 22) * stormIntensity * 0.06;
        const shakeY = Math.cos(t * 17) * stormIntensity * 0.04;
        camera.position.x = baseCamPos.x + state.smoothPX * 0.85 + shakeX;
        camera.position.y = baseCamPos.y - state.smoothPY * 0.35 + shakeY;
        camera.lookAt(lookTarget);

        renderer.render(scene, camera);
      };

      animate();

      cleanupFns.push(() => {
        cancelAnimationFrame(rafId);
        st?.kill();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        scene.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
            else obj.material.dispose();
          }
        });
        [cellTex, dustTex, sunHaloTex, concreteTex, softSandTex, dustCloudTex, waterTex].forEach(
          (tx) => tx.dispose()
        );
        renderer.dispose();
      });
    };

    init();

    return () => {
      cancelled = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, [useStaticFallback, isLowPower, isMobile]);

  return (
    <section
      id="top"
      ref={runwayRef}
      className={`hero-runway ${useStaticFallback ? 'static-mode' : ''} ${
        isMobile ? 'mobile-loop' : ''
      }`}
      aria-label="Solar Expert Hero"
    >
      <div className="hero-sticky">
        <div className="hero-canvas-layer" aria-hidden="true">
          {!useStaticFallback ? (
            <div ref={canvasHostRef} style={{ width: '100%', height: '100%' }} />
          ) : (
            <div className="hero-fallback">
              <div className="hero-fallback-sun" />
              <div className="hero-fallback-grid" />
            </div>
          )}
        </div>

        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-content-wrap">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span className="hero-kicker-line" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </p>

            <h1 className="hero-display">
              <span className="hero-display-line">{copy.hero.titleTop}</span>
              <span className="hero-display-accent">{copy.hero.titleHighlight}</span>
              <span className="hero-display-sub">{copy.hero.titleRibbon}</span>
            </h1>

            <p className="hero-hindi-line">{copy.hero.hindiLine}</p>
            <div className="hero-area-pill">
              <MapPin size={14} />
              <span>{isHi ? 'UP • दिल्ली • दिल्ली NCR' : 'UP • Delhi • Delhi NCR'}</span>
            </div>
            <p className="hero-subtitle">{copy.hero.subtitle}</p>

            <div className="hero-ctas">
              <a href={BRAND.phoneTel} className="btn btn-yellow btn-lg btn-shimmer">
                <Phone size={18} />
                <span>{copy.hero.callBtn}</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-lg"
              >
                <MessageCircle size={18} />
                <span>{copy.hero.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
