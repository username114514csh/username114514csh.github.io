(function () {
  "use strict";

  const PROJECTS = {
    forecasting: {
      index: "PLATE I · 01 / 04",
      title: "Probabilistic Forecasting Engine",
      subtitle: "Independent Research · ForecastBench & FutureEval · 2026",
      image: "assets/plate-harbor.jpg",
      imageAlt: "Impressionist oil painting of a calm harbor in morning mist",
      summary:
        "An independent probabilistic forecasting system built around strict leak-free out-of-time evaluation, empirical Bayes shrinkage, and multi-horizon calibration across macroeconomic datasets and prediction markets.",
      points: [
        "Strict temporal cutoffs enforcing point-in-time historical windows with zero future data leakage across 28 rolling evaluation rounds.",
        "Multi-source statistical priors spanning FRED, DBnomics, yfinance, ACLED, and market probabilities with proper scoring rule evaluation (Brier Index, Log Score, ECE, PIT diagnostics).",
        "Calibrated probability-distribution builders for binary, multiple-choice, discrete, and 201-point smooth continuous CDF forecasting."
      ],
      tags: ["Python", "Empirical Bayes", "Out-of-Time Backtesting", "Calibration"],
      url: null,
      statusNote: "Active Independent Research (Private Evaluation Codebase)"
    },
    reschedbench: {
      index: "PLATE II · 02 / 04",
      title: "ReschedBench",
      subtitle: "Optimization Benchmark · Python · OR-Tools CP-SAT · 2026",
      image: "assets/impressionist-hero.jpg",
      imageAlt: "Impressionist study of morning light reflecting over calm water",
      summary:
        "A resettable, OR-Tools CP-SAT-verified industrial manufacturing disruption rescheduling workspace engineered for long-horizon autonomous agent data synthesis and evaluation (ModelScope AI Open 2027 Track 8.1).",
      points: [
        "Deterministic, resettable scheduling environments simulating shop-floor disruptions, machine outages, and urgent order insertions.",
        "Exact constraint verification via Google OR-Tools CP-SAT to measure optimality gaps and hard feasibility guarantees.",
        "Designed for reproducible long-horizon agent planning trajectories and structured evaluation."
      ],
      tags: ["Python", "OR-Tools CP-SAT", "Operations Research", "Agent Benchmark"],
      url: "https://github.com/username114514csh/resched-bench",
      statusNote: "Public Repository on GitHub"
    },
    rsi: {
      index: "PLATE III · 03 / 04",
      title: "Long-Horizon RSI Harness",
      subtitle: "Agent Reliability · Python · Drift Stress Testing · 2026",
      image: "assets/plate-atelier.jpg",
      imageAlt: "Impressionist study of dawn window light across a pale studio wall",
      summary:
        "An immutable-kernel, regression-gated SkillBook harness paired with a 4,800-episode multi-seed adversarial drift stress suite for testing long-horizon recursive self-improvement stability (ModelScope AI Open 2027 Track 4.3).",
      points: [
        "Separates an immutable verification kernel from mutable skill updates so regressions are rejected before promotion.",
        "Evaluates policy stability across 4,800 multi-seed episodes under structured adversarial distribution drift.",
        "Provides repeatable diagnostics for rollback triggers, drift resilience, and cumulative performance."
      ],
      tags: ["Python", "Regression Gating", "Adversarial Drift", "Evaluation"],
      url: "https://github.com/username114514csh/track43-rsi-harness",
      statusNote: "Public Repository on GitHub"
    },
    tradeviz: {
      index: "PLATE IV · 04 / 04",
      title: "Trade-Viz",
      subtitle: "Quantitative Economics · JavaScript · Data Visualization · 2026",
      image: "assets/plate-nocturne.jpg",
      imageAlt: "Impressionist nocturnal study of twilight reflections on calm water",
      summary:
        "An interactive web visualization project exploring international trade relationships, bilateral flows, and macroeconomic structure with clear editorial presentation.",
      points: [
        "Translates international economics datasets into interactive visual comparisons accessible to non-specialist readers.",
        "Built in lightweight JavaScript with clean responsive layouts and direct browser exploration.",
        "Bridges quantitative coursework in International Economics and Trade with visual communication."
      ],
      tags: ["JavaScript", "International Trade", "Data Visualization", "Web"],
      url: "https://github.com/username114514csh/trade-viz",
      statusNote: "Public Repository on GitHub"
    }
  };

  /* 1. Monet Light-of-Day Switcher */
  const lightButtons = document.querySelectorAll(".light-btn");
  function setLight(mode, persist) {
    const valid = ["dawn", "golden", "twilight"].includes(mode) ? mode : "dawn";
    document.documentElement.setAttribute("data-light", valid);
    lightButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lightOption === valid));
    });
    if (persist) {
      try {
        sessionStorage.setItem("gallery_light_mode", valid);
      } catch (_) {}
    }
  }

  try {
    const saved = sessionStorage.getItem("gallery_light_mode");
    if (saved) setLight(saved, false);
  } catch (_) {}

  lightButtons.forEach((btn) => {
    btn.addEventListener("click", () => setLight(btn.dataset.lightOption, true));
  });

  /* 2. Live Tianjin Clock (Asia/Shanghai) */
  const clockEls = document.querySelectorAll("[data-tianjin-clock]");
  function updateClock() {
    if (!clockEls.length) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(now);
      clockEls.forEach((el) => {
        el.textContent = formatted + " CST";
      });
    } catch (_) {}
  }
  updateClock();
  window.setInterval(updateClock, 1000);

  /* 3. Scroll Progress, Sticky Masthead & Subtle Parallax */
  const masthead = document.querySelector(".masthead");
  const progressFill = document.querySelector(".progress-fill");
  const parallaxNodes = document.querySelectorAll("[data-parallax]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scrollTicking = false;

  function onScrollFrame() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (progressFill && docH > 0) {
      progressFill.style.width = Math.min(100, Math.max(0, (y / docH) * 100)) + "%";
    }
    if (masthead) {
      masthead.classList.toggle("is-scrolled", y > 64);
    }
    if (!reduceMotion && window.innerWidth > 860) {
      const vh = window.innerHeight;
      parallaxNodes.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.08;
        const rect = el.getBoundingClientRect();
        if (rect.bottom >= -120 && rect.top <= vh + 120) {
          const offset = (rect.top + rect.height * 0.5 - vh * 0.5) * speed;
          el.style.transform = "translate3d(0," + offset.toFixed(1) + "px,0)";
        }
      });
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );
  onScrollFrame();

  /* 4. IntersectionObserver Staggered Reveals */
  const reveals = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* 5. Delicate Impressionist Water-Light Shimmer Canvas on Hero */
  const hero = document.querySelector(".hero");
  const canvas = document.getElementById("brush-canvas");
  if (hero && canvas && !reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    const ctx = canvas.getContext("2d");
    const strokes = [];
    let rafId = null;
    let lastX = null;
    let lastY = null;

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = hero.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function readPalette() {
      const styles = getComputedStyle(document.documentElement);
      return {
        primary: styles.getPropertyValue("--ripple-rgb").trim() || "247, 232, 200",
        alt: styles.getPropertyValue("--ripple-alt-rgb").trim() || "184, 206, 220"
      };
    }

    function spawnStroke(x, y, vx) {
      const palette = readPalette();
      const useAlt = Math.random() > 0.58;
      strokes.push({
        x,
        y,
        rx: 26 + Math.random() * 44 + Math.min(28, Math.abs(vx) * 0.9),
        ry: 6 + Math.random() * 11,
        alpha: 0.16,
        decay: 0.0028 + Math.random() * 0.002,
        driftX: (vx * 0.05) + (Math.random() - 0.5) * 0.25,
        driftY: (Math.random() - 0.5) * 0.14,
        rgb: useAlt ? palette.alt : palette.primary
      });
      if (strokes.length > 36) strokes.shift();
      if (!rafId) rafId = window.requestAnimationFrame(renderStrokes);
    }

    function renderStrokes() {
      const rect = hero.getBoundingClientRect();
      ctx.clearRect(0, 0, rect.width, rect.height);
      for (let i = strokes.length - 1; i >= 0; i--) {
        const s = strokes[i];
        s.x += s.driftX;
        s.y += s.driftY;
        s.rx += 0.35;
        s.alpha -= s.decay;
        if (s.alpha <= 0.002) {
          strokes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.rx);
        grad.addColorStop(0, "rgba(" + s.rgb + "," + s.alpha.toFixed(3) + ")");
        grad.addColorStop(1, "rgba(" + s.rgb + ",0)");
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.scale(1, s.ry / s.rx);
        ctx.translate(-s.x, -s.y);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      if (strokes.length > 0) {
        rafId = window.requestAnimationFrame(renderStrokes);
      } else {
        rafId = null;
      }
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    hero.addEventListener(
      "pointermove",
      (ev) => {
        const rect = hero.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        if (lastX === null || Math.hypot(x - lastX, y - lastY) > 22) {
          const vx = lastX === null ? 0 : x - lastX;
          spawnStroke(x, y, vx);
          lastX = x;
          lastY = y;
        }
      },
      { passive: true }
    );
  }

  /* 6. Gallery / Index Dual View Switcher */
  const viewBtns = document.querySelectorAll(".view-btn");
  const galleryView = document.getElementById("works-gallery");
  const indexView = document.getElementById("works-index");

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.view;
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (galleryView && indexView) {
        galleryView.hidden = target !== "gallery";
        indexView.hidden = target !== "index";
      }
    });
  });

  /* 7. Exhibition Detail Drawer */
  const backdrop = document.getElementById("drawer-backdrop");
  const drawer = document.getElementById("project-drawer");
  const closeBtn = document.getElementById("drawer-close");
  let lastTrigger = null;

  function openDrawer(projectId, triggerEl) {
    const data = PROJECTS[projectId];
    if (!data || !drawer || !backdrop) return;
    lastTrigger = triggerEl || document.activeElement;

    document.getElementById("drawer-kicker").textContent = data.index;
    const img = document.getElementById("drawer-img");
    img.src = data.image;
    img.alt = data.imageAlt;
    document.getElementById("drawer-title").textContent = data.title;
    document.getElementById("drawer-subtitle").textContent = data.subtitle;
    document.getElementById("drawer-summary").textContent = data.summary;

    const pointsEl = document.getElementById("drawer-points");
    pointsEl.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      pointsEl.appendChild(li);
    });

    const tagsEl = document.getElementById("drawer-tags");
    tagsEl.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    const statusEl = document.getElementById("drawer-status");
    const linkEl = document.getElementById("drawer-link");
    statusEl.textContent = data.statusNote;
    if (data.url) {
      linkEl.href = data.url;
      linkEl.hidden = false;
    } else {
      linkEl.hidden = true;
    }

    backdrop.classList.add("is-open");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer || !backdrop) return;
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("drawer-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((el) => {
    el.addEventListener("click", () => openDrawer(el.dataset.openProject, el));
    if (el.tagName !== "BUTTON" && el.tagName !== "A") {
      el.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          openDrawer(el.dataset.openProject, el);
        }
      });
    }
  });

  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  window.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
      closeDrawer();
    }
  });

  /* 8. One-Click Email Copy */
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = "bewater114514@gmail.com";
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copied";
      } catch (_) {
        const tmp = document.createElement("input");
        tmp.value = email;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
        btn.textContent = "Copied";
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  });
})();
