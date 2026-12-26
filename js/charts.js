/**
 * GAU'S WORKS Subtractive Research-Visuals SVG Engine
 * Flat white ground, #111214 ink, #52565D secondary, #D4D7DE hairlines,
 * neutral grays for supporting baselines, single Cobalt #2C4352 focal accent.
 */

function esc(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/* ==========================================================================
   1. Parallel CG Solver: CUDA vs MPI+OpenMP Crossover & Speedup
   ========================================================================== */
function renderCgSpeedupSvg(chart, lang, mode = 'cuda', compact = false) {
  const rows = chart.data;
  const W = 720;
  const H = compact ? 290 : 335;
  const left = 118;
  const right = 165;
  const top = 54;
  const bottom = 44;
  const plotW = W - left - right;
  const maxVal = 26;
  const xOf = (v) => left + (Math.min(v, maxVal) / maxVal) * plotW;
  const rowGap = (H - top - bottom) / rows.length;

  const ticks = [0, 5, 10, 15, 20, 25];
  const gridLines = ticks
    .map((t) => {
      const x = xOf(t);
      return `
        <line x1="${x}" y1="${top - 8}" x2="${x}" y2="${H - bottom}" stroke="rgba(15, 17, 20, 0.1)" stroke-width="1" />
        <text x="${x}" y="${H - bottom + 18}" text-anchor="middle" class="chart-svg-label">${t}x</text>
      `;
    })
    .join('');

  // 1.0x serial baseline reference
  const xOne = xOf(1);
  const baseline = `
    <line x1="${xOne}" y1="${top - 10}" x2="${xOne}" y2="${H - bottom}" stroke="#111214" stroke-width="1" stroke-dasharray="3 3" />
    <text x="${xOne + 4}" y="${top - 14}" class="chart-svg-label">1.0x Serial</text>
  `;

  const bars = rows
    .map((d, i) => {
      const cy = top + i * rowGap + rowGap * 0.5;
      const barH = mode === 'compare' ? 12 : 18;
      const cudaW = Math.max(3, xOf(d.cuda) - left);
      const ompW = Math.max(3, xOf(d.ompPeak) - left);
      const isPeak = d.name === 'thermal2';
      const cudaFill = isPeak ? '#2C4352' : '#6E8696';
      const valClass = isPeak ? 'chart-svg-value chart-svg-value--accent' : 'chart-svg-value';

      if (mode === 'compare') {
        const yCuda = cy - barH - 2;
        const yOmp = cy + 2;
        return `
          <text x="${left - 12}" y="${cy - 2}" text-anchor="end" class="chart-svg-value">${esc(d.name)}</text>
          <text x="${left - 12}" y="${cy + 13}" text-anchor="end" class="chart-svg-label">${esc(d.rows)} rows</text>
          <rect x="${left}" y="${yCuda}" width="${cudaW}" height="${barH}" fill="${cudaFill}" rx="2" />
          <text x="${left + cudaW + 8}" y="${yCuda + barH - 2}" class="${valClass}">${d.cuda.toFixed(2)}x CUDA</text>
          <rect x="${left}" y="${yOmp}" width="${ompW}" height="${barH}" fill="#9CA3AF" rx="2" />
          <text x="${left + ompW + 8}" y="${yOmp + barH - 2}" class="chart-svg-label">${d.ompPeak.toFixed(1)}x MPI+OMP</text>
        `;
      }

      const yBar = cy - barH / 2;
      const zoneText = lang === 'zh' ? `最佳: ${d.zone}` : `Best: ${d.zone}`;
      return `
        <text x="${left - 12}" y="${cy - 2}" text-anchor="end" class="chart-svg-value">${esc(d.name)}</text>
        <text x="${left - 12}" y="${cy + 13}" text-anchor="end" class="chart-svg-label">${esc(d.rows)} rows</text>
        <rect x="${left}" y="${yBar}" width="${cudaW}" height="${barH}" fill="${cudaFill}" rx="2" />
        <text x="${left + cudaW + 8}" y="${cy + 4}" class="${valClass}">${d.cuda < 1 ? d.cuda.toFixed(3) : d.cuda.toFixed(2)}x</text>
        <text x="${W - 4}" y="${cy + 4}" text-anchor="end" class="chart-svg-label">${esc(zoneText)}</text>
      `;
    })
    .join('');

  const legend =
    mode === 'compare'
      ? `
        <rect x="${W - 220}" y="12" width="12" height="10" fill="#2C4352" rx="1" />
        <text x="${W - 203}" y="21" class="chart-svg-label">CUDA GPU</text>
        <rect x="${W - 115}" y="12" width="12" height="10" fill="#9CA3AF" rx="1" />
        <text x="${W - 98}" y="21" class="chart-svg-label">MPI+OpenMP</text>
      `
      : `
        <text x="${left}" y="20" class="chart-svg-title">${
          lang === 'zh' ? 'CUDA 相對 Serial 加速倍數（10,000 次迭代）' : 'CUDA speedup over Serial baseline (10,000 iterations)'
        }</text>
      `;

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(chart.title[lang])}">
      ${legend}
      ${gridLines}
      ${baseline}
      <line x1="${left}" y1="${top - 8}" x2="${left}" y2="${H - bottom}" stroke="#111214" stroke-width="1" />
      <line x1="${left}" y1="${H - bottom}" x2="${W - right}" y2="${H - bottom}" stroke="#111214" stroke-width="1" />
      ${bars}
    </svg>
  `;
}

/* ==========================================================================
   2. EdgeAI Dual Telemetry: Llama-3.2-1B Latency & MobileNetV2 Epochs
   ========================================================================== */
function renderEdgeAiSvg(chart, lang, mode = 'llm', compact = false) {
  const { epochs, eagerRuns, compiledRuns, eagerMedian, compiledMedian, speedup } = chart.data;
  const W = 720;
  const H = compact ? 275 : 320;
  const left = 58;
  const right = 34;
  const top = 46;
  const bottom = 46;
  const plotW = W - left - right;
  const plotH = H - top - bottom;

  if (mode === 'vision') {
    const minY = 88;
    const maxY = 94;
    const xOf = (idx) => left + (idx / (epochs.length - 1)) * plotW;
    const yOf = (val) => top + plotH - ((val - minY) / (maxY - minY)) * plotH;

    const yTicks = [88, 90, 92, 94];
    const grid = yTicks
      .map((t) => {
        const y = yOf(t);
        return `
          <line x1="${left}" y1="${y}" x2="${W - right}" y2="${y}" stroke="rgba(15, 17, 20, 0.1)" stroke-width="1" />
          <text x="${left - 10}" y="${y + 4}" text-anchor="end" class="chart-svg-label">${t}%</text>
        `;
      })
      .join('');

    const targetY = yOf(92.5);
    const targetLine = `
      <line x1="${left}" y1="${targetY}" x2="${W - right}" y2="${targetY}" stroke="#9CA3AF" stroke-width="1" stroke-dasharray="4 4" />
      <text x="${W - right}" y="${targetY - 6}" text-anchor="end" class="chart-svg-label">${
        lang === 'zh' ? '目標門檻 92.5%' : 'Target 92.5%'
      }</text>
    `;

    const points = epochs.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');
    const dots = epochs
      .map((v, i) => {
        const isPeak = i === 13;
        const isLast = i === epochs.length - 1;
        const r = isPeak || isLast ? 4.5 : 2.5;
        const fill = isPeak || isLast ? '#2C4352' : '#111214';
        return `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="${r}" fill="${fill}" />`;
      })
      .join('');

    const xTicks = [1, 5, 10, 14, 20]
      .map((ep) => `<text x="${xOf(ep - 1)}" y="${H - bottom + 20}" text-anchor="middle" class="chart-svg-label">Ep ${ep}</text>`)
      .join('');

    return `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="MobileNetV2 CIFAR-10 accuracy convergence">
        <text x="${left}" y="22" class="chart-svg-title">${
          lang === 'zh'
            ? 'MobileNetV2 (2.24M Params · 306M MACs) CIFAR-10 測試準確率收斂'
            : 'MobileNetV2 (2.24M Params · 306M MACs) CIFAR-10 test accuracy'
        }</text>
        ${grid}
        ${targetLine}
        <line x1="${left}" y1="${H - bottom}" x2="${W - right}" y2="${H - bottom}" stroke="#111214" stroke-width="1" />
        <polyline fill="none" stroke="#2C4352" stroke-width="2.2" points="${points}" />
        ${dots}
        <text x="${xOf(0) + 6}" y="${yOf(epochs[0]) - 8}" class="chart-svg-label">88.56%</text>
        <text x="${xOf(13)}" y="${yOf(epochs[13]) - 10}" text-anchor="middle" class="chart-svg-value chart-svg-value--accent">Peak 93.21%</text>
        <text x="${xOf(19) - 4}" y="${yOf(epochs[19]) + 18}" text-anchor="end" class="chart-svg-value">Final 92.93%</text>
        ${xTicks}
      </svg>
    `;
  }

  // LLM Steady-State Latency (Runs 2..10 plotted cleanly + Run 1 JIT warmup annotated)
  const steadyIdx = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const maxY = 2.4;
  const xOf = (idx) => left + (idx / (steadyIdx.length - 1)) * plotW;
  const yOf = (val) => top + plotH - (Math.min(val, maxY) / maxY) * plotH;

  const yTicks = [0, 0.5, 1.0, 1.5, 2.0];
  const grid = yTicks
    .map((t) => {
      const y = yOf(t);
      return `
        <line x1="${left}" y1="${y}" x2="${W - right}" y2="${y}" stroke="rgba(15, 17, 20, 0.1)" stroke-width="1" />
        <text x="${left - 10}" y="${y + 4}" text-anchor="end" class="chart-svg-label">${t.toFixed(1)}s</text>
      `;
    })
    .join('');

  const eagerPts = steadyIdx.map((rIdx, i) => `${xOf(i).toFixed(1)},${yOf(eagerRuns[rIdx]).toFixed(1)}`).join(' ');
  const compPts = steadyIdx.map((rIdx, i) => `${xOf(i).toFixed(1)},${yOf(compiledRuns[rIdx]).toFixed(1)}`).join(' ');

  const eagerMedY = yOf(eagerMedian);
  const compMedY = yOf(compiledMedian);

  const xLabels = steadyIdx
    .map((rIdx, i) => `<text x="${xOf(i)}" y="${H - bottom + 20}" text-anchor="middle" class="chart-svg-label">Run ${rIdx + 1}</text>`)
    .join('');

  const eagerDots = steadyIdx
    .map((rIdx, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(eagerRuns[rIdx]).toFixed(1)}" r="3.2" fill="#9CA3AF" />`)
    .join('');
  const compDots = steadyIdx
    .map((rIdx, i) => `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(compiledRuns[rIdx]).toFixed(1)}" r="3.8" fill="#2C4352" />`)
    .join('');

  const warmupNote =
    lang === 'zh'
      ? '註：Run 1 含 Triton 首次編譯暖機 23.27s，上圖聚焦穩態 Run 2–10'
      : 'Note: Run 1 incurs 23.27s Triton JIT warmup; Runs 2–10 shown for steady state';

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Llama-3.2-1B inference latency comparison">
      <text x="${left}" y="22" class="chart-svg-title">${
        lang === 'zh'
          ? `Llama-3.2-1B-Instruct 穩態推論延遲對比（中位數加速 ${speedup.toFixed(2)}x）`
          : `Llama-3.2-1B-Instruct steady-state latency (${speedup.toFixed(2)}x median speedup)`
      }</text>
      ${grid}
      <line x1="${left}" y1="${H - bottom}" x2="${W - right}" y2="${H - bottom}" stroke="#111214" stroke-width="1" />

      <!-- Median Reference Lines -->
      <line x1="${left}" y1="${eagerMedY}" x2="${W - right}" y2="${eagerMedY}" stroke="#9CA3AF" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="${W - right}" y="${eagerMedY - 8}" text-anchor="end" class="chart-svg-label">Eager median ${eagerMedian.toFixed(3)}s</text>

      <line x1="${left}" y1="${compMedY}" x2="${W - right}" y2="${compMedY}" stroke="#2C4352" stroke-width="1.2" stroke-dasharray="4 4" />
      <text x="${left + 8}" y="${compMedY - 8}" text-anchor="start" class="chart-svg-value chart-svg-value--accent">torch.compile median ${compiledMedian.toFixed(3)}s (1.85x)</text>

      <polyline fill="none" stroke="#9CA3AF" stroke-width="2" points="${eagerPts}" />
      <polyline fill="none" stroke="#2C4352" stroke-width="2.5" points="${compPts}" />
      ${eagerDots}
      ${compDots}

      <text x="${xOf(8) - 10}" y="${yOf(compiledRuns[9]) + 4}" text-anchor="end" class="chart-svg-value chart-svg-value--accent">Min 0.289s</text>
      ${xLabels}
      <text x="${left}" y="${H - 6}" class="chart-svg-label">${esc(warmupNote)}</text>
    </svg>
  `;
}

/* ==========================================================================
   3. Network Programming: Boost.Asio Protocol & Firewall Flow
   ========================================================================== */
function renderNpProtocolSvg(chart, lang, mode = 'connect', compact = false) {
  const W = 720;
  const H = compact ? 255 : 290;

  const modes = {
    connect: {
      heading:
        lang === 'zh'
          ? 'SOCKS4 / 4a CONNECT 模式與防火牆規則過濾流程'
          : 'SOCKS4 / 4a CONNECT mode with socks.conf firewall gate',
      nodes: [
        { x: 16, w: 124, title: 'TCP Client', sub: 'VN=4, CD=1' },
        { x: 204, w: 132, title: 'socks_server', sub: 'Boost.Asio + fork()' },
        { x: 400, w: 126, title: 'Firewall Gate', sub: 'socks.conf ACL' },
        { x: 586, w: 118, title: 'Target Host', sub: 'Async Relay' },
      ],
      labels: ['SOCKS4a', 'Parse/DNS', 'Permit 90'],
      branch: lang === 'zh' ? '拒絕連線 (CD=91) 立即關閉 Socket 並記錄稽核日誌' : 'Reject (CD=91) terminates socket and logs audit event',
    },
    bind: {
      heading:
        lang === 'zh'
          ? 'SOCKS4 BIND 反向被動模式（Active FTP 資料通道）'
          : 'SOCKS4 BIND reverse passive mode (Active FTP data channel)',
      nodes: [
        { x: 16, w: 124, title: 'FTP Client', sub: 'VN=4, CD=2' },
        { x: 204, w: 132, title: 'Bind Port', sub: 'Reply #1' },
        { x: 400, w: 126, title: 'Accept Peer', sub: 'Reply #2' },
        { x: 586, w: 118, title: 'FTP Server', sub: 'Data Relay' },
      ],
      labels: ['BIND req', 'Listen', 'Connect'],
      branch: lang === 'zh' ? '兩段式回覆封包確保伺服器反向連線建立後再開啟雙向中繼' : 'Two-phase reply handshake synchronizes reverse server connection before relay',
    },
    http: {
      heading:
        lang === 'zh'
          ? '非同步 HTTP/1.1 + CGI 多重遠端 Batch Shell 串流架構'
          : 'Async HTTP/1.1 + CGI multi-host remote shell multiplexer',
      nodes: [
        { x: 16, w: 124, title: 'Browser', sub: 'GET /console.cgi' },
        { x: 204, w: 132, title: 'http_server', sub: 'CGI + fork/exec' },
        { x: 400, w: 126, title: 'common_console', sub: '5x Async I/O' },
        { x: 586, w: 118, title: 'Shell Hosts', sub: 'Live Stream' },
      ],
      labels: ['HTTP', 'Dispatch', 'Non-block'],
      branch: lang === 'zh' ? '同一套 Boost.Asio 非同步核心共用至 Linux CGI 與 Windows cgi_server.exe' : 'Shared Boost.Asio async engine powers both POSIX CGI and standalone Windows server',
    },
  };

  const cfg = modes[mode] || modes.connect;
  const yMid = 128;
  const boxH = 74;

  const boxes = cfg.nodes
    .map((n, idx) => {
      const isFocus = idx === 2;
      const stroke = isFocus ? '#2C4352' : '#111214';
      const fill = isFocus ? 'rgba(44, 67, 82, 0.08)' : 'none';
      const textFill = isFocus ? '#2C4352' : '#0F1114';
      return `
        <rect x="${n.x}" y="${yMid - boxH / 2}" width="${n.w}" height="${boxH}" rx="2" fill="${fill}" stroke="${stroke}" stroke-width="${isFocus ? 1.8 : 1.2}" />
        <text x="${n.x + n.w / 2}" y="${yMid - 4}" text-anchor="middle" font-family="var(--font-display)" font-size="14" font-weight="600" fill="${textFill}">${esc(n.title)}</text>
        <text x="${n.x + n.w / 2}" y="${yMid + 16}" text-anchor="middle" class="chart-svg-label">${esc(n.sub)}</text>
      `;
    })
    .join('');

  const arrows = [0, 1, 2]
    .map((i) => {
      const x1 = cfg.nodes[i].x + cfg.nodes[i].w;
      const x2 = cfg.nodes[i + 1].x - 6;
      const mx = (x1 + x2) / 2;
      return `
        <line x1="${x1}" y1="${yMid}" x2="${x2}" y2="${yMid}" stroke="#2C4352" stroke-width="1.6" />
        <polygon points="${x2 + 6},${yMid} ${x2 - 2},${yMid - 4} ${x2 - 2},${yMid + 4}" fill="#2C4352" />
        <text x="${mx}" y="${yMid - 12}" text-anchor="middle" class="chart-svg-label">${esc(cfg.labels[i])}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(cfg.heading)}">
      <text x="24" y="30" class="chart-svg-title">${esc(cfg.heading)}</text>
      ${boxes}
      ${arrows}
      <line x1="451" y1="${yMid + boxH / 2}" x2="451" y2="${yMid + boxH / 2 + 34}" stroke="#9CA3AF" stroke-width="1.2" stroke-dasharray="3 3" />
      <text x="451" y="${yMid + boxH / 2 + 52}" text-anchor="middle" class="chart-svg-label">${esc(cfg.branch)}</text>
    </svg>
  `;
}

/* ==========================================================================
   4. Social Computing 4-Platform Factorial Matrix
   ========================================================================== */
function renderSocialMatrixSvg(chart, lang, compact = false) {
  const W = 720;
  const H = compact ? 250 : 285;
  const platforms = [
    { code: 'System A', name: 'Threads', desc: lang === 'zh' ? '短串流即時回覆' : 'Short threaded feed' },
    { code: 'System B', name: 'Facebook', desc: lang === 'zh' ? '社群貼文與留言搜尋' : 'Feed + comment search' },
    { code: 'System C', name: 'Dcard (Algo)', desc: lang === 'zh' ? '演算法推薦排序流' : 'Algorithmic feed view' },
    { code: 'System D', name: 'Dcard (Board)', desc: lang === 'zh' ? '看板結構分類瀏覽' : 'Board-based browse' },
  ];

  const colW = 152;
  const startX = 24;
  const gap = 20;
  const yTop = 54;

  const cols = platforms
    .map((p, i) => {
      const x = startX + i * (colW + gap);
      return `
        <rect x="${x}" y="${yTop}" width="${colW}" height="126" rx="2" fill="none" stroke="rgba(15, 17, 20, 0.22)" stroke-width="1.2" />
        <line x1="${x}" y1="${yTop + 44}" x2="${x + colW}" y2="${yTop + 44}" stroke="rgba(15, 17, 20, 0.14)" stroke-width="1" />
        <text x="${x + 12}" y="${yTop + 20}" class="chart-svg-value chart-svg-value--accent">${esc(p.code)}</text>
        <text x="${x + 12}" y="${yTop + 37}" class="chart-svg-value">${esc(p.name)}</text>
        <text x="${x + 12}" y="${yTop + 65}" class="chart-svg-label">${esc(p.desc)}</text>
        <text x="${x + 12}" y="${yTop + 88}" class="chart-svg-label">Part 1: A · B · C</text>
        <text x="${x + 12}" y="${yTop + 108}" class="chart-svg-label">Part 2: A · B · C</text>
        <line x1="${x + colW / 2}" y1="${yTop + 126}" x2="${x + colW / 2}" y2="${yTop + 154}" stroke="#2C4352" stroke-width="1.4" />
      `;
    })
    .join('');

  const bottomY = yTop + 154;
  const barText =
    lang === 'zh'
      ? 'DOM 點擊攔截 (jumpSettings) -> 預填 Google Form 遙測 (System Type · Comment Type · Comment Content)'
      : 'DOM Click Interception -> Pre-filled Survey Telemetry (System Type · Comment Type · Comment Content)';

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(chart.title[lang])}">
      <text x="24" y="28" class="chart-svg-title">${
        lang === 'zh'
          ? '4 平台 × 2 階段 × 3 留言變因 = 24 組可控靜態實驗流'
          : '4 Platforms x 2 Study Parts x 3 Comment Treatments = 24 Controlled Flows'
      }</text>
      ${cols}
      <line x1="${startX + colW / 2}" y1="${bottomY}" x2="${startX + 3 * (colW + gap) + colW / 2}" y2="${bottomY}" stroke="#2C4352" stroke-width="1.4" />
      <rect x="24" y="${bottomY + 12}" width="672" height="40" rx="2" fill="rgba(44, 67, 82, 0.08)" stroke="#2C4352" stroke-width="1.2" />
      <text x="360" y="${bottomY + 37}" text-anchor="middle" font-family="var(--font-display)" font-size="13" font-weight="600" fill="#2C4352">${esc(barText)}</text>
    </svg>
  `;
}

