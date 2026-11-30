import { renderPrograms } from './domHydrator.js';
import { buildWhatsAppUrl, createTrialPassMessage } from './whatsapp.js';

function getTodayIsoDate() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export function initInteractions(config, sceneManager) {
  let activeHotspot = null;
  let activeSceneManager = sceneManager;

  const drawer = document.getElementById('hotspot-drawer');
  const drawerCode = document.getElementById('drawer-code');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerSummary = document.getElementById('drawer-summary');
  const drawerSpecs = document.getElementById('drawer-specs');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerBookBtn = document.getElementById('drawer-book-btn');

  function openHotspotDrawer(spot) {
    if (!drawer || !spot) return;
    activeHotspot = spot;
    if (drawerCode) drawerCode.textContent = spot.code || 'ZONE';
    if (drawerTitle) drawerTitle.textContent = spot.title || '';
    if (drawerSummary) drawerSummary.textContent = spot.summary || '';
    if (drawerSpecs && Array.isArray(spot.specs)) {
      drawerSpecs.innerHTML = spot.specs.map((s) => `<li>${s}</li>`).join('');
    }
    drawer.classList.remove('hidden');
  }

  function closeHotspotDrawer() {
    if (!drawer) return;
    activeHotspot = null;
    drawer.classList.add('hidden');
  }

  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', closeHotspotDrawer);
  }

  if (drawerBookBtn) {
    drawerBookBtn.addEventListener('click', () => {
      const zoneLabel = activeHotspot ? activeHotspot.title : 'Strength Floor';
      const url = buildWhatsAppUrl(
        config.whatsappNumber,
        `Hi ${config.clubName}, I explored "${zoneLabel}" in 3D and want to book a coached floor trial.`
      );
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.classList.contains('hidden')) {
      closeHotspotDrawer();
    }
  });

  // Camera Preset Switcher
  const cameraPresetsEl = document.getElementById('camera-presets');
  if (cameraPresetsEl) {
    cameraPresetsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-preset-id]');
      if (!btn) return;
      const presetId = btn.getAttribute('data-preset-id');
      cameraPresetsEl.querySelectorAll('.cam-btn').forEach((el) => {
        el.classList.toggle('is-active', el === btn);
      });
      if (activeSceneManager) {
        activeSceneManager.focusCameraPreset(presetId);
      }
    });
  }

  // Program Filter Tabs
  const tabsEl = document.getElementById('program-tabs');
  if (tabsEl) {
    tabsEl.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-category]');
      if (!tab) return;
      const categoryId = tab.getAttribute('data-category');
      tabsEl.querySelectorAll('.tab-btn').forEach((el) => {
        const isSelected = el === tab;
        el.classList.toggle('is-active', isSelected);
        el.setAttribute('aria-selected', String(isSelected));
      });
      renderPrograms(config, categoryId);
    });
  }

  // FAQ Accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const icon = trigger.querySelector('.faq-icon');

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('hidden', expanded);
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  }

  // Trial Pass Form Default Date & WhatsApp Builder
  const dateInput = document.getElementById('start-date');
  if (dateInput) {
    const today = getTodayIsoDate();
    dateInput.min = today;
    if (!dateInput.value) dateInput.value = today;
  }

  const trialForm = document.getElementById('trial-form');
  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(trialForm);
      const payload = {
        memberName: formData.get('memberName') || 'Guest Athlete',
        startDate: formData.get('startDate') || getTodayIsoDate(),
        fitnessGoal: formData.get('fitnessGoal') || 'Strength & Muscle',
        preferredSlot: formData.get('preferredSlot') || 'Morning',
      };
      const waUrl = buildWhatsAppUrl(
        config.whatsappNumber,
        createTrialPassMessage(config.clubName, payload)
      );
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  return {
    openHotspotDrawer,
    closeHotspotDrawer,
    setSceneManager(manager) { activeSceneManager = manager; },
  };
}

