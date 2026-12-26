/**
 * GAU.LAB × HyperFrame Schematics — P2 Blueprint Slate
 * Ground: #f5f7f9 | Ink: #0f1114 | Steel: #2c4352 / #4c6b7e | Rust: #8f4f47
 * - Homepage thumbnails: minimal silhouette, 3–4 labels only.
 * - Project detail view: full derivation diagram adapted from gau132/hyperframes_mytheme.
 */

const SCHEMATIC_IDS = new Set(['os-kernel-assignments', 'np-unix-shell-rwg']);

export function hasHyperframeSchematic(projectId) {
  return SCHEMATIC_IDS.has(projectId);
}

export function renderHyperframeThumb(projectId) {
  if (projectId === 'os-kernel-assignments') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS Labs architecture schematic">
        <rect width="800" height="450" fill="#f5f7f9" />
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

  if (projectId === 'np-unix-shell-rwg') {
    return `
      <svg class="hf-svg hf-svg--thumb" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="npshell and RWG server schematic">
        <rect width="800" height="450" fill="#f5f7f9" />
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

  return '';
}

export function renderHyperframeFull(projectId, lang = 'zh') {
  if (projectId === 'os-kernel-assignments') {
    const caption =
      lang === 'zh'
        ? 'OS 課程三份底層實驗（HW1–HW3）串接為 User → Kernel → Hardware 垂直推導圖。'
        : 'Unified User → Kernel → Hardware derivation connecting Assignments I–III.';
    return `
      <figure class="hf-detail-frame">
        <div class="hf-formula-band">
          <span class="hf-c1">syscall</span>
          <span class="hf-op">→</span>
          <span class="hf-c2">Process · IRQ</span>
          <span class="hf-op">→</span>
          <span class="hf-c3">Virtual Memory</span>
          <span class="hf-op">→</span>
          <span class="hf-c4">VFS · Block</span>
        </div>
        <svg class="hf-svg" viewBox="0 0 1600 840" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS kernel labs derivation diagram">
          <rect width="1600" height="840" fill="#f5f7f9" />
          <line x1="110" y1="210" x2="1490" y2="210" stroke="rgba(15,17,20,0.28)" stroke-width="1.5" />
          <line x1="110" y1="640" x2="1490" y2="640" stroke="rgba(15,17,20,0.28)" stroke-width="1.5" />
          <text x="800" y="192" font-size="18" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">USER SPACE (Ring 3)</text>
          <text x="800" y="240" font-size="18" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">KERNEL SPACE (Ring 0)</text>
          <text x="115" y="670" font-size="18" font-family="JetBrains Mono, monospace" fill="#525965">HARDWARE LAYER</text>

          <!-- User task -->
          <rect x="150" y="112" width="230" height="66" fill="#ffffff" stroke="#2c4352" stroke-width="2" />
          <text x="265" y="153" font-size="25" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#2c4352">user task</text>
          <line x1="265" y1="178" x2="265" y2="306" stroke="#2c4352" stroke-width="3.2" />
          <polygon points="256,302 274,302 265,320" fill="#2c4352" />
          <text x="282" y="266" font-size="20" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#2c4352">syscall()</text>

          <!-- HW1 -->
          <rect x="130" y="322" width="360" height="276" fill="#ffffff" stroke="#4c6b7e" stroke-width="2" />
          <text x="152" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c6b7e">HW1 · PROCESS &amp; IRQ</text>
          <line x1="162" y1="452" x2="458" y2="452" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <line x1="210" y1="444" x2="210" y2="460" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <line x1="286" y1="444" x2="286" y2="460" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <line x1="362" y1="444" x2="362" y2="460" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <line x1="438" y1="444" x2="438" y2="460" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <rect x="164" y="414" width="120" height="28" fill="#4c6b7e" fill-opacity="0.18" />
          <rect x="290" y="414" width="70" height="28" fill="#2c4352" fill-opacity="0.28" />
          <rect x="366" y="414" width="84" height="28" fill="#4c6b7e" fill-opacity="0.18" />
          <text x="224" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">task A</text>
          <text x="325" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">IRQ</text>
          <text x="408" y="434" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">task B</text>
          <path d="M 284 474 Q 325 528 366 474" fill="none" stroke="#4c6b7e" stroke-width="1.6" />
          <text x="325" y="526" font-size="18" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#4c6b7e">PCB switch</text>
          <rect x="150" y="692" width="320" height="72" fill="#ffffff" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
          <text x="310" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">CPU / Timer IRQ</text>
          <line x1="310" y1="692" x2="310" y2="612" stroke="#4c6b7e" stroke-width="2.2" />
          <polygon points="302,616 318,616 310,598" fill="#4c6b7e" />

          <!-- Connector HW1 -> HW2 -->
          <line x1="490" y1="460" x2="584" y2="460" stroke="#0f1114" stroke-width="3" />
          <polygon points="580,451 580,469 598,460" fill="#0f1114" />

          <!-- HW2 -->
          <rect x="600" y="322" width="400" height="276" fill="#ffffff" stroke="#1e2a34" stroke-width="2" />
          <text x="622" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">HW2 · VIRTUAL MEMORY</text>
          <rect x="628" y="384" width="210" height="44" fill="#f5f7f9" stroke="#1e2a34" stroke-width="1.6" />
          <rect x="838" y="384" width="134" height="44" fill="#f5f7f9" stroke="rgba(15,17,20,0.35)" stroke-width="1.5" />
          <text x="733" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#1e2a34">VPN</text>
          <text x="905" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">offset</text>
          <line x1="733" y1="428" x2="733" y2="468" stroke="#1e2a34" stroke-width="2" />
          <polygon points="726,464 740,464 733,478" fill="#1e2a34" />
          <rect x="628" y="480" width="100" height="46" fill="#ffffff" stroke="#1e2a34" stroke-width="1.6" />
          <text x="678" y="509" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">PGD</text>
          <line x1="728" y1="503" x2="758" y2="503" stroke="#1e2a34" stroke-width="2" />
          <polygon points="754,496 754,510 768,503" fill="#1e2a34" />
          <rect x="770" y="480" width="100" height="46" fill="#ffffff" stroke="#1e2a34" stroke-width="1.6" />
          <text x="820" y="509" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">PTE</text>
          <line x1="870" y1="503" x2="966" y2="503" stroke="#8f4f47" stroke-width="1.6" />
          <text x="918" y="491" font-size="15" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">fault?</text>
          <circle cx="966" cy="503" r="4.5" fill="#8f4f47" />
          <rect x="630" y="692" width="340" height="72" fill="#ffffff" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
          <text x="800" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">DRAM Frames</text>
          <line x1="820" y1="526" x2="820" y2="678" stroke="#1e2a34" stroke-width="3" />
          <polygon points="811,674 829,674 820,692" fill="#1e2a34" />

          <!-- Connector HW2 -> HW3 -->
          <line x1="1000" y1="460" x2="1094" y2="460" stroke="#0f1114" stroke-width="3" />
          <polygon points="1090,451 1090,469 1108,460" fill="#0f1114" />

          <!-- HW3 -->
          <rect x="1110" y="322" width="360" height="276" fill="#ffffff" stroke="#6a7d8a" stroke-width="2" />
          <text x="1132" y="356" font-size="17" font-family="JetBrains Mono, monospace" fill="#4c525c">HW3 · VFS &amp; BLOCK I/O</text>
          <rect x="1152" y="384" width="276" height="44" fill="#f5f7f9" stroke="#6a7d8a" stroke-width="1.6" />
          <text x="1290" y="412" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">VFS (inode / dentry)</text>
          <line x1="1290" y1="428" x2="1290" y2="452" stroke="#6a7d8a" stroke-width="2" />
          <polygon points="1283,448 1297,448 1290,461" fill="#6a7d8a" />
          <rect x="1152" y="462" width="276" height="44" fill="#f5f7f9" stroke="#6a7d8a" stroke-width="1.6" />
          <text x="1290" y="490" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">Block Queue (bio)</text>
          <path d="M 1152 484 Q 1030 640 970 715" fill="none" stroke="#8f4f47" stroke-width="1.5" />
          <text x="1086" y="664" font-size="16" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">page cache</text>
          <rect x="1130" y="692" width="320" height="72" fill="#ffffff" stroke="rgba(15,17,20,0.32)" stroke-width="1.6" />
          <text x="1290" y="736" font-size="21" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#0f1114">NVMe / Storage</text>
          <line x1="1290" y1="506" x2="1290" y2="678" stroke="#6a7d8a" stroke-width="3" />
          <polygon points="1281,674 1299,674 1290,692" fill="#6a7d8a" />

          <!-- Return bytes -->
          <rect x="1175" y="112" width="230" height="66" fill="#ffffff" stroke="#2c4352" stroke-width="2" />
          <text x="1290" y="153" font-size="21" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">return bytes</text>
          <line x1="1290" y1="322" x2="1290" y2="192" stroke="#2c4352" stroke-width="2.4" />
          <polygon points="1282,196 1298,196 1290,178" fill="#2c4352" />
        </svg>
        <figcaption class="hf-caption">${caption}</figcaption>
      </figure>
    `;
  }

  if (projectId === 'np-unix-shell-rwg') {
    const caption =
      lang === 'zh'
        ? '上方為 Project 1 npshell 編號管線時間軸（|N），下方對照 Project 2 兩種併發伺服器架構。'
        : 'Top: Project 1 npshell numbered pipe timeline (|N). Bottom: dual-mode Project 2 RWG server paradigms.';
    return `
      <figure class="hf-detail-frame">
        <div class="hf-formula-band">
          <span class="hf-c1">npshell |N</span>
          <span class="hf-op">→</span>
          <span class="hf-c2">fork + dup2</span>
          <span class="hf-op">→</span>
          <span class="hf-c3">select (1 proc)</span>
          <span class="hf-op">≠</span>
          <span class="hf-c4">SHM + FIFO (N proc)</span>
        </div>
        <svg class="hf-svg" viewBox="0 0 1600 840" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="npshell and RWG server architecture diagram">
          <rect width="1600" height="840" fill="#f5f7f9" />
          <text x="118" y="114" font-size="18" font-family="JetBrains Mono, monospace" fill="#2c4352">PROJECT 1 · NUMBERED PIPE (|N)</text>
          <line x1="120" y1="286" x2="1480" y2="286" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <line x1="260" y1="276" x2="260" y2="296" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <line x1="620" y1="276" x2="620" y2="296" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <line x1="980" y1="276" x2="980" y2="296" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <line x1="1340" y1="276" x2="1340" y2="296" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <text x="260" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 0</text>
          <text x="620" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 1</text>
          <text x="980" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">t = 2</text>
          <text x="1340" y="322" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">waitpid()</text>

          <rect x="160" y="206" width="200" height="54" fill="#ffffff" stroke="#2c4352" stroke-width="2" />
          <text x="260" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#2c4352">ls |2</text>
          <rect x="520" y="206" width="200" height="54" fill="#ffffff" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <text x="620" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">other cmd</text>
          <rect x="880" y="206" width="200" height="54" fill="#ffffff" stroke="#4c6b7e" stroke-width="2" />
          <text x="980" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#4c6b7e">cat &lt;- fd[0]</text>
          <rect x="1240" y="206" width="200" height="54" fill="#ffffff" stroke="rgba(15,17,20,0.34)" stroke-width="1.6" />
          <text x="1340" y="240" font-size="20" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">reap child</text>

          <path d="M 360 206 Q 670 108 968 196" fill="none" stroke="#2c4352" stroke-width="3.2" />
          <polygon points="958,184 976,204 949,203" fill="#2c4352" />
          <text x="670" y="142" font-size="19" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#2c4352">dup2 → countdown −1 → stdin</text>

          <line x1="110" y1="386" x2="1490" y2="386" stroke="rgba(15,17,20,0.26)" stroke-width="1.5" />
          <text x="118" y="418" font-size="18" font-family="JetBrains Mono, monospace" fill="#525965">PROJECT 2 · DUAL-MODE RWG SERVER</text>

          <!-- Mode A -->
          <rect x="120" y="446" width="600" height="330" fill="#ffffff" stroke="#1e2a34" stroke-width="2" />
          <text x="148" y="482" font-size="17" font-family="JetBrains Mono, monospace" fill="#1e2a34">MODE A · SINGLE-PROCESS</text>
          <rect x="160" y="522" width="110" height="44" fill="#f5f7f9" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <text x="215" y="550" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 4</text>
          <rect x="160" y="588" width="110" height="44" fill="#f5f7f9" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <text x="215" y="616" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 5</text>
          <rect x="160" y="654" width="110" height="44" fill="#f5f7f9" stroke="rgba(15,17,20,0.34)" stroke-width="1.5" />
          <text x="215" y="682" font-size="16" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">FD 6</text>
          <line x1="270" y1="544" x2="352" y2="602" stroke="#1e2a34" stroke-width="2" />
          <line x1="270" y1="610" x2="352" y2="610" stroke="#1e2a34" stroke-width="2" />
          <line x1="270" y1="676" x2="352" y2="618" stroke="#1e2a34" stroke-width="2" />
          <rect x="358" y="538" width="190" height="144" fill="#4c6b7e" fill-opacity="0.12" stroke="#1e2a34" stroke-width="2" />
          <text x="453" y="604" font-size="24" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#1e2a34">select()</text>
          <text x="453" y="636" font-size="14" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#525965">1 addr space</text>
          <rect x="580" y="568" width="112" height="84" fill="#f5f7f9" stroke="#1e2a34" stroke-width="1.6" />
          <text x="636" y="615" font-size="15" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">pipes</text>
          <line x1="548" y1="610" x2="580" y2="610" stroke="#1e2a34" stroke-width="1.5" />
          <text x="148" y="750" font-size="15" font-family="JetBrains Mono, monospace" fill="#4c6b7e">no IPC copy · shared fault domain</text>

          <!-- Relation Divider -->
          <line x1="800" y1="460" x2="800" y2="766" stroke="#8f4f47" stroke-width="1.5" />
          <text x="800" y="446" font-size="17" text-anchor="middle" font-style="italic" font-family="Space Grotesk, sans-serif" fill="#8f4f47">same semantics</text>

          <!-- Mode B -->
          <rect x="880" y="446" width="600" height="330" fill="#ffffff" stroke="#8f4f47" stroke-width="2" />
          <text x="908" y="482" font-size="17" font-family="JetBrains Mono, monospace" fill="#8f4f47">MODE B · FORK + IPC</text>
          <rect x="920" y="522" width="136" height="58" fill="#f5f7f9" stroke="#8f4f47" stroke-width="1.6" />
          <text x="988" y="557" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P1</text>
          <rect x="920" y="606" width="136" height="58" fill="#f5f7f9" stroke="#8f4f47" stroke-width="1.6" />
          <text x="988" y="641" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P2</text>
          <rect x="1304" y="564" width="136" height="58" fill="#f5f7f9" stroke="#8f4f47" stroke-width="1.6" />
          <text x="1372" y="599" font-size="17" text-anchor="middle" font-family="JetBrains Mono, monospace" fill="#0f1114">proc P3</text>
          <rect x="1110" y="522" width="144" height="66" fill="#8f4f47" fill-opacity="0.1" stroke="#8f4f47" stroke-width="1.8" />
          <text x="1182" y="561" font-size="22" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#8f4f47">SHM</text>
          <rect x="1110" y="614" width="144" height="66" fill="#8f4f47" fill-opacity="0.1" stroke="#8f4f47" stroke-width="1.8" />
          <text x="1182" y="653" font-size="22" text-anchor="middle" font-family="Space Grotesk, sans-serif" fill="#8f4f47">FIFO</text>
          <line x1="1056" y1="551" x2="1110" y2="551" stroke="#8f4f47" stroke-width="2" />
          <line x1="1056" y1="635" x2="1110" y2="635" stroke="#8f4f47" stroke-width="2" />
          <line x1="1254" y1="555" x2="1304" y2="580" stroke="#8f4f47" stroke-width="2" />
          <line x1="1254" y1="647" x2="1304" y2="606" stroke="#8f4f47" stroke-width="2" />
          <text x="908" y="750" font-size="15" font-family="JetBrains Mono, monospace" fill="#8f4f47">isolated faults · SIGUSR1 + IPC</text>
        </svg>
        <figcaption class="hf-caption">${caption}</figcaption>
      </figure>
    `;
  }

  return '';
}
