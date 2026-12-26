/**
 * GAU'S WORKS × HyperFrame Schematics — P2 Blueprint Slate (Transparent & Animated)
 * Covers all 4 imageless systems/engineering projects:
 *   11. memory-storage-profiling
 *   12. os-kernel-assignments
 *   13. pp-acceleration-lab
 *   14. np-unix-shell-rwg
 *
 * - Zero background fill, zero outer border frame (floats on cyclorama canvas).
 * - Homepage thumbnail: minimal geometric silhouette, 3–4 labels only.
 * - Detail view: 4-beat write-on stroke animation with ← / dots / → / Replay controls.
 */

const SCHEMATIC_IDS = new Set([
  'memory-storage-profiling',
  'os-kernel-assignments',
  'pp-acceleration-lab',
  'np-unix-shell-rwg',
  'gpe-helper',
]);

const SCHEMATIC_BEATS = {
  'memory-storage-profiling': [
    {
      zh: '建立三層儲存與記憶體階層基線：FIO Direct I/O 排除 Page Cache 失真（100/100）。',
      en: 'Baseline storage I/O via FIO Direct I/O bypassing OS page cache (100/100).',
    },
    {
      zh: '以 Valgrind 追蹤動態配置與 Leak，量化 CPU 側記憶體行為（85/100）。',
      en: 'Trace heap allocations and leaks on CPU via Valgrind (85/100).',
    },
    {
      zh: '結合 PyTorch Profiler 拆解算子耗時與 VRAM 峰值熱點。',
      en: 'Profile operator latencies and VRAM peaks with PyTorch Profiler.',
    },
    {
      zh: '分析 LLM Offloading 在 VRAM ↔ Host RAM 間的搬移頻寬與尾延遲（100/100）。',
      en: 'Quantify LLM offloading transfer costs between VRAM and Host RAM (100/100).',
    },
  ],
  'os-kernel-assignments': [
    {
      zh: 'User / Kernel / Hardware 三層邊界建立，程式由 syscall() 陷入核心態。',
      en: 'Ring 3 → Ring 0 transition enters kernel space through syscall().',
    },
    {
      zh: 'HW1：Timer IRQ 觸發時間片切換，保存與還原 PCB 狀態。',
      en: 'HW1: Timer IRQ drives context switches by saving/restoring PCB state.',
    },
    {
      zh: 'HW2：虛擬位址 VPN → PGD → PTE 分頁查表對應實體 DRAM Frame。',
      en: 'HW2: Virtual address walks PGD → PTE into physical DRAM frames.',
    },
    {
      zh: 'HW3：read(fd) 穿過 VFS 與 Block Queue，經 Page Cache 存取 NVMe。',
      en: 'HW3: VFS and Block Queue bridge page cache to NVMe storage.',
    },
  ],
  'pp-acceleration-lab': [
    {
      zh: 'HW1–HW2：SIMD 遮罩向量化與 Pthreads 動態負載平衡（單核至多核）。',
      en: 'HW1–HW2: Masked SIMD vectorization and Pthreads dynamic load balancing.',
    },
    {
      zh: 'HW3：OpenMP 共享記憶體平行化 CG、BFS 與 PageRank 圖演算法。',
      en: 'HW3: Shared-memory OpenMP parallelizing CG, BFS, and PageRank graphs.',
    },
    {
      zh: 'HW4：MPI 分散式通訊策略比較（Reduce / Non-blocking / One-sided）。',
      en: 'HW4: Distributed MPI collectives, non-blocking, and one-sided communication.',
    },
    {
      zh: 'HW5–HW6：CUDA 四階段優化核心與跨平台 OpenCL 異質計算。',
      en: 'HW5–HW6: Four-stage CUDA kernels and portable OpenCL execution.',
    },
  ],
  'np-unix-shell-rwg': [
    {
      zh: 'Project 1：建立指令行數時間軸，ls |2 預先建立跨兩行延遲管線。',
      en: 'Project 1: Timeline axis schedules a deferred numbered pipe (ls |2).',
    },
    {
      zh: 'dup2 倒數歸零時將 pipe 讀端接給 cat stdin，並由 waitpid() 回收子行程。',
      en: 'dup2 connects fd[0] at countdown 0; waitpid() reaps finished children.',
    },
    {
      zh: 'Mode A：單行程 select() 統一輪詢 FD 4–6，無 IPC 複製成本。',
      en: 'Mode A: Single-process select() multiplexes FDs with zero IPC copy.',
    },
    {
      zh: 'Mode B：多行程 fork + SHM 廣播 / FIFO 命名管線，故障域彼此獨立。',
      en: 'Mode B: Multi-process fork isolates faults using SHM broadcast & FIFO pipes.',
    },
  ],
  'gpe-helper': [
    {
      zh: 'pybin 爬蟲與 update.sh 自動彙整 2018 年以來 GPE 歷屆考題與統計資料。',
      en: 'Python crawler (pybin + update.sh) aggregates GPE exam data since 2018.',
    },
    {
      zh: '計算每題 OnSite 出現次數、AC 率、Access 次數與題目分類標籤。',
      en: 'Computes OnSite frequency, AC rate, access counts, and topic tags.',
    },
    {
      zh: '前端提供多欄位排序、不負責任推薦度與 LocalStorage 收藏清單。',
      en: 'Sortable SPA with recommendation scoring and LocalStorage favorites.',
    },
    {
      zh: '整合題目快照 Modal 與靜態部署（Netlify），支援快速離線查題。',
      en: 'Problem snapshot modals deployed statically on Netlify for fast lookup.',
    },
  ],
};

export function hasHyperframeSchematic(projectId) {
  return SCHEMATIC_IDS.has(projectId);
}

