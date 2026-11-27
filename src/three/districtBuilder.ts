import * as THREE from 'three';
import type { DistrictId } from '../sim/types';

export interface DistrictPalette {
  skyHex: string;
  fogHex: string;
  groundHex: string;
  keyLightHex: string;
  hemiSkyHex: string;
  hemiGroundHex: string;
  treeFoliageHex: string;
  accentHex: string;
}

export const DISTRICT_PALETTES: Record<DistrictId, DistrictPalette> = {
  high_school_quad: {
    skyHex: '#7dd3fc',
    fogHex: '#bae6fd',
    groundHex: '#4d7c4f',
    keyLightHex: '#fff4d6',
    hemiSkyHex: '#93c5fd',
    hemiGroundHex: '#3f6212',
    treeFoliageHex: '#2e7d32',
    accentHex: '#b45309',
  },
  university_campus: {
    skyHex: '#60a5fa',
    fogHex: '#dbeafe',
    groundHex: '#3f7d58',
    keyLightHex: '#fef3c7',
    hemiSkyHex: '#bfdbfe',
    hemiGroundHex: '#365314',
    treeFoliageHex: '#15803d',
    accentHex: '#ca8a04',
  },
  medical_plaza: {
    skyHex: '#67e8f9',
    fogHex: '#cffafe',
    groundHex: '#4b7b6e',
    keyLightHex: '#ffffff',
    hemiSkyHex: '#bae6fd',
    hemiGroundHex: '#334155',
    treeFoliageHex: '#0f766e',
    accentHex: '#0d9488',
  },
  tech_campus: {
    skyHex: '#38bdf8',
    fogHex: '#e0f2fe',
    groundHex: '#476b59',
    keyLightHex: '#fef9c3',
    hemiSkyHex: '#7dd3fc',
    hemiGroundHex: '#1e293b',
    treeFoliageHex: '#16a34a',
    accentHex: '#0284c7',
  },
  finance_law: {
    skyHex: '#94a3b8',
    fogHex: '#cbd5e1',
    groundHex: '#475569',
    keyLightHex: '#fde68a',
    hemiSkyHex: '#e2e8f0',
    hemiGroundHex: '#1e293b',
    treeFoliageHex: '#3f6212',
    accentHex: '#1d4ed8',
  },
  creative_studios: {
    skyHex: '#fb923c',
    fogHex: '#fed7aa',
    groundHex: '#5b6c4a',
    keyLightHex: '#ffedd5',
    hemiSkyHex: '#fde68a',
    hemiGroundHex: '#451a03',
    treeFoliageHex: '#65a30d',
    accentHex: '#9333ea',
  },
  trades_yard: {
    skyHex: '#93c5fd',
    fogHex: '#fde68a',
    groundHex: '#6b6553',
    keyLightHex: '#fef08a',
    hemiSkyHex: '#bfdbfe',
    hemiGroundHex: '#44403c',
    treeFoliageHex: '#4d7c0f',
    accentHex: '#ea580c',
  },
  science_observatory: {
    skyHex: '#4f46e5',
    fogHex: '#c7d2fe',
    groundHex: '#3d6357',
    keyLightHex: '#e0e7ff',
    hemiSkyHex: '#a5b4fc',
    hemiGroundHex: '#1e1b4b',
    treeFoliageHex: '#047857',
    accentHex: '#6366f1',
  },
  startup_civic: {
    skyHex: '#fbbf24',
    fogHex: '#fef3c7',
    groundHex: '#4a774f',
    keyLightHex: '#fffbeb',
    hemiSkyHex: '#fde68a',
    hemiGroundHex: '#3f6212',
    treeFoliageHex: '#15803d',
    accentHex: '#d97706',
  },
};

function addWindowGrid(
  parent: THREE.Group,
  width: number,
  height: number,
  depth: number,
  cols: number,
  rows: number,
  glassMat: THREE.Material,
  faceSign: number
) {
  const winW = (width * 0.72) / cols;
  const winH = (height * 0.62) / rows;
  const geo = new THREE.BoxGeometry(winW * 0.72, winH * 0.68, 0.12);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = -width * 0.36 + winW * (c + 0.5);
      const y = height * 0.2 + winH * (r + 0.5);
      const m = new THREE.Mesh(geo, glassMat);
      m.position.set(x, y, faceSign * (depth / 2 + 0.04));
      parent.add(m);
    }
  }
}

/**
 * Builds composite 5-12 part stylized low-poly architectural buildings for each of the 9 districts.
 * Every building is pivoted at bottom-center (y = 0) so nothing ever floats.
 */
