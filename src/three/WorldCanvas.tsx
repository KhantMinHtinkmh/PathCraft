import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type {
  AvatarAppearance,
  ChoiceGate,
  DistrictId,
  GamePhase,
  Language,
  OutfitId,
} from '../sim/types';
import { createCharacterRig, type CharacterRig } from './characterBuilder';
import { buildDistrictEnvironment, type DistrictSceneHandle } from './districtBuilder';
import {
  buildChoiceGates,
  GATE_X_POSITIONS,
  GATE_Z_POSITION,
  type GateSetHandle,
} from './gateBuilder';
import { createGroundBumpTexture, createRoadTexture } from './proceduralTextures';

export interface ProjectedGateCoord {
  x: number;
  y: number;
  visible: boolean;
}

export interface WorldCanvasProps {
  phase: GamePhase;
  district: DistrictId;
  outfit: OutfitId;
  appearance: AvatarAppearance;
  gates: ChoiceGate[];
  language: Language;
  inspectMode: boolean;
  modalOpen: boolean;
  muted: boolean;
  walkTargetGateIndex: number | null;
  joystickRef: React.MutableRefObject<{ x: number; y: number }>;
  resetSignal: number;
  onGateEntered: (gateIndex: number) => void;
  onClearWalkTarget: () => void;
}

// Module-scope scratch math objects (zero per-frame GC allocation)
const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _pointerNdc = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _groundHit = new THREE.Vector3();

