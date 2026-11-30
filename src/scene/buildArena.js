import * as THREE from 'three';

function createCollarGeometry() {
  const points = [
    new THREE.Vector2(0.025, -0.03),
    new THREE.Vector2(0.052, -0.028),
    new THREE.Vector2(0.056, -0.015),
    new THREE.Vector2(0.048, 0.0),
    new THREE.Vector2(0.056, 0.015),
    new THREE.Vector2(0.052, 0.028),
    new THREE.Vector2(0.025, 0.03),
  ];
  const geo = new THREE.LatheGeometry(points, 24);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

function buildPowerRack(materials) {
  const rack = new THREE.Group();
  rack.position.set(0, 0.08, -0.45);

  const postGeo = new THREE.BoxGeometry(0.085, 2.35, 0.085);
  const xCoords = [-0.62, 0.62];
  const zCoords = [-0.58, 0.58];

  xCoords.forEach((x) => {
    zCoords.forEach((z) => {
      const post = new THREE.Mesh(postGeo, materials.rackSteel);
      post.position.set(x, 1.175, z);
      post.castShadow = true;
      post.receiveShadow = true;
      rack.add(post);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.02, 0.15), materials.brushedSteel);
      foot.position.set(x, 0.01, z);
      foot.receiveShadow = true;
      rack.add(foot);
    });
  });

  const topBeamZGeo = new THREE.BoxGeometry(0.085, 0.085, 1.245);
  xCoords.forEach((x) => {
    const beam = new THREE.Mesh(topBeamZGeo, materials.rackSteel);
    beam.position.set(x, 2.31, 0);
    beam.castShadow = true;
    rack.add(beam);
  });

  const topBeamXGeo = new THREE.BoxGeometry(1.325, 0.085, 0.085);
  zCoords.forEach((z) => {
    const beam = new THREE.Mesh(topBeamXGeo, materials.rackSteel);
    beam.position.set(0, 2.31, z);
    beam.castShadow = true;
    rack.add(beam);
  });

  const pullUpBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.16, 20), materials.brushedSteel);
  pullUpBar.rotation.z = Math.PI / 2;
  pullUpBar.position.set(0, 2.26, 0.58);
  pullUpBar.castShadow = true;
  rack.add(pullUpBar);

  const jCupGeo = new THREE.BoxGeometry(0.075, 0.11, 0.14);
  [-0.62, 0.62].forEach((x) => {
    const jCup = new THREE.Mesh(jCupGeo, materials.bumperVolt);
    jCup.position.set(x, 1.18, 0.64);
    jCup.castShadow = true;
    rack.add(jCup);
  });

  return rack;
}

function buildOlympicBarbell(materials) {
  const barGroup = new THREE.Group();
  barGroup.position.set(0, 1.23, 0.22);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2.2, 24), materials.brushedSteel);
  shaft.rotation.z = Math.PI / 2;
  shaft.castShadow = true;
  barGroup.add(shaft);

  // Fine steel knurl bands make the Olympic shaft read as a real training bar.
  const knurlGeo = new THREE.TorusGeometry(0.0175, 0.0018, 6, 12);
  [-0.25, -0.22, -0.19, -0.16, -0.13, 0.13, 0.16, 0.19, 0.22, 0.25].forEach((x) => {
    const knurl = new THREE.Mesh(knurlGeo, materials.bumperBlack);
    knurl.rotation.y = Math.PI / 2;
    knurl.position.x = x;
    barGroup.add(knurl);
  });

  const collarGeo = createCollarGeometry();
  const plateConfigs = [
    { x: 0.72, radius: 0.225, thickness: 0.042, mat: materials.bumperVolt },
    { x: 0.775, radius: 0.225, thickness: 0.042, mat: materials.bumperBlack },
    { x: 0.825, radius: 0.175, thickness: 0.032, mat: materials.bumperBlack },
    { x: -0.72, radius: 0.225, thickness: 0.042, mat: materials.bumperVolt },
    { x: -0.775, radius: 0.225, thickness: 0.042, mat: materials.bumperBlack },
    { x: -0.825, radius: 0.175, thickness: 0.032, mat: materials.bumperBlack },
  ];

  plateConfigs.forEach((p) => {
    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(p.radius, p.radius, p.thickness, 36),
      p.mat
    );
    plate.rotation.z = Math.PI / 2;
    plate.position.x = p.x;
    plate.castShadow = true;
    plate.receiveShadow = true;
    barGroup.add(plate);
  });

  [-0.68, 0.68, 0.86, -0.86].forEach((x) => {
    const collar = new THREE.Mesh(collarGeo, materials.brushedSteel);
    collar.position.x = x;
    collar.castShadow = true;
    barGroup.add(collar);
  });

  return barGroup;
}

