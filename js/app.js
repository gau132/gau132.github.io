/**
 * GAU'S WORKS App Controller
 * - Home View: Studio cyclorama hero + compact Index Menu & Live Preview Stage
 * - About View (#about): Standalone Profile / Archive view
 * - Product View (#project/<id>): Full-page 5-act product showcase
 */

import { SITE_COPY } from '../data/profile.js?v=20';
import { PROJECTS } from '../data/projects.js?v=20';
import {
  renderHeroMedia,
  renderWorksGallery,
  renderPreviewInner,
  renderAboutSection,
  renderFullProductPage,
} from './render.js?v=20';
import { renderChartSvg } from './charts.js?v=20';
import { initSchematicPlayers } from './schematics.js?v=20';

const state = {
  lang: 'zh',
  category: 'all',
  view: 'home', // 'home' | 'about' | 'project'
  previewProjectId: PROJECTS[0]?.id || null,
  activeProjectId: null,
  activeChartMode: null,
};

const els = {
  header: document.getElementById('site-header'),
  brandHome: document.getElementById('brand-home'),
  backBtn: document.getElementById('back-catalog-btn'),
  backLabel: document.getElementById('back-catalog-label'),
  primaryNav: document.getElementById('primary-nav'),
  navWorks: document.getElementById('nav-works'),
  navAbout: document.getElementById('nav-about'),
  langSwitch: document.getElementById('lang-switch'),
  homeView: document.getElementById('home-view'),
  aboutView: document.getElementById('about-view'),
  productView: document.getElementById('product-view'),
  heroTitle: document.getElementById('hero-title'),
  heroSubtitle: document.getElementById('hero-subtitle'),
  heroCta: document.getElementById('hero-cta'),
  heroMediaMount: document.getElementById('hero-media-mount'),
  worksIndexRange: document.getElementById('works-index-range'),
  worksSectionTitle: document.getElementById('works-section-title'),
  filterBar: document.getElementById('works-filter'),
  worksMount: document.getElementById('works-mount'),
  aboutTitle: document.getElementById('about-title'),
  aboutMount: document.getElementById('about-mount'),
  footerLeft: document.getElementById('footer-left'),
  footerRight: document.getElementById('footer-right'),
};

function getFilteredProjects() {
  if (state.category === 'all') return PROJECTS;
  return PROJECTS.filter((p) => p.category === state.category);
}

function updateIndexRange(projects) {
  if (!els.worksIndexRange) return;
  const max = String(projects.length).padStart(2, '0');
  els.worksIndexRange.textContent = projects.length > 0 ? `01—${max}` : '00';
}

function updateNavActive() {
  els.navWorks.classList.toggle('is-active', state.view === 'home');
  els.navAbout.classList.toggle('is-active', state.view === 'about');
}

function renderFilterBar() {
  const filters = SITE_COPY[state.lang].works.filters;
  els.filterBar.innerHTML = filters
    .map(
      (f) => `
        <button
          type="button"
          class="filter-tab"
          aria-pressed="${state.category === f.id ? 'true' : 'false'}"
          data-filter="${f.id}"
        >${f.label}</button>
      `
    )
    .join('');
}

function renderStaticCopy() {
  const c = SITE_COPY[state.lang];
  document.documentElement.lang = state.lang === 'zh' ? 'zh-Hant' : 'en';

  els.backLabel.textContent = c.projectPage.back;
  els.navWorks.textContent = c.nav.works;
  els.navAbout.textContent = c.nav.about;

  els.heroTitle.textContent = c.hero.title;
  els.heroSubtitle.textContent = c.hero.subtitle;
  if (els.heroCta) els.heroCta.textContent = c.hero.cta;
  if (els.worksSectionTitle) els.worksSectionTitle.textContent = c.works.title;
  els.aboutTitle.textContent = c.about.title;

  els.footerLeft.textContent = c.footer.left;
  els.footerRight.textContent = c.footer.right;

  els.langSwitch.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.lang === state.lang ? 'true' : 'false');
  });
}

