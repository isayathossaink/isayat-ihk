/* ==========================================================================
   ISAYAT HOSSAIN KHAN — PORTFOLIO INTERACTIVITY
   ========================================================================== */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  /* ---------- Sticky Header & Scroll Reveal ---------- */
  const header = document.getElementById('siteHeader');
  function updateHeader() {
    header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader, { passive: true });
  updateHeader();

  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealEls.forEach((el) => io.observe(el));

  /* ---------- Savoy-Style Slide-Out Drawer ---------- */
  const menuTrigger = document.getElementById('menuTrigger');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerClose = document.getElementById('drawerClose');

  function toggleDrawer(open) {
    navDrawer.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    navDrawer.setAttribute('aria-hidden', String(!open));
    menuTrigger.setAttribute('aria-expanded', String(open));
  }

  menuTrigger?.addEventListener('click', () => toggleDrawer(true));
  drawerClose?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('#drawerLinks a').forEach((a) => {
    a.addEventListener('click', () => toggleDrawer(false));
  });

  /* ---------- Modal System (Lightbox, Video Cinema, Case Study, Celebrity Matrix) ---------- */
  const modalOverlay = document.getElementById('modalOverlay');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalStage = document.getElementById('modalStage');
  const modalClose = document.getElementById('modalClose');

  let activeList = [];
  let activeIndex = 0;

  function openModal(title, category, html) {
    modalTitle.textContent = title;
    modalCategory.textContent = category;
    modalStage.innerHTML = html;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    modalStage.innerHTML = '';
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  function renderMediaModalItem(item, list, idx) {
    activeList = list || [item];
    activeIndex = idx ?? 0;

    let mediaHtml = '';
    if (item.type === 'video') {
      if (item.localSrc) {
        mediaHtml = `
          <video controls autoplay playsinline preload="metadata" ${item.poster ? `poster="${item.poster}"` : ''}>
            <source src="${item.localSrc}" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>`;
      } else if (item.drivePreviewUrl) {
        mediaHtml = `<iframe src="${item.drivePreviewUrl}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      }
    } else {
      mediaHtml = `<img src="${item.src}" alt="${escapeHtml(item.title)}" />`;
    }

    const driveBtn = item.driveViewUrl
      ? `<a href="${item.driveViewUrl}" target="_blank" rel="noopener" class="pill-btn pill-btn--compact pill-btn--gold"><span class="pill-btn__badge">↗</span><span>Open in Drive</span></a>`
      : '';

    const extBtn = item.externalUrl
      ? `<a href="${item.externalUrl}" target="_blank" rel="noopener" class="pill-btn pill-btn--compact"><span class="pill-btn__badge">↗</span><span>Verify Credential</span></a>`
      : '';

    const navHtml = activeList.length > 1
      ? `<div class="modal-nav-bar">
           <button class="pill-btn pill-btn--compact" id="modalPrevBtn"><span class="pill-btn__badge">←</span><span>Previous</span></button>
           <span style="font-family:var(--font-mono);font-size:0.8rem;color:var(--gold-soft);">${activeIndex + 1} / ${activeList.length}</span>
           <button class="pill-btn pill-btn--compact" id="modalNextBtn"><span class="pill-btn__badge">→</span><span>Next</span></button>
         </div>`
      : '';

    const html = `
      <div class="modal-media-wrap">${mediaHtml}</div>
      <div style="margin-top:1.15rem;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1rem;">
        <div>
          <p style="font-size:0.94rem;color:rgba(250,246,238,0.85);">${escapeHtml(item.desc || '')}</p>
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          ${extBtn}
          ${driveBtn}
        </div>
      </div>
      ${navHtml}
    `;

    openModal(item.title, item.category, html);

    document.getElementById('modalPrevBtn')?.addEventListener('click', () => {
      const prevIdx = (activeIndex - 1 + activeList.length) % activeList.length;
      renderMediaModalItem(activeList[prevIdx], activeList, prevIdx);
    });
    document.getElementById('modalNextBtn')?.addEventListener('click', () => {
      const nextIdx = (activeIndex + 1) % activeList.length;
      renderMediaModalItem(activeList[nextIdx], activeList, nextIdx);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      toggleDrawer(false);
    } else if (modalOverlay.classList.contains('open') && activeList.length > 1) {
      if (e.key === 'ArrowLeft') document.getElementById('modalPrevBtn')?.click();
      if (e.key === 'ArrowRight') document.getElementById('modalNextBtn')?.click();
    }
  });

  // Studio quick-inspect button
  document.querySelector('[data-open-lightbox="studio-music"]')?.addEventListener('click', () => {
    renderMediaModalItem({
      title: 'Home Music Production & Video Editing Desk',
      category: 'Music & Studio',
      type: 'image',
      src: 'assets/brand/studio-music.jpg',
      desc: 'Dual keyboards, Yamaha acoustic guitar, Logic Pro DAW production workstation, and creative setup in Dhaka.'
    });
  });

  /* ---------- 02. Render Flagship Campaigns ---------- */
  const campaignsGrid = document.getElementById('campaignsGrid');
  if (campaignsGrid) {
    campaignsGrid.innerHTML = data.campaigns.map((c, idx) => `
      <article class="campaign-card ${idx === 0 ? 'campaign-card--featured' : ''} reveal">
        <div class="campaign-card__media">
          <img src="${c.cover}" alt="${escapeHtml(c.title)}" loading="lazy" />
          <span class="campaign-card__tag">${escapeHtml(c.badge)}</span>
        </div>
        <div class="campaign-card__body">
          <div class="campaign-card__org">${escapeHtml(c.org)} · ${escapeHtml(c.period)}</div>
          <h3 class="campaign-card__title">${escapeHtml(c.title)}</h3>
          <p class="campaign-card__desc">${escapeHtml(c.summary)}</p>
          <div class="campaign-kpis">
            ${c.kpis.map((k) => `<span class="kpi-pill">${escapeHtml(k)}</span>`).join('')}
          </div>
          <div>
            <button class="pill-btn pill-btn--compact ${idx === 0 ? 'pill-btn--gold' : 'pill-btn--navy'}" data-campaign="${c.id}">
              <span class="pill-btn__badge">→</span>
              <span>Open Case Study &amp; Media (${c.mediaItems.length})</span>
            </button>
          </div>
        </div>
      </article>
    `).join('');

    campaignsGrid.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    campaignsGrid.querySelectorAll('[data-campaign]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = data.campaigns.find((x) => x.id === btn.dataset.campaign);
        if (!c) return;
        const galleryHtml = c.mediaItems.map((m, i) => `
          <div class="media-tile" data-cs-idx="${i}" style="background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.12);">
            <div class="media-tile__thumb">
              <img src="${m.thumb || m.src || m.poster || c.cover}" alt="${escapeHtml(m.title)}" loading="lazy" />
              ${m.type === 'video' ? `<div class="media-tile__play"><div class="play-circle">▶</div></div>` : ''}
              <span class="media-tile__badge">${m.type === 'video' ? 'VIDEO' : 'DESIGN'}</span>
            </div>
            <div class="media-tile__meta">
              <span class="media-tile__cat" style="color:var(--gold-soft);">${escapeHtml(m.category)}</span>
              <span class="media-tile__title" style="color:var(--ivory);">${escapeHtml(m.title)}</span>
            </div>
          </div>
        `).join('');

        const bodyHtml = `
          <p style="font-size:1rem;color:rgba(250,246,238,0.86);line-height:1.7;">${escapeHtml(c.fullStory)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin:1.25rem 0;">
            ${c.kpis.map((k) => `<span class="kpi-pill" style="background:rgba(255,255,255,0.1);color:var(--gold-soft);border-color:rgba(200,164,93,0.3);">${escapeHtml(k)}</span>`).join('')}
          </div>
          <h4 style="font-family:var(--font-display);font-size:1.25rem;margin-top:1.5rem;">Campaign Deliverables &amp; Proof (${c.mediaItems.length})</h4>
          <div class="media-grid" style="margin-top:1rem;">${galleryHtml}</div>
        `;
        openModal(c.title, `${c.org} · ${c.period}`, bodyHtml);
        modalStage.querySelectorAll('[data-cs-idx]').forEach((tile) => {
          tile.addEventListener('click', () => {
            const idx = Number(tile.dataset.csIdx);
            renderMediaModalItem(c.mediaItems[idx], c.mediaItems, idx);
          });
        });
      });
    });
  }

  /* ---------- 03. Creative & Video Studio (All 300+ Assets) ---------- */
  const studioTabs = document.getElementById('studioTabs');
  const studioGrid = document.getElementById('studioGrid');
  const studioSearch = document.getElementById('studioSearch');
  const studioLoadMore = document.getElementById('studioLoadMore');

  const categories = [
    { id: 'favourites', label: 'Favourites' },
    { id: 'videos', label: 'Video Editing & TVCs' },
    { id: 'branding', label: 'Brand & Poster Design' },
    { id: 'pvm', label: 'Perfetti Van Melle' },
    { id: 'shopze', label: 'Blitzsol & ShopZe Archive' },
    { id: 'wanderlust', label: 'Wanderlust Archive' },
    { id: 'music_photo', label: 'Music & Photography Club' },
    { id: 'all', label: 'Everything' },
  ];

  let currentCat = 'favourites';
  let currentQuery = '';
  let showLimit = 16;

  function getFilteredStudio() {
    let list = data.studioItems;
    if (currentCat !== 'all') {
      list = list.filter((item) => item.tabs.includes(currentCat));
    }
    if (currentQuery.trim()) {
      const q = currentQuery.trim().toLowerCase();
      list = list.filter((item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.desc || '').toLowerCase().includes(q)
      );
    }
    return list;
  }

  function renderTabs() {
    if (!studioTabs) return;
    studioTabs.innerHTML = categories.map((cat) => {
      const count = cat.id === 'all'
        ? data.studioItems.length
        : data.studioItems.filter((i) => i.tabs.includes(cat.id)).length;
      return `<button class="filter-tab ${currentCat === cat.id ? 'active' : ''}" data-cat="${cat.id}">${escapeHtml(cat.label)}<span class="count">${count}</span></button>`;
    }).join('');

    studioTabs.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCat = btn.dataset.cat;
        showLimit = 16;
        renderTabs();
        renderStudio();
      });
    });
  }

  function renderStudio() {
    if (!studioGrid) return;
    const list = getFilteredStudio();
    const visible = list.slice(0, showLimit);

    if (!visible.length) {
      studioGrid.innerHTML = `<div style="grid-column:1/-1;padding:2.5rem;text-align:center;color:var(--muted);">No matching items found. Try clearing your search filter.</div>`;
      studioLoadMore.innerHTML = '';
      return;
    }

    studioGrid.innerHTML = visible.map((item, idx) => {
      const fallbackSvg = makeFallbackPoster(item.title, item.category);
      const isDriveOnlyVideo = item.type === 'video' && !item.localSrc && !item.poster;
      const thumbSrc = isDriveOnlyVideo ? fallbackSvg : (item.thumb || item.src || item.poster || fallbackSvg);
      return `
        <article class="media-tile" data-studio-idx="${idx}">
          <div class="media-tile__thumb">
            <img src="${thumbSrc}" alt="${escapeHtml(item.title)}" loading="lazy" data-fallback="${fallbackSvg}" onerror="if(this.dataset.fallback && this.src !== this.dataset.fallback){ this.src = this.dataset.fallback; }" />
            ${item.type === 'video' ? `<div class="media-tile__play"><div class="play-circle" aria-label="Play video">▶</div></div>` : ''}
            <span class="media-tile__badge">${item.type === 'video' ? (item.localSrc ? 'MP4 VIDEO' : 'DRIVE REEL') : 'IMAGE'}</span>
          </div>
          <div class="media-tile__meta">
            <span class="media-tile__cat">${escapeHtml(item.category)}</span>
            <span class="media-tile__title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</span>
          </div>
        </article>
      `;
    }).join('');

    studioGrid.querySelectorAll('.media-tile').forEach((tile) => {
      tile.addEventListener('click', () => {
        const idx = Number(tile.dataset.studioIdx);
        renderMediaModalItem(list[idx], list, idx);
      });
    });

    if (list.length > showLimit) {
      const remaining = list.length - showLimit;
      studioLoadMore.innerHTML = `
        <button class="pill-btn pill-btn--navy" id="loadMoreBtn">
          <span class="pill-btn__badge">+</span>
          <span>Load 24 More (${remaining} remaining)</span>
        </button>
        <button class="pill-btn" id="showAllBtn">
          <span class="pill-btn__badge">⊞</span>
          <span>Show All ${list.length}</span>
        </button>
      `;
      document.getElementById('loadMoreBtn')?.addEventListener('click', () => {
        showLimit += 24;
        renderStudio();
      });
      document.getElementById('showAllBtn')?.addEventListener('click', () => {
        showLimit = list.length;
        renderStudio();
      });
    } else {
      studioLoadMore.innerHTML = list.length > 16
        ? `<button class="pill-btn" id="collapseGridBtn"><span class="pill-btn__badge">↑</span><span>Collapse Grid</span></button>`
        : '';
      document.getElementById('collapseGridBtn')?.addEventListener('click', () => {
        showLimit = 16;
        renderStudio();
        document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  studioSearch?.addEventListener('input', (e) => {
    currentQuery = e.target.value;
    showLimit = 24;
    renderStudio();
  });

  renderTabs();
  renderStudio();

  /* ---------- 04. Live Sales BI Dashboard ---------- */
  const biYearTabs = document.getElementById('biYearTabs');
  const biKpis = document.getElementById('biKpis');
  const biDivBars = document.getElementById('biDivBars');
  const biProdBars = document.getElementById('biProdBars');

  function fmtBDT(n) {
    if (n >= 1e6) return `৳${(n / 1e6).toFixed(2)}M`;
    if (n >= 1e3) return `৳${(n / 1e3).toFixed(1)}K`;
    return `৳${n.toLocaleString()}`;
  }

  function renderBI(yearKey) {
    const model = data.analytics[yearKey];
    if (!model || !biKpis) return;

    biKpis.innerHTML = `
      <div class="bi-kpi"><div class="bi-kpi__label">Total Net Sales</div><div class="bi-kpi__value">${fmtBDT(model.netSales)}</div></div>
      <div class="bi-kpi"><div class="bi-kpi__label">Gross Profit</div><div class="bi-kpi__value">${fmtBDT(model.profit)}</div></div>
      <div class="bi-kpi"><div class="bi-kpi__label">Gross Margin</div><div class="bi-kpi__value">${model.marginPct}%</div></div>
      <div class="bi-kpi"><div class="bi-kpi__label">Units Sold</div><div class="bi-kpi__value">${model.units.toLocaleString()}</div></div>
    `;

    const maxDiv = model.divisions[0]?.netSales || 1;
    biDivBars.innerHTML = model.divisions.map((d) => `
      <div class="bar-row">
        <span>${escapeHtml(d.name)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${(d.netSales / maxDiv * 100).toFixed(1)}%"></div></div>
        <span style="text-align:right;font-family:var(--font-mono);color:var(--gold-soft);">${fmtBDT(d.netSales)}</span>
      </div>
    `).join('');

    const maxProd = model.products[0]?.netSales || 1;
    biProdBars.innerHTML = model.products.map((p) => `
      <div class="bar-row">
        <span>${escapeHtml(p.name)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${(p.netSales / maxProd * 100).toFixed(1)}%"></div></div>
        <span style="text-align:right;font-family:var(--font-mono);color:var(--gold-soft);">${fmtBDT(p.netSales)}</span>
      </div>
    `).join('');
  }

  biYearTabs?.querySelectorAll('.year-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      biYearTabs.querySelectorAll('.year-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderBI(btn.dataset.year);
    });
  });
  renderBI('all');

  // Celebrity Matrix Modal
  document.getElementById('openCelebrityModalBtn')?.addEventListener('click', () => {
    const rowsHtml = data.celebrities.map((c, idx) => `
      <tr style="border-bottom:1px solid rgba(255,255,255,0.08);">
        <td style="padding:0.55rem 0.65rem;font-family:var(--font-mono);color:var(--gold-soft);">${idx + 1}</td>
        <td style="padding:0.55rem 0.65rem;font-weight:600;">${escapeHtml(c.name)}</td>
        <td style="padding:0.55rem 0.65rem;color:rgba(250,246,238,0.78);">${escapeHtml(c.occupation)}</td>
        <td style="padding:0.55rem 0.65rem;font-family:var(--font-mono);font-size:0.76rem;">${escapeHtml(c.platforms.join(' · '))}</td>
      </tr>
    `).join('');

    openModal(
      'Celebrity & Influencer Outreach Matrix (73 Creators)',
      'Campaign PR & Influencer Database',
      `<p style="color:rgba(250,246,238,0.8);margin-bottom:1rem;">Structured talent sourcing database mapping 73 Bangladeshi film/TV actors, singers, directors, and creators across Facebook, Instagram, and TikTok.</p>
       <div style="overflow-x:auto;">
         <table style="width:100%;border-collapse:collapse;font-size:0.88rem;text-align:left;">
           <thead>
             <tr style="border-bottom:1px solid rgba(200,164,93,0.4);color:var(--gold-soft);font-family:var(--font-mono);font-size:0.74rem;text-transform:uppercase;">
               <th style="padding:0.6rem;">#</th>
               <th style="padding:0.6rem;">Creator / Talent</th>
               <th style="padding:0.6rem;">Category / Role</th>
               <th style="padding:0.6rem;">Mapped Channels</th>
             </tr>
           </thead>
           <tbody>${rowsHtml}</tbody>
         </table>
       </div>`
    );
  });

  /* ---------- 06. Certificates, Courses & Visual CV ---------- */
  const certsVisualGrid = document.getElementById('certsVisualGrid');
  if (certsVisualGrid) {
    certsVisualGrid.innerHTML = data.visualCerts.map((c, idx) => `
      <article class="cert-card" data-cert-idx="${idx}">
        <img src="${c.src}" alt="${escapeHtml(c.title)}" loading="lazy" />
        <div class="cert-card__body">
          <div class="cert-card__issuer">${escapeHtml(c.issuer)}</div>
          <div class="cert-card__title">${escapeHtml(c.title)}</div>
        </div>
      </article>
    `).join('');

    certsVisualGrid.querySelectorAll('.cert-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.certIdx);
        renderMediaModalItem(data.visualCerts[idx], data.visualCerts, idx);
      });
    });
  }

  const coursesList = document.getElementById('coursesList');
  if (coursesList) {
    coursesList.innerHTML = data.courses.map((c) => `
      <div class="course-item">
        <div>
          <div class="course-item__name">${escapeHtml(c.name)}</div>
          <div class="course-item__issuer">${escapeHtml(c.issuer)}${c.credentialId ? ` · ID: ${escapeHtml(c.credentialId)}` : ''}</div>
        </div>
        <span class="course-item__date">${escapeHtml(c.date)}</span>
      </div>
    `).join('');
  }

  const cvSlidesGrid = document.getElementById('cvSlidesGrid');
  if (cvSlidesGrid) {
    cvSlidesGrid.innerHTML = data.cvSlides.map((s, idx) => `
      <article class="cert-card" data-cv-idx="${idx}" style="background:var(--white);">
        <img src="${s.src}" alt="${escapeHtml(s.title)}" loading="lazy" />
        <div class="cert-card__body">
          <div class="cert-card__issuer">Visual CV Archive</div>
          <div class="cert-card__title">${escapeHtml(s.title)}</div>
        </div>
      </article>
    `).join('');

    cvSlidesGrid.querySelectorAll('.cert-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.cvIdx);
        renderMediaModalItem(data.cvSlides[idx], data.cvSlides, idx);
      });
    });
  }

  /* ---------- 07. Contact Form & Copy Email ---------- */
  const contactForm = document.getElementById('contactForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const contactStatus = document.getElementById('contactStatus');

  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('isayathossaink@gmail.com');
      contactStatus.textContent = 'Copied: isayathossaink@gmail.com';
    } catch {
      contactStatus.textContent = 'Email: isayathossaink@gmail.com';
    }
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const msg = document.getElementById('cfMsg').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    window.location.href = `mailto:isayathossaink@gmail.com?subject=${subject}&body=${body}`;
    contactStatus.textContent = 'Opening email draft...';
  });

  function makeFallbackPoster(title, category) {
    const safeCat = (category || 'Portfolio Media').replace(/[<>&"]/g, '');
    const safeTitle = (title || 'Video Reel').slice(0, 34).replace(/[<>&"]/g, '');
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='480' viewBox='0 0 640 480'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%2306101E'/><stop offset='55%' stop-color='%230B192C'/><stop offset='100%' stop-color='%23003E92'/></linearGradient></defs><rect width='640' height='480' fill='url(%23g)'/><circle cx='540' cy='90' r='110' fill='%23C8A45D' fill-opacity='0.10'/><circle cx='110' cy='390' r='130' fill='%23003E92' fill-opacity='0.25'/><text x='38' y='74' fill='%23E1C9A0' font-family='monospace' font-size='17' letter-spacing='2'>${safeCat.toUpperCase()}</text><text x='38' y='118' fill='%23FAF6EE' font-family='Georgia, serif' font-weight='bold' font-size='27'>${safeTitle}</text><text x='38' y='430' fill='%23C8A45D' font-family='sans-serif' font-size='16'>Stream in Cinema Player</text></svg>`;
    return `data:image/svg+xml;charset=utf-8,${svg.replace(/#/g, '%23')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }
})();
