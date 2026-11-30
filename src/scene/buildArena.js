import * as THREE from 'three';

const v = (x, y, z) => new THREE.Vector3(x, y, z);

function box(parent, material, size, position, castShadow = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function cylinder(parent, material, radiusTop, radiusBottom, height, position, radial = 16) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radial), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function makeRack(materials, position) {
  const g = new THREE.Group();
  g.position.set(...position);
  const xs = [-0.58, 0.58], zs = [-0.5, 0.5];
  xs.forEach(x => zs.forEach(z => {
    box(g, materials.rackSteel, [0.075, 2.15, 0.075], [x, 1.075, z]);
    box(g, materials.brushedSteel, [0.15, 0.035, 0.15], [x, 0.025, z]);
  }));
  xs.forEach(x => box(g, materials.rackSteel, [0.075, 0.075, 1.08], [x, 2.12, 0]));
  zs.forEach(z => box(g, materials.rackSteel, [1.23, 0.075, 0.075], [0, 2.12, z]));
  const pullup = cylinder(g, materials.brushedSteel, 0.025, 0.025, 1.1, [0, 2.1, 0.5], 20);
  pullup.rotation.z = Math.PI / 2;
  [-0.58, 0.58].forEach(x => box(g, materials.bumperVolt, [0.12, 0.09, 0.15], [x, 1.22, 0.52]));
  const bar = cylinder(g, materials.brushedSteel, 0.018, 0.018, 1.95, [0, 1.28, 0.5], 20);
  bar.rotation.z = Math.PI / 2;
  [-0.87, 0.87].forEach(x => {
    const plate = cylinder(g, materials.bumperBlack, 0.19, 0.19, 0.055, [x, 1.28, 0.5], 32);
    plate.rotation.z = Math.PI / 2;
    const collar = cylinder(g, materials.bumperVolt, 0.07, 0.07, 0.035, [x * 0.83, 1.28, 0.5], 20);
    collar.rotation.z = Math.PI / 2;
  });
  return g;
}
function makeBench(materials, position) {
  const g = new THREE.Group(); g.position.set(...position);
  box(g, materials.rackSteel, [0.12, 0.58, 0.12], [0, 0.29, 0]);
  box(g, materials.rackSteel, [0.12, 0.48, 0.12], [0, 0.24, 0.68]);
  box(g, materials.rackSteel, [0.16, 0.08, 0.9], [0, 0.55, 0.32]);
  box(g, materials.liftingRubber, [0.48, 0.13, 0.72], [0, 0.68, 0.28]);
  box(g, materials.liftingRubber, [0.48, 0.13, 0.34], [0, 0.68, -0.32]);
  [-0.63, 0.63].forEach(x => {
    box(g, materials.rackSteel, [0.08, 0.92, 0.08], [x, 0.46, -0.48]);
    box(g, materials.brushedSteel, [0.14, 0.07, 0.12], [x, 0.94, -0.48]);
  });
  const bar = cylinder(g, materials.brushedSteel, 0.018, 0.018, 1.65, [0, 0.98, -0.48], 20); bar.rotation.z = Math.PI / 2;
  [-0.73, 0.73].forEach(x => { const p = cylinder(g, materials.bumperBlack, 0.16, 0.16, 0.06, [x, 0.98, -0.48], 28); p.rotation.z = Math.PI / 2; });
  return g;
}
function makeReception(materials) {
  const g = new THREE.Group(); g.position.set(-2.6, 0, 1.8);
  box(g, materials.rackSteel, [1.65, 0.78, 0.62], [0, 0.39, 0]);
  box(g, materials.brushedSteel, [1.72, 0.07, 0.68], [0, 0.81, 0]);
  box(g, materials.bumperVolt, [1.66, 0.045, 0.035], [0, 0.61, 0.32]);
  box(g, materials.ceramic, [0.85, 0.045, 0.38], [0, 0.87, -0.08]);
  box(g, materials.ledBar, [0.7, 0.018, 0.025], [0, 0.9, 0.13], false);
  [-0.92, 0.92].forEach(x => {
    cylinder(g, materials.brushedSteel, 0.07, 0.09, 0.82, [x, 0.41, 0.78]);
    cylinder(g, materials.bumperVolt, 0.1, 0.1, 0.045, [x, 0.84, 0.78]);
  });
  const gate = box(g, materials.rackSteel, [1.25, 0.035, 0.045], [0, 0.72, 0.78]); gate.rotation.y = 0.04;
  return g;
}
function makeCardioRow(materials) {
  const g = new THREE.Group(); g.position.set(0.35, 0, -2.2);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Group(); m.position.x = (i - 1) * 1.45;
    box(m, materials.rackSteel, [0.78, 0.14, 1.42], [0, 0.18, 0.05]);
    box(m, materials.liftingRubber, [0.64, 0.045, 1.12], [0, 0.27, 0.12]);
    box(m, materials.rackSteel, [0.075, 0.92, 0.075], [0, 0.72, -0.53]);
    box(m, materials.brushedSteel, [0.58, 0.07, 0.12], [0, 1.2, -0.53]);
    box(m, materials.ledBar, [0.34, 0.018, 0.025], [0, 1.25, -0.53], false);
    const handle = cylinder(m, materials.brushedSteel, 0.025, 0.025, 0.75, [0, 0.54, -0.38], 12); handle.rotation.z = Math.PI / 2;
    g.add(m);
  }
  box(g, materials.brushedSteel, [4.55, 0.025, 1.55], [0, 0.035, 0], false);
  return g;
}
function makeDeadlift(materials) {
  const g = new THREE.Group(); g.position.set(-1.5, 0, 0.1);
  box(g, materials.liftingRubber, [1.75, 0.085, 1.55], [0, 0.045, 0]);
  [[-0.84, 0.09, 0], [0.84, 0.09, 0]].forEach(p => box(g, materials.brushedSteel, [0.045, 0.035, 1.52], p, false));
  const bar = cylinder(g, materials.brushedSteel, 0.022, 0.022, 2.05, [0, 0.28, 0.28], 24); bar.rotation.z = Math.PI / 2;
  [-0.82, 0.82].forEach((x, i) => {
    const plate = cylinder(g, i ? materials.bumperVolt : materials.bumperBlack, 0.27, 0.27, 0.09, [x, 0.28, 0.28], 36); plate.rotation.z = Math.PI / 2;
    const inner = cylinder(g, materials.bumperBlack, 0.19, 0.19, 0.035, [x * 0.91, 0.28, 0.28], 32); inner.rotation.z = Math.PI / 2;
  });
  return g;
}
function makeDumbbellsAndCable(materials) {
  const g = new THREE.Group(); g.position.set(2.55, 0, 0.85);
  box(g, materials.rackSteel, [1.35, 0.07, 0.42], [0, 0.54, 0]);
  [-0.17, 0.17].forEach(z => box(g, materials.brushedSteel, [1.38, 0.045, 0.055], [0, 0.63, z]));
  [-0.52, 0.52].forEach(x => box(g, materials.rackSteel, [0.07, 0.55, 0.4], [x, 0.28, 0]));
  for (let i = 0; i < 4; i++) {
    const x = -0.42 + i * 0.28;
    const handle = cylinder(g, materials.brushedSteel, 0.018, 0.018, 0.22, [x, 0.72, 0], 12); handle.rotation.z = Math.PI / 2;
    [-0.13, 0.13].forEach(dx => { const w = cylinder(g, i % 2 ? materials.bumperVolt : materials.bumperBlack, 0.09, 0.09, 0.07, [x + dx, 0.72, 0], 16); w.rotation.z = Math.PI / 2; });
  }
  const tower = new THREE.Group(); tower.position.set(0, 0, -0.75);
  [-0.65, 0.65].forEach(x => {
    box(tower, materials.rackSteel, [0.11, 2.05, 0.12], [x, 1.03, 0]);
    box(tower, materials.brushedSteel, [0.18, 0.09, 0.18], [x, 2.08, 0]);
    box(tower, materials.bumperBlack, [0.16, 0.62, 0.2], [x, 0.42, 0]);
    const pulley = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 8, 20), materials.brushedSteel); pulley.position.set(x, 1.83, 0.08); tower.add(pulley);
    const cable = cylinder(tower, materials.brushedSteel, 0.009, 0.009, 0.92, [x, 1.25, 0.12], 8);
    const grip = cylinder(tower, materials.bumperVolt, 0.025, 0.025, 0.34, [x, 0.82, 0.18], 12); grip.rotation.z = Math.PI / 2;
  });
  box(tower, materials.rackSteel, [1.42, 0.1, 0.14], [0, 2.08, 0]);
  g.add(tower);
  return g;
}
function makeFigure(materials, variant) {
  const actor = new THREE.Group();
  const dark = materials.rackSteel, light = materials.ceramic;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.23, 0.55, 10), variant === 1 ? light : dark);
  torso.position.y = 1.12; torso.castShadow = true; actor.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), variant === 1 ? dark : light);
  head.position.y = 1.53; head.castShadow = true; actor.add(head);
  const accent = box(actor, materials.bumperVolt, [0.22, 0.07, 0.035], [0, 1.18, 0.19], false);
  const limbs = [];
  [-1, 1].forEach(side => {
    const arm = new THREE.Group(); arm.position.set(side * 0.22, 1.34, 0);
    const upper = cylinder(arm, dark, 0.055, 0.07, 0.38, [0, -0.19, 0], 10);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), light); hand.position.y = -0.4; arm.add(hand); actor.add(arm);
    limbs.push({ pivot: arm, phase: side * Math.PI });
    const leg = new THREE.Group(); leg.position.set(side * 0.105, 0.84, 0);
    cylinder(leg, variant === 1 ? light : dark, 0.06, 0.075, 0.43, [0, -0.22, 0], 10);
    box(leg, dark, [0.13, 0.07, 0.23], [0, -0.45, 0.055], false); actor.add(leg);
    limbs.push({ pivot: leg, phase: side * Math.PI + Math.PI });
  });
  actor.userData.limbs = limbs;
  return actor;
}
function makeWalkers(root, materials) {
  const route = [[-3.6, 0.85], [-2.0, -0.9], [0.6, -1.35], [2.0, 0.15], [1.6, 2.75], [-1.1, 2.85], [-3.65, 2.1]].map(([x,z]) => v(x,0,z));
  const walkers = [];
  for (let i = 0; i < 3; i++) {
    const actor = makeFigure(materials, i);
    actor.scale.setScalar(i === 0 ? 0.94 : 0.88);
    root.add(actor);
    walkers.push({ actor, segment: i * 2, t: i * 0.28, speed: 0.42 + i * 0.035 });
  }
  return { route, walkers };
}
function makeArchitecture(root,materials){
  box(root,materials.wallConcrete,[9,2.55,.18],[0,1.275,-3.68]);box(root,materials.brushedSteel,[9,.055,.22],[0,2.57,-3.68],false);
  for(let x=-3.6;x<=3.61;x+=1.2){box(root,materials.rackSteel,[.045,2.35,.035],[x,1.28,-3.575],false);box(root,materials.ledBar,[.025,1.55,.025],[x+.12,1.72,-3.565],false);}
  [-4.42,4.42].forEach(x=>{box(root,materials.wallConcrete,[.16,1.55,7.2],[x,.775,0]);box(root,materials.brushedSteel,[.2,.055,7.2],[x,1.57,0],false);[-3.35,0,3.35].forEach(z=>{box(root,materials.rackSteel,[.12,2.75,.12],[x,1.375,z]);box(root,materials.ledBar,[.045,1.35,.045],[x*.985,2.05,z],false);});});
  [-3.45,3.45].forEach(x=>{box(root,materials.wallConcrete,[2.1,.72,.16],[x,.36,3.68]);box(root,materials.brushedSteel,[2.1,.045,.2],[x,.74,3.68],false);});
  // Entry portal frames the open front aperture without blocking the reception sightline.
  [-2.42,2.42].forEach(x=>{box(root,materials.rackSteel,[.11,2.55,.12],[x,1.275,3.48]);box(root,materials.ledBar,[.035,1.95,.035],[x,1.55,3.405],false);});
  box(root,materials.brushedSteel,[4.95,.11,.14],[0,2.58,3.48],false);
  box(root,materials.bumperVolt,[4.7,.025,.025],[0,2.515,3.395],false);
  [-3.15,-1.05,1.05,3.15].forEach(z=>{box(root,materials.rackSteel,[8.25,.07,.09],[0,3,z],false);box(root,materials.ledBar,[7.85,.035,.085],[0,2.94,z],false);});
  [-3.2,0,3.2].forEach(x=>box(root,materials.brushedSteel,[.045,.035,6.65],[x,2.88,0],false));
}
function makeFloorZones(root,materials){
 const lines=[[[-4.15,.014,-3.35],[8.3,.018,.035]],[[-4.15,.014,3.35],[8.3,.018,.035]],[[-4.15,.014,-3.35],[.035,.018,6.7]],[[4.15,.014,-3.35],[.035,.018,6.7]],[[-3.45,.016,-1.45],[2.4,.02,.035]],[[-3.45,.016,1.45],[2.4,.02,.035]],[[0,.016,-1.45],[2.4,.02,.035]],[[0,.016,1.45],[2.4,.02,.035]],[[2.45,.016,-1.35],[1.4,.02,.035]],[[2.45,.016,1.85],[1.4,.02,.035]]];
 lines.forEach(([p,s],i)=>box(root,i%3===0?materials.bumperVolt:materials.brushedSteel,s,p,false));
}

