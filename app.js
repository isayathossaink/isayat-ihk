(function () {
  'use strict';

  const D = window.PORTFOLIO_DATA || {};
  const BI = window.DASHBOARDS_DATA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (name, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;
  const fmtInt = (n) => Math.round(Number(n) || 0).toLocaleString('en-US');
  const fmtBDT = (n) => {
    const v = Number(n) || 0;
    if (v >= 1e6) return '৳' + (v / 1e6).toFixed(2) + 'M';
    if (v >= 1e3) return '৳' + (v / 1e3).toFixed(1) + 'K';
    return '৳' + Math.round(v).toLocaleString('en-US');
  };

  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();

  /* ==========================================================================
     0. PERMANENT HOST OVERLAY SUPPRESSION, BOOT CURTAIN & REVEAL CHOREOGRAPHY
     ========================================================================== */
  const purgeHostBadge = () => {
    $$('#nl-badge-frame, #nl-hud-frame, iframe[title="Powered by Netlify"]').forEach((el) => el.remove());
  };
  purgeHostBadge();
  new MutationObserver(purgeHostBadge).observe(document.documentElement, { childList: true, subtree: true });

  const curtain = $('#bootCurtain');
  const dismissCurtain = () => curtain && curtain.classList.add('done');
  if ($('#ihkIntroTheater') && !window.__INITIAL_PAGE__) {
    dismissCurtain();
  } else {
    setTimeout(dismissCurtain, 650);
  }
  curtain?.addEventListener('click', dismissCurtain);
  addEventListener('scroll', dismissCurtain, { once: true, passive: true });

  if ('IntersectionObserver' in window) {
    document.documentElement.classList.add('js-anim');
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in-view');
            revObs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    $$('.reveal-up').forEach((el) => revObs.observe(el));
  }

  function showToast(msg) {
    const wrap = $('#toastWrap');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    wrap.innerHTML = '';
    wrap.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  /* ==========================================================================
     1. MULTI-PAGE PORTAL ENGINE, TRUE DRAGGABLE MASCOT SCROLLBAR & GLOBAL VFX
     ========================================================================== */
  const prog = $('#topProgress');
  const mascotRail = $('#scrollMascotRail');
  const railHit = $('#scrollRailHit');
  const mascotBtn = $('#scrollMascotBtn');
  const railFill = $('#scrollRailFill');
  const runnerSpeech = $('#runnerSpeech');
  const warpFlash = $('#portalWarpFlash');

  const PAGES = [
    { id: 'overview', file: 'index.html', num: '01', short: 'Overview', title: 'OVERVIEW & 6 FEATURED LINKS', palette: ['#0A61C9', '#22B8CF', '#D83F87'] },
    { id: 'mascot', file: 'mascot.html', num: '02', short: '360° Mascot & AI', title: '360° MASCOT & ASK ISAYAT AI', palette: ['#22B8CF', '#5B46C8', '#EC4899'] },
    { id: 'apps', file: 'projects.html', num: '03', short: 'Story & Live Apps', title: '5-ACT STORY, FISHMINGO & MOJANKO', palette: ['#0E94B2', '#10B981', '#0A61C9'] },
    { id: 'analytics', file: 'analytics.html', num: '04', short: 'BI Analytics Hub', title: 'LIVE POWER BI & EXCEL VBA HUB', palette: ['#0A61C9', '#5B46C8', '#D83F87'] },
    { id: 'career', file: 'experience.html', num: '05', short: 'Career & Cinema', title: 'CAREER, CINEMA, PIANO & 346 WORKS', palette: ['#D83F87', '#0A61C9', '#0E94B2'] },
    { id: 'cv', file: 'cv.html', num: '06', short: 'Visual CV & Contact', title: 'UPDATED CV, TROPHIES & RECRUITER DESK', palette: ['#0D9488', '#0A61C9', '#22B8CF'] }
  ];

  const SECTION_TO_PAGE = {
    home: 'overview',
    quicklinks: 'overview',
    'mascot-ai': 'mascot',
    story: 'apps',
    products: 'apps',
    dashboards: 'analytics',
    experience: 'career',
    studio: 'career',
    credentials: 'cv',
    contact: 'cv'
  };

  let multipageMode = true;
  let activePageId = 'overview';
  let lastScrollY = window.scrollY || 0;
  let scrollStopTimer = null;
  let isDraggingScrollbar = false;
  let dragThumbOffsetY = 0;
  const vfxWaves = [];

  function spawnVfxWave(x, y) {
    vfxWaves.push({ x, y, r: 8, alpha: 0.55 });
  }

  function resolveInitialPage() {
    if (window.__INITIAL_PAGE__ && PAGES.some((p) => p.id === window.__INITIAL_PAGE__)) {
      return window.__INITIAL_PAGE__;
    }
    const params = new URLSearchParams(location.search);
    const qp = params.get('page');
    if (qp === 'all') {
      multipageMode = false;
      return 'overview';
    }
    if (qp && PAGES.some((p) => p.id === qp)) return qp;
    const pathFile = (location.pathname.split('/').pop() || '').toLowerCase();
    const byFile = PAGES.find((p) => p.file === pathFile);
    if (byFile) return byFile.id;
    const hashId = (location.hash || '').replace(/^#/, '');
    if (hashId && SECTION_TO_PAGE[hashId]) return SECTION_TO_PAGE[hashId];
    return 'overview';
  }

  function syncStepperAndNav() {
    document.body.classList.toggle('multipage-mode', multipageMode);
    document.body.dataset.activePage = activePageId;

    const idx = Math.max(0, PAGES.findIndex((p) => p.id === activePageId));
    const cur = PAGES[idx] || PAGES[0];
    const prev = PAGES[(idx - 1 + PAGES.length) % PAGES.length];
    const next = PAGES[(idx + 1) % PAGES.length];

    $$('[data-page-link]').forEach((el) => {
      el.classList.toggle('active', el.dataset.pageLink === activePageId);
    });

    if ($('#stepperIndicator')) {
      $('#stepperIndicator').textContent = `PAGE ${cur.num} / 06 · ${cur.title}`;
    }
    if ($('#prevPageLabel')) $('#prevPageLabel').textContent = `Prev: ${prev.short}`;
    if ($('#nextPageLabel')) $('#nextPageLabel').textContent = `Next: ${next.short}`;
    if ($('#prevPageBtn')) $('#prevPageBtn').dataset.targetPage = prev.id;
    if ($('#nextPageBtn')) $('#nextPageBtn').dataset.targetPage = next.id;

    if ($('#viewModeLabel')) {
      $('#viewModeLabel').textContent = multipageMode ? `PAGE ${cur.num}/06 · MULTI` : 'ALL PAGES VIEW';
    }
    if ($('#mobViewModeBtn')) {
      $('#mobViewModeBtn').innerHTML = multipageMode
        ? '<span>⇄ Switch to All-Pages Continuous Scroll</span><span>✦</span>'
        : '<span>⇄ Switch to 6-Page Interactive Portal</span><span>✦</span>';
    }
  }

  function switchPage(pageId, opts = {}) {
    if (!PAGES.some((p) => p.id === pageId)) pageId = 'overview';
    const changed = activePageId !== pageId;
    activePageId = pageId;
    syncStepperAndNav();

    if (changed && typeof window.__SW_PAGE_WIPE__ === 'function' && !opts.silent) {
      window.__SW_PAGE_WIPE__(pageId);
    } else if (changed && warpFlash && !opts.silent) {
      warpFlash.classList.add('active');
      spawnVfxWave(window.innerWidth * 0.5, window.innerHeight * 0.35);
      setTimeout(() => warpFlash.classList.remove('active'), 260);
    }

    // Reveal animations inside newly displayed page immediately
    $$(`.chapter-sec[data-page="${pageId}"] .reveal-up`).forEach((el) => el.classList.add('in-view'));

    if (!opts.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    if (!opts.skipHistory && history.pushState && location.protocol.startsWith('http')) {
      const targetObj = PAGES.find((p) => p.id === pageId) || PAGES[0];
      const baseDir = location.pathname.replace(/[^/]*$/, '');
      const nextUrl = baseDir + (targetObj.id === 'overview' ? '' : targetObj.file) + (opts.hash ? '#' + opts.hash : '');
      try {
        history.pushState({ page: pageId }, '', nextUrl);
      } catch (_) {}
    }

    setTimeout(updateScrollTelemetry, 40);
  }

  addEventListener('popstate', (e) => {
    const p = e.state?.page || resolveInitialPage();
    switchPage(p, { skipHistory: true, silent: true });
  });

  $('#prevPageBtn')?.addEventListener('click', () => {
    switchPage($('#prevPageBtn').dataset.targetPage || 'overview');
  });
  $('#nextPageBtn')?.addEventListener('click', () => {
    switchPage($('#nextPageBtn').dataset.targetPage || 'mascot');
  });

  function toggleViewMode() {
    multipageMode = !multipageMode;
    if (!multipageMode) {
      $$('.reveal-up').forEach((el) => el.classList.add('in-view'));
    }
    syncStepperAndNav();
    showToast(multipageMode ? 'Switched to 6-Page Interactive Portal Mode' : 'Showing All 6 Pages on One Continuous Canvas');
    setTimeout(updateScrollTelemetry, 50);
  }

  $('#viewModeToggleBtn')?.addEventListener('click', toggleViewMode);
  $('#mobViewModeBtn')?.addEventListener('click', () => {
    toggleMobileDrawer(false);
    toggleViewMode();
  });

  /* ---------------- 100% FINGER-LOCKED DYNAMIC MASCOT SCROLLBAR ---------------- */
  let rafScrollPending = false;
  let trackDragging = false;
  let lastDragClientY = 0;

  function getScrollMetrics() {
    const h = document.documentElement;
    const maxScroll = Math.max(1, h.scrollHeight - window.innerHeight);
    const railRect = mascotRail ? mascotRail.getBoundingClientRect() : { top: 84, height: 500 };
    const spriteEl = mascotBtn ? $('.runner-sprite', mascotBtn) || mascotBtn : null;
    const btnH = mascotBtn ? mascotBtn.offsetHeight || (spriteEl ? spriteEl.offsetHeight : 76) || 76 : 76;
    const travel = Math.max(1, railRect.height - btnH);
    return { maxScroll, railRect, btnH, travel };
  }

  function scrollToRatio(ratio, smooth = false) {
    const clamped = Math.max(0, Math.min(1, ratio));
    const { maxScroll } = getScrollMetrics();
    window.scrollTo({ top: clamped * maxScroll, behavior: smooth ? 'smooth' : 'auto' });
  }

  // Direct 1:1 finger-to-pixel thumb lock: moves mascot to exact finger Y AND scrolls page synchronously!
  function scrubFromClientY(clientY, grabOffset) {
    const { maxScroll, railRect, travel } = getScrollMetrics();
    const thumbY = Math.max(0, Math.min(travel, clientY - railRect.top - grabOffset));
    const ratio = travel > 0 ? thumbY / travel : 0;
    const pctNum = Math.round(ratio * 100);
    const pct = (ratio * 100).toFixed(2);

    if (mascotBtn) {
      mascotBtn.style.setProperty('--runner-y', thumbY.toFixed(2) + 'px');
      mascotBtn.setAttribute('aria-valuenow', String(pctNum));
      const dy = clientY - lastDragClientY;
      if (Math.abs(dy) > 0.4) {
        const goingDown = dy > 0;
        const tilt = Math.max(-10, Math.min(10, dy * 0.45));
        mascotBtn.style.setProperty('--vel-tilt', tilt.toFixed(1) + 'deg');
        mascotBtn.classList.add('is-running');
        mascotBtn.classList.toggle('dir-down', goingDown);
        mascotBtn.classList.toggle('dir-up', !goingDown);
        if (runnerSpeech) {
          const curPageObj = PAGES.find((p) => p.id === activePageId) || PAGES[0];
          runnerSpeech.textContent = `${goingDown ? '▼' : '▲'} ${pctNum}% · ${curPageObj.short}`;
        }
      }
    }
    if (prog) prog.style.width = pct + '%';
    if (railFill) railFill.style.height = pct + '%';

    lastDragClientY = clientY;
    document.documentElement.style.scrollBehavior = 'auto';
    try {
      window.scrollTo({ top: ratio * maxScroll, behavior: 'instant' });
    } catch (_) {
      window.scrollTo(0, ratio * maxScroll);
    }
    lastScrollY = window.scrollY || ratio * maxScroll;
  }

  function applyScrollFrame() {
    rafScrollPending = false;
    // While user's finger/mouse is actively dragging, never let async scroll events fight the finger-locked thumb!
    if (isDraggingScrollbar || trackDragging) return;

    const curY = window.scrollY || 0;
    const { maxScroll, travel } = getScrollMetrics();
    const ratio = Math.max(0, Math.min(1, curY / maxScroll));
    const pctNum = Math.round(ratio * 100);
    const pct = (ratio * 100).toFixed(2);

    if (prog) prog.style.width = pct + '%';
    if (railFill) railFill.style.height = pct + '%';

    if (mascotRail && mascotBtn) {
      mascotBtn.style.setProperty('--runner-y', (ratio * travel).toFixed(2) + 'px');
      mascotBtn.setAttribute('aria-valuenow', String(pctNum));

      const delta = curY - lastScrollY;
      const curPageObj = PAGES.find((p) => p.id === activePageId) || PAGES[0];
      if (Math.abs(delta) > 0.5) {
        const goingDown = delta > 0;
        const velTilt = Math.max(-10, Math.min(10, delta * 0.18));
        mascotBtn.style.setProperty('--vel-tilt', velTilt.toFixed(1) + 'deg');
        mascotBtn.classList.add('is-running');
        mascotRail.classList.add('is-scrolling');
        mascotBtn.classList.toggle('dir-down', goingDown);
        mascotBtn.classList.toggle('dir-up', !goingDown);
        if (runnerSpeech) {
          runnerSpeech.textContent = `${goingDown ? '▼' : '▲'} ${pctNum}% · ${curPageObj.short}`;
        }
        clearTimeout(scrollStopTimer);
        scrollStopTimer = setTimeout(() => {
          mascotBtn.style.setProperty('--vel-tilt', '0deg');
          mascotRail.classList.remove('is-scrolling');
          if (!isDraggingScrollbar && !trackDragging) mascotBtn.classList.remove('is-running');
        }, 150);
      } else if (runnerSpeech) {
        runnerSpeech.textContent = `${pctNum}% · ${curPageObj.short}`;
      }
    }
    lastScrollY = curY;
  }

  function updateScrollTelemetry() {
    if (isDraggingScrollbar || trackDragging) return;
    if (!rafScrollPending) {
      rafScrollPending = true;
      requestAnimationFrame(applyScrollFrame);
    }
  }

  addEventListener('scroll', updateScrollTelemetry, { passive: true });
  addEventListener('resize', () => requestAnimationFrame(applyScrollFrame), { passive: true });

  mascotRail?.addEventListener(
    'wheel',
    (e) => {
      window.scrollBy({ top: e.deltaY, behavior: 'auto' });
    },
    { passive: true }
  );

  // Start Thumb Drag (Mouse / Pen Pointer)
  function beginThumbDrag(clientY) {
    isDraggingScrollbar = true;
    lastDragClientY = clientY;
    mascotRail?.classList.add('is-dragging');
    mascotBtn?.classList.add('is-running');
    const btnRect = mascotBtn.getBoundingClientRect();
    const { btnH } = getScrollMetrics();
    // Clamp grab offset inside the sprite height so grabbing anywhere on the mascot locks cleanly to the finger!
    dragThumbOffsetY = Math.max(0, Math.min(btnH, clientY - btnRect.top));
  }

  mascotBtn?.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return; // handled by non-passive touchstart below for zero mobile browser delay
    e.preventDefault();
    e.stopPropagation();
    beginThumbDrag(e.clientY);
    mascotBtn.setPointerCapture?.(e.pointerId);
  });

  mascotBtn?.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches[0]) return;
      e.preventDefault();
      e.stopPropagation();
      beginThumbDrag(e.touches[0].clientY);
    },
    { passive: false }
  );

  // Start Track Scrub (Click or Slide anywhere along the rail track!)
  railHit?.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    trackDragging = true;
    lastDragClientY = e.clientY;
    mascotRail?.classList.add('is-dragging');
    const { btnH } = getScrollMetrics();
    dragThumbOffsetY = btnH * 0.5;
    railHit.setPointerCapture?.(e.pointerId);
    scrubFromClientY(e.clientY, dragThumbOffsetY);
  });

  railHit?.addEventListener(
    'touchstart',
    (e) => {
      if (!e.touches[0]) return;
      e.preventDefault();
      trackDragging = true;
      lastDragClientY = e.touches[0].clientY;
      mascotRail?.classList.add('is-dragging');
      const { btnH } = getScrollMetrics();
      dragThumbOffsetY = btnH * 0.5;
      scrubFromClientY(e.touches[0].clientY, dragThumbOffsetY);
    },
    { passive: false }
  );

  // Window-level move & release so finger NEVER loses lock even if sliding fast or drifting sideways!
  addEventListener('pointermove', (e) => {
    if (!isDraggingScrollbar && !trackDragging) return;
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    scrubFromClientY(e.clientY, dragThumbOffsetY);
  });

  addEventListener(
    'touchmove',
    (e) => {
      if ((!isDraggingScrollbar && !trackDragging) || !e.touches[0]) return;
      e.preventDefault();
      scrubFromClientY(e.touches[0].clientY, dragThumbOffsetY);
    },
    { passive: false }
  );

  function endAnyScrollbarDrag() {
    if (!isDraggingScrollbar && !trackDragging) return;
    isDraggingScrollbar = false;
    trackDragging = false;
    document.documentElement.style.scrollBehavior = '';
    mascotRail?.classList.remove('is-dragging');
    mascotBtn?.style.setProperty('--vel-tilt', '0deg');
    mascotBtn?.classList.remove('is-running');
    requestAnimationFrame(applyScrollFrame);
  }

  addEventListener('pointerup', endAnyScrollbarDrag);
  addEventListener('pointercancel', endAnyScrollbarDrag);
  addEventListener('touchend', endAnyScrollbarDrag);
  addEventListener('touchcancel', endAnyScrollbarDrag);

  // Double-click mascot thumb -> Open 3D Personality Studio
  mascotBtn?.addEventListener('dblclick', () => {
    switchPage('mascot');
    showToast('Welcome to Isayat’s 3D Personality Studio!');
  });

  // Keyboard accessible custom scrollbar slider
  mascotBtn?.addEventListener('keydown', (e) => {
    const step = window.innerHeight * 0.18;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      window.scrollBy({ top: e.key === 'PageDown' ? step * 3 : step, behavior: 'smooth' });
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      window.scrollBy({ top: -(e.key === 'PageUp' ? step * 3 : step), behavior: 'smooth' });
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToRatio(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToRatio(1, true);
    }
  });

  const overlay = $('#mobileNavOverlay');
  const drawer = $('#mobileDrawer');
  function toggleMobileDrawer(open) {
    overlay?.classList.toggle('hidden', !open);
    drawer?.classList.toggle('hidden', !open);
    document.body.classList.toggle('menu-locked', open);
  }
  $('#mobileMenuBtn')?.addEventListener('click', () => toggleMobileDrawer(true));
  $('#mobileDrawerCloseBtn')?.addEventListener('click', () => toggleMobileDrawer(false));
  overlay?.addEventListener('click', () => toggleMobileDrawer(false));

  // Intercept Multi-Page Links & Cross-Page Section Links seamlessly
  document.addEventListener('click', (e) => {
    if (!e.target.closest('button, a, input, select, textarea')) {
      spawnVfxWave(e.clientX, e.clientY);
    }

    const pageLink = e.target.closest('[data-page-link]');
    if (pageLink && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      toggleMobileDrawer(false);
      if (!multipageMode) {
        const pId = pageLink.dataset.pageLink;
        const firstSec = $(`.chapter-sec[data-page="${pId}"]`);
        activePageId = pId;
        syncStepperAndNav();
        firstSec?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        switchPage(pageLink.dataset.pageLink);
      }
      return;
    }

    const link = e.target.closest('[data-goto]');
    if (!link) return;
    const id = link.dataset.goto;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    toggleMobileDrawer(false);
    const destPage = SECTION_TO_PAGE[id] || target.dataset.page || activePageId;
    if (multipageMode && destPage !== activePageId) {
      switchPage(destPage, { keepScroll: true, hash: id });
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // Boot into resolved initial page
  activePageId = resolveInitialPage();
  syncStepperAndNav();
  $$(`.chapter-sec[data-page="${activePageId}"] .reveal-up`).forEach((el) => el.classList.add('in-view'));
  setTimeout(updateScrollTelemetry, 100);

  // Magnetic 3D Tilt + Cursor Spotlight Tracking across Cards
  if (matchMedia('(pointer: fine)').matches) {
    document.addEventListener(
      'mousemove',
      (e) => {
        const card = e.target.closest('.qlink-card, .prod-card, .bi-card, .tl-card, .proj-card, .pstage-card, .award-card, .wportal-card');
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', (e.clientX - r.left).toFixed(0) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top).toFixed(0) + 'px');
        }
      },
      { passive: true }
    );

    $$('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1100px) rotateY(${(px * 4).toFixed(2)}deg) rotateX(${(-py * 4).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     2. RICH INTERACTIVE SILK-AURORA MESH & ARCHITECTURAL DEPTH SHADER (#worldVfxCanvas)
     ========================================================================== */
  const worldCanvas = $('#worldVfxCanvas');
  if (worldCanvas && worldCanvas.getContext) {
    const wctx = worldCanvas.getContext('2d');
    let vw = 0, vh = 0, tick = 0;
    const ptr = { x: -999, y: -999, tx: -999, ty: -999, vx: 0, vy: 0 };

    // Depth-of-field luminous bokeh light nodes (zero cheesy clip-art glyphs!)
    const bokehNodes = Array.from({ length: 30 }, (_, i) => ({
      u: Math.random(),
      v: Math.random(),
      du: (Math.random() - 0.5) * 0.00038,
      dv: (Math.random() - 0.5) * 0.00032,
      rad: 18 + (i % 5) * 16,
      core: 1.8 + (i % 3) * 0.9,
      depth: 0.35 + (i % 4) * 0.22,
      cIdx: i % 3,
      phase: Math.random() * Math.PI * 2
    }));

    const resizeWorld = () => {
      vw = worldCanvas.width = Math.max(320, document.documentElement.clientWidth || window.innerWidth);
      vh = worldCanvas.height = Math.max(480, window.innerHeight);
    };
    resizeWorld();
    addEventListener('resize', resizeWorld, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeWorld).observe(document.documentElement);
    }
    addEventListener(
      'mousemove',
      (e) => {
        if (ptr.tx < 0) { ptr.x = e.clientX; ptr.y = e.clientY; }
        ptr.tx = e.clientX;
        ptr.ty = e.clientY;
      },
      { passive: true }
    );
    addEventListener(
      'touchmove',
      (e) => {
        if (e.touches[0]) {
          if (ptr.tx < 0) { ptr.x = e.touches[0].clientX; ptr.y = e.touches[0].clientY; }
          ptr.tx = e.touches[0].clientX;
          ptr.ty = e.touches[0].clientY;
        }
      },
      { passive: true }
    );

    function hexToRgba(hex, a) {
      const n = parseInt(hex.replace('#', ''), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    }

    const renderWorldVfx = () => {
      tick += 0.014;
      wctx.clearRect(0, 0, vw, vh);
      const pal = (PAGES.find((p) => p.id === activePageId) || PAGES[0]).palette;

      if (ptr.tx >= 0) {
        const nx = ptr.x + (ptr.tx - ptr.x) * 0.14;
        const ny = ptr.y + (ptr.ty - ptr.y) * 0.14;
        ptr.vx = nx - ptr.x;
        ptr.vy = ny - ptr.y;
        ptr.x = nx;
        ptr.y = ny;
      }
      const scrollParallax = (window.scrollY || 0) * 0.06;

      // 1. Ambient Volumetric Light Fields
      const fields = [
        { x: vw * (0.15 + Math.sin(tick * 0.55) * 0.08), y: vh * (0.18 + Math.cos(tick * 0.45) * 0.07), r: Math.max(vw, vh) * 0.42, col: pal[0], al: 0.13 },
        { x: vw * (0.85 + Math.cos(tick * 0.50) * 0.07), y: vh * (0.32 + Math.sin(tick * 0.62) * 0.08), r: Math.max(vw, vh) * 0.38, col: pal[1], al: 0.12 },
        { x: vw * (0.48 + Math.sin(tick * 0.42) * 0.10), y: vh * (0.84 + Math.cos(tick * 0.52) * 0.06), r: Math.max(vw, vh) * 0.36, col: pal[2], al: 0.10 }
      ];
      for (const f of fields) {
        const g = wctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        g.addColorStop(0, hexToRgba(f.col, f.al));
        g.addColorStop(0.55, hexToRgba(f.col, f.al * 0.38));
        g.addColorStop(1, hexToRgba(f.col, 0));
        wctx.fillStyle = g;
        wctx.fillRect(0, 0, vw, vh);
      }

      // 2. Cursor-Illuminated Architectural Perspective Grid
      if (ptr.x > 0 && ptr.y > 0) {
        const spotR = 260;
        const sg = wctx.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, spotR);
        sg.addColorStop(0, hexToRgba(pal[1], 0.13));
        sg.addColorStop(0.6, hexToRgba(pal[0], 0.05));
        sg.addColorStop(1, hexToRgba(pal[0], 0));
        wctx.fillStyle = sg;
        wctx.beginPath();
        wctx.arc(ptr.x, ptr.y, spotR, 0, Math.PI * 2);
        wctx.fill();

        const cell = 56;
        const gx0 = Math.floor((ptr.x - spotR) / cell) * cell;
        const gx1 = Math.ceil((ptr.x + spotR) / cell) * cell;
        const gyOffset = -(scrollParallax % cell);
        const gy0 = Math.floor((ptr.y - spotR) / cell) * cell + gyOffset;
        const gy1 = Math.ceil((ptr.y + spotR) / cell) * cell + gyOffset;

        wctx.lineWidth = 1;
        for (let gx = gx0; gx <= gx1; gx += cell) {
          const dist = Math.abs(gx - ptr.x);
          if (dist < spotR) {
            const al = (1 - dist / spotR) * 0.11;
            wctx.strokeStyle = hexToRgba(pal[0], al);
            wctx.beginPath();
            wctx.moveTo(gx, Math.max(0, ptr.y - Math.sqrt(spotR * spotR - dist * dist)));
            wctx.lineTo(gx, Math.min(vh, ptr.y + Math.sqrt(spotR * spotR - dist * dist)));
            wctx.stroke();
          }
        }
        for (let gy = gy0; gy <= gy1; gy += cell) {
          const dist = Math.abs(gy - ptr.y);
          if (dist < spotR) {
            const al = (1 - dist / spotR) * 0.11;
            wctx.strokeStyle = hexToRgba(pal[1], al);
            wctx.beginPath();
            wctx.moveTo(Math.max(0, ptr.x - Math.sqrt(spotR * spotR - dist * dist)), gy);
            wctx.lineTo(Math.min(vw, ptr.x + Math.sqrt(spotR * spotR - dist * dist)), gy);
            wctx.stroke();
          }
        }
      }

      // 3. Interactive Multi-Layer 3D Liquid-Silk Aurora Ribbon Curtains
      const step = Math.max(24, Math.round(vw / 48));
      for (let layer = 0; layer < 4; layer++) {
        const colA = pal[layer % 3];
        const colB = pal[(layer + 1) % 3];
        const baseY = vh * (0.20 + layer * 0.21) - (scrollParallax * (0.12 + layer * 0.04)) % (vh * 0.18);
        const amp = 26 + layer * 11;
        const freq = 0.0024 + layer * 0.00055;
        const speed = 0.85 + layer * 0.24;

        const pts = [];
        for (let x = 0; x <= vw + step; x += step) {
          let y =
            baseY +
            Math.sin(x * freq + tick * speed + layer * 1.3) * amp +
            Math.cos(x * freq * 1.7 - tick * speed * 0.7) * (amp * 0.42);

          if (ptr.x > 0) {
            const dx = x - ptr.x;
            const dy = y - ptr.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 78000) {
              const pull = Math.exp(-d2 / 26000);
              y += (dy >= 0 ? 1 : -1) * pull * 26 + ptr.vy * pull * 1.4;
            }
          }
          pts.push([x, y]);
        }

        const bandGrad = wctx.createLinearGradient(0, baseY - amp * 2, vw, baseY + amp * 2.4);
        bandGrad.addColorStop(0, hexToRgba(colA, 0.0));
        bandGrad.addColorStop(0.35, hexToRgba(colA, 0.105));
        bandGrad.addColorStop(0.7, hexToRgba(colB, 0.115));
        bandGrad.addColorStop(1, hexToRgba(colB, 0.0));

        wctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) wctx.moveTo(p[0], p[1]);
          else wctx.lineTo(p[0], p[1]);
        });
        for (let idx = pts.length - 1; idx >= 0; idx--) {
          const p = pts[idx];
          wctx.lineTo(p[0], p[1] + 54 + Math.sin(p[0] * 0.004 + tick) * 18);
        }
        wctx.closePath();
        wctx.fillStyle = bandGrad;
        wctx.fill();

        const lineGrad = wctx.createLinearGradient(0, 0, vw, 0);
        lineGrad.addColorStop(0, hexToRgba(colA, 0.08));
        lineGrad.addColorStop(0.5, hexToRgba(colB, 0.34));
        lineGrad.addColorStop(1, hexToRgba(colA, 0.08));
        wctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) wctx.moveTo(p[0], p[1]);
          else wctx.lineTo(p[0], p[1]);
        });
        wctx.strokeStyle = lineGrad;
        wctx.lineWidth = 1.6;
        wctx.stroke();
      }

      // 4. Depth-of-Field Bokeh Light Nodes & Smooth Energy Curves
      const screenNodes = [];
      for (let i = 0; i < bokehNodes.length; i++) {
        const b = bokehNodes[i];
        b.u += b.du;
        b.v += b.dv;
        if (b.u < -0.05) b.u = 1.05;
        if (b.u > 1.05) b.u = -0.05;
        if (b.v < -0.05) b.v = 1.05;
        if (b.v > 1.05) b.v = -0.05;

        let sx = b.u * vw;
        let sy = ((b.v * vh - scrollParallax * b.depth) % (vh + 80) + (vh + 80)) % (vh + 80) - 40;

        if (ptr.x > 0) {
          const dx = sx - ptr.x, dy = sy - ptr.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 48000 && d2 > 4) {
            const push = (1 - d2 / 48000) * 18 * b.depth;
            const d = Math.sqrt(d2);
            sx += (dx / d) * push;
            sy += (dy / d) * push;
          }
        }
        screenNodes.push({ sx, sy, b });

        const col = pal[b.cIdx];
        const pulse = 0.72 + 0.28 * Math.sin(tick * 1.8 + b.phase);
        const bg = wctx.createRadialGradient(sx, sy, 0, sx, sy, b.rad * pulse);
        bg.addColorStop(0, hexToRgba(col, 0.14 * b.depth));
        bg.addColorStop(1, hexToRgba(col, 0));
        wctx.fillStyle = bg;
        wctx.beginPath();
        wctx.arc(sx, sy, b.rad * pulse, 0, Math.PI * 2);
        wctx.fill();

        wctx.fillStyle = hexToRgba(col, 0.42 * b.depth);
        wctx.beginPath();
        wctx.arc(sx, sy, b.core, 0, Math.PI * 2);
        wctx.fill();
      }

      for (let i = 0; i < screenNodes.length; i++) {
        const a = screenNodes[i];
        if (ptr.x > 0) {
          const md2 = (a.sx - ptr.x) ** 2 + (a.sy - ptr.y) ** 2;
          if (md2 < 34000) {
            wctx.strokeStyle = hexToRgba(pal[a.b.cIdx], (1 - md2 / 34000) * 0.24);
            wctx.lineWidth = 1.1;
            wctx.beginPath();
            wctx.moveTo(a.sx, a.sy);
            wctx.quadraticCurveTo((a.sx + ptr.x) * 0.5, (a.sy + ptr.y) * 0.5 - 18, ptr.x, ptr.y);
            wctx.stroke();
          }
        }
      }

      // 5. Prismatic Multi-Ring Click & Portal Warp Refraction Ripples
      for (let k = vfxWaves.length - 1; k >= 0; k--) {
        const wv = vfxWaves[k];
        wv.r += 8.2;
        wv.alpha *= 0.92;
        if (wv.alpha < 0.02) {
          vfxWaves.splice(k, 1);
          continue;
        }
        wctx.strokeStyle = hexToRgba(pal[1], wv.alpha);
        wctx.lineWidth = 2;
        wctx.beginPath();
        wctx.arc(wv.x, wv.y, wv.r, 0, Math.PI * 2);
        wctx.stroke();

        if (wv.r > 16) {
          wctx.strokeStyle = hexToRgba(pal[2], wv.alpha * 0.55);
          wctx.lineWidth = 1.2;
          wctx.beginPath();
          wctx.arc(wv.x, wv.y, wv.r * 0.72, 0, Math.PI * 2);
          wctx.stroke();
        }
      }

      requestAnimationFrame(renderWorldVfx);
    };
    requestAnimationFrame(renderWorldVfx);
  }

  let heroVisible = true;

  const SLIDES = [
    {
      kind: 'vid-portrait',
      src: 'assets/videos/ihk-intro.mp4',
      pos: '50% 50%',
      pill: '01 · Intro Film',
      tag: 'OFFICIAL PORTFOLIO INTRO · 15S',
      title: 'Isayat Hossain Khan — Official Intro Film',
      sub: 'Marketing · Business Analytics · Brand Activation · AIAD'
    },
    {
      kind: 'land',
      src: 'assets/pro/pro_12.jpg',
      pos: '68% 30%',
      pill: '02 · Keynote',
      tag: 'LIVE STAGE KEYNOTE · AIUB',
      title: 'SMC Safety Kit — Winning IMC & Media Plan Keynote',
      sub: 'Team Lead · 1st Place Champion · AIUB FBA TVC Competition'
    },
    {
      kind: 'vid',
      src: 'assets/hero/smc-clip.mp4',
      pos: '50% 50%',
      pill: '03 · SMC TVC',
      tag: 'CHAMPION COMMERCIAL FILM',
      title: 'SMC Safety Kit TVC — Directed & Edited Commercial',
      sub: '4-Channel Rural & Digital IMC Campaign · Team Nurture'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_03.jpg',
      pos: '50% 20%',
      pill: '04 · Nestlé HQ',
      tag: 'NESTLÉ BANGLADESH PLC',
      title: 'YOUth Influencer at Nestlé Bangladesh Head Office',
      sub: 'NesConnect · AIUB Job Fair 2026 · Nescafé Make Your World'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_06.jpg',
      pos: '50% 18%',
      pill: '05 · Champion',
      tag: '1ST PLACE CHAMPION TROPHY',
      title: 'AIUB FBA TVC Production Competition Champion',
      sub: 'Awarded 1st Place Trophy & Certificate of Appreciation'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_04.jpg',
      pos: '50% 16%',
      pill: '06 · PVM Crest',
      tag: 'PERFETTI VAN MELLE · ELEVATE 2.0',
      title: 'Unwrap Your Career With Perfetti Van Melle',
      sub: 'Conceptualized, Pitched, Organized & Branded Flagship Seminar'
    },
    {
      kind: 'land',
      src: 'assets/pro/pro_09.jpg',
      pos: '58% 26%',
      pill: '07 · Live Keys',
      tag: 'YAMAHA PIANIST · APAC MUSIC EXEC',
      title: 'Live Yamaha Stage Performance — AIUB Performing Arts',
      sub: '2× Inter-University Music Champion · 30+ Concerts Organized'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_01.jpg',
      pos: '50% 18%',
      pill: '08 · Executive',
      tag: 'EXECUTIVE PROFILE · DHAKA',
      title: 'Marketing & Business Analytics Double-Major',
      sub: 'Dean’s Award 2026 · Power BI · SQL · Excel VBA · AIAD'
    }
  ];

  const slidesWrap = $('#heroSlides');
  const pillsWrap = $('#heroPills');
  const playBtn = $('#heroPlay');
  let curSlide = 0;
  let userPaused = false;
  let heroTimer = null;

  const slideEls = SLIDES.map((s, idx) => {
    const el = document.createElement('div');
    el.className = 'hslide';
    if (s.kind === 'land') {
      el.innerHTML = `<img class="hslide-media" src="${s.src}" alt="${esc(s.title)}" style="object-position:${s.pos}" ${idx < 2 ? '' : 'loading="lazy"'} />`;
    } else if (s.kind === 'vid') {
      el.innerHTML = `<video class="hslide-media" src="${s.src}" muted loop playsinline preload="metadata"></video>`;
    } else if (s.kind === 'vid-portrait') {
      el.innerHTML = `
        <video class="hslide-ambient" src="${s.src}" muted loop playsinline preload="metadata" aria-hidden="true"></video>
        <div class="hslide-portrait-box hslide-portrait-vid">
          <video class="hslide-main-vid" src="${s.src}" muted loop playsinline preload="auto"></video>
          <div class="hslide-vid-controls">
            <button type="button" class="hvid-pill js-hero-vid-sound" aria-label="Toggle intro video sound">${icon('vol')}<span>Sound</span></button>
            <button type="button" class="hvid-pill js-open-full-intro" aria-label="Watch full intro video fullscreen">${icon('play')}<span>Full Video</span></button>
          </div>
        </div>
      `;
      const mainVid = $('.hslide-main-vid', el);
      const ambVid = $('.hslide-ambient', el);
      $('.js-hero-vid-sound', el)?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (!mainVid) return;
        mainVid.muted = !mainVid.muted;
        mainVid.play().catch(() => {});
        ev.currentTarget.classList.toggle('is-unmuted', !mainVid.muted);
        const sp = $('span', ev.currentTarget);
        if (sp) sp.textContent = mainVid.muted ? 'Sound' : 'Mute';
      });
      $('.js-open-full-intro', el)?.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (mainVid) mainVid.muted = true;
        window.IHK_OPEN_INTRO?.();
      });
      mainVid?.addEventListener('play', () => ambVid?.play().catch(() => {}));
      mainVid?.addEventListener('pause', () => ambVid?.pause());
    } else {
      el.innerHTML = `
        <img class="hslide-ambient" src="${s.src}" alt="" aria-hidden="true" loading="lazy" />
        <div class="hslide-portrait-box"><img src="${s.src}" alt="${esc(s.title)}" loading="lazy" /></div>
      `;
    }
    slidesWrap?.appendChild(el);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hchap';
    btn.textContent = s.pill;
    btn.addEventListener('click', () => {
      goSlide(idx);
      restartHeroTimer();
    });
    pillsWrap?.appendChild(btn);
    return el;
  });

  function goSlide(idx) {
    curSlide = (idx + SLIDES.length) % SLIDES.length;
    slideEls.forEach((el, k) => {
      const on = k === curSlide;
      el.classList.toggle('on', on);
      const vid = $('video', el);
      if (vid) {
        if (on && !userPaused && heroVisible) {
          vid.currentTime = 0;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });
    $$('.hchap', pillsWrap).forEach((b, k) => b.classList.toggle('on', k === curSlide));
    const s = SLIDES[curSlide];
    if ($('#heroSlideCode')) $('#heroSlideCode').textContent = `SCENE 0${curSlide + 1} / 0${SLIDES.length}`;
    if ($('#heroSlideTag')) $('#heroSlideTag').textContent = s.tag;
    if ($('#heroSlideTitle')) $('#heroSlideTitle').textContent = s.title;
    if ($('#heroSlideSub')) $('#heroSlideSub').textContent = s.sub;
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = null;
    if (!userPaused && heroVisible) {
      heroTimer = setInterval(() => goSlide(curSlide + 1), 5800);
    }
  }

  const heroSec = $('#home');
  if (heroSec && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
        const activeVid = $('video', slideEls[curSlide]);
        if (!userPaused && heroVisible) {
          activeVid?.play().catch(() => {});
          restartHeroTimer();
        } else {
          clearInterval(heroTimer);
          heroTimer = null;
          activeVid?.pause();
        }
      },
      { threshold: 0.12 }
    ).observe(heroSec);
  }

  $('#heroPrev')?.addEventListener('click', () => { goSlide(curSlide - 1); restartHeroTimer(); });
  $('#heroNext')?.addEventListener('click', () => { goSlide(curSlide + 1); restartHeroTimer(); });
  playBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    playBtn.innerHTML = icon(userPaused ? 'play' : 'pause');
    playBtn.setAttribute('aria-label', userPaused ? 'Play Reel' : 'Pause Reel');
    if (userPaused) {
      clearInterval(heroTimer);
      $('video', slideEls[curSlide])?.pause();
    } else {
      $('video', slideEls[curSlide])?.play().catch(() => {});
      restartHeroTimer();
    }
  });

  goSlide(0);
  restartHeroTimer();

  /* ==========================================================================
     3. CHAPTER 03 · 360° RETINA DUAL-BUFFER MASCOT TURNTABLE & "ASK ISAYAT AI"
     ========================================================================== */
  const ttStage = $('#turntableStage');
  const ttImgA = $('#ttMascotImgA');
  const ttImgB = $('#ttMascotImgB');
  const ttWrap = $('#ttFigureWrap');
  const ttReadout = $('#ttAngleReadout');
  const ttSlider = $('#ttAngleSlider');
  const ttAutoBtn = $('#ttAutoSpinBtn');
  const ttRealBtn = $('#ttRealPhotoBtn');
  const ttSats = $$('.tt-sat');

  let ttAngle = 0;
  let ttAutoSpin = true;
  let ttRealMode = false;
  let ttInView = false;
  let draggingTT = false;
  let dragStartX = 0;
  let dragStartAngle = 0;
  let activeFrontLayer = 'A';
  let currentLoadedSrc = 'assets/mascot/mascot-0.png';

  // Preload all Retina 360 sprites for zero-flicker rotation
  [
    'assets/mascot/mascot-0.png',
    'assets/mascot/mascot-90.png',
    'assets/mascot/mascot-180.png',
    'assets/mascot/mascot-270.png',
    'assets/brand/ihk-suit-cutout.png',
    'assets/brand/ihk-champion-cutout.png'
  ].forEach((u) => {
    const im = new Image();
    im.src = u;
  });

  function getMascotFrameForAngle(deg) {
    const a = ((deg % 360) + 360) % 360;
    if (ttRealMode) {
      if (a >= 95 && a <= 265) {
        return { src: 'assets/brand/ihk-champion-cutout.png', label: 'REAL PHOTO · TVC CHAMPION', tiltY: ((a - 180) / 85) * 9 };
      }
      const signed = a > 180 ? a - 360 : a;
      return { src: 'assets/brand/ihk-suit-cutout.png', label: 'REAL PHOTO · EXECUTIVE SUIT', tiltY: (signed / 95) * 9 };
    }

    // 4 consistent spine-locked standing angles (0°, 90°, 180°, 270°) — zero jumpiness!
    if (a < 45 || a >= 315) {
      const signed = a >= 315 ? a - 360 : a;
      return { src: 'assets/mascot/mascot-0.png', label: '0° FRONT · BI ANALYTICS LAPTOP', tiltY: (signed / 45) * 9 };
    }
    if (a >= 45 && a < 135) {
      return { src: 'assets/mascot/mascot-90.png', label: '90° RIGHT · ANALYTICS & BANNER PACK', tiltY: ((a - 90) / 45) * 9 };
    }
    if (a >= 135 && a < 225) {
      return { src: 'assets/mascot/mascot-180.png', label: '180° BACK · EXECUTIVE GEAR PACK', tiltY: ((a - 180) / 45) * 9 };
    }
    return { src: 'assets/mascot/mascot-270.png', label: '270° LEFT · LIVE DATA & PACK', tiltY: ((a - 270) / 45) * 9 };
  }

  function crossfadeTurntableSprite(nextSrc) {
    if (nextSrc === currentLoadedSrc) return;
    currentLoadedSrc = nextSrc;
    if (!ttImgA || !ttImgB) return;
    const incoming = activeFrontLayer === 'A' ? ttImgB : ttImgA;
    const outgoing = activeFrontLayer === 'A' ? ttImgA : ttImgB;
    incoming.src = nextSrc;
    incoming.classList.add('is-front');
    outgoing.classList.remove('is-front');
    activeFrontLayer = activeFrontLayer === 'A' ? 'B' : 'A';
  }

  function renderTurntable(deg) {
    ttAngle = ((Math.round(deg) % 360) + 360) % 360;
    if (ttSlider) ttSlider.value = String(ttAngle);
    const frame = getMascotFrameForAngle(ttAngle);

    crossfadeTurntableSprite(frame.src);

    if (ttWrap) {
      ttWrap.style.transform = `perspective(1100px) rotateY(${frame.tiltY.toFixed(1)}deg)`;
    }
    if (ttReadout) {
      ttReadout.textContent = `${ttAngle}° · ${frame.label}`;
    }

    $$('.tt-preset').forEach((b) => {
      const target = Number(b.dataset.ang) || 0;
      const diff = Math.min(Math.abs(ttAngle - target), 360 - Math.abs(ttAngle - target));
      b.classList.toggle('on', diff <= 44);
    });

    // Position 4 orbiting 3D capability satellites cleanly around podium perimeter
    const stageW = ttStage?.clientWidth || 420;
    const rx = Math.min(182, stageW * 0.36);
    const ry = 76;
    ttSats.forEach((sat, idx) => {
      const rad = ((ttAngle + idx * 90) * Math.PI) / 180;
      const x = Math.sin(rad) * rx;
      const z = Math.cos(rad);
      const y = z * ry + 26;
      const sc = 0.84 + (z + 1) * 0.10;
      sat.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${sc.toFixed(2)})`;
      sat.style.zIndex = z >= 0 ? '5' : '2';
      sat.style.opacity = (0.62 + (z + 1) * 0.19).toFixed(2);
    });
  }

  // Drag / Touch 360 Rotation
  ttStage?.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.tt-sat')) return;
    draggingTT = true;
    ttAutoSpin = false;
    ttAutoBtn?.classList.remove('on');
    dragStartX = e.clientX;
    dragStartAngle = ttAngle;
    ttStage.setPointerCapture?.(e.pointerId);
  });

  ttStage?.addEventListener('pointermove', (e) => {
    if (!draggingTT) return;
    const dx = e.clientX - dragStartX;
    renderTurntable(dragStartAngle + dx * 0.85);
  });

  const endTTDrag = () => { draggingTT = false; };
  ttStage?.addEventListener('pointerup', endTTDrag);
  ttStage?.addEventListener('pointercancel', endTTDrag);

  ttSlider?.addEventListener('input', () => {
    ttAutoSpin = false;
    ttAutoBtn?.classList.remove('on');
    renderTurntable(Number(ttSlider.value) || 0);
  });

  $$('.tt-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      ttAutoSpin = false;
      ttAutoBtn?.classList.remove('on');
      renderTurntable(Number(btn.dataset.ang) || 0);
    });
  });

  ttAutoBtn?.addEventListener('click', () => {
    ttAutoSpin = !ttAutoSpin;
    ttAutoBtn.classList.toggle('on', ttAutoSpin);
  });

  ttRealBtn?.addEventListener('click', () => {
    ttRealMode = !ttRealMode;
    ttRealBtn.classList.toggle('on', ttRealMode);
    renderTurntable(ttAngle);
  });

  if ($('#mascot-ai') && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        ttInView = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.08 }
    ).observe($('#mascot-ai'));
  }

  setInterval(() => {
    const pageHasMascot = !multipageMode ? ttInView : activePageId === 'mascot';
    if (ttAutoSpin && pageHasMascot && !draggingTT) {
      renderTurntable(ttAngle + 1.5);
    }
  }, 55);

  renderTurntable(0);

  /* ==========================================================================
     3B. PLAYABLE 60FPS RAGDOLL & MULTI-LIMB IK CARTOON STUDIO MINI-GAME
         (Grab & Pull Isayat by the collar, WASD/Click Run, 7 Articulated Skits + Comedy Gags!)
     ========================================================================== */
  const STUDIO_ORDER = ['piano', 'guitar', 'whiteboard', 'aquarium', 'camera', 'editing', 'bidesk'];
  const STUDIO_STATIONS = {
    piano: {
      label: 'KEYBOARD',
      dropText: '🎯 DROP TO SLAM YAMAHA KEYS!',
      actorX: 25.5,
      actorY: 66.5,
      objX: 24.5,
      objY: 51.0,
      hitW: 16.5,
      hitH: 23.0,
      auraX: 24.5,
      auraY: 57.5,
      faceDir: -1,
      color: '#0A61C9',
      quips: [
        '🎹 Hammering Interstellar at 200 BPM!',
        '🔥 Playing so fast the Yamaha warranty just expired!!',
        '🎶 2× Music Fest Champion fingers warmed up!'
      ],
      boostQuip: '🔥 300-BPM BEETHOVEN OVERDRIVE!! SOMEBODY CALL THE FIRE DEPT!',
      kicker: 'CARTOON SKIT // YAMAHA VIRTUOSO & SMOKING KEYBOARD',
      title: '88-Key Digital Piano — 200 BPM Concert Groove & Smoking Keys!',
      desc: 'Trained on the Professional Course in Piano at Yamaha Music Bangladesh; performed Obak Bhalobasha, Interstellar & stage keys across 30+ APAC concerts.',
      ask: "Tell me about Isayat's piano playing, Yamaha certification, and stage leadership",
      goto: 'studio',
      gotoLbl: 'Play Piano Videos →'
    },
    guitar: {
      label: 'GUITAR',
      dropText: '🎯 DROP TO SHRED ROCK GUITAR!',
      actorX: 19.2,
      actorY: 75.5,
      objX: 13.8,
      objY: 58.0,
      hitW: 12.5,
      hitH: 28.0,
      auraX: 13.8,
      auraY: 66.5,
      faceDir: 1,
      color: '#D99B26',
      quips: [
        '🎸 Shredding chords harder than a Q4 FMCG target!',
        '😎 Corporate Rockstar mode: +83% stage charisma!',
        '🎶 APAC Music Executive jam session live!'
      ],
      boostQuip: '😎🎸 POWER SOLO!! EVEN THE EXCEL SPREADSHEETS ARE HEADBANGING!',
      kicker: 'CARTOON SKIT // CORPORATE ROCKSTAR & POWER SOLO',
      title: 'Acoustic & Stage Guitar — Shredding Riffs & Concert Leadership',
      desc: 'Alongside piano & keyboards, acoustic guitar fuels jam sessions, 200+ musician auditions, and winning Kristy Music Fest 2025 & BUP Folk Fest 2024.',
      ask: "How does Isayat's leadership as APAC Music Executive (guitar, piano, 30+ concerts) translate to brand teamwork?",
      goto: 'studio',
      gotoLbl: 'Open Music Stage →'
    },
    whiteboard: {
      label: 'WHITEBOARD',
      dropText: '🎯 DROP TO BRAINSTORM & DUNK!',
      actorX: 54.8,
      actorY: 61.5,
      objX: 62.2,
      objY: 37.5,
      hitW: 16.5,
      hitH: 30.0,
      auraX: 62.2,
      auraY: 50.0,
      faceDir: 1,
      color: '#4F46E5',
      quips: [
        '💡 EUREKA!! 90% Eid Social TTL Funnel unlocked!',
        '🏀 *SWISH!* Trashed the boring 5% leaflet idea!',
        '📈 Mapping Nestlé & Perfetti Van Melle campus dominance!'
      ],
      boostQuip: '🏀💡 KOBE 3-POINTER INTO THE TRASH! ZERO BORING ADS ON MY WATCH!',
      kicker: 'CARTOON SKIT // MAD-GENIUS IMC BRAINSTORM & 3-POINT TRASH DUNK',
      title: 'Strategy Whiteboard — Eureka Lightbulbs & Trashing Boring Ads!',
      desc: 'Where Nestlé NesConnect, Nescafé Make Your World, Perfetti Van Melle Elevate 2.0, and ShopZe TTL/BTL campaigns are mapped from insight to ROI.',
      ask: 'Why should I hire Isayat in my brand team?',
      goto: 'experience',
      gotoLbl: 'View FMCG Campaigns →'
    },
    aquarium: {
      label: 'CICHLID TANK',
      dropText: '🎯 DROP TO FEED CICHLID FISHES!',
      actorX: 31.8,
      actorY: 61.5,
      objX: 36.8,
      objY: 38.0,
      hitW: 16.0,
      hitH: 27.0,
      auraX: 36.8,
      auraY: 48.0,
      faceDir: 1,
      color: '#0EA5E9',
      quips: [
        '🐠 Dinner time, little Cichlids! *shake-shake*',
        '💦 HEY!! Don’t splash the guy who built FishMingo!',
        '🐠 Calm focus, colorful Cichlids & zero missed pellets!'
      ],
      boostQuip: '💦🐠 DOLPHIN-FLIP SPLASH ATTACK!! MY GLASSES NEED WINDSHIELD WIPERS!',
      kicker: 'CARTOON SKIT // FEEDING AFRICAN CICHLIDS (WATCH THE SPLASH!)',
      title: 'Vibrant Cichlid Fish Tank — Watch Out for the Cheeky Fish Splash!',
      desc: 'Keeping colorful African Cichlid fishes brings living color and calm analytical focus to my room — and inspired the aquatic craftsmanship behind FishMingo.',
      ask: "How do Isayat's Cichlid fish tank, music, and studio passions reflect his work ethic for our team?",
      goto: 'products',
      gotoLbl: 'Explore FishMingo →'
    },
    camera: {
      label: 'CAMERA',
      dropText: '🎯 DROP TO DIRECT 4K TVC!',
      actorX: 44.8,
      actorY: 77.0,
      objX: 37.4,
      objY: 65.5,
      hitW: 13.0,
      hitH: 29.0,
      auraX: 37.4,
      auraY: 75.0,
      faceDir: -1,
      color: '#D83F87',
      quips: [
        '🎬 SCENE 01: HIRE ISAYAT — TAKE 1! *CLAP!*',
        '📢 CUT!! Add 83% more charisma — PRINT IT!',
        '🏆 1st Place SMC TVC Champion behind the lens!'
      ],
      boostQuip: '📢🎬 HOLLYWOOD BLOCKBUSTER MODE! GIVE THIS CAMPAIGN AN OSCAR!',
      kicker: 'CARTOON SKIT // HOLLYWOOD TVC DIRECTOR & CLAPPERBOARD',
      title: 'Cinema Camera Rig — Clapperboard Action & 1st Place TVC Champion',
      desc: 'From co-founding B.A.F Shaheen Photography Club to scripting, shooting & directing the winning AIUB × SMC Safety Kit commercial TVC.',
      ask: "Why does Isayat's TVC direction and cinematography give a brand team an unfair creative advantage?",
      goto: 'studio',
      gotoLbl: 'Watch TVC & Films →'
    },
    editing: {
      label: 'LAPTOP EDIT',
      dropText: '🎯 DROP TO TURBO-EDIT REELS!',
      actorX: 56.5,
      actorY: 82.0,
      objX: 63.8,
      objY: 69.5,
      hitW: 16.5,
      hitH: 25.0,
      auraX: 63.8,
      auraY: 76.0,
      faceDir: 1,
      color: '#059669',
      quips: [
        '🎧 Exporting Final_v99_ACTUALLY_FINAL.mp4!',
        '☕ *GULP!* Nescafé turbo-boost → 300 WPM timeline cuts!',
        '🚀 346+ creatives shipped & +83% views lift!'
      ],
      boostQuip: '☕⚡ DOUBLE-ESPRESSO HYPER-EDIT!! 127 REELS RENDERED IN 0.4 SECONDS!',
      kicker: 'CARTOON SKIT // CAFFEINE-FUELED 120-FPS REEL EDITOR',
      title: 'Video-Editing Laptop — Nescafé Turbo-Sips & +83% Views Lift',
      desc: 'Multi-track commercial editing in CapCut & Canva — producing 127+ travel reels/posters for Wanderlust (+83% views, 20% lead conv.) and 17+ ShopZe reels.',
      ask: "How did Isayat drive +83% social views and 92% engagement through his video editing and creative designs?",
      goto: 'studio',
      gotoLbl: 'Browse 346+ Works →'
    },
    bidesk: {
      label: 'POWER BI DESK',
      dropText: '🎯 DROP TO CRUNCH 15,368 ROWS!',
      actorX: 72.2,
      actorY: 70.5,
      objX: 78.5,
      objY: 50.5,
      hitW: 19.0,
      hitH: 29.0,
      auraX: 78.5,
      auraY: 61.0,
      faceDir: 1,
      color: '#0E94B2',
      quips: [
        '📊 Running VBA Macro across 15,368 FMCG rows!',
        '📈 +48.3% e-Com lift! Somebody call IT, chart broke the ceiling!!',
        '🪙 DAX + SQL + Power BI = pure commercial ROI!'
      ],
      boostQuip: '📈🪙 PROFIT CHART SMASHED THROUGH THE ROOF!! RAINING ROI COINS!',
      kicker: 'CARTOON SKIT // THE POWER BI CHART THAT BROKE THE CEILING',
      title: 'Dual-Monitor BI Desk — 15,368 Rows & Roof-Smashing ROI!',
      desc: 'Where 15,368 omnichannel & e-commerce sales rows and 1,480 HR attrition records turn into interactive Power BI DAX & Excel VBA decision systems.',
      ask: 'Why should we hire Isayat for e-Commerce Analytics & Activation?',
      goto: 'dashboards',
      gotoLbl: 'Launch Live BI Hub →'
    }
  };

  const DRAG_QUIPS = [
    '😱 WHOA!! Watch the tailored blazer, recruiter!',
    '🪂 Wheee! Express air-drop to the next briefing!',
    '😂 Pull me onto the keyboard, guitar, or whiteboard!',
    '💼 Careful! I have 15,368 Excel rows in my pocket!',
    '🕺 Hairdresser said NO high-altitude turbulence!'
  ];

  const ihkHeadImg = new Image();
  ihkHeadImg.src = 'assets/mascot/ihk-head.png';

  let currentStudioKey = 'aquarium';
  let studioAutoTour = false;
  let studioTourTimer = null;
  let studioSoundOn = true;
  let audioCtx = null;
  let userInteractedStudio = false;

  const visitedStations = new Set(['aquarium']);
  let studioHypeXp = 140;

  const studioTapHint = $('#pstudioTapHint');
  const psAutoTourBtn = $('#psAutoTourBtn');
  const psSoundBtn = $('#psSoundBtn');
  const psGagBoostBtn = $('#psGagBoostBtn');
  const psQuestText = $('#psQuestText');

  function updateStudioScoreboard() {
    if (!psQuestText) return;
    const cnt = visitedStations.size;
    const rank = cnt >= 7 ? '🏆 HIRE HIM NOW!' : cnt >= 4 ? '🔥 SHORTLISTED!' : '🎮 STUDIO QUEST';
    psQuestText.textContent = `${rank}: ${cnt}/7 PLAYED · ${studioHypeXp} XP`;
  }

  // Rich Web Audio Synthesizer for Cartoon Boings, Riffs, Piano Melodies, Claps & Splashes
  function playStudioSfx(kind) {
    if (!studioSoundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;

      const tone = (freq, start, dur, type = 'triangle', vol = 0.055, slideTo = null) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + start + dur);
        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.02);
      };

      if (kind === 'grab') {
        tone(280, 0, 0.16, 'sine', 0.05, 620);
      } else if (kind === 'drop') {
        tone(480, 0, 0.11, 'sine', 0.055, 190);
        tone(240, 0.10, 0.14, 'triangle', 0.045, 360);
      } else if (kind === 'boost') {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.055, 0.26, 'triangle', 0.06));
      } else if (kind === 'guitar') {
        [196.0, 246.94, 293.66, 392.0, 493.88, 587.33, 783.99].forEach((f, i) =>
          tone(f, i * 0.042, 0.45, 'sawtooth', 0.032)
        );
      } else if (kind === 'piano') {
        [261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 783.99].forEach((f, i) =>
          tone(f, i * 0.075, 0.36, 'triangle', 0.055)
        );
      } else if (kind === 'aquarium') {
        [460, 690, 920, 1180].forEach((f, i) => tone(f, i * 0.07, 0.13, 'sine', 0.05, f * 1.25));
      } else if (kind === 'camera') {
        tone(180, 0, 0.045, 'square', 0.055, 90);
        tone(1350, 0.09, 0.06, 'sine', 0.045);
        tone(1760, 0.16, 0.08, 'sine', 0.045);
      } else if (kind === 'whiteboard') {
        [587.33, 880.0, 1174.66, 1567.98].forEach((f, i) => tone(f, i * 0.06, 0.24, 'sine', 0.048));
      } else if (kind === 'editing') {
        [330, 440, 554.37, 660, 880].forEach((f, i) => tone(f, i * 0.045, 0.16, 'triangle', 0.045));
      } else if (kind === 'bidesk') {
        [440, 554.37, 659.25, 880, 1108.73].forEach((f, i) => tone(f, i * 0.055, 0.26, 'sine', 0.048));
      }
    } catch (_) {}
  }

  // Actor Physics & Animation Rig State
  const actor = {
    x: 31.8,
    y: 61.5,
    tx: 31.8,
    ty: 61.5,
    vx: 0,
    vy: 0,
    mode: 'perform', // 'perform' | 'run' | 'drag'
    dragging: false,
    swingAngle: 0,
    swingVel: 0,
    squashX: 1,
    squashY: 1,
    faceDir: 1,
    gagTimer: 0,
    boostTimer: 0,
    quipIdx: 0,
    quipTimer: 0,
    dragQuip: DRAG_QUIPS[0],
    hoverDropKey: null,
    blinkTimer: 0
  };

  const studioFxParticles = [];
  const studioFootPuffs = [];
  let cameraFlashAlpha = 0;

  function spawnCartoonBurst(xPct, yPct, col, symbols, count = 12) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const spd = 0.12 + Math.random() * 0.22;
      studioFxParticles.push({
        xPct,
        yPct,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.14,
        gravity: 0.006,
        life: 1,
        sym: symbols[i % symbols.length],
        col
      });
    }
  }

  function triggerComedyBoost() {
    const st = STUDIO_STATIONS[currentStudioKey] || STUDIO_STATIONS.aquarium;
    actor.boostTimer = 3.4;
    actor.squashX = 1.24;
    actor.squashY = 0.78;
    studioHypeXp += 75;
    updateStudioScoreboard();
    playStudioSfx('boost');
    playStudioSfx(currentStudioKey);
    if (currentStudioKey === 'camera') cameraFlashAlpha = 0.65;
    const burstSyms =
      currentStudioKey === 'piano'
        ? ['🔥', '🎹', '♫', '♬']
        : currentStudioKey === 'guitar'
        ? ['⚡', '🎸', '😎', '♫']
        : currentStudioKey === 'whiteboard'
        ? ['🏀', '💡', '🔥', '✦']
        : currentStudioKey === 'aquarium'
        ? ['💦', '🐠', '💧', '✨']
        : currentStudioKey === 'camera'
        ? ['🎬', '📢', '🏆', '✨']
        : currentStudioKey === 'editing'
        ? ['☕', '⚡', '🎞️', '🚀']
        : ['🪙', '📈', '💰', '🚀'];
    spawnCartoonBurst(actor.x, actor.y - 16, st.color, burstSyms, 16);
  }

  function selectStudioStation(key, userTriggered = false, instantSnap = false) {
    if (window.__selectStudio3DStation) {
      window.__selectStudio3DStation(key, userTriggered);
      return;
    }
    const nextKey = STUDIO_STATIONS[key] ? key : 'aquarium';
    const st = STUDIO_STATIONS[nextKey];
    currentStudioKey = nextKey;

    visitedStations.add(nextKey);
    if (userTriggered) {
      userInteractedStudio = true;
      studioHypeXp += 50;
      studioTapHint?.classList.add('is-dimmed');
      playStudioSfx(nextKey);
    }
    updateStudioScoreboard();

    $$('.pspill').forEach((b) => b.classList.toggle('on', b.dataset.st === nextKey));

    actor.tx = st.actorX;
    actor.ty = st.actorY;
    actor.quipIdx = 0;
    actor.quipTimer = 0;
    actor.gagTimer = 0;

    if (instantSnap) {
      actor.x = st.actorX;
      actor.y = st.actorY;
      actor.mode = 'perform';
      actor.faceDir = st.faceDir;
      actor.squashX = 1.26;
      actor.squashY = 0.76;
      for (let k = 0; k < 5; k++) {
        studioFootPuffs.push({
          xPct: actor.x + (k - 2) * 1.6,
          yPct: actor.y + 0.5,
          r: 4 + k,
          alpha: 0.65
        });
      }
    } else {
      const dist = Math.hypot(st.actorX - actor.x, st.actorY - actor.y);
      actor.mode = dist > 1.8 ? 'run' : 'perform';
      if (dist <= 1.8) actor.faceDir = st.faceDir;
    }

    spawnCartoonBurst(st.auraX, st.auraY - 6, st.color, ['✦', '★', '✨'], 10);

    if ($('#psHudKicker')) $('#psHudKicker').textContent = st.kicker;
    if ($('#psHudTitle')) $('#psHudTitle').textContent = st.title;
    if ($('#psHudDesc')) $('#psHudDesc').textContent = st.desc;
    if ($('#psHudAskBtn')) $('#psHudAskBtn').dataset.ask = st.ask;
    if ($('#psHudGotoBtn')) $('#psHudGotoBtn').dataset.goto = st.goto;
    if ($('#psHudGotoLbl')) $('#psHudGotoLbl').textContent = st.gotoLbl;
  }

  $$('.pspill').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.blur?.();
      if (studioAutoTour) {
        studioAutoTour = false;
        psAutoTourBtn?.classList.remove('on');
        if (psAutoTourBtn) psAutoTourBtn.textContent = '▶ Auto-Cartoon';
        clearInterval(studioTourTimer);
      }
      selectStudioStation(btn.dataset.st, true, false);
    });
  });

  psGagBoostBtn?.addEventListener('click', () => {
    userInteractedStudio = true;
    triggerComedyBoost();
  });

  psAutoTourBtn?.addEventListener('click', () => {
    studioAutoTour = !studioAutoTour;
    psAutoTourBtn.classList.toggle('on', studioAutoTour);
    psAutoTourBtn.textContent = studioAutoTour ? '⏸ Playing' : '▶ Auto-Cartoon';
    clearInterval(studioTourTimer);
    if (studioAutoTour) {
      userInteractedStudio = true;
      const nextIdx = (STUDIO_ORDER.indexOf(currentStudioKey) + 1) % STUDIO_ORDER.length;
      selectStudioStation(STUDIO_ORDER[nextIdx], true, false);
      studioTourTimer = setInterval(() => {
        const idx = (STUDIO_ORDER.indexOf(currentStudioKey) + 1) % STUDIO_ORDER.length;
        selectStudioStation(STUDIO_ORDER[idx], false, false);
        setTimeout(() => {
          if (studioAutoTour) triggerComedyBoost();
        }, 1700);
      }, 4200);
    }
  });

  psSoundBtn?.addEventListener('click', () => {
    studioSoundOn = !studioSoundOn;
    psSoundBtn.classList.toggle('on', studioSoundOn);
    psSoundBtn.textContent = studioSoundOn ? '🔊 SFX' : '🔇 Mute';
  });

  // 2-Bone Inverse Kinematics Solver (Computes natural Elbow/Knee joint in 2D!)
  function solveIK2(sx, sy, tx, ty, L1, L2, bendDir) {
    let dx = tx - sx;
    let dy = ty - sy;
    let d = Math.hypot(dx, dy);
    const maxR = (L1 + L2) * 0.995;
    const minR = Math.abs(L1 - L2) + 0.5;
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
      d = maxR;
    } else if (d < minR) {
      d = minR;
    }
    const baseAng = Math.atan2(dy, dx);
    const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
    const ang = baseAng + bendDir * Math.acos(cosA);
    return {
      jx: sx + Math.cos(ang) * L1,
      jy: sy + Math.sin(ang) * L1,
      ex: sx + dx,
      ey: sy + dy
    };
  }

  function findStationAtPct(xPct, yPct, pad = 0) {
    let best = null;
    let bestD = Infinity;
    for (const k of STUDIO_ORDER) {
      const s = STUDIO_STATIONS[k];
      const hw = s.hitW * 0.5 + pad;
      const hh = s.hitH * 0.5 + pad;
      if (Math.abs(xPct - s.objX) <= hw && Math.abs(yPct - s.objY) <= hh) {
        const d = Math.hypot(xPct - s.objX, yPct - s.objY);
        if (d < bestD) { bestD = d; best = k; }
      }
      // Also check near floor landing mark
      const fd = Math.hypot(xPct - s.actorX, yPct - (s.actorY - 8));
      if (fd <= 9 + pad && fd < bestD) {
        bestD = fd;
        best = k;
      }
    }
    return best;
  }

  const studioCanvas = $('#studioCartoonCanvas');
  const studioDiorama = $('#pstudioDiorama');
  if (!window.THREE && studioCanvas && studioDiorama) {
    const sctx = studioCanvas.getContext('2d');
    let sw = 640, sh = 360, stick = 0;

    const resizeStudioCanvas = () => {
      const rect = studioDiorama.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = rect.width;
      sh = rect.height;
      studioCanvas.width = Math.round(sw * dpr);
      studioCanvas.height = Math.round(sh * dpr);
      sctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeStudioCanvas();
    addEventListener('resize', resizeStudioCanvas, { passive: true });
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeStudioCanvas).observe(studioDiorama);
    }

    // Pointer / Touch Coordinates -> Percentage inside Studio Room
    function eventToRoomPct(e) {
      const rect = studioDiorama.getBoundingClientRect();
      const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100));
      const yPct = Math.max(22, Math.min(92, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100));
      return { xPct, yPct };
    }

    function isPointOnActor(xPct, yPct) {
      // Actor stands with feet at (actor.x, actor.y) and head extending ~26% upward
      const dx = Math.abs(xPct - actor.x);
      const dyTop = actor.y - yPct;
      return dx <= 8.5 && dyTop >= -3 && dyTop <= 31;
    }

    let dragOffsetY = 18; // Grab him right by his blazer collar!

    studioDiorama.addEventListener('pointerdown', (e) => {
      const { xPct, yPct } = eventToRoomPct(e);
      if (studioAutoTour) {
        studioAutoTour = false;
        psAutoTourBtn?.classList.remove('on');
        if (psAutoTourBtn) psAutoTourBtn.textContent = '▶ Auto-Cartoon';
        clearInterval(studioTourTimer);
      }

      if (isPointOnActor(xPct, yPct)) {
        // Grab & Pull Isayat like a real cartoon ragdoll!
        userInteractedStudio = true;
        studioTapHint?.classList.add('is-dimmed');
        actor.dragging = true;
        actor.mode = 'drag';
        dragOffsetY = Math.max(8, Math.min(26, actor.y - yPct));
        actor.dragQuip = DRAG_QUIPS[Math.floor(Math.random() * DRAG_QUIPS.length)];
        actor.hoverDropKey = findStationAtPct(actor.x, actor.y, 4);
        studioDiorama.classList.add('is-grabbing');
        studioDiorama.setPointerCapture?.(e.pointerId);
        playStudioSfx('grab');
        e.preventDefault();
        return;
      }

      // Clicked an object/station -> Run over with IK legs! Or if clicked active character area, fire Comedy Boost!
      const hitKey = findStationAtPct(xPct, yPct, 1.5);
      if (hitKey) {
        if (hitKey === currentStudioKey && actor.mode === 'perform') {
          triggerComedyBoost();
        } else {
          selectStudioStation(hitKey, true, false);
        }
      } else {
        // Clicked open wooden floor -> Run right to that spot on the floor!
        userInteractedStudio = true;
        actor.tx = Math.max(14, Math.min(86, xPct));
        actor.ty = Math.max(54, Math.min(87, yPct));
        actor.mode = 'run';
        playStudioSfx('drop');
      }
    });

    studioDiorama.addEventListener('pointermove', (e) => {
      const { xPct, yPct } = eventToRoomPct(e);
      if (actor.dragging) {
        const nextX = Math.max(10, Math.min(90, xPct));
        const nextY = Math.max(36, Math.min(92, yPct + dragOffsetY));
        const dvx = nextX - actor.x;
        actor.swingVel += -dvx * 0.055;
        if (Math.abs(dvx) > 0.25) actor.faceDir = dvx >= 0 ? 1 : -1;
        actor.x = nextX;
        actor.y = nextY;
        actor.hoverDropKey = findStationAtPct(actor.x, actor.y - 6, 5.5);
        return;
      }
      const onChar = isPointOnActor(xPct, yPct);
      const onObj = !onChar && Boolean(findStationAtPct(xPct, yPct, 1.5));
      studioDiorama.classList.toggle('is-hover-station', onObj);
    });

    const finishActorDrag = (e) => {
      if (!actor.dragging) return;
      actor.dragging = false;
      studioDiorama.classList.remove('is-grabbing');
      try { studioDiorama.releasePointerCapture?.(e.pointerId); } catch (_) {}

      const dropKey = findStationAtPct(actor.x, actor.y - 6, 6.5);
      playStudioSfx('drop');
      if (dropKey) {
        selectStudioStation(dropKey, true, true);
        // Fire an extra celebratory mini-boost when dropped onto a station!
        actor.boostTimer = 2.1;
      } else {
        // Clamp onto playable wooden floor & bounce!
        actor.y = Math.max(55, Math.min(86, actor.y));
        actor.tx = actor.x;
        actor.ty = actor.y;
        actor.mode = 'perform';
        actor.squashX = 1.25;
        actor.squashY = 0.75;
      }
      actor.hoverDropKey = null;
    };
    studioDiorama.addEventListener('pointerup', finishActorDrag);
    studioDiorama.addEventListener('pointercancel', finishActorDrag);

    // Optional WASD / Arrow Keys Game Controls when studio is focused
    const heldKeys = new Set();
    studioDiorama.addEventListener('keydown', (e) => {
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
        userInteractedStudio = true;
        if (k === ' ') {
          triggerComedyBoost();
        } else {
          heldKeys.add(k);
        }
      }
    });
    studioDiorama.addEventListener('keyup', (e) => heldKeys.delete(e.key.toLowerCase()));

    // 6 Colorful African Cichlid Fishes + 1 Cheeky Jumping Fish!
    const cichlidFishes = [
      { x: 34.0, y: 33.0, vx: 0.042, col: '#FBBF24', sz: 4.8, phase: 0.2 },
      { x: 38.6, y: 35.8, vx: -0.046, col: '#0EA5E9', sz: 5.0, phase: 1.5 },
      { x: 36.2, y: 31.6, vx: 0.036, col: '#FB7185', sz: 4.4, phase: 2.7 },
      { x: 40.2, y: 34.4, vx: -0.038, col: '#38BDF8', sz: 4.2, phase: 3.9 },
      { x: 35.2, y: 37.2, vx: 0.033, col: '#34D399', sz: 4.0, phase: 5.1 },
      { x: 37.4, y: 33.8, vx: -0.040, col: '#A855F7', sz: 4.1, phase: 4.2 }
    ];

    const pellets = [
      { x: 35.0, y: 27.5, spd: 0.11 },
      { x: 36.6, y: 29.8, spd: 0.13 },
      { x: 38.1, y: 26.2, spd: 0.10 },
      { x: 39.4, y: 31.0, spd: 0.12 }
    ];

    const hexAlpha = (hex, a) => {
      const n = parseInt(hex.replace('#', ''), 16);
      return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
    };

    function drawRoundedCapsule(ctx, x1, y1, x2, y2, thickness, color, shadowCol = null) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (shadowCol) {
        ctx.strokeStyle = shadowCol;
        ctx.lineWidth = thickness + 2.2;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }

    function drawSpeechBubble(ctx, cx, topY, text, accentCol) {
      const fontPx = Math.max(10, Math.min(13, Math.round(sw * 0.0185)));
      ctx.save();
      ctx.font = `800 ${fontPx}px "Plus Jakarta Sans", system-ui, sans-serif`;
      const padX = 11;
      const tw = ctx.measureText(text).width;
      const bw = Math.min(sw - 16, tw + padX * 2);
      const bh = fontPx + 13;
      const bx = Math.max(8, Math.min(sw - bw - 8, cx - bw * 0.5));
      const by = Math.max(8, topY - bh - 8);

      ctx.shadowColor = 'rgba(7, 40, 82, 0.18)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 999);
      else ctx.rect(bx, by, bw, bh);
      ctx.fill();

      // Tail triangle pointing at Isayat's head
      const tipX = Math.max(bx + 14, Math.min(bx + bw - 14, cx));
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(tipX - 6, by + bh - 1);
      ctx.lineTo(tipX + 6, by + bh - 1);
      ctx.lineTo(tipX, by + bh + 7);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = accentCol || '#0A61C9';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 999);
      else ctx.rect(bx, by, bw, bh);
      ctx.stroke();

      ctx.fillStyle = '#072852';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, bx + bw * 0.5, by + bh * 0.52, bw - 12);
      ctx.restore();
    }

    // Main 60fps Playable Cartoon Game Loop!
    const renderStudioGame = () => {
      const dt = 0.0167;
      stick += 0.055;

      // Update physics, WASD movement, running & spring squash/stretch
      if (heldKeys.size > 0 && !actor.dragging) {
        let kx = 0, ky = 0;
        if (heldKeys.has('a') || heldKeys.has('arrowleft')) kx -= 1;
        if (heldKeys.has('d') || heldKeys.has('arrowright')) kx += 1;
        if (heldKeys.has('w') || heldKeys.has('arrowup')) ky -= 1;
        if (heldKeys.has('s') || heldKeys.has('arrowdown')) ky += 1;
        if (kx !== 0 || ky !== 0) {
          actor.mode = 'run';
          if (kx !== 0) actor.faceDir = kx > 0 ? 1 : -1;
          actor.x = Math.max(13, Math.min(86, actor.x + kx * 0.55));
          actor.y = Math.max(54, Math.min(87, actor.y + ky * 0.42));
          actor.tx = actor.x;
          actor.ty = actor.y;
          const nearSt = findStationAtPct(actor.x, actor.y - 4, 3.0);
          if (nearSt && nearSt !== currentStudioKey) {
            currentStudioKey = nearSt;
            visitedStations.add(nearSt);
            $$('.pspill').forEach((b) => b.classList.toggle('on', b.dataset.st === nearSt));
            updateStudioScoreboard();
          }
        }
      } else if (actor.mode === 'run' && !actor.dragging) {
        const dx = actor.tx - actor.x;
        const dy = actor.ty - actor.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.75) {
          const spd = Math.min(dist, 0.85);
          actor.x += (dx / dist) * spd;
          actor.y += (dy / dist) * spd;
          if (Math.abs(dx) > 0.15) actor.faceDir = dx >= 0 ? 1 : -1;
          if (Math.floor(stick * 3) % 4 === 0 && studioFootPuffs.length < 14) {
            studioFootPuffs.push({ xPct: actor.x, yPct: actor.y + 0.5, r: 3.5, alpha: 0.45 });
          }
        } else {
          actor.x = actor.tx;
          actor.y = actor.ty;
          actor.mode = 'perform';
          const st = STUDIO_STATIONS[currentStudioKey];
          if (st) actor.faceDir = st.faceDir;
          actor.squashX = 1.16;
          actor.squashY = 0.85;
        }
      }

      // Spring-damper ragdoll pendulum + squash recovery
      actor.swingVel += -actor.swingAngle * 0.18;
      actor.swingVel *= 0.82;
      actor.swingAngle = Math.max(-0.62, Math.min(0.62, actor.swingAngle + actor.swingVel));
      actor.squashX += (1 - actor.squashX) * 0.18;
      actor.squashY += (1 - actor.squashY) * 0.18;

      if (actor.boostTimer > 0) actor.boostTimer = Math.max(0, actor.boostTimer - dt);
      actor.gagTimer += dt;
      actor.quipTimer += dt;
      if (actor.quipTimer > 3.6) {
        actor.quipTimer = 0;
        actor.quipIdx = (actor.quipIdx + 1) % 3;
      }
      actor.blinkTimer = (actor.blinkTimer + dt) % 3.8;

      if (sw > 20 && sh > 20) {
        sctx.clearRect(0, 0, sw, sh);
        const u = Math.max(0.52, sw / 680); // Responsive pixel unit scale
        const stActive = STUDIO_STATIONS[currentStudioKey] || STUDIO_STATIONS.aquarium;
        const isGagPeak = actor.boostTimer > 0 || (actor.gagTimer % 6.2 > 4.0);

        // ====================================================================
        // LAYER 1: INTERACTIVE MAGNETIC DROP-ZONES & FLOOR AURAS (ZERO NUMBERS!)
        // ====================================================================
        for (const k of STUDIO_ORDER) {
          const st = STUDIO_STATIONS[k];
          const cx = (st.auraX / 100) * sw;
          const cy = (st.auraY / 100) * sh;
          const isDropHover = actor.dragging && actor.hoverDropKey === k;
          const isAct = !actor.dragging && k === currentStudioKey;
          const pulse = 0.5 + 0.5 * Math.sin(stick * (isDropHover ? 4.5 : isAct ? 2.4 : 1.4) + STUDIO_ORDER.indexOf(k));
          const rx = sw * (isDropHover ? 0.068 : isAct ? 0.052 : 0.035) * (0.94 + pulse * 0.15);
          const ry = rx * 0.45;

          sctx.save();
          if (isDropHover) {
            sctx.fillStyle = hexAlpha(st.color, 0.22);
            sctx.beginPath();
            sctx.ellipse(cx, cy, rx * 1.12, ry * 1.12, 0, 0, Math.PI * 2);
            sctx.fill();
          }
          sctx.beginPath();
          sctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          sctx.strokeStyle = hexAlpha(st.color, isDropHover ? 0.95 : isAct ? 0.65 : 0.30 + pulse * 0.15);
          sctx.lineWidth = isDropHover ? 3.2 : isAct ? 2.2 : 1.4;
          if (isDropHover) sctx.setLineDash([6, 4]);
          sctx.stroke();
          sctx.restore();

          if (isDropHover) {
            drawSpeechBubble(sctx, (st.objX / 100) * sw, (st.objY / 100) * sh - 26 * u, st.dropText, st.color);
          }
        }

        // ====================================================================
        // LAYER 2: LIVING CICHLID AQUARIUM + CHEEKY JUMPING FISH COMEDY GAG!
        // ====================================================================
        for (let i = 0; i < cichlidFishes.length; i++) {
          const f = cichlidFishes[i];
          const feeding = currentStudioKey === 'aquarium' && actor.mode === 'perform';
          f.x += f.vx * (feeding ? 2.1 : 1.0);
          if (f.x > 41.3) { f.x = 41.3; f.vx = -Math.abs(f.vx); }
          if (f.x < 32.8) { f.x = 32.8; f.vx = Math.abs(f.vx); }

          let jumpOffset = 0;
          let jumpRot = 0;
          // Fish #0 performs a hilarious dolphin-flip jump out of the tank during aquarium gag!
          if (i === 0 && feeding && isGagPeak) {
            const jp = ((stick * 0.85) % 1);
            jumpOffset = -Math.sin(jp * Math.PI) * 10.5;
            jumpRot = jp * Math.PI * 2;
          }
          const targetY = feeding ? 31.0 + (i % 3) * 1.5 : 32.0 + (i % 4) * 1.5;
          f.y += (targetY - f.y) * 0.04 + Math.sin(stick * 1.8 + f.phase) * 0.06;

          const fx = (f.x / 100) * sw;
          const fy = ((f.y + jumpOffset) / 100) * sh;
          const dir = f.vx >= 0 ? 1 : -1;

          sctx.save();
          sctx.translate(fx, fy);
          if (jumpRot) sctx.rotate(jumpRot * dir);
          sctx.scale(dir * u, u);
          sctx.fillStyle = f.col;
          sctx.beginPath();
          sctx.ellipse(0, 0, f.sz * 1.38, f.sz * 0.80, 0, 0, Math.PI * 2);
          sctx.fill();
          const wag = Math.sin(stick * 5.5 + f.phase) * 2.4;
          sctx.beginPath();
          sctx.moveTo(-f.sz * 1.1, 0);
          sctx.lineTo(-f.sz * 2.1, -f.sz * 0.75 + wag);
          sctx.lineTo(-f.sz * 2.1, f.sz * 0.75 + wag);
          sctx.closePath();
          sctx.fill();
          // Cute cartoon fish eye
          sctx.fillStyle = '#FFFFFF';
          sctx.beginPath();
          sctx.arc(f.sz * 0.65, -f.sz * 0.18, 1.4, 0, Math.PI * 2);
          sctx.fill();
          sctx.fillStyle = '#0F172A';
          sctx.beginPath();
          sctx.arc(f.sz * 0.75, -f.sz * 0.18, 0.8, 0, Math.PI * 2);
          sctx.fill();
          sctx.restore();
        }

        for (let b = 0; b < 5; b++) {
          const bx = ((33.5 + b * 1.8) / 100) * sw;
          const prog = ((stick * 0.35 + b * 0.23) % 1);
          const by = ((39.4 - prog * 10.4) / 100) * sh;
          sctx.fillStyle = `rgba(255,255,255,${(1 - prog) * 0.78})`;
          sctx.beginPath();
          sctx.arc(bx, by, (1.8 + (b % 2)) * u, 0, Math.PI * 2);
          sctx.fill();
        }

        // ====================================================================
        // LAYER 3: STATION ENVIRONMENTAL VFX & COMEDY PROPS BEHIND/ON FURNITURE
        // ====================================================================
        if (actor.mode === 'perform') {
          if (currentStudioKey === 'piano') {
            // Neon Dancing Piano Keys + Overdrive Smoke & Fire Sparks!
            for (let k = 0; k < 9; k++) {
              const hit = Math.sin(stick * (isGagPeak ? 9.5 : 4.8) + k * 1.4) > 0.1;
              if (hit) {
                const kx = ((19.6 + k * 1.18) / 100) * sw;
                const ky = ((52.6 - k * 0.50) / 100) * sh;
                sctx.fillStyle = ['#22B8CF', '#F59E0B', '#EC4899'][k % 3];
                sctx.beginPath();
                sctx.arc(kx, ky, (isGagPeak ? 4.8 : 3.4) * u, 0, Math.PI * 2);
                sctx.fill();
              }
            }
            if (isGagPeak) {
              // Hilarious smoking keyboard steam clouds!
              for (let s = 0; s < 5; s++) {
                const prog = (stick * 0.55 + s * 0.2) % 1;
                const sx = ((21 + s * 2.1 + Math.sin(stick * 3 + s) * 1.2) / 100) * sw;
                const sy = ((48 - prog * 16) / 100) * sh;
                sctx.fillStyle = `rgba(255,255,255,${(1 - prog) * 0.78})`;
                sctx.beginPath();
                sctx.arc(sx, sy, (5 + prog * 9) * u, 0, Math.PI * 2);
                sctx.fill();
              }
            }
            const notes = ['♪', '♫', '♬', isGagPeak ? '🔥' : '♩'];
            sctx.font = `800 ${Math.round(15 * u)}px sans-serif`;
            for (let n = 0; n < 4; n++) {
              const prog = (stick * 0.35 + n * 0.25) % 1;
              const nx = ((19 + n * 3.0 + Math.sin(stick * 2 + n) * 1.8) / 100) * sw;
              const ny = ((44 - prog * 21) / 100) * sh;
              sctx.fillStyle = hexAlpha(n % 2 ? '#0A61C9' : '#D83F87', (1 - prog) * 0.95);
              sctx.fillText(notes[n], nx, ny);
            }
          } else if (currentStudioKey === 'guitar') {
            // Concert Stage Laser Spotlight Cones + Acoustic Soundwaves!
            if (isGagPeak) {
              for (let b = 0; b < 2; b++) {
                const lx = ((14 + b * 12) / 100) * sw;
                const sway = Math.sin(stick * 2.2 + b * 2) * 32 * u;
                const lg = sctx.createLinearGradient(lx, 0, lx + sway, sh * 0.82);
                lg.addColorStop(0, b === 0 ? 'rgba(245,158,11,0.28)' : 'rgba(216,63,135,0.26)');
                lg.addColorStop(1, 'rgba(245,158,11,0)');
                sctx.fillStyle = lg;
                sctx.beginPath();
                sctx.moveTo(lx - 6 * u, 0);
                sctx.lineTo(lx + 6 * u, 0);
                sctx.lineTo(lx + sway + 48 * u, sh * 0.82);
                sctx.lineTo(lx + sway - 48 * u, sh * 0.82);
                sctx.closePath();
                sctx.fill();
              }
            }
            const notes = ['🎸', '♪', '♫', isGagPeak ? '⚡' : '♬'];
            sctx.font = `800 ${Math.round(15 * u)}px sans-serif`;
            for (let n = 0; n < 4; n++) {
              const prog = (stick * 0.42 + n * 0.25) % 1;
              const nx = ((13 + n * 3.4 + Math.cos(stick * 2.2 + n) * 1.8) / 100) * sw;
              const ny = ((52 - prog * 22) / 100) * sh;
              sctx.fillStyle = hexAlpha(n % 2 ? '#D99B26' : '#0A61C9', (1 - prog) * 0.95);
              sctx.fillText(notes[n], nx, ny);
            }
          } else if (currentStudioKey === 'whiteboard') {
            // Live Self-Drawing Strategy Flowchart on Whiteboard + Office Trash Bin 3-Pointer!
            const wbx = (58.6 / 100) * sw, wby = (29.5 / 100) * sh;
            const drawProg = (stick * 0.45) % 1;
            sctx.save();
            sctx.strokeStyle = '#4F46E5';
            sctx.lineWidth = 2.2 * u;
            sctx.beginPath();
            sctx.moveTo(wbx, wby + 16 * u);
            sctx.lineTo(wbx + 22 * u * Math.min(1, drawProg * 2), wby + 4 * u);
            if (drawProg > 0.5) {
              sctx.lineTo(wbx + 46 * u * Math.min(1, (drawProg - 0.5) * 2 + 0.5), wby - 8 * u);
            }
            sctx.stroke();
            sctx.fillStyle = '#059669';
            sctx.font = `800 ${Math.round(10 * u)}px "JetBrains Mono", monospace`;
            sctx.fillText('90% ROI↗', wbx + 18 * u, wby + 24 * u);

            // Cartoon Trash Bin on floor at (69.5%, 60%) for the 3-Point Crumpled Paper Shot!
            const binX = (69.5 / 100) * sw, binY = (59.5 / 100) * sh;
            sctx.fillStyle = '#475569';
            sctx.beginPath();
            sctx.moveTo(binX - 9 * u, binY - 14 * u);
            sctx.lineTo(binX + 9 * u, binY - 14 * u);
            sctx.lineTo(binX + 6.5 * u, binY);
            sctx.lineTo(binX - 6.5 * u, binY);
            sctx.closePath();
            sctx.fill();
            sctx.strokeStyle = '#CBD5E1';
            sctx.lineWidth = 1.6 * u;
            sctx.strokeRect(binX - 9.5 * u, binY - 15 * u, 19 * u, 2.5 * u);

            if (isGagPeak) {
              // Parabolic 3-Pointer Crumpled "Boring Ad" Paper Ball Arc into Trash Bin!
              const shotT = (stick * 0.65) % 1;
              const startX = (actor.x / 100) * sw + 14 * u;
              const startY = (actor.y / 100) * sh - 56 * u;
              const px = startX + (binX - startX) * shotT;
              const py = startY + (binY - 12 * u - startY) * shotT - Math.sin(shotT * Math.PI) * 52 * u;
              sctx.strokeStyle = 'rgba(245,158,11,0.45)';
              sctx.setLineDash([3, 3]);
              sctx.beginPath();
              sctx.moveTo(startX, startY);
              sctx.quadraticCurveTo((startX + binX) * 0.5, Math.min(startY, binY) - 72 * u, binX, binY - 12 * u);
              sctx.stroke();
              sctx.setLineDash([]);

              sctx.fillStyle = '#FFFFFF';
              sctx.strokeStyle = '#64748B';
              sctx.lineWidth = 1.4 * u;
              sctx.beginPath();
              sctx.arc(px, py, 5.2 * u, 0, Math.PI * 2);
              sctx.fill();
              sctx.stroke();
              if (shotT > 0.86) {
                sctx.fillStyle = '#F59E0B';
                sctx.font = `900 ${Math.round(11 * u)}px sans-serif`;
                sctx.fillText('SWISH! 🏀', binX - 18 * u, binY - 22 * u);
              }
            }
            sctx.restore();
          } else if (currentStudioKey === 'aquarium') {
            // Falling Golden Fish Pellets + Cheeky Splash Droplets!
            sctx.fillStyle = '#D97706';
            for (const p of pellets) {
              p.y += p.spd;
              if (p.y > 37.5) p.y = 26.5;
              sctx.beginPath();
              sctx.arc((p.x / 100) * sw, (p.y / 100) * sh, 2.3 * u, 0, Math.PI * 2);
              sctx.fill();
            }
            if (isGagPeak) {
              // Cartoon water splash arcs spraying from tank toward Isayat!
              sctx.fillStyle = '#38BDF8';
              for (let d = 0; d < 6; d++) {
                const sp = (stick * 0.9 + d * 0.16) % 1;
                const wx = ((35.5 - sp * 5.2) / 100) * sw;
                const wy = ((30.5 + sp * 11 - Math.sin(sp * Math.PI) * 7) / 100) * sh;
                sctx.beginPath();
                sctx.arc(wx, wy, 2.8 * u, 0, Math.PI * 2);
                sctx.fill();
              }
            }
          } else if (currentStudioKey === 'camera') {
            // Sweeping Golden Cinema Spotlight Cone + 4K REC Viewfinder Frame
            const camX = (37.4 / 100) * sw, camY = (58.5 / 100) * sh;
            const pan = Math.sin(stick * 1.4) * 18 * u;
            const cg = sctx.createLinearGradient(camX, camY, camX - 95 * u, camY + 35 * u + pan);
            cg.addColorStop(0, 'rgba(251,191,36,0.34)');
            cg.addColorStop(1, 'rgba(251,191,36,0)');
            sctx.fillStyle = cg;
            sctx.beginPath();
            sctx.moveTo(camX, camY);
            sctx.lineTo(camX - 105 * u, camY - 12 * u + pan);
            sctx.lineTo(camX - 95 * u, camY + 48 * u + pan);
            sctx.closePath();
            sctx.fill();

            sctx.strokeStyle = 'rgba(216,63,135,0.88)';
            sctx.lineWidth = 1.8 * u;
            sctx.strokeRect(camX - 34 * u, camY - 22 * u, 52 * u, 34 * u);
            if (Math.sin(stick * 3.5) > -0.2) {
              sctx.fillStyle = '#EF4444';
              sctx.beginPath();
              sctx.arc(camX - 26 * u, camY - 14 * u, 3.2 * u, 0, Math.PI * 2);
              sctx.fill();
              sctx.fillStyle = '#EF4444';
              sctx.font = `800 ${Math.round(8.5 * u)}px monospace`;
              sctx.fillText('REC 4K', camX - 20 * u, camY - 11 * u);
            }
            if (cameraFlashAlpha > 0.01) {
              sctx.fillStyle = `rgba(255,255,255,${cameraFlashAlpha})`;
              sctx.fillRect(0, 0, sw, sh);
              cameraFlashAlpha *= 0.85;
            }
          } else if (currentStudioKey === 'editing') {
            // Holographic Multi-Track NLE Video Timeline + Flying Speed Keycaps!
            const tx = (60.2 / 100) * sw, ty = (54.5 / 100) * sh;
            const tw = 88 * u, th = 32 * u;
            sctx.fillStyle = 'rgba(11, 30, 54, 0.86)';
            sctx.beginPath();
            if (sctx.roundRect) sctx.roundRect(tx, ty, tw, th, 7 * u);
            else sctx.rect(tx, ty, tw, th);
            sctx.fill();
            const tCols = ['#22B8CF', '#EC4899', '#F59E0B'];
            for (let r = 0; r < 3; r++) {
              sctx.fillStyle = tCols[r];
              const bw = tw * (0.45 + 0.42 * Math.abs(Math.sin(stick * (isGagPeak ? 4 : 1.5) + r)));
              sctx.fillRect(tx + 5 * u, ty + (5 + r * 8.5) * u, bw, 5.5 * u);
            }
            const phX = tx + 5 * u + ((stick * (isGagPeak ? 1.1 : 0.4)) % 1) * (tw - 10 * u);
            sctx.strokeStyle = '#FFFFFF';
            sctx.lineWidth = 1.8 * u;
            sctx.beginPath();
            sctx.moveTo(phX, ty + 2 * u);
            sctx.lineTo(phX, ty + th - 2 * u);
            sctx.stroke();
          } else if (currentStudioKey === 'bidesk') {
            // Rising 3D Power BI Bars + Roof-Smashing Green Profit Arrow & Raining Golden Coins!
            const dx = (74.8 / 100) * sw, dy = (38.5 / 100) * sh;
            const bCols = ['#0A61C9', '#0E94B2', '#10B981', '#F59E0B'];
            for (let b = 0; b < 4; b++) {
              const bh = (14 + (isGagPeak ? 26 : 16) * Math.abs(Math.sin(stick * 2 + b * 0.8))) * u;
              sctx.fillStyle = bCols[b];
              sctx.fillRect(dx + b * 12 * u, dy - bh, 8.5 * u, bh);
            }
            if (isGagPeak) {
              // Neon-green ROI arrow smashing right up to the ceiling + raining gold coins!
              const arrowTop = Math.max(10 * u, dy - 78 * u - Math.sin(stick * 4) * 8 * u);
              sctx.strokeStyle = '#10B981';
              sctx.lineWidth = 3.6 * u;
              sctx.beginPath();
              sctx.moveTo(dx - 2 * u, dy - 6 * u);
              sctx.lineTo(dx + 20 * u, dy - 26 * u);
              sctx.lineTo(dx + 44 * u, arrowTop);
              sctx.stroke();
              // Cartoon roof-crack burst at arrow tip
              sctx.fillStyle = '#F59E0B';
              sctx.font = `900 ${Math.round(13 * u)}px sans-serif`;
              sctx.fillText('💥 +48.3%!!', dx + 18 * u, arrowTop + 4 * u);
              for (let c = 0; c < 5; c++) {
                const cp = (stick * 0.55 + c * 0.2) % 1;
                const cx = dx + (c * 13 - 6) * u;
                const cy = arrowTop + cp * 58 * u;
                sctx.fillStyle = '#FBBF24';
                sctx.strokeStyle = '#B45309';
                sctx.lineWidth = 1.2 * u;
                sctx.beginPath();
                sctx.arc(cx, cy, 4.5 * u, 0, Math.PI * 2);
                sctx.fill();
                sctx.stroke();
              }
            }
          }
        }

        // ====================================================================
        // LAYER 4: FULL 60FPS MULTI-LIMB RIGGED CARTOON ISAYAT + RAGDOLL PHYSICS!
        // ====================================================================
        const footX = (actor.x / 100) * sw;
        const footY = (actor.y / 100) * sh;

        // Ground shadow (shrinks & stays on wooden floor when Isayat is pulled up into the air!)
        const floorShadowY = actor.dragging ? Math.min(sh * 0.88, footY + 34 * u) : footY;
        const shadowScale = actor.dragging ? 0.62 : 1.0;
        sctx.fillStyle = 'rgba(12, 36, 68, 0.26)';
        sctx.beginPath();
        sctx.ellipse(footX, floorShadowY, 22 * u * shadowScale, 7.5 * u * shadowScale, 0, 0, Math.PI * 2);
        sctx.fill();

        // Footstep dust clouds
        for (let i = studioFootPuffs.length - 1; i >= 0; i--) {
          const fp = studioFootPuffs[i];
          fp.r += 0.4;
          fp.alpha *= 0.89;
          if (fp.alpha < 0.03) { studioFootPuffs.splice(i, 1); continue; }
          sctx.fillStyle = `rgba(14, 148, 178, ${fp.alpha})`;
          sctx.beginPath();
          sctx.arc((fp.xPct / 100) * sw, (fp.yPct / 100) * sh, fp.r * u, 0, Math.PI * 2);
          sctx.fill();
        }

        // Build Skeletal Joint Targets in Local Character Space (Origin 0,0 = Ground between feet)
        sctx.save();
        sctx.translate(footX, footY);
        if (actor.dragging) {
          // Pivot pendulum swing around his blazer collar when dragged!
          sctx.translate(0, -68 * u);
          sctx.rotate(actor.swingAngle);
          sctx.translate(0, 68 * u);
        }
        sctx.scale(actor.squashX, actor.squashY);

        const dir = actor.faceDir;
        let hipY = -36 * u;
        let torsoLean = 0;
        let headBobY = 0;
        let headTilt = 0;

        // Default Foot & Hand IK Targets (in local space)
        let lFoot = { x: -8 * u, y: -2 * u };
        let rFoot = { x: 8 * u, y: -2 * u };
        let lHand = { x: -18 * u, y: -44 * u };
        let rHand = { x: 18 * u, y: -44 * u };

        if (actor.mode === 'drag') {
          // HILARIOUS DANGLING RAGDOLL BICYCLE-KICK & FLAILING ARMS!
          hipY = -38 * u;
          headTilt = -actor.swingAngle * 0.5 + Math.sin(stick * 6) * 0.12;
          lFoot = { x: (-11 + Math.sin(stick * 9) * 9) * u, y: (-4 + Math.cos(stick * 9) * 8) * u };
          rFoot = { x: (11 - Math.sin(stick * 9) * 9) * u, y: (-4 - Math.cos(stick * 9) * 8) * u };
          lHand = { x: (-25 + Math.sin(stick * 8) * 6) * u, y: (-76 + Math.cos(stick * 7) * 9) * u };
          rHand = { x: (25 + Math.cos(stick * 8) * 6) * u, y: (-76 + Math.sin(stick * 7) * 9) * u };
        } else if (actor.mode === 'run') {
          // FULL 60FPS CARTOON RUN STRIDE CYCLE!
          const ph = stick * 5.2;
          const bounce = Math.abs(Math.sin(ph)) * 6.5 * u;
          hipY = -36 * u - bounce;
          torsoLean = dir * 0.14;
          headBobY = -bounce * 0.35;
          lFoot = { x: (-4 + Math.sin(ph) * 16 * dir) * u, y: (-2 - Math.max(0, Math.cos(ph)) * 10) * u };
          rFoot = { x: (4 - Math.sin(ph) * 16 * dir) * u, y: (-2 - Math.max(0, -Math.cos(ph)) * 10) * u };
          lHand = { x: (-6 - Math.sin(ph) * 18 * dir) * u, y: (-46 - Math.abs(Math.cos(ph)) * 8) * u };
          rHand = { x: (6 + Math.sin(ph) * 18 * dir) * u, y: (-46 - Math.abs(Math.sin(ph)) * 8) * u };
        } else {
          // 7 STATION-SPECIFIC ARTICULATED MULTI-LIMB CARTOON PERFORMANCES!
          const spd = isGagPeak ? 2.1 : 1.0;
          if (currentStudioKey === 'piano') {
            const groove = Math.abs(Math.sin(stick * 2.6 * spd)) * 4 * u;
            hipY = -34 * u + groove;
            torsoLean = -0.10;
            headTilt = Math.sin(stick * 1.8 * spd) * 0.16;
            lHand = {
              x: (-24 + Math.sin(stick * 3.5 * spd) * 7) * u,
              y: (-49 + Math.sin(stick * 9.5 * spd) * 7.5) * u
            };
            rHand = {
              x: (-8 + Math.cos(stick * 3.2 * spd) * 8) * u,
              y: (-51 + Math.cos(stick * 10.5 * spd) * 8.0) * u
            };
          } else if (currentStudioKey === 'guitar') {
            const rockKnee = isGagPeak ? 6 * u : Math.abs(Math.sin(stick * 2.8)) * 3.5 * u;
            hipY = -34 * u + rockKnee;
            torsoLean = isGagPeak ? -0.22 : Math.sin(stick * 2.2) * 0.08;
            headTilt = Math.sin(stick * 3.6 * spd) * 0.18;
            lFoot = { x: -13 * u, y: -2 * u };
            rFoot = { x: 13 * u, y: -2 * u };
            // Left hand frets guitar neck (extended right); Right hand strums up & down across strings!
            rHand = {
              x: (24 + Math.sin(stick * 2.1) * 4) * u,
              y: (-58 - Math.sin(stick * 2.1) * 3) * u
            };
            lHand = {
              x: (-4 + Math.sin(stick * 7.5 * spd) * 3) * u,
              y: (-46 + Math.sin(stick * 7.5 * spd) * 9.5) * u
            };
          } else if (currentStudioKey === 'whiteboard') {
            const eurekaJump = isGagPeak ? Math.max(0, Math.sin(stick * 3.2)) * 11 * u : 0;
            hipY = -36 * u - eurekaJump;
            lFoot.y = -2 * u - eurekaJump;
            rFoot.y = -2 * u - eurekaJump;
            headTilt = Math.sin(stick * 2) * 0.10;
            // Left hand holds strategy pad; Right hand sketches vigorously on the whiteboard!
            lHand = { x: -16 * u, y: -48 * u - eurekaJump };
            rHand = isGagPeak
              ? { x: (20 + Math.cos(stick * 4) * 9) * u, y: (-78 + Math.sin(stick * 4) * 8) * u - eurekaJump }
              : { x: (24 + Math.sin(stick * 3.4) * 7) * u, y: (-68 + Math.cos(stick * 4.6) * 8) * u };
          } else if (currentStudioKey === 'aquarium') {
            const startle = isGagPeak ? -0.16 : 0.06;
            torsoLean = startle;
            headTilt = isGagPeak ? -0.18 : 0.10;
            // Left hand holds pellet jar (or wipes splashed glasses during gag!); Right hand shakes food over tank
            lHand = isGagPeak
              ? { x: (-8 + Math.sin(stick * 7) * 5) * u, y: -82 * u }
              : { x: -12 * u, y: -48 * u };
            rHand = {
              x: (23 + Math.sin(stick * 6) * 2.5) * u,
              y: (-66 + Math.abs(Math.sin(stick * 8)) * 5.5) * u
            };
          } else if (currentStudioKey === 'camera') {
            hipY = -35 * u;
            torsoLean = -0.06;
            headTilt = Math.sin(stick * 1.4) * 0.08;
            if (isGagPeak) {
              // Holding megaphone up to mouth!
              lHand = { x: -20 * u, y: -74 * u };
              rHand = { x: 18 * u, y: -62 * u };
            } else {
              // Snapping Hollywood clapperboard / panning tripod handles!
              lHand = { x: -23 * u, y: (-58 + Math.sin(stick * 3) * 3) * u };
              rHand = { x: -11 * u, y: (-54 - Math.sin(stick * 3) * 3) * u };
            }
          } else if (currentStudioKey === 'editing') {
            hipY = -34 * u + Math.abs(Math.sin(stick * 3.5)) * 2.5 * u;
            headTilt = Math.sin(stick * 4.2) * 0.12;
            // Blur-typing hands + periodic Nescafé Turbo Sip!
            lHand = { x: (6 + Math.sin(stick * 12) * 3) * u, y: (-47 + Math.sin(stick * 14) * 4.5) * u };
            rHand = isGagPeak
              ? { x: 14 * u, y: -76 * u } // Sipping red coffee mug!
              : { x: (19 + Math.cos(stick * 12) * 3) * u, y: (-47 + Math.cos(stick * 15) * 4.5) * u };
          } else if (currentStudioKey === 'bidesk') {
            hipY = -36 * u - (isGagPeak ? Math.abs(Math.sin(stick * 4)) * 7 * u : 0);
            headTilt = Math.sin(stick * 1.8) * 0.09;
            if (isGagPeak) {
              // Both arms raised in Touchdown ROI Victory!
              lHand = { x: -22 * u, y: (-82 + Math.sin(stick * 6) * 5) * u };
              rHand = { x: 22 * u, y: (-82 - Math.sin(stick * 6) * 5) * u };
            } else {
              lHand = { x: -16 * u, y: -52 * u };
              rHand = { x: (25 + Math.sin(stick * 2.2) * 4) * u, y: (-64 + Math.cos(stick * 2.6) * 6) * u };
            }
          }
        }

        const shoulderCenterX = Math.sin(torsoLean) * 26 * u;
        const shoulderCenterY = hipY - Math.cos(torsoLean) * 27 * u;

        // ---- 4A. ARTICULATED IK LEGS & BROWN LEATHER OXFORD SHOES ----
        const legL1 = 18 * u, legL2 = 18 * u;
        const lKnee = solveIK2(-6.5 * u, hipY, lFoot.x, lFoot.y - 3 * u, legL1, legL2, dir >= 0 ? 1 : -1);
        const rKnee = solveIK2(6.5 * u, hipY, rFoot.x, rFoot.y - 3 * u, legL1, legL2, dir >= 0 ? 1 : -1);

        for (const [hx, leg, foot, shade] of [
          [-6.5 * u, lKnee, lFoot, '#164A8A'],
          [6.5 * u, rKnee, rFoot, '#1E5BB0']
        ]) {
          drawRoundedCapsule(sctx, hx, hipY, leg.jx, leg.jy, 8.2 * u, shade, '#0C2D59');
          drawRoundedCapsule(sctx, leg.jx, leg.jy, leg.ex, leg.ey, 7.2 * u, shade, '#0C2D59');
          // Polished Brown Leather Oxford Shoe
          sctx.save();
          sctx.translate(foot.x + dir * 2.2 * u, foot.y - 1.5 * u);
          sctx.fillStyle = '#8B4513';
          sctx.strokeStyle = '#3E1C05';
          sctx.lineWidth = 1.4 * u;
          sctx.beginPath();
          sctx.ellipse(0, 0, 7.2 * u, 3.8 * u, 0, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();
          sctx.restore();
        }

        // ---- 4B. TAILORED ROYAL AZURE BLAZER TORSO, WHITE SHIRT & PHYSICS CYAN TIE ----
        sctx.save();
        sctx.translate(0, hipY);
        sctx.rotate(torsoLean);

        // Blazer body
        const suitGrad = sctx.createLinearGradient(-15 * u, -30 * u, 15 * u, 4 * u);
        suitGrad.addColorStop(0, '#276BC7');
        suitGrad.addColorStop(1, '#154788');
        sctx.fillStyle = suitGrad;
        sctx.strokeStyle = '#0B2B56';
        sctx.lineWidth = 1.6 * u;
        sctx.beginPath();
        if (sctx.roundRect) sctx.roundRect(-14.5 * u, -29 * u, 29 * u, 32 * u, 8 * u);
        else sctx.rect(-14.5 * u, -29 * u, 29 * u, 32 * u);
        sctx.fill();
        sctx.stroke();

        // Crisp White Dress Shirt V-Neck
        sctx.fillStyle = '#F8FAFC';
        sctx.beginPath();
        sctx.moveTo(-6.5 * u, -28.5 * u);
        sctx.lineTo(6.5 * u, -28.5 * u);
        sctx.lineTo(0, -11 * u);
        sctx.closePath();
        sctx.fill();

        // Dynamic Physics-Swinging Cyan Silk Tie (flips up comically when dragged!)
        sctx.save();
        sctx.translate(0, -26.5 * u);
        const tieFlip = actor.dragging ? Math.PI * 0.78 + Math.sin(stick * 10) * 0.25 : -actor.swingAngle * 1.4 + Math.sin(stick * 3) * 0.06;
        sctx.rotate(tieFlip);
        sctx.fillStyle = '#22B8CF';
        sctx.beginPath();
        sctx.moveTo(-2.4 * u, 0);
        sctx.lineTo(2.4 * u, 0);
        sctx.lineTo(3.4 * u, 14 * u);
        sctx.lineTo(0, 18.5 * u);
        sctx.lineTo(-3.4 * u, 14 * u);
        sctx.closePath();
        sctx.fill();
        sctx.restore();

        // Brown Leather Belt & Gold Buckle
        sctx.fillStyle = '#6D3611';
        sctx.fillRect(-13 * u, -1 * u, 26 * u, 3.2 * u);
        sctx.fillStyle = '#FBBF24';
        sctx.fillRect(-2.5 * u, -1.2 * u, 5 * u, 3.6 * u);
        sctx.restore();

        // ---- 4C. BACK ARM + BODY-MOUNTED GUITAR (if playing guitar) + FRONT ARM ----
        const armL1 = 15.5 * u, armL2 = 15.5 * u;
        const lShX = shoulderCenterX - 13 * u, lShY = shoulderCenterY + 3 * u;
        const rShX = shoulderCenterX + 13 * u, rShY = shoulderCenterY + 3 * u;
        const lArm = solveIK2(lShX, lShY, lHand.x, lHand.y, armL1, armL2, -1);
        const rArm = solveIK2(rShX, rShY, rHand.x, rHand.y, armL1, armL2, 1);

        const drawCartoonArm = (shX, shY, arm, sleeveCol) => {
          drawRoundedCapsule(sctx, shX, shY, arm.jx, arm.jy, 7.2 * u, sleeveCol, '#0B2B56');
          drawRoundedCapsule(sctx, arm.jx, arm.jy, arm.ex, arm.ey, 6.4 * u, sleeveCol, '#0B2B56');
          // White shirt cuff
          sctx.fillStyle = '#FFFFFF';
          sctx.beginPath();
          sctx.arc(arm.ex, arm.ey, 3.6 * u, 0, Math.PI * 2);
          sctx.fill();
          // Expressive 3D Cartoon Hand
          sctx.fillStyle = '#C98A63';
          sctx.strokeStyle = '#7C4A2D';
          sctx.lineWidth = 1.2 * u;
          sctx.beginPath();
          sctx.arc(arm.ex, arm.ey, 4.4 * u, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();

          // Multi-hand cartoon motion-blur streaks during Piano/Editing Overdrive!
          if (actor.mode === 'perform' && isGagPeak && (currentStudioKey === 'piano' || currentStudioKey === 'editing')) {
            sctx.fillStyle = 'rgba(201, 138, 99, 0.36)';
            sctx.beginPath();
            sctx.arc(arm.ex - 4 * u, arm.ey - 6 * u, 4.2 * u, 0, Math.PI * 2);
            sctx.arc(arm.ex + 4 * u, arm.ey + 5 * u, 4.2 * u, 0, Math.PI * 2);
            sctx.fill();
          }
        };

        // If playing Guitar: draw right arm (fretting neck) -> strapped Acoustic Guitar -> left arm (strumming strings!)
        if (actor.mode === 'perform' && currentStudioKey === 'guitar') {
          drawCartoonArm(rShX, rShY, rArm, '#1B559E');

          // Strapped Spruce Acoustic-Electric Guitar with Vibrating Strings!
          sctx.save();
          sctx.translate(shoulderCenterX + 2 * u, hipY - 12 * u);
          sctx.rotate(-0.28 + Math.sin(stick * 3.5) * 0.05);
          // Guitar neck & headstock
          sctx.fillStyle = '#5C2D0C';
          sctx.fillRect(8 * u, -4.2 * u, 28 * u, 5.2 * u);
          sctx.fillStyle = '#3B1A06';
          sctx.fillRect(35 * u, -5.4 * u, 7 * u, 7.6 * u);
          // Spruce figure-8 acoustic body
          sctx.fillStyle = '#D99B38';
          sctx.strokeStyle = '#6B3410';
          sctx.lineWidth = 1.8 * u;
          sctx.beginPath();
          sctx.ellipse(-6 * u, 0, 12 * u, 10.5 * u, 0, 0, Math.PI * 2);
          sctx.ellipse(5 * u, -0.5 * u, 9 * u, 8.2 * u, 0, 0, Math.PI * 2);
          sctx.fill();
          sctx.stroke();
          // Soundhole & bridge
          sctx.fillStyle = '#2B1406';
          sctx.beginPath();
          sctx.arc(1 * u, -0.5 * u, 4.2 * u, 0, Math.PI * 2);
          sctx.fill();
          sctx.fillStyle = '#4A2108';
          sctx.fillRect(-11 * u, -4.5 * u, 2.6 * u, 8.5 * u);
          // Vibrating strings!
          sctx.strokeStyle = 'rgba(255,255,255,0.85)';
          sctx.lineWidth = 0.8 * u;
          for (let stIdx = -1; stIdx <= 1; stIdx++) {
            const vib = Math.sin(stick * 18 + stIdx) * (isGagPeak ? 2.2 : 1.1) * u;
            sctx.beginPath();
            sctx.moveTo(-10 * u, stIdx * 1.8 * u);
            sctx.quadraticCurveTo(6 * u, stIdx * 1.8 * u + vib, 34 * u, (stIdx * 1.2 - 1.2) * u);
            sctx.stroke();
          }
          sctx.restore();

          drawCartoonArm(lShX, lShY, lArm, '#2568BE');
        } else {
          drawCartoonArm(lShX, lShY, lArm, '#1B559E');
          drawCartoonArm(rShX, rShY, rArm, '#2568BE');
        }

        // ---- 4D. HANDHELD CARTOON PROPS (Marker, Fish Jar, Clapper/Megaphone, Coffee Mug, BI Tablet) ----
        if (actor.mode === 'perform') {
          if (currentStudioKey === 'whiteboard') {
            // Blue dry-erase marker in right hand
            sctx.save();
            sctx.translate(rArm.ex, rArm.ey);
            sctx.rotate(-0.6);
            sctx.fillStyle = '#FFFFFF';
            sctx.fillRect(-2 * u, -8 * u, 4 * u, 11 * u);
            sctx.fillStyle = '#2563EB';
            sctx.fillRect(-2 * u, -12 * u, 4 * u, 4.5 * u);
            sctx.restore();
          } else if (currentStudioKey === 'aquarium' && !isGagPeak) {
            // Fish food jar in left hand
            sctx.fillStyle = '#F59E0B';
            sctx.strokeStyle = '#FFFFFF';
            sctx.lineWidth = 1.2 * u;
            sctx.fillRect(lArm.ex - 4 * u, lArm.ey - 6 * u, 8 * u, 10 * u);
            sctx.strokeRect(lArm.ex - 4 * u, lArm.ey - 6 * u, 8 * u, 10 * u);
            sctx.fillStyle = '#0284C7';
            sctx.fillRect(lArm.ex - 4.5 * u, lArm.ey - 8 * u, 9 * u, 2.5 * u);
          } else if (currentStudioKey === 'camera') {
            if (isGagPeak) {
              // Red Director's Megaphone!
              sctx.save();
              sctx.translate(lArm.ex, lArm.ey);
              sctx.fillStyle = '#EF4444';
              sctx.beginPath();
              sctx.moveTo(4 * u, 0);
              sctx.lineTo(-14 * u, -8 * u);
              sctx.lineTo(-14 * u, 8 * u);
              sctx.closePath();
              sctx.fill();
              sctx.restore();
            } else {
              // Snapping Hollywood Clapperboard!
              const clapAng = Math.abs(Math.sin(stick * 3.2)) * -0.48;
              const cx = (lArm.ex + rArm.ex) * 0.5, cy = (lArm.ey + rArm.ey) * 0.5;
              sctx.save();
              sctx.translate(cx, cy);
              sctx.fillStyle = '#1E293B';
              sctx.fillRect(-9 * u, -5 * u, 18 * u, 13 * u);
              sctx.strokeStyle = '#FFFFFF';
              sctx.lineWidth = 1 * u;
              sctx.strokeRect(-9 * u, -5 * u, 18 * u, 13 * u);
              sctx.save();
              sctx.translate(-9 * u, -5 * u);
              sctx.rotate(clapAng);
              sctx.fillStyle = '#F8FAFC';
              sctx.fillRect(0, -3.5 * u, 18 * u, 3.5 * u);
              sctx.fillStyle = '#0F172A';
              sctx.fillRect(3 * u, -3.5 * u, 4 * u, 3.5 * u);
              sctx.fillRect(11 * u, -3.5 * u, 4 * u, 3.5 * u);
              sctx.restore();
              sctx.restore();
            }
          } else if (currentStudioKey === 'editing' && isGagPeak) {
            // Red Steaming Nescafé Mug!
            sctx.fillStyle = '#DC2626';
            sctx.fillRect(rArm.ex - 4.5 * u, rArm.ey - 5 * u, 9 * u, 10 * u);
            sctx.strokeStyle = 'rgba(255,255,255,0.75)';
            sctx.lineWidth = 1.3 * u;
            sctx.beginPath();
            sctx.moveTo(rArm.ex, rArm.ey - 7 * u);
            sctx.quadraticCurveTo(rArm.ex + 3 * u, rArm.ey - 12 * u, rArm.ex - 1 * u, rArm.ey - 16 * u);
            sctx.stroke();
          } else if (currentStudioKey === 'bidesk' && !isGagPeak) {
            // Glowing BI Laser Pointer Beam toward Dual Monitors!
            sctx.strokeStyle = 'rgba(239, 68, 68, 0.72)';
            sctx.lineWidth = 1.6 * u;
            sctx.setLineDash([4, 3]);
            sctx.beginPath();
            sctx.moveTo(rArm.ex, rArm.ey);
            sctx.lineTo(rArm.ex + 28 * u, rArm.ey - 22 * u);
            sctx.stroke();
            sctx.setLineDash([]);
          }
        }

        // ---- 4E. HIGH-RES 3D CARTOON ISAYAT HEAD (`ihk-head.png`) + EXPRESSIONS & HATS/HEADPHONES! ----
        const headW = 46 * u;
        const headH = 50 * u;
        const neckX = shoulderCenterX;
        const neckY = shoulderCenterY - 1 * u + headBobY;

        sctx.save();
        sctx.translate(neckX, neckY);
        sctx.rotate(headTilt);

        if (ihkHeadImg.complete && ihkHeadImg.naturalWidth > 0) {
          sctx.drawImage(ihkHeadImg, -headW * 0.5, -headH + 3 * u, headW, headH);
        } else {
          sctx.fillStyle = '#C98A63';
          sctx.beginPath();
          sctx.arc(0, -headH * 0.45, 16 * u, 0, Math.PI * 2);
          sctx.fill();
        }

        // Live Eye-Blink Overlay (natural blink every 3.8s!)
        if (actor.blinkTimer > 3.62 && !actor.dragging) {
          sctx.fillStyle = '#B97A54';
          sctx.fillRect(-11 * u, -24.5 * u, 8 * u, 3.8 * u);
          sctx.fillRect(3 * u, -24.5 * u, 8 * u, 3.8 * u);
        }

        // Comical Surprised "O" Mouth + Flying Sweat Drops when Dragged & Pulled!
        if (actor.dragging) {
          sctx.fillStyle = '#7F1D1D';
          sctx.beginPath();
          sctx.ellipse(0, -11.5 * u, 3.6 * u, 4.4 * u, 0, 0, Math.PI * 2);
          sctx.fill();
          // Cartoon sweat drops
          sctx.fillStyle = '#38BDF8';
          const swOff = ((stick * 0.8) % 1) * 9 * u;
          sctx.beginPath();
          sctx.arc(-21 * u - swOff * 0.4, -32 * u + swOff, 2.6 * u, 0, Math.PI * 2);
          sctx.arc(21 * u + swOff * 0.4, -30 * u + swOff, 2.2 * u, 0, Math.PI * 2);
          sctx.fill();
        }

        // Station Headgear & Gag Accessories!
        if (actor.mode === 'perform' && currentStudioKey === 'guitar' && isGagPeak) {
          // Cool Pixel-Art Deal-With-It Rockstar Shades!
          sctx.fillStyle = '#090D16';
          sctx.fillRect(-15 * u, -26 * u, 13 * u, 6.5 * u);
          sctx.fillRect(2 * u, -26 * u, 13 * u, 6.5 * u);
          sctx.fillRect(-2 * u, -25 * u, 4 * u, 2.2 * u);
          sctx.fillStyle = '#FFFFFF';
          sctx.fillRect(-13 * u, -24.5 * u, 3.5 * u, 1.8 * u);
          sctx.fillRect(4 * u, -24.5 * u, 3.5 * u, 1.8 * u);
        } else if (actor.mode === 'perform' && currentStudioKey === 'editing') {
          // Glowing Cyan Studio Headphones over ears!
          sctx.strokeStyle = '#0E94B2';
          sctx.lineWidth = 3.2 * u;
          sctx.beginPath();
          sctx.arc(0, -25 * u, 19.5 * u, Math.PI * 1.05, Math.PI * 1.95);
          sctx.stroke();
          sctx.fillStyle = '#0A61C9';
          sctx.beginPath();
          sctx.ellipse(-19.5 * u, -21 * u, 4.2 * u, 6.8 * u, 0, 0, Math.PI * 2);
          sctx.ellipse(19.5 * u, -21 * u, 4.2 * u, 6.8 * u, 0, 0, Math.PI * 2);
          sctx.fill();
        } else if (actor.mode === 'perform' && currentStudioKey === 'camera') {
          // Jaunty Hollywood Director's Beret!
          sctx.fillStyle = '#D83F87';
          sctx.beginPath();
          sctx.ellipse(2 * u, -43 * u, 17 * u, 5.5 * u, 0.14, 0, Math.PI * 2);
          sctx.fill();
        } else if (actor.mode === 'perform' && currentStudioKey === 'whiteboard' && isGagPeak) {
          // Giant Glowing Golden Eureka Lightbulb above head!
          const pulse = 1 + Math.sin(stick * 6) * 0.12;
          sctx.font = `${Math.round(20 * u * pulse)}px sans-serif`;
          sctx.textAlign = 'center';
          sctx.fillText('💡', 0, -51 * u);
        }

        sctx.restore(); // End head
        sctx.restore(); // End actor local space

        // ====================================================================
        // LAYER 5: BURST PARTICLES, COMEDY SPEECH BUBBLES & GHOST GRAB DEMO!
        // ====================================================================
        sctx.font = `800 ${Math.max(12, Math.round(14 * u))}px sans-serif`;
        for (let i = studioFxParticles.length - 1; i >= 0; i--) {
          const pt = studioFxParticles[i];
          pt.xPct += pt.vx;
          pt.yPct += pt.vy;
          pt.vy += pt.gravity || 0.004;
          pt.life -= 0.022;
          if (pt.life <= 0) { studioFxParticles.splice(i, 1); continue; }
          sctx.save();
          sctx.globalAlpha = Math.max(0, pt.life);
          sctx.fillStyle = pt.col;
          sctx.fillText(pt.sym, (pt.xPct / 100) * sw, (pt.yPct / 100) * sh);
          sctx.restore();
        }

        // Dynamic Comedy Speech Bubble Above Isayat
        const bubbleTopY = footY - (actor.dragging ? 124 : 116) * u;
        if (actor.dragging) {
          drawSpeechBubble(sctx, footX, bubbleTopY, actor.dragQuip, '#D83F87');
        } else if (actor.mode === 'run') {
          drawSpeechBubble(sctx, footX, bubbleTopY, `🏃 On my way to ${stActive.label}!`, stActive.color);
        } else {
          const activeQuip = actor.boostTimer > 0 ? stActive.boostQuip : stActive.quips[actor.quipIdx % stActive.quips.length];
          drawSpeechBubble(sctx, footX, bubbleTopY, activeQuip, stActive.color);
        }

        // Subtle Animated Grab-Hand Onboarding Indicator (shows until user drags/clicks once!)
        if (!userInteractedStudio) {
          const demoP = (Math.sin(stick * 1.1) + 1) * 0.5;
          const gx = footX + (demoP * -36 * u);
          const gy = footY - 68 * u - Math.sin(demoP * Math.PI) * 14 * u;
          sctx.save();
          sctx.globalAlpha = 0.86;
          sctx.strokeStyle = 'rgba(10, 97, 201, 0.55)';
          sctx.lineWidth = 2 * u;
          sctx.setLineDash([4, 4]);
          sctx.beginPath();
          sctx.moveTo(footX, footY - 68 * u);
          sctx.lineTo(gx, gy);
          sctx.stroke();
          sctx.setLineDash([]);
          sctx.font = `${Math.round(20 * u)}px sans-serif`;
          sctx.fillText('🤚', gx - 10 * u, gy + 6 * u);
          sctx.restore();
        }
      }

      requestAnimationFrame(renderStudioGame);
    };
    requestAnimationFrame(renderStudioGame);
  }

  /* ---------------- DYNAMIC THINKING STRATEGIC AI TALENT MANAGER ---------------- */
  const aiCorner = $('#ihkAiCorner');
  const aiFab = $('#ihkAiFab');
  const aiPopover = $('#ihkAiPopover');
  const aiFreshBtn = $('#aiFreshChatBtn');
  const aiMinBtn = $('#aiMinimizeBtn');
  const aiMessages = $('#aiMessages');
  const aiForm = $('#aiChatForm');
  const aiInput = $('#aiChatInput');
  const aiSendBtn = $('#aiSendBtn');

  let aiChatHistory = [];
  let aiBusy = false;

  const AI_MANAGER_SYSTEM_PROMPT = `You are Isayat Hossain Khan (IHK)'s dedicated AI Talent Manager & Strategic Career Representative.
VOICE & STRATEGY:
- Speak in 3rd person on Isayat's behalf ("As Isayat's manager..."). Combine open-world industry knowledge (Unilever, Nestle, Google, BAT, Reckitt, Pathao, FMCG brand teams, trade/TTL/BTL marketing, e-commerce analytics, BI engineering, agencies) with Isayat's verified CV below.
- Tailor answers strategically to the recruiter's team or question. Keep answers concise (100-165 words, scannable **bold** bullet points) and include clickable markdown links when relevant.
- STRICT RULES: 1) NEVER state or guess Isayat's GPA/CGPA (state it is kept private and highlight AIUB Dean's Award 2026 & BizComps A-Z Runner-Up). 2) ONLY represent Isayat Hossain Khan; politely decline unrelated general tasks (weather, recipes, generic coding/math homework) and steer back to hiring Isayat. 3) Never invent fake credentials.