function buildDumbbellRack(materials) {
  const dbGroup = new THREE.Group();
  dbGroup.position.set(1.55, 0, 1.05);
  dbGroup.rotation.y = -0.35;

  const frameMat = materials.rackSteel;
  const railGeo = new THREE.BoxGeometry(1.35, 0.045, 0.055);

  [-0.18, 0.18].forEach((z) => {
    const rail = new THREE.Mesh(railGeo, frameMat);
    rail.position.set(0, 0.56, z);
    rail.castShadow = true;
    rail.receiveShadow = true;
    dbGroup.add(rail);
  });

  const legGeo = new THREE.BoxGeometry(0.05, 0.58, 0.44);
  [-0.58, 0.58].forEach((x) => {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(x, 0.29, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    dbGroup.add(leg);
  });

  const handleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.14, 14);
  handleGeo.rotateZ(Math.PI / 2);
  const headGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.065, 6);
  headGeo.rotateZ(Math.PI / 2);

  [-0.36, 0.02, 0.38].forEach((x, idx) => {
    const pair = new THREE.Group();
    pair.position.set(x, 0.625, 0);

    const handle = new THREE.Mesh(handleGeo, materials.brushedSteel);
    handle.castShadow = true;
    pair.add(handle);

    const headMat = idx === 1 ? materials.bumperVolt : materials.bumperBlack;
    [-0.085, 0.085].forEach((hx) => {
      const h1 = new THREE.Mesh(headGeo, headMat);
      h1.position.x = hx;
      h1.castShadow = true;
      pair.add(h1);
    });

    dbGroup.add(pair);
  });

  return dbGroup;
}

function buildOverheadLights(materials) {
  const rig = new THREE.Group();
  rig.position.set(0, 3.65, 0);

  const barGeo = new THREE.BoxGeometry(2.4, 0.04, 0.09);
  [-1.1, 1.1].forEach((x) => {
    const bar = new THREE.Mesh(barGeo, materials.ledBar);
    bar.position.set(x, 0, -0.2);
    bar.rotation.y = Math.PI / 2;
    rig.add(bar);
  });

  return rig;
}


