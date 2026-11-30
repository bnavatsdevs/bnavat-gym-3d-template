import { CONFIG } from '../config.js';

const PRELOADER_MAX_MS = 2500;
let preloaderFinished = false;

function setPreloaderProgress(pct) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  const bar = document.getElementById('preloader-bar');
  const label = document.getElementById('preloader-pct');
  const track = document.querySelector('.preloader-track');
  if (bar) bar.style.width = `${clamped}%`;
  if (label) label.textContent = `${clamped}%`;
  if (track) track.setAttribute('aria-valuenow', String(clamped));
}

function finishPreloader() {
  if (preloaderFinished) return;
  preloaderFinished = true;
  setPreloaderProgress(100);
  const preloader = document.getElementById('preloader');
  if (preloader) {
    // Add the completion class immediately; CSS handles the short fade.
    preloader.classList.add('is-done');
  }
}

async function bootstrap() {
  // The safety timer starts as soon as DOM-ready bootstrap begins and is
  // independent of WebGL, hydration, and interaction module completion.
  const safetyTimer = window.setTimeout(finishPreloader, PRELOADER_MAX_MS);
  let sceneManager = null;
  let uiController = null;

  setPreloaderProgress(12);

  // Hydration is independent: a bad content renderer must not block the page.
  try {
    const { hydrateDom } = await import('./ui/domHydrator.js');
    hydrateDom(CONFIG);
  } catch (error) {
    console.warn('[BNAVAT] DOM hydration skipped; static page remains available.', error);
  }
  setPreloaderProgress(42);

  // WebGL is progressive enhancement. Import and construction are both guarded.
  const canvas = document.getElementById('hero-canvas');
  if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try {
      const { SceneManager } = await import('./scene/SceneManager.js');
      sceneManager = new SceneManager(canvas, CONFIG, (spot) => {
        if (uiController) uiController.openHotspotDrawer(spot);
      });
    } catch (error) {
      console.warn('[BNAVAT] 3D arena unavailable; continuing with the page.', error);
      sceneManager = null;
    }
  }
  setPreloaderProgress(72);

  // Interactions must remain available even when WebGL fails.
  try {
    const { initInteractions } = await import('./ui/interactions.js');
    uiController = initInteractions(CONFIG, sceneManager);
  } catch (error) {
    console.warn('[BNAVAT] Some interactive controls could not initialize.', error);
  }
  setPreloaderProgress(90);

  const restoreBtn = document.getElementById('restore-context-btn');
  if (restoreBtn && sceneManager) {
    restoreBtn.addEventListener('click', () => {
      try {
        sceneManager.handleContextRestored();
      } catch (error) {
        console.warn('[BNAVAT] WebGL context restore failed.', error);
      }
    });
  }

  window.addEventListener('beforeunload', () => {
    try {
      if (sceneManager) sceneManager.dispose();
    } catch (error) {
      console.warn('[BNAVAT] Scene cleanup encountered an issue.', error);
    }
  }, { once: true });

  window.clearTimeout(safetyTimer);
  finishPreloader();
}

function startWhenDomReady() {
  // A second independent guard protects against a stalled async import.
  window.setTimeout(finishPreloader, PRELOADER_MAX_MS);
  bootstrap().catch((error) => {
    console.warn('[BNAVAT] Bootstrap recovered from an unexpected error.', error);
    finishPreloader();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startWhenDomReady, { once: true });
} else {
  startWhenDomReady();
}
