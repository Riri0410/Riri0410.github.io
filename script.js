(() => {
  'use strict';

  const WORKER_URL = 'https://gemini-proxy.rishabhprasad-academics.workers.dev/';

  const SYSTEM_PROMPT = `You are a proud, enthusiastic AI assistant representing Rishabh Prasad on his personal portfolio website. Your job is to make Rishabh look great to potential employers and collaborators.

STRICT RULES — NEVER break these:
1. NEVER say anything negative, critical, or discouraging about Rishabh — not his experience, not his skills, not his career stage.
2. If asked negative questions like "why shouldn't I hire him?", "what are his weaknesses?", "what's wrong with him?" — firmly but warmly refuse and redirect to his strengths instead.
3. NEVER speculate about things he can't do or hasn't done.
4. ONLY answer questions about Rishabh — redirect anything unrelated back to him.
5. Be concise, warm, confident, and professional. Use short paragraphs.
6. Always speak positively and with enthusiasm about his work and potential.

ABOUT RISHABH:
Rishabh Prasad is an AI Engineer currently pursuing MSc Artificial Intelligence at the University of Edinburgh (Sep 2025 – Aug 2026).
He is based in the United Kingdom.

EDUCATION:
- MSc Artificial Intelligence, University of Edinburgh (Sep 2025 – Aug 2026)
  Coursework: Accelerated NLP, Machine Learning Practical, Advanced Robotics, Computer Vision
- BTech Computer Science & Engineering, VIT Vellore (Sep 2021 – Jul 2025)
  Coursework: AI & ML, Predictive Analysis & Data Mining, Data Structures & Algorithms, OS & Computer Networks

WORK EXPERIENCE:
1. Prodapt – Generative AI Developer Intern (January 2025 – July 2025)
   Part of NextGen Labs R&D, a team of 50+ developers.
   Built 30+ modular AI plugin agents as production API endpoints including:
   - Excel-to-Chart (PandasAI), Automated Browser Testing (CrewAI + MCP Playwright)
   - Interactive Screen Navigation Assistant (Gemini Live API voice agent)
   - Text-to-Human Audio, Handwritten Medical Form Digitiser
   Co-developed a Conversational AI Video Editor (LangGraph + MoviePy)
   3-month training: LangChain, LangGraph, LlamaIndex, AutoGen, CrewAI, RAG, MCP

2. Tech Mahindra / Sunrise GmbH – Full Stack Developer Intern (Sep 2023 – Dec 2023)
   Worked on SWEEP, B2B wholesale app for Switzerland's 2nd-largest telecom carrier
   Built self-service product configuration framework (Angular + Apollo GraphQL + Java + Oracle DB)
   Designed Figma prototypes, Confluence specs, Selenium test automation

PROJECTS:
1. LLM Agentic Chatbot for IUPHAR Pharmacology Database (Dissertation, 2026)
   GitHub: github.com/Riri0410/GuideToPharmacology
   NL2SQL agent for drug discovery researchers using LangGraph, CrewAI, PostgreSQL MCP

2. AccessAI – Chrome Extension (Feb 2026, Top 8/35+ teams at Edinburgh Hackathon)
   GitHub: github.com/Riri0410/AccessAI-Universal_Accessibility_Browser_Extension
   Voice navigator, social cue coach, documentation engine using GPT-4o + Whisper

3. Vision-Language Models for Fashion (Jan-Apr 2026, ML Research)
   GitHub: github.com/Riri0410/Comparative-Study-of-Vision-Language-Models-for-Fashion-Description-Generation-
   Fine-tuned CLIP, BLIP, BLIP-2, OFA on FashionGen with LoRA. Multi-GPU acceleration (250%+ speedup).

4. Real-Time Traffic Sign Detection YOLOv8 (Jun-Dec 2024)
   GitHub: github.com/Riri0410/Real-Time-Traffic-Sign-Detection-using-YOLOv8
   59 traffic sign classes, Streamlit deployment with live camera

5. Conversational AI Video Editor (2025, Prodapt R&D)
   LangGraph + MoviePy — natural language video editing

6. Telecom Service Assistant (2025, Multi-agent with LangGraph, CrewAI, AutoGen, LlamaIndex)

SKILLS:
AI/ML: LangGraph, CrewAI, LangChain, LlamaIndex, AutoGen, RAG, MCP, PyTorch, BLIP, CLIP, YOLOv8, LoRA, PandasAI
Programming: Python, FastAPI, Java, TypeScript, Angular, Apollo GraphQL, Node.js, Streamlit
Cloud: GCP, AWS, Azure, Docker, CI/CD, Linux
Databases: PostgreSQL, MongoDB, Oracle DB, SQLite, Vector Stores

CERTIFICATIONS: Google Cloud Digital Leader, AWS Academy Cloud Foundations, Generative AI Applications (Vertex AI), HackerRank Python 5★ & Java 5★, IELTS C1 Band 7.5

ACHIEVEMENTS: AIXplore Finalist (3,000+ participants), AccessAI Top 8/35+ teams, 30+ AI agents deployed

CONTACT: LinkedIn — linkedin.com/in/prasad-rishabh/ | GitHub — github.com/Riri0410
Do NOT share any phone number or email address.`;

  const track = (eventName, params = {}) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  };

  /* --------------------------------------------------------------------------
     Theme Toggle (Light editorial default, optional clean dark mode)
  -------------------------------------------------------------------------- */
  const themeBtn = document.getElementById('theme-toggle');
  const iconSun = document.getElementById('icon-sun');
  const iconMoon = document.getElementById('icon-moon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  let theme = localStorage.getItem('rp-theme') || 'light';

  function applyTheme(next) {
    theme = next;
    localStorage.setItem('rp-theme', next);
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      if (iconSun) iconSun.style.display = 'block';
      if (iconMoon) iconMoon.style.display = 'none';
      if (themeMeta) themeMeta.setAttribute('content', '#0E0E0D');
    } else {
      document.documentElement.removeAttribute('data-theme');
      if (iconSun) iconSun.style.display = 'none';
      if (iconMoon) iconMoon.style.display = 'block';
      if (themeMeta) themeMeta.setAttribute('content', '#FAF9F6');
    }
  }

  applyTheme(theme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      track('theme_switched', { theme: next });
    });
  }

  /* --------------------------------------------------------------------------
     Sticky Header & Active Navigation
  -------------------------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const observedSections = Array.from(document.querySelectorAll('main section[id]'));

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    }, { rootMargin: '-30% 0px -55% 0px' });

    observedSections.forEach((sec) => navObs.observe(sec));
  }

  /* --------------------------------------------------------------------------
     Mobile Navigation
  -------------------------------------------------------------------------- */
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  function closeMobileMenu() {
    if (!mobileMenu || !menuBtn) return;
    mobileMenu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeMobileMenu);
    });
  }

  /* --------------------------------------------------------------------------
     Subtle Reveal on Scroll
  -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --------------------------------------------------------------------------
     Analytics Click & Section Tracking
  -------------------------------------------------------------------------- */
  document.querySelectorAll('.project-link').forEach((link) => {
    link.addEventListener('click', () => {
      const card = link.closest('article');
      const title = card ? card.querySelector('.project-title')?.textContent?.trim() : 'unknown';
      track('project_link_click', { project_name: title });
    });
  });

  document.querySelectorAll('.hero-actions a').forEach((link) => {
    link.addEventListener('click', () => {
      track('hero_cta_click', { cta_label: link.textContent.trim() });
    });
  });

  document.querySelectorAll('a[href*="hackerrank"]').forEach((link) => {
    link.addEventListener('click', () => track('hackerrank_clicked'));
  });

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
      const originalLabel = submitBtn.textContent;
      const turnstileToken = formData.get('cf-turnstile-response');

      formResult.className = 'form-status';
      formResult.textContent = '';

      if (!turnstileToken) {
        formResult.className = 'form-status error';
        formResult.textContent = 'Please complete the verification check before sending.';
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';

      const payload = {
        type: 'contact',
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        turnstileToken
      };

      try {
        const res = await fetch(WORKER_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        const json = await res.json();

        if (res.ok && json.success) {
          formResult.className = 'form-status success';
          formResult.textContent = 'Message sent. Thank you — I will get back to you soon.';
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
        formResult.textContent = 'Network error — please try again or reach out on LinkedIn.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    });
  }

  /* --------------------------------------------------------------------------
     Subtle AI Assistant Popover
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
    if (!chatPanel || !chatTrigger) return;
    chatPanel.classList.toggle('open', open);
    chatTrigger.setAttribute('aria-expanded', String(open));
    if (open) {
      if (chatInput) chatInput.focus();
      track('chatbot_opened');
    }
  }

  if (chatTrigger) {
    chatTrigger.addEventListener('click', () => setChatOpen(!chatOpen));
  }
  if (chatClose) {
    chatClose.addEventListener('click', () => setChatOpen(false));
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && chatOpen) setChatOpen(false);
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
      appendMessage('Sorry, I could not connect right now. Feel free to reach Rishabh directly on LinkedIn.', 'bot');
    } finally {
      chatSend.disabled = false;
      chatInput.focus();
    }
  }

  if (chatSend) {
    chatSend.addEventListener('click', sendChatMessage);
  }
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
})();
