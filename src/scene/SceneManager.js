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
    this.scene.fog = new THREE.FogExp2(config.theme?.obsidianBg || '#0B0C0E', 0.045);

    const width = Math.max(1, canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, canvas.clientHeight || window.innerHeight);

    this.camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 80);

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.profile.maxDpr));
    this.renderer.setSize(width, height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.setupLighting();

    this.materials = createArenaMaterials(config.theme);
    this.arena = buildArenaScene(this.scene, this.materials, this.profile, config.hotspots || []);
    this.cameraRig = createCameraRig(this.camera, canvas, config.cameraPresets || []);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this.clock = new THREE.Clock();
    this.rafId = null;
    this.isPaused = document.hidden;
    this.contextLost = false;

    this.bindEvents();
    this.start();
  }

  setupLighting() {
    // 1. Key Light: warm-white overhead directional light with soft PCF shadows
    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.75);
    keyLight.position.set(2.5, 8.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(this.profile.shadowMapSize, this.profile.shadowMapSize);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    const d = 7;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    this.scene.add(keyLight);

    // 2. Fill Light: cool slate hemisphere fill
    const hemiFill = new THREE.HemisphereLight(0x9aabc2, 0x111214, 1.25);
    this.scene.add(hemiFill);

    // 3. Rim Light: sharp volt-orange architectural rim light
    const rimLight = new THREE.DirectionalLight(
      new THREE.Color(this.config.theme?.voltAccent || '#FF5A1F'),
      2.1
    );
    rimLight.position.set(-4.8, 3.1, -3.6);
    this.scene.add(rimLight);
  }

  handleResize = () => {
    if (!this.canvas || !this.renderer || !this.camera) return;
    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    this.camera.aspect = width / height;
    this.camera.fov = width <= 1024 && height > width ? 76 : 48;
    this.camera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.profile.maxDpr));
    this.renderer.setSize(width, height, false);
  };

  handleVisibilityChange = () => {
    this.isPaused = document.hidden;
    if (!this.isPaused && !this.contextLost && !this.rafId && !this.reducedMotion) {
      this.clock.getDelta();
      this.loop();
    }
  };

  handleContextLost = (event) => {
    event.preventDefault();
    this.contextLost = true;
    this.stop();
    const banner = document.getElementById('context-lost-banner');
    if (banner) banner.classList.remove('hidden');
  };

  handleContextRestored = () => {
    this.contextLost = false;
    const banner = document.getElementById('context-lost-banner');
    if (banner) banner.classList.add('hidden');
    this.handleResize();
    this.start();
  };

  handlePointerDown = (e) => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  handlePointerCancel = () => {
    this.pointerDownPos = null;
  };

  handlePointerUp = (e) => {
    if (this.contextLost || !this.pointerDownPos) return;
    const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
    this.pointerDownPos = null;
    if (dist > 6) return;

    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.arena.hotspotMeshes, false);
    if (hits.length > 0) {
      const hotspotId = hits[0].object.userData?.hotspotId;
      const spot = (this.config.hotspots || []).find((h) => h.id === hotspotId);
      if (spot) {
        if (spot.cameraPosition && spot.cameraTarget) {
          this.cameraRig.glideTo(spot.cameraPosition, spot.cameraTarget);
        }
        if (typeof this.onHotspotSelect === 'function') {
          this.onHotspotSelect(spot);
        }
      }
    }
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

  focusCameraPreset(presetId) {
    this.cameraRig.focusPreset(presetId);
  }

  start() {
    if (this.rafId || this.contextLost) return;
    if (this.reducedMotion) {
      // Respect reduced motion while still presenting a fully rendered static arena.
      try {
        this.renderer.render(this.scene, this.camera);
        if (!this.hasRenderedIntro) {
          this.hasRenderedIntro = true;
          this.onReady?.();
        }
      } catch (error) {
        console.warn('[BNAVAT] Static arena render failed.', error);
      }
      return;
    }
    this.loop();
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  loop = () => {
    if (this.isPaused || this.contextLost) {
      this.rafId = null;
      return;
    }
    this.rafId = requestAnimationFrame(this.loop);
    try {
      const delta = this.clock.getDelta();
      const elapsed = this.clock.elapsedTime;
      this.arena.update(elapsed, delta);
      this.cameraRig.update(delta);
      this.renderer.render(this.scene, this.camera);
      if (!this.hasRenderedIntro) {
        this.hasRenderedIntro = true;
        this.onReady?.();
      }
    } catch (error) {
      // A GPU/driver failure must not create an uncaught animation-loop error
      // or interfere with the HTML experience and trial form.
      console.warn('[BNAVAT] 3D render loop paused after a renderer error.', error);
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
    this.cameraRig.dispose();
    this.arena.dispose();
    this.materials.dispose();
    this.renderer.dispose();
  }
}

