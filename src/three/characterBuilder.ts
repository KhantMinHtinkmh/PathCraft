import * as THREE from 'three';
import type { AvatarAppearance, OutfitId } from '../sim/types';
import { createContactShadowTexture } from './proceduralTextures';

export interface CharacterRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  headGroup: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  hairContainer: THREE.Group;
  headgearContainer: THREE.Group;
  neckwearContainer: THREE.Group;
  torsoExtraContainer: THREE.Group;
  propContainer: THREE.Group;
  materials: {
    skin: THREE.MeshStandardMaterial;
    hair: THREE.MeshStandardMaterial;
    torso: THREE.MeshStandardMaterial;
    sleeves: THREE.MeshStandardMaterial;
    pants: THREE.MeshStandardMaterial;
    shoes: THREE.MeshStandardMaterial;
    trim: THREE.MeshStandardMaterial;
  };
  applyAppearance: (appearance: AvatarAppearance, outfit: OutfitId) => void;
  updateAnimation: (walkPhase: number, speedNorm: number, elapsed: number) => void;
  dispose: () => void;
}

interface OutfitColors {
  torso: string;
  sleeves: string;
  pants: string;
  shoes: string;
  trim: string;
  roughness: number;
}

function getOutfitPalette(outfit: OutfitId, accentColor: string): OutfitColors {
  switch (outfit) {
    case 'grad_cap':
      return { torso: '#1e293b', sleeves: '#1e293b', pants: '#0f172a', shoes: '#111827', trim: '#eab308', roughness: 0.78 };
    case 'surgical_scrubs':
      return { torso: '#0d9488', sleeves: '#0f766e', pants: '#115e59', shoes: '#f1f5f9', trim: '#5eead4', roughness: 0.82 };
    case 'white_coat':
      return { torso: '#f8fafc', sleeves: '#f1f5f9', pants: '#334155', shoes: '#1e293b', trim: '#0284c7', roughness: 0.72 };
    case 'tech_hoodie':
      return { torso: '#334155', sleeves: '#1e293b', pants: '#1e293b', shoes: '#f8fafc', trim: '#38bdf8', roughness: 0.85 };
    case 'exec_suit':
      return { torso: '#1e293b', sleeves: '#1e293b', pants: '#0f172a', shoes: '#271a13', trim: '#dc2626', roughness: 0.58 };
    case 'hard_hat':
      return { torso: '#f97316', sleeves: '#1d4ed8', pants: '#334155', shoes: '#78350f', trim: '#facc15', roughness: 0.76 };
    case 'lab_coat':
      return { torso: '#f8fafc', sleeves: '#e2e8f0', pants: '#475569', shoes: '#1e293b', trim: '#7c3aed', roughness: 0.72 };
    case 'chef_toque':
      return { torso: '#ffffff', sleeves: '#f8fafc', pants: '#1e293b', shoes: '#111827', trim: '#dc2626', roughness: 0.75 };
    case 'studio_beret':
      return { torso: '#4c1d95', sleeves: '#5b21b6', pants: '#27272a', shoes: '#451a03', trim: '#f59e0b', roughness: 0.8 };
    case 'pilot_uniform':
      return { torso: '#0f172a', sleeves: '#0f172a', pants: '#0f172a', shoes: '#09090b', trim: '#eab308', roughness: 0.52 };
    case 'startup_founder':
      return { torso: '#18181b', sleeves: '#27272a', pants: '#3f3f46', shoes: '#e2e8f0', trim: '#f59e0b', roughness: 0.65 };
    case 'student':
    default:
      return { torso: accentColor, sleeves: accentColor, pants: '#334155', shoes: '#f8fafc', trim: '#fbbf24', roughness: 0.8 };
  }
}

function clearGroup(group: THREE.Group) {
  while (group.children.length > 0) {
    const child = group.children[0];
    group.remove(child);
    child.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => m.dispose());
        } else {
          mesh.material?.dispose();
        }
      }
    });
  }
}

