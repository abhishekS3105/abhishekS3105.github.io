(function () {
  const DATA = window.PORTFOLIO_DATA || {};
  const MODULES = window.EXPERIENCE_MODULES || [];

  function esc(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  /* Live announcer & toast */
  const liveStatus = document.getElementById("live-status");
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function announce(msg, showToast = false) {
    if (liveStatus) {
      liveStatus.textContent = "";
      requestAnimationFrame(() => {
        liveStatus.textContent = msg;
      });
    }
    if (showToast && toastEl) {
      toastEl.textContent = msg;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toastEl.hidden = true;
      }, 2600);
    }
  }

  /* Theme toggle (instant cross-browser data-theme override) */
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeBtn = document.getElementById("theme-toggle");

  function getSystemScheme() {
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    const t = document.documentElement.dataset.theme;
    return t === "light" || t === "dark" ? t : getSystemScheme();
  }

  function applyTheme(target) {
    const system = getSystemScheme();
    if (!target || target === system) {
      delete document.documentElement.dataset.theme;
      if (metaScheme) metaScheme.content = "light dark";
    } else {
      document.documentElement.dataset.theme = target;
      if (metaScheme) metaScheme.content = target;
    }
  }

  themeBtn?.addEventListener("click", () => {
    const target = getRenderedScheme() === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    try {
      if (target === system) localStorage.removeItem("color-scheme");
      else localStorage.setItem("color-scheme", target);
    } catch (_) {}
    applyTheme(target);
    announce(`Switched to ${target} theme`);
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyTheme(e.newValue === "light" || e.newValue === "dark" ? e.newValue : null);
    }
  });

  document.getElementById("print-btn")?.addEventListener("click", () => window.print());

  /* Shared Native <dialog> + fallback for browsers without closedby */
  const dialog = document.getElementById("detail-dialog");
  const dialogCat = document.getElementById("dialog-cat");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogBody = document.getElementById("dialog-body");

  if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }

  dialog?.addEventListener("close", () => {
    dialog.returnValue = "";
  });

  function openSkillModal(skillName) {
    const skill = (DATA.skills || []).find((s) => s.name === skillName);
    if (!skill || !dialog) return;
    dialogCat.textContent = skill.catLabel;
    dialogTitle.textContent = skill.name;
    dialogBody.innerHTML = `
      <div>
        <div class="dialog-label">How I Use It</div>
        <p style="color:var(--text-secondary);font-size:0.96rem;line-height:1.65;">${esc(skill.detail)}</p>
      </div>
      <div>
        <div class="dialog-label">Core Focus Areas</div>
        <div class="tag-list">
          ${skill.focus.map((f) => `<span class="tag${skill.cat === "ai" ? " tag-ai" : ""}">${esc(f)}</span>`).join("")}
        </div>
      </div>
      <div>
        <div class="dialog-label">Where I&apos;ve Applied It</div>
        <ul class="dialog-list">
          ${skill.usedIn.map((u) => `<li>${esc(u)}</li>`).join("")}
        </ul>
      </div>
    `;
    if (!dialog.open) dialog.showModal();
  }

  function openModuleModal(moduleId) {
    const idx = MODULES.findIndex((m) => m.id === moduleId);
    if (idx === -1 || !dialog) return;
    const m = MODULES[idx];
    const prev = idx > 0 ? MODULES[idx - 1] : null;
    const next = idx < MODULES.length - 1 ? MODULES[idx + 1] : null;

    dialogCat.textContent = `Module ${m.moduleNumber} · ${m.period}`;
    dialogTitle.textContent = `${m.title} — ${m.company}`;
    dialogBody.innerHTML = `
      <div>
        <div class="dialog-label">Role Context &amp; Domain</div>
        <p style="color:var(--text-secondary);font-size:0.94rem;">
          <strong>${esc(m.roleContext)}</strong> · ${esc(m.location)} · ${esc(m.domain)}
        </p>
      </div>
      <div>
        <div class="dialog-label">Overview</div>
        <p style="color:var(--text-secondary);font-size:0.95rem;line-height:1.65;">${esc(m.summary)}</p>
      </div>
      <div>
        <div class="dialog-label">Key Contributions</div>
        <ul class="dialog-list">
          ${m.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>
      <div>
        <div class="dialog-label">Technologies Used in This Module</div>
        <div class="tag-list">
          ${m.technologies
            .map(
              (t) => `<span class="tag${t.ai ? " tag-ai" : ""}">${esc(t.label || t.name)}</span>`
            )
            .join("")}
        </div>
      </div>
      <div class="dialog-nav-row">
        <div>
          ${
            prev
              ? `<button type="button" class="btn btn-sm" data-modal-jump="${esc(prev.id)}">&larr; Module ${esc(prev.moduleNumber)}: ${esc(prev.shortCompany)}</button>`
              : ""
          }
        </div>
        <div>
          ${
            next
              ? `<button type="button" class="btn btn-sm" data-modal-jump="${esc(next.id)}">Module ${esc(next.moduleNumber)}: ${esc(next.shortCompany)} &rarr;</button>`
              : ""
          }
        </div>
      </div>
    `;

    dialogBody.querySelectorAll("[data-modal-jump]").forEach((btn) => {
      btn.addEventListener("click", () => openModuleModal(btn.dataset.modalJump));
    });

    if (!dialog.open) dialog.showModal();
  }

  /* Render Focus Pillars */
  function initPillars() {
    const el = document.getElementById("pillars-grid");
    if (!el || !DATA.pillars) return;
    el.innerHTML = DATA.pillars
      .map(
        (p) => `
      <article class="pillar-card${p.isAi ? " pillar-ai" : ""}">
        <span class="pillar-index">${esc(p.index)}</span>
        <h3 class="pillar-title">${esc(p.title)}</h3>
        <p class="pillar-text">${esc(p.text)}</p>
      </article>
    `
      )
      .join("");
  }

  /* Render Experience Modules (separate standalone module per role) */
  function initExperienceModules() {
    const navEl = document.getElementById("module-nav");
    const container = document.getElementById("experience-modules");
    const filterBar = document.getElementById("exp-filter-bar");
    const countEl = document.getElementById("module-count");
    const viewBtns = [...document.querySelectorAll("[data-view-mode]")];
    if (!container || !navEl) return;

    let activeFilter = "all";
    let viewMode = "all"; // "all" | "focused"
    let focusedId = MODULES[0]?.id || "";

    // Build quick module jump tabs
    navEl.innerHTML = MODULES.map(
      (m) => `
      <button type="button" class="mod-tab" data-mod-target="${esc(m.id)}" data-categories="${esc(m.categories.join(" "))}" style="--mod-color:var(--${esc(m.accent)});">
        <span class="mod-tab-num">Module ${esc(m.moduleNumber)}</span>
        <span class="mod-tab-company">${esc(m.shortCompany)}</span>
        <span class="mod-tab-period">${esc(m.period)}</span>
      </button>
    `
    ).join("");

    // Build standalone experience modules
    container.innerHTML = MODULES.map(
      (m) => `
      <article class="exp-module" id="${esc(m.id)}" data-mod-accent="${esc(m.accent)}" data-categories="${esc(m.categories.join(" "))}">
        <div class="exp-module-bar">
          <div class="exp-mod-badge-group">
            <span class="exp-mod-code">Module ${esc(m.moduleNumber)}</span>
            <span class="exp-mod-domain">${esc(m.domain)}</span>
          </div>
          <div class="exp-mod-meta">
            ${m.isCurrent ? '<span class="badge-current">Current</span>' : ""}
            <span>${esc(m.period)}</span>
          </div>
        </div>

        <div class="exp-module-body">
          <div class="exp-top">
            <div>
              <h3 class="exp-title">${esc(m.title)}</h3>
              <div class="exp-org-line">
                <span class="exp-org">${esc(m.company)}</span>
                <span class="exp-location">· ${esc(m.location)}</span>
              </div>
            </div>
            <span class="tag">${esc(m.roleContext)}</span>
          </div>

          <p class="exp-summary">${esc(m.summary)}</p>

          <ul class="exp-bullets">
            ${m.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
          </ul>

          <div class="exp-footer">
            <div class="exp-tech-wrap">
              <span class="exp-tech-label">Technologies in this module</span>
              <div class="tag-list">
                ${m.technologies
                  .map((t) => {
                    const lookup = t.skillRef || t.name;
                    const exists = (DATA.skills || []).some((s) => s.name === lookup);
                    const cls = `tag${t.ai ? " tag-ai" : ""}`;
                    if (exists) {
                      return `<button type="button" class="${cls}" data-open-skill="${esc(lookup)}">${esc(t.label || t.name)}</button>`;
                    }
                    return `<span class="${cls}">${esc(t.label || t.name)}</span>`;
                  })
                  .join("")}
              </div>
            </div>
            <div class="exp-actions">
              <button type="button" class="btn btn-sm" data-open-module="${esc(m.id)}">Open Module &rarr;</button>
            </div>
          </div>
        </div>
      </article>
    `
    ).join("");

    // Bind skill tags inside modules
    container.querySelectorAll("[data-open-skill]").forEach((btn) => {
      btn.addEventListener("click", () => openSkillModal(btn.dataset.openSkill));
    });

    // Bind module modal button
    container.querySelectorAll("[data-open-module]").forEach((btn) => {
      btn.addEventListener("click", () => openModuleModal(btn.dataset.openModule));
    });

    function applyState(scrollToTarget = false) {
      const visibleIds = [];
      const modEls = [...container.querySelectorAll(".exp-module")];
      const tabEls = [...navEl.querySelectorAll(".mod-tab")];

      modEls.forEach((el) => {
        const cats = el.dataset.categories.split(/\s+/);
        const matchesFilter = activeFilter === "all" || cats.includes(activeFilter);
        if (matchesFilter) visibleIds.push(el.id);
      });

      if (!visibleIds.includes(focusedId)) {
        focusedId = visibleIds[0] || "";
      }

      modEls.forEach((el) => {
        const matchesFilter = visibleIds.includes(el.id);
        if (viewMode === "focused") {
          el.hidden = !(matchesFilter && el.id === focusedId);
        } else {
          el.hidden = !matchesFilter;
        }
      });

      tabEls.forEach((tab) => {
        const target = tab.dataset.modTarget;
        tab.hidden = !visibleIds.includes(target);
        const isCurrent = viewMode === "focused" && target === focusedId;
        tab.classList.toggle("is-active", isCurrent);
        if (isCurrent) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      });

      if (countEl) {
        countEl.textContent =
          viewMode === "focused"
            ? `Showing 1 of ${visibleIds.length} module${visibleIds.length === 1 ? "" : "s"}`
            : `${visibleIds.length} separate module${visibleIds.length === 1 ? "" : "s"}`;
      }

      if (scrollToTarget && focusedId) {
        const el = document.getElementById(focusedId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    // Tab clicks: in focused mode switch active module; in all mode jump smoothly to module
    navEl.querySelectorAll("[data-mod-target]").forEach((tab) => {
      tab.addEventListener("click", () => {
        focusedId = tab.dataset.modTarget;
        if (viewMode === "focused") {
          applyState(false);
          announce(`Opened module ${tab.querySelector(".mod-tab-company")?.textContent || ""}`);
        } else {
          applyState(true);
        }
      });
    });

    // Filter chips
    filterBar?.querySelectorAll("[data-role-filter]").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeFilter = chip.dataset.roleFilter;
        filterBar
          .querySelectorAll("[data-role-filter]")
          .forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
        applyState(false);
        announce(`Filtered experience modules: ${chip.textContent}`);
      });
    });

    // View mode buttons
    viewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        viewMode = btn.dataset.viewMode;
        viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        applyState(false);
        announce(
          viewMode === "focused" ? "Switched to single module view" : "Switched to all modules view"
        );
      });
    });

    applyState(false);
  }

  /* Render Current Tech Spotlight + Filterable Skills Grid */
  function initTechnologies() {
    const spotlightEl = document.getElementById("spotlight-grid");
    const catBar = document.getElementById("skill-cat-bar");
    const grid = document.getElementById("skills-grid");
    const search = document.getElementById("skill-search");
    const countEl = document.getElementById("skill-count");

    if (spotlightEl && DATA.spotlights) {
      spotlightEl.innerHTML = DATA.spotlights
        .map(
          (s) => `
        <div class="spotlight-card ${esc(s.variant)}">
          <span class="spotlight-kicker">${esc(s.kicker)}</span>
          <div class="spotlight-title">${esc(s.title)}</div>
          <p class="spotlight-text">${esc(s.text)}</p>
        </div>
      `
        )
        .join("");
    }

    if (!catBar || !grid || !DATA.skills) return;

    let activeCat = "all";
    let query = "";

    catBar.innerHTML = DATA.skillCategories
      .map(
        (c, idx) =>
          `<button type="button" class="chip" data-skill-cat="${esc(c.id)}" aria-pressed="${idx === 0}">${esc(c.label)}</button>`
      )
      .join("");

    grid.innerHTML = DATA.skills
      .map((s) => {
        const hay = `${s.name} ${s.catLabel} ${s.short} ${s.detail} ${s.focus.join(" ")}`.toLowerCase();
        return `
        <button type="button" class="skill-card" data-cat="${esc(s.cat)}" data-search="${esc(hay)}" data-open-skill="${esc(s.name)}">
          <span class="skill-top-row">
            <span class="skill-cat">${esc(s.catLabel)}</span>
            ${s.current ? '<span class="skill-tag-current">Current</span>' : ""}
          </span>
          <span class="skill-name">${esc(s.name)}</span>
          <span class="skill-short">${esc(s.short)}</span>
          <span class="skill-more">View details &rarr;</span>
        </button>
      `;
      })
      .join("");

    grid.querySelectorAll("[data-open-skill]").forEach((btn) => {
      btn.addEventListener("click", () => openSkillModal(btn.dataset.openSkill));
    });

    function apply() {
      let shown = 0;
      grid.querySelectorAll(".skill-card").forEach((card) => {
        const catOk = activeCat === "all" || card.dataset.cat === activeCat;
        const qOk = !query || card.dataset.search.includes(query);
        const show = catOk && qOk;
        card.hidden = !show;
        if (show) shown++;
      });
      if (countEl) countEl.textContent = `${shown} of ${DATA.skills.length} technologies`;
    }

    catBar.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.skillCat;
        catBar
          .querySelectorAll("[data-skill-cat]")
          .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        apply();
        announce(`Filtered technologies: ${btn.textContent}`);
      });
    });

    search?.addEventListener("input", () => {
      query = search.value.trim().toLowerCase();
      apply();
    });

    apply();
  }

  /* Render Certification & Education */
  function initCredentials() {
    const certsEl = document.getElementById("certs-grid");
    const eduEl = document.getElementById("edu-list");

    if (certsEl && DATA.certifications) {
      certsEl.innerHTML = DATA.certifications
        .map(
          (c) => `
        <article class="cert-card">
          <div class="cert-header">
            <svg class="cert-badge-svg" viewBox="0 0 64 64" role="img" aria-label="Microsoft Certified Fundamentals badge">
              <path d="M32 4 L58 14 V34 C58 47 46 56 32 60 C18 56 6 47 6 34 V14 Z" fill="#0078d4" />
              <path d="M32 9 L53 17 V33 C53 43.5 43.5 51.2 32 54.8 C20.5 51.2 11 43.5 11 33 V17 Z" fill="#ffffff" />
              <rect x="11" y="21" width="42" height="12" fill="#0f172a" />
              <text x="32" y="18.2" text-anchor="middle" font-family="Inter, sans-serif" font-size="4.4" font-weight="700" fill="#0f172a">MICROSOFT</text>
              <text x="32" y="28.6" text-anchor="middle" font-family="Inter, sans-serif" font-size="4.5" font-weight="700" fill="#ffffff">FUNDAMENTALS</text>
              <polygon points="32,37 34.4,43 40.8,43 35.6,46.8 37.5,52.6 32,49 26.5,52.6 28.4,46.8 23.2,43 29.6,43" fill="#0078d4" />
            </svg>
            <div>
              <div class="cert-issuer">${esc(c.issuer)}</div>
              <h4 class="cert-title">${esc(c.title)}</h4>
            </div>
          </div>
          <p class="cert-desc">${esc(c.desc)}</p>
          <div class="cert-meta">&#9679; ${esc(c.status)}</div>
        </article>
      `
        )
        .join("");
    }

    if (eduEl && DATA.education) {
      eduEl.innerHTML = DATA.education
        .map(
          (e) => `
        <article class="edu-card">
          <div>
            <h4 class="edu-degree">${esc(e.degree)}</h4>
            <div class="edu-school">${esc(e.school)}</div>
          </div>
          <span class="edu-year">${esc(e.year)}</span>
        </article>
      `
        )
        .join("");
    }
  }

  /* Contact Copy & Mailto Draft */
  function initContact() {
    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy;
        const label = btn.dataset.copyLabel || "Value";
        try {
          await navigator.clipboard.writeText(value);
          announce(`${label} copied: ${value}`, true);
        } catch (_) {
          announce(`${label}: ${value}`, true);
        }
      });
    });

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("msg-name").value.trim();
      const subject = document.getElementById("msg-subject").value.trim();
      const body = document.getElementById("msg-body").value.trim();
      if (!name || !subject || !body) {
        if (feedback) feedback.textContent = "Please fill in all fields first.";
        announce("Please complete all form fields.");
        return;
      }
      const mailto = `mailto:${encodeURIComponent(DATA.email || "abhishek.itpro@gmail.com")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Hi Abhishek,\n\n${body}\n\nBest regards,\n${name}`)}`;
      window.location.href = mailto;
      if (feedback) feedback.textContent = "Opening an email draft in your mail app.";
      announce("Opening email draft", true);
    });
  }

  /* Scroll Spy */
  function initScrollSpy() {
    const sections = [...document.querySelectorAll("main > section[id]")];
    const links = [...document.querySelectorAll(".nav-link")];
    if (!sections.length || !links.length) return;
    function setActive(id) {
      links.forEach((a) => {
        if (a.getAttribute("href") === `#${id}`) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActive(sections[0].id);
          return;
        }
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (!vis.length) return;
        setActive(vis[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0.01, 0.2] }
    );
    sections.forEach((s) => obs.observe(s));
    setActive(sections[0].id);
  }

  initPillars();
  initExperienceModules();
  initTechnologies();
  initCredentials();
  initContact();
  initScrollSpy();
})();