function buildBenchPress(materials) {
 const g=new THREE.Group();g.position.set(-2.65,0,.15);
 const box=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);};
 box(1.85,.09,.11,0,.82,0,materials.rackSteel);box(.82,.18,.34,0,.94,0,materials.liftingRubber);
 [-.82,.82].forEach(x=>{box(.34,.12,.34,x,.58,0,materials.rackSteel);box(.09,.78,.09,x,.39,0,materials.rackSteel);box(.16,.07,.2,x,.91,0,materials.brushedSteel);box(.09,.06,.32,x,1.12,0,materials.bumperVolt);});
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,2.15,20),materials.brushedSteel);bar.rotation.z=Math.PI/2;bar.position.set(0,1.2,0);bar.castShadow=true;g.add(bar);
 [-.91,.91].forEach(x=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.055,32),materials.bumperBlack);p.rotation.z=Math.PI/2;p.position.set(x,1.2,0);p.castShadow=true;g.add(p);});
 return g;
}
function buildCableCrossover(materials) {
 const g=new THREE.Group();g.position.set(2.65,0,-1.15);
 const box=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;g.add(m);};
 [-.82,.82].forEach(x=>{box(.12,2.55,.14,x,1.28,0,materials.rackSteel);box(.18,.12,.2,x,2.55,0,materials.brushedSteel);box(.12,1.05,.16,x,.65,0,materials.bumperBlack);for(let i=0;i<5;i++)box(.16,.075,.19,x,.28+i*.17,.02,materials.brushedSteel);const pulley=new THREE.Mesh(new THREE.TorusGeometry(.105,.025,8,20),materials.brushedSteel);pulley.position.set(x,2.35,.04);g.add(pulley);const cable=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.65,8),materials.brushedSteel);cable.position.set(x,1.48,.08);g.add(cable);const grip=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.32,12),materials.bumperVolt);grip.position.set(x,.55,.12);grip.rotation.z=Math.PI/2;g.add(grip);});
 box(1.8,.1,.16,0,.08,0,materials.rackSteel);box(1.8,.12,.16,0,2.62,0,materials.rackSteel);return g;
}
function buildConditioningZone(materials) {
 const g=new THREE.Group();g.position.set(2.55,0,1.0);
 const box=(w,h,d,x,y,z,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;g.add(m);};
 box(.72,.12,.82,0,.16,0,materials.rackSteel);box(.12,.48,.12,0,.43,-.22,materials.rackSteel);
 [-.18,.18].forEach(x=>box(.07,.52,.07,x,.45,-.22,materials.brushedSteel));
 box(.12,.035,2.1,0,.025,1.18,materials.bumperVolt);
 const wheelGeo=new THREE.TorusGeometry(.34,.035,10,28);[-.56,.56].forEach(x=>{const wheel=new THREE.Mesh(wheelGeo,materials.rackSteel);wheel.position.set(x,.42,2.55);g.add(wheel);});
 const frame=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,1.05,10),materials.brushedSteel);frame.position.set(0,.7,2.55);frame.rotation.z=-.55;g.add(frame);
 box(.48,.055,.24,0,1.15,2.15,materials.rackSteel);box(.42,.055,.12,0,.88,2.95,materials.liftingRubber);
 const fan=new THREE.Mesh(new THREE.TorusGeometry(.24,.035,8,24),materials.brushedSteel);fan.position.set(0,.72,2.55);g.add(fan);return g;
}
function buildLightBeams() {
 const g=new THREE.Group();const mat=new THREE.MeshBasicMaterial({color:0xff8a55,transparent:true,opacity:.07,depthWrite:false,side:THREE.DoubleSide});mat.userData.arenaLocal=true;
 [-2.4,0,2.4].forEach(x=>{const beam=new THREE.Mesh(new THREE.ConeGeometry(.72,3.1,24,1,true),mat);beam.position.set(x,3.25,-.8);beam.rotation.x=Math.PI;g.add(beam);});return g;
}


