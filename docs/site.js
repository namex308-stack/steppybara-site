(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var isArabic =
    document.documentElement.lang === "ar" ||
    document.documentElement.dir === "rtl";

  var manifestLink = document.querySelector('link[rel="manifest"]');
  var assetBase = manifestLink
    ? (manifestLink.getAttribute("href") || "").replace(/manifest\.webmanifest$/, "")
    : "";

  var STAGES = [
    {
      stage: 1,
      minSteps: 0,
      img: "assets/sleep_a_3a38b74a.webp",
      en: {
        name: "Little Pebble",
        desc: "The beginning of your walking journey together."
      },
      ar: {
        name: "الحصاة الصغيرة",
        desc: "بداية رحلة المشي معاً بخطوات هادئة."
      }
    },
    {
      stage: 2,
      minSteps: 25000,
      img: "assets/sleep_b_e0ef7a92.webp",
      en: {
        name: "Curious Walker",
        desc: "Curiosity grows with your first 25,000 lifetime steps."
      },
      ar: {
        name: "الماشي الفضولي",
        desc: "ينمو الفضول مع أول 25,000 خطوة في مسيرتك."
      }
    },
    {
      stage: 3,
      minSteps: 100000,
      img: "assets/chill_side_e6fe0e9e.webp",
      en: {
        name: "Park Stroller",
        desc: "A relaxed companion for parks and everyday paths."
      },
      ar: {
        name: "متنزّه الحدائق",
        desc: "رفيق هادئ للحدائق والمسارات اليومية."
      }
    },
    {
      stage: 4,
      minSteps: 250000,
      img: "assets/idle_stand_fde3e00b.webp",
      en: {
        name: "Happy Trotter",
        desc: "Cheerful momentum built from a quarter-million steps."
      },
      ar: {
        name: "العدّاء السعيد",
        desc: "زخم مبهج بُني من ربع مليون خطوة."
      }
    },
    {
      stage: 5,
      minSteps: 500000,
      img: "assets/walk_9ef9ecc5.webp",
      en: {
        name: "Trail Hiker",
        desc: "Half a million lifetime steps into the journey."
      },
      ar: {
        name: "مستكشف الدروب",
        desc: "نصف مليون خطوة إجمالية في الرحلة."
      }
    },
    {
      stage: 6,
      minSteps: 1000000,
      img: "assets/orange_ba5d2a7b.webp",
      en: {
        name: "Golden Meadow",
        desc: "One million lifetime steps, celebrated in golden calm."
      },
      ar: {
        name: "المرج الذهبي",
        desc: "مليون خطوة إجمالية، احتفال بهدوء ذهبي."
      }
    },
    {
      stage: 7,
      minSteps: 2000000,
      img: "assets/run_a_9320a3e0.webp",
      en: {
        name: "Sunlit Champion",
        desc: "Two million lifetime steps of shared momentum."
      },
      ar: {
        name: "بطل الشمس",
        desc: "مليونا خطوة إجمالية من الزخم المشترك."
      }
    },
    {
      stage: 8,
      minSteps: 5000000,
      img: "assets/flex_0ea2edb8.webp",
      en: {
        name: "Legend of the Path",
        desc: "Five million lifetime steps—the legend of the path."
      },
      ar: {
        name: "أسطورة الدرب",
        desc: "خمسة ملايين خطوة إجمالية — أسطورة الدرب."
      }
    }
  ];

  var MAX_STEPS = 5000000;

  function formatNumber(n) {
    return Number(n).toLocaleString("en-US");
  }

  function stageForSteps(steps) {
    var current = STAGES[0];
    for (var i = 0; i < STAGES.length; i++) {
      if (steps >= STAGES[i].minSteps) {
        current = STAGES[i];
      }
    }
    return current;
  }

  function triggerSwapAnimation(imgEl) {
    if (!imgEl) return;
    imgEl.classList.remove("is-swapping");
    void imgEl.offsetWidth;
    imgEl.classList.add("is-swapping");
  }

  function closeAllDropdowns(except) {
    document.querySelectorAll("[data-dropdown].is-open").forEach(function (dd) {
      if (dd === except) return;
      dd.classList.remove("is-open");
      var trigger = dd.querySelector("[aria-expanded]");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
        var menuId = trigger.getAttribute("aria-controls");
        var menu = menuId ? document.getElementById(menuId) : null;
        if (menu) menu.hidden = true;
      }
    });
  }

  function initDropdowns() {
    var dropdowns = document.querySelectorAll("[data-dropdown]");
    if (!dropdowns.length) return;

    dropdowns.forEach(function (dd) {
      var trigger = dd.querySelector("[aria-expanded]");
      var menuId = trigger ? trigger.getAttribute("aria-controls") : null;
      var menu = menuId ? document.getElementById(menuId) : null;
      if (!trigger || !menu) return;

      trigger.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var willOpen = menu.hidden;
        closeAllDropdowns(willOpen ? dd : null);
        menu.hidden = !willOpen;
        dd.classList.toggle("is-open", willOpen);
        trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });

      menu.querySelectorAll("a, button").forEach(function (item) {
        item.addEventListener("click", function () {
          closeAllDropdowns(null);
        });
      });
    });

    document.addEventListener("click", function (ev) {
      if (!ev.target.closest("[data-dropdown]")) {
        closeAllDropdowns(null);
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        var openTrigger = document.querySelector(
          "[data-dropdown].is-open [aria-expanded]"
        );
        closeAllDropdowns(null);
        if (openTrigger && typeof openTrigger.focus === "function") {
          openTrigger.focus();
        }
      }
    });
  }

  function initCountUps() {
    var els = document.querySelectorAll("[data-count-up]");
    if (!els.length) return;
    var reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !window.requestAnimationFrame) return;

    els.forEach(function (el) {
      var target = parseInt(el.getAttribute("data-count-up") || "0", 10);
      var suffix = el.getAttribute("data-count-suffix") || "";
      if (target <= 0) {
        el.textContent = "0" + suffix;
        return;
      }
      var start = null;
      var duration = 680;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / duration);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  var toastEl = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl || !message) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  function copyText(text, successMessage) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(successMessage);
        },
        function () {
          fallbackCopy(text, successMessage);
        }
      );
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function fallbackCopy(text, successMessage) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMessage);
    } catch (_) {
      /* ignore */
    }
    document.body.removeChild(ta);
  }

  /* ---- 1. Config Hydration ---- */
  function applyConfig() {
    var cfg = window.STEPPYBARA_SITE_CONFIG || {};
    var playLinks = document.querySelectorAll("[data-play-cta], #share-cta");
    playLinks.forEach(function (el) {
      if (cfg.playUrl) {
        el.setAttribute("href", cfg.playUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("aria-disabled");
      } else {
        el.setAttribute("aria-disabled", "true");
        el.addEventListener("click", function (ev) {
          ev.preventDefault();
          showToast(
            isArabic
              ? "التطبيق قادم قريباً على Google Play."
              : "Coming soon on Google Play."
          );
        });
      }
    });

    if (cfg.supportEmail) {
      document
        .querySelectorAll("[data-support-email-text]")
        .forEach(function (el) {
          el.textContent = cfg.supportEmail;
          el.classList.remove("support-pending");
        });
      document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
        btn.setAttribute("data-copy-email", cfg.supportEmail);
        btn.hidden = false;
        btn.disabled = false;
      });
    }

    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var email = btn.getAttribute("data-copy-email");
        if (!email) return;
        copyText(
          email,
          isArabic ? "تم نسخ البريد الإلكتروني." : "Support email copied."
        );
      });
    });

    if (cfg.social) {
      Object.keys(cfg.social).forEach(function (key) {
        var url = cfg.social[key];
        if (!url) return;
        document
          .querySelectorAll('[data-social="' + key + '"]')
          .forEach(function (a) {
            a.setAttribute("href", url);
          });
      });
    }
  }

  /* ---- 2. Scroll Reveal ---- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    var reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* ---- 3. Mobile Navigation Drawer ---- */
  function initMobileNav() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      setOpen(!expanded);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        btn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  /* ---- 3b. Header Scroll Elevation ---- */
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- 4. Privacy Modal ---- */
  function initPrivacyModal() {
    var modal = document.getElementById("privacy-modal");
    if (!modal) return;

    var closeBtn = document.getElementById("close-privacy-btn");
    var doneBtn = document.getElementById("privacy-done-btn");
    var triggers = document.querySelectorAll('[data-open-privacy="true"]');
    var lastTrigger = null;

    function openModal(trigger) {
      lastTrigger = trigger || null;
      modal.hidden = false;
      document.body.classList.add("modal-open");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.classList.remove("modal-open");
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (t) {
      t.addEventListener("click", function (ev) {
        ev.preventDefault();
        openModal(t);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (doneBtn) doneBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ---- 5. Hero Interactive Stage Switcher ---- */
  function initHeroPreview() {
    var buttons = document.querySelectorAll("[data-preview-steps]");
    if (!buttons.length) return;

    var stageImg = document.getElementById("hero-stage-img");
    var stageBadge = document.getElementById("hero-stage-badge");
    var poseLabel = document.getElementById("hero-pose-label");
    var stepCount = document.getElementById("hero-step-count");
    var pctBadge = document.getElementById("hero-pct-badge");
    var progressFill = document.getElementById("hero-progress-fill");
    var ringFg = document.getElementById("hero-ring-fg");
    var dropdownLabel = document.getElementById("hero-stage-dropdown-label");
    var CIRCUMFERENCE = 113.1;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var steps = parseInt(btn.getAttribute("data-preview-steps") || "0", 10);
        var stageNum = parseInt(
          btn.getAttribute("data-preview-stage") || "1",
          10
        );
        var imgPath = btn.getAttribute("data-preview-img");
        var meta =
          STAGES.find(function (s) {
            return s.stage === stageNum;
          }) || stageForSteps(steps);
        var copy = isArabic ? meta.ar : meta.en;

        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });

        if (stageImg && imgPath) {
          stageImg.src = imgPath;
          stageImg.removeAttribute("srcset");
          stageImg.alt = copy.name;
          triggerSwapAnimation(stageImg);
        }
        if (stageBadge) {
          stageBadge.textContent = isArabic
            ? "المرحلة " + meta.stage + " / 8"
            : "Stage " + meta.stage + " / 8";
        }
        if (poseLabel) {
          poseLabel.textContent = copy.name;
        }
        if (dropdownLabel) {
          dropdownLabel.textContent = isArabic
            ? "معاينة المرحلة " + meta.stage + ": " + copy.name
            : "Preview Stage " + meta.stage + ": " + copy.name;
        }
        if (stepCount) {
          stepCount.textContent = formatNumber(steps);
        }

        var rawPct = (steps / MAX_STEPS) * 100;
        var displayPct =
          rawPct < 1 && steps > 0 ? rawPct.toFixed(1) : Math.round(rawPct);
        var barPct = Math.max(2, Math.min(100, rawPct));

        if (pctBadge) {
          pctBadge.textContent = displayPct + "%";
        }
        if (progressFill) {
          progressFill.style.width = barPct + "%";
        }
        if (ringFg) {
          var offset =
            CIRCUMFERENCE * (1 - Math.min(1, Math.max(0.02, rawPct / 100)));
          ringFg.setAttribute("stroke-dashoffset", offset.toFixed(1));
        }
      });
    });
  }

  /* ---- 6. Interactive Evolution Simulator ---- */
  function initSimulator() {
    var slider = document.getElementById("step-simulator-slider");
    if (!slider) return;

    var imgEl = document.getElementById("sim-stage-img");
    var titleEl = document.getElementById("sim-stage-title");
    var stepValEl = document.getElementById("sim-step-value");
    var descEl = document.getElementById("sim-stage-desc");
    var presetBtns = document.querySelectorAll("[data-sim-steps]");
    var poseBtns = document.querySelectorAll("[data-pose-img]");
    var stageDropdownLabel = document.getElementById("sim-stage-dropdown-label");
    var poseDropdownLabel = document.getElementById("sim-pose-dropdown-label");
    var stageCards = document.querySelectorAll("[data-stage-card]");
    var toggleStagesBtn = document.getElementById("toggle-stages-btn");
    var stagesDrawer = document.getElementById("stages-drawer-panel");
    var lastStage = null;

    function render(steps) {
      var clamped = Math.max(0, Math.min(MAX_STEPS, Number(steps) || 0));
      var info = stageForSteps(clamped);
      var copy = isArabic ? info.ar : info.en;

      slider.value = String(clamped);
      if (stepValEl) stepValEl.textContent = formatNumber(clamped);
      if (titleEl) {
        titleEl.textContent = isArabic
          ? "المرحلة " + info.stage + " — " + copy.name
          : "Stage " + info.stage + " — " + copy.name;
      }
      if (descEl) descEl.textContent = copy.desc;
      if (stageDropdownLabel) {
        stageDropdownLabel.textContent = isArabic
          ? "الانتقال إلى المرحلة: " + info.stage + " — " + copy.name
          : "Jump to Stage: " + info.stage + " — " + copy.name;
      }
      if (poseDropdownLabel) {
        poseDropdownLabel.textContent = isArabic
          ? "معاينة الوضعيات الحية"
          : "Live Pose Preview";
      }
      if (imgEl) {
        imgEl.src = assetBase + info.img;
        imgEl.removeAttribute("srcset");
        imgEl.alt = copy.name;
        if (lastStage !== info.stage) {
          triggerSwapAnimation(imgEl);
          lastStage = info.stage;
        }
      }

      presetBtns.forEach(function (b) {
        var bSteps = Number(b.getAttribute("data-sim-steps"));
        b.classList.toggle("is-active", bSteps === clamped);
      });

      poseBtns.forEach(function (b) {
        b.classList.remove("is-active");
      });

      stageCards.forEach(function (card) {
        var cardStage = Number(card.getAttribute("data-stage-card"));
        card.classList.toggle("is-highlighted", cardStage === info.stage);
      });
    }

    slider.addEventListener("input", function () {
      render(slider.value);
    });

    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        render(btn.getAttribute("data-sim-steps"));
      });
    });

    poseBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var poseImg = btn.getAttribute("data-pose-img");
        var poseName = btn.getAttribute("data-pose-name") || "";
        var poseDesc = btn.getAttribute("data-pose-desc") || "";
        poseBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        if (imgEl && poseImg) {
          imgEl.src = poseImg;
          imgEl.removeAttribute("srcset");
          imgEl.alt = poseName;
          triggerSwapAnimation(imgEl);
        }
        if (titleEl && poseName) titleEl.textContent = poseName;
        if (descEl && poseDesc) descEl.textContent = poseDesc;
        if (poseDropdownLabel && poseName) {
          poseDropdownLabel.textContent =
            (isArabic ? "الوضعية: " : "Pose: ") + poseName;
        }
      });
    });

    if (toggleStagesBtn && stagesDrawer) {
      toggleStagesBtn.addEventListener("click", function () {
        var willOpen = stagesDrawer.hidden;
        stagesDrawer.hidden = !willOpen;
        toggleStagesBtn.setAttribute(
          "aria-expanded",
          willOpen ? "true" : "false"
        );
        toggleStagesBtn.classList.toggle("is-open", willOpen);
        var labelSpan = toggleStagesBtn.querySelector("span");
        if (labelSpan) {
          labelSpan.textContent = isArabic
            ? willOpen
              ? "إخفاء المراحل الثماني"
              : "عرض المراحل الثماني"
            : willOpen
              ? "Hide All 8 Stages"
              : "Browse All 8 Stages";
        }
        if (willOpen) {
          stagesDrawer.querySelectorAll(".reveal").forEach(function (card) {
            card.classList.add("is-visible");
          });
        }
      });
    }

    stageCards.forEach(function (card) {
      var cardStage = Number(card.getAttribute("data-stage-card"));
      var stageInfo = STAGES[cardStage - 1];
      if (!stageInfo) return;
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.addEventListener("click", function () {
        render(stageInfo.minSteps);
      });
      card.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          render(stageInfo.minSteps);
        }
      });
    });

    render(slider.value);
  }

  /* ---- 7. Screens Carousel ---- */
  function initCarousel() {
    var track = document.getElementById("screens-track");
    var prevBtn = document.getElementById("carousel-prev");
    var nextBtn = document.getElementById("carousel-next");
    var dots = document.querySelectorAll("[data-dot]");
    if (!track) return;

    var slides = track.querySelectorAll(".screen-slide");
    if (!slides.length) return;

    function getStepWidth() {
      var first = slides[0];
      var style = window.getComputedStyle(track);
      var gap = parseFloat(style.columnGap || style.gap || "20") || 20;
      return first.getBoundingClientRect().width + gap;
    }

    function activeIndex() {
      var step = getStepWidth();
      if (!step) return 0;
      var pos = Math.abs(track.scrollLeft);
      return Math.max(0, Math.min(slides.length - 1, Math.round(pos / step)));
    }

    function goToSlide(index) {
      var idx = Math.max(0, Math.min(slides.length - 1, index));
      var step = getStepWidth();
      var left = isArabic ? -idx * step : idx * step;
      track.scrollTo({ left: left, behavior: "smooth" });
      updateDots(idx);
    }

    function updateDots(idx) {
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === idx);
      });
      if (prevBtn) prevBtn.disabled = idx <= 0;
      if (nextBtn) nextBtn.disabled = idx >= slides.length - 1;
    }

    updateDots(0);

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToSlide(activeIndex() - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToSlide(activeIndex() + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        var idx = parseInt(dot.getAttribute("data-dot") || "0", 10);
        goToSlide(idx);
      });
    });

    track.addEventListener(
      "scroll",
      function () {
        updateDots(activeIndex());
      },
      { passive: true }
    );

    track.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") {
        goToSlide(activeIndex() + (isArabic ? -1 : 1));
      } else if (ev.key === "ArrowLeft") {
        goToSlide(activeIndex() + (isArabic ? 1 : -1));
      }
    });
  }

  /* ---- 8. Blog Filter & Search ---- */
  function initBlogFilters() {
    var filterBtns = document.querySelectorAll("[data-filter]");
    var searchInput = document.getElementById("blog-search");
    var cards = document.querySelectorAll(".blog-card[data-category]");
    var emptyEl = document.getElementById("blog-empty");
    if (!cards.length) return;

    var activeFilter = "all";

    function applyFilters() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visibleCount = 0;

      cards.forEach(function (card) {
        var cat = card.getAttribute("data-category") || "";
        var matchesCat = activeFilter === "all" || cat === activeFilter;
        var matchesQuery =
          !q || card.textContent.toLowerCase().indexOf(q) !== -1;
        var show = matchesCat && matchesQuery;
        card.hidden = !show;
        if (show) visibleCount++;
      });

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  }

  /* ---- 9. Article Reading Progress & Copy Link ---- */
  function initArticleExtras() {
    var bar = document.getElementById("reading-progress");
    if (bar) {
      var updateBar = function () {
        var doc = document.documentElement;
        var scrollable = doc.scrollHeight - window.innerHeight;
        var pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
        bar.style.width = Math.max(0, Math.min(100, pct)).toFixed(1) + "%";
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }

    document.querySelectorAll("[data-copy-link]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(
          window.location.href,
          isArabic ? "تم نسخ رابط المقال." : "Article link copied."
        );
      });
    });
  }

  /* ---- 10. Share Landing Page (stage number only, strips extra params) ---- */
  function initSharePage() {
    if (document.body.getAttribute("data-page") !== "share") return;

    var params = new URLSearchParams(window.location.search);
    var rawStage = params.get("stage");
    var stageNum = parseInt(rawStage || "1", 10);
    if (isNaN(stageNum) || stageNum < 1 || stageNum > 8) {
      stageNum = 1;
    }

    if (window.history && window.history.replaceState) {
      var cleanUrl =
        window.location.pathname +
        (rawStage && String(stageNum) === rawStage.trim()
          ? "?stage=" + stageNum
          : "?stage=" + stageNum);
      window.history.replaceState(null, "", cleanUrl);
    }

    var info = STAGES[stageNum - 1] || STAGES[0];
    var copy = isArabic ? info.ar : info.en;

    var imgEl = document.getElementById("share-stage-img");
    var badgeEl = document.getElementById("share-stage-badge");
    var titleEl = document.getElementById("share-stage-title");
    var descEl = document.getElementById("share-stage-desc");
    var stepsEl = document.getElementById("share-stage-steps");

    if (imgEl) {
      imgEl.src = assetBase + info.img;
      imgEl.alt = copy.name;
    }
    if (badgeEl) {
      badgeEl.textContent = isArabic
        ? "المرحلة " + info.stage + " / 8"
        : "Stage " + info.stage + " / 8";
    }
    if (titleEl) titleEl.textContent = copy.name;
    if (descEl) descEl.textContent = copy.desc;
    if (stepsEl) {
      stepsEl.textContent = isArabic
        ? formatNumber(info.minSteps) + "+ خطوة إجمالية"
        : formatNumber(info.minSteps) + "+ lifetime steps";
    }
  }

  /* ---- Boot ---- */
  applyConfig();
  initReveal();
  initCountUps();
  initDropdowns();
  initMobileNav();
  initHeaderScroll();
  initPrivacyModal();
  initHeroPreview();
  initSimulator();
  initCarousel();
  initBlogFilters();
  initArticleExtras();
  initSharePage();
})();
