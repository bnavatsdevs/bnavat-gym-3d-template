import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createCameraRig(camera, domElement, presets = []) {
  const isPortrait = () => window.innerWidth <= 1024 && window.innerHeight > window.innerWidth;
  if (isPortrait()) camera.fov = 68;
  camera.updateProjectionMatrix();
  const controls = new OrbitControls(camera, domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  const touch = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 1024;
  controls.rotateSpeed = touch() ? 0.72 : 0.9;
  controls.zoomSpeed = touch() ? 0.82 : 1;
  domElement.style.touchAction = 'pan-y';
  controls.minDistance = 4.2;
  controls.maxDistance = 16;
  controls.minPolarAngle = 0.22;
  controls.maxPolarAngle = Math.PI * 0.47;
  controls.target.set(0, 0.85, -0.35);

  const map = new Map(presets.map(p => [p.id, {
    position: new THREE.Vector3(...p.position), target: new THREE.Vector3(...p.target),
  }]));
  let transitioning = false;
  const desiredPosition = new THREE.Vector3(), desiredTarget = new THREE.Vector3();
  const initial = presets.find(p => p.id === 'overview') || presets[0];
  if (initial) {
    controls.target.set(...initial.target);
    camera.position.set(...initial.position);
    if (isPortrait()) {
      const direction = camera.position.clone().sub(controls.target);
      direction.x *= 1.13; direction.z *= 1.13; direction.y += 0.45;
      camera.position.copy(controls.target).add(direction);
    }
  } else camera.position.set(5.6, 3.8, 6.2);
  controls.update();

  const cancel = () => { transitioning = false; };
  controls.addEventListener('start', cancel);
  function glideTo(position, target) {
    desiredPosition.set(...position); desiredTarget.set(...target); transitioning = true;
  }
  function focusPreset(id) {
    const preset = map.get(id); if (!preset) return;
    desiredPosition.copy(preset.position); desiredTarget.copy(preset.target);
    if (isPortrait()) {
      const direction = desiredPosition.clone().sub(desiredTarget);
      direction.x *= 1.13; direction.z *= 1.13; direction.y += 0.45;
      desiredPosition.copy(desiredTarget).add(direction);
    }
    transitioning = true;
  }
  function update(delta) {
    if (transitioning) {
      const alpha = 1 - Math.exp(-4.5 * Math.min(delta, 0.05));
      camera.position.lerp(desiredPosition, alpha); controls.target.lerp(desiredTarget, alpha);
      if (camera.position.distanceTo(desiredPosition) < 0.02 && controls.target.distanceTo(desiredTarget) < 0.02) {
        camera.position.copy(desiredPosition); controls.target.copy(desiredTarget); transitioning = false;
      }
    }
    camera.position.y = Math.max(0.45, Math.min(10, camera.position.y));
    const radius = Math.hypot(camera.position.x, camera.position.z);
    if (radius > 16) { camera.position.x *= 16 / radius; camera.position.z *= 16 / radius; }
    controls.update();
  }
  function dispose() { controls.removeEventListener('start', cancel); controls.dispose(); }
  return { controls, focusPreset, glideTo, update, dispose };
}
