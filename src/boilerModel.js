import * as THREE from "three";

/**
 * Modular procedural 3D model of a three-pass, horizontal, smoke-tube,
 * fully wetback packaged industrial steam boiler (inspired by Nilesh Fabrication's
 * real Waluj MIDC boilers and user-provided reference geometry).
 *
 * NOTE: Conceptual engineering geometry designed to stay modular so a CAD
 * GLB/GLTF export can drop directly into `root` in the future.
 */

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function makeBrushedMetalTexture(base = "#c5cdd3", streak = "#eef3f6") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 650; i++) {
    const y = Math.random() * 512;
    ctx.fillStyle = i % 2 === 0 ? streak : "#9ca8b0";
    ctx.globalAlpha = 0.04 + Math.random() * 0.08;
    ctx.fillRect(0, y, 512, 1 + Math.random() * 1.5);
  }
  // Subtle cladding panel seam lines
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#5c6a72";
  for (let x = 0; x < 512; x += 64) {
    ctx.fillRect(x, 0, 2, 512);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeInsulationTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#d9c27e";
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    ctx.fillStyle = i % 3 === 0 ? "#eddca2" : i % 3 === 1 ? "#b6984d" : "#9c7e39";
    ctx.globalAlpha = 0.25;
    ctx.fillRect(x, y, 3 + Math.random() * 8, 1.5);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGaugeTexture() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f4f6f7";
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#1f2e36";
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i <= 12; i++) {
    const a = (-135 + (i / 12) * 270) * (Math.PI / 180) - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * 42, 64 + Math.sin(a) * 42);
    ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
    ctx.strokeStyle = i >= 10 ? "#d94b2b" : "#1f2e36";
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(64, 64);
  ctx.lineTo(86, 40);
  ctx.strokeStyle = "#d94b2b";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = "#1f2e36";
  ctx.beginPath();
  ctx.arc(64, 64, 6, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPipeRun(points, radius, material) {
  const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.04);
  const geo = new THREE.TubeGeometry(curve, 36, radius, 12, false);
  const mesh = new THREE.Mesh(geo, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

function createFlangedValve(material, wheelMat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.24, 16), material);
  body.rotation.z = Math.PI / 2;
  g.add(body);
  const flangeL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 16), material);
  flangeL.rotation.z = Math.PI / 2;
  flangeL.position.x = -0.11;
  g.add(flangeL);
  const flangeR = flangeL.clone();
  flangeR.position.x = 0.11;
  g.add(flangeR);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.22, 10), material);
  stem.position.y = 0.16;
  g.add(stem);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 10, 20), wheelMat);
  wheel.rotation.x = Math.PI / 2;
  wheel.position.y = 0.27;
  g.add(wheel);
  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), wheelMat);
    spoke.rotation.z = Math.PI / 2;
    spoke.rotation.y = (i / 3) * Math.PI;
    spoke.position.y = 0.27;
    g.add(spoke);
  }
  return g;
}

