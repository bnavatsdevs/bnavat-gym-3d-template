import * as THREE from 'three';
import { getDeviceProfile } from './deviceProfile.js';
import { createArenaMaterials } from './materials.js';
import { buildArenaScene } from './buildArena.js';
import { createCameraRig } from './cameraRig.js';

export class SceneManager {
  constructor(canvas, config, onHotspotSelect, options = {}) {
    this.canvas = canvas;
    this.config = config;
    this.onHotspotSelect = onHotspotSelect;
    this.onReady = typeof options.onReady === 'function' ? options.onReady : null;
    this.hasRenderedIntro = false;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.profile = getDeviceProfile();

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(config.theme?.obsidianBg || '#0B0C0E');
    this.scene.fog = new THREE.FogExp2(config.theme?.obsidianBg || '#0B0C0E', 0.018);

    const width = Math.max(1, canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, canvas.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 80);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.profile.maxDpr));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.28;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.setupLighting();
    this.materials = createArenaMaterials(config.theme);
    // Builder errors intentionally propagate to initializeArena's visible error
    // handler; never swallow a failed mesh build and present an empty stage.
    this.arena = buildArenaScene(this.scene, this.materials, this.profile, config.hotspots || []);
    this.cameraRig = createCameraRig(this.camera, canvas, config.cameraPresets || []);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = null;
    this.clock = new THREE.Clock();
    this.rafId = null;
    this.isPaused = document.hidden;
    this.contextLost = false;
    this.bindEvents();
    this.start();
  }

  setupLighting() {
    this.lightingGroup = new THREE.Group();
    this.lightingGroup.name = 'BNAVAT-Arena-Lighting';
    this.scene.add(this.lightingGroup);
    const key = new THREE.DirectionalLight(0xfff1e3, 3.1);
    key.position.set(3.5, 8, 5.5);
    key.castShadow = true;
    key.shadow.mapSize.set(this.profile.shadowMapSize, this.profile.shadowMapSize);
    key.shadow.camera.near = 0.5; key.shadow.camera.far = 20;
    key.shadow.camera.left = -7; key.shadow.camera.right = 7;
    key.shadow.camera.top = 7; key.shadow.camera.bottom = -7;
    key.shadow.bias = -0.00035;
    this.lightingGroup.add(key);

    const fill = new THREE.HemisphereLight(0xc7d4e5, 0x343238, 1.75);
    this.lightingGroup.add(fill);
    const softFill = new THREE.DirectionalLight(0xe1e8f2, 1.25);
    softFill.position.set(-5, 5, 3);
    this.lightingGroup.add(softFill);
    const rim = new THREE.DirectionalLight(new THREE.Color(this.config.theme?.voltAccent || '#FF5A1F'), 1.65);
    rim.position.set(-3.5, 4.5, -5);
    this.lightingGroup.add(rim);
    const floorFill = new THREE.PointLight(0xffd6bd, 0.85, 13, 2);
    floorFill.position.set(0, 3.1, 0);
    this.lightingGroup.add(floorFill);
    // Soft perimeter pools keep reception and the rear cardio row legible.
    [[-3.1,2.55,-2.55],[3.1,2.55,-2.55],[-3.1,2.45,2.45],[3.1,2.45,2.45]].forEach(([x,y,z])=>{
      const pool=new THREE.PointLight(0xe8edf5,.48,7.5,2);pool.position.set(x,y,z);this.lightingGroup.add(pool);
    });
  }

  handleResize = () => {
    if (!this.canvas || !this.renderer || !this.camera) return;
    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.camera.aspect = width / height;
    this.camera.fov = width <= 1024 && height > width ? 68 : 48;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.profile.maxDpr));
    this.renderer.setSize(width, height, false);
  };
  handleVisibilityChange = () => {
    this.isPaused = document.hidden;
    if (!this.isPaused && !this.contextLost && !this.rafId && !this.reducedMotion) {
      this.clock.getDelta(); this.loop();
    }
  };
  handleContextLost = event => {
    event.preventDefault(); this.contextLost = true; this.stop();
    document.getElementById('context-lost-banner')?.classList.remove('hidden');
  };
  handleContextRestored = () => {
    this.contextLost = false;
    document.getElementById('context-lost-banner')?.classList.add('hidden');
    this.handleResize(); this.start();
  };
  handlePointerDown = e => { this.pointerDownPos = { x: e.clientX, y: e.clientY }; };
  handlePointerCancel = () => { this.pointerDownPos = null; };
  handlePointerUp = e => {
    if (this.contextLost || !this.pointerDownPos) return;
    const distance = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    this.pointerDownPos = null;
    if (distance > 6) return;
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.arena.hotspotMeshes, false);
    if (!hits.length) return;
    const spot = (this.config.hotspots || []).find(h => h.id === hits[0].object.userData?.hotspotId);
    if (!spot) return;
    if (spot.cameraPosition && spot.cameraTarget) this.cameraRig.glideTo(spot.cameraPosition, spot.cameraTarget);
    this.onHotspotSelect?.(spot);
  };
  bindEvents() {
    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);
    this.canvas.style.touchAction = 'pan-y';
    this.canvas.addEventListener('pointerdown', this.handlePointerDown, { passive: true });
    this.canvas.addEventListener('pointerup', this.handlePointerUp, { passive: true });
    this.canvas.addEventListener('pointercancel', this.handlePointerCancel, { passive: true });
  }
  focusCameraPreset(id) { this.cameraRig.focusPreset(id); }
  start() {
    if (this.rafId || this.contextLost) return;
    if (this.reducedMotion) {
      this.renderer.render(this.scene, this.camera);
      if (!this.hasRenderedIntro) { this.hasRenderedIntro = true; this.onReady?.(); }
      return;
    }
    this.loop();
  }
  stop() {
    if (this.rafId) { cancelAnimationFrame(this.rafId); this.rafId = null; }
  }
  loop = () => {
    if (this.isPaused || this.contextLost) { this.rafId = null; return; }
    this.rafId = requestAnimationFrame(this.loop);
    try {
      const delta = this.clock.getDelta(), elapsed = this.clock.elapsedTime;
      this.arena.update(elapsed, delta);
      this.cameraRig.update(delta);
      this.renderer.render(this.scene, this.camera);
      if (!this.hasRenderedIntro) { this.hasRenderedIntro = true; this.onReady?.(); }
    } catch (error) {
      console.error('[BNAVAT] 3D render/update failed; animation paused for diagnosis.', error);
      this.stop();
    }
  };
  dispose() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    this.canvas.removeEventListener('pointerup', this.handlePointerUp);
    this.canvas.removeEventListener('pointercancel', this.handlePointerCancel);
    this.cameraRig.dispose(); this.arena.dispose(); this.materials.dispose();
    this.lightingGroup?.traverse(light => light.shadow?.map?.dispose());
    this.scene.remove(this.lightingGroup);
    this.renderer.dispose();
  }
}
