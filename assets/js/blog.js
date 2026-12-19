(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.querySelector("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2400);
  }

  /* ------------------------------------------------------------------------
     1. Sticky Header Frosted State & Reading Progress Hairline
     ------------------------------------------------------------------------ */
  function initNavAndProgress() {
    const nav = document.querySelector("#nav");
    const progress = document.querySelector("#progress");
    let ticking = false;

    function update() {
      const y = window.scrollY;
      if (nav) {
        nav.classList.toggle("is-stuck", y > 18);
      }
      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     2. Live UTC+8 Clock in Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initClock() {
    const els = [
      document.querySelector("#clock"),
      document.querySelector("[data-mobile-clock]"),
    ].filter(Boolean);
    if (!els.length) return;

    function tick() {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const shanghai = new Date(utcMs + 8 * 3600000);
      const hh = String(shanghai.getHours()).padStart(2, "0");
      const mm = String(shanghai.getMinutes()).padStart(2, "0");
      const label = `UTC+8 ${hh}:${mm}`;
      for (const el of els) el.textContent = label;
    }

    tick();
    setInterval(tick, 15000);
  }

  /* ------------------------------------------------------------------------
     2b. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggleBtn = document.querySelector("#menu-toggle");
    const closeBtn = document.querySelector("#menu-close");
    const drawer = document.querySelector("#mobile-drawer");
    if (!toggleBtn || !drawer) return;

    let closeTimer = null;

    function openDrawer() {
      clearTimeout(closeTimer);
      drawer.hidden = false;
      document.body.classList.add("is-drawer-open");
      toggleBtn.setAttribute("aria-expanded", "true");
      requestAnimationFrame(() => drawer.classList.add("is-open"));
    }

    function closeDrawer(restoreFocus = false) {
      if (drawer.hidden) return;
      drawer.classList.remove("is-open");
      document.body.classList.remove("is-drawer-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        drawer.hidden = true;
      }, reducedMotion ? 0 : 280);
      if (restoreFocus) toggleBtn.focus();
    }

    toggleBtn.addEventListener("click", () => {
      if (drawer.hidden) openDrawer();
      else closeDrawer(true);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeDrawer(true));
    }

    for (const link of drawer.querySelectorAll("a")) {
      link.addEventListener("click", () => closeDrawer(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !drawer.hidden) {
        closeDrawer(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820 && !drawer.hidden) {
        closeDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Paper / Night-Ink Theme Toggle
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = document.querySelector("#theme-toggle");
    if (!btn) return;

    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.dataset.theme = theme;
      btn.textContent = theme === "dark" ? "☀" : "☾";
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "dark" ? "#161513" : "#f3f1ec");
      }
      const iframe = document.querySelector("iframe.utterances-frame");
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(
          { type: "set-theme", theme: theme === "dark" ? "github-dark" : "github-light" },
          "https://utteranc.es"
        );
      }
    }

    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    applyTheme(current);

    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal for Hairline Rules & Editorial Blocks
     ------------------------------------------------------------------------ */
  function initReveals() {
    const targets = [...document.querySelectorAll("[data-reveal], .rule:not(.is-in)")];
    if (!targets.length) return;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      for (const el of targets) el.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.02 }
    );

    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add("is-in");
      } else {
        observer.observe(el);
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Tactile Pill Button Radial Ink Fill Origin
     ------------------------------------------------------------------------ */
  function initButtonFills() {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    const buttons = document.querySelectorAll("[data-btn-fill]");
    for (const btn of buttons) {
      const setOrigin = (event) => {
        const rect = btn.getBoundingClientRect();
        btn.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        btn.style.setProperty("--my", `${event.clientY - rect.top}px`);
      };
      btn.addEventListener("pointerenter", setOrigin);
      btn.addEventListener("pointermove", setOrigin);
    }
  }

  /* ------------------------------------------------------------------------
     6. Homepage Category Filter
     ------------------------------------------------------------------------ */
  function initCategoryFilter() {
    const list = document.querySelector("#post-list");
    if (!list) return;

    const buttons = [...document.querySelectorAll(".filter-button")];
    const cards = [...list.querySelectorAll(".article-card")];
    const status = document.querySelector("#search-status");
    const noResults = document.querySelector("#no-results");

    if (!buttons.length || !cards.length) return;

    function applyCategory(category) {
      let visibleCount = 0;

      for (const card of cards) {
        const categories = (card.dataset.categories || "")
          .split("|")
          .map((item) => item.trim())
          .filter(Boolean);
        const visible = category === "all" || categories.includes(category);
        card.hidden = !visible;
        if (visible) {
          card.classList.add("is-in");
          visibleCount += 1;
        }
      }

      if (status) {
        status.textContent =
          category === "all"
            ? `共 ${visibleCount} 篇`
            : `「${category}」共 ${visibleCount} 篇`;
      }

      if (noResults) {
        noResults.hidden = visibleCount > 0;
      }
    }

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const category = button.dataset.category || "all";
        for (const other of buttons) {
          const isActive = other === button;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-pressed", String(isActive));
        }
        applyCategory(category);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Command Palette Full-Text Search (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    const dialog = document.querySelector("#search-dialog");
    const openBtn = document.querySelector("#open-search");
    const closeBtn = document.querySelector("#close-search");
    const input = document.querySelector("#command-search");
    const resultsList = document.querySelector("#command-results");
    const emptyMsg = document.querySelector("#command-empty");

    if (!dialog || !input || !resultsList) return;

    const items = [...resultsList.querySelectorAll("[data-command-item]")];
    let selectedIndex = -1;
    let indexLoaded = false;

    async function loadFullTextIndex() {
      if (indexLoaded) return;
      indexLoaded = true;
      const indexUrl = dialog.dataset.searchIndex;
      if (!indexUrl) return;
      try {
        const res = await fetch(indexUrl);
        if (!res.ok) return;
        const docs = await res.json();
        const byUrl = new Map(docs.map((doc) => [doc.url, doc]));
        for (const item of items) {
          const doc = byUrl.get(item.dataset.url);
          if (doc) {
            item.dataset.searchText = [
              doc.title,
              doc.categories,
              doc.tags,
              doc.excerpt,
              doc.content,
            ]
              .filter(Boolean)
              .join(" ");
          }
        }
        if (input.value.trim()) filterItems();
      } catch (e) {
        // Fallback silently to pre-rendered HTML search text
      }
    }

    function getVisibleItems() {
      return items.filter((item) => !item.hidden);
    }

    function updateSelection(nextIndex) {
      const visible = getVisibleItems();
      for (const item of items) item.classList.remove("is-selected");
      if (!visible.length) {
        selectedIndex = -1;
        return;
      }
      selectedIndex = ((nextIndex % visible.length) + visible.length) % visible.length;
      const activeItem = visible[selectedIndex];
      activeItem.classList.add("is-selected");
      activeItem.scrollIntoView({ block: "nearest" });
    }

    function filterItems() {
      const terms = input.value
        .trim()
        .toLocaleLowerCase()
        .split(/\s+/)
        .filter(Boolean);

      let visibleCount = 0;

      for (const item of items) {
        const haystack = (item.dataset.searchText || item.textContent || "").toLocaleLowerCase();
        const matches = terms.every((term) => haystack.includes(term));
        item.hidden = !matches;
        if (matches) visibleCount += 1;
      }

      if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
      updateSelection(visibleCount > 0 ? 0 : -1);
    }

    function openDialog() {
      if (dialog.open) return;
      loadFullTextIndex();
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      input.value = "";
      filterItems();
      requestAnimationFrame(() => input.focus());
    }

    function closeDialog() {
      if (!dialog.open) return;
      if (typeof dialog.close === "function") {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
      if (openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", openDialog);
    if (closeBtn) closeBtn.addEventListener("click", closeDialog);

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });

    input.addEventListener("input", filterItems);

    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        updateSelection(selectedIndex + 1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        updateSelection(selectedIndex - 1);
      } else if (event.key === "Enter") {
        const visible = getVisibleItems();
        if (selectedIndex >= 0 && visible[selectedIndex]) {
          const link = visible[selectedIndex].querySelector("a");
          if (link) {
            event.preventDefault();
            window.location.href = link.href;
          }
        }
      }
    });

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.open) closeDialog();
        else openDialog();
      } else if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        closeDialog();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Floating Right Chapter / Article TOC Rail
     ------------------------------------------------------------------------ */
  function initRail() {
    const rail = document.querySelector("#rail");
    const railList = document.querySelector("#rail-list");
    const railCur = document.querySelector("#rail-cur");
    const railAll = document.querySelector("#rail-all");

    if (!rail || !railList) return;

    let targets = [];
    const articleBody = document.querySelector("#article-body");

    if (articleBody && document.body.classList.contains("is-post-page")) {
      const headings = [...articleBody.querySelectorAll("h2, h3")];
      const usedIds = new Set();
      targets = headings.map((heading, index) => {
        let id = heading.id && heading.id.trim();
        if (!id) {
          const slug = heading.textContent
            .trim()
            .toLocaleLowerCase()
            .replace(/[^\p{L}\p{N}\u4e00-\u9fa5]+/gu, "-")
            .replace(/^-+|-+$/g, "");
          id = slug || `section-${index + 1}`;
        }
        let uniqueId = id;
        let suffix = 2;
        while (usedIds.has(uniqueId)) {
          uniqueId = `${id}-${suffix}`;
          suffix += 1;
        }
        usedIds.add(uniqueId);
        heading.id = uniqueId;
        return {
          el: heading,
          id: uniqueId,
          label: heading.textContent.trim(),
          level: heading.tagName,
        };
      });

      const mobileToc = document.querySelector("#mobile-toc");
      const mobileTocList = document.querySelector("#mobile-toc-list");
      if (mobileToc && mobileTocList && targets.length >= 2) {
        mobileToc.hidden = false;
        for (const target of targets) {
          const li = document.createElement("li");
          if (target.level === "H3") li.className = "is-h3";
          const a = document.createElement("a");
          a.href = `#${target.id}`;
          a.textContent = target.label;
          a.addEventListener("click", () => {
            mobileToc.open = false;
          });
          li.appendChild(a);
          mobileTocList.appendChild(li);
        }
      }
    } else {
      const chapters = [...document.querySelectorAll("[data-chapter]")];
      targets = chapters.map((section, index) => {
        if (!section.id) section.id = `chapter-${index + 1}`;
        return { el: section, id: section.id, label: section.dataset.chapter };
      });
    }

    if (targets.length < 2) {
      rail.hidden = true;
      return;
    }

    rail.hidden = false;
    if (railAll) railAll.textContent = String(targets.length).padStart(2, "0");

    const itemNodes = targets.map((target) => {
      const li = document.createElement("li");
      li.className = "rail__item";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "rail__btn";
      btn.setAttribute("aria-label", target.label);

      const name = document.createElement("span");
      name.className = "rail__name mono";
      name.textContent = target.label;

      const dot = document.createElement("i");
      dot.className = "rail__dot";
      dot.setAttribute("aria-hidden", "true");

      btn.appendChild(name);
      btn.appendChild(dot);
      btn.addEventListener("click", () => {
        target.el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      });

      li.appendChild(btn);
      railList.appendChild(li);
      return li;
    });

    function setActive(activeIdx) {
      itemNodes.forEach((node, idx) => {
        node.classList.toggle("is-on", idx === activeIdx);
      });
      if (railCur) railCur.textContent = String(activeIdx + 1).padStart(2, "0");
    }

    let ticking = false;
    function syncActive() {
      const triggerY = window.scrollY + window.innerHeight * 0.34;
      let activeIdx = 0;
      for (let i = 0; i < targets.length; i += 1) {
        const top = targets[i].el.getBoundingClientRect().top + window.scrollY;
        if (top <= triggerY) activeIdx = i;
      }
      setActive(activeIdx);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(syncActive);
        }
      },
      { passive: true }
    );
    syncActive();
  }

  /* ------------------------------------------------------------------------
     9. Post Reading Tools (Font Size & Copy Link)
     ------------------------------------------------------------------------ */
  function initPostTools() {
    const sizeButtons = [...document.querySelectorAll("[data-font-size]")];
    if (sizeButtons.length) {
      function applySize(size) {
        if (size === "large" || size === "xlarge") {
          document.documentElement.dataset.fontSize = size;
        } else {
          delete document.documentElement.dataset.fontSize;
        }
        for (const btn of sizeButtons) {
          btn.classList.toggle("is-active", (btn.dataset.fontSize || "small") === size);
        }
      }

      const initial = document.documentElement.dataset.fontSize || "small";
      applySize(initial);

      for (const btn of sizeButtons) {
        btn.addEventListener("click", () => {
          const next = btn.dataset.fontSize || "small";
          applySize(next);
          try {
            localStorage.setItem("fontSize", next);
          } catch (e) {}
        });
      }
    }

    const copyBtn = document.querySelector("[data-copy-link]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          showToast("链接已复制");
        } catch (e) {
          showToast("请手动复制地址栏链接");
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Utterances Comments (Lazy Loaded & Theme Synced)
     ------------------------------------------------------------------------ */
  function initComments() {
    const container = document.querySelector("[data-comments]");
    if (!container) return;

    function mount() {
      if (container.dataset.loaded === "true") return;
      container.dataset.loaded = "true";
      const script = document.createElement("script");
      script.src = "https://utteranc.es/client.js";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.setAttribute("repo", container.dataset.repo || "");
      script.setAttribute("issue-term", container.dataset.issueTerm || "pathname");
      if (container.dataset.label) script.setAttribute("label", container.dataset.label);
      const isDark = document.documentElement.dataset.theme === "dark";
      script.setAttribute("theme", isDark ? "github-dark" : "github-light");
      container.innerHTML = "";
      container.appendChild(script);
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            mount();
            observer.disconnect();
          }
        },
        { rootMargin: "240px 0px" }
      );
      observer.observe(container);
    } else {
      mount();
    }
  }

  /* ------------------------------------------------------------------------
     11. Site Uptime Counter & Visit Timer
     ------------------------------------------------------------------------ */
  function initUptime() {
    const section = document.querySelector("[data-runtime-start]");
    if (!section) return;

    const startMs = Date.parse(section.dataset.runtimeStart);
    if (Number.isNaN(startMs)) return;

    const elYears = section.querySelector("[data-runtime-years]");
    const elDays = section.querySelector("[data-runtime-days]");
    const elHours = section.querySelector("[data-runtime-hours]");
    const elMins = section.querySelector("[data-runtime-minutes]");
    const elSecs = section.querySelector("[data-runtime-seconds]");
    const elVisit = section.querySelector("[data-visit-timer]");
    const elProg = section.querySelector("[data-runtime-progress]");
    const elRem = section.querySelector("[data-runtime-remaining]");
    const track = section.querySelector(".uptime__track");
    const visitStart = Date.now();

    function pad(n) {
      return String(n).padStart(2, "0");
    }

    function tick() {
      const now = Date.now();
      const elapsedSec = Math.max(0, Math.floor((now - startMs) / 1000));
      const totalDays = Math.floor(elapsedSec / 86400);
      const years = Math.floor(totalDays / 365);
      const days = totalDays % 365;
      const hours = Math.floor((elapsedSec % 86400) / 3600);
      const mins = Math.floor((elapsedSec % 3600) / 60);
      const secs = elapsedSec % 60;

      if (elYears) elYears.textContent = String(years);
      if (elDays) elDays.textContent = String(days);
      if (elHours) elHours.textContent = pad(hours);
      if (elMins) elMins.textContent = pad(mins);
      if (elSecs) elSecs.textContent = pad(secs);

      const visitSec = Math.max(0, Math.floor((now - visitStart) / 1000));
      if (elVisit) {
        elVisit.textContent = `${pad(Math.floor(visitSec / 60))}:${pad(visitSec % 60)}`;
      }

      const yearSpanSec = 365 * 86400;
      const cycleSec = elapsedSec % yearSpanSec;
      const pct = Math.min(100, (cycleSec / yearSpanSec) * 100);
      const daysLeft = Math.max(0, Math.ceil((yearSpanSec - cycleSec) / 86400));
      if (elProg) elProg.style.width = `${pct.toFixed(2)}%`;
      if (track) track.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (elRem) elRem.textContent = `${pct.toFixed(1)}% · 距下个周年约 ${daysLeft} 天`;
    }

    tick();
    setInterval(tick, 1000);
  }

  initNavAndProgress();
  initClock();
  initMobileDrawer();
  initThemeToggle();
  initReveals();
  initButtonFills();
  initCategoryFilter();
  initCommandPalette();
  initRail();
  initPostTools();
  initComments();
  initUptime();
})();
