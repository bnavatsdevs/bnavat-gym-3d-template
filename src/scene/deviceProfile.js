export function getDeviceProfile() {
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const width = window.innerWidth;

  if (width < 640 || cores <= 2 || memory <= 2) {
    return {
      tier: 'low',
      maxDpr: 1.25,
      shadowMapSize: 1024,
      moteCount: isTouch ? 24 : 36,
    };
  }

  if (width < 1100 || cores <= 6 || (isTouch && memory <= 4)) {
    return {
      tier: 'balanced',
      maxDpr: 1.75,
      shadowMapSize: 1536,
      moteCount: 64,
    };
  }

  return {
    tier: 'high',
    maxDpr: 2,
    shadowMapSize: 2048,
    moteCount: 110,
  };
}

