/* Markbit website interactions. No dependencies.
   Starts once i18n.js has put the page in the visitor's language. */
(window.MB_I18N ? window.MB_I18N.ready : Promise.resolve()).then(() => {
  "use strict";

  /** Translates an English sentence through i18n.js (identity when it is missing). */
  const tx = window.MB_I18N ? window.MB_I18N.tx : (s) => s;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /** Runs `fn` once the element first scrolls into view. */
  const onView = (el, fn, threshold = 0.35) => {
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            io.disconnect();
            fn();
          }
        });
      },
      { threshold }
    );
    io.observe(el);
  };

  /** Tracks whether an element is on screen, for loops that should pause off screen. */
  const visibility = (el) => {
    const state = { on: false };
    if (!el) return state;
    new IntersectionObserver(([e]) => (state.on = e.isIntersecting), { threshold: 0.1 }).observe(el);
    return state;
  };

  /* ------------------------------------------------------------ Navigation */
  const nav = $("#nav");
  const toggle = $("#nav-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", tx(open ? "Close menu" : "Open menu"));
  });
  $$("#nav-links a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------------------------------------------------------- Theme */
  // Brand marks drawn in black, flipped to white in the dark theme.
  const MONO = new Set([
    "apple", "canva", "github", "groq", "linear", "lmstudio", "mcp", "ollama",
    "openai", "openrouter", "perplexity", "prisma", "sentry", "stripe", "vercel",
  ]);
  const root = document.documentElement;
  const themeBtn = $("#theme-toggle");
  const metaColor = $('meta[name="theme-color"]');
  const syncThemeUi = () => {
    const dark = root.dataset.theme === "dark";
    themeBtn.setAttribute("aria-label", tx(dark ? "Switch to light theme" : "Switch to dark theme"));
    if (metaColor) metaColor.content = dark ? "#191919" : "#ffffff";
  };
  const setTheme = (t, save) => {
    root.dataset.theme = t;
    syncThemeUi();
    if (save) {
      try {
        localStorage.setItem("markbit-theme", t);
      } catch (e) {}
    }
  };
  syncThemeUi();

  themeBtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (reduced) return setTheme(next, true);
    if (!document.startViewTransition) {
      root.classList.add("theme-fade");
      setTheme(next, true);
      setTimeout(() => root.classList.toggle("theme-fade", false), 500);
      return;
    }
    // Grow the new theme out of the button as a circle.
    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(() => setTheme(next, true));
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" }
      );
    });
  });

  // Follow the system setting until the visitor picks a theme.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem("markbit-theme");
    } catch (err) {}
    if (!saved) setTheme(e.matches ? "dark" : "light", false);
  });

  /* ------------------------------------------------- Headline word reveal */
  const title = $("#hero-title");
  if (title && !reduced) {
    const words = title.textContent.trim().split(/\s+/);
    title.setAttribute("aria-label", title.textContent.trim());
    title.innerHTML = words
      .map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`)
      .join(" ");
  }

  /* ------------------------------------------------- Scroll choreography */
  const win = $("#window");
  const floaters = $(".floaters");
  const progress = $("#progress");
  const insets = $$(".inset");
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  // Elements that drift at their own speed while the page scrolls.
  const parallax = [
    [".ai-art .orb", 0.12],
    [".privacy-head img", 0.1],
    [".faq .mascot-small", 0.16],
    [".t-lock img", 0.07],
    [".night-wall img", -0.1],
  ].flatMap(([sel, speed]) => $$(sel).map((el) => ((el.dataset.parallax = speed), el)));

  let ticking = false;

  const onScroll = () => {
    const y = scrollY;
    const vh = innerHeight;
    nav.classList.toggle("scrolled", y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - vh;
      progress.style.setProperty("--p", max > 0 ? y / max : 0);
    }

    if (!reduced) {
      if (win) {
        const r = win.getBoundingClientRect();
        // 0 when the window top sits low in the viewport, 1 when it reaches the upper third.
        const e = easeOut(clamp01((vh * 0.95 - r.top) / (vh * 0.6)));
        win.style.setProperty("--tilt", `${14 * (1 - e)}deg`);
        win.style.setProperty("--lift", `${40 * (1 - e)}px`);
        win.style.setProperty("--sc", `${0.94 + 0.06 * e}`);
      }

      if (floaters && y < vh * 1.5) floaters.style.setProperty("--sy", y);

      for (const el of parallax) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) continue;
        const offset = r.top + r.height / 2 - vh / 2;
        el.style.translate = `0 ${(-offset * parseFloat(el.dataset.parallax)).toFixed(1)}px`;
      }

      // Dark panels start slightly smaller and rounder, then open to full size.
      for (const el of insets) {
        const r = el.getBoundingClientRect();
        if (r.top > vh || r.bottom < 0) continue;
        const e = easeOut(clamp01((vh - r.top) / (vh * 0.75)));
        el.style.setProperty("--grow", (0.92 + 0.08 * e).toFixed(4));
        el.style.setProperty("--rad", `${(32 + 36 * (1 - e)).toFixed(1)}px`);
      }
    }
    ticking = false;
  };

  addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  // Spread the hero floaters to fit the viewport width.
  const fitFloaters = () => floaters && floaters.style.setProperty("--k", Math.min(1, (innerWidth - 60) / 1420).toFixed(3));
  fitFloaters();
  addEventListener("resize", () => (fitFloaters(), onScroll()), { passive: true });
  onScroll();

  /* ----------------------------------------- Hero: pointer-driven depth */
  const hero = $(".hero");
  const dots = $(".hero-dots");
  if (hero && floaters && !reduced) {
    const heroVis = visibility(hero);
    let tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener("pointermove", (e) => {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
      if (dots) {
        const r = hero.getBoundingClientRect();
        dots.style.setProperty("--mx", `${e.clientX - r.left}px`);
        dots.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    }, { passive: true });
    const follow = () => {
      if (heroVis.on || cx || cy) {
        cx += (tx - cx) * 0.06;
        cy += (ty - cy) * 0.06;
        floaters.style.setProperty("--px", cx.toFixed(3));
        floaters.style.setProperty("--py", cy.toFixed(3));
      }
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);

    // The floating code card "runs" in step with its button press.
    const out = $(".fl-type");
    if (out) {
      const text = out.dataset.text;
      const type = async () => {
        out.textContent = "";
        await sleep(260);
        for (const ch of text) {
          out.textContent += ch;
          await sleep(38);
        }
      };
      setTimeout(() => {
        type();
        setInterval(type, 4200);
      }, 2300);
    }
  }

  /* --------------------------------------------- Reveal on scroll */
  if (!reduced) {
    document.documentElement.classList.add("js");

    // Headings: wrap each word so it can slide out of its own mask.
    $$("main h2").forEach((h) => {
      let i = 0;
      const walk = (node) => {
        [...node.childNodes].forEach((n) => {
          if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) return frag.append(" ");
              const outer = document.createElement("span");
              outer.className = "sw";
              const inner = document.createElement("span");
              inner.style.setProperty("--i", i++);
              inner.textContent = part;
              outer.append(inner);
              frag.append(outer);
            });
            n.replaceWith(frag);
          } else if (n.nodeType === 1 && n.tagName !== "BR") {
            walk(n);
          }
        });
      };
      h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
      walk(h);
      $$(".sw", h).forEach((w) => w.setAttribute("aria-hidden", "true"));
      h.classList.add("split");
    });

    // Footer word: one span per letter.
    const giant = $(".giant");
    if (giant) {
      giant.innerHTML = [...giant.textContent.trim()].map((c, i) => `<span style="--i:${i}">${c}</span>`).join("");
    }

    const revealSel = [
      ".section-head .lede", ".imports p", ".imports li",
      ".tour-tab", ".tour-view",
      ".run-copy .lede", ".langs",
      ".tile", ".ai-copy .lede", ".modes", ".ai-art",
      ".marquee", ".marquee-cap",
      ".privacy-head .lede", ".privacy-head img", ".card",
      ".faq-list details", ".faq .mascot-small",
      ".cta .lede", ".dl", ".cta-foot",
      ".footer-grid > div",
    ];
    const revealEls = $$(revealSel.join(","));
    revealEls.forEach((el) => {
      el.classList.add("reveal");
      const sibs = [...el.parentElement.children].filter((c) => revealEls.includes(c));
      el.style.setProperty("--rd", `${Math.min(sibs.indexOf(el), 6) * 90}ms`);
    });
    const note = $("#demo");
    if (note) note.classList.add("reveal", "from-right");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    $$(".reveal, .split, .giant").forEach((el) => io.observe(el));

    // Bento tiles lean toward the pointer, with a soft highlight under it.
    $$(".tile").forEach((t) => {
      t.addEventListener("pointermove", (e) => {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        t.style.setProperty("--ty", `${((x - 0.5) * 6).toFixed(2)}deg`);
        t.style.setProperty("--tx", `${((0.5 - y) * 6).toFixed(2)}deg`);
        t.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        t.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      });
      t.addEventListener("pointerleave", () => {
        t.style.setProperty("--tx", "0deg");
        t.style.setProperty("--ty", "0deg");
      });
    });
  }

  /* ---------------------------------------------- Hero demo video */
  const video = $("#demo-video");
  const playBtn = $("#demo-play");
  const chapterBtns = $$("#chapters .chapter");
  if (video && playBtn) {
    const starts = chapterBtns.map((b) => parseFloat(b.dataset.start));
    let userPaused = reduced; // with reduced motion the visitor starts it
    let onScreen = false;

    const syncButton = () => {
      const paused = video.paused;
      playBtn.classList.toggle("paused", paused);
      playBtn.setAttribute("aria-label", tx(paused ? "Play demo video" : "Pause demo video"));
    };
    const tryPlay = () => {
      const p = video.play();
      if (p && p.catch) p.catch(() => syncButton());
    };

    // Play only while the video is on screen, unless the visitor paused it.
    new IntersectionObserver(
      ([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen && !userPaused) tryPlay();
        else if (!onScreen) video.pause();
      },
      { threshold: 0.3 }
    ).observe(video);

    playBtn.addEventListener("click", () => {
      if (video.paused) {
        userPaused = false;
        tryPlay();
      } else {
        userPaused = true;
        video.pause();
      }
    });
    video.addEventListener("play", syncButton);
    video.addEventListener("pause", syncButton);
    syncButton();

    chapterBtns.forEach((b, i) =>
      b.addEventListener("click", () => {
        video.currentTime = starts[i] + 0.05;
        userPaused = false;
        tryPlay();
      })
    );

    // Highlight the scene that is playing and fill its progress line.
    let lastIdx = -1;
    const tick = () => {
      if (onScreen && video.duration) {
        const t = video.currentTime;
        let idx = 0;
        starts.forEach((s, i) => t >= s && (idx = i));
        const end = starts[idx + 1] ?? video.duration;
        const p = Math.min(1, Math.max(0, (t - starts[idx]) / (end - starts[idx])));
        if (idx !== lastIdx) {
          chapterBtns.forEach((b, i) => {
            b.classList.toggle("on", i === idx);
            b.classList.toggle("done", i < idx);
            b.style.setProperty("--p", i < idx ? 1 : 0);
          });
          lastIdx = idx;
        }
        chapterBtns[idx].style.setProperty("--p", p.toFixed(3));
      }
      requestAnimationFrame(tick);
    };
    chapterBtns[0] && chapterBtns[0].classList.add("on");
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------- OS-aware download */
  const ua = navigator.userAgent;
  const os = /Mac|iPhone|iPad/.test(ua) ? "mac" : /Linux|X11/.test(ua) && !/Android/.test(ua) ? "linux" : "windows";
  const dlCard = $(`.dl[data-os="${os}"]`);
  if (dlCard) dlCard.classList.add("primary");

  /* ---------------------------------------------------- GitHub star count */
  fetch("https://api.github.com/repos/NURULLAHTURGUT/markbit")
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (!d || typeof d.stargazers_count !== "number") return;
      const n = d.stargazers_count;
      const txt = n >= 1000 ? `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k` : String(n);
      $$("[data-stars]").forEach((el) => {
        el.textContent = `★ ${txt}`;
        el.setAttribute("aria-label", `${n} stars`);
      });
      // The hero only quotes the count once it is large enough to mean something.
      if (n >= 100) $$("[data-star-line]").forEach((el) => (el.textContent = tx("{n} stars on GitHub").replace("{n}", txt)));
    })
    .catch(() => {});

  /* --------------------------------------------------------- Feature tour */
  const tour = {
    tabs: $$(".tour-tab"),
    shots: $$(".tour-view .shot img"),
    obj: $("#float-obj"),
    points: $("#tour-points"),
    data: [
      { obj: "ink-write", pts: ["Slash menu", "Tables and math", "Mermaid diagrams", "Callouts and covers", "Split view", "Version history"] },
      { obj: "ink-code", pts: ["20 languages", "Output under the block", "SQLite for SQL blocks", "Ctrl Enter to run", "Optional Piston server"] },
      { obj: "ink-organize", pts: ["Notebooks", "Colored tags with icons", "Saved filters", "Templates with variables", "Daily notes", "Full-text search"] },
      { obj: "ink-plan", pts: ["Due dates and priorities", "Recurring tasks", "Reminders", "Calendar view", "Export to .ics"] },
      { obj: "ink-draw", pts: ["Shapes and connectors", "Sticky notes", "Note cards", "Find on canvas", "PNG and SVG export"] },
      { obj: "ink-ai", pts: ["Your own provider", "Local models", "@ to add context", "/ for commands", "Review every edit"] },
    ],
    i: 0,
    t0: 0,
    paused: false,
    DURATION: 6500,
  };

  const setTour = (i, user = false) => {
    tour.i = i;
    tour.t0 = performance.now();
    tour.tabs.forEach((t, k) => {
      t.setAttribute("aria-selected", String(k === i));
      t.tabIndex = k === i ? 0 : -1;
      t.style.setProperty("--p", 0);
    });
    tour.shots.forEach((s, k) => s.classList.toggle("on", k === i));
    tour.points.innerHTML = tour.data[i].pts.map((p, k) => `<li style="--i:${k}">${tx(p)}</li>`).join("");
    tour.obj.classList.add("swap");
    setTimeout(() => {
      tour.obj.src = `assets/img/${tour.data[i].obj}.webp`;
      tour.obj.classList.remove("swap");
    }, 260);
    if (user) tour.paused = true;
  };

  tour.tabs.forEach((t, k) => {
    t.addEventListener("click", () => setTour(k, true));
    t.addEventListener("keydown", (e) => {
      const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      const n = (k + dir + tour.tabs.length) % tour.tabs.length;
      setTour(n, true);
      tour.tabs[n].focus();
    });
  });
  setTour(0);

  const tourVis = visibility($("#features"));
  const tourTick = (now) => {
    if (!tour.paused && tourVis.on && !reduced) {
      const p = Math.min(1, (now - tour.t0) / tour.DURATION);
      tour.tabs[tour.i].style.setProperty("--p", p);
      if (p >= 1) setTour((tour.i + 1) % tour.tabs.length);
    } else if (!tourVis.on) {
      tour.t0 = now - (parseFloat(tour.tabs[tour.i].style.getPropertyValue("--p")) || 0) * tour.DURATION;
    }
    requestAnimationFrame(tourTick);
  };
  requestAnimationFrame(tourTick);

  /* ------------------------------------------------------ Run-code demo */
  const outputs = {
    py: {
      ms: 184,
      lines: [
        ["Mon", 42],
        ["Tue", 58],
        ["Wed", 71],
        ["Thu", 64],
        ["Fri", 93],
      ].map(([d, n]) => `${d} ${"█".repeat(Math.floor(n / 6))} ${n}`),
    },
    sql: {
      ms: 3,
      table: [
        ["plan", "users"],
        ["Free", "211"],
        ["Pro", "87"],
        ["Team", "30"],
      ],
    },
  };

  const metaHtml = (key) =>
    `<div class="out-meta"><span class="ok">● Exit 0</span><span>${outputs[key].ms} ms</span><span>${key === "py" ? "python 3.13" : "SQLite, shared with this note"}</span></div>`;
  const tableHtml = (rows) =>
    `<table><thead><tr>${rows[0].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
      .slice(1)
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>`;

  // Each output area holds an invisible copy of its finished result, so the card
  // has its final height from the start and nothing below it moves while it types.
  Object.keys(outputs).forEach((key) => {
    const inner = $(`[data-out="${key}"] .out-inner`);
    if (!inner) return;
    const o = outputs[key];
    const full = metaHtml(key) + (o.lines ? `<div>${o.lines.join("\n")}</div>` : tableHtml(o.table));
    inner.innerHTML = `<div class="out-ghost" aria-hidden="true">${full}</div><div class="out-live"></div>`;
  });

  const runBlock = async (key) => {
    const btn = $(`[data-run="${key}"]`);
    const live = $(`[data-out="${key}"] .out-live`);
    if (btn.disabled) return;
    btn.disabled = true;
    btn.lastChild.textContent = "Running";
    live.innerHTML = "";
    live.classList.remove("done");
    const o = outputs[key];
    await sleep(reduced ? 0 : 380);

    if (o.lines) {
      live.innerHTML = metaHtml(key);
      const pre = document.createElement("div");
      pre.className = "cursor";
      live.appendChild(pre);
      for (const [i, line] of o.lines.entries()) {
        if (i) pre.textContent += "\n";
        if (reduced) {
          pre.textContent += line;
          continue;
        }
        for (const ch of line) {
          pre.textContent += ch;
          await sleep(ch === "█" ? 22 : 14);
        }
        await sleep(90);
      }
      pre.classList.remove("cursor");
    } else {
      live.innerHTML = metaHtml(key) + tableHtml([o.table[0]]);
      const tb = $("tbody", live);
      for (const r of o.table.slice(1)) {
        await sleep(reduced ? 0 : 140);
        tb.insertAdjacentHTML("beforeend", `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`);
      }
    }
    btn.disabled = false;
    btn.lastChild.textContent = "Run again";
  };

  $$("[data-run]").forEach((b) => b.addEventListener("click", () => runBlock(b.dataset.run)));
  onView($("#demo"), async () => {
    await sleep(500);
    await runBlock("py");
    await sleep(500);
    runBlock("sql");
  }, 0.5);

  // Language chips light up one after another while the section is visible.
  const langs = $$("#langs li");
  const runVis = visibility($("#run"));
  if (!reduced && langs.length) {
    let li = 0;
    setInterval(() => {
      if (!runVis.on) return;
      langs.forEach((l) => l.classList.remove("hit"));
      langs[li % langs.length].classList.add("hit");
      langs[(li + 7) % langs.length].classList.add("hit");
      li++;
    }, 900);
  }

  // Halftone glow follows the pointer.
  const run = $("#run");
  const halftone = $("#halftone");
  if (run && halftone && !reduced) {
    run.addEventListener("pointermove", (e) => {
      const r = run.getBoundingClientRect();
      halftone.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      halftone.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    });
  }

  /* ------------------------------------------------------------ Link graph */
  const graph = $("#graph");
  if (graph) {
    const nodes = [
      { id: "Launch plan", x: 260, y: 150, hub: true },
      { id: "Roadmap 2027", x: 110, y: 70 },
      { id: "Beta signups", x: 420, y: 70 },
      { id: "Pricing", x: 450, y: 210 },
      { id: "Release notes", x: 300, y: 265 },
      { id: "Canvas: architecture", x: 95, y: 220 },
      { id: "Daily note", x: 200, y: 40 },
      { id: "Research", x: 30, y: 140 },
      { id: "Changelog", x: 500, y: 140 },
    ];
    const edges = [
      [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6],
      [1, 7], [1, 6], [2, 3], [2, 8], [4, 8], [5, 7],
    ];
    const ns = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs) => {
      const el = document.createElementNS(ns, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };
    const lines = edges.map(([a, b], k) => {
      const l = mk("line", { x1: nodes[a].x, y1: nodes[a].y, x2: nodes[b].x, y2: nodes[b].y });
      l.style.transitionDelay = `${k * 70}ms`;
      graph.appendChild(l);
      return l;
    });
    nodes.forEach((n, k) => {
      const g = mk("g", { class: "node", tabindex: "0", role: "img", "aria-label": n.id });
      const c = mk("circle", { cx: n.x, cy: n.y, r: n.hub ? 13 : 7, class: n.hub ? "hub" : "" });
      c.style.transitionDelay = `${200 + k * 80}ms`;
      const t = mk("text", { x: n.x, y: n.y + (n.hub ? 32 : 22), "text-anchor": "middle" });
      t.textContent = n.id;
      g.append(c, t);
      const hot = (on) =>
        edges.forEach(([a, b], e) => (a === k || b === k) && lines[e].classList.toggle("hot", on));
      g.addEventListener("pointerenter", () => hot(true));
      g.addEventListener("pointerleave", () => hot(false));
      g.addEventListener("focus", () => hot(true));
      g.addEventListener("blur", () => hot(false));
      graph.appendChild(g);
    });
    onView($("#graph-tile"), () => $("#graph-tile").classList.add("in-view"), 0.3);
  }

  /* ------------------------------------------------------- Command palette */
  const typed = $("#palette-typed");
  const items = $$("#palette-list li");
  const palVis = visibility($("#palette"));
  if (typed && items.length) {
    const queries = ["launch", "new py", "toggle ai", "beta"];
    const filter = (q) => {
      let first = true;
      items.forEach((li) => {
        const match = !q || li.dataset.k.includes(q) || li.dataset.k.split(" ").some((w) => q.split(" ").every((p) => li.dataset.k.includes(p)));
        li.classList.toggle("hide", !match);
        li.classList.toggle("sel", match && first);
        if (match) first = false;
      });
    };
    filter("");
    // Lock the list to its full five-row height so filtering never resizes the card.
    const list = $("#palette-list");
    const lock = () => {
      list.style.height = "";
      items.forEach((li) => li.classList.toggle("hide", false));
      list.style.height = `${list.offsetHeight}px`;
      filter(typed.textContent);
    };
    lock();
    addEventListener("resize", lock, { passive: true });
    if (!reduced) {
      (async () => {
        let qi = 0;
        for (;;) {
          if (!palVis.on) {
            await sleep(400);
            continue;
          }
          const q = queries[qi++ % queries.length];
          for (let k = 1; k <= q.length; k++) {
            typed.textContent = q.slice(0, k);
            filter(q.slice(0, k));
            await sleep(110);
          }
          await sleep(1600);
          for (let k = q.length; k >= 0; k--) {
            typed.textContent = q.slice(0, k);
            filter(q.slice(0, k));
            await sleep(40);
          }
          await sleep(500);
        }
      })();
    }
  }

  /* ----------------------------------------------- Animated dot backdrop */
  const canvas = $("#dots");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const tile = $("#theme-tile");
    const themeVis = visibility(tile);
    let accent = "#3d6bf5";
    let w = 0, h = 0, dpr = 1;
    const size = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    new ResizeObserver(size).observe(canvas);
    size();
    const draw = (t) => {
      if (themeVis.on || reduced) {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = accent;
        const gap = 13;
        const time = reduced ? 0 : t / 1000;
        for (let y = gap / 2; y < h; y += gap) {
          for (let x = gap / 2; x < w; x += gap) {
            const wave =
              Math.sin(x * 0.018 + time * 0.9) * Math.cos(y * 0.022 - time * 0.6) +
              Math.sin((x + y) * 0.01 + time * 0.4);
            const fade = Math.max(0, (x / w) * 0.9 + (y / h) * 0.6 - 0.35);
            const r = Math.max(0, (wave * 0.5 + 0.6) * 2.1 * fade);
            if (r < 0.25) continue;
            ctx.globalAlpha = Math.min(0.85, r / 2.4);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }
      if (!reduced) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);

    $$(".swatches button").forEach((b) =>
      b.addEventListener("click", () => {
        $$(".swatches button").forEach((x) => x.setAttribute("aria-pressed", "false"));
        b.setAttribute("aria-pressed", "true");
        accent = getComputedStyle(b).getPropertyValue("--c").trim();
        document.documentElement.style.setProperty("--cobalt", accent);
        if (reduced) requestAnimationFrame(draw);
      })
    );
  }

  /* --------------------------------------------------------- AI modes */
  const modes = {
    ask: {
      text: "Proposes changes, and you approve each one before it is written.",
      ok: ["answer", "propose"],
    },
    read: {
      text: "Answers only. It never proposes changes to your notes.",
      ok: ["answer"],
    },
    plan: {
      text: "Plans the work first, then waits for your go-ahead.",
      ok: ["answer", "plan", "propose"],
    },
    full: {
      text: "Writes to the note without asking. You can undo each change.",
      ok: ["answer", "propose", "write"],
    },
  };
  const permList = $("#mode-perm");
  if (permList) {
    permList.innerHTML = [
      ["answer", "Answers questions"],
      ["plan", "Plans first"],
      ["propose", "Proposes edits"],
      ["write", "Writes without asking"],
    ]
      .map(([k, t]) => `<li data-p="${k}">${tx(t)}</li>`)
      .join("");
    const setMode = (m) => {
      $$("#mode-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === m)));
      $("#mode-text").textContent = tx(modes[m].text);
      $$("li", permList).forEach((li) => li.classList.toggle("no", !modes[m].ok.includes(li.dataset.p)));
    };
    $$("#mode-switch button").forEach((b) => b.addEventListener("click", () => setMode(b.dataset.mode)));
    setMode("ask");
  }

  /* ------------------------------------------------------------- Marquee */
  const providers = [
    ["openai", "OpenAI"], ["anthropic", "Anthropic"], ["googlegemini", "Gemini"], ["openrouter", "OpenRouter"],
    ["mistralai", "Mistral"], ["ollama", "Ollama", "local"], ["lmstudio", "LM Studio", "local"], ["deepseek", "DeepSeek"],
    ["groq", "Groq"], ["qwen", "Qwen"], ["perplexity", "Perplexity"], ["cohere", "Cohere"],
    ["huggingface", "Hugging Face"], ["together", "Together"], ["cerebras", "Cerebras"], ["nvidia", "NVIDIA"],
  ];
  const connectors = [
    ["mcp", "MCP"], ["linear", "Linear"], ["notion", "Notion"], ["sentry", "Sentry"], ["stripe", "Stripe"],
    ["github", "GitHub"], ["slack", "Slack"], ["figma", "Figma"], ["vercel", "Vercel"], ["supabase", "Supabase"],
    ["gitlab", "GitLab"], ["atlassian", "Atlassian"], ["cloudflare", "Cloudflare"], ["zapier", "Zapier"],
    ["trello", "Trello"], ["todoist", "Todoist"], ["airtable", "Airtable"], ["asana", "Asana"],
    ["hubspot", "HubSpot"], ["neon", "Neon"], ["netlify", "Netlify"], ["postman", "Postman"], ["grafana", "Grafana"],
  ];
  const chips = (list, hidden) =>
    list
      .map(
        ([f, n, tag]) =>
          `<span class="chip"${hidden ? ' aria-hidden="true"' : ""}><img src="assets/logos/${f}.svg"${MONO.has(f) ? ' class="mono"' : ""} alt="" width="24" height="24" loading="lazy">${n}${tag ? ` <small>${tag}</small>` : ""}</span>`
      )
      .join("");
  const rowA = $("#row-a");
  // Static logos on the page that are black need the same treatment.
  $$('img[src^="assets/logos/"]').forEach((img) => {
    const name = img.getAttribute("src").split("/").pop().split(".")[0];
    if (MONO.has(name)) img.classList.add("mono");
  });
  const rowB = $("#row-b");
  if (rowA) rowA.innerHTML = chips(providers) + chips(providers, true);
  if (rowB) rowB.innerHTML = chips(connectors) + chips(connectors, true);
});
