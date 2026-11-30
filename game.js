/* SUOMSINGCRYPTO-GTA | GTA Thailand 3D
   Original open-world prototype (not affiliated with Rockstar Games).
   Works on PC (keyboard + mouse) and phones (virtual stick + touch buttons). */

const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const Q = new URLSearchParams(location.search);
const EMBED = Q.has('embed');
const DEBUG = Q.has('debug');
const lang = String(Q.get('lang') || 'th').toLowerCase().startsWith('en') ? 'en' : 'th';
if (EMBED) document.body.classList.add('embed');
const touchUI = (matchMedia('(pointer:coarse)').matches || (navigator.maxTouchPoints > 0 && innerWidth < 1000));
if (touchUI) document.body.classList.add('touch');

/* ---------------- text (Thai / English) ---------------- */
const TXT = {
  th: {
    loading: 'กำลังโหลดกรุงเทพมหานคร...', retry: 'ลองใหม่', loadFail: 'โหลด Three.js ไม่สำเร็จ ต้องต่ออินเทอร์เน็ตเพื่อเล่นครั้งแรก',
    cash: 'เงินสด', missions: 'ภารกิจ', wanted: 'ระดับค้นหา', start: 'เริ่มภารกิจ', running: 'ภารกิจกำลังดำเนิน', done: 'จบเกม',
    house: 'ซื้อบ้าน ฿5,000', houseOwned: 'มีบ้านแล้ว ✓', gear: 'อุปกรณ์', enter: 'ขึ้น/ลงรถ', jump: 'กระโดด', run: 'วิ่ง', fire: 'ใช้อุปกรณ์',
    kbTitle: 'คีย์บอร์ด + เมาส์',
    kbHelp: 'WASD/ลูกศร เดิน/ขับ · Shift วิ่ง · Space กระโดด/เบรกรถ<br>E ขึ้น/ลงรถ · F เปลี่ยนรถ · 1/2/3 เลือกอุปกรณ์ · J หรือคลิก ใช้อุปกรณ์<br>ลากเมาส์ซ้าย/ขวา หมุนกล้อง · ล้อเมาส์ ซูม',
    footer: 'เกมต้นฉบับเพื่อความบันเทิง • Three.js • PC & Mobile',
    foot: 'เดินเท้า', car: '🚘 รถยนต์', bike: '🏍️ มอเตอร์ไซค์', center: 'BANGKOK • CITY CENTER', outer: 'BANGKOK • OUTER DISTRICT', river: 'BANGKOK • RIVERSIDE',
    weaponLabel: 'อุปกรณ์: ', weapons: ['ปืนพกจำลอง', 'ปืนยิงพลังงาน', 'อุปกรณ์ EMP'],
    welcome: 'ยินดีต้อนรับสู่ GTA Thailand!', rotate: 'หมุนจอแนวนอนเพื่อเล่นสะดวกขึ้น',
    mStart: 'เริ่มภารกิจ: {n}', mOk: 'ภารกิจสำเร็จ! +฿{n}', houseNeed: 'เงินไม่พอ ต้องมี ฿5,000', houseBought: 'ซื้อบ้านสำเร็จ! จุดเกิดใหม่ย้ายมาที่บ้านคุณ', houseHave: 'คุณมีบ้านในกรุงเทพฯ แล้ว',
    exitCar: 'ลงจากรถแล้ว', enterCar: 'ขึ้นรถแล้ว', enterBike: 'ขึ้นมอเตอร์ไซค์แล้ว', nearCar: 'เข้าใกล้รถก่อน', switchCar: 'เปลี่ยนยานพาหนะ',
    fired: 'ใช้งาน {n} • ตำรวจเริ่มค้นหา', escaped: 'หลบหนีการค้นหาได้แล้ว', busted: 'ถูกจับ! เสียเงิน ฿{n}', hit: 'ถูกรถชน!', chase: 'ตำรวจกำลังไล่ตาม! ขับไปเซฟเฮาส์',
    allDone: 'จบเนื้อเรื่องหลักแล้ว!', free: 'สำรวจกรุงเทพฯ ได้อย่างอิสระ',
    mis: [
      ['รับพัสดุที่ตลาด', 'ไปยังตลาดกลางเมืองเพื่อรับพัสดุ (จุดสีทอง)'],
      ['ส่งของย่านสุขุมวิท', 'นำพัสดุไปส่งที่จุดหมายสีทอง ใช้แผนที่ช่วยนำทาง'],
      ['ช่วยเหลือชาวเมือง', 'ไปถึงจุดนัดพบใต้สถานีรถไฟฟ้า'],
      ['หนีการไล่ล่า', 'ขับรถไปยังเซฟเฮาส์และสลัดตำรวจ'],
      ['ส่งภารกิจสุดท้าย', 'ไปยังจุดชมวิวริมแม่น้ำ']
    ]
  },
  en: {
    loading: 'Loading Bangkok...', retry: 'Retry', loadFail: 'Could not load Three.js. You need internet the first time you play.',
    cash: 'Cash', missions: 'Missions', wanted: 'Wanted', start: 'Start mission', running: 'Mission in progress', done: 'Finished',
    house: 'Buy house ฿5,000', houseOwned: 'House owned ✓', gear: 'Gear', enter: 'Enter/Exit', jump: 'Jump', run: 'Run', fire: 'Use gear',
    kbTitle: 'Keyboard + mouse',
    kbHelp: 'WASD/Arrows move/drive · Shift run · Space jump/handbrake<br>E enter/exit car · F switch car · 1/2/3 gear · J or click to use<br>Drag mouse to turn camera · Wheel to zoom',
    footer: 'Original game for fun • Three.js • PC & Mobile',
    foot: 'On foot', car: '🚘 Car', bike: '🏍️ Motorbike', center: 'BANGKOK • CITY CENTER', outer: 'BANGKOK • OUTER DISTRICT', river: 'BANGKOK • RIVERSIDE',
    weaponLabel: 'Gear: ', weapons: ['Toy pistol', 'Energy blaster', 'EMP device'],
    welcome: 'Welcome to GTA Thailand!', rotate: 'Rotate your phone to landscape for easier play',
    mStart: 'Mission started: {n}', mOk: 'Mission complete! +฿{n}', houseNeed: 'Not enough cash. You need ฿5,000', houseBought: 'House bought! You now respawn at home', houseHave: 'You already own a house',
    exitCar: 'Left the vehicle', enterCar: 'Got in the car', enterBike: 'Got on the motorbike', nearCar: 'Get close to a vehicle first', switchCar: 'Vehicle changed',
    fired: 'Used {n} • police are searching', escaped: 'You lost the police', busted: 'Busted! Lost ฿{n}', hit: 'Hit by a car!', chase: 'Police are chasing! Drive to the safehouse',
    allDone: 'Main story complete!', free: 'Explore Bangkok freely',
    mis: [
      ['Pick up a package', 'Go to the city market to pick up a package (gold ring)'],
      ['Sukhumvit delivery', 'Deliver the package to the gold ring. Use the minimap'],
      ['Help a local', 'Reach the meeting point under the Skytrain station'],
      ['Escape the chase', 'Drive to the safehouse and shake off the police'],
      ['Final delivery', 'Go to the riverside viewpoint']
    ]
  }
};
const t = (k, o) => { let s = (TXT[lang][k] ?? TXT.th[k] ?? k); if (o) for (const x in o) s = s.replace('{' + x + '}', o[x]); return s; };
document.documentElement.lang = lang;
document.querySelectorAll('[data-i]').forEach(el => { const v = t(el.dataset.i); if (v !== el.dataset.i) el.innerHTML = v; });
// "STORY MODE" header keeps its arrow
{ const m = $('#mtoggle'); if (m) m.innerHTML = 'STORY MODE • BANGKOK <span class="chev">▾</span>'; }

