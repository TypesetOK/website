/**
 * TypesetOK (TOK) — Main Website Engine
 * High performance, zero bloat, WCAG 2.2 AA compliant.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Scroll Progress Bar
  const progressBar = document.getElementById('scrollProgressBar');
  if (progressBar) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
          const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          progressBar.style.width = `${scrollPercent}%`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // 2. Active Section Highlighting in Header Nav
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.toggle('active', href === `#${id}`);
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(sec => observer.observe(sec));
  }

  // 3. Mobile Navigation Drawer Toggle
  const mobileToggle = document.getElementById('mobileNavToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggle && mobileDrawer) {
    const setDrawerOpen = (isOpen) => {
      mobileDrawer.classList.toggle('open', isOpen);
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      mobileToggle.setAttribute('aria-label', window.tokT ? window.tokT(isOpen ? 'menu_close' : 'menu_open') : (isOpen ? 'Close Menu' : 'Open Menu'));
    };

    mobileToggle.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('open'));
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        setDrawerOpen(false);
        mobileToggle.focus();
      }
    });
  }

  // 4. Floating Download Button Glide (Scroll Observer)
  const floatingDownload = document.getElementById('floatingDownloadWidget');
  const heroTriggerEl = document.getElementById('heroDownloadCard') || document.getElementById('hero');
  const bottomCtaEl = document.getElementById('trust');

  // Shown only once the hero download card has scrolled away above the viewport,
  // and hidden when the bottom CTA banner is visible so it never crowds footer/CTA content.
  if (floatingDownload) {
    let pending = false;
    const update = () => {
      pending = false;
      const scrolledPast = heroTriggerEl
        ? heroTriggerEl.getBoundingClientRect().bottom < 0
        : window.scrollY > 350;
      const nearBottomCta = bottomCtaEl
        ? bottomCtaEl.getBoundingClientRect().top < window.innerHeight - 60
        : false;
      floatingDownload.classList.toggle('active', scrolledPast && !nearBottomCta);
    };
    window.addEventListener('scroll', () => {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  // 5. Release links: the static hrefs point at the releases page; when the
  // GitHub API answers they are upgraded to direct asset downloads.
  const RELEASES_API = 'https://api.github.com/repos/TypesetOK/typesetok/releases?per_page=15';
  const RELEASES_CACHE_KEY = 'tok_releases_v2';
  const RELEASES_CACHE_MS = 30 * 60 * 1000;
  const GITHUB_DOWNLOAD_PREFIX = 'https://github.com/TypesetOK/typesetok/releases/download/';
  const RELEASES_PAGE_URL = 'https://github.com/TypesetOK/typesetok/releases/latest';

  /**
   * Detects the visitor's OS ('windows' | 'linux' | 'macos' | 'mobile') using
   * Client Hints (navigator.userAgentData) with a navigator.userAgent fallback.
   */
  function detectClientOS() {
    const uad = navigator.userAgentData;
    if (uad) {
      if (uad.mobile) return 'mobile';
      const p = String(uad.platform || '').toLowerCase();
      if (p.includes('android') || p.includes('ios')) return 'mobile';
      if (p.includes('win')) return 'windows';
      if (p.includes('mac')) return 'macos';
      if (p.includes('linux')) return 'linux';
    }
    const ua = String(navigator.userAgent || '');
    if (/Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
      return 'mobile';
    }
    // iPadOS 13+ reports Macintosh in UA with touch support
    if (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) {
      return 'mobile';
    }
    if (/Win/i.test(ua)) return 'windows';
    if (/Mac/i.test(ua)) return 'macos';
    if (/Linux|X11/i.test(ua)) return 'linux';
    return 'windows';
  }

  async function loadReleases() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(RELEASES_CACHE_KEY) || 'null');
      if (cached && Date.now() - cached.at < RELEASES_CACHE_MS) return cached.releases;
    } catch (e) { /* storage unavailable */ }
    const res = await fetch(RELEASES_API, { headers: { 'Accept': 'application/vnd.github+json' } });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data)) return null;
    const releases = data
      .filter(r => r && !r.draft && !r.prerelease && Array.isArray(r.assets))
      .map(r => ({
        tag: String(r.tag_name || ''),
        name: String(r.name || ''),
        body: String(r.body || ''),
        publishedAt: String(r.published_at || ''),
        url: String(r.html_url || ''),
        assets: r.assets.map(a => ({ name: String(a.name || '').toLowerCase(), url: String(a.browser_download_url || '') }))
      }));
    try {
      sessionStorage.setItem(RELEASES_CACHE_KEY, JSON.stringify({ at: Date.now(), releases }));
    } catch (e) { /* storage unavailable */ }
    return releases;
  }

  // Only trust URLs that point at this project's own release downloads.
  function findAsset(releases, test) {
    for (const r of releases) {
      const asset = r.assets.find(a => test(a.name) && a.url.startsWith(GITHUB_DOWNLOAD_PREFIX));
      if (asset) return asset.url;
    }
    return null;
  }

  function setHref(selector, url) {
    if (!url) return;
    document.querySelectorAll(selector).forEach(a => { a.href = url; });
  }

  const resolvedAssets = {
    portable: RELEASES_PAGE_URL,
    installer: RELEASES_PAGE_URL,
    cliWin: RELEASES_PAGE_URL,
    cliLinux: RELEASES_PAGE_URL,
    cliMacos: RELEASES_PAGE_URL
  };
  let activePlatform = detectClientOS();
  let latestReleaseMeta = null;

  function t(key, fallback) {
    if (window.tokT) {
      const val = window.tokT(key);
      if (val && val !== key) return val;
    }
    return fallback;
  }

  function applyPlatformUI(platform) {
    activePlatform = platform;
    const osLabelEl = document.getElementById('heroOsLabel');
    const osIconEl = document.getElementById('heroOsIcon');
    const noteEl = document.getElementById('heroDlPlatformNote');
    const primaryBtn = document.getElementById('heroDlPrimary');
    const primaryTitle = document.getElementById('heroDlPrimaryTitle');
    const primarySub = document.getElementById('heroDlPrimarySub');
    const mobileActions = document.getElementById('heroDlMobileActions');
    const installerBtn = document.getElementById('heroDlInstaller');
    const floatingLink = document.getElementById('floatingDownloadLink');
    const floatingSub = document.querySelector('.floating-widget-sub');
    const floatingBtnLabel = floatingLink ? floatingLink.querySelector('span') : null;

    document.querySelectorAll('#heroPlatformSwitcher .platform-switch-btn').forEach(btn => {
      const isMatch = btn.getAttribute('data-platform') === platform;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    if (osIconEl) {
      if (platform === 'windows') {
        osIconEl.innerHTML = '<defs><linearGradient id="win11Grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#38BDF8"/><stop offset="100%" stop-color="#2563EB"/></linearGradient></defs><rect x="2.5" y="2.5" width="8.5" height="8.5" rx="2.2" fill="url(#win11Grad)"/><rect x="13" y="2.5" width="8.5" height="8.5" rx="2.2" fill="url(#win11Grad)" opacity="0.9"/><rect x="2.5" y="13" width="8.5" height="8.5" rx="2.2" fill="url(#win11Grad)" opacity="0.9"/><rect x="13" y="13" width="8.5" height="8.5" rx="2.2" fill="url(#win11Grad)" opacity="0.78"/>';
      } else if (platform === 'mobile') {
        osIconEl.innerHTML = '<rect x="6" y="2" width="12" height="20" rx="2" stroke="currentColor" stroke-width="2"/><line x1="12" y1="18" x2="12.01" y2="18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      } else {
        osIconEl.innerHTML = '<polyline points="4 17 10 11 4 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><line x1="12" y1="19" x2="20" y2="19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
      }
    }

    if (platform === 'windows') {
      if (osLabelEl) osLabelEl.textContent = t('dl_card_os', 'Windows 10 / 11 (64-bit)');
      if (noteEl) noteEl.hidden = true;
      if (primaryBtn) {
        primaryBtn.hidden = false;
        primaryBtn.href = resolvedAssets.portable;
      }
      if (primaryTitle) primaryTitle.textContent = t('dl_btn_portable_title', 'הורדה ישירה (ללא התקנה)');
      if (primarySub) primarySub.textContent = t('dl_btn_portable_sub', 'ZIP נייד — חילוץ והפעלה מיידית');
      if (mobileActions) mobileActions.hidden = true;
      if (installerBtn) installerBtn.hidden = false;
      if (floatingLink) floatingLink.href = resolvedAssets.portable;
      if (floatingSub) floatingSub.textContent = t('float_sub', 'גרסה ניידת ללא התקנה');
      if (floatingBtnLabel) floatingBtnLabel.textContent = t('float_btn', 'הורד חינם');
    } else if (platform === 'linux' || platform === 'macos') {
      const isLinux = platform === 'linux';
      if (osLabelEl) osLabelEl.textContent = t(isLinux ? 'dl_os_linux' : 'dl_os_macos', isLinux ? 'Linux (64-bit CLI)' : 'macOS (CLI)');
      if (noteEl) {
        noteEl.hidden = false;
        noteEl.textContent = t('dl_note_cli_only', 'ממשק ה-Desktop הגרפי זמין כרגע ל-Windows. ניתן להוריד כאן את גרסת ה-CLI הרשמית.');
      }
      if (primaryBtn) {
        primaryBtn.hidden = false;
        primaryBtn.href = isLinux ? resolvedAssets.cliLinux : resolvedAssets.cliMacos;
      }
      if (primaryTitle) primaryTitle.textContent = t(isLinux ? 'dl_btn_linux_title' : 'dl_btn_macos_title', isLinux ? 'הורדת גרסת Linux CLI' : 'הורדת גרסת macOS CLI');
      if (primarySub) primarySub.textContent = t(isLinux ? 'dl_btn_linux_sub' : 'dl_btn_macos_sub', 'חבילת שורת פקודה רשמית מ-GitHub');
      if (mobileActions) mobileActions.hidden = true;
      if (installerBtn) installerBtn.hidden = true;
      if (floatingLink) floatingLink.href = isLinux ? resolvedAssets.cliLinux : resolvedAssets.cliMacos;
      if (floatingSub) floatingSub.textContent = t(isLinux ? 'float_sub_linux' : 'float_sub_macos', isLinux ? 'גרסת Linux CLI' : 'גרסת macOS CLI');
      if (floatingBtnLabel) floatingBtnLabel.textContent = t('float_btn', 'הורד חינם');
    } else {
      if (osLabelEl) osLabelEl.textContent = t('dl_os_mobile', 'מכשיר נייד (תוכנת מחשב)');
      if (noteEl) {
        noteEl.hidden = false;
        noteEl.textContent = t('dl_note_mobile', 'TypesetOK היא תוכנת עימוד שולחנית למחשב. העתיקו או שלחו לעצמכם את קישור ההורדה לפתיחה במחשב:');
      }
      if (primaryBtn) primaryBtn.hidden = true;
      if (mobileActions) mobileActions.hidden = false;
      if (installerBtn) installerBtn.hidden = true;
      if (floatingLink) floatingLink.href = '#heroDownloadCard';
      if (floatingSub) floatingSub.textContent = t('float_sub_mobile', 'תוכנת מחשב — ל-Windows / CLI');
      if (floatingBtnLabel) floatingBtnLabel.textContent = t('float_btn_mobile', 'למרכז ההורדות');
    }
  }

  async function applyLatestRelease() {
    let releases;
    try {
      releases = await loadReleases();
    } catch (e) {
      return; // offline or rate-limited: the static links already work
    }
    if (!releases || !releases.length) return;

    const latest = releases[0];
    latestReleaseMeta = latest;
    if (/^v?\d+(\.\d+)*$/.test(latest.tag)) {
      document.querySelectorAll('.release-version-tag').forEach(el => { el.textContent = latest.tag; });
      document.querySelectorAll('.floating-widget-title').forEach(el => { el.textContent = `TypesetOK ${latest.tag}`; });
    }

    const inLatest = [latest];
    resolvedAssets.portable = findAsset(inLatest, n => n.includes('windows') && n.includes('desktop') && n.endsWith('.zip')) || RELEASES_PAGE_URL;
    resolvedAssets.installer = findAsset(inLatest, n => n.endsWith('setup.exe') || n.endsWith('.msi')) || RELEASES_PAGE_URL;
    resolvedAssets.cliWin = findAsset(inLatest, n => n.includes('cli') && n.includes('windows') && n.endsWith('.zip')) || RELEASES_PAGE_URL;
    // Linux/macOS CLIs are not built for every release: use the newest one that has them.
    resolvedAssets.cliLinux = findAsset(releases, n => n.includes('cli') && n.includes('linux')) || RELEASES_PAGE_URL;
    resolvedAssets.cliMacos = findAsset(releases, n => n.includes('cli') && n.includes('macos')) || RELEASES_PAGE_URL;

    setHref('.download-link-portable', resolvedAssets.portable);
    setHref('.download-link-installer', resolvedAssets.installer);
    setHref('.download-link-cli', resolvedAssets.cliWin);
    setHref('.download-link-cli-linux', resolvedAssets.cliLinux);
    setHref('.download-link-cli-macos', resolvedAssets.cliMacos);
    applyPlatformUI(activePlatform);
  }

  applyPlatformUI(activePlatform);
  applyLatestRelease();

  // Wire manual platform switcher buttons
  document.querySelectorAll('#heroPlatformSwitcher .platform-switch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-platform');
      if (target) applyPlatformUI(target);
    });
  });

  // Wire mobile copy & Web Share actions
  const copyBtn = document.getElementById('btnCopyDesktopLink');
  const copyTitle = document.getElementById('btnCopyDesktopTitle');
  const copySub = document.getElementById('btnCopyDesktopSub');
  const shareBtn = document.getElementById('btnShareDesktopLink');

  if (copyBtn) {
    let copyTimer = null;
    copyBtn.addEventListener('click', async () => {
      const urlToCopy = resolvedAssets.portable || RELEASES_PAGE_URL;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(urlToCopy);
          copied = true;
        }
      } catch (e) { /* fallback below */ }
      if (!copied) {
        const tmp = document.createElement('textarea');
        tmp.value = urlToCopy;
        tmp.setAttribute('readonly', '');
        tmp.style.position = 'fixed';
        tmp.style.opacity = '0';
        document.body.appendChild(tmp);
        tmp.select();
        try { copied = document.execCommand('copy'); } catch (e) { /* ignore */ }
        document.body.removeChild(tmp);
      }
      if (copied && copyTitle && copySub) {
        copyTitle.textContent = t('dl_mobile_copied_title', 'הקישור הועתק ללוח!');
        copySub.textContent = t('dl_mobile_copied_sub', 'הדביקו במחשב להורדה ישירה');
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyTitle.textContent = t('dl_mobile_copy_title', 'העתק קישור הורדה למחשב');
          copySub.textContent = t('dl_mobile_copy_sub', 'לפתיחה בדפדפן במחשב');
        }, 2600);
      }
    });
  }

  if (shareBtn && typeof navigator.share === 'function') {
    shareBtn.hidden = false;
    shareBtn.addEventListener('click', async () => {
      try {
        await navigator.share({
          title: 'TypesetOK',
          text: t('dl_note_mobile', 'TypesetOK Desktop Publishing'),
          url: RELEASES_PAGE_URL
        });
      } catch (e) { /* user cancelled or share unavailable */ }
    });
  }

  document.addEventListener('tok:languagechange', () => {
    applyPlatformUI(activePlatform);
  });

  // 5b. Scroll Reveal Observer (CSS hides .reveal-on-scroll only under .js-reveal)
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  document.documentElement.classList.add('js-reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('revealed'));
  }

  // 6. Modals Management (Architecture, Source Guide & Changelog)
  const modalBackdrop = document.getElementById('modalBackdrop');
  const sourceModal = document.getElementById('sourceModal');
  const archModal = document.getElementById('archModal');
  const changelogModal = document.getElementById('changelogModal');
  const changelogBody = document.getElementById('changelogModalBody');
  const changelogGithubLink = document.getElementById('changelogGithubLink');
  let modalOpener = null;
  let activeModal = null;

  function renderChangelogModal() {
    if (!changelogBody) return;
    changelogBody.textContent = '';

    if (latestReleaseMeta) {
      if (changelogGithubLink && latestReleaseMeta.url && latestReleaseMeta.url.startsWith('https://github.com/TypesetOK/typesetok/')) {
        changelogGithubLink.href = latestReleaseMeta.url;
      }

      const meta = document.createElement('div');
      meta.className = 'changelog-meta';

      const titleSpan = document.createElement('strong');
      titleSpan.textContent = latestReleaseMeta.name || latestReleaseMeta.tag;
      meta.appendChild(titleSpan);

      if (latestReleaseMeta.publishedAt) {
        const d = new Date(latestReleaseMeta.publishedAt);
        if (!Number.isNaN(d.getTime())) {
          const dateSpan = document.createElement('span');
          dateSpan.textContent = `${t('changelog_published_prefix', 'פורסם:')} ${d.toLocaleDateString()}`;
          meta.appendChild(dateSpan);
        }
      }
      changelogBody.appendChild(meta);

      const notes = document.createElement('div');
      notes.className = 'changelog-notes';
      notes.textContent = latestReleaseMeta.body && latestReleaseMeta.body.trim()
        ? latestReleaseMeta.body.trim()
        : t('changelog_fallback', 'לא ניתן לטעון כרגע את הערות הגרסה. ניתן לצפות בכל החידושים ישירות ב-GitHub Releases.');
      changelogBody.appendChild(notes);
    } else {
      const fallback = document.createElement('p');
      fallback.className = 'changelog-notes';
      fallback.textContent = t('changelog_fallback', 'לא ניתן לטעון כרגע את הערות הגרסה. ניתן לצפות בכל החידושים ישירות ב-GitHub Releases.');
      changelogBody.appendChild(fallback);
    }
  }

  function openModal(modal) {
    if (!modalBackdrop || !modal) return;
    modalOpener = document.activeElement;
    activeModal = modal;
    modalBackdrop.classList.add('open');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const closeBtn = modal.querySelector('.modal-close-btn');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove('open');
    if (sourceModal) {
      sourceModal.classList.remove('open');
      sourceModal.setAttribute('aria-hidden', 'true');
    }
    if (archModal) {
      archModal.classList.remove('open');
      archModal.setAttribute('aria-hidden', 'true');
    }
    if (changelogModal) {
      changelogModal.classList.remove('open');
      changelogModal.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
    activeModal = null;
    if (modalOpener && typeof modalOpener.focus === 'function') modalOpener.focus();
    modalOpener = null;
  }

  // Keep Tab inside the open dialog (aria-modal="true").
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !activeModal) return;
    const focusable = [...activeModal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')]
      .filter(el => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.querySelectorAll('[data-open-modal="source"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(sourceModal);
    });
  });

  document.querySelectorAll('[data-open-modal="architecture"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(archModal);
    });
  });

  document.querySelectorAll('[data-open-modal="changelog"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      renderChangelogModal();
      openModal(changelogModal);
    });
  });

  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });

});

