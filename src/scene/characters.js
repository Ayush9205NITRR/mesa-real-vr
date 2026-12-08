import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

let maleGltf = null;

function makeBlobShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  grad.addColorStop(0, 'rgba(35, 22, 10, 0.34)');
  grad.addColorStop(0.6, 'rgba(35, 22, 10, 0.14)');
  grad.addColorStop(1, 'rgba(35, 22, 10, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

const SHADOW_GEO = new THREE.PlaneGeometry(0.92, 0.92);
const SHADOW_MAT = new THREE.MeshBasicMaterial({
  map: makeBlobShadowTexture(),
  transparent: true,
  depthWrite: false,
});

/**
 * Preloads the Ready Player Me clothed human GLB (1.8 MB).
 * Drop-in ready: replace /public/models/human_rpm.glb with any Mixamo/RPM .glb.
 */
export async function preloadCharacterModel() {
  if (maleGltf) return;
  const loader = new GLTFLoader();
  maleGltf = await loader.loadAsync('/models/human_rpm.glb');
}

/**
 * Instantiates an upright clothed human character driven cleanly via its native Y-up bones
 * (avoiding Mixamo-to-RPM rest-pose quaternion inversion).
 */
export function createCharacter(options = {}) {
  const {
    shirtColor = null,
    pantsColor = null,
    showBeard = false,
    seated = false,
    phaseOffset = 0,
  } = options;

  const root = new THREE.Group();

  const shadow = new THREE.Mesh(SHADOW_GEO, SHADOW_MAT);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  if (seated) shadow.visible = false;
  root.add(shadow);

  if (!maleGltf) {
    throw new Error('Call preloadCharacterModel() before createCharacter()');
  }

  const model = SkeletonUtils.clone(maleGltf.scene);

  // Normalize height to ~1.74m and ground feet at y = 0
  const box = new THREE.Box3().setFromObject(model);
  const h = box.max.y - box.min.y;
  if (h > 0.1) {
    model.scale.multiplyScalar(1.74 / h);
  }
  const scaledBox = new THREE.Box3().setFromObject(model);
  model.position.y -= scaledBox.min.y;

  // Customize outfit colors & optional beard
  model.traverse((child) => {
    if (!child.isMesh) return;
    const name = (child.name || '').toLowerCase();
    if (name.includes('beard')) {
      child.visible = Boolean(showBeard);
      return;
    }
    if (shirtColor && name.includes('outfit_top')) {
      const mat = child.material.clone();
      mat.color = new THREE.Color(shirtColor);
      child.material = mat;
    } else if (pantsColor && name.includes('outfit_bottom')) {
      const mat = child.material.clone();
      mat.color = new THREE.Color(pantsColor);
      child.material = mat;
    }
  });

  // Grab native RPM bones for clean upright animation
  const bones = {};
  model.traverse((obj) => {
    if (obj.isBone) bones[obj.name] = obj;
  });

  // Store rest rotations so all offsets are additive and never invert the rig
  const rest = {};
  for (const [k, b] of Object.entries(bones)) {
    rest[k] = b.rotation.clone();
  }

  // Natural relaxed arms-down pose (RPM default is A-pose)
  function applyRelaxedArms() {
    if (bones.LeftArm) bones.LeftArm.rotation.z = rest.LeftArm.z + 1.05;
    if (bones.RightArm) bones.RightArm.rotation.z = rest.RightArm.z - 1.05;
    if (bones.LeftForeArm) bones.LeftForeArm.rotation.x = rest.LeftForeArm.x;
    if (bones.RightForeArm) bones.RightForeArm.rotation.x = rest.RightForeArm.x;
  }
  applyRelaxedArms();

  if (seated) {
    model.position.y -= 0.42;
    if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x = rest.LeftUpLeg.x - 1.35;
    if (bones.RightUpLeg) bones.RightUpLeg.rotation.x = rest.RightUpLeg.x - 1.35;
    if (bones.LeftLeg) bones.LeftLeg.rotation.x = rest.LeftLeg.x + 1.35;
    if (bones.RightLeg) bones.RightLeg.rotation.x = rest.RightLeg.x + 1.35;
    if (bones.LeftArm) {
      bones.LeftArm.rotation.z = rest.LeftArm.z + 0.85;
      bones.LeftArm.rotation.x = rest.LeftArm.x - 0.55;
    }
    if (bones.RightArm) {
      bones.RightArm.rotation.z = rest.RightArm.z - 0.85;
      bones.RightArm.rotation.x = rest.RightArm.x - 0.55;
    }
  }

  root.add(model);

  let currentAnim = seated ? 'sit' : 'idle';
  const baseY = model.position.y;

  function setAnim(anim) {
    currentAnim = anim;
  }

  function update(elapsed, speed = 0, isRunning = false) {
    const t = elapsed + phaseOffset;

    if (currentAnim === 'sit') {
      if (bones.Head) bones.Head.rotation.y = rest.Head.y + Math.sin(t * 1.1) * 0.14;
      if (bones.LeftForeArm) bones.LeftForeArm.rotation.x = rest.LeftForeArm.x - 0.4 + Math.sin(t * 4) * 0.05;
      if (bones.RightForeArm) bones.RightForeArm.rotation.x = rest.RightForeArm.x - 0.4 + Math.cos(t * 3.8) * 0.05;
      return;
    }

    if (currentAnim === 'wave') {
      if (bones.RightArm) {
        bones.RightArm.rotation.z = rest.RightArm.z + 0.45;
        bones.RightArm.rotation.x = rest.RightArm.x - 0.2;
      }
      if (bones.RightForeArm) {
        bones.RightForeArm.rotation.z = rest.RightForeArm.z + Math.sin(t * 6.5) * 0.35;
      }
      if (bones.LeftArm) {
        bones.LeftArm.rotation.z = rest.LeftArm.z + 1.08;
      }
      if (bones.Head) bones.Head.rotation.y = rest.Head.y + Math.sin(t * 1.5) * 0.1;
      return;
    }

    if (currentAnim === 'talk') {
      if (bones.RightArm) {
        bones.RightArm.rotation.z = rest.RightArm.z - 0.75;
        bones.RightArm.rotation.x = rest.RightArm.x - 0.45 + Math.sin(t * 4.2) * 0.14;
      }
      if (bones.LeftArm) {
        bones.LeftArm.rotation.z = rest.LeftArm.z + 0.8;
        bones.LeftArm.rotation.x = rest.LeftArm.x - 0.35 + Math.cos(t * 3.6) * 0.12;
      }
      if (bones.Head) bones.Head.rotation.y = rest.Head.y + Math.sin(t * 2.2) * 0.12;
      return;
    }

    // Playable locomotion (idle -> walk -> run)
    if (speed > 0.08) {
      const freq = isRunning ? 10.5 : 7.0;
      const legAmp = isRunning ? 0.62 : 0.38;
      const swing = Math.sin(t * freq) * legAmp;

      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x = rest.LeftUpLeg.x + swing;
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x = rest.RightUpLeg.x - swing;
      if (bones.LeftLeg) bones.LeftLeg.rotation.x = rest.LeftLeg.x + Math.max(0, -swing) * 0.75;
      if (bones.RightLeg) bones.RightLeg.rotation.x = rest.RightLeg.x + Math.max(0, swing) * 0.75;

      if (bones.LeftArm) {
        bones.LeftArm.rotation.z = rest.LeftArm.z + 1.05;
        bones.LeftArm.rotation.x = rest.LeftArm.x - swing * 0.7;
      }
      if (bones.RightArm) {
        bones.RightArm.rotation.z = rest.RightArm.z - 1.05;
        bones.RightArm.rotation.x = rest.RightArm.x + swing * 0.7;
      }
      model.position.y = baseY + Math.abs(Math.sin(t * freq)) * (isRunning ? 0.06 : 0.03);
    } else {
      if (bones.LeftUpLeg) bones.LeftUpLeg.rotation.x = THREE.MathUtils.lerp(bones.LeftUpLeg.rotation.x, rest.LeftUpLeg.x, 0.18);
      if (bones.RightUpLeg) bones.RightUpLeg.rotation.x = THREE.MathUtils.lerp(bones.RightUpLeg.rotation.x, rest.RightUpLeg.x, 0.18);
      if (bones.LeftLeg) bones.LeftLeg.rotation.x = THREE.MathUtils.lerp(bones.LeftLeg.rotation.x, rest.LeftLeg.x, 0.18);
      if (bones.RightLeg) bones.RightLeg.rotation.x = THREE.MathUtils.lerp(bones.RightLeg.rotation.x, rest.RightLeg.x, 0.18);
      if (bones.LeftArm) {
        bones.LeftArm.rotation.z = rest.LeftArm.z + 1.08;
        bones.LeftArm.rotation.x = THREE.MathUtils.lerp(bones.LeftArm.rotation.x, rest.LeftArm.x, 0.18);
      }
      if (bones.RightArm) {
        bones.RightArm.rotation.z = rest.RightArm.z - 1.08;
        bones.RightArm.rotation.x = THREE.MathUtils.lerp(bones.RightArm.rotation.x, rest.RightArm.x, 0.18);
      }
      model.position.y = baseY + Math.sin(t * 2.0) * 0.008;
    }
  }

  return { root, update, setAnim };
}