export function buildArenaScene(scene, materials, profile, hotspots = []) {
  const root = new THREE.Group();
  root.name = 'BNAVAT-Live-Gym-Arena';
  scene.add(root);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 7.5), materials.floorArena);
  floor.name = 'arena-floor-9x7.5m';
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  // Every zone is instantiated here and attached to the same live scene root.
  const reception = makeReception(materials);
  const deadlift = makeDeadlift(materials);
  const rack = makeRack(materials, [0.35, 0, -0.45]);
  const bench = makeBench(materials, [1.65, 0, -0.65]);
  const cardio = makeCardioRow(materials);
  const freeWeights = makeDumbbellsAndCable(materials);
  makeArchitecture(root, materials);
  makeFloorZones(root, materials);
  root.add(reception, deadlift, rack, bench, cardio, freeWeights);

  // Floor inlays make the circulation routes and training bays legible.
  box(root, materials.bumperVolt, [0.025, 0.012, 1.15], [-0.48, 0.018, 0.1], false);
  box(root, materials.brushedSteel, [0.025, 0.012, 1.2], [1.0, 0.018, -1.65], false);
  const walkers = makeWalkers(root, materials);

  const hotspotMeshes = [], hotspotRings = [];
  const hitGeo = new THREE.SphereGeometry(0.22, 14, 14);
  const coreGeo = new THREE.SphereGeometry(0.075, 16, 12);
  const ringGeo = new THREE.RingGeometry(0.13, 0.17, 24);
  const hitMaterial = new THREE.MeshBasicMaterial({ visible: false });
  hotspots.forEach((spot, index) => {
    const marker = new THREE.Group();
    marker.position.set(spot.position[0], spot.position[1], spot.position[2]);
    const core = new THREE.Mesh(coreGeo, materials.voltBeacon);
    const ring = new THREE.Mesh(ringGeo, materials.brushedSteel);
    ring.rotation.x = -Math.PI / 2;
    const hit = new THREE.Mesh(hitGeo, hitMaterial);
    hit.userData = { hotspotId: spot.id, index };
    marker.add(core, ring, hit);
    root.add(marker);
    hotspotMeshes.push(hit);
    hotspotRings.push({ ring, phase: index * 0.9 });
  });

  function update(elapsed, delta = 1 / 60) {
    const dt = Math.min(Math.max(delta, 0), 0.05);
    walkers.walkers.forEach(w => {
      const from = walkers.route[w.segment], to = walkers.route[(w.segment + 1) % walkers.route.length];
      w.t += w.speed * dt / Math.max(from.distanceTo(to), 0.001);
      if (w.t >= 1) { w.t -= 1; w.segment = (w.segment + 1) % walkers.route.length; }
      const a = walkers.route[w.segment], b = walkers.route[(w.segment + 1) % walkers.route.length];
      w.actor.position.lerpVectors(a, b, w.t);
      const yaw = Math.atan2(b.x - a.x, b.z - a.z);
      const turn = Math.atan2(Math.sin(yaw - w.actor.rotation.y), Math.cos(yaw - w.actor.rotation.y));
      w.actor.rotation.y += turn * (1 - Math.exp(-8 * dt));
      const phase = elapsed * 5 + w.segment * 1.4;
      w.actor.position.y = Math.abs(Math.sin(phase * 2)) * 0.035;
      w.actor.userData.limbs.forEach(({ pivot, phase: offset }) => { pivot.rotation.x = Math.sin(phase + offset) * 0.42; });
    });
    hotspotRings.forEach(({ ring, phase }) => ring.scale.setScalar(1 + 0.16 * Math.sin(elapsed * 3 + phase)));
  }

  function dispose() {
    const geometries = new Set(), localMaterials = new Set([hitMaterial]);
    root.traverse(object => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material?.userData?.arenaLocal) localMaterials.add(object.material);
    });
    geometries.forEach(g => g.dispose());
    localMaterials.forEach(m => m.dispose());
    scene.remove(root);
  }
  return { hotspotMeshes, update, dispose };
}
