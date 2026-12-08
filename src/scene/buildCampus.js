import * as THREE from 'three';
import { createCharacter } from './characters.js';

function makeWarmOakFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e7c593';
  ctx.fillRect(0, 0, 512, 512);

  const planks = 10;
  const pw = 512 / planks;
  const tones = ['#edd0a1', '#e5c18d', '#f0d5a8', '#dfb882', '#ebd0a2'];
  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = tones[i % tones.length];
    ctx.fillRect(i * pw, 0, pw - 1.5, 512);

    // Subtle wood grain streaks
    ctx.fillStyle = 'rgba(138, 92, 42, 0.08)';
    ctx.fillRect(i * pw + pw * 0.25, 0, 2, 512);
    ctx.fillRect(i * pw + pw * 0.65, 0, 1.5, 512);

    // Plank seam
    ctx.fillStyle = 'rgba(110, 72, 34, 0.18)';
    ctx.fillRect(i * pw + pw - 1.5, 0, 1.5, 512);

    // Horizontal joints
    for (let j = 0; j < 3; j++) {
      const y = (i * 113 + j * 179) % 512;
      ctx.fillRect(i * pw, y, pw, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGlowRingTexture(rgb = '251, 191, 36') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const cx = 128;
  const cy = 128;

  // Soft outer glow + crisp luminous ring
  const grad = ctx.createRadialGradient(cx, cy, 74, cx, cy, 124);
  grad.addColorStop(0, `rgba(${rgb}, 0)`);
  grad.addColorStop(0.42, `rgba(${rgb}, 0.28)`);
  grad.addColorStop(0.56, `rgba(255, 255, 255, 0.95)`);
  grad.addColorStop(0.64, `rgba(${rgb}, 0.95)`);
  grad.addColorStop(0.84, `rgba(${rgb}, 0.22)`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlowingRing(radius, rgb) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2, radius * 2),
    new THREE.MeshBasicMaterial({
      map: makeGlowRingTexture(rgb),
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.025;
  return mesh;
}

function makeCalloutSprite({ title, lines, width = 540, height = 220 }) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');

  // Dark warm translucent rounded speech bubble (exact reference style)
  const r = 22;
  const bh = height - 24;
  ctx.fillStyle = 'rgba(34, 28, 22, 0.86)';
  ctx.beginPath();
  ctx.roundRect(6, 6, width - 12, bh - 6, r);
  ctx.fill();

  // Downward pointer triangle
  ctx.beginPath();
  ctx.moveTo(width * 0.32, bh);
  ctx.lineTo(width * 0.37, height - 4);
  ctx.lineTo(width * 0.42, bh);
  ctx.closePath();
  ctx.fill();

  // Subtle warm border
  ctx.strokeStyle = 'rgba(255, 245, 225, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(6, 6, width - 12, bh - 6, r);
  ctx.stroke();

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 32px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(title, 28, 24);

  // Bullet lines
  ctx.fillStyle = '#f3ece2';
  ctx.font = '600 24px system-ui, -apple-system, sans-serif';
  lines.forEach((line, i) => {
    ctx.fillText(line, 28, 70 + i * 34);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
  );
  sprite.scale.set(2.35, (2.35 * height) / width, 1);
  return sprite;
}

function makeWallBoardTexture({ title, lines, bg = '#1e1b18', accent = '#f59e0b', width = 640, height = 300 }) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, width, 10);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, width - 4, height - 4);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(title, 26, 26);

  ctx.fillStyle = '#e7e5e4';
  ctx.font = '500 23px system-ui, -apple-system, sans-serif';
  lines.forEach((l, i) => ctx.fillText(l, 26, 76 + i * 38));

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWhiteboardTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 502, 310);

  // Hand-drawn startup huddle flowchart feel
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(256, 150, 74, 42, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GTM Huddle', 256, 156);

  const nodes = [
    [95, 78, 'BYOB'],
    [415, 78, 'AI MVP'],
    [95, 232, 'D2C'],
    [415, 232, 'Demo Day'],
  ];
  for (const [nx, ny, lbl] of nodes) {
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(256, 150);
    ctx.lineTo(nx, ny);
    ctx.stroke();
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(nx - 52, ny - 22, 104, 44);
    ctx.strokeRect(nx - 52, ny - 22, 104, 44);
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 18px system-ui, sans-serif';
    ctx.fillText(lbl, nx, ny + 6);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLushPlant(x, z, scale = 1) {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.17, 0.4, 14),
    new THREE.MeshStandardMaterial({ color: 0xe7dfd5, roughness: 0.75 })
  );
  pot.position.y = 0.2;
  g.add(pot);

  const leafMat1 = new THREE.MeshStandardMaterial({ color: 0x3b8a3e, roughness: 0.65 });
  const leafMat2 = new THREE.MeshStandardMaterial({ color: 0x52a648, roughness: 0.65 });
  const leafGeo = new THREE.SphereGeometry(0.18, 10, 8);
  const clusters = [
    [0, 0.65, 0, 1.1, 1.3, 1.1],
    [-0.18, 0.56, 0.12, 1.0, 0.8, 0.8],
    [0.19, 0.58, -0.1, 0.9, 0.9, 0.9],
    [0.08, 0.78, 0.14, 0.8, 1.0, 0.8],
    [-0.12, 0.76, -0.14, 0.85, 0.9, 0.85],
  ];
  clusters.forEach(([lx, ly, lz, sx, sy, sz], i) => {
    const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? leafMat1 : leafMat2);
    leaf.position.set(lx, ly, lz);
    leaf.scale.set(sx, sy, sz);
    g.add(leaf);
  });

  g.scale.setScalar(scale);
  g.position.set(x, 0, z);
  return g;
}

