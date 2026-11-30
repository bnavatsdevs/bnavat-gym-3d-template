import * as THREE from 'three';

function createRubberTexture(voltHex = '#FF5A1F') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d', { alpha: false });
  const image = ctx.createImageData(size, size);
  const pixels = image.data;
  const volt = Number.parseInt(voltHex.replace('#', ''), 16);
  const vr = (volt >> 16) & 255, vg = (volt >> 8) & 255, vb = volt & 255;
  let seed = 4219;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < size * size; i += 1) {
    const n = rand(), offset = i * 4;
    if (n > 0.994) { pixels[offset] = vr; pixels[offset + 1] = vg; pixels[offset + 2] = vb; }
    else { const shade = n > 0.5 ? 24 + Math.floor(rand() * 8) : 12 + Math.floor(rand() * 8); pixels[offset] = shade; pixels[offset + 1] = shade + 1; pixels[offset + 2] = shade + 3; }
    pixels[offset + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  ctx.strokeStyle = 'rgba(232,234,237,0.08)'; ctx.lineWidth = 1; ctx.strokeRect(4, 4, size - 8, size - 8);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3); tex.colorSpace = THREE.SRGBColorSpace;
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

  const ceramic = new THREE.MeshStandardMaterial({ color: steelColor, roughness: 0.78, metalness: 0.08 });
  const wallConcrete = new THREE.MeshStandardMaterial({ color: 0x252a31, roughness: 0.88, metalness: 0.08 });
  const turfGreen = new THREE.MeshStandardMaterial({ color: 0x182d28, roughness: 0.96, metalness: 0.02 });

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
    ceramic,
    wallConcrete,
    turfGreen,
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
        ceramic,
        wallConcrete,
        turfGreen,
      ].forEach((m) => m.dispose());
    },
  };
}

