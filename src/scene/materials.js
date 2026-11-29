import * as THREE from 'three';

function createRubberTexture(voltHex = '#FF5A1F') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#14161a';
  ctx.fillRect(0, 0, 512, 512);

  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 6500; i += 1) {
    const x = Math.floor(rand() * 512);
    const y = Math.floor(rand() * 512);
    const r = rand();
    if (r > 0.965) {
      ctx.fillStyle = voltHex;
      ctx.fillRect(x, y, 2, 2);
    } else if (r > 0.5) {
      ctx.fillStyle = 'rgba(255,255,255,0.035)';
      ctx.fillRect(x, y, 2, 2);
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.fillRect(x, y, 2, 2);
    }
  }

  ctx.strokeStyle = 'rgba(232, 234, 237, 0.08)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 496, 496);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createArenaMaterials(theme = {}) {
  const voltColor = theme.voltAccent || '#FF5A1F';
  const steelColor = theme.steelAccent || '#E8EAED';
  const rubberTex = createRubberTexture(voltColor);

  const floorArena = new THREE.MeshStandardMaterial({
    color: 0x101216,
    roughness: 0.78,
    metalness: 0.15,
  });

  const liftingRubber = new THREE.MeshStandardMaterial({
    map: rubberTex,
    roughness: 0.82,
    metalness: 0.12,
  });

  const rackSteel = new THREE.MeshStandardMaterial({
    color: 0x1b1f26,
    roughness: 0.34,
    metalness: 0.84,
  });

  const brushedSteel = new THREE.MeshStandardMaterial({
    color: steelColor,
    roughness: 0.24,
    metalness: 0.92,
  });

  const bumperBlack = new THREE.MeshStandardMaterial({
    color: 0x15171b,
    roughness: 0.68,
    metalness: 0.2,
  });

  const bumperVolt = new THREE.MeshStandardMaterial({
    color: voltColor,
    roughness: 0.42,
    metalness: 0.35,
  });

  const ledBar = new THREE.MeshStandardMaterial({
    color: 0xfff5eb,
    emissive: new THREE.Color(0xffe8d2),
    emissiveIntensity: 1.55,
    roughness: 0.2,
    metalness: 0.1,
  });

  const voltBeacon = new THREE.MeshStandardMaterial({
    color: voltColor,
    emissive: new THREE.Color(voltColor),
    emissiveIntensity: 1.35,
    roughness: 0.25,
    metalness: 0.4,
  });

  return {
    floorArena,
    liftingRubber,
    rackSteel,
    brushedSteel,
    bumperBlack,
    bumperVolt,
    ledBar,
    voltBeacon,
    dispose() {
      rubberTex.dispose();
      [
        floorArena,
        liftingRubber,
        rackSteel,
        brushedSteel,
        bumperBlack,
        bumperVolt,
        ledBar,
        voltBeacon,
      ].forEach((m) => m.dispose());
    },
  };
}

