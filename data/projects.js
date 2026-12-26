/**
 * GAU'S WORKS Project Data
 * Page 1 uses ONLY: cover visual/chart + `title` + `oneLiner` (1 concise sentence).
 * Clicking any project opens its full product-style showcase page with all details.
 */

export const PROJECTS = [
  {
    id: 'parallel-cg-solver',
    category: 'parallel',
    featured: true,
    status: 'published',
    year: '2025',
    domainLabel: {
      zh: '平行運算',
      en: 'Parallel Computing',
    },
    title: {
      zh: '共軛梯度法稀疏矩陣平行求解器',
      en: 'Parallel Conjugate Gradient Solver',
    },
    oneLiner: {
      zh: '利用 CUDA、AVX2 SIMD 與 MPI+OpenMP 加速大型稀疏矩陣運算，在 122 萬列矩陣上達成 24.53 倍加速。',
      en: 'Accelerates large sparse linear solvers across CUDA, AVX2 SIMD, and MPI+OpenMP, reaching 24.53× speedup at 1.23M rows.',
    },
    roleShort: {
      zh: '負責 CUDA GPU 核心加速、AVX2 SIMD 向量化與效能瓶頸分析',
      en: 'Owned CUDA GPU acceleration, AVX2 SIMD vectorization, and bottleneck profiling',
    },
    metrics: [
      { label: { zh: '最高加速比', en: 'Peak speedup' }, value: '24.53×', accent: true },
      { label: { zh: '最大矩陣規模', en: 'Max matrix size' }, value: '1.23M rows' },
      { label: { zh: '基準迭代次數', en: 'Iterations' }, value: '10,000' },
    ],
    whatBuilt: {
      zh: '大型稀疏線性方程組（Ax = b）求解受限於極低的計算密度與記憶體頻寬。本專題以 CSR 稀疏格式為基礎，對 4 組不同規模的對稱正定矩陣（1138_bus 至 thermal2）進行 10,000 次迭代求解，系統性比較 Serial、AVX2 SIMD、MPI+OpenMP 與 CUDA 在啟動開銷、快取局部性與頻寬上限上的差異，並整理出依矩陣規模切換求解器的實作準則。',
      en: 'Solving large sparse linear systems (Ax = b) with Conjugate Gradient is tightly bound by memory bandwidth. Using Compressed Sparse Row (CSR) storage across four real-world matrices up to 1.23M rows over 10,000 iterations, we benchmarked Serial, AVX2 SIMD, MPI+OpenMP, and CUDA to map launch overhead, cache locality, and bandwidth limits into a size-adaptive solver strategy.',
    },
    pao: {
      problem: {
        zh: '大型稀疏矩陣求解（Ax = b）計算密度極低，嚴重受限於 CPU 記憶體頻寬瓶頸。',
        en: 'Large sparse linear solvers (Ax = b) have low arithmetic intensity and saturate CPU memory bandwidth.',
      },
      approach: {
        zh: '以 CSR 稀疏格式實作 Serial、AVX2 SIMD、MPI+OpenMP 與全 GPU 常駐 CUDA 求解器，比較 4 組真實矩陣。',
        en: 'Implemented CSR-based Serial, AVX2 SIMD, MPI+OpenMP, and GPU-resident CUDA solvers across 4 matrices.',
      },
      outcome: {
        zh: '122 萬列 thermal2 矩陣突破頻寬天花板達成 24.53× 加速，並歸納出依規模切換求解器的準則。',
        en: 'Achieved 24.53× speedup on 1.23M-row thermal2 and mapped a practical size-adaptive solver strategy.',
      },
    },
    tradeoffs: [
      {
        problem: {
          zh: '10,000 次迭代若每輪將向量搬回 CPU 檢查收斂，PCIe 往返延遲會吃掉全部 GPU 加速。',
          en: 'Copying full vectors back to CPU each iteration would lose all GPU gains to PCIe latency.',
        },
        decision: {
          zh: '設計全 GPU 常駐管線搭配 cudaHostAlloc 鎖定記憶體，每輪僅傳回純量殘差。',
          en: 'Kept all vectors resident on GPU with pinned memory, returning only the scalar residual check.',
        },
      },
      {
        problem: {
          zh: '小型矩陣（1,138 列）上 CUDA 受限於 Kernel Launch 開銷，反而比 CPU 慢（0.06×）。',
          en: 'Tiny matrices (1,138 rows) suffer severe CUDA launch overhead (0.06× vs. Serial).',
        },
        decision: {
          zh: '量化各規模切換門檻：小矩陣用 Serial／AVX2、中型用 OpenMP、百萬列以上切換 CUDA。',
          en: 'Profiled crossover points: Serial/AVX2 for tiny, OpenMP for medium, CUDA for 1M+ rows.',
        },
      },
    ],
    pipeline: [
      { step: '01 / INPUT', title: 'CSR Sparse Matrix', detail: '1138_bus → thermal2' },
      { step: '02 / TRANSFER', title: 'Pinned DMA Copy', detail: 'cudaHostAlloc' },
      { step: '03 / GPU LOOP', title: '10K Resident CG', detail: 'Shared Mem + Tree Reduce', accent: true },
      { step: '04 / OUTPUT', title: '24.53× Speedup', detail: 'RTX 5060 · CUDA 12.6' },
    ],
    myRole: {
      zh: [
        '實作 CUDA GPU 求解器：運用 cudaHostAlloc 鎖定記憶體啟用 DMA 搬運、列導向 CSR 分割、樹狀平行歸約與 Shared Memory 快取降低延遲。',
        '設計全 GPU 常駐管線：10,000 次迭代中所有向量留在顯存內，每輪僅傳回純量殘差檢核收斂，消除 PCIe 往返瓶頸。',
        '實作 CPU 端 AVX2 FMA 向量化與 OpenMP 常駐執行緒池搭配手動分塊，提升 L1/L2 快取命中率並消除反覆 Fork-Join 開銷。',
      ],
      en: [
        'Built the CUDA solver with cudaHostAlloc DMA pinned memory, row-wise CSR partitioning, shared-memory caching, and parallel tree reduction.',
        'Kept all vectors resident on GPU across 10,000 iterations, sending back only scalar residual checks to eliminate PCIe bottlenecks.',
        'Implemented AVX2 FMA vectorization and an OpenMP persistent thread pool with manual work partitioning for L1/L2 cache locality.',
      ],
    },
    methods: [
      {
        layer: { zh: '稀疏資料結構', en: 'Sparse storage' },
        tech: 'CSR (Row Ptr, Col Idx, Values)',
        detail: {
          zh: '僅儲存非零元素並沿列分割，降低記憶體頻寬消耗並平衡執行緒負載。',
          en: 'Stores only non-zero entries with row-wise partitioning to minimize memory traffic.',
        },
      },
      {
        layer: { zh: 'GPU 平行運算', en: 'GPU acceleration' },
        tech: 'CUDA 12.6, Pinned Memory, Shared Memory, Tree Reduction',
        detail: {
          zh: '於 RTX 5060 實測 122 萬列 thermal2 突破 CPU 頻寬天花板，達成 24.53× 加速。',
          en: 'Breaks the CPU memory bandwidth ceiling on 1.23M-row thermal2 at 24.53× speedup.',
        },
      },
      {
        layer: { zh: 'CPU 向量與多核', en: 'CPU parallelization' },
        tech: 'AVX2 FMA, OpenMP Thread Pool, MPI Hybrid',
        detail: {
          zh: '排除 MPI CPU Affinity 綁核競爭，中型對角優勢矩陣 cfd2 最高達 12× 加速。',
          en: 'Resolved MPI core-binding contention, achieving up to 12× on diagonal-dominant cfd2.',
        },
      },
    ],
    chart: {
      type: 'cg-speedup',
      cardPreview: true,
      title: {
        zh: 'CUDA 相對 Serial 實測加速比（10,000 次迭代）',
        en: 'Measured CUDA speedup vs. Serial (10,000 iterations)',
      },
      caption: {
        zh: '小型矩陣受限於 Kernel Launch 開銷（0.06×），隨矩陣規模擴大至 1.23M 列時 CUDA 突破頻寬限制達 24.53×。',
        en: 'Launch overhead dominates tiny matrices (0.06×), while GPU residency scales to 24.53× at 1.23M rows.',
      },
      data: [
        { name: '1138_bus', rows: '1,138', cuda: 0.063, ompPeak: 0.85, zone: 'Serial' },
        { name: 'bcsstk17', rows: '10,974', cuda: 1.22, ompPeak: 4.2, zone: 'MPI+OMP' },
        { name: 'cfd2', rows: '123,440', cuda: 7.70, ompPeak: 12.0, zone: 'MPI+OMP' },
        { name: 'thermal2', rows: '1,228,045', cuda: 24.53, ompPeak: 2.3, zone: 'CUDA' },
      ],
    },
  },

  {
    id: 'edgeai-optimization',
    category: 'ai-hci',
    featured: true,
    status: 'published',
    year: '2026',
    domainLabel: {
      zh: 'Edge AI',
      en: 'Edge AI',
    },
    title: {
      zh: 'Edge AI 輕量視覺部署與 LLM 編譯加速',
      en: 'Edge AI Vision Deployment & LLM Acceleration',
    },
    oneLiner: {
      zh: '微調 MobileNetV2 並匯出 ONNX 驗證，另以 torch.compile 與 Static KV-Cache 將 Llama-3.2-1B 推論加速 1.85 倍。',
      en: 'Fine-tuned MobileNetV2 to 92.93% with ONNX verification and accelerated Llama-3.2-1B inference by 1.85× via torch.compile.',
    },
    roleShort: {
      zh: '獨立完成模型訓練、MACs 剖析、ONNX 計算圖驗證與 LLM 推論基準測試',
      en: 'Solo implementation of training, MAC profiling, ONNX export, and LLM compile benchmarks',
    },
    metrics: [
      { label: { zh: 'LLM 推論加速', en: 'LLM speedup' }, value: '1.85×', accent: true },
      { label: { zh: '中位數延遲', en: 'Median latency' }, value: '0.542 s' },
      { label: { zh: 'CIFAR-10 準確率', en: 'Test accuracy' }, value: '92.93%' },
    ],
    whatBuilt: {
      zh: '針對資源受限環境的 AI 部署需求完成兩階段實作：首先在 CIFAR-10 上微調僅 2.24M 參數的 MobileNetV2，透過 TorchProfile 量測 306M MACs 計算量並輸出 ONNX 計算圖驗證重載一致性；接著針對 Llama-3.2-1B-Instruct 導入 Static KV-Cache 與 PyTorch 2.x torch.compile（Triton 後端），量化比較 10 輪推論的首次編譯暖機與穩態延遲下降幅度。',
      en: 'A two-part edge inference study: first fine-tuning MobileNetV2 (2.24M params, 306M MACs) on CIFAR-10 to 92.93% accuracy with ONNX/Netron graph verification; second accelerating Llama-3.2-1B-Instruct with Static KV-Cache and Triton-backed torch.compile, cutting median latency from 1.001 s to 0.542 s.',
    },
    pao: {
      problem: {
        zh: '邊緣裝置同時受限於算力、記憶體頻寬與 Python 動態圖派發開銷，推論延遲難以達標。',
        en: 'Edge devices face tight compute/memory budgets and Python eager-dispatch latency overhead.',
      },
      approach: {
        zh: '微調 2.24M 參數 MobileNetV2 並驗證 ONNX 匯出；對 Llama-3.2-1B 導入 Static KV-Cache 與 torch.compile。',
        en: 'Fine-tuned 2.24M-param MobileNetV2 to ONNX and compiled Llama-3.2-1B with Static KV-Cache & Triton.',
      },
      outcome: {
        zh: '視覺模型在 306M MACs 達 92.93% 準確率；LLM 穩態推論中位數由 1.001 s 降至 0.542 s（1.85×）。',
        en: 'Reached 92.93% accuracy in 306M MACs and cut LLM median latency from 1.001 s to 0.542 s (1.85×).',
      },
    },
    tradeoffs: [
      {
        problem: {
          zh: '動態 KV-Cache 每步重新配置記憶體，導致 Triton 算子融合受阻且延遲波動劇烈。',
          en: 'Dynamic KV-Cache reallocation breaks kernel fusion and creates jittery decode latencies.',
        },
        decision: {
          zh: '改採 Static KV-Cache 固定張量形狀並搭配 torch.compile，將穩態延遲壓至 0.542 s。',
          en: 'Locked tensor shapes with Static KV-Cache + torch.compile, bringing steady latency to 0.542 s.',
        },
      },
      {
        problem: {
          zh: '首次編譯暖機（Run 1）耗時高達 23.27 s，容易誤判真實線上推論效益。',
          en: 'First-run compilation warmup takes 23.27 s, obscuring steady-state serving speed.',
        },
        decision: {
          zh: '分離暖機與穩態 9 輪量測，並驗證 ONNX 重載前後推論零誤差 drift。',
          en: 'Isolated warmup from steady-state runs and verified zero drift across ONNX reload.',
        },
      },
    ],
    pipeline: [
      { step: '01 / MODEL', title: 'MobileNetV2 / Llama', detail: '2.24M · 1B params' },
      { step: '02 / PROFILE', title: 'TorchProfile & ONNX', detail: '306M MACs verified' },
      { step: '03 / COMPILE', title: 'torch.compile + Triton', detail: 'Static KV-Cache', accent: true },
      { step: '04 / BENCH', title: '1.85× Faster', detail: '0.542 s median' },
    ],
    myRole: {
      zh: [
        '建置固定種子的 PyTorch 訓練與驗證管線，於 20 個 Epoch 收斂至 92.93%（峰值 93.21%）。',
        '以 TorchProfile 剖析模型參數（2,236,682）與推論 MACs（306,186,464），完成 ONNX 匯出、Netron 結構檢視與零誤差重載驗證。',
        '整合 Static KV-Cache 與 torch.compile，分離 Run 1 編譯開銷（23.27 s）與穩態推論速度（中位數 0.542 s，最快 0.289 s）。',
      ],
      en: [
        'Built a deterministic PyTorch training pipeline converging at 92.93% (93.21% peak) over 20 epochs.',
        'Profiled exact parameter count and MACs with TorchProfile, exporting to ONNX and verifying identical post-load accuracy.',
        'Configured Static KV-Cache and torch.compile (Triton 3.8), isolating Run 1 warmup (23.27 s) from steady-state gains (0.542 s median).',
      ],
    },
    methods: [
      {
        layer: { zh: '輕量視覺模型', en: 'Vision backbone' },
        tech: 'PyTorch, MobileNetV2, TorchProfile',
        detail: {
          zh: '調整分類頭與 224×224 輸入前處理，在 306M MACs 預算下達成 92.93% 測試準確率。',
          en: 'Adapted classifier and 224×224 pipeline to reach 92.93% accuracy within 306M MACs.',
        },
      },
      {
        layer: { zh: '模型匯出驗證', en: 'Graph export' },
        tech: 'ONNX IR, onnxscript, Netron',
        detail: {
          zh: '匯出標準 ONNX 計算圖確認算子拓樸，並驗證重載後推論精度一致。',
          en: 'Exported portable ONNX graph, inspected in Netron, and confirmed zero accuracy drift.',
        },
      },
      {
        layer: { zh: 'LLM 圖編譯', en: 'LLM compilation' },
        tech: 'Llama-3.2-1B-Instruct, torch.compile, Triton 3.8, Static KV-Cache',
        detail: {
          zh: '消除動態記憶體重配與 Python 派發開銷，中位數推論時間由 1.001 s 降至 0.542 s。',
          en: 'Fused kernels and fixed KV-cache allocation, lowering median latency from 1.001 s to 0.542 s.',
        },
      },
    ],
    chart: {
      type: 'edgeai-dual',
      cardPreview: true,
      title: {
        zh: 'Llama-3.2-1B 推論延遲與 MobileNetV2 訓練收斂',
        en: 'Llama-3.2-1B latency & MobileNetV2 convergence',
      },
      caption: {
        zh: '數值擷取自實驗 Notebook 實測記錄，可切換檢視 LLM 穩態延遲（1.001 s → 0.542 s）或 MobileNetV2 20 輪收斂曲線。',
        en: 'Recorded notebook telemetry; toggle tabs to compare LLM steady-state runs (1.001 s → 0.542 s) or 20-epoch accuracy.',
      },
      data: {
        epochs: [
          88.56, 90.56, 91.46, 91.63, 92.43, 91.89, 91.76, 92.58, 92.35, 91.62,
          91.26, 92.91, 92.19, 93.21, 92.40, 92.55, 93.17, 92.74, 92.53, 92.93,
        ],
        eagerRuns: [2.408, 1.011, 1.239, 2.146, 0.594, 0.474, 0.541, 0.656, 0.990, 1.066],
        compiledRuns: [23.270, 0.415, 0.485, 0.548, 0.868, 0.655, 0.536, 0.828, 0.428, 0.289],
        eagerMedian: 1.001,
        compiledMedian: 0.542,
        speedup: 1.85,
      },
    },
  },

  {
    id: 'muscimi-senior-game',
    category: 'iot',
    featured: true,
    status: 'published',
    year: '2023',
    domainLabel: {
      zh: '軟硬體互動',
      en: 'Hardware HCI',
    },
    title: {
      zh: '肌促MI：年長者健促無線體感音樂遊戲',
      en: 'MuscIMI: Wireless Senior Fitness Rhythm Game',
    },
    oneLiner: {
      zh: '結合無線九軸體感握把與懷舊音樂遊戲，協助長者在娛樂中訓練肌力與反應，獲成大工設 Best of the Best。',
      en: 'A wireless 9-axis motion controller and rhythm game encouraging senior strength and cognitive exercise. Won NCKU ID Best of the Best.',
    },
    roleShort: {
      zh: '獨立負責 Unity 遊戲程式、Arduino 韌體與無線感測電路設計',
      en: 'Owned all Unity software, Arduino firmware, and wireless sensor electronics',
    },
    metrics: [
      { label: { zh: '期末展榮譽', en: 'Exhibition award' }, value: 'Best of the Best', accent: true },
      { label: { zh: '姿態感測', en: 'Motion sensor' }, value: '9-Axis IMU' },
      { label: { zh: '低延遲通訊', en: 'Wireless link' }, value: 'nRF24L01 → HID' },
    ],
    whatBuilt: {
      zh: '針對年長者因骨質疏鬆與認知退化面臨的跌倒風險，打造一套以懷舊金曲卡拉 OK 為媒介的雙手負重體感音樂遊戲。長者依畫面提示完成左右搖擺、節奏晃動與上下舉動，並透過握把上的 RGB 燈條與雙側震動馬達獲得即時感官回饋。',
      en: 'Designed to reduce fall risk from osteoporosis and cognitive decline, MuscIMI pairs a weighted ergonomic controller with a classic-song rhythm game. Players respond to visual cues with tilt, shake, and lift gestures reinforced by RGB LEDs and dual-side haptic motors.',
    },
    pao: {
      problem: {
        zh: '年長者面臨肌力退化與跌倒風險，但傳統復健動作單調枯燥、難以維持練習動機。',
        en: 'Seniors face fall risks from muscle decline, yet repetitive rehab routines lack motivation.',
      },
      approach: {
        zh: '打造無線九軸體感負重握把，結合懷舊金曲卡拉 OK 節奏遊戲與雙側震動、燈效回饋。',
        en: 'Built a wireless 9-axis weighted grip paired with a classic-song rhythm game and haptic/LED cues.',
      },
      outcome: {
        zh: '實現零掉幀即時互動並於展場完成實機驗證，獲成大工業設計期末展 Best of the Best。',
        en: 'Delivered zero-drop gameplay validated live, winning NCKU ID Best of the Best.',
      },
    },
    tradeoffs: [
      {
        problem: {
          zh: '厚重 3D 列印殼體嚴重衰減 nRF24L01 2.4GHz 無線訊號，導致體感偶發斷線。',
          en: 'Thick 3D-printed enclosure walls attenuated the 2.4GHz nRF24L01 signal and dropped packets.',
        },
        decision: {
          zh: '與機構組協作縮薄對應壁厚並焊接外接天線，確保展場干擾環境下穩定連線。',
          en: 'Thinned enclosure walls and soldered an external antenna for reliable exhibition-floor link.',
        },
      },
      {
        problem: {
          zh: 'Unity 直接透過 Serial Port 讀取無線封包，容易阻塞主執行緒造成畫面掉幀卡頓。',
          en: 'Reading serial telemetry directly inside Unity stalled the main loop and dropped frames.',
        },
        decision: {
          zh: '改以 Arduino Leonardo 接收端模擬 OS 級 USB-HID 鍵盤事件，達成零掉幀即時操控。',
          en: 'Routed the receiver through an Arduino Leonardo USB-HID bridge for drop-free input.',
        },
      },
    ],
    myRole: {
      zh: [
        '包辦所有軟體與電路工程：撰寫 Arduino Nano 九軸姿態解算、燈效震動控制、nRF24L01 無線傳輸與 Unity 遊戲主程式。',
        '解決殼體遮蔽無線訊號問題：與外觀組協作縮薄外殼厚度並焊接外接天線，確保穩定連線。',
        '根除 Unity 串列讀取卡頓：改以 Arduino Leonardo 接收端模擬 USB-HID 鍵盤事件，實現零掉幀即時操控。',
      ],
      en: [
        'Owned all electrical and software development across Arduino Nano IMU sensing, RF telemetry, haptic/LED feedback, and Unity gameplay.',
        'Resolved RF attenuation through enclosure wall thinning and external antenna soldering.',
        'Eliminated Unity serial I/O frame drops by routing the wireless receiver through an Arduino Leonardo USB-HID bridge.',
      ],
    },
    methods: [
      {
        layer: { zh: '感測與回饋電路', en: 'Embedded hardware' },
        tech: 'Arduino Nano, 9-Axis IMU, Dual Haptics, RGB LED',
        detail: {
          zh: '整合姿態偵測、雙側震動與燈條回饋於可充電雙手握把機構中。',
          en: 'Integrates gesture sensing, dual haptics, and LED strips inside a rechargeable handheld grip.',
        },
      },
      {
        layer: { zh: '無線 HID 橋接', en: 'Wireless bridge' },
        tech: 'nRF24L01 RF, External Antenna, Arduino Leonardo USB-HID',
        detail: {
          zh: '將無線訊號轉為系統級鍵盤輸入送入 Unity，避免串列通訊阻塞畫面更新。',
          en: 'Converts RF packets to OS-level HID keystrokes to keep Unity frame rates smooth.',
        },
      },
      {
        layer: { zh: '人因配重協作', en: 'Ergonomics' },
        tech: '3D-Printed Split Shell, Counterweight Balance',
        detail: {
          zh: '與工業設計組反覆調整電池與配重塊位置，讓雙手握持重心自然平衡。',
          en: 'Balanced battery and counterweight placement with industrial designers for comfortable grip.',
        },
      },
    ],
    coverImage: './assets/projects/clean/muscimi-exploded.png',
    demoUrl: 'https://youtu.be/9EEdFM3YeZU',
    gallery: [
      {
        src: './assets/projects/muscimi-hardware.jpg',
        caption: {
          zh: '實體無線體感握把成品與實機展示',
          en: 'Finished wireless controller prototype',
        },
      },
      {
        src: './assets/projects/clean/muscimi-exploded.png',
        contain: true,
        caption: {
          zh: '零件爆炸圖：Arduino Nano、九軸感測器、無線模組與震動馬達配置',
          en: 'Exploded mechanical layout of internal electronics and housing',
        },
      },
    ],
  },

  {
    id: 'np-async-proxy',
    category: 'networking',
    featured: false,
    status: 'published',
    year: '2025',
    domainLabel: {
      zh: '網路系統',
      en: 'Networking',
    },
    title: {
      zh: 'Boost.Asio 非同步 HTTP/CGI 與 SOCKS4/4a 代理系統',
      en: 'Async HTTP/CGI & SOCKS4/4a Proxy in C++',
    },
    oneLiner: {
      zh: '以 C++17 與 Boost.Asio 從零實作多主機串流 CGI 伺服器及具備防火牆過濾的 SOCKS4/4a 代理伺服器。',
      en: 'Event-driven C++17 / Boost.Asio HTTP/CGI console multiplexer and SOCKS4/4a firewall proxy supporting CONNECT and BIND.',
    },
    roleShort: {
      zh: '獨立開發協定解析、非同步狀態機、防火牆規則比對與雙向資料中繼',
      en: 'Solo implementation of protocol parsers, async state machines, firewall ACLs, and bidirectional relays',
    },
    metrics: [
      { label: { zh: '實作協定', en: 'Protocols' }, value: 'HTTP · SOCKS4a', accent: true },
      { label: { zh: '代理模式', en: 'Proxy modes' }, value: 'CONNECT · BIND' },
      { label: { zh: '開發語言', en: 'Language' }, value: 'C++17 / Asio' },
    ],
    whatBuilt: {
      zh: '從底層 Socket 與非同步 I/O 出發，以 C++17 和 Boost.Asio 建構兩套網路服務：其一為支援多台遠端 Batch Shell 同步串流的 HTTP/1.1 與 CGI 伺服器；其二為完整支援 CONNECT 主動代理、BIND 被動反向連線（Active FTP）與 socks.conf 萬用字元防火牆規則的 SOCKS4/4a 代理伺服器。',
      en: 'Built two production-style C++17 / Boost.Asio servers from scratch: an async HTTP/1.1 & CGI server streaming up to five simultaneous remote shell sessions, and a SOCKS4/4a proxy supporting CONNECT, passive BIND (active FTP), remote DNS resolution, and wildcard firewall rules.',
    },
    myRole: {
      zh: [
        '設計非同步事件驅動連線架構（async_read_until / async_write 與 shared_ptr 生命週期控管），處理併發連線與跨平台換行解析。',
        '實作 SOCKS4/4a 二進位封包解析與 0.0.0.x 遠端網域解析，並即時比對 socks.conf 執行允許／拒絕決策。',
        '建置雙向全雙工非同步中繼與 BIND 兩段式回覆交握，並以 fork() 隔離個別工作階段。',
      ],
      en: [
        'Architected non-blocking Boost.Asio sessions with shared_ptr lifetime safety and cross-platform HTTP header parsing.',
        'Implemented binary SOCKS4/4a framing, remote domain resolution, and real-time socks.conf ACL enforcement.',
        'Built bidirectional full-duplex relays, two-phase BIND handshakes, and fork() process isolation.',
      ],
    },
    methods: [
      {
        layer: { zh: 'HTTP / CGI 引擎', en: 'HTTP / CGI' },
        tech: 'C++17, Boost.Asio, common_console.hpp',
        detail: {
          zh: '共用非同步串流核心，讓 Linux POSIX CGI 與 Windows 獨立伺服器行為一致。',
          en: 'Shared async engine driving both Linux CGI workers and standalone Windows server.',
        },
      },
      {
        layer: { zh: 'SOCKS4/4a 核心', en: 'SOCKS4/4a core' },
        tech: 'Binary Framing, CONNECT & Passive BIND, Async DNS',
        detail: {
          zh: '完整支援直接 IP 與遠端網域解析，以及 Active FTP 所需反向通道交握。',
          en: 'Supports IPv4, SOCKS4a domain resolution, and two-stage BIND reverse channels.',
        },
      },
      {
        layer: { zh: '防火牆與隔離', en: 'Firewall & isolation' },
        tech: 'socks.conf Wildcard ACL, fork(), SIGCHLD',
        detail: {
          zh: '依指令型態與網段規則過濾連線並輸出稽核紀錄，同時妥善回收子行程。',
          en: 'Filters connections by command and IP wildcards with audit logs and clean child reaping.',
        },
      },
    ],
    chart: {
      type: 'np-protocol',
      cardPreview: true,
      title: {
        zh: 'SOCKS4/4a 與非同步 HTTP/CGI 封包控制流程',
        en: 'SOCKS4/4a & async HTTP/CGI packet flow',
      },
      caption: {
        zh: '可切換檢視 CONNECT、BIND 反向連線與 HTTP/CGI 多重遠端主機串流架構。',
        en: 'Switch modes to inspect CONNECT, BIND reverse channel, and HTTP/CGI multiplexing paths.',
      },
    },
  },

  {
    id: 'social-computing-study',
    category: 'ai-hci',
    featured: false,
    status: 'published',
    year: '2026',
    domainLabel: {
      zh: '社群運算',
      en: 'Social Computing',
    },
    title: {
      zh: '跨社群平台留言互動控制實驗系統',
      en: 'Multi-Platform Social Computing Study Testbed',
    },
    oneLiner: {
      zh: '復刻 Threads、Facebook 與 Dcard 雙流四套可控靜態實驗介面，自動化記錄受試者跨條件互動資料。',
      en: 'Controlled static web testbed replicating Threads, Facebook, and dual Dcard feeds across 24 study flows with automated telemetry.',
    },
    roleShort: {
      zh: '建置 4 平台 24 組可控靜態原型、DOM 點擊攔截腳本與自動預填問卷回傳',
      en: 'Built 24 controlled platform prototypes, DOM interception hooks, and pre-filled telemetry routing',
    },
    metrics: [
      { label: { zh: '模擬平台數', en: 'Platforms' }, value: '4 Systems', accent: true },
      { label: { zh: '可控實驗路徑', en: 'Study flows' }, value: '24 Flows' },
      { label: { zh: '資料回收', en: 'Telemetry' }, value: 'Auto Pre-fill' },
    ],
    whatBuilt: {
      zh: '真實社群平台受演算法浮動與新留言干擾，難以進行嚴謹控制實驗。本系統固化 Threads、Facebook、Dcard 演算法流與看板流四套高擬真介面，結合 2 階段與 3 種留言呈現變因，讓受試者在自然瀏覽情境下完成閱讀與回覆，並自動將實驗條件帶入紀錄表單。',
      en: 'To eliminate algorithmic drift in social computing experiments, this testbed freezes four realistic platform UIs (Threads, Facebook, Dcard Algo, Dcard Board) across 2 phases and 3 comment framing conditions, routing participant interactions straight into pre-filled survey records.',
    },
    myRole: {
      zh: [
        '整理並串接 4 大平台 × 2 階段 × 3 留言條件共 24 組可控實驗流程。',
        '撰寫 DOM 選擇器攔截腳本，在保留原平台視覺還原度下可靠導向查看留言與回覆頁面。',
        '整合 Google Forms 參數自動映射，避免受試者手動填錯系統與變因代號。',
      ],
      en: [
        'Structured 24 controlled experimental flows across four major social interfaces.',
        'Wrote resilient DOM selector hooks to intercept feed and reply interactions without breaking native layout.',
        'Automated Google Forms query parameter pre-filling to eliminate manual condition coding errors.',
      ],
    },
    methods: [
      {
        layer: { zh: '實驗設計', en: 'Study matrix' },
        tech: '4 Platforms × 2 Parts × 3 Comment Conditions',
        detail: {
          zh: '分離平台介面差異與留言刺激變因，支援嚴謹組間比較。',
          en: 'Separates platform affordances from comment treatments for clean comparison.',
        },
      },
      {
        layer: { zh: 'DOM 路由攔截', en: 'DOM hooks' },
        tech: 'Vanilla JS Selector Binding',
        detail: {
          zh: '動態監聽並接管指定貼文、留言檢視與新增留言按鈕流轉。',
          en: 'Reliably binds navigation transitions onto captured platform DOM snapshots.',
        },
      },
      {
        layer: { zh: '問卷遙測', en: 'Telemetry' },
        tech: 'Parameterized Google Form URLs',
        detail: {
          zh: '自動填入 System Type、Comment Type 與留言內容欄位。',
          en: 'Encodes platform, treatment, and response content automatically.',
        },
      },
    ],
    chart: {
      type: 'social-matrix',
      cardPreview: true,
      title: {
        zh: '4 平台 × 2 階段 × 3 變因控制實驗架構',
        en: '4-platform × 2-phase × 3-treatment study architecture',
      },
      caption: {
        zh: '涵蓋 24 組可控互動路徑並統一輸出結構化實驗紀錄。',
        en: 'Spans 24 controlled paths funneling into standardized telemetry records.',
      },
    },
  },

  {
    id: 'segment-search-ui',
    category: 'ai-hci',
    featured: false,
    status: 'active',
    year: '2026',
    domainLabel: {
      zh: 'AI 介面 · 持續更新',
      en: 'AI UI · Active',
    },
    title: {
      zh: '語意段落檢索與立場分析工作台',
      en: 'Segment Search & Stance Workbench',
    },
    oneLiner: {
      zh: '串接語意檢索後端的 Express 代理與雙欄立場介面，即時調整評論權重並對照正反論點。',
      en: 'Express CORS proxy and dual-stance frontend for tuning comment weights and inspecting supporting vs. opposing arguments.',
    },
    roleShort: {
      zh: '開發 Express 代理與逾時保護、雙欄立場視覺化介面與權重即時調控',
      en: 'Built Express proxy, timeout handling, dual-stance layout, and live weight tuning UI',
    },
    metrics: [
      { label: { zh: '權重調控', en: 'Weight sweep' }, value: '0.0 → 1.0', accent: true },
      { label: { zh: '資料集預設', en: 'Datasets' }, value: 'nurse · EMI' },
      { label: { zh: '逾時保護', en: 'Timeout guard' }, value: '30 s Abort' },
    ],
    whatBuilt: {
      zh: '為協助快速測試語意檢索與立場重排後端，建置 Node.js/Express 代理伺服器處理 CORS 與 30 秒長推論逾時，並在前端提供主機連線探測、資料集切換、0.0 至 1.0 評論權重滑桿，以及去重排序後的「贊成」與「相反／其他」雙欄結果對照。',
      en: 'Built to iterate rapidly on semantic retrieval and stance reranking APIs, pairing a Node.js/Express CORS proxy with host health probes, dataset presets, continuous comment-weight sliders, and deduplicated supporting vs. opposing result columns.',
    },
    myRole: {
      zh: [
        '實作 Express 中介代理（/api/ping 與 /api/segment_search），統一主機正規化與 30 秒 AbortController 保護。',
        '設計響應式雙欄立場介面，支援一鍵預設查詢、動態訴求篩選與權重即時調整。',
        '預留模組化 API 契約，後續同步另一台電腦的新版後端即可直接擴充。',
      ],
      en: [
        'Engineered Express proxy endpoints with host normalization and 30-second timeout protection.',
        'Designed the responsive dual-stance UI with presets, demand filters, and real-time weight controls.',
        'Structured around a modular API contract ready for upcoming backend updates.',
      ],
    },
    methods: [
      {
        layer: { zh: '代理層', en: 'Proxy layer' },
        tech: 'Node.js, Express 4.19, AbortController',
        detail: {
          zh: '轉發查詢至本機或遠端 GPU 伺服器並提供 3 秒輕量連線檢查。',
          en: 'Proxies requests to local or remote GPU servers with 3-second ping checks.',
        },
      },
      {
        layer: { zh: '參數與分流介面', en: 'Stance UI' },
        tech: 'Vanilla JS, Dual-Column Deduplication & Ranking',
        detail: {
          zh: '即時掃描純語意至重評論權重並以分數色階呈現正反觀點。',
          en: 'Sweeps semantic-to-comment weighting and separates deduplicated stances.',
        },
      },
    ],
    chart: {
      type: 'search-pipeline',
      cardPreview: true,
      title: {
        zh: 'Express 代理與雙立場分流管線',
        en: 'Express proxy & dual-stance pipeline',
      },
      caption: {
        zh: '目前為持續迭代版本，後續將同步新版後端數據。',
        en: 'Active v1 iteration; updated benchmark figures will plug in as synced.',
      },
    },
  },

  {
    id: 'flexi-art-kit',
    category: 'design',
    featured: false,
    status: 'published',
    year: '2024',
    domainLabel: {
      zh: '工業設計',
      en: 'Industrial Design',
    },
    title: {
      zh: '繪繪好手 FLEXI-ART：特教精細動作繪畫套組',
      en: 'FLEXI-ART: Special Ed Fine-Motor Art Kit',
    },
    oneLiner: {
      zh: '將特教職能治療轉化為三款分級繪畫機構教具，並與臺南協進國小完成三場實地驗證，獲畢展最佳創意獎。',
      en: 'Modular occupational-therapy art tools validated across 3 elementary special-ed workshops. Won Best Creative Award.',
    },
    roleShort: {
      zh: '主導三款分級教具機構設計、3D 建模、實體原型製作與國小場域測試迭代',
      en: 'Led mechanism design, 3D CAD modeling, prototyping, and classroom validation',
    },
    metrics: [
      { label: { zh: '畢展獎項', en: 'Award' }, value: '最佳創意獎', accent: true },
      { label: { zh: '實地驗證', en: 'Field trials' }, value: '3 Workshops' },
      { label: { zh: '分級機構', en: 'Tools' }, value: '3 Graded Kits' },
    ],
    whatBuilt: {
      zh: '針對國小特教班精細動作訓練備課沉重的痛點，將捏握施力、插棒對位與旋蓋動作轉化為壓壓錘（色沙）、對對章（印章）與轉轉筆三款分級教具，搭配刀模引導畫紙讓學童在創作中完成手部訓練。',
      en: 'Translates three occupational-therapy fine-motor exercises (pinch grip, peg insertion, cap rotation) into graded art instruments paired with die-cut drawing sheets, reducing prep load for special education teachers.',
    },
    myRole: {
      zh: [
        '設計壓壓錘（雙段捏握）、對對章（三段對位）與轉轉筆（大小旋蓋）完整內部機構。',
        '完成 3D CAD 建模、公差配合與安全實體打樣，確保色沙出料與組裝穩定。',
        '赴臺南協進國小參與三場實地工作坊，依師生操作回饋迭代握持結構。',
      ],
      en: [
        'Engineered graded mechanisms across squeeze sand-dispenser, peg stamps, and rotary pen.',
        'Completed 3D CAD, tolerance fitting, and functional physical prototypes.',
        'Co-ran three field workshops at Sie-Jin Elementary School to refine ergonomics.',
      ],
    },
    methods: [
      {
        layer: { zh: '場域與臨床依據', en: 'Field research' },
        tech: 'IEP 課綱, 職能治療訪談, 協進國小 3 場工作坊',
        detail: {
          zh: '對齊動作發展指標與教師備課流程，讓模組可依學生能力自由組合。',
          en: 'Aligned difficulty tiers with motor development scales and IEP classroom workflows.',
        },
      },
      {
        layer: { zh: '機構與模型製作', en: 'Prototyping' },
        tech: '3D CAD, Multi-Part Tolerance Fitting, Die-Cut Sheets',
        detail: {
          zh: '以可替換機構支援多階難度並整合色沙與蠟筆雙媒材創作。',
          en: 'Interchangeable parts scale difficulty while supporting sand and crayon creation.',
        },
      },
    ],
    coverImage: './assets/projects/flexi-art-scene.jpg',
    gallery: [
      {
        src: './assets/projects/flexi-art-scene.jpg',
        caption: {
          zh: '特教現場引導學童實測繪畫教具',
          en: 'Classroom workshop testing with special-ed teacher and student',
        },
      },
      {
        src: './assets/projects/clean/flexi-art-kit.jpg',
        contain: true,
        caption: {
          zh: 'FLEXI-ART 完整教具收納盒與引導畫紙原型',
          en: 'Complete modular storage kit and guided drawing sheets',
        },
      },
    ],
  },

  {
    id: 'tainan-road-safety',
    category: 'ai-hci',
    featured: false,
    status: 'published',
    year: '2024',
    domainLabel: {
      zh: '資料庫 · GIS',
      en: 'Database & GIS',
    },
    title: {
      zh: '一路好走：臺南行人道路安全導航系統',
      en: 'SafeWalk Tainan: Road Safety GIS App',
    },
    oneLiner: {
      zh: '整合臺南四項交通開放資料與即時路口 CCTV，建置 PostgreSQL 空間資料庫與 Leaflet 行人友善地圖。',
      en: 'Full-stack GIS routing app fusing four Tainan open datasets and live CCTV feeds via PostgreSQL, Django, Docker, and Leaflet.',
    },
    roleShort: {
      zh: '負責 PostgreSQL ER/Schema 設計、TWD97 至 WGS84 座標統一清洗與 Leaflet 前端開發',
      en: 'Designed PostgreSQL schema, TWD97→WGS84 geospatial ETL, and Leaflet frontend',
    },
    metrics: [
      { label: { zh: '整合開放資料', en: 'Open datasets' }, value: '4 Streams', accent: true },
      { label: { zh: '座標統一', en: 'Projection ETL' }, value: 'TWD97 → WGS84' },
      { label: { zh: '部署架構', en: 'Deployment' }, value: 'Docker · Nginx' },
    ],
    whatBuilt: {
      zh: '針對臺南行人交通安全需求，開發結合事故傷亡熱區、人行道範圍、路燈分布與即時政府路口 CCTV 影像的地圖導航系統，協助使用者規劃更安全的步行路線。',
      en: 'Overlays municipal traffic accident records, sidewalk polygons, streetlights, and live intersection CCTV feeds onto turn-by-turn pedestrian routing in Tainan.',
    },
    myRole: {
      zh: [
        '設計正規化 PostgreSQL ER Model，拆分 SIDEWALK 與多節點 SIDEWALK_POINT 外鍵關聯。',
        '撰寫資料清洗與座標轉換流程，將 TWD97 投影座標統一轉為 WGS84 對齊所有圖層。',
        '開發 Leaflet.js 互動地圖介面，整合路線導航、危險路段標示與即時影像視窗。',
      ],
      en: [
        'Designed normalized PostgreSQL tables decomposing multi-point sidewalks via foreign keys.',
        'Cleaned four municipal datasets and converted TWD97 coordinates into unified WGS84.',
        'Built the Leaflet.js UI with toggleable hazard layers, routing, and live CCTV modals.',
      ],
    },
    methods: [
      {
        layer: { zh: '空間資料管線', en: 'Geospatial ETL' },
        tech: 'Tainan Open Data, TWD97 → WGS84',
        detail: {
          zh: '統一交通事故、人行道、路燈與 CCTV 四種異質資料與座標系。',
          en: 'Aligns four municipal feeds into a consistent WGS84 coordinate system.',
        },
      },
      {
        layer: { zh: '後端與容器維運', en: 'Backend & ops' },
        tech: 'PostgreSQL, Django, Gunicorn, Nginx, Docker',
        detail: {
          zh: '容器化部署於 Ubuntu 雲端主機，提供穩定的 API 與地圖查詢。',
          en: 'Containerized behind Nginx and Gunicorn on Ubuntu cloud server.',
        },
      },
    ],
    coverImage: './assets/projects/clean/road-safety-ui.jpg',
    demoUrl: 'https://www.youtube.com/watch?v=tZqNsZdQCG4',
    gallery: [
      {
        src: './assets/projects/clean/road-safety-ui.jpg',
        caption: {
          zh: '成功大學至成大醫院路徑規劃與四項路況圖層切換實測畫面',
          en: 'Live Leaflet routing interface with selectable safety layers',
        },
      },
    ],
  },

  {
    id: 'rninet-bullet-signal',
    category: 'design',
    featured: false,
    status: 'published',
    year: '2024',
    domainLabel: {
      zh: '工業設計 · DFM',
      en: 'ID & Mold DFM',
    },
    title: {
      zh: 'BMW R nineT 子彈方向燈與模具開發',
      en: 'BMW R nineT Bullet Turn Signal & Mold DFM',
    },
    oneLiner: {
      zh: '獨立完成復古機車改裝子彈方向燈之曲面建模、四件式內部機構與公母模拔模量產驗證。',
      en: 'Solo aftermarket turn-signal surfacing, 4-part internal assembly, and injection-mold draft-angle DFM validation.',
    },
    roleShort: {
      zh: '個人獨立完成競品調查、造型建模、四件式組裝權衡與公母模拔模驗證',
      en: 'Solo benchmarking, precision CAD surfacing, assembly trade-offs, and mold draft analysis',
    },
    metrics: [
      { label: { zh: '精密尺寸', en: 'Dimensions' }, value: '58 × 30.6 mm', accent: true },
      { label: { zh: '內部結構', en: 'Assembly' }, value: '4 Parts' },
      { label: { zh: '量產檢驗', en: 'DFM check' }, value: 'Core / Cavity' },
    ],
    whatBuilt: {
      zh: '為 BMW R nineT 設計兼具復古子彈比例與流線科技感的改裝方向燈，並完整納入量產製造條件：涵蓋燈殼、反射面、PCB 與外殼四件式配置、組裝工法比較以及公母模拔模斜度檢驗。',
      en: 'An aftermarket bullet turn signal designed for BMW R nineT that carries industrial surfacing all the way into manufacturing readiness, validating parting lines, ejector paths, and draft angles across all four parts.',
    },
    myRole: {
      zh: [
        '調查歐日競品規格、材質與專利，界定 58.0 × 30.6 × 47.0 mm 造型尺寸。',
        '以功能方塊圖與組裝樹先行排除干涉風險，並比較螺絲、滴膠與熱熔三種組裝方案。',
        '完成燈殼與外殼分模線設計及完整拔模角度分析，確保無倒勾順利脫模。',
      ],
      en: [
        'Benchmarked European and Japanese competitors across pricing, materials, and patents.',
        'Mapped assembly constraints up front and evaluated screw, adhesive, and heat-stake joining.',
        'Defined parting lines and verified draft angles for undercut-free mold ejection.',
      ],
    },
    methods: [
      {
        layer: { zh: '曲面與機構', en: 'CAD surfacing' },
        tech: '3D Surface & Solid CAD, 4-Part Stack',
        detail: {
          zh: '精準容納光學反射面、LED PCB 與鎖固螺紋於精巧子彈輪廓內。',
          en: 'Packs reflector optics, PCB clearance, and mounting threads into a 58 mm envelope.',
        },
      },
      {
        layer: { zh: '模具量產驗證', en: 'Mold DFM' },
        tech: 'Parting Line, Ejector Path, Draft Angle Analysis',
        detail: {
          zh: '檢驗公母模拔模方向與接觸面，確保零件可量產與組裝。',
          en: 'Validates core/cavity separation and draft angles across molded surfaces.',
        },
      },
    ],
    coverImage: './assets/projects/clean/rninet-render.jpg',
    gallery: [
      {
        src: './assets/projects/clean/rninet-render.jpg',
        caption: {
          zh: '3D 渲染、三視圖尺寸與 BMW R nineT 實車比例配置',
          en: '3D render, dimensional drawings, and bike fitment',
        },
      },
      {
        src: './assets/projects/clean/rninet-mold.jpg',
        contain: true,
        caption: {
          zh: '燈殼公母模分模線規劃與拔模頂出結構分析',
          en: 'Parting-line layout and mold draft ejection analysis',
        },
      },
    ],
  },

  {
    id: 'trans-reflection',
    category: 'ai-hci',
    featured: false,
    status: 'published',
    year: '2025',
    domainLabel: {
      zh: 'AI 網頁應用',
      en: 'AI Web App',
    },
    title: {
      zh: 'Trans-Reflection：語音時間軸逐字稿工作台',
      en: 'Trans-Reflection: Timestamped ASR Workbench',
    },
    oneLiner: {
      zh: '整合 WhisperX 精準時間軸轉錄與 LLM 自動校對結構化，加速訪談與會議逐字稿整理。',
      en: 'Combines WhisperX timestamped speech recognition with LLM proofreading and structured synthesis inside a clean web workspace.',
    },
    roleShort: {
      zh: '獨立完成全端網頁開發、WhisperX 管線整合與 LLM 校對介面設計',
      en: 'Solo full-stack development, WhisperX pipeline integration, and LLM review UI',
    },
    metrics: [
      { label: { zh: '語音對齊', en: 'ASR engine' }, value: 'WhisperX', accent: true },
      { label: { zh: '文本整理', en: 'Refinement' }, value: 'LLM Structured' },
      { label: { zh: '開發期程', en: 'Timeline' }, value: '2025.07–08' },
    ],
    whatBuilt: {
      zh: '為改善原始語音轉文字斷句雜亂、難以直接分析的問題，開發基於網頁的逐字稿整理工作台，結合 WhisperX 精確時間戳轉錄與大型語言模型自動校對與重點分段，讓訪談與研究紀錄能快速檢閱。',
      en: 'A web workbench pairing WhisperX forced-alignment timestamps with automated LLM proofreading and structural organization so interview recordings turn into clean, reviewable notes.',
    },
    myRole: {
      zh: [
        '串接 WhisperX 強制時間軸對齊，保留每段發言與音訊位置的精確對應。',
        '設計 LLM 校對與段落歸納流程，在不改變原意下修正口語斷句與錯字。',
        '打造任務清單與時間軸分欄檢視介面，降低訪談逐字稿校對的認知負擔。',
      ],
      en: [
        'Integrated WhisperX timestamped transcription linked directly to playback time.',
        'Designed LLM proofreading and structural summarization workflows.',
        'Built a focused split-pane task and transcript review interface.',
      ],
    },
    methods: [
      {
        layer: { zh: '語音辨識', en: 'ASR pipeline' },
        tech: 'WhisperX, Forced Timestamp Alignment',
        detail: {
          zh: '產出精確至秒的段落時間軸，方便對照原始錄音核實內容。',
          en: 'Generates segment-accurate timestamps for rapid audio verification.',
        },
      },
      {
        layer: { zh: 'LLM 校對與介面', en: 'LLM & UI' },
        tech: 'LLM Structuring, Web Workbench UI',
        detail: {
          zh: '將長篇口語轉錄整理為重點摘要與時間戳條目。',
          en: 'Transforms raw speech transcripts into structured summaries and indexed notes.',
        },
      },
    ],
    coverImage: './assets/projects/trans-reflection-ui.jpg',
    gallery: [
      {
        src: './assets/projects/trans-reflection-ui.jpg',
        contain: true,
        caption: {
          zh: 'Trans-Reflection 任務清單、音訊時間軸與 LLM 結構化摘要介面',
          en: 'Task sidebar, audio timeline, and LLM-structured summary view',
        },
      },
    ],
  },

  {
    id: 'memory-storage-profiling',
    category: 'os-memory',
    featured: false,
    status: 'published',
    year: '2026',
    domainLabel: {
      zh: '記憶體與儲存系統',
      en: 'Memory & Storage',
    },
    title: {
      zh: '記憶體階層剖析與 LLM Offloading 實驗集',
      en: 'Memory Hierarchy Profiling & LLM Offloading Suite',
    },
    oneLiner: {
      zh: 'NYCU 記憶體與儲存系統課程實作：涵蓋 FIO 儲存基準測試、Valgrind / PyTorch Profiler 與 LLM Offloading。',
      en: 'NYCU Memory & Storage Systems labs covering FIO benchmarking, Valgrind/PyTorch Profiler, and LLM offloading.',
    },
    roleShort: {
      zh: '獨立完成 3 份實驗實作、效能剖析與階層瓶頸報告（FIO 100 / Profiler 85 / Offloading 100）',
      en: 'Solo implementation of 3 labs and profiling reports (FIO 100 / Profiler 85 / Offloading 100)',
    },
    metrics: [
      { label: { zh: 'FIO 實驗分數', en: 'FIO Lab' }, value: '100 / 100', accent: true },
      { label: { zh: 'LLM Offloading', en: 'LLM Offloading' }, value: '100 / 100' },
      { label: { zh: 'Profiler 分析', en: 'Profiler Lab' }, value: '85 / 100' },
    ],
    whatBuilt: {
      zh: '涵蓋 NYCU 114 下「記憶體與儲存系統」三項核心實驗：透過 FIO 量測不同 Block Size、Queue Depth 與讀寫模式的儲存吞吐與尾延遲；使用 Valgrind 與 PyTorch Profiler 追蹤記憶體配置、Leak 與算子瓶頸；最後針對受限顯存場景實作 LLM Offloading 並分析記憶體階層搬移成本。',
      en: 'Three graded labs from NYCU Memory and Storage Systems: FIO benchmarking across block sizes and queue depths; memory profiling with Valgrind and PyTorch Profiler; and LLM offloading analysis across the memory hierarchy.',
    },
    pao: {
      problem: {
        zh: '現代 AI 與 I/O 密集負載經常受制於記憶體容量、快取未命中與儲存層尾延遲，僅看平均耗時無法定位根因。',
        en: 'Modern AI and I/O workloads bottleneck on memory capacity, cache misses, and storage tail latency.',
      },
      approach: {
        zh: '以 FIO 建立儲存基準、用 Valgrind 與 PyTorch Profiler 逐層排查配置熱點，並針對受限 VRAM 實測 LLM Offloading 策略。',
        en: 'Benchmarked storage via FIO, traced allocations with Valgrind & PyTorch Profiler, and evaluated LLM offloading.',
      },
      outcome: {
        zh: '三份實驗於 E3 全數高分通過（FIO 100、Valgrind/Profiler 85、LLM Offloading 100）。',
        en: 'Scored 100/100 on FIO, 85/100 on Valgrind/PyTorch Profiler, and 100/100 on LLM Offloading.',
      },
    },
    tradeoffs: [
      {
        problem: {
          zh: '高併發儲存測試若混用快取 I/O，量測結果會被作業系統 Page Cache 失真。',
          en: 'Buffered I/O contaminates raw device measurements with OS page cache hits.',
        },
        decision: {
          zh: '統一控制 FIO direct I/O、queue depth 與隨機/循序存取型態，分離裝置真實頻寬與快取效應。',
          en: 'Controlled direct I/O, queue depth, and access patterns in FIO to isolate true device behavior.',
        },
      },
      {
        problem: {
          zh: '大型語言模型超出單卡 VRAM 後，直接 offloading 會導致頻寬瓶頸與顯著延遲上升。',
          en: 'Naive LLM offloading past VRAM capacity shifts the bottleneck directly onto host-device bandwidth.',
        },
        decision: {
          zh: '透過記憶體階層分析與算子級 Profiler 拆解權重搬移與計算比例，整理容量與延遲的權衡曲線。',
          en: 'Mapped weight transfer vs. compute ratios across the hierarchy to quantify latency trade-offs.',
        },
      },
    ],
    pipeline: [
      { step: '01 / I/O BENCH', title: 'FIO Storage Suite', detail: 'Score: 100 / 100' },
      { step: '02 / TRACE', title: 'Valgrind & PyTorch', detail: 'Memory & Op Profiling' },
      { step: '03 / OFFLOAD', title: 'LLM Hierarchy Lab', detail: 'VRAM ↔ Host RAM', accent: true },
      { step: '04 / REPORT', title: 'Bottleneck Matrix', detail: 'Score: 100 / 100' },
    ],
    myRole: {
      zh: [
        '獨立完成 FIO 儲存基準測試與 I/O 堆疊分析（100 / 100）。',
        '以 Valgrind 與 PyTorch Profiler 排查記憶體使用與效能熱點（85 / 100）。',
        '完成 LLM Offloading 與記憶體階層權衡實驗（100 / 100）。',
      ],
      en: [
        'Completed FIO storage benchmarking and I/O stack analysis (100 / 100).',
        'Profiled memory behavior and hotspots via Valgrind & PyTorch Profiler (85 / 100).',
        'Executed LLM offloading and memory hierarchy experiments (100 / 100).',
      ],
    },
    methods: [
      {
        layer: { zh: '儲存基準測試', en: 'Storage benchmark' },
        tech: 'FIO (Direct I/O, Queue Depth, Random/Seq)',
        detail: {
          zh: '量測 IOPS、頻寬與尾延遲特性，完成 Assignment I（100 / 100）。',
          en: 'Measured IOPS, bandwidth, and tail latency in Assignment I (100 / 100).',
        },
      },
      {
        layer: { zh: '記憶體排查', en: 'Memory profiling' },
        tech: 'Valgrind, PyTorch Profiler',
        detail: {
          zh: '追蹤動態配置、潛在記憶體問題與模型算子耗時熱點（85 / 100）。',
          en: 'Traced allocations, leaks, and operator runtime hotspots (85 / 100).',
        },
      },
      {
        layer: { zh: 'LLM 階層調度', en: 'LLM offloading' },
        tech: 'Memory Hierarchy, Offloading Analysis',
        detail: {
          zh: '分析跨層搬移成本與受限 VRAM 推論策略（100 / 100）。',
          en: 'Analyzed cross-tier transfer costs under constrained VRAM (100 / 100).',
        },
      },
    ],
  },

  {
    id: 'os-kernel-assignments',
    category: 'os-memory',
    featured: false,
    status: 'published',
    year: '2025',
    domainLabel: {
      zh: '作業系統',
      en: 'Operating Systems',
    },
    title: {
      zh: '作業系統底層實驗集（Assignments I–III）',
      en: 'Operating System Labs (Assignments I–III)',
    },
    oneLiner: {
      zh: 'NYCU 作業系統核心課程三項實作：涵蓋 Process/中斷、記憶體管理、裝置與區塊層及虛擬檔案系統（VFS）。',
      en: 'Three NYCU Operating System labs spanning processes/interrupts, memory management, block layers, and VFS.',
    },
    roleShort: {
      zh: '獨立完成三項作業系統核心實驗實作與系統驗證',
      en: 'Solo completion of three core operating system lab assignments',
    },
    metrics: [
      { label: { zh: '完成實驗數', en: 'Assignments' }, value: '3 Labs', accent: true },
      { label: { zh: '涵蓋層級', en: 'Kernel layers' }, value: 'Proc · Mem · VFS' },
      { label: { zh: '學期課程', en: 'Course' }, value: '1141.535503' },
    ],
    whatBuilt: {
      zh: '修習 NYCU 114 上「作業系統（535503）」所完成的三項底層實驗（HW1–HW3），對齊課程主軸：Process 與中斷機制、虛擬記憶體管理、裝置與區塊 I/O 層，以及虛擬檔案系統（VFS）。',
      en: 'Three core assignments completed in NYCU Operating System (1141.535503), covering process & interrupt handling, memory management, device/block layers, and the Virtual File System (VFS).',
    },
    pao: {
      problem: {
        zh: '高階應用程式效能與穩定性高度依賴作業系統核心如何調度行程、管理分頁與抽象化儲存設備。',
        en: 'Application reliability depends directly on OS scheduling, paging, and storage abstraction.',
      },
      approach: {
        zh: '透過三份循序漸進的系統實驗，實際追蹤與修改行程控制、記憶體配置與檔案系統行為。',
        en: 'Worked through three sequential kernel/systems labs covering process, memory, and VFS layers.',
      },
      outcome: {
        zh: '全數三份作業（HW1_314551168.zip、HW2、HW3）均完成實作與繳交，奠定後續儲存與網路系統排查基礎。',
        en: 'Completed and submitted all three assignments, establishing foundations for storage and networking.',
      },
    },
    myRole: {
      zh: [
        '完成 Assignment I–III（Process & Interrupts、Memory Management、Device/Block & VFS）。',
        '整理環境建置、測試與除錯流程，強化 Linux 底層系統觀察能力。',
      ],
      en: [
        'Completed Assignments I–III spanning processes, memory management, block layers, and VFS.',
        'Built reproducible debugging workflows strengthening Linux systems diagnostics.',
      ],
    },
    methods: [
      {
        layer: { zh: '行程與中斷', en: 'Process & IRQ' },
        tech: 'Linux, C, Assignment I',
        detail: {
          zh: '完成基礎行程與中斷觀察及系統實作。',
          en: 'Explored process lifecycles, context switches, and interrupt paths.',
        },
      },
      {
        layer: { zh: '記憶體管理', en: 'Memory Mgmt' },
        tech: 'Virtual Memory, Assignment II',
        detail: {
          zh: '追蹤分頁與虛擬記憶體配置機制。',
          en: 'Examined paging and virtual memory allocation behavior.',
        },
      },
      {
        layer: { zh: '裝置與 VFS', en: 'Device & VFS' },
        tech: 'Block Layer, VFS, Assignment III',
        detail: {
          zh: '探索區塊裝置層與虛擬檔案系統介面。',
          en: 'Worked with block-layer abstractions and Virtual File System interfaces.',
        },
      },
    ],
  },

  {
    id: 'pp-acceleration-lab',
    category: 'parallel',
    featured: false,
    status: 'published',
    year: '2025',
    domainLabel: {
      zh: '平行運算',
      en: 'Parallel Computing',
    },
    title: {
      zh: '平行加速實作集（SIMD / OpenMP / MPI / CUDA / OpenCL）',
      en: 'Parallel Acceleration Lab Suite (HW1–HW6)',
    },
    oneLiner: {
      zh: 'NYCU 平行程式設計 6 份完整實作：涵蓋向量化、Pthreads、圖演算法、MPI 矩陣乘法、CUDA 與 OpenCL。',
      en: 'Six NYCU Parallel Programming labs spanning SIMD, Pthreads, OpenMP graphs, MPI matmul, CUDA, and OpenCL.',
    },
    roleShort: {
      zh: '獨立完成 HW1–HW6 全部平行運算模型與 GPU Kernel 實作',
      en: 'Solo implementation of HW1–HW6 across CPU vector, multi-node, and GPU paradigms',
    },
    metrics: [
      { label: { zh: '完整作業數', en: 'Completed labs' }, value: 'HW1–HW6', accent: true },
      { label: { zh: '加速技術棧', en: 'Paradigms' }, value: 'SIMD · MPI · GPU' },
      { label: { zh: 'GPU 模型', en: 'GPU APIs' }, value: 'CUDA + OpenCL' },
    ],
    whatBuilt: {
      zh: '完整覆蓋現代異質平行運算光譜：HW1 SIMD 向量化（`vectorOP.cpp`）、HW2 Pthreads 平行蒙地卡羅與 Mandelbrot 負載平衡、HW3 OpenMP 稀疏共軛梯度/BFS/PageRank、HW4 MPI 分散式運算與矩陣乘法、HW5 CUDA 多版本演進核心（`kernel1–4.cu`）、以及 HW6 OpenCL 跨平台核心（`host_fe.c` / `kernel.cl`）。',
      en: 'Covers the full parallel computing stack: HW1 SIMD vectorization, HW2 Pthreads load balancing, HW3 OpenMP CG/BFS/PageRank, HW4 MPI communication & matmul, HW5 CUDA kernels (1–4), and HW6 OpenCL cross-platform execution.',
    },
    pao: {
      problem: {
        zh: '不同計算型態（密集矩陣、不規則圖遍歷、分散式節點）需要對應完全不同的平行化模型與記憶體策略。',
        en: 'Compute-bound, graph, and distributed workloads each require distinct parallelization models.',
      },
      approach: {
        zh: '依序實作 SIMD、Pthreads、OpenMP、MPI、CUDA 與 OpenCL 六組作業，系統性練習同步、通訊與負載平衡。',
        en: 'Implemented six labs spanning SIMD, Pthreads, OpenMP, MPI, CUDA, and OpenCL.',
      },
      outcome: {
        zh: '完成 HW1–HW6 全數實作與繳交，為期末 24.53× CUDA 共軛梯度求解器奠定堅實基礎。',
        en: 'Completed all six labs cleanly, directly feeding into the 24.53× CUDA CG final project.',
      },
    },
    pipeline: [
      { step: '01 / CPU VEC', title: 'SIMD & Pthreads', detail: 'HW1–HW2' },
      { step: '02 / SHARED MEM', title: 'OpenMP Graphs', detail: 'HW3 CG · BFS · PR' },
      { step: '03 / CLUSTER', title: 'MPI Collectives', detail: 'HW4 Reduce · Matmul' },
      { step: '04 / GPU', title: 'CUDA & OpenCL', detail: 'HW5–HW6 Kernels', accent: true },
    ],
    myRole: {
      zh: [
        'HW1–HW2：實作 SIMD 遮罩向量化與 Pthreads 多執行緒 Mandelbrot 動態排程。',
        'HW3–HW4：完成 OpenMP 圖演算法平行化，以及多種 MPI 通訊策略（Reduce / Gather / Non-blocking / One-sided）與矩陣乘法。',
        'HW5–HW6：撰寫四階段優化 CUDA Kernel 與跨平台 OpenCL 主機/核心程式。',
      ],
      en: [
        'HW1–HW2: Implemented masked SIMD vector ops and Pthreads Mandelbrot scheduling.',
        'HW3–HW4: Parallelized CG/BFS/PageRank with OpenMP and built MPI collectives & matmul.',
        'HW5–HW6: Iterated four CUDA kernels and a portable OpenCL host/kernel implementation.',
      ],
    },
    methods: [
      {
        layer: { zh: '向量與多執行緒', en: 'SIMD & Threads' },
        tech: 'vectorOP.cpp, Pthreads, Mandelbrot',
        detail: {
          zh: '練習指令級平行與靜態/動態執行緒負載平衡。',
          en: 'Practiced instruction-level parallelism and thread load balancing.',
        },
      },
      {
        layer: { zh: 'OpenMP 與 MPI', en: 'OpenMP & MPI' },
        tech: 'BFS, PageRank, CG, MPI Collectives, Matmul',
        detail: {
          zh: '比較阻塞、非阻塞、樹狀歸約與單邊通訊效能差異。',
          en: 'Compared blocking, non-blocking, tree reduction, and one-sided MPI paths.',
        },
      },
      {
        layer: { zh: 'GPU 異質計算', en: 'CUDA & OpenCL' },
        tech: 'kernel1–4.cu, host_fe.c, kernel.cl',
        detail: {
          zh: '掌握 CUDA 記憶體配置優化與 OpenCL 跨裝置執行模型。',
          en: 'Built progressive CUDA memory optimizations and portable OpenCL kernels.',
        },
      },
    ],
  },

  {
    id: 'np-unix-shell-rwg',
    category: 'networking',
    featured: false,
    status: 'published',
    year: '2026',
    domainLabel: {
      zh: '網路系統',
      en: 'Network Programming',
    },
    title: {
      zh: 'Unix Shell（npshell）與雙模式併發 RWG 伺服器',
      en: 'Unix Shell (npshell) & Concurrent RWG Servers',
    },
    oneLiner: {
      zh: 'NYCU 網路程式設計 Project 1–2：從管道與編號管線 Shell 到單行程併發與 Fork+SHM/FIFO IPC 遠端協作伺服器。',
      en: 'NYCU Network Programming P1–P2: custom Unix shell and dual-mode concurrent Remote Working Group servers.',
    },
    roleShort: {
      zh: '獨立完成 HW0（100 分）、Project 1 `npshell` 與 Project 2 雙架構 RWG 伺服器',
      en: 'Solo implementation of HW0 (100/100), npshell, and dual-paradigm RWG servers',
    },
    metrics: [
      { label: { zh: 'HW0 成績', en: 'HW0 Score' }, value: '100 / 100', accent: true },
      { label: { zh: '伺服器架構', en: 'Server modes' }, value: 'Single + Fork IPC' },
      { label: { zh: 'IPC 機制', en: 'IPC primitives' }, value: 'Pipe · SHM · FIFO' },
    ],
    whatBuilt: {
      zh: '依序完成 Unix 行程與網路併發基礎：HW0 分析多行程 Context Switch 交錯（100/100）；Project 1 實作支援一般 Pipe、Numbered Pipe 與環境變數管理的 `npshell`；Project 2 進一步設計兩套支援聊天與協作指令的 RWG 伺服器（單行程併發模式與多行程 Fork＋Shared Memory / FIFO IPC 模式）。',
      en: 'Progressive Unix and concurrency projects: HW0 context-switch analysis (100/100), Project 1 custom `npshell` with pipes & numbered pipes, and Project 2 Remote Working Group servers in both single-process concurrent and multi-process SHM/FIFO IPC architectures.',
    },
    pao: {
      problem: {
        zh: '多使用者同時連線執行 Shell 與跨使用者管線通訊，必須妥善處理檔案描述符洩漏、殭屍行程與 IPC 同步。',
        en: 'Multi-client remote shells demand leak-free FD handling, zombie reaping, and safe IPC.',
      },
      approach: {
        zh: '先打造穩健的 `npshell`，再分別實作單行程 `select`/併發版與多行程 `fork`＋Shared Memory/FIFO IPC 版 RWG 伺服器。',
        en: 'Built `npshell`, then delivered both single-process concurrent and fork+SHM/FIFO IPC RWG servers.',
      },
      outcome: {
        zh: 'HW0 取得滿分，Project 1–2 全數完成並銜接後續 Project 3–4 的 Boost.Asio HTTP/SOCKS 系統。',
        en: 'Earned 100/100 on HW0 and shipped P1–P2, leading cleanly into P3–P4 Boost.Asio servers.',
      },
    },
    myRole: {
      zh: [
        'HW0：完整推演三行程並發 Context Switch 輸出序列（100 / 100）。',
        'Project 1：實作 `npshell` 指令解析、Ordinary/Numbered Pipes、Stderr 重導與行程回收。',
        'Project 2：實作單行程併發與 Fork+SHM/FIFO IPC 雙模式 RWG 伺服器，支援使用者廣播與跨用戶管線。',
      ],
      en: [
        'HW0: Mapped exact three-process context switch interleavings (100 / 100).',
        'Project 1: Built `npshell` parsing, ordinary/numbered pipes, redirection, and process cleanup.',
        'Project 2: Delivered single-process and fork+SHM/FIFO IPC RWG servers with cross-user pipes.',
      ],
    },
    methods: [
      {
        layer: { zh: 'Shell 與管道', en: 'Unix shell' },
        tech: 'C++, fork, exec, pipe, waitpid, Numbered Pipes',
        detail: {
          zh: '精確控管檔案描述符生命週期與殭屍行程回收。',
          en: 'Managed file descriptor lifecycles and zombie process reaping cleanly.',
        },
      },
      {
        layer: { zh: '併發與 IPC', en: 'Concurrency & IPC' },
        tech: 'Berkeley Sockets, Shared Memory, FIFO, Signal Handling',
        detail: {
          zh: '同時實作單行程與多行程兩種經典伺服器範式並驗證行為一致。',
          en: 'Implemented and verified identical semantics across both classic server paradigms.',
        },
      },
    ],
  },

  {
    id: 'gpe-helper',
    category: 'ai-hci',
    featured: false,
    status: 'published',
    year: '2026',
    domainLabel: {
      zh: '網頁應用 · 資料分析',
      en: 'Web App · Analytics',
    },
    title: {
      zh: 'GPE 小幫手 2.0：程式檢定出題分析與快照',
      en: 'GPE Helper 2.0: Exam Analytics & Problem Snapshots',
    },
    oneLiner: {
      zh: '統計 GPE 2018 年以來歷史出題狀況、AC 率與出現頻率，支援推薦排序、收藏與題目快照瀏覽。',
      en: 'Historical GPE exam analytics (2018+) with AC-rate sorting, frequency ranking, favorites, and problem snapshots.',
    },
    roleShort: {
      zh: '維護與更新 GPE Helper 2.0 介面樣式與說明文字，整合爬蟲資料與快照檢視流程',
      en: 'Maintained GPE Helper 2.0 fork styling, copy, and historical exam analytics workflow',
    },
    metrics: [
      { label: { zh: '資料範圍', en: 'Dataset span' }, value: '2018–Present', accent: true },
      { label: { zh: '核心功能', en: 'Features' }, value: 'Rank · Snapshot' },
      { label: { zh: '技術架構', en: 'Stack' }, value: 'Python · Web UI' },
    ],
    demoUrl: 'https://gau132.github.io/gpe-helper2.0/',
    whatBuilt: {
      zh: '為幫助備考策略化練習 GPE 程式檢定，基於開源專案 setsal/GPE-Helper 維護更新 2.0 版本：整合 Python 爬蟲（pybin）與自動化腳本（update.sh）彙整 2018 年起歷次考試與 2019 年起題目資料，並於前端提供 AC 率 / OnSite 次數 / Access 次數排序、推薦度計算、本地收藏與題目快照 Modal 檢視。',
      en: 'Built on the open-source setsal/GPE-Helper repository, GPE Helper 2.0 pairs a Python crawler (`pybin` + `update.sh`) with a static analytics frontend covering GPE exams since 2018 — offering AC-rate and frequency sorting, recommendation scoring, local favorites, and problem snapshot modals.',
    },
    pao: {
      problem: {
        zh: '歷屆 GPE 考題分散在多場檢定紀錄中，備考時難以判斷高頻題型與實際難度。',
        en: 'Past GPE problems are scattered across exam sessions, making frequency and difficulty hard to gauge.',
      },
      approach: {
        zh: '透過 pybin 爬蟲與 update.sh 定期彙整歷史紀錄、分類與題目快照，搭配前端排序與推薦指標。',
        en: 'Aggregated exam records, tags, and snapshots via Python crawlers feeding a sortable web dashboard.',
      },
      outcome: {
        zh: '提供一站式歷屆考題查詢、推薦排序與快速快照預覽，並維持乾淨的介面樣式與說明。',
        en: 'Delivers one-stop historical exam lookup, frequency sorting, and instant problem snapshot previews.',
      },
    },
    myRole: {
      zh: [
        '維護 GPE Helper 2.0 分支（gau132/gpe-helper2.0），更新介面樣式與功能說明文字。',
        '整合 pybin 爬蟲管線、update.sh 更新流程與 Netlify 靜態部署架構。',
      ],
      en: [
        'Maintained the gau132/gpe-helper2.0 fork with updated styling and clearer descriptions.',
        'Integrated the pybin crawler pipeline, update.sh workflow, and Netlify static deployment.',
      ],
    },
    methods: [
      {
        layer: { zh: '資料擷取', en: 'Crawler' },
        tech: 'Python, pybin, lxml, update.sh',
        detail: {
          zh: '自動化抓取 2018+ 歷次檢定紀錄、題目統計與快照內容。',
          en: 'Automates extraction of exam history, problem statistics, and snapshots since 2018.',
        },
      },
      {
        layer: { zh: '前端與部署', en: 'Frontend & Deploy' },
        tech: 'Frontend SPA, LocalStorage, Netlify',
        detail: {
          zh: '支援多欄位排序、瀏覽器收藏與題目快照 Modal 檢視。',
          en: 'Multi-column sorting, browser favorites, and modal snapshot viewing deployed on Netlify.',
        },
      },
    ],
  },
];