const THREE_SRC = [
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js',
  'https://unpkg.com/three@0.160.0/build/three.module.js'
];
async function loadThree() {
  let err;
  for (const u of THREE_SRC) { try { return await import(u); } catch (e) { err = e; } }
  throw err;
}

function failLoad(e) {
  console.error(e);
  const msg = $('#loadmsg'); if (msg) msg.textContent = t('loadFail');
  const bar = document.querySelector('.loadbar'); if (bar) bar.style.display = 'none';
  const r = $('#retry'); if (r) { r.hidden = false; r.onclick = () => location.reload(); }
}

async function main() {
  const THREE = await loadThree();

  /* ---------------- renderer / scene ---------------- */
  const lowEnd = touchUI;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x91b7c9);
  scene.fog = new THREE.Fog(0x91b7c9, lowEnd ? 100 : 130, lowEnd ? 400 : 560);
  const camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, .1, 1200);
  const renderer = new THREE.WebGLRenderer({ antialias: !lowEnd, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lowEnd ? 1.5 : 1.8));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = lowEnd ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const dom = renderer.domElement;
  $('#game').appendChild(dom);

  scene.add(new THREE.HemisphereLight(0xd9efff, 0x58604c, 1.8));
  const sun = new THREE.DirectionalLight(0xffe3bd, 2.3);
  const SUN_OFF = new THREE.Vector3(-100, 150, 80);
  sun.castShadow = true;
  sun.shadow.mapSize.set(lowEnd ? 1024 : 2048, lowEnd ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -80, right: 80, top: 80, bottom: -80, near: 1, far: 420 });
  scene.add(sun); scene.add(sun.target);

  /* ---------------- helpers ---------------- */
  const matCache = new Map();
  const M = (c, o = {}) => { const k = c + JSON.stringify(o); let m = matCache.get(k); if (!m) { m = new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o }); matCache.set(k, m); } return m; };
  const geoCache = new Map();
  const G = (k, f) => { let g = geoCache.get(k); if (!g) { g = f(); geoCache.set(k, g); } return g; };
  const BOX = (w, h, d) => G('b' + w + ',' + h + ',' + d, () => new THREE.BoxGeometry(w, h, d));
  function mesh(parent, geo, mat, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o; }
  const box = (p, x, y, z, w, h, d, mat) => mesh(p, BOX(w, h, d), mat, x, y, z);
  const cyl = (p, x, y, z, r, h, mat) => mesh(p, G('c' + r + ',' + h, () => new THREE.CylinderGeometry(r, r, h, 12)), mat, x, y, z);
  const tmpObj = new THREE.Object3D(), tmpCol = new THREE.Color();
  function inst(geo, mat, list, { cast = true, recv = false } = {}) {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(1, list.length));
    m.count = list.length;
    list.forEach((o, i) => {
      tmpObj.position.set(o.x, o.y, o.z); tmpObj.rotation.set(0, o.ry || 0, 0);
      tmpObj.scale.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1); tmpObj.updateMatrix();
      m.setMatrixAt(i, tmpObj.matrix);
      if (o.c !== undefined) m.setColorAt(i, tmpCol.set(o.c));
    });
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true;
    m.castShadow = cast; m.receiveShadow = recv; m.frustumCulled = false; scene.add(m); return m;
  }
  let seed = 20260101;
  const rng = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
  const angDiff = (a, b) => { let d = a - b; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };

  /* ---------------- city ---------------- */
  const GRID = 52, ROAD_W = 17, GY = .06;
  const solids = [];                                     // collision boxes {x0,x1,z0,z1}
  const addSolid = (x, z, w, d) => solids.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2 });

  const ground = mesh(scene, new THREE.PlaneGeometry(1300, 1300), M(0x526d4b), 0, -.18, 0); ground.rotation.x = -Math.PI / 2; ground.castShadow = false;
  const asphalt = M(0x30383d), roadGeo = new THREE.PlaneGeometry(1200, ROAD_W), roadGeoV = new THREE.PlaneGeometry(ROAD_W, 1200);
  const dashes = [];
  for (let k = -6; k <= 6; k++) {
    const p = k * GRID;
    const a = mesh(scene, roadGeo, asphalt, 0, .005, p); a.rotation.x = -Math.PI / 2; a.castShadow = false;
    const b = mesh(scene, roadGeoV, asphalt, p, .006, 0); b.rotation.x = -Math.PI / 2; b.castShadow = false;
    for (let n = -312; n < 312; n += 14) {
      if (Math.abs(((n % GRID) + GRID) % GRID) < 10 || Math.abs(((n % GRID) + GRID) % GRID) > GRID - 10) continue;   // no dashes in intersections
      dashes.push({ x: n, y: .03, z: p }); dashes.push({ x: p, y: .03, z: n, ry: Math.PI / 2 });
    }
  }
  inst(BOX(5, .025, .12), M(0xf4bd45), dashes, { cast: false });

  // sidewalk slabs + buildings (one instanced mesh each, so phones keep a good frame rate)
  const slabs = [], bld = [], wins = [];
  const reserved = new Set(['-1,-1', '0,0', '0,-1']);     // temple, market, house blocks
  const facade = [0xcbbda7, 0xd6d0c2, 0x9eafb2, 0xcaa88b, 0x788f9b, 0xe0d5c1, 0xb8c6bd, 0x9a9c9d];
  const wx = lowEnd ? 3.6 : 2.9, wy = lowEnd ? 5 : 4.2;
  for (let gx = -6; gx <= 5; gx++) for (let gz = -6; gz <= 5; gz++) {
    const cx0 = gx * GRID + GRID / 2, cz0 = gz * GRID + GRID / 2;
    slabs.push({ x: cx0, y: GY / 2, z: cz0, sx: GRID - ROAD_W, sy: GY, sz: GRID - ROAD_W, c: 0x999a92 });
    if (reserved.has(gx + ',' + gz)) continue;
    for (const [ox, oz] of [[-7, -7], [7, -7], [-7, 7], [7, 7]]) {
      if (rng() < .07) continue;
      const w = 8 + rng() * 4, d = 8 + rng() * 4, dist = Math.hypot(cx0, cz0);
      const h = 10 + rng() * 50 + (dist < 170 ? rng() * 30 : 0);
      const x = cx0 + ox + (rng() - .5) * 1.2, z = cz0 + oz + (rng() - .5) * 1.2;
      bld.push({ x, y: GY + h / 2, z, sx: w, sy: h, sz: d, c: facade[Math.floor(rng() * facade.length)] });
      if (h > 45) bld.push({ x, y: GY + h + 1, z, sx: w * .35, sy: 2, sz: d * .35, c: 0x586970 });
      addSolid(x, z, w, d);
      for (let yy = 3.4; yy < h - 1; yy += wy) {
        for (let xx = -w / 2 + 1; xx < w / 2 - 1; xx += wx) { wins.push({ x: x + xx, y: yy, z: z + d / 2 + .04 }); wins.push({ x: x - xx, y: yy, z: z - d / 2 - .04, ry: Math.PI }); }
        for (let zz = -d / 2 + 1; zz < d / 2 - 1; zz += wx) { wins.push({ x: x + w / 2 + .04, y: yy, z: z + zz, ry: Math.PI / 2 }); wins.push({ x: x - w / 2 - .04, y: yy, z: z - zz, ry: -Math.PI / 2 }); }
      }
    }
  }
  inst(BOX(1, 1, 1), M(0xffffff), slabs, { cast: false, recv: true });
  inst(BOX(1, 1, 1), M(0xffffff), bld, { cast: true, recv: true });
  inst(G('win', () => new THREE.PlaneGeometry(1.2, 1.5)), new THREE.MeshStandardMaterial({ color: 0x78a5b6, roughness: .22, metalness: .2, emissive: 0x1d3a47, emissiveIntensity: .7 }), wins, { cast: false });

  // landmarks: temple, market, house, Skytrain, river
  const gold = M(0xf4bd45), dark = M(0x17232a);
  const temple = new THREE.Group(); scene.add(temple); temple.position.set(-26, GY, -26);
  box(temple, 0, 1, 0, 22, 2, 17, M(0xd7c6a5));
  for (let i = 0; i < 4; i++) { const r = box(temple, 0, 2.3 + i * 1.35, 0, 24 - i * 4, .55, 18 - i * 3, M(i === 3 ? 0x9b3a31 : 0x2f6265)); r.rotation.z = .025; }
  mesh(temple, new THREE.ConeGeometry(1.2, 7, 8), gold, 0, 10, 0);
  addSolid(-26, -26, 22, 17);
  for (let i = 0; i < 8; i++) for (const z of [18, 34]) {
    const x = 13 + i * 4;
    box(scene, x, GY + 1.4, z, 3, 2.8, 4, M(i % 2 ? 0xc35c3e : 0x2e7470));
    box(scene, x, GY + 3, z, 3.5, .3, 4.5, M(0xe6a947));
    addSolid(x, z, 3, 4);
  }
  const house = new THREE.Group(); scene.add(house); house.position.set(26, GY, -26);
  box(house, 0, 3.5, 0, 14, 7, 12, M(0xe0d2b4));
  const roof = mesh(house, G('roof', () => new THREE.ConeGeometry(11, 4.5, 4)), M(0x9b3a31), 0, 9.25, 0); roof.rotation.y = Math.PI / 4;
  box(house, 0, 1.4, 6.05, 1.8, 2.8, .12, M(0x5a3b24));
  cyl(house, 8.5, 1.2, 8, .1, 2.4, dark);
  const sign = box(house, 8.5, 2.6, 8, 2.4, 1.2, .15, M(0xd23b3b));
  addSolid(26, -26, 14, 12);
  const trackZ = -2 * GRID;
  const pillars = []; for (let x = -300; x <= 300; x += 18) pillars.push({ x, y: 5.2, z: trackZ });
  inst(G('pil', () => new THREE.CylinderGeometry(.42, .42, 10, 10)), M(0x6c7478), pillars);
  box(scene, 0, 10.4, trackZ, 640, .8, 5, M(0x7c898d)); box(scene, 0, 11, trackZ, 640, .12, 5, gold);
  const train = new THREE.Group(); scene.add(train);
  box(train, 0, 12.6, trackZ, 26, 3, 4.2, M(0xdfe3e6)); box(train, 0, 12.2, trackZ, 26.1, .6, 4.25, M(0xe0a52f)); box(train, 0, 13.4, trackZ, 26.1, 1, 4.3, M(0x2b4a5a));
  const water = mesh(scene, new THREE.PlaneGeometry(50, 1300), M(0x2b6e8f, { roughness: .2, metalness: .3 }), -355, .02, 0); water.rotation.x = -Math.PI / 2; water.castShadow = false;
  solids.push({ x0: -380, x1: -330, z0: -650, z1: 650 });

  // street lights and trees along the sidewalks
  const poles = [], arms = [], trunks = [], leaves = [];
  const nearJunction = (t, m) => { const r = ((t % GRID) + GRID) % GRID; return Math.min(r, GRID - r) < m; };
  for (let k = -6; k <= 6; k++) for (const side of [-1, 1]) {
    const p = k * GRID;
    for (let t = -300; t <= 300; t += 40) if (!nearJunction(t, 13)) {
      poles.push({ x: t, y: GY + 3, z: p + side * 10.5 }); arms.push({ x: t + .8, y: GY + 5.9, z: p + side * 10.5 });
      poles.push({ x: p + side * 10.5, y: GY + 3, z: t }); arms.push({ x: p + side * 10.5, y: GY + 5.9, z: t + .8, ry: Math.PI / 2 });
    }
    for (let t = -300; t <= 300; t += 35) if (!nearJunction(t, 13)) {
      const s = .8 + rng() * .5;
      trunks.push({ x: t + 7, y: GY + 1.7, z: p + side * 11.8 }); leaves.push({ x: t + 7, y: GY + 4.2 * s + .3, z: p + side * 11.8, sx: s, sy: s, sz: s });
      trunks.push({ x: p + side * 11.8, y: GY + 1.7, z: t + 7 }); leaves.push({ x: p + side * 11.8, y: GY + 4.2 * s + .3, z: t + 7, sx: s, sy: s, sz: s });
    }
  }
  inst(G('pole', () => new THREE.CylinderGeometry(.12, .12, 6, 8)), dark, poles);
  inst(BOX(1.5, .12, .2), gold, arms, { cast: false });
  inst(G('trunk', () => new THREE.CylinderGeometry(.3, .3, 3.4, 8)), M(0x65472e), trunks);
  inst(G('leaf', () => new THREE.SphereGeometry(2.2, 10, 8)), M(0x34744b), leaves);

  /* ---------------- characters ---------------- */
  function human(shirtC, pantsC) {
    const g = new THREE.Group(), skin = M(0xc98f6d), shirt = M(shirtC), pants = M(pantsC), shoe = M(0x17191d);
    box(g, 0, 1.35, 0, .72, .85, .4, shirt);
    mesh(g, G('head', () => new THREE.SphereGeometry(.27, 14, 10)), skin, 0, 2, 0);
    box(g, 0, 1.83, -.01, .36, .09, .34, M(0x20272b));
    const legs = [], arms = [];
    for (const x of [-.23, .23]) {
      const leg = new THREE.Group(); leg.position.set(x, .89, 0); g.add(leg);
      box(leg, 0, -.36, 0, .23, .72, .25, pants); box(leg, 0, -.73, .08, .24, .18, .38, shoe); legs.push(leg);
      const arm = new THREE.Group(); arm.position.set(x * 2, 1.71, 0); g.add(arm);
      box(arm, 0, -.35, 0, .2, .7, .22, skin); arms.push(arm);
    }
    g.userData.legs = legs; g.userData.arms = arms; return g;
  }
  function swing(h, a) { const [l0, l1] = h.userData.legs, [a0, a1] = h.userData.arms; l0.rotation.x = a; l1.rotation.x = -a; a0.rotation.x = -a * .8; a1.rotation.x = a * .8; }

  const player = human(0x247d8d, 0x29333b); scene.add(player); player.position.set(0, 0, 8);
  const npcs = [];
  const npcCount = lowEnd ? 24 : 40;
  for (let i = 0; i < npcCount; i++) {
    const p = human([0xb74e38, 0x3e6f4d, 0x536a9b, 0xb38c43, 0x765c8c][i % 5], 0x26313a);
    const k = Math.floor(rng() * 11) - 5, side = rng() < .5 ? -1 : 1, tt = (rng() - .5) * 460, alongX = i % 2 === 0;
    p.userData.home = alongX ? new THREE.Vector3(tt, GY, k * GRID + side * 10) : new THREE.Vector3(k * GRID + side * 10, GY, tt);
    p.userData.dir = alongX ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 0, 1);
    p.userData.phase = rng() * 6; p.userData.down = 0;
    p.position.copy(p.userData.home); scene.add(p); npcs.push(p);
  }

  /* ---------------- vehicles ---------------- */
  function makeCar(color, type = 'car') {
    const g = new THREE.Group();
    if (type === 'car') {
      box(g, 0, .68, 0, 1.2, .58, 2.4, M(color));
      box(g, 0, 1.25, -.1, 1.05, .62, 1.4, M(0x78a5b6, { roughness: .22, metalness: .2 }));
      box(g, 0, 1.58, -.1, 1.1, .1, 1.3, M(color));
      for (const x of [-.66, .66]) for (const z of [-.8, .8]) { const w = mesh(g, G('wh', () => new THREE.CylinderGeometry(.32, .32, .2, 14)), dark, x, .36, z); w.rotation.z = Math.PI / 2; }
      for (const x of [-.4, .4]) { box(g, x, .75, 1.21, .26, .14, .05, M(0xfff3b0, { emissive: 0xffe08a, emissiveIntensity: .8 })); box(g, x, .75, -1.21, .26, .14, .05, M(0xff4b3a, { emissive: 0xff2a1a, emissiveIntensity: .7 })); }
    } else {
      box(g, 0, .7, 0, .45, .5, 1.3, M(color));
      for (const z of [-.6, .6]) { const w = mesh(g, G('bw', () => new THREE.CylinderGeometry(.3, .3, .14, 14)), dark, 0, .32, z); w.rotation.z = Math.PI / 2; }
      box(g, 0, 1.05, .35, .12, .5, .12, dark); box(g, 0, 1.28, .35, .9, .08, .08, dark);
      box(g, 0, 1.0, -.1, .35, .12, .6, dark);
    }
    g.userData = { type, speed: 0, ai: false, radius: type === 'bike' ? .8 : 1.3 };
    scene.add(g); return g;
  }
  const colors = [0xc64032, 0x267e9d, 0xe2ae32, 0xddddda, 0x202b35, 0x378254];
  const cars = [];
  for (let i = 0; i < (lowEnd ? 11 : 14); i++) {
    const c = makeCar(colors[i % colors.length]), k = Math.floor(rng() * 11) - 5, dir = rng() < .5 ? -1 : 1, tt = (rng() - .5) * 600;
    if (i % 2 === 0) { c.position.set(tt, 0, k * GRID - dir * 3.5); c.rotation.y = dir * Math.PI / 2; }
    else { c.position.set(k * GRID + dir * 3.5, 0, tt); c.rotation.y = dir > 0 ? 0 : Math.PI; }
    c.userData.ai = true; c.userData.cruise = 4.5 + rng() * 3; cars.push(c);
  }
  const parkedCar = makeCar(0xe2ae32); parkedCar.position.set(5, 0, 14); cars.push(parkedCar);
  const parkedBike = makeCar(0xdaa72f, 'bike'); parkedBike.position.set(-5, 0, 16); cars.push(parkedBike);
  const police = makeCar(0x263b82); police.visible = false;
  const lightA = box(police, -.35, 1.7, -.1, .5, .18, .3, M(0xff2020, { emissive: 0xff0000, emissiveIntensity: 1 }));
  const lightB = box(police, .35, 1.7, -.1, .5, .18, .3, M(0x2050ff, { emissive: 0x0030ff, emissiveIntensity: 1 }));

  /* ---------------- gear ---------------- */
  const weaponColors = [0x2d3236, 0x33b9d2, 0x9b75e8];
  const WCFG = [{ cd: .35, speed: 45, r: .13 }, { cd: .2, speed: 65, r: .1 }, { cd: .8, speed: 30, r: .28 }];
  const weaponModels = [];
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Group(); box(g, 0, 0, 0, .16, .14, .65, M(weaponColors[i])); box(g, 0, .1, -.12, .1, .09, .25, dark);
    g.position.set(.46, 1.3, .38); player.add(g); weaponModels.push(g);
  }
  const boltGeo = [0, 1, 2].map(i => new THREE.SphereGeometry(WCFG[i].r, 8, 8));
  const boltMat = weaponColors.map((c, i) => new THREE.MeshStandardMaterial({ color: i === 0 ? 0xffe9a0 : c, emissive: i === 0 ? 0xffc040 : c, emissiveIntensity: 1.2 }));

  /* ---------------- game state ---------------- */
  const missions = [
    { pos: new THREE.Vector3(26, 0, 26), reward: 900 },
    { pos: new THREE.Vector3(156, 0, -104), reward: 1400 },
    { pos: new THREE.Vector3(-156, 0, -104), reward: 1800 },
    { pos: new THREE.Vector3(208, 0, 208), reward: 2200 },
    { pos: new THREE.Vector3(-312, 0, -260), reward: 3500 }
  ];
  const SPAWN = new THREE.Vector3(0, 0, 8), HOME = new THREE.Vector3(26, 0, -17);
  let active = null, cash = 2500, wanted = 0, selected = 0, owned = false, missionIndex = 0, missionStarted = false, cooldown = 0;
  let yaw = 0, camDist = 8, lastLook = -9999, firing = false, jumpQ = false, runToggle = false, escapeT = 0, stuckT = 0, lastPolicePos = new THREE.Vector3(), flashT = 0;
  const SAVE = 'suomsiang_gta_save';
  try { const j = JSON.parse(localStorage.getItem(SAVE) || 'null'); if (j) { cash = Number(j.cash) || 2500; missionIndex = clamp(j.mi | 0, 0, missions.length); owned = !!j.house; } } catch (e) { }
  const save = () => { try { localStorage.setItem(SAVE, JSON.stringify({ cash, mi: missionIndex, house: owned })); } catch (e) { } };
  if (owned) { sign.material = M(0x2fbf71); player.position.copy(HOME); }

  const marker = mesh(scene, new THREE.TorusGeometry(4, .28, 10, 36), gold, 0, .5, 0); marker.rotation.x = Math.PI / 2; marker.castShadow = false;
  const beacon = mesh(scene, new THREE.CylinderGeometry(.5, .5, 60, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0xf4bd45, transparent: true, opacity: .25 }), 0, 30, 0); beacon.castShadow = false;

  /* ---------------- HUD ---------------- */
  const el = { money: $('#money'), status: $('#mission-status'), wanted: $('#wanted'), title: $('#mission-title'), desc: $('#mission-desc'), mbtn: $('#mission-btn'), hbtn: $('#house-btn'), weapon: $('#weapon'), vehicle: $('#vehicle'), loc: $('#location'), toast: $('#toast') };
  let toastT = 0;
  function toast(s) { el.toast.textContent = s; el.toast.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.toast.classList.remove('show'), 2400); }
  const setMoney = () => { el.money.textContent = '฿ ' + cash.toLocaleString(lang === 'th' ? 'th-TH' : 'en-US'); };
  const setWanted = () => { el.wanted.textContent = '★'.repeat(wanted) + '☆'.repeat(5 - wanted); };
  function refreshMission() {
    const done = missionIndex >= missions.length;
    el.status.textContent = Math.min(missionIndex, missions.length) + ' / ' + missions.length;
    if (done) {
      marker.visible = beacon.visible = false; el.title.textContent = t('allDone'); el.desc.textContent = t('free'); el.mbtn.textContent = t('done'); el.mbtn.disabled = true;
    } else {
      const m = missions[missionIndex], tx = t('mis')[missionIndex];
      el.title.textContent = (lang === 'th' ? 'ภารกิจ ' : 'Mission ') + (missionIndex + 1) + ': ' + tx[0]; el.desc.textContent = tx[1];
      marker.position.set(m.pos.x, .5, m.pos.z); beacon.position.set(m.pos.x, 30, m.pos.z); marker.visible = beacon.visible = true;
      el.mbtn.textContent = missionStarted ? t('running') : t('start'); el.mbtn.disabled = missionStarted;
    }
    el.hbtn.textContent = owned ? t('houseOwned') : t('house');
  }
  function chooseWeapon(i) { selected = (i + 3) % 3; weaponModels.forEach((w, j) => w.visible = selected === j); el.weapon.textContent = t('weaponLabel') + t('weapons')[selected]; }
  setMoney(); setWanted(); chooseWeapon(0); refreshMission();
  $('#mtoggle').addEventListener('click', () => $('#mcard').classList.toggle('min'));
  if (touchUI && innerHeight < 520) $('#mcard').classList.add('min');

  el.mbtn.onclick = () => {
    if (missionIndex >= missions.length || missionStarted) return;
    missionStarted = true; toast(t('mStart', { n: t('mis')[missionIndex][0] })); refreshMission();
    if (missionIndex === 3) { wanted = Math.max(wanted, 2); setWanted(); spawnPolice(70); toast(t('chase')); }
  };
  el.hbtn.onclick = () => {
    if (owned) { toast(t('houseHave')); return; }
    if (cash < 5000) { toast(t('houseNeed')); return; }
    cash -= 5000; owned = true; sign.material = M(0x2fbf71); setMoney(); refreshMission(); save(); toast(t('houseBought'));
  };

  /* ---------------- actions ---------------- */
  function enter() {
    if (active) { active.userData.ai = false; active.userData.speed = 0; player.position.x += Math.cos(active.rotation.y) * -2.2; player.position.z += Math.sin(active.rotation.y) * 2.2; active = null; player.visible = true; toast(t('exitCar')); return; }
    let best = null, d = 6;
    for (const c of cars) { const n = c.position.distanceTo(player.position); if (n < d) { d = n; best = c; } }
    if (best) { active = best; best.userData.ai = false; best.userData.speed = best.userData.cruise || 0; player.visible = false; toast(t(best.userData.type === 'bike' ? 'enterBike' : 'enterCar')); }
    else toast(t('nearCar'));
  }
  function switchCar() { if (!active) return; const i = cars.indexOf(active); active.userData.ai = false; active = cars[(i + 1) % cars.length]; active.userData.ai = false; toast(t('switchCar')); }
  const bolts = [];
  function fire() {
    if (cooldown > 0) return;
    const w = WCFG[selected]; cooldown = w.cd;
    wanted = Math.min(5, wanted + 1); setWanted(); escapeT = 0;
    const aim = active ? active.rotation.y : yaw;
    if (!active) player.rotation.y = aim;
    const origin = player.position.clone(); origin.y += 1.5; origin.x += Math.sin(aim) * .6; origin.z += Math.cos(aim) * .6;
    const b = new THREE.Mesh(boltGeo[selected], boltMat[selected]); b.position.copy(origin); b.userData = { life: 1.2, dir: new THREE.Vector3(Math.sin(aim), 0, Math.cos(aim)), speed: w.speed };
    scene.add(b); bolts.push(b);
    if (!police.visible) spawnPolice(75);
    toast(t('fired', { n: t('weapons')[selected] }));
  }
  function spawnPolice(dist) {
    police.visible = true; police.userData.speed = 0;
    const a = rng() * Math.PI * 2, k = Math.round((player.position.x + Math.sin(a) * dist) / GRID) * GRID;
    police.position.set(k + 3.5, 0, player.position.z + Math.cos(a) * dist); lastPolicePos.copy(police.position); stuckT = 0;
  }
  function busted() {
    const lost = Math.min(cash, 500); cash -= lost; wanted = 0; police.visible = false; setMoney(); setWanted(); save();
    if (active) { active.userData.speed = 0; active = null; } player.visible = true;
    player.position.copy(owned ? HOME : SPAWN); missionStarted = missionStarted && missionIndex === 3 ? false : missionStarted; refreshMission();
    toast(t('busted', { n: lost.toLocaleString() }));
  }

  /* ---------------- input ---------------- */
  const keys = {};
  addEventListener('keydown', e => {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
    keys[k] = true;
    if (k === ' ' || k.startsWith('arrow')) e.preventDefault();
    if (e.repeat) return;
    if (k === 'e') enter(); else if (k === 'f') switchCar();
    else if (['1', '2', '3'].includes(k)) chooseWeapon(Number(k) - 1);
    else if (k === 'j') fire();
    else if (k === 'escape' && EMBED) parent.postMessage({ type: 'gta-close' }, '*');
  });
  addEventListener('keyup', e => { const k = e.key.toLowerCase(); keys[k] = false; });
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; firing = false; });
  addEventListener('wheel', e => { camDist = clamp(camDist + Math.sign(e.deltaY) * .8, 4.5, 15); }, { passive: true });

  // camera drag (mouse or touch)
  const looks = new Map();
  dom.addEventListener('pointerdown', e => { try { dom.setPointerCapture(e.pointerId); } catch (_) { } looks.set(e.pointerId, { x: e.clientX, y: e.clientY, moved: 0, btn: e.button }); });
  dom.addEventListener('pointermove', e => {
    const l = looks.get(e.pointerId); if (!l) return;
    const dx = e.clientX - l.x, dy = e.clientY - l.y; l.x = e.clientX; l.y = e.clientY; l.moved += Math.abs(dx) + Math.abs(dy);
    yaw -= dx * (e.pointerType === 'mouse' ? .0045 : .0065); lastLook = performance.now();
  });
  const lookEnd = e => { const l = looks.get(e.pointerId); if (l && e.type === 'pointerup' && e.pointerType === 'mouse' && l.btn === 0 && l.moved < 6) fire(); looks.delete(e.pointerId); };
  dom.addEventListener('pointerup', lookEnd); dom.addEventListener('pointercancel', lookEnd);
  dom.addEventListener('contextmenu', e => e.preventDefault());

  // virtual stick (touch)
  const joy = { x: 0, y: 0 };
  { const zone = $('#stickzone'), stick = $('#stick'), knob = $('#knob'); let sid = null, ox = 0, oy = 0;
    const mv = e => { let dx = e.clientX - ox, dy = e.clientY - oy; const R = 48, l = Math.hypot(dx, dy); if (l > R) { dx *= R / l; dy *= R / l; } joy.x = Math.abs(dx / R) < .12 ? 0 : dx / R; joy.y = Math.abs(dy / R) < .12 ? 0 : -dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; };
    zone.addEventListener('pointerdown', e => { if (sid !== null) return; sid = e.pointerId; try { zone.setPointerCapture(e.pointerId); } catch (_) { } const r = zone.getBoundingClientRect(); ox = e.clientX; oy = e.clientY; stick.style.left = (ox - r.left) + 'px'; stick.style.top = (oy - r.top) + 'px'; stick.classList.add('on'); mv(e); e.preventDefault(); });
    zone.addEventListener('pointermove', e => { if (e.pointerId === sid) mv(e); });
    const end = e => { if (e.pointerId !== sid) return; sid = null; joy.x = joy.y = 0; knob.style.transform = ''; stick.classList.remove('on'); stick.style.left = ''; stick.style.top = ''; };
    zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
  }
  document.querySelectorAll('.actions button').forEach(b => {
    const a = b.dataset.act;
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (a === 'enter') enter(); else if (a === 'jump') jumpQ = true; else if (a === 'gear') chooseWeapon(selected + 1);
      else if (a === 'run') { runToggle = !runToggle; b.classList.toggle('on', runToggle); }
      else if (a === 'fire') { firing = true; fire(); }
    });
    if (a === 'fire') ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { firing = false; }));
  });

  /* ---------------- minimap ---------------- */
  const mm = $('#mm'), mx = mm.getContext('2d'), RANGE = 150;
  let mmT = 0;
  function drawMap() {
    const W = mm.width, H = mm.height, s = W / (2 * RANGE), ct = Math.cos(yaw), st = Math.sin(yaw), px = player.position.x, pz = player.position.z;
    const P = (wx2, wz2) => { const dx = wx2 - px, dz = wz2 - pz; return [W / 2 + (-dx * ct + dz * st) * s, H / 2 - (dx * st + dz * ct) * s]; };
    mx.fillStyle = '#0d1a21'; mx.fillRect(0, 0, W, H);
    mx.fillStyle = '#1d2c34';
    for (const b of solids) {
      if (Math.abs((b.x0 + b.x1) / 2 - px) > RANGE * 1.2 || Math.abs((b.z0 + b.z1) / 2 - pz) > RANGE * 1.2) continue;
      const c = [P(b.x0, b.z0), P(b.x1, b.z0), P(b.x1, b.z1), P(b.x0, b.z1)]; mx.beginPath(); mx.moveTo(c[0][0], c[0][1]); for (let i = 1; i < 4; i++) mx.lineTo(c[i][0], c[i][1]); mx.fill();
    }
    mx.strokeStyle = '#59686f'; mx.lineWidth = ROAD_W * s; mx.lineCap = 'butt';
    for (let k = -6; k <= 6; k++) { const p = k * GRID; let a = P(-330, p), b = P(330, p); mx.beginPath(); mx.moveTo(a[0], a[1]); mx.lineTo(b[0], b[1]); mx.stroke(); a = P(p, -330); b = P(p, 330); mx.beginPath(); mx.moveTo(a[0], a[1]); mx.lineTo(b[0], b[1]); mx.stroke(); }
    if (missionIndex < missions.length) {
      const m = missions[missionIndex]; let [x, y] = P(m.pos.x, m.pos.z), dx = x - W / 2, dy = y - H / 2; const d = Math.hypot(dx, dy), lim = W / 2 - 9;
      if (d > lim) { x = W / 2 + dx / d * lim; y = H / 2 + dy / d * lim; }
      mx.fillStyle = '#f4bd45'; mx.strokeStyle = '#fff'; mx.lineWidth = 2; mx.beginPath(); mx.arc(x, y, d > lim ? 5 : 7, 0, 7); mx.fill(); mx.stroke();
    }
    if (police.visible) { const [x, y] = P(police.position.x, police.position.z); mx.fillStyle = '#ff3b3b'; mx.beginPath(); mx.arc(x, y, 4, 0, 7); mx.fill(); }
    mx.fillStyle = '#fff'; mx.beginPath(); mx.moveTo(W / 2, H / 2 - 8); mx.lineTo(W / 2 + 6, H / 2 + 6); mx.lineTo(W / 2 - 6, H / 2 + 6); mx.closePath(); mx.fill();
  }

  /* ---------------- physics helpers ---------------- */
  function collide(pos, r) {
    let hit = false;
    for (const s of solids) {
      if (pos.x > s.x0 - r && pos.x < s.x1 + r && pos.z > s.z0 - r && pos.z < s.z1 + r) {
        const l = pos.x - (s.x0 - r), rr = (s.x1 + r) - pos.x, u = pos.z - (s.z0 - r), d = (s.z1 + r) - pos.z, m = Math.min(l, rr, u, d);
        if (m === l) pos.x = s.x0 - r; else if (m === rr) pos.x = s.x1 + r; else if (m === u) pos.z = s.z0 - r; else pos.z = s.z1 + r;
        hit = true;
      }
    }
    return hit;
  }
  const clock = new THREE.Clock();
  let walkT = 0, lastVeh = '', lastLoc = '';

  /* ---------------- update ---------------- */
  function update(dt) {
    cooldown = Math.max(0, cooldown - dt);
    if (firing || keys.j) fire();
    // input axes (keyboard + stick)
    let ax = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + joy.x;
    let ay = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) + joy.y;
    ax = clamp(ax, -1, 1); ay = clamp(ay, -1, 1);
    const f = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)), r = new THREE.Vector3(-f.z, 0, f.x);   // r = screen right

    if (active) {
      const u = active.userData, thr = ay, topSpeed = u.type === 'bike' ? 26 : 20;
      u.speed += thr * (thr * u.speed < 0 ? 32 : 14) * dt;
      u.speed -= u.speed * (keys[' '] ? 3.2 : (thr ? .55 : 1.1)) * dt;
      u.speed = clamp(u.speed, -7, topSpeed);
      active.rotation.y -= ax * dt * 1.9 * clamp(u.speed / 6, -1, 1);
      active.translateZ(u.speed * dt);
      if (collide(active.position, u.radius)) u.speed *= -.3;
      for (const c of cars) if (c !== active) { const dx = active.position.x - c.position.x, dz = active.position.z - c.position.z, d = Math.hypot(dx, dz); if (d < 2.4 && d > .01) { active.position.x += dx / d * (2.4 - d); active.position.z += dz / d * (2.4 - d); u.speed *= .6; } }
      player.position.copy(active.position); player.rotation.y = active.rotation.y;
      if (performance.now() - lastLook > 1400) yaw += angDiff(active.rotation.y, yaw) * Math.min(1, dt * 2.4);
    } else {
      const move = new THREE.Vector3().addScaledVector(f, ay).addScaledVector(r, ax);
      const mag = Math.min(1, move.length()); if (mag > 0) move.normalize();
      const run = keys.shift || runToggle || (touchUI && mag > .9);
      const sp = (run ? 11 : 5.5) * mag;
      player.position.addScaledVector(move, sp * dt);
      if (mag > 0) { const want = Math.atan2(move.x, move.z); player.rotation.y += angDiff(want, player.rotation.y) * Math.min(1, dt * 14); }
      let vy = player.userData.vy || 0;
      if ((keys[' '] || jumpQ) && player.position.y <= .01) vy = 6.2;
      jumpQ = false; vy -= 17 * dt; player.position.y = Math.max(0, player.position.y + vy * dt); if (player.position.y === 0 && vy < 0) vy = 0; player.userData.vy = vy;
      collide(player.position, .45);
      walkT += dt * (run ? 11 : 7) * mag; swing(player, Math.sin(walkT) * .8 * mag);
      for (const c of cars) if (c.userData.ai && c.position.distanceTo(player.position) < 1.8) { const d = player.position.clone().sub(c.position); d.y = 0; d.normalize(); player.position.addScaledVector(d, 2.5); if (flashT <= 0) { toast(t('hit')); flashT = 1.2; } }
    }
    flashT -= dt;
    player.position.x = clamp(player.position.x, -500, 500); player.position.z = clamp(player.position.z, -500, 500);

    // pedestrians
    for (const p of npcs) {
      const u = p.userData;
      if (u.down > 0) { u.down -= dt; p.rotation.x = u.down > .4 ? -Math.PI / 2 : -Math.PI / 2 * (u.down / .4); p.position.y = u.down > .4 ? .35 : 0; continue; }
      p.rotation.x = 0; p.position.y = GY; u.phase += dt * .5;
      const s = Math.sin(u.phase) * 14, c = Math.cos(u.phase);
      p.position.set(u.home.x + u.dir.x * s, GY, u.home.z + u.dir.z * s);
      p.rotation.y = Math.atan2(u.dir.x * c, u.dir.z * c); swing(p, Math.sin(u.phase * 9) * .6);
    }
    // traffic
    for (const c of cars) if (c !== active && c.userData.ai) {
      const sp = c.userData.cruise; c.position.x += Math.sin(c.rotation.y) * sp * dt; c.position.z += Math.cos(c.rotation.y) * sp * dt;
      if (c.position.x > 330) c.position.x = -330; else if (c.position.x < -330) c.position.x = 330;
      if (c.position.z > 330) c.position.z = -330; else if (c.position.z < -330) c.position.z = 330;
    }
    train.position.x = ((performance.now() / 1000 * 22) % 700) - 350;

    // missions
    if (missionStarted && missionIndex < missions.length && player.position.distanceTo(missions[missionIndex].pos) < 7) {
      const m = missions[missionIndex]; if (missionIndex === 3 && wanted > 0) { wanted = 0; police.visible = false; setWanted(); } cash += m.reward; setMoney(); toast(t('mOk', { n: m.reward.toLocaleString() })); missionIndex++; missionStarted = false; save(); refreshMission();
    }
    marker.rotation.z += dt * .8;

    // bolts
    for (let i = bolts.length - 1; i >= 0; i--) {
      const b = bolts[i]; b.position.addScaledVector(b.userData.dir, dt * b.userData.speed); b.userData.life -= dt;
      for (const n of npcs) if (!n.userData.down && Math.abs(n.position.x - b.position.x) < 1 && Math.abs(n.position.z - b.position.z) < 1) { n.userData.down = 2.6; b.userData.life = 0; }
      if (b.userData.life <= 0) { scene.remove(b); bolts.splice(i, 1); }
    }

    // police
    if (wanted > 0 && police.visible) {
      const d = player.position.clone().sub(police.position); d.y = 0; const dist = d.length();
      if (dist < 3.4) busted();
      else {
        d.normalize(); const sp = 6 + wanted * 1.8; police.position.addScaledVector(d, dt * sp); police.rotation.y = Math.atan2(d.x, d.z); collide(police.position, 1.3);
        flashT2 = (flashT2 || 0) + dt; const on = Math.floor(flashT2 * 6) % 2 === 0; lightA.visible = on; lightB.visible = !on;
        if (police.position.distanceTo(lastPolicePos) < .4) { stuckT += dt; if (stuckT > 3) { spawnPolice(60); } } else { stuckT = 0; lastPolicePos.copy(police.position); }
        if (dist > 120) { escapeT += dt; if (escapeT > 6) { wanted = 0; police.visible = false; setWanted(); toast(t('escaped')); escapeT = 0; } } else escapeT = 0;
      }
    }

    // camera
    const target = player.position.clone(); target.y += 1.4;
    const off = new THREE.Vector3(-Math.sin(yaw) * camDist, camDist * .54, -Math.cos(yaw) * camDist);
    camera.position.lerp(target.clone().add(off), 1 - Math.pow(.001, dt)); camera.lookAt(target);
    sun.target.position.copy(player.position); sun.position.copy(player.position).add(SUN_OFF);

    // HUD text only when it changes
    const vt = active ? t(active.userData.type === 'bike' ? 'bike' : 'car') : t('foot'); if (vt !== lastVeh) { el.vehicle.textContent = vt; lastVeh = vt; }
    const lt = player.position.x < -310 ? t('river') : (Math.abs(player.position.x) < 100 && Math.abs(player.position.z) < 100 ? t('center') : t('outer')); if (lt !== lastLoc) { el.loc.textContent = lt; lastLoc = lt; }
    mmT += dt; if (mmT > .06) { mmT = 0; drawMap(); }
  }
  let flashT2 = 0;

  function resize() { const w = innerWidth, h = innerHeight; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); }
  addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));

  function animate() { requestAnimationFrame(animate); update(Math.min(clock.getDelta(), .04)); renderer.render(scene, camera); }
  camera.position.set(0, 6, -6); animate();
  if (DEBUG) window.__gta = { player, cars, npcs, solids, police, get state() { return { cash, wanted, missionIndex, owned, active: !!active, yaw }; }, set: o => { if ('wanted' in o) { wanted = o.wanted; setWanted(); } }, keys, joy, fire, enter, scene, camera, renderer, missions, bolts, press: k => { keys[k] = true; }, release: k => { keys[k] = false; }, startMission: () => el.mbtn.click() };
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const l = $('#loading'); l.style.opacity = 0; setTimeout(() => l.remove(), 650);
    toast(t('welcome')); if (touchUI && innerHeight > innerWidth) setTimeout(() => toast(t('rotate')), 2600);
  }));
  if (EMBED) setTimeout(() => { try { window.focus(); } catch (_) { } }, 100);
}

main().catch(failLoad);