function addBox(group, material, size, position, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position); mesh.castShadow = options.castShadow !== false; mesh.receiveShadow = true;
  group.add(mesh); return mesh;
}
function buildReception(materials) {
  const g = new THREE.Group(); g.position.set(-5.05, 0, -3.55);
  addBox(g, materials.rackSteel, [2.5,.95,.78], [0,.48,0]);
  addBox(g, materials.brushedSteel, [2.56,.075,.84], [0,.98,0]);
  addBox(g, materials.bumperVolt, [2.48,.055,.035], [0,.77,.405]);
  addBox(g, materials.ceramic, [1.45,.06,.48], [0,1.03,-.08]);
  addBox(g, materials.ledBar, [1.3,.018,.025], [0,1.07,.15]);
  [-1.75,1.75].forEach((x)=>{const p=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,1.02,18),materials.brushedSteel);p.position.set(x,.51,.78);g.add(p);const cap=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.055,20),materials.bumperVolt);cap.position.set(x,1.04,.78);g.add(cap);const arm=new THREE.Mesh(new THREE.BoxGeometry(.78,.035,.045),materials.rackSteel);arm.position.set(x+(x<0?.35:-.35),.82,.78);g.add(arm);});
  addBox(g,materials.wallConcrete,[1.55,.16,.48],[0,.48,-1.05]);
  [-.62,.62].forEach(x=>addBox(g,materials.rackSteel,[.09,.46,.09],[x,.23,-1.05]));
  return g;
}
function buildCardioRow(materials) {
  const g=new THREE.Group();g.position.set(4.55,0,-3.55);
  for(let i=0;i<3;i++){const p=new THREE.Group();p.position.set((i-1)*.88,0,0);
    addBox(p,materials.rackSteel,[.72,.16,1.72],[0,.22,0]);addBox(p,materials.liftingRubber,[.58,.055,1.25],[0,.33,.05]);
    addBox(p,materials.rackSteel,[.075,1.02,.075],[0,.82,-.68]);addBox(p,materials.brushedSteel,[.48,.06,.08],[0,1.34,-.68]);addBox(p,materials.ledBar,[.3,.018,.025],[0,1.39,-.68]);
    const rail=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,1.25,10),materials.brushedSteel);rail.rotation.x=Math.PI/2;rail.position.set(0,.43,.05);p.add(rail);g.add(p);}
  return g;
}
function buildTurfLane(materials) {
  const g=new THREE.Group();g.position.set(0,.012,4.55);addBox(g,materials.turfGreen,[7.8,.035,1.55],[0,0,0],{castShadow:false});
  [-3.72,3.72].forEach(x=>addBox(g,materials.bumperVolt,[.035,.012,1.5],[x,.024,0],{castShadow:false}));
  for(let i=-3;i<=3;i++)addBox(g,materials.brushedSteel,[.018,.008,.22],[i*.95,.024,0],{castShadow:false});return g;
}
function buildArchitecture(materials) {
  const g=new THREE.Group();
  addBox(g,materials.wallConcrete,[14,2.65,.22],[0,1.32,-5.95]);addBox(g,materials.wallConcrete,[14,2.65,.22],[0,1.32,5.95]);
  addBox(g,materials.wallConcrete,[.22,2.65,12],[-6.95,1.32,0]);addBox(g,materials.wallConcrete,[.22,2.65,12],[6.95,1.32,0]);
  [-6.4,-3.2,0,3.2,6.4].forEach(x=>{const z=-5.65;addBox(g,materials.rackSteel,[.22,2.8,.22],[x,1.4,z]);addBox(g,materials.brushedSteel,[.34,.07,.34],[x,2.78,z]);});
  [-6.4,6.4].forEach(x=>[-2.8,0,2.8,5.65].forEach(z=>{addBox(g,materials.rackSteel,[.22,2.8,.22],[x,1.4,z]);addBox(g,materials.brushedSteel,[.34,.07,.34],[x,2.78,z]);}));
  [-4.4,-1.5,1.5,4.4].forEach(z=>{addBox(g,materials.rackSteel,[12.6,.055,.075],[0,3.25,z]);addBox(g,materials.ledBar,[10.8,.035,.11],[0,3.18,z]);});
  addBox(g,materials.bumperVolt,[.035,.012,3.1],[-3.45,.02,-1.65],{castShadow:false});addBox(g,materials.bumperVolt,[.035,.012,3.1],[3.45,.02,-1.65],{castShadow:false});
  addBox(g,materials.brushedSteel,[2.7,.012,.025],[-5.05,.022,-2.2],{castShadow:false});addBox(g,materials.brushedSteel,[2.9,.012,.025],[4.55,.022,-2.2],{castShadow:false});return g;
}
function buildWalker(materials,index) {
  const actor=new THREE.Group(), dark=materials.rackSteel, light=materials.ceramic;
  const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.19,.48,4,8),index%2?dark:light);torso.position.y=1.12;torso.castShadow=true;actor.add(torso);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.145,16,12),index%2?light:dark);head.position.y=1.56;head.castShadow=true;actor.add(head);
  const mark=new THREE.Mesh(new THREE.BoxGeometry(.13,.045,.018),materials.bumperVolt);mark.position.set(0,1.22,.185);actor.add(mark);
  const limbs=[];
  [-1,1].forEach(side=>{const arm=new THREE.Group();arm.position.set(side*.235,1.3,0);const upper=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.38,10),dark);upper.position.y=-.19;arm.add(upper);const hand=new THREE.Mesh(new THREE.SphereGeometry(.065,10,8),light);hand.position.y=-.4;arm.add(hand);actor.add(arm);limbs.push({pivot:arm,phase:side*Math.PI});
    const leg=new THREE.Group();leg.position.set(side*.105,.83,0);const thigh=new THREE.Mesh(new THREE.CylinderGeometry(.075,.06,.43,10),index%2?light:dark);thigh.position.y=-.22;leg.add(thigh);const shoe=new THREE.Mesh(new THREE.BoxGeometry(.14,.075,.25),dark);shoe.position.set(0,-.45,.055);leg.add(shoe);actor.add(leg);limbs.push({pivot:leg,phase:side*Math.PI+Math.PI});});
  actor.userData.walkLimbs=limbs;return actor;
}

