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

    if (!dialog || !input || !resultsList) return;

    const items = [...resultsList.querySelectorAll("[data-command-item]")];
    let selectedIndex = -1;

    function getVisibleItems() {
      return items.filter((item) => !item.hidden);
    }

    function updateSelection(nextIndex) {
      const visible = getVisibleItems();
      for (const item of items) {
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

      if (emptyMsg) {
        emptyMsg.hidden = visibleCount > 0;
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

  initCategoryFilter();
  initCommandPalette();
  initSpotlights();
  initReadingProgress();
  initTableOfContents();
})();
