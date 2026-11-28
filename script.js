<script>
(function () {
  var MIN_SCALE = 0.85;
  var MAX_SCALE = 1.35;
  var STEP = 0.1;

  function initFontScaler() {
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
    if (decBtn) decBtn.addEventListener("click", function () { applyScale(scale - STEP); });
    if (resetBtn) resetBtn.addEventListener("click", function () { applyScale(1); });
    if (incBtn) incBtn.addEventListener("click", function () { applyScale(scale + STEP); });
  }

  function initClockAndGreeting() {
    function tick() {
      var c = document.getElementById("clock");
      if (c) c.textContent = new Date().toLocaleTimeString("en-GB");
    }
    tick();
    setInterval(tick, 1000);

    var h = new Date().getHours();
    var n = document.getElementById("notif");
    if (n) {
      var greeting = h < 12 ? "Good morning" : h < 19 ? "Good afternoon" : "Good evening";
      n.textContent = greeting + "! Welcome to my website";
    }
  }

  var nsCandidates = [
    "NS 1", "NS 1.jpeg", "NS 1.jpg", "NS 1.JPG", "NS 1.JPEG", "NS 1.png", "NS 1.webp", "NS 1.jpg.jpg",
    "ns 1", "ns 1.jpeg", "ns 1.jpg", "ns 1.JPG", "ns 1.JPEG", "ns 1.png", "ns 1.webp", "ns 1.jpg.jpg",
    "NS1", "NS1.jpeg", "NS1.jpg", "NS1.JPG", "NS1.JPEG", "NS1.png", "NS1.webp", "NS1.jpg.jpg",
    "ns1", "ns1.jpeg", "ns1.jpg", "ns1.JPG", "ns1.JPEG", "ns1.png", "ns1.webp", "ns1.jpg.jpg",
    "ns_1.jpeg", "ns_1.jpg", "ns_1.png", "ns-1.jpeg", "ns-1.jpg", "ns-1.png",
    "images/NS 1.jpeg", "images/NS 1.jpg", "images/NS1.jpg", "images/ns1.jpg",
    "gallery/NS 1.jpeg", "gallery/NS 1.jpg", "gallery/NS1.jpg", "gallery/ns1.jpg"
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

  function makePhotoPlaceholder(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 480 600">'
      + '<rect width="480" height="600" fill="#F3ECE0"/>'
      + '<rect x="22" y="22" width="436" height="556" fill="none" stroke="#6B4F3B" stroke-width="1.5"/>'
      + '<text x="240" y="290" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#3D281A">' + label + '</text>'
      + '<text x="240" y="324" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" fill="#8A6D5B">UPLOAD PHOTO TO FOLDER</text>'
      + '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function makeVintagePlaceholder(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">'
      + '<rect width="600" height="400" fill="#F4EDE0"/>'
      + '<rect x="18" y="18" width="564" height="364" fill="none" stroke="#6B4F3B" stroke-width="1.5"/>'
      + '<text x="300" y="192" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#3D281A">' + label + '</text>'
      + '<text x="300" y="228" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" letter-spacing="2" fill="#8A6D5B">ADD PHOTO IN FOLDER</text>'
      + '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  var ns3Candidates = [
    "NS 3.jpeg", "NS 3.jpg", "NS 3.JPG", "NS 3.JPEG", "NS 3.png", "NS 3.jpg.jpg",
    "ns 3.jpeg", "ns 3.jpg", "ns 3.JPG", "ns 3.JPEG", "ns 3.png", "ns 3.jpg.jpg",
    "NS3.jpeg", "NS3.jpg", "NS3.JPG", "NS3.JPEG", "NS3.png", "NS3.jpg.jpg",
    "ns3.jpeg", "ns3.jpg", "ns3.JPG", "ns3.JPEG", "ns3.png", "ns3.jpg.jpg",
    "images/NS 3.jpeg", "images/NS 3.jpg", "images/NS3.jpg", "images/ns3.jpg",
    "gallery/NS 3.jpeg", "gallery/NS 3.jpg", "gallery/NS3.jpg", "gallery/ns3.jpg"
  ];

  window.tryNs3Ext = function (img) {
    var idx = Number(img.dataset.ns3Idx || 0) + 1;
    img.dataset.ns3Idx = idx;
    if (idx < ns3Candidates.length) {
      img.src = ns3Candidates[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makePhotoPlaceholder("Nabilah Sahira");
    }
  };

  var icecreamExts = [".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".webp", ".jpg.jpg"];
  window.tryIcecreamExt = function (img) {
    var idx = Number(img.dataset.iceIdx || 0) + 1;
    img.dataset.iceIdx = idx;
    if (idx < icecreamExts.length) {
      img.src = "icecream" + icecreamExts[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeVintagePlaceholder("Ice cream");
    }
  };

  var meowExts = [".jpg", ".jpeg", ".JPG", ".JPEG", ".png", ".webp", ".jpg.jpg"];
  window.tryMeowExt = function (img) {
    var idx = Number(img.dataset.meowIdx || 0) + 1;
    img.dataset.meowIdx = idx;
    if (idx < meowExts.length) {
      img.src = "meow" + meowExts[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeVintagePlaceholder("Cats");
    }
  };

  var kdramaVideoExts = [".mp4", ".MP4", ".mov", ".MOV", ".webm", ".WEBM"];
  window.tryKdramaVideoExt = function (vid) {
    var idx = Number(vid.dataset.vidIdx || 0) + 1;
    vid.dataset.vidIdx = idx;
    if (idx < kdramaVideoExts.length) {
      vid.src = "kdrama" + kdramaVideoExts[idx];
      vid.load();
      vid.play().catch(function () {});
    } else if (!vid.dataset.fallbackImg) {
      vid.dataset.fallbackImg = "1";
      var photoBox = vid.parentElement;
      if (photoBox) {
        var img = document.createElement("img");
        img.src = "kdrama.jpeg";
        img.alt = "Watch K-drama";
        img.onerror = function () {
          var exts = [".jpg", ".JPG", ".JPEG", ".png", ".webp"];
          var k = Number(img.dataset.kIdx || 0) + 1;
          img.dataset.kIdx = k;
          if (k < exts.length) {
            img.src = "kdrama" + exts[k];
          } else if (!img.dataset.svgDone) {
            img.dataset.svgDone = "1";
            img.src = makeVintagePlaceholder("Watch K-drama");
          }
        };
        vid.replaceWith(img);
      }
    }
  };

  function formatClockTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var total = Math.floor(sec);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    return mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  window.updateKdramaDuration = function () {
    var vid = document.getElementById("kdramaVideo");
    var badge = document.getElementById("kdramaTimeBadge");
    if (!vid || !badge) return;
    badge.textContent = formatClockTime(vid.currentTime) + " / " + formatClockTime(vid.duration);
  };

  window.renderSpeakerIcon = function () {
    var vid = document.getElementById("kdramaVideo");
    var iconWrap = document.getElementById("kdramaSpeakerIcon");
    if (!iconWrap) return;
    var isMuted = !vid || vid.muted;
    if (isMuted) {
      iconWrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
    } else {
      iconWrap.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>';
    }
  };

  window.toggleKdramaSound = function (ev) {
    if (ev) ev.stopPropagation();
    var vid = document.getElementById("kdramaVideo");
    if (!vid) return;
    vid.muted = !vid.muted;
    if (!vid.muted && vid.paused) {
      vid.play().catch(function () {});
    }
    window.renderSpeakerIcon();
  };

  window.openHobbyPaper = function () {
    var sheet = document.getElementById("newspaperSheet");
    var carousel = document.getElementById("polaroidCarouselWrap");
    if (!sheet || !carousel) return;

    sheet.style.display = "none";
    carousel.classList.add("is-open");

    var vid = document.getElementById("kdramaVideo");
    if (vid) {
      vid.play().catch(function () {});
      window.updateKdramaDuration();
    }
  };

  window.returnToFrontPage = function () {
    var sheet = document.getElementById("newspaperSheet");
    var carousel = document.getElementById("polaroidCarouselWrap");
    if (!sheet || !carousel) return;

    carousel.classList.remove("is-open");
    sheet.style.display = "flex";
  };

  var radioSpinning = true;
  window.toggleRadio = function () {
    radioSpinning = !radioSpinning;
    var disc = document.getElementById("radioDisc");
    var btn = document.getElementById("radioToggle");
    if (disc) {
      if (radioSpinning) disc.classList.remove("paused");
      else disc.classList.add("paused");
    }
    if (btn) {
      btn.textContent = radioSpinning ? "Pause Vinyl" : "Spin Vinyl";
    }
  };

  window.selectTrack = function (idx) {
    var slots = document.querySelectorAll("#spotifyEmbedsGrid .spotify-embed-slot");
    slots.forEach(function (slot, i) {
      slot.classList.toggle("is-current", i === idx);
    });
    radioSpinning = true;
    var disc = document.getElementById("radioDisc");
    var btn = document.getElementById("radioToggle");
    if (disc) disc.classList.remove("paused");
    if (btn) btn.textContent = "Pause Vinyl";
  };

  function makeEduFallback(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">'
      + '<rect width="320" height="220" fill="#F4EDE0"/>'
      + '<text x="160" y="116" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="18" fill="#3D281A">' + label + '</text>'
      + '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  window.tryEduPhoto = function (img, primaryBase, altBase, label) {
    var candidates = [
      primaryBase + ".jpeg",
      primaryBase + ".jpg",
      primaryBase + ".JPG",
      primaryBase + ".JPEG",
      primaryBase + ".png",
      primaryBase + ".PNG",
      primaryBase + ".webp",
      altBase + ".jpeg",
      altBase + ".jpg",
      altBase + ".JPG",
      altBase + ".png",
      altBase + ".webp"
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
    var exts = [".jpeg", ".jpg", ".JPG", ".JPEG", ".png", ".PNG", ".webp", ""];
    var list = [];
    bases.forEach(function (b) {
      exts.forEach(function (e) {
        var candidate = b.indexOf(".") !== -1 && e === "" ? b : (b.indexOf(".") === -1 && e !== "" ? b + e : "");
        if (candidate && list.indexOf(candidate) === -1) {
          list.push(candidate);
        }
      });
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
      + '<text x="130" y="140" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="20" fill="#3D281A">' + label + '</text>'
      + '</svg>';
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  window.tryExactIntern = function (img, baseName) {
    var candidates = [
      baseName + ".jpeg",
      baseName + ".jpg",
      baseName + ".JPG",
      baseName + ".JPEG",
      baseName + ".png",
      baseName + ".webp"
    ];
    var idx = Number(img.dataset.pIdx || 0) + 1;
    img.dataset.pIdx = idx;
    if (idx < candidates.length) {
      img.src = candidates[idx];
    } else if (!img.dataset.done) {
      img.dataset.done = "1";
      img.src = makeInternFallback(baseName);
    }
  };

  var FAM_SEQUENCE = [
    { key: "family1", label: "Family 01" },
    { key: "family2", label: "Family 02" },
    { key: "family3", label: "Family 03" },
    { key: "family4", label: "Family 04" },
    { key: "family5", label: "Family 05" },
    { key: "family6", label: "Family 06" }
  ];
  var FAM_EXTS = [".jpeg", ".jpg", ".JPG", ".JPEG", ".jpg.jpg", ".png", ".webp"];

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
        FAM_EXTS.forEach(function (ext) {
          var candidate = dir + name + ext;
          if (list.indexOf(candidate) === -1) {
            list.push(candidate);
          }
        });
      });
    });
    return list;
  }

  function makeFallbackSvg(label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="560" viewBox="0 0 480 560">'
      + '<rect width="480" height="560" fill="#EAE0D5"/>'
      + '<rect x="24" y="24" width="432" height="512" fill="none" stroke="#5C4332" stroke-width="2" stroke-dasharray="6 5"/>'
      + '<text x="240" y="268" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="26" fill="#4A3527">' + label + '</text>'
      + '<text x="240" y="302" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" letter-spacing="2" fill="#8A6D5B">ADD ' + label.toUpperCase() + ' PHOTO IN FOLDER</text>'
      + '</svg>';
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

  function populateTrack() {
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
    var candidates = [
      "audio.mp4", "audio.m4a", "audio.mp3", "audio.ogg", "audio.wav", "audio.mp4.mp4", "audio",
      "family.mp3", "family.m4a", "family.ogg", "family.wav", "music.mp3", "song.mp3", "bgm.mp3"
    ];
    var audioEl = document.getElementById("famBgAudio");
    if (!audioEl) return;

    function testIdx(i) {
      if (i >= candidates.length) {
        if (cb) cb(false);
        return;
      }
      var probe = document.createElement("audio");
      probe.preload = "metadata";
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

  var GALLERY_ITEMS = [];
  for (var i = 1; i <= 15; i++) {
    var num = i < 10 ? "0" + i : String(i);
    GALLERY_ITEMS.push({ key: "gallery" + i, alt: "Photo " + num });
  }
  var GALLERY_EXTS = [".jpeg", ".jpg", ".JPG", ".JPEG", ".png", ".webp", ".jpg.jpg"];

  function buildGalleryCandidates(key) {
    var list = [];
    GALLERY_EXTS.forEach(function (ext) {
      list.push(key + ext);
      list.push(key.replace(/(\d+)$/, " $1") + ext);
      list.push("images/" + key + ext);
      list.push("gallery/" + key + ext);
    });
    return list;
  }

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

  function renderGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var html = "";
    GALLERY_ITEMS.forEach(function (item) {
      var cands = buildGalleryCandidates(item.key).join(",");
      html += '<article class="gallery-card">'
        + '<div class="gallery-frame">'
        + '<img src="' + item.key + '.jpeg" alt="' + item.alt + '" data-candidates="' + cands + '" onerror="tryGalleryImg(this)">'
        + "</div>"
        + "</article>";
    });
    grid.innerHTML = html;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initFontScaler();
    initClockAndGreeting();
    if (window.renderSpeakerIcon) window.renderSpeakerIcon();
    populateTrack();
    initFamilyAudioSource();
    renderGallery();

    var sheet = document.getElementById("newspaperSheet");
    if (sheet) {
      sheet.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          window.openHobbyPaper();
        }
      });
    }
  });
})();
</script>