function buildPlateTree(materials) {
  const g=new THREE.Group();g.position.set(-1.9,0,-1.75);
  addBox(g,materials.rackSteel,[.78,.08,.78],[0,.04,0]);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,1.65,16),materials.rackSteel);post.position.y=.86;post.castShadow=true;g.add(post);
  [.48,1.08].forEach((y,row)=>{
    const peg=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.72,12),materials.brushedSteel);peg.rotation.x=Math.PI/2;peg.position.set(0,y,.28);g.add(peg);
    for(let i=0;i<4;i++){const plate=new THREE.Mesh(new THREE.CylinderGeometry(.205,.205,.052,32),i%2===0?materials.bumperVolt:materials.bumperBlack);plate.rotation.x=Math.PI/2;plate.position.set(0,y,.13+i*.058);plate.castShadow=true;g.add(plate);}
  });
  return g;
}

function buildWalkers(root,materials) {
  const route=[[-4.15,-2.35],[-2.1,-4.65],[1.8,-4.65],[4.9,-2.2],[4.8,1.45],[2.2,3.15],[-2.8,3.15],[-4.55,.65]].map(([x,z])=>new THREE.Vector3(x,0,z));
  const walkers=[];for(let i=0;i<4;i++){const actor=buildWalker(materials,i);actor.scale.setScalar(i===0?.94:.88);root.add(actor);walkers.push({actor,routeIndex:i*2,progress:i*.19,speed:.22+i*.018});}
  return {route,walkers};
}

