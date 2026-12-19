(function () {
  const D = window.PORTFOLIO_DATA || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) =>
    String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (name, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  $('#yr').textContent = new Date().getFullYear();

  /* Ensure host badge overlay never obscures UI */
  const purgeHostBadge = () => {
    $$('#nl-badge-frame, #nl-hud-frame, iframe[title="Powered by Netlify"]').forEach((el) => el.remove());
  };
  purgeHostBadge();
  new MutationObserver(purgeHostBadge).observe(document.documentElement, { childList: true, subtree: true });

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
     1. TOP SCROLL PROGRESS BAR (PASSIVE, ZERO LAYOUT REFLOW)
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

  /* ==========================================================================
     2. MULTI-PAGE ROUTER (HOME, EXPERIENCE, STUDIO, CREDENTIALS, JOURNAL, CONTACT)
     ========================================================================== */
  const VALID_PAGES = ['home', 'experience', 'studio', 'credentials', 'journal', 'contact'];
  let currentPage = 'home';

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

  function setPage(page, pushHash = true) {
    if (!VALID_PAGES.includes(page)) page = 'home';
    currentPage = page;

    $$('.page-view').forEach((v) => v.classList.toggle('active', v.dataset.page === page));
    $$('.nav-link[data-route]').forEach((a) => a.classList.toggle('active', a.dataset.route === page));
    $$('.mob-nav-row[data-route]').forEach((a) => a.classList.toggle('active', a.dataset.route === page));
    $$('.mob-dock-item[data-route]').forEach((a) => a.classList.toggle('active', a.dataset.route === page));

    toggleMobileDrawer(false);
    if (pushHash && location.hash !== '#' + page) {
      history.pushState(null, '', '#' + page);
    }
    scrollTo({ top: 0, behavior: 'auto' });
    syncHeroPlayback();
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-route]');
    if (!link) return;
    e.preventDefault();
    setPage(link.dataset.route, true);
  });

  addEventListener('popstate', () => {
    const p = location.hash.replace(/^#\/?/, '') || 'home';
    setPage(VALID_PAGES.includes(p) ? p : 'home', false);
  });

  /* ==========================================================================
     3. HERO SLIDESHOW (ZERO scroll-hijack! AUTO-PAUSES WHEN SCROLLED PAST!)
     ========================================================================== */
  const SLIDES = [
    { kind: 'land', src: 'assets/pro/pro_12.jpg', pos: '70% 34%', label: '01 · Keynote', full: '01 · Live Keynote Pitch · AIUB' },
    { kind: 'port', src: 'assets/pro/pro_03.jpg', pos: '50% 24%', label: '02 · Nestlé HQ', full: '02 · Nestlé Bangladesh HQ' },
    { kind: 'port', src: 'assets/pro/pro_06.jpg', pos: '50% 18%', label: '03 · TVC Champion', full: '03 · TVC Competition Champion' },
    { kind: 'vid',  src: 'assets/hero/smc-clip.mp4', pos: '50% 50%', label: '04 · SMC TVC', full: '04 · Winning SMC Safety Kit TVC' },
    { kind: 'port', src: 'assets/pro/pro_04.jpg', pos: '50% 16%', label: '05 · PVM Elevate', full: '05 · Perfetti Van Melle Elevate 2.0' },
    { kind: 'land', src: 'assets/pro/pro_09.jpg', pos: '60% 28%', label: '06 · Live Stage', full: '06 · Live Stage Keyboard · APAC' },
    { kind: 'port', src: 'assets/pro/pro_08.jpg', pos: '50% 22%', label: '07 · Nestlé Wall', full: '07 · Nestlé Brand Wall' },
    { kind: 'land', src: 'assets/pro/pro_13.jpg', pos: '68% 38%', label: '08 · Media Plan', full: '08 · SMC Media Plan Presentation' },
  ];

  const slidesWrap = $('#heroSlides');
  const pillsWrap = $('#heroPills');
  const playBtn = $('#heroPlay');

  const slideEls = SLIDES.map((s, idx) => {
    const el = document.createElement('div');
    el.className = 'hslide';
    if (s.kind === 'land') {
      el.innerHTML = `<img class="hslide-media" src="${s.src}" alt="${esc(s.label)}" style="object-position:${s.pos}" ${idx < 2 ? '' : 'loading="lazy"'} />`;
    } else if (s.kind === 'vid') {
      el.innerHTML = `<video class="hslide-media" src="${s.src}" muted loop playsinline preload="metadata"></video>`;
    } else {
      el.innerHTML = `
        <img class="hslide-ambient" src="${s.src}" alt="" aria-hidden="true" loading="lazy" />
        <div class="hslide-portrait-box"><img src="${s.src}" alt="${esc(s.label)}" style="object-position:${s.pos}" loading="lazy" /></div>
      `;
    }
    slidesWrap.appendChild(el);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hchap';
    btn.textContent = s.label;
    btn.addEventListener('click', () => {
      goSlide(idx);
      restartHeroTimer();
    });
    pillsWrap.appendChild(btn);
    return el;
  });

  let curSlide = 0;
  let userPaused = false;
  let heroInView = true;
  let heroTimer = null;

  function goSlide(idx) {
    curSlide = (idx + SLIDES.length) % SLIDES.length;
    slideEls.forEach((el, k) => {
      const on = k === curSlide;
      el.classList.toggle('on', on);
      const vid = $('video', el);
      if (vid) {
        if (on && !userPaused && heroInView && currentPage === 'home') {
          vid.currentTime = 0;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });
    /* Update active pill class ONLY — NEVER call scroll-hijack! */
    $$('.hchap', pillsWrap).forEach((b, k) => b.classList.toggle('on', k === curSlide));
    const liveCap = $('#heroLiveCaption');
    if (liveCap) liveCap.textContent = SLIDES[curSlide].full || SLIDES[curSlide].label;
  }

  function restartHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = null;
    if (!userPaused && heroInView && currentPage === 'home') {
      heroTimer = setInterval(() => goSlide(curSlide + 1), 6500);
    }
  }

  function syncHeroPlayback() {
    const activeVid = $('video', slideEls[curSlide]);
    if (!userPaused && heroInView && currentPage === 'home') {
      if (activeVid) activeVid.play().catch(() => {});
      restartHeroTimer();
    } else {
      clearInterval(heroTimer);
      heroTimer = null;
      if (activeVid) activeVid.pause();
    }
  }

  /* Pause hero slideshow automatically when user scrolls below hero! */
  const heroSec = $('#heroSection');
  if (heroSec && 'IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        heroInView = entries[0]?.isIntersecting ?? true;
        syncHeroPlayback();
      },
      { threshold: 0.2 }
    ).observe(heroSec);
  }

  $('#heroPrev')?.addEventListener('click', () => { goSlide(curSlide - 1); restartHeroTimer(); });
  $('#heroNext')?.addEventListener('click', () => { goSlide(curSlide + 1); restartHeroTimer(); });
  playBtn?.addEventListener('click', () => {
    userPaused = !userPaused;
    playBtn.innerHTML = icon(userPaused ? 'play' : 'pause');
    playBtn.setAttribute('aria-label', userPaused ? 'Play Slideshow' : 'Pause Slideshow');
    syncHeroPlayback();
  });

  goSlide(0);
  restartHeroTimer();

  /* ==========================================================================
     4. MODAL LIGHTBOX SYSTEM
     ========================================================================== */
  const modal = $('#modal');
  function openModal(title, cat, html) {
    $('#mTitle').textContent = title;
    $('#mCat').textContent = cat || '';
    $('#mStage').innerHTML = html;
    modal.classList.add('open');
    document.body.classList.add('menu-locked');
  }
  function closeModal() {
    modal.classList.remove('open');
    $('#mStage').innerHTML = '';
    document.body.classList.remove('menu-locked');
  }
  $('#mClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  const cleanTitle = (t) => String(t || '').replace(/\s*[—-]\s*Original file:.*$/i, '');

  function openMediaItem(it) {
    if (it.type === 'video') {
      const url = it.drivePreviewUrl;
      openModal(
        cleanTitle(it.title),
        it.category,
        url
          ? `<iframe src="${esc(url)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
             <div style="margin-top:16px;text-align:right;">
               <a class="btn btn-blue btn-sm" href="${esc(it.driveViewUrl || url)}" target="_blank" rel="noopener">Open in Google Drive ↗</a>
             </div>`
          : '<p>Video preview unavailable.</p>'
      );
    } else {
      openModal(
        cleanTitle(it.title),
        it.category,
        `<img class="big" src="${esc(it.src)}" alt="${esc(cleanTitle(it.title))}" />
         ${it.desc ? `<p style="margin-top:14px;text-align:center;color:var(--muted);">${esc(cleanTitle(it.desc))}</p>` : ''}`
      );
    }
  }

  function createMediaTile(it) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'media-tile';
    const thumb = it.thumb || it.poster || it.src;
    btn.innerHTML = `
      <img src="${esc(thumb)}" alt="${esc(cleanTitle(it.title))}" loading="lazy" />
      ${it.type === 'video' ? `<span class="tile-play">${icon('play')}</span>` : ''}
      <span class="tile-cap">${esc(cleanTitle(it.title))}</span>
    `;
    btn.addEventListener('click', () => openMediaItem(it));
    return btn;
  }

  /* ==========================================================================
     5. EXPERIENCE, CAMPAIGNS & ANALYTICS
     ========================================================================== */
  const WORK = [
    {
      when: '03/2026 – Present',
      org: 'Wanderlust Trails Travels Ltd',
      role: 'Part-Time Sales & Marketing Executive',
      pts: [
        'Boosted social media views by +83% and engagement by +53.2% by creating, managing, and publishing short-form reels and promotional posters.',
        'Generated 25 qualified sales leads achieving a 20% conversion rate.'
      ]
    },
    {
      when: '10/2024 – 06/2025',
      org: 'Blitzsol Ltd',
      role: 'Part-Time Project Coordinator',
      pts: [
        'Managed ShopZe, CliqMart, PeopleAxis, and Hishab BOI brands; onboarded 35 new vendors.',
        'Executed manual SQA with 98% test accuracy; led Brand Designing (slogan & brand tone) and social media management achieving a 92% engagement rate.',
        'Launched BTL marketing campaign for ShopZe (5% conversion rate) and worked with category management on Ramadan custom packaging (87% success rate).',
        'Prepared investor pitch deck helping directors sign Motsho as a ShopZe partner; coordinated recruitment for 30+ applicants.',
        'Led the ShopZe stall at Reunion XXV (Dhanmondi Club), achieving a 100% product sell-out.'
      ]
    }
  ];

  const LEAD = [
    {
      when: '10/2025 – Present',
      org: 'Nestlé Bangladesh PLC',
      role: 'YOUth Influencer',
      pts: [
        'Proposed and organized NesConnect at AIUB; proposed and brought Nestlé to Job Fair 2026 organized by AIUB.',
        'Organized Nescafé’s “Make Your World” campaign at AIUB with Asiatic EXP (co-hosted the entire event alongside two emcees).',
        'Circulated job vacancies and employer-brand updates across university student groups.'
      ]
    },
    {
      when: '08/2025 – 09/2026',
      org: 'Perfetti Van Melle Bangladesh Pvt. Ltd',
      role: 'Elevate 2.0 Campus Ambassador',
      pts: [
        'Conceptualized, successfully pitched, launched, and organized the flagship campus seminar “Unwrap Your Career With Perfetti Van Melle” at AIUB.',
        'Created visual branding assets including event posters, job circular templates, podcast cover art, and promotional reels.'
      ]
    },
    {
      when: '2024 – 2026',
      org: 'AIUB Performing Arts Club (APAC)',
      role: 'Music Executive · Pianist & Keyboardist',
      pts: [
        'Champion of Kristy Inter-University Music Fest 2025 (organized by Khulna University) & Champion of BUP Folk Fest 2024.',
        'Launched Meet & Greet with Oni Hasan 2024; organized 30+ concerts; recruited 200+ members.'
      ]
    },
    {
      when: '2025 – 2026',
      org: 'AIUB Business Club',
      role: 'General Member',
      pts: ['Assisted in marketing, content writing, event logistics, and technical support.']
    },
    {
      when: '2019 – 2021',
      org: 'B.A.F Shaheen Photography Club',
      role: 'Co-Founder',
      pts: [
        'Launched photography competition, managed logistics, and served as photographer & cinematographer across campus events.',
        'Recruited 40+ members and participated as invited guest at online seminars.'
      ]
    },
    {
      when: 'Industry Exposure',
      org: 'Corporate Factory Visits',
      role: 'Manufacturing & Supply-Chain Immersion',
      pts: ['Perfetti Van Melle Bangladesh Pvt Ltd · Savoy Ice Cream · Akij Bakery · Akij Jute Mill.']
    }
  ];

  const expList = $('#expList');
  function renderExp(mode) {
    expList.innerHTML = (mode === 'work' ? WORK : LEAD)
      .map(
        (item) => `
      <article class="tl-card">
        <div>
          <span class="tl-period">${esc(item.when)}</span>
          <strong class="tl-org">${esc(item.org)}</strong>
        </div>
        <div class="tl-body">
          <h3>${esc(item.role)}</h3>
          <ul>${item.pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
        </div>
      </article>`
      )
      .join('');
  }
  $$('#expTabs .fpill').forEach((btn) =>
    btn.addEventListener('click', () => {
      $$('#expTabs .fpill').forEach((x) => x.classList.toggle('on', x === btn));
      renderExp(btn.dataset.t);
    })
  );
  renderExp('work');

  /* Brand Campaigns & Event Projects */
  const camps = D.campaigns || [];
  const pGrid = $('#projectsGrid');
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
        <span class="proj-open">View Project &amp; Media (${(c.mediaItems || []).length}) ${icon('arrow')}</span>
      </div>
    </button>`
    )
    .join('');

  pGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.proj-card');
    if (!card) return;
    const c = camps[+card.dataset.idx];
    openModal(
      c.title,
      `${c.org} · ${c.period}`,
      `<div class="proj-modal-top">
         <div>
           <p>${esc(c.fullStory)}</p>
           <div class="proj-tags" style="margin-top:14px;">${(c.kpis || []).map((k) => `<span>${esc(k)}</span>`).join('')}</div>
         </div>
         <img src="${esc(c.cover)}" alt="${esc(c.title)}" />
       </div>
       <div class="studio-grid" id="projModalGrid"></div>`
    );
    const g = $('#projModalGrid');
    (c.mediaItems || []).forEach((m) => g.appendChild(createMediaTile(m)));
  });

  /* Verified Campaign Impact Analytics */
  const IMPACT_DATA = [
    {
      key: 'Wanderlust Trails',
      title: 'Wanderlust Trails Travels Ltd (03/2026 – Present)',
      desc: 'Part-Time Sales & Marketing Executive driving social reach, engagement, and direct lead conversion through travel reels and posters.',
      own: ['Short-form travel reels & poster design', 'Social publishing & audience growth', '25 sales leads tracked at 20% conversion'],
      kpis: [['+83%', 'Views Lift'], ['+53.2%', 'Engagement'], ['20%', 'Conversion'], ['25', 'Sales Leads']],
      bars: [['Social Views Lift', 83, '+83%'], ['Engagement Growth', 53.2, '+53.2%'], ['Lead Conversion', 20, '20%']]
    },
    {
      key: 'Blitzsol & ShopZe',
      title: 'Blitzsol Ltd — ShopZe · CliqMart · PeopleAxis · Hishab BOI',
      desc: 'Part-Time Project Coordinator (10/2024 – 06/2025) managing vendor onboarding, SQA testing, brand identity, and BTL/TTL campaigns.',
      own: ['35 new marketplace vendors onboarded', '98% manual SQA accuracy across products', 'Reunion XXV Dhanmondi Club booth — 100% sell-out', 'Motsho investor partnership pitch deck'],
      kpis: [['92%', 'Engagement'], ['98%', 'SQA Accuracy'], ['87%', 'Ramadan Pack'], ['5%', 'BTL Conv.']],
      bars: [['Manual SQA Accuracy', 98, '98%'], ['Social Engagement Rate', 92, '92%'], ['Ramadan Custom Pack', 87, '87%'], ['BTL Leaflet Conversion', 5, '5%']]
    },
    {
      key: 'Nestlé Bangladesh',
      title: 'Nestlé Bangladesh PLC — YOUth Influencer',
      desc: 'Connecting Nestlé employer branding and flagship activations directly with AIUB students since 10/2025.',
      own: ['Proposed & organized NesConnect at AIUB', 'Proposed & brought Nestlé to AIUB Job Fair 2026', 'Co-hosted Nescafé Make Your World with Asiatic EXP'],
      kpis: [['3', 'Campus Initiatives'], ['2', 'Emcees Co-Hosted']],
      bars: [['NesConnect Session', 100, 'Done'], ['AIUB Job Fair 2026', 100, 'Done'], ['Nescafé Make Your World', 100, 'Done']]
    },
    {
      key: 'Perfetti Van Melle',
      title: 'Perfetti Van Melle — Elevate 2.0 Ambassador',
      desc: 'Conceptualized, pitched, launched, and branded the “Unwrap Your Career With Perfetti Van Melle” campus seminar at AIUB.',
      own: ['Pitched & organized flagship AIUB seminar', 'Event posters & job circular templates', 'Podcast cover art & promotional reels'],
      kpis: [['1', 'Flagship Seminar'], ['17', 'Brand Assets'], ['5', 'Reels & Podcast']],
      bars: [['Seminar Execution', 100, 'Done'], ['Visual Brand Suite', 100, '17'], ['Video & Podcast Reels', 100, '5']]
    },
    {
      key: 'SMC TVC Champion',
      title: 'SMC Safety Kit — Team Nurture (1st Place Champion)',
      desc: 'Led Team Nurture to win Champion at the AIUB FBA TVC Production Competition (Summer 2025–26).',
      own: ['4-channel IMC media plan (TV, Radio, Digital, Rural)', 'Scripted, directed & edited full TVC', 'Campaign posters, graffiti art & stage keynote'],
      kpis: [['1st', 'Champion'], ['4', 'Media Channels']],
      bars: [['Television Plan', 100, '✓'], ['Radio Outreach', 100, '✓'], ['Digital Video', 100, '✓'], ['Rural Touchpoints', 100, '✓']]
    }
  ];

  const impTabs = $('#impactTabs');
  impTabs.innerHTML = IMPACT_DATA.map((d, i) => `<button type="button" class="fpill ${i === 0 ? 'on' : ''}" data-i="${i}">${esc(d.key)}</button>`).join('');
  function renderImpact(i) {
    const d = IMPACT_DATA[i];
    $$('.fpill', impTabs).forEach((b, k) => b.classList.toggle('on', k === i));
    $('#impTitle').textContent = d.title;
    $('#impDesc').textContent = d.desc;
    $('#impOwn').innerHTML = d.own.map((o) => `<li>${icon('check')}<span>${esc(o)}</span></li>`).join('');
    $('#impKpis').innerHTML = d.kpis.map((k) => `<div class="akpi"><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('');
    $('#impBars').innerHTML = d.bars
      .map((b) => `<div class="abar" style="--w:${Math.min(100, b[1])}%"><span>${esc(b[0])}</span><div class="abar-track"><div class="abar-fill"></div></div><em>${esc(b[2])}</em></div>`)
      .join('');
  }
  impTabs.addEventListener('click', (e) => {
    const b = e.target.closest('.fpill');
    if (b) renderImpact(+b.dataset.i);
  });
  renderImpact(0);

  $('#openCreatorsBtn')?.addEventListener('click', () => {
    openModal(
      '73-Creator Influencer Outreach Matrix',
      'Marketing & Talent Research Database',
      `<div class="creator-matrix">${(D.celebrities || [])
        .map((c) => `<div><b>${esc(c.name)}</b><span>${esc(c.occupation)} · ${esc((c.platforms || []).join(', '))}</span></div>`)
        .join('')}</div>`
    );
  });

  /* ==========================================================================
     6. CREATIVE STUDIO ARCHIVE (346 WORKS)
     ========================================================================== */
  const STUDIO_CATS = [
    ['highlights', 'Featured Highlights', (i) => i.tabs.includes('favourites') || i.tabs.includes('pro')],
    ['videos', 'Video Editing & Reels', (i) => i.type === 'video'],
    ['branding', 'Brand & Print Design', (i) => i.tabs.includes('branding')],
    ['pvm', 'Perfetti Van Melle', (i) => i.tabs.includes('pvm')],
    ['shopze', 'ShopZe', (i) => i.tabs.includes('shopze')],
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

  sTabs.innerHTML = STUDIO_CATS.map(([id, label]) => `<button type="button" class="fpill ${id === activeStudioCat ? 'on' : ''}" data-c="${id}">${esc(label)}</button>`).join('');

  function renderStudio(reset) {
    if (reset) studioLimit = 24;
    const matcher = STUDIO_CATS.find((c) => c[0] === activeStudioCat)[2];
    const filtered = allStudio.filter(
      (it) => matcher(it) && (!studioQuery || (cleanTitle(it.title) + ' ' + it.category).toLowerCase().includes(studioQuery))
    );
    sGrid.innerHTML = '';
    filtered.slice(0, studioLimit).forEach((it) => sGrid.appendChild(createMediaTile(it)));
    const rem = filtered.length - studioLimit;
    sMore.style.display = rem > 0 ? '' : 'none';
    sMore.textContent = `Load More Works (${rem} remaining)`;
  }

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

  /* ==========================================================================
     7. CREDENTIALS, AWARDS & VISUAL CV
     ========================================================================== */
  const AWARDS = [
    ['assets/pro/pro_06.jpg', 'Champion — TVC Production Competition', 'AIUB Faculty of Business Administration · Summer 2025–26', '1st Place Champion'],
    ['assets/social/ig_DYVILMRFCOU.jpg', 'Dean’s Award 2026', 'American International University-Bangladesh', 'Academic Honor'],
    ['assets/prev/cert-bizcomps.jpg', 'Runner-Up — BizComps A-Z 2024', 'Attention Network', 'National Runner-Up'],
    ['assets/pro/pro_04.jpg', 'ELEVATE Campus Ambassador Crest', 'Perfetti Van Melle Bangladesh · Certificate & Trophy', 'Elevate 2.0'],
    ['assets/pro/pro_05.jpg', 'Certificate of Appreciation & Crest', 'American International University-Bangladesh', 'AIUB Leadership'],
    ['assets/prev/folk-fest.jpg', 'Champion — BUP Folk Fest 2024', 'AIUB Performing Arts Club', 'Music Champion'],
    ['assets/prev/cert-google.jpg', 'Fundamentals of Digital Marketing', 'Google Skillshop · ID 205508272', 'Google Certified'],
    ['assets/social/li_cert_powerquery.jpg', 'Excel: Power Query (Get & Transform)', 'LinkedIn Learning', 'Data & BI'],
    ['assets/prev/cert-yamaha-1.jpg', 'Professional Course in Piano', 'Yamaha Music Bangladesh', 'Yamaha Certified']
  ];

  const awGrid = $('#awardsGrid');
  awGrid.innerHTML = AWARDS.map(
    (a, idx) => `
    <button type="button" class="award-card" data-i="${idx}">
      <div class="award-img" style="${/cert|li_cert/.test(a[0]) ? 'padding:8px;background:var(--gray-bg)' : ''}">
        <img src="${a[0]}" alt="${esc(a[1])}" loading="lazy" style="${/cert|li_cert/.test(a[0]) ? 'object-fit:contain' : ''}" />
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
    const a = AWARDS[+card.dataset.i];
    openModal(a[1], a[2], `<img class="big" src="${a[0]}" alt="${esc(a[1])}" />`);
  });

  $('#coursesGrid').innerHTML = (D.courses || [])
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

  const openCvModal = () =>
    openModal(
      'Isayat Hossain Khan — Updated Resume',
      'One-Page Executive CV',
      `<img class="big" src="assets/brand/Isayat_Hossain_Khan_Resume.jpg" alt="Isayat Hossain Khan Updated Resume" />
       <div style="text-align:center;margin-top:18px;">
         <a href="assets/brand/Isayat_Hossain_Khan_Resume.pdf" download class="btn btn-maroon">
           ${icon('down')}<span>Download CV (PDF)</span>
         </a>
       </div>`
    );

  $('#openCvFullBtn')?.addEventListener('click', openCvModal);
  $('#cvThumbBtn')?.addEventListener('click', openCvModal);
  $('#heroPreviewCvBtn')?.addEventListener('click', openCvModal);

  /* ==========================================================================
     8. JOURNAL, LINKEDIN BLOGS & PIANO MUSIC
     ========================================================================== */
  const journalList = D.journalItems || [];
  const jGrid = $('#journalGrid');

  function renderJournal(filter) {
    const items = journalList.filter((x) => filter === 'all' || x.cat === filter);
    jGrid.innerHTML = items
      .map((x) => {
        const idx = journalList.indexOf(x);
        const imgStyle = x.img && x.img.includes('piano-')
          ? 'object-position:50% 80%'
          : x.img && x.img.includes('li_cert')
          ? 'object-fit:contain;background:var(--gray-bg);padding:8px'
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
            <div class="jcard-foot"><span>${x.video ? 'Watch / Read' : 'Read Story'}</span>${icon('arrow')}</div>
          </div>
        </button>`;
      })
      .join('');
  }

  $$('#journalTabs .fpill').forEach((btn) =>
    btn.addEventListener('click', () => {
      $$('#journalTabs .fpill').forEach((x) => x.classList.toggle('on', x === btn));
      renderJournal(btn.dataset.j);
    })
  );

  jGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.jcard');
    if (!card) return;
    const x = journalList[+card.dataset.idx];
    openModal(
      x.title,
      `${x.tag} · ${x.date}`,
      `<div class="proj-modal-top">
         <div>
           <p style="font-size:15.5px;line-height:1.75;">${esc(x.body)}</p>
           <div style="margin-top:20px;">
             <a class="btn btn-maroon btn-sm" href="${esc(x.url)}" target="_blank" rel="noopener">
               <span>${esc(x.urlLabel || 'Open Original Post')}</span>${icon('ext')}
             </a>
           </div>
         </div>
         <img src="${esc(x.img)}" alt="${esc(x.title)}" />
       </div>`
    );
  });

  renderJournal('all');

  /* ==========================================================================
     9. CONTACT FORM & COPY EMAIL
     ========================================================================== */
  $('#copyEmailBtn')?.addEventListener('click', () => {
    navigator.clipboard
      ?.writeText('isayathossaink@gmail.com')
      .then(() => {
        $('#copyEmailText').textContent = 'Copied to clipboard!';
        showToast('Copied isayathossaink@gmail.com');
        setTimeout(() => {
          $('#copyEmailText').textContent = 'Copy isayathossaink@gmail.com';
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
    $('#cfStatus').textContent = 'Opening your email app…';
    location.href = `mailto:isayathossaink@gmail.com?subject=${subject}&body=${body}`;
  });

  /* Initial Hash Route Load */
  const initPage = location.hash.replace(/^#\/?/, '') || 'home';
  if (VALID_PAGES.includes(initPage) && initPage !== 'home') {
    setPage(initPage, false);
  }
})();
