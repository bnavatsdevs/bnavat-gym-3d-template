import { CONFIG } from '../config.js';
import { hydrateDom } from './ui/domHydrator.js';
import { initInteractions } from './ui/interactions.js';
import { SceneManager } from './scene/SceneManager.js';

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
  setPreloaderProgress(100);
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.setTimeout(() => {
    preloader.classList.add('is-done');
  }, 180);
}

function bootstrap() {
  setPreloaderProgress(22);
  hydrateDom(CONFIG);
  setPreloaderProgress(55);

  let uiController = null;
  let sceneManager = null;

  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    try {
      sceneManager = new SceneManager(canvas, CONFIG, (spot) => {
        if (uiController) uiController.openHotspotDrawer(spot);
      });
      setPreloaderProgress(85);
    } catch (err) {
      console.error('3D scene initialization notice:', err);
      setPreloaderProgress(85);
    }
  }

  uiController = initInteractions(CONFIG, sceneManager);

  const restoreBtn = document.getElementById('restore-context-btn');
  if (restoreBtn && sceneManager) {
    restoreBtn.addEventListener('click', () => {
      sceneManager.handleContextRestored();
    });
  }

  window.addEventListener('beforeunload', () => {
    if (sceneManager) sceneManager.dispose();
  });

  finishPreloader();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}