export function buildArenaScene(scene, materials, profile, hotspots = []) {
  const root = new THREE.Group();
  scene.add(root);

  const arenaFloor = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), materials.floorArena);
  arenaFloor.rotation.x = -Math.PI / 2;
  arenaFloor.receiveShadow = true;
  root.add(arenaFloor);

  const architecture=buildArchitecture(materials), reception=buildReception(materials), cardioRow=buildCardioRow(materials), turfLane=buildTurfLane(materials);
  root.add(architecture,reception,cardioRow,turfLane);

  const platformDeck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.08, 2.5), materials.liftingRubber);
  platformDeck.position.set(0, 0.04, 0);
  platformDeck.receiveShadow = true;
  platformDeck.castShadow = true;
  root.add(platformDeck);

  const trimGeo = new THREE.BoxGeometry(0.06, 0.084, 0.32);
  const corners = [
    [-1.58, 0.042, 1.1],
    [1.58, 0.042, 1.1],
    [-1.58, 0.042, -1.1],
    [1.58, 0.042, -1.1],
  ];
  corners.forEach(([x, y, z]) => {
    const corner = new THREE.Mesh(trimGeo, materials.brushedSteel);
    corner.position.set(x, y, z);
    root.add(corner);
  });

  const powerRack = buildPowerRack(materials);
  const secondaryRack = buildPowerRack(materials);
  secondaryRack.position.set(-4.55, 0.08, 0.7);
  const barbell = buildOlympicBarbell(materials);
  const deadliftBarbell = buildOlympicBarbell(materials);
  deadliftBarbell.position.set(0, 0.31, 0.55);
  const dumbbellRack = buildDumbbellRack(materials);
  const overheadLights = buildOverheadLights(materials);
  const benchPress = buildBenchPress(materials);
  const cableCrossover = buildCableCrossover(materials);
  const conditioningZone = buildConditioningZone(materials);
  const lightBeams = buildLightBeams();
  root.add(powerRack, secondaryRack, barbell, deadliftBarbell, dumbbellRack, overheadLights, benchPress, cableCrossover, conditioningZone, lightBeams);
  const plateTree=buildPlateTree(materials);
  root.add(plateTree);
  const pedestrianSystem=buildWalkers(root,materials);

  // Subtle rising chalk/energy motes
  const moteGeo = new THREE.OctahedronGeometry(0.016, 0);
  const motesMesh = new THREE.InstancedMesh(moteGeo, materials.voltBeacon, profile.moteCount);
  const moteSeeds = [];
  const dummy = new THREE.Object3D();

  for (let i = 0; i < profile.moteCount; i += 1) {
    const seed = {
      x: ((i * 73) % 100) / 100 * 5.2 - 2.6,
      y: ((i * 41) % 100) / 100 * 2.8 + 0.25,
      z: ((i * 59) % 100) / 100 * 4.4 - 2.2,
      speed: 0.14 + ((i * 19) % 10) * 0.025,
      phase: i * 0.65,
    };
    moteSeeds.push(seed);
    dummy.position.set(seed.x, seed.y, seed.z);
    dummy.updateMatrix();
    motesMesh.setMatrixAt(i, dummy.matrix);
  }
  motesMesh.instanceMatrix.needsUpdate = true;
  root.add(motesMesh);

  // Interactive 3D Raycasted Hotspots
  const hotspotMeshes = [];
  const hotspotRings = [];
  const hitGeo = new THREE.SphereGeometry(0.24, 16, 16);
  const coreGeo = new THREE.SphereGeometry(0.085, 20, 20);
  const ringGeo = new THREE.RingGeometry(0.13, 0.17, 28);

  const hitMatInvisible = new THREE.MeshBasicMaterial({
    visible: false,
  });

  hotspots.forEach((spot, index) => {
    const group = new THREE.Group();
    group.position.set(spot.position[0], spot.position[1], spot.position[2]);

    const core = new THREE.Mesh(coreGeo, materials.voltBeacon);
    const ring = new THREE.Mesh(ringGeo, materials.brushedSteel);
    const hitTarget = new THREE.Mesh(hitGeo, hitMatInvisible);
    hitTarget.userData = { hotspotId: spot.id, index };

    group.add(core, ring, hitTarget);
    root.add(group);

    hotspotMeshes.push(hitTarget);
    hotspotRings.push({ ring, baseScale: 1, phase: index * 1.1 });
  });

  function update(elapsed, delta = 1/60) {
    for (let i = 0; i < moteSeeds.length; i += 1) {
      const s = moteSeeds[i];
      const y = ((s.y + elapsed * s.speed) % 2.9) + 0.2;
      dummy.position.set(
        s.x + Math.sin(elapsed * 0.6 + s.phase) * 0.08,
        y,
        s.z + Math.cos(elapsed * 0.5 + s.phase) * 0.08
      );
      const scale = 0.7 + 0.35 * Math.sin(elapsed * 2.1 + s.phase);
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      motesMesh.setMatrixAt(i, dummy.matrix);
    }
    motesMesh.instanceMatrix.needsUpdate = true;

    const dt=Math.min(Math.max(delta,0),.05);
    pedestrianSystem.walkers.forEach((walker)=>{
      const from=pedestrianSystem.route[walker.routeIndex], to=pedestrianSystem.route[(walker.routeIndex+1)%pedestrianSystem.route.length];
      walker.progress += walker.speed*dt/Math.max(from.distanceTo(to),.01);
      if(walker.progress>=1){walker.progress-=1;walker.routeIndex=(walker.routeIndex+1)%pedestrianSystem.route.length;}
      const a=pedestrianSystem.route[walker.routeIndex], b=pedestrianSystem.route[(walker.routeIndex+1)%pedestrianSystem.route.length];
      walker.actor.position.lerpVectors(a,b,walker.progress);const heading=Math.atan2(b.x-a.x,b.z-a.z);const turn=Math.atan2(Math.sin(heading-walker.actor.rotation.y),Math.cos(heading-walker.actor.rotation.y));walker.actor.rotation.y+=turn*(1-Math.exp(-7*dt));
      const stride=elapsed*4.8+walker.routeIndex*1.7;walker.actor.position.y=Math.abs(Math.sin(stride*2))*.035;
      walker.actor.userData.walkLimbs.forEach(({pivot,phase})=>{pivot.rotation.x=Math.sin(stride+phase)*.42;});
    });

    hotspotRings.forEach((item) => {
      const pulse = 1 + 0.18 * Math.sin(elapsed * 3.0 + item.phase);
      item.ring.scale.setScalar(pulse);
    });
  }

  function dispose() {
    const geometries = new Set();
    const localMaterials = new Set([hitMatInvisible]);
    root.traverse((object) => { if (object.geometry) geometries.add(object.geometry); if (object.material?.userData?.arenaLocal) localMaterials.add(object.material); });
    geometries.forEach((geometry) => geometry.dispose());
    localMaterials.forEach((material) => material.dispose());
    scene.remove(root);
  }

  return {
    hotspotMeshes,
    update,
    dispose,
  };
}

