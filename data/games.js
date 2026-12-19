// Interactive Arcade Games Data for TypeScript Academy (Trilingual HU / EN / 中文)
// Covers Output Predictor, Code Builder, Type Checker Arena, Agentic Tool Router, and MCP & Zod Schema Lab
window.TS_ACADEMY_GAMES = {
  predict: [
    {
      id: "p1",
      code: `const temp: number | null = 0;\nconst a = temp || -99;\nconst b = temp ?? -99;\nconsole.log(\`\${a} / \${b}\`);`,
      options: ["0 / 0", "-99 / 0", "0 / -99", "-99 / -99"],
      answer: 1,
      hint: {
        hu: "A `||` operátor a `0`-t falsy-nak veszi, míg a `??` csak `null` és `undefined` esetén lép közbe!",
        en: "`||` treats `0` as falsy, whereas `??` only falls back on `null` or `undefined`!",
        zh: "`||` 会把 `0` 视作假值，而 `??` 仅在 `null` 或 `undefined` 时才回退！"
      },
      explain: {
        hu: "`0 || -99` eredménye `-99`, viszont `0 ?? -99` megőrzi a valódi `0` fokot → `-99 / 0`.",
        en: "`0 || -99` evaluates to `-99`, while `0 ?? -99` preserves real `0°C` → `-99 / 0`.",
        zh: "`0 || -99` 得到 `-99`，而 `0 ?? -99` 保留真实温度 `0` → `-99 / 0`。"
      }
    },
    {
      id: "p2",
      code: `const readings = [12, 18, 21, 15] as const;\nconst windowSlice = readings.slice(1, 3);\nconsole.log(JSON.stringify(windowSlice));`,
      options: ["[12,18,21]", "[18,21]", "[18,21,15]", "TypeError"],
      answer: 1,
      hint: {
        hu: "A `.slice(1, 3)` az 1-es indexnél kezd és a 3-as előtt megáll, az eredeti tömböt nem módosítja.",
        en: "`.slice(1, 3)` starts at index 1 and stops before index 3 without mutating the readonly tuple.",
        zh: "`.slice(1, 3)` 从索引 1 开始到索引 3 前结束，且不修改原只读数组。"
      },
      explain: {
        hu: "Index 1 = 18, index 2 = 21 → `[18,21]`.",
        en: "Index 1 is 18, index 2 is 21 → `[18,21]`.",
        zh: "索引 1 为 18，索引 2 为 21 → `[18,21]`。"
      }
    },
    {
      id: "p3",
      code: `const nums = [1, 2, 3, 4];\nconst total = nums.filter((n) => n % 2 === 0).map((n) => n * 10).reduce((a, b) => a + b, 0);\nconsole.log(total);`,
      options: ["10", "40", "60", "100"],
      answer: 2,
      hint: {
        hu: "Csak a páros számok (2, 4) maradnak, szorozva 10-zel, majd összegezve.",
        en: "Only even numbers (2 and 4) survive filter, multiply by 10, then reduce to sum.",
        zh: "仅保留偶数 2 和 4，分别乘以 10 再累加求和。"
      },
      explain: {
        hu: "2*10 + 4*10 = 60. Tiszta, mellékhatás-mentes funkcionális lánc.",
        en: "2*10 + 4*10 = 60. Pure, immutable functional pipeline.",
        zh: "2×10 + 4×10 = 60，纯函数式无副作用管线。"
      }
    },
    {
      id: "p4",
      code: `const original = [9, 2, 7];\nconst sorted = original.toSorted((a, b) => a - b);\nconsole.log(\`\${original[0]}:\${sorted[0]}\`);`,
      options: ["2:2", "9:2", "9:9", "2:9"],
      answer: 1,
      hint: {
        hu: "Az ES2023 `.toSorted()` új tömböt ad vissza, nem módosítja helyben az `original`-t!",
        en: "ES2023 `.toSorted()` returns a new sorted array without mutating `original` in place!",
        zh: "ES2023 的 `.toSorted()` 返回新数组，不会原地修改 `original`！"
      },
      explain: {
        hu: "`original[0]` marad `9`, míg `sorted[0]` értéke `2` → `9:2`.",
        en: "`original[0]` stays `9` while `sorted[0]` becomes `2` → `9:2`.",
        zh: "`original[0]` 仍为 `9`，而 `sorted[0]` 为 `2` → `9:2`。"
      }
    },
    {
      id: "p5",
      code: `const icon = "🚀";\nconsole.log(\`units=\${icon.length} graphemes=\${[...icon].length}\`);`,
      options: ["units=1 graphemes=1", "units=2 graphemes=1", "units=4 graphemes=1", "units=2 graphemes=2"],
      answer: 1,
      hint: {
        hu: "A JS/TS stringek UTF-16 kódolásúak: egy emoji 2 UTF-16 kódegység (surrogate pair), de `[...icon]` 1 Unicode kódpontként iterálja.",
        en: "JS/TS strings use UTF-16: an emoji takes 2 UTF-16 code units, while `[...icon]` iterates 1 Unicode code point.",
        zh: "JS/TS 字符串采用 UTF-16：一个 Emoji 占 2 个 UTF-16 码元，而 `[...icon]` 按码点拆分为 1 个元素。"
      },
      explain: {
        hu: "`icon.length` 2 (UTF-16 surrogate pair), míg `[...icon].length` 1 → `units=2 graphemes=1`.",
        en: "`icon.length` is 2 (UTF-16 surrogate pair), while `[...icon].length` is 1 → `units=2 graphemes=1`.",
        zh: "`icon.length` 为 2（UTF-16 代理对），而 `[...icon].length` 为 1 → `units=2 graphemes=1`。"
      }
    }
  ],
  builder: [
    {
      id: "b1",
      title: { hu: "Típusbiztos üdvözlés (Sorrend helyreállítása)", en: "Typed Greeting (Fix statement order)", zh: "类型安全问候（修复语句顺序）" },
      hint: { hu: "Előbb definiáld a `formatUser` függvényt és a `user` konstans értéket, majd írasd ki!", en: "Declare `formatUser` and `user` before calling `console.log`.", zh: "先定义 `formatUser` 与 `user`，再调用 `console.log`。" },
      correctLines: [
        "function formatUser(name: string): string {",
        "  return `Hello, ${name}!`;",
        "}",
        "const user = \"TypeScript\";",
        "console.log(formatUser(user));"
      ],
      scrambledOrder: [3, 0, 2, 1, 4]
    },
    {
      id: "b2",
      title: { hu: "Diszkriminált `Result<T, E>` szűkítés", en: "Discriminated `Result<T, E>` Narrowing", zh: "可辨识联合 `Result<T, E>` 类型收窄" },
      hint: { hu: "Előbb definiáld a `Result` típust, majd hozd létre az értéket és szűkíts `if (res.ok)` ággal.", en: "Define `Result`, instantiate `res`, then narrow with `if (res.ok)`.", zh: "先定义 `Result` 类型，再创建 `res` 并用 `if (res.ok)` 收窄。" },
      correctLines: [
        "type Result<T> = { ok: true; value: T } | { ok: false; error: string };",
        "const res: Result<number> = { ok: true, value: 42 };",
        "if (res.ok) {",
        "  console.log(res.value * 2);",
        "}"
      ],
      scrambledOrder: [1, 0, 3, 2, 4]
    },
    {
      id: "b3",
      title: { hu: "Zod + Ágens Tool Dispatch", en: "Zod + Agentic Tool Dispatch", zh: "Zod 与智能体工具分发" },
      hint: { hu: "Előbb hozd létre a Zod sémát, utána futtasd a `.safeParse()`-t, majd ellenőrizd a `.success` mezőt.", en: "Create the Zod schema first, call `.safeParse`, then branch on `parsed.success`.", zh: "先声明 Zod Schema，再调用 `.safeParse`，最后根据 `parsed.success` 分支。" },
      correctLines: [
        "const Args = z.object({ path: z.string().min(1) });",
        "const parsed = Args.safeParse(rawInput);",
        "if (!parsed.success) {",
        "  throw new Error(\"Invalid tool arguments\");",
        "}",
        "console.log(\"Reading:\", parsed.data.path);"
      ],
      scrambledOrder: [1, 0, 2, 4, 3, 5]
    }
  ],
  typecheck: [
    {
      id: "tc1",
      title: { hu: "Type Checker Aréna — `satisfies` vs `: Record`", en: "Type Checker Arena — `satisfies` vs `: Record`", zh: "类型检查竞技场 — `satisfies` 对比 `: Record`" },
      prompt: {
        hu: "Validálni szeretnéd a `routes` objektum alakját úgy, hogy a kulcsok pontos literál típusa (`\"home\" | \"api\"`) és a konkrét értékek típusa is megmaradjon. Mit használj?",
        en: "You want to validate the shape of `routes` while preserving exact literal keys (`\"home\" | \"api\"`) and specific property types. Which annotation wins?",
        zh: "你想校验 `routes` 的结构，同时保留精确的字面量键名（`\"home\" | \"api\"`）与具体值类型。应该用哪种写法？"
      },
      code: `const routes = {\n  home: "/",\n  api: "/v1/agents"\n} ___ Record<string, \`/\${string}\`>;`,
      options: [
        "as Record<string, `/${string}`> (Type Assertion)",
        "satisfies Record<string, `/${string}`>",
        ": Record<string, string> (Widening Annotation)",
        "as any"
      ],
      answer: 1,
      explain: {
        hu: "A `satisfies` ellenőrzi a szerződést fordítási időben anélkül, hogy felhígítaná a konkrét kulcs- és literál-típusokat!",
        en: "`satisfies` validates the contract at compile time without widening the inferred literal keys and values!",
        zh: "`satisfies` 既在编译期校验约束，又完整保留精确推断出的字面量类型！"
      }
    },
    {
      id: "tc2",
      title: { hu: "Type Checker Aréna — Kimerítő `never` ellenőrzés", en: "Type Checker Arena — Exhaustive `never` Check", zh: "类型检查竞技场 — 穷尽性 `never` 检查" },
      prompt: {
        hu: "Ha később új ágens-állapotot adsz a `Status` unióhoz (`\"queued\" | \"running\" | \"done\"`), mi biztosítja, hogy a `tsc` azonnal hibát dobjon a hiányzó `switch` ágra?",
        en: "When a new state is added to `type Status = \"queued\" | \"running\" | \"done\"`, what forces `tsc` to fail immediately on an unhandled `switch` branch?",
        zh: "当给 `Status` 联合类型新增分支时，什么写法能强制 `tsc` 在漏写 `switch` 分支时立刻报错？"
      },
      code: `function label(s: Status): string {\n  switch (s) {\n    case "queued": return "Q";\n    case "running": return "R";\n    default: { const _: ___ = s; return _; }\n  }\n}`,
      options: ["unknown", "any", "never", "void"],
      answer: 2,
      explain: {
        hu: "A `never` típusba semmi más nem rendelhető hozzá — ha marad kezeletlen ág (`\"done\"`), a TypeScript fordító azonnal hibát jelez!",
        en: "Nothing is assignable to `never` — any unhandled union member (`\"done\"`) triggers an immediate compile error!",
        zh: "没有任何非 `never` 类型能赋值给 `never`，一旦有未处理的分支，编译器会立刻报错！"
      }
    },
    {
      id: "tc3",
      title: { hu: "Type Checker Aréna — `noUncheckedIndexedAccess`", en: "Type Checker Arena — `noUncheckedIndexedAccess`", zh: "类型检查竞技场 — `noUncheckedIndexedAccess`" },
      prompt: {
        hu: "Bekapcsolt `noUncheckedIndexedAccess: true` mellett mi lesz a `first` változó kikövetkeztetett típusa?",
        en: "With `noUncheckedIndexedAccess: true` enabled in `tsconfig.json`, what is the inferred type of `first`?",
        zh: "当 `tsconfig.json` 开启 `noUncheckedIndexedAccess: true` 时，`first` 会被推断为什么类型？"
      },
      code: `const models: string[] = ["claude-sonnet", "gemini-pro"];\nconst first = models[0];`,
      options: ["string", "string | undefined", "string | null", "never"],
      answer: 1,
      explain: {
        hu: "A `noUncheckedIndexedAccess` minden tömb/Record indexelést `T | undefined` típusúvá tesz, így megakadályozza a rejtett `Cannot read properties of undefined` hibákat!",
        en: "`noUncheckedIndexedAccess` types indexed array/Record lookups as `T | undefined`, preventing silent runtime crashes!",
        zh: "`noUncheckedIndexedAccess` 会将数组和字典索引结果标为 `T | undefined`，从源头消除越界崩溃！"
      }
    },
    {
      id: "tc4",
      title: { hu: "Type Checker Aréna — Határvédelem: `unknown` + Zod", en: "Type Checker Arena — Boundary Safety: `unknown` + Zod", zh: "类型检查竞技场 — 边界安全：`unknown` + Zod" },
      prompt: {
        hu: "Egy külső LLM JSON válaszát kapod meg `JSON.parse(raw)` segítségével. Mi a legbiztonságosabb minta a feldolgozáshoz?",
        en: "You receive raw JSON from an LLM via `JSON.parse(raw)`. What is the safest TypeScript pattern before accessing fields?",
        zh: "你通过 `JSON.parse(raw)` 拿到 LLM 返回的 JSON。在读取字段前最安全的 TypeScript 模式是什么？"
      },
      code: `const raw: unknown = JSON.parse(responseText);\n// Next step:`,
      options: [
        "const data = raw as AgentPlan;",
        "const data = AgentPlanSchema.parse(raw);",
        "const data: any = raw;",
        "console.log((raw as { steps: [] }).steps[0]);"
      ],
      answer: 1,
      explain: {
        hu: "Az `as AgentPlan` futásidőben semmit nem ellenőriz! A `Zod.parse()` futásidőben validálja a JSON-t ÉS visszaadja a pontos TypeScript típust.",
        en: "`as AgentPlan` is erased at runtime! `Zod.parse()` validates the payload at runtime AND narrows to the exact TS type.",
        zh: "`as AgentPlan` 在运行时会被擦除！只有 `Zod.parse()` 同时提供运行时校验与精准的编译期类型。"
      }
    }
  ],
  agentRouter: [
    {
      id: "ar1",
      title: { hu: "Ágens Router — Öngyógyító TypeScript javítás", en: "Agent Router — Self-Healing TypeScript Repair", zh: "智能体路由 — TypeScript 自修复工具选择" },
      scenario: {
        hu: "Az ágens módosította a `src/tools.ts` fájlt. Melyik determinisztikus parancs-sorozatot futtassa először a validáláshoz?",
        en: "Your coding agent just edited `src/tools.ts`. Which deterministic verification pipeline should it invoke first?",
        zh: "编码智能体刚修改了 `src/tools.ts`。它应该优先调用哪条确定性验证管线？"
      },
      options: [
        { hu: "tsc --noEmit && vitest run", en: "tsc --noEmit && vitest run", zh: "tsc --noEmit && vitest run" },
        { hu: "rm -rf node_modules && pnpm install", en: "rm -rf node_modules && pnpm install", zh: "rm -rf node_modules && pnpm install" },
        { hu: "git push --force origin main", en: "git push --force origin main", zh: "git push --force origin main" },
        { hu: "skip-types --allow-any", en: "skip-types --allow-any", zh: "skip-types --allow-any" }
      ],
      answer: 0,
      explain: {
        hu: "A `tsc --noEmit` másodpercek alatt feltárja az összes típushibát fájlkiírás nélkül, a `vitest run` pedig ellenőrzi a viselkedést.",
        en: "`tsc --noEmit` verifies every type contract without emitting artifacts, and `vitest run` confirms runtime behavior.",
        zh: "`tsc --noEmit` 无需输出文件即可快速完成全量类型检查，随后 `vitest run` 验证运行时行为。"
      }
    },
    {
      id: "ar2",
      title: { hu: "Ágens Router — Időkorlát és megszakítás", en: "Agent Router — Timeout & Cancellation Budget", zh: "智能体路由 — 超时与取消预算" },
      scenario: {
        hu: "3 külső API eszközt hívsz párhuzamosan `Promise.all`-lal, és legfeljebb 4 másodperced van válaszolni. Melyik szabványos Web/Node API-t add át?",
        en: "You call 3 external tools concurrently with `Promise.all` under a strict 4-second budget. Which standard Web/Node API should you pass?",
        zh: "你用 `Promise.all` 并行调用 3 个外部工具，预算严格限制在 4 秒内。应传入哪个标准 Web/Node API？"
      },
      options: [
        { hu: "AbortSignal.timeout(4000)", en: "AbortSignal.timeout(4000)", zh: "AbortSignal.timeout(4000)" },
        { hu: "while (Date.now() < end) {}", en: "while (Date.now() < end) {}", zh: "while (Date.now() < end) {}" },
        { hu: "process.exit(1)", en: "process.exit(1)", zh: "process.exit(1)" },
        { hu: "eval('stop()')", en: "eval('stop()')", zh: "eval('stop()')" }
      ],
      answer: 0,
      explain: {
        hu: "Az `AbortSignal.timeout(4000)` tisztán megszakítja a `fetch` és SDK kéréseket a 4 másodperces költségkeret lejártakor.",
        en: "`AbortSignal.timeout(4000)` cleanly cancels in-flight `fetch` and SDK calls the moment the 4s budget expires.",
        zh: "`AbortSignal.timeout(4000)` 可在 4 秒预算到期时优雅取消所有在途的 `fetch` 与 SDK 请求。"
      }
    },
    {
      id: "ar3",
      title: { hu: "Ágens Router — Hallucinált mezők blokkolása", en: "Agent Router — Blocking Hallucinated Tool Fields", zh: "智能体路由 — 拦截幻觉工具字段" },
      scenario: {
        hu: "Egy LLM extra, nem létező `deleteAll: true` mezőt küld a `read_file` MCP eszköznek. Hogyan utasítja el a Zod séma automatikusan?",
        en: "An LLM injects an unexpected `deleteAll: true` property into a `read_file` MCP call. How do you make Zod reject unknown keys?",
        zh: "LLM 在调用 `read_file` MCP 工具时注入了多余的 `deleteAll: true` 字段。如何让 Zod 自动拒绝未知键？"
      },
      options: [
        { hu: "z.object({ path: z.string() }).strict()", en: "z.object({ path: z.string() }).strict()", zh: "z.object({ path: z.string() }).strict()" },
        { hu: "z.object({ path: z.string() }).passthrough()", en: "z.object({ path: z.string() }).passthrough()", zh: "z.object({ path: z.string() }).passthrough()" },
        { hu: "z.any()", en: "z.any()", zh: "z.any()" },
        { hu: "JSON.stringify(input)", en: "JSON.stringify(input)", zh: "JSON.stringify(input)" }
      ],
      answer: 0,
      explain: {
        hu: "A `.strict()` (vagy `z.strictObject(...)`) azonnal validációs hibát dob minden ismeretlen kulcsra, megvédve a tool határfelületet.",
        en: "`.strict()` immediately rejects unrecognized keys with a structured validation error so agents self-correct.",
        zh: "`.strict()` 会在出现未知字段时立即返回结构化校验错误，引导智能体自我修正。"
      }
    }
  ],
  mcpLab: [
    {
      id: "m1",
      title: { hu: "MCP & Zod Lab — `@modelcontextprotocol/sdk` séma", en: "MCP & Zod Lab — `@modelcontextprotocol/sdk` Schema", zh: "MCP 与 Zod 实验 — `@modelcontextprotocol/sdk` 工具注册" },
      question: {
        hu: "Miért fogad el a TypeScript MCP SDK (`server.tool(name, zodShape, handler)`) közvetlenül Zod mezőket?",
        en: "Why does the official TypeScript MCP SDK (`server.tool(name, zodShape, handler)`) accept Zod schemas directly?",
        zh: "为什么官方 TypeScript MCP SDK（`server.tool(name, zodShape, handler)`）直接接收 Zod Schema？"
      },
      code: `server.tool(\n  "audit_tsconfig",\n  { strictOnly: z.boolean() },\n  async ({ strictOnly }) => ({ content: [{ type: "text", text: String(strictOnly) }] })\n);`,
      options: [
        { hu: "Automatikusan JSON Schema-t generál a kliensnek ÉS futásidőben validálva típusos paramétert ad a handlernek", en: "It exports JSON Schema for clients AND runtime-validates typed args into the handler", zh: "既自动为客户端导出 JSON Schema，又在运行时校验并向 handler 注入强类型参数" },
        { hu: "Csak dokumentációs kommenthez kell", en: "Only used for documentation comments", zh: "仅用于生成注释文档" },
        { hu: "Kikapcsolja a TypeScript fordítót", en: "Disables TypeScript type checking", zh: "用于关闭 TypeScript 类型检查" }
      ],
      answer: 0,
      explain: {
        hu: "Egyetlen Zod definíció egyszerre szolgálja a JSON Schema szerződést, a futásidejű validációt és a TypeScript típuskövetkeztetést!",
        en: "A single Zod source of truth powers JSON Schema discovery, runtime validation, and compile-time handler types!",
        zh: "一份 Zod 定义同时驱动 JSON Schema 暴露、运行时参数校验与编译期类型推断！"
      }
    },
    {
      id: "m2",
      title: { hu: "MCP & Zod Lab — `z.infer<typeof Schema>`", en: "MCP & Zod Lab — `z.infer<typeof Schema>`", zh: "MCP 与 Zod 实验 — `z.infer<typeof Schema>`" },
      question: {
        hu: "Mi az előnye a `type WeatherArgs = z.infer<typeof WeatherSchema>` mintának a kézzel duplikált `interface` helyett?",
        en: "Why prefer `type WeatherArgs = z.infer<typeof WeatherSchema>` over maintaining a separate hand-written `interface`?",
        zh: "为什么推荐使用 `type WeatherArgs = z.infer<typeof WeatherSchema>` 而不是手写重复的 `interface`？"
      },
      code: `const WeatherSchema = z.object({\n  station: z.enum(["Hill", "Park", "Lake"]),\n  tempC: z.number().nullable()\n});\ntype WeatherArgs = z.infer<typeof WeatherSchema>;`,
      options: [
        { hu: "Megszünteti a séma és a TS típus közti széttartást (Single Source of Truth)", en: "Eliminates drift between runtime validation and static TS types (Single Source of Truth)", zh: "彻底消除运行时校验规则与静态 TS 类型之间的漂移（单一事实来源）" },
        { hu: "Nagyobb bundle méretet ad", en: "Produces a larger bundle", zh: "产生更大的打包体积" },
        { hu: "Csak CommonJS-ben működik", en: "Only works in CommonJS", zh: "仅支持 CommonJS" }
      ],
      answer: 0,
      explain: {
        hu: "Ha a Zod sémát módosítod, a `WeatherArgs` típus azonnal frissül minden fájlban — nulla duplikáció!",
        en: "Updating the Zod schema updates `WeatherArgs` everywhere instantly — zero schema/type drift!",
        zh: "只要更新 Zod Schema，`WeatherArgs` 类型会在全项目同步更新，零漂移！"
      }
    },
    {
      id: "m3",
      title: { hu: "MCP & Zod Lab — Strukturált hiba vs kivétel", en: "MCP & Zod Lab — Structured Tool Error vs Uncaught Throw", zh: "MCP 与 Zod 实验 — 结构化错误返回 vs 未捕获异常" },
      question: {
        hu: "Mit érdemes visszaadnia egy MCP tool handlernek, ha a kért fájl nem létezik a munkaterületen?",
        en: "What should an MCP tool handler return when a requested file does not exist in the workspace?",
        zh: "当请求的文件在工作区中不存在时，MCP 工具处理函数应该返回什么？"
      },
      code: `return {\n  isError: true,\n  content: [{ type: "text", text: "File not found: src/missing.ts" }]\n};`,
      options: [
        { hu: "`{ isError: true, content: [...] }` strukturált MCP hibaválaszt, hogy az ágens korrigálni tudjon", en: "A structured `{ isError: true, content: [...] }` result so the agent can self-correct", zh: "返回结构化 `{ isError: true, content: [...] }`，让智能体自行修正路径" },
        { hu: "Összeomlasztani a teljes MCP szervert (`process.exit(1)`)", en: "Crash the entire MCP server (`process.exit(1)`)", zh: "直接让整个 MCP 服务器崩溃退出" },
        { hu: "Üres `undefined`-ot visszaadni", en: "Return bare `undefined`", zh: "返回空的 `undefined`" }
      ],
      answer: 0,
      explain: {
        hu: "Az `isError: true` megőrzi az MCP munkamenetet és olvasható visszajelzést ad az ágensnek a következő lépéshez.",
        en: "Returning `isError: true` keeps the MCP session alive and gives the LLM actionable feedback to recover.",
        zh: "返回 `isError: true` 既保持 MCP 会话存活，又为模型提供可恢复的错误上下文。"
      }
    }
  ]
};
