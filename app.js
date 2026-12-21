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
    if (v >= 1e7) return '৳' + (v / 1e6).toFixed(2) + 'M';
    if (v >= 1e6) return '৳' + (v / 1e6).toFixed(2) + 'M';
    if (v >= 1e3) return '৳' + (v / 1e3).toFixed(1) + 'K';
    return '৳' + Math.round(v).toLocaleString('en-US');
  };

  if ($('#yr')) $('#yr').textContent = new Date().getFullYear();

  /* ==========================================================================
     0. PERMANENT HOST OVERLAY SUPPRESSION & FAST BOOT CURTAIN
     ========================================================================== */
  const purgeHostBadge = () => {
    $$('#nl-badge-frame, #nl-hud-frame, iframe[title="Powered by Netlify"]').forEach((el) => el.remove());
  };
  purgeHostBadge();
  new MutationObserver(purgeHostBadge).observe(document.documentElement, { childList: true, subtree: true });

  const curtain = $('#bootCurtain');
  const dismissCurtain = () => curtain && curtain.classList.add('done');
  setTimeout(dismissCurtain, 820);
  curtain?.addEventListener('click', dismissCurtain);
  addEventListener('scroll', dismissCurtain, { once: true, passive: true });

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
     1. TOP PROGRESS LASER, SMOOTH CHAPTER JUMP & SCROLL-SPY (ZERO SCROLL-HIJACK)
     ========================================================================== */
  const prog = $('#topProgress');
  addEventListener(
    'scroll',
    () => {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - h.clientHeight);
      if (prog) prog.style.width = ((scrollY / max) * 100).toFixed(2) + '%';
    },
    { passive: true }
  );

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

  function highlightNav(ch) {
    $$('.nav-link[data-goto]').forEach((a) => a.classList.toggle('active', a.dataset.goto === ch));
    $$('.rail-node[data-goto]').forEach((a) => a.classList.toggle('active', a.dataset.goto === ch));
    $$('.mob-nav-row[data-goto]').forEach((a) => a.classList.toggle('active', a.dataset.goto === ch));
    $$('.mob-dock-item[data-goto]').forEach((a) => a.classList.toggle('active', a.dataset.goto === ch));
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-goto]');
    if (!link) return;
    const id = link.dataset.goto;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    toggleMobileDrawer(false);
    highlightNav(id);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });

  if ('IntersectionObserver' in window) {
    const secObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && en.target.dataset.chapter) {
            highlightNav(en.target.dataset.chapter);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );
    $$('.chapter-sec').forEach((sec) => secObs.observe(sec));
  }

  /* Subtle 3D Specular Card Tilt on Desktop */
  if (matchMedia('(pointer: fine)').matches) {
    $$('.tilt-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1100px) rotateY(${(px * 4.5).toFixed(2)}deg) rotateX(${(-py * 4.5).toFixed(2)}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ==========================================================================
     2. HERO NEURAL TELEMETRY CANVAS + UNOBSTRUCTED 8-SCENE CINEMA VIEWPORT
     ========================================================================== */
  const fxCanvas = $('#heroFxCanvas');
  let heroVisible = true;
  if (fxCanvas && fxCanvas.getContext) {
    const ctx = fxCanvas.getContext('2d');
    let w = 0, h = 0;
    const mouse = { x: -999, y: -999 };
    const nodes = Array.from({ length: 42 }, (_, i) => ({
      x: Math.random() * 1400,
      y: Math.random() * 760,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.6 + (i % 3) * 0.8,
      crimson: i % 4 === 0
    }));

    const resizeFx = () => {
      const rect = fxCanvas.parentElement.getBoundingClientRect();
      w = fxCanvas.width = Math.max(320, Math.floor(rect.width));
      h = fxCanvas.height = Math.max(420, Math.floor(rect.height));
    };
    resizeFx();
    addEventListener('resize', resizeFx, { passive: true });
    fxCanvas.parentElement.addEventListener('mousemove', (e) => {
      const r = fxCanvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    }, { passive: true });

    const drawFx = () => {
      if (heroVisible) {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;

          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = a.x - b.x, dy = a.y - b.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < 21000) {
              const alpha = (1 - d2 / 21000) * 0.22;
              ctx.strokeStyle = a.crimson ? `rgba(225,29,72,${alpha})` : `rgba(56,189,248,${alpha})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }

          const mdx = a.x - mouse.x, mdy = a.y - mouse.y;
          const md2 = mdx * mdx + mdy * mdy;
          if (md2 < 32000) {
            ctx.strokeStyle = 'rgba(56,189,248,0.34)';
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }

          ctx.fillStyle = a.crimson ? '#FB7185' : '#38BDF8';
          ctx.beginPath();
          ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(drawFx);
    };
    requestAnimationFrame(drawFx);
  }

  const SLIDES = [
    {
      kind: 'land',
      src: 'assets/pro/pro_12.jpg',
      pos: '68% 30%',
      pill: '01 · Keynote',
      tag: 'LIVE STAGE KEYNOTE · AIUB',
      title: 'SMC Safety Kit — Winning IMC & Media Plan Keynote',
      sub: 'Team Lead · 1st Place Champion · AIUB FBA TVC Competition'
    },
    {
      kind: 'vid',
      src: 'assets/hero/smc-clip.mp4',
      pos: '50% 50%',
      pill: '02 · SMC TVC',
      tag: 'CHAMPION COMMERCIAL FILM',
      title: 'SMC Safety Kit TVC — Directed & Edited Commercial',
      sub: '4-Channel Rural & Digital IMC Campaign · Team Nurture'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_03.jpg',
      pos: '50% 20%',
      pill: '03 · Nestlé HQ',
      tag: 'NESTLÉ BANGLADESH PLC',
      title: 'YOUth Influencer at Nestlé Bangladesh Head Office',
      sub: 'NesConnect · AIUB Job Fair 2026 · Nescafé Make Your World'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_06.jpg',
      pos: '50% 18%',
      pill: '04 · Champion',
      tag: '1ST PLACE CHAMPION TROPHY',
      title: 'AIUB FBA TVC Production Competition Champion',
      sub: 'Awarded 1st Place Trophy & Certificate of Appreciation'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_04.jpg',
      pos: '50% 16%',
      pill: '05 · PVM Crest',
      tag: 'PERFETTI VAN MELLE · ELEVATE 2.0',
      title: 'Unwrap Your Career With Perfetti Van Melle',
      sub: 'Conceptualized, Pitched, Organized & Branded Flagship Seminar'
    },
    {
      kind: 'land',
      src: 'assets/pro/pro_09.jpg',
      pos: '58% 26%',
      pill: '06 · Live Keys',
      tag: 'YAMAHA PIANIST · APAC MUSIC EXEC',
      title: 'Live Yamaha Stage Performance — AIUB Performing Arts',
      sub: '2× Inter-University Music Champion · 30+ Concerts Organized'
    },
    {
      kind: 'port',
      src: 'assets/pro/pro_01.jpg',
      pos: '50% 18%',
      pill: '07 · Executive',
      tag: 'EXECUTIVE PROFILE · DHAKA',
      title: 'Marketing & Business Analytics Double-Major',
      sub: 'Dean’s Award 2026 · Power BI · SQL · Excel VBA · AIAD'
    },
    {
      kind: 'land',
      src: 'assets/pro/pro_13.jpg',
      pos: '66% 35%',
      pill: '08 · Strategy',
      tag: 'OMNICHANNEL MEDIA PLANNING',
      title: 'Presenting TV, Radio, Digital & Rural Touchpoints',
      sub: 'Data-Driven Funnel & Activation Strategy on Stage'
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
     3. CHAPTER 02 · AUTOMATIC 5-ACT SCROLLYTELLING BIOGRAPHY & RADAR
     ========================================================================== */
  const STORY_ACTS = [
    {
      act: 'ACT 01 · FOUNDATION',
      metric: 'Dean’s Award 2026 · AIUB Double-Major',
      kicker: 'ACADEMIC & ANALYTICAL CORE',
      title: 'Where Commercial Instinct Meets Quantitative Rigor',
      quote: 'BBA Double-Major in Marketing & Business Analytics at AIUB (Expected Aug 2027) after B.A.F Shaheen College Jashore.',
      img: 'assets/pro/pro_01.jpg',
      // [BRAND, e-COM, BI DATA, AIAD, MEDIA] values 0..1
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

  // Radar geometry: center (110, 108), max radius 84 at angles -90, -18, 54, 126, 198 deg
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
     4. CHAPTER 03 · LIVE BUILT PLATFORMS & GAME ARCADE SANDBOX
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
              <button type="button" class="btn btn-crimson" id="sandboxLaunchNowBtn">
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
      selectSandboxApp(appKey, true);
      $('#liveAppSandbox')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  /* Copy Credential Buttons (Sadman / 12345678) */
  document.addEventListener('click', (e) => {
    const cbtn = e.target.closest('.cred-copy-btn');
    if (!cbtn) return;
    const txt = cbtn.dataset.copy;
    const lbl = cbtn.dataset.label || 'Credential';
    navigator.clipboard?.writeText(txt).then(() => {
      showToast(`Copied ${lbl}: ${txt}`);
    }).catch(() => {});
  });

  /* ==========================================================================
     5. CHAPTER 04 · EXECUTIVE BI & E-COMMERCE ANALYTICS COMMAND CENTER
     ========================================================================== */
  $$('#biSuiteTabs .biswitch').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.bi;
      $$('#biSuiteTabs .biswitch').forEach((b) => b.classList.toggle('on', b === btn));
      $$('.bi-pane').forEach((p) => p.classList.toggle('active', p.id === 'biPane-' + target));
    });
  });

  /* ---------------- 5A. EXCEL VBA OMNICHANNEL & E-COMMERCE SALES BI ---------------- */
  const S = BI.sales;
  if (S) {
    const salesState = { year: 'all', chan: 'all', div: 'all', simRows: [] };

    // Stylized 8-Division Map of Bangladesh Polygons (320 x 390 viewBox)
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

    // Populate Slicers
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

    // Populate VBA Form Selects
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

      // Base ydcp + simulated rows
      const allYdcp = S.ydcp.concat(salesState.simRows.map((r) => [r.yi, r.di, r.ci, r.pi, r.u, r.net, r.prof]));
      for (let i = 0; i < allYdcp.length; i++) {
        const [yi, di, ci, pi, u, net, prof] = allYdcp[i];
        if (fy !== null && yi !== fy) continue;

        // Track division map (ignoring div filter so user sees comparative map, or highlighting selected)
        if (fc === null || ci === fc) {
          divTotals[di] += net;
        }
        // Track channel mix for active year + division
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

      // Monthly curve
      const allYdcm = S.ydcm.concat(salesState.simRows.map((r) => [r.yi, r.di, r.ci, r.mi, r.u, r.net, r.prof]));
      for (let i = 0; i < allYdcm.length; i++) {
        const [yi, di, ci, mi, , net, prof] = allYdcm[i];
        if ((fy === null || yi === fy) && (fd === null || di === fd) && (fc === null || ci === fc)) {
          monthTotals[mi].net += net;
          monthTotals[mi].prof += prof;
        }
      }

      // Salesperson leaderboard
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

      // Render 5 KPIs
      $('#salesKpiStrip').innerHTML = `
        <div class="bikpi"><small>Net Sales Revenue</small><strong>${fmtBDT(totNet)}</strong><em>${fmtInt(S.totalTransactions + salesState.simRows.length)} Modeled Rows</em></div>
        <div class="bikpi bikpi--crimson"><small>Gross Profit</small><strong>${fmtBDT(totProf)}</strong><em>${marginPct}% Gross Margin</em></div>
        <div class="bikpi"><small>Total Units Sold</small><strong>${fmtInt(totUnits)}</strong><em>8 FMCG Product Lines</em></div>
        <div class="bikpi bikpi--crimson"><small>e-Commerce Revenue</small><strong>${fmtBDT(ecomNet)}</strong><em>${ecomShare}% Omnichannel Share</em></div>
        <div class="bikpi"><small>e-Commerce YoY Lift</small><strong>+48.3%</strong><em>৳4.50M ('23) → ৳6.68M ('26)</em></div>
      `;

      // Render Interactive 8-Division Bangladesh SVG Map + Bars
      const maxDiv = Math.max(1, ...divTotals);
      $('#bdMapSvg').innerHTML = BD_POLYGONS.map((poly) => {
        const di = S.divisions.indexOf(poly.name);
        const val = divTotals[di] || 0;
        const ratio = val / maxDiv;
        const isSelected = fd === di;
        const fill = isSelected
          ? '#E11D48'
          : `rgba(29, 99, 255, ${(0.28 + ratio * 0.68).toFixed(2)})`;
        return `
          <g class="bd-div-node ${isSelected ? 'active' : ''}" data-di="${di}">
            <path d="${poly.d}" fill="${fill}"><title>${poly.name}: ${fmtBDT(val)}</title></path>
            <text x="${poly.lx}" y="${poly.ly}" text-anchor="middle">${poly.name}</text>
            <text x="${poly.lx}" y="${poly.ly + 12}" text-anchor="middle" style="fill:#BAE6FD;font-size:8.5px">${fmtBDT(val)}</text>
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

      // Render 12-Month Dual SVG Area Chart
      const maxM = Math.max(1, ...monthTotals.map((m) => m.net));
      const W = 520, H = 170, padL = 14, padR = 14, padT = 16, padB = 26;
      const plotW = W - padL - padR, plotH = H - padT - padB;
      const ptsNet = monthTotals.map((m, i) => [
        padL + (i / 11) * plotW,
        padT + plotH - (m.net / maxM) * plotH
      ]);
      const ptsProf = monthTotals.map((m, i) => [
        padL + (i / 11) * plotW,
        padT + plotH - (m.prof / maxM) * plotH
      ]);
      const linePath = (pts) => pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      const areaNet = `${linePath(ptsNet)} L${(padL + plotW).toFixed(1)},${padT + plotH} L${padL},${padT + plotH} Z`;
      const areaProf = `${linePath(ptsProf)} L${(padL + plotW).toFixed(1)},${padT + plotH} L${padL},${padT + plotH} Z`;

      $('#salesMonthChart').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" aria-label="Monthly Net Sales and Gross Profit Chart">
          <defs>
            <linearGradient id="mNetG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#1D63FF" stop-opacity="0.02"/>
            </linearGradient>
            <linearGradient id="mProfG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#E11D48" stop-opacity="0.45"/>
              <stop offset="100%" stop-color="#E11D48" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <path d="${areaNet}" fill="url(#mNetG)"/>
          <path d="${linePath(ptsNet)}" fill="none" stroke="#38BDF8" stroke-width="2.5"/>
          <path d="${areaProf}" fill="url(#mProfG)"/>
          <path d="${linePath(ptsProf)}" fill="none" stroke="#FB7185" stroke-width="2.2"/>
          ${ptsNet
            .map(
              (p, i) => `
            <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#FFFFFF" stroke="#1D63FF" stroke-width="1.8">
              <title>${S.months[i]}: Net ${fmtBDT(monthTotals[i].net)} | Profit ${fmtBDT(monthTotals[i].prof)}</title>
            </circle>
            <text x="${p[0].toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="9.5">${S.months[i]}</text>`
            )
            .join('')}
        </svg>`;

      // Render 5-Channel Route-to-Market Mix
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

      // Render 8 FMCG Product Categories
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

      // Render Top 6 Territory Salespersons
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
      if (!b) return;
      salesState.year = b.dataset.y;
      renderSalesBI();
    });
    cSlicer.addEventListener('click', (e) => {
      const b = e.target.closest('.spill');
      if (!b) return;
      salesState.chan = b.dataset.c;
      renderSalesBI();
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

    // Live VBA Macro Simulator Submit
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

  /* ---------------- 5B. POWER BI HR WORKFORCE & ATTRITION (.PBIX) ---------------- */
  const H = BI.hr;
  if (H) {
    const hrState = { dept: 'all', age: 'all', ot: 'all' };
    const PALETTE = ['#1D63FF', '#E11D48', '#38BDF8', '#8B5CF6', '#10B981', '#6366F1', '#EC4899'];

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

      // Row tuple: [0:dept, 1:ageGroup, 2:gender, 3:overTime, 4:jobRole, 5:jobSat, 6:incBinK, 7:totExp, 8:age, 9:yrsCo, 10:attr, 11:income]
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

      // 6 DAX KPI Cards
      $('#hrKpiStrip').innerHTML = `
        <div class="bikpi"><small>Total Employees</small><strong>${fmtInt(tot)}</strong><em>DAX COUNTROWS</em></div>
        <div class="bikpi"><small>Active Workforce</small><strong>${fmtInt(activeEmp)}</strong><em>Retention ${(100 - Number(attrPct)).toFixed(1)}%</em></div>
        <div class="bikpi bikpi--crimson"><small>Attrition Count</small><strong>${fmtInt(attr)}</strong><em>Separated Staff</em></div>
        <div class="bikpi bikpi--crimson"><small>Attrition Rate</small><strong>${attrPct}%</strong><em>DAX DIVIDE Measure</em></div>
        <div class="bikpi"><small>Average Age</small><strong>${avgAge}</strong><em>Years Old</em></div>
        <div class="bikpi"><small>Avg. Tenure</small><strong>${avgTen} yr</strong><em>Years at Company</em></div>
      `;

      // Visual 01: Attrition by Department SVG Donut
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
          <circle cx="70" cy="70" r="${R}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="18"/>
          ${attr > 0 ? arcs : ''}
          <text x="70" y="67" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono" font-size="16" font-weight="700">${attr}</text>
          <text x="70" y="83" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="9">ATTRITION</text>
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

      // Visual 02: Salary Bins Column Chart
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
                <text x="${x + bw / 2}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="#E2E8F0" font-family="JetBrains Mono" font-size="10" font-weight="700">${b.attr}</text>
                <text x="${x + bw / 2}" y="156" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="9.5">${b.label}</text>`;
            })
            .join('')}
          <defs>
            <linearGradient id="salG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#1D63FF"/>
            </linearGradient>
          </defs>
        </svg>`;

      // Visual 03: Experience Area Curve
      const maxExp = Math.max(1, ...expBuckets.map((e) => e.attr));
      const ePts = expBuckets.map((e, i) => [24 + (i / 5) * 292, 118 - (e.attr / maxExp) * 90]);
      const eLine = ePts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      $('#hrExpChart').innerHTML = `
        <svg viewBox="0 0 340 142">
          <path d="${eLine} L316,118 L24,118 Z" fill="rgba(225,29,72,0.24)"/>
          <path d="${eLine}" fill="none" stroke="#FB7185" stroke-width="2.5"/>
          ${ePts
            .map(
              (p, i) => `
            <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#FFFFFF" stroke="#E11D48" stroke-width="2"/>
            <text x="${p[0].toFixed(1)}" y="${(p[1] - 7).toFixed(1)}" text-anchor="middle" fill="#FFE4E6" font-family="JetBrains Mono" font-size="9.5">${expBuckets[i].attr}</text>
            <text x="${p[0].toFixed(1)}" y="135" text-anchor="middle" fill="#94A3B8" font-family="JetBrains Mono" font-size="9.5">${expBuckets[i].label}</text>`
            )
            .join('')}
        </svg>`;

      // Visual 04: Gender Split
      $('#hrGenderSplit').innerHTML = H.genders
        .map((g, idx) => {
          const gc = genderCounts[idx];
          const rate = gc.tot > 0 ? ((gc.attr / gc.tot) * 100).toFixed(1) : '0.0';
          return `<div class="gbox"><strong>${gc.attr} <small style="font-size:12px;color:#7DD3FC">(${rate}%)</small></strong><span>${esc(g)} · ${gc.tot} Total</span></div>`;
        })
        .join('');

      // Visual 05: Job Role x Satisfaction (1..4)
      const SAT_COLS = ['#E11D48', '#8B5CF6', '#38BDF8', '#10B981'];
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

      // Visual 06: Department Headcount Treemap
      $('#hrTreemap').innerHTML = H.depts
        .map((d, idx) => ({ d, idx, ...deptCounts[idx] }))
        .sort((a, b) => b.tot - a.tot)
        .map((c) => {
          const col = PALETTE[c.idx % PALETTE.length];
          return `
            <div class="tmap-cell" data-di="${c.idx}" style="background:linear-gradient(145deg, ${col}38, rgba(15,25,48,0.9));border-color:${col}88">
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

  /* ---------------- 5C. CAMPAIGN ACTIVATION ROI & 73-CREATOR MATRIX ---------------- */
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
     6. CHAPTER 05 · COMPLETE CAREER LEDGER (INCL. NILAVRO!) & CAMPAIGNS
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
      .map(
        (r) => `
      <article class="tl-card">
        <div class="tl-logo-box">
          ${r.logo ? `<img src="${esc(r.logo)}" alt="${esc(r.org)}" loading="lazy" />` : `<span class="tl-logo-monogram">${esc(r.org.slice(0, 2))}</span>`}
        </div>
        <div class="tl-content">
          <div class="tl-top">
            <strong class="tl-org">${esc(r.org)}</strong>
            <span class="tl-period ${r.cat === 'work' ? 'tl-period--crimson' : ''}">${esc(r.when)}</span>
          </div>
          <h3>${esc(r.role)}</h3>
          <ul>${r.pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      </article>`
      )
      .join('');
  }
  $$('#expTabs .fpill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#expTabs .fpill').forEach((b) => b.classList.toggle('on', b === btn));
      renderRoles(btn.dataset.t);
    });
  });
  renderRoles('all');

  /* Modal System (Clean Aspect-Ratio Padding for Images, Native MP4s & Drive Videos!) */
  const modal = $('#modal');
  function openModal(title, cat, html) {
    // Pause any inline playing videos so audio never clashes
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

  function openMediaItem(it) {
    if (it.localVideo) {
      openModal(
        cleanTitle(it.title),
        it.category,
        `<div class="modal-media-frame">
           <video src="${esc(it.localVideo)}" poster="${esc(it.poster || it.thumb || '')}" controls autoplay playsinline></video>
         </div>`
      );
      return;
    }
    if (it.type === 'video') {
      const url = it.drivePreviewUrl;
      openModal(
        cleanTitle(it.title),
        it.category,
        url
          ? `<div class="modal-media-frame">
               <iframe class="modal-drive-iframe" src="${esc(url)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
             </div>
             <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
               <span style="font-size:13px;color:#94A3B8;">Streaming from Google Drive Archive · Full HD</span>
               <a class="btn btn-sapphire btn-sm" href="${esc(it.driveViewUrl || url)}" target="_blank" rel="noopener">Open in Google Drive ↗</a>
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
         ${it.desc ? `<p style="margin-top:14px;text-align:center;color:#CBD5E1;font-size:14px;">${esc(cleanTitle(it.desc))}</p>` : ''}`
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

  /* Flagship Campaigns */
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
             <div class="proj-tags" style="margin-top:14px;">${(c.kpis || []).map((k) => `<span style="background:rgba(255,255,255,0.08);color:#E2E8F0">${esc(k)}</span>`).join('')}</div>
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
     7. CHAPTER 06 · DIRECT-PLAY NATIVE CINEMA & GRAND PIANO STAGE (WITH AUDIO!)
     ========================================================================== */
  const PLAYABLE_FILMS = [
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
      .map((f, idx) => {
        const realIdx = PLAYABLE_FILMS.indexOf(f);
        return `
        <article class="pstage-card" data-fidx="${realIdx}">
          <div class="pstage-frame">
            <span class="pstage-badge ${f.cat === 'piano' ? 'pstage-badge--piano' : ''}">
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
              <button type="button" class="btn btn-sapphire btn-xs js-inline-play">${icon('play')}<span>Play Inline</span></button>
              <button type="button" class="btn btn-glass btn-xs js-cinema-expand">${icon('eye')}<span>Cinema</span></button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    // Wire video events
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

  /* ==========================================================================
     8. 346-WORK CREATIVE STUDIO VAULT & LINKEDIN / MUSIC JOURNAL
     ========================================================================== */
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

  /* Map Journal Piano Reels directly to Local Playable MP4s too! */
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
            ? 'object-fit:contain;background:#070D1B;padding:6px'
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
               ${isMojankoPost ? `<a class="btn btn-sapphire btn-sm" href="https://mojanko.surge.sh/" target="_blank" rel="noopener"><span>Play Mojanko Live</span>${icon('ext')}</a>` : ''}
               <a class="btn btn-crimson btn-sm" href="${esc(x.url)}" target="_blank" rel="noopener">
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
     9. CHAPTER 07 · CREDENTIALS, TROPHIES, 20 COURSES & UPDATED VISUAL CV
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
        (c) => `
      <div class="course-card">
        <b>${esc(c.name)}</b>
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
      `<div class="modal-media-frame" style="background:#F8FAFC">
         <img class="big" src="assets/brand/Isayat_Hossain_Khan_Resume.jpg" alt="Isayat Hossain Khan Updated Resume" />
       </div>
       <div style="text-align:center;margin-top:18px;">
         <a href="assets/brand/Isayat_Hossain_Khan_Resume.pdf" download class="btn btn-crimson">
           ${icon('down')}<span>Download Updated CV (PDF)</span>
         </a>
       </div>`
    );

  $('#openCvFullBtn')?.addEventListener('click', openCvModal);
  $('#cvThumbBtn')?.addEventListener('click', openCvModal);
  $('#heroPreviewCvBtn')?.addEventListener('click', openCvModal);

  /* ==========================================================================
     10. CONTACT DESK & ONE-CLICK EMAIL COPY
     ========================================================================== */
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
})();
