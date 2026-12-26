/**
 * GAU'S WORKS Renderers
 * - Page 1 (Home): Quiet & minimal — strictly Top Image + Bottom Title + 1-Line Description.
 * - Project Page (#project/<id>): Full-page product launch showcase
 *   (Studio Cyclorama Hero -> What It Does -> Dark Engineering Band -> Methods & Details).
 */

import { SITE_COPY, PROFILE } from '../data/profile.js?v=20';
import { PROJECTS } from '../data/projects.js?v=20';
import { getChartModes, renderChartSvg } from './charts.js?v=20';
import {
  hasHyperframeSchematic,
  renderHyperframeThumb,
  renderHyperframeFull,
} from './schematics.js?v=20';

function esc(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export function renderHeroMedia(lang = 'zh') {
  const media = PROFILE.heroMedia;
  if (!media || !media.src) return '';

  if (media.type === 'studio-object') {
    const calloutsHtml = (media.callouts || [])
      .map(
        (c) => `
          <div class="hero-callout hero-callout--${esc(c.pos)}" aria-hidden="true">
            <div class="callout-text">
              <span class="callout-code">${esc(c.code)}</span>
              <span class="callout-desc">${esc(typeof c.desc === 'object' ? c.desc[lang] : c.desc)}</span>
            </div>
            <span class="callout-rule"></span>
          </div>
        `
      )
      .join('');

    return `
      <div class="hero-stage">
        <div
          class="hero-object-wrap"
          ${media.projectId ? `data-project-open="${esc(media.projectId)}" role="button" tabindex="0"` : ''}
          aria-label="${esc(media.alt || '')}"
        >
          ${calloutsHtml}
          <img class="hero-object-img" src="${esc(media.src)}" alt="${esc(media.alt || '')}" />
        </div>
      </div>
    `;
  }

  if (media.type === 'video') {
    return `
      <div class="hero-media-slot">
        <video
          src="${esc(media.src)}"
          ${media.poster ? `poster="${esc(media.poster)}"` : ''}
          autoplay
          muted
          loop
          playsinline
        ></video>
      </div>
    `;
  }

  return `
    <div class="hero-media-slot">
      <img src="${esc(media.src)}" alt="${esc(media.alt || '')}" />
    </div>
  `;
}

/**
 * Page 1 Compact Works Index + Live Preview Stage:
 * Minimal rows on the left; hover/focus switches right-hand studio preview.
 * Clicking either the preview or active row opens the full #project/<id> page.
 */
export function renderPreviewInner(project, numLabel, lang, index = 0, total = 1) {
  const viewLabel = SITE_COPY[lang].works.viewLabel || 'Open →';
  const hasChart = Boolean(project.chart && project.chart.cardPreview);
  const hasSchematic = hasHyperframeSchematic(project.id);
  const isDarkUi = project.id === 'trans-reflection';
  const isStudioObj = project.coverImage && project.coverImage.includes('muscimi-exploded');
  const primaryMetric = project.metrics && project.metrics[0] ? project.metrics[0].value : '';
  const pct = total > 0 ? ((index + 1) / total) * 100 : 100;

  const visualInner = hasSchematic
    ? renderHyperframeThumb(project.id)
    : hasChart
      ? renderChartSvg(project.chart, lang, null, true)
      : project.coverImage
      ? `<img class="preview-media" src="${esc(project.coverImage)}" alt="${esc(project.title[lang])}" />`
      : `
        <div class="preview-spec-card">
          <div class="preview-spec-hero">
            <span class="mono-label">${esc(project.metrics?.[0]?.label?.[lang] || project.domainLabel[lang])}</span>
            <strong class="preview-spec-big">${esc(project.metrics?.[0]?.value || project.year)}</strong>
          </div>
          <div class="preview-spec-rows">
            ${(project.metrics || [])
              .slice(0, 3)
              .map(
                (m) => `
                  <div class="preview-spec-row">
                    <span>${esc(m.label[lang])}</span>
                    <strong>${esc(m.value)}</strong>
                  </div>
                `
              )
              .join('')}
            ${
              project.methods && project.methods[0]
                ? `<div class="preview-spec-stack">${esc(project.methods.map((m) => m.tech).join('  ·  '))}</div>`
                : ''
            }
          </div>
        </div>
      `;

  const visualClass = hasSchematic
    ? 'preview-visual preview-visual--schematic'
    : hasChart
      ? 'preview-visual preview-visual--chart'
      : !project.coverImage
      ? 'preview-visual preview-visual--spec'
      : isDarkUi
        ? 'preview-visual preview-visual--dark'
        : isStudioObj
          ? 'preview-visual preview-visual--studio'
          : 'preview-visual';

  return `
    <div class="${visualClass} preview-animate">
      <span class="visual-corner-stamp" aria-hidden="true">${esc(numLabel)} / ${String(total).padStart(2, '0')}</span>
      <span class="visual-corner-stamp visual-corner-stamp--right" aria-hidden="true">${esc(project.domainLabel[lang])}</span>
      ${visualInner}
    </div>
    <div class="preview-progress" aria-hidden="true">
      <div class="preview-progress-fill" style="width: ${pct.toFixed(1)}%;"></div>
    </div>
    <div class="preview-caption preview-animate">
      <div class="preview-meta">
        <span>${esc(numLabel)} · ${esc(project.domainLabel[lang])} · ${esc(project.year)}</span>
        ${primaryMetric ? `<span class="preview-metric">${esc(primaryMetric)}</span>` : ''}
      </div>
      <div class="preview-title-row">
        <h3 class="preview-title">${esc(project.title[lang])}</h3>
        <span class="preview-action">${esc(viewLabel)}</span>
      </div>
      <p class="preview-tagline">${esc(project.oneLiner[lang])}</p>
    </div>
  `;
}

export function renderWorksGallery(projects, lang, activeId) {
  if (!projects.length) return '';
  const selectedIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === activeId)
  );
  const selected = projects[selectedIndex];
  const selectedNum = String(selectedIndex + 1).padStart(2, '0');

  return `
    <div class="index-browser">
      <div class="index-list-wrap">
        <svg class="index-arc-svg" id="index-arc-svg" aria-hidden="true">
          <path id="index-arc-path" fill="none" stroke="rgba(15,17,20,0.18)" stroke-width="1.2" />
          <circle id="index-arc-dot" r="3.5" fill="#2c4352" />
        </svg>
        <ul class="index-list" role="listbox" aria-label="Project index">
          ${projects
            .map((p, index) => {
              const num = String(index + 1).padStart(2, '0');
              const isActive = p.id === selected.id;
              return `
                <li class="index-row" role="option" aria-selected="${isActive ? 'true' : 'false'}">
                  <button
                    type="button"
                    class="index-row-btn ${isActive ? 'is-active' : ''}"
                    data-preview-id="${esc(p.id)}"
                    data-project-open="${esc(p.id)}"
                  >
                    <span class="index-num">${num}</span>
                    <span class="index-title">${esc(p.title[lang])}</span>
                    <span class="index-year">${esc(p.year)}</span>
                  </button>
                </li>
              `;
            })
            .join('')}
        </ul>
      </div>

      <div
        class="preview-stage"
        id="works-preview-stage"
        data-project-open="${esc(selected.id)}"
        role="button"
        tabindex="0"
        aria-label="${esc(selected.title[lang])}"
      >
        ${renderPreviewInner(selected, selectedNum, lang, selectedIndex, projects.length)}
      </div>
    </div>
  `;
}