VERIFIED CV & PORTFOLIO DOSSIER — ISAYAT HOSSAIN KHAN (IHK):
- Education & Contact: BBA Double-Major in Marketing & Business Analytics, AIUB (Expected Aug 2027 · Dean's Award 2026); HSC/SSC at B.A.F Shaheen College Jashore. Dhaka, Bangladesh | isayathossaink@gmail.com | +880 1792-044170 | [Portfolio](https://isayat-ihk.netlify.app/) | [LinkedIn](https://www.linkedin.com/in/isayathossaink/)
- Work Experience:
  1) Wanderlust Trails Travels Ltd — Part-Time Sales & Marketing Executive (03/2026–Present): 127 reels/posters produced; boosted social views +83%, engagement +53.2%, and generated 25 leads at 20% conversion.
  2) Blitzsol Ltd (ShopZe, CliqMart, PeopleAxis, Hishab BOI) — Part-Time Project Coordinator (10/2024–06/2025): Onboarded 35 e-commerce vendors onto ShopZe; 98% manual SQA accuracy; 92% brand engagement; 90% Eid TTL social conversion (vs 5% cold BTL benchmark); 87% Ramadan custom pack success; 100% Reunion XXV Dhanmondi Club booth sell-out; built Motsho partner investor pitch deck; coordinated 30+ applicant recruitment.
  3) Nilavro — The Event Planner — Executive, Sales & Marketing Part-Time (12/2022–06/2023): Client relationship management, Dhaka territory sales tracking & commercial event partnerships.
