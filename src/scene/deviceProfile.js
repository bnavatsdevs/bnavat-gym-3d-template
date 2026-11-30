export function getDeviceProfile() {
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const width = window.innerWidth;
  const compactViewport = width <= 1024;
  if (compactViewport || cores <= 2 || memory <= 2) {
    return { tier: 'balanced', maxDpr: 1.5, shadowMapSize: 1024, moteCount: isTouch ? 24 : 36 };
  }
  if (width < 1440 || cores <= 6 || (isTouch && memory <= 4)) {
    return { tier: 'balanced', maxDpr: 1.5, shadowMapSize: 1024, moteCount: 64 };
  }
  return { tier: 'high', maxDpr: 1.75, shadowMapSize: 1536, moteCount: 90 };
}