function playProceduralChime(muted: boolean) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      gain.gain.setValueAtTime(0.0001, now + i * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.065 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 0.38);
    });
    window.setTimeout(() => void ctx.close(), 700);
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export const WorldCanvas: React.FC<WorldCanvasProps> = ({
  phase,
  district,
  outfit,
  appearance,
  gates,
  language,
  inspectMode,
  modalOpen,
  muted,
  walkTargetGateIndex,
  joystickRef,
  resetSignal,
  onGateEntered,
  onClearWalkTarget,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  // Store live React props in refs so WebGLRenderer mounts ONCE and never resets on HUD updates
  const propsRef = useRef({
    phase,
    district,
    outfit,
    appearance,
    gates,
    language,
    inspectMode,
    modalOpen,
    muted,
    onGateEntered,
    onClearWalkTarget,
  });
  propsRef.current = {
    phase,
    district,
    outfit,
    appearance,
    gates,
    language,
    inspectMode,
    modalOpen,
    muted,
    onGateEntered,
    onClearWalkTarget,
  };

  // Internal imperative scene handles for live updates without remounting WebGL
  const sceneHandlesRef = useRef<{
    scene: THREE.Scene | null;
    renderer: THREE.WebGLRenderer | null;
    character: CharacterRig | null;
    districtHandle: DistrictSceneHandle | null;
    gateHandle: GateSetHandle | null;
    groundMat: THREE.MeshStandardMaterial | null;
    keyLight: THREE.DirectionalLight | null;
    hemiLight: THREE.HemisphereLight | null;
    playerPos: THREE.Vector3;
    playerYaw: number;
    autoWalkTarget: THREE.Vector3 | null;
    autoWalkGateIndex: number | null;
    gateTriggered: boolean;
    inspectYaw: number;
    inspectPitch: number;
    inspectDist: number;
  }>({
    scene: null,
    renderer: null,
    character: null,
    districtHandle: null,
    gateHandle: null,
    groundMat: null,
    keyLight: null,
    hemiLight: null,
    playerPos: new THREE.Vector3(0, 0, 6.5),
    playerYaw: 0,
    autoWalkTarget: null,
    autoWalkGateIndex: null,
    gateTriggered: false,
    inspectYaw: 0.45,
    inspectPitch: 0.22,
    inspectDist: 3.4,
  });

  // Update character appearance & outfit dynamically
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (h.character) {
      h.character.applyAppearance(appearance, outfit);
    }
  }, [appearance, outfit]);

  // Swap evolving 3D district environment dynamically
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (!h.scene) return;
    if (h.districtHandle) {
      h.scene.remove(h.districtHandle.group);
      h.districtHandle.dispose();
    }
    const nextDistrict = buildDistrictEnvironment(district);
    h.scene.add(nextDistrict.group);
    h.districtHandle = nextDistrict;

    const pal = nextDistrict.palette;
    h.scene.background = new THREE.Color(pal.skyHex);
    h.scene.fog = new THREE.FogExp2(pal.fogHex, 0.0115);
    if (h.groundMat) h.groundMat.color.set(pal.groundHex);
    if (h.keyLight) h.keyLight.color.set(pal.keyLightHex);
    if (h.hemiLight) {
      h.hemiLight.color.set(pal.hemiSkyHex);
      h.hemiLight.groundColor.set(pal.hemiGroundHex);
    }
  }, [district]);

  // Rebuild 3D choice gates whenever stage gates or language change
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (!h.scene || !h.renderer) return;
    if (h.gateHandle) {
      h.scene.remove(h.gateHandle.group);
      h.gateHandle.dispose();
    }
    const maxAniso = h.renderer.capabilities.getMaxAnisotropy();
    const nextGates = buildChoiceGates(gates, language, maxAniso);
    h.scene.add(nextGates.group);
    h.gateHandle = nextGates;
    h.gateTriggered = false;
  }, [gates, language]);

  // Reset character position to start of the road segment after advancing/branching/restarting
  useEffect(() => {
    const h = sceneHandlesRef.current;
    h.playerPos.set(0, 0, 6.5);
    h.playerYaw = 0;
    h.autoWalkTarget = null;
    h.autoWalkGateIndex = null;
    h.gateTriggered = false;
  }, [resetSignal]);

  // Handle click-to-walk triggered from HUD gate cards
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (walkTargetGateIndex !== null && walkTargetGateIndex >= 0 && walkTargetGateIndex < 3) {
      h.autoWalkTarget = new THREE.Vector3(GATE_X_POSITIONS[walkTargetGateIndex], 0, GATE_Z_POSITION - 0.6);
      h.autoWalkGateIndex = walkTargetGateIndex;
    }
  }, [walkTargetGateIndex]);

  // Snap 360° Inspect camera to flattering 3/4 front full-body hero view when toggled on
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (inspectMode) {
      h.inspectYaw = Math.PI - 0.45;
      h.inspectPitch = 0.22;
      h.inspectDist = 4.4;
    }
  }, [inspectMode]);

  // Face protagonist down the road when entering gameplay from title
  useEffect(() => {
    const h = sceneHandlesRef.current;
    if (phase === 'playing') {
      h.playerYaw = 0;
    }
  }, [phase]);

  // Mount WebGLRenderer & Scene ONCE
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL (SwiftShader / llvmpipe / WARP) via GPU renderer string
    const isSoftwareGl = (() => {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) return true;
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param));
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Studio PBR environment reflection map on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 220);
    const startOnTitle = propsRef.current.phase === 'title';
    if (startOnTitle) {
      camera.position.set(-1.55, 2.3, 11.1);
      camera.lookAt(-1.35, 1.45, 4.8);
    } else {
      camera.position.set(0, 4.6, 15.1);
      camera.lookAt(0, 2.0, -5.5);
    }

    // 3-Point Warm/Cool Lighting Rig
    const hemiLight = new THREE.HemisphereLight('#93c5fd', '#3f6212', 0.85);
    hemiLight.position.set(0, 40, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#fff4d6', 1.75);
    keyLight.position.set(16, 28, 18);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 90;
    keyLight.shadow.camera.left = -28;
    keyLight.shadow.camera.right = 28;
    keyLight.shadow.camera.top = 28;
    keyLight.shadow.camera.bottom = -28;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#93c5fd', 0.55);
    rimLight.position.set(-14, 12, -24);
    scene.add(rimLight);

    // Extended landscape ground plane (y = 0)
    const groundBump = createGroundBumpTexture();
    const groundMat = new THREE.MeshStandardMaterial({
      color: '#4d7c4f',
      roughness: 0.92,
      metalness: 0.02,
      bumpMap: groundBump,
      bumpScale: 0.06,
    });
    const groundMesh = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Stylized Central Avenue Road (elevated y = 0.02 to guarantee zero Z-fighting)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const roadTex = createRoadTexture(maxAniso);
    const roadMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: roadTex,
      roughness: 0.82,
      metalness: 0.05,
    });
    const roadMesh = new THREE.Mesh(new THREE.PlaneGeometry(17.2, 120), roadMat);
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0.02, -22);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // Mount character, initial district, and initial gates
    const character = createCharacterRig(propsRef.current.appearance, propsRef.current.outfit);
    character.root.position.copy(sceneHandlesRef.current.playerPos);
    scene.add(character.root);

    const districtHandle = buildDistrictEnvironment(propsRef.current.district);
    scene.add(districtHandle.group);
    scene.background = new THREE.Color(districtHandle.palette.skyHex);
    scene.fog = new THREE.FogExp2(districtHandle.palette.fogHex, 0.0115);
    groundMat.color.set(districtHandle.palette.groundHex);
    keyLight.color.set(districtHandle.palette.keyLightHex);
    hemiLight.color.set(districtHandle.palette.hemiSkyHex);
    hemiLight.groundColor.set(districtHandle.palette.hemiGroundHex);

    const gateHandle = buildChoiceGates(propsRef.current.gates, propsRef.current.language, maxAniso);
    scene.add(gateHandle.group);

    // Subtle click-to-walk target ring indicator
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#fbbf24',
      transparent: true,
      opacity: 0.78,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const targetRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.6, 24), ringMat);
    targetRing.rotation.x = -Math.PI / 2;
    targetRing.position.y = 0.05;
    targetRing.visible = false;
    scene.add(targetRing);

    const h = sceneHandlesRef.current;
    h.scene = scene;
    h.renderer = renderer;
    h.character = character;
    h.districtHandle = districtHandle;
    h.gateHandle = gateHandle;
    h.groundMat = groundMat;
    h.keyLight = keyLight;
    h.hemiLight = hemiLight;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Unified Keyboard + Pointer Input
    const keysPressed = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      keysPressed.add(e.code);
      if (
        ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(
          e.code
        )
      ) {
        h.autoWalkTarget = null;
        h.autoWalkGateIndex = null;
        propsRef.current.onClearWalkTarget();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressed.delete(e.code);
    };
    const clearKeys = () => {
      keysPressed.clear();
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('visibilitychange', clearKeys);

    // Pointer drag (360° Inspect orbit) + Click-to-walk on ground or 3D gates
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let dragging = false;
    let dragMoved = false;
    let lastPtrX = 0;
    let lastPtrY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      dragMoved = false;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        dragMoved = true;
      }
      if (propsRef.current.inspectMode && !propsRef.current.modalOpen) {
        h.inspectYaw -= dx * 0.0085;
        h.inspectPitch = THREE.MathUtils.clamp(h.inspectPitch + dy * 0.006, 0.04, 0.95);
      }
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (dragMoved) return;

      const cur = propsRef.current;
      if (cur.phase !== 'playing' || cur.inspectMode || cur.modalOpen) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(_pointerNdc, camera);

      // 1. Check 3D gate hit proxies first
      if (h.gateHandle && h.gateHandle.hitProxies.length > 0) {
        const hits = raycaster.intersectObjects(h.gateHandle.hitProxies, false);
        if (hits.length > 0) {
          const gIdx = Number(hits[0].object.userData.gateIndex);
          if (!Number.isNaN(gIdx) && gIdx >= 0 && gIdx < 3) {
            h.autoWalkTarget = new THREE.Vector3(GATE_X_POSITIONS[gIdx], 0, GATE_Z_POSITION - 0.6);
            h.autoWalkGateIndex = gIdx;
            return;
          }
        }
      }

      // 2. Otherwise intersect ground plane to walk anywhere on the avenue
      if (raycaster.ray.intersectPlane(_groundPlane, _groundHit)) {
        const clampedX = THREE.MathUtils.clamp(_groundHit.x, -7.2, 7.2);
        const clampedZ = THREE.MathUtils.clamp(_groundHit.z, GATE_Z_POSITION - 0.5, 11.0);
        h.autoWalkTarget = new THREE.Vector3(clampedX, 0, clampedZ);
        h.autoWalkGateIndex = null;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (propsRef.current.inspectMode && !propsRef.current.modalOpen) {
        h.inspectDist = THREE.MathUtils.clamp(h.inspectDist + e.deltaY * 0.0025, 2.2, 6.0);
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

    // ResizeObserver for crisp canvas bounds + immediate redraw (prevents cleared WebGL frame on resize)
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || window.innerWidth;
      const hgt = container.clientHeight || window.innerHeight;
      camera.aspect = w / hgt;
      camera.updateProjectionMatrix();
      renderer.setSize(w, hgt);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    // Animation loop with software-WebGL afterDraw() pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;
    let walkPhase = 0;
    const smoothLook = startOnTitle
      ? new THREE.Vector3(-1.35, 1.45, 4.8)
      : new THREE.Vector3(0, 2.0, -5.5);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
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

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const cur = propsRef.current;
      let speedNorm = 0;

      if (cur.phase === 'playing' && !cur.modalOpen && !cur.inspectMode) {
        let moveX = 0;
        let moveZ = 0;

        if (keysPressed.has('KeyW') || keysPressed.has('ArrowUp')) moveZ -= 1;
        if (keysPressed.has('KeyS') || keysPressed.has('ArrowDown')) moveZ += 1;
        if (keysPressed.has('KeyA') || keysPressed.has('ArrowLeft')) moveX -= 1;
        if (keysPressed.has('KeyD') || keysPressed.has('ArrowRight')) moveX += 1;

        // Add virtual thumbstick vector
        const joy = joystickRef.current;
        if (Math.abs(joy.x) > 0.08 || Math.abs(joy.y) > 0.08) {
          moveX += joy.x;
          moveZ += joy.y;
          h.autoWalkTarget = null;
          h.autoWalkGateIndex = null;
        }

        const speed = 7.4;

        if (Math.hypot(moveX, moveZ) > 0.05) {
          const len = Math.hypot(moveX, moveZ);
          const nx = moveX / Math.max(1, len);
          const nz = moveZ / Math.max(1, len);
          h.playerPos.x = THREE.MathUtils.clamp(h.playerPos.x + nx * speed * dt, -7.2, 7.2);
          h.playerPos.z = THREE.MathUtils.clamp(h.playerPos.z + nz * speed * dt, GATE_Z_POSITION - 1.2, 11.0);

          const targetYaw = Math.atan2(-nx, -nz);
          let diff = targetYaw - h.playerYaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          h.playerYaw += diff * (1 - Math.exp(-12 * dt));
          speedNorm = Math.min(1, len);
          walkPhase += speed * dt * 1.45;
        } else if (h.autoWalkTarget) {
          const dx = h.autoWalkTarget.x - h.playerPos.x;
          const dz = h.autoWalkTarget.z - h.playerPos.z;
          const dist = Math.hypot(dx, dz);
          if (dist > 0.35) {
            const step = Math.min(dist, speed * 1.12 * dt);
            const nx = dx / dist;
            const nz = dz / dist;
            h.playerPos.x += nx * step;
            h.playerPos.z += nz * step;
            const targetYaw = Math.atan2(-nx, -nz);
            let diff = targetYaw - h.playerYaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            h.playerYaw += diff * (1 - Math.exp(-12 * dt));
            speedNorm = 1;
            walkPhase += step * 1.45;
          } else {
            h.autoWalkTarget = null;
            propsRef.current.onClearWalkTarget();
          }
        }

        // Check gate walk-through collision
        if (!h.gateTriggered && h.playerPos.z <= GATE_Z_POSITION + 1.15) {
          let chosenIdx = -1;
          for (let i = 0; i < 3; i++) {
            if (Math.abs(h.playerPos.x - GATE_X_POSITIONS[i]) < 2.25) {
              chosenIdx = i;
              break;
            }
          }
          if (chosenIdx !== -1 && cur.gates[chosenIdx]) {
            h.gateTriggered = true;
            h.autoWalkTarget = null;
            h.autoWalkGateIndex = null;
            playProceduralChime(cur.muted);
            cur.onGateEntered(chosenIdx);
          }
        }
      }

      // Sync target ring visibility
      if (h.autoWalkTarget && cur.phase === 'playing' && !cur.inspectMode && !cur.modalOpen) {
        targetRing.visible = true;
        targetRing.position.set(h.autoWalkTarget.x, 0.06, h.autoWalkTarget.z);
        const pulseScale = 1 + Math.sin(elapsed * 5) * 0.1;
        targetRing.scale.set(pulseScale, pulseScale, 1);
      } else {
        targetRing.visible = false;
      }

      // Update character transform & gait
      if (cur.phase === 'title') {
        // Face slightly toward viewer on the title screen so live customization is immediately visible
        const titleYaw = Math.PI - 0.34;
        let diff = titleYaw - h.playerYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        h.playerYaw += diff * (1 - Math.exp(-8 * dt));
      }
      character.root.position.copy(h.playerPos);
      character.root.rotation.y = h.playerYaw;
      character.updateAnimation(walkPhase, speedNorm, elapsed);

      // Smoothly animate camera based on phase & 360° Inspect mode
      if (cur.phase === 'title') {
        // Live World Showcase Camera framing customizable protagonist in right-center + sunlit landmark vista
        const sway = Math.sin(elapsed * 0.35) * 0.45;
        _camTargetPos.set(-1.55 + sway, 2.3, 11.1);
        _camTargetLook.set(-1.35, 1.45, 4.8);
        camera.position.lerp(_camTargetPos, 1 - Math.exp(-5 * dt));
        smoothLook.lerp(_camTargetLook, 1 - Math.exp(-5 * dt));
        camera.lookAt(smoothLook);
      } else if (cur.inspectMode) {
        // 360° Outfit-Inspect orbital turntable camera
        if (!dragging) {
          h.inspectYaw += dt * 0.25;
        }
        const ox = Math.sin(h.inspectYaw) * Math.cos(h.inspectPitch) * h.inspectDist;
        const oy = 1.25 + Math.sin(h.inspectPitch) * h.inspectDist;
        const oz = Math.cos(h.inspectYaw) * Math.cos(h.inspectPitch) * h.inspectDist;
        _camTargetPos.set(h.playerPos.x + ox, oy, h.playerPos.z + oz);
        _camTargetLook.set(h.playerPos.x, 1.2, h.playerPos.z);
        camera.position.lerp(_camTargetPos, 1 - Math.exp(-8 * dt));
        smoothLook.lerp(_camTargetLook, 1 - Math.exp(-10 * dt));
        camera.lookAt(smoothLook);
      } else {
        // Crisp Third-Person Follow Camera looking down the avenue toward the 3 glowing gates
        _camTargetPos.set(h.playerPos.x * 0.65, 4.6, h.playerPos.z + 8.6);
        _camTargetLook.set(h.playerPos.x * 0.45, 2.0, h.playerPos.z - 12.0);
        camera.position.lerp(_camTargetPos, 1 - Math.exp(-6.5 * dt));
        smoothLook.lerp(_camTargetLook, 1 - Math.exp(-7.5 * dt));
        camera.lookAt(smoothLook);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('visibilitychange', clearKeys);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);

      character.dispose();
      h.districtHandle?.dispose();
      h.gateHandle?.dispose();
      groundBump.dispose();
      groundMat.dispose();
      groundMesh.geometry.dispose();
      roadTex.dispose();
      roadMat.dispose();
      roadMesh.geometry.dispose();
      ringMat.dispose();
      targetRing.geometry.dispose();
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="world-canvas-container"
      className="fixed inset-0 w-full h-full overflow-hidden select-none"
    />
  );
};
