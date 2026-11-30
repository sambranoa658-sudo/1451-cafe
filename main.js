/* 1451 · main.js — IIFE, sin módulos */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  var data = window.__BRAND__ || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function safe(fn, name) { try { fn(); } catch (e) { console.warn("[" + name + "]", e); } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); }

  /* Splash ------------------------------------------------------ */
  function initSplash() {
    var s = $("[data-splash]"); if (!s) return;
    var hide = function () { s.classList.add("is-out"); };
    if (document.readyState === "complete") setTimeout(hide, 900);
    else window.addEventListener("load", function () { setTimeout(hide, 600); });
    setTimeout(hide, 2600);
  }

  /* Nav --------------------------------------------------------- */
  function initNav() {
    var nav = $("[data-nav]"); if (!nav) return;
    var last = 0;
    var onScroll = function () {
      var y = window.scrollY;
      nav.classList.toggle("is-solid", y > window.innerHeight * 0.75);
      nav.classList.toggle("is-hidden", y > last && y > window.innerHeight && !document.body.classList.contains("menu-open"));
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    var burger = $("[data-burger]"), menu = $("[data-menu]");
    if (!burger || !menu) return;
    var toggle = function (open) {
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    };
    burger.addEventListener("click", function () { toggle(!menu.classList.contains("is-open")); });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { toggle(false); }); });
  }

  /* Cursor ------------------------------------------------------ */
  function initCursor() {
    var c = $("[data-cursor]"); if (!c || !fineHover) return;
    var label = $("[data-cursor-label]");
    var x = 0, y = 0, cx = 0, cy = 0, first = false;
    window.addEventListener("mousemove", function (e) {
      x = e.clientX; y = e.clientY;
      if (!first) { first = true; cx = x; cy = y; c.classList.add("is-ready"); }
    });
    (function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      c.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", function (e) {
      var reel = e.target.closest(".reel");
      var link = e.target.closest("a, button, .coffee");
      c.classList.toggle("is-label", !!reel);
      if (reel && label) label.textContent = "Play";
      c.classList.toggle("is-hover", !reel && !!link);
    });
    document.addEventListener("mouseleave", function () { c.classList.remove("is-ready"); });
    document.addEventListener("mouseenter", function () { if (first) c.classList.add("is-ready"); });
  }

  /* Reveals ----------------------------------------------------- */
  function initReveals() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { threshold: 0.01, rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () {
      $$(".reveal:not(.is-visible)").forEach(function (e) { if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add("is-visible"); });
    }, 6000);
  }

  /* Hero label tilt + magnetic ---------------------------------- */
  function initTilt() {
    if (!fineHover) return;
    var wrap = $("[data-hero-tilt]"), label = wrap && $(".label-hero", wrap), hero = $(".hero");
    if (label && hero) {
      hero.addEventListener("mousemove", function (e) {
        var r = hero.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        label.style.transform = "rotate(" + (-7 + px * 6) + "deg) rotateY(" + (px * 14) + "deg) rotateX(" + (-py * 12) + "deg)";
      });
      hero.addEventListener("mouseleave", function () { label.style.transform = ""; });
    }
    $$("[data-magnetic]").forEach(function (b) {
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.2 + "px," + (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      b.addEventListener("mouseout", function (e) { if (!b.contains(e.relatedTarget)) b.style.transform = ""; });
    });
  }

  /* Process: pasos sincronizados con la imagen fija -------------- */
  function initProcess() {
    var steps = $$("[data-step]"), stage = $("[data-stage]");
    if (!steps.length || !stage) return;
    var frames = $$(".process-frames img", stage), num = $("[data-stage-num]"), bar = $("[data-stage-bar]");
    var current = 0;
    var set = function (i) {
      if (i === current) return;
      frames.forEach(function (f, k) {
        f.classList.toggle("was-active", k < i);
        f.classList.toggle("is-active", k === i);
        f.style.zIndex = k === i ? 2 : (k < i ? 1 : 0);
      });
      steps.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      if (num) num.textContent = String(i + 1).padStart(2, "0");
      if (bar) bar.style.width = ((i + 1) / steps.length * 100) + "%";
      current = i;
    };
    frames.forEach(function (f, k) { f.style.zIndex = k === 0 ? 2 : 0; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) set(+en.target.getAttribute("data-step")); });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    steps.forEach(function (s) { io.observe(s); });
  }

  /* Catálogo: filtros ------------------------------------------- */
  function initFilters() {
    var bar = $("[data-filters]"), grid = $("[data-grid]");
    if (!bar || !grid) return;
    var cards = $$(".coffee", grid);
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-filter]"); if (!b) return;
      var f = b.getAttribute("data-filter");
      $$("button", bar).forEach(function (x) { var on = x === b; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", on ? "true" : "false"); });
      grid.classList.toggle("is-filtered", f !== "all");
      var n = 0;
      cards.forEach(function (c) {
        var show = f === "all" || c.getAttribute("data-region") === f;
        c.classList.toggle("is-hidden", !show);
        c.classList.remove("is-entering");
        if (show) { void c.offsetWidth; c.style.animationDelay = (n++ * 0.06) + "s"; c.classList.add("is-entering"); }
      });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  /* Count-up ---------------------------------------------------- */
  function initCounts() {
    var els = $$("[data-count]");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.getAttribute("data-count"), plain = el.hasAttribute("data-plain");
        var from = plain ? to - 40 : 0, t0 = performance.now(), dur = 1600;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 4)));
          el.textContent = plain ? String(v) : v.toLocaleString("es-CL");
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.3 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Reels: preview animado cuando están en pantalla -------------- */
  function initReelPreview() {
    var reels = $$(".reel");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { en.target.classList.toggle("is-previewing", en.isIntersecting); });
    }, { threshold: 0.25 });
    reels.forEach(function (r) { io.observe(r); });
  }

  /* Player de testimonios ---------------------------------------- */
  function initPlayer() {
    var dlg = $("[data-player]"); if (!dlg || typeof dlg.showModal !== "function") return;
    var scenesEl = $("[data-player-scenes]"), barsEl = $("[data-player-bars]"), subEl = $("[data-player-sub]");
    var nameEl = $("[data-player-name]"), roleEl = $("[data-player-role]");
    var prog = $("[data-player-progress]"), clock = $("[data-player-clock]"), track = $("[data-player-track]");
    var toggleBtn = $("[data-player-toggle]");
    var T = null, video = null, t = 0, last = 0, playing = false, raf = 0, subIdx = -1, imgs = [], bars = [];

    function renderSub(text) {
      subEl.innerHTML = text.split(" ").map(function (w, i) { return '<span class="sw" style="animation-delay:' + (i * 0.05) + 's">' + esc(w) + "</span>"; }).join(" ");
    }
    function duration() { return video ? (video.duration || T.duration) : T.duration; }
    function frame(now) {
      if (playing && !video) { t += (now - last) / 1000; }
      last = now;
      if (video) t = video.currentTime || 0;
      var D = duration();
      if (t >= D) { t = D; pause(); }
      var p = t / D;
      prog.style.width = (p * 100) + "%";
      clock.textContent = fmt(t) + " / " + fmt(D);
      if (!video && imgs.length) {
        var per = D / imgs.length, k = Math.min(imgs.length - 1, Math.floor(t / per)), lp = (t - k * per) / per;
        imgs.forEach(function (im, i) {
          im.classList.toggle("is-on", i === k);
          if (i === k) {
            var dir = i % 2 ? -1 : 1;
            im.style.transform = "scale(" + (1.06 + lp * 0.1) + ") translate(" + (dir * (lp - 0.5) * 3) + "%," + ((0.5 - lp) * 2) + "%)";
          }
        });
        bars.forEach(function (b, i) { b.style.width = (i < k ? 100 : i === k ? lp * 100 : 0) + "%"; });
      } else if (bars[0]) { bars[0].style.width = (p * 100) + "%"; }
      if (T.subs && T.subs.length) {
        var idx = -1;
        T.subs.forEach(function (s, i) { if (t >= s[0]) idx = i; });
        if (idx !== subIdx) { subIdx = idx; if (idx >= 0) renderSub(T.subs[idx][1]); else subEl.innerHTML = ""; }
      }
      raf = requestAnimationFrame(frame);
    }
    function play() {
      if (t >= duration() - 0.05) { t = 0; subIdx = -1; if (video) video.currentTime = 0; }
      playing = true; dlg.classList.remove("is-paused"); toggleBtn.setAttribute("aria-label", "Pausar");
      if (video) video.play().catch(function () {});
    }
    function pause() {
      playing = false; dlg.classList.add("is-paused"); toggleBtn.setAttribute("aria-label", "Reproducir");
      if (video) video.pause();
    }
    function open(i, src) {
      T = (data.testimonials || [])[i]; if (!T) return;
      t = 0; subIdx = -1; subEl.innerHTML = "";
      nameEl.textContent = T.name; roleEl.textContent = T.role;
      scenesEl.innerHTML = ""; video = null; imgs = [];
      if (src) {
        video = document.createElement("video");
        video.src = src; video.playsInline = true; video.preload = "auto";
        scenesEl.appendChild(video);
        video.addEventListener("ended", pause);
        barsEl.innerHTML = "<span><i></i></span>";
      } else {
        T.scenes.forEach(function (s) { var im = new Image(); im.src = s; im.alt = ""; scenesEl.appendChild(im); imgs.push(im); });
        barsEl.innerHTML = T.scenes.map(function () { return "<span><i></i></span>"; }).join("");
      }
      bars = $$("i", barsEl);
      dlg.showModal();
      last = performance.now();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
      play();
    }
    function close() { pause(); cancelAnimationFrame(raf); if (video) { video.removeAttribute("src"); video.load(); } if (dlg.open) dlg.close(); }

    $$(".reel").forEach(function (r) {
      var go = function () { open(+r.getAttribute("data-reel"), r.getAttribute("data-video")); };
      r.addEventListener("click", go);
      r.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    toggleBtn.addEventListener("click", function () { playing ? pause() : play(); });
    $("[data-player-close]").addEventListener("click", close);
    dlg.addEventListener("close", function () { pause(); cancelAnimationFrame(raf); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
    $("[data-player-stage]").addEventListener("click", function (e) {
      if (e.target.closest(".player-controls, .player-close")) return;
      playing ? pause() : play();
    });
    track.addEventListener("click", function (e) {
      var r = track.getBoundingClientRect(), p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      t = p * duration(); subIdx = -1;
      if (video) video.currentTime = t;
    });
  }

  /* GSAP: parallax + manifiesto que se "llena" al hacer scroll ---- */
  function initGsap() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    $$("[data-parallax]").forEach(function (el) {
      var k = parseFloat(el.getAttribute("data-parallax")) || 0.1;
      gsap.to(el, { yPercent: k * 60, ease: "none", scrollTrigger: { trigger: el.closest("section") || el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    var fill = $("[data-fill]");
    if (fill && !fill.dataset.split) {
      fill.dataset.split = "1";
      var html = Array.prototype.map.call(fill.childNodes, function (n) {
        var wrap = function (txt) { return txt.split(/(\s+)/).map(function (w) { return /^\s*$/.test(w) ? w : '<span class="w">' + esc(w) + "</span>"; }).join(""); };
        if (n.nodeType === 3) return wrap(n.textContent);
        if (n.nodeType === 1) return "<" + n.tagName.toLowerCase() + ">" + wrap(n.textContent) + "</" + n.tagName.toLowerCase() + ">";
        return "";
      }).join("");
      fill.innerHTML = html;
      var words = $$(".w", fill);
      gsap.fromTo(words, { opacity: 0.16 }, { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: fill, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
    }

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  function initYear() { var y = $("[data-year]"); if (y) y.textContent = new Date().getFullYear(); }

  function boot() {
    safe(initSplash, "splash");
    safe(initNav, "nav");
    safe(initCursor, "cursor");
    safe(initReveals, "reveals");
    safe(initTilt, "tilt");
    safe(initProcess, "process");
    safe(initFilters, "filters");
    safe(initCounts, "counts");
    safe(initReelPreview, "reelPreview");
    safe(initPlayer, "player");
    safe(initGsap, "gsap");
    safe(initYear, "year");
    document.documentElement.classList.add("is-ready");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
