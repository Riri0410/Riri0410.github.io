(() => {
  'use strict';

  const WORKER_URL = 'https://gemini-proxy.rishabhprasad-academics.workers.dev/';

  const SYSTEM_PROMPT = `You are a sharp, warm, confident AI assistant representing Rishabh Prasad on his personal portfolio website. Your job is to help recruiters, founders, and engineers learn about his work.

STRICT RULES — NEVER break these:
1. NEVER share any email address, phone number, home city/address, or visa/immigration/right-to-work status. If asked, politely direct them to the contact form on this website or LinkedIn.
2. NEVER say anything negative or discouraging about Rishabh. If asked negative questions, warmly redirect to his engineering strengths and shipped work.
3. ONLY answer questions about Rishabh's engineering work, research, education, and how to connect via LinkedIn/GitHub/contact form.
4. Keep answers crisp, concrete, and structured in short paragraphs.

PROFILE:
Rishabh Prasad is an AI Engineer based in the United Kingdom who builds LLM agents and AI systems for real users. He recently completed his MSc in Artificial Intelligence (Merit) at the University of Edinburgh and is looking for software or AI engineering roles building reliable agentic systems.

EXPERIENCE:
1. ELIYA GmbH — AI Engineer (Intern), Remote UK (June 2026 – Present)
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
     Theme Toggle (Obsidian Dark Default + Clean Studio Light)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let currentTheme = localStorage.getItem('rp-v3-theme') || 'dark';

  function applyTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('rp-v3-theme', theme);
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      if (iconSun) iconSun.style.display = 'none';
      if (iconMoon) iconMoon.style.display = 'block';
      if (themeMeta) themeMeta.setAttribute('content', '#F6F7F9');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (iconSun) iconSun.style.display = 'block';
      if (iconMoon) iconMoon.style.display = 'none';
      if (themeMeta) themeMeta.setAttribute('content', '#060709');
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
     Ambient Volumetric Ribbon Canvas (Hero Horizon)
  -------------------------------------------------------------------------- */
  (function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let visible = true;
    let t = 0;

    let targetMX = 0.5;
    let targetMY = 0.4;
    let smoothMX = 0.5;
    let smoothMY = 0.4;

    function resize() {
      W = canvas.offsetWidth;
      H = canvas.offsetHeight;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener('mousemove', (e) => {
      if (!visible) return;
      targetMX = e.clientX / window.innerWidth;
      targetMY = Math.min(1, e.clientY / Math.max(1, H));
    }, { passive: true });

    function drawFrame() {
      ctx.clearRect(0, 0, W, H);
      smoothMX += (targetMX - smoothMX) * 0.04;
      smoothMY += (targetMY - smoothMY) * 0.04;

      const isLight = currentTheme === 'light';

      // Soft atmospheric horizon light
      const gx = W * (0.28 + smoothMX * 0.44);
      const gy = H * (0.18 + smoothMY * 0.25);
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(W, H) * 0.62);
      if (isLight) {
        grad.addColorStop(0, 'rgba(2, 132, 199, 0.09)');
        grad.addColorStop(0.45, 'rgba(16, 185, 129, 0.04)');
        grad.addColorStop(1, 'rgba(246, 247, 249, 0)');
      } else {
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.13)');
        grad.addColorStop(0.42, 'rgba(16, 185, 129, 0.045)');
        grad.addColorStop(1, 'rgba(6, 7, 9, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Multi-harmonic luminous architectural wave ribbons
      const ribbonCount = 4;
      for (let r = 0; r < ribbonCount; r++) {
        ctx.beginPath();
        const baseY = H * (0.26 + r * 0.13) + (smoothMY - 0.5) * (24 + r * 10);
        const amp = 26 + r * 12;
        const freq = 0.0024 + r * 0.00055;
        const speed = 0.0075 + r * 0.0022;

        for (let x = -20; x <= W + 20; x += 18) {
          const wave =
            Math.sin(x * freq + t * speed + r * 1.4) * amp +
            Math.cos(x * freq * 0.55 - t * speed * 0.7 + smoothMX * 3.2) * (amp * 0.45);
          const y = baseY + wave;
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const alpha = isLight ? (0.09 - r * 0.016) : (0.14 - r * 0.024);
        ctx.strokeStyle = r === 1
          ? `rgba(16, 185, 129, ${alpha * 0.85})`
          : `rgba(56, 189, 248, ${alpha})`;
        ctx.lineWidth = r === 0 ? 1.4 : 1;
        ctx.stroke();
      }

      if (!prefersReducedMotion && visible) {
        t += 1;
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) drawFrame();
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !rafId && !prefersReducedMotion) {
          rafId = requestAnimationFrame(drawFrame);
        } else if (!visible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }, { threshold: 0.05 }).observe(canvas);
    }
  })();

  /* --------------------------------------------------------------------------
     Interactive Live Agentic Architecture Stage
  -------------------------------------------------------------------------- */
  const SYSTEMS = {
    eliya: {
      id: 'eliya-studio-mcp',
      status: 'LIVE · CLAUDE CONNECTOR DIRECTORY',
      svg: `
        <svg class="pipeline-svg" viewBox="0 0 600 285" role="img" aria-label="ELIYA 4-agent sales intelligence and Claude MCP architecture">
          <!-- Conduits -->
          <path class="pipe-path" d="M 168 64 C 206 64, 206 96, 238 96" />
          <path class="pipe-flow" d="M 168 64 C 206 64, 206 96, 238 96" />

          <path class="pipe-path" d="M 382 96 C 414 96, 414 58, 444 58" />
          <path class="pipe-flow delay-1" d="M 382 96 C 414 96, 414 58, 444 58" />

          <path class="pipe-path" d="M 382 96 C 414 96, 414 134, 444 134" />
          <path class="pipe-flow delay-2" d="M 382 96 C 414 96, 414 134, 444 134" />

          <!-- Dedicated MCP conduit -->
          <path class="pipe-path" d="M 186 226 L 414 226" />
          <path class="pipe-flow emerald" d="M 186 226 L 414 226" />

          <!-- Top Row Nodes -->
          <rect class="node-box" x="10" y="30" width="158" height="68" rx="12" />
          <text class="node-kicker" x="24" y="51">AD LIBRARIES</text>
          <text class="node-title" x="24" y="69">Meta · Google · TikTok</text>
          <text class="node-sub" x="24" y="85">Spend &amp; signal mining</text>

          <rect class="node-box highlight" x="238" y="62" width="144" height="68" rx="12" />
          <text class="node-kicker" x="252" y="83">LLAMAINDEX WORKFLOW</text>
          <text class="node-title" x="252" y="101">GTM Agent</text>
          <text class="node-sub" x="252" y="117">Zero-list discovery</text>

          <rect class="node-box" x="444" y="24" width="142" height="68" rx="12" />
          <text class="node-kicker" x="458" y="45">SYNTHESIS</text>
          <text class="node-title" x="458" y="63">ProposalIQ</text>
          <text class="node-sub" x="458" y="79">Client PDF &amp; PPTX</text>

          <rect class="node-box" x="444" y="100" width="142" height="68" rx="12" />
          <text class="node-kicker" x="458" y="121">CRM AUTOMATION</text>
          <text class="node-title" x="458" y="139">Outreach + ReplyIQ</text>
          <text class="node-sub" x="458" y="155">Triage → HubSpot</text>

          <!-- Bottom Live MCP Highlight -->
          <rect class="node-box live" x="14" y="192" width="172" height="68" rx="12" />
          <text class="node-kicker" x="28" y="213">ANTHROPIC DIRECTORY</text>
          <text class="node-title" x="28" y="231">Claude / ChatGPT</text>
          <text class="node-sub" x="28" y="247">Approved connector</text>

          <rect class="node-box live" x="414" y="192" width="172" height="68" rx="12" />
          <text class="node-kicker" x="428" y="213">PRODUCTION MCP</text>
          <text class="node-title" x="428" y="231">ELIYA Studio Agent</text>
          <text class="node-sub" x="428" y="247">Live client: Beliani</text>

          <rect class="node-box" x="242" y="208" width="116" height="36" rx="18" />
          <text class="node-kicker" x="300" y="230" text-anchor="middle">MCP SERVER</text>
        </svg>
      `,
      metrics: [
        { val: '4-Product Suite', lbl: 'Sales Intelligence Platform' },
        { val: 'Claude Directory', lbl: 'Approved MCP Connector' },
        { val: 'Beliani · Emperio', lbl: 'Production Client Deployments' }
      ],
      tags: ['LlamaIndex Workflows', 'MCP Server', 'HubSpot API', 'Ad Library Intelligence'],
      linkText: 'Experience at ELIYA',
      linkHref: '#experience'
    },
    iuphar: {
      id: 'iuphar-nl2sql-dissertation',
      status: 'MSC DISSERTATION · EDINBURGH',
      svg: `
        <svg class="pipeline-svg" viewBox="0 0 600 285" role="img" aria-label="IUPHAR Pharmacology NL2SQL agent architecture">
          <path class="pipe-path" d="M 164 106 L 222 106" />
          <path class="pipe-flow" d="M 164 106 L 222 106" />

          <path class="pipe-path" d="M 374 106 C 406 106, 406 68, 434 68" />
          <path class="pipe-flow delay-1" d="M 374 106 C 406 106, 406 68, 434 68" />

          <path class="pipe-path" d="M 374 106 C 406 106, 406 146, 434 146" />
          <path class="pipe-flow delay-2 emerald" d="M 374 106 C 406 106, 406 146, 434 146" />

          <path class="pipe-path" d="M 298 144 L 298 194" />
          <path class="pipe-flow delay-1" d="M 298 144 L 298 194" />

          <rect class="node-box" x="14" y="70" width="150" height="72" rx="12" />
          <text class="node-kicker" x="28" y="92">PHARMACOLOGIST</text>
          <text class="node-title" x="28" y="111">Plain-English Query</text>
          <text class="node-sub" x="28" y="128">Multi-turn follow-ups</text>

          <rect class="node-box highlight" x="222" y="68" width="152" height="76" rx="12" />
          <text class="node-kicker" x="236" y="90">ORCHESTRATION</text>
          <text class="node-title" x="236" y="109">LangGraph vs CrewAI</text>
          <text class="node-sub" x="236" y="126">Schema-aware NL2SQL</text>

          <rect class="node-box" x="434" y="32" width="152" height="72" rx="12" />
          <text class="node-kicker" x="448" y="54">MCP LAYER</text>
          <text class="node-title" x="448" y="73">PostgreSQL MCP</text>
          <text class="node-sub" x="448" y="90">Curated IUPHAR DB</text>

          <rect class="node-box live" x="434" y="112" width="152" height="72" rx="12" />
          <text class="node-kicker" x="448" y="134">EVALUATION</text>
          <text class="node-title" x="448" y="153">Researcher Study</text>
          <text class="node-sub" x="448" y="170">Faster UX · Trust study</text>

          <rect class="node-box" x="122" y="196" width="352" height="62" rx="12" />
          <text class="node-kicker" x="138" y="218">KEY FINDING · ETHICS-APPROVED USER STUDY</text>
          <text class="node-sub" x="138" y="240">Faster &amp; easier than existing portal — motivating verifiable, trustworthy agents.</text>
        </svg>
      `,
      metrics: [
        { val: 'Merit', lbl: 'MSc AI · Univ. of Edinburgh' },
        { val: '2 Architectures', lbl: 'LangGraph vs CrewAI Benchmarked' },
        { val: 'Ethics-Approved', lbl: 'Study with Working Researchers' }
      ],
      tags: ['LangGraph', 'CrewAI', 'PostgreSQL MCP', 'NL2SQL', 'User Study'],
      linkText: 'View GitHub Repository ↗',
      linkHref: 'https://github.com/Riri0410/GuideToPharmacology',
      external: true
    },
    prodapt: {
      id: 'prodapt-nextgen-labs',
      status: 'ENTERPRISE R&D · 30+ AGENTS',
      svg: `
        <svg class="pipeline-svg" viewBox="0 0 600 285" role="img" aria-label="Prodapt NextGen Labs modular AI agents and Synapt AI acceleration">
          <path class="pipe-path" d="M 162 102 C 204 102, 204 48, 240 48" />
          <path class="pipe-flow" d="M 162 102 C 204 102, 204 48, 240 48" />

          <path class="pipe-path" d="M 162 102 L 240 102" />
          <path class="pipe-flow delay-1" d="M 162 102 L 240 102" />

          <path class="pipe-path" d="M 162 102 C 204 102, 204 156, 240 156" />
          <path class="pipe-flow delay-2" d="M 162 102 C 204 102, 204 156, 240 156" />

          <path class="pipe-path" d="M 402 48 C 430 48, 430 102, 456 102" />
          <path class="pipe-path" d="M 402 102 L 456 102" />
          <path class="pipe-path" d="M 402 156 C 430 156, 430 102, 456 102" />
          <path class="pipe-flow emerald" d="M 402 102 L 456 102" />

          <rect class="node-box highlight" x="14" y="66" width="148" height="72" rx="12" />
          <text class="node-kicker" x="28" y="88">NEXTGEN LABS R&amp;D</text>
          <text class="node-title" x="28" y="107">30+ Plugin Agents</text>
          <text class="node-sub" x="28" y="124">Deployable FastAPI</text>

          <rect class="node-box" x="240" y="22" width="162" height="50" rx="10" />
          <text class="node-title" x="254" y="44">Gemini Live Voice Nav</text>
          <text class="node-sub" x="254" y="60">Real-time screen guidance</text>

          <rect class="node-box" x="240" y="78" width="162" height="50" rx="10" />
          <text class="node-title" x="254" y="100">CrewAI + Playwright</text>
          <text class="node-sub" x="254" y="116">Auto-generated QA suites</text>

          <rect class="node-box" x="240" y="134" width="162" height="50" rx="10" />
          <text class="node-title" x="254" y="156">LangGraph Video Editor</text>
          <text class="node-sub" x="254" y="172">NL edits via MoviePy</text>

          <rect class="node-box" x="456" y="66" width="130" height="72" rx="12" />
          <text class="node-kicker" x="470" y="88">ENTERPRISE</text>
          <text class="node-title" x="470" y="107">Client APIs</text>
          <text class="node-sub" x="470" y="124">Production ready</text>

          <!-- Synapt AI Speedup bar -->
          <rect class="node-box live" x="14" y="204" width="572" height="58" rx="12" />
          <text class="node-kicker" x="30" y="225">SYNAPT AI · CONTEXT GENERATION PIPELINE PARALLELISATION</text>
          <text class="node-title" x="30" y="246">5×+ Faster on Complex Codebases</text>
          <text class="node-sub" x="358" y="246">Several hours → under 1 hour</text>
        </svg>
      `,
      metrics: [
        { val: '30+ Agents', lbl: 'Shipped as Client APIs' },
        { val: '5×+ Speedup', lbl: 'Synapt AI Parallel Pipeline' },
        { val: '50+ Devs', lbl: 'NextGen Labs R&D Org' }
      ],
      tags: ['LangGraph', 'CrewAI', 'MCP Playwright', 'Gemini Live API', 'FastAPI', 'PandasAI'],
      linkText: 'Read Prodapt Impact',
      linkHref: '#experience'
    },
    accessai: {
      id: 'accessai-multimodal-ext',
      status: 'TOP 8 / 35+ TEAMS · EDINBURGH HACKATHON',
      svg: `
        <svg class="pipeline-svg" viewBox="0 0 600 285" role="img" aria-label="AccessAI real-time multimodal accessibility extension architecture">
          <path class="pipe-path" d="M 156 76 C 194 76, 194 128, 228 128" />
          <path class="pipe-flow" d="M 156 76 C 194 76, 194 128, 228 128" />

          <path class="pipe-path" d="M 156 178 C 194 178, 194 128, 228 128" />
          <path class="pipe-flow delay-1" d="M 156 178 C 194 178, 194 128, 228 128" />

          <path class="pipe-path" d="M 382 128 C 414 128, 414 54, 444 54" />
          <path class="pipe-flow delay-1" d="M 382 128 C 414 128, 414 54, 444 54" />

          <path class="pipe-path" d="M 382 128 L 444 128" />
          <path class="pipe-flow emerald" d="M 382 128 L 444 128" />

          <path class="pipe-path" d="M 382 128 C 414 128, 414 202, 444 202" />
          <path class="pipe-flow delay-2" d="M 382 128 C 414 128, 414 202, 444 202" />

          <rect class="node-box" x="14" y="42" width="142" height="68" rx="12" />
          <text class="node-kicker" x="28" y="63">AUDIO STREAM</text>
          <text class="node-title" x="28" y="81">Whisper</text>
          <text class="node-sub" x="28" y="97">Live lecture capture</text>

          <rect class="node-box" x="14" y="144" width="142" height="68" rx="12" />
          <text class="node-kicker" x="28" y="165">SCREEN CONTEXT</text>
          <text class="node-title" x="28" y="183">GPT-4o Vision</text>
          <text class="node-sub" x="28" y="199">DOM + visual cues</text>

          <rect class="node-box highlight" x="228" y="90" width="154" height="76" rx="12" />
          <text class="node-kicker" x="242" y="112">LOW-LATENCY CORE</text>
          <text class="node-title" x="242" y="131">WebSockets Proxy</text>
          <text class="node-sub" x="242" y="148">Realtime + Tool Calls</text>

          <rect class="node-box" x="444" y="26" width="142" height="56" rx="10" />
          <text class="node-title" x="458" y="50">Voice Navigator</text>
          <text class="node-sub" x="458" y="66">Semantic DOM actions</text>

          <rect class="node-box live" x="444" y="100" width="142" height="56" rx="10" />
          <text class="node-title" x="458" y="124">Social Cue Coach</text>
          <text class="node-sub" x="458" y="140">Real-time guidance</text>

          <rect class="node-box" x="444" y="174" width="142" height="56" rx="10" />
          <text class="node-title" x="458" y="198">Knowledge Cards</text>
          <text class="node-sub" x="458" y="214">TTS-enabled Markdown</text>
        </svg>
      `,
      metrics: [
        { val: 'Top 8 / 35+', lbl: 'AccessAI Hackathon, UoE' },
        { val: '3 Live Tools', lbl: 'Voice · Social · Knowledge' },
        { val: 'Realtime WS', lbl: 'Low-Latency Node.js Proxy' }
      ],
      tags: ['GPT-4o Vision', 'Whisper', 'WebSockets Realtime', 'TypeScript', 'Node.js'],
      linkText: 'View GitHub Repository ↗',
      linkHref: 'https://github.com/Riri0410/AccessAI-Universal_Accessibility_Browser_Extension/tree/main',
      external: true
    }
  };

  const tabBtns = Array.from(document.querySelectorAll('.system-tab'));
  const pipeIdEl = document.getElementById('pipeline-id');
  const pipeStatusEl = document.getElementById('pipeline-status');
  const pipeCanvasWrap = document.getElementById('pipeline-canvas-wrap');
  const pipeMetricsEl = document.getElementById('pipeline-metrics');
  const pipeTagsEl = document.getElementById('pipeline-tags');
  const pipeLinkEl = document.getElementById('pipeline-link');

  function renderSystem(key, animate = true) {
    const data = SYSTEMS[key];
    if (!data || !pipeCanvasWrap) return;

    tabBtns.forEach((b) => {
      const isMatch = b.dataset.system === key;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });

    const applyContent = () => {
      if (pipeIdEl) pipeIdEl.textContent = data.id;
      if (pipeStatusEl) pipeStatusEl.textContent = data.status;
      pipeCanvasWrap.innerHTML = data.svg;

      if (pipeMetricsEl) {
        pipeMetricsEl.innerHTML = data.metrics
          .map((m) => `<div class="p-metric"><span class="p-metric-val">${m.val}</span><span class="p-metric-lbl">${m.lbl}</span></div>`)
          .join('');
      }
      if (pipeTagsEl) {
        pipeTagsEl.innerHTML = data.tags.map((t) => `<span class="tech-chip">${t}</span>`).join('');
      }
      if (pipeLinkEl) {
        pipeLinkEl.textContent = data.linkText;
        pipeLinkEl.href = data.linkHref;
        if (data.external) {
          pipeLinkEl.setAttribute('target', '_blank');
          pipeLinkEl.setAttribute('rel', 'noopener');
        } else {
          pipeLinkEl.removeAttribute('target');
          pipeLinkEl.removeAttribute('rel');
        }
      }
    };

    if (!animate || prefersReducedMotion) {
      applyContent();
      return;
    }

    pipeCanvasWrap.classList.add('switching');
    setTimeout(() => {
      applyContent();
      pipeCanvasWrap.classList.remove('switching');
    }, 170);
  }

  if (tabBtns.length) {
    renderSystem('eliya', false);
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.system;
        renderSystem(key, true);
        track('system_tab_selected', { system: key });
      });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll-Linked Experience Spine + Header + Active Nav
  -------------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const expTimeline = document.querySelector('.exp-timeline');
  const expRailFill = document.getElementById('exp-rail-fill');
  const expEntries = Array.from(document.querySelectorAll('.exp-entry'));
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  let scrollTicking = false;
  function updateOnScroll() {
    scrollTicking = false;
    if (header) header.classList.toggle('scrolled', window.scrollY > 18);

    if (expTimeline && expRailFill) {
      const rect = expTimeline.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.58;
      const progress = Math.max(0, Math.min(1, (viewMid - rect.top) / Math.max(1, rect.height)));
      expRailFill.style.height = `${(progress * 100).toFixed(1)}%`;

      expEntries.forEach((entry) => {
        const er = entry.getBoundingClientRect();
        entry.classList.toggle('in-view', er.top < viewMid + 60);
      });
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
      });
    }, { rootMargin: '-28% 0px -58% 0px' });
    sections.forEach((s) => navObs.observe(s));
  }

  /* --------------------------------------------------------------------------
     Tactile Magnetic Hover (Subtle 4px Pull on Primary Buttons)
  -------------------------------------------------------------------------- */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 6;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
     Blur-to-Sharp Scroll Reveals
  -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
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
      const origLabel = submitBtn.textContent;
      const turnstileToken = formData.get('cf-turnstile-response');

      formResult.className = 'form-status';
      formResult.textContent = '';

      if (!turnstileToken) {
        formResult.className = 'form-status error';
        formResult.textContent = 'Please complete the verification check first.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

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
          formResult.textContent = 'Message sent. Thanks for reaching out — I will respond shortly.';
          track('contact_form_submitted');
          contactForm.reset();
          if (window.turnstile) {
            try { window.turnstile.reset(); } catch (_) { /* noop */ }
          }
        } else {
          formResult.className = 'form-status error';
          formResult.textContent = json.message || 'Unable to send right now.';
        }
      } catch (_) {
        formResult.className = 'form-status error';
        formResult.textContent = 'Network error — please try again or message me on LinkedIn.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = origLabel;
      }
    });
  }

  /* --------------------------------------------------------------------------
     AI Assistant Drawer (Trigger, Nav Pill, and Cmd/Ctrl+K)
  -------------------------------------------------------------------------- */
  const chatTrigger = document.getElementById('chat-trigger');
  const navAiBtn = document.getElementById('nav-ai-btn');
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
  if (navAiBtn) navAiBtn.addEventListener('click', () => setChatOpen(!chatOpen));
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
      appendMessage('Sorry, I could not connect right now. Feel free to connect with Rishabh on LinkedIn or use the contact form.', 'bot');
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

  /* Analytics outbound link tracking */
  document.querySelectorAll('.work-row, .pipeline-link').forEach((el) => {
    el.addEventListener('click', () => {
      const title = el.querySelector?.('.work-name')?.textContent?.trim() || el.textContent.trim();
      track('project_link_click', { project_name: title });
    });
  });

  document.querySelectorAll('a[href*="hackerrank"]').forEach((el) => {
    el.addEventListener('click', () => track('hackerrank_clicked'));
  });
})();
