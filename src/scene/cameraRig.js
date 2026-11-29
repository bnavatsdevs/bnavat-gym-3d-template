import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createCameraRig(camera, domElement, presets = []) {
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.minDistance = 2.1;
  controls.maxDistance = 12.5;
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
    camera.position.set(...initialPreset.position);
    controls.target.set(...initialPreset.target);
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
    desiredPos.copy(entry.position);
    desiredTarget.copy(entry.target);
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
    if (horizontalDist > 12.0) {
      const ratio = 12.0 / horizontalDist;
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