function createDeskUnit(x, z, rotY = 0, { glowing = false } = {}) {
  const g = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: glowing ? 0xf6b952 : 0xd9a871,
    roughness: 0.65,
    emissive: glowing ? 0x3b1f04 : 0x000000,
  });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x2a2725, roughness: 0.5, metalness: 0.25 });

  const top = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.07, 0.84), woodMat);
  top.position.y = 0.74;
  g.add(top);

  const legs = [
    [-0.68, -0.34],
    [0.68, -0.34],
    [-0.68, 0.34],
    [0.68, 0.34],
  ];
  for (const [lx, lz] of legs) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.72, 0.055), legMat);
    leg.position.set(lx, 0.36, lz);
    g.add(leg);
  }

  // Silver MacBook-style laptop
  const lapMat = new THREE.MeshStandardMaterial({ color: 0xd6d9de, roughness: 0.35, metalness: 0.45 });
  const lapBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.25), lapMat);
  lapBase.position.set(0, 0.785, 0.05);
  const lapScreen = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.018), lapMat);
  lapScreen.position.set(0, 0.90, -0.07);
  lapScreen.rotation.x = -0.2;
  g.add(lapBase, lapScreen);

  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function createChair(x, z, rotY = 0) {
  const g = new THREE.Group();
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.78 });
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x262626, roughness: 0.5, metalness: 0.3 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.065, 0.44), seatMat);
  seat.position.y = 0.44;
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.055), seatMat);
  back.position.set(0, 0.68, -0.2);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 8), baseMat);
  stem.position.y = 0.22;
  g.add(seat, back, stem);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

/**
 * Sunlit WeWork Salarpuria Symbiosis Bengaluru campus matching the warm reference look:
 * - Warm honey-oak wood aisle with diagonal window sunlight pools
 * - Left: tall sunlit windows + glass partition + waving Founders with crisp dark speech-bubble callouts
 * - Right: dark-framed glass Roundtable Discussion Room with whiteboard, laptops & blue foreground sofa
 * - Far end: glowing mint-green ring + 4 clean wooden Builder Desks (NO floating text above them) + Desk #5 (Your Desk)
 * - Back wall: 4-Year Timeline + Global Immersion Departure Board
 */
