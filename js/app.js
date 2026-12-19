// TypeScript Academy — Main Interactive Application Controller
(function () {
  const I18N = window.TS_ACADEMY_I18N;
  const LESSONS = window.TS_ACADEMY_LESSONS;
  const GAMES = window.TS_ACADEMY_GAMES;
  const BLUEPRINTS = window.TS_AGENTIC_BLUEPRINTS;
  const LOGOS = window.TS_ACADEMY_LOGOS;
  const BILLING = window.TS_ACADEMY_BILLING;

  const PROGRESS_KEY = "ts_academy_progress_v1";
  const LANG_KEY = "ts_academy_lang_v1";
  const THEME_KEY = "ts_academy_theme_v1";

  const state = {
    lang: (() => {
      const urlLang = new URLSearchParams(window.location.search).get("lang");
      if (urlLang && I18N[urlLang]) return urlLang;
      const saved = localStorage.getItem(LANG_KEY);
      return saved && I18N[saved] ? saved : "hu";
    })(),
    theme: localStorage.getItem(THEME_KEY) || "dark",
    trackFilter: "all",
    searchQuery: "",
    activeLessonId: "hello",
    stepIdx: 0,
    playTimer: null,
    heroStepIdx: 0,
    arcadeTab: "weather",
    arcadeScore: 0,
    arcadeStreak: 0,
    gameIndex: { predict: 0, builder: 0, typecheck: 0, agentRouter: 0, mcpLab: 0 },
    builderOrder: [],
    weather: {
      hill: { online: true, temp: -7 },
      park: { online: true, temp: -2 },
      lake: { online: false, temp: 0 }
    },
    activeBlueprintId: "mcp-server",
    bpTab: "code",
    billingCycle: "annual",
    progress: (() => {
      try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (raw) return JSON.parse(raw);
      } catch (_) {}
      return { completed: [], xp: 0 };
    })()
  };

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress)); } catch (_) {}
  }

  function t(path) {
    const parts = path.split(".");
    let cur = I18N[state.lang];
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) cur = cur[p];
      else return path;
    }
    return cur;
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function highlightTS(line) {
    const tokens = [];
    const stash = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000T${idx}\u0000`;
    };
    let h = escapeHtml(line);
    // Stash line comments first so keywords inside comments aren't highlighted
    h = h.replace(/(\/\/.*)$/g, (_, m) => stash("cmt", m));
    // Stash double/single/backtick strings
    h = h.replace(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g, (_, m) => stash("str", m));
    // Decorators
    h = h.replace(/(@[A-Za-z_]\w*)/g, (_, m) => stash("dec", m));
    // TypeScript / JavaScript keywords
    h = h.replace(/\b(import|export|from|type|interface|const|let|function|return|if|else|switch|case|default|for|of|in|while|try|catch|throw|new|class|extends|implements|readonly|as|satisfies|keyof|typeof|infer|async|await|yield|void|break|continue|public|private|protected|instanceof)\b/g, '<span class="kw">$1</span>');
    // Built-in types & standard library constructors
    h = h.replace(/\b(string|number|boolean|unknown|never|null|undefined|Promise|Record|Partial|Pick|Omit|Map|Set|Array|Error|Float32Array|AbortController|AbortSignal|AsyncGenerator|Request|Response|URL|Intl|Result|Reading)\b/g, '<span class="typ">$1</span>');
    // Restore stashed tokens
    h = h.replace(/\u0000T(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return h;
  }

  function renderCodeLines(code, activeLine) {
    return code.split("\n").map((ln, idx) => {
      const cls = idx === activeLine ? "code-line active" : "code-line";
      return `<div class="${cls}"><span class="line-num">${idx + 1}</span><span>${highlightTS(ln)}</span></div>`;
    }).join("");
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "☀" : "☾";
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (typeof val === "string") el.textContent = val;
    });
    document.getElementById("lessonSearch").placeholder = t("tracks.searchPlaceholder");
    document.getElementById("mentorInput").placeholder = t("workbench.mentorPlaceholder");
    document.getElementById("waitlistEmail").placeholder = t("pricing.emailPlaceholder");
    document.getElementById("couponInput").placeholder = t("pricing.couponPlaceholder");
    document.getElementById("certNameInput").placeholder = t("cert.namePlaceholder");

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === state.lang);
    });

    updateHeaderStatus();
    renderHeroStage();
    renderVisualTracks();
    renderTrackFilters();
    renderCurriculumGrid();
    renderWorkbench();
    renderArcadeTabs();
    renderArcadeStage();
    renderAgenticStudio();
    renderPricing();
    renderEcosystem();
  }

  function updateHeaderStatus() {
    document.getElementById("xpDisplay").textContent = `⚡ ${state.progress.xp} XP`;
    const unlocked = BILLING.hasProAccess();
    const pill = document.getElementById("proStatusBtn");
    pill.textContent = unlocked ? "PRO UNLOCKED ✓" : "FREE · PRO ↗";
    pill.classList.toggle("unlocked", unlocked);

    const completedCount = state.progress.completed.length;
    const pct = Math.round((completedCount / LESSONS.length) * 100);
    document.getElementById("progressText").textContent = `${completedCount} / ${LESSONS.length} ${t("tracks.completedOf")}`;
    document.getElementById("progressFill").style.width = `${pct}%`;
    document.getElementById("progressPct").textContent = `${pct}%`;
  }

  // === HERO LIVE PREVIEW DEBUGGER ===
  function renderHeroStage() {
    const lesson = LESSONS.find((l) => l.id === "weather-report") || LESSONS[0];
    const step = lesson.steps[state.heroStepIdx % lesson.steps.length];
    document.getElementById("heroStepLabel").textContent = `${(state.heroStepIdx % lesson.steps.length) + 1} / ${lesson.steps.length}`;
    document.getElementById("heroCodeView").innerHTML = renderCodeLines(lesson.code, step.line);
    document.getElementById("heroExplainText").textContent = step.explain[state.lang];
    document.getElementById("heroTermPreview").textContent = step.out.length ? `> ${step.out[step.out.length - 1]}` : "> pnpm exec tsc --noEmit && tsx src/index.ts";
  }

  // === 4 ILLUSTRATED VISUAL PILLAR CARDS ===
  function renderVisualTracks() {
    const cards = [
      { filter: "types", img: "./assets/track-ts-types.jpg", tag: "1–18 · CORE & TYPES", title: t("tracks.list.types.name"), desc: t("tracks.list.types.desc"), agentic: false },
      { filter: "production", img: "./assets/track-ts-weather.jpg", tag: "26–45 · CAPSTONE", title: t("tracks.list.production.name"), desc: t("tracks.list.production.desc"), agentic: false },
      { filter: "agentic", img: "./assets/track-ts-agentic.jpg", tag: "46–51 · AGENTIC AI", title: t("tracks.list.agentic.name"), desc: t("tracks.list.agentic.desc"), agentic: true },
      { filter: "extensions", img: "./assets/pro-ts-vault.jpg", tag: "50–54 · PRO LABS", title: t("tracks.list.extensions.name"), desc: t("tracks.list.extensions.desc"), agentic: false }
    ];
    document.getElementById("visualTracksGrid").innerHTML = cards.map((c) => `
      <div class="visual-track-card ${c.agentic ? "agentic-card" : ""}" data-jump-track="${c.filter}">
        <div class="visual-track-img"><img src="${c.img}" alt="${escapeHtml(c.title)}" loading="lazy" /></div>
        <div class="visual-track-body">
          <span class="badge ${c.agentic ? "badge-agentic" : "badge-free"}" style="align-self:flex-start;">${c.tag}</span>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.desc)}</p>
        </div>
      </div>
    `).join("");

    document.querySelectorAll("[data-jump-track]").forEach((el) => {
      el.addEventListener("click", () => {
        state.trackFilter = el.getAttribute("data-jump-track");
        renderTrackFilters();
        renderCurriculumGrid();
        document.getElementById("lessonGrid").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderTrackFilters() {
    const trackKeys = ["all", "foundations", "types", "systems", "production", "llm", "agentic", "extensions"];
    const labels = {
      all: t("tracks.allTracks"),
      foundations: t("tracks.list.foundations.name"),
      types: t("tracks.list.types.name"),
      systems: t("tracks.list.systems.name"),
      production: t("tracks.list.production.name"),
      llm: t("tracks.list.llm.name"),
      agentic: t("tracks.list.agentic.name"),
      extensions: t("tracks.list.extensions.name")
    };
    document.getElementById("trackFilterPills").innerHTML = trackKeys.map((k) => {
      const cls = `pill ${k === "agentic" ? "teal-pill" : ""} ${state.trackFilter === k ? "active" : ""}`;
      return `<button class="${cls}" data-track="${k}" type="button">${escapeHtml(labels[k])}</button>`;
    }).join("");

    document.querySelectorAll("[data-track]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.trackFilter = btn.dataset.track;
        renderTrackFilters();
        renderCurriculumGrid();
      });
    });
  }

  function renderCurriculumGrid() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = LESSONS.filter((l) => {
      if (state.trackFilter !== "all" && l.track !== state.trackFilter) return false;
      if (q) {
        const hay = `${l.title.hu} ${l.title.en} ${l.title.zh} ${l.summary[state.lang]} ${l.id} ${l.track}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const proUnlocked = BILLING.hasProAccess();
    document.getElementById("lessonGrid").innerHTML = filtered.map((l) => {
      const isDone = state.progress.completed.includes(l.id);
      const isAgentic = l.track === "agentic" || l.track === "llm";
      const isActive = l.id === state.activeLessonId;
      const tierBadge = l.tier === "pro"
        ? `<span class="badge badge-pro">${proUnlocked ? "PRO ✓" : "🔒 PRO"}</span>`
        : `<span class="badge badge-free">${t("tracks.freeBadge")}</span>`;
      const agentBadge = isAgentic ? `<span class="badge badge-agentic">${t("tracks.agenticBadge")}</span>` : "";
      const doneBadge = isDone ? `<span class="badge badge-done">${t("tracks.doneBadge")}</span>` : "";

      return `
        <button class="lesson-card ${isAgentic ? "is-agentic" : ""} ${isActive ? "is-active" : ""}" data-open-lesson="${l.id}" type="button">
          <div class="lesson-card-top">
            <span class="lesson-num">#${String(l.num).padStart(2, "0")} · ${l.steps.length} ${t("tracks.stepCount")}</span>
            <span class="badges">${agentBadge}${tierBadge}${doneBadge}</span>
          </div>
          <h3>${escapeHtml(l.title[state.lang])}</h3>
          <p>${escapeHtml(l.summary[state.lang])}</p>
        </button>
      `;
    }).join("");

    document.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.getAttribute("data-open-lesson"));
        document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function openLesson(id) {
    stopAutoPlay();
    state.activeLessonId = id;
    state.stepIdx = 0;
    renderCurriculumGrid();
    renderWorkbench();
  }

  function stopAutoPlay() {
    if (state.playTimer) {
      clearInterval(state.playTimer);
      state.playTimer = null;
    }
  }

  function renderWorkbench() {
    const lesson = LESSONS.find((l) => l.id === state.activeLessonId) || LESSONS[0];
    const isLocked = lesson.tier === "pro" && !BILLING.hasProAccess();
    const isDone = state.progress.completed.includes(lesson.id);

    document.getElementById("wbTitle").textContent = `${lesson.num}. ${lesson.title[state.lang]}`;
    document.getElementById("wbSummary").textContent = lesson.summary[state.lang];
    document.getElementById("wbEyebrow").className = (lesson.track === "agentic" || lesson.track === "llm") ? "eyebrow teal" : "eyebrow";

    const completeBtn = document.getElementById("wbCompleteBtn");
    completeBtn.textContent = isDone ? t("workbench.completedLabel") : t("workbench.markComplete");

    document.getElementById("wbProGate").style.display = isLocked ? "block" : "none";
    document.getElementById("wbBody").style.display = isLocked ? "none" : "grid";
    if (isLocked) return;

    const step = lesson.steps[Math.min(state.stepIdx, lesson.steps.length - 1)];
    document.getElementById("wbStepCounter").textContent = `${state.stepIdx + 1} / ${lesson.steps.length}`;
    document.getElementById("wbCodeView").innerHTML = renderCodeLines(lesson.code, step.line);
    document.getElementById("wbStateChips").innerHTML = step.state.map((st) => `<span class="state-chip"><b>${escapeHtml(st.k)}:</b> ${escapeHtml(st.v)}</span>`).join("");
    document.getElementById("wbTerminalOut").textContent = step.out.length ? step.out.map((o) => `> ${o}`).join("\n") : "> (no output yet — press Step →)";
    document.getElementById("wbExplainText").textContent = step.explain[state.lang];
    document.getElementById("wbAgenticNote").textContent = lesson.agenticNote[state.lang];
    document.getElementById("wbPlayToggle").textContent = state.playTimer ? t("workbench.btnPause") : t("workbench.btnPlay");

    // Quiz
    const q = lesson.quiz;
    document.getElementById("wbQuizQuestion").textContent = q.q[state.lang];
    const fb = document.getElementById("wbQuizFeedback");
    fb.style.display = "none";
    document.getElementById("wbQuizOptions").innerHTML = q.opts.map((opt, idx) =>
      `<button class="quiz-opt" data-qidx="${idx}" type="button">${escapeHtml(opt[state.lang])}</button>`
    ).join("");
    document.querySelectorAll("#wbQuizOptions .quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.qidx);
        document.querySelectorAll("#wbQuizOptions .quiz-opt").forEach((b) => b.classList.remove("correct", "wrong"));
        if (picked === q.ans) {
          btn.classList.add("correct");
          fb.style.display = "block";
          fb.style.color = "#4ade80";
          fb.textContent = `${t("workbench.quizCorrect")} — ${q.exp[state.lang]}`;
          markLessonDone(lesson.id, 25);
        } else {
          btn.classList.add("wrong");
          fb.style.display = "block";
          fb.style.color = "#f87171";
          fb.textContent = `${t("workbench.quizWrong")} ${q.exp[state.lang]}`;
        }
      });
    });

    // Mentor quick buttons
    const ma = t("workbench.mentorActions");
    document.getElementById("mentorQuickBtns").innerHTML = Object.entries(ma).map(([k, label]) =>
      `<button class="pill" data-mentor-act="${k}" type="button">${escapeHtml(label)}</button>`
    ).join("");
    document.querySelectorAll("[data-mentor-act]").forEach((btn) => {
      btn.addEventListener("click", () => runTsMentor(btn.dataset.mentorAct, lesson));
    });
  }

  function markLessonDone(id, bonusXp = 15) {
    if (!state.progress.completed.includes(id)) {
      state.progress.completed.push(id);
      state.progress.xp += bonusXp;
      saveProgress();
      updateHeaderStatus();
      renderCurriculumGrid();
      document.getElementById("wbCompleteBtn").textContent = t("workbench.completedLabel");
    }
  }

  // === TS AGENT MENTOR (Deterministic Trilingual + Optional Live BYOK LLM) ===
  async function runTsMentor(modeOrPrompt, lesson) {
    const out = document.getElementById("mentorResponse");
    const byokUrl = document.getElementById("byokUrl").value.trim();
    const byokKey = document.getElementById("byokKey").value.trim();
    const byokModel = document.getElementById("byokModel").value.trim() || "gpt-4o-mini";

    if (byokUrl && modeOrPrompt.length > 12 && !["narrowing", "agentic", "agentsMd", "audit"].includes(modeOrPrompt)) {
      out.textContent = "🔷 Connecting to BYOK endpoint...";
      try {
        const res = await fetch(byokUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...(byokKey ? { Authorization: `Bearer ${byokKey}` } : {})
          },
          body: JSON.stringify({
            model: byokModel,
            messages: [
              { role: "system", content: `You are the trilingual TypeScript Academy Agent Mentor. Reply in ${state.lang}. Current lesson: ${lesson.title[state.lang]}. Code:\n${lesson.code}` },
              { role: "user", content: modeOrPrompt }
            ]
          })
        });
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) { out.textContent = `🔷 ${reply}`; return; }
      } catch (err) {
        out.textContent = `🔷 BYOK offline (${err.message}). Falling back to built-in mentor:\n\n`;
      }
    }

    const safeName = lesson.id.replace(/[^a-z0-9]/gi, "_");
    const anyHits = (lesson.code.match(/\bany\b/g) || []).length;
    const nonNullHits = (lesson.code.match(/!\./g) || []).length;

    const responses = {
      narrowing: {
        hu: `🔷 Típus- & Szűkítés elemzés (${lesson.title.hu}):\n• A TypeScript vezérlési folyam-elemzése (CFA) a \`typeof\`, \`instanceof\`, \`=== null\` és diszkriminátor mezők mentén szűkíti az uniókat.\n• Kapcsold be: \`"strict": true\` + \`"noUncheckedIndexedAccess": true\`.\n• Tipp: Objektum-konfigurációkhoz használj \`satisfies\`-t \`: Record\` helyett!`,
        en: `🔷 Type & Narrowing Analysis (${lesson.title.en}):\n• TypeScript Control-Flow Analysis narrows unions across \`typeof\`, \`instanceof\`, \`=== null\`, and literal tags.\n• Enable both \`"strict": true\` and \`"noUncheckedIndexedAccess": true\`.\n• Tip: Prefer \`satisfies\` over widening \`: Record<...>\` annotations!`,
        zh: `🔷 类型与收窄解析（${lesson.title.zh}）：\n• TypeScript 控制流分析基于 \`typeof\`、\`instanceof\`、\`=== null\` 与字面量标签自动收窄联合类型。\n• 建议同时开启 \`"strict": true\` 与 \`"noUncheckedIndexedAccess": true\`。\n• 提示：校验配置对象时优先使用 \`satisfies\`，避免丢失精确键名！`
      },
      agentic: {
        hu: `🔷 MCP + Zod Eszköz sablon (${lesson.id}):\nimport { z } from "zod";\nconst ${safeName}_input = z.object({ payload: z.string().min(1) }).strict();\nserver.tool("${safeName}", ${safeName}_input.shape, async ({ payload }) => ({\n  content: [{ type: "text", text: payload }]\n}));\n\nÍgy a Zod futásidőben blokkol minden hallucinált mezőt!`,
        en: `🔷 MCP + Zod Tool Wrapper (${lesson.id}):\nimport { z } from "zod";\nconst ${safeName}_input = z.object({ payload: z.string().min(1) }).strict();\nserver.tool("${safeName}", ${safeName}_input.shape, async ({ payload }) => ({\n  content: [{ type: "text", text: payload }]\n}));\n\nZod enforces the contract at runtime AND infers handler types at compile time!`,
        zh: `🔷 MCP + Zod 工具封装（${lesson.id}）：\nimport { z } from "zod";\nconst ${safeName}_input = z.object({ payload: z.string().min(1) }).strict();\nserver.tool("${safeName}", ${safeName}_input.shape, async ({ payload }) => ({\n  content: [{ type: "text", text: payload }]\n}));\n\n运行时拦截幻觉字段，编译期自动推导强类型！`
      },
      agentsMd: {
        hu: `🔷 Generált AGENTS.md szabály:\n## TypeScript Academy Rule (${lesson.id})\n- Mindig futtasd: \`pnpm exec tsc --noEmit && pnpm exec vitest run\`.\n- Tilos az \`any\`, a \`@ts-ignore\` és a nem-validált \`JSON.parse(...) as T\`.\n- Kontextus: ${lesson.agenticNote.hu}`,
        en: `🔷 Generated AGENTS.md Rule:\n## TypeScript Academy Rule (${lesson.id})\n- Always verify edits with: \`pnpm exec tsc --noEmit && pnpm exec vitest run\`.\n- Ban explicit \`any\`, \`@ts-ignore\`, and unchecked \`JSON.parse(...) as T\`.\n- Context: ${lesson.agenticNote.en}`,
        zh: `🔷 生成的 AGENTS.md 规范：\n## TypeScript Academy Rule (${lesson.id})\n- 每次修改必须运行：\`pnpm exec tsc --noEmit && pnpm exec vitest run\`。\n- 禁止使用显式 \`any\`、\`@ts-ignore\` 以及未校验的 \`JSON.parse(...) as T\`。\n- 场景：${lesson.agenticNote.zh}`
      },
      audit: {
        hu: `🔷 \`any\` & Null-biztonsági Audit (${lesson.id}):\n• Explicit \`any\` találatok: ${anyHits}\n• Nem-null állítások (\`!.\`): ${nonNullHits}\n• Javaslat: Használj \`unknown\` + Zod \`.safeParse()\`-t és \`??\` operátort a biztonságos határfelületekért!`,
        en: `🔷 \`any\` & Null-Safety Audit (${lesson.id}):\n• Explicit \`any\` occurrences: ${anyHits}\n• Non-null assertions (\`!.\`): ${nonNullHits}\n• Recommendation: Use \`unknown\` + Zod \`.safeParse()\` and \`??\` across every external boundary!`,
        zh: `🔷 \`any\` 与空值安全审计（${lesson.id}）：\n• 显式 \`any\` 次数：${anyHits}\n• 非空断言（\`!.\`）次数：${nonNullHits}\n• 建议：在所有外部边界坚持使用 \`unknown\` + Zod \`.safeParse()\` 与 \`??\`！`
      }
    };

    if (responses[modeOrPrompt]) {
      out.textContent = responses[modeOrPrompt][state.lang];
    } else {
      out.textContent = `🔷 [${lesson.title[state.lang]}] ${lesson.agenticNote[state.lang]}\n\n→ Query: "${modeOrPrompt}"\n→ Tip: Configure a local LM Studio (127.0.0.1:1234) or OpenAI-compatible BYOK URL below for live conversational answers!`;
    }
  }

  // === INTERACTIVE ARCADE (6 Playable Modes) ===
  function renderArcadeTabs() {
    const tabs = t("arcade.tabs");
    document.getElementById("arcadeTabs").innerHTML = Object.entries(tabs).map(([k, label]) =>
      `<button class="pill ${k === "agentRouter" || k === "mcpLab" ? "teal-pill" : ""} ${state.arcadeTab === k ? "active" : ""}" data-atab="${k}" type="button">${escapeHtml(label)}</button>`
    ).join("");
    document.querySelectorAll("[data-atab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arcadeTab = btn.dataset.atab;
        renderArcadeTabs();
        renderArcadeStage();
      });
    });
    document.getElementById("arcadeScorePill").textContent = `🏆 ${state.arcadeScore}`;
    document.getElementById("arcadeStreakPill").textContent = `🔥 ${state.arcadeStreak}`;
  }

  function renderArcadeStage() {
    const stage = document.getElementById("arcadeStage");
    if (state.arcadeTab === "weather") return renderWeatherDesk(stage);
    if (state.arcadeTab === "builder") return renderCodeBuilder(stage);
    if (state.arcadeTab === "predict") return renderQuizGame(stage, "predict");
    if (state.arcadeTab === "typecheck") return renderQuizGame(stage, "typecheck");
    if (state.arcadeTab === "agentRouter") return renderQuizGame(stage, "agentRouter");
    if (state.arcadeTab === "mcpLab") return renderQuizGame(stage, "mcpLab");
  }

  function renderWeatherDesk(stage) {
    const w = state.weather;
    const wt = t("arcade.weather");
    const stations = [
      { key: "hill", label: wt.hill, tsName: "Hill" },
      { key: "park", label: wt.park, tsName: "Park" },
      { key: "lake", label: wt.lake, tsName: "Lake" }
    ];

    const active = stations
      .filter((s) => w[s.key].online)
      .map((s) => ({ name: s.label, tsName: s.tsName, temp: w[s.key].temp }));
    const sorted = [...active].sort((a, b) => a.temp - b.temp);
    const winner = sorted.length ? sorted[sorted.length - 1] : null;
    const ties = winner ? sorted.filter((a) => a.temp === winner.temp) : [];

    const tsLiteral = stations.map((s) => {
      const st = w[s.key];
      return `  ["${s.tsName}", ${st.online ? st.temp : "null"}],`;
    }).join("\n");

    const liveCode = `const readings: readonly Reading[] = [\n${tsLiteral}\n];\nconst winner = warmest(readings);\n// => ${winner ? `["${winner.tsName}", ${winner.temp}]` : "null"}`;

    stage.innerHTML = `
      <div style="margin-bottom:20px;">
        <h3 style="margin:0 0 6px; font-size:22px; font-weight:500;">${escapeHtml(wt.title)}</h3>
        <p style="margin:0 0 14px; color:var(--color-muted); font-size:14.5px;">${escapeHtml(wt.desc)}</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button class="pill" data-wpreset="cold" type="button">${escapeHtml(wt.presetCold)}</button>
          <button class="pill" data-wpreset="tie" type="button">${escapeHtml(wt.presetTie)}</button>
          <button class="pill" data-wpreset="zero" type="button">${escapeHtml(wt.presetZero)}</button>
          <button class="pill teal-pill" data-wpreset="outage" type="button">${escapeHtml(wt.presetOutage)}</button>
        </div>
      </div>

      <div class="weather-grid">
        <div>
          ${stations.map((s) => {
            const st = w[s.key];
            return `
              <div class="sensor-card">
                <div class="sensor-head">
                  <strong>${escapeHtml(s.label)}</strong>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span class="mono" style="font-size:13px; color:${st.online ? "var(--color-cobalt-light)" : "var(--color-subtle)"};">
                      ${st.online ? `${st.temp}°C (number)` : "null"}
                    </span>
                    <button class="pill ${st.online ? "active" : ""}" data-wtoggle="${s.key}" type="button">
                      ${st.online ? escapeHtml(wt.online) : escapeHtml(wt.offline)}
                    </button>
                  </div>
                </div>
                <input class="sensor-slider" type="range" min="-20" max="40" value="${st.temp}" ${st.online ? "" : "disabled"} data-wslider="${s.key}" />
              </div>
            `;
          }).join("")}
        </div>

        <div>
          <div class="winner-banner ${winner ? "" : "outage"}">
            <div class="mono" style="font-size:11px; text-transform:uppercase; color:var(--color-muted);">${escapeHtml(wt.winnerLabel)}</div>
            <div style="font-size:22px; font-weight:500; margin-top:4px;">
              ${winner ? `${escapeHtml(winner.name)} · ${winner.temp}°C ${ties.length > 1 ? "(Tie — stable .toSorted)" : ""}` : escapeHtml(wt.noData)}
            </div>
          </div>
          <div class="code-viewer" style="border-radius:8px; border:1px solid var(--color-rule);">${renderCodeLines(liveCode, 5)}</div>
          <p style="margin:12px 0 0; font-size:13px; color:var(--color-muted); line-height:1.55;">💡 ${escapeHtml(wt.bugNote)}</p>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-wtoggle]").forEach((b) => {
      b.addEventListener("click", () => {
        const k = b.dataset.wtoggle;
        state.weather[k].online = !state.weather[k].online;
        renderArcadeStage();
      });
    });
    stage.querySelectorAll("[data-wslider]").forEach((sl) => {
      sl.addEventListener("input", () => {
        state.weather[sl.dataset.wslider].temp = Number(sl.value);
        renderArcadeStage();
      });
    });
    stage.querySelectorAll("[data-wpreset]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = b.dataset.wpreset;
        if (p === "cold") state.weather = { hill: { online: true, temp: -7 }, park: { online: true, temp: -2 }, lake: { online: false, temp: 0 } };
        if (p === "tie") state.weather = { hill: { online: true, temp: 18 }, park: { online: true, temp: 18 }, lake: { online: true, temp: 12 } };
        if (p === "zero") state.weather = { hill: { online: true, temp: 0 }, park: { online: true, temp: -4 }, lake: { online: false, temp: 0 } };
        if (p === "outage") state.weather = { hill: { online: false, temp: 0 }, park: { online: false, temp: 0 }, lake: { online: false, temp: 0 } };
        renderArcadeStage();
      });
    });
  }

  function renderCodeBuilder(stage) {
    const idx = state.gameIndex.builder % GAMES.builder.length;
    const item = GAMES.builder[idx];
    if (state.builderOrder.length !== item.correctLines.length) {
      state.builderOrder = [...item.scrambledOrder];
    }
    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="margin:0; font-size:20px; font-weight:500;">${escapeHtml(item.title[state.lang])} (${idx + 1}/${GAMES.builder.length})</h3>
        <button class="btn-secondary btn-sm" id="cbNext" type="button">${escapeHtml(t("arcade.nextChallenge"))} →</button>
      </div>
      <div id="cbRows">
        ${state.builderOrder.map((origIdx, pos) => `
          <div class="builder-row">
            <span>${highlightTS(item.correctLines[origIdx])}</span>
            <div style="display:flex; gap:6px;">
              <button class="btn-secondary btn-sm" data-move-up="${pos}" type="button">↑</button>
              <button class="btn-secondary btn-sm" data-move-dn="${pos}" type="button">↓</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div style="display:flex; gap:10px; margin-top:14px; align-items:center; flex-wrap:wrap;">
        <button class="btn-primary btn-sm" id="cbCheck" type="button">${escapeHtml(t("arcade.checkAnswer"))}</button>
        <span style="font-size:13px; color:var(--color-muted);">💡 ${escapeHtml(item.hint[state.lang])}</span>
      </div>
      <div id="cbResult" style="margin-top:12px; font-size:14px;"></div>
    `;

    stage.querySelectorAll("[data-move-up]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = Number(b.dataset.moveUp);
        if (p > 0) {
          [state.builderOrder[p - 1], state.builderOrder[p]] = [state.builderOrder[p], state.builderOrder[p - 1]];
          renderArcadeStage();
        }
      });
    });
    stage.querySelectorAll("[data-move-dn]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = Number(b.dataset.moveDn);
        if (p < state.builderOrder.length - 1) {
          [state.builderOrder[p + 1], state.builderOrder[p]] = [state.builderOrder[p], state.builderOrder[p + 1]];
          renderArcadeStage();
        }
      });
    });
    document.getElementById("cbCheck").addEventListener("click", () => {
      const ok = state.builderOrder.every((v, i) => v === i);
      const res = document.getElementById("cbResult");
      if (ok) {
        state.arcadeScore += 20;
        state.arcadeStreak += 1;
        state.progress.xp += 20;
        saveProgress();
        updateHeaderStatus();
        renderArcadeTabs();
        res.style.color = "#4ade80";
        res.textContent = "✓ tsc --noEmit passed cleanly! +20 XP";
      } else {
        state.arcadeStreak = 0;
        renderArcadeTabs();
        res.style.color = "#f87171";
        res.textContent = "✕ Not in compiling order yet — check declaration & narrowing order!";
      }
    });
    document.getElementById("cbNext").addEventListener("click", () => {
      state.gameIndex.builder += 1;
      state.builderOrder = [];
      renderArcadeStage();
    });
  }

  function renderQuizGame(stage, kind) {
    const bank = GAMES[kind];
    const idx = state.gameIndex[kind] % bank.length;
    const item = bank[idx];
    const promptText = item.prompt ? item.prompt[state.lang] : (item.scenario ? item.scenario[state.lang] : (item.question ? item.question[state.lang] : ""));
    const titleText = item.title ? item.title[state.lang] : `${t("arcade.tabs." + kind)} #${idx + 1}`;

    stage.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
        <h3 style="margin:0; font-size:20px; font-weight:500;">${escapeHtml(titleText)} (${idx + 1}/${bank.length})</h3>
        <button class="btn-secondary btn-sm" id="qgNext" type="button">${escapeHtml(t("arcade.nextChallenge"))} →</button>
      </div>
      ${promptText ? `<p style="margin:0 0 14px; font-size:15px;">${escapeHtml(promptText)}</p>` : ""}
      ${item.code ? `<div class="code-viewer" style="border-radius:8px; margin-bottom:16px; border:1px solid var(--color-rule);">${renderCodeLines(item.code, -1)}</div>` : ""}
      <div class="quiz-options">
        ${item.options.map((opt, i) => {
          const lbl = typeof opt === "string" ? opt : opt[state.lang];
          return `<button class="quiz-opt" data-gopt="${i}" type="button">${escapeHtml(lbl)}</button>`;
        }).join("")}
      </div>
      <div id="qgFeedback" style="margin-top:14px; font-size:14px;"></div>
    `;

    stage.querySelectorAll("[data-gopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.gopt);
        const fb = document.getElementById("qgFeedback");
        stage.querySelectorAll("[data-gopt]").forEach((b) => b.classList.remove("correct", "wrong"));
        if (picked === item.answer) {
          btn.classList.add("correct");
          state.arcadeScore += 15;
          state.arcadeStreak += 1;
          state.progress.xp += 15;
          saveProgress();
          updateHeaderStatus();
          renderArcadeTabs();
          fb.style.color = "#4ade80";
          fb.textContent = `✓ +15 XP — ${item.explain[state.lang]}`;
        } else {
          btn.classList.add("wrong");
          state.arcadeStreak = 0;
          renderArcadeTabs();
          fb.style.color = "#f87171";
          fb.textContent = `✕ ${item.explain[state.lang]}`;
        }
      });
    });

    document.getElementById("qgNext").addEventListener("click", () => {
      state.gameIndex[kind] += 1;
      renderArcadeStage();
    });
  }

  // === AGENTIC TYPESCRIPT BLUEPRINT STUDIO ===
  function renderAgenticStudio() {
    const proUnlocked = BILLING.hasProAccess();
    document.getElementById("blueprintList").innerHTML = BLUEPRINTS.map((bp) => `
      <button class="blueprint-item ${bp.id === state.activeBlueprintId ? "active" : ""}" data-bp="${bp.id}" type="button">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <span class="badge ${bp.tier === "pro" ? "badge-pro" : "badge-agentic"}">${escapeHtml(bp.tag)}</span>
          ${bp.tier === "pro" ? `<span class="mono" style="font-size:11px; color:#fbbf24;">${proUnlocked ? "PRO ✓" : "🔒 PRO"}</span>` : ""}
        </div>
        <strong style="display:block; font-size:15px; font-weight:500; margin-bottom:4px;">${escapeHtml(bp.title[state.lang])}</strong>
        <span style="font-size:12.5px; color:var(--color-muted);">${escapeHtml(bp.summary[state.lang])}</span>
      </button>
    `).join("");

    document.querySelectorAll("[data-bp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeBlueprintId = btn.dataset.bp;
        renderAgenticStudio();
      });
    });

    const bp = BLUEPRINTS.find((b) => b.id === state.activeBlueprintId) || BLUEPRINTS[0];
    document.getElementById("bpWindowTitle").textContent = `${bp.id} · ${bp.tag}`;

    const tabs = [
      { id: "code", label: t("agenticStudio.tabCode") },
      { id: "pkg", label: t("agenticStudio.tabPkg") },
      { id: "agents", label: t("agenticStudio.tabAgents") },
      { id: "flow", label: t("agenticStudio.tabArch") }
    ];
    document.getElementById("bpTabs").innerHTML = tabs.map((tb) =>
      `<button class="bp-tab ${state.bpTab === tb.id ? "active" : ""}" data-bptab="${tb.id}" type="button">${escapeHtml(tb.label)}</button>`
    ).join("");
    document.querySelectorAll("[data-bptab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.bpTab = b.dataset.bptab;
        renderAgenticStudio();
      });
    });

    const area = document.getElementById("bpContentArea");
    if (bp.tier === "pro" && !proUnlocked) {
      area.innerHTML = `
        <div style="padding:36px; text-align:center;">
          <span class="badge badge-pro">PRO BLUEPRINT KIT</span>
          <h4 style="margin:12px 0 8px; font-size:20px; font-weight:500;">${escapeHtml(bp.title[state.lang])}</h4>
          <p style="color:var(--color-muted); max-width:480px; margin:0 auto 18px; font-size:14px;">${escapeHtml(t("agenticStudio.proKitNote"))}</p>
          <button class="btn-primary btn-sm" id="bpUnlockBtn" type="button">${escapeHtml(t("workbench.proUnlockBtn"))}</button>
        </div>
      `;
      document.getElementById("bpUnlockBtn").addEventListener("click", openUpgradeModal);
      return;
    }

    if (state.bpTab === "flow") {
      area.innerHTML = `<div class="flow-steps">${bp.flow[state.lang].map((s) => `<div class="flow-step-box">${escapeHtml(s)}</div>`).join("")}</div>`;
    } else {
      const src = state.bpTab === "pkg" ? bp.packageJson : (state.bpTab === "agents" ? bp.agentsMd : bp.code);
      area.innerHTML = `<div class="code-viewer">${renderCodeLines(src, -1)}</div>`;
    }
  }

  // === PRICING & PAID LAUNCH RENDERING ===
  function renderPricing() {
    const unlocked = BILLING.hasProAccess();
    const cb = document.getElementById("founderPreviewCheckbox");
    cb.checked = BILLING.getState().founderPreview;
    document.getElementById("founderStateText").textContent = unlocked ? t("pricing.founderActive") : t("pricing.founderInactive");
    document.getElementById("founderStateText").style.color = unlocked ? "var(--color-teal-signal)" : "var(--color-muted)";

    document.getElementById("billMonthly").classList.toggle("active", state.billingCycle === "monthly");
    document.getElementById("billAnnual").classList.toggle("active", state.billingCycle === "annual");

    const plans = [
      { key: "free", rec: false },
      { key: "pro", rec: true },
      { key: "team", rec: false }
    ];
    document.getElementById("planGrid").innerHTML = plans.map(({ key, rec }) => {
      const p = t(`pricing.plans.${key}`);
      const price = state.billingCycle === "annual" ? p.priceYr : p.priceMo;
      return `
        <div class="plan-card ${rec ? "recommended" : ""}">
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:18px; font-weight:500;">${escapeHtml(p.name)}</strong>
              ${p.badge ? `<span class="badge badge-pro">${escapeHtml(p.badge)}</span>` : ""}
            </div>
            <p style="margin:6px 0 0; font-size:13px; color:var(--color-muted);">${escapeHtml(p.audience)}</p>
          </div>
          <div>
            <span class="plan-price">${escapeHtml(price)}</span>
            <span style="font-size:13px; color:var(--color-muted);"> ${escapeHtml(p.period)}</span>
          </div>
          <button class="plan-action" data-select-plan="${key}" type="button">${escapeHtml(p.cta)}</button>
          <div style="font-size:12px; color:var(--color-subtle);">${escapeHtml(p.helper)}</div>
          <hr style="border:0; border-top:1px solid var(--color-rule); margin:0;" />
          <ul class="plan-features">${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
        </div>
      `;
    }).join("");

    document.querySelectorAll("[data-select-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.selectPlan === "free") {
          document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
        } else {
          openUpgradeModal();
        }
      });
    });

    const rows = [
      ["Core TypeScript Curriculum (45 lessons)", "✓", "✓", "✓"],
      ["Trilingual UI (HU / EN / 中文)", "✓", "✓", "✓"],
      ["Weather Desk `number | null` Simulator & Arcade", "✓", "✓", "✓"],
      ["Agentic TS Foundations (ReAct, MCP, AbortController, tsc Loop)", "✓", "✓", "✓"],
      ["Pro Agentic & Type Labs (Local RAG, VM Sandbox, tRPC, State Machines, Auditor)", "—", "✓", "✓"],
      ["TS Agent Mentor (BYOK + Cloud Proxy Ready)", "BYOK", "Unlimited", "Unlimited"],
      ["Verified Trilingual Certificate (SVG / Print)", "—", "✓", "✓"],
      ["Team LMS Analytics, Custom Tracks & SSO/SAML", "—", "—", "✓"]
    ];
    document.getElementById("compareTable").innerHTML = `
      <thead><tr><th>Capability</th><th>Community</th><th>Pro Builder</th><th>Team / Academy</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td style="color:var(--color-cobalt-light);">${r[2]}</td><td style="color:var(--color-teal-signal);">${r[3]}</td></tr>`).join("")}</tbody>
    `;
  }

  // === OFFICIAL ECOSYSTEM & SOCIAL LOGOS ===
  function renderEcosystem() {
    const orgs = [
      { logo: "typescript", name: "TypeScript", desc: "typescriptlang.org · Official Handbook", url: "https://www.typescriptlang.org/" },
      { logo: "nodejs", name: "Node.js", desc: "ESM, fs/promises & Native Type Stripping", url: "https://nodejs.org/" },
      { logo: "bun", name: "Bun Runtime", desc: "All-in-One Fast TypeScript Runtime", url: "https://bun.sh/" },
      { logo: "deno", name: "Deno", desc: "Secure-by-Default TypeScript Runtime", url: "https://deno.com/" },
      { logo: "zod", name: "Zod", desc: "TypeScript-First Schema Validation", url: "https://zod.dev/" },
      { logo: "mcp", name: "Model Context Protocol", desc: "@modelcontextprotocol/sdk Standard", url: "https://modelcontextprotocol.io/" },
      { logo: "anthropic", name: "Anthropic", desc: "Claude TypeScript SDK & Tool Use", url: "https://www.anthropic.com/" },
      { logo: "openai", name: "OpenAI", desc: "TypeScript Streaming & Structured Output", url: "https://platform.openai.com/" },
      { logo: "vercel", name: "Vercel AI SDK", desc: "generateObject & Multi-Provider TS Agents", url: "https://sdk.vercel.ai/" },
      { logo: "stripe", name: "Stripe Billing", desc: "Paid Launch Checkout & Webhooks", url: "https://stripe.com/" },
      { logo: "figma", name: "Figma Design System", desc: "TypeScript Academy UI Tokens & Screens", url: "https://www.figma.com/design/u0hCbH2yaRZN7tQDjQHA60" },
      { logo: "refero", name: "Refero Design", desc: "Visual Taste & Pattern Research", url: "https://refero.design/" }
    ];
    document.getElementById("ecosystemGrid").innerHTML = orgs.map((o) => `
      <a class="org-card" href="${o.url}" target="_blank" rel="noopener">
        <span class="org-logo">${LOGOS[o.logo]}</span>
        <span class="org-meta"><b>${escapeHtml(o.name)}</b><span>${escapeHtml(o.desc)}</span></span>
      </a>
    `).join("");

    const socials = [
      { logo: "github", name: "GitHub Repository", url: "https://github.com/ngdgabi/typescript-academy" },
      { logo: "youtube", name: "YouTube", url: "https://www.youtube.com/results?search_query=TypeScript+Official" },
      { logo: "discord", name: "TypeScript Discord", url: "https://discord.gg/typescript" },
      { logo: "x", name: "X / @typescript", url: "https://x.com/typescript" },
      { logo: "linkedin", name: "LinkedIn", url: "https://www.linkedin.com/showcase/typescript/" }
    ];
    document.getElementById("footerSocials").innerHTML = socials.map((s) =>
      `<a class="social-pill" href="${s.url}" target="_blank" rel="noopener" title="${s.name}" aria-label="${s.name}">${LOGOS[s.logo]}</a>`
    ).join("");
    document.getElementById("footerOrgLinks").innerHTML = socials.map((s) =>
      `<li><a href="${s.url}" target="_blank" rel="noopener">${LOGOS[s.logo]} <span>${s.name}</span></a></li>`
    ).join("");
  }

  // === CERTIFICATE SVG GENERATOR (PRO FEATURE) ===
  function downloadCertificate() {
    if (!BILLING.hasProAccess()) {
      openUpgradeModal();
      return;
    }
    const name = document.getElementById("certNameInput").value.trim() || "TypeScript Academy Builder";
    const completed = state.progress.completed.length;
    const dateStr = new Date().toISOString().slice(0, 10);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
      <rect width="1200" height="800" fill="#0d1117"/>
      <rect x="36" y="36" width="1128" height="728" fill="#141923" stroke="#3178c6" stroke-width="2.5"/>
      <rect x="52" y="52" width="1096" height="696" fill="none" stroke="rgba(56,189,248,0.22)" stroke-width="1"/>
      <text x="600" y="150" fill="#38bdf8" font-family="monospace" font-size="20" text-anchor="middle" letter-spacing="6">TYPESCRIPT ACADEMY · HU / EN / 中文</text>
      <text x="600" y="240" fill="#f0f6fc" font-family="sans-serif" font-size="48" font-weight="600" text-anchor="middle">Certificate of Completion</text>
      <text x="600" y="320" fill="#b1bac4" font-family="sans-serif" font-size="22" text-anchor="middle">Awarded for Strict TypeScript &amp; Agentic AI Engineering to</text>
      <text x="600" y="420" fill="#f0f6fc" font-family="sans-serif" font-size="56" font-weight="500" text-anchor="middle">${escapeHtml(name)}</text>
      <line x1="300" y1="455" x2="900" y2="455" stroke="#14b8a6" stroke-width="2"/>
      <text x="600" y="525" fill="#5eead4" font-family="monospace" font-size="20" text-anchor="middle">Progress: ${completed}/54 Lessons · ${state.progress.xp} XP · Issued ${dateStr}</text>
      <text x="600" y="670" fill="#7d8590" font-family="monospace" font-size="16" text-anchor="middle">TYPESCRIPT ACADEMY PRO VERIFIED · github.com/ngdgabi/typescript-academy</text>
    </svg>`;
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `typescript-academy-certificate-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function openUpgradeModal() {
    document.getElementById("upgradeModal").classList.add("open");
  }

  function closeUpgradeModal() {
    document.getElementById("upgradeModal").classList.remove("open");
  }

  // === INITIALIZE EVENTS ===
  function init() {
    document.getElementById("brandLogoSlot").innerHTML = LOGOS.typescript;
    document.getElementById("footerLogoSlot").innerHTML = LOGOS.typescript;

    applyTheme();
    applyI18n();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lang = btn.dataset.lang;
        try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
        applyI18n();
      });
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      applyTheme();
    });

    document.getElementById("heroStartBtn").addEventListener("click", () => {
      openLesson("hello");
      document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("heroStepBtn").addEventListener("click", () => {
      state.heroStepIdx += 1;
      renderHeroStage();
    });

    document.getElementById("heroOpenWeatherBtn").addEventListener("click", () => {
      state.arcadeTab = "weather";
      renderArcadeTabs();
      renderArcadeStage();
      document.getElementById("arcade").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("lessonSearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderCurriculumGrid();
    });

    document.getElementById("exportProgressBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "typescript-academy-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      state.progress = { completed: [], xp: 0 };
      saveProgress();
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
    });

    // Workbench step controls
    document.getElementById("wbStepNext").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      state.stepIdx = (state.stepIdx + 1) % l.steps.length;
      renderWorkbench();
    });
    document.getElementById("wbStepBack").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      state.stepIdx = (state.stepIdx - 1 + l.steps.length) % l.steps.length;
      renderWorkbench();
    });
    document.getElementById("wbResetSteps").addEventListener("click", () => {
      stopAutoPlay();
      state.stepIdx = 0;
      renderWorkbench();
    });
    document.getElementById("wbPlayToggle").addEventListener("click", () => {
      if (state.playTimer) {
        stopAutoPlay();
        renderWorkbench();
      } else {
        const l = LESSONS.find((x) => x.id === state.activeLessonId);
        state.playTimer = setInterval(() => {
          state.stepIdx = (state.stepIdx + 1) % l.steps.length;
          renderWorkbench();
        }, 1700);
        renderWorkbench();
      }
    });
    document.getElementById("wbCopyBtn").addEventListener("click", () => {
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      navigator.clipboard?.writeText(l.code);
      const b = document.getElementById("wbCopyBtn");
      b.textContent = t("workbench.copied");
      setTimeout(() => { b.textContent = t("workbench.btnCopy"); }, 1200);
    });
    document.getElementById("wbPrevLesson").addEventListener("click", () => {
      const idx = LESSONS.findIndex((x) => x.id === state.activeLessonId);
      openLesson(LESSONS[(idx - 1 + LESSONS.length) % LESSONS.length].id);
    });
    document.getElementById("wbNextLesson").addEventListener("click", () => {
      const idx = LESSONS.findIndex((x) => x.id === state.activeLessonId);
      openLesson(LESSONS[(idx + 1) % LESSONS.length].id);
    });
    document.getElementById("wbCompleteBtn").addEventListener("click", () => {
      markLessonDone(state.activeLessonId, 15);
    });
    document.getElementById("wbOpenUpgradeBtn").addEventListener("click", openUpgradeModal);

    // Mentor send
    document.getElementById("mentorSendBtn").addEventListener("click", () => {
      const input = document.getElementById("mentorInput");
      const val = input.value.trim();
      if (!val) return;
      const l = LESSONS.find((x) => x.id === state.activeLessonId);
      runTsMentor(val, l);
      input.value = "";
    });

    // Blueprint copy
    document.getElementById("bpCopyBtn").addEventListener("click", () => {
      const bp = BLUEPRINTS.find((b) => b.id === state.activeBlueprintId);
      const src = state.bpTab === "pkg" ? bp.packageJson : (state.bpTab === "agents" ? bp.agentsMd : bp.code);
      navigator.clipboard?.writeText(src);
      const b = document.getElementById("bpCopyBtn");
      b.textContent = t("workbench.copied");
      setTimeout(() => { b.textContent = t("agenticStudio.copySnippet"); }, 1200);
    });

    // Pricing & Founder Preview
    document.getElementById("billMonthly").addEventListener("click", () => { state.billingCycle = "monthly"; renderPricing(); });
    document.getElementById("billAnnual").addEventListener("click", () => { state.billingCycle = "annual"; renderPricing(); });
    document.getElementById("founderPreviewCheckbox").addEventListener("change", (e) => {
      BILLING.setFounderPreview(e.target.checked);
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
      renderAgenticStudio();
      renderPricing();
    });

    // Modal
    document.getElementById("proStatusBtn").addEventListener("click", openUpgradeModal);
    document.getElementById("footerOpenModalLink").addEventListener("click", (e) => { e.preventDefault(); openUpgradeModal(); });
    document.getElementById("modalCloseBtn").addEventListener("click", closeUpgradeModal);
    document.getElementById("upgradeModal").addEventListener("click", (e) => {
      if (e.target.id === "upgradeModal") closeUpgradeModal();
    });
    document.getElementById("applyCouponBtn").addEventListener("click", () => {
      const hit = BILLING.validateCoupon(document.getElementById("couponInput").value);
      const st = document.getElementById("couponStatus");
      if (hit) {
        st.style.color = "#4ade80";
        st.textContent = `✓ ${t("pricing.couponApplied")} (${hit.label})`;
      } else {
        st.style.color = "#f87171";
        st.textContent = t("pricing.couponInvalid");
      }
    });
    document.getElementById("joinWaitlistBtn").addEventListener("click", async () => {
      const email = document.getElementById("waitlistEmail").value.trim() || "early-access@typescript-academy.dev";
      await BILLING.startCheckout("pro", state.billingCycle, email);
      document.getElementById("waitlistFeedback").textContent = `✓ ${t("pricing.waitlistSuccess")}`;
    });
    document.getElementById("unlockDemoBtn").addEventListener("click", () => {
      BILLING.setFounderPreview(true);
      updateHeaderStatus();
      renderCurriculumGrid();
      renderWorkbench();
      renderAgenticStudio();
      renderPricing();
      closeUpgradeModal();
    });

    document.getElementById("certDownloadBtn").addEventListener("click", downloadCertificate);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
