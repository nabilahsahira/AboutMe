(function () {
  "use strict";

  var EXTS = [".jpeg", ".jpg", ".JPG", ".JPEG", ".png", ".PNG", ".webp", ".jpg.jpg"];

  function initTextScaler() {
    var MIN_SCALE = 0.85;
    var MAX_SCALE = 1.35;
    var STEP = 0.1;
    var scale = Number(localStorage.getItem("ns_text_scale") || 1);

    var decBtn = document.getElementById("decFont");
    var resetBtn = document.getElementById("resetFont");
    var incBtn = document.getElementById("incFont");

    function applyScale(val) {
      scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, Number(val.toFixed(2))));
      document.documentElement.style.setProperty("--text-scale", scale);
      localStorage.setItem("ns_text_scale", scale);

      if (resetBtn) resetBtn.classList.toggle("is-active", Math.abs(scale - 1) < 0.01);
      if (decBtn) decBtn.classList.toggle("is-active", scale < 0.99);
      if (incBtn) incBtn.classList.toggle("is-active", scale > 1.01);
    }

    applyScale(scale);

    if (decBtn) {
      decBtn.addEventListener("click", function () {
        applyScale(scale - STEP);
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        applyScale(1);
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", function () {
        applyScale(scale + STEP);
      });
    }
  }

  function initClockAndGreeting() {
    function tick() {
      var clockEl = document.getElementById("clock");
      if (clockEl) {
        clockEl.textContent = new Date().toLocaleTimeString("en-GB");
      }
    }
    tick();
    setInterval(tick, 1000);

    var notifEl = document.getElementById("notif");
    if (notifEl) {
      var hour = new Date().getHours();
      var greeting = hour < 12 ? "Good morning" : hour < 19 ? "Good afternoon" : "Good evening";
      notifEl.textContent = greeting + "! Welcome to my website";
    }
  }

  var nsCandidates = [
    "nabilah1.jpeg", "nabilah1.jpg", "nabilah1.JPG", "nabilah1.JPEG", "nabilah1.png", "nabilah1.webp", "nabilah1.jpg.jpg",
    "NABILAH1.jpeg", "NABILAH1.jpg", "NABILAH1.JPG", "NABILAH1.JPEG", "NABILAH1.png", "NABILAH1.webp",
    "nabilah 1.jpeg", "nabilah 1.jpg", "nabilah 1.png", "nabilah 1.webp",
    "images/nabilah1.jpeg", "images/nabilah1.jpg", "images/nabilah1.png", "images/nabilah1.webp",
    "gallery/nabilah1.jpeg", "gallery/nabilah1.jpg", "gallery/nabilah1.png", "gallery/nabilah1.webp"
  ];

  window.tryNsExt = function (img) {
    var idx = Number(img.dataset.nsIdx || 0) + 1;
    img.dataset.nsIdx = idx;
    if (idx < nsCandidates.length) {
      img.src = nsCandidates[idx];
    } else {
      img.style.display = "none";
    }
  };

  window.tryNs3Ext = function (img) {
    var cands = [
      "nabilah2.jpeg", "nabilah2.jpg", "nabilah2.JPG", "nabilah2.JPEG", "nabilah2.png", "nabilah2.webp",
      "NABILAH2.jpeg", "NABILAH2.jpg", "NABILAH2.JPG", "NABILAH2.JPEG", "NABILAH2.png",
      "nabilah 2.jpeg", "nabilah 2.jpg", "nabilah 2.png",
      "images/nabilah2.jpeg", "images/nabilah2.jpg", "images/nabilah2.png",
      "gallery/nabilah2.jpeg", "gallery/nabilah2.jpg", "gallery/nabilah2.png"
    ];
    var idx = Number(img.dataset.idx || 0) + 1;
    img.dataset.idx = idx;
    if (idx < cands.length) {
      img.src = cands[idx];
    } else {
      img.style.display = "none";
    }
  };

  window.openHobbyPaper = function () {
    var sheet = document.getElementById("newspaperSheet");
    var wrap = document.getElementById("polaroidCarouselWrap");
    if (sheet) sheet.style.display = "none";
    if (wrap) wrap.classList.add("is-open");
  };

  window.returnToFrontPage = function () {
    var sheet = document.getElementById("newspaperSheet");
    var wrap = document.getElementById("polaroidCarouselWrap");
    if (wrap) wrap.classList.remove("is-open");
    if (sheet) sheet.style.display = "";
  };

  window.tryIcecreamExt = function (img) {
    var cands = ["icecream.jpeg", "icecream.jpg", "icecream.JPG", "icecream.png", "ice cream.jpeg", "ice cream.jpg"];
    var idx = Number(img.dataset.idx || 0) + 1;
    img.dataset.idx = idx;
    if (idx < cands.length) {
      img.src = cands[idx];
    } else {
      img.style.display = "none";
    }
  };

  window.tryMeowExt = function (img) {
    var cands = ["meow.jpeg", "meow.jpg", "meow.JPG", "meow.png", "cat.jpeg", "cat.jpg"];
    var idx = Number(img.dataset.idx || 0) + 1;
    img.dataset.idx = idx;
    if (idx < cands.length) {
      img.src = cands[idx];
    } else {
      img.style.display = "none";
    }
  };

  window.tryKdramaVideoExt = function (vid) {
    var cands = ["kdrama.mp4", "kdrama.webm", "kdrama.mov"];
    var idx = Number(vid.dataset.idx || 0) + 1;
    vid.dataset.idx = idx;
    if (idx < cands.length) {
      vid.src = cands[idx];
    }
  };

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  window.updateKdramaDuration = function () {
    var v = document.getElementById("kdramaVideo");
    var b = document.getElementById("kdramaTimeBadge");
    if (v && b) {
      b.textContent = fmtTime(v.currentTime) + " / " + fmtTime(v.duration);
    }
  };

  function renderSpeakerIcon(muted) {
    var el = document.getElementById("kdramaSpeakerIcon");
    if (!el) return;
    el.innerHTML = muted
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
  }

  window.toggleKdramaSound = function (e) {
    if (e) e.stopPropagation();
    var v = document.getElementById("kdramaVideo");
    if (!v) return;
    v.muted = !v.muted;
    renderSpeakerIcon(v.muted);
  };

  window.toggleRadio = function () {
    var disc = document.getElementById("radioDisc");
    var btn = document.getElementById("radioToggle");
    if (!disc || !btn) return;
    var paused = disc.classList.toggle("paused");
    btn.textContent = paused ? "Spin Vinyl" : "Pause Vinyl";
  };

  window.selectTrack = function (index) {
    var slots = document.querySelectorAll("#spotifyEmbedsGrid .spotify-embed-slot");
    slots.forEach(function (slot, i) {
      slot.classList.toggle("is-current", i === index);
    });
  };

  function makeEduFallback(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">'
      + '<rect width="320" height="220" fill="#F4EDE0"/>'
      + '<text x="160" y="116" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#3D281A">' + label + "</text>"
      + "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  window.tryEduPhoto = function (img, primaryBase, altBase, label) {
    var candidates = [
      primaryBase + ".jpeg", primaryBase + ".jpg", primaryBase + ".JPG", primaryBase + ".JPEG",
      primaryBase + ".png", primaryBase + ".PNG", primaryBase + ".webp",
      altBase + ".jpeg", altBase + ".jpg", altBase + ".JPG", altBase + ".png", altBase + ".webp"
    ];
    var idx = Number(img.dataset.pIdx || 0) + 1;
    img.dataset.pIdx = idx;
    if (idx < candidates.length) {
      img.src = candidates[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeEduFallback(label);
    }
  };

  window.tryDeanPhoto = function (img) {
    var bases = ["dean list", "dean list.jpeg", "dean list.jpg", "dean list.png", "deanlist", "dean", "dean1", "dean 1", "dekan", "award"];
    var list = [];
    bases.forEach(function (b) {
      if (b.indexOf(".") !== -1) {
        if (list.indexOf(b) === -1) list.push(b);
      } else {
        EXTS.forEach(function (e) {
          var candidate = b + e;
          if (list.indexOf(candidate) === -1) list.push(candidate);
        });
      }
    });
    var idx = Number(img.dataset.pIdx || 0) + 1;
    img.dataset.pIdx = idx;
    if (idx < list.length) {
      img.src = list[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeEduFallback("Dean's List Award");
    }
  };

  function makeInternFallback(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="270" viewBox="0 0 260 270">'
      + '<rect width="260" height="270" fill="#E8DFD1"/>'
      + '<text x="130" y="140" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="20" fill="#3D281A">' + label + "</text>"
      + "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  window.tryExactIntern = function (img, baseName) {
    var numMatch = baseName.match(/(\d+)$/);
    var num = numMatch ? numMatch[1] : "";
    var spaced = num ? baseName.replace(/(\d+)$/, " " + num) : baseName;
    var upperBase = baseName.toUpperCase();
    var capBase = baseName.charAt(0).toUpperCase() + baseName.slice(1);
    var names = [baseName, upperBase, capBase, spaced];
    var folders = ["", "images/", "gallery/"];
    var candidates = [];

    folders.forEach(function (dir) {
      names.forEach(function (name) {
        EXTS.forEach(function (ext) {
          var cand = dir + name + ext;
          if (candidates.indexOf(cand) === -1) candidates.push(cand);
        });
      });
    });

    var idx = Number(img.dataset.pIdx || 0) + 1;
    img.dataset.pIdx = idx;
    if (idx < candidates.length) {
      img.src = candidates[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeInternFallback(baseName);
    }
  };

  function initExperienceLightbox() {
    var modal = document.getElementById("expPhotoModal");
    if (!modal) return;

    var modalImg = document.getElementById("expModalImg");
    var modalCaption = document.getElementById("expModalCaption");
    var closeBtn = document.getElementById("expModalClose");
    var lastTrigger = null;

    function openFromThumb(thumb) {
      var img = thumb.querySelector("img");
      if (!img || !modalImg) return;
      lastTrigger = thumb;
      modalImg.src = img.currentSrc || img.src;
      modalImg.alt = img.alt || "";
      if (modalCaption) {
        modalCaption.textContent = thumb.getAttribute("data-caption") || img.alt || "";
      }
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll(".exp-hl-thumb").forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        openFromThumb(thumb);
      });
      thumb.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFromThumb(thumb);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  var FAM_SEQUENCE = [
    { key: "family1", label: "Family 01" },
    { key: "family2", label: "Family 02" },
    { key: "family3", label: "Family 03" },
    { key: "family4", label: "Family 04" },
    { key: "family5", label: "Family 05" },
    { key: "family6", label: "Family 06" }
  ];

  function buildCandidatesForKey(key) {
    var numMatch = key.match(/(\d+)$/);
    var num = numMatch ? numMatch[1] : "";
    var padded = num && num.length === 1 ? "0" + num : num;
    var variants = [
      key,
      key.toUpperCase(),
      key.replace(/(\d+)$/, " $1"),
      key.replace(/(\d+)$/, " $1").toUpperCase()
    ];
    if (num && padded) {
      variants.push("family" + padded);
      variants.push("family " + padded);
      variants.push("FAMILY " + padded);
    }
    var folders = ["", "images/", "gallery/"];
    var list = [];
    folders.forEach(function (dir) {
      variants.forEach(function (name) {
        EXTS.forEach(function (ext) {
          var candidate = dir + name + ext;
          if (list.indexOf(candidate) === -1) list.push(candidate);
        });
      });
    });
    return list;
  }

  function makeFallbackSvg(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="560" viewBox="0 0 480 560">'
      + '<rect width="480" height="560" fill="#EAE0D5"/>'
      + '<rect x="24" y="24" width="432" height="512" fill="none" stroke="#5C4332" stroke-width="2" stroke-dasharray="6 5"/>'
      + '<text x="240" y="268" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#4A3527">' + label + "</text>"
      + '<text x="240" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" letter-spacing="2" fill="#8A6D5B">ADD ' + label.toUpperCase() + " PHOTO IN FOLDER</text>"
      + "</svg>";
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  window.cycleImg = function (img) {
    var list = (img.dataset.candidates || "").split(",").filter(Boolean);
    var idx = Number(img.dataset.idx || 0) + 1;
    img.dataset.idx = idx;
    if (idx < list.length) {
      img.src = list[idx].trim();
    } else if (!img.dataset.svg) {
      img.dataset.svg = "1";
      img.src = makeFallbackSvg(img.dataset.label || img.alt || "Family Photo");
    }
  };

  function initFamilyTrack() {
    var track = document.getElementById("famScrollTrack");
    if (!track) return;
    var html = "";
    [1, 2].forEach(function () {
      FAM_SEQUENCE.forEach(function (item) {
        var cands = buildCandidatesForKey(item.key).join(",");
        html += '<div class="fam-slide-item">'
          + '<img src="' + item.key + '.jpeg" alt="' + item.label + '" data-label="' + item.label + '" data-candidates="' + cands + '" onerror="cycleImg(this)">'
          + "</div>";
      });
    });
    track.innerHTML = html;
  }

  var famAudioReadySrc = "";

  function initFamilyAudioSource(cb) {
    var audioEl = document.getElementById("famBgAudio");
    if (!audioEl) return;

    var candidates = [
      "audio.mp4", "audio", "audio.m4a", "audio.mp3", "audio.MP4", "audio.M4A", "audio.MP3", "audio.ogg", "audio.wav", "audio.mp4.mp4",
      "family.mp4", "family.mp3", "family.m4a", "family.ogg", "family.wav",
      "music.mp3", "song.mp3", "bgm.mp3"
    ];

    function testIdx(i) {
      if (i >= candidates.length) {
        if (cb) cb(false);
        return;
      }
      var probe = document.createElement("video");
      probe.preload = "metadata";
      probe.muted = true;
      probe.onloadedmetadata = function () {
        famAudioReadySrc = candidates[i];
        audioEl.src = famAudioReadySrc;
        audioEl.load();
        if (cb) cb(true);
      };
      probe.onerror = function () {
        testIdx(i + 1);
      };
      probe.src = candidates[i];
    }

    testIdx(0);
  }

  function updateFamilyAudioUI(playing) {
    var btn = document.getElementById("famSoundBtn");
    if (btn) btn.textContent = playing ? "Mute Sound" : "Play Sound";
  }

  window.toggleFamilyAudio = function () {
    var audioEl = document.getElementById("famBgAudio");
    if (!audioEl) return;

    function playNow() {
      audioEl.muted = false;
      audioEl.volume = 1;
      audioEl.play().then(function () {
        updateFamilyAudioUI(true);
      }).catch(function () {});
    }

    if (!audioEl.paused && !audioEl.muted) {
      audioEl.pause();
      updateFamilyAudioUI(false);
      return;
    }

    if (!famAudioReadySrc) {
      initFamilyAudioSource(function (ok) {
        if (ok) playNow();
      });
    } else {
      playNow();
    }
  };

  window.tryGalleryImg = function (img) {
    var list = (img.dataset.candidates || "").split(",").filter(Boolean);
    var idx = Number(img.dataset.idx || 0) + 1;
    img.dataset.idx = idx;
    if (idx < list.length) {
      img.src = list[idx].trim();
    } else {
      var card = img.closest(".gallery-card");
      if (card) card.style.display = "none";
    }
  };

  function initGalleryGrid() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;

    var html = "";
    for (var i = 1; i <= 15; i++) {
      var key = "gallery" + i;
      var num = i < 10 ? "0" + i : String(i);
      var alt = "Photo " + num;
      var cands = [];
      EXTS.forEach(function (ext) {
        cands.push(key + ext);
        cands.push(key.replace(/(\d+)$/, " $1") + ext);
        cands.push("images/" + key + ext);
        cands.push("gallery/" + key + ext);
      });

      html += '<article class="gallery-card">'
        + '<div class="gallery-frame">'
        + '<img src="' + key + '.jpeg" alt="' + alt + '" data-candidates="' + cands.join(",") + '" onerror="tryGalleryImg(this)">'
        + "</div>"
        + "</article>";
    }
    grid.innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTextScaler();
    initClockAndGreeting();
    renderSpeakerIcon(true);
    initExperienceLightbox();
    initFamilyTrack();
    if (document.getElementById("famBgAudio")) {
      initFamilyAudioSource();
    }
    initGalleryGrid();
  });
})();