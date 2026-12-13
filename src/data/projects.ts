export type ProjectCategoryId = 'fullstack-systems' | 'ai-ml' | 'others';

export type ProjectGlyphType = 'sparkline' | 'pipeline' | 'bars' | 'matrix';

export interface ProjectItem {
  id: string;
  rank: number;
  category: ProjectCategoryId;
  categoryLabel: string;
  title: string;
  stack: string[];
  description: string;
  metric: string;
  glyph: ProjectGlyphType;
  url: string;
  buttonLabel?: string;
}

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  label: string;
  heading: string;
  subtitle: string;
}

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: 'fullstack-systems',
    label: 'Full-Stack & Systems',
    heading: '01 / FULL-STACK & SYSTEMS',
    subtitle:
      'Distributed GPU observability, DSL compilers, concurrent locking backends, streaming ingestion, and collaborative tools.',
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    heading: '02 / AI & MACHINE LEARNING',
    subtitle:
      'Critic-driven self-healing RAG, multi-agent tool runtimes, hybrid RRF search, multimodal indexing, and deep vision models.',
  },
  {
    id: 'others',
    label: 'Others',
    heading: '03 / OTHERS — COMPILERS, NETWORKING & TOOLS',
    subtitle:
      'Fingerprinting detectors, AST concept analyzers, C++ TCP socket benchmarks, scheduling tools, and desktop utilities.',
  },
];

