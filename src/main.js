import { CONFIG } from '../config.js';
import { hydrateDom } from './ui/domHydrator.js';

let sceneManager = null;
let uiController = null;

function finishPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('is-done');
    window.setTimeout(() => preloader.remove(), 260);
  }
}
function initializeInteractions() {
  import('./ui/interactions.js').then(({ initInteractions }) => {
    uiController = initInteractions(CONFIG, sceneManager);
  }).catch((error) => console.warn('[BNAVAT] Interaction enhancement unavailable.', error));
}
function initializeArena() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  import('./scene/SceneManager.js').then(({ SceneManager }) => {
    sceneManager = new SceneManager(canvas, CONFIG, (spot) => uiController?.openHotspotDrawer(spot));
    uiController?.setSceneManager?.(sceneManager);
    const restoreBtn = document.getElementById('restore-context-btn');
    if (restoreBtn) restoreBtn.addEventListener('click', () => {
      try { sceneManager?.handleContextRestored(); }
      catch (error) { console.warn('[BNAVAT] WebGL restore failed.', error); }
    });
  }).catch((error) => console.warn('[BNAVAT] 3D arena unavailable; HTML experience remains active.', error));
}
function boot() {
  try { hydrateDom(CONFIG); }
  catch (error) { console.warn('[BNAVAT] DOM hydration partially failed.', error); }
  finishPreloader();
  initializeInteractions();
  const idle = window.requestIdleCallback || ((callback) => window.setTimeout(callback, 80));
  idle(() => initializeArena(), { timeout: 1200 });
  window.addEventListener('beforeunload', () => {
    try { sceneManager?.dispose(); } catch (error) { console.warn('[BNAVAT] Scene cleanup failed.', error); }
  }, { once: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