/* ==========================================================================
   5. Segment Search & Stance Visualizer Pipeline
   ========================================================================== */
function renderSearchPipelineSvg(chart, lang, compact = false) {
  const W = 720;
  const H = compact ? 245 : 275;
  const y = 128;

  return `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(chart.title[lang])}">
      <text x="24" y="28" class="chart-svg-title">${
        lang === 'zh'
          ? 'Segment Search 中介代理與立場雙欄分流架構 (v1 Active)'
          : 'Segment Search Express Proxy & Dual-Stance Pipeline (v1 Active)'
      }</text>

      <!-- Query Input -->
      <rect x="24" y="${y - 42}" width="150" height="84" rx="2" fill="none" stroke="#111214" stroke-width="1.2" />
      <text x="99" y="${y - 12}" text-anchor="middle" class="chart-svg-value">Query + Controls</text>
      <text x="99" y="${y + 8}" text-anchor="middle" class="chart-svg-label">Dataset: nurse / EMI</text>
      <text x="99" y="${y + 26}" text-anchor="middle" class="chart-svg-label">weight: 0.0 -> 1.0</text>

      <!-- Arrow 1 -->
      <line x1="174" y1="${y}" x2="218" y2="${y}" stroke="#2C4352" stroke-width="1.6" />
      <polygon points="224,${y} 216,${y - 4} 216,${y + 4}" fill="#2C4352" />

      <!-- Express Proxy -->
      <rect x="224" y="${y - 42}" width="158" height="84" rx="2" fill="rgba(44, 67, 82, 0.08)" stroke="#2C4352" stroke-width="1.6" />
      <text x="303" y="${y - 12}" text-anchor="middle" font-family="var(--font-display)" font-size="14" font-weight="600" fill="#2C4352">Express Proxy</text>
      <text x="303" y="${y + 8}" text-anchor="middle" class="chart-svg-label">/api/ping · CORS</text>
      <text x="303" y="${y + 26}" text-anchor="middle" class="chart-svg-label">30s AbortController</text>

      <!-- Arrow 2 -->
      <line x1="382" y1="${y}" x2="426" y2="${y}" stroke="#2C4352" stroke-width="1.6" />
      <polygon points="432,${y} 424,${y - 4} 424,${y + 4}" fill="#2C4352" />

      <!-- Retrieval Backend -->
      <rect x="432" y="${y - 42}" width="118" height="84" rx="2" fill="none" stroke="#111214" stroke-width="1.2" />
      <text x="491" y="${y - 8}" text-anchor="middle" class="chart-svg-value">Retrieval API</text>
      <text x="491" y="${y + 12}" text-anchor="middle" class="chart-svg-label">Embedding +</text>
      <text x="491" y="${y + 28}" text-anchor="middle" class="chart-svg-label">LLM Rerank</text>

      <!-- Split Arrows to Dual Stance -->
      <path d="M550 ${y} C568 ${y}, 568 ${y - 44}, 588 ${y - 44}" fill="none" stroke="#2C4352" stroke-width="1.5" />
      <path d="M550 ${y} C568 ${y}, 568 ${y + 44}, 588 ${y + 44}" fill="none" stroke="#52565D" stroke-width="1.5" />

      <rect x="588" y="${y - 68}" width="108" height="48" rx="2" fill="none" stroke="#2C4352" stroke-width="1.4" />
      <text x="642" y="${y - 46}" text-anchor="middle" class="chart-svg-value chart-svg-value--accent">${lang === 'zh' ? '贊成論點' : 'Supporting'}</text>
      <text x="642" y="${y - 29}" text-anchor="middle" class="chart-svg-label">Dedup &amp; Score</text>

      <rect x="588" y="${y + 20}" width="108" height="48" rx="2" fill="none" stroke="#52565D" stroke-width="1.2" />
      <text x="642" y="${y + 42}" text-anchor="middle" class="chart-svg-value">${lang === 'zh' ? '相反 / 其他' : 'Opposing'}</text>
      <text x="642" y="${y + 59}" text-anchor="middle" class="chart-svg-label">Dedup &amp; Score</text>
    </svg>
  `;
}