- Multinational FMCG Leadership & Trophies:
  - Nestle Bangladesh PLC — YOUth Influencer (10/2025–12/2026): Proposed & organized NesConnect at AIUB; brought Nestle to AIUB Job Fair 2026; co-hosted Nescafe "Make Your World" activation with Asiatic EXP & 2 emcees.
  - Perfetti Van Melle Bangladesh — Elevate 2.0 Ambassador (08/2025–09/2026): Pitched, branded & organized "Unwrap Your Career With Perfetti Van Melle" seminar (17 designs + podcast + 5 reels; Elevate Crest).
  - 1st Place Champion — AIUB FBA TVC Production Competition (SMC Safety Kit, Team Nurture): Directed/edited commercial TVC + 4-channel IMC plan (TV, Radio, Digital, Rural). Runner-Up — BizComps A-Z 2024. Visited PVM, Savoy Ice Cream & Akij factories.
- BI, Analytics & Live AIAD Platforms:
  - Stack: Power BI, SQL, Tableau, R/RStudio, Excel VBA & Power Query, GA4, LLM-Driven Development (AIAD), Canva, CapCut.
  - [Self-Built BI Dashboards](https://drive.google.com/drive/folders/1MI-71p4xwqNktI3s9Xor7rL42ej6hfh-?usp=sharing): 15,368-row Excel VBA Omnichannel & e-Commerce (+48.3%) Sales Dashboard across 8 BD Divisions + 1,480-employee Power BI DAX HR Attrition model.
  - [FishMingo eCommerce](https://fishmingo.fishmingo.workers.dev/) & [Admin ERP](https://fishmingo.fishmingo.workers.dev/admin) (Demo Login: Sadman / 12345678); [Mojanko Educational Game](https://mojanko.surge.sh/) (120+ math-gated HTML5 games); [346+ Designs & Reels Drive](https://drive.google.com/drive/folders/1hYnoJ_pH4JJcyNvAEEBF7hX1WmLRiJAZ); 20 certifications (Google Digital Marketing ID 205508272, LinkedIn Power Query, Yamaha Piano).
- Studio Passions & References: Yamaha-certified pianist & guitarist; APAC Music Executive (2x Inter-University Music Champion: Kristy 2025 & BUP Folk Fest 2024; 30+ concerts; 200+ recruits); Co-Founder B.A.F Shaheen Photography Club; African Cichlid fish aquarium hobbyist. References: MD Istiaq Hossain Khan (Global Talent Management Partner, H&M) & Mohammad Ali Armanur Rahman (Head of Fintech & Pathao Pay, Pathao).`;

  function resetFreshAiChat() {
    aiChatHistory = [];
    if (!aiMessages) return;
    aiMessages.innerHTML = `
      <div class="aimsg aimsg--bot">
        <div class="aimsg-bubble">
          Hello! I’m <strong>Isayat’s Strategic AI Talent Manager</strong>. Ask me anything on Isayat’s behalf — e.g. <em>“Why should I hire Isayat in my brand team?”</em>, his <strong>e-Commerce &amp; Power BI ROI</strong>, <strong>live apps</strong>, or <strong>creative studio</strong>.
        </div>
      </div>`;
  }
  resetFreshAiChat();

  function toggleAiPopover(forceOpen) {
    if (!aiCorner) return;
    const willOpen = typeof forceOpen === 'boolean' ? forceOpen : !aiCorner.classList.contains('is-open');
    aiCorner.classList.toggle('is-open', willOpen);
    aiFab?.setAttribute('aria-expanded', String(willOpen));
    aiPopover?.setAttribute('aria-hidden', String(!willOpen));
    if (willOpen) {
      setTimeout(() => aiInput?.focus(), 140);
    }
  }

  aiFab?.addEventListener('click', () => toggleAiPopover());
  aiMinBtn?.addEventListener('click', () => toggleAiPopover(false));
  aiFreshBtn?.addEventListener('click', () => {
    resetFreshAiChat();
    showToast('Started a fresh session with Isayat’s AI Manager');
    aiInput?.focus();
  });
  $$('.js-open-ai-widget').forEach((b) =>
    b.addEventListener('click', () => {
      toggleAiPopover(true);
    })
  );
  $('#psHudAskBtn')?.addEventListener('click', () => {
    const q = $('#psHudAskBtn').dataset.ask;
    toggleAiPopover(true);
    if (q) submitAiQuestion(q);
  });

  const OFF_TOPIC_PATTERNS = [
    /\b(weather|temperature|forecast|rain tomorrow)\b/i,
    /\b(capital of|president of|prime minister of|world cup|fifa|cricket score|bitcoin|crypto price|stock price)\b/i,
    /\b(recipe for|how to cook|biryani|pizza|pasta)\b/i,
    /\b(write a poem about|write python code|bubble sort|leetcode|fibonacci|solve this equation|integral of|derivative of)\b/i,
    /\b(tell me a story about dragons|horoscope|astrology)\b/i
  ];

  // Build context-aware visible reasoning steps for the AI Manager's Thinking Box
  function buildManagerReasoningSteps(q) {
    const ql = q.toLowerCase();
    if (/\b(brand|campaign|imc|marketing|creative|agency|content|nestle|nestlé|perfetti|pvm|unilever|smc|tvc)\b/i.test(ql)) {
      return {
        station: 'whiteboard',
        angle: 45,
        steps: [
          'Decoding Brand Team mandate: consumer insight, IMC storytelling, TTL/BTL execution & measurable funnel lift.',
          'Auditing Isayat’s CV proof: Nestlé YOUth Influencer, Perfetti Van Melle Elevate 2.0, SMC 1st Place TVC & +83% / 92% brand metrics.',
          'Formulating strategic manager recommendation linking creative craft (346+ assets) with Business Analytics rigor.'
        ]
      };
    }
    if (/\b(ecommerce|e-commerce|Analytics|bi|power bi|excel|vba|sql|data|dashboard|tableau|bizlearners|shopze|funnel|roi)\b/i.test(ql)) {
      return {
        station: 'bidesk',
        angle: 0,
        steps: [
          'Analyzing e-Commerce & BI role requirements: marketplace ops, conversion analytics, DAX/VBA automation & commercial ROI.',
          'Cross-referencing Isayat’s 35+ ShopZe vendors, 15,368-row Excel VBA cube, 1,480-row Power BI model & live FishMingo ERP.',
          'Structuring evidence-backed business case on why Isayat outperforms theory-only analysts.'
        ]
      };
    }
    if (/\b(fishmingo|sadman|admin|erp|mojanko|game|app|aiad|tech|product|software)\b/i.test(ql)) {
      return {
        station: 'editing',
        angle: 90,
        steps: [
          'Inspecting shipped AI-Assisted Development (AIAD) systems & live production URLs.',
          'Retrieving FishMingo storefront, Admin ERP demo credentials (Sadman / 12345678), and Mojanko 120+ game architecture.',
          'Connecting technical product ownership to commercial execution speed.'
        ]
      };
    }
    if (/\b(piano|keyboard|guitar|cichlid|fish|aquarium|tank|camera|photo|hobby|hobbies|personality|music|apac)\b/i.test(ql)) {
      return {
        station: 'piano',
        angle: 180,
        steps: [
          'Evaluating personality, stage composure, and creative studio disciplines.',
          'Synthesizing Yamaha Piano training, 2× Music Fest Championships, Photography Club founding & Cichlid aquarium care.',
          'Translating personal passions into team culture, resilience, and presentation excellence.'
        ]
      };
    }
    return {
      station: 'whiteboard',
      angle: 0,
      steps: [
        'Parsing recruiter question & industry benchmark expectations.',
        'Scanning Isayat’s AIUB Marketing & Business Analytics CV, 3 part-time roles, FMCG leadership & shipped platforms.',
        'Synthesizing strategic Talent Manager pitch on Isayat’s behalf.'
      ]
    };
  }

  // Safe Markdown -> Clean Executive HTML Converter for Cloud LLM responses
  function formatManagerMarkdown(md) {
    const safe = esc(String(md || '').trim());
    // Convert markdown links [label](https://...) safely
    const withLinks = safe.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+|tel:[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1 ↗</a>'
    );
    const inlineFmt = (str) =>
      str
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/\*([^*]+)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');

    const lines = withLinks.split(/\r?\n/);
    let html = '';
    let inList = false;
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        continue;
      }
      const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.*)$/);
      if (bulletMatch) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${inlineFmt(bulletMatch[1])}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p>${inlineFmt(line)}</p>`;
      }
    }
    if (inList) html += '</ul>';
    return html || '<p>Ask me anything about Isayat’s fit for your team!</p>';
  }

  // Deep Strategic Manager Local Synthesis Engine (instant guardrail + offline/rate-limit backup)
  function buildStrategicFallback(rawQ) {
    const q = String(rawQ || '').trim();
    const ql = q.toLowerCase();

    const isExplicitOffTopic =
      OFF_TOPIC_PATTERNS.some((rx) => rx.test(ql)) &&
      !/\b(isayat|ihk|hire|team|brand|role|company|candidate|his|him)\b/i.test(ql);

    if (isExplicitOffTopic) {
      return `<p>As <strong>Isayat Hossain Khan’s dedicated AI Talent Manager</strong>, I stay 100% focused on representing Isayat and analyzing how he can create value for your team.</p><p>Try asking me: <em>“Why should I hire Isayat in my brand team?”</em>, <em>“How strong are his Power BI &amp; e-Commerce skills?”</em>, or <em>“Compare Isayat to a typical business graduate.”</em></p>`;
    }

    if (/\b(gpa|cgpa|grade point)\b/i.test(ql)) {
      return `<p>As Isayat’s manager, I keep his personal GPA/CGPA confidential on public channels per his policy — while pointing recruiters to stronger, verified proof of academic excellence:</p><ul><li><strong>AIUB Dean’s Award 2026</strong> in his BBA Double-Major (Marketing &amp; Business Analytics, Expected Aug 2027).</li><li><strong>National Runner-Up — BizComps A-Z 2024</strong> &amp; <strong>1st Place Champion — AIUB FBA TVC Production Competition</strong>.</li></ul>`;
    }

    if (/\b(brand team|brand|imc|campaign|creative|content|agency|marketing team)\b/i.test(ql)) {
      return `<p>As Isayat’s manager, here is why hiring <strong>Isayat Hossain Khan</strong> into your <strong>Brand Team</strong> gives you a rare 3-in-1 operator rather than a textbook graduate:</p><ul><li><strong>Proven Multinational Brand Activation:</strong> Trusted by <strong>Nestlé Bangladesh</strong> (organized <em>NesConnect</em>, brought Nestlé to <em>AIUB Job Fair 2026</em>, co-hosted <em>Nescafé Make Your World</em> with Asiatic EXP) and <strong>Perfetti Van Melle</strong> (pitched, branded &amp; launched <em>Unwrap Your Career</em>).</li><li><strong>In-House TVC &amp; Content Firepower:</strong> <strong>1st Place SMC Safety Kit TVC Champion</strong> + <strong>346+ shipped posters &amp; reels</strong> driving <code>+83%</code> social views at Wanderlust and <code>92%</code> engagement / <code>90%</code> Eid TTL conversion at ShopZe.</li><li><strong>Data-Backed Brand Decisions:</strong> Because he double-majors in <strong>Marketing &amp; Business Analytics</strong> (Power BI, SQL, Excel VBA, GA4), he measures every brand campaign down to conversion and ROI.</li></ul>`;
    }

    if (/\b(unilever|bizlearners|ecommerce|e-commerce|activation|trade|btl|ttl|fmcg)\b/i.test(ql)) {
      return `<p>For <strong>e-Commerce Analytics, Brand Activation &amp; MNC FMCG programs (such as Unilever BIZlearners, Nestlé, or Reckitt)</strong>, Isayat checks every commercial box:</p><ul><li><strong>Hands-On Marketplace Execution:</strong> Onboarded <code>35+</code> vendors at ShopZe/Blitzsol with <code>98%</code> SQA accuracy, <code>90%</code> Eid social conversion, <code>87%</code> Ramadan custom pack success &amp; <code>100%</code> Reunion XXV stall sell-out.</li><li><strong>Built Live e-Commerce &amp; ERP Systems:</strong> Shipped <a href="https://fishmingo.fishmingo.workers.dev/" target="_blank" rel="noopener">FishMingo Storefront ↗</a> &amp; its <a href="https://fishmingo.fishmingo.workers.dev/admin" target="_blank" rel="noopener">Admin ERP ↗</a> (<code>Sadman</code> / <code>12345678</code>).</li><li><strong>Omnichannel BI Command:</strong> Modeled <code>15,368</code> Bangladesh 8-Division &amp; 5-Channel sales transactions in Excel VBA plus <code>1,480</code> HR records in Power BI DAX.</li></ul>`;
    }

    if (/\b(power bi|pbix|excel|vba|sql|tableau|analytics|bi|data|dashboard)\b/i.test(ql)) {
      return `<p>Strategically, Isayat bridges raw data engineering and executive storytelling across <strong>Power BI, SQL, Tableau, RStudio, Excel VBA/Power Query &amp; GA4</strong>:</p><ul><li><strong>15,368-Row Omnichannel Sales Cube (Excel VBA):</strong> Tracks 8 Bangladesh Divisions &amp; 5 route-to-market channels (E-Commerce <code>+48.3%</code> YoY lift) with one-click VBA macro automation.</li><li><strong>1,480-Employee Workforce Model (Power BI DAX):</strong> 38 columns &amp; 6 custom DAX measures diagnosing attrition drivers.</li><li>Inspect raw workbooks in his <a href="https://drive.google.com/drive/folders/1MI-71p4xwqNktI3s9Xor7rL42ej6hfh-?usp=sharing" target="_blank" rel="noopener">Self-Built BI Drive Folder ↗</a>.</li></ul>`;
    }

    if (/\b(fishmingo|sadman|12345678|admin|erp|mojanko|game|aiad|app)\b/i.test(ql)) {
      return `<p>Unlike marketers who wait weeks on engineering queues, Isayat uses <strong>LLM-Driven Development (AIAD)</strong> to ship live revenue &amp; edtech platforms:</p><ul><li><strong>FishMingo Storefront:</strong> <a href="https://fishmingo.fishmingo.workers.dev/" target="_blank" rel="noopener">fishmingo.fishmingo.workers.dev ↗</a> (48+ SKUs, QR batch traceability).</li><li><strong>FishMingo Admin ERP:</strong> <a href="https://fishmingo.fishmingo.workers.dev/admin" target="_blank" rel="noopener">fishmingo.fishmingo.workers.dev/admin ↗</a> — Login: <code>Sadman</code> | Pass: <code>12345678</code>.</li><li><strong>Mojanko (মজাঙ্ক) Educational Game:</strong> <a href="https://mojanko.surge.sh/" target="_blank" rel="noopener">mojanko.surge.sh ↗</a> (120+ HTML5 mini-games unlocked by adaptive math challenges).</li></ul>`;
    }

    if (/\b(piano|keyboard|guitar|cichlid|fish|aquarium|camera|hobby|hobbies|personality|music|teammate|culture)\b/i.test(ql)) {
      return `<p>Behind the metrics, Isayat’s studio passions make him an energizing, composed teammate under pressure:</p><ul><li><strong>Stage Composure (Piano &amp; Guitar):</strong> Yamaha-certified pianist &amp; APAC Music Executive — <strong>2× Inter-University Music Champion</strong> (Kristy 2025 &amp; BUP Folk Fest 2024), <code>30+</code> concerts organized &amp; <code>200+</code> musicians recruited.</li><li><strong>Cichlid Fish Aquarium:</strong> Keeping vibrant African Cichlids reflects daily discipline, patience, and ecosystem balance (and inspired FishMingo!).</li><li><strong>Visual Eye:</strong> Co-founder of B.A.F Shaheen Photography Club &amp; award-winning commercial filmmaker.</li></ul>`;
    }

    if (/\b(contact|email|phone|whatsapp|reach|interview|reference|istiaq|armanur|h&m|pathao)\b/i.test(ql)) {
      return `<p>You can book Isayat directly for interviews, assessments, or brand/analytics roles in Dhaka:</p><ul><li><strong>Email:</strong> <a href="mailto:isayathossaink@gmail.com">isayathossaink@gmail.com</a> · <strong>Phone/WhatsApp:</strong> <a href="tel:+8801792044170">+880 1792-044170</a></li><li><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/isayathossaink/" target="_blank" rel="noopener">linkedin.com/in/isayathossaink ↗</a></li><li><strong>Executive References:</strong> MD Istiaq Hossain Khan (<em>Global Talent Management Partner, H&amp;M</em>) &amp; Mohammad Ali Armanur Rahman (<em>Head of Fintech &amp; Pathao Pay, Pathao</em>).</li></ul>`;
    }

    return `<p>As <strong>Isayat Hossain Khan’s Talent Manager</strong>, here is his strategic edge over standard candidates:</p><ul><li><strong>Dual Academic Core:</strong> BBA Double-Major in <strong>Marketing &amp; Business Analytics at AIUB</strong> (Expected Aug 2027 · <strong>Dean’s Award 2026</strong>).</li><li><strong>Commercial + FMCG Proof:</strong> Wanderlust (<code>+83%</code> views, <code>20%</code> lead conv.), Blitzsol/ShopZe (<code>35+</code> vendors, <code>92%</code> engagement, <code>100%</code> booth sell-out), Nilavro, <strong>Nestlé YOUth Influencer</strong> &amp; <strong>Perfetti Van Melle Elevate 2.0</strong>.</li><li><strong>Builder Execution:</strong> Self-built Power BI &amp; Excel VBA dashboards, <a href="https://fishmingo.fishmingo.workers.dev/" target="_blank" rel="noopener">FishMingo + Admin ERP ↗</a>, <a href="https://mojanko.surge.sh/" target="_blank" rel="noopener">Mojanko ↗</a>, 346+ creatives &amp; 1st Place SMC TVC Champion.</li></ul>`;
  }

  async function queryCloudManagerLLM(question) {
    // Immediate local enforcement for GPA privacy & explicit non-Isayat off-topic requests
    const ql = question.toLowerCase();
    if (/\b(gpa|cgpa|grade point)\b/i.test(ql)) return null;
    if (
      OFF_TOPIC_PATTERNS.some((rx) => rx.test(ql)) &&
      !/\b(isayat|ihk|hire|team|brand|role|company|candidate|his|him)\b/i.test(ql)
    ) {
      return null;
    }

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 9500);
    try {
      const recentTurns = aiChatHistory.slice(-4);
      const res = await fetch('https://text.pollinations.ai/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          temperature: 0.45,
          messages: [
            { role: 'system', content: AI_MANAGER_SYSTEM_PROMPT },
            ...recentTurns,
            { role: 'user', content: question }
          ]
        })
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      const raw = (await res.text()).trim();
      let txt = raw;
      if (raw.startsWith('{')) {
        try {
          const parsed = JSON.parse(raw);
          txt = parsed?.choices?.[0]?.message?.content?.trim() || raw;
        } catch (_) {}
      }
      if (!txt || txt.length < 25) return null;
      // Double-guard: ensure no hallucinated GPA digits slip through
      if (/\b(gpa|cgpa)\s*[:=is]*\s*[234]\.\d/i.test(txt)) return null;
      return txt;
    } catch (_) {
      clearTimeout(timer);
      return null;
    }
  }

  async function submitAiQuestion(qText) {
    const clean = String(qText || '').trim();
    if (!clean || !aiMessages || aiBusy) return;
    aiBusy = true;
    if (aiSendBtn) aiSendBtn.disabled = true;

    const uDiv = document.createElement('div');
    uDiv.className = 'aimsg aimsg--user';
    uDiv.innerHTML = `<div class="aimsg-bubble">${esc(clean)}</div>`;
    aiMessages.appendChild(uDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    // Sync Interactive Cartoon Studio & 360° Mascot to the topic being analyzed!
    const plan = buildManagerReasoningSteps(clean);
    selectStudioStation(plan.station, false);
    ttAutoSpin = false;
    ttAutoBtn?.classList.remove('on');
    renderTurntable(plan.angle);
    ttWrap?.classList.remove('is-speaking');
    void ttWrap?.offsetWidth;
    ttWrap?.classList.add('is-speaking');

    // Render Visible Gemini-Style Thinking Trace + Streaming Response Bubble
    const bDiv = document.createElement('div');
    bDiv.className = 'aimsg aimsg--bot';
    bDiv.innerHTML = `
      <div class="aimsg-bubble">
        <details class="ai-thought-box" open>
          <summary>
            <span class="ai-thought-spinner"></span>
            <span class="ai-thought-title">Thinking &amp; analyzing Isayat’s CV…</span>
          </summary>
          <ul class="ai-thought-steps">
            <li class="active-step">${esc(plan.steps[0])}</li>
          </ul>
        </details>
        <div class="ai-answer-body"><span class="ai-stream-caret"></span></div>
      </div>`;
    aiMessages.appendChild(bDiv);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    const thoughtBox = $('.ai-thought-box', bDiv);
    const thoughtTitle = $('.ai-thought-title', bDiv);
    const thoughtList = $('.ai-thought-steps', bDiv);
    const answerBody = $('.ai-answer-body', bDiv);
    const t0 = performance.now();

    // Animate reasoning steps 2 & 3 while the LLM thinks
    let stepIdx = 1;
    const stepTimer = setInterval(() => {
      if (stepIdx < plan.steps.length && thoughtList) {
        $$('li', thoughtList).forEach((li) => li.classList.remove('active-step'));
        const li = document.createElement('li');
        li.className = 'active-step';
        li.textContent = plan.steps[stepIdx];
        thoughtList.appendChild(li);
        stepIdx++;
        aiMessages.scrollTop = aiMessages.scrollHeight;
      }
    }, 440);

    // Run live LLM call & minimum 950ms visible thinking cadence in parallel
    const [cloudMd] = await Promise.all([
      queryCloudManagerLLM(clean),
      new Promise((r) => setTimeout(r, 980))
    ]);
    clearInterval(stepTimer);

    // Ensure all 3 reasoning steps are recorded inside the collapsible trace
    if (thoughtList) {
      while (stepIdx < plan.steps.length) {
        const li = document.createElement('li');
        li.textContent = plan.steps[stepIdx++];
        thoughtList.appendChild(li);
      }
      $$('li', thoughtList).forEach((li) => li.classList.remove('active-step'));
    }

    const elapsedSec = Math.max(1.0, (performance.now() - t0) / 1000).toFixed(1);
    const finalHtml = cloudMd ? formatManagerMarkdown(cloudMd) : buildStrategicFallback(clean);
    const historyPlain = cloudMd || finalHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

    aiChatHistory.push({ role: 'user', content: clean });
    aiChatHistory.push({ role: 'assistant', content: historyPlain });

    if (thoughtBox) {
      thoughtBox.classList.add('is-done');
      thoughtBox.removeAttribute('open');
    }
    if (thoughtTitle) {
      thoughtTitle.textContent = `Thought for ${elapsedSec}s · Strategic CV & Role Analysis`;
    }

    // Smoothly stream the HTML response cleanly without breaking tags
    if (answerBody) {
      const tokens = finalHtml.match(/<[^>]+>|[^<\s]+|\s+/g) || [finalHtml];
      let cur = '';
      let idx = 0;
      const batch = Math.max(3, Math.ceil(tokens.length / 26));
      const streamStep = () => {
        idx = Math.min(tokens.length, idx + batch);
        cur = tokens.slice(0, idx).join('');
        if (idx < tokens.length) {
          answerBody.innerHTML = cur + '<span class="ai-stream-caret"></span>';
          aiMessages.scrollTop = aiMessages.scrollHeight;
          requestAnimationFrame(streamStep);
        } else {
          answerBody.innerHTML = finalHtml;
          aiMessages.scrollTop = aiMessages.scrollHeight;
          aiBusy = false;
          if (aiSendBtn) aiSendBtn.disabled = false;
        }
      };
      requestAnimationFrame(streamStep);
    } else {
      aiBusy = false;
      if (aiSendBtn) aiSendBtn.disabled = false;
    }
  }

  aiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (aiBusy) return;
    const val = aiInput.value;
    aiInput.value = '';
    submitAiQuestion(val);
  });

  $$('#aiPromptChips .aichip').forEach((chip) => {
    chip.addEventListener('click', () => {
      if (!aiBusy) submitAiQuestion(chip.dataset.q);
    });
  });

  ttSats.forEach((sat) => {
    sat.addEventListener('click', () => {
      if (sat.dataset.ask && !aiBusy) {
        toggleAiPopover(true);
        submitAiQuestion(sat.dataset.ask);
      }
    });
  });

  /* ==========================================================================
     4. CHAPTER 04 · AUTOMATIC 5-ACT SCROLLYTELLING BIOGRAPHY & RADAR
     ========================================================================== */
  const STORY_ACTS = [
    {
      act: 'ACT 01 · FOUNDATION',
      metric: 'Dean’s Award 2026 · AIUB Double-Major',
      kicker: 'ACADEMIC & ANALYTICAL CORE',
      title: 'Where Commercial Instinct Meets Quantitative Rigor',
      quote: 'BBA Double-Major in Marketing & Business Analytics at AIUB (Expected Aug 2027) after B.A.F Shaheen College Jashore.',
      img: 'assets/pro/pro_01.jpg',
      radar: [0.86, 0.76, 0.94, 0.78, 0.84]
    },
    {
      act: 'ACT 02 · E-COMMERCE & SALES OPS',
      metric: '35+ Vendors · 100% Sell-Out · +83% Views',
      kicker: 'NILAVRO · BLITZSOL / SHOPZE · WANDERLUST',
      title: 'Proven on the Frontlines of Sales & Marketplace Growth',
      quote: '98% SQA accuracy, 92% brand engagement, 90% custom Eid TTL conversion, and 20% travel lead conversion.',
      img: 'assets/drive/blitzsol/IMG-20250530-WA0040.jpg',
      radar: [0.92, 0.98, 0.86, 0.80, 0.90]
    },
    {
      act: 'ACT 03 · MULTINATIONAL FMCG',
      metric: 'Nestlé YOUth · PVM Elevate 2.0 · TVC Champ',
      kicker: 'CAMPUS-TO-CORPORATE BRAND LEADERSHIP',
      title: 'Trusted by Global FMCG Brands to Activate Campus Talent',
      quote: 'Launched NesConnect, brought Nestlé to Job Fair 2026, pitched Perfetti Van Melle’s seminar, and won 1st Place SMC TVC Champion.',
      img: 'assets/pro/pro_03.jpg',
      radar: [0.99, 0.88, 0.86, 0.82, 0.96]
    },
    {
      act: 'ACT 04 · AIAD & BI ENGINEERING',
      metric: 'FishMingo ERP · Mojanko 120+ · Power BI',
      kicker: 'LLM-DRIVEN DEVELOPMENT & AUTOMATION',
      title: 'Turning Market Problems Into Shipped Digital Systems',
      quote: 'Engineered FishMingo storefront & Admin ERP, Mojanko math-gated arcade, Power BI DAX models, and Excel VBA automation.',
      img: 'assets/products/fishmingo-hero.jpg',
      radar: [0.88, 0.96, 0.98, 0.99, 0.85]
    },
    {
      act: 'ACT 05 · PIANO & STAGE MASTERY',
      metric: 'Yamaha Certified · 2× Music Fest Champion',
      kicker: 'CACOPHONY! · AIUB PERFORMING ARTS CLUB',
      title: 'Discipline, Rhythm & Composure Under Stage Lights',
      quote: 'Champion at Kristy Music Fest 2025 & BUP Folk Fest 2024 · 30+ concerts organized · 200+ musicians recruited.',
      img: 'assets/pro/pro_09.jpg',
      radar: [0.90, 0.82, 0.84, 0.84, 0.99]
    }
  ];

  const RADAR_ANGLES = [-90, -18, 54, 126, 198].map((d) => (d * Math.PI) / 180);
  function computeRadarPoints(vals) {
    return vals
      .map((v, i) => {
        const r = 84 * Math.max(0.2, Math.min(1, v));
        const x = 110 + r * Math.cos(RADAR_ANGLES[i]);
        const y = 108 + r * Math.sin(RADAR_ANGLES[i]);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }

  let activeActIdx = -1;
  function setStoryAct(idx) {
    if (idx === activeActIdx || !STORY_ACTS[idx]) return;
    activeActIdx = idx;
    const a = STORY_ACTS[idx];
    $$('.story-act').forEach((el, k) => el.classList.toggle('active', k === idx));
    const img = $('#storyStageImg');
    if (img) {
      img.style.opacity = '0.35';
      setTimeout(() => {
        img.src = a.img;
        img.style.opacity = '1';
      }, 130);
    }
    if ($('#storyStageAct')) $('#storyStageAct').textContent = a.act;
    if ($('#storyStageMetric')) $('#storyStageMetric').textContent = a.metric;
    if ($('#storyStageKicker')) $('#storyStageKicker').textContent = a.kicker;
    if ($('#storyStageTitle')) $('#storyStageTitle').textContent = a.title;
    if ($('#storyStageQuote')) $('#storyStageQuote').textContent = a.quote;
    $('#storyRadarPoly')?.setAttribute('points', computeRadarPoints(a.radar));
  }

  $$('.story-act').forEach((card) => {
    card.addEventListener('click', () => setStoryAct(Number(card.dataset.act) || 0));
  });

  if ('IntersectionObserver' in window) {
    const actObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            setStoryAct(Number(en.target.dataset.act) || 0);
          }
        });
      },
      { rootMargin: '-36% 0px -48% 0px', threshold: 0.05 }
    );
    $$('.story-act').forEach((el) => actObs.observe(el));
  }
  setStoryAct(0);

  /* ==========================================================================
     5. CHAPTER 05 · LIVE BUILT PLATFORMS & GAME ARCADE SANDBOX
     ========================================================================== */
  const SANDBOX_APPS = {
    mojanko: {
      url: 'https://mojanko.surge.sh/',
      poster: 'assets/products/mojanko-poster.jpg',
      title: 'Play Mojanko (মজাঙ্ক) Live Inside This Portfolio',
      desc: '120+ HTML5 mini-games gated by adaptive arithmetic challenges — built to balance kids’ screen time with active learning.',
      admin: false
    },
    fishmingo: {
      url: 'https://fishmingo.fishmingo.workers.dev/',
      poster: 'assets/products/fishmingo-hero.jpg',
      title: 'Explore FishMingo Luxury Seafood e-Commerce Storefront',
      desc: 'Browse 48+ fresh & dry seafood SKUs, batch QR lab-verification, export cinema, and live cart checkout.',
      admin: false
    },
    admin: {
      url: 'https://fishmingo.fishmingo.workers.dev/admin',
      poster: 'assets/products/fishmingo-export.jpg',
      title: 'Inspect FishMingo Admin & Order ERP Backoffice',
      desc: 'Sign in with authorized recruiter demo credentials — Username: Sadman | Password: 12345678 — to inspect live inventory & order management.',
      admin: true
    }
  };

  let curSandboxKey = 'mojanko';
  let sandboxMounted = false;

  function selectSandboxApp(key, mountNow = false) {
    const cfg = SANDBOX_APPS[key] || SANDBOX_APPS.mojanko;
    curSandboxKey = key;
    $$('#sandboxTabs .stab').forEach((b) => b.classList.toggle('on', b.dataset.app === key));
    if ($('#sandboxUrlText')) $('#sandboxUrlText').textContent = cfg.url;
    $('#sandboxExtLink')?.setAttribute('href', cfg.url);
    $('#sandboxAdminBar')?.classList.toggle('hidden', !cfg.admin);

    const vp = $('#sandboxViewport');
    if (!vp) return;
    if (mountNow) {
      sandboxMounted = true;
      vp.innerHTML = `<iframe src="${esc(cfg.url)}" title="${esc(cfg.title)}" loading="lazy" allow="fullscreen; autoplay; clipboard-write"></iframe>`;
    } else {
      sandboxMounted = false;
      vp.innerHTML = `
        <div class="sandbox-poster" id="sandboxPoster">
          <img src="${esc(cfg.poster)}" alt="${esc(cfg.title)}" />
          <div class="sandbox-poster-cta">
            <span class="eyebrow eyebrow--dark"><span class="eyebrow-dot"></span>INTERACTIVE SANDBOX READY</span>
            <h4>${esc(cfg.title)}</h4>
            <p>${esc(cfg.desc)}</p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;">
              <button type="button" class="btn btn-bronze" id="sandboxLaunchNowBtn">
                ${icon('play')}<span>Launch Live Interactive App</span>
              </button>
              <a href="${esc(cfg.url)}" target="_blank" rel="noopener" class="btn btn-glass">
                <span>Open Fullscreen Tab</span>${icon('ext')}
              </a>
            </div>
          </div>
        </div>`;
      $('#sandboxLaunchNowBtn')?.addEventListener('click', () => selectSandboxApp(curSandboxKey, true));
    }
  }

  $$('#sandboxTabs .stab').forEach((btn) => {
    btn.addEventListener('click', () => selectSandboxApp(btn.dataset.app, sandboxMounted));
  });
  $('#sandboxLoadBtn')?.addEventListener('click', () => selectSandboxApp(curSandboxKey, true));
  $('#sandboxLaunchNowBtn')?.addEventListener('click', () => selectSandboxApp(curSandboxKey, true));

  $$('.js-sandbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const appKey = btn.dataset.app;
      if (multipageMode && activePageId !== 'apps') {
        switchPage('apps', { keepScroll: true, hash: 'products' });
      }
      selectSandboxApp(appKey, true);
      requestAnimationFrame(() => $('#liveAppSandbox')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    });
  });

  document.addEventListener('click', (e) => {
    const cbtn = e.target.closest('.cred-copy-btn');
    if (!cbtn) return;
    const txt = cbtn.dataset.copy;
    const lbl = cbtn.dataset.label || 'Value';
    navigator.clipboard
      ?.writeText(txt)
      .then(() => showToast(`Copied ${lbl}: ${txt}`))
      .catch(() => {});
  });

  /* ==========================================================================
     6. CHAPTER 06 · EXECUTIVE BI & E-COMMERCE ANALYTICS COMMAND CENTER
     ========================================================================== */
  $$('#biSuiteTabs .biswitch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.bi;
      $$('#biSuiteTabs .biswitch').forEach((b) => b.classList.toggle('on', b === btn));
      $$('.bi-pane').forEach((p) => p.classList.toggle('active', p.id === 'biPane-' + target));
    });
  });

  /* ---------------- 6A. EXCEL VBA OMNICHANNEL & E-COMMERCE SALES BI ---------------- */
  const S = BI.sales;
  if (S) {
    const salesState = { year: 'all', chan: 'all', div: 'all', simRows: [] };

    const BD_POLYGONS = [
      { name: 'Rangpur', lx: 84, ly: 66, d: 'M42,24 L118,18 L134,76 L112,110 L56,106 L30,66 Z' },
      { name: 'Rajshahi', lx: 78, ly: 158, d: 'M32,114 L114,112 L130,168 L108,204 L38,194 L20,152 Z' },
      { name: 'Mymensingh', lx: 170, ly: 118, d: 'M136,82 L208,78 L216,136 L142,146 L122,114 Z' },
      { name: 'Sylhet', lx: 256, ly: 138, d: 'M218,96 L296,94 L302,168 L236,184 L216,142 Z' },
      { name: 'Dhaka', lx: 168, ly: 196, d: 'M130,150 L214,142 L222,226 L186,252 L126,232 L114,186 Z' },
      { name: 'Khulna', lx: 88, ly: 274, d: 'M44,200 L114,206 L128,266 L118,352 L58,348 L40,268 Z' },
      { name: 'Barisal', lx: 162, ly: 306, d: 'M132,258 L192,256 L196,348 L134,352 Z' },
      { name: 'Chittagong', lx: 252, ly: 278, d: 'M224,188 L286,182 L302,268 L294,376 L252,368 L226,294 L200,256 Z' }
    ];

    const ySlicer = $('#salesYearSlicer');
    ySlicer.innerHTML =
      `<button type="button" class="spill on" data-y="all">All (2023–26)</button>` +
      S.years.map((y, i) => `<button type="button" class="spill" data-y="${i}">${y}</button>`).join('');

    const cSlicer = $('#salesChannelSlicer');
    cSlicer.innerHTML =
      `<button type="button" class="spill on" data-c="all">All Channels</button>` +
      S.channels.map((c, i) => `<button type="button" class="spill" data-c="${i}">${esc(c)}</button>`).join('');

    const dSelect = $('#salesDivSelect');
    dSelect.innerHTML =
      `<option value="all">All 8 Divisions</option>` +
      S.divisions.map((d, i) => `<option value="${i}">${esc(d)}</option>`).join('');

    $('#vbaYear').innerHTML = S.years.map((y, i) => `<option value="${i}" ${y === 2026 ? 'selected' : ''}>${y}</option>`).join('');
    $('#vbaMonth').innerHTML = S.months.map((m, i) => `<option value="${i}">${m}</option>`).join('');
    $('#vbaDiv').innerHTML = S.divisions.map((d, i) => `<option value="${i}">${esc(d)}</option>`).join('');
    $('#vbaChan').innerHTML = S.channels.map((c, i) => `<option value="${i}" ${c === 'E-Commerce' ? 'selected' : ''}>${esc(c)}</option>`).join('');
    $('#vbaProd').innerHTML = S.products.map((p, i) => `<option value="${i}">${esc(p)}</option>`).join('');

    function syncVbaReps() {
      const dName = S.divisions[Number($('#vbaDiv').value) || 0];
      const cName = S.channels[Number($('#vbaChan').value) || 0];
      const valid = S.roster[`${dName}|${cName}`] || ['Sadman', 'Rofiq', 'Anik'];
      $('#vbaRep').innerHTML = valid.map((r) => `<option value="${esc(r)}">${esc(r)}</option>`).join('');
      syncVbaPreview();
    }

    function syncVbaPreview() {
      const pi = Number($('#vbaProd').value) || 0;
      const units = Math.max(1, Number($('#vbaUnits').value) || 0);
      const pr = S.pricing[pi];
      const gross = units * pr.unitPrice;
      const net = gross * (1 - pr.discountRate);
      const profit = net - units * pr.unitCost;
      $('#vbaCalcPreview').innerHTML = `<span>Net: <b>${fmtBDT(net)}</b></span><span>Profit: <b>${fmtBDT(profit)}</b></span>`;
    }

    ['vbaDiv', 'vbaChan'].forEach((id) => $('#' + id)?.addEventListener('change', syncVbaReps));
    ['vbaProd', 'vbaUnits'].forEach((id) => $('#' + id)?.addEventListener('input', syncVbaPreview));
    syncVbaReps();

    function renderSalesBI() {
      const fy = salesState.year === 'all' ? null : Number(salesState.year);
      const fc = salesState.chan === 'all' ? null : Number(salesState.chan);
      const fd = salesState.div === 'all' ? null : Number(salesState.div);

      $$('.spill', ySlicer).forEach((b) => b.classList.toggle('on', b.dataset.y === String(salesState.year)));
      $$('.spill', cSlicer).forEach((b) => b.classList.toggle('on', b.dataset.c === String(salesState.chan)));
      dSelect.value = String(salesState.div);
      $('#salesMapBadge').textContent = fd === null ? 'All Bangladesh (8 Divisions)' : S.divisions[fd] + ' Division';
      $('#vbaSimCountBadge').textContent = `${salesState.simRows.length} Live Row${salesState.simRows.length === 1 ? '' : 's'} Added`;

      let totUnits = 0, totNet = 0, totProf = 0, ecomNet = 0, allChanNet = 0;
      const divTotals = new Array(S.divisions.length).fill(0);
      const prodTotals = S.products.map(() => ({ u: 0, net: 0, prof: 0 }));
      const chanTotals = S.channels.map(() => ({ u: 0, net: 0, prof: 0 }));
      const monthTotals = S.months.map(() => ({ net: 0, prof: 0 }));
      const repMap = new Map();
      const ecomIdx = S.channels.indexOf('E-Commerce');

      const allYdcp = S.ydcp.concat(salesState.simRows.map((r) => [r.yi, r.di, r.ci, r.pi, r.u, r.net, r.prof]));
      for (let i = 0; i < allYdcp.length; i++) {
        const [yi, di, ci, pi, u, net, prof] = allYdcp[i];
        if (fy !== null && yi !== fy) continue;

        if (fc === null || ci === fc) divTotals[di] += net;
        if (fd === null || di === fd) {
          chanTotals[ci].u += u;
          chanTotals[ci].net += net;
          chanTotals[ci].prof += prof;
          allChanNet += net;
          if (ci === ecomIdx) ecomNet += net;
        }
        if ((fd === null || di === fd) && (fc === null || ci === fc)) {
          totUnits += u;
          totNet += net;
          totProf += prof;
          prodTotals[pi].u += u;
          prodTotals[pi].net += net;
          prodTotals[pi].prof += prof;
        }
      }

      const allYdcm = S.ydcm.concat(salesState.simRows.map((r) => [r.yi, r.di, r.ci, r.mi, r.u, r.net, r.prof]));
      for (let i = 0; i < allYdcm.length; i++) {
        const [yi, di, ci, mi, , net, prof] = allYdcm[i];
        if ((fy === null || yi === fy) && (fd === null || di === fd) && (fc === null || ci === fc)) {
          monthTotals[mi].net += net;
          monthTotals[mi].prof += prof;
        }
      }

      const allReps = S.reps.concat(salesState.simRows.map((r) => [r.yi, r.di, r.ci, r.rep, r.u, r.net, r.prof]));
      for (let i = 0; i < allReps.length; i++) {
        const [yi, di, ci, rep, u, net, prof] = allReps[i];
        if ((fy === null || yi === fy) && (fd === null || di === fd) && (fc === null || ci === fc)) {
          const prev = repMap.get(rep) || { name: rep, div: S.divisions[di], chan: S.channels[ci], u: 0, net: 0, prof: 0 };
          prev.u += u;
          prev.net += net;
          prev.prof += prof;
          repMap.set(rep, prev);
        }
      }

      const marginPct = totNet > 0 ? ((totProf / totNet) * 100).toFixed(1) : '0.0';
      const ecomShare = allChanNet > 0 ? ((ecomNet / allChanNet) * 100).toFixed(1) : '0.0';

      $('#salesKpiStrip').innerHTML = `
        <div class="bikpi"><small>Net Sales Revenue</small><strong>${fmtBDT(totNet)}</strong><em>${fmtInt(S.totalTransactions + salesState.simRows.length)} Modeled Rows</em></div>
        <div class="bikpi bikpi--bronze"><small>Gross Profit</small><strong>${fmtBDT(totProf)}</strong><em>${marginPct}% Gross Margin</em></div>
        <div class="bikpi"><small>Total Units Sold</small><strong>${fmtInt(totUnits)}</strong><em>8 FMCG Product Lines</em></div>
        <div class="bikpi bikpi--bronze"><small>e-Commerce Revenue</small><strong>${fmtBDT(ecomNet)}</strong><em>${ecomShare}% Omnichannel Share</em></div>
        <div class="bikpi"><small>e-Commerce YoY Lift</small><strong>+48.3%</strong><em>৳4.50M ('23) → ৳6.68M ('26)</em></div>
      `;

      const maxDiv = Math.max(1, ...divTotals);
      $('#bdMapSvg').innerHTML = BD_POLYGONS.map((poly) => {
        const di = S.divisions.indexOf(poly.name);
        const val = divTotals[di] || 0;
        const ratio = val / maxDiv;
        const isSelected = fd === di;
        const fill = isSelected
          ? '#D83F87'
          : `rgba(14, 148, 178, ${(0.18 + ratio * 0.62).toFixed(2)})`;
        return `
          <g class="bd-div-node ${isSelected ? 'active' : ''}" data-di="${di}">
            <path d="${poly.d}" fill="${fill}"><title>${poly.name}: ${fmtBDT(val)}</title></path>
            <text x="${poly.lx}" y="${poly.ly}" text-anchor="middle">${poly.name}</text>
            <text x="${poly.lx}" y="${poly.ly + 12}" text-anchor="middle" style="fill:${isSelected ? '#FFFFFF' : '#072852'};font-size:8.5px;font-weight:700">${fmtBDT(val)}</text>
          </g>`;
      }).join('');

      const sortedDivs = S.divisions
        .map((name, di) => ({ name, di, val: divTotals[di] }))
        .sort((a, b) => b.val - a.val);
      $('#salesDivBars').innerHTML = sortedDivs
        .map(
          (d) => `
        <div class="div-bar-row ${fd === d.di ? 'on' : ''}" data-di="${d.di}">
          <div class="div-bar-top"><span>${esc(d.name)}</span><em>${fmtBDT(d.val)}</em></div>
          <div class="div-bar-track"><div class="div-bar-fill" style="width:${((d.val / maxDiv) * 100).toFixed(1)}%"></div></div>
        </div>`
        )
        .join('');

      const maxM = Math.max(1, ...monthTotals.map((m) => m.net));
      const W = 520, H = 170, padL = 14, padR = 14, padT = 16, padB = 26;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const ptsNet = monthTotals.map((m, i) => [padL + (i / 11) * plotW, padT + plotH - (m.net / maxM) * plotH]);
      const ptsProf = monthTotals.map((m, i) => [padL + (i / 11) * plotW, padT + plotH - (m.prof / maxM) * plotH]);
      const linePath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const areaNet = `${linePath(ptsNet)} L${(padL + plotW).toFixed(1)},${padT + plotH} L${padL},${padT + plotH} Z`;
      const areaProf = `${linePath(ptsProf)} L${(padL + plotW).toFixed(1)},${padT + plotH} L${padL},${padT + plotH} Z`;

      $('#salesMonthChart').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Monthly Net Sales and Gross Profit Chart">
          <defs>
            <linearGradient id="mNetG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0A61C9" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#22B8CF" stop-opacity="0.02"/>
            </linearGradient>
            <linearGradient id="mProfG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#D83F87" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#D83F87" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <path d="${areaNet}" fill="url(#mNetG)"/>
          <path d="${linePath(ptsNet)}" fill="none" stroke="#0A61C9" stroke-width="2.6"/>
          <path d="${areaProf}" fill="url(#mProfG)"/>
          <path d="${linePath(ptsProf)}" fill="none" stroke="#D83F87" stroke-width="2.3"/>
          ${ptsNet
            .map(
              (p, i) => `
            <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="#FFFFFF" stroke="#0A61C9" stroke-width="2">
              <title>${S.months[i]}: Net ${fmtBDT(monthTotals[i].net)} | Profit ${fmtBDT(monthTotals[i].prof)}</title>
            </circle>
            <text x="${p[0].toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="#3F5B78" font-family="JetBrains Mono" font-size="9.5" font-weight="600">${S.months[i]}</text>`
            )
            .join('')}
        </svg>`;

      $('#salesChannelChart').innerHTML = S.channels
        .map((name, ci) => {
          const c = chanTotals[ci];
          const share = allChanNet > 0 ? ((c.net / allChanNet) * 100).toFixed(1) : '0.0';
          return `
          <div class="chan-tile ${name === 'E-Commerce' ? 'chan-tile--ecom' : ''} ${fc === ci ? 'on' : ''}" data-ci="${ci}">
            <small>${esc(name)}</small>
            <strong>${fmtBDT(c.net)}</strong>
            <span>${share}% share</span>
          </div>`;
        })
        .join('');

      const sortedProds = S.products
        .map((name, pi) => ({ name, ...prodTotals[pi] }))
        .sort((a, b) => b.net - a.net);
      const maxProd = Math.max(1, sortedProds[0]?.net || 1);
      $('#salesProductChart').innerHTML = sortedProds
        .map((p) => {
          const mg = p.net > 0 ? ((p.prof / p.net) * 100).toFixed(1) : '0.0';
          return `
          <div class="hbar-item">
            <div class="hbar-meta"><span>${esc(p.name)}</span><span>${fmtBDT(p.net)} · ${mg}% GM</span></div>
            <div class="hbar-track"><div class="hbar-fill" style="width:${((p.net / maxProd) * 100).toFixed(1)}%"></div></div>
          </div>`;
        })
        .join('');

      const topReps = Array.from(repMap.values())
        .sort((a, b) => b.net - a.net)
        .slice(0, 6);
      $('#salesRepLeaderboard').innerHTML = topReps
        .map(
          (r, idx) => `
        <div class="rep-row">
          <div><b>#${idx + 1} ${esc(r.name)}</b><small>${esc(r.div)} · ${esc(r.chan)}</small></div>
          <em>${fmtBDT(r.net)}</em>
        </div>`
        )
        .join('');
    }

    ySlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) { salesState.year = b.dataset.y; renderSalesBI(); }
    });
    cSlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) { salesState.chan = b.dataset.c; renderSalesBI(); }
    });
    dSelect.addEventListener('change', () => {
      salesState.div = dSelect.value;
      renderSalesBI();
    });
    $('#bdMapSvg').addEventListener('click', (e) => {
      const node = e.target.closest('.bd-div-node');
      if (!node) return;
      const di = node.dataset.di;
      salesState.div = String(salesState.div) === di ? 'all' : di;
      renderSalesBI();
    });
    $('#salesDivBars').addEventListener('click', (e) => {
      const row = e.target.closest('.div-bar-row');
      if (!row) return;
      const di = row.dataset.di;
      salesState.div = String(salesState.div) === di ? 'all' : di;
      renderSalesBI();
    });
    $('#salesChannelChart').addEventListener('click', (e) => {
      const tile = e.target.closest('.chan-tile');
      if (!tile) return;
      const ci = tile.dataset.ci;
      salesState.chan = String(salesState.chan) === ci ? 'all' : ci;
      renderSalesBI();
    });
    $('#salesResetBtn')?.addEventListener('click', () => {
      salesState.year = 'all';
      salesState.chan = 'all';
      salesState.div = 'all';
      renderSalesBI();
    });

    $('#vbaSimForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const yi = Number($('#vbaYear').value) || 0;
      const mi = Number($('#vbaMonth').value) || 0;
      const di = Number($('#vbaDiv').value) || 0;
      const ci = Number($('#vbaChan').value) || 0;
      const pi = Number($('#vbaProd').value) || 0;
      const rep = $('#vbaRep').value || 'Sadman';
      const u = Math.max(1, Number($('#vbaUnits').value) || 100);
      const pr = S.pricing[pi];
      const gross = u * pr.unitPrice;
      const net = gross * (1 - pr.discountRate);
      const prof = net - u * pr.unitCost;

      salesState.simRows.push({ yi, mi, di, ci, pi, rep, u, net, prof });
      const rowNum = S.totalTransactions + salesState.simRows.length;
      $('#vbaConsole').textContent = `[VBA OK] Row #${fmtInt(rowNum)} appended → ${S.divisions[di]} | ${S.channels[ci]} | ${rep} | ${S.products[pi]} (${fmtInt(u)} u = ${fmtBDT(net)}). PivotCaches refreshed.`;
      showToast(`VBA Macro appended ${fmtBDT(net)} to Live Sales Cube!`);
      renderSalesBI();
    });

    $('#vbaResetSimBtn')?.addEventListener('click', () => {
      salesState.simRows = [];
      $('#vbaConsole').textContent = `Simulation cleared · Reverted to baseline ${fmtInt(S.totalTransactions)} workbook transactions.`;
      renderSalesBI();
    });

    renderSalesBI();
  }

  /* ---------------- 6B. POWER BI HR WORKFORCE & ATTRITION (.PBIX) ---------------- */
  const H = BI.hr;
  if (H) {
    const hrState = { dept: 'all', age: 'all', ot: 'all' };
    const PALETTE = ['#0A61C9', '#0E94B2', '#D83F87', '#5B46C8', '#0D9488', '#38BDF8', '#EC4899'];

    const deptSlicer = $('#hrDeptSlicer');
    deptSlicer.innerHTML =
      `<button type="button" class="spill on" data-d="all">All Depts</button>` +
      H.depts.map((d, i) => `<button type="button" class="spill" data-d="${i}">${esc(d)}</button>`).join('');

    const ageSlicer = $('#hrAgeSlicer');
    ageSlicer.innerHTML =
      `<button type="button" class="spill on" data-a="all">All Ages</button>` +
      H.ageGroups.map((a, i) => `<button type="button" class="spill" data-a="${i}">${esc(a)}</button>`).join('');

    const otSlicer = $('#hrOtSlicer');
    otSlicer.innerHTML =
      `<button type="button" class="spill on" data-o="all">All</button>` +
      H.overTimes.map((o, i) => `<button type="button" class="spill" data-o="${i}">OT: ${esc(o)}</button>`).join('');

    function renderHrBI() {
      const fd = hrState.dept === 'all' ? null : Number(hrState.dept);
      const fa = hrState.age === 'all' ? null : Number(hrState.age);
      const fo = hrState.ot === 'all' ? null : Number(hrState.ot);

      $$('.spill', deptSlicer).forEach((b) => b.classList.toggle('on', b.dataset.d === String(hrState.dept)));
      $$('.spill', ageSlicer).forEach((b) => b.classList.toggle('on', b.dataset.a === String(hrState.age)));
      $$('.spill', otSlicer).forEach((b) => b.classList.toggle('on', b.dataset.o === String(hrState.ot)));

      let tot = 0, attr = 0, sumAge = 0, sumTenure = 0;
      const deptCounts = H.depts.map(() => ({ tot: 0, attr: 0 }));
      const genderCounts = H.genders.map(() => ({ tot: 0, attr: 0 }));
      const roleSat = H.jobRoles.map(() => ({ tot: 0, attr: 0, sat: [0, 0, 0, 0] }));
      const salBins = [
        { label: '<30K', min: 0, max: 29, attr: 0, tot: 0 },
        { label: '30–45K', min: 30, max: 44, attr: 0, tot: 0 },
        { label: '45–60K', min: 45, max: 59, attr: 0, tot: 0 },
        { label: '60–75K', min: 60, max: 74, attr: 0, tot: 0 },
        { label: '75–90K', min: 75, max: 89, attr: 0, tot: 0 },
        { label: '90K+', min: 90, max: 999, attr: 0, tot: 0 }
      ];
      const expBuckets = [
        { label: '0–2y', min: 0, max: 2, attr: 0 },
        { label: '3–5y', min: 3, max: 5, attr: 0 },
        { label: '6–9y', min: 6, max: 9, attr: 0 },
        { label: '10–14y', min: 10, max: 14, attr: 0 },
        { label: '15–20y', min: 15, max: 20, attr: 0 },
        { label: '21y+', min: 21, max: 99, attr: 0 }
      ];

      for (let i = 0; i < H.rows.length; i++) {
        const r = H.rows[i];
        if (fd !== null && r[0] !== fd) continue;
        if (fa !== null && r[1] !== fa) continue;
        if (fo !== null && r[3] !== fo) continue;

        tot++;
        const isA = r[10] === 1;
        if (isA) attr++;
        sumAge += r[8];
        sumTenure += r[9];

        deptCounts[r[0]].tot++;
        if (isA) deptCounts[r[0]].attr++;
        genderCounts[r[2]].tot++;
        if (isA) genderCounts[r[2]].attr++;

        const rs = roleSat[r[4]];
        rs.tot++;
        if (isA) rs.attr++;
        rs.sat[Math.max(0, Math.min(3, r[5] - 1))]++;

        for (let b = 0; b < salBins.length; b++) {
          if (r[6] >= salBins[b].min && r[6] <= salBins[b].max) {
            salBins[b].tot++;
            if (isA) salBins[b].attr++;
            break;
          }
        }
        if (isA) {
          for (let e = 0; e < expBuckets.length; e++) {
            if (r[7] >= expBuckets[e].min && r[7] <= expBuckets[e].max) {
              expBuckets[e].attr++;
              break;
            }
          }
        }
      }

      const activeEmp = tot - attr;
      const attrPct = tot > 0 ? ((attr / tot) * 100).toFixed(2) : '0.00';
      const avgAge = tot > 0 ? (sumAge / tot).toFixed(1) : '0.0';
      const avgTen = tot > 0 ? (sumTenure / tot).toFixed(1) : '0.0';

      $('#hrKpiStrip').innerHTML = `
        <div class="bikpi"><small>Total Employees</small><strong>${fmtInt(tot)}</strong><em>DAX COUNTROWS</em></div>
        <div class="bikpi"><small>Active Workforce</small><strong>${fmtInt(activeEmp)}</strong><em>Retention ${(100 - Number(attrPct)).toFixed(1)}%</em></div>
        <div class="bikpi bikpi--bronze"><small>Attrition Count</small><strong>${fmtInt(attr)}</strong><em>Separated Staff</em></div>
        <div class="bikpi bikpi--bronze"><small>Attrition Rate</small><strong>${attrPct}%</strong><em>DAX DIVIDE Measure</em></div>
        <div class="bikpi"><small>Average Age</small><strong>${avgAge}</strong><em>Years Old</em></div>
        <div class="bikpi"><small>Avg. Tenure</small><strong>${avgTen} yr</strong><em>Years at Company</em></div>
      `;

      const totalAttrSafe = Math.max(1, attr);
      let cum = 0;
      const R = 52, C = 2 * Math.PI * R;
      const arcs = H.depts.map((name, idx) => {
        const val = deptCounts[idx].attr;
        const frac = val / totalAttrSafe;
        const dash = frac * C;
        const offset = -cum * C;
        cum += frac;
        return `<circle cx="70" cy="70" r="${R}" fill="none" stroke="${PALETTE[idx % PALETTE.length]}" stroke-width="18" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" transform="rotate(-90 70 70)"><title>${name}: ${val} Attrition</title></circle>`;
      }).join('');

      $('#hrDeptDonut').innerHTML = `
        <svg viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(10,97,201,0.10)" stroke-width="18"/>
          ${attr > 0 ? arcs : ''}
          <text x="70" y="67" text-anchor="middle" fill="#072852" font-family="JetBrains Mono" font-size="16" font-weight="800">${attr}</text>
          <text x="70" y="83" text-anchor="middle" fill="#0E94B2" font-family="JetBrains Mono" font-size="9" font-weight="700">ATTRITION</text>
        </svg>
        <div class="donut-legend">
          ${H.depts
            .map(
              (d, idx) => `
            <div class="dleg-row" data-di="${idx}">
              <span><i class="dleg-dot" style="background:${PALETTE[idx % PALETTE.length]}"></i>${esc(d)}</span>
              <b style="font-family:var(--font-mono)">${deptCounts[idx].attr}</b>
            </div>`
            )
            .join('')}
        </div>`;

      const maxSal = Math.max(1, ...salBins.map((b) => b.attr));
      $('#hrSalaryChart').innerHTML = `
        <svg viewBox="0 0 340 170">
          ${salBins
            .map((b, i) => {
              const bw = 36;
              const x = 16 + i * 54;
              const bh = Math.max(4, (b.attr / maxSal) * 110);
              const y = 138 - bh;
              return `
                <rect x="${x}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="6" fill="url(#salG)">
                  <title>${b.label}: ${b.attr} Attrition / ${b.tot} Staff</title>
                </rect>
                <text x="${x + bw / 2}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="#072852" font-family="JetBrains Mono" font-size="10" font-weight="800">${b.attr}</text>
                <text x="${x + bw / 2}" y="156" text-anchor="middle" fill="#3F5B78" font-family="JetBrains Mono" font-size="9.5" font-weight="600">${b.label}</text>`;
            })
            .join('')}
          <defs>
            <linearGradient id="salG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22B8CF"/>
              <stop offset="100%" stop-color="#0A61C9"/>
            </linearGradient>
          </defs>
        </svg>`;

      const maxExp = Math.max(1, ...expBuckets.map((e) => e.attr));
      const ePts = expBuckets.map((e, i) => [24 + (i / 5) * 292, 118 - (e.attr / maxExp) * 90]);
      const eLine = ePts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      $('#hrExpChart').innerHTML = `
        <svg viewBox="0 0 340 142">
          <path d="${eLine} L316,118 L24,118 Z" fill="rgba(14,148,178,0.18)"/>
          <path d="${eLine}" fill="none" stroke="#0A61C9" stroke-width="2.6"/>
          ${ePts
            .map(
              (p, i) => `
            <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="#FFFFFF" stroke="#D83F87" stroke-width="2.2"/>
            <text x="${p[0].toFixed(1)}" y="${(p[1] - 7).toFixed(1)}" text-anchor="middle" fill="#072852" font-family="JetBrains Mono" font-size="9.5" font-weight="700">${expBuckets[i].attr}</text>
            <text x="${p[0].toFixed(1)}" y="135" text-anchor="middle" fill="#3F5B78" font-family="JetBrains Mono" font-size="9.5" font-weight="600">${expBuckets[i].label}</text>`
            )
            .join('')}
        </svg>`;

      $('#hrGenderSplit').innerHTML = H.genders
        .map((g, idx) => {
          const gc = genderCounts[idx];
          const rate = gc.tot > 0 ? ((gc.attr / gc.tot) * 100).toFixed(1) : '0.0';
          return `<div class="gbox"><strong>${gc.attr} <small style="font-size:12px;color:#D83F87">(${rate}%)</small></strong><span>${esc(g)} · ${gc.tot} Total</span></div>`;
        })
        .join('');

      const SAT_COLS = ['#D83F87', '#7C69EF', '#0E94B2', '#0D9488'];
      $('#hrRoleMatrix').innerHTML = H.jobRoles
        .map((role, idx) => ({ role, ...roleSat[idx] }))
        .filter((r) => r.tot > 0)
        .sort((a, b) => b.tot - a.tot)
        .map((r) => {
          const rate = ((r.attr / r.tot) * 100).toFixed(1);
          const segs = r.sat
            .map((cnt, sIdx) => {
              const w = ((cnt / r.tot) * 100).toFixed(1);
              return `<span style="width:${w}%;background:${SAT_COLS[sIdx]}" title="Satisfaction ${sIdx + 1}: ${cnt}"></span>`;
            })
            .join('');
          return `
            <div class="rmat-row">
              <span class="rmat-name" title="${esc(r.role)}">${esc(r.role)}</span>
              <div class="rmat-stack">${segs}</div>
              <span class="rmat-stat">${r.attr}/${r.tot} (${rate}%)</span>
            </div>`;
        })
        .join('');

      $('#hrTreemap').innerHTML = H.depts
        .map((d, idx) => ({ d, idx, ...deptCounts[idx] }))
        .sort((a, b) => b.tot - a.tot)
        .map((c) => {
          const col = PALETTE[c.idx % PALETTE.length];
          return `
            <div class="tmap-cell" data-di="${c.idx}" style="background:linear-gradient(145deg, ${col}1F, ${col}0D);border-color:${col}55">
              <b>${esc(c.d)}</b>
              <span>${c.tot} Staff · ${c.attr} Attr.</span>
            </div>`;
        })
        .join('');
    }

    deptSlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) { hrState.dept = b.dataset.d; renderHrBI(); }
    });
    ageSlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) { hrState.age = b.dataset.a; renderHrBI(); }
    });
    otSlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) { hrState.ot = b.dataset.o; renderHrBI(); }
    });
    $('#hrDeptDonut').addEventListener('click', (e) => {
      const row = e.target.closest('.dleg-row');
      if (!row) return;
      hrState.dept = String(hrState.dept) === row.dataset.di ? 'all' : row.dataset.di;
      renderHrBI();
    });
    $('#hrTreemap').addEventListener('click', (e) => {
      const cell = e.target.closest('.tmap-cell');
      if (!cell) return;
      hrState.dept = String(hrState.dept) === cell.dataset.di ? 'all' : cell.dataset.di;
      renderHrBI();
    });
    $('#hrResetBtn')?.addEventListener('click', () => {
      hrState.dept = 'all';
      hrState.age = 'all';
      hrState.ot = 'all';
      renderHrBI();
    });

    renderHrBI();
  }

  /* ---------------- 6C. CAMPAIGN ACTIVATION ROI & 73-CREATOR MATRIX ---------------- */
  const IMPACT_DATA = [
    {
      key: 'Blitzsol & ShopZe e-Commerce',
      title: 'Blitzsol Ltd — ShopZe · CliqMart · PeopleAxis · Hishab BOI',
      desc: 'Part-Time Project Coordinator (10/2024 – 06/2025) driving e-commerce vendor onboarding, SQA testing, brand tone, and TTL/BTL activation.',
      own: [
        'Onboarded 35 new e-commerce vendors onto ShopZe marketplace',
        '98% manual SQA test accuracy across 4 digital products',
        '90% TTL Eid social custom-package conversion vs 5% cold BTL leaflet benchmark',
        '100% product sell-out leading ShopZe booth at Reunion XXV (Dhanmondi Club)',
        'Prepared investor pitch deck helping directors sign Motsho as ShopZe partner'
      ],
      kpis: [['92%', 'Brand Engagement'], ['98%', 'SQA Accuracy'], ['90%', 'Eid TTL Conv.'], ['100%', 'Booth Sell-Out']],
      bars: [['Reunion XXV Stall Sell-Out', 100, '100%'], ['Manual SQA Accuracy', 98, '98%'], ['Social Engagement Rate', 92, '92%'], ['Custom Eid TTL Conversion', 90, '90%'], ['Ramadan Custom Packaging', 87, '87%']]
    },
    {
      key: 'Wanderlust Lead Funnel',
      title: 'Wanderlust Trails Travels Ltd (03/2026 – Present)',
      desc: 'Part-Time Sales & Marketing Executive scaling short-form reel reach, engagement, and direct booking conversion across 127 produced media assets.',
      own: [
        'Produced 106 short-form travel reels & 21 promotional posters',
        'Boosted social media views by +83% and engagement by +53.2%',
        'Generated 25 qualified sales leads converting at 20%'
      ],
      kpis: [['+83%', 'Views Lift'], ['+53.2%', 'Engagement'], ['20%', 'Lead Conv.'], ['127', 'Media Assets']],
      bars: [['Social Views Lift', 83, '+83%'], ['Engagement Growth', 53.2, '+53.2%'], ['Lead-to-Sale Conversion', 20, '20%']]
    },
    {
      key: 'Nestlé Bangladesh PLC',
      title: 'Nestlé Bangladesh PLC — YOUth Influencer (10/2025 – 12/2026)',
      desc: 'Driving campus-to-corporate employer branding and flagship experiential activations at AIUB.',
      own: [
        'Proposed and organized NesConnect at AIUB',
        'Proposed and brought Nestlé to AIUB Job Fair 2026',
        'Co-hosted Nescafé “Make Your World” amphitheater activation with Asiatic EXP & 2 emcees',
        'Circulated career opportunities across university student communities'
      ],
      kpis: [['3', 'Flagship Events'], ['2', 'Co-Host Emcees'], ['100%', 'Campus Delivery'], ['AIUB', 'Lead Liaison']],
      bars: [['NesConnect Launch', 100, 'Done'], ['AIUB Job Fair 2026', 100, 'Done'], ['Nescafé × Asiatic EXP', 100, 'Done']]
    },
    {
      key: 'Perfetti Van Melle',
      title: 'Perfetti Van Melle Bangladesh — Elevate 2.0 (08/2025 – 09/2026)',
      desc: 'Conceptualized, pitched, organized, and designed the full visual identity for “Unwrap Your Career With Perfetti Van Melle” at AIUB.',
      own: [
        'Successfully pitched & launched flagship campus career seminar',
        'Designed 17 posters, X-banners, CV dropboxes & circular templates',
        'Produced podcast cover art & 5 edited promotional reels'
      ],
      kpis: [['1', 'Flagship Seminar'], ['17', 'Brand Designs'], ['5', 'Reels & Podcast'], ['Elevate', 'Crest Winner']],
      bars: [['Seminar Pitch & Execution', 100, '100%'], ['Brand Design Suite', 100, '17'], ['Podcast & Reel Production', 100, '5']]
    },
    {
      key: 'SMC TVC Champion',
      title: 'SMC Safety Kit — Team Nurture (1st Place Champion)',
      desc: 'Led Team Nurture to win 1st Place Champion at the AIUB FBA TVC Production Competition (Summer 2025–26).',
      own: [
        'Scripted, directed & edited full rural-health commercial TVC',
        'Built 4-channel IMC media plan across TV, Radio, Digital & Rural activations',
        'Designed graffiti artwork, campaign posters & delivered winning stage pitch'
      ],
      kpis: [['1st', 'Place Champion'], ['4', 'IMC Channels'], ['Full', 'TVC Directed'], ['AIUB', 'FBA Trophy']],
      bars: [['Television Strategy', 100, '✓'], ['Digital & Social Video', 100, '✓'], ['Radio & Rural Outreach', 100, '✓']]
    }
  ];

  const impTabs = $('#impactTabs');
  if (impTabs) {
    impTabs.innerHTML = IMPACT_DATA.map((d, i) => `<button type="button" class="spill ${i === 0 ? 'on' : ''}" data-i="${i}">${esc(d.key)}</button>`).join('');
    const renderImpact = (i) => {
      const d = IMPACT_DATA[i];
      $$('.spill', impTabs).forEach((b, k) => b.classList.toggle('on', k === i));
      $('#impTitle').textContent = d.title;
      $('#impDesc').textContent = d.desc;
      $('#impOwn').innerHTML = d.own.map((o) => `<li>${icon('check')}<span>${esc(o)}</span></li>`).join('');
      $('#impKpis').innerHTML = d.kpis.map((k) => `<div class="akpi"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('');
      $('#impBars').innerHTML = d.bars
        .map((b) => `<div class="abar" style="--w:${Math.min(100, b[1])}%"><span>${esc(b[0])}</span><div class="abar-track"><div class="abar-fill"></div></div><em>${esc(b[2])}</em></div>`)
        .join('');
    };
    impTabs.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (b) renderImpact(Number(b.dataset.i) || 0);
    });
    renderImpact(0);
  }

  const creators = D.celebrities || [];
  function renderCreators(q = '') {
    const grid = $('#creatorInlineGrid');
    if (!grid) return;
    const needle = q.trim().toLowerCase();
    const list = creators.filter(
      (c) => !needle || `${c.name} ${c.occupation} ${(c.platforms || []).join(' ')}`.toLowerCase().includes(needle)
    );
    grid.innerHTML = list
      .map(
        (c) => `<div class="creator-chip"><b>${esc(c.name)}</b><span>${esc(c.occupation)} · ${esc((c.platforms || []).join(', '))}</span></div>`
      )
      .join('');
  }
  $('#creatorSearchInput')?.addEventListener('input', (e) => renderCreators(e.target.value));
  renderCreators();

  /* ==========================================================================
     7. CHAPTER 07 · COMPLETE CAREER LEDGER (INCL. NILAVRO) & CAMPAIGNS
     ========================================================================== */
  const ROLES = [
    {
      cat: 'work',
      when: '03/2026 – Present',
      org: 'Wanderlust Trails Travels Ltd',
      role: 'Part-Time Sales & Marketing Executive',
      logo: 'assets/drive/wanderlust/WhatsApp Image 2026-10-21 at 18.02.33 (1).jpg',
      pts: [
        'Boosted social media views by +83% and engagement by +53.2% by creating, managing, and publishing short-form reels and promotional posters.',
        'Generated 25 qualified sales leads achieving a 20% conversion rate.'
      ]
    },
    {
      cat: 'work',
      when: '10/2024 – 06/2025',
      org: 'Blitzsol Ltd (ShopZe · CliqMart · PeopleAxis · Hishab BOI)',
      role: 'Part-Time Project Coordinator',
      logo: 'assets/prev/exp-blitzsol.jpg',
      pts: [
        'Managed 4 brands by onboarding 35 new e-commerce vendors and executing manual SQA with 98% test accuracy.',
        'Led Brand Designing (slogan & brand tone) and social media management achieving a 92% engagement rate.',
        'Launched BTL marketing campaign for ShopZe (5% conversion), Ramadan custom packaging (87% success rate), and Reunion XXV booth (100% sell-out).',
        'Prepared investor pitch deck helping directors sign Motsho as a partner of ShopZe; coordinated recruitment for 30+ applicants.'
      ]
    },
    {
      cat: 'work',
      when: '12/2022 – 06/2023',
      org: 'Nilavro — The Event Planner',
      role: 'Executive, Sales & Marketing (Part-Time)',
      logo: 'assets/prev/exp-nilavro.jpg',
      pts: [
        'Established relationships with key customers to ensure high satisfaction across event products and services.',
        'Monitored sales progress against target objectives within assigned territory in Dhaka.',
        'Identified new commercial and event partnership opportunities through active client networking.'
      ]
    },
    {
      cat: 'lead',
      when: '10/2025 – 12/2026',
      org: 'Nestlé Bangladesh PLC',
      role: 'YOUth Influencer',
      logo: 'assets/pro/pro_03.jpg',
      pts: [
        'Proposed and organized NesConnect at AIUB; proposed and brought Nestlé to AIUB Job Fair 2026.',
        'Organized Nescafé’s “Make Your World” campaign at AIUB with Asiatic EXP (brought two emcees and co-hosted the entire activation).',
        'Circulated job vacancies and employer-brand posts across university student groups.'
      ]
    },
    {
      cat: 'lead',
      when: '08/2025 – 09/2026',
      org: 'Perfetti Van Melle Bangladesh Pvt. Ltd',
      role: 'Elevate 2.0 Campus Ambassador',
      logo: 'assets/pro/pro_04.jpg',
      pts: [
        'Conceptualized, pitched, launched, and organized the flagship campus connect seminar “Unwrap Your Career With Perfetti Van Melle” at AIUB.',
        'Created visual branding assets including event posters, job circular templates, podcast cover art, and promotional reels.'
      ]
    },
    {
      cat: 'lead',
      when: '2024 – 2026',
      org: 'AIUB Performing Arts Club (APAC)',
      role: 'Music Executive · Pianist & Keyboardist',
      logo: 'assets/drive/others/APAC LOGO PPNNGG.png',
      pts: [
        'Champion of Kristy Inter-University Music Fest 2025 (organized by Khulna University) & Champion of BUP Folk Fest 2024.',
        'Launched Meet & Greet with Oni Hasan 2024; organized 30+ concerts and recruited 200+ members.'
      ]
    },
    {
      cat: 'lead',
      when: '2025 – 2026',
      org: 'AIUB Business Club (ABC)',
      role: 'General Member',
      logo: 'assets/prev/edu-aiub.jpg',
      pts: ['Assisted in marketing, content writing, event logistics, and technical execution across flagship business events.']
    },
    {
      cat: 'lead',
      when: '2019 – 2021',
      org: 'B.A.F Shaheen Photography Club',
      role: 'Co-Founder',
      logo: 'assets/prev/photo-club-1.jpg',
      pts: [
        'Launched campus photography competition, managed event logistics, and served as photographer & cinematographer.',
        'Recruited 40+ members and attended online seminars as invited guest.'
      ]
    },
    {
      cat: 'lead',
      when: 'Industrial Immersion',
      org: 'FMCG & Manufacturing Factory Visits',
      role: 'Supply-Chain & Production Floor Exposure',
      logo: 'assets/events/factory-visit-team.jpg',
      pts: ['Visited factories of Perfetti Van Melle Bangladesh Pvt Ltd, Savoy Ice Cream, Akij Bakery, and Akij Jute Mill.']
    }
  ];

  const expList = $('#expList');
  function renderRoles(filter = 'all') {
    if (!expList) return;
    const items = ROLES.filter((r) => filter === 'all' || r.cat === filter);
    expList.innerHTML = items
      .map((r) => {
        const primaryPt = r.pts[0] || '';
        const extraPts = r.pts.slice(1);
        return `
      <article class="tl-card">
        <div class="tl-logo-box">
          ${r.logo ? `<img src="${esc(r.logo)}" alt="${esc(r.org)}" loading="lazy" />` : `<span class="tl-logo-monogram">${esc(r.org.slice(0, 2))}</span>`}
        </div>
        <div class="tl-content">
          <div class="tl-top">
            <strong class="tl-org">${icon(r.cat === 'work' ? 'brief' : 'spark')}<span>${esc(r.org)}</span></strong>
            <span class="tl-period ${r.cat === 'work' ? 'tl-period--crimson' : ''}">${esc(r.when)}</span>
          </div>
          <h3>${esc(r.role)}</h3>
          <ul class="tl-bullets">
            <li>${esc(primaryPt)}</li>
            ${extraPts.map((p) => `<li class="tl-extra-li">${esc(p)}</li>`).join('')}
          </ul>
          ${
            extraPts.length
              ? `<button type="button" class="tl-expand-btn" data-count="${extraPts.length}">+ ${extraPts.length} more achievement${extraPts.length > 1 ? 's' : ''} ▾</button>`
              : ''
          }
        </div>
      </article>`;
      })
      .join('');

    $$('.tl-expand-btn', expList).forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.tl-card');
        const open = card.classList.toggle('is-expanded');
        const cnt = btn.dataset.count;
        btn.textContent = open ? 'Show compact summary ▴' : `+ ${cnt} more achievement${cnt > 1 ? 's' : ''} ▾`;
        setTimeout(updateScrollTelemetry, 40);
      });
    });
  }
  $$('#expTabs .fpill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#expTabs .fpill').forEach((b) => b.classList.toggle('on', b === btn));
      renderRoles(btn.dataset.t);
    });
  });
  renderRoles('all');

  /* Modal Lightbox */
  const modal = $('#modal');
  function openModal(title, cat, html) {
    $$('.pstage-video').forEach((v) => v.pause());
    $('#mTitle').textContent = title;
    $('#mCat').textContent = cat || '';
    $('#mStage').innerHTML = html;
    modal?.classList.add('open');
    document.body.classList.add('menu-locked');
  }
  function closeModal() {
    modal?.classList.remove('open');
    if ($('#mStage')) $('#mStage').innerHTML = '';
    document.body.classList.remove('menu-locked');
  }
  $('#mClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  const cleanTitle = (t) => String(t || '').replace(/\s*[—-]\s*Original file:.*$/i, '');

  // Direct Native MP4 Lookup Table (instant HTML5 video playback without Drive iframe clutter!)
  const REPO_CDN = 'https://isayathossaink.github.io/isayat-ihk/';
  const DIRECT_MP4_FILES = {
    'AQMe3PJq_1yPdXejDc0rxjIk1nnUIxRkfQRDJ-eCWs89Vp2pAoNfzcGvt3fG_aiwKyirjB0SBddO5Lfo3S3X6X0FrGdsxGHVM5JkS2QRb-Pn5Q.mp4': 'assets/drive/favourites/Copy of AQMe3PJq_1yPdXejDc0rxjIk1nnUIxRkfQRDJ-eCWs89Vp2pAoNfzcGvt3fG_aiwKyirjB0SBddO5Lfo3S3X6X0FrGdsxGHVM5JkS2QRb-Pn5Q.mp4',
    'AQMKf9eqLvROUNezPxCO5ks_1xKxl5weIRzawA3AKdeYMOMI3nC1oUfICiMJ5js5pdoy1BljgrcfoSXYP3JIgmg.mp4': 'assets/drive/shopze/AQMKf9eqLvROUNezPxCO5ks_1xKxl5weIRzawA3AKdeYMOMI3nC1oUfICiMJ5js5pdoy1BljgrcfoSXYP3JIgmg.mp4',
    'AQMp26o1dFX55Ab6aCYabwyU03PEjoRD6KwPZRsTq8sGRrLkVf7BaOGhPKzvbrUsAOwnC_X-8x-mv35hUUfoiQxADpVvOtW2BMwvGeD-IOsgTg.mp4': 'assets/drive/shopze/AQMp26o1dFX55Ab6aCYabwyU03PEjoRD6KwPZRsTq8sGRrLkVf7BaOGhPKzvbrUsAOwnC_X-8x-mv35hUUfoiQxADpVvOtW2BMwvGeD-IOsgTg.mp4',
    'AQMTPqQaSfhhktOB-w5-Tqq4JL2uQy_s3f5u6QhGyEqqheguxADW0emOAVO_iHHLlwretVNGWQm30Ng0lzOumx16.mp4': 'assets/drive/shopze/AQMTPqQaSfhhktOB-w5-Tqq4JL2uQy_s3f5u6QhGyEqqheguxADW0emOAVO_iHHLlwretVNGWQm30Ng0lzOumx16.mp4',
    'AQN-dNz6TSZnMNN4nZAmu4Jrjim7rYBQsbyB72Qyy_RGV8-YlZX9NMbCsXFSs85NPwImONIUm3-pWt3sQj_NngC3.mp4': 'assets/drive/shopze/AQN-dNz6TSZnMNN4nZAmu4Jrjim7rYBQsbyB72Qyy_RGV8-YlZX9NMbCsXFSs85NPwImONIUm3-pWt3sQj_NngC3.mp4',
    'AQN7JT-M9ixQunFr6ZyQnVMC_bvbdZ19w1bgelRiQ_p9f9j6gKPAhDH-7GPre02Hqb5IuoUSFq88sfvORZX9lAWLSdPcslgLyEW2eY3dIlCdmg.mp4': 'assets/drive/shopze/AQN7JT-M9ixQunFr6ZyQnVMC_bvbdZ19w1bgelRiQ_p9f9j6gKPAhDH-7GPre02Hqb5IuoUSFq88sfvORZX9lAWLSdPcslgLyEW2eY3dIlCdmg.mp4',
    'AQN9PDcQ7Oc01ZDannFQQkSPxTlk-hfq8HQhdxsjh79pSCHMTtI7D5XMZJ7Sby8O6EAX9E8ztAyCePk9pHmADlc.mp4': 'assets/drive/shopze/AQN9PDcQ7Oc01ZDannFQQkSPxTlk-hfq8HQhdxsjh79pSCHMTtI7D5XMZJ7Sby8O6EAX9E8ztAyCePk9pHmADlc.mp4',
    'AQNc5kehadhrH6vX2Dvyp4w901FNh8gf8zQWr8637YvFgNjSl680Vp6KW-ye8hNJy2A9-PqJ7tEGt7UrbDJcPjO8.mp4': 'assets/drive/shopze/AQNc5kehadhrH6vX2Dvyp4w901FNh8gf8zQWr8637YvFgNjSl680Vp6KW-ye8hNJy2A9-PqJ7tEGt7UrbDJcPjO8.mp4',
    'AQNVjJHhOEjBxLWOjVH03EaOij1_q_62e0xDcTl_U6ZmmNc_No0S7NdLgpLrDE5wf6YYKGCw3hbl_kV_3Uiyulk.mp4': 'assets/drive/shopze/AQNVjJHhOEjBxLWOjVH03EaOij1_q_62e0xDcTl_U6ZmmNc_No0S7NdLgpLrDE5wf6YYKGCw3hbl_kV_3Uiyulk.mp4',
    'AQO-vl5o82l_UM13ZETqZNTSrN8nnHo4rU4vmDXvMBjo-k1J1hdCpfFpeywnRtROSjIe5nJjIL16S04ru4Y7IkU2r2vACJK3XLF_G4XbhBYNSw.mp4': 'assets/drive/shopze/AQO-vl5o82l_UM13ZETqZNTSrN8nnHo4rU4vmDXvMBjo-k1J1hdCpfFpeywnRtROSjIe5nJjIL16S04ru4Y7IkU2r2vACJK3XLF_G4XbhBYNSw.mp4',
    'AQOjZENWUiNJyYjyy9KktWZ6NLNbg1zQ710oCD4YYPssty2tjxHO81xSzl3Uqo_SizT7GmJOzYzlc5x_Vj5JEAhTcGp6C0q0u1lZ8CQG6gSMOw.mp4': 'assets/drive/shopze/AQOjZENWUiNJyYjyy9KktWZ6NLNbg1zQ710oCD4YYPssty2tjxHO81xSzl3Uqo_SizT7GmJOzYzlc5x_Vj5JEAhTcGp6C0q0u1lZ8CQG6gSMOw.mp4',
    'AQOwRSCBB0Jr1t0gD5ZoKandgSNWtTZfuMscikk-x05P_97INHXY_wJYSfQHIzQlZOIH-NtOv6H7TPkJCY-O6-8R.mp4': 'assets/drive/shopze/AQOwRSCBB0Jr1t0gD5ZoKandgSNWtTZfuMscikk-x05P_97INHXY_wJYSfQHIzQlZOIH-NtOv6H7TPkJCY-O6-8R.mp4',
    'AQOZ4P_WdbJFqmCPlvRRBHIGFpLH09VO-_nBI7JA96udSZPNy3ktSKnDDfqhkYm86tRVNAxRIyGsjT9mpObxE_-p.mp4': 'assets/drive/shopze/AQOZ4P_WdbJFqmCPlvRRBHIGFpLH09VO-_nBI7JA96udSZPNy3ktSKnDDfqhkYm86tRVNAxRIyGsjT9mpObxE_-p.mp4',
    'AQP4-uKFY_GAVxVb-ZEDnLmMfKS41UvGOZ9dlLU31QAC2fz-3hMML_oon034luwCcQBYjwGegitLOwdEZpvKY4nN.mp4': 'assets/drive/shopze/AQP4-uKFY_GAVxVb-ZEDnLmMfKS41UvGOZ9dlLU31QAC2fz-3hMML_oon034luwCcQBYjwGegitLOwdEZpvKY4nN.mp4',
    'AQPCFqO3FzKfK_c2yqSj8aSXNtfp3WrEjEKwKuRloDWgBLiR8U7iQP1Cmx6q3hmYcO3UiPnQM0TgC4hqGbUt6Og.mp4': 'assets/drive/shopze/AQPCFqO3FzKfK_c2yqSj8aSXNtfp3WrEjEKwKuRloDWgBLiR8U7iQP1Cmx6q3hmYcO3UiPnQM0TgC4hqGbUt6Og.mp4',
    'AQPiX0Jm5JcwgqoKrG64O07XwGzLbUW7WDNs2d_d4Rc2AztBnbXWDYHSEMTFmb-lGZnMH9dwb9H0qemGEb-WUwWC.mp4': 'assets/drive/shopze/AQPiX0Jm5JcwgqoKrG64O07XwGzLbUW7WDNs2d_d4Rc2AztBnbXWDYHSEMTFmb-lGZnMH9dwb9H0qemGEb-WUwWC.mp4',
    'AQPvL4lwDLXioFH0J46cnmaYKlLpxu_uPtv8xexzJR7PEafZlhIccx2C5LNqmg1H_yBghnAvWePZ8LuBu-Mn_o3W.mp4': 'assets/drive/shopze/AQPvL4lwDLXioFH0J46cnmaYKlLpxu_uPtv8xexzJR7PEafZlhIccx2C5LNqmg1H_yBghnAvWePZ8LuBu-Mn_o3W.mp4',
    'AQPXf1dWp63b5HbHBN5PQTLh3MmYT5Iq-F2C-CsxDpHSO3KfKWrMEHK9IrR_zpjfwuS0tOZepP4k4reHvdRIQZzv.mp4': 'assets/drive/shopze/AQPXf1dWp63b5HbHBN5PQTLh3MmYT5Iq-F2C-CsxDpHSO3KfKWrMEHK9IrR_zpjfwuS0tOZepP4k4reHvdRIQZzv.mp4'
  };

  function resolveDirectMp4(it) {
    if (it.localVideo) return it.localVideo;
    const desc = String(it.desc || '');
    const title = String(it.title || '');
    if (desc.includes('Original file:')) {
      const orig = desc.split('Original file:').pop().trim();
      const bare = orig.replace(/^Copy of\s+/i, '').trim();
      if (DIRECT_MP4_FILES[orig]) return DIRECT_MP4_FILES[orig];
      if (DIRECT_MP4_FILES[bare]) return DIRECT_MP4_FILES[bare];
    }
    if (/PVM Podcast/i.test(title + desc)) return 'assets/videos/pvm-podcast.mp4';
    if (/PVM reel/i.test(title + desc)) return 'assets/videos/pvm-elevate-reel.mp4';
    if (/SMC SAFETY KIT TVC/i.test(title + desc)) return 'assets/hero/smc-clip.mp4';
    return null;
  }

  function openMediaItem(it) {
    const directMp4 = resolveDirectMp4(it);
    if (directMp4) {
      const encodedRel = directMp4.split('/').map((seg) => encodeURIComponent(seg)).join('/');
      const cdnUrl = REPO_CDN + encodedRel;
      const driveLink = it.driveViewUrl || it.drivePreviewUrl || '';
      openModal(
        cleanTitle(it.title),
        it.category,
        `<div class="modal-media-frame modal-media-frame--cinema">
           <video class="modal-native-video" poster="${esc(it.poster || it.thumb || '')}" controls autoplay playsinline preload="auto">
             <source src="${esc(encodedRel)}" type="video/mp4" />
             <source src="${esc(cdnUrl)}" type="video/mp4" />
           </video>
         </div>
         ${
           driveLink
             ? `<div class="modal-video-foot">
                  <span>Instant HD Playback · Native Video &amp; Audio</span>
                  <a class="btn btn-bronze btn-xs" href="${esc(driveLink)}" target="_blank" rel="noopener"><span>Open in Google Drive</span>${icon('ext')}</a>
                </div>`
             : ''
         }`
      );
      return;
    }
    if (it.type === 'video') {
      const url = it.drivePreviewUrl;
      openModal(
        cleanTitle(it.title),
        it.category,
        url
          ? `<div class="modal-media-frame modal-media-frame--drive">
               <iframe class="modal-drive-iframe" src="${esc(url)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
             </div>
             <div class="modal-video-foot">
               <span>Full-Viewport Cinema Stream · Google Drive HD</span>
               <a class="btn btn-bronze btn-xs" href="${esc(it.driveViewUrl || url)}" target="_blank" rel="noopener"><span>Open in Google Drive</span>${icon('ext')}</a>
             </div>`
          : '<p>Video preview unavailable.</p>'
      );
    } else {
      openModal(
        cleanTitle(it.title),
        it.category,
        `<div class="modal-media-frame">
           <img class="big" src="${esc(it.src)}" alt="${esc(cleanTitle(it.title))}" />
         </div>
         ${it.desc ? `<p style="margin-top:14px;text-align:center;color:#3F5B78;font-size:14px;">${esc(cleanTitle(it.desc))}</p>` : ''}`
      );
    }
  }

  function createMediaTile(it) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'media-tile';
    const thumb = it.thumb || it.poster || it.src;
    btn.innerHTML = `
      <div class="media-tile-box">
        <img src="${esc(thumb)}" alt="${esc(cleanTitle(it.title))}" loading="lazy" />
        ${it.type === 'video' ? `<span class="tile-play">${icon('play')}</span>` : ''}
      </div>
      <span class="tile-cap">${esc(cleanTitle(it.title))}</span>
      <span class="tile-sub">${esc(it.category || '')}</span>
    `;
    btn.addEventListener('click', () => openMediaItem(it));
    return btn;
  }

  const camps = D.campaigns || [];
  const pGrid = $('#projectsGrid');
  if (pGrid) {
    pGrid.innerHTML = camps
      .map(
        (c, i) => `
      <button type="button" class="proj-card" data-idx="${i}">
        <div class="proj-img">
          <img src="${esc(c.cover)}" alt="${esc(c.title)}" loading="lazy" />
          <span class="proj-badge">${esc(c.badge)}</span>
        </div>
        <div class="proj-body">
          <div class="proj-meta">${esc(c.org)} · ${esc(c.period)}</div>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.summary)}</p>
          <div class="proj-tags">${(c.kpis || []).slice(0, 4).map((k) => `<span>${esc(k)}</span>`).join('')}</div>
          <span class="proj-open">Inspect Deliverables &amp; Media (${(c.mediaItems || []).length}) ${icon('arrow')}</span>
        </div>
      </button>`
      )
      .join('');

    pGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.proj-card');
      if (!card) return;
      const c = camps[Number(card.dataset.idx) || 0];
      openModal(
        c.title,
        `${c.org} · ${c.period}`,
        `<div class="proj-modal-top">
           <div>
             <p>${esc(c.fullStory)}</p>
             <div class="proj-tags" style="margin-top:14px;">${(c.kpis || []).map((k) => `<span style="background:#EAF5FC;color:#072852">${esc(k)}</span>`).join('')}</div>
           </div>
           <img src="${esc(c.cover)}" alt="${esc(c.title)}" />
         </div>
         <div class="studio-grid" id="projModalGrid"></div>`
      );
      const g = $('#projModalGrid');
      (c.mediaItems || []).forEach((m) => g?.appendChild(createMediaTile(m)));
    });
  }

  /* ==========================================================================
     8. CHAPTER 08 · DIRECT-PLAY CINEMA, PIANO STAGE & 346-WORK STUDIO VAULT
     ========================================================================== */
  const PLAYABLE_FILMS = [
    {
      cat: 'commercial',
      badge: 'OFFICIAL INTRO · 15S',
      kicker: 'ISAYAT HOSSAIN KHAN · PORTFOLIO INTRO',
      title: 'Official Portfolio Intro Film (Full HD)',
      desc: 'My personal welcome film introducing my work across FMCG brand activation, BI analytics, AI-assisted platforms, and music.',
      src: 'assets/videos/ihk-intro.mp4',
      poster: 'assets/pro/pro_01.jpg'
    },
    {
      cat: 'piano',
      badge: 'GRAND PIANO · AUDIO',
      kicker: 'WARFAZE · ACOUSTIC GRAND PIANO (1:13)',
      title: 'Obak Bhalobasha — Acoustic Grand Piano',
      desc: 'Full live acoustic grand piano performance from my Cacophony! sessions.',
      src: 'assets/music/piano-obak-bhalobasha.mp4',
      poster: 'assets/music/piano-closeup-2.jpg',
      ext: 'https://www.facebook.com/reel/1156137205721806/'
    },
    {
      cat: 'piano',
      badge: 'GRAND PIANO · AUDIO',
      kicker: 'HANS ZIMMER · GRAND PIANO (1:28)',
      title: 'Interstellar Main Theme — Grand Piano',
      desc: 'Cinematic arpeggio arrangement performed on acoustic grand piano.',
      src: 'assets/music/piano-interstellar.mp4',
      poster: 'assets/music/piano-perspective.jpg',
      ext: 'https://www.facebook.com/reel/409122741486264/'
    },
    {
      cat: 'piano',
      badge: 'GRAND PIANO · AUDIO',
      kicker: 'MEDLEY · YAMAHA & GRAND KEYS (0:30)',
      title: 'Right Here Waiting · Ode to Joy · Ekushey',
      desc: 'Melodic piano medley blending classic balladry with Ekushey February tribute.',
      src: 'assets/music/piano-right-here-waiting.mp4',
      poster: 'assets/music/piano-closeup-1.jpg',
      ext: 'https://www.facebook.com/reel/3864048470489359/'
    },
    {
      cat: 'commercial',
      badge: 'PVM ELEVATE 2.0',
      kicker: 'PERFETTI VAN MELLE · CAMPUS REEL',
      title: 'Unwrap Your Career — Elevate 2.0 Reel',
      desc: 'Edited promotional reel launching Perfetti Van Melle’s flagship AIUB seminar.',
      src: 'assets/videos/pvm-elevate-reel.mp4',
      poster: 'assets/posters/pvm__PVM reel.mp4.jpg',
      ext: 'https://drive.google.com/file/d/1Dd7zoz1J8LzZKz2FvoGR5UPbwZbV0tRj/view?usp=sharing'
    },
    {
      cat: 'commercial',
      badge: 'TVC CHAMPION',
      kicker: 'SMC SAFETY KIT · 1ST PLACE TVC',
      title: 'SMC Safety Kit — Winning Commercial TVC',
      desc: 'Directed & edited TVC clip; open Full HD Cinema to watch the complete film.',
      src: 'assets/hero/smc-clip.mp4',
      poster: 'assets/drive/smc/Final Revised SMC Poster.jpg',
      drivePreview: 'https://drive.google.com/file/d/1uLX4lwIwQ08TVPtHeIhRhK_N729uHODF/preview',
      ext: 'https://drive.google.com/file/d/1uLX4lwIwQ08TVPtHeIhRhK_N729uHODF/view?usp=sharing'
    },
    {
      cat: 'commercial',
      badge: '+83% VIEWS LIFT',
      kicker: 'WANDERLUST TRAILS · COMMERCIAL REEL',
      title: 'Wanderlust High-Converting Travel Reel',
      desc: 'Short-form commercial reel architecture driving +83% views & 20% lead conversion.',
      src: 'assets/videos/wanderlust-reel.mp4',
      poster: 'assets/drive/wanderlust/WhatsApp Image 2026-10-21 at 18.02.33 (1).jpg',
      ext: 'https://drive.google.com/file/d/1qoII8aMky-8vorl7Wbc0eORKgY7FVp6R/view?usp=sharing'
    },
    {
      cat: 'commercial',
      badge: '92% ENGAGEMENT',
      kicker: 'SHOPZE · E-COMMERCE ACTIVATION',
      title: 'ShopZe Marketplace Promotional Reel',
      desc: 'e-Commerce motion creative contributing to ShopZe’s 92% social engagement rate.',
      src: 'assets/videos/shopze-reel.mp4',
      poster: 'assets/drive/blitzsol/IMG-20250530-WA0040.jpg'
    },
    {
      cat: 'commercial',
      badge: 'PODCAST MOTION',
      kicker: 'PERFETTI VAN MELLE · PODCAST INTRO',
      title: 'Unwrapped: Sales Truth — Podcast Motion',
      desc: 'Branded motion opener & visual packaging created under PVM Elevate 2.0.',
      src: 'assets/videos/pvm-podcast.mp4',
      poster: 'assets/posters/pvm__PVM Podcast.mp4.jpg',
      ext: 'https://drive.google.com/file/d/1WFbu4jM1RHoFwgXjkzupjhjijYVbbGJR/view?usp=sharing'
    }
  ];

  const pStageGrid = $('#playableStageGrid');
  function renderPlayableStage(filter = 'all') {
    if (!pStageGrid) return;
    const list = PLAYABLE_FILMS.filter((f) => filter === 'all' || f.cat === filter);
    pStageGrid.innerHTML = list
      .map((f) => {
        const realIdx = PLAYABLE_FILMS.indexOf(f);
        return `
        <article class="pstage-card" data-fidx="${realIdx}">
          <div class="pstage-frame">
            <span class="pstage-badge">
              ${icon(f.cat === 'piano' ? 'music' : 'vol')}<span>${esc(f.badge)}</span>
            </span>
            <span class="eq-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <div class="pstage-inner">
              <img class="pstage-ambient" src="${esc(f.poster)}" alt="" aria-hidden="true" loading="lazy" />
              <video class="pstage-video" src="${esc(f.src)}" poster="${esc(f.poster)}" preload="metadata" playsinline></video>
              <button type="button" class="pstage-play-overlay" aria-label="Play ${esc(f.title)}">
                <span class="play-orb">${icon('play')}</span>
              </button>
            </div>
          </div>
          <div class="pstage-body">
            <small>${esc(f.kicker)}</small>
            <h4>${esc(f.title)}</h4>
            <p>${esc(f.desc)}</p>
            <div class="pstage-foot">
              <button type="button" class="btn btn-aegean btn-xs js-inline-play">${icon('play')}<span>Play Inline</span></button>
              <button type="button" class="btn btn-glass btn-xs js-cinema-expand">${icon('eye')}<span>Cinema</span></button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    $$('.pstage-card', pStageGrid).forEach((card) => {
      const vid = $('.pstage-video', card);
      const inlineBtn = $('.js-inline-play', card);
      const overlayBtn = $('.pstage-play-overlay', card);
      const expandBtn = $('.js-cinema-expand', card);
      const f = PLAYABLE_FILMS[Number(card.dataset.fidx) || 0];

      const togglePlay = () => {
        if (!vid) return;
        if (vid.paused) {
          $$('.pstage-video').forEach((other) => {
            if (other !== vid) other.pause();
          });
          vid.controls = true;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      };

      vid?.addEventListener('play', () => {
        card.classList.add('is-playing');
        if (inlineBtn) inlineBtn.innerHTML = `${icon('pause')}<span>Pause</span>`;
      });
      vid?.addEventListener('pause', () => {
        card.classList.remove('is-playing');
        if (inlineBtn) inlineBtn.innerHTML = `${icon('play')}<span>Play Inline</span>`;
      });
      vid?.addEventListener('ended', () => {
        card.classList.remove('is-playing');
        vid.controls = false;
        if (inlineBtn) inlineBtn.innerHTML = `${icon('play')}<span>Replay</span>`;
      });

      overlayBtn?.addEventListener('click', togglePlay);
      inlineBtn?.addEventListener('click', togglePlay);
      expandBtn?.addEventListener('click', () => {
        if (f.drivePreview) {
          openMediaItem({ title: f.title, category: f.kicker, type: 'video', drivePreviewUrl: f.drivePreview, driveViewUrl: f.ext });
        } else {
          openMediaItem({ title: f.title, category: f.kicker, localVideo: f.src, poster: f.poster });
        }
      });
    });
  }

  $$('#cinemaFilterTabs .fpill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#cinemaFilterTabs .fpill').forEach((b) => b.classList.toggle('on', b === btn));
      renderPlayableStage(btn.dataset.cf);
    });
  });
  renderPlayableStage('all');

  const STUDIO_CATS = [
    ['highlights', 'Featured Highlights', (i) => i.tabs.includes('favourites') || i.tabs.includes('pro')],
    ['videos', 'Video Editing & Reels', (i) => i.type === 'video'],
    ['branding', 'Brand & Print Design', (i) => i.tabs.includes('branding')],
    ['pvm', 'Perfetti Van Melle', (i) => i.tabs.includes('pvm')],
    ['shopze', 'ShopZe & Blitzsol', (i) => i.tabs.includes('shopze')],
    ['wanderlust', 'Wanderlust Trails', (i) => i.tabs.includes('wanderlust')],
    ['stage', 'Events, Stage & Music', (i) => i.tabs.includes('music_photo') || i.tabs.includes('pro')]
  ];

  const allStudio = D.studioItems || [];
  let activeStudioCat = 'highlights';
  let studioQuery = '';
  let studioLimit = 24;

  const sTabs = $('#studioTabs');
  const sGrid = $('#studioGrid');
  const sMore = $('#studioMoreBtn');

  if (sTabs && sGrid) {
    sTabs.innerHTML = STUDIO_CATS.map(([id, label]) => `<button type="button" class="fpill ${id === activeStudioCat ? 'on' : ''}" data-c="${id}">${esc(label)}</button>`).join('');

    const renderStudio = (reset) => {
      if (reset) studioLimit = 24;
      const matcher = STUDIO_CATS.find((c) => c[0] === activeStudioCat)[2];
      const filtered = allStudio.filter(
        (it) => matcher(it) && (!studioQuery || (cleanTitle(it.title) + ' ' + it.category).toLowerCase().includes(studioQuery))
      );
      sGrid.innerHTML = '';
      filtered.slice(0, studioLimit).forEach((it) => sGrid.appendChild(createMediaTile(it)));
      const rem = filtered.length - studioLimit;
      if (sMore) {
        sMore.style.display = rem > 0 ? '' : 'none';
        sMore.textContent = `Load More Works (${rem} remaining of ${filtered.length})`;
      }
    };

    sTabs.addEventListener('click', (e) => {
      const b = e.target.closest('.fpill');
      if (!b) return;
      activeStudioCat = b.dataset.c;
      $$('.fpill', sTabs).forEach((x) => x.classList.toggle('on', x === b));
      renderStudio(true);
    });
    $('#studioSearch')?.addEventListener('input', (e) => {
      studioQuery = e.target.value.trim().toLowerCase();
      renderStudio(true);
    });
    sMore?.addEventListener('click', () => {
      studioLimit += 24;
      renderStudio(false);
    });
    renderStudio(true);
  }

  const JOURNAL_LOCAL_VIDEO = {
    '1156137205721806': 'assets/music/piano-obak-bhalobasha.mp4',
    '409122741486264': 'assets/music/piano-interstellar.mp4',
    '3864048470489359': 'assets/music/piano-right-here-waiting.mp4'
  };

  const journalList = D.journalItems || [];
  const jGrid = $('#journalGrid');
  if (jGrid) {
    const renderJournal = (filter) => {
      const items = journalList.filter((x) => filter === 'all' || x.cat === filter);
      jGrid.innerHTML = items
        .map((x) => {
          const idx = journalList.indexOf(x);
          const imgStyle = x.img && x.img.includes('piano-')
            ? 'object-position:50% 78%'
            : x.img && x.img.includes('li_cert')
            ? 'object-fit:contain;background:#EEF6FC;padding:6px'
            : '';
          return `
          <button type="button" class="jcard" data-idx="${idx}">
            <div class="jcard-img">
              <img src="${esc(x.img)}" alt="${esc(x.title)}" loading="lazy" style="${imgStyle}" />
              <span class="jcard-badge ${x.cat === 'music' ? 'jcard-badge--music' : ''}">
                ${icon(x.cat === 'music' ? 'music' : x.cat === 'linkedin' ? 'linkedin' : 'spark')}
                ${esc(x.tag)}
              </span>
              ${x.video ? `<span class="tile-play">${icon('play')}</span>` : ''}
            </div>
            <div class="jcard-body">
              <span class="jcard-date">${esc(x.date)}</span>
              <h3>${esc(x.title)}</h3>
              <p>${esc(x.excerpt)}</p>
              <div class="jcard-foot"><span>${x.video ? 'Play Video & Story' : 'Read Full Story'}</span>${icon('arrow')}</div>
            </div>
          </button>`;
        })
        .join('');
    };

    $$('#journalTabs .fpill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('#journalTabs .fpill').forEach((x) => x.classList.toggle('on', x === btn));
        renderJournal(btn.dataset.j);
      });
    });

    jGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.jcard');
      if (!card) return;
      const x = journalList[Number(card.dataset.idx) || 0];
      const matchId = Object.keys(JOURNAL_LOCAL_VIDEO).find((k) => String(x.url || '').includes(k));
      const localMp4 = matchId ? JOURNAL_LOCAL_VIDEO[matchId] : null;
      const isMojankoPost = String(x.title || '').includes('120+ Games');

      openModal(
        x.title,
        `${x.tag} · ${x.date}`,
        `<div class="proj-modal-top">
           <div>
             <p style="line-height:1.75;">${esc(x.body)}</p>
             <div style="margin-top:20px;display:flex;gap:10px;flex-wrap:wrap;">
               ${isMojankoPost ? `<a class="btn btn-aegean btn-sm" href="https://mojanko.surge.sh/" target="_blank" rel="noopener"><span>Play Mojanko Live</span>${icon('ext')}</a>` : ''}
               <a class="btn btn-bronze btn-sm" href="${esc(x.url)}" target="_blank" rel="noopener">
                 <span>${esc(x.urlLabel || 'Open Original Post')}</span>${icon('ext')}
               </a>
             </div>
           </div>
           ${
             localMp4
               ? `<div class="modal-media-frame"><video src="${esc(localMp4)}" poster="${esc(x.img)}" controls autoplay playsinline style="max-height:380px"></video></div>`
               : `<img src="${esc(x.img)}" alt="${esc(x.title)}" />`
           }
         </div>`
      );
    });

    renderJournal('all');
  }

  /* ==========================================================================
     9. CHAPTER 09 · CREDENTIALS, TROPHIES, 20 COURSES & CONTACT DESK
     ========================================================================== */
  const AWARDS = [
    ['assets/pro/pro_06.jpg', 'Champion — TVC Production Competition', 'AIUB Faculty of Business Administration · Summer 2025–26', '1st Place Champion', false],
    ['assets/social/ig_DYVILMRFCOU.jpg', 'Dean’s Award 2026', 'American International University-Bangladesh', 'Academic Honor', false],
    ['assets/prev/cert-bizcomps.jpg', 'Runner-Up — BizComps A-Z 2024', 'Attention Network National Competition', 'National Runner-Up', true],
    ['assets/pro/pro_04.jpg', 'ELEVATE Campus Ambassador Crest', 'Perfetti Van Melle Bangladesh · Certificate & Trophy', 'Elevate 2.0', false],
    ['assets/pro/pro_05.jpg', 'Certificate of Appreciation & Crest', 'American International University-Bangladesh', 'AIUB Leadership', false],
    ['assets/prev/folk-fest.jpg', 'Champion — BUP Folk Fest 2024', 'AIUB Performing Arts Club · Inter-University Win', 'Music Champion', false],
    ['assets/prev/cert-google.jpg', 'Fundamentals of Digital Marketing', 'Google Skillshop · Credential ID 205508272', 'Google Certified', true],
    ['assets/social/li_cert_powerquery.jpg', 'Excel: Power Query (Get & Transform)', 'LinkedIn Learning · Business Intelligence', 'Data & BI', true],
    ['assets/prev/cert-yamaha-1.jpg', 'Professional Course in Piano', 'Yamaha Music Bangladesh', 'Yamaha Certified', true]
  ];

  const awGrid = $('#awardsGrid');
  if (awGrid) {
    awGrid.innerHTML = AWARDS.map(
      (a, idx) => `
      <button type="button" class="award-card" data-i="${idx}">
        <div class="award-img ${a[4] ? 'award-img--doc' : ''}">
          <img src="${a[0]}" alt="${esc(a[1])}" loading="lazy" />
        </div>
        <div class="award-body">
          <span class="award-tag">${esc(a[3])}</span>
          <h4>${esc(a[1])}</h4>
          <small>${esc(a[2])}</small>
        </div>
      </button>`
    ).join('');

    awGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.award-card');
      if (!card) return;
      const a = AWARDS[Number(card.dataset.i) || 0];
      openModal(a[1], a[2], `<div class="modal-media-frame"><img class="big" src="${a[0]}" alt="${esc(a[1])}" /></div>`);
    });
  }

  const cGrid = $('#coursesGrid');
  if (cGrid) {
    cGrid.innerHTML = (D.courses || [])
      .map(
        (c, i) => `
      <div class="course-card">
        <div class="course-head">
          <span class="course-ico course-ico--${i % 4}">${icon('shield')}</span>
          <b>${esc(c.name)}</b>
        </div>
        <span>${esc(c.issuer || '')}</span>
        <em>${esc(c.date || '')}${c.credentialId ? ' · ID ' + esc(c.credentialId) : ''}</em>
        ${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">Verify Credential ↗</a>` : ''}
      </div>`
      )
      .join('');
  }

  const openCvModal = () =>
    openModal(
      'Isayat Hossain Khan — Updated One-Page Executive Resume',
      'Synchronized Visual CV · Marketing, Business Analytics & AIAD',
      `<div class="modal-media-frame" style="background:#FAF8F3">
         <img class="big" src="assets/brand/Isayat_Hossain_Khan_Resume.jpg" alt="Isayat Hossain Khan Updated Resume" />
       </div>
       <div style="text-align:center;margin-top:18px;">
         <a href="assets/brand/Isayat_Hossain_Khan_Resume.pdf" download class="btn btn-bronze">
           ${icon('down')}<span>Download Updated CV (PDF)</span>
         </a>
       </div>`
    );

  $('#openCvFullBtn')?.addEventListener('click', openCvModal);
  $('#cvThumbBtn')?.addEventListener('click', openCvModal);
  $('#heroPreviewCvBtn')?.addEventListener('click', openCvModal);

  $('#copyEmailBtn')?.addEventListener('click', () => {
    navigator.clipboard
      ?.writeText('isayathossaink@gmail.com')
      .then(() => {
        if ($('#copyEmailText')) $('#copyEmailText').textContent = 'Copied to clipboard!';
        showToast('Copied isayathossaink@gmail.com');
        setTimeout(() => {
          if ($('#copyEmailText')) $('#copyEmailText').textContent = 'Copy isayathossaink@gmail.com';
        }, 2400);
      })
      .catch(() => {});
  });

  $('#contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = encodeURIComponent('Recruitment / Portfolio Inquiry — ' + $('#cfName').value);
    const body = encodeURIComponent(
      $('#cfMsg').value + '\n\nFrom: ' + $('#cfName').value + ' <' + $('#cfEmail').value + '>'
    );
    if ($('#cfStatus')) $('#cfStatus').textContent = 'Opening your email client…';
    location.href = `mailto:isayathossaink@gmail.com?subject=${subject}&body=${body}`;
  });

  /* ==========================================================================
     10. SITE-WIDE PREMIUM INTERACTIVE VFX: SPECULAR SPOTLIGHT CARDS, MAGNETIC
         CTAS & KINETIC TELEMETRY COUNTER ROLL-UP
     ========================================================================== */
  const spotlightCards = $$('.qlink-card, .wportal-card, .prod-card, .bi-card, .tl-card, .award-card, .tele-card');
  spotlightCards.forEach((card) => {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        card.style.setProperty('--mx', `${x.toFixed(1)}px`);
        card.style.setProperty('--my', `${y.toFixed(1)}px`);
      },
      { passive: true }
    );
  });

  // Subtle Magnetic Hover Pull on Hero & Section Primary Buttons (Desktop)
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.hero-actions .btn, .js-open-ai-widget').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // Kinetic Telemetry KPI Counter Roll-Up when Hero Enters View
  const teleNums = $$('.tele-card strong');
  if (teleNums.length && 'IntersectionObserver' in window) {
    const animateKpi = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const raw = el.textContent.trim();
      const match = raw.match(/^([+]?)([\d,]+)(.*)$/);
      if (!match) return;
      const prefix = match[1];
      const target = parseInt(match[2].replace(/,/g, ''), 10);
      const suffix = match[3];
      const start = performance.now();
      const dur = 1100;
      const step = (now) => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${val.toLocaleString('en-US')}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = raw;
      };
      requestAnimationFrame(step);
    };
    const kpiObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            animateKpi(en.target);
            kpiObs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    teleNums.forEach((el) => kpiObs.observe(el));
  }
  // Expose clean hooks for v8 Star Wars VR Motion Engine (Search Expand, Origin Menus, Intro Gate)
  window.IHK_PORTFOLIO = {
    switchPage,
    openModal,
    showToast,
    getActivePage: () => activePageId
  };
})();
