/* ==========================================================================
   Dnyaneshwari Pawale — Combined Figma AI + Mridul.design Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ------------------------------------------------------------------------
     1. SELECTED WORK 3D DECK DATA (Mridul-inspired)
     ------------------------------------------------------------------------ */
  const SELECTED_DECK = [
    { num: '01', title: 'AI Data Agent', tag: 'AI Engg · LangGraph', icon: 'fas fa-project-diagram', accent: '#b4f03b', projTitle: 'AI Data Agent (LangGraph)' },
    { num: '02', title: 'Self-Healing Pipeline', tag: 'Data Engg · Airflow', icon: 'fas fa-heartbeat', accent: '#ec4899', projTitle: 'Self-Healing Data Pipeline' },
    { num: '03', title: 'Document Copilot', tag: 'AI Engg · RAG', icon: 'fas fa-file-alt', accent: '#38bdf8', projTitle: 'Full-Stack GenAI Document Copilot' },
    { num: '04', title: 'Stock GANs + NLP', tag: 'Data Analytics · ML', icon: 'fas fa-chart-line', accent: '#a855f7', projTitle: 'Stock Prediction (GANs + Sentiment)' },
    { num: '05', title: 'Intrusion Autoencoder', tag: 'ML Engg · Deep Learning', icon: 'fas fa-shield-alt', accent: '#22d39b', projTitle: 'Network Intrusion Detection (Autoencoders)' },
    { num: '06', title: 'Travel Multi-Agent', tag: 'AI Engg · Multi-Agent', icon: 'fas fa-route', accent: '#f59e0b', projTitle: 'Travel Planning Multi-Agent System' }
  ];

  /* ------------------------------------------------------------------------
     2. ANIMATED WORKFLOWS DATA
     ------------------------------------------------------------------------ */
  const WORKFLOWS = {
    'data-agent': {
      badge: 'LANGGRAPH MULTI-AGENT',
      title: 'AI Data Agent: NL-to-SQL & ReAct ETL',
      nodes: [
        { id: 'nl', step: '01 · INPUT', title: 'NL Request', sub: 'Pydantic State', icon: 'fas fa-terminal', desc: 'Captures natural-language analytical or ingestion queries and initializes typed Pydantic state.', tags: ['Pydantic', 'FastAPI', 'StateGraph'], log: '[router] Initialized LangGraph state from natural-language prompt.' },
        { id: 'sup', step: '02 · ROUTE', title: 'Intent Router', sub: 'Supervisor Agent', icon: 'fas fa-code-branch', desc: 'Classifies intent to dispatch either to the Schema-Aware SQL Agent or the ReAct ETL Agent.', tags: ['LangGraph', 'Gemini', 'Multi-LLM'], log: '[supervisor] Routed to Schema-Aware SQL + ReAct ETL branch.' },
        { id: 'rag', step: '03 · RETRIEVE', title: 'Schema & ETL', sub: 'DDL + ReAct', icon: 'fas fa-database', desc: 'Retrieves PostgreSQL schemas or orchestrates ReAct ETL across CSV, JSON, Parquet, and APIs.', tags: ['PostgreSQL', 'Pandas', 'ReAct'], log: '[schema] Retrieved live DDL & foreign keys; verified ETL bindings.' },
        { id: 'guard', step: '04 · VERIFY', title: 'SQL Guardrails', sub: 'AST Check', icon: 'fas fa-shield-alt', desc: 'Validates generated SQL syntax, blocks mutations, and enforces read-safe execution.', tags: ['SQL Parser', 'Validation', 'Retry Loop'], log: '[guardrail] AST validation passed (read-only SELECT).' },
        { id: 'exec', step: '05 · OUTPUT', title: 'Insight Synthesis', sub: 'Postgres + Summary', icon: 'fas fa-chart-pie', desc: 'Executes query against PostgreSQL, transforms via Pandas, and synthesizes grounded insights.', tags: ['PostgreSQL', 'Pandas', 'Grounded'], log: '[exec] Query returned 142 rows in 38ms. Synthesizing summary.' }
      ]
    },
    'speech-ai': {
      badge: 'SPEECH AI · FASTAPI',
      title: 'Multilingual Clinical Pre-Screener (HI / MR / EN)',
      nodes: [
        { id: 'aud', step: '01 · CAPTURE', title: 'Patient Audio', sub: 'HI / MR / EN', icon: 'fas fa-microphone', desc: 'Streams code-mixed Hindi, Marathi, and English clinical audio from hospital intake kiosks.', tags: ['FastAPI', 'WebRTC', '16kHz PCM'], log: '[audio] Streaming 16kHz multilingual patient intake segment...' },
        { id: 'stt', step: '02 · ASR', title: 'Sarvam STT', sub: 'Benchmarked Winner', icon: 'fas fa-wave-square', desc: 'Selected over IndicWhisper & NVIDIA Riva after benchmarking WER/CER and latency on ~4-5 hrs synthetic clinical speech.', tags: ['Sarvam ASR', 'IndicWhisper', 'NVIDIA Riva'], log: '[asr] Sarvam STT transcribed code-mixed Hindi-English (210ms).' },
        { id: 'llm', step: '03 · REASON', title: 'LLM Triage', sub: 'Symptom JSON', icon: 'fas fa-notes-medical', desc: 'Extracts chief complaints, duration, and red-flag symptoms into structured clinical summaries.', tags: ['LLM Summarization', 'JSON Schema', 'NLP'], log: '[llm] Extracted 3 symptoms + duration; structured triage note ready.' },
        { id: 'tts', step: '04 · VOICE', title: 'Sarvam TTS', sub: 'Regional Reply', icon: 'fas fa-volume-up', desc: 'Synthesizes natural follow-up prompts in the patient’s preferred regional language.', tags: ['Sarvam TTS', 'Multilingual', 'Low Latency'], log: '[tts] Synthesized Marathi follow-up prompt; sent to client.' }
      ]
    },
    'self-healing': {
      badge: 'AIRFLOW · OLLAMA',
      title: 'Self-Healing Sentiment Pipeline (Zero API Cost)',
      nodes: [
        { id: 'ing', step: '01 · INGEST', title: 'Review Batch', sub: 'Airflow DAG', icon: 'fas fa-layer-group', desc: 'Scheduled Apache Airflow DAG ingests raw review batches with heterogeneous formatting.', tags: ['Apache Airflow', 'Python', 'Batch ETL'], log: '[airflow] Triggered DAG; ingested 1,250 raw review records.' },
        { id: 'det', step: '02 · DETECT', title: '5-Rule Auditor', sub: 'Anomaly Scan', icon: 'fas fa-search', desc: 'Scans for missing/empty text, wrong type, special-characters-only, over-length, and encoding noise.', tags: ['Data Quality', '5-Rule Gate', 'Pre-Inference'], log: '[audit] Flagged 64 anomalies (empty: 18, symbols: 29, long: 17).' },
        { id: 'heal', step: '03 · HEAL', title: 'Auto-Repair', sub: 'Sanitize & Fallback', icon: 'fas fa-medkit', desc: 'Repairs recoverable records and routes unrecoverable items to neutral fallback.', tags: ['Self-Healing', 'Zero Manual Ops', 'Retries'], log: '[heal] Auto-repaired 46 records; 18 routed to neutral fallback.' },
        { id: 'oll', step: '04 · INFER', title: 'LLaMA 3.2 Local', sub: 'Ollama Batched', icon: 'fas fa-microchip', desc: 'Runs batched sentiment scoring locally via Ollama with zero external API cost.', tags: ['Ollama', 'LLaMA 3.2', '$0 API Cost'], log: '[ollama] Scored 1,232 batches locally via LLaMA 3.2 (0% failure).' },
        { id: 'rep', step: '05 · REPORT', title: 'Health Report', sub: 'Metrics & Alerts', icon: 'fas fa-file-medical-alt', desc: 'Publishes automated health reports on healing rate, sentiment distribution, and confidence.', tags: ['Observability', 'Confidence', 'Report'], log: '[report] Healing rate: 98.5% | Avg confidence: 0.91 | Saved.' }
      ]
    }
  };

  /* ------------------------------------------------------------------------
     3. PROJECTS DATA (GitHub + Work Gitea)
     ------------------------------------------------------------------------ */
  const PROJECTS = [
    {
      title: 'AI Data Agent (LangGraph)',
      flagship: true, source: 'github', category: 'ai-eng', categoryLabel: 'AI Engineering', icon: 'fas fa-project-diagram',
      summary: 'Multi-agent LangGraph system with schema-aware NL-to-SQL and ReAct ETL agents for PostgreSQL, CSV, JSON, Parquet, and APIs.',
      problem: 'Teams needed to query PostgreSQL and heterogeneous ETL sources in natural language without risking unsafe SQL.',
      architecture: 'Built a LangGraph supervisor routing requests to a schema-aware NL-to-SQL pipeline and a ReAct ETL workflow with Pydantic state.',
      highlights: ['Schema-aware SQL generation with AST validation before PostgreSQL execution.', 'ReAct ETL agent handling CSV, JSON, Parquet, and REST APIs.', 'Multi-LLM support with typed Pydantic state management.'],
      tech: ['Python', 'LangGraph', 'LangChain', 'PostgreSQL', 'Gemini'],
      repo: 'https://github.com/DnyaneshwariP13/AI-Data-Agent'
    },
    {
      title: 'Self-Healing Data Pipeline',
      flagship: true, source: 'github', category: 'data-eng', categoryLabel: 'Data Engineering', icon: 'fas fa-heartbeat',
      summary: 'Airflow pipeline detecting & repairing 5 types of review-data anomalies before local LLaMA 3.2 sentiment inference via Ollama.',
      problem: 'Downstream LLM inference pipelines crash or waste compute on malformed, empty, symbol-only, or over-length records.',
      architecture: 'Engineered an Apache Airflow DAG with a 5-rule pre-inference healing gate, batched local LLaMA 3.2 scoring, and health reports.',
      highlights: ['Zero external API cost using local LLaMA 3.2 via Ollama.', 'Detects and repairs 5 data quality failure modes automatically.', 'Publishes automated health reports on healing rate and confidence.'],
      tech: ['Airflow', 'Python', 'Ollama', 'LLaMA 3.2', 'ETL'],
      repo: 'https://github.com/DnyaneshwariP13/Self-Healing-Data-Pipeline-'
    },
    {
      title: 'Full-Stack GenAI Document Copilot',
      flagship: true, source: 'github', category: 'ai-eng', categoryLabel: 'AI Engineering', icon: 'fas fa-file-alt',
      summary: 'Interactive document intelligence copilot enabling semantic search, grounded Q&A, and citation-backed summarization.',
      problem: 'Users navigating dense PDFs need verifiable, grounded answers rather than generic summaries.',
      architecture: 'Implemented document chunking, dense embeddings retrieval, and a full-stack Python interface.',
      highlights: ['End-to-end RAG ingestion and retrieval pipeline.', 'Context-grounded responses minimizing hallucinations.'],
      tech: ['Python', 'RAG', 'GenAI', 'Vector Search'],
      repo: 'https://github.com/DnyaneshwariP13/Full-stack-Gen-AI-Document-Copilot-App'
    },
    {
      title: 'Stock Prediction (GANs + Sentiment)',
      flagship: true, source: 'github', category: 'analytics', categoryLabel: 'Data Analytics', icon: 'fas fa-chart-line',
      summary: 'Hybrid predictive analytics combining Generative Adversarial Networks (GANs) with NLP sentiment analysis on financial news.',
      problem: 'Purely price-based time-series models ignore market-moving news sentiment and volatility.',
      architecture: 'Fused NLP sentiment polarity features with historical market indicators inside a GAN generator-discriminator framework.',
      highlights: ['Combines sequential GAN modeling with NLP sentiment signals.', 'Benchmarked against baseline time-series predictors.'],
      tech: ['Python', 'GANs', 'NLP Sentiment', 'Time-Series'],
      repo: 'https://github.com/DnyaneshwariP13/Stock-Price-Prediction-Using-GANs-with-Sentiment-Analysis'
    },
    {
      title: 'Network Intrusion Detection (Autoencoders)',
      flagship: true, source: 'github', category: 'ml-eng', categoryLabel: 'ML Engineering', icon: 'fas fa-shield-alt',
      summary: 'Deep learning anomaly detection model using autoencoder neural networks to identify network intrusions in real time.',
      problem: 'Traditional signature-based intrusion detection fails against novel zero-day traffic anomalies.',
      architecture: 'Trained an autoencoder on normal traffic distributions to flag high reconstruction-error anomalies as potential intrusions.',
      highlights: ['Unsupervised anomaly detection via reconstruction error.', 'Evaluated precision/recall across network traffic classes.'],
      tech: ['Python', 'Deep Learning', 'Autoencoders', 'Anomaly Detection'],
      repo: 'https://github.com/DnyaneshwariP13/Network-intrusion-Detection-using-Autoencoders'
    },
    {
      title: 'Travel Planning Multi-Agent System',
      flagship: true, source: 'github', category: 'ai-eng', categoryLabel: 'AI Engineering', icon: 'fas fa-route',
      summary: 'Collaborative multi-agent system orchestrating itinerary research, budget constraints, and personalized travel synthesis.',
      problem: 'Single-prompt travel planners hallucinate schedules and fail to balance multi-constraint budgets.',
      architecture: 'Designed specialized Python agents collaborating across destination research, scheduling, and verification.',
      highlights: ['Role-specialized agent orchestration for end-to-end itineraries.', 'Modular Python architecture extensible to external APIs.'],
      tech: ['Python', 'Multi-Agent AI', 'LLMs', 'Orchestration'],
      repo: 'https://github.com/DnyaneshwariP13/Travel-Planning-Multi-Agent-System'
    },
    {
      title: 'Multi-Agent AI Coordinator',
      flagship: false, source: 'github', category: 'ai-eng', categoryLabel: 'AI Engineering', icon: 'fas fa-users-cog',
      summary: 'Built-from-scratch Multi-Agent AI app coordinating autonomous LLM workers for writing, summarizing, reviewing, and citing.',
      problem: 'Complex editorial workflows require iterative drafting, critique, and citation verification.',
      architecture: 'Constructed an autonomous agent loop from scratch where writer, reviewer, summarizer, and citation agents hand off structured outputs.',
      highlights: ['Multi-agent coordination built from first principles.', 'Automated review & citation verification pass.'],
      tech: ['Python', 'LLMs', 'Agentic Loop', 'Prompting'],
      repo: 'https://github.com/DnyaneshwariP13/Multi-Agent-AI'
    },
    {
      title: 'RAG from Scratch',
      flagship: false, source: 'github', category: 'ai-eng', categoryLabel: 'AI Engineering', icon: 'fas fa-book-open',
      summary: 'First-principles implementation of Retrieval-Augmented Generation covering embeddings, similarity search, and prompt grounding.',
      problem: 'Understanding and benchmarking every retrieval & chunking knob without black-box abstractions.',
      architecture: 'Built step-by-step Jupyter notebooks implementing tokenization, dense embeddings, cosine similarity retrieval, and context injection.',
      highlights: ['Transparent, modular RAG internals for experimentation.', 'Clear benchmarking of chunk size vs. retrieval relevance.'],
      tech: ['Jupyter', 'Python', 'Embeddings', 'RAG'],
      repo: 'https://github.com/DnyaneshwariP13/RAG_from_Scratch'
    },
    {
      title: 'Information Retrieval (GenAI)',
      flagship: false, source: 'github', category: 'data-eng', categoryLabel: 'Data Engineering', icon: 'fas fa-search-plus',
      summary: 'Generative AI information retrieval pipeline combining semantic indexing with LLM-powered synthesis for rapid knowledge discovery.',
      problem: 'Keyword search misses semantic intent across large unstructured document collections.',
      architecture: 'Implemented vector-backed semantic retrieval paired with generative answer synthesis in Python.',
      highlights: ['Semantic retrieval outperforming exact-match keyword lookup.', 'Clean Python retrieval-and-synthesis pipeline.'],
      tech: ['Python', 'GenAI', 'Information Retrieval', 'NLP'],
      repo: 'https://github.com/DnyaneshwariP13/Information-Retrieval-System-using-GenAI'
    },
    {
      title: 'Series Analysis using NLP',
      flagship: false, source: 'github', category: 'analytics', categoryLabel: 'Data Analytics', icon: 'fas fa-chart-bar',
      summary: 'NLP-driven exploratory and thematic analytics pipeline extracting patterns, sentiment arcs, and entity trends from series scripts.',
      problem: 'Quantifying narrative structure, character dynamics, and sentiment shifts across multi-episode datasets.',
      architecture: 'Built a Jupyter/Python NLP analytics workflow for text preprocessing, topic/entity extraction, and visual trend analysis.',
      highlights: ['Quantifies narrative sentiment and entity distributions.', 'Visualizes episode-level analytical trends.'],
      tech: ['Python', 'NLP', 'Jupyter', 'Data Analytics'],
      repo: 'https://github.com/DnyaneshwariP13/Series-Analysis-using-NLP'
    },
    {
      title: 'Academic Success Classification',
      flagship: false, source: 'github', category: 'ml-eng', categoryLabel: 'ML Engineering', icon: 'fas fa-graduation-cap',
      summary: 'Supervised ML classification pipeline predicting student academic outcomes using feature engineering and model benchmarking.',
      problem: 'Early identification of at-risk students across multi-dimensional academic and demographic indicators.',
      architecture: 'Engineered features and benchmarked classification algorithms in Python with cross-validation and evaluation metrics.',
      highlights: ['Feature-importance analysis for interpretable predictions.', 'Evaluated multiple Scikit-learn classifiers.'],
      tech: ['Python', 'Scikit-learn', 'Classification', 'ML'],
      repo: 'https://github.com/DnyaneshwariP13/Academic-Success-Classification'
    },
    {
      title: 'Food Bank Management System',
      flagship: false, source: 'github', category: 'data-eng', categoryLabel: 'Data Engineering', icon: 'fas fa-database',
      summary: 'Database-backed Python system streamlining donor inventory, perishable tracking, and community distribution workflows.',
      problem: 'Manual tracking of food bank donations leads to inventory mismatches and delayed distribution.',
      architecture: 'Built a structured Python application with normalized relational database tables for inventory and allocation tracking.',
      highlights: ['End-to-end inventory and donation lifecycle tracking.', 'Normalized SQL schema supporting fast allocation lookups.'],
      tech: ['Python', 'SQL', 'Data Modeling', 'Backend'],
      repo: 'https://github.com/DnyaneshwariP13/Food-Bank-Management-System'
    }
  ];

  /* ------------------------------------------------------------------------
     4. EXPERIENCE & TECH STACK DATA
     ------------------------------------------------------------------------ */
  const EXPERIENCE = [
    {
      role: 'AI Engineer',
      company: 'AI India Innovations',
      location: 'Pune, India',
      period: 'Sep 2026 – Present',
      current: true,
      bullets: [
        'Benchmarked IndicWhisper, NVIDIA Riva ASR, and Sarvam ASR on WER/CER, latency, and code-mixed speech (Hindi, Marathi, English); generated ~4–5 hrs synthetic clinical speech and built a FastAPI hospital pre-screener (Sarvam STT/TTS + LLM summarization).',
        'Engineered a Warehouse Digital Twin & Robot Fleet Optimization system using Python and OpenUSD, alongside a robotics Pick-and-Place simulation for cycle-time and routing analysis.',
        'Built a role-scoped (RBAC) multi-story Data Visualisation Dashboard studio with an embedded AI Copilot Q&A (TypeScript, React, MySQL/SQLite, Docker) and a full-stack TypeScript/Express web platform featuring multi-turn Google Gemini API chat.'
      ],
      skills: ['Sarvam ASR/TTS', 'FastAPI', 'OpenUSD & Digital Twins', 'TypeScript / Express', 'Gemini API', 'Docker & RBAC']
    },
    {
      role: 'Associate Software Engineer Intern',
      company: 'AriesView',
      location: 'Boston, MA',
      period: 'Sep 2025 – Dec 2025',
      bullets: [
        'Built AI-powered underwriting workflows using LLM-driven analysis and financial pipelines, reducing deal evaluation time by 30%.',
        'Developed REST APIs and AI inference services for real-time predictive insights.',
        'Redesigned UI/UX in Figma and built React/Recharts analytics dashboards, reducing page load time by 25%.'
      ],
      skills: ['LLM Workflows', 'React', 'Recharts', 'Figma', 'REST APIs']
    },
    {
      role: 'Software Engineer (Part Time)',
      company: 'Bright Mind Enrichment Organization',
      location: 'Houston, TX',
      period: 'Oct 2024 – Aug 2025',
      bullets: [
        'Maintained and updated the React website, resolving UI bugs and ensuring cross-device responsiveness.',
        'Published and formatted 15+ blog posts and content updates in coordination with the editorial team.'
      ],
      skills: ['React', 'Responsive UI', 'Web Engineering']
    },
    {
      role: 'Teaching Assistant Peer Tutor (Remote)',
      company: 'New York Institute of Technology',
      location: 'Manhattan, NY',
      period: 'Jan 2024 – Dec 2024',
      bullets: [
        'Tutored 30+ graduate and undergraduate students one-on-one in AI, ML, database systems, and data structures.'
      ],
      skills: ['AI / ML', 'Database Systems', 'Data Structures', 'Mentorship']
    },
    {
      role: 'Python Developer Intern',
      company: 'PHI Education Solutions',
      location: 'Mumbai, India',
      period: 'Dec 2021 – Mar 2022',
      bullets: [
        'Built a Python/Selenium RPA scraper extracting text, images, and video with automated MySQL ingestion.'
      ],
      skills: ['Python', 'Selenium', 'MySQL', 'RPA']
    },
    {
      role: 'Machine Learning Intern',
      company: 'SafeX Pay Pvt Ltd.',
      location: 'Mumbai, India',
      period: 'Jul 2021 – Dec 2021',
      bullets: [
        'Tuned an XGBoost fraud-detection model to 90% recall and integrated risk scores into a payment gateway for MFA triggers.'
      ],
      skills: ['XGBoost', 'Fraud Detection', 'Scikit-learn', 'Payment Risk']
    }
  ];

  const STACK_CATEGORIES = [
    {
      title: 'GenAI & Agentic Systems',
      items: [
        { name: 'LangGraph & LangChain', pct: 95 },
        { name: 'RAG, AI Copilots & Vector Search (Pinecone)', pct: 92 },
        { name: 'Google Gemini API, OpenAI & Ollama', pct: 94 },
        { name: 'Hugging Face & LLM Fine-Tuning', pct: 86 }
      ]
    },
    {
      title: 'ML, Speech AI & Digital Twins',
      items: [
        { name: 'Sarvam / IndicWhisper / NVIDIA Riva ASR', pct: 92 },
        { name: 'PyTorch, TensorFlow & Autoencoders/GANs', pct: 88 },
        { name: 'OpenUSD, Digital Twins & Robotics Sim', pct: 86 },
        { name: 'Scikit-learn, XGBoost & NLP', pct: 91 }
      ]
    },
    {
      title: 'Data, Backend & Full-Stack UI',
      items: [
        { name: 'Python, FastAPI, Flask & Express.js', pct: 96 },
        { name: 'Apache Airflow & ETL Pipelines', pct: 90 },
        { name: 'PostgreSQL, MySQL, SQLite & Pandas', pct: 92 },
        { name: 'React, TypeScript, Recharts & RBAC', pct: 88 }
      ]
    },
    {
      title: 'Cloud, DevOps & Languages',
      items: [
        { name: 'Azure, AWS & Docker', pct: 88 },
        { name: 'CI/CD, Azure DevOps & Git', pct: 91 },
        { name: 'SQL, Java, C/C++, C# & R', pct: 88 },
        { name: 'Selenium, Streamlit & Figma', pct: 90 }
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     5. THEME, SCROLL PROGRESS, CURSOR GLOW, POPOVER & DRAWER
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const savedTheme = localStorage.getItem('dp_theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  $('#themeIcon').className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

  $('#themeToggle').addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('dp_theme', next);
    $('#themeIcon').className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  });

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    $('#scrollProgress').style.width = `${docH > 0 ? (window.scrollY / docH) * 100 : 0}%`;
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    const glow = $('#cursorGlow');
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  }, { passive: true });

  // Let's talk popover
  const letsTalkBtn = $('#letsTalkBtn');
  const talkPopover = $('#talkPopover');
  letsTalkBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = talkPopover.classList.toggle('open');
    letsTalkBtn.setAttribute('aria-expanded', open);
    talkPopover.setAttribute('aria-hidden', !open);
  });
  document.addEventListener('click', (e) => {
    if (!talkPopover.contains(e.target) && e.target !== letsTalkBtn) {
      talkPopover.classList.remove('open');
      letsTalkBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Interactive Navbar Glide Pill + Scroll Spy
  const navLinksWrap = $('#navLinks');
  const navGlidePill = $('#navGlidePill');
  const navItems = $$('.nav-link', navLinksWrap);

  function moveGlidePill(el) {
    if (!el || !navGlidePill) return;
    navGlidePill.style.width = `${el.offsetWidth}px`;
    navGlidePill.style.transform = `translateX(${el.offsetLeft}px)`;
    navGlidePill.style.opacity = '1';
  }

  navItems.forEach((item) => {
    item.addEventListener('mouseenter', () => moveGlidePill(item));
  });
  navLinksWrap?.addEventListener('mouseleave', () => {
    const active = $('.nav-link.active', navLinksWrap);
    if (active) moveGlidePill(active);
    else if (navGlidePill) navGlidePill.style.opacity = '0';
  });

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach((a) => {
          const match = a.dataset.section === id;
          a.classList.toggle('active', match);
          if (match) moveGlidePill(a);
        });
      }
    });
  }, { threshold: 0.35 });

  ['about', 'workflows', 'projects', 'experience', 'stack'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spyObserver.observe(sec);
  });

  // Mobile Drawer
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileDrawer = $('#mobileDrawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', open);
  });
  $$('.mobile-link').forEach((l) => l.addEventListener('click', () => mobileDrawer.classList.remove('open')));

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('show'), 2500);
  }

  /* ------------------------------------------------------------------------
     6. RENDER 3D SELECTED WORK DECK
     ------------------------------------------------------------------------ */
  const workDeck = $('#workDeck');
  const deckHoverLabel = $('#deckHoverLabel');
  workDeck.innerHTML = SELECTED_DECK.map((item) => `
    <button type="button" class="deck-card" style="--card-accent: ${item.accent}" data-proj="${item.projTitle}">
      <div class="deck-num">${item.num}</div>
      <div class="deck-icon"><i class="${item.icon}"></i></div>
      <div>
        <div class="deck-title">${item.title}</div>
        <div class="deck-tag">${item.tag}</div>
      </div>
    </button>
  `).join('');

  $$('.deck-card', workDeck).forEach((card, idx) => {
    const item = SELECTED_DECK[idx];
    card.addEventListener('mouseenter', () => {
      deckHoverLabel.textContent = `${item.num} · ${item.title.toUpperCase()} — ${item.tag.toUpperCase()} ↗`;
    });
    card.addEventListener('mouseleave', () => {
      deckHoverLabel.textContent = 'HOVER A CARD TO ELEVATE · CLICK FOR ARCHITECTURE';
    });
    card.addEventListener('click', () => {
      const proj = PROJECTS.find((p) => p.title === item.projTitle);
      if (proj) openModal(proj);
    });
  });

  const isoBox = $('#isoBox');
  const toggleBoxLidBtn = $('#toggleBoxLidBtn');
  if (isoBox && toggleBoxLidBtn) {
    toggleBoxLidBtn.addEventListener('click', () => {
      const closed = isoBox.classList.toggle('is-closed');
      toggleBoxLidBtn.innerHTML = closed
        ? '<i class="fas fa-box"></i> <span>Open Box</span>'
        : '<i class="fas fa-box-open"></i> <span>Close Box</span>';
    });
  }

  /* ------------------------------------------------------------------------
     7. ANIMATED WORKFLOW LAB
     ------------------------------------------------------------------------ */
  let activeWf = 'data-agent';
  let simRunning = false;
  let simTimers = [];

  function inspectNode(node, status = 'READY') {
    $('#inspectorNodeTitle').textContent = node.title;
    $('#inspectorNodeDesc').textContent = node.desc;
    $('#nodeStatusPill').textContent = status;
    $('#inspectorTags').innerHTML = node.tags.map((t) => `<span>${t}</span>`).join('');
  }

  function appendLog(text, cls = 'info') {
    const term = $('#workflowTerminal');
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    div.textContent = text;
    term.appendChild(div);
    term.scrollTop = term.scrollHeight;
  }

  function renderWorkflow(key) {
    simTimers.forEach(clearTimeout);
    simTimers = [];
    simRunning = false;
    activeWf = key;

    const wf = WORKFLOWS[key];
    $('#wfBadge').textContent = wf.badge;
    $('#wfTitle').textContent = wf.title;

    const diagram = $('#workflowDiagram');
    diagram.innerHTML = '';

    wf.nodes.forEach((node, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'wf-node';
      btn.innerHTML = `
        <div class="wf-node-icon"><i class="${node.icon}"></i></div>
        <div class="wf-node-step">${node.step}</div>
        <div class="wf-node-title">${node.title}</div>
        <div class="wf-node-sub">${node.sub}</div>
      `;
      btn.addEventListener('click', () => {
        $$('.wf-node', diagram).forEach((n) => n.classList.remove('selected'));
        btn.classList.add('selected');
        inspectNode(node, 'INSPECTED');
      });
      diagram.appendChild(btn);

      if (idx < wf.nodes.length - 1) {
        const conn = document.createElement('div');
        conn.className = 'wf-connector';
        conn.innerHTML = '<div class="wf-connector-pulse"></div>';
        diagram.appendChild(conn);
      }
    });

    inspectNode(wf.nodes[0], 'READY');
    $('#workflowTerminal').innerHTML = `<div class="term-line muted">$ loaded ${wf.badge.toLowerCase()} graph — click "Simulate Pipeline"</div>`;
  }

  $('#runWorkflowBtn').addEventListener('click', () => {
    if (simRunning) return;
    simRunning = true;
    const wf = WORKFLOWS[activeWf];
    const nodes = $$('.wf-node', $('#workflowDiagram'));
    const conns = $$('.wf-connector', $('#workflowDiagram'));

    nodes.forEach((n) => n.classList.remove('is-active', 'is-done', 'selected'));
    conns.forEach((c) => c.classList.remove('flowing'));

    $('#workflowTerminal').innerHTML = '';
    appendLog(`$ starting ${wf.title}...`, 'muted');

    let delay = 140;
    wf.nodes.forEach((node, i) => {
      simTimers.push(setTimeout(() => {
        nodes[i].classList.add('is-active');
        inspectNode(node, 'RUNNING');
        appendLog(node.log, 'info');
      }, delay));

      simTimers.push(setTimeout(() => {
        nodes[i].classList.remove('is-active');
        nodes[i].classList.add('is-done');
        if (conns[i]) conns[i].classList.add('flowing');
      }, delay + 520));

      delay += 660;
    });

    simTimers.push(setTimeout(() => {
      $('#nodeStatusPill').textContent = 'VERIFIED';
      appendLog('✓ Pipeline completed with 0 unhandled errors.', 'ok');
      simRunning = false;
    }, delay));
  });

  $$('.wf-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.wf-tab').forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderWorkflow(tab.dataset.workflow);
    });
  });
  renderWorkflow('data-agent');

  /* ------------------------------------------------------------------------
     8. PROJECTS GRID & CASE STUDY MODAL
     ------------------------------------------------------------------------ */
  let showExpandedProjects = false;

  function renderProjects(filter = 'flagship') {
    const grid = $('#projectsGrid');
    const toggleBtn = $('#toggleMoreProjectsBtn');
    let items;

    if (filter === 'flagship') {
      items = showExpandedProjects ? PROJECTS : PROJECTS.filter((p) => p.flagship);
      toggleBtn.style.display = 'inline-flex';
      toggleBtn.innerHTML = showExpandedProjects
        ? '<i class="fas fa-minus-circle"></i> <span>Show Flagship Only (6)</span>'
        : '<i class="fas fa-plus-circle"></i> <span>Explore More Projects (+6)</span>';
    } else {
      items = PROJECTS.filter((p) => p.category === filter);
      toggleBtn.style.display = 'none';
    }

    grid.innerHTML = items.map((p) => `
      <article class="project-card">
        <div class="project-card-top">
          <div class="project-badge-icon"><i class="${p.icon}"></i></div>
          <div class="project-top-links">
            <span class="src-badge src-gh">${p.categoryLabel}</span>
          </div>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.summary}</p>
        <div class="project-tech">${p.tech.slice(0, 4).map((t) => `<span>${t}</span>`).join('')}</div>
        <div class="project-actions">
          <button type="button" class="btn btn-sm btn-glass open-case-btn" data-title="${p.title}">
            <i class="fas fa-layer-group"></i> Architecture
          </button>
          <a href="${p.repo}" target="_blank" rel="noopener" class="btn btn-sm btn-outline">
            Repo <i class="fas fa-external-link-alt"></i>
          </a>
        </div>
      </article>
    `).join('');

    $$('.open-case-btn', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const proj = PROJECTS.find((item) => item.title === btn.dataset.title);
        if (proj) openModal(proj);
      });
    });
  }

  $('#toggleMoreProjectsBtn').addEventListener('click', () => {
    showExpandedProjects = !showExpandedProjects;
    renderProjects('flagship');
  });

  $$('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      $$('.filter-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      renderProjects(pill.dataset.filter);
    });
  });
  renderProjects('flagship');

  const modal = $('#projectModal');
  function openModal(p) {
    const badge = $('#modalSourceBadge');
    badge.className = `src-badge ${p.source === 'github' ? 'src-gh' : 'src-gt'}`;
    badge.textContent = p.source === 'github' ? 'GitHub' : 'Applied AI';
    $('#modalCategoryTag').textContent = p.categoryLabel;
    $('#modalTitle').textContent = p.title;
    $('#modalSummary').textContent = p.summary;
    $('#modalProblem').textContent = p.problem;
    $('#modalArchitecture').textContent = p.architecture;
    $('#modalHighlights').innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    $('#modalTech').innerHTML = p.tech.map((t) => `<span>${t}</span>`).join('');
    const repoLink = $('#modalRepoLink');
    if (p.repo) {
      repoLink.href = p.repo;
      repoLink.style.display = 'inline-flex';
    } else {
      repoLink.style.display = 'none';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  /* ------------------------------------------------------------------------
     9. ALTERNATING EXPERIENCE TIMELINE & RÉSUMÉ OVERLAY
     ------------------------------------------------------------------------ */
  $('#experienceTimeline').innerHTML = EXPERIENCE.map((exp, idx) => `
    <div class="tl-item ${idx % 2 === 0 ? 'left' : 'right'} reveal">
      <div class="tl-card">
        <div class="tl-head">
          <div>
            <h3 class="tl-role">${exp.role}</h3>
            <div class="tl-company">${exp.company} · ${exp.location}</div>
          </div>
          <span class="tl-date">${exp.period}</span>
        </div>
        <ul class="tl-bullets">${exp.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
        <div class="tl-pills">${exp.skills.map((s) => `<span>${s}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');

  $('#resumeRows').innerHTML = EXPERIENCE.map((exp, idx) => `
    <div class="resume-row">
      <span class="rr-num">${String(idx + 1).padStart(2, '0')}</span>
      <div>
        <strong>${exp.role}${exp.current ? '<span class="curr-badge">CURRENT</span>' : ''}</strong>
        <span>${exp.company} · ${exp.location}</span>
      </div>
      <span class="rr-date">${exp.period}</span>
    </div>
  `).join('');

  const resumeOverlay = $('#resumeOverlay');
  function closeResume() {
    resumeOverlay.classList.remove('open');
    resumeOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  $('#closeResumeBtn')?.addEventListener('click', closeResume);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeModal();
      if (resumeOverlay.classList.contains('open')) closeResume();
      talkPopover.classList.remove('open');
    }
  });

  /* ------------------------------------------------------------------------
     10. TECH STACK 2x2 ANIMATED BARS
     ------------------------------------------------------------------------ */
  $('#stackGrid').innerHTML = STACK_CATEGORIES.map((cat) => `
    <div class="stack-card reveal">
      <h3>${cat.title}</h3>
      ${cat.items.map((item) => `
        <div class="skill-bar-row">
          <div class="skill-bar-meta">
            <span>${item.name}</span>
            <span>${item.pct}%</span>
          </div>
          <div class="skill-track">
            <div class="skill-fill" data-pct="${item.pct}"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  /* ------------------------------------------------------------------------
     11. INTERSECTION OBSERVER (Reveals + Skill Bars)
     ------------------------------------------------------------------------ */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        $$('.skill-fill', entry.target).forEach((bar) => {
          bar.style.width = `${bar.dataset.pct}%`;
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach((el) => observer.observe(el));

  /* ------------------------------------------------------------------------
     12. COPY, CONTACT FORM, YEAR & NEURAL CONSTELLATION CANVAS
     ------------------------------------------------------------------------ */
  $$('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        showToast(`Copied: ${btn.dataset.copy}`);
      } catch {
        showToast(btn.dataset.copy);
      }
    });
  });

  const contactForm = $('#contactForm');
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = $('#contactSubmitBtn');
    const statusEl = $('#formStatus');
    const name = $('#senderName').value.trim();
    const email = $('#senderEmail').value.trim();
    const msg = $('#senderMessage').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=dppawale13@gmail.com&su=${subject}&body=${body}`;

    if (window.location.protocol === 'file:') {
      window.open(gmailUrl, '_blank', 'noopener');
      statusEl.innerHTML = `Opened Gmail compose in a new tab (<a href="mailto:dppawale13@gmail.com?subject=${subject}&body=${body}" style="text-decoration:underline;color:var(--lime);">or use default mail app</a>).`;
      statusEl.style.color = 'var(--cyan)';
      statusEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';
    statusEl.style.display = 'none';

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    try {
      const res = await fetch('https://formsubmit.co/ajax/dppawale13@gmail.com', {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, message: msg, _subject: `Portfolio Inquiry from ${name}`, _template: 'table' })
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) {
        throw new Error('Server busy');
      }
      contactForm.reset();
      statusEl.textContent = '✓ Message delivered to dppawale13@gmail.com!';
      statusEl.style.color = 'var(--lime)';
      statusEl.style.display = 'block';
      showToast('Message sent successfully!');
    } catch {
      clearTimeout(timer);
      statusEl.innerHTML = `Mail server is slow right now — <a href="${gmailUrl}" target="_blank" rel="noopener" style="color:var(--lime);text-decoration:underline;font-weight:600;">Send instantly via Gmail ↗</a> or <a href="mailto:dppawale13@gmail.com?subject=${subject}&body=${body}" style="color:var(--cyan);text-decoration:underline;">Mail App</a>.`;
      statusEl.style.color = 'var(--text-muted)';
      statusEl.style.display = 'block';
      showToast('Click "Send instantly via Gmail" below');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-rocket"></i> <span>Launch Message</span>';
    }
  });

  $('#yearNow').textContent = new Date().getFullYear();

  const canvas = $('#neuralCanvas');
  const ctx = canvas.getContext('2d');
  let w = 0; let h = 0;
  const mouse = { x: -999, y: -999 };
  const particles = [];
  const stars = [];
  const nebulas = [];
  const ribbons = [];
  const shootingStars = [];

  const COUNT = window.innerWidth < 768 ? 26 : 48;
  const STAR_COUNT = window.innerWidth < 768 ? 32 : 68;

  function resizeCanvas() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });

  // AI/ML Neural Constellation Nodes
  for (let i = 0; i < COUNT; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.36, vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.8 + 1.1
    });
  }

  // Astronomy Starfield
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.25 + 0.3, phase: Math.random() * Math.PI * 2
    });
  }

  // Painterly Art + Cosmic Nebula Blooms
  const nebulaColors = [
    'rgba(56, 189, 248, 0.10)',
    'rgba(168, 85, 247, 0.10)',
    'rgba(236, 72, 153, 0.08)',
    'rgba(180, 240, 59, 0.07)'
  ];
  for (let i = 0; i < 4; i++) {
    nebulas.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.16, vy: (Math.random() - 0.5) * 0.14,
      r: Math.max(w, h) * (0.24 + i * 0.04),
      color: nebulaColors[i]
    });
  }

  // Flowing Art Brushstroke / Orbital Ribbons
  for (let i = 0; i < 3; i++) {
    ribbons.push({
      yRatio: 0.25 + i * 0.25,
      amp: 45 + i * 22,
      freq: 0.0022 + i * 0.0008,
      speed: 0.0005 + i * 0.0002,
      color: i === 0 ? 'rgba(56, 189, 248, 0.09)' : i === 1 ? 'rgba(236, 72, 153, 0.08)' : 'rgba(180, 240, 59, 0.07)'
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function drawAuroraCurtain(baseY, height, colors, phaseOffset, time, isLight) {
    const grad = ctx.createLinearGradient(0, baseY - height, 0, baseY + height * 0.4);
    grad.addColorStop(0, 'transparent');
    grad.addColorStop(0.35, colors[0]);
    grad.addColorStop(0.68, colors[1]);
    grad.addColorStop(1, 'transparent');

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, baseY + height * 0.55);
    for (let x = 0; x <= w; x += 20) {
      const wave1 = Math.sin(x * 0.0028 + time * 0.0006 + phaseOffset) * 38;
      const wave2 = Math.cos(x * 0.0054 - time * 0.00042 + phaseOffset * 1.7) * 20;
      ctx.lineTo(x, baseY - height * 0.6 + wave1 + wave2);
    }
    ctx.lineTo(w, baseY + height * 0.55);
    ctx.closePath();
    ctx.globalAlpha = isLight ? 0.65 : 1;
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.restore();
  }

  function drawCanvas(time = 0) {
    ctx.clearRect(0, 0, w, h);
    const isLight = htmlEl.getAttribute('data-theme') === 'light';

    // 0. Prominent Aurora Borealis (Northern Lights - Top) & Aurora Australis (Southern Lights - Bottom)
    drawAuroraCurtain(
      h * 0.14,
      h * 0.28,
      ['rgba(34, 211, 155, 0.24)', 'rgba(56, 189, 248, 0.17)'],
      0,
      time,
      isLight
    );
    drawAuroraCurtain(
      h * 0.19,
      h * 0.20,
      ['rgba(180, 240, 59, 0.16)', 'rgba(34, 211, 155, 0.14)'],
      1.3,
      time * 1.15,
      isLight
    );
    drawAuroraCurtain(
      h * 0.85,
      h * 0.28,
      ['rgba(168, 85, 247, 0.23)', 'rgba(236, 72, 153, 0.17)'],
      2.4,
      time,
      isLight
    );
    drawAuroraCurtain(
      h * 0.80,
      h * 0.20,
      ['rgba(99, 102, 241, 0.16)', 'rgba(236, 72, 153, 0.14)'],
      3.8,
      time * 1.1,
      isLight
    );

    // 1. Art + Space: Soft drifting painterly nebula washes
    for (let i = 0; i < nebulas.length; i++) {
      const n = nebulas[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < -n.r * 0.5 || n.x > w + n.r * 0.5) n.vx *= -1;
      if (n.y < -n.r * 0.5 || n.y > h + n.r * 0.5) n.vy *= -1;
      const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
      g.addColorStop(0, n.color);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Art: Flowing organic brushstroke ribbons
    for (let r = 0; r < ribbons.length; r++) {
      const rb = ribbons[r];
      ctx.beginPath();
      for (let x = 0; x <= w; x += 28) {
        const y = h * rb.yRatio + Math.sin(x * rb.freq + time * rb.speed + r) * rb.amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = rb.color;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // 3. Astronomy: Twinkling starfield + occasional shooting star
    for (let s = 0; s < stars.length; s++) {
      const st = stars[s];
      const alpha = (isLight ? 0.12 : 0.22) + 0.28 * Math.sin(time * 0.0018 + st.phase);
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? `rgba(15, 23, 42, ${alpha})` : `rgba(244, 247, 251, ${alpha})`;
      ctx.fill();
    }

    if (!reduceMotion && Math.random() < 0.008 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * w * 0.75,
        y: Math.random() * h * 0.45,
        vx: 8 + Math.random() * 4.5,
        vy: 3.4 + Math.random() * 2.2,
        life: 1
      });
    }
    for (let k = shootingStars.length - 1; k >= 0; k--) {
      const ss = shootingStars[k];
      const tailX = ss.x - ss.vx * 14;
      const tailY = ss.y - ss.vy * 14;
      const trail = ctx.createLinearGradient(ss.x, ss.y, tailX, tailY);
      trail.addColorStop(0, isLight ? `rgba(101, 163, 13, ${ss.life * 0.95})` : `rgba(244, 247, 251, ${ss.life * 0.95})`);
      trail.addColorStop(0.35, `rgba(180, 240, 59, ${ss.life * 0.7})`);
      trail.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.moveTo(ss.x, ss.y);
      ctx.lineTo(tailX, tailY);
      ctx.strokeStyle = trail;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(ss.x, ss.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? `rgba(101, 163, 13, ${ss.life})` : `rgba(255, 255, 255, ${ss.life})`;
      ctx.fill();

      ss.x += ss.vx; ss.y += ss.vy; ss.life -= 0.02;
      if (ss.life <= 0) shootingStars.splice(k, 1);
    }

    // 4. AI & ML: Interactive neural constellation graph
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = isLight ? 'rgba(2, 132, 199, 0.45)' : 'rgba(56, 189, 248, 0.55)';
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 140) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = isLight
            ? `rgba(124, 58, 237, ${0.14 * (1 - dist / 140)})`
            : `rgba(56, 189, 248, ${0.16 * (1 - dist / 140)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (mDist < 170) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(180, 240, 59, ${0.32 * (1 - mDist / 170)})`;
        ctx.stroke();
      }
    }
    if (!reduceMotion) requestAnimationFrame(drawCanvas);
  }
  drawCanvas();
})();