const CURVE_STRENGTH = 19; // px Arc Dial bulge
const CURVE_SIGMA = 1.2; // tighter focus spread

function applyGaussianWave() {
  const btns = Array.from(els.worksMount.querySelectorAll('[data-preview-id]'));
  const listEl = els.worksMount.querySelector('.index-list');
  if (!btns.length || !listEl) return;

  const isCompact = window.innerWidth <= 960;
  const activeIdx = Math.max(
    0,
    btns.findIndex((b) => b.dataset.previewId === state.previewProjectId)
  );

  // Measure relative to .index-list-wrap (accounts for padding-top!)
  const listTop = listEl.offsetTop;
  const rowCenters = btns.map((btn, idx) => {
    const row = btn.closest('li');
    return row ? listTop + row.offsetTop + row.offsetHeight / 2 : idx * 44;
  });
  const activeY = rowCenters[activeIdx] || 0;
  const sigmaPx = 115; // smooth Gaussian arc spread (px)

  btns.forEach((btn, idx) => {
    const isActive = idx === activeIdx;
    if (isCompact) {
      btn.style.transform = '';
      btn.style.opacity = isActive ? '1' : '0.62';
    } else {
      const dy = rowCenters[idx] - activeY;
      const g = Math.exp(-((dy * dy) / (2 * sigmaPx * sigmaPx)));
      const tx = g * CURVE_STRENGTH;
      const scale = 0.92 + g * 0.12;
      const opacity = 0.44 + g * 0.56;
      btn.style.transform = `translateX(${tx.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      btn.style.opacity = opacity.toFixed(2);
    }
  });

  const arcSvg = document.getElementById('index-arc-svg');
  const arcPath = document.getElementById('index-arc-path');
  const arcDot = document.getElementById('index-arc-dot');
  if (arcSvg && arcPath && arcDot) {
    if (isCompact || !rowCenters.length) {
      arcSvg.style.display = 'none';
    } else {
      arcSvg.style.display = 'block';
      // True C∞ smooth Gaussian spline — zero kinks, zero jagged corners
      const firstY = rowCenters[0];
      const lastY = rowCenters[rowCenters.length - 1];
      const samples = 64;
      const baseX = 6;
      let dStr = '';
      for (let s = 0; s <= samples; s++) {
        const y = firstY + ((lastY - firstY) * s) / samples;
        const dy = y - activeY;
        const g = Math.exp(-((dy * dy) / (2 * sigmaPx * sigmaPx)));
        const x = baseX + g * CURVE_STRENGTH * 0.78;
        dStr += s === 0 ? `M ${x.toFixed(2)} ${y.toFixed(2)}` : ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
      }
      arcPath.setAttribute('d', dStr);
      // Single dot pinned dead-center on the curve peak at exact row height
      arcDot.setAttribute('cx', (baseX + CURVE_STRENGTH * 0.78).toFixed(2));
      arcDot.setAttribute('cy', activeY.toFixed(2));
    }
  }
}

function renderWorks() {
  const filtered = getFilteredProjects();
  if (!filtered.some((p) => p.id === state.previewProjectId)) {
    state.previewProjectId = filtered[0]?.id || null;
  }
  updateIndexRange(filtered);
  els.worksMount.innerHTML = renderWorksGallery(filtered, state.lang, state.previewProjectId);
  requestAnimationFrame(applyGaussianWave);
}

function updatePreview(projectId) {
  if (projectId === state.previewProjectId) return;
  const filtered = getFilteredProjects();
  const idx = filtered.findIndex((p) => p.id === projectId);
  if (idx === -1) return;

  state.previewProjectId = projectId;
  const project = filtered[idx];
  const num = String(idx + 1).padStart(2, '0');

  els.worksMount.querySelectorAll('[data-preview-id]').forEach((btn) => {
    const active = btn.dataset.previewId === projectId;
    btn.classList.toggle('is-active', active);
    btn.closest('li')?.setAttribute('aria-selected', active ? 'true' : 'false');
  });

  applyGaussianWave();

  const stage = document.getElementById('works-preview-stage');
  if (stage) {
    stage.dataset.projectOpen = project.id;
    stage.setAttribute('aria-label', project.title[state.lang]);
    stage.innerHTML = renderPreviewInner(project, num, state.lang, idx, filtered.length);
  }
}

function renderAll() {
  renderStaticCopy();
  els.heroMediaMount.innerHTML = renderHeroMedia(state.lang);
  renderFilterBar();
  renderWorks();
  els.aboutMount.innerHTML = renderAboutSection(state.lang);

  if (state.view === 'project' && state.activeProjectId) {
    const project = PROJECTS.find((p) => p.id === state.activeProjectId);
    if (project) {
      els.productView.innerHTML = renderFullProductPage(project, state.lang, state.activeChartMode);
      initSchematicPlayers(els.productView);
    }
  }
  updateNavActive();
}

function initNpLab() {
  const root = document.getElementById('np-native-lab');
  if (!root) return;

  // --- npshell ---
  const termOut = document.getElementById('np-term-out');
  const termForm = document.getElementById('np-term-form');
  const termInput = document.getElementById('np-term-input');
  const flowTrack = document.getElementById('np-flow-track');
  const pipeSlots = document.getElementById('np-pipe-slots');
  const envLine = document.getElementById('np-env-line');

  const env = { PATH: 'bin:.', USER: 'hauje' };
  const files = {
    notes: 'cuda sparse cg 24.53x\nedge ai onnx int8\nnpshell numbered pipe\nrwg shm fifo ipc',
    readme: 'NYCU Network Programming P1',
  };
  const numPipes = new Map();
  const cmdHistory = [];
  let histPtr = -1;

  const printLine = (txt, cls = '') => {
    const d = document.createElement('div');
    if (cls) d.className = cls;
    d.textContent = txt;
    termOut.appendChild(d);
    termOut.scrollTop = termOut.scrollHeight;
  };

  const renderNpState = (stages = [], np = 0) => {
    if (stages.length) {
      flowTrack.innerHTML =
        stages
          .map((s, i) => `<span class="np-flow-pill" style="animation-delay:${i * 70}ms">${s.split(' ')[0]}</span>`)
          .join('<span style="color:var(--ink-muted);font-family:var(--font-mono);font-size:11px">→</span>') +
        (np ? `<span style="color:var(--ink-muted);font-family:var(--font-mono);font-size:11px">→</span><span class="np-flow-pill" style="animation-delay:${stages.length * 70}ms;background:var(--accent-soft)">|${np}</span>` : '');
    }
    pipeSlots.innerHTML = numPipes.size
      ? Array.from(numPipes.entries())
          .sort((a, b) => a[0] - b[0])
          .map(([k, v]) => `<div class="np-pipe-slot"><strong>|${k}</strong> · ${k} step left · ${v.trim().slice(0, 32)}${v.trim().length > 32 ? '…' : ''}</div>`)
          .join('')
      : '<div class="np-pipe-empty">EMPTY</div>';
    envLine.textContent = Object.entries(env).map(([k, v]) => `${k}=${v}`).join('  ·  ');
  };

  const execCmd = (cmdStr, stdin = '') => {
    const [cmd, ...args] = cmdStr.trim().split(/\s+/);
    if (cmd === 'help') return 'Commands: ls, cat notes, count, number, upper, grep <kw>, whoami, setenv K V, printenv K, clear\nPipes: cmd1 | cmd2   ·   Numbered pipe: cmd |1 / |2';
    if (cmd === 'ls') return Object.keys(files).join('  ');
    if (cmd === 'whoami') return env.USER;
    if (cmd === 'cat') return files[args[0]] ?? `cat: ${args[0]}: not found`;
    if (cmd === 'count') return `${stdin.trim().split(/\s+/).filter(Boolean).length} words / ${stdin.trim().split('\n').filter(Boolean).length} lines`;
    if (cmd === 'number') return stdin.trim().split('\n').map((l, i) => `${String(i + 1).padStart(2, ' ')}  ${l}`).join('\n');
    if (cmd === 'upper') return stdin.toUpperCase();
    if (cmd === 'grep') return stdin.split('\n').filter((l) => l.includes(args[0] || '')).join('\n');
    if (cmd === 'setenv') { if (args[0]) env[args[0]] = args[1] || ''; return ''; }
    if (cmd === 'printenv') return env[args[0]] ?? '';
    return `unknown: ${cmd}`;
  };

  const runLine = (raw) => {
    const line = raw.trim();
    if (!line) return;
    cmdHistory.push(line);
    histPtr = cmdHistory.length;
    printLine(`% ${line}`, 'is-cmd');
    if (line === 'clear') { termOut.innerHTML = ''; renderNpState([], 0); return; }

    let stdin = '';
    const next = new Map();
    for (const [k, v] of numPipes.entries()) {
      if (k === 1) stdin += v;
      else next.set(k - 1, v);
    }
    numPipes.clear();
    for (const [k, v] of next.entries()) numPipes.set(k, v);

    let np = 0, clean = line;
    const m = line.match(/\|(\d+)\s*$/);
    if (m) { np = Number(m[1]); clean = line.slice(0, m.index).trim(); }
    const stages = clean.split('|').map((s) => s.trim()).filter(Boolean);
    let data = stdin;
    for (const s of stages) data = execCmd(s, data);

    if (np > 0) {
      numPipes.set(np, (numPipes.get(np) || '') + data + '\n');
      printLine(`[buffered → numbered pipe |${np}]`, 'is-ok');
    } else if (data) {
      printLine(data);
    }
    renderNpState(stages, np);
  };

  printLine('npshell ready — try "cat notes |2", then "whoami", then "upper".', 'is-dim');
  renderNpState();

  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runLine(termInput.value);
    termInput.value = '';
  });
  termInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && cmdHistory.length) {
      e.preventDefault(); histPtr = Math.max(0, histPtr - 1); termInput.value = cmdHistory[histPtr];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault(); histPtr = Math.min(cmdHistory.length, histPtr + 1); termInput.value = cmdHistory[histPtr] || '';
    }
  });
  root.querySelectorAll('[data-np-cmd]').forEach((b) => {
    b.addEventListener('click', () => runLine(b.dataset.npCmd));
  });

  // --- RWG / BBS SVG Packet Animation ---
  let mode = 'single';
  const srvLabel = document.getElementById('np-srv-label');
  const srvSub = document.getElementById('np-srv-sub');
  const traceLog = document.getElementById('np-trace-log');
  const packetLayer = document.getElementById('np-packet-layer');

  const logTrace = (text, hi = false) => {
    const d = document.createElement('div');
    d.className = hi ? 'is-hi' : '';
    d.textContent = text;
    traceLog.appendChild(d);
    traceLog.scrollTop = traceLog.scrollHeight;
  };

  const animatePacket = (pathId, reverse = false, delay = 0) => {
    const path = document.getElementById(pathId);
    if (!path || !packetLayer) return;
    const len = path.getTotalLength();
    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('r', '5');
    dot.setAttribute('fill', '#2c4352');
    dot.setAttribute('stroke', '#ffffff');
    dot.setAttribute('stroke-width', '1.5');
    packetLayer.appendChild(dot);

    const start = performance.now() + delay;
    const dur = 520;
    const step = (now) => {
      const t = (now - start) / dur;
      if (t < 0) { requestAnimationFrame(step); return; }
      if (t >= 1) { dot.remove(); return; }
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const dist = reverse ? len * (1 - eased) : len * eased;
      const pt = path.getPointAtLength(dist);
      dot.setAttribute('cx', pt.x);
      dot.setAttribute('cy', pt.y);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  root.querySelectorAll('[data-np-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.npMode;
      root.querySelectorAll('[data-np-mode]').forEach((b) =>
        b.setAttribute('aria-pressed', b.dataset.npMode === mode ? 'true' : 'false')
      );
      if (mode === 'single') {
        srvLabel.textContent = 'Single-Process Event Loop (select)';
        srvSub.textContent = 'Shared user table · Zero IPC copy';
        logTrace('mode → single-process (select / FD_SET)', true);
      } else {
        srvLabel.textContent = 'Multi-Process (fork + SHM / FIFO)';
        srvSub.textContent = '1 child per client · SIGUSR1 broadcast';
        logTrace('mode → multi-process (shm_open + mkfifo)', true);
      }
    });
  });

  root.querySelectorAll('[data-np-act]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const act = btn.dataset.npAct;
      if (act === 'yell') {
        animatePacket('np-path-1', false, 0);
        animatePacket('np-path-1', true, 480);
        animatePacket('np-path-2', true, 480);
        animatePacket('np-path-3', true, 480);
        if (mode === 'single') {
          logTrace('select() fd=4 → yell "hello"', true);
          logTrace('send(fd=4, 5, 6) [in-process]');
        } else {
          logTrace('child#1 shm_write(msg_buf)', true);
          logTrace('kill(pid#2/#3, SIGUSR1)');
        }
      } else if (act === 'tell') {
        animatePacket('np-path-1', false, 0);
        animatePacket('np-path-2', true, 480);
        if (mode === 'single') {
          logTrace('tell #2 → lookup user[2].fd=5', true);
          logTrace('send(fd=5, "hi bob")');
        } else {
          logTrace('child#1 shm_write(slot[2]) + SIGUSR1', true);
          logTrace('child#2 read(shm) → write(sock)');
        }
      } else if (act === 'pipe') {
        animatePacket('np-path-1', false, 0);
        animatePacket('np-path-2', true, 520);
        if (mode === 'single') {
          logTrace('pipe(user_pipe[1][2]) → dup2()', true);
          logTrace('ready for #2 to read with <1');
        } else {
          logTrace('mkfifo("/tmp/user_pipe_1_2")', true);
          logTrace('open(O_WRONLY) → signal #2');
        }
      }
    });
  });

  logTrace('rwg_server ready · 3 clients connected', true);
}

function showProductPage(projectId, pushHash = true) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  state.view = 'project';
  state.activeProjectId = project.id;
  state.activeChartMode = null;

  els.productView.innerHTML = renderFullProductPage(project, state.lang, null);
  initSchematicPlayers(els.productView);
  els.homeView.hidden = true;
  els.aboutView.hidden = true;
  els.productView.hidden = false;
  els.primaryNav.hidden = true;
  els.backBtn.hidden = false;

  document.title = `${project.title[state.lang]} | GAU'S WORKS`;
  if (pushHash) history.pushState(null, '', `#project/${project.id}`);
  window.scrollTo({ top: 0, behavior: 'instant' });
  requestAnimationFrame(updateProductRail);
  initNpLab();
}

function showAboutView(pushHash = true) {
  state.view = 'about';
  state.activeProjectId = null;
  state.activeChartMode = null;

  els.homeView.hidden = true;
  els.productView.hidden = true;
  els.aboutView.hidden = false;
  els.primaryNav.hidden = false;
  els.backBtn.hidden = true;
  updateNavActive();

  document.title = `${SITE_COPY[state.lang].about.title} | GAU'S WORKS`;
  if (pushHash) history.pushState(null, '', '#about');
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showHomeView(targetHash = '#works', pushHash = true) {
  state.view = 'home';
  state.activeProjectId = null;
  state.activeChartMode = null;

  els.aboutView.hidden = true;
  els.productView.hidden = true;
  els.homeView.hidden = false;
  els.primaryNav.hidden = false;
  els.backBtn.hidden = true;
  updateNavActive();

  document.title = "GAU'S WORKS | 高浩哲 Hau-Je Gau";
  if (pushHash) history.pushState(null, '', targetHash);

  if (targetHash === '#top') {
    window.scrollTo({ top: 0, behavior: 'instant' });
  } else {
    const targetEl = document.querySelector(targetHash);
    if (targetEl) targetEl.scrollIntoView({ behavior: 'instant' });
  }
}

function syncFromHash() {
  const match = location.hash.match(/^#project\/([a-z0-9-]+)$/i);
  if (match) {
    showProductPage(match[1], false);
  } else if (location.hash === '#about') {
    showAboutView(false);
  } else if (state.view !== 'home') {
    showHomeView(location.hash || '#top', false);
  }
}

function updateProductRail() {
  if (state.view !== 'project') return;
  const rail = els.productView.querySelector('.pp-rail');
  if (!rail) return;

  const ids = ['pp-sec-hero', 'pp-sec-overview', 'pp-sec-role', 'pp-sec-specs'];
  const marker = window.innerHeight * 0.42;
  let activeId = ids[0];

  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= marker) {
      activeId = id;
    }
  }

  rail.classList.toggle('is-dark', activeId === 'pp-sec-role');
  rail.querySelectorAll('[data-scroll-sec]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.scrollSec === activeId);
  });
}

function bindEvents() {
  const onScroll = () => {
    els.header.classList.toggle('is-scrolled', window.scrollY > 24);
    updateProductRail();
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  els.brandHome.addEventListener('click', (e) => {
    if (state.view !== 'home') {
      e.preventDefault();
      showHomeView('#top', true);
    }
  });

  els.navWorks.addEventListener('click', (e) => {
    if (state.view !== 'home') {
      e.preventDefault();
      showHomeView('#works', true);
    }
  });

  els.navAbout.addEventListener('click', (e) => {
    e.preventDefault();
    showAboutView(true);
  });

  els.backBtn.addEventListener('click', () => {
    showHomeView('#works', true);
  });

  els.langSwitch.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang]');
    if (!btn || btn.dataset.lang === state.lang) return;
    state.lang = btn.dataset.lang;
    renderAll();
  });

  els.filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.category = btn.dataset.filter;
    renderFilterBar();
    renderWorks();
  });

  // Live preview switching on hover / keyboard focus inside Index Menu
  els.worksMount.addEventListener('pointerover', (e) => {
    const item = e.target.closest('[data-preview-id]');
    if (item) updatePreview(item.dataset.previewId);
  });

  els.worksMount.addEventListener('focusin', (e) => {
    const item = e.target.closest('[data-preview-id]');
    if (item) updatePreview(item.dataset.previewId);
  });

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project-open]');
    if (trigger) {
      showProductPage(trigger.dataset.projectOpen, true);
      return;
    }

    const railBtn = e.target.closest('[data-scroll-sec]');
    if (railBtn) {
      const target = document.getElementById(railBtn.dataset.scrollSec);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const chartTab = e.target.closest('[data-chart-mode]');
    if (chartTab && state.activeProjectId) {
      const project = PROJECTS.find((p) => p.id === state.activeProjectId);
      if (!project || !project.chart) return;
      state.activeChartMode = chartTab.dataset.chartMode;
      const canvas = els.productView.querySelector('[data-chart-canvas]');
      if (canvas) {
        canvas.innerHTML = renderChartSvg(project.chart, state.lang, state.activeChartMode, false);
      }
      els.productView.querySelectorAll('[data-chart-mode]').forEach((tab) => {
        tab.setAttribute('aria-selected', tab.dataset.chartMode === state.activeChartMode ? 'true' : 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.view !== 'home') {
      showHomeView('#works', true);
      return;
    }
    if (state.view === 'home' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      const worksEl = document.getElementById('works');
      const rect = worksEl?.getBoundingClientRect();
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
        const filtered = getFilteredProjects();
        if (!filtered.length) return;
        e.preventDefault();
        const curIdx = Math.max(0, filtered.findIndex((p) => p.id === state.previewProjectId));
        const nextIdx = (curIdx + (e.key === 'ArrowDown' ? 1 : -1) + filtered.length) % filtered.length;
        updatePreview(filtered[nextIdx].id);
      }
      return;
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.dataset?.projectOpen) {
      if (document.activeElement.tagName !== 'BUTTON') {
        e.preventDefault();
        showProductPage(document.activeElement.dataset.projectOpen, true);
      }
    }
  });

  window.addEventListener('resize', () => {
    if (state.view === 'home') requestAnimationFrame(applyGaussianWave);
  });

  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('popstate', syncFromHash);
}

