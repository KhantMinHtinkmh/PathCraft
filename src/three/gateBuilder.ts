import * as THREE from 'three';
import type { ChoiceGate, Language } from '../sim/types';
import { formatMMK, formatMonthlyMMK } from '../sim/i18n';
import { createGateBannerTexture } from './proceduralTextures';

export const GATE_Z_POSITION = -18.5;
export const GATE_X_POSITIONS = [-5.1, 0, 5.1] as const;

export interface GateObjectHandle {
  index: number;
  gate: ChoiceGate;
  group: THREE.Group;
  hitProxy: THREE.Mesh;
  beaconMaterial: THREE.MeshStandardMaterial;
  worldX: number;
  worldZ: number;
  labelAnchor: THREE.Vector3;
}

export interface GateSetHandle {
  group: THREE.Group;
  gates: GateObjectHandle[];
  hitProxies: THREE.Mesh[];
  dispose: () => void;
}

export function buildChoiceGates(
  gates: ChoiceGate[],
  language: Language,
  maxAnisotropy: number
): GateSetHandle {
  const rootGroup = new THREE.Group();
  const handles: GateObjectHandle[] = [];
  const hitProxies: THREE.Mesh[] = [];
  const disposableTextures: THREE.Texture[] = [];
  const disposableMaterials: THREE.Material[] = [];

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.65, metalness: 0.25 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.3, metalness: 0.72 });
  disposableMaterials.push(stoneMat, trimMat);

  gates.slice(0, 3).forEach((gate, idx) => {
    const xPos = GATE_X_POSITIONS[idx] ?? 0;
    const gateGroup = new THREE.Group();
    gateGroup.position.set(xPos, 0, GATE_Z_POSITION);

    const accentColor = gate.accentColor || '#0ea5e9';
    const beaconMaterial = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.4,
    });
    const portalCurtainMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    disposableMaterials.push(beaconMaterial, portalCurtainMat);

    // Ground approach pad (offset >= 0.03 above road to prevent Z-fighting)
    const pad = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.06, 2.8), stoneMat);
    pad.position.set(0, 0.04, 0.5);
    pad.receiveShadow = true;
    gateGroup.add(pad);

    const glowStrip = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.08, 0.3), beaconMaterial);
    glowStrip.position.set(0, 0.06, 1.7);
    gateGroup.add(glowStrip);

    // Left & Right solid stepped stone jamb pillars
    for (const side of [-1.75, 1.75]) {
      const baseFoot = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.5, 0.96), trimMat);
      baseFoot.position.set(side, 0.25, 0);
      baseFoot.castShadow = true;
      const column = new THREE.Mesh(new THREE.BoxGeometry(0.66, 4.3, 0.76), stoneMat);
      column.position.set(side, 2.4, 0);
      column.castShadow = true;
      column.receiveShadow = true;
      const lightEdge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 4.0, 0.8), beaconMaterial);
      lightEdge.position.set(side * 0.78, 2.4, 0);
      gateGroup.add(baseFoot, column, lightEdge);
    }

    // Sculpted overhead lintel arch
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(4.75, 1.66, 0.96), stoneMat);
    lintel.position.set(0, 5.05, 0);
    lintel.castShadow = true;
    gateGroup.add(lintel);

    const crownBar = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.2, 1.04), beaconMaterial);
    crownBar.position.set(0, 5.96, 0);
    gateGroup.add(crownBar);

    // Dynamic canvas signage on front face (+Z facing approaching player)
    const badgeLabel = gate.isAiGenerated
      ? language === 'en'
        ? `AI Gate ${idx + 1}`
        : `AI ဂိတ် ${idx + 1}`
      : language === 'en'
        ? `Gate ${idx + 1}`
        : `ဂိတ် ${idx + 1}`;
    const metricText =
      gate.addedDebtMMK >= 20_000_000
        ? `${language === 'en' ? 'Loan' : 'ချေးငွေ'} ${formatMMK(gate.addedDebtMMK, language, true)} · ${gate.weeklyHours}h`
        : gate.annualSalaryMMK > 0
          ? `${formatMonthlyMMK(gate.annualSalaryMMK, language)} · ${gate.weeklyHours}h`
          : `${language === 'en' ? 'Cost' : 'စရိတ်'} ${formatMMK(gate.upfrontCostMMK, language, true)} · ${gate.weeklyHours}h`;

    const bannerTex = createGateBannerTexture(
      badgeLabel,
      gate.title[language],
      metricText,
      accentColor,
      maxAnisotropy
    );
    disposableTextures.push(bannerTex);

    const bannerMat = new THREE.MeshBasicMaterial({ map: bannerTex });
    disposableMaterials.push(bannerMat);
    const bannerPlane = new THREE.Mesh(new THREE.PlaneGeometry(4.48, 1.52), bannerMat);
    bannerPlane.position.set(0, 5.05, 0.5);
    gateGroup.add(bannerPlane);

    // Translucent luminous walk-through veil
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 4.1), portalCurtainMat);
    veil.position.set(0, 2.15, 0);
    gateGroup.add(veil);

    // Invisible simplified raycast hit proxy (layer 1 for fast picking)
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
    disposableMaterials.push(proxyMat);
    const hitProxy = new THREE.Mesh(new THREE.BoxGeometry(4.5, 5.8, 2.2), proxyMat);
    hitProxy.position.set(0, 2.9, 0);
    hitProxy.userData.gateIndex = idx;
    hitProxy.layers.set(1);
    gateGroup.add(hitProxy);
    hitProxies.push(hitProxy);

    rootGroup.add(gateGroup);
    handles.push({
      index: idx,
      gate,
      group: gateGroup,
      hitProxy,
      beaconMaterial,
      worldX: xPos,
      worldZ: GATE_Z_POSITION,
      labelAnchor: new THREE.Vector3(xPos, 6.25, GATE_Z_POSITION),
    });
  });

  function dispose() {
    rootGroup.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry?.dispose();
      }
    });
    disposableTextures.forEach((t) => t.dispose());
    disposableMaterials.forEach((m) => m.dispose());
  }

  return { group: rootGroup, gates: handles, hitProxies, dispose };
}
