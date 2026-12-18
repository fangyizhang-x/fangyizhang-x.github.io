(function () {
  function initShowcase() {
  document.querySelectorAll(".yt-facade").forEach(function (button) {
    button.addEventListener("click", function () {
      var videoId = button.getAttribute("data-yt-id");
      if (!videoId) return;
      var wrap = button.closest(".showcase-video-wrap");
      if (!wrap) return;

      var iframe = document.createElement("iframe");
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(videoId) +
        "?autoplay=1&rel=0";
      iframe.title = button.getAttribute("data-yt-title") || "Project Demo Video";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      wrap.innerHTML = "";
      wrap.appendChild(iframe);
    });
  });

  var cards = Array.prototype.slice.call(document.querySelectorAll(".showcase-card"));

  function syncSummaryHeights() {
    var isDesktop = window.innerWidth >= 768;

    cards.forEach(function (card) {
      if (card.hidden) return;

      var videoWrap = card.querySelector(".showcase-video-wrap");
      var content = card.querySelector(".showcase-summary-content");
      var toggleBtn = card.querySelector(".showcase-summary-toggle");
      if (!content || !toggleBtn) return;

      var targetHeight = 145;
      var maxUnclampedHeight = targetHeight + 16;
      if (isDesktop && videoWrap) {
        var videoHeight = videoWrap.getBoundingClientRect().height;
        if (videoHeight > 0) {
          targetHeight = Math.max(110, Math.round(videoHeight - 28));
          maxUnclampedHeight = Math.round(videoHeight) + 4;
        }
      }

      content.style.setProperty("--summary-collapsed-height", targetHeight + "px");

      var wasClamped = content.classList.contains("is-clamped");
      if (wasClamped) {
        content.classList.remove("is-clamped");
      }
      var fullHeight = content.scrollHeight;

      if (fullHeight > maxUnclampedHeight) {
        toggleBtn.hidden = false;
        if (content.dataset.expanded === "true") {
          content.classList.remove("is-clamped");
          toggleBtn.setAttribute("aria-expanded", "true");
          toggleBtn.textContent = "Show less";
        } else {
          content.classList.add("is-clamped");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.textContent = "Read more";
        }
      } else {
        content.classList.remove("is-clamped");
        toggleBtn.hidden = true;
      }
    });
  }

  document.querySelectorAll(".showcase-summary-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      var summaryCol = button.closest(".showcase-summary");
      var content = summaryCol ? summaryCol.querySelector(".showcase-summary-content") : null;
      if (!content) return;

      var expanded = content.dataset.expanded === "true";
      if (expanded) {
        content.dataset.expanded = "false";
        content.classList.add("is-clamped");
        button.setAttribute("aria-expanded", "false");
        button.textContent = "Read more";
      } else {
        content.dataset.expanded = "true";
        content.classList.remove("is-clamped");
        button.setAttribute("aria-expanded", "true");
        button.textContent = "Show less";
      }
    });
  });

  syncSummaryHeights();
  requestAnimationFrame(syncSummaryHeights);
  window.addEventListener("load", syncSummaryHeights);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncSummaryHeights);
  }

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncSummaryHeights, 150);
  });

  var searchInput = document.getElementById("showcase-search");
  var clearBtn = document.getElementById("showcase-clear");
  var countEl = document.getElementById("showcase-count");
  var emptyEl = document.getElementById("showcase-empty");

  if (!searchInput || cards.length === 0) return;

  var total = cards.length;

  function applyFilter() {
    var raw = searchInput.value.trim().toLowerCase();
    var tokens = raw ? raw.split(/\s+/) : [];
    var visible = 0;

    cards.forEach(function (card) {
      var text = card.textContent.toLowerCase();
      var matches = tokens.every(function (token) {
        return text.indexOf(token) !== -1;
      });
      card.hidden = !matches;
      if (matches) visible += 1;
    });

    if (countEl) {
      countEl.textContent = "Showing " + visible + " of " + total + " projects";
    }
    if (clearBtn) {
      clearBtn.hidden = raw.length === 0;
    }
    if (emptyEl) {
      emptyEl.hidden = visible !== 0;
    }

    syncSummaryHeights();
  }

  searchInput.addEventListener("input", applyFilter);

  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      searchInput.value = "";
      applyFilter();
      searchInput.focus();
    });
  }

  document.querySelectorAll(".showcase-index-list a").forEach(function (link) {
    link.addEventListener("click", function () {
      var targetId = (link.getAttribute("href") || "").replace(/^#/, "");
      var target = targetId ? document.getElementById(targetId) : null;
      if (target && target.hidden && searchInput.value.trim() !== "") {
        searchInput.value = "";
        applyFilter();
      }
    });
  });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShowcase);
  } else {
    initShowcase();
  }
})();
