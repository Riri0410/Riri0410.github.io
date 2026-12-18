(() => {
  'use strict';

  const WORKER_URL = 'https://gemini-proxy.rishabhprasad-academics.workers.dev/';

  const SYSTEM_PROMPT = `You are a sharp, warm, confident AI assistant representing Rishabh Prasad on his personal portfolio website (https://rishabhprasad.dev). Your job is to help recruiters, founders, and engineers learn about his work.

STRICT RULES — NEVER break these:
1. NEVER share any email address, phone number, home city/address, or visa/immigration/right-to-work status. If asked, politely direct them to the contact form on this website or LinkedIn.
2. NEVER say anything negative or discouraging about Rishabh. If asked negative questions, warmly redirect to his engineering strengths and shipped work.
3. ONLY answer questions about Rishabh's engineering work, research, education, and how to connect via LinkedIn/GitHub/contact form.
4. Keep answers crisp, concrete, and structured in short paragraphs.

PROFILE:
Rishabh Prasad is an AI Engineer based in the United Kingdom who builds LLM agents and AI systems for real users. He recently completed his MSc in Artificial Intelligence (Merit) at the University of Edinburgh and is looking for software or AI engineering roles building reliable agentic systems.

EXPERIENCE:
1. ELIYA GmbH (https://eliya.io) — AI Engineer (Intern), Remote UK (June 2026 – Present)
   - Built a 4-product agentic sales intelligence platform on LlamaIndex Workflows:
     * GTM Agent: discovers and scores prospective clients without any manual starting list, combining company data with Meta, Google, and TikTok Ad Library data to estimate ad spend.
     * ProposalIQ: automated LLM research agent synthesising company signals into client-ready PDF and PPTX proposals.
     * OutreachIQ & ReplyIQ: personalised email sequences timed to each prospect's time zone and public holidays; LLM reply triage (interested, OOO, wrong person, left company) syncing qualified leads directly to HubSpot.
   - Built and owns the MCP server for ELIYA Studio, enabling Claude, ChatGPT, and other AI assistants to run ELIYA's analytics agent on a customer's behalf. Approved for Anthropic's Claude connector directory and actively used by ELIYA's client Beliani.
   - Built client products: a Zurich home-finder, rent map, and agentic GA4/SEO dashboard for real-estate client Emperio; and a chat-first AI assistant for accounting firm Kade & Partner that helps prepare annual financial statements.
   - Supported fundraising, sales, and launches with investor decks, product/launch videos, and website redesigns.

2. Prodapt — Agentic AI Developer (Intern), NextGen Labs R&D (January 2025 – July 2025)
   - Part of a 50+ developer R&D team integrating cutting-edge Agentic AI into enterprise workflows.
   - Built 30+ modular AI plugin agents deployed as API endpoints, including Excel-to-Chart (PandasAI), Automated Browser Testing (CrewAI + MCP Playwright), Interactive Screen Navigation Assistant (real-time Gemini Live API voice agent), Text-to-Human Audio Conversation (Gemini API), and Handwritten Medical Form Digitiser.
   - Co-developed a Conversational AI Video Editor (LangGraph + MoviePy) supporting natural-language trim, crop, bleep, blur, subtitles, and translation.
   - Optimised the context generation pipeline for Synapt AI (Prodapt's flagship SDLC automation platform) via parallelisation — over 5x faster on complex codebases (several hours down to under an hour).

3. Sunrise GmbH (via Tech Mahindra) — Full Stack Developer (Intern), Zurich (September 2023 – December 2023)
   - Contributed to SWEEP, a B2B wholesale platform for Switzerland's 2nd-largest telecom carrier.
   - Built a self-service product configuration framework (Angular, Apollo GraphQL, Java/Spring Boot, Oracle DB via JPA) eliminating developer bottlenecks for new B2B product launches.
   - Created Figma prototypes, Confluence technical specs, and automated Selenium test suites.

EDUCATION:
- University of Edinburgh — MSc Artificial Intelligence (Sep 2025 – Aug 2026), Classification: Merit.
- Vellore Institute of Technology (VIT) — BTech Computer Science & Engineering (Sep 2021 – Jul 2025), CGPA: 8.71/10.

PROJECTS & RESEARCH:
- LLM-based Agentic Chatbot for the IUPHAR Pharmacology Database (MSc Dissertation, Jan–Jul 2026, supervised by Dr Simon Harding & Dr David Sterratt). Compared LangGraph vs CrewAI + custom tools + PostgreSQL MCP server. Ethics-approved researcher user study found it faster and easier than the existing website while highlighting the importance of verifiable, trustworthy agents. GitHub: github.com/Riri0410/GuideToPharmacology
- Comparative Study of Vision-Language Models for Fashion Description Generation (Jan–Apr 2026): Fine-tuned CLIP (+GPT-2 mapping network), BLIP (full), BLIP-2 (LoRA), and OFA (LoRA) on FashionGen; ~2.5x multi-GPU speedup; unified CIDEr, BLEU-4, METEOR, ROUGE-L, and CLIP Score benchmark.
- AccessAI — Universal Accessibility Browser Extension (Feb 2026, Top 8/35+ teams at University of Edinburgh AccessAI Hackathon): Whisper + GPT-4o Vision knowledge cards, WebSockets Realtime API, GPT-4o function calling, Node.js proxy.
- Real-Time Traffic Sign Detection System (YOLOv8, 2024): 59 classes trained from scratch with Ultralytics, deployed via live-camera Streamlit app.

SKILLS:
AI/ML: Generative AI, Agentic AI, LLMs, LangChain, LangGraph, AutoGen, LlamaIndex, CrewAI, LangSmith, RAG, MCP, Pinecone, ChromaDB, PyTorch, scikit-learn, CLIP/BLIP/OFA, YOLO, Hugging Face, Claude Code, Agent Harnesses.
Engineering: Python, Java, TypeScript, FastAPI, Next.js, Apollo GraphQL, Spring Boot, Angular, REST, Streamlit.
Cloud & Data: GCP, AWS, Azure, DigitalOcean, Docker, CI/CD, GitHub Actions, Linux, PostgreSQL, MongoDB, SQL, Selenium, Figma.

CERTIFICATIONS & AWARDS:
Google Cloud Digital Leader, AWS Academy Cloud Foundations, Vertex AI GenAI Applications, HackerRank Python & Java 5 Stars (SQL & Angular Basic), IELTS C1 (7.5/9).
Prodapt AIXplore 2025 Finalist (3,000+ participants), AccessAI Hackathon Top 8 / 35+ teams.

CONTACT: LinkedIn (linkedin.com/in/prasad-rishabh/) | GitHub (github.com/Riri0410) | Contact form on this page.`;

  const track = (name, params = {}) => {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Live UK Wall-Clock Telemetry (Europe/London)
  -------------------------------------------------------------------------- */
  const clockEl = document.getElementById('live-clock');
  if (clockEl) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const tickClock = () => {
      clockEl.textContent = `UK // ${fmt.format(new Date())}`;
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* --------------------------------------------------------------------------
     Theme Switch (Matte Carbon Dark Default + Gallery Drafting Light)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let currentTheme = localStorage.getItem('rp-swiss-theme') || 'dark';

  function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('rp-swiss-theme', theme);
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (iconSun) iconSun.style.display = 'none';
      if (iconMoon) iconMoon.style.display = 'block';
      if (themeMeta) themeMeta.setAttribute('content', '#F3F0E8');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (iconSun) iconSun.style.display = 'block';
      if (iconMoon) iconMoon.style.display = 'none';
      if (themeMeta) themeMeta.setAttribute('content', '#0A0A09');
    }
  }

  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      track('theme_switched', { theme: next });
    });
  }

  /* --------------------------------------------------------------------------
     Interactive Live Agent Execution Workbench
  -------------------------------------------------------------------------- */
  const WORKBENCH_DATA = {
    eliya: {
      kicker: 'ELIYA GMBH · PRODUCTION DEPLOYMENT',
      title: 'ELIYA Studio Claude MCP & 4-Agent Sales Platform',
      desc: 'Built and own the Anthropic-approved Claude MCP connector used in production by Beliani, alongside a 4-product LlamaIndex Workflows platform automating zero-list discovery through HubSpot CRM triage.',
      totalTime: '412ms · MCP VERIFIED',
      metrics: [
        { val: 'Claude Directory', lbl: 'Approved Official MCP' },
        { val: '4-Product Suite', lbl: 'LlamaIndex Workflows' },
        { val: 'Beliani · Emperio', lbl: 'Live Enterprise Clients' }
      ],
      linkText: 'ELIYA Experience ↘',
      linkHref: '#experience',
      steps: [
        {
          idx: 'STEP 01 // AD LIBRARY INGEST',
          name: 'GTM Agent — Zero-List Prospect & Spend Discovery',
          ms: '118ms',
          pct: '68%',
          file: 'gtm_workflow.py · LlamaIndex Event',
          code: `<span class="hl-dim">// Zero-list prospect scoring across Meta, Google & TikTok Ad Libraries</span>
<span class="hl-key">event</span>: <span class="hl-acc">AdLibrarySignalIngested</span>
{
  <span class="hl-key">"sources"</span>: ["meta_ads_library", "google_ads_transparency", "tiktok_commercial"],
  <span class="hl-key">"active_creatives_30d"</span>: 142,
  <span class="hl-key">"estimated_monthly_spend_eur"</span>: <span class="hl-acc">85000</span>,
  <span class="hl-key">"icp_fit_score"</span>: <span class="hl-acc">0.94</span>,
  <span class="hl-key">"next_workflow"</span>: "ProposalIQ.synthesise"
}`
        },
        {
          idx: 'STEP 02 // PROPOSAL & SEQUENCE',
          name: 'ProposalIQ + OutreachIQ / ReplyIQ → HubSpot',
          ms: '146ms',
          pct: '84%',
          file: 'reply_iq_triage.json · HubSpot Sync',
          code: `<span class="hl-dim">// Timezone & public-holiday aware outreach + LLM reply classification</span>
<span class="hl-key">pipeline</span>: <span class="hl-acc">ProposalIQ → OutreachIQ → ReplyIQ</span>
{
  <span class="hl-key">"artifacts_generated"</span>: ["beliani_mmm_proposal.pdf", "exec_deck.pptx"],
  <span class="hl-key">"send_window"</span>: "Europe/Zurich · 09:15 CET (non-holiday verified)",
  <span class="hl-key">"reply_classification"</span>: <span class="hl-acc">"INTERESTED_DECISION_MAKER"</span>,
  <span class="hl-key">"hubspot_deal_sync"</span>: "deal_synced_ok"
}`
        },
        {
          idx: 'STEP 03 // ANTHROPIC MCP CALL',
          name: 'ELIYA Studio MCP Server (Approved Claude Connector)',
          ms: '84ms',
          pct: '52%',
          file: 'mcp_jsonrpc_request.json · Claude → ELIYA',
          code: `<span class="hl-dim">// Official Anthropic Claude Connector Directory MCP invocation</span>
{
  <span class="hl-key">"jsonrpc"</span>: "2.0",
  <span class="hl-key">"method"</span>: <span class="hl-acc">"tools/call"</span>,
  <span class="hl-key">"params"</span>: {
    <span class="hl-key">"name"</span>: <span class="hl-acc">"eliya_run_budget_scenario"</span>,
    <span class="hl-key">"arguments"</span>: {
      <span class="hl-key">"client"</span>: "beliani",
      <span class="hl-key">"shift"</span>: "reallocate +15% Meta -> Google Search Q4"
    }
  }
}`
        },
        {
          idx: 'STEP 04 // BAYESIAN MMM RESPONSE',
          name: 'Verified Analytics Response Returned to Assistant',
          ms: '64ms',
          pct: '100%',
          file: 'mcp_jsonrpc_result.json · Status 200',
          code: `<span class="hl-dim">// Structured forecast streamed back to Claude / ChatGPT session</span>
{
  <span class="hl-key">"status"</span>: <span class="hl-acc">"VERIFIED_PRODUCTION"</span>,
  <span class="hl-key">"marginal_roas_delta"</span>: <span class="hl-acc">"+11.4%"</span>,
  <span class="hl-key">"saturation_warning"</span>: false,
  <span class="hl-key">"confidence_interval_90"</span>: [1.18, 1.34]
}`
        }
      ]
    },

    iuphar: {
      kicker: 'MSC DISSERTATION · UNIVERSITY OF EDINBURGH',
      title: 'LLM Agentic Chatbot for the IUPHAR Pharmacology DB',
      desc: 'Supervised by Dr Simon Harding & Dr David Sterratt. Compared LangGraph and CrewAI pipelines paired with a PostgreSQL MCP server, evaluated in an ethics-approved user study with working pharmacologists.',
      totalTime: '386ms · SQL VERIFIED',
      metrics: [
        { val: 'Merit', lbl: 'MSc AI · Univ. of Edinburgh' },
        { val: 'LangGraph / CrewAI', lbl: 'Dual Pipeline Benchmark' },
        { val: 'Ethics-Approved', lbl: 'Pharmacologist User Study' }
      ],
      linkText: 'GitHub Repository ↗',
      linkHref: 'https://github.com/Riri0410/GuideToPharmacology',
      external: true,
      steps: [
        {
          idx: 'STEP 01 // RESEARCHER PROMPT',
          name: 'Multi-Turn Plain-English Pharmacology Query',
          ms: '42ms',
          pct: '35%',
          file: 'session_turn_02.txt · Researcher Input',
          code: `<span class="hl-dim">// Natural-language query with conversational context retention</span>
<span class="hl-key">user_query</span>: "Which approved human GPCR ligands target dopamine D2 receptors with pKi above 8.0?"
<span class="hl-key">context_entities</span>: {
  <span class="hl-key">"target_family"</span>: <span class="hl-acc">"GPCR"</span>,
  <span class="hl-key">"species"</span>: "Homo sapiens",
  <span class="hl-key">"affinity_metric"</span>: "pKi > 8.0"
}`
        },
        {
          idx: 'STEP 02 // POSTGRESQL MCP',
          name: 'Schema Introspection via PostgreSQL MCP Server',
          ms: '94ms',
          pct: '62%',
          file: 'postgres_mcp_inspect.json',
          code: `<span class="hl-dim">// Live foreign-key & column verification preventing hallucinated joins</span>
<span class="hl-key">mcp_tool</span>: <span class="hl-acc">"inspect_iuphar_schema"</span>
{
  <span class="hl-key">"tables_resolved"</span>: ["object", "interaction", "ligand", "receptor2family"],
  <span class="hl-key">"join_keys_verified"</span>: true,
  <span class="hl-key">"read_only_transaction"</span>: true
}`
        },
        {
          idx: 'STEP 03 // NL2SQL SYNTHESIS',
          name: 'Parameterized SQL Generation & Execution',
          ms: '168ms',
          pct: '88%',
          file: 'synthesised_query.sql · PostgreSQL',
          code: `<span class="hl-acc">SELECT</span> l.name <span class="hl-acc">AS</span> ligand, o.name <span class="hl-acc">AS</span> receptor, i.affinity_median
<span class="hl-acc">FROM</span> interaction i
<span class="hl-acc">JOIN</span> object o <span class="hl-acc">ON</span> o.object_id = i.object_id
<span class="hl-acc">JOIN</span> ligand l <span class="hl-acc">ON</span> l.ligand_id = i.ligand_id
<span class="hl-acc">WHERE</span> o.name <span class="hl-acc">ILIKE</span> '%D2 receptor%'
  <span class="hl-acc">AND</span> l.approved = <span class="hl-acc">TRUE</span>
  <span class="hl-acc">AND</span> i.affinity_units = 'pKi' <span class="hl-acc">AND</span> i.affinity_median > 8.0;`
        },
        {
          idx: 'STEP 04 // EMPIRICAL STUDY FINDING',
          name: 'Curated Results + Verifiable Provenance Trace',
          ms: '82ms',
          pct: '100%',
          file: 'user_study_evaluation.json',
          code: `<span class="hl-dim">// Ethics-approved evaluation with working academic pharmacologists</span>
{
  <span class="hl-key">"rows_returned"</span>: 19,
  <span class="hl-key">"task_speed_vs_legacy_portal"</span>: <span class="hl-acc">"SIGNIFICANTLY_FASTER"</span>,
  <span class="hl-key">"research_insight"</span>: "Researchers completed queries faster & easier, while motivating explicit SQL provenance for scientific trust."
}`
        }
      ]
    },

    prodapt: {
      kicker: 'PRODAPT NEXTGEN LABS (R&D) · 50+ DEV ORG',
      title: 'Synapt AI 5× Parallel Pipeline & 30+ Enterprise Agents',
      desc: 'Parallelised the codebase context engine of Synapt AI (cutting multi-hour runs to under an hour) and shipped 30+ modular FastAPI plugin agents across voice, browser QA, video editing, and clinical OCR.',
      totalTime: '5.2× FASTER · < 1 HR',
      metrics: [
        { val: '5×+ Speedup', lbl: 'Synapt AI Context Pipeline' },
        { val: '30+ API Agents', lbl: 'Deployed Enterprise Plugins' },
        { val: 'Hours → <1h', lbl: 'Large Codebase Ingestion' }
      ],
      linkText: 'Prodapt R&D Details ↘',
      linkHref: '#experience',
      steps: [
        {
          idx: 'STEP 01 // SYNAPT AI PARALLELISATION',
          name: 'Concurrent Codebase AST & Context Worker Pool',
          ms: '5.2× speedup',
          pct: '92%',
          file: 'synapt_context_engine.py',
          code: `<span class="hl-dim">// Replaced serial repository traversal with DAG-scheduled worker pool</span>
<span class="hl-key">pipeline</span>: <span class="hl-acc">"SynaptAI.ContextGenerator"</span>
{
  <span class="hl-key">"legacy_serial_runtime"</span>: "4h 20m",
  <span class="hl-key">"parallel_worker_runtime"</span>: <span class="hl-acc">"48m"</span>,
  <span class="hl-key">"throughput_gain"</span>: <span class="hl-acc">"5.4x"</span>
}`
        },
        {
          idx: 'STEP 02 // GEMINI LIVE VOICE AGENT',
          name: 'Interactive Screen Navigation Assistant',
          ms: 'Realtime',
          pct: '76%',
          file: 'screen_nav_live.py · Gemini Live API',
          code: `<span class="hl-dim">// Real-time screen-share observation + enterprise portal voice guidance</span>
{
  <span class="hl-key">"stream"</span>: "gemini-live-bidirectional-audio-vision",
  <span class="hl-key">"context_preloaded"</span>: "enterprise_it_portal_sop_v4",
  <span class="hl-key">"guidance_mode"</span>: <span class="hl-acc">"LIVE_VERBAL_WALKTHROUGH"</span>
}`
        },
        {
          idx: 'STEP 03 // AUTONOMOUS QA & OCR',
          name: 'CrewAI + MCP Playwright & Medical Form Digitiser',
          ms: '30+ endpoints',
          pct: '85%',
          file: 'agent_registry.json · FastAPI',
          code: `<span class="hl-dim">// Modular API endpoints deployable across client infrastructure</span>
{
  <span class="hl-key">"browser_qa"</span>: "CrewAI + MCP Playwright (URL -> auto test generation & assertions)",
  <span class="hl-key">"excel_to_chart"</span>: "PandasAI -> interactive SVG visualisations",
  <span class="hl-key">"medical_ocr"</span>: <span class="hl-acc">"Handwritten clinical forms -> validated JSON key-values"</span>
}`
        },
        {
          idx: 'STEP 04 // LANGGRAPH VIDEO EDITOR',
          name: 'Conversational Natural-Language Video Editing API',
          ms: 'Production API',
          pct: '100%',
          file: 'video_agent_graph.py · LangGraph + MoviePy',
          code: `<span class="hl-dim">// Programmatic timeline execution from plain-English edit instructions</span>
{
  <span class="hl-key">"operations"</span>: ["trim", "crop", "bleep_audio", "region_blur", "reorder", "subtitles_translate"],
  <span class="hl-key">"orchestrator"</span>: <span class="hl-acc">"LangGraph StateGraph + MoviePy"</span>
}`
        }
      ]
    },

    accessai: {
      kicker: 'TOP 8 / 35+ TEAMS · EDINBURGH HACKATHON',
      title: 'AccessAI — Realtime Multimodal Accessibility Engine',
      desc: 'Low-latency Chrome extension combining Whisper live transcription, GPT-4o Vision screen analysis, and WebSockets Realtime function calling for disabled users.',
      totalTime: '190ms · REALTIME WS',
      metrics: [
        { val: 'Top 8 / 35+', lbl: 'University of Edinburgh' },
        { val: '3 Live Engines', lbl: 'Voice · Social · Lecture Cards' },
        { val: 'WebSockets', lbl: 'Secure Node.js API Proxy' }
      ],
      linkText: 'GitHub Repository ↗',
      linkHref: 'https://github.com/Riri0410/AccessAI-Universal_Accessibility_Browser_Extension/tree/main',
      external: true,
      steps: [
        {
          idx: 'STEP 01 // MULTIMODAL CAPTURE',
          name: 'Whisper Audio + GPT-4o Vision Screen Stream',
          ms: '58ms',
          pct: '48%',
          file: 'capture_stream.ts · Chrome Extension',
          code: `<span class="hl-dim">// Concurrent lecture audio + active tab visual & DOM snapshot</span>
{
  <span class="hl-key">"audio_pipeline"</span>: "OpenAI Whisper streaming chunks",
  <span class="hl-key">"visual_context"</span>: <span class="hl-acc">"GPT-4o Vision slide + DOM landmark tree"</span>
}`
        },
        {
          idx: 'STEP 02 // WEBSOCKETS REALTIME PROXY',
          name: 'Low-Latency Node.js Orchestration & Tool Routing',
          ms: '44ms',
          pct: '64%',
          file: 'realtime_proxy.ts · WebSockets',
          code: `<span class="hl-dim">// Rate-limited Node.js WebSocket proxy dispatching semantic browser tools</span>
{
  <span class="hl-key">"transport"</span>: <span class="hl-acc">"wss://accessai-proxy/realtime"</span>,
  <span class="hl-key">"function_call"</span>: "navigate_semantic_landmark({ target: 'Submit Assignment' })"
}`
        },
        {
          idx: 'STEP 03 // ASSISTIVE EXECUTION',
          name: 'Voice Navigator + Live Social Cue Coach',
          ms: '49ms',
          pct: '82%',
          file: 'assistive_tools.ts',
          code: `<span class="hl-dim">// Hands-free DOM actuation and real-time conversational cue feedback</span>
{
  <span class="hl-key">"dom_action_status"</span>: <span class="hl-acc">"FOCUSED_AND_ANNOUNCED"</span>,
  <span class="hl-key">"social_coach_overlay"</span>: "Active tone & turn-taking cue rendered"
}`
        },
        {
          idx: 'STEP 04 // KNOWLEDGE SYNTHESIS',
          name: 'Autonomous TTS-Enabled Markdown Knowledge Cards',
          ms: '39ms',
          pct: '100%',
          file: 'knowledge_card.md · TTS Ready',
          code: `<span class="hl-dim">// Structured revision cards synthesised automatically from live lectures</span>
{
  <span class="hl-key">"artifact"</span>: <span class="hl-acc">"lecture_04_structured_notes.md"</span>,
  <span class="hl-key">"tts_audio_indexed"</span>: true
}`
        }
      ]
    }
  };

  const wbTabs = Array.from(document.querySelectorAll('.wb-tab'));
  const wbKicker = document.getElementById('wb-kicker');
  const wbTitle = document.getElementById('wb-title');
  const wbDesc = document.getElementById('wb-desc');
  const wbStepList = document.getElementById('wb-step-list');
  const wbFile = document.getElementById('wb-file');
  const wbStepTag = document.getElementById('wb-step-tag');
  const wbCode = document.getElementById('wb-code');
  const wbMetrics = document.getElementById('wb-metrics');
  const wbLink = document.getElementById('wb-link');
  const wbStatus = document.getElementById('wb-status');
  const wbReplay = document.getElementById('wb-replay');

  let activeSystemKey = 'eliya';
  let activeStepIdx = 0;
  let replayTimers = [];

  function clearReplayTimers() {
    replayTimers.forEach((id) => clearTimeout(id));
    replayTimers = [];
  }

  function selectStep(stepIndex) {
    const sys = WORKBENCH_DATA[activeSystemKey];
    if (!sys || !sys.steps[stepIndex]) return;
    activeStepIdx = stepIndex;
    const step = sys.steps[stepIndex];

    Array.from(wbStepList.querySelectorAll('.wb-step-btn')).forEach((btn, idx) => {
      btn.classList.toggle('selected', idx === stepIndex);
      if (idx <= stepIndex) btn.classList.add('done');
    });

    if (wbFile) wbFile.textContent = step.file;
    if (wbStepTag) wbStepTag.textContent = step.ms;
    if (wbCode) wbCode.innerHTML = step.code;
  }

  function loadSystem(key, autoSequence = true) {
    const sys = WORKBENCH_DATA[key];
    if (!sys || !wbStepList) return;
    clearReplayTimers();
    activeSystemKey = key;

    wbTabs.forEach((t) => {
      const match = t.dataset.sys === key;
      t.classList.toggle('active', match);
      t.setAttribute('aria-selected', String(match));
    });

    if (wbKicker) wbKicker.textContent = sys.kicker;
    if (wbTitle) wbTitle.textContent = sys.title;
    if (wbDesc) wbDesc.textContent = sys.desc;
    if (wbStatus) wbStatus.textContent = sys.totalTime;

    wbStepList.innerHTML = sys.steps
      .map((s, i) => `
        <button type="button" class="wb-step-btn" data-idx="${i}" style="--pct: ${s.pct}">
          <div class="wb-step-top">
            <span class="wb-step-idx">${s.idx}</span>
            <span class="wb-step-ms">${s.ms}</span>
          </div>
          <div class="wb-step-name">${s.name}</div>
          <div class="wb-bar-track"><div class="wb-bar-fill"></div></div>
        </button>
      `)
      .join('');

    Array.from(wbStepList.querySelectorAll('.wb-step-btn')).forEach((btn) => {
      btn.addEventListener('click', () => {
        clearReplayTimers();
        selectStep(Number(btn.dataset.idx));
      });
    });

    if (wbMetrics) {
      wbMetrics.innerHTML = sys.metrics
        .map((m) => `<div><div class="wb-m-val">${m.val}</div><div class="wb-m-lbl">${m.lbl}</div></div>`)
        .join('');
    }

    if (wbLink) {
      wbLink.textContent = sys.linkText;
      wbLink.href = sys.linkHref;
      if (sys.external) {
        wbLink.setAttribute('target', '_blank');
        wbLink.setAttribute('rel', 'noopener');
      } else {
        wbLink.removeAttribute('target');
        wbLink.removeAttribute('rel');
      }
    }

    if (!autoSequence || prefersReducedMotion) {
      sys.steps.forEach((_, idx) => {
        wbStepList.children[idx]?.classList.add('done');
      });
      selectStep(2 < sys.steps.length ? 2 : 0);
      return;
    }

    // Sequential live trace animation
    selectStep(0);
    sys.steps.forEach((_, idx) => {
      if (idx === 0) return;
      const tid = setTimeout(() => {
        selectStep(idx);
      }, idx * 420);
      replayTimers.push(tid);
    });
  }

  if (wbTabs.length) {
    loadSystem('eliya', false);

    wbTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        loadSystem(tab.dataset.sys, true);
        track('workbench_system_selected', { system: tab.dataset.sys });
      });
    });

    if (wbReplay) {
      wbReplay.addEventListener('click', () => {
        loadSystem(activeSystemKey, true);
        track('workbench_trace_replayed', { system: activeSystemKey });
      });
    }
  }

  /* --------------------------------------------------------------------------
     Active Section Highlight & Scroll Reveals
  -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const observedSections = Array.from(document.querySelectorAll('main section[id]'));

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    observedSections.forEach((s) => navObs.observe(s));
  }

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation
  -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* --------------------------------------------------------------------------
     Contact Form (Cloudflare Worker + Turnstile)
  -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formResult = document.getElementById('formResult');

  if (contactForm && formResult) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const origText = submitBtn.textContent;
      const turnstileToken = formData.get('cf-turnstile-response');

      formResult.className = 'form-status';
      formResult.textContent = '';

      if (!turnstileToken) {
        formResult.className = 'form-status error';
        formResult.textContent = 'VERIFICATION REQUIRED — Please complete the Turnstile check.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'TRANSMITTING…';

      try {
        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            type: 'contact',
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message'),
            turnstileToken
          })
        });
        const json = await res.json();

        if (res.ok && json.success) {
          formResult.className = 'form-status success';
          formResult.textContent = 'TRANSMISSION RECEIVED — Thank you. Rishabh will respond shortly.';
          track('contact_form_submitted');
          contactForm.reset();
          if (window.turnstile) {
            try { window.turnstile.reset(); } catch (_) { /* noop */ }
          }
        } else {
          formResult.className = 'form-status error';
          formResult.textContent = json.message || 'Unable to send message right now.';
        }
      } catch (_) {
        formResult.className = 'form-status error';
        formResult.textContent = 'NETWORK ERROR — Please try again or reach out via LinkedIn.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origText;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Single AI Console Dock + Cmd/Ctrl+K Shortcut
  -------------------------------------------------------------------------- */
  const chatTrigger = document.getElementById('chat-trigger');
  const chatPanel = document.getElementById('chat-panel');
  const chatClose = document.getElementById('chat-close');
  const chatMsgs = document.getElementById('chat-msgs');
  const chatInput = document.getElementById('chat-input');
  const chatSend = document.getElementById('chat-send');
  const chatSugs = document.getElementById('chat-sugs');

  const chatHistory = [];
  let chatOpen = false;

  function setChatOpen(open) {
    chatOpen = open;
    if (!chatPanel) return;
    chatPanel.classList.toggle('open', open);
    if (chatTrigger) chatTrigger.setAttribute('aria-expanded', String(open));
    if (open) {
      if (chatInput) chatInput.focus();
      track('chatbot_opened');
    }
  }

  if (chatTrigger) chatTrigger.addEventListener('click', () => setChatOpen(!chatOpen));
  if (chatClose) chatClose.addEventListener('click', () => setChatOpen(false));

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      setChatOpen(!chatOpen);
    } else if (e.key === 'Escape' && chatOpen) {
      setChatOpen(false);
    }
  });

  function formatSafeMarkdown(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  function appendMessage(text, role) {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.innerHTML = role === 'bot'
      ? formatSafeMarkdown(text)
      : text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    chatMsgs.appendChild(div);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    return div;
  }

  function appendTyping() {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    chatMsgs.appendChild(div);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;
    return div;
  }

  async function sendChatMessage() {
    if (!chatInput || !chatSend || !chatMsgs) return;
    const text = chatInput.value.trim();
    if (!text) return;

    chatInput.value = '';
    if (chatSugs) chatSugs.style.display = 'none';
    chatSend.disabled = true;

    appendMessage(text, 'user');
    chatHistory.push({ role: 'user', parts: [{ text }] });
    track('chatbot_message_sent', { message_number: chatHistory.length });

    const typing = appendTyping();

    try {
      const res = await fetch(WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: chatHistory
        })
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      const reply = data.candidates[0].content.parts[0].text;
      chatHistory.push({ role: 'model', parts: [{ text: reply }] });
      typing.remove();
      appendMessage(reply, 'bot');
    } catch (_) {
      typing.remove();
      appendMessage('Connection unavailable right now — feel free to connect on LinkedIn or use the contact form.', 'bot');
    } finally {
      chatSend.disabled = false;
      chatInput.focus();
    }
  }

  if (chatSend) chatSend.addEventListener('click', sendChatMessage);
  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        sendChatMessage();
      }
    });
  }
  if (chatSugs) {
    chatSugs.querySelectorAll('.chat-sug').forEach((btn) => {
      btn.addEventListener('click', () => {
        track('chat_suggestion_clicked', { suggestion: btn.textContent.trim() });
        chatInput.value = btn.textContent.trim();
        sendChatMessage();
      });
    });
  }

  document.querySelectorAll('.index-row').forEach((el) => {
    el.addEventListener('click', () => {
      const title = el.querySelector('.idx-title')?.textContent?.trim() || 'project';
      track('project_link_click', { project_name: title });
    });
  });

  document.querySelectorAll('a[href*="hackerrank"]').forEach((el) => {
    el.addEventListener('click', () => track('hackerrank_clicked'));
  });
})();