function initHeroField() {
  const hero = document.getElementById('top');
  const cv = document.getElementById('hero-cross-canvas');
  const watermark = document.getElementById('hero-watermark-layer');
  if (!hero || !cv) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = cv.getContext('2d');
  const CELL = 34;
  const MAX_DISP = 40;
  const DOT_RADIUS = 0.7;
  const DOT_ALPHA = 0.10;
  const REMAP_POW = 2.55;
  const PARALLAX_K = 1.2; // 120% scroll-only parallax

  let W = 0, H = 0, cols = 0, rows = 0;
  let nodes = [];

  const build = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth;
    H = hero.clientHeight;
    cv.width = W * dpr;
    cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / CELL) + 1;
    rows = Math.ceil(H / CELL) + 1;
    nodes = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hx = c * CELL;
        const hy = r * CELL;
        nodes.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, strain: 0 });
      }
    }
  };
  build();
  window.addEventListener('resize', build);

  const mouse = { x: -9999, y: -9999, active: false };
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    mouse.active = true;
  });
  hero.addEventListener('pointerleave', () => { mouse.active = false; });

  let targetSy = window.scrollY;
  let smoothSy = window.scrollY;
  window.addEventListener('scroll', () => { targetSy = window.scrollY; }, { passive: true });

  const tick = () => {
    smoothSy += (targetSy - smoothSy) * 0.14;
    if (watermark && state.view === 'home') {
      const ty = Math.min(smoothSy, 900) * (0.34 - 0.85) * -0.34 * PARALLAX_K;
      watermark.style.transform = `translate3d(0px, ${ty.toFixed(1)}px, 0px)`;
    }

    if (state.view === 'home') {
      const R_MAX = Math.hypot(W, H) * 0.65;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let tx = n.hx;
        let ty = n.hy;
        let strain = 0;

        if (mouse.active) {
          const dx = n.hx - mouse.x;
          const dy = n.hy - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d > 0.001 && d < R_MAX) {
            const u = d / R_MAX;
            const uRemap = Math.pow(u, REMAP_POW);
            const rawPull = (u - uRemap) * R_MAX;
            const cappedPull = Math.min(d * 0.82, MAX_DISP, rawPull * 0.42);
            tx = n.hx - (dx / d) * cappedPull;
            ty = n.hy - (dy / d) * cappedPull;
            strain = Math.pow(1 - u, REMAP_POW * 1.4);
          }
        }

        n.vx += (tx - n.x) * 0.16;
        n.vy += (ty - n.y) * 0.16;
        n.vx *= 0.72;
        n.vy *= 0.72;
        n.x += n.vx;
        n.y += n.vy;

        const ox = n.x - n.hx;
        const oy = n.y - n.hy;
        const od = Math.hypot(ox, oy);
        if (od > MAX_DISP) {
          n.x = n.hx + (ox / od) * MAX_DISP;
          n.y = n.hy + (oy / od) * MAX_DISP;
        }
        n.strain += (strain - n.strain) * 0.18;
      }

      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 0.55;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const arm = DOT_RADIUS * 2.8 + n.strain * 1.4;
        const a = Math.min(0.88, DOT_ALPHA + n.strain * 0.34);
        ctx.strokeStyle = `rgba(44, 67, 82, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(n.x - arm, n.y);
        ctx.lineTo(n.x + arm, n.y);
        ctx.moveTo(n.x, n.y - arm);
        ctx.lineTo(n.x, n.y + arm);
        ctx.stroke();
      }
    }

    requestAnimationFrame(tick);
  };
  tick();
}

renderAll();
bindEvents();
syncFromHash();
initHeroField();