export function buildCampus(scene) {
  const animatedNpcs = [];
  const wallColliders = [];
  const rings = [];

  // Warm bright daylight atmosphere (exact reference warmth)
  scene.background = new THREE.Color(0xf7efe4);
  scene.fog = new THREE.Fog(0xf7efe4, 24, 44);

  const hemi = new THREE.HemisphereLight(0xfff9f0, 0xd4b389, 1.18);
  scene.add(hemi);

  const warmSun = new THREE.DirectionalLight(0xfff0d4, 1.15);
  warmSun.position.set(-12, 16, 6);
  scene.add(warmSun);

  const softFill = new THREE.DirectionalLight(0xeef6ff, 0.4);
  softFill.position.set(10, 10, -8);
  scene.add(softFill);

  // Warm Honey-Oak Floor (14m wide x 26m deep — crisp coworking corridor proportion)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 26),
    new THREE.MeshStandardMaterial({
      map: makeWarmOakFloorTexture(),
      roughness: 0.68,
      metalness: 0.04,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Soft golden sunlight pools cast on the floor from the left windows
  const sunPatchMat = new THREE.MeshBasicMaterial({
    color: 0xfff3d6,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  for (const sz of [7.5, 2.5, -2.5, -7.5]) {
    const patch = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 2.6), sunPatchMat);
    patch.rotation.x = -Math.PI / 2;
    patch.rotation.z = -0.22;
    patch.position.set(-3.2, 0.012, sz);
    scene.add(patch);
  }

  // Architecture Materials
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xfaf2e6, roughness: 0.9 });
  const darkFrameMat = new THREE.MeshStandardMaterial({ color: 0x2b2927, roughness: 0.45, metalness: 0.35 });
  const woodFrameMat = new THREE.MeshStandardMaterial({ color: 0xd4ad7e, roughness: 0.72 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.22,
    roughness: 0.12,
    metalness: 0.1,
  });

  // Back wall (z = -13)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 4.6, 0.3), creamWallMat);
  backWall.position.set(0, 2.3, -13);
  scene.add(backWall);
  wallColliders.push(backWall);

  // Front entrance glass wall (z = +13)
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(14, 4.6, 0.22), glassMat);
  frontWall.position.set(0, 2.3, 13);
  scene.add(frontWall);
  wallColliders.push(frontWall);

  // Left sunlit floor-to-ceiling window wall (x = -7)
  const leftWindow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 4.6, 26), glassMat);
  leftWindow.position.set(-7, 2.3, 0);
  scene.add(leftWindow);
  wallColliders.push(leftWindow);

  for (let z = -12; z <= 12; z += 3.5) {
    const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.28, 4.6, 0.16), woodFrameMat);
    mullion.position.set(-7, 2.3, z);
    scene.add(mullion);
  }
  const leftTopBeam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.35, 26), creamWallMat);
  leftTopBeam.position.set(-7, 4.45, 0);
  scene.add(leftTopBeam);

  // Right cream wall (x = +7)
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 4.6, 26), creamWallMat);
  rightWall.position.set(7, 2.3, 0);
  scene.add(rightWall);
  wallColliders.push(rightWall);

  // =========================================================================
  // ZONE 1: WEWORK ENTRANCE, CHAI POINT & CO-TENANT DIRECTORY (z = +9.5 to +12.5)
  // =========================================================================
  const weworkSign = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 1.15),
    new THREE.MeshBasicMaterial({
      map: makeWallBoardTexture({
        title: 'WeWork · Salarpuria Symbiosis',
        lines: ['Bannerghatta Main Rd, Bengaluru · Mesa UG Floor'],
        bg: '#1c1917',
        accent: '#f59e0b',
        width: 640,
        height: 170,
      }),
    })
  );
  weworkSign.position.set(0, 3.35, 12.75);
  weworkSign.rotation.y = Math.PI;
  scene.add(weworkSign);

  // Chai Point Counter (left entrance)
  const chaiCounter = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.0, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.72 })
  );
  chaiCounter.position.set(-5.3, 0.5, 10.6);
  const chaiTop = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.08, 0.88),
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.5 })
  );
  chaiTop.position.set(-5.3, 1.04, 10.6);
  scene.add(chaiCounter, chaiTop);

  // Co-Tenant Directory Wall (right entrance)
  const dirBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 1.45),
    new THREE.MeshBasicMaterial({
      map: makeWallBoardTexture({
        title: 'WEWORK DIRECTORY',
        lines: [
          '• Mesa School of Business (UG & MSL)',
          '• Zoapi Innovations (Meeting-Room Tech)',
          '• SaasBrew (SaaS & App Engineering)',
        ],
        bg: '#1c1917',
        accent: '#fbbf24',
        width: 560,
        height: 240,
      }),
    })
  );
  dirBoard.position.set(6.8, 2.0, 10.2);
  dirBoard.rotation.y = -Math.PI / 2;
  scene.add(dirBoard);

  // Cozy Blue Lounge Sofa in foreground-right corner (matching reference)
  const sofaMat = new THREE.MeshStandardMaterial({ color: 0x3b6cb7, roughness: 0.85 });
  const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.42, 2.2), sofaMat);
  sofaBase.position.set(5.9, 0.21, 7.6);
  const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 2.2), sofaMat);
  sofaBack.position.set(6.35, 0.46, 7.6);
  scene.add(sofaBase, sofaBack);

  // =========================================================================
  // ZONE 2: MEET THE FOUNDERS (Left Aisle Bay, x = -2.3, z = +4.4)
  // =========================================================================
  // Sleek angled dark-framed glass partition behind founders (reference look)
  const leftPartition = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.6, 5.2), glassMat);
  leftPartition.position.set(-4.35, 1.3, 4.4);
  const leftPartTop = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 5.25), darkFrameMat);
  leftPartTop.position.set(-4.35, 2.6, 4.4);
  const leftPartBot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 5.25), darkFrameMat);
  leftPartBot.position.set(-4.35, 0.05, 4.4);
  scene.add(leftPartition, leftPartTop, leftPartBot);

  const founderRing = createGlowingRing(1.55, '251, 191, 36');
  founderRing.position.set(-2.25, 0.025, 4.4);
  scene.add(founderRing);
  rings.push(founderRing);

  const ankit = createCharacter({
    variant: 'male',
    shirtColor: 0x2563eb,
    pantsColor: 0xc2a882,
    showBeard: false,
    phaseOffset: 0.2,
  });
  ankit.root.position.set(-2.85, 0, 4.55);
  ankit.root.rotation.y = 0.25;
  ankit.setAnim('wave');
  scene.add(ankit.root);
  animatedNpcs.push({ char: ankit, role: 'founder', pos: ankit.root.position });

  const varun = createCharacter({
    variant: 'male',
    shirtColor: 0x64748b,
    pantsColor: 0x1e293b,
    showBeard: true,
    phaseOffset: 1.5,
  });
  varun.root.position.set(-1.7, 0, 4.2);
  varun.root.rotation.y = 0.1;
  varun.setAnim('wave');
  scene.add(varun.root);
  animatedNpcs.push({ char: varun, role: 'founder', pos: varun.root.position });

  // Crisp Dark Speech-Bubble Callouts right above Ankit & Varun (matching reference)
  const ankitCallout = makeCalloutSprite({
    title: 'ANKIT AGARWAL',
    lines: ['• IIT BOMBAY', '• HARVARD MBA', '• EX-SVP URBAN COMPANY'],
  });
  ankitCallout.position.set(-3.15, 2.32, 4.55);
  scene.add(ankitCallout);

  const varunCallout = makeCalloutSprite({
    title: 'VARUN LIMAYE',
    lines: ['• KELLOGG MBA', '• EX-AMAZON SR PM', '• PRATHAM'],
  });
  varunCallout.position.set(-1.55, 2.52, 4.05);
  scene.add(varunCallout);

  // =========================================================================
  // ZONE 3: GLASS ROUNDTABLE DISCUSSION ROOM (Right Side, x = +1.75 to +7, z = -0.8 to +5.6)
  // =========================================================================
  const huddleGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.8, 6.4), glassMat);
  huddleGlass.position.set(1.8, 1.4, 2.4);
  const huddleTop = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 6.46), darkFrameMat);
  huddleTop.position.set(1.8, 2.8, 2.4);
  const huddleBot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 6.46), darkFrameMat);
  huddleBot.position.set(1.8, 0.05, 2.4);
  scene.add(huddleGlass, huddleTop, huddleBot);
  wallColliders.push(huddleGlass);

  // Circular Oak Roundtable inside
  const roundTable = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.38, 0.09, 28),
    new THREE.MeshStandardMaterial({ color: 0xd9a871, roughness: 0.65 })
  );
  roundTable.position.set(4.5, 0.74, 2.5);
  const roundPedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.42, 0.72, 12),
    darkFrameMat
  );
  roundPedestal.position.set(4.5, 0.36, 2.5);
  scene.add(roundTable, roundPedestal);

  // 6 Seated Students with MacBooks around Roundtable
  const stuShirts = [0xd946ef, 0x3b82f6, 0x10b981, 0x334155, 0xf97316, 0x0ea5e9];
  const lapMat = new THREE.MeshStandardMaterial({ color: 0xd6d9de, roughness: 0.35, metalness: 0.45 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.35;
    const sx = 4.5 + Math.cos(a) * 1.82;
    const sz = 2.5 + Math.sin(a) * 1.82;
    const lookAngle = Math.atan2(4.5 - sx, 2.5 - sz);
    scene.add(createChair(sx, sz, lookAngle));

    const stu = createCharacter({
      variant: i % 2 === 0 ? 'female' : 'male',
      shirtColor: stuShirts[i],
      pantsColor: 0x1e293b,
      showBeard: i === 3,
      seated: true,
      phaseOffset: i * 0.85,
    });
    stu.root.position.set(sx, 0, sz);
    stu.root.rotation.y = lookAngle;
    scene.add(stu.root);
    animatedNpcs.push({ char: stu, role: 'student', pos: stu.root.position });

    // Laptop on table in front of each student
    const lx = 4.5 + Math.cos(a) * 1.05;
    const lz = 2.5 + Math.sin(a) * 1.05;
    const lap = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.22), lapMat);
    lap.position.set(lx, 0.8, lz);
    lap.rotation.y = lookAngle;
    scene.add(lap);
  }

  // Whiteboard with flowchart sketch on back-right wall of huddle room
  const wb = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 1.5),
    new THREE.MeshBasicMaterial({ map: makeWhiteboardTexture() })
  );
  wb.position.set(4.6, 1.95, -0.55);
  scene.add(wb);

  // Huddle Floor Ring right outside the glass partition
  const huddleRing = createGlowingRing(1.15, '56, 189, 248');
  huddleRing.position.set(0.55, 0.025, 2.4);
  scene.add(huddleRing);
  rings.push(huddleRing);

  // =========================================================================
  // ZONE 4: 4 CLEAN BUILDER DESKS (NO FLOATING TEXT ABOVE!) + YOUR DESK #5
  // =========================================================================
  const buildersRing = createGlowingRing(1.4, '52, 211, 153');
  buildersRing.position.set(0, 0.025, -2.5);
  scene.add(buildersRing);
  rings.push(buildersRing);

  const builderPositions = [
    [-2.1, -4.8],
    [1.8, -4.8],
    [-2.1, -7.2],
    [1.8, -7.2],
  ];
  const builderShirts = [0xdc583c, 0x3b8a3e, 0x3b82f6, 0x7c3aed];
  builderPositions.forEach(([bx, bz], i) => {
    scene.add(createDeskUnit(bx, bz, 0));
    const chairX = i % 2 === 0 ? bx - 0.95 : bx + 0.95;
    const rotY = i % 2 === 0 ? Math.PI / 2 : -Math.PI / 2;
    scene.add(createChair(chairX, bz, rotY));
    const b = createCharacter({
      variant: i % 2 === 1 ? 'female' : 'male',
      shirtColor: builderShirts[i],
      pantsColor: 0x1e293b,
      showBeard: i === 2,
      seated: true,
      phaseOffset: i * 1.1,
    });
    b.root.position.set(chairX, 0, bz);
    b.root.rotation.y = rotY;
    scene.add(b.root);
    animatedNpcs.push({ char: b, role: 'builder', pos: b.root.position });
  });

  // DESK #5: YOUR DESK (Class of 2030) — Glowing desk on far-right
  scene.add(createDeskUnit(4.6, -9.2, -0.25, { glowing: true }));
  scene.add(createChair(4.75, -9.95, -0.25));
  const yourDeskRing = createGlowingRing(1.2, '251, 191, 36');
  yourDeskRing.position.set(4.1, 0.025, -7.8);
  scene.add(yourDeskRing);
  rings.push(yourDeskRing);

  // =========================================================================
  // ZONE 5: "NOW IMAGINE 4 YEARS" + GLOBAL IMMERSION WALL (z = -12.8)
  // =========================================================================
  const fourYearBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 2.0),
    new THREE.MeshBasicMaterial({
      map: makeWallBoardTexture({
        title: 'NOW IMAGINE 4 YEARS OF THIS',
        lines: [
          'Y1: Core + BYOB (D2C) + BYOP (AI) + Intern 1',
          'Y2: Growth + VC/PE + GenAI Lab + Intern 2',
          'Y3: Platform + Creator Garage + Intern 3',
          'Y4: Full-Time Internship OR Your Startup',
        ],
        bg: '#1c1917',
        accent: '#a855f7',
        width: 680,
        height: 300,
      }),
    })
  );
  fourYearBoard.position.set(-2.3, 2.15, -12.8);
  scene.add(fourYearBoard);

  const globalBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 2.0),
    new THREE.MeshBasicMaterial({
      map: makeWallBoardTexture({
        title: 'GLOBAL IMMERSIONS (OPTIONAL)',
        lines: [
          '✈ Silicon Valley & UC Berkeley (6 wks)',
          '✈ NUS, Singapore',
          '✈ Melbourne Business School',
          '✈ London School of Economics (LSE)',
        ],
        bg: '#1c1917',
        accent: '#38bdf8',
        width: 640,
        height: 300,
      }),
    })
  );
  globalBoard.position.set(2.3, 2.15, -12.8);
  scene.add(globalBoard);

  const fourYearsRing = createGlowingRing(1.35, '168, 85, 247');
  fourYearsRing.position.set(0, 0.025, -10.7);
  scene.add(fourYearsRing);
  rings.push(fourYearsRing);

  // Lush Potted Plants (matching reference corners)
  const plants = [
    [-5.8, 8.6, 1.15],
    [-5.8, 1.6, 1.0],
    [-5.8, -5.5, 1.05],
    [-5.8, -11.5, 1.1],
    [5.8, -4.5, 1.1],
    [5.8, -11.5, 1.0],
    [2.6, 6.2, 0.95],
  ];
  for (const [px, pz, sc] of plants) scene.add(createLushPlant(px, pz, sc));

  // Interactive Hotspots
  const zones = [
    { id: 'founders', label: 'TAP TO MEET FOUNDERS', pos: new THREE.Vector3(-2.25, 0, 4.4), radius: 2.3 },
    { id: 'huddle', label: 'TAP TO JOIN HUDDLE', pos: new THREE.Vector3(0.55, 0, 2.4), radius: 2.0 },
    { id: 'builders', label: 'TAP TO MEET BUILDERS', pos: new THREE.Vector3(0, 0, -2.5), radius: 2.3 },
    { id: 'your_desk', label: 'TAP TO CLAIM YOUR DESK', pos: new THREE.Vector3(4.1, 0, -7.8), radius: 2.1 },
    { id: 'four_years', label: 'SEE YOUR 4-YEAR ARC', pos: new THREE.Vector3(0, 0, -10.7), radius: 2.3 },
  ];

  const bounds = { minX: -6.1, maxX: 6.1, minZ: -12.0, maxZ: 11.8 };
  const blockedBoxes = [
    { minX: 1.5, maxX: 7.0, minZ: -0.9, maxZ: 5.8 }, // Glass roundtable room
    { minX: -6.8, maxX: -4.0, minZ: 9.8, maxZ: 11.4 }, // Chai Point counter
  ];

  function updateCampus(time, playerPos) {
    for (let i = 0; i < rings.length; i++) {
      const s = 1 + Math.sin(time * 2.4 + i) * 0.035;
      rings[i].scale.set(s, s, 1);
    }
    const distToFounders = playerPos.distanceTo(zones[0].pos);
    for (const npc of animatedNpcs) {
      if (npc.role === 'founder') {
        npc.char.setAnim(distToFounders < 3.0 ? 'talk' : 'wave');
      }
      npc.char.update(time);
    }
  }

  return { zones, bounds, blockedBoxes, wallColliders, updateCampus };
}
