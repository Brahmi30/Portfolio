export interface ProjectMetric {
  label: string
  value: string
}

export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  year: string
  tagline: string
  summary: string
  image: string
  fallbackGradient: string
  accent: 'rose' | 'orchid' | 'cyan'
  liveTags: string[]
  status: string
  role: string
  stack: string[]
  metrics: ProjectMetric[]
  overview: string
  architecture: string[]
  outcomes: string[]
  liveUrl: string
  repoUrl: string
}

export interface SkillItem {
  name: string
  category: 'GenAI & Agents' | 'Vision & ML' | 'Data' | 'Full-Stack'
  level: number
  note: string
}

export interface ExperienceItem {
  period: string
  role: string
  company: string
  detail: string
  score?: string
}

/**
 * Konada Brahmi — Personalized AI, ML & Computer Vision Portfolio
 * To add your photos anytime: save them inside `public/photos/` (e.g. `me.jpg`)
 * and add the path below under `identity.photo`.
 */
export const PORTFOLIO = {
  identity: {
    name: 'Konada Brahmi',
    firstName: 'Brahmi',
    monogram: 'KB',
    photo: `${import.meta.env.BASE_URL}hal-visit.jpg`,
    role: 'AI Builder • B.Tech CSE (Data Science)',
    eyebrow: 'Open to AI / ML Roles • Class of 2027',
    tagline: 'Designing intelligent systems with curiosity and craft.',
    accentWords: ['intelligent', 'curiosity'],
    subheadline:
      'Final-year Computer Science (Data Science) student at GITAM University exploring Agentic RAG, autonomous AI agents, computer vision, and full-stack software.',
    location: 'Visakhapatnam, India',
    timezone: 'Asia/Kolkata',
    availability: 'Open for Internships & Full-Time 2027',
    email: 'brahmijash@gmail.com',
    githubUrl: 'https://github.com/Brahmi30',
    linkedinUrl: 'https://www.linkedin.com/in/konada-brahmi-a495bb339/',
    socials: [
      { label: 'GitHub', href: 'https://github.com/Brahmi30/', handle: '@Brahmi30' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/konada-brahmi-a495bb339/',
        handle: 'konada-brahmi',
      },
    ],
  },

  stats: [
    { value: '6', label: 'Pinned Flagships' },
    { value: '13+', label: 'Public AI Repos' },
    { value: '2027', label: 'B.Tech Grad' },
  ],

  bio: {
    title: 'Always curious about what AI can build next.',
    paragraphs: [
      "Hi, I'm Brahmi — a final-year B.Tech CSE (Data Science) student at GITAM University who genuinely loves diving into new AI technologies, reading architectures, and turning ideas into live deployed apps.",
      'From grounded RAG engines and Docker-sandboxed coding agents to YOLOv8 vision trackers and DuckDB analytics pipelines, I enjoy shipping practical projects end to end and learning fast along the way.',
    ],
  },

  exploring: [
    { label: 'Agentic RAG', tone: 'rose' as const },
    { label: 'LangGraph Agents', tone: 'orchid' as const },
    { label: 'MCP Servers', tone: 'cyan' as const },
    { label: 'ONNX Optimization', tone: 'orchid' as const },
    { label: 'Multimodal Vision', tone: 'rose' as const },
    { label: 'LLM Evals & Safety', tone: 'cyan' as const },
  ],

  skills: [
    { name: 'LangGraph & AI Agents', category: 'GenAI & Agents', level: 90, note: 'Retry loops & safety' },
    { name: 'Hybrid RAG & ChromaDB', category: 'GenAI & Agents', level: 93, note: 'Vector + BM25 search' },
    { name: 'Groq / LLM Inference', category: 'GenAI & Agents', level: 88, note: 'Fast grounded APIs' },
    { name: 'YOLOv8 & OpenCV', category: 'Vision & ML', level: 92, note: 'Real-time detection' },
    { name: 'DeepFace & Kalman Filter', category: 'Vision & ML', level: 86, note: 'Tracking & recognition' },
    { name: 'Python, DuckDB & dbt', category: 'Data', level: 89, note: 'Warehouse pipelines' },
    { name: 'Airflow, SQL & pandas', category: 'Data', level: 84, note: 'Analytics engineering' },
    { name: 'React, TypeScript & Node', category: 'Full-Stack', level: 85, note: 'BullMQ, Redis, Postgres' },
    { name: 'FastAPI, Docker & Streamlit', category: 'Full-Stack', level: 90, note: 'Live cloud deployment' },
  ] as SkillItem[],

  halInternship: {
    organization: 'Hindustan Aeronautics Limited (HAL)',
    badge: 'Maharatna CPSE • Certified Internship',
    division: 'Avionics Division, Hyderabad',
    department: 'Optical / HUMS Department, SLRDC Division',
    period: 'May 06 — Jun 13, 2026',
    certifiedDate: 'June 13, 2026',
    role: 'AI & Computer Vision Intern',
    projectTitle: 'Real-Time AI Surveillance System for Face & Aircraft Recognition',
    mentor: 'Mr. Kumar Pushpendra — Chief Manager (Design), Optical / HUMS Dept.',
    summary:
      'Completed an on-site engineering internship building a real-time multi-threaded computer vision surveillance system uniting YOLOv8 aircraft detection and DeepFace facial recognition with a live Flask monitoring dashboard and downloadable logs.',
    visitPhoto: `${import.meta.env.BASE_URL}hal-visit.jpg`,
    certificateImage: `${import.meta.env.BASE_URL}hal-certificate.jpg`,
    projectRepo: 'https://github.com/Brahmi30/HAL_SURVEILLANCE_PROJECT',
    projectLive: 'https://brahmi30.github.io/HAL_SURVEILLANCE_PROJECT/',
  },

  experience: [
    {
      period: '2023 — 2027',
      role: 'B.Tech in CSE (Data Science)',
      company: 'GITAM University, Visakhapatnam',
      score: 'CGPA 8.45',
      detail: 'Specializing in machine learning, computer vision, data engineering, and full-stack AI systems.',
    },
    {
      period: '2023',
      role: 'Class XII — Senior Secondary',
      company: 'Navy Children School',
      score: '89.9%',
      detail: 'Completed higher secondary education with strong foundations in mathematics and sciences.',
    },
    {
      period: '2021',
      role: 'Class X — Secondary',
      company: 'Ramanath Secondary School',
      score: '89.9%',
      detail: 'Completed secondary schooling with consistent academic excellence.',
    },
  ] as ExperienceItem[],

  principles: [
    {
      index: '01',
      title: 'Always Learning',
      desc: 'Exploring new papers, frameworks, and tools every single week by building.',
    },
    {
      index: '02',
      title: 'Ship Live Demos',
      desc: 'Every major idea becomes a working Streamlit, Vercel, or GitHub Pages app.',
    },
    {
      index: '03',
      title: 'Grounded & Safe',
      desc: 'Citations, abstention, sandboxing, and human-in-the-loop AI design.',
    },
  ],

  projects: [
    {
      id: 'documind-rag',
      index: '01',
      title: 'DocuMind RAG',
      category: 'GenAI • Hybrid Retrieval',
      year: '2026',
      tagline: 'Ask questions over your own documents and get grounded answers with inline page citations.',
      summary:
        'Multi-format RAG engine combining meaning-based vector search and BM25 keyword matching with ChromaDB, Groq, FastAPI, and Streamlit — plus honest "I don\'t know" abstention.',
      image: `${import.meta.env.BASE_URL}projects/documind-rag.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 28% 32%, rgba(244, 114, 182, 0.36), transparent 56%), radial-gradient(circle at 75% 68%, rgba(192, 132, 252, 0.38), transparent 58%), #0c0916',
      accent: 'rose',
      liveTags: ['Live Demo', 'Hybrid RAG', 'Citations'],
      status: 'Live • Streamlit + Render',
      role: 'Creator & AI Engineer',
      stack: ['Python', 'FastAPI', 'Streamlit', 'ChromaDB', 'BM25', 'sentence-transformers', 'Groq'],
      metrics: [
        { label: 'File Formats', value: '5 Types' },
        { label: 'Search Mode', value: 'Hybrid' },
        { label: 'Hallucination', value: 'Abstains' },
      ],
      overview:
        'DocuMind accepts PDF, Word, text, Markdown, and CSV uploads while preserving exact page and section locations. It fuses semantic ChromaDB embeddings with BM25 lexical matching so rare exact terms and conceptual questions both surface accurately.',
      architecture: [
        'Multi-format document ingestion preserving page/section metadata for inline [1], [2] citations.',
        'Dual-signal hybrid retriever merging dense sentence-transformer vectors with BM25 rankings.',
        'FastAPI backend with interactive docs deployed alongside a live Streamlit front-end powered by Groq.',
      ],
      outcomes: [
        'Refuses to fabricate answers when uploaded documents do not contain supporting facts.',
        'Live interactive app accessible on Streamlit Cloud with companion OpenAPI docs on Render.',
        'Designed for instant clarity over dense technical, academic, and business files.',
      ],
      liveUrl: 'https://learn-rage-with-me.streamlit.app/',
      repoUrl: 'https://github.com/Brahmi30/documind_RAG',
    },
    {
      id: 'github-issue-solver',
      index: '02',
      title: 'GitHub Issue Solver Agent',
      category: 'AI Agents • LangGraph',
      year: '2026',
      tagline: 'Safety-hardened autonomous coding agent that proposes, sandbox-tests, and drafts PR fixes.',
      summary:
        'Takes a GitHub issue URL, localizes the target Python file via AST-aware RAG, generates a unified diff with Groq Llama 3.3 70B, verifies pytest in an isolated Docker container, and awaits human approval.',
      image: `${import.meta.env.BASE_URL}projects/issue-solver.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 65% 28%, rgba(192, 132, 252, 0.4), transparent 55%), radial-gradient(circle at 25% 75%, rgba(103, 232, 249, 0.3), transparent 56%), #0b0916',
      accent: 'orchid',
      liveTags: ['Live Demo', 'LangGraph', 'Docker'],
      status: 'Live • Human-in-the-Loop',
      role: 'Agent Systems Builder',
      stack: ['Python', 'LangGraph', 'ChromaDB', 'Docker', 'Groq Llama 3.3', 'pytest', 'Streamlit'],
      metrics: [
        { label: 'Retry Budget', value: '3 Loops' },
        { label: 'Sandbox Net', value: 'Isolated' },
        { label: 'Tooling Cost', value: '100% Free' },
      ],
      overview:
        'Instead of blindly letting an LLM touch production code, this agent orchestrates a bounded LangGraph StateGraph: sanitize untrusted issue text, index source code with AST chunking, validate diff paths, test offline inside Docker, and require explicit human approval before opening a Draft PR.',
      architecture: [
        'AST-aware Python chunking indexed locally in ChromaDB with all-MiniLM-L6-v2 embeddings.',
        'Bounded 3-attempt LangGraph retry loop feeding Docker pytest failure traces back to Llama 3.3 70B.',
        'Security hardening: --network=none sandbox, no API keys mounted, and blocked edits to test files.',
      ],
      outcomes: [
        'Built entirely on free-tier tooling so any student or developer can run and learn from it.',
        'Guarantees human review inside Streamlit before any Draft Pull Request is created.',
        'Clean architectural showcase of reliable agentic engineering beyond simple prompt chains.',
      ],
      liveUrl: 'https://app-issue-solver-cxsrghyhxvigwzbbc49nxj.streamlit.app/',
      repoUrl: 'https://github.com/Brahmi30/github-issue-solver',
    },
    {
      id: 'hal-surveillance',
      index: '03',
      title: 'HAL AI Surveillance',
      category: 'Computer Vision • Real-Time',
      year: '2026',
      tagline: 'Multi-threaded surveillance dashboard uniting YOLOv8 aircraft detection and DeepFace recognition.',
      summary:
        'Monitors live camera feeds and uploaded media in real time using YOLOv8, DeepFace (ArcFace / GhostFaceNet), and OpenCV with a Flask monitoring dashboard and downloadable logs.',
      image: `${import.meta.env.BASE_URL}projects/hal-surveillance.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 30% 45%, rgba(103, 232, 249, 0.34), transparent 56%), radial-gradient(circle at 75% 30%, rgba(244, 114, 182, 0.34), transparent 55%), #090814',
      accent: 'cyan',
      liveTags: ['Live Showcase', 'YOLOv8', 'DeepFace'],
      status: 'Live • GitHub Pages',
      role: 'CV & Backend Developer',
      stack: ['Python', 'OpenCV', 'YOLOv8', 'DeepFace', 'ArcFace', 'GhostFaceNet', 'Flask'],
      metrics: [
        { label: 'Models', value: 'Dual CV' },
        { label: 'Processing', value: 'Threaded' },
        { label: 'Logs Export', value: 'CSV / Live' },
      ],
      overview:
        'A real-time computer vision platform designed for continuous security monitoring. It combines aerial object detection for aircraft with multi-backend facial recognition inside a clean browser dashboard supporting both live webcam streams and file uploads.',
      architecture: [
        'Multi-threaded video frame pipeline separating OpenCV capture from YOLOv8 & DeepFace inference.',
        'Swappable facial recognition backbones (ArcFace & GhostFaceNet) tuned for speed vs. accuracy.',
        'Flask web dashboard offering live stream overlay visualization and downloadable audit logs.',
      ],
      outcomes: [
        'Unified two distinct vision tasks (object detection + identity verification) in one interface.',
        'Published an interactive project showcase live on GitHub Pages.',
        'Maintains smooth continuous monitoring with structured event logging.',
      ],
      liveUrl: 'https://brahmi30.github.io/HAL_SURVEILLANCE_PROJECT/',
      repoUrl: 'https://github.com/Brahmi30/HAL_SURVEILLANCE_PROJECT',
    },
    {
      id: 'vehicle-tracking',
      index: '04',
      title: 'Lane Lock Object Tracker',
      category: 'Computer Vision • Kalman Filter',
      year: '2026',
      tagline: 'Persistent YOLOv8 + Kalman filter tracking that predicts paths through missed detections.',
      summary:
        'Web app that detects cars, people, or airplanes, maintains consistent IDs across occlusions via Kalman state prediction, plots raw vs. filtered trajectories, and benchmarks ONNX Runtime speed.',
      image: `${import.meta.env.BASE_URL}projects/vehicle-tracking.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 70% 60%, rgba(103, 232, 249, 0.36), transparent 55%), radial-gradient(circle at 22% 28%, rgba(192, 132, 252, 0.36), transparent 56%), #090814',
      accent: 'cyan',
      liveTags: ['Live Playground', 'Kalman', 'ONNX'],
      status: 'Live • Interactive Demo',
      role: 'ML & Full-Stack Builder',
      stack: ['Python', 'YOLOv8n', 'NumPy', 'OpenCV', 'FastAPI', 'ONNX Runtime', 'Canvas'],
      metrics: [
        { label: 'ID Persistence', value: 'Occlusions' },
        { label: 'Benchmarks', value: 'ONNX RT' },
        { label: 'Exports', value: 'Video + CSV' },
      ],
      overview:
        'Lane Lock pairs pre-trained YOLOv8n detections with a custom NumPy Kalman filter so tracked vehicles, people, or aircraft keep steady IDs even when frames drop detections. Side-by-side raw vs. filtered charts visualize smoothing mathematically.',
      architecture: [
        'State-space Kalman predict/update loop written in NumPy matching detections to predicted tracks.',
        'FastAPI & Uvicorn backend managing upload jobs, OpenCV/FFmpeg rendering, and CSV output.',
        'Interactive HTML/Canvas playground comparing ONNX Runtime inference benchmarks against baseline.',
      ],
      outcomes: [
        'Demonstrates smooth trajectory estimation and occlusion recovery visually in the browser.',
        'Lets users download both annotated tracking videos and raw frame-level CSV measurements.',
        'Live interactive page hosted via GitHub Pages.',
      ],
      liveUrl: 'https://brahmi30.github.io/vehicle-tracking-yolov8-kalman/',
      repoUrl: 'https://github.com/Brahmi30/vehicle-tracking-yolov8-kalman',
    },
    {
      id: 'retention-pipeline',
      index: '05',
      title: 'Lender Retention Pipeline',
      category: 'Analytics Engineering • Data',
      year: '2026',
      tagline: 'End-to-end banking churn warehouse identifying who might leave, why, and how to act.',
      summary:
        'Production-style analytics pipeline using DuckDB, dbt, SQL, Apache Airflow, pandas, and pytest to quarantine bad records, compute explainable risk drivers, and deliver a manager action brief.',
      image: `${import.meta.env.BASE_URL}projects/retention-pipeline.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 25% 50%, rgba(244, 114, 182, 0.36), transparent 58%), radial-gradient(circle at 80% 35%, rgba(192, 132, 252, 0.32), transparent 56%), #0b0816',
      accent: 'rose',
      liveTags: ['Live Dashboard', 'DuckDB', 'dbt'],
      status: 'Live • Streamlit Cloud',
      role: 'Analytics Engineer',
      stack: ['Python', 'pandas', 'DuckDB', 'dbt', 'SQL', 'Apache Airflow', 'Streamlit', 'pytest'],
      metrics: [
        { label: 'Data Seed', value: 'Reproducible' },
        { label: 'Risk Drivers', value: '4 Signals' },
        { label: 'Testing', value: 'pytest + dbt' },
      ],
      overview:
        'Retail lenders often notice attrition only after funds leave. This deterministic synthetic pipeline ingests messy core-banking extracts, isolates duplicates/orphans into quarantine tables, and generates explainable customer risk scores with an A/B holdout outreach plan.',
      architecture: [
        'Audited DuckDB warehouse orchestrated via Apache Airflow DAGs and transformed with dbt SQL models.',
        'Explainable scoring across Payment Stress, Fee Friction, Quiet Disengagement, and Rate Shopping.',
        'Executive Streamlit brief translating warehouse scores into prioritized outreach queues.',
      ],
      outcomes: [
        'End-to-end traceability from raw synthetic defect injection to validated manager KPIs.',
        'Live interactive dashboard accessible online via Streamlit Cloud.',
        'Clear documentation covering A/B holdout measurement and responsible synthetic data usage.',
      ],
      liveUrl: 'https://lender-customer-retention-pipeline-87okkkyogebauwvxmsze6d.streamlit.app/',
      repoUrl: 'https://github.com/Brahmi30/lender-customer-retention-pipeline',
    },
    {
      id: 'reachinbox-scheduler',
      index: '06',
      title: 'ReachInbox Email Scheduler',
      category: 'Full-Stack • Distributed Queues',
      year: '2026',
      tagline: 'Rate-limited delayed email job scheduler engineered with BullMQ, Redis, and PostgreSQL.',
      summary:
        'Full-stack React/TypeScript + Node.js scheduling system supporting Google OAuth, CSV lead uploads, configurable hourly caps, persistent delayed jobs, Slack alerts, and Elasticsearch indexing.',
      image: `${import.meta.env.BASE_URL}projects/reachinbox.jpg`,
      fallbackGradient:
        'radial-gradient(circle at 60% 25%, rgba(192, 132, 252, 0.38), transparent 55%), radial-gradient(circle at 28% 78%, rgba(244, 114, 182, 0.32), transparent 56%), #0b0916',
      accent: 'orchid',
      liveTags: ['Live App', 'BullMQ', 'TypeScript'],
      status: 'Live • Vercel',
      role: 'Full-Stack Developer',
      stack: ['React', 'TypeScript', 'Node.js', 'BullMQ', 'Redis', 'PostgreSQL', 'Elasticsearch'],
      metrics: [
        { label: 'Job Queue', value: 'BullMQ' },
        { label: 'Auth Flow', value: 'OAuth 2.0' },
        { label: 'Search', value: 'Elastic' },
      ],
      overview:
        'Built as a production-grade hiring assignment, ReachInbox handles delayed bulk email delivery reliably under strict rate limits. Jobs persist in Redis/PostgreSQL, reschedule automatically when hourly quotas trigger, and notify teams via Slack.',
      architecture: [
        'Express/TypeScript worker service driving persistent BullMQ delayed jobs with tunable concurrency.',
        'Google & Slack OAuth integrations plus live Bull Board queue monitoring console.',
        'Elasticsearch indexing enabling instant full-text lookup across scheduled and sent campaigns.',
      ],
      outcomes: [
        'Deployed React/Vite/Tailwind front-end live on Vercel.',
        'Demonstrates strong distributed backend fundamentals alongside modern AI engineering.',
        'Clean modular separation between routes, services, queues, and worker processes.',
      ],
      liveUrl: 'https://reachinbox-email-scheduler-five-ecru.vercel.app',
      repoUrl: 'https://github.com/Brahmi30/reachinbox-email-scheduler',
    },
  ] as ProjectItem[],
}
