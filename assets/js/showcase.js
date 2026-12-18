document.addEventListener("DOMContentLoaded", function () {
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

  var searchInput = document.getElementById("showcase-search");
  var clearBtn = document.getElementById("showcase-clear");
  var countEl = document.getElementById("showcase-count");
  var emptyEl = document.getElementById("showcase-empty");
  var cards = Array.prototype.slice.call(document.querySelectorAll(".showcase-card"));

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
});