function createDistrictBuilding(
  district: DistrictId,
  variant: number,
  mats: {
    wallA: THREE.MeshStandardMaterial;
    wallB: THREE.MeshStandardMaterial;
    roof: THREE.MeshStandardMaterial;
    glass: THREE.MeshStandardMaterial;
    metal: THREE.MeshStandardMaterial;
    accent: THREE.MeshStandardMaterial;
  }
): THREE.Group {
  const g = new THREE.Group();

  // Solid architectural plinth so every structure sits firmly grounded
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.5, 9.2), mats.metal);
  plinth.position.y = 0.25;
  plinth.receiveShadow = true;
  g.add(plinth);

  if (district === 'high_school_quad') {
    const body = new THREE.Mesh(new THREE.BoxGeometry(9.6, 5.2, 8), mats.wallA);
    body.position.y = 3.1;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(7.2, 2.4, 4), mats.roof);
    roof.position.y = 6.9;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    g.add(roof);

    // Tall clocktower landmark on variant 0
    if (variant === 0) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 10.5, 2.6), mats.wallB);
      tower.position.set(0, 5.75, 0);
      tower.castShadow = true;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(2.0, 2.8, 4), mats.accent);
      spire.position.set(0, 12.4, 0);
      spire.rotation.y = Math.PI / 4;
      const clockFace = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.14, 16), mats.glass);
      clockFace.rotation.x = Math.PI / 2;
      clockFace.position.set(0, 9.2, 1.32);
      g.add(tower, spire, clockFace);
    }

    // Front portico columns
    for (const cx of [-2.4, -0.8, 0.8, 2.4]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 3.2, 10), mats.wallB);
      col.position.set(cx, 2.1, 4.3);
      g.add(col);
    }
    const awning = new THREE.Mesh(new THREE.BoxGeometry(6, 0.35, 1.8), mats.roof);
    awning.position.set(0, 3.8, 4.2);
    g.add(awning);
    addWindowGrid(g, 8.4, 4.8, 8, 4, 2, mats.glass, 1);
  } else if (district === 'university_campus') {
    const h = variant === 0 ? 7.0 : 5.6;
    const body = new THREE.Mesh(new THREE.BoxGeometry(9.8, h, 8.2), mats.wallA);
    body.position.y = 0.5 + h / 2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(10.3, 0.45, 8.7), mats.wallB);
    cornice.position.y = 0.5 + h + 0.2;
    g.add(cornice);

    if (variant === 0) {
      // Grand Library Dome landmark
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(3.1, 3.3, 2.0, 16), mats.wallB);
      drum.position.y = h + 1.5;
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(3.1, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        mats.accent
      );
      dome.position.y = h + 2.5;
      dome.castShadow = true;
      g.add(drum, dome);
    }
    for (const cx of [-3.4, -1.7, 0, 1.7, 3.4]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, h * 0.82, 10), mats.wallB);
      pillar.position.set(cx, 0.5 + h * 0.41, 4.4);
      g.add(pillar);
    }
    addWindowGrid(g, 8.6, h, 8.2, 4, 2, mats.glass, 1);
  } else if (district === 'medical_plaza') {
    const h = variant === 0 ? 11.0 : 7.8;
    const tower = new THREE.Mesh(new THREE.BoxGeometry(9.2, h, 7.8), mats.wallA);
    tower.position.y = 0.5 + h / 2;
    tower.castShadow = true;
    tower.receiveShadow = true;
    g.add(tower);

    // Teal horizontal floor bands
    for (let y = 2.8; y < h; y += 2.6) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(9.5, 0.3, 8.1), mats.accent);
      band.position.y = y;
      g.add(band);
    }

    // Crisp clinical cross emblem + helipad canopy on flagship tower
    if (variant === 0) {
      const crossMat = new THREE.MeshStandardMaterial({ color: '#e11d48', emissive: '#be123c', emissiveIntensity: 0.35, roughness: 0.3 });
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, 0.25), crossMat);
      vBar.position.set(0, h - 1.2, 4.0);
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.65, 0.25), crossMat);
      hBar.position.set(0, h - 1.2, 4.0);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.4, 0.3, 18), mats.metal);
      pad.position.set(0, h + 0.65, 0);
      g.add(vBar, hBar, pad);
    }
    addWindowGrid(g, 8.4, h - 1.5, 7.8, 4, 3, mats.glass, 1);
  } else if (district === 'tech_campus') {
    // Cantilevered modern glass & timber innovation pavilion
    const lower = new THREE.Mesh(new THREE.BoxGeometry(8.8, 4.2, 7.4), mats.wallA);
    lower.position.y = 2.6;
    lower.castShadow = true;
    g.add(lower);

    const upper = new THREE.Mesh(new THREE.BoxGeometry(10.4, 4.0, 8.4), mats.glass);
    upper.position.set(variant % 2 === 0 ? 0.6 : -0.6, 6.7, 0);
    upper.castShadow = true;
    g.add(upper);

    // Rooftop solar panel array
    for (let sx = -3.2; sx <= 3.2; sx += 2.1) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 3.2), mats.accent);
      panel.position.set(sx, 9.2, 0);
      panel.rotation.x = 0.28;
      g.add(panel);
    }
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 9.2, 8.8), mats.wallB);
    fin.position.set(-4.5, 5.1, 0);
    g.add(fin);
  } else if (district === 'finance_law') {
    if (variant === 0) {
      // Stepped financial skyscraper
      const base = new THREE.Mesh(new THREE.BoxGeometry(9.4, 7.5, 8.2), mats.wallA);
      base.position.y = 4.25;
      base.castShadow = true;
      const mid = new THREE.Mesh(new THREE.BoxGeometry(7.2, 6.5, 6.6), mats.glass);
      mid.position.y = 11.25;
      mid.castShadow = true;
      const crown = new THREE.Mesh(new THREE.BoxGeometry(5.0, 2.2, 4.8), mats.metal);
      crown.position.y = 15.6;
      const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 3.6, 8), mats.accent);
      antenna.position.y = 18.4;
      g.add(base, mid, crown, antenna);
      addWindowGrid(g, 8.6, 7.2, 8.2, 4, 3, mats.glass, 1);
    } else {
      // Neoclassical marble courthouse
      const hall = new THREE.Mesh(new THREE.BoxGeometry(9.6, 5.8, 7.8), mats.wallB);
      hall.position.y = 3.4;
      hall.castShadow = true;
      const pediment = new THREE.Mesh(new THREE.ConeGeometry(7.0, 2.2, 4), mats.wallB);
      pediment.position.y = 7.4;
      pediment.rotation.y = Math.PI / 4;
      g.add(hall, pediment);
      for (const cx of [-3.6, -1.8, 0, 1.8, 3.6]) {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 5.4, 10), mats.wallA);
        col.position.set(cx, 3.2, 4.2);
        g.add(col);
      }
    }
  } else if (district === 'creative_studios') {
    // Sawtooth-roof brick loft studio + sculptural arch
    const loft = new THREE.Mesh(new THREE.BoxGeometry(9.4, 5.8, 8.0), mats.wallA);
    loft.position.y = 3.4;
    loft.castShadow = true;
    g.add(loft);

    for (const rx of [-2.8, 0, 2.8]) {
      const tooth = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.1, 3), mats.roof);
      tooth.position.set(rx, 7.3, 0);
      tooth.rotation.y = Math.PI / 6;
      g.add(tooth);
    }

    const marquee = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.1, 1.4), mats.accent);
    marquee.position.set(0, 4.2, 4.5);
    g.add(marquee);
    addWindowGrid(g, 8.4, 5.2, 8.0, 3, 2, mats.glass, 1);
  } else if (district === 'trades_yard') {
    // Industrial steel hangar + tall construction crane silhouette on variant 0
    const hangar = new THREE.Mesh(new THREE.BoxGeometry(9.8, 5.2, 8.4), mats.wallA);
    hangar.position.y = 3.1;
    hangar.castShadow = true;
    const archedRoof = new THREE.Mesh(
      new THREE.CylinderGeometry(4.2, 4.2, 9.8, 12, 1, false, 0, Math.PI),
      mats.metal
    );
    archedRoof.rotation.z = Math.PI / 2;
    archedRoof.rotation.y = Math.PI / 2;
    archedRoof.position.y = 5.7;
    const bayDoor = new THREE.Mesh(new THREE.BoxGeometry(4.4, 3.4, 0.3), mats.roof);
    bayDoor.position.set(0, 2.2, 4.25);
    g.add(hangar, archedRoof, bayDoor);

    if (variant === 0) {
      // Yellow lattice crane landmark
      const craneMat = new THREE.MeshStandardMaterial({ color: '#eab308', roughness: 0.45, metalness: 0.4 });
      const mast = new THREE.Mesh(new THREE.BoxGeometry(0.9, 15, 0.9), craneMat);
      mast.position.set(3.8, 8.0, -2.0);
      mast.castShadow = true;
      const jib = new THREE.Mesh(new THREE.BoxGeometry(10.5, 0.7, 0.7), craneMat);
      jib.position.set(0.5, 14.8, -2.0);
      g.add(mast, jib);
    }
  } else if (district === 'science_observatory') {
    // White geodesic observatory dome + telescope slit
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 5.0, 5.4, 16), mats.wallA);
    base.position.y = 3.2;
    base.castShadow = true;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(4.5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
      mats.wallB
    );
    dome.position.y = 5.9;
    dome.castShadow = true;
    const slit = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.6, 4.8), mats.metal);
    slit.position.set(0, 8.0, 1.4);
    const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 3.4, 12), mats.accent);
    scope.position.set(0, 9.0, 2.4);
    scope.rotation.x = Math.PI / 3;
    g.add(base, dome, slit, scope);
  } else {
    // startup_civic: Modernist pagoda-inspired civic & innovation pavilion
    const hall = new THREE.Mesh(new THREE.BoxGeometry(9.4, 5.2, 8.2), mats.wallA);
    hall.position.y = 3.1;
    hall.castShadow = true;
    const tier1 = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.45, 9.4), mats.accent);
    tier1.position.y = 5.9;
    const upperPavilion = new THREE.Mesh(new THREE.BoxGeometry(6.6, 3.4, 5.8), mats.glass);
    upperPavilion.position.y = 7.8;
    const tier2 = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.2, 4), mats.roof);
    tier2.position.y = 10.6;
    tier2.rotation.y = Math.PI / 4;
    g.add(hall, tier1, upperPavilion, tier2);
    addWindowGrid(g, 8.4, 4.8, 8.2, 4, 2, mats.glass, 1);
  }

  return g;
}