export function renderHyperframeThumb(projectId) {
  if (projectId === 'memory-storage-profiling') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Memory hierarchy and LLM offloading schematic">
        <line x1="90" y1="336" x2="710" y2="336" stroke="rgba(15,17,20,0.3)" stroke-width="1.2" />
        <rect x="110" y="136" width="160" height="156" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.8" />
        <text x="190" y="206" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#2c4352">VRAM</text>
        <text x="190" y="238" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">GPU · 100/100</text>

        <line x1="270" y1="214" x2="320" y2="214" stroke="#8f4f47" stroke-width="2" />
        <polygon points="314,208 314,220 324,214" fill="#8f4f47" />
        <polygon points="276,208 276,220 266,214" fill="#8f4f47" />

        <rect x="324" y="136" width="160" height="156" fill="#4c6b7e" fill-opacity="0.1" stroke="#4c6b7e" stroke-width="1.8" />
        <text x="404" y="206" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#4c6b7e">DRAM</text>
        <text x="404" y="238" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">Valgrind · 85/100</text>

        <line x1="484" y1="214" x2="534" y2="214" stroke="#4c6b7e" stroke-width="2" />
        <polygon points="528,208 528,220 538,214" fill="#4c6b7e" />

        <rect x="538" y="136" width="160" height="156" fill="#6a7d8a" fill-opacity="0.1" stroke="#6a7d8a" stroke-width="1.8" />
        <text x="618" y="206" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#4c525c">NVMe</text>
        <text x="618" y="238" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">FIO · 100/100</text>

        <text x="90" y="382" font-size="13" font-family="JetBrains Mono, monospace" fill="#525965">FAST / SMALL   ←   OFFLOAD   →   SLOW / LARGE</text>
      </svg>
    `;
  }

  if (projectId === 'os-kernel-assignments') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS Labs architecture schematic">
        <line x1="76" y1="118" x2="724" y2="118" stroke="rgba(15,17,20,0.3)" stroke-width="1" />
        <line x1="76" y1="336" x2="724" y2="336" stroke="rgba(15,17,20,0.3)" stroke-width="1" />

        <rect x="96" y="156" width="172" height="142" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.8" />
        <text x="182" y="218" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#2c4352">HW1</text>
        <text x="182" y="248" text-anchor="middle" font-size="14" font-family="Space Grotesk, sans-serif" fill="#525965">Process / IRQ</text>

        <line x1="268" y1="227" x2="314" y2="227" stroke="rgba(15,17,20,0.45)" stroke-width="1.8" />
        <polygon points="308,221 308,233 318,227" fill="rgba(15,17,20,0.55)" />

        <rect x="318" y="156" width="172" height="142" fill="#4c6b7e" fill-opacity="0.1" stroke="#4c6b7e" stroke-width="1.8" />
        <text x="404" y="218" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#4c6b7e">HW2</text>
        <text x="404" y="248" text-anchor="middle" font-size="14" font-family="Space Grotesk, sans-serif" fill="#525965">Virtual Memory</text>

        <line x1="490" y1="227" x2="536" y2="227" stroke="rgba(15,17,20,0.45)" stroke-width="1.8" />
        <polygon points="530,221 530,233 540,227" fill="rgba(15,17,20,0.55)" />

        <rect x="540" y="156" width="164" height="142" fill="#6a7d8a" fill-opacity="0.1" stroke="#6a7d8a" stroke-width="1.8" />
        <text x="622" y="218" text-anchor="middle" font-size="22" font-family="JetBrains Mono, monospace" fill="#4c525c">HW3</text>
        <text x="622" y="248" text-anchor="middle" font-size="14" font-family="Space Grotesk, sans-serif" fill="#525965">VFS / Block</text>

        <text x="76" y="382" font-size="13" font-family="JetBrains Mono, monospace" fill="#525965">RING 3  →  RING 0  →  HARDWARE</text>
      </svg>
    `;
  }

  if (projectId === 'pp-acceleration-lab') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallel programming paradigms schematic">
        <line x1="88" y1="336" x2="712" y2="336" stroke="rgba(15,17,20,0.3)" stroke-width="1.2" />
        <rect x="96" y="248" width="128" height="66" fill="#6a7d8a" fill-opacity="0.12" stroke="#6a7d8a" stroke-width="1.6" />
        <text x="160" y="287" text-anchor="middle" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c525c">SIMD</text>

        <rect x="252" y="206" width="128" height="108" fill="#4c6b7e" fill-opacity="0.12" stroke="#4c6b7e" stroke-width="1.6" />
        <text x="316" y="266" text-anchor="middle" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">OpenMP</text>

        <rect x="408" y="164" width="128" height="150" fill="#1e2a34" fill-opacity="0.1" stroke="#1e2a34" stroke-width="1.8" />
        <text x="472" y="245" text-anchor="middle" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">MPI</text>

        <rect x="564" y="114" width="136" height="200" fill="#2c4352" fill-opacity="0.14" stroke="#2c4352" stroke-width="2" />
        <text x="632" y="208" text-anchor="middle" font-size="18" font-family="JetBrains Mono, monospace" fill="#2c4352">CUDA</text>
        <text x="632" y="234" text-anchor="middle" font-size="12" font-family="JetBrains Mono, monospace" fill="#525965">+ OpenCL</text>

        <text x="96" y="382" font-size="13" font-family="JetBrains Mono, monospace" fill="#525965">HW1–HW6  ·  CPU VEC  →  CLUSTER  →  GPU</text>
      </svg>
    `;
  }

  if (projectId === 'np-unix-shell-rwg') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="npshell and RWG server schematic">
        <line x1="96" y1="156" x2="704" y2="156" stroke="rgba(15,17,20,0.32)" stroke-width="1.2" />
        <circle cx="190" cy="156" r="7" fill="#2c4352" />
        <circle cx="610" cy="156" r="7" fill="#4c6b7e" />
        <path d="M 190 148 Q 400 48 604 146" fill="none" stroke="#2c4352" stroke-width="2.4" />
        <polygon points="592,135 612,150 586,152" fill="#2c4352" />
        <text x="400" y="132" text-anchor="middle" font-size="16" font-family="JetBrains Mono, monospace" fill="#2c4352">npshell  |N</text>

        <rect x="96" y="218" width="272" height="148" fill="#4c6b7e" fill-opacity="0.1" stroke="#4c6b7e" stroke-width="1.8" />
        <text x="232" y="284" text-anchor="middle" font-size="24" font-family="JetBrains Mono, monospace" fill="#2c4352">select()</text>
        <text x="232" y="318" text-anchor="middle" font-size="14" font-family="Space Grotesk, sans-serif" fill="#525965">1 process · zero-copy</text>

        <line x1="400" y1="226" x2="400" y2="358" stroke="#8f4f47" stroke-width="1.2" />

        <rect x="432" y="218" width="272" height="148" fill="#8f4f47" fill-opacity="0.08" stroke="#8f4f47" stroke-width="1.8" />
        <text x="568" y="284" text-anchor="middle" font-size="24" font-family="JetBrains Mono, monospace" fill="#8f4f47">SHM + FIFO</text>
        <text x="568" y="318" text-anchor="middle" font-size="14" font-family="Space Grotesk, sans-serif" fill="#525965">N processes · isolated</text>
      </svg>
    `;
  }

  if (projectId === 'gpe-helper') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GPE Helper 2.0 analytics pipeline">
        <line x1="88" y1="336" x2="712" y2="336" stroke="rgba(15,17,20,0.3)" stroke-width="1.2" />
        <rect x="96" y="156" width="166" height="140" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.8" />
        <text x="179" y="218" text-anchor="middle" font-size="19" font-family="JetBrains Mono, monospace" fill="#2c4352">pybin</text>
        <text x="179" y="248" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">2018+ Crawler</text>

        <line x1="262" y1="226" x2="310" y2="226" stroke="rgba(15,17,20,0.45)" stroke-width="1.8" />
        <polygon points="304,220 304,232 314,226" fill="rgba(15,17,20,0.55)" />

        <rect x="314" y="156" width="172" height="140" fill="#4c6b7e" fill-opacity="0.1" stroke="#4c6b7e" stroke-width="1.8" />
        <text x="400" y="218" text-anchor="middle" font-size="19" font-family="JetBrains Mono, monospace" fill="#4c6b7e">Rank</text>
        <text x="400" y="248" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">AC · Frequency</text>

        <line x1="486" y1="226" x2="534" y2="226" stroke="rgba(15,17,20,0.45)" stroke-width="1.8" />
        <polygon points="528,220 528,232 538,226" fill="rgba(15,17,20,0.55)" />

        <rect x="538" y="156" width="166" height="140" fill="#8f4f47" fill-opacity="0.08" stroke="#8f4f47" stroke-width="1.8" />
        <text x="621" y="218" text-anchor="middle" font-size="19" font-family="JetBrains Mono, monospace" fill="#8f4f47">Snapshot</text>
        <text x="621" y="248" text-anchor="middle" font-size="13" font-family="Space Grotesk, sans-serif" fill="#525965">Modal · Fav</text>

        <text x="96" y="382" font-size="13" font-family="JetBrains Mono, monospace" fill="#525965">GPE HELPER 2.0  ·  EXAM ANALYTICS &amp; SNAPSHOTS</text>
      </svg>
    `;
  }

  return '';
}

function buildControlsHtml(projectId, lang) {
  const beats = SCHEMATIC_BEATS[projectId] || [];
  const dots = beats
    .map(
      (_, i) =>
        `<button type="button" class="hf-dot ${i === 3 ? 'is-active' : ''}" data-hf-dot="${i + 1}" aria-label="Step ${i + 1}"></button>`
    )
    .join('');
  const last = beats[beats.length - 1] || { zh: '', en: '' };
  return `
    <div class="hf-controls" data-hf-controls>
      <div class="hf-step-info">
        <span class="hf-step-num" data-hf-num>04 / 04</span>
        <span class="hf-step-text" data-hf-caption>${last[lang]}</span>
      </div>
      <div class="hf-nav-group">
        <button type="button" class="hf-arrow-btn" data-hf-prev aria-label="${lang === 'zh' ? '上一步' : 'Previous step'}">←</button>
        <div class="hf-dots" role="group" aria-label="Derivation steps">${dots}</div>
        <button type="button" class="hf-arrow-btn" data-hf-next aria-label="${lang === 'zh' ? '下一步' : 'Next step'}">→</button>
        <button type="button" class="hf-arrow-btn hf-replay-btn" data-hf-replay aria-label="${lang === 'zh' ? '重播動畫' : 'Replay animation'}">↺</button>
      </div>
    </div>
  `;
}

export function renderHyperframeFull(projectId, lang = 'zh') {
  if (!SCHEMATIC_IDS.has(projectId)) return '';
  let formulaHtml = '';
  let svgInner = '';

  if (projectId === 'memory-storage-profiling') {
    formulaHtml = `
      <span class="hf-c1" data-hf-term="1">FIO Direct I/O</span><span class="hf-op">→</span>
      <span class="hf-c2" data-hf-term="2">Valgrind Trace</span><span class="hf-op">→</span>
      <span class="hf-c3" data-hf-term="3">PyTorch Profiler</span><span class="hf-op">→</span>
      <span class="hf-c4" data-hf-term="4">LLM Offloading</span>`;
    svgInner = `
      <!-- Beat 1: Storage & FIO -->
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="120" y1="650" x2="1480" y2="650" stroke="rgba(15,17,20,0.3)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="120" y="684" font-size="16" font-family="JetBrains Mono, monospace" fill="#525965">LAB 01–03 · LATENCY &amp; BANDWIDTH HIERARCHY</text>

      <rect class="hf-anim hf-line hf-b1" pathLength="1" x="140" y="290" width="320" height="290" fill="none" stroke="#2c4352" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b1" x="166" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#2c4352">LAB 01 · FIO BENCH</text>
      <rect class="hf-anim hf-fade hf-b1" x="172" y="366" width="256" height="46" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="300" y="395" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">Direct I/O · QD sweep</text>
      <rect class="hf-anim hf-fade hf-b1" x="172" y="432" width="256" height="46" fill="none" stroke="rgba(15,17,20,0.3)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="300" y="461" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">IOPS · Tail Latency</text>
      <text class="hf-anim hf-fade hf-b1" x="166" y="544" font-size="18" font-family="JetBrains Mono, monospace" fill="#2c4352">100 / 100</text>

      <!-- Beat 2: Valgrind -->
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="460" y1="435" x2="532" y2="435" stroke="#0f1114" stroke-width="2.6" />
      <polygon class="hf-anim hf-fade hf-b2" points="526,427 526,443 542,435" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="544" y="290" width="276" height="290" fill="none" stroke="#4c6b7e" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b2" x="568" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">LAB 02A · VALGRIND</text>
      <rect class="hf-anim hf-fade hf-b2" x="572" y="376" width="220" height="44" fill="#4c6b7e" fill-opacity="0.1" stroke="#4c6b7e" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b2" x="682" y="404" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">malloc / free trace</text>
      <text class="hf-anim hf-fade hf-b2" x="568" y="544" font-size="18" font-family="JetBrains Mono, monospace" fill="#4c6b7e">85 / 100</text>

      <!-- Beat 3: PyTorch Profiler -->
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="820" y1="435" x2="872" y2="435" stroke="#0f1114" stroke-width="2.6" />
      <polygon class="hf-anim hf-fade hf-b3" points="866,427 866,443 882,435" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="884" y="290" width="246" height="290" fill="none" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="908" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">LAB 02B · PROFILER</text>
      <rect class="hf-anim hf-fade hf-b3" x="912" y="376" width="190" height="32" fill="#1e2a34" fill-opacity="0.18" />
      <rect class="hf-anim hf-fade hf-b3" x="912" y="418" width="132" height="24" fill="#4c6b7e" fill-opacity="0.22" />
      <rect class="hf-anim hf-fade hf-b3" x="912" y="452" width="166" height="24" fill="#8f4f47" fill-opacity="0.26" />
      <text class="hf-anim hf-fade hf-b3" x="908" y="544" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">op hotspots · VRAM</text>

      <!-- Beat 4: LLM Offloading -->
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1130" y1="435" x2="1192" y2="435" stroke="#8f4f47" stroke-width="2.8" />
      <polygon class="hf-anim hf-fade hf-b4" points="1186,427 1186,443 1202,435" fill="#8f4f47" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1204" y="290" width="256" height="290" fill="none" stroke="#8f4f47" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="1228" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#8f4f47">LAB 03 · OFFLOAD</text>
      <rect class="hf-anim hf-fade hf-b4" x="1234" y="366" width="196" height="44" fill="#2c4352" fill-opacity="0.12" stroke="#2c4352" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1332" y="394" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">GPU VRAM</text>
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1332" y1="414" x2="1332" y2="458" stroke="#8f4f47" stroke-width="2.2" />
      <text class="hf-anim hf-fade hf-b4" x="1348" y="442" font-size="14" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">PCIe</text>
      <rect class="hf-anim hf-fade hf-b4" x="1234" y="462" width="196" height="44" fill="#8f4f47" fill-opacity="0.09" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1332" y="490" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#8f4f47">Host RAM</text>
      <text class="hf-anim hf-fade hf-b4" x="1228" y="544" font-size="18" font-family="JetBrains Mono, monospace" fill="#8f4f47">100 / 100</text>

      <!-- Top feedback arc -->
      <path class="hf-anim hf-line hf-b4" pathLength="1" d="M 1332 290 Q 820 156 300 290" fill="none" stroke="#8f4f47" stroke-width="1.6" stroke-dasharray="6 6" />
      <text class="hf-anim hf-fade hf-b4" x="820" y="210" font-size="16" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">capacity vs. latency trade-off</text>`;
  } else if (projectId === 'os-kernel-assignments') {
    formulaHtml = `
      <span class="hf-c1" data-hf-term="1">syscall</span><span class="hf-op">→</span>
      <span class="hf-c2" data-hf-term="2">Process · IRQ</span><span class="hf-op">→</span>
      <span class="hf-c3" data-hf-term="3">Virtual Memory</span><span class="hf-op">→</span>
      <span class="hf-c4" data-hf-term="4">VFS · Block</span>`;
    svgInner = `
      <!-- Beat 1 -->
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="110" y1="210" x2="1490" y2="210" stroke="rgba(15,17,20,0.28)" stroke-width="1.5" />
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="110" y1="640" x2="1490" y2="640" stroke="rgba(15,17,20,0.28)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="800" y="192" font-size="18" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">USER SPACE (Ring 3)</text>
      <text class="hf-anim hf-fade hf-b1" x="800" y="240" font-size="18" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">KERNEL SPACE (Ring 0)</text>
      <text class="hf-anim hf-fade hf-b1" x="115" y="670" font-size="18" font-family="JetBrains Mono, monospace" fill="#525965">HARDWARE LAYER</text>
      <rect class="hf-anim hf-line hf-b1" pathLength="1" x="150" y="112" width="230" height="66" fill="none" stroke="#2c4352" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b1" x="265" y="153" font-size="25" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#2c4352">user task</text>
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="265" y1="178" x2="265" y2="306" stroke="#2c4352" stroke-width="3.2" />
      <polygon class="hf-anim hf-fade hf-b1" points="256,302 274,302 265,320" fill="#2c4352" />
      <text class="hf-anim hf-fade hf-b1" x="282" y="266" font-size="20" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#2c4352">syscall()</text>

      <!-- Beat 2 -->
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="130" y="322" width="360" height="276" fill="none" stroke="#4c6b7e" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b2" x="152" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">HW1 · PROCESS &amp; IRQ</text>
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="162" y1="452" x2="458" y2="452" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
      <rect class="hf-anim hf-fade hf-b2" x="164" y="414" width="120" height="28" fill="#4c6b7e" fill-opacity="0.18" />
      <rect class="hf-anim hf-fade hf-b2" x="290" y="414" width="70" height="28" fill="#2c4352" fill-opacity="0.28" />
      <rect class="hf-anim hf-fade hf-b2" x="366" y="414" width="84" height="28" fill="#4c6b7e" fill-opacity="0.18" />
      <text class="hf-anim hf-fade hf-b2" x="224" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">task A</text>
      <text class="hf-anim hf-fade hf-b2" x="325" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">IRQ</text>
      <text class="hf-anim hf-fade hf-b2" x="408" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">task B</text>
      <path class="hf-anim hf-line hf-b2" pathLength="1" d="M 284 474 Q 325 528 366 474" fill="none" stroke="#4c6b7e" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b2" x="325" y="526" font-size="18" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#4c6b7e">PCB switch</text>
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="150" y="692" width="320" height="72" fill="none" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b2" x="310" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">CPU / Timer IRQ</text>
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="310" y1="692" x2="310" y2="612" stroke="#4c6b7e" stroke-width="2.2" />
      <polygon class="hf-anim hf-fade hf-b2" points="302,616 318,616 310,598" fill="#4c6b7e" />

      <!-- Beat 3 -->
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="490" y1="460" x2="584" y2="460" stroke="#0f1114" stroke-width="3" />
      <polygon class="hf-anim hf-fade hf-b3" points="580,451 580,469 598,460" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="600" y="322" width="400" height="276" fill="none" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="622" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">HW2 · VIRTUAL MEMORY</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="628" y="384" width="210" height="44" fill="none" stroke="#1e2a34" stroke-width="1.6" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="838" y="384" width="134" height="44" fill="none" stroke="rgba(15,17,20,0.35)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="733" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#1e2a34">VPN</text>
      <text class="hf-anim hf-fade hf-b3" x="905" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">offset</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="733" y1="428" x2="733" y2="468" stroke="#1e2a34" stroke-width="2" />
      <polygon class="hf-anim hf-fade hf-b3" points="726,464 740,464 733,478" fill="#1e2a34" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="628" y="480" width="100" height="46" fill="none" stroke="#1e2a34" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b3" x="678" y="509" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">PGD</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="728" y1="503" x2="758" y2="503" stroke="#1e2a34" stroke-width="2" />
      <polygon class="hf-anim hf-fade hf-b3" points="754,496 754,510 768,503" fill="#1e2a34" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="770" y="480" width="100" height="46" fill="none" stroke="#1e2a34" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b3" x="820" y="509" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">PTE</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="870" y1="503" x2="966" y2="503" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b3" x="918" y="491" font-size="15" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">fault?</text>
      <circle class="hf-anim hf-fade hf-b3" cx="966" cy="503" r="4.5" fill="#8f4f47" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="630" y="692" width="340" height="72" fill="none" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b3" x="800" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">DRAM Frames</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="820" y1="526" x2="820" y2="678" stroke="#1e2a34" stroke-width="3" />
      <polygon class="hf-anim hf-fade hf-b3" points="811,674 829,674 820,692" fill="#1e2a34" />

      <!-- Beat 4 -->
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1000" y1="460" x2="1094" y2="460" stroke="#0f1114" stroke-width="3" />
      <polygon class="hf-anim hf-fade hf-b4" points="1090,451 1090,469 1108,460" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1110" y="322" width="360" height="276" fill="none" stroke="#6a7d8a" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="1132" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c525c">HW3 · VFS &amp; BLOCK I/O</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1152" y="384" width="276" height="44" fill="none" stroke="#6a7d8a" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1290" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">VFS (inode / dentry)</text>
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1290" y1="428" x2="1290" y2="452" stroke="#6a7d8a" stroke-width="2" />
      <polygon class="hf-anim hf-fade hf-b4" points="1283,448 1297,448 1290,461" fill="#6a7d8a" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1152" y="462" width="276" height="44" fill="none" stroke="#6a7d8a" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1290" y="490" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">Block Queue (bio)</text>
      <path class="hf-anim hf-line hf-b4" pathLength="1" d="M 1152 484 Q 1030 640 970 715" fill="none" stroke="#8f4f47" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b4" x="1086" y="664" font-size="16" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">page cache</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1130" y="692" width="320" height="72" fill="none" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1290" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">NVMe / Storage</text>
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1290" y1="506" x2="1290" y2="678" stroke="#6a7d8a" stroke-width="3" />
      <polygon class="hf-anim hf-fade hf-b4" points="1281,674 1299,674 1290,692" fill="#6a7d8a" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1175" y="112" width="230" height="66" fill="none" stroke="#2c4352" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="1290" y="153" font-size="21" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">return bytes</text>
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1290" y1="322" x2="1290" y2="192" stroke="#2c4352" stroke-width="2.4" />
      <polygon class="hf-anim hf-fade hf-b4" points="1282,196 1298,196 1290,178" fill="#2c4352" />`;
  } else if (projectId === 'pp-acceleration-lab') {
    formulaHtml = `
      <span class="hf-c1" data-hf-term="1">SIMD · Pthreads</span><span class="hf-op">→</span>
      <span class="hf-c2" data-hf-term="2">OpenMP</span><span class="hf-op">→</span>
      <span class="hf-c3" data-hf-term="3">MPI Cluster</span><span class="hf-op">→</span>
      <span class="hf-c4" data-hf-term="4">CUDA · OpenCL</span>`;
    svgInner = `
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="120" y1="680" x2="1480" y2="680" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b1" x="120" y="716" font-size="16" font-family="JetBrains Mono, monospace" fill="#525965">PARALLELISM SCALE:  LANE  →  CORE  →  NODE  →  THOUSANDS OF GPU THREADS</text>

      <!-- Beat 1: SIMD & Pthreads -->
      <rect class="hf-anim hf-line hf-b1" pathLength="1" x="132" y="456" width="290" height="204" fill="none" stroke="#6a7d8a" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b1" x="156" y="494" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c525c">HW1–HW2 · CPU</text>
      <rect class="hf-anim hf-fade hf-b1" x="158" y="524" width="54" height="36" fill="#6a7d8a" fill-opacity="0.22" />
      <rect class="hf-anim hf-fade hf-b1" x="220" y="524" width="54" height="36" fill="#6a7d8a" fill-opacity="0.22" />
      <rect class="hf-anim hf-fade hf-b1" x="282" y="524" width="54" height="36" fill="#6a7d8a" fill-opacity="0.22" />
      <rect class="hf-anim hf-fade hf-b1" x="344" y="524" width="54" height="36" fill="#6a7d8a" fill-opacity="0.22" />
      <text class="hf-anim hf-fade hf-b1" x="156" y="610" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">vectorOP.cpp · Mandelbrot</text>

      <!-- Beat 2: OpenMP -->
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="422" y1="556" x2="472" y2="556" stroke="#0f1114" stroke-width="2.4" />
      <polygon class="hf-anim hf-fade hf-b2" points="466,549 466,563 478,556" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="480" y="366" width="290" height="294" fill="none" stroke="#4c6b7e" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b2" x="504" y="404" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">HW3 · OPENMP</text>
      <circle class="hf-anim hf-fade hf-b2" cx="556" cy="480" r="18" fill="#4c6b7e" fill-opacity="0.16" stroke="#4c6b7e" stroke-width="1.6" />
      <circle class="hf-anim hf-fade hf-b2" cx="654" cy="456" r="18" fill="#4c6b7e" fill-opacity="0.16" stroke="#4c6b7e" stroke-width="1.6" />
      <circle class="hf-anim hf-fade hf-b2" cx="696" cy="524" r="18" fill="#4c6b7e" fill-opacity="0.16" stroke="#4c6b7e" stroke-width="1.6" />
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="574" y1="476" x2="636" y2="460" stroke="#4c6b7e" stroke-width="1.5" />
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="574" y1="486" x2="678" y2="520" stroke="#4c6b7e" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b2" x="504" y="610" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">CG · BFS · PageRank</text>

      <!-- Beat 3: MPI -->
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="770" y1="514" x2="820" y2="514" stroke="#0f1114" stroke-width="2.4" />
      <polygon class="hf-anim hf-fade hf-b3" points="814,507 814,521 826,514" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="828" y="276" width="290" height="384" fill="none" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="852" y="314" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">HW4 · MPI NODES</text>
      <rect class="hf-anim hf-fade hf-b3" x="856" y="352" width="106" height="58" fill="none" stroke="#1e2a34" stroke-width="1.5" />
      <rect class="hf-anim hf-fade hf-b3" x="984" y="352" width="106" height="58" fill="none" stroke="#1e2a34" stroke-width="1.5" />
      <rect class="hf-anim hf-fade hf-b3" x="856" y="438" width="106" height="58" fill="none" stroke="#1e2a34" stroke-width="1.5" />
      <rect class="hf-anim hf-fade hf-b3" x="984" y="438" width="106" height="58" fill="none" stroke="#1e2a34" stroke-width="1.5" />
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="962" y1="381" x2="984" y2="381" stroke="#8f4f47" stroke-width="1.8" />
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="909" y1="410" x2="909" y2="438" stroke="#8f4f47" stroke-width="1.8" />
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="1037" y1="410" x2="1037" y2="438" stroke="#8f4f47" stroke-width="1.8" />
      <text class="hf-anim hf-fade hf-b3" x="852" y="610" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">Reduce · Gather · Matmul</text>

      <!-- Beat 4: CUDA & OpenCL -->
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1118" y1="470" x2="1168" y2="470" stroke="#2c4352" stroke-width="2.8" />
      <polygon class="hf-anim hf-fade hf-b4" points="1162,462 1162,478 1174,470" fill="#2c4352" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1176" y="182" width="292" height="478" fill="none" stroke="#2c4352" stroke-width="2.2" />
      <text class="hf-anim hf-fade hf-b4" x="1202" y="220" font-size="17" font-family="JetBrains Mono, monospace" fill="#2c4352">HW5–HW6 · GPU</text>
      <rect class="hf-anim hf-fade hf-b4" x="1206" y="256" width="232" height="148" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1322" y="324" font-size="22" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">CUDA</text>
      <text class="hf-anim hf-fade hf-b4" x="1322" y="354" font-size="14" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">kernel1–4.cu</text>
      <rect class="hf-anim hf-fade hf-b4" x="1206" y="428" width="232" height="132" fill="#8f4f47" fill-opacity="0.08" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1322" y="490" font-size="22" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#8f4f47">OpenCL</text>
      <text class="hf-anim hf-fade hf-b4" x="1322" y="518" font-size="14" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">host_fe.c / kernel.cl</text>
      <text class="hf-anim hf-fade hf-b4" x="1202" y="610" font-size="15" font-family="JetBrains Mono, monospace" fill="#2c4352">→ 24.53× CG Final</text>`;
  } else if (projectId === 'np-unix-shell-rwg') {
    formulaHtml = `
      <span class="hf-c1" data-hf-term="1">npshell |N</span><span class="hf-op">→</span>
      <span class="hf-c2" data-hf-term="2">fork + dup2</span><span class="hf-op">→</span>
      <span class="hf-c3" data-hf-term="3">select (1 proc)</span><span class="hf-op">≠</span>
      <span class="hf-c4" data-hf-term="4">SHM + FIFO (N proc)</span>`;
    svgInner = `
      <!-- Beat 1 -->
      <text class="hf-anim hf-fade hf-b1" x="118" y="114" font-size="18" font-family="JetBrains Mono, monospace" fill="#2c4352">PROJECT 1 · NUMBERED PIPE (|N)</text>
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="120" y1="286" x2="1480" y2="286" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b1" x="260" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 0</text>
      <text class="hf-anim hf-fade hf-b1" x="620" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 1</text>
      <text class="hf-anim hf-fade hf-b1" x="980" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 2</text>
      <text class="hf-anim hf-fade hf-b1" x="1340" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">waitpid()</text>
      <rect class="hf-anim hf-line hf-b1" pathLength="1" x="160" y="206" width="200" height="54" fill="none" stroke="#2c4352" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b1" x="260" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">ls |2</text>

      <!-- Beat 2 -->
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="520" y="206" width="200" height="54" fill="none" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b2" x="620" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">other cmd</text>
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="880" y="206" width="200" height="54" fill="none" stroke="#4c6b7e" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b2" x="980" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#4c6b7e">cat &lt;- fd[0]</text>
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="1240" y="206" width="200" height="54" fill="none" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b2" x="1340" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">reap child</text>
      <path class="hf-anim hf-line hf-b2" pathLength="1" d="M 360 206 Q 670 108 968 196" fill="none" stroke="#2c4352" stroke-width="3.2" />
      <polygon class="hf-anim hf-fade hf-b2" points="958,184 976,204 949,203" fill="#2c4352" />
      <text class="hf-anim hf-fade hf-b2" x="670" y="142" font-size="19" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#2c4352">dup2 → countdown −1 → stdin</text>

      <!-- Beat 3 -->
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="110" y1="386" x2="1490" y2="386" stroke="rgba(15,17,20,0.26)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="118" y="418" font-size="18" font-family="JetBrains Mono, monospace" fill="#525965">PROJECT 2 · DUAL-MODE RWG SERVER</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="120" y="446" width="600" height="330" fill="none" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="148" y="482" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">MODE A · SINGLE-PROCESS</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="160" y="522" width="110" height="44" fill="none" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="215" y="550" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 4</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="160" y="588" width="110" height="44" fill="none" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="215" y="616" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 5</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="160" y="654" width="110" height="44" fill="none" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="215" y="682" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 6</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="270" y1="544" x2="352" y2="602" stroke="#1e2a34" stroke-width="2" />
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="270" y1="610" x2="352" y2="610" stroke="#1e2a34" stroke-width="2" />
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="270" y1="676" x2="352" y2="618" stroke="#1e2a34" stroke-width="2" />
      <rect class="hf-anim hf-fade hf-b3" x="358" y="538" width="190" height="144" fill="#4c6b7e" fill-opacity="0.12" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="453" y="604" font-size="24" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#1e2a34">select()</text>
      <text class="hf-anim hf-fade hf-b3" x="453" y="636" font-size="14" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">1 addr space</text>
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="580" y="568" width="112" height="84" fill="none" stroke="#1e2a34" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b3" x="636" y="615" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">pipes</text>
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="548" y1="610" x2="580" y2="610" stroke="#1e2a34" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b3" x="148" y="750" font-size="15" font-family="JetBrains Mono, monospace" fill="#4c6b7e">no IPC copy · shared fault domain</text>

      <!-- Beat 4 -->
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="800" y1="460" x2="800" y2="766" stroke="#8f4f47" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b4" x="800" y="446" font-size="17" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">same semantics</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="880" y="446" width="600" height="330" fill="none" stroke="#8f4f47" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="908" y="482" font-size="17" font-family="JetBrains Mono, monospace" fill="#8f4f47">MODE B · FORK + IPC</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="920" y="522" width="136" height="58" fill="none" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="988" y="557" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P1</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="920" y="606" width="136" height="58" fill="none" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="988" y="641" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P2</text>
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1304" y="564" width="136" height="58" fill="none" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1372" y="599" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P3</text>
      <rect class="hf-anim hf-fade hf-b4" x="1110" y="522" width="144" height="66" fill="#8f4f47" fill-opacity="0.1" stroke="#8f4f47" stroke-width="1.8" />
      <text class="hf-anim hf-fade hf-b4" x="1182" y="561" font-size="22" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#8f4f47">SHM</text>
      <rect class="hf-anim hf-fade hf-b4" x="1110" y="614" width="144" height="66" fill="#8f4f47" fill-opacity="0.1" stroke="#8f4f47" stroke-width="1.8" />
      <text class="hf-anim hf-fade hf-b4" x="1182" y="653" font-size="22" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#8f4f47">FIFO</text>
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1056" y1="551" x2="1110" y2="551" stroke="#8f4f47" stroke-width="2" />
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1056" y1="635" x2="1110" y2="635" stroke="#8f4f47" stroke-width="2" />
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1254" y1="555" x2="1304" y2="580" stroke="#8f4f47" stroke-width="2" />
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1254" y1="647" x2="1304" y2="606" stroke="#8f4f47" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="908" y="750" font-size="15" font-family="JetBrains Mono, monospace" fill="#8f4f47">isolated faults · SIGUSR1 + IPC</text>`;
  } else if (projectId === 'gpe-helper') {
    formulaHtml = `
      <span class="hf-c1" data-hf-term="1">pybin Crawler</span><span class="hf-op">→</span>
      <span class="hf-c2" data-hf-term="2">Stats (2018+)</span><span class="hf-op">→</span>
      <span class="hf-c3" data-hf-term="3">Rank &amp; Fav</span><span class="hf-op">→</span>
      <span class="hf-c4" data-hf-term="4">Snapshot UI</span>`;
    svgInner = `
      <line class="hf-anim hf-line hf-b1" pathLength="1" x1="120" y1="650" x2="1480" y2="650" stroke="rgba(15,17,20,0.3)" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="120" y="684" font-size="16" font-family="JetBrains Mono, monospace" fill="#525965">GPE HELPER 2.0 · BASED ON setsal/GPE-Helper · STATIC NETLIFY PIPELINE</text>

      <!-- Beat 1 -->
      <rect class="hf-anim hf-line hf-b1" pathLength="1" x="130" y="290" width="290" height="290" fill="none" stroke="#2c4352" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b1" x="156" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#2c4352">01 · CRAWLER</text>
      <rect class="hf-anim hf-fade hf-b1" x="160" y="376" width="230" height="46" fill="#2c4352" fill-opacity="0.1" stroke="#2c4352" stroke-width="1.5" />
      <text class="hf-anim hf-fade hf-b1" x="275" y="405" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">pybin + lxml</text>
      <text class="hf-anim hf-fade hf-b1" x="156" y="486" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">update.sh</text>
      <text class="hf-anim hf-fade hf-b1" x="156" y="544" font-size="16" font-family="JetBrains Mono, monospace" fill="#2c4352">2018 → Present</text>

      <!-- Beat 2 -->
      <line class="hf-anim hf-line hf-b2" pathLength="1" x1="420" y1="435" x2="482" y2="435" stroke="#0f1114" stroke-width="2.4" />
      <polygon class="hf-anim hf-fade hf-b2" points="476,428 476,442 488,435" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b2" pathLength="1" x="490" y="290" width="290" height="290" fill="none" stroke="#4c6b7e" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b2" x="516" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">02 · METRICS</text>
      <rect class="hf-anim hf-fade hf-b2" x="520" y="376" width="230" height="36" fill="#4c6b7e" fill-opacity="0.16" />
      <text class="hf-anim hf-fade hf-b2" x="635" y="400" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">AC Rate %</text>
      <rect class="hf-anim hf-fade hf-b2" x="520" y="426" width="230" height="36" fill="#4c6b7e" fill-opacity="0.1" />
      <text class="hf-anim hf-fade hf-b2" x="635" y="450" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">OnSite / Access</text>
      <text class="hf-anim hf-fade hf-b2" x="516" y="544" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">Topic Tagging</text>

      <!-- Beat 3 -->
      <line class="hf-anim hf-line hf-b3" pathLength="1" x1="780" y1="435" x2="842" y2="435" stroke="#0f1114" stroke-width="2.4" />
      <polygon class="hf-anim hf-fade hf-b3" points="836,428 836,442 848,435" fill="#0f1114" />
      <rect class="hf-anim hf-line hf-b3" pathLength="1" x="850" y="290" width="280" height="290" fill="none" stroke="#1e2a34" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b3" x="876" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">03 · RANKING</text>
      <text class="hf-anim hf-fade hf-b3" x="876" y="396" font-size="16" font-family="JetBrains Mono, monospace" fill="#0f1114">Sort &amp; Filter</text>
      <text class="hf-anim hf-fade hf-b3" x="876" y="438" font-size="16" font-family="JetBrains Mono, monospace" fill="#0f1114">Recommendation Score</text>
      <text class="hf-anim hf-fade hf-b3" x="876" y="544" font-size="15" font-family="JetBrains Mono, monospace" fill="#525965">LocalStorage Favorites</text>

      <!-- Beat 4 -->
      <line class="hf-anim hf-line hf-b4" pathLength="1" x1="1130" y1="435" x2="1192" y2="435" stroke="#8f4f47" stroke-width="2.6" />
      <polygon class="hf-anim hf-fade hf-b4" points="1186,428 1186,442 1198,435" fill="#8f4f47" />
      <rect class="hf-anim hf-line hf-b4" pathLength="1" x="1200" y="290" width="270" height="290" fill="#8f4f47" fill-opacity="0.06" stroke="#8f4f47" stroke-width="2" />
      <text class="hf-anim hf-fade hf-b4" x="1226" y="328" font-size="17" font-family="JetBrains Mono, monospace" fill="#8f4f47">04 · SNAPSHOT</text>
      <rect class="hf-anim hf-fade hf-b4" x="1230" y="376" width="210" height="92" fill="none" stroke="#8f4f47" stroke-width="1.6" />
      <text class="hf-anim hf-fade hf-b4" x="1335" y="420" font-size="18" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#8f4f47">Modal Preview</text>
      <text class="hf-anim hf-fade hf-b4" x="1335" y="448" font-size="13" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">exam &amp; problem list</text>
      <text class="hf-anim hf-fade hf-b4" x="1226" y="544" font-size="15" font-family="JetBrains Mono, monospace" fill="#8f4f47">Deployed on Netlify</text>`;
  }

  return `
    <figure class="hf-detail-frame" data-hf-root="${projectId}" data-hf-lang="${lang}" data-beat="4">
      <div class="hf-formula-band">${formulaHtml}</div>
      <svg class="hf-svg" viewBox="0 0 1600 840" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive derivation schematic">
        ${svgInner}
      </svg>
      ${buildControlsHtml(projectId, lang)}
    </figure>
  `;
}

