/* ============================================================================
   ISAYAT HOSSAIN KHAN (IHK) — REAL-TIME 360° 3D WEBGL / THREE.JS STUDIO ENGINE
   Next-Gen Third-Person Interactive 3D Penthouse Studio (GTA Follow Cam + 360°
   Free Orbit + Direct 3D Raycast Drag + WASD/Joystick Movement + 7 Physically
   Aligned 3D Stations with Live CanvasTextures, PBR Materials & Soft Shadows)
   ============================================================================ */
(() => {
  'use strict';

  const THREE = window.THREE;
  if (!THREE) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const container = $('#pstudioDiorama');
  const canvas = $('#studioCartoonCanvas');
  if (!container || !canvas) return;

  /* ---------------- 1. STATION DEFINITIONS (EXACT 3D METER COORDINATES) ---------------- */
  const STATION_KEYS = ['piano', 'guitar', 'whiteboard', 'aquarium', 'camera', 'editing', 'bidesk'];

  const STATIONS = {
    piano: {
      key: 'piano',
      name: 'Yamaha 88-Key Stage Piano',
      short: '🎹 Yamaha 88-Key Stage Piano',
      wit: '“Yamaha-trained — usually Chopin, unless a campaign deadline calls for Interstellar.”',
      objPos: new THREE.Vector3(-3.20, 0, -1.55),
      standPos: new THREE.Vector3(-2.72, 0, -0.94),
      lookAt: new THREE.Vector3(-3.24, 0.85, -1.60),
      camOffset: new THREE.Vector3(2.25, 1.72, 0.65),
      color: 0x0a61c9,
      hex: '#0A61C9',
      kicker: '3D STUDIO // YAMAHA CERTIFIED PIANIST & APAC MUSIC EXEC',
      title: '88-Key Digital Stage Piano — Concert Precision & Live Keys',
      desc: 'Trained on the Professional Course in Piano at Yamaha Music Bangladesh; performed Obak Bhalobasha, Interstellar & live keys across 30+ APAC concerts.',
      ask: "Tell me about Isayat's piano playing, Yamaha certification, and stage leadership",
      goto: 'studio',
      gotoLbl: 'Play Piano Videos →'
    },
    guitar: {
      key: 'guitar',
      name: 'Dreadnought Acoustic Guitar',
      short: '🎸 Acoustic Stage Guitar',
      wit: '“2× Inter-University Music Fest Champion — still fine-tuning the G-string between briefs.”',
      objPos: new THREE.Vector3(-4.05, 0, 0.95),
      standPos: new THREE.Vector3(-3.25, 0, 0.98),
      lookAt: new THREE.Vector3(-1.10, 1.05, 2.50),
      camOffset: new THREE.Vector3(2.55, 1.78, 2.65),
      color: 0xd99b26,
      hex: '#D99B26',
      kicker: '3D STUDIO // AIUB PERFORMING ARTS CLUB (APAC) LEADERSHIP',
      title: 'Acoustic & Stage Guitar — 2× Music Fest Champion',
      desc: 'Alongside piano & keyboards, acoustic guitar fuels jam sessions, 200+ musician auditions, and winning Kristy Music Fest 2025 & BUP Folk Fest 2024.',
      ask: "How does Isayat's leadership as APAC Music Executive (guitar, piano, 30+ concerts) translate to brand teamwork?",
      goto: 'studio',
      gotoLbl: 'Open Music Stage →'
    },
    whiteboard: {
      key: 'whiteboard',
      name: 'IMC Strategy Glassboard',
      short: '💡 IMC Strategy Whiteboard',
      wit: '“90% Eid social TTL conversion beats a 5% cold leaflet — the funnel math never lies.”',
      objPos: new THREE.Vector3(1.35, 0, -2.72),
      standPos: new THREE.Vector3(1.12, 0, -1.96),
      lookAt: new THREE.Vector3(1.35, 1.38, -2.72),
      camOffset: new THREE.Vector3(-1.85, 1.85, 2.45),
      color: 0x4f46e5,
      hex: '#4F46E5',
      kicker: '3D STUDIO // BRAND ACTIVATION & IMC FUNNEL ARCHITECTURE',
      title: 'Standing IMC Whiteboard — Mapping Nestlé, PVM & ShopZe ROI',
      desc: 'Where Nestlé NesConnect, Nescafé Make Your World, Perfetti Van Melle Elevate 2.0, and ShopZe TTL/BTL campaigns are engineered from insight to conversion.',
      ask: 'Why should I hire Isayat in my brand team?',
      goto: 'experience',
      gotoLbl: 'View FMCG Campaigns →'
    },
    aquarium: {
      key: 'aquarium',
      name: 'African Cichlid Aquarium',
      short: '🐠 African Cichlid Aquarium',
      wit: '“Even my African Cichlids track their feeding schedule better than most spreadsheets.”',
      objPos: new THREE.Vector3(-1.15, 0, -2.80),
      standPos: new THREE.Vector3(-1.52, 0, -1.98),
      lookAt: new THREE.Vector3(-1.15, 1.22, -2.80),
      camOffset: new THREE.Vector3(1.85, 1.82, 2.45),
      color: 0x0ea5e9,
      hex: '#0EA5E9',
      kicker: '3D STUDIO // LIVING AQUATIC ECOSYSTEM & CALM FOCUS',
      title: 'Rimless African Cichlid Tank — Patience, Precision & FishMingo Roots',
      desc: 'Maintaining a thriving aquarium of colorful African Cichlid fishes brings calm analytical focus to my workspace — and inspired FishMingo.',
      ask: "How do Isayat's Cichlid fish tank, music, and studio passions reflect his work ethic for our team?",
      goto: 'products',
      gotoLbl: 'Explore FishMingo →'
    },
    camera: {
      key: 'camera',
      name: '4K Cinema Camera Rig',
      short: '🎬 4K Cinema Camera Rig',
      wit: '“1st Place TVC Champion — framing the story so the brand never needs an excuse.”',
      objPos: new THREE.Vector3(-0.85, 0, 1.05),
      standPos: new THREE.Vector3(-0.34, 0, 1.48),
      lookAt: new THREE.Vector3(-1.35, 1.20, 0.65),
      camOffset: new THREE.Vector3(2.10, 1.80, 2.15),
      color: 0xd83f87,
      hex: '#D83F87',
      kicker: '3D STUDIO // CINEMATOGRAPHY & COMMERCIAL TVC DIRECTION',
      title: '4K Cinema Camera & Fluid Tripod — 1st Place SMC TVC Champion',
      desc: 'From co-founding B.A.F Shaheen Photography Club to scripting, shooting & directing the winning AIUB × SMC Safety Kit commercial TVC.',
      ask: "Why does Isayat's TVC direction and cinematography give a brand team an unfair creative advantage?",
      goto: 'studio',
      gotoLbl: 'Watch TVC & Films →'
    },
    editing: {
      key: 'editing',
      name: 'MacBook Post-Production Suite',
      short: '💻 Post-Production Suite',
      wit: '“Exporting Final_Cut_v3.mp4 — quietly promising myself there won’t be a v4.”',
      objPos: new THREE.Vector3(1.62, 0, 1.38),
      standPos: new THREE.Vector3(1.62, 0, 2.04),
      lookAt: new THREE.Vector3(1.62, 0.95, 1.38),
      camOffset: new THREE.Vector3(-2.05, 1.88, 2.10),
      color: 0x059669,
      hex: '#059669',
      kicker: '3D STUDIO // COMMERCIAL REEL & POST-PRODUCTION SUITE',
      title: 'Video-Editing Workstation — +83% Views Lift & 346+ Shipped Assets',
      desc: 'Multi-track commercial editing — producing 127+ travel reels/posters for Wanderlust (+83% views, 20% lead conv.) and 17+ ShopZe reels.',
      ask: "How did Isayat drive +83% social views and 92% engagement through his video editing and creative designs?",
      goto: 'studio',
      gotoLbl: 'Browse 346+ Works →'
    },
    bidesk: {
      key: 'bidesk',
      name: 'Dual-Monitor Power BI Desk',
      short: '📊 Dual-Monitor Power BI Desk',
      wit: '“15,368 FMCG rows modeled — turning noisy channel data into Monday-morning clarity.”',
      objPos: new THREE.Vector3(3.58, 0, -0.55),
      standPos: new THREE.Vector3(2.82, 0, -0.22),
      lookAt: new THREE.Vector3(3.62, 1.15, -0.58),
      camOffset: new THREE.Vector3(-2.35, 1.85, 2.25),
      color: 0x0e94b2,
      hex: '#0E94B2',
      kicker: '3D STUDIO // BUSINESS ANALYTICS & POWER BI COMMAND DESK',
      title: 'Dual-Curved-Monitor BI Desk — Power BI DAX, SQL & Excel VBA',
      desc: 'Where 15,368 omnichannel & e-commerce sales rows and 1,480 HR attrition records become interactive Power BI & Excel VBA decision systems.',
      ask: 'Why should we hire Isayat for e-Commerce Analytics & Activation?',
      goto: 'dashboards',
      gotoLbl: 'Launch Live BI Hub →'
    }
  };

  /* ---------------- 2. THREE.JS SCENE, RENDERER, CAMERA & LIGHTING ---------------- */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
  } catch (_) {
    return;
  }

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeaf3fa);
  scene.fog = new THREE.FogExp2(0xeaf3fa, 0.022);

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.15, 65);
  camera.position.set(0.4, 4.35, 7.25);

  // Studio Daylight + Sun Shadow Rig
  const hemiLight = new THREE.HemisphereLight(0xf7fbff, 0xdfd3c3, 1.05);
  hemiLight.position.set(0, 8, 0);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfffaf0, 2.05);
  sunLight.position.set(5.8, 8.8, 5.4);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 1.0;
  sunLight.shadow.camera.far = 24.0;
  sunLight.shadow.camera.left = -6.4;
  sunLight.shadow.camera.right = 6.4;
  sunLight.shadow.camera.top = 6.0;
  sunLight.shadow.camera.bottom = -6.0;
  sunLight.shadow.bias = -0.00045;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0xc7e6ff, 0.72);
  rimLight.position.set(-6.2, 4.8, -4.5);
  scene.add(rimLight);

  const tankGlow = new THREE.PointLight(0x22d3ee, 1.15, 3.6);
  tankGlow.position.set(-1.15, 1.32, -2.65);
  scene.add(tankGlow);

  /* ---------------- 3. PROCEDURAL HIGH-DPI PBR TEXTURES ---------------- */
  function makeOakFloorTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#DCC4A4';
    g.fillRect(0, 0, 512, 512);
    const rows = 8;
    const rh = 512 / rows;
    const tones = ['#DFC7A7', '#D6BC9A', '#E3CCAEE0', '#D9C09E', '#E0C9AA'];
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      const offset = (r % 2) * 128;
      for (let x = -128; x < 512; x += 256) {
        g.fillStyle = tones[(r + Math.abs(x)) % tones.length].slice(0, 7);
        g.fillRect(x + offset, y, 255, rh - 1.5);
        // Subtle wood grain lines
        g.strokeStyle = 'rgba(138, 98, 58, 0.10)';
        g.lineWidth = 1;
        for (let k = 0; k < 5; k++) {
          g.beginPath();
          g.moveTo(x + offset, y + 8 + k * 11);
          g.bezierCurveTo(x + offset + 85, y + 5 + k * 11, x + offset + 170, y + 12 + k * 11, x + offset + 254, y + 8 + k * 11);
          g.stroke();
        }
      }
      g.fillStyle = 'rgba(115, 82, 48, 0.22)';
      g.fillRect(0, y + rh - 1.5, 512, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4.5, 3.5);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Live Dynamic Whiteboard Texture (Updates in real time as Isayat sketches!)
  const wbCanvas = document.createElement('canvas');
  wbCanvas.width = 512;
  wbCanvas.height = 320;
  const wbCtx = wbCanvas.getContext('2d');
  const wbTexture = new THREE.CanvasTexture(wbCanvas);
  if ('colorSpace' in wbTexture && THREE.SRGBColorSpace) wbTexture.colorSpace = THREE.SRGBColorSpace;

  function updateWhiteboardCanvas(t, active) {
    wbCtx.fillStyle = '#F9FCFF';
    wbCtx.fillRect(0, 0, 512, 320);
    // Subtle blueprint dot grid
    wbCtx.fillStyle = 'rgba(10, 97, 201, 0.10)';
    for (let x = 24; x < 500; x += 24) {
      for (let y = 24; y < 304; y += 24) {
        wbCtx.fillRect(x, y, 2, 2);
      }
    }
    wbCtx.fillStyle = '#072852';
    wbCtx.font = 'bold 17px sans-serif';
    wbCtx.fillText('IMC BRAND ACTIVATION & E-COMMERCE FUNNEL', 24, 34);

    // Campaign boxes
    const boxes = [
      { x: 26, y: 62, w: 120, h: 64, col: '#0A61C9', t1: 'NESTLÉ & PVM', t2: 'Campus Reach' },
      { x: 190, y: 62, w: 124, h: 64, col: '#0E94B2', t1: 'CONTENT & TVC', t2: '+83% Views' },
      { x: 358, y: 62, w: 126, h: 64, col: '#059669', t1: 'TTL CONVERSION', t2: '90% Eid ROI' }
    ];
    boxes.forEach((b) => {
      wbCtx.fillStyle = '#FFFFFF';
      wbCtx.strokeStyle = b.col;
      wbCtx.lineWidth = 3;
      wbCtx.strokeRect(b.x, b.y, b.w, b.h);
      wbCtx.fillStyle = b.col;
      wbCtx.font = 'bold 13px sans-serif';
      wbCtx.fillText(b.t1, b.x + 10, b.y + 25);
      wbCtx.fillStyle = '#334155';
      wbCtx.font = '600 13px sans-serif';
      wbCtx.fillText(b.t2, b.x + 10, b.y + 47);
    });

    // Animated connector arrows & live ROI growth curve
    const prog = active ? 0.35 + 0.65 * ((Math.sin(t * 1.8) + 1) * 0.5) : 1.0;
    wbCtx.strokeStyle = '#4F46E5';
    wbCtx.lineWidth = 3.5;
    wbCtx.beginPath();
    wbCtx.moveTo(148, 94);
    wbCtx.lineTo(188, 94);
    wbCtx.moveTo(316, 94);
    wbCtx.lineTo(356, 94);
    wbCtx.stroke();

    // Funnel growth curve at bottom
    wbCtx.strokeStyle = '#D83F87';
    wbCtx.lineWidth = 4;
    wbCtx.beginPath();
    const maxW = Math.round(310 * prog);
    for (let dx = 0; dx <= maxW; dx += 10) {
      const px = 34 + dx;
      const py = 264 - Math.pow(dx / 310, 1.45) * 96 - Math.sin(dx * 0.05 + t * 2) * 4;
      if (dx === 0) wbCtx.moveTo(px, py);
      else wbCtx.lineTo(px, py);
    }
    wbCtx.stroke();

    // Sticky notes on right
    const stickies = [
      { x: 374, y: 158, c: '#FEF08A', txt: '35+ Vendors' },
      { x: 374, y: 222, c: '#BAE6FD', txt: '100% Sell-Out' }
    ];
    stickies.forEach((s) => {
      wbCtx.fillStyle = s.c;
      wbCtx.fillRect(s.x, s.y, 106, 50);
      wbCtx.fillStyle = '#0F172A';
      wbCtx.font = 'bold 12px sans-serif';
      wbCtx.fillText(s.txt, s.x + 12, s.y + 30);
    });
    wbTexture.needsUpdate = true;
  }

  // Live NLE Editing Screen Texture & Dual Power BI Monitor Texture
  const nleCanvas = document.createElement('canvas');
  nleCanvas.width = 256;
  nleCanvas.height = 160;
  const nleCtx = nleCanvas.getContext('2d');
  const nleTexture = new THREE.CanvasTexture(nleCanvas);

  const biCanvas = document.createElement('canvas');
  biCanvas.width = 320;
  biCanvas.height = 180;
  const biCtx = biCanvas.getContext('2d');
  const biTexture = new THREE.CanvasTexture(biCanvas);

  function updateScreens(t) {
    // MacBook Pro NLE Multi-Track Timeline
    nleCtx.fillStyle = '#0B1526';
    nleCtx.fillRect(0, 0, 256, 160);
    nleCtx.fillStyle = '#162844';
    nleCtx.fillRect(10, 10, 145, 74);
    nleCtx.fillStyle = '#22B8CF';
    nleCtx.fillRect(165, 10, 80, 74);
    const tracks = ['#0EA5E9', '#EC4899', '#F59E0B', '#10B981'];
    tracks.forEach((col, i) => {
      nleCtx.fillStyle = col;
      nleCtx.fillRect(12, 95 + i * 14, 150 + Math.sin(t * 2 + i) * 35, 9);
    });
    const ph = 12 + ((t * 38) % 230);
    nleCtx.fillStyle = '#FFFFFF';
    nleCtx.fillRect(ph, 90, 2, 64);
    nleTexture.needsUpdate = true;

    // Power BI Executive Dual Monitor Dashboard
    biCtx.fillStyle = '#F4F9FD';
    biCtx.fillRect(0, 0, 320, 180);
    biCtx.fillStyle = '#0A61C9';
    biCtx.fillRect(0, 0, 320, 26);
    biCtx.fillStyle = '#FFFFFF';
    biCtx.font = 'bold 12px sans-serif';
    biCtx.fillText('POWER BI · 15,368 ROWS · +48.3% E-COM', 12, 17);
    const bCols = ['#0A61C9', '#0E94B2', '#10B981', '#D99B26', '#4F46E5', '#D83F87'];
    for (let i = 0; i < 6; i++) {
      const bh = 38 + Math.abs(Math.sin(t * 1.7 + i * 0.7)) * 78;
      biCtx.fillStyle = bCols[i];
      biCtx.fillRect(18 + i * 30, 158 - bh, 20, bh);
    }
    // Donut chart on right
    biCtx.strokeStyle = '#0E94B2';
    biCtx.lineWidth = 14;
    biCtx.beginPath();
    biCtx.arc(252, 104, 34, 0, Math.PI * 1.55);
    biCtx.stroke();
    biCtx.strokeStyle = '#D83F87';
    biCtx.beginPath();
    biCtx.arc(252, 104, 34, Math.PI * 1.55, Math.PI * 2);
    biCtx.stroke();
    biTexture.needsUpdate = true;
  }

  /* ---------------- 4. 3D PENTHOUSE ARCHITECTURE & ALL 7 3D STATIONS ---------------- */
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const interactiveTargets = []; // Meshes tagged with userData.stationKey
  function tagStation(root, key) {
    root.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.stationKey = key;
        interactiveTargets.push(obj);
      }
    });
  }

  // 4.1 Floor & Architectural Plinth (Exact top surface Y = 0.000!)
  const floorMat = new THREE.MeshStandardMaterial({
    map: makeOakFloorTexture(),
    roughness: 0.38,
    metalness: 0.04
  });
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.18, 7.8), floorMat);
  floorMesh.position.set(0, -0.09, 0);
  floorMesh.receiveShadow = true;
  worldGroup.add(floorMesh);

  const plinthTrim = new THREE.Mesh(
    new THREE.BoxGeometry(10.76, 0.06, 7.96),
    new THREE.MeshStandardMaterial({ color: 0xcbd8e6, roughness: 0.5 })
  );
  plinthTrim.position.set(0, -0.19, 0);
  worldGroup.add(plinthTrim);

  // Subtle Penthouse Back & Left Cutaway Walls with Panoramic Daylight Windows
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf6f9fc, roughness: 0.78 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xd0dCE8, roughness: 0.45, metalness: 0.15 });
  const skyGlassMat = new THREE.MeshBasicMaterial({ color: 0xdff1ff, transparent: true, opacity: 0.58 });

  // Back wall (Z = -3.82) with two large architectural window bays
  const backWall = new THREE.Group();
  const bwPillars = [
    [-4.3, 1.55, -3.82, 2.0, 3.1, 0.16],
    [-0.1, 1.55, -3.82, 1.7, 3.1, 0.16],
    [4.2, 1.55, -3.82, 2.2, 3.1, 0.16],
    [0, 2.85, -3.82, 10.6, 0.5, 0.16],
    [0, 0.28, -3.82, 10.6, 0.56, 0.16]
  ];
  bwPillars.forEach(([x, y, z, w, h, d]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = true;
    backWall.add(m);
  });
  [-2.1, 2.05].forEach((wx) => {
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 2.05), skyGlassMat);
    glass.position.set(wx, 1.58, -3.80);
    backWall.add(glass);
    for (let k = -1; k <= 1; k++) {
      const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.05, 0.06), frameMat);
      mullion.position.set(wx + k * 0.78, 1.58, -3.78);
      backWall.add(mullion);
    }
  });
  worldGroup.add(backWall);

  // Left acoustic-slat accent wall (X = -5.22)
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.1, 7.8), wallMat);
  leftWall.position.set(-5.22, 1.55, 0);
  leftWall.receiveShadow = true;
  worldGroup.add(leftWall);

  const slatMat = new THREE.MeshStandardMaterial({ color: 0xc59b6d, roughness: 0.55 });
  for (let i = 0; i < 14; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.55, 0.10), slatMat);
    slat.position.set(-5.12, 1.42, -2.6 + i * 0.34);
    slat.castShadow = true;
    worldGroup.add(slat);
  }

  // Station Floor Aura Beacons (Subtle glowing 3D rings on the hardwood floor — zero numbers!)
  const stationRings = {};
  STATION_KEYS.forEach((k) => {
    const st = STATIONS[k];
    const ringGeo = new THREE.RingGeometry(0.46, 0.54, 40);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: st.color,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(st.standPos.x, 0.006, st.standPos.z);
    worldGroup.add(ring);
    stationRings[k] = ring;
  });

  // ---- STATION 1: 88-KEY YAMAHA DIGITAL STAGE PIANO ----
  const pianoGroup = new THREE.Group();
  pianoGroup.position.copy(STATIONS.piano.objPos);
  pianoGroup.rotation.y = 0.42;
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1a2230, roughness: 0.42, metalness: 0.55 });
  const whiteKeyMat = new THREE.MeshStandardMaterial({ color: 0xfafcff, roughness: 0.22 });
  const blackKeyMat = new THREE.MeshStandardMaterial({ color: 0x11161f, roughness: 0.28 });

  // Z-Stand legs & crossbar
  [-0.58, 0.58].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.42), darkMetal);
    leg.position.set(lx, 0.37, 0);
    leg.castShadow = true;
    pianoGroup.add(leg);
  });
  const pianoBody = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.11, 0.40), darkMetal);
  pianoBody.position.set(0, 0.77, 0);
  pianoBody.castShadow = true;
  pianoBody.receiveShadow = true;
  pianoGroup.add(pianoBody);

  const musicRest = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.24, 0.02), darkMetal);
  musicRest.position.set(0, 0.94, -0.13);
  musicRest.rotation.x = -0.22;
  pianoGroup.add(musicRest);

  const pianoKeys3D = [];
  for (let i = 0; i < 26; i++) {
    const wk = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.026, 0.16), whiteKeyMat);
    wk.position.set(-0.60 + i * 0.048, 0.835, 0.09);
    pianoGroup.add(wk);
    pianoKeys3D.push(wk);
    if (i % 7 !== 2 && i % 7 !== 6 && i < 25) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.032, 0.10), blackKeyMat);
      bk.position.set(-0.576 + i * 0.048, 0.852, 0.06);
      pianoGroup.add(bk);
    }
  }
  tagStation(pianoGroup, 'piano');
  worldGroup.add(pianoGroup);

  // ---- STATION 2: ACOUSTIC GUITAR ON STAND + STUDIO AMP ----
  const guitarStationGroup = new THREE.Group();
  guitarStationGroup.position.copy(STATIONS.guitar.objPos);
  guitarStationGroup.rotation.y = 0.65;

  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.04, 20), darkMetal);
  standBase.position.y = 0.02;
  guitarStationGroup.add(standBase);
  const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.72, 12), darkMetal);
  standStem.position.set(0, 0.38, -0.06);
  guitarStationGroup.add(standStem);

  // Vintage studio amp beside guitar stand
  const ampBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.38, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x273244, roughness: 0.65 })
  );
  ampBox.position.set(-0.46, 0.19, -0.18);
  ampBox.castShadow = true;
  guitarStationGroup.add(ampBox);

  // Sculpted 3D Acoustic Guitar Mesh (moves seamlessly from stand into Isayat's hands!)
  function createAcousticGuitarMesh() {
    const g = new THREE.Group();
    const spruce = new THREE.MeshStandardMaterial({ color: 0xd8973c, roughness: 0.34, metalness: 0.05 });
    const mahogany = new THREE.MeshStandardMaterial({ color: 0x5c2c12, roughness: 0.45 });
    const ebony = new THREE.MeshStandardMaterial({ color: 0x1b1918, roughness: 0.35 });

    const lowerBout = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.095, 24), spruce);
    lowerBout.rotation.x = Math.PI / 2;
    lowerBout.position.set(0, 0, 0);
    lowerBout.castShadow = true;
    g.add(lowerBout);

    const upperBout = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.092, 24), spruce);
    upperBout.rotation.x = Math.PI / 2;
    upperBout.position.set(0, 0.20, 0);
    upperBout.castShadow = true;
    g.add(upperBout);

    const soundHole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.098, 20), ebony);
    soundHole.rotation.x = Math.PI / 2;
    soundHole.position.set(0, 0.12, 0.002);
    g.add(soundHole);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.02), mahogany);
    bridge.position.set(0, -0.04, 0.052);
    g.add(bridge);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.48, 0.026), mahogany);
    neck.position.set(0, 0.54, 0.01);
    neck.castShadow = true;
    g.add(neck);

    const headStock = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.13, 0.022), mahogany);
    headStock.position.set(0, 0.83, 0.005);
    g.add(headStock);
    return g;
  }

  const standGuitarMesh = createAcousticGuitarMesh();
  standGuitarMesh.position.set(0, 0.30, 0.04);
  standGuitarMesh.rotation.x = -0.16;
  guitarStationGroup.add(standGuitarMesh);

  tagStation(guitarStationGroup, 'guitar');
  worldGroup.add(guitarStationGroup);

  // ---- STATION 3: RIMLESS GLASS AFRICAN CICHLID AQUARIUM ----
  const aquariumGroup = new THREE.Group();
  aquariumGroup.position.copy(STATIONS.aquarium.objPos);

  const cabMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.45 });
  const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.86, 0.52), cabMat);
  cabinet.position.y = 0.43;
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  aquariumGroup.add(cabinet);

  const waterVolume = new THREE.Mesh(
    new THREE.BoxGeometry(1.30, 0.56, 0.46),
    new THREE.MeshPhysicalMaterial({
      color: 0x18b4d8,
      transparent: true,
      opacity: 0.44,
      roughness: 0.08,
      metalness: 0.02
    })
  );
  waterVolume.position.y = 1.16;
  aquariumGroup.add(waterVolume);

  const glassTank = new THREE.Mesh(
    new THREE.BoxGeometry(1.33, 0.64, 0.49),
    new THREE.MeshPhysicalMaterial({
      color: 0xe6f8ff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.05,
      metalness: 0.1
    })
  );
  glassTank.position.y = 1.19;
  aquariumGroup.add(glassTank);

  const sandBed = new THREE.Mesh(
    new THREE.BoxGeometry(1.28, 0.06, 0.44),
    new THREE.MeshStandardMaterial({ color: 0xe5d3b3, roughness: 0.85 })
  );
  sandBed.position.y = 0.89;
  aquariumGroup.add(sandBed);

  // Aquatic plants & rocks inside tank
  const plantMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.55 });
  [-0.45, -0.18, 0.26, 0.48].forEach((px, idx) => {
    const plant = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28 + (idx % 2) * 0.09, 8), plantMat);
    plant.position.set(px, 1.04, (idx % 2 === 0 ? -0.10 : 0.08));
    aquariumGroup.add(plant);
  });

  const ledHood = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.035, 0.16), darkMetal);
  ledHood.position.y = 1.58;
  aquariumGroup.add(ledHood);

  // 7 Real 3D Swimming Cichlid Fishes + Falling 3D Pellets
  const fishes3D = [];
  const fishColors = [0xfbbf24, 0x0ea5e9, 0xf43f5e, 0x38bdf8, 0x34d399, 0xa855f7, 0xf59e0b];
  fishColors.forEach((col, i) => {
    const fg = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.28, metalness: 0.12 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), fMat);
    body.scale.set(1.55, 0.85, 0.48);
    fg.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.065, 4), fMat);
    tail.rotation.z = Math.PI / 2;
    tail.position.x = -0.075;
    fg.add(tail);
    fg.position.set(-0.45 + (i * 0.15), 1.05 + (i % 3) * 0.12, (i % 2 ? 0.08 : -0.08));
    aquariumGroup.add(fg);
    fishes3D.push({
      group: fg,
      tail,
      vx: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.08),
      baseY: 1.02 + (i % 4) * 0.09,
      phase: i * 1.1
    });
  });

  const pellets3D = Array.from({ length: 5 }, (_, i) => {
    const pm = new THREE.Mesh(
      new THREE.SphereGeometry(0.016, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.4 })
    );
    pm.position.set(-0.20 + i * 0.09, 1.48 - i * 0.08, 0.04);
    pm.visible = false;
    aquariumGroup.add(pm);
    return pm;
  });

  tagStation(aquariumGroup, 'aquarium');
  worldGroup.add(aquariumGroup);

  // ---- STATION 4: 4K CINEMA CAMERA ON FLUID TRIPOD ----
  const cameraGroup = new THREE.Group();
  cameraGroup.position.copy(STATIONS.camera.objPos);

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.3;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 1.18, 10), darkMetal);
    leg.position.set(Math.cos(ang) * 0.18, 0.56, Math.sin(ang) * 0.18);
    leg.rotation.z = -Math.cos(ang) * 0.26;
    leg.rotation.x = Math.sin(ang) * 0.26;
    leg.castShadow = true;
    cameraGroup.add(leg);
  }
  const cameraHeadGroup = new THREE.Group();
  cameraHeadGroup.position.y = 1.16;
  cameraHeadGroup.rotation.y = -0.65;

  const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.16, 0.26), darkMetal);
  camBody.castShadow = true;
  cameraHeadGroup.add(camBody);

  const matteBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.10), blackKeyMat);
  matteBox.position.set(0, 0, -0.20);
  cameraHeadGroup.add(matteBox);

  const lcdScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.095, 0.015),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  lcdScreen.position.set(-0.17, 0.05, 0.02);
  lcdScreen.rotation.y = 0.45;
  cameraHeadGroup.add(lcdScreen);

  cameraGroup.add(cameraHeadGroup);
  tagStation(cameraGroup, 'camera');
  worldGroup.add(cameraGroup);

  // ---- STATION 5: ROLLING GLASS & ALUMINUM IMC STRATEGY WHITEBOARD ----
  const wbGroup = new THREE.Group();
  wbGroup.position.copy(STATIONS.whiteboard.objPos);
  wbGroup.rotation.y = -0.18;

  const aluMat = new THREE.MeshStandardMaterial({ color: 0xbac7d6, roughness: 0.35, metalness: 0.65 });
  [-0.78, 0.78].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.84, 12), aluMat);
    post.position.set(px, 0.92, 0);
    post.castShadow = true;
    wbGroup.add(post);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.56), aluMat);
    foot.position.set(px, 0.02, 0);
    wbGroup.add(foot);
  });
  const wbFrame = new THREE.Mesh(new THREE.BoxGeometry(1.58, 1.02, 0.04), aluMat);
  wbFrame.position.set(0, 1.38, 0);
  wbFrame.castShadow = true;
  wbGroup.add(wbFrame);

  const wbBoardFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.50, 0.94),
    new THREE.MeshBasicMaterial({ map: wbTexture })
  );
  wbBoardFace.position.set(0, 1.38, 0.024);
  wbGroup.add(wbBoardFace);

  tagStation(wbGroup, 'whiteboard');
  worldGroup.add(wbGroup);

  // ---- STATION 6: MACBOOK PRO POST-PRODUCTION DESK ----
  const editGroup = new THREE.Group();
  editGroup.position.copy(STATIONS.editing.objPos);

  const oakTopMat = new THREE.MeshStandardMaterial({ color: 0xd7b388, roughness: 0.42 });
  const whiteLegMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.4, metalness: 0.2 });

  const editTop = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.05, 0.66), oakTopMat);
  editTop.position.y = 0.74;
  editTop.castShadow = true;
  editTop.receiveShadow = true;
  editGroup.add(editTop);

  [-0.56, 0.56].forEach((lx) => {
    [-0.26, 0.26].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.72, 0.045), whiteLegMat);
      leg.position.set(lx, 0.36, lz);
      leg.castShadow = true;
      editGroup.add(leg);
    });
  });

  // Open Space-Silver MacBook Pro facing +Z (where Isayat stands at Z = 2.04)
  const macBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.016, 0.25), aluMat);
  macBase.position.set(0, 0.775, 0.04);
  editGroup.add(macBase);

  const macLid = new THREE.Group();
  macLid.position.set(0, 0.78, -0.08);
  macLid.rotation.x = -0.24;
  const macBack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.012), aluMat);
  macBack.position.y = 0.12;
  macBack.castShadow = true;
  macLid.add(macBack);
  const macDisp = new THREE.Mesh(
    new THREE.PlaneGeometry(0.335, 0.215),
    new THREE.MeshBasicMaterial({ map: nleTexture })
  );
  macDisp.position.set(0, 0.12, 0.008);
  macLid.add(macDisp);
  editGroup.add(macLid);

  const deskCoffeeMug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.032, 0.085, 14),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 })
  );
  deskCoffeeMug.position.set(0.36, 0.805, 0.10);
  editGroup.add(deskCoffeeMug);

  tagStation(editGroup, 'editing');
  worldGroup.add(editGroup);

  // ---- STATION 7: DUAL-CURVED-MONITOR POWER BI COMMAND DESK ----
  const biGroup = new THREE.Group();
  biGroup.position.copy(STATIONS.bidesk.objPos);
  biGroup.rotation.y = -1.22;

  const biTop = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.055, 0.76), oakTopMat);
  biTop.position.y = 0.75;
  biTop.castShadow = true;
  biTop.receiveShadow = true;
  biGroup.add(biTop);

  [-0.78, 0.78].forEach((lx) => {
    [-0.30, 0.30].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.73, 0.05), whiteLegMat);
      leg.position.set(lx, 0.365, lz);
      leg.castShadow = true;
      biGroup.add(leg);
    });
  });

  // Two Angled 27" Executive BI Monitors
  [-0.36, 0.36].forEach((mx, idx) => {
    const monGroup = new THREE.Group();
    monGroup.position.set(mx, 0.78, -0.14);
    monGroup.rotation.y = idx === 0 ? 0.20 : -0.20;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.22, 10), aluMat);
    stand.position.y = 0.11;
    monGroup.add(stand);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.38, 0.022), darkMetal);
    panel.position.y = 0.34;
    panel.castShadow = true;
    monGroup.add(panel);
    const scr = new THREE.Mesh(
      new THREE.PlaneGeometry(0.60, 0.34),
      new THREE.MeshBasicMaterial({ map: biTexture })
    );
    scr.position.set(0, 0.34, 0.013);
    monGroup.add(scr);
    biGroup.add(monGroup);
  });

  // Floating Holographic 3D BI Bars above Desk when active!
  const holoBarsGroup = new THREE.Group();
  holoBarsGroup.position.set(0, 0.88, 0.16);
  const holoBars = [0x0a61c9, 0x0e94b2, 0x10b981, 0xd99b26].map((col, idx) => {
    const bm = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.26, 0.075),
      new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.38,
        transparent: true,
        opacity: 0.86
      })
    );
    bm.position.set(-0.18 + idx * 0.12, 0.13, 0);
    holoBarsGroup.add(bm);
    return bm;
  });
  biGroup.add(holoBarsGroup);

  tagStation(biGroup, 'bidesk');
  worldGroup.add(biGroup);

  // Decorative Studio Rug, Volumetric Sunlight Shafts, Wall Trophy Shelf & Greenery
  const rugGeo = new THREE.PlaneGeometry(4.4, 2.9);
  rugGeo.rotateX(-Math.PI / 2);
  const rugMat = new THREE.MeshStandardMaterial({ color: 0xe6eff7, roughness: 0.92 });
  const rugMesh = new THREE.Mesh(rugGeo, rugMat);
  rugMesh.position.set(0.35, 0.003, 0.25);
  rugMesh.receiveShadow = true;
  worldGroup.add(rugMesh);

  const rugBorder = new THREE.Mesh(
    new THREE.RingGeometry(1.75, 1.82, 4).rotateX(-Math.PI / 2).rotateY(Math.PI / 4),
    new THREE.MeshBasicMaterial({ color: 0x0e94b2, transparent: true, opacity: 0.22 })
  );
  rugBorder.scale.set(1.45, 1, 0.95);
  rugBorder.position.set(0.35, 0.004, 0.25);
  worldGroup.add(rugBorder);

  // Executive Wall Trophy Shelf with Golden 1st Place TVC Trophy & PVM Elevate Crest!
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.04, 0.24), oakTopMat);
  shelf.position.set(-4.15, 1.82, -3.66);
  shelf.castShadow = true;
  worldGroup.add(shelf);
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.22, metalness: 0.85 });
  [-0.32, 0.0, 0.32].forEach((tx, idx) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.10), darkMetal);
    base.position.set(-4.15 + tx, 1.865, -3.64);
    worldGroup.add(base);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.022, 0.15 + (idx === 1 ? 0.05 : 0), 14), goldMat);
    cup.position.set(-4.15 + tx, 1.97, -3.64);
    cup.castShadow = true;
    worldGroup.add(cup);
  });

  // Soft Diagonal Volumetric Window Sunbeams
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfff9e6,
    transparent: true,
    opacity: 0.075,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  [-2.0, 2.1].forEach((bx) => {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 3.6), beamMat);
    beam.position.set(bx + 0.35, 1.45, -2.55);
    beam.rotation.x = -0.58;
    beam.rotation.y = 0.16;
    worldGroup.add(beam);
  });

  // 3D Floating Harmonic Aura Rings (visible above Piano / Guitar when playing!)
  const musicAuraRings = Array.from({ length: 3 }, () => {
    const mr = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.010, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x22b8cf, transparent: true, opacity: 0 })
    );
    mr.rotation.x = Math.PI / 2;
    worldGroup.add(mr);
    return mr;
  });

  // Decorative Studio Greenery Planters
  [[-4.7, -3.1], [4.6, -2.9], [4.6, 2.8]].forEach(([px, pz]) => {
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.20, 0.16, 0.34, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 })
    );
    pot.position.set(px, 0.17, pz);
    pot.castShadow = true;
    worldGroup.add(pot);
    for (let l = 0; l < 5; l++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), plantMat);
      leaf.scale.set(0.8, 1.45, 0.5);
      leaf.position.set(px + Math.cos(l * 1.25) * 0.11, 0.48 + (l % 2) * 0.14, pz + Math.sin(l * 1.25) * 0.11);
      leaf.castShadow = true;
      worldGroup.add(leaf);
    }
  });

  /* ---------------- 5. HIGH-CRAFT ANATOMICAL 3D ISAYAT CHARACTER RIG ---------------- */
  function buildIsayat3DCharacter() {
    const root = new THREE.Group();

    const skinMat = new THREE.MeshStandardMaterial({ color: 0xc6865e, roughness: 0.48, metalness: 0.02 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x161414, roughness: 0.42, metalness: 0.08 });
    const suitMat = new THREE.MeshStandardMaterial({ color: 0x1c58a6, roughness: 0.62, metalness: 0.05 });
    const suitDarkMat = new THREE.MeshStandardMaterial({ color: 0x144280, roughness: 0.66 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.38 });
    const tieMat = new THREE.MeshStandardMaterial({ color: 0x1fb6d0, roughness: 0.28, metalness: 0.10 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x7a3e16, roughness: 0.32, metalness: 0.08 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0x1e1b18, roughness: 0.7 });
    const glassFrameMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.25, metalness: 0.3 });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.28,
      roughness: 0.05,
      metalness: 0.1
    });

    // Pelvis / Hips Pivot at exact anatomical leg height (y = 0.84m)
    const hips = new THREE.Group();
    hips.position.y = 0.84;
    root.add(hips);

    const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.132, 0.15, 20), suitDarkMat);
    pelvisMesh.scale.set(1.12, 1, 0.78);
    pelvisMesh.castShadow = true;
    hips.add(pelvisMesh);

    // Belt + Gold Buckle
    const belt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.148, 0.148, 0.036, 20),
      new THREE.MeshStandardMaterial({ color: 0x4a250d, roughness: 0.4 })
    );
    belt.scale.set(1.13, 1, 0.79);
    belt.position.y = 0.065;
    hips.add(belt);
    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, 0.04, 0.02),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.25, metalness: 0.8 })
    );
    buckle.position.set(0, 0.065, 0.118);
    hips.add(buckle);

    // Upper Torso / Spine Pivot
    const spine = new THREE.Group();
    spine.position.y = 0.07;
    hips.add(spine);

    const chestMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.176, 0.144, 0.44, 24), suitMat);
    chestMesh.scale.set(1.15, 1, 0.76);
    chestMesh.position.y = 0.22;
    chestMesh.castShadow = true;
    spine.add(chestMesh);

    // Tailored Blazer Skirt Hem
    const coatSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.162, 0.15, 22), suitMat);
    coatSkirt.scale.set(1.14, 1, 0.79);
    coatSkirt.position.y = -0.04;
    coatSkirt.castShadow = true;
    spine.add(coatSkirt);

    // White Dress Shirt V-Placket & Collar
    const shirtFront = new THREE.Mesh(new THREE.ConeGeometry(0.092, 0.26, 4), shirtMat);
    shirtFront.rotation.z = Math.PI;
    shirtFront.rotation.y = Math.PI / 4;
    shirtFront.scale.set(1.0, 1.0, 0.35);
    shirtFront.position.set(0, 0.31, 0.116);
    spine.add(shirtFront);

    // Notched Blazer Lapels
    [-1, 1].forEach((s) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.24, 0.022), suitDarkMat);
      lapel.position.set(s * 0.068, 0.30, 0.125);
      lapel.rotation.z = s * -0.24;
      spine.add(lapel);
    });

    // Articulated Cyan Silk Tie
    const tiePivot = new THREE.Group();
    tiePivot.position.set(0, 0.41, 0.128);
    const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.022), tieMat);
    tiePivot.add(tieKnot);
    const tieBlade = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.23, 0.014), tieMat);
    tieBlade.position.set(0, -0.125, 0.004);
    tiePivot.add(tieBlade);
    spine.add(tiePivot);

    // Chest Guitar Mount (Used when Isayat picks up the 3D guitar from the stand!)
    const heldGuitar = createAcousticGuitarMesh();
    heldGuitar.position.set(0.03, 0.14, 0.185);
    heldGuitar.rotation.z = -1.12;
    heldGuitar.rotation.y = 0.12;
    heldGuitar.visible = false;
    spine.add(heldGuitar);

    // Neck & Sculpted 3D Head Group
    const neckGroup = new THREE.Group();
    neckGroup.position.set(0, 0.45, 0.01);
    spine.add(neckGroup);

    const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.064, 0.09, 16), skinMat);
    neckCyl.position.y = 0.035;
    neckGroup.add(neckCyl);

    const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.078, 0.05, 18), shirtMat);
    collarRing.position.y = 0.012;
    neckGroup.add(collarRing);

    const headGroup = new THREE.Group();
    headGroup.position.y = 0.175;
    neckGroup.add(headGroup);

    // Cranium + Sculpted Jaw
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.132, 26, 22), skinMat);
    cranium.scale.set(0.94, 1.08, 0.98);
    cranium.castShadow = true;
    headGroup.add(cranium);

    // Ears
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), skinMat);
      ear.scale.set(0.55, 1.15, 0.8);
      ear.position.set(s * 0.124, -0.005, -0.005);
      headGroup.add(ear);
    });

    // Sculpted Nose
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.052, 12), skinMat);
    nose.rotation.x = Math.PI * 0.42;
    nose.position.set(0, -0.010, 0.130);
    headGroup.add(nose);

    // Refined Tapered Chin Goatee & Neatly Trimmed Mustache (Warm cheeks & smile clearly visible!)
    const beardMat = new THREE.MeshStandardMaterial({ color: 0x231c18, roughness: 0.55 });
    const goatee = new THREE.Mesh(new THREE.SphereGeometry(0.064, 18, 14), beardMat);
    goatee.scale.set(1.12, 0.62, 0.88);
    goatee.position.set(0, -0.095, 0.068);
    headGroup.add(goatee);

    const jawStrap = new THREE.Mesh(new THREE.TorusGeometry(0.096, 0.014, 10, 20, Math.PI), beardMat);
    jawStrap.rotation.x = Math.PI * 0.62;
    jawStrap.position.set(0, -0.058, 0.028);
    headGroup.add(jawStrap);

    const mustache = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.011, 0.020), beardMat);
    mustache.position.set(0, -0.043, 0.122);
    headGroup.add(mustache);

    const smileMouth = new THREE.Mesh(
      new THREE.BoxGeometry(0.046, 0.013, 0.016),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
    );
    smileMouth.position.set(0, -0.058, 0.120);
    headGroup.add(smileMouth);

    // Expressive Glossy 3D Eyes + Blinking Eyelids + Eyebrows
    const eyelids = [];
    const eyebrows = [];
    [-1, 1].forEach((s) => {
      const sclera = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 14, 12),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 })
      );
      sclera.scale.set(1.05, 0.95, 0.65);
      sclera.position.set(s * 0.046, 0.016, 0.114);
      headGroup.add(sclera);

      const iris = new THREE.Mesh(
        new THREE.SphereGeometry(0.012, 12, 10),
        new THREE.MeshStandardMaterial({ color: 0x1e130c, roughness: 0.1 })
      );
      iris.position.set(s * 0.046, 0.016, 0.126);
      headGroup.add(iris);

      const lid = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.028, 0.022), skinMat);
      lid.position.set(s * 0.046, 0.032, 0.118);
      lid.scale.y = 0.08;
      headGroup.add(lid);
      eyelids.push(lid);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.012, 0.018), hairMat);
      brow.position.set(s * 0.048, 0.048, 0.122);
      brow.rotation.z = s * -0.06;
      headGroup.add(brow);
      eyebrows.push(brow);
    });

    // Precision 3D Rectangular Designer Eyeglasses
    const glasses = new THREE.Group();
    glasses.position.set(0, 0.016, 0.132);
    [-1, 1].forEach((s) => {
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.044, 0.010), glassFrameMat);
      rim.position.x = s * 0.048;
      // Cutout lens interior look via recessed physical glass pane
      const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.052, 0.034), lensMat);
      lens.position.set(s * 0.048, 0, 0.006);
      glasses.add(lens);
      // 4 thin rim bars per lens so eyes remain 100% visible through the glasses!
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.006, 0.010), glassFrameMat);
      topBar.position.set(s * 0.048, 0.020, 0);
      const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.060, 0.005, 0.009), glassFrameMat);
      botBar.position.set(s * 0.048, -0.020, 0);
      const outBar = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.044, 0.010), glassFrameMat);
      outBar.position.set(s * 0.077, 0, 0);
      const inBar = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.042, 0.010), glassFrameMat);
      inBar.position.set(s * 0.019, 0, 0);
      glasses.add(topBar, botBar, outBar, inBar);

      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.006, 0.125), glassFrameMat);
      temple.position.set(s * 0.080, 0.006, -0.062);
      glasses.add(temple);
    });
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.006, 0.010), glassFrameMat);
    bridgeBar.position.y = 0.008;
    glasses.add(bridgeBar);
    headGroup.add(glasses);

    // Multi-Lock Sculpted Wavy Dark Hair
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.136, 22, 18), hairMat);
    hairCap.scale.set(0.98, 1.02, 1.02);
    hairCap.position.set(0, 0.028, -0.018);
    hairCap.castShadow = true;
    headGroup.add(hairCap);

    const hairWaves = [
      [-0.05, 0.128, 0.055, 0.058, 1.3, 0.7, 0.9],
      [0.01, 0.138, 0.062, 0.062, 1.4, 0.75, 0.95],
      [0.065, 0.124, 0.048, 0.054, 1.2, 0.7, 0.9],
      [-0.098, 0.085, 0.015, 0.048, 0.7, 1.2, 1.1],
      [0.098, 0.085, 0.015, 0.048, 0.7, 1.2, 1.1]
    ];
    hairWaves.forEach(([x, y, z, r, sx, sy, sz]) => {
      const lock = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), hairMat);
      lock.scale.set(sx, sy, sz);
      lock.position.set(x, y, z);
      lock.castShadow = true;
      headGroup.add(lock);
    });

    // Studio Headphones Accessory (Visible when editing video reels!)
    const headphones = new THREE.Group();
    const hpMat = new THREE.MeshStandardMaterial({ color: 0x0e94b2, roughness: 0.3, metalness: 0.5 });
    const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.012, 10, 24, Math.PI), hpMat);
    hpBand.position.y = 0.015;
    headphones.add(hpBand);
    [-1, 1].forEach((s) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.028, 16), darkMetal);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(s * 0.138, -0.004, 0);
      headphones.add(cup);
    });
    headphones.visible = false;
    headGroup.add(headphones);

    // ---- ARTICULATED ARMS (Shoulder -> UpperArm -> Elbow -> Forearm -> Cuff -> Hand + Props) ----
    function buildArm(side) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.215, 0.40, 0);
      spine.add(shoulder);

      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.064, 16, 14), suitMat);
      cap.castShadow = true;
      shoulder.add(cap);

      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.049, 0.26, 16), suitMat);
      upper.position.y = -0.13;
      upper.castShadow = true;
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -0.26;
      shoulder.add(elbow);

      const eJoint = new THREE.Mesh(new THREE.SphereGeometry(0.048, 14, 12), suitMat);
      elbow.add(eJoint);

      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.039, 0.24, 16), suitMat);
      fore.position.y = -0.12;
      fore.castShadow = true;
      elbow.add(fore);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.026, 14), shirtMat);
      cuff.position.y = -0.235;
      elbow.add(cuff);

      const wrist = new THREE.Group();
      wrist.position.y = -0.265;
      elbow.add(wrist);

      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 12), skinMat);
      palm.scale.set(0.85, 1.15, 0.65);
      palm.castShadow = true;
      wrist.add(palm);

      const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.010, 0.035, 8), skinMat);
      thumb.position.set(side * -0.024, -0.005, 0.016);
      thumb.rotation.x = 0.5;
      wrist.add(thumb);

      return { shoulder, elbow, wrist };
    }

    const armL = buildArm(-1);
    const armR = buildArm(1);

    // Handheld 3D Props attached to hands (toggled per station!)
    const markerProp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 })
    );
    markerProp.rotation.x = Math.PI / 2;
    markerProp.position.set(0, -0.02, 0.045);
    markerProp.visible = false;
    armR.wrist.add(markerProp);

    const fishTinProp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.085, 14),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35 })
    );
    fishTinProp.position.set(0, -0.02, 0.035);
    fishTinProp.visible = false;
    armL.wrist.add(fishTinProp);

    const tabletProp = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.22, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.5 })
    );
    tabletProp.position.set(0.02, -0.04, 0.05);
    tabletProp.rotation.x = -0.6;
    tabletProp.visible = false;
    armL.wrist.add(tabletProp);

    // ---- ARTICULATED LEGS (Hip -> Thigh -> Knee -> Calf -> Cognac Leather Oxford Shoe) ----
    function buildLeg(side) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.088, -0.02, 0);
      hips.add(hip);

      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.060, 0.40, 18), suitDarkMat);
      thigh.position.y = -0.20;
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.40;
      hip.add(knee);

      const kJoint = new THREE.Mesh(new THREE.SphereGeometry(0.059, 14, 12), suitDarkMat);
      knee.add(kJoint);

      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.046, 0.38, 18), suitDarkMat);
      calf.position.y = -0.19;
      calf.castShadow = true;
      knee.add(calf);

      const ankle = new THREE.Group();
      ankle.position.y = -0.38;
      knee.add(ankle);

      // Sculpted Cognac Oxford Dress Shoe (Exact bottom at y = -0.04 relative to ankle => 0.84-0.02-0.40-0.38-0.04 = 0.000m!)
      const shoeGroup = new THREE.Group();
      const upperShoe = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.052, 0.21), shoeMat);
      upperShoe.position.set(0, -0.012, 0.038);
      upperShoe.castShadow = true;
      shoeGroup.add(upperShoe);

      const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), shoeMat);
      toeCap.scale.set(1.0, 0.58, 1.35);
      toeCap.position.set(0, -0.016, 0.13);
      toeCap.castShadow = true;
      shoeGroup.add(toeCap);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.014, 0.235), soleMat);
      sole.position.set(0, -0.035, 0.042);
      shoeGroup.add(sole);

      ankle.add(shoeGroup);
      return { hip, knee, ankle };
    }

    const legL = buildLeg(-1);
    const legR = buildLeg(1);

    return {
      root,
      hips,
      spine,
      neckGroup,
      headGroup,
      tiePivot,
      eyelids,
      eyebrows,
      armL,
      armR,
      legL,
      legR,
      heldGuitar,
      headphones,
      markerProp,
      fishTinProp,
      tabletProp
    };
  }

  const char = buildIsayat3DCharacter();
  scene.add(char.root);

  // Invisible Drag Hit Cylinder around Isayat for effortless 3D Grab & Pull!
  const charHitCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.42, 1.85, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  charHitCylinder.position.y = 0.92;
  char.root.add(charHitCylinder);

  // Glowing 3D Drag Target Ring under Isayat when Moving / Pulling
  const dragRing = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.40, 36).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x22b8cf, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
  );
  dragRing.position.y = 0.01;
  scene.add(dragRing);

  /* ---------------- 6. UI OVERLAY: CAMERA MODE, WIT SUBTITLE & TOUCH STICK ---------------- */
  // Inject sleek non-obstructing 3D HUD overlay inside #pstudioDiorama
  let subtitleEl = $('#studio3dSubtitle');
  if (!subtitleEl) {
    subtitleEl = document.createElement('div');
    subtitleEl.id = 'studio3dSubtitle';
    subtitleEl.className = 'studio3d-subtitle';
    container.appendChild(subtitleEl);
  }

  let camModeBtn = $('#psCamModeBtn');
  if (!camModeBtn && $('.pstudio-ctl-group')) {
    camModeBtn = document.createElement('button');
    camModeBtn.type = 'button';
    camModeBtn.id = 'psCamModeBtn';
    camModeBtn.className = 'tt-btn on';
    camModeBtn.textContent = '🎥 GTA Follow Cam';
    camModeBtn.title = 'Switch between GTA Third-Person Follow Cam and 360° Free Orbit Cam';
    $('.pstudio-ctl-group').prepend(camModeBtn);
  }

  // Update Gag Boost button label to sleek "✦ Action Riff" (classy, not comedy slapstick!)
  const boostBtn = $('#psGagBoostBtn');
  if (boostBtn) {
    boostBtn.textContent = '✦ Signature Move';
    boostBtn.title = 'Trigger Isayat’s signature move at the current station';
  }

  const visited = new Set(['aquarium']);
  let studioXp = 150;
  function updateQuestBadge() {
    const qEl = $('#psQuestText');
    if (!qEl) return;
    const n = visited.size;
    const tag = n >= 7 ? '🏆 STUDIO MASTERED' : n >= 4 ? '✦ EXECUTIVE TOUR' : '🎮 3D STUDIO';
    qEl.textContent = `${tag}: ${n} / 7 STATIONS · ${studioXp} XP`;
  }

  function setSubtitle(stationObj) {
    if (!subtitleEl || !stationObj) return;
    subtitleEl.innerHTML = `<strong>${stationObj.short}</strong><span>${stationObj.wit}</span>`;
  }

  /* ---------------- 7. SOUND SYNTHESIZER (SUBTLE INSTRUMENT & UI AUDIO) ---------------- */
  let soundOn = true;
  let audioCtx = null;
  const psSoundBtn = $('#psSoundBtn');
  psSoundBtn?.addEventListener(
    'click',
    (e) => {
      e.stopImmediatePropagation();
      soundOn = !soundOn;
      psSoundBtn.classList.toggle('on', soundOn);
      psSoundBtn.textContent = soundOn ? '🔊 SFX' : '🔇 Mute';
    },
    true
  );

  function play3DSfx(key) {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const note = (freq, t0, dur, type = 'sine', vol = 0.042) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, now + t0);
        g.gain.setValueAtTime(0.0001, now + t0);
        g.gain.exponentialRampToValueAtTime(vol, now + t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t0 + dur);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(now + t0);
        o.stop(now + t0 + dur + 0.02);
      };
      if (key === 'piano') {
        [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, i) => note(f, i * 0.08, 0.45, 'sine', 0.048));
      } else if (key === 'guitar') {
        [196.0, 246.94, 293.66, 392.0, 493.88].forEach((f, i) => note(f, i * 0.045, 0.42, 'triangle', 0.045));
      } else if (key === 'aquarium') {
        [540, 760, 960].forEach((f, i) => note(f, i * 0.08, 0.14, 'sine', 0.035));
      } else if (key === 'whiteboard') {
        [523.25, 659.25, 783.99].forEach((f, i) => note(f, i * 0.06, 0.24, 'sine', 0.038));
      } else if (key === 'camera') {
        note(1320, 0, 0.05, 'sine', 0.035);
        note(1760, 0.07, 0.07, 'sine', 0.035);
      } else {
        [440, 554.37, 659.25].forEach((f, i) => note(f, i * 0.06, 0.22, 'triangle', 0.036));
      }
    } catch (_) {}
  }

  /* ---------------- 8. CHARACTER STATE, GTA CAMERA & 360° ORBIT CONTROLS ---------------- */
  const state = {
    station: 'aquarium',
    pos: STATIONS.aquarium.standPos.clone(),
    targetPos: STATIONS.aquarium.standPos.clone(),
    yaw: Math.atan2(
      STATIONS.aquarium.lookAt.x - STATIONS.aquarium.standPos.x,
      STATIONS.aquarium.lookAt.z - STATIONS.aquarium.standPos.z
    ),
    targetYaw: 0,
    speed: 0,
    mode: 'perform', // 'perform' | 'walk' | 'drag'
    signatureTimer: 0,
    followCam: true,
    orbitYaw: 0.18,
    orbitPitch: 0.46,
    orbitDist: 6.4,
    camLook: new THREE.Vector3(-0.6, 1.05, -0.8),
    draggingChar: false,
    orbitingCam: false,
    ptrDownX: 0,
    ptrDownY: 0,
    ptrMoved: false,
    hoverStation: null,
    autoTour: false
  };
  state.targetYaw = state.yaw;
  char.root.position.copy(state.pos);
  char.root.rotation.y = state.yaw;

  function updateStationHud(key, playAudio = false) {
    const st = STATIONS[key] || STATIONS.aquarium;
    state.station = st.key;
    visited.add(st.key);
    if (playAudio) {
      studioXp += 40;
      play3DSfx(st.key);
    }
    updateQuestBadge();
    setSubtitle(st);

    $$('.pspill').forEach((b) => b.classList.toggle('on', b.dataset.st === st.key));
    if ($('#psHudKicker')) $('#psHudKicker').textContent = st.kicker;
    if ($('#psHudTitle')) $('#psHudTitle').textContent = st.title;
    if ($('#psHudDesc')) $('#psHudDesc').textContent = st.desc;
    if ($('#psHudAskBtn')) $('#psHudAskBtn').dataset.ask = st.ask;
    if ($('#psHudGotoBtn')) $('#psHudGotoBtn').dataset.goto = st.goto;
    if ($('#psHudGotoLbl')) $('#psHudGotoLbl').textContent = st.gotoLbl;
  }

  function goToStation3D(key, playAudio = true, snap = false) {
    const st = STATIONS[key] || STATIONS.aquarium;
    updateStationHud(st.key, playAudio);
    state.targetPos.copy(st.standPos);
    state.targetYaw = Math.atan2(st.lookAt.x - st.standPos.x, st.lookAt.z - st.standPos.z);
    if (snap) {
      state.pos.copy(st.standPos);
      state.yaw = state.targetYaw;
      state.mode = 'perform';
    } else {
      const d = state.pos.distanceTo(st.standPos);
      state.mode = d > 0.14 ? 'walk' : 'perform';
    }
    $('#pstudioTapHint')?.classList.add('is-dimmed');
  }

  // Expose global hook so AI Manager & Station Pills drive the 3D Character seamlessly!
  window.__selectStudio3DStation = (key, userTriggered) => goToStation3D(key, Boolean(userTriggered), false);

  // Intercept station pills, Auto-Tour & Signature Move cleanly
  $$('.pspill').forEach((btn) => {
    btn.addEventListener(
      'click',
      (e) => {
        e.stopImmediatePropagation();
        btn.blur?.();
        stopAutoTour();
        goToStation3D(btn.dataset.st, true, false);
      },
      true
    );
  });

  boostBtn?.addEventListener(
    'click',
    (e) => {
      e.stopImmediatePropagation();
      state.signatureTimer = 2.8;
      studioXp += 35;
      updateQuestBadge();
      play3DSfx(state.station);
    },
    true
  );

  camModeBtn?.addEventListener('click', () => {
    state.followCam = !state.followCam;
    camModeBtn.classList.toggle('on', state.followCam);
    camModeBtn.textContent = state.followCam ? '🎥 GTA Follow Cam' : '🌐 360° Free Orbit';
    if (!state.followCam) {
      state.orbitDist = 7.6;
      state.orbitPitch = 0.52;
    } else {
      state.orbitDist = 5.4;
      state.orbitPitch = 0.40;
    }
  });

  let autoTimer = null;
  const autoBtn = $('#psAutoTourBtn');
  function stopAutoTour() {
    if (!state.autoTour) return;
    state.autoTour = false;
    clearInterval(autoTimer);
    autoBtn?.classList.remove('on');
    if (autoBtn) autoBtn.textContent = '▶ Auto-Tour';
  }
  if (autoBtn) {
    autoBtn.textContent = '▶ Auto-Tour';
    autoBtn.addEventListener(
      'click',
      (e) => {
        e.stopImmediatePropagation();
        if (state.autoTour) {
          stopAutoTour();
        } else {
          state.autoTour = true;
          autoBtn.classList.add('on');
          autoBtn.textContent = '⏸ Touring 3D';
          const next = STATION_KEYS[(STATION_KEYS.indexOf(state.station) + 1) % STATION_KEYS.length];
          goToStation3D(next, true, false);
          autoTimer = setInterval(() => {
            const k = STATION_KEYS[(STATION_KEYS.indexOf(state.station) + 1) % STATION_KEYS.length];
            goToStation3D(k, false, false);
          }, 4500);
        }
      },
      true
    );
  }

  /* ---------------- 9. 3D RAYCASTING: DRAG CHARACTER, CLICK OBJECT, OR 360° ORBIT ---------------- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPoint = new THREE.Vector3();

  function setNdcFromEvent(e) {
    const r = container.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
  }

  function findNearestStation3D(pt, maxDist = 1.35) {
    let best = null;
    let bestD = maxDist;
    for (const k of STATION_KEYS) {
      const st = STATIONS[k];
      const d = Math.min(pt.distanceTo(st.standPos), pt.distanceTo(st.objPos) * 0.85);
      if (d < bestD) {
        bestD = d;
        best = k;
      }
    }
    return best;
  }

  container.addEventListener('pointerdown', (e) => {
    setNdcFromEvent(e);
    raycaster.setFromCamera(ndc, camera);
    state.ptrDownX = e.clientX;
    state.ptrDownY = e.clientY;
    state.ptrMoved = false;

    // 1. Did user grab Isayat directly? -> Pull/Guide him across the 3D floor!
    const hitChar = raycaster.intersectObject(charHitCylinder, false);
    if (hitChar.length > 0) {
      stopAutoTour();
      state.draggingChar = true;
      state.mode = 'drag';
      container.classList.add('is-grabbing');
      container.setPointerCapture?.(e.pointerId);
      $('#pstudioTapHint')?.classList.add('is-dimmed');
      e.preventDefault();
      return;
    }

    // 2. Otherwise start smooth 360° camera orbit (if user releases without dragging, treat as 3D click!)
    state.orbitingCam = true;
    container.setPointerCapture?.(e.pointerId);
  });

  container.addEventListener('pointermove', (e) => {
    setNdcFromEvent(e);
    const dx = e.clientX - state.ptrDownX;
    const dy = e.clientY - state.ptrDownY;
    if (Math.hypot(dx, dy) > 5) state.ptrMoved = true;

    if (state.draggingChar) {
      raycaster.setFromCamera(ndc, camera);
      if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
        const nx = Math.max(-4.5, Math.min(4.2, hitPoint.x));
        const nz = Math.max(-2.6, Math.min(3.2, hitPoint.z));
        const moveDx = nx - state.pos.x;
        const moveDz = nz - state.pos.z;
        if (Math.hypot(moveDx, moveDz) > 0.02) {
          state.targetYaw = Math.atan2(moveDx, moveDz);
        }
        state.pos.set(nx, 0, nz);
        state.targetPos.copy(state.pos);
        state.hoverStation = findNearestStation3D(state.pos, 1.38);
      }
      return;
    }

    if (state.orbitingCam && state.ptrMoved) {
      state.orbitYaw -= (e.movementX || 0) * 0.0075;
      state.orbitPitch = Math.max(0.18, Math.min(1.15, state.orbitPitch + (e.movementY || 0) * 0.0055));
      return;
    }

    // Hover cursor feedback on 3D stations & character
    raycaster.setFromCamera(ndc, camera);
    const overChar = raycaster.intersectObject(charHitCylinder, false).length > 0;
    const overSt = !overChar && raycaster.intersectObjects(interactiveTargets, false).length > 0;
    container.classList.toggle('is-hover-station', overSt);
  });

  const onPointerRelease = (e) => {
    try { container.releasePointerCapture?.(e.pointerId); } catch (_) {}

    if (state.draggingChar) {
      state.draggingChar = false;
      container.classList.remove('is-grabbing');
      const snapKey = findNearestStation3D(state.pos, 1.45);
      if (snapKey) {
        goToStation3D(snapKey, true, false);
      } else {
        state.mode = 'perform';
      }
      state.hoverStation = null;
      return;
    }

    if (state.orbitingCam) {
      state.orbitingCam = false;
      if (!state.ptrMoved) {
        // Clean 3D Click/Tap: Check 3D furniture first, then 3D hardwood floor!
        setNdcFromEvent(e);
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(interactiveTargets, false);
        if (hits.length > 0 && hits[0].object.userData.stationKey) {
          stopAutoTour();
          const clickedKey = hits[0].object.userData.stationKey;
          if (clickedKey === state.station && state.mode === 'perform') {
            state.signatureTimer = 2.6;
            play3DSfx(clickedKey);
          } else {
            goToStation3D(clickedKey, true, false);
          }
          return;
        }
        if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
          const nearKey = findNearestStation3D(hitPoint, 1.15);
          stopAutoTour();
          if (nearKey) {
            goToStation3D(nearKey, true, false);
          } else if (
            hitPoint.x >= -4.6 &&
            hitPoint.x <= 4.3 &&
            hitPoint.z >= -2.6 &&
            hitPoint.z <= 3.3
          ) {
            state.targetPos.set(hitPoint.x, 0, hitPoint.z);
            state.mode = 'walk';
            $('#pstudioTapHint')?.classList.add('is-dimmed');
          }
        }
      }
    }
  };
  container.addEventListener('pointerup', onPointerRelease);
  container.addEventListener('pointercancel', onPointerRelease);

  // Smooth Mouse-Wheel Zoom (only when hovering with Ctrl/Alt or non-scrolling focus, or clamp politely)
  container.addEventListener(
    'wheel',
    (e) => {
      if (!state.followCam || e.ctrlKey) {
        e.preventDefault();
        state.orbitDist = Math.max(3.2, Math.min(10.5, state.orbitDist + e.deltaY * 0.004));
      }
    },
    { passive: false }
  );

  // Third-Person GTA WASD / Arrow Keys Movement!
  const keys = new Set();
  container.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'shift', ' '].includes(k)) {
      e.preventDefault();
      stopAutoTour();
      if (k === ' ') {
        state.signatureTimer = 2.6;
        play3DSfx(state.station);
      } else {
        keys.add(k);
      }
    }
  });
  container.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

  /* ---------------- 10. BIOMECHANICAL 3D SKELETAL ANIMATION & RENDER LOOP ---------------- */
  function resize3D() {
    const r = container.getBoundingClientRect();
    if (r.width < 20 || r.height < 20) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
  }
  resize3D();
  addEventListener('resize', resize3D, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(resize3D).observe(container);

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  function resetPoseNeutral() {
    char.hips.position.set(0, 0.84, 0);
    char.hips.rotation.set(0, 0, 0);
    char.spine.rotation.set(0, 0, 0);
    char.neckGroup.rotation.set(0, 0, 0);
    char.tiePivot.rotation.set(0, 0, 0);
    char.armL.shoulder.rotation.set(0, 0, 0.08);
    char.armL.elbow.rotation.set(0, 0, 0);
    char.armR.shoulder.rotation.set(0, 0, -0.08);
    char.armR.elbow.rotation.set(0, 0, 0);
    char.legL.hip.rotation.set(0, 0, 0);
    char.legL.knee.rotation.set(0, 0, 0);
    char.legL.ankle.rotation.set(0, 0, 0);
    char.legR.hip.rotation.set(0, 0, 0);
    char.legR.knee.rotation.set(0, 0, 0);
    char.legR.ankle.rotation.set(0, 0, 0);
  }

  let clockPrev = performance.now();
  let elapsed = 0;

  updateStationHud('aquarium', false);
  updateWhiteboardCanvas(0, false);
  updateScreens(0);

  function animate3D(now) {
    const dt = Math.min(0.05, (now - clockPrev) / 1000);
    clockPrev = now;
    elapsed += dt;
    if (state.signatureTimer > 0) state.signatureTimer = Math.max(0, state.signatureTimer - dt);

    // 1. Third-Person WASD / Waypoint Navigation
    let moveVecX = 0;
    let moveVecZ = 0;
    if (keys.size > 0 && !state.draggingChar) {
      const fwdX = -Math.sin(state.orbitYaw);
      const fwdZ = -Math.cos(state.orbitYaw);
      const rightX = Math.cos(state.orbitYaw);
      const rightZ = -Math.sin(state.orbitYaw);
      if (keys.has('w') || keys.has('arrowup')) { moveVecX += fwdX; moveVecZ += fwdZ; }
      if (keys.has('s') || keys.has('arrowdown')) { moveVecX -= fwdX; moveVecZ -= fwdZ; }
      if (keys.has('d') || keys.has('arrowright')) { moveVecX += rightX; moveVecZ += rightZ; }
      if (keys.has('a') || keys.has('arrowleft')) { moveVecX -= rightX; moveVecZ -= rightZ; }
      const len = Math.hypot(moveVecX, moveVecZ);
      if (len > 0.01) {
        const sprint = keys.has('shift') ? 3.5 : 2.35;
        state.pos.x = Math.max(-4.5, Math.min(4.2, state.pos.x + (moveVecX / len) * sprint * dt));
        state.pos.z = Math.max(-2.5, Math.min(3.2, state.pos.z + (moveVecZ / len) * sprint * dt));
        state.targetPos.copy(state.pos);
        state.targetYaw = Math.atan2(moveVecX, moveVecZ);
        state.mode = 'walk';
        state.speed = sprint;
        const near = findNearestStation3D(state.pos, 0.78);
        if (near && near !== state.station) updateStationHud(near, true);
      } else if (state.mode === 'walk') {
        state.mode = 'perform';
      }
    } else if (state.mode === 'walk' && !state.draggingChar) {
      const dx = state.targetPos.x - state.pos.x;
      const dz = state.targetPos.z - state.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.06) {
        const walkSpd = Math.min(2.65, Math.max(1.25, dist * 1.9));
        const step = Math.min(dist, walkSpd * dt);
        state.pos.x += (dx / dist) * step;
        state.pos.z += (dz / dist) * step;
        state.targetYaw = Math.atan2(dx, dz);
        state.speed = walkSpd;
      } else {
        state.pos.copy(state.targetPos);
        const st = STATIONS[state.station];
        if (st) {
          state.targetYaw = Math.atan2(st.lookAt.x - st.standPos.x, st.lookAt.z - st.standPos.z);
        }
        state.mode = 'perform';
        state.speed = 0;
      }
    } else {
      state.speed = 0;
    }

    state.yaw = lerpAngle(state.yaw, state.targetYaw, Math.min(1, dt * 11));
    char.root.position.copy(state.pos);
    char.root.rotation.y = state.yaw;

    // 2. Toggle Station-Specific Props with 100% Physical Consistency
    const atGuitar = state.mode === 'perform' && state.station === 'guitar';
    char.heldGuitar.visible = atGuitar;
    standGuitarMesh.visible = !atGuitar;
    char.headphones.visible = state.mode === 'perform' && state.station === 'editing';
    char.markerProp.visible = state.mode === 'perform' && state.station === 'whiteboard';
    char.fishTinProp.visible = state.mode === 'perform' && state.station === 'aquarium';
    char.tabletProp.visible = state.mode === 'perform' && state.station === 'bidesk';
    holoBarsGroup.visible = state.station === 'bidesk';

    // 3. Biomechanical 3D Skeletal Articulation
    resetPoseNeutral();
    const sig = state.signatureTimer > 0 ? 1.55 : 1.0;

    // Natural eye blink every ~4.2s
    const blinkPhase = elapsed % 4.2;
    const lidScale = blinkPhase > 4.04 ? 1.0 : 0.08;
    char.eyelids.forEach((l) => { l.scale.y = lidScale; });

    if (state.mode === 'walk' || state.mode === 'drag') {
      // Smooth Third-Person GTA Biomechanical Stride Cycle!
      const freq = state.mode === 'drag' ? 10.5 : 8.6;
      const ph = elapsed * freq;
      const stride = state.mode === 'drag' ? 0.42 : 0.58;

      char.hips.position.y = 0.84 - Math.abs(Math.cos(ph)) * 0.032;
      char.hips.rotation.y = Math.sin(ph) * 0.08;
      char.hips.rotation.z = Math.cos(ph) * 0.035;
      char.spine.rotation.x = 0.07; // Subtle athletic forward momentum lean
      char.spine.rotation.y = -Math.sin(ph) * 0.09;
      char.tiePivot.rotation.x = -0.10 - Math.abs(Math.sin(ph)) * 0.08;

      // Left & Right Leg Hip + Knee + Ankle Heel-to-Toe Articulation
      char.legL.hip.rotation.x = -Math.sin(ph) * stride;
      char.legL.knee.rotation.x = Math.max(0, Math.sin(ph + 0.7)) * stride * 1.28;
      char.legL.ankle.rotation.x = -Math.sin(ph) * 0.18;

      char.legR.hip.rotation.x = Math.sin(ph) * stride;
      char.legR.knee.rotation.x = Math.max(0, -Math.sin(ph + 0.7)) * stride * 1.28;
      char.legR.ankle.rotation.x = Math.sin(ph) * 0.18;

      // Natural Counter-Swinging Arms with Bent Elbows
      char.armL.shoulder.rotation.x = Math.sin(ph) * stride * 0.75;
      char.armL.elbow.rotation.x = -0.28 - Math.max(0, -Math.sin(ph)) * 0.25;
      char.armR.shoulder.rotation.x = -Math.sin(ph) * stride * 0.75;
      char.armR.elbow.rotation.x = -0.28 - Math.max(0, Math.sin(ph)) * 0.25;
    } else {
      // 7 Physically Aligned 3D Station Animations!
      const breath = Math.sin(elapsed * 2.1) * 0.012;
      char.hips.position.y = 0.84 + breath * 0.4;

      if (state.station === 'piano') {
        // Poised over the 88-key bed; forearms & wrists articulate smoothly across bass & treble octaves
        char.spine.rotation.x = 0.12 + Math.sin(elapsed * 2.4 * sig) * 0.04;
        char.neckGroup.rotation.x = 0.18;
        char.neckGroup.rotation.z = Math.sin(elapsed * 1.7 * sig) * 0.08;
        char.legL.knee.rotation.x = 0.10;
        char.legR.knee.rotation.x = 0.10;
        char.hips.position.y = 0.825;

        char.armL.shoulder.rotation.set(-0.68, 0.14 + Math.sin(elapsed * 2.2 * sig) * 0.14, 0.10);
        char.armL.elbow.rotation.x = -0.78 + Math.sin(elapsed * 11 * sig) * 0.11;
        char.armR.shoulder.rotation.set(-0.68, -0.14 + Math.cos(elapsed * 2.5 * sig) * 0.16, -0.10);
        char.armR.elbow.rotation.x = -0.78 + Math.cos(elapsed * 12.5 * sig) * 0.12;

        // Depress corresponding 3D piano keys!
        pianoKeys3D.forEach((k, idx) => {
          const hit = Math.sin(elapsed * 8 * sig + idx * 0.9) > 0.72;
          k.position.y = hit ? 0.824 : 0.835;
        });
      } else if (state.station === 'guitar') {
        // Holding 3D acoustic guitar on chest: Left hand frets neck; Right forearm strums strings!
        char.hips.rotation.y = -0.12;
        char.spine.rotation.z = Math.sin(elapsed * 2.8 * sig) * 0.045;
        char.neckGroup.rotation.x = 0.10 + Math.sin(elapsed * 5.6 * sig) * 0.05;
        char.legL.hip.rotation.z = -0.06;
        char.legR.hip.rotation.z = 0.08;

        // Left arm reaches across to support & fret the guitar neck
        char.armL.shoulder.rotation.set(-0.78, -0.34 + Math.sin(elapsed * 1.8) * 0.10, 0.22);
        char.armL.elbow.rotation.set(-0.92, 0.25, 0);

        // Right arm pivots over guitar bout & strums cleanly across strings
        const strum = Math.sin(elapsed * 9.5 * sig);
        char.armR.shoulder.rotation.set(-0.52 + strum * 0.10, 0.36, -0.22);
        char.armR.elbow.rotation.set(-0.95 + strum * 0.26, -0.35, 0);
      } else if (state.station === 'whiteboard') {
        // Sketching strategy diagrams directly onto the 3D whiteboard surface!
        const writeCycle = elapsed % 5.5;
        if (writeCycle < 3.7) {
          char.spine.rotation.y = Math.sin(elapsed * 2.2) * 0.08;
          char.neckGroup.rotation.x = -0.08;
          char.armL.shoulder.rotation.set(-0.25, 0.18, 0.14);
          char.armL.elbow.rotation.x = -0.85;
          char.armR.shoulder.rotation.set(
            -1.18 + Math.sin(elapsed * 4.8 * sig) * 0.18,
            -0.12 + Math.cos(elapsed * 3.4 * sig) * 0.22,
            -0.12
          );
          char.armR.elbow.rotation.x = -0.42 + Math.sin(elapsed * 6.0) * 0.12;
        } else {
          // Thoughtful executive pause — hand to chin reviewing the funnel
          char.neckGroup.rotation.x = -0.12;
          char.neckGroup.rotation.y = 0.10;
          char.armR.shoulder.rotation.set(-0.95, 0.25, -0.15);
          char.armR.elbow.rotation.x = -1.35;
        }
        updateWhiteboardCanvas(elapsed, true);
      } else if (state.station === 'aquarium') {
        // Left hand holds pellet tin; Right hand reaches up over tank rim sprinkling pellets
        char.spine.rotation.x = 0.05;
        char.neckGroup.rotation.x = -0.08;
        char.armL.shoulder.rotation.set(-0.48, 0.22, 0.12);
        char.armL.elbow.rotation.x = -0.92;

        const sprinkle = Math.sin(elapsed * 8.5 * sig);
        char.armR.shoulder.rotation.set(-1.26 + sprinkle * 0.08, -0.16, -0.10);
        char.armR.elbow.rotation.x = -0.36 + sprinkle * 0.12;
      } else if (state.station === 'camera') {
        // Operating fluid-head 4K cinema camera: hands pan cameraHeadGroup in exact sync!
        const panWave = Math.sin(elapsed * 1.15 * sig) * 0.28;
        cameraHeadGroup.rotation.y = -0.65 + panWave;
        char.spine.rotation.x = 0.14;
        char.spine.rotation.y = panWave * 0.45;
        char.neckGroup.rotation.x = 0.10;
        char.armL.shoulder.rotation.set(-0.88, -0.15 + panWave * 0.3, 0.12);
        char.armL.elbow.rotation.x = -0.56;
        char.armR.shoulder.rotation.set(-0.76, 0.12 + panWave * 0.3, -0.12);
        char.armR.elbow.rotation.x = -0.64;
      } else if (state.station === 'editing') {
        // Wearing 3D headphones at MacBook Pro; keyboard shortcuts + periodic calm espresso sip!
        const sipCycle = elapsed % 6.4;
        char.spine.rotation.x = 0.14;
        char.neckGroup.rotation.x = 0.18 + Math.sin(elapsed * 3.2) * 0.03;
        char.armL.shoulder.rotation.set(-0.62, 0.16, 0.08);
        char.armL.elbow.rotation.x = -0.86 + Math.sin(elapsed * 13 * sig) * 0.06;

        if (sipCycle > 4.7 && sipCycle < 6.0) {
          deskCoffeeMug.visible = false;
          char.armR.shoulder.rotation.set(-1.05, 0.26, -0.12);
          char.armR.elbow.rotation.x = -1.28;
          char.neckGroup.rotation.x = -0.06;
        } else {
          deskCoffeeMug.visible = true;
          char.armR.shoulder.rotation.set(-0.60, -0.14 + Math.sin(elapsed * 2.4) * 0.08, -0.08);
          char.armR.elbow.rotation.x = -0.84;
        }
      } else if (state.station === 'bidesk') {
        // Executive BI presentation: tablet in left hand, smooth gesture toward 3D holographic bars!
        char.neckGroup.rotation.y = Math.sin(elapsed * 1.3) * 0.16;
        char.armL.shoulder.rotation.set(-0.52, 0.22, 0.12);
        char.armL.elbow.rotation.x = -0.98;
        char.armR.shoulder.rotation.set(
          -0.84 + Math.sin(elapsed * 2.2 * sig) * 0.18,
          -0.28 + Math.cos(elapsed * 1.8) * 0.16,
          -0.18
        );
        char.armR.elbow.rotation.x = -0.48;
      }
    }

    // 4. Update 3D Aquarium Fishes, Pellets, Hologram Bars, Floor Beacons & Screens
    const feedingNow = state.mode === 'perform' && state.station === 'aquarium';
    fishes3D.forEach((f, idx) => {
      f.group.position.x += f.vx * (feedingNow ? 1.75 : 1.0) * dt;
      if (f.group.position.x > 0.52) { f.group.position.x = 0.52; f.vx = -Math.abs(f.vx); }
      if (f.group.position.x < -0.52) { f.group.position.x = -0.52; f.vx = Math.abs(f.vx); }
      f.group.rotation.y = f.vx >= 0 ? 0 : Math.PI;
      const ty = feedingNow ? 1.30 - (idx % 3) * 0.06 : f.baseY;
      f.group.position.y += (ty - f.group.position.y) * 0.06 + Math.sin(elapsed * 2.4 + f.phase) * 0.0015;
      f.tail.rotation.y = Math.sin(elapsed * 11 + f.phase) * 0.42;
    });

    pellets3D.forEach((p, idx) => {
      p.visible = feedingNow;
      if (feedingNow) {
        p.position.y -= dt * (0.28 + idx * 0.03);
        if (p.position.y < 1.06) p.position.y = 1.50;
      }
    });

    // Subtle 3D Rising Harmonic Rings when playing Yamaha Piano or Acoustic Guitar
    const playingMusic = state.mode === 'perform' && (state.station === 'piano' || state.station === 'guitar');
    musicAuraRings.forEach((mr, idx) => {
      if (!playingMusic) {
        mr.material.opacity = 0;
        return;
      }
      const prog = (elapsed * 0.65 + idx * 0.33) % 1;
      const srcPos = state.station === 'piano' ? STATIONS.piano.objPos : state.pos;
      mr.position.set(srcPos.x, 0.95 + prog * 0.85, srcPos.z);
      mr.scale.setScalar(0.65 + prog * 1.45);
      mr.material.color.setHex(state.station === 'piano' ? 0x22b8cf : 0xf59e0b);
      mr.material.opacity = (1 - prog) * 0.52;
    });

    holoBars.forEach((b, idx) => {
      const hScale = 0.55 + 0.65 * Math.abs(Math.sin(elapsed * 2.1 + idx * 0.8));
      b.scale.y = hScale;
      b.position.y = 0.13 * hScale;
    });

    STATION_KEYS.forEach((k, idx) => {
      const r = stationRings[k];
      const isHover = state.draggingChar && state.hoverStation === k;
      const isAct = !state.draggingChar && state.station === k;
      const pulse = 1 + Math.sin(elapsed * 3.2 + idx) * 0.07;
      r.scale.setScalar(isHover ? 1.25 * pulse : isAct ? 1.08 * pulse : 0.88);
      r.material.opacity = isHover ? 0.88 : isAct ? 0.58 : 0.24;
    });

    dragRing.position.set(state.pos.x, 0.012, state.pos.z);
    dragRing.material.opacity = state.draggingChar || state.mode === 'walk' ? 0.72 : 0.0;

    if (Math.floor(elapsed * 20) % 2 === 0) updateScreens(elapsed);

    // 5. Smooth GTA Third-Person Follow Cam / 360° Free Orbit Camera Update
    if (state.followCam && !state.orbitingCam) {
      const st = STATIONS[state.station] || STATIONS.aquarium;
      if (state.mode === 'perform') {
        const desiredLook = new THREE.Vector3(
          (state.pos.x + st.lookAt.x) * 0.5,
          1.12,
          (state.pos.z + st.lookAt.z) * 0.5
        );
        state.camLook.lerp(desiredLook, Math.min(1, dt * 3.8));
        const desiredCam = new THREE.Vector3(
          state.pos.x + st.camOffset.x + Math.sin(state.orbitYaw) * 0.35,
          st.camOffset.y,
          state.pos.z + st.camOffset.z
        );
        camera.position.lerp(desiredCam, Math.min(1, dt * 3.2));
      } else {
        // Smooth GTA chase tracking behind/above Isayat as he walks through the studio
        const desiredLook = new THREE.Vector3(state.pos.x, 1.08, state.pos.z);
        state.camLook.lerp(desiredLook, Math.min(1, dt * 6.0));
        const desiredCam = new THREE.Vector3(
          state.pos.x + Math.sin(state.orbitYaw) * 4.8,
          2.65,
          state.pos.z + Math.cos(state.orbitYaw) * 4.8
        );
        camera.position.lerp(desiredCam, Math.min(1, dt * 4.5));
      }
      camera.lookAt(state.camLook);
    } else {
      // Full 360° Architectural Free Orbit around Studio / Character
      const targetCenter = state.followCam
        ? new THREE.Vector3(state.pos.x, 1.05, state.pos.z)
        : new THREE.Vector3(0, 0.95, -0.2);
      state.camLook.lerp(targetCenter, Math.min(1, dt * 6.5));
      const horiz = Math.cos(state.orbitPitch) * state.orbitDist;
      const cx = state.camLook.x + Math.sin(state.orbitYaw) * horiz;
      const cy = Math.max(0.85, state.camLook.y + Math.sin(state.orbitPitch) * state.orbitDist);
      const cz = state.camLook.z + Math.cos(state.orbitYaw) * horiz;
      camera.position.set(cx, cy, cz);
      camera.lookAt(state.camLook);
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate3D);
  }

  requestAnimationFrame(animate3D);
})();