/* ==========================================================================
   Public Chart Dispatchers
   ========================================================================== */

export function getChartModes(chart, lang) {
  if (!chart) return [];
  switch (chart.type) {
    case 'cg-speedup':
      return [
        { id: 'cuda', label: lang === 'zh' ? 'CUDA 加速比與選型' : 'CUDA speedup' },
        { id: 'compare', label: lang === 'zh' ? 'CUDA vs. MPI+OpenMP' : 'CUDA vs. MPI+OMP' },
      ];
    case 'edgeai-dual':
      return [
        { id: 'llm', label: lang === 'zh' ? 'Llama-3.2-1B 推論延遲' : 'Llama-3.2-1B latency' },
        { id: 'vision', label: lang === 'zh' ? 'MobileNetV2 20 輪收斂' : 'MobileNetV2 epochs' },
      ];
    case 'np-protocol':
      return [
        { id: 'connect', label: 'SOCKS4/4a CONNECT' },
        { id: 'bind', label: 'SOCKS4 BIND' },
        { id: 'http', label: 'HTTP/CGI Console' },
      ];
    default:
      return [];
  }
}

export function renderChartSvg(chart, lang, mode, compact = false) {
  if (!chart) return '';
  switch (chart.type) {
    case 'cg-speedup':
      return renderCgSpeedupSvg(chart, lang, mode || 'cuda', compact);
    case 'edgeai-dual':
      return renderEdgeAiSvg(chart, lang, mode || 'llm', compact);
    case 'np-protocol':
      return renderNpProtocolSvg(chart, lang, mode || 'connect', compact);
    case 'social-matrix':
      return renderSocialMatrixSvg(chart, lang, compact);
    case 'search-pipeline':
      return renderSearchPipelineSvg(chart, lang, compact);
    default:
      return '';
  }
}