export interface DistrictSceneHandle {
  group: THREE.Group;
  palette: DistrictPalette;
  dispose: () => void;
}

export function buildDistrictEnvironment(district: DistrictId): DistrictSceneHandle {
  const group = new THREE.Group();
  const palette = DISTRICT_PALETTES[district];

  // Shared district PBR materials with varied roughness/metalness (>= 0.25 delta)
  const wallColors: Record<DistrictId, [string, string, string]> = {
    high_school_quad: ['#b45309', '#f5f5f4', '#334155'],
    university_campus: ['#d6c7a9', '#f5f0e1', '#1e3a5f'],
    medical_plaza: ['#f1f5f9', '#e2e8f0', '#0f766e'],
    tech_campus: ['#e2e8f0', '#b45309', '#0f172a'],
    finance_law: ['#cbd5e1', '#f8fafc', '#1e293b'],
    creative_studios: ['#9a3412', '#fef3c7', '#312e81'],
    trades_yard: ['#64748b', '#cbd5e1', '#b45309'],
    science_observatory: ['#e2e8f0', '#ffffff', '#312e81'],
    startup_civic: ['#f5f0e6', '#d6d3d1', '#92400e'],
  };

  const [cA, cB, cRoof] = wallColors[district];
  const mats = {
    wallA: new THREE.MeshStandardMaterial({ color: cA, roughness: 0.82, metalness: 0.05 }),
    wallB: new THREE.MeshStandardMaterial({ color: cB, roughness: 0.72, metalness: 0.08 }),
    roof: new THREE.MeshStandardMaterial({ color: cRoof, roughness: 0.68, metalness: 0.15 }),
    glass: new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.14, metalness: 0.78 }),
    metal: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.35, metalness: 0.75 }),
    accent: new THREE.MeshStandardMaterial({ color: palette.accentHex, roughness: 0.42, metalness: 0.35 }),
  };

  // Line both sides of the central avenue (road spans x = -8.5 to +8.5)
  const zSlots = [10, -4, -18, -32, -46];
  zSlots.forEach((zPos, i) => {
    const leftBuilding = createDistrictBuilding(district, i % 2, mats);
    leftBuilding.position.set(-16.5, 0, zPos);
    leftBuilding.rotation.y = Math.PI / 2;
    group.add(leftBuilding);

    const rightBuilding = createDistrictBuilding(district, (i + 1) % 2, mats);
    rightBuilding.position.set(16.5, 0, zPos);
    rightBuilding.rotation.y = -Math.PI / 2;
    group.add(rightBuilding);
  });

  // Tall silhouette vista landmark ahead beyond the gates so initial camera always frames a landmark
  const vistaLandmark = createDistrictBuilding(district, 0, mats);
  vistaLandmark.position.set(0, 0, -56);
  vistaLandmark.scale.setScalar(1.35);
  group.add(vistaLandmark);

  // Instanced low-poly trees (trunk + layered foliage cones) lining walkways & horizon groves
  const treePositions: Array<[number, number, number]> = [];
  for (let z = 18; z >= -58; z -= 8.5) {
    treePositions.push([-10.2, z, 0.92 + ((Math.abs(z) * 7) % 10) * 0.025]);
    treePositions.push([10.2, z + 2.0, 0.88 + ((Math.abs(z) * 11) % 10) * 0.028]);
  }
  // Outer natural perimeter groves so outdoor world never feels boxed in a void
  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2;
    const radius = 34 + (i % 3) * 8;
    const tx = Math.cos(angle) * radius;
    const tz = -16 + Math.sin(angle) * radius;
    if (Math.abs(tx) > 12 || tz < -48) {
      treePositions.push([tx, tz, 1.1 + (i % 4) * 0.14]);
    }
  }

  const trunkGeo = new THREE.CylinderGeometry(0.18, 0.28, 1.8, 7);
  trunkGeo.translate(0, 0.9, 0);
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#5c4033', roughness: 0.9 });
  const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
  trunkInst.castShadow = true;

  const crownGeo = new THREE.ConeGeometry(1.35, 3.2, 7);
  crownGeo.translate(0, 3.1, 0);
  const crownMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.82 });
  const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, treePositions.length);
  crownInst.castShadow = true;
  crownInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const baseFoliage = new THREE.Color(palette.treeFoliageHex);
  const tintColor = new THREE.Color();

  treePositions.forEach(([x, z, sc], idx) => {
    dummy.position.set(x, 0, z);
    dummy.rotation.set(0, (idx * 1.3) % (Math.PI * 2), 0);
    dummy.scale.setScalar(sc);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(idx, dummy.matrix);
    crownInst.setMatrixAt(idx, dummy.matrix);

    tintColor.copy(baseFoliage).offsetHSL(((idx % 5) - 2) * 0.015, 0, ((idx % 3) - 1) * 0.05);
    crownInst.setColorAt(idx, tintColor);
  });

  trunkInst.instanceMatrix.needsUpdate = true;
  crownInst.instanceMatrix.needsUpdate = true;
  if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
  trunkInst.computeBoundingSphere();
  crownInst.computeBoundingSphere();
  group.add(trunkInst, crownInst);

  // Avenue street lamps (instanced poles + emissive lanterns)
  const lampCount = 12;
  const poleGeo = new THREE.CylinderGeometry(0.08, 0.12, 4.4, 8);
  poleGeo.translate(0, 2.2, 0);
  const poleInst = new THREE.InstancedMesh(poleGeo, mats.metal, lampCount);
  const bulbGeo = new THREE.SphereGeometry(0.24, 10, 8);
  bulbGeo.translate(0, 4.45, 0);
  const bulbMat = new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#fbbf24',
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  const bulbInst = new THREE.InstancedMesh(bulbGeo, bulbMat, lampCount);

  for (let i = 0; i < lampCount; i++) {
    const side = i % 2 === 0 ? -8.9 : 8.9;
    const lz = 12 - Math.floor(i / 2) * 11;
    dummy.position.set(side, 0, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    poleInst.setMatrixAt(i, dummy.matrix);
    bulbInst.setMatrixAt(i, dummy.matrix);
  }
  poleInst.instanceMatrix.needsUpdate = true;
  bulbInst.instanceMatrix.needsUpdate = true;
  poleInst.computeBoundingSphere();
  bulbInst.computeBoundingSphere();
  group.add(poleInst, bulbInst);

  // Natural rolling horizon hills outside the district perimeter
  const hillMat = new THREE.MeshStandardMaterial({ color: palette.groundHex, roughness: 0.92 });
  const hillSpecs: Array<[number, number, number, number]> = [
    [-46, -42, 24, 9],
    [48, -38, 26, 11],
    [-22, -74, 30, 13],
    [28, -72, 28, 12],
    [-56, 8, 22, 8],
    [56, 12, 24, 9],
  ];
  hillSpecs.forEach(([hx, hz, rad, height]) => {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(rad, height, 7), hillMat);
    hill.position.set(hx, height * 0.42, hz);
    group.add(hill);
  });

  function dispose() {
    group.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry?.dispose();
      }
    });
    Object.values(mats).forEach((m) => m.dispose());
    trunkMat.dispose();
    crownMat.dispose();
    bulbMat.dispose();
    hillMat.dispose();
  }

  return { group, palette, dispose };
}