export function buildBoilerAssembly({ isMobile = false } = {}) {
  const root = new THREE.Group();
  const segs = isMobile ? 28 : 44;
  const tubeSegs = isMobile ? 8 : 12;

  const textures = [
    makeBrushedMetalTexture(),
    makeInsulationTexture(),
    makeGaugeTexture(),
  ];

  // Shared PBR Materials
  const mats = {
    steel: new THREE.MeshStandardMaterial({
      color: 0x3b5868,
      metalness: 0.78,
      roughness: 0.34,
    }),
    steelDark: new THREE.MeshStandardMaterial({
      color: 0x202b32,
      metalness: 0.68,
      roughness: 0.48,
    }),
    steelCutaway: new THREE.MeshStandardMaterial({
      color: 0x45677a,
      metalness: 0.72,
      roughness: 0.36,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
    }),
    cladding: new THREE.MeshStandardMaterial({
      map: textures[0],
      color: 0xd9e1e6,
      metalness: 0.85,
      roughness: 0.26,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
    }),
    band: new THREE.MeshStandardMaterial({
      color: 0x8ea0aa,
      metalness: 0.9,
      roughness: 0.22,
    }),
    insulation: new THREE.MeshStandardMaterial({
      map: textures[1],
      color: 0xe6d395,
      metalness: 0.05,
      roughness: 0.92,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
    }),
    furnace: new THREE.MeshStandardMaterial({
      color: 0x3f4347,
      metalness: 0.65,
      roughness: 0.52,
    }),
    flame: new THREE.MeshStandardMaterial({
      color: 0xff9233,
      emissive: 0xff5a12,
      emissiveIntensity: 1.6,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    }),
    tube: new THREE.MeshStandardMaterial({
      color: 0xc97b42,
      metalness: 0.72,
      roughness: 0.3,
    }),
    tubeFlow: new THREE.MeshBasicMaterial({
      color: 0xffa654,
      transparent: true,
      opacity: 0,
    }),
    weld: new THREE.MeshStandardMaterial({
      color: 0xff9b42,
      emissive: 0xff6a1a,
      emissiveIntensity: 0,
      metalness: 0.8,
      roughness: 0.25,
    }),
    doorOrange: new THREE.MeshStandardMaterial({
      color: 0xd95f26,
      metalness: 0.35,
      roughness: 0.38,
    }),
    handwheel: new THREE.MeshStandardMaterial({
      color: 0xeef3f6,
      metalness: 0.3,
      roughness: 0.35,
    }),
    valveBlue: new THREE.MeshStandardMaterial({
      color: 0x1e53c7,
      metalness: 0.42,
      roughness: 0.34,
    }),
    chromePipe: new THREE.MeshStandardMaterial({
      color: 0xd5dfe6,
      metalness: 0.92,
      roughness: 0.18,
    }),
    burnerRed: new THREE.MeshStandardMaterial({
      color: 0xcf2626,
      metalness: 0.35,
      roughness: 0.4,
    }),
    panelWhite: new THREE.MeshStandardMaterial({
      color: 0xe5e9ec,
      metalness: 0.18,
      roughness: 0.45,
    }),
    concrete: new THREE.MeshStandardMaterial({
      color: 0x5c6469,
      metalness: 0.05,
      roughness: 0.92,
    }),
    gaugeFace: new THREE.MeshStandardMaterial({
      map: textures[2],
      roughness: 0.3,
      metalness: 0.1,
    }),
  };

  const R = 1.05;
  const L = 4.6;
  const halfL = L / 2;

  // --- 1. BASE SKID & SADDLES ---
  const skidGroup = new THREE.Group();
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 3.2), mats.concrete);
  basePlate.position.set(0.2, -1.55, 0.25);
  basePlate.receiveShadow = true;
  skidGroup.add(basePlate);

  [-0.95, 0.95].forEach((z) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.16), mats.steelDark);
    beam.position.set(0, -1.4, z);
    beam.castShadow = true;
    beam.receiveShadow = true;
    skidGroup.add(beam);
  });

  [-1.35, 1.35].forEach((x) => {
    const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.68, 1.95), mats.steelDark);
    saddle.position.set(x, -1.06, 0);
    saddle.castShadow = true;
    saddle.receiveShadow = true;
    skidGroup.add(saddle);
  });
  root.add(skidGroup);

  // --- 2. CYLINDRICAL STEEL SHELL (back solid half + front cutaway half) ---
  const shellGroup = new THREE.Group();
  const shellBackGeo = new THREE.CylinderGeometry(R, R, L, segs, 1, true, Math.PI, Math.PI);
  shellBackGeo.rotateZ(Math.PI / 2);
  const shellBack = new THREE.Mesh(shellBackGeo, mats.steel);
  shellBack.castShadow = true;
  shellBack.receiveShadow = true;
  shellGroup.add(shellBack);

  const shellFrontGeo = new THREE.CylinderGeometry(R, R, L, segs, 1, true, 0, Math.PI);
  shellFrontGeo.rotateZ(Math.PI / 2);
  const shellFront = new THREE.Mesh(shellFrontGeo, mats.steelCutaway);
  shellFront.castShadow = true;
  shellFront.receiveShadow = true;
  shellGroup.add(shellFront);

  // Tube plates (front & rear flat circular plates)
  const plateGeo = new THREE.CylinderGeometry(R, R, 0.08, segs);
  plateGeo.rotateZ(Math.PI / 2);
  const rearPlate = new THREE.Mesh(plateGeo, mats.steelDark);
  rearPlate.position.x = -halfL;
  rearPlate.castShadow = true;
  shellGroup.add(rearPlate);

  const frontPlate = new THREE.Mesh(plateGeo, mats.steelDark);
  frontPlate.position.x = halfL;
  frontPlate.castShadow = true;
  shellGroup.add(frontPlate);
  root.add(shellGroup);

  // --- 3. ECCENTRIC FURNACE & WETBACK REVERSING CHAMBER ---
  const furnaceGroup = new THREE.Group();
  const furnaceY = -0.34;
  const furnaceR = 0.42;
  const furnaceGeo = new THREE.CylinderGeometry(furnaceR, furnaceR, L * 0.86, segs);
  furnaceGeo.rotateZ(Math.PI / 2);
  const furnaceMesh = new THREE.Mesh(furnaceGeo, mats.furnace);
  furnaceMesh.position.set(0.28, furnaceY, 0.0);
  furnaceMesh.castShadow = true;
  furnaceGroup.add(furnaceMesh);

  // Corrugated stiffening rings on furnace
  for (let i = -3; i <= 3; i++) {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(furnaceR + 0.02, 0.024, 8, 28), mats.furnace);
    rib.rotation.y = Math.PI / 2;
    rib.position.set(0.28 + i * 0.5, furnaceY, 0);
    furnaceGroup.add(rib);
  }

  // Wetback reversing chamber
  const wetbackGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.68, 28);
  wetbackGeo.rotateZ(Math.PI / 2);
  const wetback = new THREE.Mesh(wetbackGeo, mats.steelDark);
  wetback.position.set(-1.72, 0.02, 0);
  furnaceGroup.add(wetback);

  // Subtle internal flame core (visible during cutaway Stage 2)
  const flameGeo = new THREE.ConeGeometry(0.32, 2.5, 18);
  flameGeo.rotateZ(Math.PI / 2);
  const flame = new THREE.Mesh(flameGeo, mats.flame);
  flame.position.set(0.95, furnaceY, 0);
  furnaceGroup.add(flame);
  root.add(furnaceGroup);

  // --- 4. STAGGERED SMOKE-TUBE BUNDLE (2nd & 3rd PASS) ---
  const tubesGroup = new THREE.Group();
  const tubeGeo = new THREE.CylinderGeometry(0.055, 0.055, L * 0.94, tubeSegs);
  tubeGeo.rotateZ(Math.PI / 2);
  const flowRingGeo = new THREE.TorusGeometry(0.068, 0.012, 6, 12);
  flowRingGeo.rotateY(Math.PI / 2);
  const flowRings = [];

  const rows = [
    { y: 0.24, count: 6, zSpan: 0.62 },
    { y: 0.44, count: 7, zSpan: 0.72 },
    { y: 0.64, count: 5, zSpan: 0.52 },
  ];
  rows.forEach((row) => {
    for (let i = 0; i < row.count; i++) {
      const z = (i / (row.count - 1) - 0.5) * 2 * row.zSpan;
      const tMesh = new THREE.Mesh(tubeGeo, mats.tube);
      tMesh.position.set(0, row.y, z);
      tubesGroup.add(tMesh);
      if (i % 2 === 0) {
        const ring = new THREE.Mesh(flowRingGeo, mats.tubeFlow);
        ring.position.set(0, row.y, z);
        ring.userData.phase = Math.random();
        tubesGroup.add(ring);
        flowRings.push(ring);
      }
    }
  });
  root.add(tubesGroup);

  // --- 5. WELD SEAMS & SPARK PARTICLES ---
  const weldGroup = new THREE.Group();
  const seamXs = [-1.5, -0.5, 0.5, 1.5];
  seamXs.forEach((x) => {
    const seam = new THREE.Mesh(new THREE.TorusGeometry(R + 0.014, 0.02, 8, segs), mats.weld);
    seam.rotation.y = Math.PI / 2;
    seam.position.x = x;
    weldGroup.add(seam);
  });

  // Focused spark particles (disabled on mobile for crisp performance)
  const sparkCount = isMobile ? 0 : 90;
  let sparks = null;
  if (sparkCount > 0) {
    const sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      sparkPos[i * 3] = seamXs[i % seamXs.length];
      sparkPos[i * 3 + 1] = 0;
      sparkPos[i * 3 + 2] = 0;
    }
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sparkPos, 3));
    const sparkMat = new THREE.PointsMaterial({
      color: 0xffc066,
      size: 0.065,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    sparks = new THREE.Points(sparkGeo, sparkMat);
    weldGroup.add(sparks);
  }
  root.add(weldGroup);

  // --- 6. INSULATION BLANKET LAYER ---
  const insulationGroup = new THREE.Group();
  const insGeo = new THREE.CylinderGeometry(R + 0.055, R + 0.055, L * 0.99, segs, 1, true);
  insGeo.rotateZ(Math.PI / 2);
  const insMesh = new THREE.Mesh(insGeo, mats.insulation);
  insulationGroup.add(insMesh);
  root.add(insulationGroup);

  // --- 7. EXTERNAL BRUSHED METALLIC CLADDING ---
  const claddingGroup = new THREE.Group();
  const cladGeo = new THREE.CylinderGeometry(R + 0.105, R + 0.105, L * 1.005, segs, 1, true);
  cladGeo.rotateZ(Math.PI / 2);
  const cladMesh = new THREE.Mesh(cladGeo, mats.cladding);
  cladMesh.castShadow = true;
  cladMesh.receiveShadow = true;
  claddingGroup.add(cladMesh);

  [-2.25, -1.5, -0.75, 0, 0.75, 1.5, 2.25].forEach((x) => {
    const band = new THREE.Mesh(new THREE.TorusGeometry(R + 0.112, 0.014, 8, segs), mats.band);
    band.rotation.y = Math.PI / 2;
    band.position.x = x;
    claddingGroup.add(band);
  });
  root.add(claddingGroup);

  // --- 8. FRONT SIGNATURE ORANGE SMOKE-BOX DOORS & REAR SMOKE BOX ---
  const doorGroup = new THREE.Group();
  const frontX = halfL + 0.12;
  const doorCollar = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.08, R + 0.08, 0.18, segs), mats.steelDark);
  doorCollar.rotation.z = Math.PI / 2;
  doorCollar.position.x = halfL + 0.05;
  doorGroup.add(doorCollar);

  const doorL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.24, 0.82), mats.doorOrange);
  doorL.position.set(frontX + 0.05, 0.14, -0.44);
  doorL.castShadow = true;
  doorGroup.add(doorL);

  const doorR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.24, 0.82), mats.doorOrange);
  doorR.position.set(frontX + 0.05, 0.14, 0.44);
  doorR.castShadow = true;
  doorGroup.add(doorR);

  // White clamping handwheels (matching real Waluj MIDC boilers)
  [
    [0.64, -0.78], [0.64, -0.25], [0.64, 0.25], [0.64, 0.78],
    [-0.36, -0.78], [-0.36, 0.78],
    [0.14, -0.82], [0.14, 0.82],
  ].forEach(([wy, wz]) => {
    const wh = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.015, 8, 14), mats.handwheel);
    wh.rotation.y = Math.PI / 2;
    wh.position.set(frontX + 0.13, wy, wz);
    doorGroup.add(wh);
  });

  // Rear smoke box & flue outlet stack
  const rearBox = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.75, 1.55), mats.steelDark);
  rearBox.position.set(-halfL - 0.35, 0.22, 0);
  rearBox.castShadow = true;
  doorGroup.add(rearBox);

  const flueCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.72, 22), mats.steelDark);
  flueCollar.position.set(-halfL - 0.35, 1.38, 0);
  doorGroup.add(flueCollar);
  root.add(doorGroup);

  // --- 9. FRONT BURNER & RED COMBUSTION-AIR BLOWER ---
  const burnerGroup = new THREE.Group();
  const burnerHousing = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.56, 0.52), mats.burnerRed);
  burnerHousing.position.set(frontX + 0.42, -0.34, 0);
  burnerHousing.castShadow = true;
  burnerGroup.add(burnerHousing);

  const burnerBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.44, 20), mats.steelDark);
  burnerBarrel.rotation.z = Math.PI / 2;
  burnerBarrel.position.set(frontX + 0.18, -0.34, 0);
  burnerGroup.add(burnerBarrel);

  const blower = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.32, 22), mats.burnerRed);
  blower.rotation.x = Math.PI / 2;
  blower.position.set(frontX + 0.72, -0.58, 0.62);
  blower.castShadow = true;
  burnerGroup.add(blower);

  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.36, 16), mats.chromePipe);
  motor.rotation.x = Math.PI / 2;
  motor.position.set(frontX + 0.72, -0.58, 0.94);
  burnerGroup.add(motor);
  root.add(burnerGroup);

  // --- 10. PIPING, VALVES, FEED PUMPS, MOBREY CONTROLLER & CONTROL PANEL ---
  const pipingGroup = new THREE.Group();

  // Main steam outlet nozzle + blue isolation valve
  const mainNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.48, 18), mats.chromePipe);
  mainNozzle.position.set(0.38, R + 0.28, 0);
  pipingGroup.add(mainNozzle);
  const mainValve = createFlangedValve(mats.valveBlue, mats.valveBlue);
  mainValve.position.set(0.38, R + 0.62, 0);
  mainValve.rotation.z = Math.PI / 2;
  pipingGroup.add(mainValve);

  // Safety valves on top
  [-0.58, -0.92].forEach((vx) => {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.42, 14), mats.chromePipe);
    stem.position.set(vx, R + 0.26, 0.06);
    pipingGroup.add(stem);
    const sv = createFlangedValve(mats.valveBlue, mats.valveBlue);
    sv.scale.setScalar(0.68);
    sv.position.set(vx, R + 0.56, 0.06);
    pipingGroup.add(sv);
  });

  // Pressure gauge on top front
  const gaugeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 8), mats.chromePipe);
  gaugeStem.position.set(1.42, R + 0.24, 0.28);
  pipingGroup.add(gaugeStem);
  const gaugeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.06, 20), mats.steelDark);
  gaugeBody.rotation.x = Math.PI / 2;
  gaugeBody.position.set(1.42, R + 0.48, 0.28);
  pipingGroup.add(gaugeBody);
  const gaugeFace = new THREE.Mesh(new THREE.CircleGeometry(0.13, 20), mats.gaugeFace);
  gaugeFace.position.set(1.42, R + 0.48, 0.312);
  pipingGroup.add(gaugeFace);

  // External Mobrey-type dual water-level float chamber
  const mobrey = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.72, 16), mats.steelDark);
  mobrey.position.set(1.15, 0.38, R + 0.26);
  pipingGroup.add(mobrey);
  const mobreyCap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.16), mats.valveBlue);
  mobreyCap.position.set(1.15, 0.78, R + 0.26);
  pipingGroup.add(mobreyCap);

  // Dual vertical multistage feed pumps (like reference image #1)
  [-0.08, 0.48].forEach((px) => {
    const pumpCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.85, 16), mats.chromePipe);
    pumpCyl.position.set(px, -0.92, 1.38);
    pumpCyl.castShadow = true;
    pipingGroup.add(pumpCyl);
    const pumpMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.48, 16), mats.steelDark);
    pumpMotor.position.set(px, -0.26, 1.38);
    pipingGroup.add(pumpMotor);
    const pv = createFlangedValve(mats.valveBlue, mats.valveBlue);
    pv.scale.setScalar(0.75);
    pv.position.set(px, -1.06, 1.56);
    pipingGroup.add(pv);
  });

  // Stainless steel feed-water piping manifold
  pipingGroup.add(
    createPipeRun(
      [
        new THREE.Vector3(-0.08, -0.5, 1.38),
        new THREE.Vector3(-0.08, -0.1, 1.38),
        new THREE.Vector3(-0.95, 0.08, 1.32),
        new THREE.Vector3(-1.35, 0.65, 1.15),
        new THREE.Vector3(-1.35, 0.92, 0.65),
      ],
      0.048,
      mats.chromePipe,
    ),
  );
  pipingGroup.add(
    createPipeRun(
      [
        new THREE.Vector3(0.48, -0.5, 1.38),
        new THREE.Vector3(0.48, -0.1, 1.38),
        new THREE.Vector3(-0.08, -0.1, 1.38),
      ],
      0.048,
      mats.chromePipe,
    ),
  );

  // White floor-mounted electrical control panel
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.06, 0.42), mats.panelWhite);
  panel.position.set(1.58, -0.94, 1.48);
  panel.castShadow = true;
  pipingGroup.add(panel);
  const panelBase = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.1, 0.44), mats.valveBlue);
  panelBase.position.set(1.58, -1.44, 1.48);
  pipingGroup.add(panelBase);
  const panelScreen = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.18, 0.02), mats.steelDark);
  panelScreen.position.set(1.58, -0.68, 1.7);
  pipingGroup.add(panelScreen);
  root.add(pipingGroup);

  // --- 11. TOP SERVICE PLATFORM & RAILING (from reference image #3) ---
  const platformGroup = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, 0.9), mats.steelDark);
  deck.position.set(0, R + 0.42, -0.82);
  platformGroup.add(deck);
  const railMat = mats.steelDark;
  [-1.24, -0.4].forEach((rz) => {
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.04, 0.04), railMat);
    railTop.position.set(0, R + 1.02, rz);
    platformGroup.add(railTop);
    const railMid = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.03, 0.03), railMat);
    railMid.position.set(0, R + 0.72, rz);
    platformGroup.add(railMid);
  });
  for (let i = -2; i <= 2; i++) {
    [-1.24, -0.4].forEach((rz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.62, 0.04), railMat);
      post.position.set(i * 1.05, R + 0.72, rz);
      platformGroup.add(post);
    });
  }
  root.add(platformGroup);

  /**
   * Synchronize all boiler parts, cutaway, exploded offset & camera targets
   * to normalized scroll progress `p` in [0, 1].
   */
  const updateFromProgress = (p, t, { cutaway = false, exploded = false } = {}) => {
    const ex = exploded ? 1 : 0;

    // Stage gates (0..1 across 7 stages)
    const sShell = smoothstep(0.0, 0.09, p);
    const sFurnace = smoothstep(0.11, 0.24, p);
    const sTubes = smoothstep(0.25, 0.38, p);
    const sWeld = smoothstep(0.4, 0.52, p);
    const sInsul = smoothstep(0.54, 0.64, p);
    const sClad = smoothstep(0.61, 0.71, p);
    const sPiping = smoothstep(0.7, 0.82, p);
    const sFinal = smoothstep(0.82, 0.94, p);

    // Cutaway active automatically during stages 2 & 3 (or user toggle)
    const autoCut = smoothstep(0.12, 0.2, p) * (1 - smoothstep(0.52, 0.62, p));
    const cutFactor = cutaway ? 1 : autoCut;

    // Shell reveal
    shellGroup.visible = sShell > 0.01;
    shellGroup.scale.setScalar(lerp(0.82, 1, sShell));
    mats.steelCutaway.opacity = lerp(1, 0.14, cutFactor);
    mats.steelCutaway.depthWrite = mats.steelCutaway.opacity > 0.55;

    // Furnace slides in axially from front
    furnaceGroup.visible = sFurnace > 0.01;
    furnaceGroup.position.x = lerp(2.8, 0, sFurnace) + ex * -0.9;
    furnaceGroup.position.y = ex * -0.18;
    flame.visible = sFurnace > 0.45 && (cutFactor > 0.25 || sFinal > 0.5);
    mats.flame.emissiveIntensity = 1.2 + Math.sin(t * 9) * 0.35;

    // Smoke-tube bundle enters horizontally
    tubesGroup.visible = sTubes > 0.01;
    tubesGroup.position.x = lerp(3.4, 0, sTubes) + ex * 0.55;
    tubesGroup.position.y = ex * 0.42;
    const flowVis = smoothstep(0.28, 0.36, p) * (1 - smoothstep(0.56, 0.64, p));
    mats.tubeFlow.opacity = Math.max(flowVis * 0.82, cutaway ? 0.45 : 0);
    flowRings.forEach((ring) => {
      const ph = (t * 0.55 + ring.userData.phase) % 1;
      ring.position.x = lerp(-halfL * 0.9, halfL * 0.9, ph);
    });

    // Skid & saddle base rise up during welding/structural assembly (softly grounded in stage 1+)
    const sSkid = Math.max(sShell * 0.35, sWeld);
    skidGroup.visible = sSkid > 0.02;
    skidGroup.position.y = lerp(-0.95, 0, sSkid) - ex * 0.72;

    // Weld glow + sparks peak in Stage 04
    const weldPeak = Math.sin(clamp01((p - 0.41) / 0.14) * Math.PI);
    weldGroup.visible = sWeld > 0.05 && sClad < 0.9;
    mats.weld.emissiveIntensity = weldPeak * 2.2;
    if (sparks) {
      sparks.material.opacity = weldPeak * 0.95;
      if (weldPeak > 0.05) {
        const arr = sparks.geometry.attributes.position.array;
        for (let i = 0; i < sparkCount; i++) {
          const sx = seamXs[i % seamXs.length];
          const phase = (t * 2.4 + i * 0.37) % 1;
          const angle = i * 2.39 + Math.floor(t * 2.4 + i * 0.37) * 0.8;
          const dist = phase * 0.38;
          arr[i * 3] = sx + Math.sin(angle * 3) * dist * 0.5;
          arr[i * 3 + 1] = Math.cos(angle) * (R + 0.05 + dist * 0.6) - phase * phase * 0.25;
          arr[i * 3 + 2] = Math.sin(angle) * (R + 0.05 + dist * 0.6);
        }
        sparks.geometry.attributes.position.needsUpdate = true;
      }
    }

    // Insulation blanket wraps over shell (fades slightly if cutaway toggled)
    insulationGroup.visible = sInsul > 0.01 && sClad < 0.98;
    mats.insulation.opacity = sInsul * lerp(1, 0.2, cutaway ? 1 : 0);
    insulationGroup.scale.set(lerp(0.25, 1, sInsul), 1, 1);

    // Metallic cladding rolls over insulation
    claddingGroup.visible = sClad > 0.01;
    mats.cladding.opacity = sClad * lerp(1, 0.16, cutaway ? 1 : 0);
    mats.cladding.depthWrite = mats.cladding.opacity > 0.55;
    claddingGroup.position.y = ex * 0.28;

    // Front orange doors & rear smoke box slide into place
    const sDoor = Math.max(smoothstep(0.66, 0.78, p), sFinal);
    doorGroup.visible = sDoor > 0.01;
    doorGroup.position.x = lerp(1.5, 0, sDoor) + ex * 0.85;

    // Burner/blower + piping + control panel + top platform
    burnerGroup.visible = sPiping > 0.01;
    burnerGroup.position.x = lerp(1.8, 0, sPiping) + ex * 1.45;

    pipingGroup.visible = sPiping > 0.01;
    pipingGroup.position.y = lerp(0.9, 0, sPiping) + ex * 0.35;

    platformGroup.visible = sPiping > 0.01;
    platformGroup.position.y = lerp(1.3, 0, sPiping) + ex * 0.88;

    // Subtle rotation choreography per stage
    root.rotation.y = lerp(-0.55, 0.42, p) + (sFinal * 0.12 * Math.sin(t * 0.55));
    root.rotation.x = lerp(0.08, 0.03, p);
  };

  const dispose = () => {
    root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
    });
    Object.values(mats).forEach((m) => m.dispose());
    textures.forEach((tex) => tex.dispose());
  };

  return { root, updateFromProgress, dispose };
}
