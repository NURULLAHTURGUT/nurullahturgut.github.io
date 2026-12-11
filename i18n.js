/* Markbit website translations.
   English below is the source text. Each other language lives in i18n/<code>.js
   and only the chosen one is downloaded (the inline script in <head> starts it).
   Page text is matched by its English wording, so the HTML needs no extra markup:
   if you change an English sentence in index.html, change it here too. */
(() => {
  "use strict";

  const LANGS = [
    ["en", "English"],
    ["tr", "Türkçe"],
    ["de", "Deutsch"],
    ["fr", "Français"],
    ["es", "Español"],
    ["pt", "Português"],
    ["it", "Italiano"],
    ["nl", "Nederlands"],
    ["pl", "Polski"],
    ["ru", "Русский"],
    ["ar", "العربية"],
    ["hi", "हिन्दी"],
    ["zh", "简体中文"],
    ["ja", "日本語"],
    ["ko", "한국어"],
    ["id", "Bahasa Indonesia"],
  ];

  const EN = {
    "meta.title": "Markbit: notes that run code",
    "meta.desc": "Markbit is a free, offline-first desktop app for Markdown notes, canvases, tasks, and code blocks that run. Your library stays on your computer.",
    skip: "Skip to content",
    home: "Markbit home",
    mainnav: "Main",
    features: "Features",
    run: "Run code",
    ai: "AI",
    privacy: "Privacy",
    faq: "FAQ",
    download: "Download",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "theme.dark": "Switch to dark theme",
    "theme.light": "Switch to light theme",
    lang: "Language",

    "hero.pill": "<b>2.0</b> Canvas, tasks, and an AI assistant that asks first",
    "hero.title": "The open-source home for your notes.",
    "hero.lede": "Markbit brings what you like about Notion and Obsidian into one free desktop app: Markdown notes, canvases, tasks, calendars, an AI assistant, and code that runs. Everything stays in a folder you own.",
    "hero.source": "View source on GitHub",
    "trust.oss": "Free and open source",
    "trust.noacct": "No account needed",
    "trust.star": "Star on GitHub",
    "trust.stars": "{n} stars on GitHub",
    video: "Markbit demo: opening a note, checking off a task and linking a note, running a Python block, editing a canvas diagram, and asking the AI assistant to summarize open tasks",
    "video.pause": "Pause demo video",
    "video.play": "Play demo video",
    chapters: "Demo chapters",
    "ch.write": "Write and link",
    "ch.draw": "Draw on a canvas",
    askai: "Ask AI",
    imports: "Bring your notes with you. Markbit imports from",

    "tour.h2": "The whole project,<br>in one window.",
    "tour.lede": "Notes, diagrams, tasks, calendar events, and code sit side by side and link to each other. No tab-hopping between five apps.",
    "tour.aria": "Markbit features",
    write: "Write",
    organize: "Organize",
    plan: "Plan",
    draw: "Draw",
    "d.write": "A live block editor with a slash menu, or raw Markdown side by side with the preview.",
    "d.run": 'Press <span class="keys"><kbd>Ctrl</kbd> <kbd>Enter</kbd></span> in a code block. The output shows up right under it.',
    "d.organize": "Notebooks, colored tags, saved filters, templates, and daily notes.",
    "d.plan": "Checkbox tasks with due dates and reminders, gathered on one dashboard and a calendar.",
    "d.draw": "An infinite canvas for shapes, connectors, sticky notes, images, and note cards.",
    "d.ai": "An assistant beside your note that proposes edits and waits for your approval.",
    "alt.write": "Note editor with a launch plan",
    "alt.run": "Python code block with its output below",
    "alt.organize": "Notes overview with notebooks and tags",
    "alt.tasks": "Task dashboard across every note",
    "alt.canvas": "Canvas with an architecture diagram",
    "alt.ai": "AI assistant panel beside a note",

    "p.slash": "Slash menu",
    "p.tables": "Tables and math",
    "p.mermaid": "Mermaid diagrams",
    "p.callouts": "Callouts and covers",
    "p.split": "Split view",
    "p.history": "Version history",
    "p.langs": "20 languages",
    "p.output": "Output under the block",
    "p.sqlite": "SQLite for SQL blocks",
    "p.ctrl": "Ctrl Enter to run",
    "p.piston": "Optional Piston server",
    "p.notebooks": "Notebooks",
    "p.tags": "Colored tags with icons",
    "p.filters": "Saved filters",
    "p.templates": "Templates with variables",
    "p.daily": "Daily notes",
    "p.search": "Full-text search",
    "p.due": "Due dates and priorities",
    "p.recurring": "Recurring tasks",
    "p.reminders": "Reminders",
    "p.calview": "Calendar view",
    "p.ics": "Export to .ics",
    "p.shapes": "Shapes and connectors",
    "p.sticky": "Sticky notes",
    "p.cards": "Note cards",
    "p.find": "Find on canvas",
    "p.png": "PNG and SVG export",
    "p.provider": "Your own provider",
    "p.local": "Local models",
    "p.context": "@ to add context",
    "p.commands": "/ for commands",
    "p.review": "Review every edit",

    "run.h2": "Code blocks that run where you wrote them.",
    "run.lede": "Python, Go, Rust, and 17 more languages run with the toolchains on your computer. SQL blocks get their own SQLite database. The output lands under the block, not in a terminal you have to find.",
    "run.langs": "Supported languages",

    "bento.h2": "Small things that add up.",
    "bento.lede": "The parts you use a hundred times a day, built to stay out of the way.",
    "graph.h3": "Links that find their way back",
    "graph.p": "Type <code>[[</code> to link a note. Backlinks, unlinked mentions, and a graph of your whole library come for free.",
    "graph.aria": "A link graph of notes connected to a Launch plan note",
    "pal.h3": "Everything is a keystroke away",
    "pal.p": "Open any note or run any command from the palette. Every shortcut can be rebound.",
    "lock.h3": "Lock the notes that matter",
    "lock.p": "A password lock encrypts the note body, inline images, and attachments. Version history keeps everything else recoverable.",
    "cal.h3": "Your calendars, next to your tasks",
    "cal.p": "Google, Outlook and Microsoft 365, iCloud, CalDAV, or any iCal feed.",
    "exp.h3": "Leave whenever you like",
    "exp.p": "Export any note, or back up the whole library as one <code>.markbit</code> file.",
    "exp.aria": "Export formats",
    "theme.h3": "Make it yours",
    "theme.p": "Themes, accent colors, and animated dot or ASCII backdrops. In English, Turkish, German, and Spanish.",
    "sw.aria": "Try an accent color",
    "sw.blue": "Blue",
    "sw.violet": "Violet",
    "sw.teal": "Teal",
    "sw.amber": "Amber",
    "sw.pink": "Pink",

    "ai.h2": "AI when you ask for it, not before.",
    "ai.lede": "Pick a provider, or run a local model through Ollama or LM Studio. Add notes and files as context with <kbd>@</kbd>. Proposed edits wait for your approval.",
    "ai.modes": "Assistant access mode",
    "m.ask": "Ask before edits",
    "m.read": "Read only",
    "m.full": "Full access",
    "mt.ask": "Proposes changes, and you approve each one before it is written.",
    "mt.read": "Answers only. It never proposes changes to your notes.",
    "mt.plan": "Plans the work first, then waits for your go-ahead.",
    "mt.full": "Writes to the note without asking. You can undo each change.",
    "pm.answer": "Answers questions",
    "pm.plan": "Plans first",
    "pm.propose": "Proposes edits",
    "pm.write": "Writes without asking",
    marquee: "Supported AI providers and MCP connectors",
    "marquee.cap": "Built-in providers, any OpenAI-compatible endpoint, and 47 services through the Model Context Protocol.",

    "pr.h2": "Your library stays home.",
    "pr.lede": "No account and no sync server. Every note is a plain JSON file in a folder you can open, back up, or move. The core app works fully offline.",
    "files.h3": "Files you can see",
    "files.p": "One file per note, in a folder on your disk.",
    tree: "Example library folder",
    "data.h3": "Data leaves only when you ask",
    "data.p": "Markbit sends something only when you use a feature that needs it.",
    "s.ai": "AI assistant",
    "s.conn": "Connectors",
    "s.cal": "Calendars",
    "s.remote": "Remote runs",
    "s.ai.d": "Your prompt and the context you added, to the provider you chose",
    "s.conn.d": "Tool arguments, to the MCP server you connected",
    "s.cal.d": "Requests to the accounts and feeds you connected",
    "s.remote.d": "Code and input, to the Piston server you set up",
    "f.keys": "Keys in your OS keychain",
    "f.keys.d": "API keys and tokens go to the system credential store, never into backups.",
    "f.oss": "Open source",
    "f.oss.d": "Read every line on GitHub. Apache 2.0 licensed.",
    "f.free": "Free",
    "f.free.d": "No plans or seats. Sponsors keep it going.",

    "faq.h2": "Questions, answered.",
    "faq.lede": "Something missing? Open an issue on GitHub.",
    q1: "Is Markbit really free?",
    a1: "Yes. Markbit is open source under the Apache 2.0 license, with no paid plan and no account. If it saves you time, you can support it through GitHub Sponsors.",
    q2: "Which platforms does it run on?",
    a2: "Windows 10 or later (x64), macOS, and Linux (x64, with GTK 3 and libsecret). On Windows you can use the installer or a portable ZIP. iOS support is planned.",
    q3: "Where are my notes stored?",
    a3: "In a folder on your computer, one JSON file per note. On Windows that is <code>%APPDATA%\\io.github.turgut\\Markbit\\Markbit</code>. You can back up the whole library as a <code>.markbit</code> file, or schedule automatic backups to a folder.",
    q4: "Do I need to install anything to run code?",
    a4: "Code runs with the toolchains already on your computer, such as Python, Node, Go, or Rust. SQL blocks need nothing extra: they run on a built-in SQLite database, and blocks in the same note share it during the session. You can also point Markbit at a Piston-compatible server for remote runs.",
    q5: "Can I use AI without sending my notes to the cloud?",
    a5: "Yes. Connect a local model through Ollama or LM Studio and nothing leaves your machine. With a cloud provider, only your prompt, the open note, and the context you add are sent, and only to the provider you configured.",
    q6: "Can I move my Obsidian or Notion notes over?",
    a6: "Yes. Markbit imports Obsidian vaults, Notion Markdown and CSV exports, Evernote <code>.enex</code>, Joplin <code>.jex</code>, and plain Markdown files or folders.",

    "cta.h2": "Start your library.",
    "cta.lede": 'Download Markbit, write your first note, and press <span class="keys"><kbd>Ctrl</kbd> <kbd>Enter</kbd></span> on a code block.',
    "dl.win": "Installer or portable ZIP, x64",
    "dl.mac": "ZIP, drag to Applications",
    "cta.foot": "All packages are on the <a>latest release</a> page. Like it? <a>Sponsor Markbit</a>.",

    "foot.p": "Notes, canvases, tasks, and runnable code in one offline-first desktop app. Free and open source.",
    "foot.product": "Product",
    "foot.project": "Project",
    "foot.trust": "Trust",
    "foot.source": "Source code",
    "foot.releases": "Releases",
    "foot.issue": "Report an issue",
    "foot.contrib": "Contributing",
    "foot.privacy": "Privacy and data",
    "foot.security": "Security policy",
    "foot.license": "Apache 2.0 license",
    "foot.sponsor": "Sponsor",
    "foot.copy": "© 2026 Markbit contributors",
    "foot.marks": "Service names and logos belong to their owners.",
  };

  // Elements whose inner HTML is one translatable unit, and areas that show app
  // content (sample notes, code, logos) that stays as it is in every language.
  const UNITS = [
    ".sr-only", ".nav-links a", ".nav .btn-sm", ".pill-news", "h1", "h2", "h3", "h4", "p", "summary",
    ".hero-ctas .btn-ghost", ".dl-label", ".hero-trust span", ".chapter > span", ".tour-tab strong", ".tour-tab .desc",
    "#mode-switch button", ".sends b", ".sends span", ".facts strong", ".facts span", ".dl small",
    ".footer li a", ".footer-bottom span",
  ].join(",");
  const KEEP = ".floaters, .note, .palette, pre, .langs, .marquee, .cal-logos, .formats, #mode-text, #mode-perm, #tour-points";

  // Links keep their targets: translations write a bare <a>, which gets the original attributes back.
  const norm = (s) => s.replace(/<a\b[^>]*>/g, "<a>").replace(/\s+/g, " ").trim();
  const keyOf = new Map();
  Object.entries(EN).forEach(([k, v]) => {
    const n = norm(v);
    if (!keyOf.has(n)) keyOf.set(n, k);
  });

  const root = document.documentElement;
  const codes = LANGS.map((l) => l[0]);
  const lang = codes.includes(window.MB_LANG) ? window.MB_LANG : "en";
  let dict = {};

  /** Translation for a key, falling back to English. */
  const t = (key) => (key in dict ? dict[key] : key in EN ? EN[key] : key);
  /** Translation for an English sentence used in scripts. */
  const tx = (english) => {
    const k = keyOf.get(norm(english));
    return k ? t(k) : english;
  };

  const apply = () => {
    document.title = t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = t("meta.desc");
    if (lang === "en") return;

    document.querySelectorAll(UNITS).forEach((el) => {
      if (el.closest(KEEP)) return;
      const k = keyOf.get(norm(el.innerHTML));
      if (!k || !(k in dict)) return;
      const links = [...el.querySelectorAll("a")];
      el.innerHTML = dict[k];
      el.querySelectorAll("a").forEach((a, i) => {
        if (!links[i] || a.hasAttribute("href")) return;
        [...links[i].attributes].forEach((at) => a.setAttribute(at.name, at.value));
      });
    });

    document.querySelectorAll("[aria-label], img[alt]").forEach((el) => {
      ["aria-label", "alt"].forEach((name) => {
        const v = el.getAttribute(name);
        const k = v && keyOf.get(norm(v));
        if (k && k in dict) el.setAttribute(name, dict[k]);
      });
    });
  };

  /* ------------------------------------------------ Language menu in the nav */
  const buildSwitcher = () => {
    const box = document.getElementById("lang");
    if (!box) return;
    const btn = box.querySelector(".lang-btn");
    const menu = box.querySelector(".lang-menu");
    const native = LANGS.find((l) => l[0] === lang)[1];
    box.querySelector(".lang-code").textContent = lang.toUpperCase();
    btn.setAttribute("aria-label", `${t("lang")}: ${native}`);
    menu.setAttribute("aria-label", t("lang"));
    menu.innerHTML = LANGS.map(
      ([c, n]) =>
        `<li role="none"><button type="button" role="menuitemradio" aria-checked="${c === lang}" data-lang="${c}" lang="${c}"><span>${n}</span><small>${c.toUpperCase()}</small></button></li>`
    ).join("");
    const items = [...menu.querySelectorAll("button")];

    const setOpen = (open, focus) => {
      box.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (open && focus) (items.find((b) => b.dataset.lang === lang) || items[0]).focus();
    };
    btn.addEventListener("click", () => setOpen(!box.classList.contains("open"), true));
    document.addEventListener("click", (e) => !box.contains(e.target) && setOpen(false));
    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.focus();
      } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!box.classList.contains("open")) return setOpen(true, true);
        const i = items.indexOf(document.activeElement);
        items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
      }
    });
    items.forEach((b) =>
      b.addEventListener("click", () => {
        const next = b.dataset.lang;
        setOpen(false);
        if (next === lang) return;
        try {
          localStorage.setItem("markbit-lang", next);
        } catch (e) {}
        // A short fade, then load the page again in the new language.
        root.classList.add("i18n-leave");
        setTimeout(() => location.reload(), 180);
      })
    );
  };

  const ready = new Promise((resolve) => {
    const done = () => {
      dict = (window.MB_DICTS || {})[lang] || {};
      resolve();
    };
    if (lang === "en" || (window.MB_DICTS || {})[lang] || window.MB_DICT_FAILED) return done();
    const el = window.MB_DICT_EL;
    if (el) {
      el.addEventListener("load", done);
      el.addEventListener("error", done);
    }
    setTimeout(done, 3000);
  }).then(() => {
    apply();
    buildSwitcher();
    root.classList.remove("i18n-wait");
  });

  window.MB_I18N = { ready, t, tx, lang, langs: LANGS, source: EN, units: UNITS, keep: KEEP };
})();
