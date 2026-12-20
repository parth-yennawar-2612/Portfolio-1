/**
 * ATELIER PORTFOLIO — INTERACTION & UI ENGINE
 */
(function initPortfolioApp() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. PRELOADER & INITIAL REVEAL
     ------------------------------------------------------------------------ */
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPercent = document.getElementById("preloader-percent");

  function finishPreloader() {
    if (preloader) preloader.classList.add("is-done");
    document.querySelectorAll(".hero-section .reveal-up, .hero-section .reveal-line").forEach((el) => {
      el.classList.add("is-visible");
    });
    animateCounters();
  }

  if (reducedMotion || !preloader) {
    finishPreloader();
  } else {
    let progress = 0;
    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        if (preloaderBar) preloaderBar.style.width = "100%";
        if (preloaderPercent) preloaderPercent.textContent = "100%";
        setTimeout(finishPreloader, 220);
      } else {
        if (preloaderBar) preloaderBar.style.width = `${progress}%`;
        if (preloaderPercent) preloaderPercent.textContent = `${String(progress).padStart(3, "0")}%`;
      }
    }, 55);
  }

  /* ------------------------------------------------------------------------
     2. THEME SWITCHER ("Paper" Light / "Obsidian" Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("atelier-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "dark" ? "Obsidian" : "Paper";
    }
  }

  const savedTheme = localStorage.getItem("atelier-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(`Switched to ${next === "dark" ? "Obsidian Studio" : "Paper Editorial"} theme`);
  });

  /* ------------------------------------------------------------------------
     3. LIVE STUDIO CLOCK & FOOTER YEAR
     ------------------------------------------------------------------------ */
  const studioTimeEl = document.getElementById("studio-time");
  const footerYearEl = document.getElementById("footer-year");
  if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

  function updateClock() {
    if (!studioTimeEl) return;
    const now = new Date();
    const formatted = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    studioTimeEl.textContent = `${formatted} LOCAL`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ------------------------------------------------------------------------
     4. HEADER SCROLL STATE, MOBILE DRAWER & READING PROGRESS
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function updateScrollMetrics() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }
  }

  window.addEventListener("scroll", updateScrollMetrics, { passive: true });
  updateScrollMetrics();

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.toggle("is-open", open);
    mobileDrawer.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    body.style.overflow = open ? "hidden" : "";
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("is-open");
    setDrawerOpen(!isOpen);
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     5. CUSTOM MAGNETIC CURSOR & 3D SPECIMEN CARD
     ------------------------------------------------------------------------ */
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const cursorLabel = document.getElementById("cursor-label");
  const canUseFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canUseFinePointer && !reducedMotion && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener(
      "mousemove",
      (e) => {
        body.classList.add("has-custom-cursor");
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      },
      { passive: true }
    );

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        body.classList.add("cursor-active");
        if (cursorLabel) cursorLabel.textContent = target.getAttribute("data-cursor") || "";
      } else {
        body.classList.remove("cursor-active");
      }
    });

    // Magnetic Pull on Primary CTAs
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${relX * 0.18}px, ${relY * 0.18}px)`;
      });

      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  // Interactive 3D Specimen Card + Wireframe Toggle
  const specimenCard = document.getElementById("specimen-card");
  const wireframeToggle = document.getElementById("wireframe-toggle");

  wireframeToggle?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isWire = specimenCard?.classList.toggle("is-wireframe");
    const chip = wireframeToggle.querySelector(".toggle-chip");
    if (chip) chip.textContent = isWire ? "ON" : "OFF";
  });

  if (specimenCard && canUseFinePointer && !reducedMotion) {
    specimenCard.addEventListener("mousemove", (e) => {
      const rect = specimenCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      specimenCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });

    specimenCard.addEventListener("mouseleave", () => {
      specimenCard.style.transform = "";
    });
  }

  /* ------------------------------------------------------------------------
     6. SCROLL REVEAL, ACTIVE NAV SPY & METRIC COUNTERS
     ------------------------------------------------------------------------ */
  let countersStarted = false;
  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    document.querySelectorAll(".metric-num[data-count]").forEach((el) => {
      const target = Number(el.getAttribute("data-count") || 0);
      const suffix = el.getAttribute("data-suffix") || "";
      if (reducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const start = performance.now();
      const duration = 1100;
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    document.querySelectorAll(".reveal-up, .reveal-line").forEach((el) => {
      revealObserver.observe(el);
    });

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          document.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("data-section") === id);
          });
        });
      },
      { threshold: 0.35 }
    );

    document.querySelectorAll("main section[id]").forEach((sec) => sectionObserver.observe(sec));
  } else {
    document.querySelectorAll(".reveal-up, .reveal-line").forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     7. SELECTED WORKS GRID & CASE STUDY MODAL DRAWER
     ------------------------------------------------------------------------ */
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const countAllEl = document.getElementById("count-all");
  if (countAllEl) countAllEl.textContent = String(data.projects.length);

  let currentFilter = "all";
  let activeModalIndex = 0;

  function renderProjects(filter) {
    if (!projectsGrid) return;
    const filtered =
      filter === "all" ? data.projects : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map((project, idx) => {
        const isFeatured = filter === "all" && project.featured;
        return `
          <article
            class="project-card ${isFeatured ? "is-featured" : ""}"
            data-project-id="${project.id}"
            data-cursor="CASE STUDY"
            tabindex="0"
            role="button"
            aria-label="Open case study for ${project.title}"
            style="animation: fadeSlideIn 0.45s var(--ease-out-expo) ${idx * 0.06}s both;"
          >
            <div class="project-visual">
              <span class="project-year-pill mono-label">${project.number} / ${project.year}</span>
              ${project.artwork}
            </div>
            <div class="project-content">
              <div>
                <div class="project-meta-top">
                  <span class="mono-label">${project.categoryLabel}</span>
                  <span class="mono-label">${project.client}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-summary">${project.summary}</p>
              </div>
              <div>
                <div class="project-tags">
                  ${project.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
                </div>
                <div class="project-footer" style="margin-top: 1.15rem;">
                  <span class="project-impact">${project.impact}</span>
                  <span class="project-cta"><span>Read Case Study</span> →</span>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openCaseStudy(card.getAttribute("data-project-id"));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects(currentFilter);
    });
  });

  renderProjects("all");

  // Case Study Modal Drawer
  const caseModal = document.getElementById("case-modal");
  const modalBody = document.getElementById("modal-body");
  const modalIdEl = document.getElementById("modal-id");
  const modalYearEl = document.getElementById("modal-year");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalPrevBtn = document.getElementById("modal-prev");
  const modalNextBtn = document.getElementById("modal-next");

  function renderModalContent(index) {
    const project = data.projects[index];
    if (!project || !modalBody) return;
    activeModalIndex = index;

    if (modalIdEl) modalIdEl.textContent = `CASE // ${project.number} — ${project.client.toUpperCase()}`;
    if (modalYearEl) modalYearEl.textContent = `${project.year} · ${project.role.toUpperCase()}`;

    modalBody.innerHTML = `
      <div class="modal-hero-art">${project.artwork}</div>
      <div>
        <span class="mono-label">${project.categoryLabel}</span>
        <h2 class="modal-title" id="modal-title">${project.title}</h2>
        <p style="color: var(--text-secondary); margin: 0;">${project.summary}</p>
      </div>
      <div class="modal-metrics">
        ${project.metrics
          .map(
            (m) => `
          <div class="modal-metric-box">
            <strong>${m.value}</strong>
            <span class="mono-label">${m.label}</span>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-columns">
        <div class="modal-block">
          <span class="mono-label">01 / THE CHALLENGE</span>
          <h4>Context &amp; Friction</h4>
          <p>${project.challenge}</p>
        </div>
        <div class="modal-block">
          <span class="mono-label">02 / THE ARCHITECTURE</span>
          <h4>Systems &amp; Execution</h4>
          <p>${project.architecture}</p>
        </div>
      </div>
      <div class="modal-block">
        <span class="mono-label">03 / MEASURED OUTCOMES</span>
        <h4>Shipped Impact</h4>
        <ul>
          ${project.outcomes.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:1rem; padding-top:0.5rem;">
        <div class="project-tags">
          ${project.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
        </div>
        <a href="#contact" class="btn-primary" id="modal-inquire-btn">
          <span>Build Something Similar</span> →
        </a>
      </div>
    `;

    modalBody.querySelector("#modal-inquire-btn")?.addEventListener("click", () => {
      closeCaseStudy();
    });
  }

  function openCaseStudy(projectId) {
    const idx = data.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    renderModalContent(idx);
    caseModal?.classList.add("is-open");
    caseModal?.setAttribute("aria-hidden", "false");
    body.style.overflow = "hidden";
  }

  function closeCaseStudy() {
    caseModal?.classList.remove("is-open");
    caseModal?.setAttribute("aria-hidden", "true");
    body.style.overflow = "";
  }

  modalCloseBtn?.addEventListener("click", closeCaseStudy);
  caseModal?.addEventListener("click", (e) => {
    if (e.target === caseModal) closeCaseStudy();
  });

  modalPrevBtn?.addEventListener("click", () => {
    const nextIdx = (activeModalIndex - 1 + data.projects.length) % data.projects.length;
    renderModalContent(nextIdx);
  });

  modalNextBtn?.addEventListener("click", () => {
    const nextIdx = (activeModalIndex + 1) % data.projects.length;
    renderModalContent(nextIdx);
  });

  document.addEventListener("keydown", (e) => {
    if (!caseModal?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeCaseStudy();
    if (e.key === "ArrowLeft") modalPrevBtn?.click();
    if (e.key === "ArrowRight") modalNextBtn?.click();
  });

  /* ------------------------------------------------------------------------
     8. INTERACTIVE PROCESS (CRAFT) SECTION
     ------------------------------------------------------------------------ */
  const craftStepsEl = document.getElementById("craft-steps");
  const craftStageEl = document.getElementById("craft-stage");

  function renderCraft(activeIdx) {
    if (!craftStepsEl || !craftStageEl) return;

    craftStepsEl.innerHTML = data.process
      .map(
        (item, idx) => `
      <button
        type="button"
        class="craft-step-btn ${idx === activeIdx ? "is-active" : ""}"
        role="tab"
        aria-selected="${idx === activeIdx}"
        data-step-idx="${idx}"
      >
        <div>
          <span class="craft-step-num">PHASE ${item.step}</span>
          <strong>${item.title}</strong>
        </div>
        <span class="craft-step-arrow">→</span>
      </button>`
      )
      .join("");

    const active = data.process[activeIdx];
    craftStageEl.innerHTML = `
      <div class="craft-stage-anim">
        <span class="mono-label">${active.subtitle}</span>
        <h3>${active.step}. ${active.title}</h3>
        <p>${active.description}</p>
        <div class="craft-deliverables">
          ${active.deliverables.map((d) => `<div class="deliverable-item">${d}</div>`).join("")}
        </div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:1rem; border-top:1px dashed var(--border);">
        <span class="mono-label">TYPICAL CADENCE: 1–2 WEEKS PER PHASE</span>
        <span class="mono-label" style="color:var(--accent);">ITERATIVE · TRANSPARENT</span>
      </div>
    `;

    craftStepsEl.querySelectorAll(".craft-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCraft(Number(btn.getAttribute("data-step-idx")));
      });
    });
  }

  renderCraft(0);

  /* ------------------------------------------------------------------------
     9. CAPABILITIES & STACK INSPECTOR
     ------------------------------------------------------------------------ */
  const disciplineListEl = document.getElementById("discipline-list");
  const disciplineInspectorEl = document.getElementById("discipline-inspector");

  function renderDisciplines(activeIdx) {
    if (!disciplineListEl || !disciplineInspectorEl) return;

    disciplineListEl.innerHTML = data.disciplines
      .map(
        (d, idx) => `
      <button type="button" class="discipline-card ${idx === activeIdx ? "is-active" : ""}" data-disc-idx="${idx}">
        <div class="discipline-top">
          <span class="mono-label" style="color:var(--accent);">${d.code}</span>
          <span class="mono-label">${d.tools.length} TOOLS</span>
        </div>
        <h3>${d.title}</h3>
        <p>${d.tagline}</p>
      </button>`
      )
      .join("");

    const active = data.disciplines[activeIdx];
    disciplineInspectorEl.innerHTML = `
      <div class="craft-stage-anim">
        <span class="mono-label">${active.code} // PRODUCTION TELEMETRY</span>
        <h3 style="margin:0.45rem 0 0.75rem; font-size:1.65rem;">${active.title}</h3>
        <p style="margin:0; color:var(--text-secondary);">${active.notes}</p>

        <div style="margin-top:1.5rem;">
          <span class="mono-label">CORE TOOLING &amp; STANDARDS</span>
          <div class="stack-pills">
            ${active.tools.map((t) => `<span class="stack-pill">${t}</span>`).join("")}
          </div>
        </div>
      </div>

      <div class="benchmark-grid">
        ${active.benchmarks
          .map(
            (b) => `
          <div class="benchmark-box">
            <strong>${b.value}</strong>
            <span>${b.label}</span>
          </div>`
          )
          .join("")}
      </div>
    `;

    disciplineListEl.querySelectorAll(".discipline-card").forEach((card) => {
      card.addEventListener("click", () => {
        renderDisciplines(Number(card.getAttribute("data-disc-idx")));
      });
    });
  }

  renderDisciplines(0);

  /* ------------------------------------------------------------------------
     10. EXPERIENCE LEDGER, ENDORSEMENT CAROUSEL & AWARDS
     ------------------------------------------------------------------------ */
  const experienceTableEl = document.getElementById("experience-table");
  if (experienceTableEl) {
    experienceTableEl.innerHTML = data.experience
      .map(
        (exp) => `
      <div class="exp-row">
        <span class="mono-label">${exp.period}</span>
        <div class="exp-role">
          <strong>${exp.role}</strong>
          <span>${exp.company}</span>
        </div>
        <span class="exp-location">${exp.location}</span>
      </div>`
      )
      .join("");
  }

  const quoteEl = document.getElementById("endorsement-quote");
  const quoteCounterEl = document.getElementById("quote-counter");
  let quoteIdx = 0;

  function renderQuote(idx) {
    const q = data.endorsements[idx];
    if (!q || !quoteEl) return;
    quoteEl.innerHTML = `
      <div class="craft-stage-anim">
        <p>“${q.quote}”</p>
        <div class="endorsement-author">
          <strong>${q.author}</strong>
          <span>${q.role}</span>
        </div>
      </div>
    `;
    if (quoteCounterEl) {
      quoteCounterEl.textContent = `0${idx + 1} / 0${data.endorsements.length}`;
    }
  }

  renderQuote(0);

  document.getElementById("prev-quote")?.addEventListener("click", () => {
    quoteIdx = (quoteIdx - 1 + data.endorsements.length) % data.endorsements.length;
    renderQuote(quoteIdx);
  });

  document.getElementById("next-quote")?.addEventListener("click", () => {
    quoteIdx = (quoteIdx + 1) % data.endorsements.length;
    renderQuote(quoteIdx);
  });

  const awardsStripEl = document.getElementById("awards-strip");
  if (awardsStripEl) {
    awardsStripEl.innerHTML = data.awards
      .map(
        (a) => `
      <div class="award-cell">
        <span class="mono-label" style="color:var(--accent);">${a.badge}</span>
        <strong>${a.title}</strong>
        <span>${a.detail}</span>
      </div>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     11. INTERACTIVE CONTACT STUDIO & COPY FEEDBACK
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyBadge = document.getElementById("copy-badge");

  copyEmailBtn?.addEventListener("click", async () => {
    const email = "hello@aaravvance.studio";
    try {
      await navigator.clipboard.writeText(email);
      if (copyBadge) copyBadge.textContent = "Copied ✓";
      showToast("Email copied to clipboard");
      setTimeout(() => {
        if (copyBadge) copyBadge.textContent = "Copy";
      }, 2000);
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  // Multi-select Scope Chips
  document.querySelectorAll("#scope-chips .choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });

  // Single-select Budget Chips
  document.querySelectorAll("#budget-chips .choice-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#budget-chips .choice-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
    });
  });

  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("input-name")?.value.trim();
    const email = document.getElementById("input-email")?.value.trim();
    const message = document.getElementById("input-message")?.value.trim();

    if (!name || !email || !message) {
      if (formFeedback) {
        formFeedback.style.color = "var(--accent)";
        formFeedback.textContent = "PLEASE COMPLETE ALL REQUIRED FIELDS.";
      }
      showToast("Please fill in your name, email, and project brief.");
      return;
    }

    const scopes = Array.from(document.querySelectorAll("#scope-chips .choice-chip.active")).map(
      (c) => c.getAttribute("data-value")
    );
    const budget =
      document.querySelector("#budget-chips .choice-chip.active")?.getAttribute("data-value") ||
      "Custom";

    if (formFeedback) {
      formFeedback.style.color = "var(--success)";
      formFeedback.textContent = `BRIEF RECEIVED (${scopes.length || 1} SCOPE · ${budget}) — REPLYING WITHIN 24H.`;
    }
    showToast(`Thank you, ${name}! Inquiry logged for ${budget}.`);
    contactForm.reset();
  });

  /* ------------------------------------------------------------------------
     12. TOAST HELPER
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimeout = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2800);
  }
})();
