/* ============================================================================
   ISAYAT HOSSAIN KHAN (IHK) — NEXT-GEN 360° 3D WEBGL / THREE.JS STUDIO ENGINE
   Photo-Scanned Real Likeness UV Head · Anatomical PBR Executive Suit Rig ·
   PMREM Studio Reflections · GTA Chase / Rockstar Orbit / 360° Free Cam ·
   Smooth Exponential Bone Blending · Interactive GTA Mini-Radar & Touch Stick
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

  /* ---------------- 1. 7 PHYSICALLY ALIGNED 3D STATIONS (HERO 3/4 CAMERAS!) ---------------- */
  const STATION_KEYS = ['piano', 'guitar', 'whiteboard', 'aquarium', 'camera', 'editing', 'bidesk'];

  const STATIONS = {
    piano: {
      key: 'piano',
      name: 'Yamaha 88-Key Stage Piano',
      short: '🎹 Yamaha 88-Key Stage Piano',
      wit: '“Yamaha-trained — usually Chopin, unless a launch week calls for Interstellar.”',
      objPos: new THREE.Vector3(-3.22, 0, -1.52),
      standPos: new THREE.Vector3(-2.74, 0, -0.92),
      lookAt: new THREE.Vector3(-3.26, 0.88, -1.58),
      // Hero 3/4 side-front concert angle with generous headroom showing Isayat's real face + hands on keys!
      camOffset: new THREE.Vector3(2.15, 1.66, -0.82),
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
      objPos: new THREE.Vector3(-4.08, 0, 0.96),
      standPos: new THREE.Vector3(-3.20, 0, 1.02),
      lookAt: new THREE.Vector3(-1.05, 1.15, 2.48),
      camOffset: new THREE.Vector3(2.55, 1.68, 2.65),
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
      objPos: new THREE.Vector3(1.42, 0, -2.72),
      standPos: new THREE.Vector3(0.86, 0, -1.96),
      lookAt: new THREE.Vector3(1.52, 1.40, -2.52),
      // 3/4 presenter angle showing both Isayat's real face/profile & the live IMC funnel whiteboard
      camOffset: new THREE.Vector3(2.05, 1.70, 2.15),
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
      objPos: new THREE.Vector3(-1.12, 0, -2.78),
      standPos: new THREE.Vector3(-1.76, 0, -1.98),
      lookAt: new THREE.Vector3(-1.02, 1.24, -2.58),
      // Hero 3/4 side-front angle capturing Isayat's real profile/smile + glowing Cichlid tank
      camOffset: new THREE.Vector3(2.25, 1.68, 1.95),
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
      // Front-side operator angle showing Isayat's face behind the cinema matte box!
      camOffset: new THREE.Vector3(-2.15, 1.66, 1.58),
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
      standPos: new THREE.Vector3(1.62, 0, 2.02),
      lookAt: new THREE.Vector3(1.62, 0.96, 1.38),
      // Cinematic 3/4 front-left angle showing headphones, real face, and live MacBook screen
      camOffset: new THREE.Vector3(-2.15, 1.66, -1.78),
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
      lookAt: new THREE.Vector3(2.45, 1.18, 1.25),
      camOffset: new THREE.Vector3(-2.45, 1.72, 2.35),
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

  /* ---------------- 2. THREE.JS WEBGL RENDERER, PMREM ENVIRONMENT & LIGHTING ---------------- */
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
  renderer.toneMappingExposure = 1.10;
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050a18);
  scene.fog = new THREE.FogExp2(0x060d20, 0.022);

  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.12, 95);
  camera.position.set(0.4, 3.6, 6.4);

  // Build Procedural Star-Cruiser HDR Environment Reflections via PMREMGenerator!
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0a1630);
    const envSky = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide })
    );
    envSky.position.set(0, 8, 0);
    envSky.rotation.x = Math.PI / 2;
    envScene.add(envSky);
    const warmPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 10),
      new THREE.MeshBasicMaterial({ color: 0xffe4b5, side: THREE.DoubleSide })
    );
    warmPanel.position.set(8, 4, 6);
    warmPanel.lookAt(0, 0, 0);
    envScene.add(warmPanel);
    const coolPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 10),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff, side: THREE.DoubleSide })
    );
    coolPanel.position.set(-8, 4, -5);
    coolPanel.lookAt(0, 0, 0);
    envScene.add(coolPanel);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  } catch (_) {}

  // Cinematic Dual-Tone Star Wars Bridge Lighting (Warm Facial Key + Kyber Cyan Rim!)
  const hemiLight = new THREE.HemisphereLight(0xbce8ff, 0x0d1b34, 1.05);
  hemiLight.position.set(0, 9, 0);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff5e4, 2.35);
  sunLight.position.set(4.8, 7.6, 5.8);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 1.0;
  sunLight.shadow.camera.far = 25.0;
  sunLight.shadow.camera.left = -6.5;
  sunLight.shadow.camera.right = 6.5;
  sunLight.shadow.camera.top = 6.2;
  sunLight.shadow.camera.bottom = -6.2;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x00e5ff, 1.65);
  rimLight.position.set(-5.8, 4.4, -4.6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.85);
  fillLight.position.set(0, 3.0, 6.8);
  scene.add(fillLight);

  const tankGlow = new THREE.PointLight(0x00e5ff, 1.85, 4.4);
  tankGlow.position.set(-1.12, 1.32, -2.62);
  scene.add(tankGlow);

  const biGlow = new THREE.PointLight(0x38bdf8, 1.35, 3.8);
  biGlow.position.set(3.25, 1.25, -0.45);
  scene.add(biGlow);

  const saberGlow = new THREE.PointLight(0x00e5ff, 1.15, 3.0);
  saberGlow.position.set(-4.15, 2.15, -3.55);
  scene.add(saberGlow);

  /* ---------------- 3. HIGH-DPI PROCEDURAL PBR TEXTURES & REAL PHOTO LOADER ---------------- */
  const texLoader = new THREE.TextureLoader();

  const faceUVTex = texLoader.load('assets/mascot/isayat-face-uv.jpg');
  if ('colorSpace' in faceUVTex && THREE.SRGBColorSpace) faceUVTex.colorSpace = THREE.SRGBColorSpace;
  faceUVTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy?.() || 4);

  const framedChampTex = texLoader.load('assets/pro/pro_06.jpg');
  if ('colorSpace' in framedChampTex && THREE.SRGBColorSpace) framedChampTex.colorSpace = THREE.SRGBColorSpace;

  function makeOakFloorTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#D9BE9C';
    g.fillRect(0, 0, 512, 512);
    const rows = 8;
    const rh = 512 / rows;
    const tones = ['#DEC4A3', '#D4B792', '#E2C9AA', '#D7BC99', '#DFC6A6'];
    for (let r = 0; r < rows; r++) {
      const y = r * rh;
      const offset = (r % 2) * 128;
      for (let x = -128; x < 512; x += 256) {
        g.fillStyle = tones[(r + Math.abs(x)) % tones.length];
        g.fillRect(x + offset, y, 255, rh - 1.5);
        g.strokeStyle = 'rgba(130, 88, 48, 0.12)';
        g.lineWidth = 1;
        for (let k = 0; k < 6; k++) {
          g.beginPath();
          g.moveTo(x + offset, y + 6 + k * 9.5);
          g.bezierCurveTo(x + offset + 85, y + 4 + k * 9.5, x + offset + 170, y + 11 + k * 9.5, x + offset + 254, y + 7 + k * 9.5);
          g.stroke();
        }
      }
      g.fillStyle = 'rgba(108, 76, 42, 0.24)';
      g.fillRect(0, y + rh - 1.5, 512, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4.8, 3.6);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSuitFabricBumpTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#808080';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#9A9A9A';
    g.lineWidth = 1;
    for (let i = -128; i < 256; i += 4) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i + 128, 128);
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(6, 6);
    return tex;
  }

  function makePolkaSilkTieTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 128, 256);
    gr.addColorStop(0, '#0E7CA6');
    gr.addColorStop(0.5, '#195499');
    gr.addColorStop(1, '#103D78');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 256);
    g.fillStyle = 'rgba(218, 246, 255, 0.78)';
    for (let y = 8; y < 256; y += 16) {
      for (let x = (y % 32 === 8 ? 8 : 16); x < 128; x += 16) {
        g.beginPath();
        g.arc(x, y, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function makeSkylineBackdropTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, '#8CC7F6');
    sky.addColorStop(0.48, '#D8EEFC');
    sky.addColorStop(0.80, '#FFF1DA');
    sky.addColorStop(1, '#F6DFC3');
    g.fillStyle = sky;
    g.fillRect(0, 0, 1024, 512);

    // Warm golden sun halo
    const sg = g.createRadialGradient(780, 150, 12, 780, 150, 220);
    sg.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
    sg.addColorStop(0.4, 'rgba(255, 238, 198, 0.45)');
    sg.addColorStop(1, 'rgba(255, 238, 198, 0)');
    g.fillStyle = sg;
    g.fillRect(0, 0, 1024, 512);

    // Soft distant architectural skyline silhouettes (Dhaka Gulshan / Banani modern glass towers)
    const towers = [
      [40, 290, 55, 222], [110, 250, 48, 262], [172, 210, 62, 302], [250, 270, 52, 242],
      [320, 195, 58, 317], [395, 235, 70, 277], [485, 265, 54, 247], [560, 180, 66, 332],
      [645, 225, 58, 287], [720, 255, 62, 257], [805, 205, 56, 307], [880, 240, 74, 272]
    ];
    towers.forEach(([x, y, w, h], idx) => {
      g.fillStyle = idx % 2 === 0 ? 'rgba(130, 165, 202, 0.42)' : 'rgba(154, 186, 218, 0.36)';
      g.fillRect(x, y, w, h);
      g.fillStyle = 'rgba(255, 252, 240, 0.35)';
      for (let wy = y + 14; wy < 480; wy += 16) {
        g.fillRect(x + 8, wy, w - 16, 4);
      }
    });
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Dynamic Live Whiteboard, NLE MacBook & Dual Power BI Textures
  const wbCanvas = document.createElement('canvas');
  wbCanvas.width = 512;
  wbCanvas.height = 320;
  const wbCtx = wbCanvas.getContext('2d');
  const wbTexture = new THREE.CanvasTexture(wbCanvas);
  if ('colorSpace' in wbTexture && THREE.SRGBColorSpace) wbTexture.colorSpace = THREE.SRGBColorSpace;

  function updateWhiteboardCanvas(t, active) {
    wbCtx.fillStyle = '#F9FCFF';
    wbCtx.fillRect(0, 0, 512, 320);
    wbCtx.fillStyle = 'rgba(10, 97, 201, 0.09)';
    for (let x = 24; x < 500; x += 24) {
      for (let y = 24; y < 304; y += 24) wbCtx.fillRect(x, y, 2, 2);
    }
    wbCtx.fillStyle = '#072852';
    wbCtx.font = 'bold 17px sans-serif';
    wbCtx.fillText('IMC BRAND ACTIVATION & E-COMMERCE FUNNEL', 24, 34);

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

    const prog = active ? 0.35 + 0.65 * ((Math.sin(t * 1.8) + 1) * 0.5) : 1.0;
    wbCtx.strokeStyle = '#4F46E5';
    wbCtx.lineWidth = 3.5;
    wbCtx.beginPath();
    wbCtx.moveTo(148, 94);
    wbCtx.lineTo(188, 94);
    wbCtx.moveTo(316, 94);
    wbCtx.lineTo(356, 94);
    wbCtx.stroke();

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

    [
      { x: 374, y: 158, c: '#FEF08A', txt: '35+ Vendors' },
      { x: 374, y: 222, c: '#BAE6FD', txt: '100% Sell-Out' }
    ].forEach((s) => {
      wbCtx.fillStyle = s.c;
      wbCtx.fillRect(s.x, s.y, 106, 50);
      wbCtx.fillStyle = '#0F172A';
      wbCtx.font = 'bold 12px sans-serif';
      wbCtx.fillText(s.txt, s.x + 12, s.y + 30);
    });
    wbTexture.needsUpdate = true;
  }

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
    nleCtx.fillStyle = '#0B1526';
    nleCtx.fillRect(0, 0, 256, 160);
    nleCtx.fillStyle = '#162844';
    nleCtx.fillRect(10, 10, 145, 74);
    nleCtx.fillStyle = '#22B8CF';
    nleCtx.fillRect(165, 10, 80, 74);
    ['#0EA5E9', '#EC4899', '#F59E0B', '#10B981'].forEach((col, i) => {
      nleCtx.fillStyle = col;
      nleCtx.fillRect(12, 95 + i * 14, 150 + Math.sin(t * 2 + i) * 35, 9);
    });
    const ph = 12 + ((t * 38) % 230);
    nleCtx.fillStyle = '#FFFFFF';
    nleCtx.fillRect(ph, 90, 2, 64);
    nleTexture.needsUpdate = true;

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

  /* ---------------- 4. 3D PENTHOUSE ARCHITECTURE, SKYLINE & 7 DETAILED STATIONS ---------------- */
  const worldGroup = new THREE.Group();
  scene.add(worldGroup);

  const interactiveTargets = [];
  function tagStation(root, key) {
    root.traverse((obj) => {
      if (obj.isMesh) {
        obj.userData.stationKey = key;
        interactiveTargets.push(obj);
      }
    });
  }

  // Polished Scandinavian Oak Hardwood Floor (Exact Y = 0.000)
  // Obsidian-Beskar Reflective Star-Cruiser Bridge Deck + Holographic Grid
  function makeBeskarDeckTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d');
    g.fillStyle = '#0A1224';
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = 'rgba(0, 229, 255, 0.18)';
    g.lineWidth = 1.5;
    for (let i = 0; i <= 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    g.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    g.lineWidth = 1;
    for (let i = 32; i < 512; i += 64) {
      g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke();
      g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 3);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const floorMat = new THREE.MeshStandardMaterial({
    map: makeBeskarDeckTexture(),
    roughness: 0.24,
    metalness: 0.42
  });
  const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(10.8, 0.18, 8.0), floorMat);
  floorMesh.position.set(0, -0.09, 0);
  floorMesh.receiveShadow = true;
  worldGroup.add(floorMesh);

  const plinthTrim = new THREE.Mesh(
    new THREE.BoxGeometry(11.0, 0.08, 8.2),
    new THREE.MeshStandardMaterial({ color: 0x0f2744, emissive: 0x00a8cc, emissiveIntensity: 0.22, roughness: 0.25, metalness: 0.65 })
  );
  plinthTrim.position.set(0, -0.20, 0);
  worldGroup.add(plinthTrim);

  // Star-Cruiser Bulkhead Walls + Deep Space Panoramic Observation Window
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x101c33, roughness: 0.46, metalness: 0.48 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.26, metalness: 0.80 });

  // Deep Space Starfield Backdrop outside bridge window
  function makeDeepSpaceTexture() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const g = c.getContext('2d');
    const bg = g.createRadialGradient(540, 220, 40, 540, 256, 620);
    bg.addColorStop(0, '#0C1E3F');
    bg.addColorStop(0.55, '#050B1B');
    bg.addColorStop(1, '#02040A');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 360; i++) {
      g.fillStyle = Math.random() > 0.82 ? '#38BDF8' : Math.random() > 0.9 ? '#FACC15' : '#FFFFFF';
      g.globalAlpha = 0.35 + Math.random() * 0.65;
      const sz = Math.random() > 0.92 ? 2.6 : 1.5;
      g.fillRect(Math.random() * 1024, Math.random() * 512, sz, sz);
    }
    g.globalAlpha = 1;
    const tex = new THREE.CanvasTexture(c);
    if ('colorSpace' in tex && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const skylineBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 9),
    new THREE.MeshBasicMaterial({ map: makeDeepSpaceTexture() })
  );
  skylineBackdrop.position.set(0, 2.0, -9.5);
  worldGroup.add(skylineBackdrop);

  // 3D Rotating DEATH STAR Orbiting Outside the Bridge Viewport!
  const deathStarGroup = new THREE.Group();
  deathStarGroup.position.set(3.2, 2.65, -7.2);
  const dsSphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 36, 28),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.62, metalness: 0.45 })
  );
  deathStarGroup.add(dsSphere);
  const dsTrench = new THREE.Mesh(
    new THREE.TorusGeometry(1.355, 0.032, 8, 48),
    new THREE.MeshBasicMaterial({ color: 0x1e293b })
  );
  dsTrench.rotation.x = Math.PI / 2;
  deathStarGroup.add(dsTrench);
  const dsDish = new THREE.Mesh(
    new THREE.RingGeometry(0.14, 0.36, 28),
    new THREE.MeshBasicMaterial({ color: 0x334155, side: THREE.DoubleSide })
  );
  dsDish.position.set(-0.42, 0.48, 1.24);
  dsDish.lookAt(-1.6, 1.2, 3.0);
  deathStarGroup.add(dsDish);
  const dsLaserCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.08, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  dsLaserCore.position.set(-0.42, 0.48, 1.26);
  deathStarGroup.add(dsLaserCore);
  worldGroup.add(deathStarGroup);

  // 3D Cruising IMPERIAL STAR DESTROYER outside left viewport!
  const starDestroyer = new THREE.Group();
  starDestroyer.position.set(-3.2, 2.35, -6.4);
  const sdHull = new THREE.Mesh(
    new THREE.ConeGeometry(0.42, 1.95, 4),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.42, metalness: 0.55 })
  );
  sdHull.rotation.z = -Math.PI / 2;
  sdHull.scale.set(0.32, 1, 1.0);
  starDestroyer.add(sdHull);
  const sdBridge = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.22, 0.30),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.4, metalness: 0.6 })
  );
  sdBridge.position.set(-0.58, 0.16, 0);
  starDestroyer.add(sdBridge);
  [-0.14, 0, 0.14].forEach((iz) => {
    const ion = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x00e5ff })
    );
    ion.position.set(-0.98, 0, iz);
    starDestroyer.add(ion);
  });
  worldGroup.add(starDestroyer);

  const backWall = new THREE.Group();
  [
    [-4.35, 1.60, -3.86, 2.1, 3.2, 0.18],
    [-0.08, 1.60, -3.86, 1.65, 3.2, 0.18],
    [4.28, 1.60, -3.86, 2.25, 3.2, 0.18],
    [0, 2.92, -3.86, 10.8, 0.56, 0.18],
    [0, 0.26, -3.86, 10.8, 0.52, 0.18]
  ].forEach(([x, y, z, w, h, d]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = true;
    backWall.add(m);
  });
  const glassPaneMat = new THREE.MeshPhysicalMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.09,
    roughness: 0.04,
    metalness: 0.25
  });
  [-2.12, 2.08].forEach((wx) => {
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 2.14), glassPaneMat);
    glass.position.set(wx, 1.58, -3.84);
    backWall.add(glass);
    for (let k = -1; k <= 1; k++) {
      const mul = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.14, 0.08), frameMat);
      mul.position.set(wx + k * 0.80, 1.58, -3.82);
      backWall.add(mul);
    }
  });
  // Glowing Kyber Cyan Bridge Ceiling LED Strip
  const coveLed = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, 0.045, 0.09),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff })
  );
  coveLed.position.set(0, 3.16, -3.74);
  backWall.add(coveLed);
  worldGroup.add(backWall);

  // Left Wall with Dark Beskar Ribs & Mandalorian Pedestal!
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 8.0), wallMat);
  leftWall.position.set(-5.30, 1.60, 0);
  leftWall.receiveShadow = true;
  worldGroup.add(leftWall);

  const slatMat = new THREE.MeshStandardMaterial({ color: 0x1e3a5f, roughness: 0.36, metalness: 0.62 });
  for (let i = 0; i < 15; i++) {
    const slat = new THREE.Mesh(new THREE.BoxGeometry(0.042, 2.65, 0.10), slatMat);
    slat.position.set(-5.18, 1.44, -2.75 + i * 0.34);
    slat.castShadow = true;
    worldGroup.add(slat);
  }

  // Mandalorian Beskar Helmet & Cyan Lightsaber Pedestal + Floating Grogu Hover-Pod!
  const swShowcase = new THREE.Group();
  swShowcase.position.set(-4.35, 0, -2.75);
  const swPed = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.92, 20), frameMat);
  swPed.position.y = 0.46;
  swShowcase.add(swPed);
  const beskarMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.18, metalness: 0.92 });
  const mandoHelm = new THREE.Mesh(new THREE.SphereGeometry(0.18, 22, 18), beskarMat);
  mandoHelm.scale.set(0.95, 1.12, 1.05);
  mandoHelm.position.y = 1.12;
  swShowcase.add(mandoHelm);
  const mandoVisorH = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.042, 0.04), new THREE.MeshBasicMaterial({ color: 0x05080f }));
  mandoVisorH.position.set(0, 1.14, 0.165);
  swShowcase.add(mandoVisorH);
  const mandoVisorV = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.16, 0.04), new THREE.MeshBasicMaterial({ color: 0x05080f }));
  mandoVisorV.position.set(0, 1.06, 0.168);
  swShowcase.add(mandoVisorV);
  // Ignited Cyan Lightsaber beside helmet
  const saberHilt = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.22, 12), frameMat);
  saberHilt.position.set(0.26, 1.05, 0.08);
  swShowcase.add(saberHilt);
  const saberBlade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.016, 0.85, 12),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff })
  );
  saberBlade.position.set(0.26, 1.56, 0.08);
  swShowcase.add(saberBlade);
  worldGroup.add(swShowcase);

  // Floating Grogu Hover-Pod (Gently bobs near bridge window!)
  const groguPod = new THREE.Group();
  groguPod.position.set(-2.95, 1.42, -3.10);
  const podShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 20, 14, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.65, side: THREE.DoubleSide })
  );
  groguPod.add(podShell);
  const groguHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.55 })
  );
  groguHead.position.y = 0.05;
  groguPod.add(groguHead);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(
      new THREE.ConeGeometry(0.045, 0.16, 8),
      new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.55 })
    );
    ear.rotation.z = s * -1.35;
    ear.position.set(s * 0.14, 0.07, 0);
    groguPod.add(ear);
  });
  worldGroup.add(groguPod);

  // Framed Real Photo of Isayat Holding TVC Champion Trophy on Left-Back Wall!
  const frameOuter = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.78, 0.04), frameMat);
  frameOuter.position.set(-0.08, 1.88, -3.74);
  frameOuter.castShadow = true;
  worldGroup.add(frameOuter);
  const framePhoto = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.70),
    new THREE.MeshBasicMaterial({ map: framedChampTex })
  );
  framePhoto.position.set(-0.08, 1.88, -3.716);
  worldGroup.add(framePhoto);

  // Station Floor Aura Rings (Glowing holographic pads on Beskar deck)
  const stationRings = {};
  STATION_KEYS.forEach((k) => {
    const st = STATIONS[k];
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.42, 0.50, 44).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: st.color, transparent: true, opacity: 0.44, side: THREE.DoubleSide })
    );
    ring.position.set(st.standPos.x, 0.006, st.standPos.z);
    worldGroup.add(ring);
    stationRings[k] = ring;
  });

  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1b2332, roughness: 0.32, metalness: 0.68 });
  const whiteKeyMat = new THREE.MeshStandardMaterial({ color: 0xfbfdff, roughness: 0.18 });
  const blackKeyMat = new THREE.MeshStandardMaterial({ color: 0x0f141d, roughness: 0.24 });
  const aluMat = new THREE.MeshStandardMaterial({ color: 0xc2cfde, roughness: 0.28, metalness: 0.78 });
  const oakTopMat = new THREE.MeshStandardMaterial({ color: 0xd6b082, roughness: 0.36 });
  const whiteLegMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.25 });
  const plantMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.50 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.20, metalness: 0.88 });

  // ---- STATION 1: 88-KEY YAMAHA DIGITAL STAGE PIANO + BENCH ----
  const pianoGroup = new THREE.Group();
  pianoGroup.position.copy(STATIONS.piano.objPos);
  pianoGroup.rotation.y = 0.42;
  [-0.58, 0.58].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.74, 0.42), darkMetal);
    leg.position.set(lx, 0.37, 0);
    leg.castShadow = true;
    pianoGroup.add(leg);
  });
  const pianoBody = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.11, 0.40), darkMetal);
  pianoBody.position.set(0, 0.77, 0);
  pianoBody.castShadow = true;
  pianoBody.receiveShadow = true;
  pianoGroup.add(pianoBody);
  const musicRest = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.02), darkMetal);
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

  // ---- STATION 2: DREADNOUGHT ACOUSTIC GUITAR + VINTAGE AMP ----
  const guitarStationGroup = new THREE.Group();
  guitarStationGroup.position.copy(STATIONS.guitar.objPos);
  guitarStationGroup.rotation.y = 0.65;
  const standBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.04, 24), darkMetal);
  standBase.position.y = 0.02;
  guitarStationGroup.add(standBase);
  const standStem = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.024, 0.72, 12), darkMetal);
  standStem.position.set(0, 0.38, -0.06);
  guitarStationGroup.add(standStem);
  const ampBox = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.40, 0.28), darkMetal);
  ampBox.position.set(-0.48, 0.20, -0.18);
  ampBox.castShadow = true;
  guitarStationGroup.add(ampBox);

  function createAcousticGuitarMesh() {
    const g = new THREE.Group();
    const spruce = new THREE.MeshStandardMaterial({ color: 0xda9b3f, roughness: 0.28, metalness: 0.08 });
    const mahogany = new THREE.MeshStandardMaterial({ color: 0x5c2c12, roughness: 0.38 });
    const ebony = new THREE.MeshStandardMaterial({ color: 0x181615, roughness: 0.30 });

    const lowerBout = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.095, 28), spruce);
    lowerBout.rotation.x = Math.PI / 2;
    lowerBout.castShadow = true;
    g.add(lowerBout);

    const upperBout = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.092, 28), spruce);
    upperBout.rotation.x = Math.PI / 2;
    upperBout.position.y = 0.20;
    upperBout.castShadow = true;
    g.add(upperBout);

    const soundHole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.098, 22), ebony);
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
  const cabinet = new THREE.Mesh(
    new THREE.BoxGeometry(1.40, 0.86, 0.52),
    new THREE.MeshStandardMaterial({ color: 0xf5f8fc, roughness: 0.38 })
  );
  cabinet.position.y = 0.43;
  cabinet.castShadow = true;
  cabinet.receiveShadow = true;
  aquariumGroup.add(cabinet);

  const waterVolume = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.56, 0.46),
    new THREE.MeshPhysicalMaterial({ color: 0x16b5da, transparent: true, opacity: 0.42, roughness: 0.06 })
  );
  waterVolume.position.y = 1.16;
  aquariumGroup.add(waterVolume);

  const glassTank = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 0.64, 0.49),
    new THREE.MeshPhysicalMaterial({ color: 0xebfaff, transparent: true, opacity: 0.22, roughness: 0.04, metalness: 0.15 })
  );
  glassTank.position.y = 1.19;
  aquariumGroup.add(glassTank);

  const sandBed = new THREE.Mesh(
    new THREE.BoxGeometry(1.30, 0.06, 0.44),
    new THREE.MeshStandardMaterial({ color: 0xe6d4b5, roughness: 0.85 })
  );
  sandBed.position.y = 0.89;
  aquariumGroup.add(sandBed);

  [-0.46, -0.18, 0.25, 0.48].forEach((px, idx) => {
    const plant = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.28 + (idx % 2) * 0.09, 8), plantMat);
    plant.position.set(px, 1.04, idx % 2 === 0 ? -0.10 : 0.08);
    aquariumGroup.add(plant);
  });

  const ledHood = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.036, 0.16), darkMetal);
  ledHood.position.y = 1.58;
  aquariumGroup.add(ledHood);

  const fishes3D = [];
  [0xfbbf24, 0x0ea5e9, 0xf43f5e, 0x38bdf8, 0x34d399, 0xa855f7, 0xf59e0b].forEach((col, i) => {
    const fg = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.22, metalness: 0.18 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.046, 16, 12), fMat);
    body.scale.set(1.58, 0.85, 0.48);
    fg.add(body);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.066, 4), fMat);
    tail.rotation.z = Math.PI / 2;
    tail.position.x = -0.075;
    fg.add(tail);
    fg.position.set(-0.45 + i * 0.15, 1.05 + (i % 3) * 0.12, i % 2 ? 0.08 : -0.08);
    aquariumGroup.add(fg);
    fishes3D.push({ group: fg, tail, vx: (i % 2 === 0 ? 1 : -1) * (0.28 + (i % 3) * 0.08), baseY: 1.02 + (i % 4) * 0.09, phase: i * 1.1 });
  });

  const pellets3D = Array.from({ length: 5 }, (_, i) => {
    const pm = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), new THREE.MeshStandardMaterial({ color: 0xd97706 }));
    pm.position.set(-0.20 + i * 0.09, 1.48 - i * 0.08, 0.04);
    pm.visible = false;
    aquariumGroup.add(pm);
    return pm;
  });
  tagStation(aquariumGroup, 'aquarium');
  worldGroup.add(aquariumGroup);

  // ---- STATION 4: 4K CINEMA CAMERA ON CARBON TRIPOD ----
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
  const lcdScreen = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.095, 0.015), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  lcdScreen.position.set(-0.17, 0.05, 0.02);
  lcdScreen.rotation.y = 0.45;
  cameraHeadGroup.add(lcdScreen);
  cameraGroup.add(cameraHeadGroup);
  tagStation(cameraGroup, 'camera');
  worldGroup.add(cameraGroup);

  // ---- STATION 5: ROLLING IMC STRATEGY WHITEBOARD ----
  const wbGroup = new THREE.Group();
  wbGroup.position.copy(STATIONS.whiteboard.objPos);
  wbGroup.rotation.y = -0.18;
  [-0.78, 0.78].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.86, 12), aluMat);
    post.position.set(px, 0.93, 0);
    post.castShadow = true;
    wbGroup.add(post);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.56), aluMat);
    foot.position.set(px, 0.02, 0);
    wbGroup.add(foot);
  });
  const wbFrame = new THREE.Mesh(new THREE.BoxGeometry(1.60, 1.04, 0.04), aluMat);
  wbFrame.position.set(0, 1.38, 0);
  wbFrame.castShadow = true;
  wbGroup.add(wbFrame);
  const wbBoardFace = new THREE.Mesh(new THREE.PlaneGeometry(1.52, 0.96), new THREE.MeshBasicMaterial({ map: wbTexture }));
  wbBoardFace.position.set(0, 1.38, 0.024);
  wbGroup.add(wbBoardFace);
  tagStation(wbGroup, 'whiteboard');
  worldGroup.add(wbGroup);

  // ---- STATION 6: MACBOOK PRO POST-PRODUCTION DESK ----
  const editGroup = new THREE.Group();
  editGroup.position.copy(STATIONS.editing.objPos);
  const editTop = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.05, 0.66), oakTopMat);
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
  const macDisp = new THREE.Mesh(new THREE.PlaneGeometry(0.335, 0.215), new THREE.MeshBasicMaterial({ map: nleTexture }));
  macDisp.position.set(0, 0.12, 0.008);
  macLid.add(macDisp);
  editGroup.add(macLid);
  const deskCoffeeMug = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.032, 0.085, 16),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.25 })
  );
  deskCoffeeMug.position.set(0.36, 0.805, 0.10);
  editGroup.add(deskCoffeeMug);
  tagStation(editGroup, 'editing');
  worldGroup.add(editGroup);

  // ---- STATION 7: DUAL-CURVED-MONITOR POWER BI DESK ----
  const biGroup = new THREE.Group();
  biGroup.position.copy(STATIONS.bidesk.objPos);
  biGroup.rotation.y = -1.22;
  const biTop = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.055, 0.78), oakTopMat);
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
  [-0.36, 0.36].forEach((mx, idx) => {
    const monGroup = new THREE.Group();
    monGroup.position.set(mx, 0.78, -0.14);
    monGroup.rotation.y = idx === 0 ? 0.20 : -0.20;
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.03, 0.22, 12), aluMat);
    stand.position.y = 0.11;
    monGroup.add(stand);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.38, 0.022), darkMetal);
    panel.position.y = 0.34;
    panel.castShadow = true;
    monGroup.add(panel);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.60, 0.34), new THREE.MeshBasicMaterial({ map: biTexture }));
    scr.position.set(0, 0.34, 0.013);
    monGroup.add(scr);
    biGroup.add(monGroup);
  });
  const holoBarsGroup = new THREE.Group();
  holoBarsGroup.position.set(0, 0.88, 0.16);
  const holoBars = [0x0a61c9, 0x0e94b2, 0x10b981, 0xd99b26].map((col, idx) => {
    const bm = new THREE.Mesh(
      new THREE.BoxGeometry(0.075, 0.26, 0.075),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.42, transparent: true, opacity: 0.88 })
    );
    bm.position.set(-0.18 + idx * 0.12, 0.13, 0);
    holoBarsGroup.add(bm);
    return bm;
  });
  biGroup.add(holoBarsGroup);
  tagStation(biGroup, 'bidesk');
  worldGroup.add(biGroup);

  // Area Rug, Golden Wall Trophy Shelf, Volumetric Sunbeams, Floating Dust Motes & Planters
  // Sleek Obsidian-Slate Bridge Holo-Mat Rug (Matches Star-Cruiser Deck!)
  const rugMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 2.9).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: 0x0c1b36, roughness: 0.72, metalness: 0.25 })
  );
  rugMesh.position.set(0.35, 0.003, 0.25);
  rugMesh.receiveShadow = true;
  worldGroup.add(rugMesh);

  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.24), oakTopMat);
  shelf.position.set(-4.15, 1.84, -3.68);
  shelf.castShadow = true;
  worldGroup.add(shelf);
  [-0.32, 0.0, 0.32].forEach((tx, idx) => {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.05, 0.10), darkMetal);
    base.position.set(-4.15 + tx, 1.885, -3.66);
    worldGroup.add(base);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.022, 0.15 + (idx === 1 ? 0.05 : 0), 16), goldMat);
    cup.position.set(-4.15 + tx, 1.99, -3.66);
    cup.castShadow = true;
    worldGroup.add(cup);
  });

  const beamMat = new THREE.MeshBasicMaterial({ color: 0xfff8e1, transparent: true, opacity: 0.068, depthWrite: false, side: THREE.DoubleSide });
  [-2.05, 2.10].forEach((bx) => {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 3.65), beamMat);
    beam.position.set(bx + 0.32, 1.48, -2.56);
    beam.rotation.x = -0.58;
    beam.rotation.y = 0.16;
    worldGroup.add(beam);
  });

  // Floating sunlit atmospheric dust motes inside the penthouse
  const dustCount = 48;
  const dustGeo = new THREE.BufferGeometry();
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 9.0;
    dustPos[i * 3 + 1] = 0.4 + Math.random() * 2.4;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 6.0;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustPoints = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({ color: 0xfff7dc, size: 0.045, transparent: true, opacity: 0.55 })
  );
  worldGroup.add(dustPoints);

  const musicAuraRings = Array.from({ length: 3 }, () => {
    const mr = new THREE.Mesh(
      new THREE.TorusGeometry(0.17, 0.010, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0x22b8cf, transparent: true, opacity: 0 })
    );
    mr.rotation.x = Math.PI / 2;
    worldGroup.add(mr);
    return mr;
  });

  [[-4.72, -3.12], [4.62, -2.92], [4.62, 2.82]].forEach(([px, pz]) => {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.16, 0.34, 18), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.36 }));
    pot.position.set(px, 0.17, pz);
    pot.castShadow = true;
    worldGroup.add(pot);
    for (let l = 0; l < 5; l++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), plantMat);
      leaf.scale.set(0.8, 1.45, 0.5);
      leaf.position.set(px + Math.cos(l * 1.25) * 0.11, 0.48 + (l % 2) * 0.14, pz + Math.sin(l * 1.25) * 0.11);
      leaf.castShadow = true;
      worldGroup.add(leaf);
    }
  });

  /* ---------------- 5. ACCURATE PHOTO-SCANNED & ANATOMICAL 3D ISAYAT RIG ---------------- */
  function buildIsayatAccurate3D() {
    const root = new THREE.Group();

    const suitBump = makeSuitFabricBumpTexture();
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xc79276, roughness: 0.48, metalness: 0.02 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x161417, roughness: 0.40, metalness: 0.12 });
    // Deep Executive Navy-Azure Suit matching pro_01.jpg + micro-weave wool bump map!
    const suitMat = new THREE.MeshStandardMaterial({
      color: 0x193f75,
      roughness: 0.58,
      metalness: 0.08,
      bumpMap: suitBump,
      bumpScale: 0.004
    });
    const suitDarkMat = new THREE.MeshStandardMaterial({
      color: 0x13325e,
      roughness: 0.62,
      metalness: 0.06,
      bumpMap: suitBump,
      bumpScale: 0.003
    });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xfafcff, roughness: 0.35 });
    const tieMat = new THREE.MeshStandardMaterial({ map: makePolkaSilkTieTexture(), roughness: 0.30, metalness: 0.10 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x733915, roughness: 0.26, metalness: 0.12 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0x1b1917, roughness: 0.68 });
    const watchMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.22, metalness: 0.72 });

    // Hips Pivot (Exact anatomical leg length = 0.85m)
    const hips = new THREE.Group();
    hips.position.y = 0.85;
    root.add(hips);

    const pelvisMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.146, 0.16, 24), suitDarkMat);
    pelvisMesh.scale.set(1.16, 1, 0.80);
    pelvisMesh.castShadow = true;
    hips.add(pelvisMesh);

    const belt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.161, 0.161, 0.036, 24),
      new THREE.MeshStandardMaterial({ color: 0x45220b, roughness: 0.34 })
    );
    belt.scale.set(1.17, 1, 0.81);
    belt.position.y = 0.068;
    hips.add(belt);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.038, 0.018), goldMat);
    buckle.position.set(0, 0.068, 0.132);
    hips.add(buckle);

    // Sculpted Athletic Broad-Shouldered Blazer Torso via THREE.LatheGeometry (Zero raw cylinder!)
    const spine = new THREE.Group();
    spine.position.y = 0.075;
    hips.add(spine);

    const torsoPts = [
      new THREE.Vector2(0.172, -0.09),
      new THREE.Vector2(0.158, 0.02),
      new THREE.Vector2(0.152, 0.12),
      new THREE.Vector2(0.176, 0.26),
      new THREE.Vector2(0.194, 0.37),
      new THREE.Vector2(0.184, 0.43),
      new THREE.Vector2(0.110, 0.455),
      new THREE.Vector2(0.062, 0.46)
    ];
    const chestGeo = new THREE.LatheGeometry(torsoPts, 28);
    const chestMesh = new THREE.Mesh(chestGeo, suitMat);
    chestMesh.scale.set(1.16, 1.0, 0.74);
    chestMesh.castShadow = true;
    chestMesh.receiveShadow = true;
    spine.add(chestMesh);

    // Crisp White Spread-Collar Shirt Front & Structured Blazer Lapels
    const shirtFront = new THREE.Mesh(new THREE.ConeGeometry(0.098, 0.28, 4), shirtMat);
    shirtFront.rotation.z = Math.PI;
    shirtFront.rotation.y = Math.PI / 4;
    shirtFront.scale.set(1.0, 1.0, 0.32);
    shirtFront.position.set(0, 0.32, 0.128);
    spine.add(shirtFront);

    [-1, 1].forEach((s) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.25, 0.020), suitDarkMat);
      lapel.position.set(s * 0.072, 0.30, 0.136);
      lapel.rotation.z = s * -0.25;
      spine.add(lapel);
    });

    // Pocket square accent & 2 executive suit buttons
    const pocketSq = new THREE.Mesh(
      new THREE.BoxGeometry(0.048, 0.018, 0.008),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 })
    );
    pocketSq.position.set(-0.115, 0.30, 0.136);
    pocketSq.rotation.z = 0.08;
    spine.add(pocketSq);

    [0.14, 0.06].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.008, 12), darkMetal);
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.008, by, 0.138);
      spine.add(btn);
    });

    // Patterned Navy-Cyan Silk Tie matching pro_01.jpg
    const tiePivot = new THREE.Group();
    tiePivot.position.set(0, 0.42, 0.138);
    const tieKnot = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.032, 0.022), tieMat);
    tiePivot.add(tieKnot);
    const tieBlade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.24, 0.012), tieMat);
    tieBlade.position.set(0, -0.13, 0.004);
    tiePivot.add(tieBlade);
    spine.add(tiePivot);

    // Chest Guitar Mount (positioned cleanly forward so hands wrap around neck without clipping!)
    const heldGuitar = createAcousticGuitarMesh();
    heldGuitar.position.set(0.05, 0.14, 0.235);
    heldGuitar.rotation.z = -1.06;
    heldGuitar.rotation.y = 0.14;
    heldGuitar.visible = false;
    spine.add(heldGuitar);

    // ---- NECK & PHOTO-SCANNED REAL LIKENESS 3D HEAD (pro_06.jpg UV!) ----
    const neckGroup = new THREE.Group();
    neckGroup.position.set(0, 0.455, 0.01);
    spine.add(neckGroup);

    const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.068, 0.095, 20), skinMat);
    neckCyl.position.y = 0.04;
    neckGroup.add(neckCyl);

    const collarRing = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.084, 0.052, 20), shirtMat);
    collarRing.position.y = 0.015;
    neckGroup.add(collarRing);

    const headGroup = new THREE.Group();
    headGroup.position.y = 0.185;
    neckGroup.add(headGroup);

    // Real Photo-Scanned UV 3D Head Mesh (rotation.y = -PI/2 maps u=0.50 dead-center +Z!)
    const headPhotoMat = new THREE.MeshStandardMaterial({
      map: faceUVTex,
      roughness: 0.48,
      metalness: 0.02
    });
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.136, 48, 36), headPhotoMat);
    cranium.rotation.y = -Math.PI / 2;
    cranium.scale.set(0.95, 1.11, 0.99);
    cranium.castShadow = true;
    headGroup.add(cranium);

    // Sculpted 3D Ears matching sampled skin tone + 3D Matte-Black Spectacle Temple Arms
    [-1, 1].forEach((s) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.027, 14, 12), skinMat);
      ear.scale.set(0.50, 1.22, 0.78);
      ear.position.set(s * 0.128, -0.008, -0.006);
      headGroup.add(ear);

      // Thin 3D eyeglass temple arm bridging from the real photo-scanned glasses frame to ear!
      const temple = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.007, 0.105), blackKeyMat);
      temple.position.set(s * 0.108, 0.014, 0.046);
      temple.rotation.y = s * -0.18;
      headGroup.add(temple);
    });

    // Subtle Glossy Anti-Glare Lens Specular Reflection Overlay right over real glasses!
    const lensSheenMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbeeff,
      transparent: true,
      opacity: 0.12,
      roughness: 0.04,
      metalness: 0.25
    });
    [-1, 1].forEach((s) => {
      const sheen = new THREE.Mesh(new THREE.PlaneGeometry(0.052, 0.036), lensSheenMat);
      sheen.position.set(s * 0.044, 0.014, 0.136);
      sheen.rotation.y = s * 0.22;
      headGroup.add(sheen);
    });

    // Sculpted 3D Voluminous Wavy Executive Quiff, Side Sweeps & Full Nape Hair matching pro_06.jpg!
    const hairLocks = [
      // Elevated swept wavy front quiff crest
      [-0.048, 0.146, 0.056, 0.062, 1.36, 0.88, 1.05],
      [0.018, 0.160, 0.058, 0.068, 1.48, 0.92, 1.10],
      [0.074, 0.142, 0.042, 0.056, 1.26, 0.84, 1.00],
      // Full layered crown dome
      [0.0, 0.144, -0.022, 0.104, 1.24, 0.86, 1.10],
      // Side temple sweeps & tapered sideburns
      [-0.108, 0.088, 0.004, 0.052, 0.68, 1.25, 1.18],
      [0.108, 0.088, 0.004, 0.052, 0.68, 1.25, 1.18],
      [-0.114, 0.030, -0.010, 0.036, 0.52, 1.12, 0.95],
      [0.114, 0.030, -0.010, 0.036, 0.52, 1.12, 0.95],
      // Full natural back occipital & tapered nape coverage (looks clean from 180° behind!)
      [0, 0.072, -0.106, 0.094, 1.26, 1.12, 0.72],
      [0, 0.006, -0.100, 0.076, 1.16, 0.92, 0.62]
    ];
    hairLocks.forEach(([x, y, z, r, sx, sy, sz]) => {
      const lk = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), hairMat);
      lk.scale.set(sx, sy, sz);
      lk.position.set(x, y, z);
      lk.castShadow = true;
      headGroup.add(lk);
    });

    // Subtle Skin-Tone Blinking Eyelid Shutters
    const eyelids = [-1, 1].map((s) => {
      const lid = new THREE.Mesh(new THREE.PlaneGeometry(0.038, 0.020), skinMat);
      lid.position.set(s * 0.043, 0.017, 0.135);
      lid.rotation.y = s * 0.22;
      lid.visible = false;
      headGroup.add(lid);
      return lid;
    });

    // Studio Headphones (Visible during Post-Production editing!)
    const headphones = new THREE.Group();
    const hpMat = new THREE.MeshStandardMaterial({ color: 0x0e94b2, roughness: 0.25, metalness: 0.60 });
    const hpBand = new THREE.Mesh(new THREE.TorusGeometry(0.146, 0.012, 10, 26, Math.PI), hpMat);
    hpBand.position.y = 0.018;
    headphones.add(hpBand);
    [-1, 1].forEach((s) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.028, 18), darkMetal);
      cup.rotation.z = Math.PI / 2;
      cup.position.set(s * 0.142, -0.006, 0);
      headphones.add(cup);
    });
    headphones.visible = false;
    headGroup.add(headphones);

    // ---- SMOOTH ANATOMICAL CAPSULE ARMS + SMARTWATCH + 5-FINGERED HANDS (ZERO BULGING BALLS!) ----
    function buildArm(side) {
      const shoulder = new THREE.Group();
      shoulder.position.set(side * 0.228, 0.395, 0);
      spine.add(shoulder);

      // Smooth deltoid cap blending seamlessly into tailored blazer shoulder
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.18, 10, 18), suitMat);
      upper.position.y = -0.125;
      upper.castShadow = true;
      shoulder.add(upper);

      const elbow = new THREE.Group();
      elbow.position.y = -0.255;
      shoulder.add(elbow);

      const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.17, 10, 16), suitMat);
      fore.position.y = -0.115;
      fore.castShadow = true;
      elbow.add(fore);

      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.040, 0.028, 16), shirtMat);
      cuff.position.y = -0.232;
      elbow.add(cuff);

      // Signature Square Black Smartwatch on Right Wrist (matching pro_01.jpg!)
      if (side === 1) {
        const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.022, 16), watchMat);
        strap.position.y = -0.246;
        elbow.add(strap);
        const dial = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.036, 0.012), watchMat);
        dial.position.set(0, -0.246, 0.040);
        elbow.add(dial);
      }

      const wrist = new THREE.Group();
      wrist.position.y = -0.268;
      elbow.add(wrist);

      // Sculpted Palm + Curled Fingers + Thumb
      const palm = new THREE.Mesh(new THREE.BoxGeometry(0.054, 0.068, 0.028), skinMat);
      palm.position.y = -0.022;
      palm.castShadow = true;
      wrist.add(palm);

      for (let f = 0; f < 4; f++) {
        const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.0068, 0.026, 6, 8), skinMat);
        finger.position.set(-0.018 + f * 0.012, -0.064, 0.006);
        finger.rotation.x = 0.25;
        wrist.add(finger);
      }
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.008, 0.024, 6, 8), skinMat);
      thumb.position.set(side * -0.030, -0.026, 0.018);
      thumb.rotation.z = side * 0.45;
      thumb.rotation.x = 0.35;
      wrist.add(thumb);

      return { shoulder, elbow, wrist };
    }

    const armL = buildArm(-1);
    const armR = buildArm(1);

    // Handheld 3D Props
    const markerProp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.11, 10),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.28 })
    );
    markerProp.rotation.x = Math.PI / 2;
    markerProp.position.set(0, -0.03, 0.05);
    markerProp.visible = false;
    armR.wrist.add(markerProp);

    const fishTinProp = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.085, 16),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.32 })
    );
    fishTinProp.position.set(0, -0.03, 0.04);
    fishTinProp.visible = false;
    armL.wrist.add(fishTinProp);

    const tabletProp = new THREE.Mesh(
      new THREE.BoxGeometry(0.17, 0.23, 0.012),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.22, metalness: 0.55 })
    );
    tabletProp.position.set(0.02, -0.04, 0.055);
    tabletProp.rotation.x = -0.58;
    tabletProp.visible = false;
    armL.wrist.add(tabletProp);

    // ---- SEAMLESS TAILORED TROUSER LEGS & COGNAC OXFORD SHOES (ZERO KNEE GAPS!) ----
    function buildLeg(side) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.094, -0.02, 0);
      hips.add(hip);

      // Tailored tapered trouser thigh
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.081, 0.068, 0.42, 20), suitDarkMat);
      thigh.position.y = -0.20;
      thigh.castShadow = true;
      hip.add(thigh);

      const knee = new THREE.Group();
      knee.position.y = -0.405;
      hip.add(knee);

      // Smooth tailored knee blend sphere so bending never reveals a gap
      const kneeJoin = new THREE.Mesh(new THREE.SphereGeometry(0.067, 16, 14), suitDarkMat);
      kneeJoin.castShadow = true;
      knee.add(kneeJoin);

      // Tailored tapered trouser lower leg + crisp hem break above Oxford shoe
      const calf = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.054, 0.39, 20), suitDarkMat);
      calf.position.y = -0.19;
      calf.castShadow = true;
      knee.add(calf);

      const ankle = new THREE.Group();
      ankle.position.y = -0.385;
      knee.add(ankle);

      const shoeGroup = new THREE.Group();
      const upperShoe = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.054, 0.215), shoeMat);
      upperShoe.position.set(0, -0.012, 0.040);
      upperShoe.castShadow = true;
      shoeGroup.add(upperShoe);

      const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.047, 16, 12), shoeMat);
      toeCap.scale.set(1.0, 0.58, 1.38);
      toeCap.position.set(0, -0.016, 0.134);
      toeCap.castShadow = true;
      shoeGroup.add(toeCap);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.014, 0.24), soleMat);
      sole.position.set(0, -0.036, 0.044);
      shoeGroup.add(sole);

      ankle.add(shoeGroup);
      return { hip, knee, ankle };
    }

    const legL = buildLeg(-1);
    const legR = buildLeg(1);

    return {
      root, hips, spine, neckGroup, headGroup, tiePivot, eyelids,
      armL, armR, legL, legR,
      heldGuitar, headphones, markerProp, fishTinProp, tabletProp
    };
  }

  // 3D Rolling R2-D2 Astromech Companion Droid following Isayat!
  const r2Group = new THREE.Group();
  const r2White = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.30, metalness: 0.35 });
  const r2Blue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.28, metalness: 0.55 });
  const r2Silver = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.85 });
  const r2BlueBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.183, 0.183, 0.05, 22),
    r2Blue
  );
  r2BlueBand.position.y = 0.56;
  r2Group.add(r2BlueBand);
  const r2Vent1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.03), r2Blue);
  r2Vent1.position.set(0, 0.44, 0.172);
  r2Group.add(r2Vent1);
  const r2Vent2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.036, 0.03), r2Blue);
  r2Vent2.position.set(0, 0.37, 0.172);
  r2Group.add(r2Vent2);
  const r2Body = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 22), r2White);
  r2Body.position.y = 0.38;
  r2Body.castShadow = true;
  r2Group.add(r2Body);
  const r2Dome = new THREE.Group();
  r2Dome.position.y = 0.60;
  const r2DomeMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 22, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    r2Silver
  );
  r2Dome.add(r2DomeMesh);
  const r2Eye = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.045, 0.04), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
  r2Eye.position.set(0, 0.08, 0.16);
  r2Dome.add(r2Eye);
  const r2Red = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), new THREE.MeshBasicMaterial({ color: 0xff2a5f }));
  r2Red.position.set(0.06, 0.04, 0.165);
  r2Dome.add(r2Red);
  r2Group.add(r2Dome);
  [-0.20, 0.20].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.12), r2White);
    leg.position.set(lx, 0.24, 0);
    r2Group.add(leg);
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.18), r2Blue);
    foot.position.set(lx, 0.04, 0.02);
    r2Group.add(foot);
  });
  // R2-D2 Hologram Cone Projection
  const r2HoloBeam = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 1.35, 20, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
  );
  r2HoloBeam.rotation.x = Math.PI / 2.2;
  r2HoloBeam.position.set(0, 0.72, 0.65);
  r2HoloBeam.visible = false;
  r2Group.add(r2HoloBeam);
  r2Group.position.set(-1.1, 0, -1.2);
  scene.add(r2Group);

  const char = buildIsayatAccurate3D();
  scene.add(char.root);

  const charHitCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.90, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  charHitCylinder.position.y = 0.95;
  char.root.add(charHitCylinder);

  const dragRing = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.41, 40).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x22b8cf, transparent: true, opacity: 0.0, side: THREE.DoubleSide })
  );
  dragRing.position.y = 0.012;
  scene.add(dragRing);

  /* ---------------- 6. GTA HUD: SUBTITLE, 3-MODE CAMERA & INTERACTIVE MINI-RADAR ---------------- */
  let subtitleEl = $('#studio3dSubtitle');
  if (!subtitleEl) {
    subtitleEl = document.createElement('div');
    subtitleEl.id = 'studio3dSubtitle';
    subtitleEl.className = 'studio3d-subtitle';
    container.appendChild(subtitleEl);
  }

  // Interactive Circular Galactic Radar Scanner HUD!
  let radarCanvas = $('#studioMiniRadar');
  if (!radarCanvas) {
    radarCanvas = document.createElement('canvas');
    radarCanvas.id = 'studioMiniRadar';
    radarCanvas.className = 'studio-mini-radar';
    radarCanvas.width = 118;
    radarCanvas.height = 118;
    radarCanvas.title = 'Galactic Bridge Radar — Click any station blip to walk Isayat there';
    container.appendChild(radarCanvas);
  } else {
    radarCanvas.width = 118;
    radarCanvas.height = 118;
  }
  const rctx = radarCanvas.getContext('2d');

  // Wire Mobile Touch Virtual Thumbstick to WASD Navigation!
  const stick = $('#vrTouchStick');
  const knob = $('#vrStickKnob');
  let stickVecX = 0, stickVecZ = 0;
  if (stick && knob) {
    let stickActive = false;
    const resetStick = () => {
      stickActive = false;
      stickVecX = 0; stickVecZ = 0;
      knob.style.transform = 'translate(0px, 0px)';
    };
    const updateStick = (clientX, clientY) => {
      const r = stick.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const maxR = 26;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const d = Math.hypot(dx, dy);
      if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      stickVecX = dx / maxR;
      stickVecZ = dy / maxR;
    };
    stick.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      stickActive = true;
      stick.setPointerCapture?.(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    stick.addEventListener('pointermove', (e) => {
      if (!stickActive) return;
      e.stopPropagation();
      updateStick(e.clientX, e.clientY);
    });
    stick.addEventListener('pointerup', resetStick);
    stick.addEventListener('pointercancel', resetStick);
  }

  // 3-Mode Camera Switcher: GTA Chase Cam -> Rockstar Orbit -> 360° Free Cam
  const CAM_MODES = [
    { id: 'chase', label: '🎥 GTA Chase Cam' },
    { id: 'cinematic', label: '🎬 Rockstar Orbit' },
    { id: 'free', label: '🌐 360° Free Cam' }
  ];
  let camModeIdx = 0;

  let camModeBtn = $('#psCamModeBtn');
  if (!camModeBtn && $('.pstudio-ctl-group')) {
    camModeBtn = document.createElement('button');
    camModeBtn.type = 'button';
    camModeBtn.id = 'psCamModeBtn';
    camModeBtn.className = 'tt-btn on';
    camModeBtn.textContent = CAM_MODES[0].label;
    camModeBtn.title = 'Cycle Camera: GTA Chase Cam → Rockstar Orbit → 360° Free Cam';
    $('.pstudio-ctl-group').prepend(camModeBtn);
  }

  const boostBtn = $('#psGagBoostBtn');
  if (boostBtn) {
    boostBtn.textContent = '✦ Signature Move';
    boostBtn.title = 'Trigger Isayat’s signature performance move';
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

  function setSubtitle(st) {
    if (!subtitleEl || !st) return;
    subtitleEl.innerHTML = `<strong>${st.short}</strong><span>${st.wit}</span>`;
  }

  /* ---------------- 7. WEB AUDIO STUDIO INSTRUMENT SYNTH ---------------- */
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
      const note = (freq, t0, dur, type = 'sine', vol = 0.040) => {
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
      if (key === 'piano') [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, i) => note(f, i * 0.08, 0.45, 'sine', 0.046));
      else if (key === 'guitar') [196.0, 246.94, 293.66, 392.0, 493.88].forEach((f, i) => note(f, i * 0.045, 0.42, 'triangle', 0.044));
      else if (key === 'aquarium') [540, 760, 960].forEach((f, i) => note(f, i * 0.08, 0.14, 'sine', 0.034));
      else if (key === 'whiteboard') [523.25, 659.25, 783.99].forEach((f, i) => note(f, i * 0.06, 0.24, 'sine', 0.036));
      else [440, 554.37, 659.25].forEach((f, i) => note(f, i * 0.06, 0.22, 'triangle', 0.035));
    } catch (_) {}
  }

  /* ---------------- 8. CHARACTER CONTROLLER & SPRING-INERTIA CAMERA STATE ---------------- */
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
    sprinting: false,
    mode: 'perform',
    signatureTimer: 0,
    camMode: 'chase',
    orbitYaw: 0.28,
    orbitPitch: 0.42,
    orbitDist: 5.6,
    orbitYawVel: 0,
    orbitPitchVel: 0,
    camLook: new THREE.Vector3(-1.35, 1.15, -2.35),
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

  window.__selectStudio3DStation = (key, userTriggered) => goToStation3D(key, Boolean(userTriggered), false);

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
    camModeIdx = (camModeIdx + 1) % CAM_MODES.length;
    const m = CAM_MODES[camModeIdx];
    state.camMode = m.id;
    camModeBtn.textContent = m.label;
    camModeBtn.classList.toggle('on', m.id !== 'free');
    if (m.id === 'free') {
      state.orbitDist = 7.4;
      state.orbitPitch = 0.50;
    } else if (m.id === 'cinematic') {
      state.orbitDist = 4.2;
      state.orbitPitch = 0.34;
    }
  });

  // Mini-Radar Click-to-Navigate
  radarCanvas.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    const r = radarCanvas.getBoundingClientRect();
    const rx = ((e.clientX - r.left) / r.width) * 118;
    const ry = ((e.clientY - r.top) / r.height) * 118;
    const worldX = ((rx - 59) / 86) * 10.6;
    const worldZ = ((ry - 59) / 86) * 7.8;
    const hitPt = new THREE.Vector3(worldX, 0, worldZ);
    const nearK = findNearestStation3D(hitPt, 1.5);
    stopAutoTour();
    if (nearK) goToStation3D(nearK, true, false);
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
        if (state.autoTour) stopAutoTour();
        else {
          state.autoTour = true;
          autoBtn.classList.add('on');
          autoBtn.textContent = '⏸ Touring 3D';
          const next = STATION_KEYS[(STATION_KEYS.indexOf(state.station) + 1) % STATION_KEYS.length];
          goToStation3D(next, true, false);
          autoTimer = setInterval(() => {
            const k = STATION_KEYS[(STATION_KEYS.indexOf(state.station) + 1) % STATION_KEYS.length];
            goToStation3D(k, false, false);
          }, 4600);
        }
      },
      true
    );
  }

  /* ---------------- 9. 3D RAYCASTING, DRAG CHARACTER & INERTIAL 360° ORBIT ---------------- */
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPoint = new THREE.Vector3();

  function setNdcFromEvent(e) {
    const r = container.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / Math.max(1, r.height)) * 2 + 1;
  }

  function findNearestStation3D(pt, maxDist = 1.38) {
    let best = null;
    let bestD = maxDist;
    for (const k of STATION_KEYS) {
      const st = STATIONS[k];
      const d = Math.min(pt.distanceTo(st.standPos), pt.distanceTo(st.objPos) * 0.85);
      if (d < bestD) { bestD = d; best = k; }
    }
    return best;
  }

  container.addEventListener('pointerdown', (e) => {
    if (e.target === radarCanvas) return;
    setNdcFromEvent(e);
    raycaster.setFromCamera(ndc, camera);
    state.ptrDownX = e.clientX;
    state.ptrDownY = e.clientY;
    state.ptrMoved = false;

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
        const nz = Math.max(-2.5, Math.min(3.2, hitPoint.z));
        const moveDx = nx - state.pos.x;
        const moveDz = nz - state.pos.z;
        if (Math.hypot(moveDx, moveDz) > 0.02) state.targetYaw = Math.atan2(moveDx, moveDz);
        state.pos.set(nx, 0, nz);
        state.targetPos.copy(state.pos);
        state.hoverStation = findNearestStation3D(state.pos, 1.42);
      }
      return;
    }

    if (state.orbitingCam && state.ptrMoved) {
      state.orbitYawVel = -(e.movementX || 0) * 0.0085;
      state.orbitPitchVel = (e.movementY || 0) * 0.0062;
      state.orbitYaw += state.orbitYawVel;
      state.orbitPitch = Math.max(0.16, Math.min(1.12, state.orbitPitch + state.orbitPitchVel));
      return;
    }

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
      const snapKey = findNearestStation3D(state.pos, 1.48);
      if (snapKey) goToStation3D(snapKey, true, false);
      else state.mode = 'perform';
      state.hoverStation = null;
      return;
    }

    if (state.orbitingCam) {
      state.orbitingCam = false;
      if (!state.ptrMoved) {
        setNdcFromEvent(e);
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(interactiveTargets, false);
        if (hits.length > 0 && hits[0].object.userData.stationKey) {
          stopAutoTour();
          const ck = hits[0].object.userData.stationKey;
          if (ck === state.station && state.mode === 'perform') {
            state.signatureTimer = 2.6;
            play3DSfx(ck);
          } else {
            goToStation3D(ck, true, false);
          }
          return;
        }
        if (raycaster.ray.intersectPlane(floorPlane, hitPoint)) {
          const nearKey = findNearestStation3D(hitPoint, 1.15);
          stopAutoTour();
          if (nearKey) goToStation3D(nearKey, true, false);
          else if (hitPoint.x >= -4.6 && hitPoint.x <= 4.3 && hitPoint.z >= -2.5 && hitPoint.z <= 3.3) {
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

  container.addEventListener(
    'wheel',
    (e) => {
      if (state.camMode === 'free' || e.ctrlKey) {
        e.preventDefault();
        state.orbitDist = Math.max(2.9, Math.min(10.5, state.orbitDist + e.deltaY * 0.004));
      }
    },
    { passive: false }
  );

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

  /* ---------------- 10. SMOOTH EXPONENTIAL BONE BLENDING & GTA MINI-RADAR LOOP ---------------- */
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

  function damp(cur, target, lambda, dt) {
    return cur + (target - cur) * (1 - Math.exp(-lambda * dt));
  }

  function dampEuler(rot, tx, ty, tz, lambda, dt) {
    const f = 1 - Math.exp(-lambda * dt);
    rot.x += (tx - rot.x) * f;
    rot.y += (ty - rot.y) * f;
    rot.z += (tz - rot.z) * f;
  }

  function lerpAngle(a, b, t) {
    let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return a + diff * t;
  }

  function drawMiniRadar() {
    if (!rctx) return;
    const W = 118, H = 118, cx = W / 2, cy = H / 2, R = 55;
    rctx.clearRect(0, 0, W, H);
    rctx.save();
    rctx.beginPath();
    rctx.arc(cx, cy, R, 0, Math.PI * 2);
    rctx.clip();

    rctx.fillStyle = 'rgba(4, 12, 28, 0.88)';
    rctx.fillRect(0, 0, W, H);

    // Sweeping Cyan Galactic Radar Beam
    const sweep = (elapsed * 1.9) % (Math.PI * 2);
    rctx.beginPath();
    rctx.moveTo(cx, cy);
    rctx.arc(cx, cy, R, sweep - 0.55, sweep);
    rctx.closePath();
    rctx.fillStyle = 'rgba(0, 229, 255, 0.22)';
    rctx.fill();

    // Concentric Range Rings & Crosshair
    rctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    rctx.lineWidth = 1;
    [18, 36].forEach((rr) => {
      rctx.beginPath(); rctx.arc(cx, cy, rr, 0, Math.PI * 2); rctx.stroke();
    });
    rctx.beginPath();
    rctx.moveTo(cx, cy - R); rctx.lineTo(cx, cy + R);
    rctx.moveTo(cx - R, cy); rctx.lineTo(cx + R, cy);
    rctx.stroke();

    // 7 Station blips
    STATION_KEYS.forEach((k) => {
      const st = STATIONS[k];
      const bx = cx + (st.objPos.x / 10.6) * 86;
      const by = cy + (st.objPos.z / 7.8) * 86;
      const isAct = state.station === k;
      rctx.fillStyle = isAct ? '#00E5FF' : st.hex;
      rctx.beginPath();
      rctx.arc(bx, by, isAct ? 4.4 : 2.9, 0, Math.PI * 2);
      rctx.fill();
      if (isAct) {
        rctx.strokeStyle = '#FFFFFF';
        rctx.lineWidth = 1.4;
        rctx.stroke();
      }
    });

    // Player Directional Arrow
    const px = cx + (state.pos.x / 10.6) * 86;
    const py = cy + (state.pos.z / 7.8) * 86;
    rctx.save();
    rctx.translate(px, py);
    rctx.rotate(Math.PI - state.yaw);
    rctx.fillStyle = '#FFFFFF';
    rctx.beginPath();
    rctx.moveTo(0, -6);
    rctx.lineTo(4.2, 4.5);
    rctx.lineTo(0, 2.2);
    rctx.lineTo(-4.2, 4.5);
    rctx.closePath();
    rctx.fill();
    rctx.restore();
    rctx.restore();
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

    // Inertial camera orbit coasting
    if (!state.orbitingCam) {
      state.orbitYaw += state.orbitYawVel;
      state.orbitPitch = Math.max(0.16, Math.min(1.12, state.orbitPitch + state.orbitPitchVel));
      state.orbitYawVel *= Math.exp(-7.5 * dt);
      state.orbitPitchVel *= Math.exp(-7.5 * dt);
    }

    // 1. Third-Person WASD + Mobile Virtual Thumbstick + Shift Sprint & Waypoint Navigation
    state.sprinting = false;
    const hasStick = Math.hypot(stickVecX, stickVecZ) > 0.14;
    if ((keys.size > 0 || hasStick) && !state.draggingChar) {
      const fwdX = -Math.sin(state.orbitYaw);
      const fwdZ = -Math.cos(state.orbitYaw);
      const rightX = Math.cos(state.orbitYaw);
      const rightZ = -Math.sin(state.orbitYaw);
      let mx = 0, mz = 0;
      if (keys.has('w') || keys.has('arrowup')) { mx += fwdX; mz += fwdZ; }
      if (keys.has('s') || keys.has('arrowdown')) { mx -= fwdX; mz -= fwdZ; }
      if (keys.has('d') || keys.has('arrowright')) { mx += rightX; mz += rightZ; }
      if (keys.has('a') || keys.has('arrowleft')) { mx -= rightX; mz -= rightZ; }
      if (hasStick) {
        mx += rightX * stickVecX - fwdX * stickVecZ;
        mz += rightZ * stickVecX - fwdZ * stickVecZ;
      }
      const len = Math.hypot(mx, mz);
      if (len > 0.01) {
        state.sprinting = keys.has('shift');
        const spd = state.sprinting ? 3.55 : 2.35;
        state.pos.x = Math.max(-4.5, Math.min(4.2, state.pos.x + (mx / len) * spd * dt));
        state.pos.z = Math.max(-2.45, Math.min(3.2, state.pos.z + (mz / len) * spd * dt));
        state.targetPos.copy(state.pos);
        state.targetYaw = Math.atan2(mx, mz);
        state.mode = 'walk';
        state.speed = spd;
        const near = findNearestStation3D(state.pos, 0.80);
        if (near && near !== state.station) updateStationHud(near, true);
      } else if (state.mode === 'walk') {
        state.mode = 'perform';
      }
    } else if (state.mode === 'walk' && !state.draggingChar) {
      const dx = state.targetPos.x - state.pos.x;
      const dz = state.targetPos.z - state.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.05) {
        const walkSpd = Math.min(2.75, Math.max(1.20, dist * 1.95));
        const step = Math.min(dist, walkSpd * dt);
        state.pos.x += (dx / dist) * step;
        state.pos.z += (dz / dist) * step;
        state.targetYaw = Math.atan2(dx, dz);
        state.speed = walkSpd;
      } else {
        state.pos.copy(state.targetPos);
        const st = STATIONS[state.station];
        if (st) state.targetYaw = Math.atan2(st.lookAt.x - st.standPos.x, st.lookAt.z - st.standPos.z);
        state.mode = 'perform';
        state.speed = 0;
      }
    } else {
      state.speed = 0;
    }

    // Smooth GTA Dynamic FOV Kick on Sprint!
    const targetFov = state.sprinting ? 43.5 : 38.0;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov = damp(camera.fov, targetFov, 7, dt);
      camera.updateProjectionMatrix();
    }

    const prevYaw = state.yaw;
    state.yaw = lerpAngle(state.yaw, state.targetYaw, 1 - Math.exp(-10.5 * dt));
    const turnLead = Math.max(-0.35, Math.min(0.35, (state.targetYaw - prevYaw) * 0.45));
    char.root.position.copy(state.pos);
    char.root.rotation.y = state.yaw;

    // 2. Physical Prop Ownership
    const atGuitar = state.mode === 'perform' && state.station === 'guitar';
    char.heldGuitar.visible = atGuitar;
    standGuitarMesh.visible = !atGuitar;
    char.headphones.visible = state.mode === 'perform' && state.station === 'editing';
    char.markerProp.visible = state.mode === 'perform' && state.station === 'whiteboard';
    char.fishTinProp.visible = state.mode === 'perform' && state.station === 'aquarium';
    char.tabletProp.visible = state.mode === 'perform' && state.station === 'bidesk';
    holoBarsGroup.visible = state.station === 'bidesk';

    // 3. Smooth Exponential Skeletal Pose Targets (Zero 1-frame snaps!)
    const sig = state.signatureTimer > 0 ? 1.55 : 1.0;
    const blinkNow = (elapsed % 4.3) > 4.16;
    char.eyelids.forEach((l) => { l.visible = blinkNow; });

    let hipY = 0.85, hipRX = 0, hipRY = 0, hipRZ = 0;
    let spRX = 0, spRY = 0, spRZ = 0;
    let nkRX = 0, nkRY = turnLead, nkRZ = 0;
    let tieRX = 0;
    let alSX = 0, alSY = 0, alSZ = 0.09, alEX = -0.10, alEY = 0;
    let arSX = 0, arSY = 0, arSZ = -0.09, arEX = -0.10, arEY = 0;
    let llHX = 0, llHZ = 0, llKX = 0, llAX = 0;
    let rlHX = 0, rlHZ = 0, rlKX = 0, rlAX = 0;

    if (state.mode === 'walk' || state.mode === 'drag') {
      const freq = state.sprinting ? 12.2 : state.mode === 'drag' ? 10.2 : 8.5;
      const ph = elapsed * freq;
      const stride = state.sprinting ? 0.72 : state.mode === 'drag' ? 0.42 : 0.56;

      hipY = 0.85 - Math.abs(Math.cos(ph)) * (state.sprinting ? 0.045 : 0.030);
      hipRY = Math.sin(ph) * 0.08;
      hipRZ = Math.cos(ph) * 0.036;
      spRX = state.sprinting ? 0.14 : 0.07;
      spRY = -Math.sin(ph) * 0.09;
      tieRX = -0.10 - Math.abs(Math.sin(ph)) * 0.08;

      llHX = -Math.sin(ph) * stride;
      llKX = Math.max(0, Math.sin(ph + 0.7)) * stride * 1.28;
      llAX = -Math.sin(ph) * 0.18;

      rlHX = Math.sin(ph) * stride;
      rlKX = Math.max(0, -Math.sin(ph + 0.7)) * stride * 1.28;
      rlAX = Math.sin(ph) * 0.18;

      alSX = Math.sin(ph) * stride * 0.75;
      alEX = -0.32 - Math.max(0, -Math.sin(ph)) * 0.28;
      arSX = -Math.sin(ph) * stride * 0.75;
      arEX = -0.32 - Math.max(0, Math.sin(ph)) * 0.28;
    } else {
      const breath = Math.sin(elapsed * 2.1) * 0.008;
      hipY = 0.85 + breath;

      if (state.station === 'piano') {
        spRX = 0.12 + Math.sin(elapsed * 2.4 * sig) * 0.038;
        nkRX = 0.16;
        nkRZ = Math.sin(elapsed * 1.7 * sig) * 0.08;
        llKX = 0.08; rlKX = 0.08;
        hipY = 0.835;
        alSX = -0.68; alSY = 0.14 + Math.sin(elapsed * 2.2 * sig) * 0.14; alSZ = 0.10;
        alEX = -0.78 + Math.sin(elapsed * 11 * sig) * 0.11;
        arSX = -0.68; arSY = -0.14 + Math.cos(elapsed * 2.5 * sig) * 0.16; arSZ = -0.10;
        arEX = -0.78 + Math.cos(elapsed * 12.5 * sig) * 0.12;
        pianoKeys3D.forEach((k, idx) => {
          k.position.y = Math.sin(elapsed * 8 * sig + idx * 0.9) > 0.70 ? 0.823 : 0.835;
        });
      } else if (state.station === 'guitar') {
        hipRY = -0.10;
        spRZ = Math.sin(elapsed * 2.8 * sig) * 0.042;
        nkRX = 0.08 + Math.sin(elapsed * 5.6 * sig) * 0.045;
        llHZ = -0.05; rlHZ = 0.07;
        alSX = -0.76; alSY = -0.34 + Math.sin(elapsed * 1.8) * 0.10; alSZ = 0.20;
        alEX = -0.90; alEY = 0.24;
        const strum = Math.sin(elapsed * 9.5 * sig);
        arSX = -0.50 + strum * 0.10; arSY = 0.34; arSZ = -0.20;
        arEX = -0.92 + strum * 0.25; arEY = -0.32;
      } else if (state.station === 'whiteboard') {
        const wc = elapsed % 5.6;
        if (wc < 3.8) {
          spRY = Math.sin(elapsed * 2.2) * 0.08;
          nkRX = -0.07;
          alSX = -0.24; alSY = 0.16; alSZ = 0.12; alEX = -0.82;
          arSX = -1.16 + Math.sin(elapsed * 4.8 * sig) * 0.18;
          arSY = -0.12 + Math.cos(elapsed * 3.4 * sig) * 0.22;
          arSZ = -0.10;
          arEX = -0.42 + Math.sin(elapsed * 6.0) * 0.12;
        } else {
          nkRX = -0.10; nkRY = 0.14;
          arSX = -0.94; arSY = 0.24; arSZ = -0.14; arEX = -1.32;
        }
        updateWhiteboardCanvas(elapsed, true);
      } else if (state.station === 'aquarium') {
        spRX = 0.04; nkRX = -0.06;
        alSX = -0.46; alSY = 0.20; alSZ = 0.12; alEX = -0.90;
        const sp = Math.sin(elapsed * 8.5 * sig);
        arSX = -1.24 + sp * 0.08; arSY = -0.16; arSZ = -0.10; arEX = -0.36 + sp * 0.12;
      } else if (state.station === 'camera') {
        const pan = Math.sin(elapsed * 1.15 * sig) * 0.28;
        cameraHeadGroup.rotation.y = -0.65 + pan;
        spRX = 0.13; spRY = pan * 0.45; nkRX = 0.08;
        alSX = -0.86; alSY = -0.14 + pan * 0.28; alSZ = 0.12; alEX = -0.54;
        arSX = -0.74; arSY = 0.12 + pan * 0.28; arSZ = -0.12; arEX = -0.62;
      } else if (state.station === 'editing') {
        const sip = elapsed % 6.4;
        spRX = 0.13; nkRX = 0.15 + Math.sin(elapsed * 3.2) * 0.03;
        alSX = -0.60; alSY = 0.16; alSZ = 0.08; alEX = -0.86 + Math.sin(elapsed * 13 * sig) * 0.06;
        if (sip > 4.7 && sip < 6.0) {
          deskCoffeeMug.visible = false;
          arSX = -1.04; arSY = 0.24; arSZ = -0.12; arEX = -1.28; nkRX = -0.05;
        } else {
          deskCoffeeMug.visible = true;
          arSX = -0.58; arSY = -0.14 + Math.sin(elapsed * 2.4) * 0.08; arSZ = -0.08; arEX = -0.84;
        }
      } else if (state.station === 'bidesk') {
        nkRY = Math.sin(elapsed * 1.3) * 0.18;
        alSX = -0.50; alSY = 0.22; alSZ = 0.12; alEX = -0.96;
        arSX = -0.82 + Math.sin(elapsed * 2.2 * sig) * 0.18;
        arSY = -0.26 + Math.cos(elapsed * 1.8) * 0.16;
        arSZ = -0.16; arEX = -0.46;
      }
    }

    const blendSpd = state.mode === 'walk' ? 16 : 11;
    char.hips.position.y = damp(char.hips.position.y, hipY, blendSpd, dt);
    dampEuler(char.hips.rotation, hipRX, hipRY, hipRZ, blendSpd, dt);
    dampEuler(char.spine.rotation, spRX, spRY, spRZ, blendSpd, dt);
    dampEuler(char.neckGroup.rotation, nkRX, nkRY, nkRZ, blendSpd, dt);
    char.tiePivot.rotation.x = damp(char.tiePivot.rotation.x, tieRX, blendSpd, dt);
    dampEuler(char.armL.shoulder.rotation, alSX, alSY, alSZ, blendSpd, dt);
    dampEuler(char.armL.elbow.rotation, alEX, alEY, 0, blendSpd, dt);
    dampEuler(char.armR.shoulder.rotation, arSX, arSY, arSZ, blendSpd, dt);
    dampEuler(char.armR.elbow.rotation, arEX, arEY, 0, blendSpd, dt);
    dampEuler(char.legL.hip.rotation, llHX, 0, llHZ, blendSpd, dt);
    char.legL.knee.rotation.x = damp(char.legL.knee.rotation.x, llKX, blendSpd, dt);
    char.legL.ankle.rotation.x = damp(char.legL.ankle.rotation.x, llAX, blendSpd, dt);
    dampEuler(char.legR.hip.rotation, rlHX, 0, rlHZ, blendSpd, dt);
    char.legR.knee.rotation.x = damp(char.legR.knee.rotation.x, rlKX, blendSpd, dt);
    char.legR.ankle.rotation.x = damp(char.legR.ankle.rotation.x, rlAX, blendSpd, dt);

    // 4. Update 3D Aquarium Fishes, Pellets, Dust Motes, Harmonic Rings, Holo Bars & Screens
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

    dustPoints.rotation.y = elapsed * 0.025;

    // Animate Star Wars Orbital Bridge Assets (Death Star, Star Destroyer, Grogu Pod, R2-D2!)
    deathStarGroup.rotation.y = elapsed * 0.14;
    starDestroyer.position.x = -3.8 + Math.sin(elapsed * 0.18) * 1.4;
    starDestroyer.position.y = 2.32 + Math.cos(elapsed * 0.32) * 0.08;
    groguPod.position.y = 1.42 + Math.sin(elapsed * 2.1) * 0.08;
    groguPod.rotation.y = Math.sin(elapsed * 0.9) * 0.35;

    const r2TargetX = state.pos.x + Math.cos(state.yaw + 1.2) * 0.92;
    const r2TargetZ = state.pos.z + Math.sin(state.yaw + 1.2) * 0.92;
    r2Group.position.x = damp(r2Group.position.x, Math.max(-4.4, Math.min(4.2, r2TargetX)), 3.2, dt);
    r2Group.position.z = damp(r2Group.position.z, Math.max(-2.4, Math.min(3.0, r2TargetZ)), 3.2, dt);
    r2Group.rotation.y = lerpAngle(r2Group.rotation.y, Math.atan2(state.pos.x - r2Group.position.x, state.pos.z - r2Group.position.z), 1 - Math.exp(-4.5 * dt));
    r2Dome.rotation.y = state.signatureTimer > 0 ? elapsed * 9.0 : Math.sin(elapsed * 1.5) * 0.6;
    r2HoloBeam.visible = state.signatureTimer > 0 || state.station === 'whiteboard' || state.station === 'bidesk';

    const playingMusic = state.mode === 'perform' && (state.station === 'piano' || state.station === 'guitar');
    musicAuraRings.forEach((mr, idx) => {
      if (!playingMusic) { mr.material.opacity = 0; return; }
      const prog = (elapsed * 0.65 + idx * 0.33) % 1;
      const srcPos = state.station === 'piano' ? STATIONS.piano.objPos : state.pos;
      // Ground-level harmonic soundwave ripple (never cuts across face/neck!)
      mr.position.set(srcPos.x, 0.06 + prog * 0.22, srcPos.z);
      mr.scale.setScalar(1.1 + prog * 2.2);
      mr.material.color.setHex(state.station === 'piano' ? 0x00e5ff : 0xfacc15);
      mr.material.opacity = (1 - prog) * 0.48;
    });

    holoBars.forEach((b, idx) => {
      const hs = 0.55 + 0.65 * Math.abs(Math.sin(elapsed * 2.1 + idx * 0.8));
      b.scale.y = hs;
      b.position.y = 0.13 * hs;
    });

    STATION_KEYS.forEach((k, idx) => {
      const r = stationRings[k];
      const isHover = state.draggingChar && state.hoverStation === k;
      const isAct = !state.draggingChar && state.station === k;
      const pulse = 1 + Math.sin(elapsed * 3.2 + idx) * 0.07;
      r.scale.setScalar(isHover ? 1.25 * pulse : isAct ? 1.08 * pulse : 0.88);
      r.material.opacity = isHover ? 0.88 : isAct ? 0.58 : 0.22;
    });

    dragRing.position.set(state.pos.x, 0.012, state.pos.z);
    dragRing.material.opacity = state.draggingChar || state.mode === 'walk' ? 0.72 : 0.0;

    if (Math.floor(elapsed * 20) % 2 === 0) updateScreens(elapsed);

    // 5. Critically-Damped Spring GTA Camera Engine (Chase / Rockstar Orbit / 360° Free Cam)
    const camSpring = 1 - Math.exp(-4.6 * dt);
    if (state.camMode === 'chase' && !state.orbitingCam) {
      const st = STATIONS[state.station] || STATIONS.aquarium;
      if (state.mode === 'perform') {
        const desiredLook = new THREE.Vector3(
          state.pos.x * 0.68 + st.lookAt.x * 0.32,
          1.36,
          state.pos.z * 0.68 + st.lookAt.z * 0.32
        );
        state.camLook.lerp(desiredLook, camSpring);
        const desiredCam = new THREE.Vector3(
          state.pos.x + st.camOffset.x + Math.sin(elapsed * 0.45) * 0.14,
          st.camOffset.y + Math.cos(elapsed * 0.35) * 0.05,
          state.pos.z + st.camOffset.z
        );
        camera.position.lerp(desiredCam, camSpring * 0.88);
      } else {
        // Authentic GTA Over-The-Shoulder Third-Person Chase Camera!
        const desiredLook = new THREE.Vector3(state.pos.x, 1.18, state.pos.z);
        state.camLook.lerp(desiredLook, 1 - Math.exp(-7.5 * dt));
        const behindDist = state.sprinting ? 3.85 : 3.45;
        const desiredCam = new THREE.Vector3(
          state.pos.x - Math.sin(state.yaw) * behindDist + Math.cos(state.yaw) * 0.55,
          2.12,
          state.pos.z - Math.cos(state.yaw) * behindDist - Math.sin(state.yaw) * 0.55
        );
        camera.position.lerp(desiredCam, 1 - Math.exp(-5.4 * dt));
      }
      camera.lookAt(state.camLook);
    } else if (state.camMode === 'cinematic' && !state.orbitingCam) {
      // Smooth Rockstar-Trailer Cinematic 360° Orbit around Isayat!
      state.orbitYaw += dt * 0.36;
      const targetCenter = new THREE.Vector3(state.pos.x, 1.16, state.pos.z);
      state.camLook.lerp(targetCenter, camSpring);
      const horiz = Math.cos(state.orbitPitch) * state.orbitDist;
      camera.position.lerp(
        new THREE.Vector3(
          state.camLook.x + Math.sin(state.orbitYaw) * horiz,
          Math.max(0.95, state.camLook.y + Math.sin(state.orbitPitch) * state.orbitDist),
          state.camLook.z + Math.cos(state.orbitYaw) * horiz
        ),
        1 - Math.exp(-6.0 * dt)
      );
      camera.lookAt(state.camLook);
    } else {
      const targetCenter =
        state.camMode === 'free'
          ? new THREE.Vector3(0, 0.95, -0.25)
          : new THREE.Vector3(state.pos.x, 1.15, state.pos.z);
      state.camLook.lerp(targetCenter, 1 - Math.exp(-7.5 * dt));
      const horiz = Math.cos(state.orbitPitch) * state.orbitDist;
      camera.position.set(
        state.camLook.x + Math.sin(state.orbitYaw) * horiz,
        Math.max(0.85, state.camLook.y + Math.sin(state.orbitPitch) * state.orbitDist),
        state.camLook.z + Math.cos(state.orbitYaw) * horiz
      );
      camera.lookAt(state.camLook);
    }

    drawMiniRadar();
    renderer.render(scene, camera);
    requestAnimationFrame(animate3D);
  }

  requestAnimationFrame(animate3D);
})();