export function renderAboutSection(lang) {
  const copy = SITE_COPY[lang].about;

  return `
    <div class="background-grid">
      <div>
        <div class="profile-identity">
          <div class="profile-portrait-frame">
            <img
              src="${esc(PROFILE.portrait)}"
              alt="${esc(PROFILE.name[lang])}"
              class="profile-portrait"
              loading="lazy"
            />
          </div>
          <div class="profile-name-block">
            <h3>${esc(PROFILE.name[lang])}</h3>
            <p class="profile-affiliation">${esc(PROFILE.affiliation[lang])}</p>
          </div>
        </div>
        ${PROFILE.bio[lang].map((p) => `<p class="profile-prose">${esc(p)}</p>`).join('')}
        <div class="profile-links">
          ${
            PROFILE.cv
              ? `<a href="${esc(PROFILE.cv.href)}" class="profile-btn profile-btn--primary" download>${esc(PROFILE.cv.label[lang])} &darr;</a>`
              : ''
          }
          ${PROFILE.links
            .map(
              (item) =>
                `<a href="${esc(item.href)}" class="profile-btn" ${item.href.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}>${esc(item.label)}${item.href.startsWith('http') ? ' &#8599;' : ''}</a>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <div class="record-group">
          <h3 class="record-group-title">${esc(copy.educationTitle)}</h3>
          <ul class="record-list">
            ${PROFILE.education
              .map(
                (ed) => `
                  <li class="record-row">
                    <div class="record-period">${esc(ed.period)}</div>
                    <div>
                      <div class="record-main">${esc(ed.institution[lang])}</div>
                      <div class="record-sub">${esc(ed.detail[lang])}</div>
                    </div>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>

        <div class="record-group">
          <h3 class="record-group-title">${esc(copy.honorsTitle)}</h3>
          <ul class="record-list">
            ${PROFILE.honors
              .map(
                (h) => `
                  <li class="record-row">
                    <div class="record-period">${esc(h.period)}</div>
                    <div>
                      <div class="record-main">${esc(h.title[lang])}</div>
                      <div class="record-sub">${esc(h.detail[lang])}</div>
                    </div>
                  </li>
                `
              )
              .join('')}
          </ul>
        </div>
      </div>
    </div>
  `;
}

/**
 * Full-Page Product Showcase (#project/<id>):
 * Modeled on Controlboard / DBS02-X / OUD-DBS02 product pages.
 */
export function renderFullProductPage(project, lang, chartMode) {
  const copy = SITE_COPY[lang].projectPage;
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProj = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(idx + 1) % PROJECTS.length];

  const modes = getChartModes(project.chart, lang);
  const activeMode = chartMode || (modes[0] ? modes[0].id : null);

  // Act 1: Full-width visual stage (no duplicate chart titles!)
  let heroStageHtml = '';
  if (hasHyperframeSchematic(project.id)) {
    heroStageHtml = `
      <div class="pp-hero-stage pp-hero-stage--schematic">
        ${renderHyperframeFull(project.id, lang)}
      </div>
    `;
  } else if (project.chart) {
    heroStageHtml = `
      <div class="pp-hero-stage pp-hero-stage--chart">
        <figure class="chart-figure">
          ${
            modes.length > 1
              ? `<div class="chart-header">
                  <div class="segmented segmented--compact" role="tablist" aria-label="Chart view">
                    ${modes
                      .map(
                        (m) => `
                          <button
                            type="button"
                            class="segmented__option"
                            role="tab"
                            aria-selected="${m.id === activeMode ? 'true' : 'false'}"
                            data-chart-mode="${esc(m.id)}"
                          >${esc(m.label)}</button>
                        `
                      )
                      .join('')}
                  </div>
                </div>`
              : ''
          }
          <div class="chart-canvas" data-chart-canvas>
            ${renderChartSvg(project.chart, lang, activeMode, false)}
          </div>
          <figcaption class="chart-caption">${esc(project.chart.caption[lang])}</figcaption>
        </figure>
      </div>
    `;
  } else if (project.coverImage) {
    const isDarkUi = project.id === 'trans-reflection';
    const isStudioCutout = project.coverImage.includes('muscimi-exploded');
    const stageClass = isDarkUi
      ? 'pp-hero-stage--dark'
      : isStudioCutout
        ? 'pp-hero-stage--studio'
        : 'pp-hero-stage--photo';
    heroStageHtml = `
      <div class="pp-hero-stage ${stageClass}">
        <img src="${esc(project.coverImage)}" alt="${esc(project.title[lang])}" />
      </div>
    `;
  }

  const activeNote =
    project.status === 'active'
      ? `<p class="pp-hero-pitch" style="color: var(--accent); margin-top: var(--sp-3); font-weight: 500;">${esc(copy.activeNote)}</p>`
      : '';

  // Secondary gallery (P3: asymmetric magazine layout when >=2 items + FIG. XX numbering)
  const galleryItems = project.gallery || [];
  const galleryHtml =
    galleryItems.length > 0
      ? `
        <div class="${galleryItems.length >= 2 ? 'pp-gallery-mag' : 'pp-gallery-grid'}">
          ${galleryItems
            .map(
              (g, gIdx) => `
                <figure class="pp-gallery-figure ${gIdx === 0 && galleryItems.length >= 2 ? 'pp-gallery-figure--lead' : ''} ${g.contain ? 'pp-gallery-figure--contain' : ''}">
                  <img src="${esc(g.src)}" alt="${esc(g.caption[lang])}" loading="lazy" />
                  <figcaption><span class="fig-num">FIG. ${String(gIdx + 1).padStart(2, '0')}</span> — ${esc(g.caption[lang])}</figcaption>
                </figure>
              `
            )
            .join('')}
        </div>
      `
      : '';

  const demoButton = project.demoUrl
    ? `<a class="external-link-btn" href="${esc(project.demoUrl)}" target="_blank" rel="noopener noreferrer">${esc(copy.demoLink)} &rarr;</a>`
    : '';

  // P1: Problem / Approach / Outcome 3-column band (fallback to prose if absent)
  const overviewHtml = project.pao
    ? `
      <div class="pp-pao-grid">
        <div class="pp-pao-col">
          <span class="mono-label">${esc(copy.pao.problem)}</span>
          <p>${esc(project.pao.problem[lang])}</p>
        </div>
        <div class="pp-pao-col">
          <span class="mono-label">${esc(copy.pao.approach)}</span>
          <p>${esc(project.pao.approach[lang])}</p>
        </div>
        <div class="pp-pao-col">
          <span class="mono-label" style="color: var(--accent);">${esc(copy.pao.outcome)}</span>
          <p>${esc(project.pao.outcome[lang])}</p>
        </div>
      </div>
      ${demoButton}
    `
    : `
      <div class="pp-overview-grid">
        <h2 class="pp-band-heading">${esc(copy.whatBuilt)}</h2>
        <div>
          <p class="pp-overview-prose">${esc(project.whatBuilt[lang])}</p>
          ${demoButton}
        </div>
      </div>
    `;

  // P2: Bottleneck -> Decision rows in dark band (fallback to myRole list)
  const darkContentHtml = project.tradeoffs
    ? `
      <div class="pp-trade-list">
        ${project.tradeoffs
          .map(
            (t, i) => `
              <div class="pp-trade-row">
                <div>
                  <span class="pp-trade-tag">${esc(copy.bottleneckLabel)} ${String(i + 1).padStart(2, '0')}</span>
                  <p class="pp-role-text">${esc(t.problem[lang])}</p>
                </div>
                <span class="pp-trade-arrow" aria-hidden="true">&rarr;</span>
                <div>
                  <span class="pp-trade-tag pp-trade-tag--fix">${esc(copy.decisionLabel)}</span>
                  <p class="pp-role-text">${esc(t.decision[lang])}</p>
                </div>
              </div>
            `
          )
          .join('')}
      </div>
    `
    : `
      <ol class="pp-role-list">
        ${project.myRole[lang]
          .map(
            (item, i) => `
              <li class="pp-role-row">
                <span class="pp-role-num">${String(i + 1).padStart(2, '0')}</span>
                <p class="pp-role-text">${esc(item)}</p>
              </li>
            `
          )
          .join('')}
      </ol>
    `;

  // P6: Horizontal systems pipeline flow
  const pipelineHtml = project.pipeline
    ? `
      <div class="pp-pipeline-block">
        <span class="mono-label" style="display:block; margin-bottom: var(--sp-3);">${esc(copy.pipelineTitle)}</span>
        <div class="pp-pipeline">
          ${project.pipeline
            .map(
              (node, i) => `
                ${i > 0 ? '<span class="pp-pipeline-arrow" aria-hidden="true">&rarr;</span>' : ''}
                <div class="pp-pipeline-node ${node.accent ? 'pp-pipeline-node--accent' : ''}">
                  <small>${esc(node.step)}</small>
                  <strong>${esc(node.title)}</strong>
                  <span>${esc(node.detail)}</span>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  const renderPagerThumb = (proj) => {
    if (proj.coverImage) {
      const isStudio = proj.coverImage.includes('muscimi-exploded');
      return `<div class="pp-pager-thumb ${isStudio ? 'pp-pager-thumb--contain' : ''}"><img src="${esc(proj.coverImage)}" alt="" loading="lazy" /></div>`;
    }
    const metric = proj.metrics && proj.metrics[0] ? proj.metrics[0].value : String(proj.year);
    return `<div class="pp-pager-thumb pp-pager-thumb--metric">${esc(metric)}</div>`;
  };

  // Native Studio Interactive Lab (ONLY on np-unix-shell-rwg)
  const npLabHtml =
    project.id === 'np-unix-shell-rwg'
      ? `
        <div class="np-lab-stack" id="np-native-lab">
          <!-- Interactive npshell -->
          <div class="np-lab-card">
            <div class="np-lab-head">
              <div>
                <span class="mono-label">INTERACTIVE DEMO 01 · PROJECT 1</span>
                <h3>${lang === 'zh' ? 'npshell 互動終端機與管線流動示意' : 'Interactive npshell & Pipe Flow'}</h3>
              </div>
              <span class="mono-label">↑ / ↓ HISTORY · |1 |2</span>
            </div>
            <div class="np-lab-body">
              <div class="np-shell-grid">
                <div>
                  <div class="np-term-well">
                    <div class="np-term-out" id="np-term-out"></div>
                    <form class="np-term-form" id="np-term-form">
                      <span>%</span>
                      <input id="np-term-input" type="text" autocomplete="off" placeholder="${lang === 'zh' ? '輸入指令，例如：cat notes | number | count' : 'Type command, e.g. cat notes | number | count'}" />
                    </form>
                  </div>
                  <div class="np-quick-row">
                    <button type="button" class="np-chip-btn" data-np-cmd="cat notes | number | count">cat notes | number | count</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="cat notes |2">cat notes |2</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="whoami">whoami</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="upper">upper</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="grep cuda">grep cuda</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="help">help</button>
                    <button type="button" class="np-chip-btn" data-np-cmd="clear">clear</button>
                  </div>
                </div>
                <div class="np-inspector">
                  <div>
                    <span class="mono-label" style="display:block;margin-bottom:6px">${lang === 'zh' ? '管線執行順序' : 'EXEC PIPELINE'}</span>
                    <div class="np-flow-track" id="np-flow-track"><span class="mono-label" style="opacity:0.6">IDLE</span></div>
                  </div>
                  <div>
                    <span class="mono-label" style="display:block;margin-bottom:6px">${lang === 'zh' ? '編號管線暫存（|N）' : 'NUMBERED PIPE QUEUE'}</span>
                    <div id="np-pipe-slots" style="display:flex;flex-direction:column;gap:6px"><div class="np-pipe-empty">EMPTY</div></div>
                  </div>
                  <div id="np-env-line" class="mono-label" style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line-hairline);white-space:normal;line-height:1.6"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Dual-Mode RWG / BBS SVG Topology -->
          <div class="np-lab-card">
            <div class="np-lab-head">
              <div>
                <span class="mono-label">INTERACTIVE DEMO 02 · PROJECT 2</span>
                <h3>${lang === 'zh' ? '雙模式併發 RWG / BBS 伺服器封包模擬' : 'Dual-Mode RWG / BBS Server Topology'}</h3>
              </div>
              <div class="segmented segmented--compact" role="group" aria-label="Server paradigm">
                <button type="button" class="segmented__option" data-np-mode="single" aria-pressed="true">SINGLE (select)</button>
                <button type="button" class="segmented__option" data-np-mode="fork" aria-pressed="false">FORK + SHM/FIFO</button>
              </div>
            </div>
            <div class="np-lab-body">
              <div class="np-topo-grid">
                <div class="np-topo-stage">
                  <svg class="np-topo-svg" id="np-topo-svg" viewBox="0 0 560 220" role="img" aria-label="RWG server packet topology">
                    <path id="np-path-1" d="M96,62 C96,120 220,110 280,154" fill="none" stroke="rgba(15,17,20,0.18)" stroke-width="1.5" />
                    <path id="np-path-2" d="M280,62 L280,154" fill="none" stroke="rgba(15,17,20,0.18)" stroke-width="1.5" />
                    <path id="np-path-3" d="M464,62 C464,120 340,110 280,154" fill="none" stroke="rgba(15,17,20,0.18)" stroke-width="1.5" />

                    <rect x="26" y="18" width="140" height="44" rx="4" fill="#ffffff" stroke="rgba(15,17,20,0.2)" />
                    <text x="96" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#0f1114">USER #1 · hauje</text>
                    <text x="96" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#6c737f">fd=4</text>

                    <rect x="210" y="18" width="140" height="44" rx="4" fill="#ffffff" stroke="rgba(15,17,20,0.2)" />
                    <text x="280" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#0f1114">USER #2 · bob</text>
                    <text x="280" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#6c737f">fd=5</text>

                    <rect x="394" y="18" width="140" height="44" rx="4" fill="#ffffff" stroke="rgba(15,17,20,0.2)" />
                    <text x="464" y="38" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="#0f1114">USER #3 · alice</text>
                    <text x="464" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#6c737f">fd=6</text>

                    <rect x="130" y="154" width="300" height="50" rx="4" fill="#0e1013" />
                    <text id="np-srv-label" x="280" y="176" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="12.5" font-weight="700" fill="#f2f4f6">Single-Process Event Loop (select)</text>
                    <text id="np-srv-sub" x="280" y="193" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#a6bfce">Shared user table · Zero IPC copy</text>

                    <g id="np-packet-layer"></g>
                  </svg>
                  <div class="np-quick-row" style="margin-top:0;justify-content:center">
                    <button type="button" class="np-chip-btn" data-np-act="yell">${lang === 'zh' ? '廣播 yell' : 'Broadcast (yell)'}</button>
                    <button type="button" class="np-chip-btn" data-np-act="tell">${lang === 'zh' ? '私訊 #1 → #2' : 'Direct #1 → #2'}</button>
                    <button type="button" class="np-chip-btn" data-np-act="pipe">${lang === 'zh' ? 'User Pipe >2' : 'User Pipe >2'}</button>
                  </div>
                </div>
                <div class="np-trace-log" id="np-trace-log"></div>
              </div>
            </div>
          </div>
        </div>
      `
      : '';

  return `
    <!-- Fixed Right-Side Section Reading Rail (Desktop) -->
    <nav class="pp-rail" aria-label="Section progress">
      <button type="button" class="pp-rail-btn is-active" data-scroll-sec="pp-sec-hero">
        <span class="pp-rail-label">01 HERO</span>
        <span class="pp-rail-dot"></span>
      </button>
      <button type="button" class="pp-rail-btn" data-scroll-sec="pp-sec-overview">
        <span class="pp-rail-label">02 OVERVIEW</span>
        <span class="pp-rail-dot"></span>
      </button>
      <button type="button" class="pp-rail-btn" data-scroll-sec="pp-sec-role">
        <span class="pp-rail-label">03 ROLE</span>
        <span class="pp-rail-dot"></span>
      </button>
      <button type="button" class="pp-rail-btn" data-scroll-sec="pp-sec-specs">
        <span class="pp-rail-label">04 SPECS</span>
        <span class="pp-rail-dot"></span>
      </button>
    </nav>

    <!-- Act 1: Studio Cyclorama Product Hero -->
    <section id="pp-sec-hero" class="pp-hero">
      <div class="container">
        <div class="pp-hero-header">
          <div>
            <div class="pp-model-line">${esc(project.domainLabel[lang])} · ${esc(project.year)}</div>
            <h1 class="pp-hero-title">${esc(project.title[lang])}</h1>
          </div>
          <div>
            <p class="pp-hero-pitch">${esc(project.oneLiner[lang])}</p>
            ${activeNote}
          </div>
        </div>

        ${heroStageHtml}

        <!-- Compact Single-Row Architectural Metric Strip (DBS02-X style, no boxed card clutter) -->
        <div class="pp-metric-row">
          ${project.metrics
            .map(
              (m) => `
                <div class="pp-metric-cell">
                  <div class="pp-metric-value ${m.accent ? 'pp-metric-value--accent' : ''}">${esc(m.value)}</div>
                  <div class="pp-metric-label">${esc(m.label[lang])}</div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Act 2: What This Project Does (P1 3-Column PAO or Editorial Overview) -->
    <section id="pp-sec-overview" class="pp-band-light">
      <div class="container">
        ${overviewHtml}
      </div>
    </section>

    <!-- Act 3: Matte Obsidian Dark Engineering Band (P2 Bottleneck -> Decision or Role List) -->
    <section id="pp-sec-role" class="pp-band-dark">
      <div class="container">
        <div class="pp-dark-split">
          <div>
            <h2 class="pp-band-heading">${esc(copy.roleAndCaps)}</h2>
            <p class="pp-dark-lead">${esc(project.roleShort[lang])}</p>
          </div>
          ${darkContentHtml}
        </div>
      </div>
    </section>

    <!-- Act 4: Tools, Pipeline (P6), Interactive Lab, Methods & Magazine Gallery (P3) -->
    <section id="pp-sec-specs" class="pp-band-spec">
      <div class="container">
        <h2 class="pp-band-heading" style="margin-bottom: var(--sp-8);">${esc(copy.methodsTitle)}</h2>

        ${npLabHtml}
        ${pipelineHtml}

        <div class="table-scroll">
          <table class="spec-table">
            <thead>
              <tr>
                <th>${esc(copy.methodCols.layer)}</th>
                <th>${esc(copy.methodCols.tech)}</th>
                <th>${esc(copy.methodCols.detail)}</th>
              </tr>
            </thead>
            <tbody>
              ${project.methods
                .map(
                  (m) => `
                    <tr>
                      <td><strong>${esc(m.layer[lang])}</strong></td>
                      <td class="cell-muted">${esc(m.tech)}</td>
                      <td class="cell-muted">${esc(m.detail[lang])}</td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        ${galleryHtml}
      </div>
    </section>

    <!-- Act 5: Prev / Next Work Navigation (P7 Thumbnail + Metric Pager) -->
    <nav class="pp-pager" aria-label="Work navigation">
      <div class="container">
        <div class="pp-pager-grid">
          <button type="button" class="pp-pager-card" data-project-open="${esc(prevProj.id)}">
            ${renderPagerThumb(prevProj)}
            <div class="pp-pager-text">
              <span class="pp-pager-dir">&larr; ${esc(copy.prev)}</span>
              <span class="pp-pager-name">${esc(prevProj.title[lang])}</span>
            </div>
          </button>
          <button type="button" class="pp-pager-card pp-pager-card--next" data-project-open="${esc(nextProj.id)}">
            ${renderPagerThumb(nextProj)}
            <div class="pp-pager-text">
              <span class="pp-pager-dir">${esc(copy.next)} &rarr;</span>
              <span class="pp-pager-name">${esc(nextProj.title[lang])}</span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  `;
}