export function initSchematicPlayers(container) {
  const roots = container.querySelectorAll('[data-hf-root]');
  roots.forEach((root) => {
    const projectId = root.dataset.hfRoot;
    const lang = root.dataset.hfLang || 'zh';
    const beats = SCHEMATIC_BEATS[projectId] || [];
    const total = beats.length || 4;
    let current = total;
    let timer = null;

    const numEl = root.querySelector('[data-hf-num]');
    const capEl = root.querySelector('[data-hf-caption]');
    const dots = root.querySelectorAll('[data-hf-dot]');

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function applyBeat(step) {
      current = Math.max(1, Math.min(total, step));
      root.setAttribute('data-beat', String(current));
      if (numEl) numEl.textContent = `0${current} / 0${total}`;
      if (capEl && beats[current - 1]) capEl.textContent = beats[current - 1][lang];
      dots.forEach((d, idx) => d.classList.toggle('is-active', idx + 1 === current));
      root.querySelectorAll('[data-hf-term]').forEach((t) => {
        t.classList.toggle('is-dim', Number(t.dataset.hfTerm) > current);
      });
    }

    function replay() {
      stopAuto();
      applyBeat(1);
      timer = setInterval(() => {
        if (current >= total) {
          stopAuto();
          return;
        }
        applyBeat(current + 1);
      }, 950);
    }

    root.querySelector('[data-hf-prev]')?.addEventListener('click', () => {
      stopAuto();
      applyBeat(current - 1);
    });
    root.querySelector('[data-hf-next]')?.addEventListener('click', () => {
      stopAuto();
      applyBeat(current + 1);
    });
    root.querySelector('[data-hf-replay]')?.addEventListener('click', replay);
    dots.forEach((d) => {
      d.addEventListener('click', () => {
        stopAuto();
        applyBeat(Number(d.dataset.hfDot));
      });
    });

    // Auto-play smoothly once when project page opens
    replay();
  });
}
