(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Homepage Category Filter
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
        if (visible) visibleCount += 1;
      }

      if (status) {
        status.textContent =
          category === "all"
            ? `显示 ${visibleCount} 篇文章`
            : `分类「${category}」共 ${visibleCount} 篇文章`;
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
     2. Command Palette Search Dialog (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  function initCommandPalette() {
    const dialog = document.querySelector("#search-dialog");
    const openBtn = document.querySelector("#open-search");
    const closeBtn = document.querySelector("#close-search");
    const input = document.querySelector("#command-search");
    const resultsList = document.querySelector("#command-results");
    const emptyMsg = document.querySelector("#command-empty");
    const hint = document.querySelector("#command-hint");

    if (!dialog || !input || !resultsList) return;

    let fallbackItems = [...resultsList.querySelectorAll("[data-command-item]")];
    const fallbackHTML = resultsList.innerHTML;
    let index = null;
    let indexPromise = null;
    let selectedIndex = -1;

    function loadIndex() {
      if (index) return Promise.resolve(index);
      if (indexPromise) return indexPromise;

      const cacheKey = "blog-search-index";
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          index = JSON.parse(cached);
          return Promise.resolve(index);
        }
      } catch (e) {}

      indexPromise = fetch("/search.json", { credentials: "same-origin" })
        .then((response) => {
          if (!response.ok) throw new Error("search index unavailable");
          return response.json();
        })
        .then((data) => {
          index = Array.isArray(data) ? data : [];
          try {
            sessionStorage.setItem(cacheKey, JSON.stringify(index));
          } catch (e) {}
          return index;
        })
        .catch(() => {
          index = null;
          return null;
        });

      return indexPromise;
    }

    function getVisibleItems() {
      return [...resultsList.querySelectorAll("li[data-command-item], li[data-search-result]")].filter(
        (item) => !item.hidden
      );
    }

    function updateSelection(nextIndex) {
      const visible = getVisibleItems();
      for (const item of resultsList.children) {
        item.classList.remove("is-selected");
      }
      if (!visible.length) {
        selectedIndex = -1;
        return;
      }
      selectedIndex = ((nextIndex % visible.length) + visible.length) % visible.length;
      const activeItem = visible[selectedIndex];
      activeItem.classList.add("is-selected");
      activeItem.scrollIntoView({ block: "nearest" });
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    function highlight(text, terms) {
      let safe = escapeHtml(text);
      for (const term of terms) {
        const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        safe = safe.replace(new RegExp(`(${escaped})`, "gi"), "<mark>$1</mark>");
      }
      return safe;
    }

    function buildSnippet(content, terms) {
      if (!content) return "";
      const lower = content.toLocaleLowerCase();
      let firstIndex = -1;
      for (const term of terms) {
        const position = lower.indexOf(term);
        if (position !== -1 && (firstIndex === -1 || position < firstIndex)) firstIndex = position;
      }
      if (firstIndex === -1) return content.slice(0, 90) + (content.length > 90 ? "…" : "");
      const start = Math.max(0, firstIndex - 36);
      const end = Math.min(content.length, firstIndex + 84);
      return (start > 0 ? "…" : "") + content.slice(start, end) + (end < content.length ? "…" : "");
    }

    function renderFromIndex(terms) {
      if (!terms.length) {
        resultsList.innerHTML = "";
        return;
      }

      const matches = [];
      for (const post of index) {
        const haystack = `${post.title} ${post.excerpt} ${post.content} ${post.tags} ${post.categories}`.toLocaleLowerCase();
        if (!terms.every((term) => haystack.includes(term))) continue;
        const titleHit = terms.some((term) => post.title.toLocaleLowerCase().includes(term));
        const tagHit = terms.some((term) => `${post.tags} ${post.categories}`.toLocaleLowerCase().includes(term));
        matches.push({ post, score: (titleHit ? 3 : 0) + (tagHit ? 1 : 0) });
      }

      matches.sort((a, b) => b.score - a.score || String(b.post.date).localeCompare(String(a.post.date)));
      const limited = matches.slice(0, 50);

      resultsList.innerHTML = limited
        .map(({ post }) => {
          const snippet = buildSnippet(post.content, terms);
          return `<li data-search-result>
            <a href="${escapeHtml(post.url)}">
              <span class="command-result-title">${highlight(post.title, terms)}</span>
              <span class="command-result-meta">${escapeHtml(post.date)} · ${escapeHtml(post.categories)}</span>
              ${snippet ? `<span class="command-result-excerpt">${highlight(snippet, terms)}</span>` : ""}
            </a>
          </li>`;
        })
        .join("");

      return limited.length;
    }

    function filterFallback(terms) {
      let visibleCount = 0;
      for (const item of fallbackItems) {
        const haystack = (item.dataset.searchText || item.textContent || "").toLocaleLowerCase();
        const matches = terms.every((term) => haystack.includes(term));
        item.hidden = !matches;
        if (matches) visibleCount += 1;
      }
      return visibleCount;
    }

    function filterItems() {
      const terms = input.value
        .trim()
        .toLocaleLowerCase()
        .split(/\s+/)
        .filter(Boolean);

      let visibleCount = 0;

      if (index) {
        if (terms.length) {
          visibleCount = renderFromIndex(terms) || 0;
        } else {
          resultsList.innerHTML = fallbackHTML;
          fallbackItems = [...resultsList.querySelectorAll("[data-command-item]")];
          visibleCount = fallbackItems.length;
        }
      } else {
        visibleCount = filterFallback(terms);
      }

      if (emptyMsg) {
        emptyMsg.hidden = visibleCount > 0 || (!index && terms.length === 0);
      }

      updateSelection(visibleCount > 0 ? 0 : -1);
    }

    function openDialog() {
      if (dialog.open) return;
      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
      input.value = "";
      filterItems();
      requestAnimationFrame(() => input.focus());

      if (!index) {
        loadIndex().then((loaded) => {
          if (loaded) {
            if (hint) hint.textContent = "支持全文检索标题、标签、摘要与正文 · 使用 ↑ ↓ 选择";
            filterItems();
          }
        });
      }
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

    if (openBtn) {
      openBtn.addEventListener("click", openDialog);
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeDialog);
    }

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        closeDialog();
      }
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
      const isK = event.key.toLowerCase() === "k";
      if ((event.metaKey || event.ctrlKey) && isK) {
        event.preventDefault();
        if (dialog.open) {
          closeDialog();
        } else {
          openDialog();
        }
        return;
      }

      if (event.key === "Escape" && dialog.open) {
        event.preventDefault();
        closeDialog();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Glass Card Cursor Spotlight
     ------------------------------------------------------------------------ */
  function initSpotlights() {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    const cards = document.querySelectorAll("[data-spotlight]");
    for (const card of cards) {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
        card.style.setProperty("--spot-opacity", "1");
      });

      card.addEventListener("pointerleave", () => {
        card.style.setProperty("--spot-opacity", "0");
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Reading Progress Bar
     ------------------------------------------------------------------------ */
  function initReadingProgress() {
    const fill = document.querySelector("#reading-progress-fill");
    if (!fill) return;

    let ticking = false;

    function updateProgress() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      fill.style.width = `${(ratio * 100).toFixed(2)}%`;
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );

    updateProgress();
  }

  /* ------------------------------------------------------------------------
     5. Article Table of Contents & Active Heading Highlight
     ------------------------------------------------------------------------ */
  function initTableOfContents() {
    const tocList = document.querySelector("#table-of-contents");
    const tocPanel = document.querySelector("#toc-panel");
    const articleBody = document.querySelector(".article-body");
    const postLayout = document.querySelector(".post-layout");

    if (!tocList || !tocPanel || !articleBody) return;

    const headings = [...articleBody.querySelectorAll("h2, h3")];
    if (!headings.length) {
      tocPanel.classList.add("is-empty");
      if (postLayout) postLayout.classList.add("has-no-toc");
      return;
    }

    const usedIds = new Set();
    const linkMap = new Map();

    headings.forEach((heading, index) => {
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

      const li = document.createElement("li");
      li.className = heading.tagName === "H3" ? "toc-item-h3" : "toc-item-h2";

      const link = document.createElement("a");
      link.className = "toc-link";
      link.href = `#${uniqueId}`;
      link.textContent = heading.textContent.trim();

      li.appendChild(link);
      tocList.appendChild(li);
      linkMap.set(uniqueId, link);
    });

    function setActive(id) {
      for (const [headingId, link] of linkMap.entries()) {
        link.classList.toggle("is-active", headingId === id);
      }
    }

    setActive(headings[0].id);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

          if (visible.length) {
            setActive(visible[0].target.id);
          }
        },
        {
          rootMargin: "-96px 0px -65% 0px",
          threshold: 0,
        }
      );

      for (const heading of headings) {
        observer.observe(heading);
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Site Runtime Counter (live uptime, anniversary progress, visit timer)
     ------------------------------------------------------------------------ */
  function initSiteRuntime() {
    const card = document.querySelector("[data-runtime-start]");
    if (!card) return;

    const start = new Date(card.dataset.runtimeStart).getTime();
    if (Number.isNaN(start)) return;

    const yearsEl = card.querySelector("[data-runtime-years]");
    const daysEl = card.querySelector("[data-runtime-days]");
    const hoursEl = card.querySelector("[data-runtime-hours]");
    const minutesEl = card.querySelector("[data-runtime-minutes]");
    const secondsEl = card.querySelector("[data-runtime-seconds]");
    const progressEl = card.querySelector("[data-runtime-progress]");
    const progressTrack = card.querySelector(".runtime-progress-track");
    const remainingEl = card.querySelector("[data-runtime-remaining]");
    const visitEl = document.querySelector("[data-visit-timer]");

    const pad = (value) => String(value).padStart(2, "0");

    function update() {
      const now = Date.now();
      const elapsed = Math.max(0, now - start);
      const totalSeconds = Math.floor(elapsed / 1000);
      const totalDays = Math.floor(totalSeconds / 86400);
      const years = Math.floor(totalDays / 365);
      const days = totalDays % 365;
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      if (yearsEl) yearsEl.textContent = years.toLocaleString("zh-CN");
      if (daysEl) daysEl.textContent = days.toLocaleString("zh-CN");
      if (hoursEl) hoursEl.textContent = pad(hours);
      if (minutesEl) minutesEl.textContent = pad(minutes);
      if (secondsEl) secondsEl.textContent = pad(seconds);

      const yearMs = 365 * 86400 * 1000;
      const progress = Math.min(100, Math.max(0, (elapsed / yearMs) * 100));
      if (progressEl) progressEl.style.width = `${progress.toFixed(2)}%`;
      if (progressTrack) {
        progressTrack.setAttribute("aria-valuenow", Math.round(progress));
      }
      if (remainingEl) {
        remainingEl.textContent =
          elapsed >= yearMs
            ? "已经满一周年了"
            : `距一周年还有 ${Math.max(0, Math.ceil((yearMs - elapsed) / 86400000))} 天`;
      }
    }

    update();
    window.setInterval(update, 1000);

    if (visitEl) {
      const visitStart = Date.now();
      const updateVisit = () => {
        const total = Math.floor((Date.now() - visitStart) / 1000);
        visitEl.textContent = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
      };
      updateVisit();
      window.setInterval(updateVisit, 1000);
    }
  }

  /* ------------------------------------------------------------------------
     7. Back to Top Button
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    const button = document.querySelector("#back-to-top");
    if (!button) return;

    let ticking = false;

    function updateVisibility() {
      button.classList.toggle("is-visible", window.scrollY > 480);
      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateVisibility);
        }
      },
      { passive: true }
    );

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    });

    updateVisibility();
  }

  /* ------------------------------------------------------------------------
     8. Theme Toggle (dark / light, persisted)
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const button = document.querySelector("#theme-toggle");
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: light)");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function currentTheme() {
      return root.dataset.theme === "light" ? "light" : "dark";
    }

    function applyTheme(theme) {
      root.dataset.theme = theme;
      if (themeColor) themeColor.setAttribute("content", theme === "light" ? "#eef2f9" : "#06080f");
      if (button) {
        button.textContent = theme === "light" ? "☀" : "☾";
        button.setAttribute("aria-label", theme === "light" ? "切换到深色主题" : "切换到浅色主题");
        button.setAttribute("title", theme === "light" ? "切换到深色主题" : "切换到浅色主题");
      }
      document.querySelectorAll("iframe.utterances").forEach((frame) => {
        try {
          frame.contentWindow.postMessage({ type: "set-theme", value: theme === "light" ? "github-light" : "github-dark" }, "*");
        } catch (e) {}
      });
    }

    applyTheme(currentTheme());

    if (button) {
      button.addEventListener("click", () => {
        const next = currentTheme() === "light" ? "dark" : "light";
        try {
          localStorage.setItem("theme", next);
        } catch (e) {}
        applyTheme(next);
      });
    }

    if (media && media.addEventListener) {
      media.addEventListener("change", () => {
        let stored = null;
        try {
          stored = localStorage.getItem("theme");
        } catch (e) {}
        if (!stored) applyTheme(media.matches ? "light" : "dark");
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Reading Font Size Preference
     ------------------------------------------------------------------------ */
  function initFontSizePreference() {
    const buttons = [...document.querySelectorAll("[data-font-size]")];
    if (!buttons.length) return;
    const root = document.documentElement;

    function apply(size) {
      if (size === "large" || size === "xlarge") {
        root.dataset.fontSize = size;
      } else {
        delete root.dataset.fontSize;
      }
      buttons.forEach((button) => {
        button.classList.toggle("is-active", (button.dataset.fontSize || "small") === size);
      });
    }

    let stored = "small";
    try {
      stored = localStorage.getItem("fontSize") || "small";
    } catch (e) {}
    apply(stored);

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const size = button.dataset.fontSize || "small";
        try {
          localStorage.setItem("fontSize", size);
        } catch (e) {}
        apply(size);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Copy Link & Share
     ------------------------------------------------------------------------ */
  function initShareTools() {
    const copyButton = document.querySelector("[data-copy-link]");
    if (!copyButton) return;
    const original = copyButton.textContent;

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }

    copyButton.addEventListener("click", async () => {
      try {
        await copyText(window.location.href);
        copyButton.textContent = "已复制 ✓";
      } catch (e) {
        copyButton.textContent = "复制失败";
      }
      window.setTimeout(() => {
        copyButton.textContent = original;
      }, 1800);
    });
  }

  /* ------------------------------------------------------------------------
     11. Utterances Comments (lazy load on scroll)
     ------------------------------------------------------------------------ */
  function initComments() {
    const container = document.querySelector("[data-comments]");
    if (!container) return;

    const repo = container.dataset.repo;
    const issueTerm = container.dataset.issueTerm || "pathname";
    const label = container.dataset.label || "comment";
    if (!repo) return;

    let loaded = false;

    function loadComments() {
      if (loaded) return;
      loaded = true;
      const script = document.createElement("script");
      script.src = "https://utteranc.es/client.js";
      script.setAttribute("repo", repo);
      script.setAttribute("issue-term", issueTerm);
      script.setAttribute("label", label);
      script.setAttribute("theme", document.documentElement.dataset.theme === "light" ? "github-light" : "github-dark");
      script.setAttribute("crossorigin", "anonymous");
      script.async = true;
      script.onerror = () => {
        const fallback = container.querySelector(".comments-fallback");
        if (fallback) fallback.textContent = "评论暂时加载失败，请稍后刷新重试。";
      };
      container.innerHTML = "";
      container.appendChild(script);
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            loadComments();
          }
        },
        { rootMargin: "200px 0px" }
      );
      observer.observe(container);
    } else {
      loadComments();
    }
  }

  initCategoryFilter();
  initCommandPalette();
  initThemeToggle();
  initFontSizePreference();
  initShareTools();
  initComments();
  initSpotlights();
  initReadingProgress();
  initTableOfContents();
  initSiteRuntime();
  initBackToTop();
})();