export function createCharacterRig(
  initialAppearance: AvatarAppearance,
  initialOutfit: OutfitId
): CharacterRig {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // Soft contact shadow disc grounded at y = 0.02 so actor never appears floating
  const shadowTex = createContactShadowTexture();
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.68, 24), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.025;
  root.add(shadowDisc);

  // Shared character materials
  const materials = {
    skin: new THREE.MeshStandardMaterial({ color: initialAppearance.skin, roughness: 0.72, metalness: 0.02 }),
    hair: new THREE.MeshStandardMaterial({ color: initialAppearance.hairColor, roughness: 0.82, metalness: 0.04 }),
    torso: new THREE.MeshStandardMaterial({ color: initialAppearance.accentColor, roughness: 0.78, metalness: 0.06 }),
    sleeves: new THREE.MeshStandardMaterial({ color: initialAppearance.accentColor, roughness: 0.78, metalness: 0.06 }),
    pants: new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.85, metalness: 0.04 }),
    shoes: new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.5, metalness: 0.1 }),
    trim: new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.35, metalness: 0.65 }),
  };

  // Legs (articulated at hip y = 0.78)
  function makeLeg(xOffset: number): THREE.Group {
    const leg = new THREE.Group();
    leg.position.set(xOffset, 0.78, 0);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.64, 0.25), materials.pants);
    thigh.position.y = -0.32;
    thigh.castShadow = true;
    thigh.receiveShadow = true;
    leg.add(thigh);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.16, 0.36), materials.shoes);
    shoe.position.set(0, -0.7, 0.05);
    shoe.castShadow = true;
    leg.add(shoe);

    // Shoe sole accent
    const soleMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.9 });
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.04, 0.37), soleMat);
    sole.position.set(0, -0.76, 0.05);
    leg.add(sole);

    return leg;
  }

  const leftLeg = makeLeg(-0.16);
  const rightLeg = makeLeg(0.16);
  bodyPivot.add(leftLeg, rightLeg);

  // Pelvis belt bridge
  const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.3), materials.pants);
  pelvis.position.y = 0.82;
  pelvis.castShadow = true;
  bodyPivot.add(pelvis);

  // Sculpted tapered torso
  const torsoMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.34), materials.torso);
  torsoMesh.position.y = 1.22;
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  bodyPivot.add(torsoMesh);

  // Chest shirt / lapel detail
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.36), materials.trim);
  collar.position.set(0, 1.48, 0.01);
  bodyPivot.add(collar);

  const torsoExtraContainer = new THREE.Group();
  torsoExtraContainer.position.y = 1.22;
  bodyPivot.add(torsoExtraContainer);

  // Neckwear container (stethoscope, tie, neckerchief, lanyard, headphones)
  const neckwearContainer = new THREE.Group();
  neckwearContainer.position.set(0, 1.56, 0);
  bodyPivot.add(neckwearContainer);

  // Arms (articulated at shoulder y = 1.48)
  function makeArm(xOffset: number): THREE.Group {
    const arm = new THREE.Group();
    arm.position.set(xOffset, 1.48, 0);

    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.56, 0.22), materials.sleeves);
    upper.position.y = -0.26;
    upper.castShadow = true;
    arm.add(upper);

    const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.06, 0.23), materials.trim);
    cuff.position.y = -0.52;
    arm.add(cuff);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.17), materials.skin);
    hand.position.y = -0.62;
    hand.castShadow = true;
    arm.add(hand);

    return arm;
  }

  const leftArm = makeArm(-0.42);
  const rightArm = makeArm(0.42);
  bodyPivot.add(leftArm, rightArm);

  // Handheld prop container attached to right hand
  const propContainer = new THREE.Group();
  propContainer.position.set(0, -0.64, 0.1);
  rightArm.add(propContainer);

  // Head assembly
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.62, 0);
  bodyPivot.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 10), materials.skin);
  neck.position.y = 0.03;
  headGroup.add(neck);

  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.44), materials.skin);
  headMesh.position.y = 0.3;
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Stylized eyes & gentle brows (facing -Z forward down the avenue!)
  const eyeMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.2, metalness: 0.2 });
  const leftEye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.03), eyeMat);
  leftEye.position.set(-0.1, 0.31, -0.22);
  const rightEye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.03), eyeMat);
  rightEye.position.set(0.1, 0.31, -0.22);
  headGroup.add(leftEye, rightEye);

  const hairContainer = new THREE.Group();
  hairContainer.position.y = 0.3;
  headGroup.add(hairContainer);

  const headgearContainer = new THREE.Group();
  headgearContainer.position.y = 0.54;
  headGroup.add(headgearContainer);

  function buildHair(style: AvatarAppearance['hairStyle']) {
    clearGroup(hairContainer);
    // Top cap
    const topHair = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.48), materials.hair);
    topHair.position.set(0, 0.21, 0.01);
    topHair.castShadow = true;
    hairContainer.add(topHair);

    // Back hair
    const backHair = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.14), materials.hair);
    backHair.position.set(0, 0.02, 0.2);
    hairContainer.add(backHair);

    // Sideburns / bangs
    const bang = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.08), materials.hair);
    bang.position.set(0, 0.16, -0.21);
    hairContainer.add(bang);

    if (style === 'bob') {
      const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.36), materials.hair);
      leftSide.position.set(-0.24, -0.02, 0.04);
      const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.44, 0.36), materials.hair);
      rightSide.position.set(0.24, -0.02, 0.04);
      const lowBack = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.2, 0.14), materials.hair);
      lowBack.position.set(0, -0.16, 0.2);
      hairContainer.add(leftSide, rightSide, lowBack);
    } else if (style === 'tied') {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), materials.hair);
      bun.position.set(0, 0.14, 0.32);
      bun.castShadow = true;
      hairContainer.add(bun);
    }
  }

  function buildOutfitAccessories(outfit: OutfitId) {
    clearGroup(headgearContainer);
    clearGroup(neckwearContainer);
    clearGroup(torsoExtraContainer);
    clearGroup(propContainer);

    const metalMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.22, metalness: 0.88 });
    const goldMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.25, metalness: 0.82 });
    const darkMat = new THREE.MeshStandardMaterial({ color: '#0f172a', roughness: 0.55, metalness: 0.15 });
    const leatherMat = new THREE.MeshStandardMaterial({ color: '#5c3317', roughness: 0.62, metalness: 0.08 });

    if (outfit === 'student') {
      // Backpack
      const packMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.82 });
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.5, 0.22), packMat);
      pack.position.set(0, 0.02, 0.27);
      pack.castShadow = true;
      torsoExtraContainer.add(pack);
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.06), materials.trim);
      pocket.position.set(0, -0.08, 0.39);
      torsoExtraContainer.add(pocket);

      // Notebook in hand
      const bookMat = new THREE.MeshStandardMaterial({ color: '#f59e0b', roughness: 0.7 });
      const book = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.3, 0.24), bookMat);
      book.position.set(0.04, -0.02, -0.05);
      propContainer.add(book);
    } else if (outfit === 'grad_cap') {
      // Mortarboard graduation cap + golden tassel
      const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.12, 16), darkMat);
      capBase.position.y = 0.04;
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.68), darkMat);
      board.position.y = 0.12;
      board.rotation.y = Math.PI / 4;
      board.castShadow = true;
      const tasselCord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.26, 8), goldMat);
      tasselCord.position.set(0.28, 0.02, -0.14);
      headgearContainer.add(capBase, board, tasselCord);

      // Gold academic stole
      const stoleL = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.37), goldMat);
      stoleL.position.set(-0.18, -0.22, 0);
      const stoleR = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.37), goldMat);
      stoleR.position.set(0.18, -0.22, 0);
      neckwearContainer.add(stoleL, stoleR);

      // Rolled diploma with crimson ribbon
      const paperMat = new THREE.MeshStandardMaterial({ color: '#fefce8', roughness: 0.85 });
      const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.38, 12), paperMat);
      scroll.rotation.x = Math.PI / 2;
      const ribbon = new THREE.Mesh(
        new THREE.CylinderGeometry(0.052, 0.052, 0.06, 12),
        new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.5 })
      );
      ribbon.rotation.x = Math.PI / 2;
      propContainer.add(scroll, ribbon);
    } else if (outfit === 'surgical_scrubs') {
      // Surgical cap
      const capMat = new THREE.MeshStandardMaterial({ color: '#0d9488', roughness: 0.85 });
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.27, 0.16, 14), capMat);
      cap.position.y = 0.03;
      headgearContainer.add(cap);

      // Surgical face mask on lower face
      const maskMat = new THREE.MeshStandardMaterial({ color: '#e0f2fe', roughness: 0.85 });
      const mask = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.06), maskMat);
      mask.position.set(0, -0.34, -0.23);
      headgearContainer.add(mask);

      // Clipboard
      const board = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.26), metalMat);
      board.position.set(0.05, 0, -0.06);
      propContainer.add(board);
    } else if (outfit === 'white_coat') {
      // Sculpted stethoscope tube around neck
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.18, -0.24, -0.2),
        new THREE.Vector3(-0.18, 0.02, -0.05),
        new THREE.Vector3(0, 0.06, 0.16),
        new THREE.Vector3(0.18, 0.02, -0.05),
        new THREE.Vector3(0.18, -0.28, -0.2),
      ]);
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.022, 8, false);
      const stethTube = new THREE.Mesh(tubeGeo, darkMat);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.025, 14), metalMat);
      bell.rotation.x = Math.PI / 2;
      bell.position.set(0.18, -0.3, -0.21);
      neckwearContainer.add(stethTube, bell);

      // Coat lower hem flare
      const coatMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.72 });
      const coatHem = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.34, 0.38), coatMat);
      coatHem.position.set(0, -0.42, 0);
      torsoExtraContainer.add(coatHem);

      // Medical chart tablet
      const tablet = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.26), darkMat);
      const screen = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.26, 0.2),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0284c7', emissiveIntensity: 0.45, roughness: 0.2 })
      );
      tablet.position.set(0.04, 0, -0.08);
      screen.position.copy(tablet.position);
      propContainer.add(tablet, screen);
    } else if (outfit === 'tech_hoodie') {
      // Wireless headphones around neck
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.026, 8, 20, Math.PI * 1.2), darkMat);
      band.rotation.x = Math.PI / 2;
      band.rotation.z = -Math.PI * 0.1;
      const cupL = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), metalMat);
      cupL.position.set(-0.18, -0.02, -0.14);
      cupL.rotation.z = Math.PI / 2;
      const cupR = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), metalMat);
      cupR.position.set(0.18, -0.02, -0.14);
      cupR.rotation.z = Math.PI / 2;
      neckwearContainer.add(band, cupL, cupR);

      // Open glowing laptop in hand
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.03, 0.24), metalMat);
      base.position.set(0, 0.06, -0.18);
      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.02), metalMat);
      lid.position.set(0, 0.17, -0.28);
      lid.rotation.x = -0.2;
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(0.28, 0.18),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0ea5e9', emissiveIntensity: 0.85 })
      );
      glow.position.set(0, 0.17, -0.268);
      glow.rotation.x = -0.2;
      propContainer.add(base, lid, glow);
    } else if (outfit === 'exec_suit') {
      // Silk necktie
      const tieMat = new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.4, metalness: 0.15 });
      const tie = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.04), tieMat);
      tie.position.set(0, -0.24, -0.19);
      neckwearContainer.add(tie);

      // Leather executive briefcase with brass clasps
      const caseBody = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, 0.46), leatherMat);
      caseBody.position.set(0.08, -0.18, 0);
      caseBody.castShadow = true;
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.015, 6, 12, Math.PI), darkMat);
      handle.position.set(0.08, 0.0, 0);
      handle.rotation.y = Math.PI / 2;
      const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.05, 0.08), goldMat);
      clasp.position.set(0.08, -0.05, 0);
      propContainer.add(caseBody, handle, clasp);
    } else if (outfit === 'hard_hat') {
      // Yellow ribbed safety hard hat
      const hatMat = new THREE.MeshStandardMaterial({ color: '#facc15', roughness: 0.3, metalness: 0.12 });
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.29, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
        hatMat
      );
      dome.position.y = -0.04;
      dome.castShadow = true;
      const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.04, 16), hatMat);
      brim.position.set(0, -0.02, -0.04);
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.48), hatMat);
      ridge.position.y = 0.2;
      headgearContainer.add(dome, brim, ridge);

      // Reflective vest stripes on torso
      const stripeMat = new THREE.MeshStandardMaterial({ color: '#e2e8f0', emissive: '#94a3b8', emissiveIntensity: 0.2, roughness: 0.25, metalness: 0.7 });
      const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.07, 0.36), stripeMat);
      s1.position.y = -0.12;
      const s2 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.07, 0.36), stripeMat);
      s2.position.y = 0.08;
      torsoExtraContainer.add(s1, s2);

      // Steel wrench + cyan blueprint roll
      const blueprint = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.56, 12),
        new THREE.MeshStandardMaterial({ color: '#0284c7', roughness: 0.65 })
      );
      blueprint.rotation.x = Math.PI / 2;
      blueprint.position.set(0.04, -0.02, -0.08);
      const wrench = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.34), metalMat);
      wrench.position.set(-0.04, -0.08, -0.12);
      propContainer.add(blueprint, wrench);
    } else if (outfit === 'lab_coat') {
      // Protective lab goggles resting on forehead
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.1), darkMat);
      frame.position.set(0, -0.14, -0.22);
      const lens = new THREE.Mesh(
        new THREE.BoxGeometry(0.38, 0.08, 0.04),
        new THREE.MeshStandardMaterial({ color: '#38bdf8', roughness: 0.1, metalness: 0.4 })
      );
      lens.position.set(0, -0.14, -0.26);
      headgearContainer.add(frame, lens);

      // Glowing Erlenmeyer flask
      const flaskBase = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.2, 14),
        new THREE.MeshStandardMaterial({ color: '#a855f7', emissive: '#7c3aed', emissiveIntensity: 0.55, roughness: 0.15 })
      );
      flaskBase.position.set(0.02, 0.04, -0.12);
      const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.1, 10), metalMat);
      flaskNeck.position.set(0.02, 0.16, -0.12);
      propContainer.add(flaskBase, flaskNeck);
    } else if (outfit === 'chef_toque') {
      // Pleated white chef toque
      const toqueMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.85 });
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.18, 14), toqueMat);
      band.position.y = 0.07;
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), toqueMat);
      puff.position.y = 0.28;
      puff.scale.set(1, 0.82, 1);
      puff.castShadow = true;
      headgearContainer.add(band, puff);

      // Red neckerchief
      const scarf = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.045, 8, 16),
        new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.75 })
      );
      scarf.rotation.x = Math.PI / 2;
      neckwearContainer.add(scarf);

      // Stainless steel skillet
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.05, 16), darkMat);
      pan.position.set(0, 0.02, -0.24);
      const panHandle = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.24), metalMat);
      panHandle.position.set(0, 0.02, -0.05);
      propContainer.add(pan, panHandle);
    } else if (outfit === 'studio_beret') {
      // Angled French artist beret
      const beretMat = new THREE.MeshStandardMaterial({ color: '#be123c', roughness: 0.88 });
      const beret = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.12, 16), beretMat);
      beret.position.set(0.05, 0.07, 0.02);
      beret.rotation.z = -0.22;
      beret.castShadow = true;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.07, 8), beretMat);
      stem.position.set(0.08, 0.15, 0.02);
      headgearContainer.add(beret, stem);

      // Wooden painter's palette with paint dabs
      const woodMat = new THREE.MeshStandardMaterial({ color: '#b45309', roughness: 0.72 });
      const palette = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.025, 16), woodMat);
      palette.rotation.x = Math.PI / 2;
      palette.position.set(0.06, 0.02, -0.1);
      propContainer.add(palette);

      const dabs = ['#ef4444', '#facc15', '#3b82f6', '#10b981'];
      dabs.forEach((hex, idx) => {
        const dab = new THREE.Mesh(
          new THREE.SphereGeometry(0.032, 8, 8),
          new THREE.MeshStandardMaterial({ color: hex, roughness: 0.4 })
        );
        const angle = (idx / dabs.length) * Math.PI * 1.4 - 0.5;
        dab.position.set(0.06 + Math.cos(angle) * 0.12, 0.02 + Math.sin(angle) * 0.12, -0.12);
        propContainer.add(dab);
      });
    } else if (outfit === 'pilot_uniform') {
      // Peaked aviator captain cap
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.14, 16), darkMat);
      cap.position.y = 0.06;
      const visor = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.22), darkMat);
      visor.position.set(0, 0.0, -0.24);
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.04), goldMat);
      badge.position.set(0, 0.08, -0.26);
      headgearContainer.add(cap, visor, badge);

      // Gold shoulder epaulettes
      const epL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.14), goldMat);
      epL.position.set(-0.34, 0.34, 0);
      const epR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.14), goldMat);
      epR.position.set(0.34, 0.34, 0);
      torsoExtraContainer.add(epL, epR);

      // Flight case
      const flightCase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.34, 0.42), darkMat);
      flightCase.position.set(0.08, -0.18, 0);
      propContainer.add(flightCase);
    } else if (outfit === 'startup_founder') {
      // Conference lanyard badge
      const badge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.03), goldMat);
      badge.position.set(0.06, -0.24, -0.19);
      neckwearContainer.add(badge);

      // Pitch tablet
      const tab = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.24), darkMat);
      const scr = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.24, 0.19),
        new THREE.MeshStandardMaterial({ color: '#fbbf24', emissive: '#d97706', emissiveIntensity: 0.4 })
      );
      tab.position.set(0.04, 0.02, -0.08);
      scr.position.copy(tab.position);
      propContainer.add(tab, scr);
    }
  }

  function applyAppearance(appearance: AvatarAppearance, outfit: OutfitId) {
    const pal = getOutfitPalette(outfit, appearance.accentColor);
    materials.skin.color.set(appearance.skin);
    materials.hair.color.set(appearance.hairColor);
    materials.torso.color.set(pal.torso);
    materials.torso.roughness = pal.roughness;
    materials.sleeves.color.set(pal.sleeves);
    materials.sleeves.roughness = pal.roughness;
    materials.pants.color.set(pal.pants);
    materials.shoes.color.set(pal.shoes);
    materials.trim.color.set(pal.trim);

    buildHair(appearance.hairStyle);
    buildOutfitAccessories(outfit);
  }

  applyAppearance(initialAppearance, initialOutfit);

  function updateAnimation(walkPhase: number, speedNorm: number, elapsed: number) {
    const stride = Math.sin(walkPhase) * 0.65 * speedNorm;
    leftLeg.rotation.x = stride;
    rightLeg.rotation.x = -stride;

    leftArm.rotation.x = -stride * 0.85;
    // Keep right arm slightly raised when holding props like laptop/flask/palette
    rightArm.rotation.x = stride * 0.65 - 0.12 * (1 - speedNorm * 0.4);

    // Distance-synced stride bounce + subtle idle breathing
    const strideBob = Math.abs(Math.sin(walkPhase)) * 0.08 * speedNorm;
    const idleBreath = Math.sin(elapsed * 2.2) * 0.018 * (1 - speedNorm);
    bodyPivot.position.y = strideBob + idleBreath;

    // Gentle head sway
    headGroup.rotation.y = Math.sin(elapsed * 1.1) * 0.05 * (1 - speedNorm);
    bodyPivot.rotation.z = Math.sin(walkPhase) * 0.03 * speedNorm;
  }

  function dispose() {
    clearGroup(hairContainer);
    clearGroup(headgearContainer);
    clearGroup(neckwearContainer);
    clearGroup(torsoExtraContainer);
    clearGroup(propContainer);
    shadowTex.dispose();
    shadowMat.dispose();
    Object.values(materials).forEach((m) => m.dispose());
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry?.dispose();
      }
    });
  }

  return {
    root,
    bodyPivot,
    headGroup,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    hairContainer,
    headgearContainer,
    neckwearContainer,
    torsoExtraContainer,
    propContainer,
    materials,
    applyAppearance,
    updateAnimation,
    dispose,
  };
}
