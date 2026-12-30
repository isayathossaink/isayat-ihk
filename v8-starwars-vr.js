/* ============================================================================
   IHK PORTFOLIO v8.0 — STAR WARS SPATIAL VR & 8 MOTION-CRAFT ENGINES
   1. Intro Video Theater Gate (Every open · 3s skip/scroll lock · full video)
   2. 9D VR Hyperspace Canvas (Death Star · Star Destroyer · Falcon · X-Wing)
   3. Search Expand (Live instant search + / or ⌘K)
   4. Skeleton Handoff (Beskar shimmer on page/tab transitions)
   5. Tab Pill Glide (Shared spring sliding pill indicator)
   6. Toggle Squash (R2-D2 droid elastic theme & audio switches)
   7. Origin-Aware Menu (Holocron menu blooming from click coordinates)
   8. Magnetic Button + Button-to-Progress + Velocity Tilt + Lightsaber Wipe
   ============================================================================ */
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let sfxEnabled = true;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (_) {}
    }
    return audioCtx;
  }

  function playR2Chirp(mode = 'toggle') {
    if (!sfxEnabled) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const seq = mode === 'warp' ? [260, 420, 760] : mode === 'day' ? [880, 1240, 1560] : [1320, 980, 1680];
      seq.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = mode === 'warp' ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.055);
        osc.frequency.exponentialRampToValueAtTime(f * (mode === 'warp' ? 1.8 : 1.18), now + idx * 0.055 + 0.06);
        gain.gain.setValueAtTime(0.001, now + idx * 0.055);
        gain.gain.linearRampToValueAtTime(mode === 'warp' ? 0.025 : 0.04, now + idx * 0.055 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.08);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.055);
        osc.stop(now + idx * 0.055 + 0.09);
      });
    } catch (_) {}
  }

  /* ==========================================================================
     1. FULL-VIEWPORT INTRO VIDEO THEATER GATE (EVERY OPEN · STRICT 3S LOCK)
     ========================================================================== */
  const theater = $('#ihkIntroTheater');
  const introVid = $('#ihkIntroVideo');
  const introAmb = $('#ihkIntroAmbient');
  const skipBtn = $('#introSkipBtn');
  const skipLbl = $('#introSkipLabel');
  const skipProg = $('#introSkipProgress');
  const audioBtn = $('#introAudioBtn');
  const audioLbl = $('#introAudioLabel');
  const timelineFill = $('#introTimelineFill');
  const cueEl = $('#introScrollCue');
  const cueText = $('#introScrollCueText');

  let introOpen = false;
  let introUnlocked = false;
  let introLockTimer = null;
  let introStartTs = 0;
  let touchStartY = null;

  const LOCK_MS = 3000;

  function syncAudioUi() {
    if (!introVid || !audioBtn || !audioLbl) return;
    const on = !introVid.muted;
    audioBtn.classList.toggle('is-sound-on', on);
    audioLbl.textContent = on ? 'Sound On' : 'Tap for Sound';
  }

  function dismissIntro() {
    if (!theater || !introOpen) return;
    introOpen = false;
    clearInterval(introLockTimer);
    introVid?.pause();
    introAmb?.pause();
    theater.classList.add('is-dismissed');
    document.body.classList.remove('intro-locked');
    triggerWarpImpulse(18);
  }

  function openIntro(fromUserClick = false) {
    if (!theater || !introVid) return;
    introOpen = true;
    introUnlocked = false;
    theater.classList.remove('is-dismissed');
    document.body.classList.add('intro-locked');

    if (skipBtn) {
      skipBtn.disabled = true;
      skipBtn.classList.add('is-locked');
      skipBtn.classList.remove('is-unlocked');
    }
    if (skipProg) skipProg.style.width = '0%';
    if (cueEl) cueEl.classList.remove('is-ready');
    if (cueText) cueText.textContent = 'Skip unlocks in 3s — or keep watching full video';
    if (skipLbl) skipLbl.textContent = 'Skip in 3s…';

    try {
      introVid.currentTime = 0;
      if (introAmb) introAmb.currentTime = 0;
    } catch (_) {}

    // Try playing with audio first when user-initiated; fall back gracefully to muted autoplay on initial load
    introVid.muted = !fromUserClick;
    const playPromise = introVid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise
        .then(() => {
          syncAudioUi();
          introAmb?.play().catch(() => {});
        })
        .catch(() => {
          introVid.muted = true;
          syncAudioUi();
          introVid.play().catch(() => {});
          introAmb?.play().catch(() => {});
        });
    }
    syncAudioUi();

    introStartTs = performance.now();
    clearInterval(introLockTimer);
    introLockTimer = setInterval(() => {
      const elapsed = performance.now() - introStartTs;
      const pct = Math.min(100, (elapsed / LOCK_MS) * 100);
      const remSec = Math.max(0, Math.ceil((LOCK_MS - elapsed) / 1000));
      if (skipProg) skipProg.style.width = pct.toFixed(1) + '%';

      if (elapsed >= LOCK_MS) {
        clearInterval(introLockTimer);
        introUnlocked = true;
        if (skipBtn) {
          skipBtn.disabled = false;
          skipBtn.classList.remove('is-locked');
          skipBtn.classList.add('is-unlocked');
        }
        if (skipLbl) skipLbl.textContent = 'Skip Intro & Explore →';
        if (cueEl) cueEl.classList.add('is-ready');
        if (cueText) cueText.textContent = 'Scroll up/down to enter — or keep watching full video';
      } else if (skipLbl) {
        skipLbl.textContent = `Skip in ${remSec}s…`;
      }
    }, 60);
  }

  window.IHK_OPEN_INTRO = () => openIntro(true);

  if (theater && introVid) {
    // Only auto-popup on main landing page (index.html) every single visit!
    const isLanding = !window.__INITIAL_PAGE__ || window.__INITIAL_PAGE__ === 'overview';
    if (isLanding) {
      openIntro(false);
    } else {
      theater.classList.add('is-dismissed');
    }

    skipBtn?.addEventListener('click', () => {
      if (introUnlocked) dismissIntro();
    });

    audioBtn?.addEventListener('click', () => {
      introVid.muted = !introVid.muted;
      introVid.play().catch(() => {});
      syncAudioUi();
    });

    introVid.addEventListener('timeupdate', () => {
      if (!introVid.duration || !timelineFill) return;
      timelineFill.style.width = Math.min(100, (introVid.currentTime / introVid.duration) * 100).toFixed(2) + '%';
    });

    // If user watches the whole 15.09s video without skipping, smoothly enter portfolio at the end
    introVid.addEventListener('ended', () => {
      dismissIntro();
    });

    // Scroll Down OR Up after 3s dismisses the intro overlay cleanly
    theater.addEventListener(
      'wheel',
      (e) => {
        if (!introOpen) return;
        e.preventDefault();
        if (introUnlocked && Math.abs(e.deltaY) > 10) {
          dismissIntro();
        }
      },
      { passive: false }
    );

    theater.addEventListener(
      'touchstart',
      (e) => {
        touchStartY = e.touches[0]?.clientY ?? null;
      },
      { passive: true }
    );

    theater.addEventListener(
      'touchmove',
      (e) => {
        if (!introOpen || touchStartY == null) return;
        const dy = Math.abs((e.touches[0]?.clientY ?? touchStartY) - touchStartY);
        if (introUnlocked && dy > 26) {
          dismissIntro();
        }
      },
      { passive: true }
    );

    // Click Watch Full Intro Video CTA on Hero or Sector Menu
    $('#watchFullIntroBtn')?.addEventListener('click', () => openIntro(true));
    $('#holoWatchIntroBtn')?.addEventListener('click', () => {
      closeHoloMenu();
      openIntro(true);
    });
  }

  /* ==========================================================================
     2. 9D VR STAR WARS HYPERSPACE CANVAS (3D STARS · DEATH STAR · FLEET)
     ========================================================================== */
  const gCanvas = $('#swGalacticCanvas');
  const gCtx = gCanvas?.getContext('2d');
  let gw = window.innerWidth;
  let gh = window.innerHeight;
  let warpBoost = 0;
  let scrollVel = 0;
  let lastScroll = window.scrollY || 0;
  let mouseNX = 0;
  let mouseNY = 0;

  function triggerWarpImpulse(amt = 14) {
    warpBoost = Math.max(warpBoost, amt);
  }

  const wipeEl = $('#swHyperspaceWipe');
  window.__SW_PAGE_WIPE__ = (pageId) => {
    triggerWarpImpulse(22);
    playR2Chirp('warp');
    if (wipeEl) {
      wipeEl.classList.remove('is-wiping');
      void wipeEl.offsetWidth;
      wipeEl.classList.add('is-wiping');
    }
    triggerSkeletonHandoff(`.chapter-sec[data-page="${pageId}"] .container`);
    setTimeout(updateAllGlides, 120);
  };

  if (gCanvas && gCtx) {
    const resizeG = () => {
      gw = window.innerWidth;
      gh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gCanvas.width = gw * dpr;
      gCanvas.height = gh * dpr;
      gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeG();
    window.addEventListener('resize', resizeG, { passive: true });
    window.addEventListener(
      'pointermove',
      (e) => {
        mouseNX = (e.clientX / Math.max(1, gw) - 0.5) * 2;
        mouseNY = (e.clientY / Math.max(1, gh) - 0.5) * 2;
      },
      { passive: true }
    );
    window.addEventListener(
      'scroll',
      () => {
        const sy = window.scrollY || 0;
        const delta = Math.abs(sy - lastScroll);
        lastScroll = sy;
        scrollVel = Math.min(24, scrollVel + delta * 0.08);
      },
      { passive: true }
    );

    const STAR_N = 280;
    const stars = Array.from({ length: STAR_N }, () => ({
      x: (Math.random() - 0.5) * 2000,
      y: (Math.random() - 0.5) * 1400,
      z: Math.random() * 1400 + 80,
      c: Math.random() > 0.85 ? '#00E5FF' : Math.random() > 0.9 ? '#FACC15' : '#FFFFFF'
    }));

    const ships = [
      { kind: 'destroyer', x: gw * 0.14, y: gh * 0.22, vx: 0.18, s: 1.0 },
      { kind: 'falcon', x: gw * 0.78, y: gh * 0.68, vx: -0.34, s: 0.85 },
      { kind: 'xwing', x: -80, y: gh * 0.34, vx: 1.45, s: 0.7 }
    ];

    let dsAngle = 0;

    function drawDeathStar(cx, cy, r) {
      gCtx.save();
      gCtx.translate(cx, cy);
      const grad = gCtx.createRadialGradient(-r * 0.32, -r * 0.32, r * 0.1, 0, 0, r);
      grad.addColorStop(0, 'rgba(148, 163, 184, 0.36)');
      grad.addColorStop(0.55, 'rgba(30, 41, 59, 0.42)');
      grad.addColorStop(1, 'rgba(5, 9, 20, 0.08)');
      gCtx.fillStyle = grad;
      gCtx.beginPath();
      gCtx.arc(0, 0, r, 0, Math.PI * 2);
      gCtx.fill();

      gCtx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
      gCtx.lineWidth = 1.4;
      gCtx.beginPath();
      gCtx.arc(0, 0, r, 0, Math.PI * 2);
      gCtx.stroke();

      // Equatorial Trench
      gCtx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      gCtx.lineWidth = 3;
      gCtx.beginPath();
      gCtx.moveTo(-r, 4);
      gCtx.lineTo(r, 4);
      gCtx.stroke();

      // Superlaser Dish
      const dx = Math.sin(dsAngle * 0.2) * r * 0.14 - r * 0.28;
      const dy = -r * 0.34;
      gCtx.strokeStyle = 'rgba(0, 229, 255, 0.32)';
      gCtx.lineWidth = 1.2;
      gCtx.beginPath();
      gCtx.arc(dx, dy, r * 0.26, 0, Math.PI * 2);
      gCtx.stroke();
      gCtx.fillStyle = 'rgba(16, 185, 129, 0.22)';
      gCtx.beginPath();
      gCtx.arc(dx, dy, r * 0.07, 0, Math.PI * 2);
      gCtx.fill();
      gCtx.restore();
    }

    function drawShipSilhouette(sh) {
      gCtx.save();
      gCtx.translate(sh.x - mouseNX * 16, sh.y - mouseNY * 12);
      gCtx.scale(sh.s, sh.s);
      if (sh.kind === 'destroyer') {
        gCtx.fillStyle = 'rgba(148, 163, 184, 0.16)';
        gCtx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
        gCtx.lineWidth = 1;
        gCtx.beginPath();
        gCtx.moveTo(95, 0);
        gCtx.lineTo(-70, -28);
        gCtx.lineTo(-55, 0);
        gCtx.lineTo(-70, 28);
        gCtx.closePath();
        gCtx.fill();
        gCtx.stroke();
        // Ion engines
        [-14, 0, 14].forEach((ey) => {
          gCtx.fillStyle = 'rgba(0, 229, 255, 0.65)';
          gCtx.beginPath();
          gCtx.arc(-62, ey, ey === 0 ? 4 : 2.6, 0, Math.PI * 2);
          gCtx.fill();
        });
      } else if (sh.kind === 'falcon') {
        gCtx.fillStyle = 'rgba(203, 213, 225, 0.14)';
        gCtx.strokeStyle = 'rgba(0, 229, 255, 0.30)';
        gCtx.beginPath();
        gCtx.arc(0, 0, 24, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.stroke();
        gCtx.fillStyle = 'rgba(0, 229, 255, 0.65)';
        gCtx.beginPath();
        gCtx.arc(20, 0, 5, -Math.PI / 2, Math.PI / 2);
        gCtx.fill();
      } else {
        gCtx.strokeStyle = 'rgba(255, 42, 95, 0.45)';
        gCtx.lineWidth = 1.6;
        gCtx.beginPath();
        gCtx.moveTo(-22, -10);
        gCtx.lineTo(18, 0);
        gCtx.lineTo(-22, 10);
        gCtx.stroke();
        gCtx.strokeStyle = 'rgba(0, 229, 255, 0.75)';
        gCtx.beginPath();
        gCtx.moveTo(-22, 0);
        gCtx.lineTo(-42, 0);
        gCtx.stroke();
      }
      gCtx.restore();
    }

    function tickGalactic() {
      const isDay = document.documentElement.dataset.swTheme === 'daylight';
      warpBoost *= 0.92;
      scrollVel *= 0.88;
      const speed = 1.4 + warpBoost + scrollVel;
      dsAngle += 0.008;

      if (isDay) {
        const bg = gCtx.createLinearGradient(0, 0, gw, gh);
        bg.addColorStop(0, '#EEF6FB');
        bg.addColorStop(0.5, '#E4F1FA');
        bg.addColorStop(1, '#F1F7FA');
        gCtx.fillStyle = bg;
        gCtx.fillRect(0, 0, gw, gh);
      } else {
        const bg = gCtx.createRadialGradient(gw * 0.5, gh * 0.35, 80, gw * 0.5, gh * 0.5, Math.max(gw, gh) * 0.85);
        bg.addColorStop(0, '#0C1A36');
        bg.addColorStop(0.45, '#070E20');
        bg.addColorStop(1, '#040812');
        gCtx.fillStyle = bg;
        gCtx.fillRect(0, 0, gw, gh);
      }

      // Distant Death Star Orbit
      if (!isDay) {
        drawDeathStar(gw * 0.84 - mouseNX * 22, gh * 0.22 - mouseNY * 16, Math.min(gw, gh) * 0.14);
      }

      // 3D Z-Projected Hyperspace Starfield
      const cx = gw * 0.5 - mouseNX * 32;
      const cy = gh * 0.45 - mouseNY * 24;
      for (let i = 0; i < STAR_N; i++) {
        const s = stars[i];
        const prevZ = s.z;
        s.z -= speed;
        if (s.z < 12) {
          s.x = (Math.random() - 0.5) * 2000;
          s.y = (Math.random() - 0.5) * 1400;
          s.z = 1400;
          continue;
        }
        const k = 320 / s.z;
        const px = cx + s.x * k;
        const py = cy + s.y * k;
        const pk = 320 / prevZ;
        const ppx = cx + s.x * pk;
        const ppy = cy + s.y * pk;
        if (px < -40 || px > gw + 40 || py < -40 || py > gh + 40) continue;

        const alpha = Math.min(0.92, (1 - s.z / 1450) * (isDay ? 0.28 : 0.88));
        if (speed > 4.2) {
          gCtx.strokeStyle = isDay ? `rgba(10,97,201,${alpha * 0.6})` : `rgba(0,229,255,${alpha})`;
          gCtx.lineWidth = Math.max(0.9, (1 - s.z / 1400) * 2.4);
          gCtx.beginPath();
          gCtx.moveTo(ppx, ppy);
          gCtx.lineTo(px, py);
          gCtx.stroke();
        } else {
          gCtx.fillStyle = isDay ? `rgba(10,97,201,${alpha * 0.5})` : s.c;
          gCtx.globalAlpha = alpha;
          const sz = Math.max(0.9, (1 - s.z / 1400) * 2.4);
          gCtx.fillRect(px, py, sz, sz);
          gCtx.globalAlpha = 1;
        }
      }

      // Cruising Star Wars Warships
      if (!isDay) {
        ships.forEach((sh) => {
          sh.x += sh.vx;
          if (sh.vx > 0 && sh.x > gw + 140) sh.x = -140;
          if (sh.vx < 0 && sh.x < -140) sh.x = gw + 140;
          drawShipSilhouette(sh);
        });
      }

      requestAnimationFrame(tickGalactic);
    }
    requestAnimationFrame(tickGalactic);
  }

  /* ==========================================================================
     3. SEARCH EXPAND (Live Instant Search Across Pages, Projects, BI & Studio)
     ========================================================================== */
  const SEARCH_INDEX = [
    { title: 'Official Intro Video (15s)', sub: 'Play full vertical welcome film', tag: 'VIDEO', action: () => openIntro(true) },
    { title: '3D Star Wars VR Bridge', sub: 'Isayat 3D likeness, R2-D2, Death Star & 7 stations', tag: '3D VR', page: 'mascot' },
    { title: 'FishMingo e-Commerce Store', sub: 'Live Cloudflare seafood marketplace (48+ SKUs)', tag: 'APP', page: 'apps' },
    { title: 'FishMingo Admin ERP (Sadman / 12345678)', sub: 'Catalog, QR certificates & inventory panel', tag: 'ERP', page: 'apps' },
    { title: 'Mojanko Educational Game', sub: '120+ math-gated HTML5 mini-games', tag: 'GAME', page: 'apps' },
    { title: 'Excel VBA Omnichannel Sales BI', sub: '15,368 rows + live macro simulator', tag: 'BI', page: 'analytics' },
    { title: 'Power BI HR Attrition Model', sub: '1,480 employees × 38 cols DAX model', tag: 'POWER BI', page: 'analytics' },
    { title: '73-Creator Influencer Matrix', sub: 'Campaign outreach planning directory', tag: 'FMCG', page: 'analytics' },
    { title: 'Nestlé Bangladesh YOUth Influencer', sub: 'NesConnect, AIUB Job Fair & Nescafé', tag: 'FMCG', page: 'career' },
    { title: 'Perfetti Van Melle Elevate 2.0', sub: 'Unwrap Your Career seminar & reels', tag: 'BRAND', page: 'career' },
    { title: 'SMC Safety Kit — 1st Place TVC', sub: 'Champion commercial direction & media plan', tag: 'AWARD', page: 'career' },
    { title: 'Wanderlust Trails (+83% Views)', sub: '127+ reels & creatives, 20% lead conv.', tag: 'ROLE', page: 'career' },
    { title: 'ShopZe · Blitzsol Ltd (92% Engagement)', sub: '35 vendors onboarded & 98% SQA', tag: 'ROLE', page: 'career' },
    { title: 'Nilavro — The Event Planner', sub: 'Client relations & territory sales tracking', tag: 'ROLE', page: 'career' },
    { title: 'Grand Piano & Cacophony! Sessions', sub: 'Obak Bhalobasha, Interstellar & Yamaha keys', tag: 'MUSIC', page: 'career' },
    { title: 'Updated One-Page Visual CV (PDF)', sub: 'Preview or download resume', tag: 'CV', page: 'cv' },
    { title: '20 Verified Licenses & Certifications', sub: 'Google, LinkedIn, Yamaha, HP LIFE', tag: 'CERTS', page: 'cv' },
    { title: 'AI Talent Manager (Ask About Isayat)', sub: 'Strategic Q&A powered by CV intelligence', tag: 'AI', action: () => $('#ihkAiFab')?.click() }
  ];

  const sWrap = $('#swSearchExpand');
  const sBtn = $('#swSearchBtn');
  const sInput = $('#swSearchInput');
  const sClose = $('#swSearchClose');
  const sRes = $('#swSearchResults');

  function setSearchOpen(open) {
    if (!sWrap) return;
    sWrap.classList.toggle('is-open', open);
    sBtn?.setAttribute('aria-expanded', String(open));
    if (open) {
      setTimeout(() => sInput?.focus(), 80);
      renderSearch(sInput?.value || '');
    } else {
      sRes?.classList.remove('has-items');
    }
  }

  function renderSearch(q) {
    if (!sRes) return;
    const term = String(q || '').trim().toLowerCase();
    const hits = term
      ? SEARCH_INDEX.filter((it) => `${it.title} ${it.sub} ${it.tag}`.toLowerCase().includes(term))
      : SEARCH_INDEX.slice(0, 7);
    if (!hits.length) {
      sRes.innerHTML = `<div class="sw-sres-item"><div><strong>No matches for "${term}"</strong><small>Try FishMingo, Power BI, Piano, CV, or Intro</small></div></div>`;
    } else {
      sRes.innerHTML = hits
        .map(
          (it, idx) =>
            `<button type="button" class="sw-sres-item" data-idx="${SEARCH_INDEX.indexOf(it)}"><div><strong>${it.title}</strong><small>${it.sub}</small></div><span class="sw-sres-tag">${it.tag}</span></button>`
        )
        .join('');
    }
    sRes.classList.add('has-items');
  }

  sBtn?.addEventListener('click', () => setSearchOpen(!sWrap?.classList.contains('is-open')));
  sClose?.addEventListener('click', () => setSearchOpen(false));
  sInput?.addEventListener('input', (e) => renderSearch(e.target.value));
  sRes?.addEventListener('click', (e) => {
    const btn = e.target.closest('.sw-sres-item');
    if (!btn) return;
    const it = SEARCH_INDEX[Number(btn.dataset.idx)];
    setSearchOpen(false);
    if (!it) return;
    if (it.action) it.action();
    else if (it.page) window.IHK_PORTFOLIO?.switchPage(it.page);
  });
  document.addEventListener('click', (e) => {
    if (sWrap?.classList.contains('is-open') && !sWrap.contains(e.target)) setSearchOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setSearchOpen(true);
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
      closeHoloMenu();
    }
  });

  /* ==========================================================================
     4. SKELETON HANDOFF (Brief Beskar Shimmer on Page & Filter Switches)
     ========================================================================== */
  function triggerSkeletonHandoff(targetSelector) {
    const host = $(targetSelector);
    if (!host) return;
    host.classList.remove('sw-handoff-enter');
    void host.offsetWidth;
    host.classList.add('sw-handoff-enter');
  }

  function flashMiniSkeleton(gridSel) {
    const grid = $(gridSel);
    if (!grid || grid.dataset.skeling) return;
    grid.dataset.skeling = '1';
    const prevOpacity = grid.style.opacity;
    grid.style.opacity = '0.28';
    grid.style.filter = 'blur(3px)';
    setTimeout(() => {
      grid.style.opacity = prevOpacity || '1';
      grid.style.filter = '';
      grid.classList.remove('sw-handoff-enter');
      void grid.offsetWidth;
      grid.classList.add('sw-handoff-enter');
      delete grid.dataset.skeling;
    }, 170);
  }

  ['#expTabs', '#cinemaFilterTabs', '#studioTabs', '#journalTabs'].forEach((tabsSel) => {
    $(tabsSel)?.addEventListener('click', (e) => {
      if (!e.target.closest('button')) return;
      const map = {
        '#expTabs': '#expList',
        '#cinemaFilterTabs': '#playableStageGrid',
        '#studioTabs': '#studioGrid',
        '#journalTabs': '#journalGrid'
      };
      flashMiniSkeleton(map[tabsSel]);
      setTimeout(updateAllGlides, 40);
    });
  });

  /* ==========================================================================
     5. TAB PILL GLIDE (Shared Sliding Indicator Across All Nav & Tab Strips)
     ========================================================================== */
  const GLIDE_SELECTORS = ['.main-nav', '#pstudioPills', '#sandboxTabs', '#expTabs', '#cinemaFilterTabs', '#journalTabs'];
  const glidePairs = [];

  function initTabPillGlide() {
    GLIDE_SELECTORS.forEach((sel) => {
      const host = $(sel);
      if (!host) return;
      host.classList.add('sw-glide-host');
      const pill = document.createElement('span');
      pill.className = 'sw-glide-pill';
      pill.setAttribute('aria-hidden', 'true');
      host.prepend(pill);
      glidePairs.push({ host, pill });
      host.addEventListener('click', () => setTimeout(() => moveGlide(host, pill), 30));
    });
    updateAllGlides();
    window.addEventListener('resize', updateAllGlides, { passive: true });
    setTimeout(updateAllGlides, 400);
  }

  function moveGlide(host, pill) {
    const active = host.querySelector('.active, .on');
    if (!active || active.offsetWidth === 0) {
      pill.style.opacity = '0';
      return;
    }
    pill.style.opacity = '1';
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.height = `${active.offsetHeight}px`;
    pill.style.transform = `translate3d(${active.offsetLeft}px, ${active.offsetTop}px, 0)`;
  }

  function updateAllGlides() {
    glidePairs.forEach(({ host, pill }) => moveGlide(host, pill));
  }

  /* ==========================================================================
     6. TOGGLE SQUASH (WITH R2-D2 STAR WARS THUMB)
     ========================================================================== */
  const r2ThemeBtn = $('#r2d2ThemeToggle');
  function applyTheme(theme) {
    document.documentElement.dataset.swTheme = theme;
    const isDark = theme === 'hyperspace';
    r2ThemeBtn?.classList.toggle('is-hyperspace', isDark);
    r2ThemeBtn?.classList.toggle('is-daylight', !isDark);
    r2ThemeBtn?.setAttribute('aria-checked', String(isDark));
    triggerWarpImpulse(10);
  }
  r2ThemeBtn?.addEventListener('click', () => {
    const next = document.documentElement.dataset.swTheme === 'daylight' ? 'hyperspace' : 'daylight';
    r2ThemeBtn.classList.remove('is-squashing');
    void r2ThemeBtn.offsetWidth;
    r2ThemeBtn.classList.add('is-squashing');
    playR2Chirp(next === 'daylight' ? 'day' : 'night');
    applyTheme(next);
    window.IHK_PORTFOLIO?.showToast(next === 'daylight' ? 'Beskar Daylight Mode Active' : 'Star Wars Hyperspace VR Mode Active');
  });

  const r2SfxBtn = $('#r2d2SfxToggle');
  r2SfxBtn?.addEventListener('click', () => {
    sfxEnabled = !sfxEnabled;
    r2SfxBtn.classList.toggle('is-on', sfxEnabled);
    r2SfxBtn.setAttribute('aria-checked', String(sfxEnabled));
    r2SfxBtn.classList.remove('is-squashing');
    void r2SfxBtn.offsetWidth;
    r2SfxBtn.classList.add('is-squashing');
    $('#psSoundBtn')?.click();
    if (sfxEnabled) playR2Chirp('toggle');
  });

  /* ==========================================================================
     7. ORIGIN-AWARE HOLOCRON MENU
     ========================================================================== */
  const holoBtn = $('#holoMenuBtn');
  const holoMenu = $('#holoOriginMenu');

  function closeHoloMenu() {
    holoMenu?.classList.remove('is-open');
    holoMenu?.setAttribute('aria-hidden', 'true');
    holoBtn?.setAttribute('aria-expanded', 'false');
  }

  holoBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!holoMenu) return;
    const isOpen = holoMenu.classList.contains('is-open');
    if (isOpen) {
      closeHoloMenu();
      return;
    }
    const r = holoBtn.getBoundingClientRect();
    const ox = Math.min(100, Math.max(0, ((e.clientX || r.left + r.width / 2) - (r.right - 286)) / 286 * 100));
    holoMenu.style.setProperty('--ox', `${ox.toFixed(1)}%`);
    holoMenu.style.setProperty('--oy', '0%');
    holoMenu.classList.add('is-open');
    holoMenu.setAttribute('aria-hidden', 'false');
    holoBtn.setAttribute('aria-expanded', 'true');
    playR2Chirp('toggle');
  });
  document.addEventListener('click', (e) => {
    if (holoMenu?.classList.contains('is-open') && !holoMenu.contains(e.target) && e.target !== holoBtn) closeHoloMenu();
  });
  holoMenu?.addEventListener('click', (e) => {
    if (e.target.closest('a[data-page-link]')) closeHoloMenu();
  });

  /* ==========================================================================
     8. MAGNETIC BUTTONS, BUTTON-TO-PROGRESS & 9D VELOCITY TILT
     ========================================================================== */
  if (window.matchMedia('(hover: hover)').matches) {
    // Magnetic spring pull
    $$('.btn-kyber, .btn-bronze, .btn-aegean, .holo-menu-btn, .r2-toggle, .ihk-ai-fab').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 7;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    // Real-time Velocity Tilt + Specular Glare
    const tiltTargets = $$('.qlink-card, .wportal-card, .prod-card, .cinema-bezel, .award-card');
    tiltTargets.forEach((card) => {
      card.classList.add('sw-vtilt');
      let px = 0, py = 0, pt = performance.now();
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const now = performance.now();
        const dt = Math.max(8, now - pt);
        const vx = Math.max(-1, Math.min(1, (e.clientX - px) / dt * 0.6));
        const vy = Math.max(-1, Math.min(1, (e.clientY - py) / dt * 0.6));
        px = e.clientX; py = e.clientY; pt = now;

        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        const ry = (nx * 9 + vx * 4).toFixed(2);
        const rx = (-ny * 8 - vy * 3.5).toFixed(2);
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
        card.style.setProperty('--glare-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // Button-to-Progress Morph on CV Download & Key Interactive Triggers
  $$('.btn-progress-trigger, #sandboxLaunchNowBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('btn-progress-active')) return;
      const doneLbl = btn.dataset.progressLabel || 'Launched ✓';
      const origSpan = btn.querySelector('span');
      const origText = origSpan ? origSpan.textContent : '';
      const bar = document.createElement('span');
      bar.className = 'btn-prog-bar';
      btn.appendChild(bar);
      btn.classList.add('btn-progress-active');
      requestAnimationFrame(() => {
        bar.style.width = '100%';
      });
      setTimeout(() => {
        btn.classList.add('btn-progress-done');
        if (origSpan) origSpan.textContent = doneLbl;
      }, 680);
      setTimeout(() => {
        btn.classList.remove('btn-progress-active', 'btn-progress-done');
        bar.remove();
        if (origSpan && origText) origSpan.textContent = origText;
      }, 2200);
    });
  });

  initTabPillGlide();
})();