export const PROJECTS: ProjectItem[] = [
  // =========================================================================
  // CATEGORY 1: FULL-STACK & SYSTEMS (10 PROJECTS, RANKED)
  // =========================================================================
  {
    id: 'trainpulse',
    rank: 1,
    category: 'fullstack-systems',
    categoryLabel: 'DISTRIBUTED SYSTEMS · SIGMETRICS 27',
    title: 'TrainPulse — Distributed GPU Fail-Slow Localization',
    stack: ['Python', 'PyTorch DDP', 'DeepSpeed', 'CUSUM', 'MAD'],
    description:
      'Fail-slow fault-localization pipeline for multi-node LLM training using one-sided CUSUM, MAD anomaly scores, and provenance graphs.',
    metric: '<1% overhead',
    glyph: 'sparkline',
    url: 'https://github.com/Vishal45718',
    buttonLabel: 'Overview ↗',
  },
  {
    id: 'laop-compiler',
    rank: 2,
    category: 'fullstack-systems',
    categoryLabel: 'COMPILER ENGINEERING · C++',
    title: 'LAOP — Linear Algebra DSL Compiler',
    stack: ['C++', 'Eigen', 'AST', 'Semantic Checks', 'Matrix-Chain DP'],
    description:
      'DSL compiler for linear-algebra expressions performing compile-time dimension checks and matrix-chain DP emitting optimized Eigen C++.',
    metric: 'Eigen C++ codegen',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/LAOP-compiler',
  },
  {
    id: 'seatlock',
    rank: 3,
    category: 'fullstack-systems',
    categoryLabel: 'CONCURRENCY · POSTGRESQL 16',
    title: 'SeatLock — Concurrent Seat Reservation Engine',
    stack: ['FastAPI', 'PostgreSQL 16', 'SQLAlchemy 2.0', 'Alembic', 'Docker'],
    description:
      'High-concurrency seat reservation service using SELECT ... FOR UPDATE row-level locks, TTL expiration, and idempotent retry keys.',
    metric: 'Row-level locks',
    glyph: 'bars',
    url: 'https://github.com/Vishal45718/seatlock',
  },
  {
    id: 'sonara-vinara',
    rank: 4,
    category: 'fullstack-systems',
    categoryLabel: 'STREAMING BACKEND · REDIS',
    title: 'Sonara — Music Streaming & Analytics Backend',
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'HLS', 'HMAC-SHA256'],
    description:
      'Streaming backend with HMAC-SHA256 signed HLS URLs, partitioned playback telemetry, trigram search, and Redis-cached trending endpoints.',
    metric: '370+ tests',
    glyph: 'bars',
    url: 'https://github.com/Vishal45718/Vinara',
  },
  {
    id: 'analytics-bi',
    rank: 5,
    category: 'fullstack-systems',
    categoryLabel: 'DATA PLATFORM · BULLMQ DLQ',
    title: 'Analytics-BI — Multi-User BI Platform',
    stack: ['React', 'Express', 'MongoDB GridFS', 'BullMQ', 'Socket.IO'],
    description:
      'Collaborative BI platform with RBAC, schema inference, live dashboards, and row-level Dead Letter Queue quarantine for dirty uploads.',
    metric: 'DLQ isolation',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718?tab=repositories',
    buttonLabel: 'Repos ↗',
  },
  {
    id: 'scalable-recommendation',
    rank: 6,
    category: 'fullstack-systems',
    categoryLabel: 'STREAMING & RETRIEVAL',
    title: 'Scalable Event-Driven Recommendation Backend',
    stack: ['FastAPI', 'Apache Kafka', 'FAISS', 'Redis', 'PostgreSQL'],
    description:
      'Low-latency recommendation pipeline pairing asynchronous Kafka stream ingestion with FAISS vector retrieval and a Redis feature store.',
    metric: 'FAISS ANN',
    glyph: 'sparkline',
    url: 'https://github.com/Vishal45718/Scalable_Recommendation_System',
  },
  {
    id: 'ims-inventory',
    rank: 7,
    category: 'fullstack-systems',
    categoryLabel: 'FULL-STACK · GO & NEXT.JS',
    title: 'IMS — Multi-Branch Inventory Management',
    stack: ['Go (Gin)', 'Next.js', 'MySQL', 'JWT', 'RBAC'],
    description:
      'Multi-branch inventory and order platform with JWT RBAC and MySQL triggers/stored functions enforcing transactional stock integrity.',
    metric: 'DB triggers + RBAC',
    glyph: 'matrix',
    url: 'https://github.com/Vishal45718/IMS_Full-Stack-Inventory-Management-System',
  },
  {
    id: 'codebase-cartographer',
    rank: 8,
    category: 'fullstack-systems',
    categoryLabel: 'DEV TOOLING · STATIC ANALYSIS',
    title: 'Codebase Cartographer',
    stack: ['TypeScript', 'Python', 'FastAPI', 'MongoDB'],
    description:
      'Automated repository analyzer that maps directory structure, module dependencies, and complexity metrics into interactive visual graphs.',
    metric: 'AST graph map',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/Codebase_Cartographer',
  },
  {
    id: 'astraflow',
    rank: 9,
    category: 'fullstack-systems',
    categoryLabel: 'DISTRIBUTED ORCHESTRATION',
    title: 'AstraFlow — AI Workflow Orchestrator',
    stack: ['Distributed DAGs', 'Monitoring', 'Fault Tolerance'],
    description:
      'Distributed platform for scalable AI workflow orchestration with execution monitoring, retries, and fault-tolerant scheduling.',
    metric: 'DAG recovery',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/AstraFlow',
  },
  {
    id: 'collaborative-editor',
    rank: 10,
    category: 'fullstack-systems',
    categoryLabel: 'CRDT SYNC · REAL-TIME IDE',
    title: 'Collaborative Real-Time IDE',
    stack: ['React', 'Yjs CRDT', 'WebSockets', 'Piston API'],
    description:
      'Real-time collaborative IDE with Yjs CRDT synchronization, live chat, and multi-language code execution via the Piston API.',
    metric: 'CRDT multi-lang',
    glyph: 'matrix',
    url: 'https://github.com/Vishal45718/collaborative-editor',
  },

  // =========================================================================
  // CATEGORY 2: AI / ML (7 PROJECTS, RANKED)
  // =========================================================================
  {
    id: 'self-healing-rag',
    rank: 1,
    category: 'ai-ml',
    categoryLabel: 'AGENTIC AI · LANGGRAPH',
    title: 'Self-Healing RAG — Critic-Driven Retrieval',
    stack: ['Python', 'LangGraph', 'ChromaDB', 'Sentence-Transformers'],
    description:
      'Autonomous RAG pipeline that critiques retrieval quality, reformulates weak queries, retries grounded synthesis, or abstains cleanly.',
    metric: '129 pytest',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/Self_Healing_RAG',
  },
  {
    id: 'multi-agent-orchestrator',
    rank: 2,
    category: 'ai-ml',
    categoryLabel: 'AGENTIC RUNTIME · POSTGRESQL',
    title: 'Multi-Agent Orchestration System',
    stack: ['Python', 'LangGraph', 'FastAPI', 'Celery', 'PostgreSQL'],
    description:
      'Stateful multi-agent engine with provider-neutral JSON Schema tool adapters, PostgreSQL checkpointing, and human-in-the-loop controls.',
    metric: '130+ tests',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/MultiAgentOrchestratorSystem',
  },
  {
    id: 'agentic-hybrid-rag-chatbot',
    rank: 3,
    category: 'ai-ml',
    categoryLabel: 'HYBRID SEARCH · DENSE + BM25',
    title: 'Agentic Hybrid RAG Chatbot',
    stack: ['Python', 'ChromaDB', 'BM25', 'RRF', 'Cross-Encoder'],
    description:
      'Document QA across PDF, TXT, and CSV combining dense vectors and sparse BM25 via Reciprocal Rank Fusion with cross-encoder reranking.',
    metric: 'RRF + Rerank',
    glyph: 'bars',
    url: 'https://github.com/Vishal45718/AI_powered_chatbot',
  },
  {
    id: 'dat-tutor',
    rank: 4,
    category: 'ai-ml',
    categoryLabel: 'MULTIMODAL AI · GROUNDING',
    title: 'DAT Tutor (M1–M8) — Multimodal Lecture RAG',
    stack: ['Python', 'Multimodal Ingestion', 'Hybrid Retrieval', 'Citations'],
    description:
      'Turns lecture videos and PDF slides into timestamped audio/visual evidence with hybrid retrieval, learner memory, and abstention checks.',
    metric: 'Timestamped RAG',
    glyph: 'sparkline',
    url: 'https://github.com/Vishal45718/grounded-multimodal-ai-tutor-dat',
  },
  {
    id: 'jobpilot',
    rank: 5,
    category: 'ai-ml',
    categoryLabel: 'LLM AGENTS · WEB AUTOMATION',
    title: 'JobPilot — Autonomous AI Job Assistant',
    stack: ['Next.js', 'GPT-4o', 'Browserbase', 'Stagehand', 'PostgreSQL'],
    description:
      'End-to-end job discovery and fit-scoring assistant pairing GPT-4o resume parsing with Browserbase/Stagehand company research.',
    metric: 'Browser agents',
    glyph: 'pipeline',
    url: 'https://github.com/Vishal45718/Job_Pilot',
  },
  {
    id: 'neural-image-captioning',
    rank: 6,
    category: 'ai-ml',
    categoryLabel: 'COMPUTER VISION · SEQUENCE',
    title: 'Neural Image Captioning (Xception + LSTM)',
    stack: ['Python', 'TensorFlow 2.16+', 'Keras 3', 'Xception', 'LSTM'],
    description:
      'Encoder-decoder image captioning pipeline pairing pretrained Xception visual features with an LSTM decoder trained on Flickr8k.',
    metric: 'Flickr8k CNN+LSTM',
    glyph: 'sparkline',
    url: 'https://github.com/Vishal45718/Image_Captioning_Model-',
  },
  {
    id: 'phoenix-wildfire-rescue',
    rank: 7,
    category: 'ai-ml',
    categoryLabel: 'MULTI-AGENT RL · SWARMS',
    title: 'Phoenix — Wildfire Search & Rescue',
    stack: ['Python', 'Reinforcement Learning', 'UAV Swarms'],
    description:
      'Multi-agent wildfire search-and-rescue simulation coordinating autonomous UAV swarms and ground vehicles with safety-aware RL.',
    metric: 'Safety-aware RL',
    glyph: 'matrix',
    url: 'https://github.com/Vishal45718/phoenix-multi-agent-wildfire-rescue',
  },

  // =========================================================================
  // CATEGORY 3: OTHERS — COMPILERS, ALGORITHMS, NETWORKING & TOOLS (5 PROJECTS)
  // =========================================================================
  {
    id: 'plagiarism-detection',
    rank: 1,
    category: 'others',
    categoryLabel: 'ALGORITHMS · FINGERPRINTING',
    title: 'Code Plagiarism Detection Engine',
    stack: ['C++17', 'Vanilla JS', 'MinHash', 'Winnowing'],
    description:
      'Structural code similarity detector implementing k-gram Winnowing fingerprinting, MinHash sketching, and interactive diff analysis.',
    metric: 'MinHash + Winnowing',
    glyph: 'matrix',
    url: 'https://github.com/Vishal45718/Plagarism_detection',
  },
  {
    id: 'algorithm-detective',
    rank: 2,
    category: 'others',
    categoryLabel: 'STATIC ANALYSIS · COMPLEXITY',
    title: 'Algorithm Detective',
    stack: ['JavaScript', 'Python', 'AST Analysis', 'Big-O'],
    description:
      'Source-code analyzer that detects underlying algorithms, data structures, design paradigms, and asymptotic time/space complexity.',
    metric: 'AST Big-O bounds',
    glyph: 'bars',
    url: 'https://github.com/Vishal45718/Algo_check',
  },
  {
    id: 'tcp-client-server',
    rank: 3,
    category: 'others',
    categoryLabel: 'NETWORKING · C++ SOCKETS',
    title: 'TCP Client-Server Performance Analysis',
    stack: ['C++', 'POSIX Sockets', 'TCP/IP', 'JSON'],
    description:
      'Low-level C++ TCP client-server implementation benchmarking throughput, packet behavior, and concurrency overhead under multi-client loads.',
    metric: 'POSIX benchmarks',
    glyph: 'sparkline',
    url: 'https://github.com/Vishal45718/TCP-server-client-analysis',
  },
  {
    id: 'iith-timetable',
    rank: 4,
    category: 'others',
    categoryLabel: 'SCHEDULING · CAMPUS UTILITY',
    title: 'IITH Automated Timetable Generator',
    stack: ['Python', 'HTML/CSS', 'Constraint Satisfaction'],
    description:
      'Automated academic schedule generator resolving course slots, faculty conflicts, and classroom allocations into clean HTML timetables.',
    metric: 'Zero-conflict slots',
    glyph: 'matrix',
    url: 'https://github.com/Vishal45718/IITH_Timetable',
  },
  {
    id: 'paperview-pdf',
    rank: 5,
    category: 'others',
    categoryLabel: 'DESKTOP TOOLING · PYSIDE6',
    title: 'PaperView — Desktop PDF Reader & Toolkit',
    stack: ['Python', 'PySide6', 'PyMuPDF', 'Pytest'],
    description:
      'Desktop PDF reader with fast rendering, search, annotations, and merge/split/watermark/optimize utilities in a dark UI.',
    metric: '30 tests',
    glyph: 'bars',
    url: 'https://github.com/Vishal45718/PDF_Viewer_',
  },
];
