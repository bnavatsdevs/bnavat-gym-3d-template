import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createCameraRig(camera, domElement, presets = []) {
  const controls = new OrbitControls(camera, domElement);
  const isPortrait = () => window.innerWidth <= 1024 && window.innerHeight > window.innerWidth;
  if (isPortrait()) camera.fov = 76;
  camera.updateProjectionMatrix();
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  const isTouchViewport = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
  controls.rotateSpeed = isTouchViewport() ? 0.72 : 0.9;
  controls.zoomSpeed = isTouchViewport() ? 0.82 : 1;
  // OrbitControls sets touch-action:none internally; restore vertical page
  // panning so the browser scrolls naturally unless a horizontal drag rotates.
  domElement.style.touchAction = 'pan-y';
  controls.minDistance = 3.2;
  controls.maxDistance = 22;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minPolarAngle = 0.18;
  controls.target.set(0, 1.05, 0);

  const presetMap = new Map();
  presets.forEach((p) => {
    presetMap.set(p.id, {
      position: new THREE.Vector3(...p.position),
      target: new THREE.Vector3(...p.target),
    });
  });

  let transitionActive = false;
  const desiredPos = new THREE.Vector3();
  const desiredTarget = new THREE.Vector3();

  const initialPreset = presets[0];
  if (initialPreset) {
    controls.target.set(...initialPreset.target);
    const position = new THREE.Vector3(...initialPreset.position);
    if (isPortrait()) {
      const direction = position.clone().sub(controls.target);
      direction.x *= 1.16; direction.z *= 1.16; direction.y += 0.35;
      position.copy(controls.target).add(direction);
    } else {
      // Keep the arena equipment in the open center-right desktop viewport.
      controls.target.x -= 1.3;
      position.x -= 1.3;
    }
    camera.position.copy(position);
    controls.update();
  }

  const cancelTransition = () => {
    transitionActive = false;
  };
  controls.addEventListener('start', cancelTransition);

  function glideTo(positionArray, targetArray) {
    desiredPos.set(...positionArray);
    desiredTarget.set(...targetArray);
    transitionActive = true;
  }

  function focusPreset(presetId) {
    const entry = presetMap.get(presetId);
    if (!entry) return;
    desiredTarget.copy(entry.target);
    desiredPos.copy(entry.position);
    if (isPortrait()) {
      const direction = desiredPos.clone().sub(desiredTarget);
      direction.x *= 1.16; direction.z *= 1.16; direction.y += 0.35;
      desiredPos.copy(desiredTarget).add(direction);
    } else {
      desiredTarget.x -= 1.3;
      desiredPos.x -= 1.3;
    }
    transitionActive = true;
  }

  function update(delta) {
    if (transitionActive) {
      const alpha = 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
      camera.position.lerp(desiredPos, alpha);
      controls.target.lerp(desiredTarget, alpha);
      if (
        camera.position.distanceTo(desiredPos) < 0.02 &&
        controls.target.distanceTo(desiredTarget) < 0.02
      ) {
        camera.position.copy(desiredPos);
        controls.target.copy(desiredTarget);
        transitionActive = false;
      }
    }

    // Clamp camera within safe arena floor & radius bounds
    camera.position.y = Math.max(0.45, Math.min(6.2, camera.position.y));
    const horizontalDist = Math.hypot(camera.position.x, camera.position.z);
    if (horizontalDist > 16.5) {
      const ratio = 16.5 / horizontalDist;
      camera.position.x *= ratio;
      camera.position.z *= ratio;
    }

    controls.update();
  }

  function dispose() {
    controls.removeEventListener('start', cancelTransition);
    controls.dispose();
  }

  return {
    controls,
    focusPreset,
    glideTo,
    update,
    dispose,
  };
}

