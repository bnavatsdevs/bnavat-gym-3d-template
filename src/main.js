import { CONFIG } from '../config.js';
import { hydrateDom } from './ui/domHydrator.js';

let sceneManager = null;
let uiController = null;
let booted = false;
let progressTimer = null;
let progressValue = 0;

function setProgress(value) {
  const pct = document.getElementById('preloader-pct');
  const bar = document.getElementById('preloader-bar');
  const track = document.querySelector('.preloader-track');
  const next = Math.max(progressValue, Math.max(0, Math.min(100, Math.round(value))));
  progressValue = next;
  if (pct) pct.textContent = `${next}%`;
  if (bar) bar.style.width = `${next}%`;
  if (track) track.setAttribute('aria-valuenow', String(next));
}
function finishPreloader() {
  if(progressTimer){window.clearInterval(progressTimer);progressTimer=null;}
  setProgress(100);
  const preloader = document.getElementById('preloader');
  if (preloader) {
    preloader.classList.add('is-done');
    window.setTimeout(() => preloader.remove(), 420);
  }
}
function initializeInteractions() {
  import('./ui/interactions.js').then(({ initInteractions }) => {
    uiController = initInteractions(CONFIG, sceneManager);
    if (sceneManager) uiController.setSceneManager?.(sceneManager);
  }).catch((error) => console.warn('[BNAVAT] Interaction enhancement unavailable.', error));
}
function initializeArena() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) {
    console.error('[BNAVAT] 3D arena canvas is missing from the hero.');
    finishPreloader();
    return;
  }
  // The stage has a real layout box before WebGL is created; never initialize
  // the renderer against a collapsed canvas.
  const stage = canvas.closest('.arena-stage');
  if (stage) {
    const rect = stage.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) {
      console.warn('[BNAVAT] Arena stage has no layout size; retrying after layout.');
      requestAnimationFrame(initializeArena);
      return;
    }
  }
  import('./scene/SceneManager.js').then(({ SceneManager }) => {
    try {
      setProgress(72);
      sceneManager = new SceneManager(
        canvas,
        CONFIG,
        (spot) => uiController?.openHotspotDrawer(spot),
        { onReady: finishPreloader }
      );
      uiController?.setSceneManager?.(sceneManager);
      const restoreBtn = document.getElementById('restore-context-btn');
      if (restoreBtn) restoreBtn.addEventListener('click', () => {
        try { sceneManager?.handleContextRestored(); }
        catch (error) { console.warn('[BNAVAT] WebGL restore failed.', error); }
      });
    } catch (error) {
      console.error('[BNAVAT] Unable to initialize the 3D gym arena.', error);
      finishPreloader();
    }
  }).catch((error) => {
    console.error('[BNAVAT] Three.js could not be loaded; arena startup failed.', error);
    finishPreloader();
  });
}
function boot() {
  if (booted) return;
  booted = true;
  try { hydrateDom(CONFIG); }
  catch (error) { console.warn('[BNAVAT] DOM hydration partially failed.', error); }
  setProgress(0);
  progressTimer=window.setInterval(()=>{if(progressValue>=88){window.clearInterval(progressTimer);progressTimer=null;return;}setProgress(Math.min(88,progressValue+8));},85);
  initializeInteractions();
  // Start loading Three.js immediately after DOM hydration, not during idle time.
  requestAnimationFrame(() => initializeArena());
  // A transparent safety fallback prevents a broken GPU/blocked CDN from leaving
  // the small progress indicator on screen indefinitely.
  window.setTimeout(() => {
    const preloader = document.getElementById('preloader');
    if (preloader && !preloader.classList.contains('is-done')) finishPreloader();
  }, 2800);
  window.addEventListener('beforeunload', () => {
    try { sceneManager?.dispose(); }
    catch (error) { console.warn('[BNAVAT] Scene cleanup failed.', error); }
  }, { once: true });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
else boot();
