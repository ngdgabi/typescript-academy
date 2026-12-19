// TypeScript Academy — Complete Trilingual Curriculum Part 2 (Lessons 28–54: Production, LLM SDKs, Weather Capstone, Agentic TS & Pro Extensions)
window.TS_ACADEMY_LESSONS_PART2 = [
  {
    id: "file-io", num: 28, track: "production", tier: "free",
    title: { hu: "Fájl I/O (`node:fs/promises`)", en: "File I/O (`node:fs/promises`)", zh: "文件 I/O（`node:fs/promises`）" },
    summary: {
      hu: "Olvass és írj fájlokat aszinkron módon `node:fs/promises`-szal és biztonságos `node:path` feloldással.",
      en: "Read and write files asynchronously with `node:fs/promises` and safe `node:path` workspace boundaries.",
      zh: "使用 `node:fs/promises` 异步读写文件，并用 `node:path` 守住工作区目录边界。"
    },
    agenticNote: {
      hu: "Egy fájlkezelő MCP eszköznek mindig ellenőriznie kell a `path.resolve` eredményét, hogy megakadályozza a `../` path traversal támadást!",
      en: "Every filesystem MCP tool must verify `path.resolve` stays inside the workspace root to block `../` traversal!",
      zh: "每个文件类 MCP 工具都必须校验 `path.resolve` 位于工作区根目录内，防止 `../` 路径穿越！"
    },
    code: `import { readFile } from "node:fs/promises";\nimport path from "node:path";\nfunction safeJoin(root: string, rel: string): string {\n  const resolved = path.resolve(root, rel);\n  if (!resolved.startsWith(path.resolve(root))) throw new Error("Path escape");\n  return resolved;\n}\nconst target = safeJoin("/workspace", "src/index.ts");\nconsole.log("safe:", target);`,
    steps: [
      { line: 3, state: [{ k: "resolved", v: "/workspace/src/index.ts" }], out: [], explain: { hu: "A `path.resolve` normalizálja az útvonalat és feloldja az esetleges `..` szegmenseket.", en: "`path.resolve` normalizes the path and collapses any `..` segments.", zh: "`path.resolve` 规范化路径并消除所有 `..` 跳转。" } },
      { line: 4, state: [{ k: "boundary check", v: "passed ✓" }], out: [], explain: { hu: "Ha a cél kilépne a `/workspace` könyvtárból, azonnal hibát dobunk `readFile` előtt.", en: "If the path escapes `/workspace`, we throw before `readFile` is ever called.", zh: "一旦路径越出 `/workspace`，在调用 `readFile` 前立刻抛出异常。" } },
      { line: 8, state: [{ k: "stdout", v: "safe: /workspace/src/index.ts" }], out: ["safe: /workspace/src/index.ts"], explain: { hu: "Biztonságos, auditált fájlelérési út.", en: "Audited, sandbox-safe file path.", zh: "经过边界校验的安全文件路径。" } }
    ],
    quiz: {
      q: { hu: "Miért érdemes `node:fs/promises`-t használni `fs.readFileSync` helyett egy MCP vagy web szerverben?", en: "Why prefer `node:fs/promises` over `fs.readFileSync` inside an MCP or web server?", zh: "为什么在 MCP 或 Web 服务器中应使用 `node:fs/promises` 而非 `fs.readFileSync`？" },
      opts: [{ hu: "Mert a szinkron I/O blokkolja a teljes Node event loop-ot és megállítja a többi kérést", en: "Synchronous I/O blocks the single-threaded event loop and stalls concurrent requests", zh: "同步 I/O 会阻塞单线程事件循环，拖慢所有并发请求" }, { hu: "A `readFileSync` nem támogatja az UTF-8-at", en: "`readFileSync` lacks UTF-8", zh: "`readFileSync` 不支持 UTF-8" }, { hu: "Csak Windows-on létezik", en: "Windows only", zh: "仅限 Windows" }],
      ans: 0,
      exp: { hu: "Az aszinkron `fs/promises` szabadon tartja az event loop-ot párhuzamos tool hívások közben.", en: "Async `fs/promises` keeps the event loop responsive during concurrent tool calls.", zh: "异步 `fs/promises` 保证事件循环在并发工具调用期间保持流畅。" }
    }
  },
  {
    id: "json-zod", num: 29, track: "production", tier: "free",
    title: { hu: "JSON feldolgozás és Zod sémák", en: "JSON & Zod Schemas", zh: "JSON 解析与 Zod Schema" },
    summary: {
      hu: "Alakítsd át a veszélyes `JSON.parse` (`any`) kimenetét típusos, validált adattá Zod segítségével.",
      en: "Turn untrusted `JSON.parse` output into verified TypeScript structures using Zod schemas.",
      zh: "用 Zod 把不可信的 `JSON.parse` 输出转化为强类型、已校验的数据结构。"
    },
    agenticNote: {
      hu: "Soha ne használj `JSON.parse(text) as MyType`-ot LLM kimeneten — mindig futtass Zod `.safeParse()`-t!",
      en: "Never cast LLM output with `JSON.parse(text) as MyType` — always validate with Zod `.safeParse()`!",
      zh: "绝不要对 LLM 输出直接 `JSON.parse(text) as MyType`，务必通过 Zod `.safeParse()` 校验！"
    },
    code: `import { z } from "zod";\nconst ConfigSchema = z.object({ port: z.number().int(), env: z.enum(["dev", "prod"]) });\nconst raw: unknown = JSON.parse('{"port":8080,"env":"prod"}');\nconst res = ConfigSchema.safeParse(raw);\nif (res.success) console.log(\`\${res.data.env}:\${res.data.port}\`);`,
    steps: [
      { line: 2, state: [{ k: "raw", v: "unknown (safe boundary)" }], out: [], explain: { hu: "A `raw: unknown` annotáció azonnal megállítja az `any` szivárgását a `JSON.parse`-ból.", en: "Annotating `raw: unknown` immediately stops `any` from leaking out of `JSON.parse`.", zh: "显式标注 `raw: unknown` 可立刻截断 `JSON.parse` 泄漏的 `any`。" } },
      { line: 3, state: [{ k: "res.success", v: "true" }], out: [], explain: { hu: "A `safeParse` futásidőben ellenőrzi a mezőket és az enum értékeket.", en: "`safeParse` validates every field and enum value at runtime.", zh: "`safeParse` 在运行时逐项核对字段与枚举值。" } },
      { line: 4, state: [{ k: "res.data", v: "{ port: number; env: \"dev\" | \"prod\" }" }], out: ["prod:8080"], explain: { hu: "Az `if (res.success)` ágban a `res.data` 100%-ban típusbiztos.", en: "Inside `if (res.success)`, `res.data` is 100% typed and verified.", zh: "在 `if (res.success)` 分支内，`res.data` 兼具运行时安全与静态类型。" } }
    ],
    quiz: {
      q: { hu: "Mi a rejtett veszélye a `const cfg = JSON.parse(str) as Config` sornak?", en: "What is the hidden danger of `const cfg = JSON.parse(str) as Config`?", zh: "`const cfg = JSON.parse(str) as Config` 隐藏着什么风险？" },
      opts: [{ hu: "Az `as Config` eltűnik fordításkor, így hibás JSON esetén észrevétlenül rossz adat jut tovább", en: "`as Config` is erased at compile time, so malformed JSON passes unchecked at runtime", zh: "`as Config` 编译时会被擦除，畸形 JSON 会在运行时畅通无阻导致崩溃" }, { hu: "Lassabb a futása", en: "Slower execution", zh: "运行更慢" }, { hu: "Nem fordul le ESM-ben", en: "Fails in ESM", zh: "无法在 ESM 中编译" }],
      ans: 0,
      exp: { hu: "A TypeScript `as` állítás csak a fordítót hallgattatja el — valós ellenőrzéshez Zod séma szükséges.", en: "Type assertions only silence the compiler — real runtime protection requires a validator like Zod.", zh: "类型断言只会让编译器沉默，真正的运行时保护需要 Zod 等校验器。" }
    }
  },
  {
    id: "typed-fetch", num: 30, track: "production", tier: "free",
    title: { hu: "Típusos `fetch` kliens időkorláttal", en: "Typed `fetch` Client with Timeouts", zh: "带超时的强类型 `fetch` 客户端" },
    summary: {
      hu: "Készíts újrahasznosítható, `AbortSignal.timeout`-tal és Zod validációval védett HTTP klienst.",
      en: "Build a reusable typed HTTP helper protected by `res.ok`, `AbortSignal.timeout`, and Zod.",
      zh: "构建结合 `res.ok`、`AbortSignal.timeout` 与 Zod 校验的可复用 HTTP 客户端。"
    },
    agenticNote: {
      hu: "A beépített `fetch` nem dob hibát HTTP 404/500 esetén! Mindig ellenőrizd a `res.ok`-t és adj meg `AbortSignal.timeout`-ot.",
      en: "`fetch` does NOT reject on HTTP 404/500! Always check `res.ok` and attach `AbortSignal.timeout`.",
      zh: "`fetch` 遇到 HTTP 404/500 不会自动 reject！务必检查 `res.ok` 并配置 `AbortSignal.timeout`。"
    },
    code: `async function fetchJson<T>(url: string, parse: (u: unknown) => T): Promise<T> {\n  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return parse(await res.json());\n}\nconsole.log("helper ready:", typeof fetchJson);`,
    steps: [
      { line: 1, state: [{ k: "signal", v: "AbortSignal.timeout(4000)" }], out: [], explain: { hu: "A 4 másodperces időkorlát megakadályozza, hogy egy lassú végpont örökre megakassza az ágenst.", en: "A 4-second abort signal prevents slow endpoints from hanging your agent indefinitely.", zh: "4 秒超时信号可防止慢接口永久挂起智能体。" } },
      { line: 2, state: [{ k: "guard", v: "if (!res.ok) throw" }], out: [], explain: { hu: "A `res.ok` kiszűri a 4xx és 5xx státuszokat, mielőtt `res.json()`-t hívnánk.", en: "`res.ok` catches 4xx/5xx HTTP failures before trying to decode JSON.", zh: "`res.ok` 在解码 JSON 前拦截所有 4xx/5xx 状态码。" } },
      { line: 5, state: [{ k: "return", v: "Promise<T> (validated)" }], out: ["helper ready: function"], explain: { hu: "A generikus `parse` paraméter (pl. `Schema.parse`) garantálja a visszatérő `T` valódiságát.", en: "Passing a validator like `Schema.parse` guarantees the returned `T` matches at runtime.", zh: "传入 `Schema.parse` 等校验器即可保证返回的 `T` 运行时真实有效。" } }
    ],
    quiz: {
      q: { hu: "Dob-e elutasított Promise-t a szabványos `fetch()` egy HTTP 500-as válaszra?", en: "Does standard `fetch()` reject its Promise on an HTTP 500 response?", zh: "标准 `fetch()` 在收到 HTTP 500 响应时会 reject 吗？" },
      opts: [{ hu: "Nem — csak hálózati/megszakítási hibánál rejectel; a 4xx/5xx-et `res.ok`-val kell ellenőrizni", en: "No — it only rejects on network/abort errors; you must check `res.ok` for 4xx/5xx", zh: "不会——仅在网络中断或超时才 reject，必须手动检查 `res.ok`" }, { hu: "Igen, mindig", en: "Yes, always", zh: "会，总是如此" }, { hu: "Csak POST kérésnél", en: "Only for POST", zh: "仅 POST 请求" }],
      ans: 0,
      exp: { hu: "Ez a `fetch` leggyakoribb buktatója — a `if (!res.ok)` ellenőrzés mindig kötelező!", en: "Checking `if (!res.ok)` is mandatory in every production `fetch` wrapper!", zh: "在每个生产级 `fetch` 封装中，`if (!res.ok)` 都是必选项！" }
    }
  },
  {
    id: "web-apis", num: 31, track: "production", tier: "free",
    title: { hu: "Web API-k TypeScriptben (Hono / Express)", en: "Web APIs in TypeScript (Hono / Express)", zh: "TypeScript Web API（Hono / Express）" },
    summary: {
      hu: "Építs Web Standard `Request`/`Response` alapú, edge-kész típusos API végpontokat.",
      en: "Build edge-ready typed API endpoints with Hono and Web Standard `Request`/`Response`.",
      zh: "基于 Hono 与标准 `Request`/`Response` 构建边缘就绪的强类型 API。"
    },
    agenticNote: {
      hu: "A Hono + Zod végpontok ugyanazzal a kóddal futnak Node-on, Bun-on, Cloudflare Workers-ön és Netlify Edge-en.",
      en: "Hono + Zod handlers deploy identically to Node, Bun, Cloudflare Workers, and Netlify Edge Functions.",
      zh: "Hono + Zod 接口代码可零改动部署至 Node、Bun、Cloudflare Workers 与 Netlify Edge。"
    },
    code: `type Handler = (req: Request) => Promise<Response>;\nconst statusHandler: Handler = async (req) => {\n  const url = new URL(req.url);\n  return Response.json({ ok: true, path: url.pathname, runtime: "web-standard" });\n};\nconst res = await statusHandler(new Request("https://ts.academy/api/ping"));\nconsole.log(res.status, await res.text());`,
    steps: [
      { line: 0, state: [{ k: "Handler", v: "(Request) => Promise<Response>" }], out: [], explain: { hu: "A WinterCG Web Standard szignatúra minden modern JS/TS futtatókörnyezetben hordozható.", en: "The Web Standard `Request -> Response` signature is portable across every modern runtime.", zh: "Web Standard `Request -> Response` 签名可在所有现代运行时无缝移植。" } },
      { line: 3, state: [{ k: "Response.json", v: "200 application/json" }], out: [], explain: { hu: "A `Response.json()` automatikusan beállítja a `Content-Type: application/json` fejlécet.", en: "`Response.json()` sets `Content-Type: application/json` automatically.", zh: "`Response.json()` 自动设置 `Content-Type: application/json` 响应头。" } },
      { line: 6, state: [{ k: "status", v: "200" }], out: ['200 {"ok":true,"path":"/api/ping","runtime":"web-standard"}'], explain: { hu: "Tiszta, tesztelhető API handler még HTTP szerver indítása nélkül is!", en: "Unit-testable API handler without even opening a TCP port!", zh: "无需启动 TCP 端口即可直接单元测试的 API 处理器！" } }
    ],
    quiz: {
      q: { hu: "Miért kedvelik a modern TypeScript keretrendszerek (Hono, Next, Netlify) a Web Standard `Request`/`Response`-t?", en: "Why do modern TypeScript frameworks (Hono, Netlify, Cloudflare) standardize on `Request`/`Response`?", zh: "为什么现代 TS 框架（Hono、Netlify、Cloudflare）统一采用标准 `Request`/`Response`？" },
      opts: [{ hu: "Mert ugyanaz a handler fut Node-on, Bun-on, Denón és Edge futtatókon átírás nélkül", en: "The exact same handler runs across Node, Bun, Deno, and Edge runtimes without rewrites", zh: "同一套处理器代码可在 Node、Bun、Deno 与边缘节点免修改运行" }, { hu: "Mert nem támogat JSON-t", en: "Because it lacks JSON", zh: "因为它不支持 JSON" }, { hu: "Csak XML-hez való", en: "XML only", zh: "仅用于 XML" }],
      ans: 0,
      exp: { hu: "A szabványos Fetch API objektumok kiküszöbölik a futtatókörnyezethez kötött lock-in-t.", en: "Standard Fetch primitives eliminate runtime lock-in across serverless and edge hosts.", zh: "标准 Fetch 原语消除了无服务器与边缘平台间的运行时绑定。" }
    }
  },
  {
    id: "utf16-intl", num: 32, track: "production", tier: "free",
    title: { hu: "UTF-16 karakterek és `Intl` lokalizáció", en: "UTF-16 Strings & `Intl` Localization", zh: "UTF-16 字符串与 `Intl` 国际化" },
    summary: {
      hu: "Kezeld pontosan az emojikat (`Intl.Segmenter`) és a magyar / angol / kínai pénznemeket (`Intl.NumberFormat`).",
      en: "Count grapheme clusters accurately with `Intl.Segmenter` and format HU/EN/ZH currencies with `Intl.NumberFormat`.",
      zh: "用 `Intl.Segmenter` 精确计数字符簇，并用 `Intl.NumberFormat` 格式化多语言货币。"
    },
    agenticNote: {
      hu: "Trilingvális (HU/EN/中文) appokban és AI token-becslésben az `Intl.Segmenter` megakadályozza a kettévágott emojikat!",
      en: "In trilingual apps and prompt chunkers, `Intl.Segmenter` prevents slicing multi-codepoint emojis in half!",
      zh: "在三语应用与提示词切片中，`Intl.Segmenter` 可防止把多码点 Emoji 从中间截断！"
    },
    code: `const text = "HU · 中文 · 🚀";\nconst seg = new Intl.Segmenter("en", { granularity: "grapheme" });\nconst graphemes = [...seg.segment(text)].length;\nconst huf = new Intl.NumberFormat("hu-HU", { style: "currency", currency: "HUF", maximumFractionDigits: 0 }).format(4590);\nconsole.log(\`len=\${text.length} graphemes=\${graphemes} price=\${huf}\`);`,
    steps: [
      { line: 1, state: [{ k: "Intl.Segmenter", v: "granularity: grapheme" }], out: [], explain: { hu: "Az `Intl.Segmenter` valódi emberi karaktereket (grapheme) számol az UTF-16 `.length` helyett.", en: "`Intl.Segmenter` counts user-perceived graphemes instead of raw UTF-16 code units.", zh: "`Intl.Segmenter` 按人类可见字形簇计数，而非原始 UTF-16 码元。" } },
      { line: 3, state: [{ k: "huf", v: "4 590 Ft" }], out: [], explain: { hu: "A beépített `Intl.NumberFormat` külső könyvtár nélkül formázza a forintot, dollárt vagy jüant.", en: "Built-in `Intl.NumberFormat` localizes HUF, USD, and CNY with zero dependencies.", zh: "内置 `Intl.NumberFormat` 零依赖格式化福林、美元与人民币。" } },
      { line: 4, state: [{ k: "stdout", v: "len=12 graphemes=11" }], out: ["len=12 graphemes=11 price=4 590 Ft"], explain: { hu: "Látható a különbség: a 🚀 2 kódegység (`.length`), de 1 grapheme!", en: "Notice the difference: 🚀 is 2 UTF-16 code units but 1 visual grapheme!", zh: "可见区别：🚀 占 2 个 UTF-16 码元，但仅算 1 个可见字符！" } }
    ],
    quiz: {
      q: { hu: "Miért lehet `\"👨‍👩‍👧\".length` értéke 8 JavaScript/TypeScriptben?", en: "Why is `\"👨‍👩‍👧\".length` equal to 8 in JavaScript/TypeScript?", zh: "为什么 `\"👨‍👩‍👧\".length` 在 JS/TS 中等于 8？" },
      opts: [{ hu: "Mert a `.length` UTF-16 kódegységeket számol (surrogate párok + ZWJ), nem látható karaktereket", en: "Because `.length` counts UTF-16 code units (surrogate pairs + ZWJ), not graphemes", zh: "因为 `.length` 统计 UTF-16 码元（代理对 + 连接符），而非字形簇" }, { hu: "Mert 8 bájt hosszú", en: "Because it is 8 bytes", zh: "因为它是 8 字节" }, { hu: "Fordítási hiba", en: "Compiler bug", zh: "编译器缺陷" }],
      ans: 0,
      exp: { hu: "Mindig használj `Intl.Segmenter`-t valódi karakterszámoláshoz és biztonságos vágáshoz!", en: "Always use `Intl.Segmenter` for accurate character counts and safe truncation!", zh: "精确计数与安全截断请务必使用 `Intl.Segmenter`！" }
    }
  },
  {
    id: "map-set", num: 33, track: "production", tier: "free",
    title: { hu: "`Map<K, V>` és `Set<T>` gyűjtemények", en: "`Map<K, V>` & `Set<T>` Collections", zh: "`Map<K, V>` 与 `Set<T>` 集合" },
    summary: {
      hu: "Használj `O(1)` sebességű, prototípus-mentes szótárakat és egyedi halmazokat dinamikus kulcsokhoz.",
      en: "Use prototype-safe `O(1)` maps and deduplicated sets for dynamic runtime keys.",
      zh: "使用无原型污染、`O(1)` 复杂度的 `Map` 与去重 `Set` 管理动态键值。"
    },
    agenticNote: {
      hu: "Sima `{}` objektumban egy `\"__proto__\"` vagy `\"toString\"` kulcs elronthatja a keresést; a `Map<string, T>` teljesen védett!",
      en: "Plain objects suffer from `toString`/`__proto__` collisions on untrusted keys; `Map<string, T>` is completely immune!",
      zh: "普通对象遇到 `toString`/`__proto__` 等不可信键易发生碰撞，而 `Map<string, T>` 完全免疫！"
    },
    code: `const seen = new Set<string>(["mcp", "zod", "mcp"]);\nconst latency = new Map<string, number>([["tsc", 320], ["vitest", 480]]);\nlatency.set("eslint", 190);\nconsole.log(\`unique=\${seen.size} tsc=\${latency.get("tsc")}ms\`);`,
    steps: [
      { line: 0, state: [{ k: "seen", v: "Set(2) { \"mcp\", \"zod\" }" }], out: [], explain: { hu: "A `Set<string>` automatikusan deduplikálja a `\"mcp\"` elemet.", en: "`Set<string>` deduplicates `\"mcp\"` automatically.", zh: "`Set<string>` 自动对重复的 `\"mcp\"` 去重。" } },
      { line: 2, state: [{ k: "latency.size", v: "3 entries" }], out: [], explain: { hu: "A `Map.get()` visszatérési típusa mindig `number | undefined` — természetes null-biztonság!", en: "`Map.get()` always returns `number | undefined`, encouraging safe lookups by default!", zh: "`Map.get()` 天然返回 `number | undefined`，默认促进空值安全！" } },
      { line: 3, state: [{ k: "stdout", v: "unique=2 tsc=320ms" }], out: ["unique=2 tsc=320ms"], explain: { hu: "Gyors, tiszta és biztonságos kulcs-kezelés.", en: "Fast, clean, prototype-safe lookups.", zh: "高效、干净且无原型污染的键值查询。" } }
    ],
    quiz: {
      q: { hu: "Miért biztonságosabb a `Map<string, number>` a sima `{}` objektumnál felhasználói vagy LLM kulcsok tárolására?", en: "Why is `Map<string, number>` safer than a plain `{}` object for arbitrary user/LLM keys?", zh: "为什么存储用户或 LLM 生成的任意键时 `Map<string, number>` 比普通 `{}` 更安全？" },
      opts: [{ hu: "Nincs `Object.prototype` ütközés (`__proto__`, `constructor`), és beépített `.size` + beszúrási sorrend van", en: "No `Object.prototype` key collisions (`__proto__`, `constructor`), plus O(1) `.size`", zh: "不存在 `Object.prototype` 键名冲突（如 `__proto__`），且内置 `.size`" }, { hu: "A `Map` csak számokat fogad el kulcsnak", en: "`Map` only accepts number keys", zh: "`Map` 只接受数字键" }, { hu: "A `Map` nem iterálható", en: "`Map` cannot be iterated", zh: "`Map` 无法迭代" }],
      ans: 0,
      exp: { hu: "Dinamikus kulcs-táblákhoz és gyorsítótárakhoz a `Map` a tiszta és biztonságos választás.", en: "`Map` avoids prototype pollution and gives clean `.has()` / `.get()` / `.delete()` ergonomics.", zh: "对于动态字典与缓存，`Map` 彻底避免原型污染并提供优雅 API。" }
    }
  },
  {
    id: "exhaustive-never", num: 34, track: "production", tier: "free",
    title: { hu: "Kimerítő `never` ellenőrzések", en: "Exhaustive `never` Checks", zh: "穷尽性 `never` 检查" },
    summary: {
      hu: "Kényszerítsd a `tsc`-t, hogy minden egyes `switch` ágat ellenőrizzen egy segédfüggvénnyel (`assertNever`).",
      en: "Force `tsc` to verify every single union variant is handled using an `assertNever` helper.",
      zh: "通过 `assertNever` 辅助函数强制 `tsc` 验证联合类型的每个分支均已覆盖。"
    },
    agenticNote: {
      hu: "Amikor új MCP toolt vagy ágens-eseményt veszel fel, az `assertNever` azonnal megmutatja a kódbázis minden frissítendő pontját!",
      en: "Whenever you add a new MCP tool or agent event, `assertNever` highlights every `switch` in your repo that needs updating!",
      zh: "每当你新增 MCP 工具或智能体事件时，`assertNever` 会在全仓库精确标出所有待更新的 `switch`！"
    },
    code: `type Event = { kind: "start" } | { kind: "done"; ms: number };\nfunction assertNever(x: never): never { throw new Error(\`Unhandled: \${String(x)}\`); }\nfunction describe(e: Event): string {\n  switch (e.kind) {\n    case "start": return "Agent started";\n    case "done": return \`Finished in \${e.ms}ms\`;\n    default: return assertNever(e);\n  }\n}\nconsole.log(describe({ kind: "done", ms: 84 }));`,
    steps: [
      { line: 1, state: [{ k: "assertNever", v: "(x: never) => never" }], out: [], explain: { hu: "Az `assertNever` csak `never` típust fogad el — ha minden ágat kezeltünk, a `default` ágban `e` pontosan `never` lesz.", en: "`assertNever` accepts only `never` — which holds only when every union variant was matched above.", zh: "`assertNever` 只接受 `never`——唯有上方覆盖全部联合分支时 `default` 中才成立。" } },
      { line: 6, state: [{ k: "e in default", v: "never ✓" }], out: [], explain: { hu: "Ha hozzáadnánk `{ kind: \"failed\" }`-et, a `default` sor azonnal fordítási hibát adna!", en: "Adding `{ kind: \"failed\" }` to `Event` immediately fails compilation on line 7!", zh: "若给 `Event` 新增 `{ kind: \"failed\" }`，第 7 行会立刻编译报错！" } },
      { line: 9, state: [{ k: "stdout", v: "Finished in 84ms" }], out: ["Finished in 84ms"], explain: { hu: "Kimerítően ellenőrzött esemény-kezelő.", en: "Exhaustively verified event handler.", zh: "经过编译期穷尽校验的事件处理器。" } }
    ],
    quiz: {
      q: { hu: "Milyen értéket lehet átadni egy `x: never` paraméternek hibamentesen?", en: "What value can legally be passed to an `x: never` parameter?", zh: "什么类型的值能合法传给 `x: never` 参数？" },
      opts: [{ hu: "Semmilyet (kivéve magát a `never`-t elérhetetlen ágban)", en: "Nothing (except `never` itself inside an unreachable branch)", zh: "任何常规类型都不行（仅不可达分支中的 `never`）" }, { hu: "`null` és `undefined`", en: "`null` and `undefined`", zh: "`null` 与 `undefined`" }, { hu: "`unknown`", en: "`unknown`", zh: "`unknown`" }],
      ans: 0,
      exp: { hu: "`never` az üres típus — pontosan ez teszi tökéletessé kimerítő ellenőrzésekhez.", en: "`never` is the bottom (empty) type — which is why it proves exhaustiveness at compile time.", zh: "`never` 是底类型（空类型），正因如此它能在编译期证明分支穷尽。" }
    }
  },
  {
    id: "functional-pipelines", num: 35, track: "production", tier: "free",
    title: { hu: "Funkcionális adat-pipeline-ok", en: "Functional Data Pipelines", zh: "函数式数据处理管线" },
    summary: {
      hu: "Láncolj `.filter()`, `.map()`, `.flatMap()` és `.reduce()` lépéseket típusbiztos type-guard szűréssel.",
      en: "Compose `.filter()`, `.map()`, `.flatMap()`, and `.reduce()` with type-narrowing predicates.",
      zh: "结合类型守卫谓词串联 `.filter()`、`.map()`、`.flatMap()` 与 `.reduce()`。"
    },
    agenticNote: {
      hu: "TypeScript 5.5+ automatikusan típus-predikátumot következtet ki a `.filter((x) => x !== null)` kifejezésből!",
      en: "TypeScript 5.5+ automatically infers type predicates from `.filter((x) => x !== null)`!",
      zh: "TypeScript 5.5+ 能从 `.filter((x) => x !== null)` 自动推断类型谓词！"
    },
    code: `const rawScores: (number | null)[] = [92, null, 88, 96];\nconst valid = rawScores.filter((x) => x !== null); // TS 5.5+: number[]\nconst avg = valid.reduce((sum, n) => sum + n, 0) / valid.length;\nconsole.log(\`count=\${valid.length} avg=\${avg.toFixed(1)}\`);`,
    steps: [
      { line: 0, state: [{ k: "rawScores", v: "(number | null)[]" }], out: [], explain: { hu: "A nyers tömb tartalmaz `null` elemeket is.", en: "The raw input mixes numbers and `null` gaps.", zh: "原始数组混有数字与 `null` 缺失值。" } },
      { line: 1, state: [{ k: "valid", v: "number[] (auto-narrowed TS 5.5+)" }], out: [], explain: { hu: "TS 5.5+ automatikusan kiszűri a `null`-t a típusból is, így `valid` tisztán `number[]`!", en: "TS 5.5+ infers `x is number`, so `valid` narrows automatically to `number[]`!", zh: "TS 5.5+ 自动推断出 `x is number`，`valid` 直接收窄为 `number[]`！" } },
      { line: 3, state: [{ k: "stdout", v: "count=3 avg=92.0" }], out: ["count=3 avg=92.0"], explain: { hu: "A `reduce` biztonságosan számolja az átlagot null-ellenőrzés nélkül.", en: "`reduce` computes the average cleanly without extra casts.", zh: "`reduce` 无需额外断言即可直接计算平均值。" } }
    ],
    quiz: {
      q: { hu: "Mit vezetett be a TypeScript 5.5 a `.filter((x) => x !== null)` esetében?", en: "What improvement did TypeScript 5.5 introduce for `.filter((x) => x !== null)`?", zh: "TypeScript 5.5 对 `.filter((x) => x !== null)` 引入了哪项改进？" },
      opts: [{ hu: "Automatikusan kikövetkeztetett típus-predikátumot, így az eredmény `T[]` lesz `(T | null)[]` helyett", en: "Inferred type predicates, automatically narrowing the result to `T[]` instead of `(T | null)[]`", zh: "自动推断类型谓词，结果直接收窄为 `T[]` 而非 `(T | null)[]`" }, { hu: "Eltávolította a `.filter()` metódust", en: "Removed `.filter()`", zh: "移除了 `.filter()`" }, { hu: "Helyben módosítja a tömböt", en: "Mutates the array in place", zh: "原地修改数组" }],
      ans: 0,
      exp: { hu: "TS 5.5 óta a legtöbb tiszta szűrőfüggvény kézi `x is T` annotáció nélkül is szűkíti a tömb típusát!", en: "Since TS 5.5, simple boolean filter callbacks narrow array types automatically!", zh: "自 TS 5.5 起，简洁的过滤回调无需手写 `x is T` 即可自动收窄数组类型！" }
    }
  },
  {
    id: "custom-errors", num: 36, track: "production", tier: "free",
    title: { hu: "Saját Error osztályok és `cause` lánc", en: "Custom Error Classes & `cause` Chains", zh: "自定义 Error 类与 `cause` 错误链" },
    summary: {
      hu: "Készíts doménspecifikus hiba-osztályokat gépi hibakóddal (`code`) és szabványos `{ cause }` láncolással.",
      en: "Create domain-specific `Error` subclasses carrying machine-readable codes and ES2022 `{ cause }`.",
      zh: "创建携带机器可读 `code` 与 ES2022 `{ cause }` 错误链的领域异常类。"
    },
    agenticNote: {
      hu: "A `retryable: boolean` mezővel ellátott `ToolError` alapján az ágens tudja, hogy újrapróbálkozzon (429) vagy álljon le (403).",
      en: "A `ToolError` carrying `retryable: boolean` tells your agent loop whether to retry (429) or halt (403).",
      zh: "携带 `retryable: boolean` 的 `ToolError` 能明确指导智能体是退避重试（429）还是立即终止（403）。"
    },
    code: `class ToolError extends Error {\n  constructor(public readonly code: "TIMEOUT" | "DENIED", message: string, options?: ErrorOptions) {\n    super(message, options);\n    this.name = "ToolError";\n  }\n}\nconst err = new ToolError("TIMEOUT", "MCP tool exceeded 4s", { cause: "AbortError" });\nconsole.log(err.name, err.code, err.cause);`,
    steps: [
      { line: 1, state: [{ k: "code", v: "readonly \"TIMEOUT\" | \"DENIED\"" }], out: [], explain: { hu: "A `public readonly code` paraméter-tulajdonság egyszerre deklarálja és beállítja a szűk hibakódot.", en: "Parameter property `public readonly code` declares and assigns the typed error code cleanly.", zh: "参数属性 `public readonly code` 一步完成强类型错误码声明与赋值。" } },
      { line: 6, state: [{ k: "err", v: "ToolError { code: \"TIMEOUT\", cause: \"AbortError\" }" }], out: [], explain: { hu: "Az ES2022 `{ cause }` megőrzi az eredeti alacsony szintű hibát nyomkövetéshez.", en: "ES2022 `{ cause }` preserves the underlying root exception for observability.", zh: "ES2022 `{ cause }` 保留底层根因异常，便于链路排查。" } },
      { line: 7, state: [{ k: "stdout", v: "ToolError TIMEOUT AbortError" }], out: ["ToolError TIMEOUT AbortError"], explain: { hu: "Teljesen strukturált és `instanceof ToolError`-rel szűrhető hiba.", en: "Structured error ready for `instanceof ToolError` checks.", zh: "结构化异常，支持 `instanceof ToolError` 精确捕获。" } }
    ],
    quiz: {
      q: { hu: "Mire szolgál a szabványos `new Error(msg, { cause })` opció?", en: "What is the purpose of the standard `new Error(msg, { cause })` option?", zh: "标准 `new Error(msg, { cause })` 选项的作用是什么？" },
      opts: [{ hu: "Megőrzi az eredeti kiváltó hibát anélkül, hogy elveszítenénk a stack trace-t és kontextust", en: "Preserves the original underlying error and stack trace when wrapping across layers", zh: "跨层包装异常时保留原始根因错误与堆栈上下文" }, { hu: "Letiltja a stack trace-t", en: "Disables stack traces", zh: "禁用堆栈追踪" }, { hu: "Automatikusan újrapróbálja a hívást", en: "Retries automatically", zh: "自动重试调用" }],
      ans: 0,
      exp: { hu: "A `cause` lánc elengedhetetlen többrétegű async és ágens rendszerek hibakereséséhez.", en: "Error cause chains are essential for debugging multi-layer async and agentic systems.", zh: "`cause` 错误链是排查多层异步与智能体系统故障的利器。" }
    }
  },
  {
    id: "anthropic-sdk", num: 37, track: "llm", tier: "free",
    title: { hu: "Anthropic TypeScript SDK (`@anthropic-ai/sdk`)", en: "Anthropic TypeScript SDK (`@anthropic-ai/sdk`)", zh: "Anthropic TypeScript SDK（`@anthropic-ai/sdk`）" },
    summary: {
      hu: "Hívj Claude modelleket teljes típusbiztonsággal, diszkriminált tartalom-blokkokkal (`text` vs `tool_use`).",
      en: "Call Claude models with full TypeScript types and discriminated content blocks (`text` vs `tool_use`).",
      zh: "使用完整强类型调用 Claude 模型，并精确收窄 `text` 与 `tool_use` 内容块。"
    },
    agenticNote: {
      hu: "Az Anthropic SDK minden válaszblokkja diszkriminált unió (`block.type === \"tool_use\"`), így nulla találgatással dolgozhatod fel az eszközhívásokat.",
      en: "Every Anthropic content block is a discriminated union (`block.type === \"tool_use\"`), eliminating guesswork in agent loops.",
      zh: "Anthropic SDK 的每个响应块都是可辨识联合，让工具调用分发零猜测。"
    },
    code: `type ContentBlock = { type: "text"; text: string } | { type: "tool_use"; name: string; input: unknown };\nconst blocks: ContentBlock[] = [\n  { type: "text", text: "Checking tsconfig..." },\n  { type: "tool_use", name: "run_tsc", input: { strict: true } },\n];\nfor (const b of blocks) {\n  if (b.type === "tool_use") console.log("CALL TOOL:", b.name);\n}`,
    steps: [
      { line: 0, state: [{ k: "ContentBlock", v: "discriminated union by `type`" }], out: [], explain: { hu: "A Claude válasz több blokkból állhat: szöveges magyarázatból és `tool_use` hívásokból.", en: "A Claude message contains typed blocks mixing `text` reasoning and `tool_use` calls.", zh: "Claude 响应由混合了 `text` 推理与 `tool_use` 调用的强类型块组成。" } },
      { line: 6, state: [{ k: "b (narrowed)", v: "{ type: \"tool_use\", name: \"run_tsc\" }" }], out: ["CALL TOOL: run_tsc"], explain: { hu: "A `b.type === \"tool_use\"` szűkítés biztonságosan hozzáfér a `b.name` és `b.input` mezőkhöz.", en: "Narrowing on `b.type === \"tool_use\"` unlocks `b.name` and `b.input` cleanly.", zh: "通过 `b.type === \"tool_use\"` 收窄后可安全访问 `b.name` 与 `b.input`。" } }
    ],
    quiz: {
      q: { hu: "Miért `unknown` a `tool_use.input` mező biztonságos feldolgozáskor?", en: "Why should `tool_use.input` be treated as `unknown` before executing your tool?", zh: "为什么在执行工具前应将 `tool_use.input` 视为 `unknown`？" },
      opts: [{ hu: "Mert a modell JSON-t generál, amit futásidőben Zod sémával kell validálni", en: "Because the model emits JSON that must be runtime-validated with Zod before use", zh: "因为模型输出的是动态 JSON，执行前必须经 Zod 运行时校验" }, { hu: "Mert sosem tartalmaz adatot", en: "Because it is always empty", zh: "因为它总是空的" }, { hu: "Mert bináris puffer", en: "Because it is binary", zh: "因为它是二进制" }],
      ans: 0,
      exp: { hu: "A Claude tool inputját mindig Zod `.safeParse()`-szel ellenőrizd a futtatás előtt.", en: "Always run Zod `.safeParse()` on LLM tool arguments before invoking side effects.", zh: "调用任何副作用前务必对工具入参执行 Zod `.safeParse()`。" }
    }
  },
  {
    id: "vercel-ai-sdk", num: 38, track: "llm", tier: "free",
    title: { hu: "Vercel AI SDK (`generateObject` strukturált kimenet)", en: "Vercel AI SDK (`generateObject` Structured Output)", zh: "Vercel AI SDK（`generateObject` 结构化输出）" },
    summary: {
      hu: "Kényszeríts 100%-ban séma-validált JSON objektumot bármely LLM-ből a Vercel AI SDK és Zod segítségével.",
      en: "Guarantee schema-validated structured outputs across providers using Vercel AI SDK + Zod.",
      zh: "结合 Vercel AI SDK 与 Zod，跨模型厂商稳定输出严格匹配 Schema 的结构化对象。"
    },
    agenticNote: {
      hu: "A `generateObject({ schema })` egyetlen lépésben összeköti a Zod sémát a modell JSON-módjával és a TypeScript visszatérési típussal!",
      en: "`generateObject({ schema })` binds your Zod schema directly to constrained decoding and TypeScript return inference!",
      zh: "`generateObject({ schema })` 将 Zod Schema 直接绑定到受限解码与 TS 返回类型推断！"
    },
    code: `import { z } from "zod";\nconst AuditSchema = z.object({\n  severity: z.enum(["low", "medium", "high"]),\n  file: z.string(),\n  fixHint: z.string(),\n});\ntype AuditFinding = z.infer<typeof AuditSchema>;\nconst finding: AuditFinding = AuditSchema.parse({ severity: "high", file: "src/api.ts", fixHint: "Add Zod check" });\nconsole.log(\`[\${finding.severity.toUpperCase()}] \${finding.file}: \${finding.fixHint}\`);`,
    steps: [
      { line: 1, state: [{ k: "AuditSchema", v: "ZodObject<severity, file, fixHint>" }], out: [], explain: { hu: "Ez a Zod séma kerül átadásra a `generateObject({ model, schema: AuditSchema, prompt })` hívásnak.", en: "Pass `AuditSchema` directly into `generateObject({ model, schema: AuditSchema, prompt })`.", zh: "将 `AuditSchema` 直接传入 `generateObject({ model, schema: AuditSchema, prompt })`。" } },
      { line: 6, state: [{ k: "AuditFinding", v: "{ severity: \"low\"|\"medium\"|\"high\"; file: string; fixHint: string }" }], out: [], explain: { hu: "Az eredmény `object` mezője automatikusan `AuditFinding` típusú lesz.", en: "The returned `object` is automatically typed as `AuditFinding`.", zh: "返回的 `object` 自动推断为 `AuditFinding` 强类型。" } },
      { line: 8, state: [{ k: "stdout", v: "[HIGH] src/api.ts: Add Zod check" }], out: ["[HIGH] src/api.ts: Add Zod check"], explain: { hu: "Nulla regex-tisztítás, garantált szerkezet!", en: "Zero markdown-fence stripping, guaranteed structure!", zh: "无需正则清洗代码块，结构 100% 保证！" } }
    ],
    quiz: {
      q: { hu: "Miért váltja ki a `generateObject` + Zod a törékeny `JSON.parse(llmText)` mintát?", en: "Why does `generateObject` + Zod replace brittle `JSON.parse(llmText)` parsing?", zh: "为什么 `generateObject` + Zod 能取代脆弱的 `JSON.parse(llmText)`？" },
      opts: [{ hu: "Mert a modell válaszát sémához köti, automatikusan validálja, és pontos TS típust ad vissza", en: "It constrains generation to your schema, validates at runtime, and infers the exact TS type", zh: "它将模型生成约束到 Schema，自动运行时校验并推断精确 TS 类型" }, { hu: "Mert csak szöveget ad vissza", en: "Because it only returns plain text", zh: "因为它只返回纯文本" }, { hu: "Mert kikapcsolja a hálózatot", en: "Disables networking", zh: "关闭网络" }],
      ans: 0,
      exp: { hu: "A strukturált kimenet elengedhetetlen megbízható TypeScript ágens-munkafolyamatokhoz.", en: "Structured output is the foundation of reliable TypeScript agent workflows.", zh: "结构化输出是构建高可靠 TypeScript 智能体工作流的基石。" }
    }
  },
  {
    id: "openai-streaming", num: 39, track: "llm", tier: "free",
    title: { hu: "OpenAI Streaming TypeScriptben (`AsyncIterable`)", en: "OpenAI Streaming in TypeScript (`AsyncIterable`)", zh: "TypeScript 中的 OpenAI 流式输出（`AsyncIterable`）" },
    summary: {
      hu: "Dolgozz fel valós idejű token-folyamokat `for await (const chunk of stream)` ciklussal és `AbortSignal`-lal.",
      en: "Consume real-time token streams cleanly using `for await (const chunk of stream)` and `AbortSignal`.",
      zh: "用 `for await (const chunk of stream)` 与 `AbortSignal` 优雅消费实时 Token 流。"
    },
    agenticNote: {
      hu: "Az `AsyncGenerator<string>` segítségével ugyanazzal a streaming kóddal táplálhatsz CLI terminált, SSE végpontot és WebSocketet!",
      en: "Exposing an `AsyncGenerator<string>` lets one streaming function drive CLI terminals, SSE routes, and WebSockets!",
      zh: "返回 `AsyncGenerator<string>` 可让同一段流式代码同时驱动终端、SSE 接口与 WebSocket！"
    },
    code: `async function* mockTokenStream(): AsyncGenerator<string> {\n  for (const tok of ["Strict ", "TypeScript ", "Streams!"]) {\n    yield tok;\n  }\n}\nlet acc = "";\nfor await (const delta of mockTokenStream()) {\n  acc += delta;\n}\nconsole.log(acc);`,
    steps: [
      { line: 0, state: [{ k: "return", v: "AsyncGenerator<string>" }], out: [], explain: { hu: "Az `async function*` aszinkron token-folyamot állít elő — pontosan így működik az OpenAI SDK stream is.", en: "`async function*` yields tokens lazily — the exact `AsyncIterable` protocol used by the OpenAI SDK.", zh: "`async function*` 按需产出 Token，与 OpenAI SDK 流式协议完全一致。" } },
      { line: 6, state: [{ k: "loop", v: "for await (const delta of stream)" }], out: [], explain: { hu: "A `for await` minden érkező token-darabra azonnal reagál anélkül, hogy megvárná a teljes választ.", en: "`for await` processes each token delta immediately for low time-to-first-token.", zh: "`for await` 逐块消费增量 Token，极大降低首字延迟。" } },
      { line: 9, state: [{ k: "acc", v: "\"Strict TypeScript Streams!\"" }], out: ["Strict TypeScript Streams!"], explain: { hu: "A teljes összefűzött válasz tisztán megérkezett.", en: "All streamed chunks assemble cleanly.", zh: "所有流式分片完整拼接输出。" } }
    ],
    quiz: {
      q: { hu: "Melyik JavaScript/TypeScript ciklus fogyasztja natívan az `AsyncIterable` LLM token streameket?", en: "Which loop syntax natively consumes `AsyncIterable` LLM token streams?", zh: "哪种循环语法原生支持消费 `AsyncIterable` Token 流？" },
      opts: [{ hu: "`for await (const chunk of stream)`", en: "`for await (const chunk of stream)`", zh: "`for await (const chunk of stream)`" }, { hu: "`for (let i in stream)`", en: "`for (let i in stream)`", zh: "`for (let i in stream)`" }, { hu: "`stream.forEach()`", en: "`stream.forEach()`", zh: "`stream.forEach()`" }],
      ans: 0,
      exp: { hu: "A `for await...of` szabványos backpressure-rel és tiszta `break`/`AbortSignal` megszakítással kezeli a streameket.", en: "`for await...of` handles async backpressure and clean early `break` cancellation natively.", zh: "`for await...of` 原生支持异步背压与提前 `break` 取消。" }
    }
  },
  // === WEATHER REPORT CAPSTONE (Lessons 40–45) ===
  {
    id: "weather-slices", num: 40, track: "production", tier: "free",
    title: { hu: "Időjárás 1/6: Readonly tömbök és szeletek", en: "Weather 1/6: Readonly Arrays & Slices", zh: "气象站 1/6：只读数组与切片" },
    summary: {
      hu: "Indítsd el a 6 részes Weather Report projektet: tárold a szenzorokat mutációmentes `readonly` tömbökben és szeletekben.",
      en: "Kick off the 6-part Weather Report capstone using immutable `readonly` arrays and `.slice()` windows.",
      zh: "开启 6 节气象站综合项目：用 `readonly` 数组与 `.slice()` 窗口安全处理传感器读数。"
    },
    agenticNote: {
      hu: "A `.slice()` sosem módosítja az eredeti szenzor-idősort, így több párhuzamos elemző ágens is megoszthatja ugyanazt a tömböt.",
      en: "`.slice()` never mutates the underlying time series, letting concurrent analyst agents share one array safely.",
      zh: "`.slice()` 永不修改原始时序数组，多个分析智能体可安全共享同一份数据。"
    },
    code: `const stations: readonly string[] = ["Hill", "Park", "Lake", "Harbor"];\nconst coreThree = stations.slice(0, 3);\nconsole.log(\`total=\${stations.length} core=\${coreThree.join(",")}\`);`,
    steps: [
      { line: 0, state: [{ k: "stations", v: "readonly string[] (4 items)" }], out: [], explain: { hu: "A `readonly string[]` megvédi az állomáslistát a véletlen `.splice()` vagy `.push()` hívástól.", en: "`readonly string[]` guards the station list against accidental `.splice()` or `.push()`.", zh: "`readonly string[]` 防止误调用 `.splice()` 或 `.push()` 篡改站点列表。" } },
      { line: 1, state: [{ k: "coreThree", v: "[\"Hill\", \"Park\", \"Lake\"]" }], out: [], explain: { hu: "A `.slice(0, 3)` kiemeli az első 3 állomást új tömbbe.", en: "`.slice(0, 3)` extracts the first 3 stations into a clean window.", zh: "`.slice(0, 3)` 提取前 3 个站点构成窗口切片。" } },
      { line: 2, state: [{ k: "stdout", v: "total=4 core=Hill,Park,Lake" }], out: ["total=4 core=Hill,Park,Lake"], explain: { hu: "Az eredeti `stations` változatlan marad.", en: "Original `stations` stays completely untouched.", zh: "原始 `stations` 完整不变。" } }
    ],
    quiz: {
      q: { hu: "Miért jobb a `.slice(0, 3)` a `.splice(0, 3)` helyett?", en: "Why prefer `.slice(0, 3)` over `.splice(0, 3)`?", zh: "为什么推荐使用 `.slice(0, 3)` 而不是 `.splice(0, 3)`？" },
      opts: [{ hu: "A `.slice()` nem módosítja az eredeti tömböt, míg a `.splice()` helyben töröl belőle", en: "`.slice()` is non-mutating, whereas `.splice()` mutates the original array in place", zh: "`.slice()` 不修改原数组，而 `.splice()` 会原地破坏原数组" }, { hu: "A `.splice()` nem működik stringeken", en: "`.splice()` fails on strings", zh: "`.splice()` 不支持字符串" }, { hu: "Ugyanazt csinálják", en: "They are identical", zh: "两者完全一样" }],
      ans: 0,
      exp: { hu: "A `readonly` típus már fordítási időben blokkolja a mutáló `.splice()` hívást!", en: "A `readonly` array type even blocks `.splice()` at compile time!", zh: "`readonly` 数组类型会在编译期直接禁止调用 `.splice()`！" }
    }
  },
  {
    id: "weather-tuples", num: 41, track: "production", tier: "free",
    title: { hu: "Időjárás 2/6: Elnevezett Tuple-ök", en: "Weather 2/6: Named Tuples", zh: "气象站 2/6：具名元组" },
    summary: {
      hu: "Párosítsd az állomás nevét és mért hőmérsékletét olvasható `readonly [station: string, tempC: number | null]` tuple-be.",
      en: "Pair each station name and reading in a labeled `readonly [station: string, tempC: number | null]` tuple.",
      zh: "用具名元组 `readonly [station: string, tempC: number | null]` 将站点名与温度读数配对。"
    },
    agenticNote: {
      hu: "Az elnevezett tuple-ök IDE súgót és tömör JSON tömb-szerializációt adnak egyszerre.",
      en: "Labeled tuples give rich IDE hover docs while serializing cleanly as compact JSON arrays.",
      zh: "具名元组既能在 IDE 中显示字段提示，又能序列化为紧凑的 JSON 数组。"
    },
    code: `type Reading = readonly [station: string, tempC: number | null];\nconst hill: Reading = ["Hill", -7];\nconst [station, tempC] = hill;\nconsole.log(\`\${station}: \${tempC}°C\`);`,
    steps: [
      { line: 0, state: [{ k: "Reading", v: "readonly [station: string, tempC: number | null]" }], out: [], explain: { hu: "A pozíciók elnevezése (`station`, `tempC`) azonnal látszik minden editorban.", en: "Tuple labels (`station`, `tempC`) document each slot right inside the type.", zh: "元组标签（`station`、`tempC`）让每个位置的含义一目了然。" } },
      { line: 2, state: [{ k: "station", v: "\"Hill\"" }, { k: "tempC", v: "-7" }], out: [], explain: { hu: "Destrukturálással típusbiztosan kicsomagoljuk a két mezőt.", en: "Destructuring unpacks both typed elements cleanly.", zh: "通过解构类型安全地取出两个元素。" } },
      { line: 3, state: [{ k: "stdout", v: "Hill: -7°C" }], out: ["Hill: -7°C"], explain: { hu: "Kész a tömör szenzor-rekord!", en: "Compact, self-documenting sensor record ready!", zh: "紧凑且自解释的传感器记录已完成！" } }
    ],
    quiz: {
      q: { hu: "Módosítják-e a tuple címkék (`station:`, `tempC:`) a futásidejű tömb szerkezetét?", en: "Do tuple labels (`station:`, `tempC:`) change the runtime JavaScript array?", zh: "元组标签（`station:`、`tempC:`）会改变运行时的 JS 数组结构吗？" },
      opts: [{ hu: "Nem — tisztán fordítási idejű dokumentáció, futásidőben sima 2 elemű JS tömb marad", en: "No — they are compile-time documentation only; runtime remains a plain 2-element array", zh: "不会——仅在编译期提供提示，运行时仍是普通的二元素数组" }, { hu: "Objektummá alakítja", en: "Converts it to an object", zh: "会转换成对象" }, { hu: "Duplázza a memóriát", en: "Doubles memory", zh: "内存翻倍" }],
      ans: 0,
      exp: { hu: "A címkék zéró futásidejű költséggel növelik az olvashatóságot.", en: "Tuple labels boost readability with zero runtime overhead.", zh: "元组标签零运行时开销且显著提升可读性。" }
    }
  },
  {
    id: "weather-null", num: 42, track: "production", tier: "free",
    title: { hu: "Időjárás 3/6: Hiányzó értékek (`number | null` vs `0°C`)", en: "Weather 3/6: Missing Values (`number | null` vs `0°C`)", zh: "气象站 3/6：缺失值（`number | null` 对比 `0°C`）" },
    summary: {
      hu: "Különböztesd meg szigorúan a valódi `0°C` mérést a kikapcsolt (`null`) szenzortól `strictNullChecks`-szel!",
      en: "Distinguish a real `0°C` measurement from an offline (`null`) sensor with `strictNullChecks`!",
      zh: "借助 `strictNullChecks` 严格区分真实的 `0°C` 读数与离线传感器的 `null`！"
    },
    agenticNote: {
      hu: "A Weather Desk klasszikus hibája: ha a `null`-t `0`-val helyettesíted, fagyhullámban (−7, −2) a kikapcsolt tópart tűnik a legmelegebbnek!",
      en: "The classic Weather Desk bug: coercing `null` to `0` makes an offline lake beat −7°C and −2°C in a cold snap!",
      zh: "气象站经典陷阱：若将 `null` 转为 `0`，在 −7°C 与 −2°C 的寒潮中离线湖畔站竟会成为最暖站！"
    },
    code: `function formatReading(station: string, tempC: number | null): string {\n  if (tempC === null) return \`\${station}: OFFLINE\`;\n  return \`\${station}: \${tempC}°C\`;\n}\nconsole.log(formatReading("Hill", 0));\nconsole.log(formatReading("Lake", null));`,
    steps: [
      { line: 1, state: [{ k: "guard", v: "tempC === null" }], out: [], explain: { hu: "Kifejezetten `=== null`-t vizsgálunk (SOHA nem `if (!tempC)`!), így a `0°C` nem esik ki!", en: "We test `tempC === null` explicitly (NEVER `if (!tempC)`!), so `0°C` is preserved!", zh: "显式判断 `tempC === null`（切忌 `if (!tempC)`），从而完整保留 `0°C`！" } },
      { line: 4, state: [{ k: "Hill", v: "0 (online)" }], out: ["Hill: 0°C"], explain: { hu: "A `0°C` valódi mérésként jelenik meg.", en: "`0°C` renders as a genuine measurement.", zh: "`0°C` 作为真实有效读数显示。" } },
      { line: 5, state: [{ k: "Lake", v: "null (offline)" }], out: ["Hill: 0°C", "Lake: OFFLINE"], explain: { hu: "A kikapcsolt `Lake` szenzor tisztán `OFFLINE` állapotot kap.", en: "The offline `Lake` sensor is unmistakably marked `OFFLINE`.", zh: "离线的 `Lake` 传感器清晰标记为 `OFFLINE`。" } }
    ],
    quiz: {
      q: { hu: "Miért hibás az `if (!tempC) return \"OFFLINE\";` ellenőrzés `tempC: number | null` esetén?", en: "Why is `if (!tempC) return \"OFFLINE\";` buggy for `tempC: number | null`?", zh: "对于 `tempC: number | null`，为什么 `if (!tempC) return \"OFFLINE\";` 是错误写法？" },
      opts: [{ hu: "Mert a `0` falsy érték, így a valódi `0°C`-os mérés tévesen `OFFLINE`-nak látszik!", en: "Because `0` is falsy, so a real `0°C` reading is falsely treated as `OFFLINE`!", zh: "因为 `0` 是假值，会导致真实的 `0°C` 读数被误判为 `OFFLINE`！" }, { hu: "Mert a `null` truthy", en: "Because `null` is truthy", zh: "因为 `null` 是真值" }, { hu: "Mert nem fordul le", en: "Does not compile", zh: "无法编译" }],
      ans: 0,
      exp: { hu: "Mindig használj szigorú `tempC === null` vagy `tempC !== null` vizsgálatot numerikus nullázható értékeknél!", en: "Always use explicit `=== null` / `!== null` checks when `0` is a valid numeric value!", zh: "当 `0` 是有效数值时，务必使用显式的 `=== null` / `!== null` 判断！" }
    }
  },
  {
    id: "weather-classes", num: 43, track: "production", tier: "free",
    title: { hu: "Időjárás 4/6: Osztályok és metódusok", en: "Weather 4/6: Classes & Methods", zh: "气象站 4/6：类与方法" },
    summary: {
      hu: "Csomagold a szenzorállapotot és viselkedést `WeatherStation` osztályba `readonly` mezőkkel és típusos metódusokkal.",
      en: "Encapsulate station telemetry and formatting inside a typed `WeatherStation` class.",
      zh: "用强类型 `WeatherStation` 类封装站点状态、只读属性与格式化方法。"
    },
    agenticNote: {
      hu: "Az enkapszulált osztályok ideálisak hosszú életű erőforrásokhoz (pl. MCP kliens, szenzor-kapcsolat, memóriatár).",
      en: "Typed classes shine for stateful resources like sensor adapters, MCP transports, and memory stores.",
      zh: "强类型类非常适合封装有状态资源，如传感器适配器、MCP 传输层与记忆存储。"
    },
    code: `class WeatherStation {\n  constructor(public readonly name: string, private tempC: number | null) {}\n  isOnline(): boolean { return this.tempC !== null; }\n  summary(): string { return this.tempC === null ? \`\${this.name}: offline\` : \`\${this.name}: \${this.tempC}°C\`; }\n}\nconst park = new WeatherStation("Park", -2);\nconsole.log(park.isOnline(), park.summary());`,
    steps: [
      { line: 1, state: [{ k: "fields", v: "public readonly name, private tempC" }], out: [], explain: { hu: "A konstruktor paraméter-tulajdonságai tömören deklarálják a nyilvános és privát mezőket.", en: "Constructor parameter properties declare `name` and private `tempC` concisely.", zh: "构造函数参数属性简洁地同时声明并初始化公有与私有字段。" } },
      { line: 5, state: [{ k: "park", v: "WeatherStation(\"Park\", -2)" }], out: [], explain: { hu: "Létrejön a `Park` állomás példánya `−2°C` értékkel.", en: "Instantiates the `Park` station at `-2°C`.", zh: "创建读数为 `-2°C` 的 `Park` 站点实例。" } },
      { line: 6, state: [{ k: "stdout", v: "true Park: -2°C" }], out: ["true Park: -2°C"], explain: { hu: "A publikus metódusok védik a belső állapotot.", en: "Public methods expose clean telemetry while keeping internals private.", zh: "公有方法安全暴露状态同时隐藏内部细节。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség a TypeScript `private` és az ES `#field` privát mező között?", en: "What is the difference between TypeScript `private` and ECMAScript `#field`?", zh: "TypeScript 的 `private` 与 ECMAScript 原生 `#field` 有何区别？" },
      opts: [{ hu: "A `private` csak fordítási időben véd, míg a `#field` futásidőben is valódi privát mező", en: "`private` is compile-time only, whereas `#field` enforces hard privacy at runtime too", zh: "`private` 仅在编译期检查，而 `#field` 在运行时也强制硬私有" }, { hu: "Nincs különbség", en: "No difference", zh: "没有区别" }, { hu: "A `#field` nyilvános", en: "`#field` is public", zh: "`#field` 是公有的" }],
      ans: 0,
      exp: { hu: "Biztonsági tokenekhez és API kulcsokhoz használd a `#apiKey` hard-private szintaxist!", en: "Use `#secret` hard-private fields whenever runtime encapsulation matters (e.g., API keys)!", zh: "涉及 API 密钥等敏感字段时，推荐使用运行时硬私有 `#secret`！" }
    }
  },
  {
    id: "weather-sorting", num: 44, track: "production", tier: "free",
    title: { hu: "Időjárás 5/6: Immutábilis rendezés (`.toSorted()`)", en: "Weather 5/6: Immutable Sorting (`.toSorted()`)", zh: "气象站 5/6：不可变排序（`.toSorted()`）" },
    summary: {
      hu: "Rendezd a hőmérsékleteket a bemeneti tömb elrontása nélkül az ES2023 `.toSorted()` metódussal és stabil döntetlen-kezeléssel.",
      en: "Rank station readings immutably with ES2023 `.toSorted()` and numeric comparators.",
      zh: "用 ES2023 `.toSorted()` 与数值比较器安全排序读数，绝不篡改原始数组。"
    },
    agenticNote: {
      hu: "Figyelem: az argumentum nélküli `.sort()` sztringként rendez (`-2 > -7`, de `10 < 2`!). Mindig adj meg `(a, b) => a - b` komparátort!",
      en: "Beware: bare `.sort()` sorts lexicographically (`10` before `2`!). Always pass `(a, b) => a - b`!",
      zh: "注意：无参 `.sort()` 按字典序排（`10` 排在 `2` 前面！），务必传入 `(a, b) => a - b`！"
    },
    code: `const temps = [-7, 18, -2, 0] as const;\nconst ascending = temps.toSorted((a, b) => a - b);\nconsole.log("orig:", temps[0], "warmest:", ascending.at(-1));`,
    steps: [
      { line: 0, state: [{ k: "temps", v: "readonly [-7, 18, -2, 0]" }], out: [], explain: { hu: "Az `as const` tömbön a régi mutáló `.sort()` fordítási hibát adna — a `.toSorted()` viszont működik!", en: "Calling mutating `.sort()` on an `as const` tuple fails `tsc`, whereas `.toSorted()` succeeds!", zh: "在 `as const` 只读数组上调用 `.sort()` 会编译报错，而 `.toSorted()` 完美通过！" } },
      { line: 1, state: [{ k: "ascending", v: "[-7, -2, 0, 18]" }], out: [], explain: { hu: "A `(a, b) => a - b` numerikusan, növekvő sorrendbe rendezi az új tömböt.", en: "`(a, b) => a - b` produces a new numerically sorted ascending array.", zh: "`(a, b) => a - b` 生成全新的升序数值数组。" } },
      { line: 2, state: [{ k: "warmest", v: "18" }], out: ["orig: -7 warmest: 18"], explain: { hu: "Az `.at(-1)` elegánsan visszaadja az utolsó (legmelegebb) elemet.", en: "`.at(-1)` cleanly reads the final (warmest) element.", zh: "`.at(-1)` 优雅读取最后一个（最温暖）元素。" } }
    ],
    quiz: {
      q: { hu: "Mi lesz `[10, 2, -5].toSorted()` eredménye komparátor függvény nélkül?", en: "What does `[10, 2, -5].toSorted()` return WITHOUT a comparator callback?", zh: "不传比较函数直接调用 `[10, 2, -5].toSorted()` 会得到什么？" },
      opts: [{ hu: "`[-5, 10, 2]` — mert sztringként hasonlít (`\"10\" < \"2\"`)!", en: "`[-5, 10, 2]` — because default sorting compares UTF-16 strings (`\"10\" < \"2\"`)!", zh: "`[-5, 10, 2]`——因为默认按字符串排序（`\"10\" < \"2\"`）！" }, { hu: "`[-5, 2, 10]`", en: "`[-5, 2, 10]`", zh: "`[-5, 2, 10]`" }, { hu: "`[10, 2, -5]`", en: "`[10, 2, -5]`", zh: "`[10, 2, -5]`" }],
      ans: 0,
      exp: { hu: "Számok rendezéséhez JavaScriptben és TypeScriptben mindig kötelező a `(a, b) => a - b` komparátor!", en: "Always pass `(a, b) => a - b` when sorting numbers in JS/TS!", zh: "在 JS/TS 中对数字排序必须显式传入 `(a, b) => a - b`！" }
    }
  },
  {
    id: "weather-report", num: 45, track: "production", tier: "free",
    title: { hu: "Időjárás 6/6: A teljes Weather Report felépítése", en: "Weather 6/6: Build the Weather Report", zh: "气象站 6/6：构建完整气象报告" },
    summary: {
      hu: "Rakd össze a teljes, fagyhullám- és kimaradás-biztos Weather Report motort `readonly` tuple-ökkel, `number | null` szűréssel és `.toSorted()`-dal!",
      en: "Assemble the complete cold-snap & outage-proof Weather Report engine with labeled tuples, `number | null` narrowing, and `.toSorted()`!",
      zh: "综合具名元组、`number | null` 收窄与 `.toSorted()`，打造抗寒潮与断网的完整气象报告引擎！"
    },
    agenticNote: {
      hu: "Próbáld ki a Játékterem **Weather Desk Lab** fülén élő csúszkákkal, vagy léptesd végig itt a fagyhullám-forgatókönyvet!",
      en: "Test every edge case interactively in the Arcade's **Weather Desk Lab**, or step through the cold snap right here!",
      zh: "前往互动实验室的 **气象站模拟** 拖动滑块测试全部边界条件，或在此逐行单步调试！"
    },
    code: `type Reading = readonly [station: string, tempC: number | null];\nfunction warmest(readings: readonly Reading[]): readonly [string, number] | null {\n  const online = readings.filter((r): r is readonly [string, number] => r[1] !== null);\n  return online.toSorted((a, b) => a[1] - b[1]).at(-1) ?? null;\n}\nconst report = warmest([["Hill", -7], ["Park", -2], ["Lake", null]]);\nconsole.log(report ? \`Warmest: \${report[0]} (\${report[1]}°C)\` : "All sensors offline");`,
    steps: [
      { line: 2, state: [{ k: "online", v: "[[\"Hill\", -7], [\"Park\", -2]]" }, { k: "Lake", v: "filtered (null)" }], out: [], explain: { hu: "A típus-predikátum kiszűri az offline `Lake (null)` állomást — így nem keveredik össze a `0°C`-kal!", en: "The type predicate drops offline `Lake (null)` cleanly so it can never masquerade as `0°C`!", zh: "类型谓词安全过滤掉离线的 `Lake (null)`，绝不会伪装成 `0°C`！" } },
      { line: 3, state: [{ k: "sorted", v: "[[\"Hill\", -7], [\"Park\", -2]]" }, { k: "winner", v: "[\"Park\", -2]" }], out: [], explain: { hu: "A `.toSorted()` immutábilisan rendez, az `.at(-1) ?? null` pedig kezeli a teljes kimaradást is.", en: "`.toSorted()` ranks immutably and `.at(-1) ?? null` handles total sensor outages safely.", zh: "`.toSorted()` 不可变升序排列，`.at(-1) ?? null` 同时优雅兜底全站离线场景。" } },
      { line: 6, state: [{ k: "report", v: "[\"Park\", -2]" }], out: ["Warmest: Park (-2°C)"], explain: { hu: "A Park (−2°C) nyer — pontos, null-biztos, mellékhatás-mentes TypeScript!", en: "Park (-2°C) wins cleanly — strict, null-safe, immutable TypeScript!", zh: "公园站（-2°C）胜出——严格、空值安全、零副作用的 TypeScript！" } }
    ],
    quiz: {
      q: { hu: "Mit ad vissza a `warmest([[\"Hill\", null], [\"Park\", null]])` hívás?", en: "What does `warmest([[\"Hill\", null], [\"Park\", null]])` return?", zh: "当所有站点均离线时，`warmest([[\"Hill\", null], [\"Park\", null]])` 返回什么？" },
      opts: [{ hu: "`null` (tisztán kezelve `undefined` összeomlás nélkül)", en: "`null` (handled cleanly without crashing on `undefined`)", zh: "`null`（优雅返回，无 `undefined` 崩溃）" }, { hu: "`[\"Hill\", 0]`", en: "`[\"Hill\", 0]`", zh: "`[\"Hill\", 0]`" }, { hu: "`NaN`", en: "`NaN`", zh: "`NaN`" }],
      ans: 0,
      exp: { hu: "Az üres `online` tömbön `.at(-1)` eredménye `undefined`, amit a `?? null` kiszámíthatóan `null`-lá alakít.", en: "On an empty `online` array, `.at(-1)` is `undefined`, which `?? null` normalizes cleanly.", zh: "空数组上 `.at(-1)` 为 `undefined`，经 `?? null` 规范化为 `null`。" }
    }
  },
  // === TRACK 6: AGENTIC TYPESCRIPT SYSTEMS (Lessons 46–51) ===
  {
    id: "agentic-react-zod", num: 46, track: "agentic", tier: "free",
    title: { hu: "ReAct & Zod Tool-Calling Ciklus", en: "ReAct & Zod Tool-Calling Loop", zh: "ReAct 与 Zod 工具调用循环" },
    summary: {
      hu: "Építs korlátozott lépésszámú ReAct (Reason → Act → Observe) hurkot Zod-validált TypeScript eszköz-regiszterrel.",
      en: "Build a bounded ReAct (Reason → Act → Observe) loop backed by a Zod-validated TypeScript tool registry.",
      zh: "构建带步数上限的 ReAct（思考 → 执行 → 观察）循环与 Zod 校验工具注册表。"
    },
    agenticNote: {
      hu: "Mindig korlátozd a `maxSteps` számát (pl. 6), hogy egy elakadt modell sose égessen el végtelen API tokent!",
      en: "Always enforce a hard `maxSteps` cap so a stuck model can never burn infinite API tokens!",
      zh: "务必设置硬性 `maxSteps` 上限，防止模型陷入死循环烧光 API 预算！"
    },
    code: `type Step = { kind: "tool"; name: "tsc" | "read"; arg: string } | { kind: "final"; answer: string };\nfunction runLoop(plan: Step[], maxSteps = 4): string {\n  for (let i = 0; i < Math.min(plan.length, maxSteps); i++) {\n    const step = plan[i];\n    if (!step) break;\n    if (step.kind === "final") return step.answer;\n    console.log(\`[step \${i + 1}] exec \${step.name}(\${step.arg})\`);\n  }\n  return "MAX_STEPS_REACHED";\n}\nconsole.log(runLoop([{ kind: "tool", name: "tsc", arg: "--noEmit" }, { kind: "final", answer: "PASS" }]));`,
    steps: [
      { line: 0, state: [{ k: "Step", v: "discriminated union (tool | final)" }], out: [], explain: { hu: "Az ágens minden lépése szigorúan vagy egy típusos eszköz-hívás, vagy a végső válasz.", en: "Every reasoning turn is strictly either a typed tool call or a terminal final answer.", zh: "智能体的每一步推理都严格属于工具调用或最终结论两种分支之一。" } },
      { line: 6, state: [{ k: "step 1", v: "exec tsc(--noEmit)" }], out: ["[step 1] exec tsc(--noEmit)"], explain: { hu: "Az eszköz futása naplózásra kerül, majd a megfigyelés visszakerül a hurokba.", en: "Tool execution runs deterministically and feeds its observation back into the loop.", zh: "工具确定性执行并将观察结果反馈给下一轮循环。" } },
      { line: 10, state: [{ k: "final", v: "PASS" }], out: ["[step 1] exec tsc(--noEmit)", "PASS"], explain: { hu: "A `final` lépés tisztán lezárja a ciklust a `maxSteps` kereten belül.", en: "The `final` action terminates cleanly well inside `maxSteps`.", zh: "`final` 分支在步数预算内优雅结束循环。" } }
    ],
    quiz: {
      q: { hu: "Miért kötelező a `maxSteps` felső korlát minden autonóm ReAct hurokban?", en: "Why is a `maxSteps` budget mandatory in every autonomous ReAct loop?", zh: "为什么每个自主 ReAct 循环都必须强制配置 `maxSteps` 上限？" },
      opts: [{ hu: "Megakadályozza a végtelen ciklusokat és a kontrollálatlan token-költséget hibás tool-válasz esetén", en: "Prevents infinite loops and runaway API token spend when a tool keeps failing", zh: "防止工具持续报错时陷入死循环并导致 Token 费用失控" }, { hu: "Gyorsítja a JSON parse-t", en: "Speeds up JSON parsing", zh: "加快 JSON 解析" }, { hu: "A TypeScript fordító kötelezi ki", en: "Required by tsc syntax", zh: "tsc 语法强制要求" }],
      ans: 0,
      exp: { hu: "A korlátozott lépésszám és időkeret minden produkciós ágens alapvető biztonsági öve.", en: "Bounded step and time budgets are the fundamental seatbelt of every production agent.", zh: "步数与时间预算是所有生产级智能体的基本安全带。" }
    }
  },
  {
    id: "agentic-mcp-server", num: 47, track: "agentic", tier: "free",
    title: { hu: "Saját MCP Szerver (`@modelcontextprotocol/sdk`)", en: "Building an MCP Server (`@modelcontextprotocol/sdk`)", zh: "构建 MCP 服务器（`@modelcontextprotocol/sdk`）" },
    summary: {
      hu: "Regisztrálj típusbiztos MCP eszközöket Zod input sémával és Stdio transzporttal Antigravity, Claude és Cursor számára.",
      en: "Register typed MCP tools with Zod input schemas over Stdio transport for Antigravity, Claude, and Cursor.",
      zh: "用官方 MCP SDK + Zod 注册强类型工具，并通过 Stdio 接入 Antigravity、Claude 与 Cursor。"
    },
    agenticNote: {
      hu: "Fontos stdio MCP szabály: SOHA ne írj `console.log()`-ot stdout-ra egy stdio MCP szerverben — naplózásra mindig `console.error()` (stderr) kell!",
      en: "Golden stdio MCP rule: NEVER write debug logs to `stdout` (`console.log`) — always log to `stderr` (`console.error`)!",
      zh: "Stdio MCP 黄金法则：切勿用 `console.log` 向 `stdout` 打印调试日志（会破坏 JSON-RPC），请一律用 `console.error`！"
    },
    code: `// @modelcontextprotocol/sdk pattern\nconst toolRegistry = {\n  check_weather: {\n    input: { station: "Hill" as "Hill" | "Park" | "Lake" },\n    run: ({ station }: { station: string }) => ({\n      content: [{ type: "text" as const, text: \`\${station}: 21C\` }],\n    }),\n  },\n};\nconst res = toolRegistry.check_weather.run({ station: "Hill" });\nconsole.error("[mcp-stderr] served:", res.content[0]?.text);`,
    steps: [
      { line: 2, state: [{ k: "tool", v: "check_weather" }], out: [], explain: { hu: "Minden MCP eszköznek egyedi neve, Zod input sémája és strukturált `content` válasza van.", en: "Each MCP tool defines a name, Zod input schema, and structured `content` response array.", zh: "每个 MCP 工具都包含名称、Zod 参数 Schema 与结构化 `content` 响应。" } },
      { line: 9, state: [{ k: "call", v: "tools/call check_weather" }], out: [], explain: { hu: "A kliens JSON-RPC kérése validálás után hívja a handlert.", en: "Validated JSON-RPC arguments invoke the typed handler cleanly.", zh: "经校验的 JSON-RPC 参数安全调用强类型处理函数。" } },
      { line: 10, state: [{ k: "stderr", v: "stdout kept clean for JSON-RPC" }], out: ["[mcp-stderr] served: Hill: 21C"], explain: { hu: "A `console.error` a `stderr`-re naplóz, így a `stdout` JSON-RPC csatorna tiszta marad.", en: "`console.error` writes diagnostics to `stderr`, keeping the `stdout` JSON-RPC pipe clean.", zh: "`console.error` 仅写入 `stderr`，确保 `stdout` 的 JSON-RPC 协议帧不被污染。" } }
    ],
    quiz: {
      q: { hu: "Miért rontja el a `console.log(\"debug\")` egy `StdioServerTransport` MCP szerver működését?", en: "Why does `console.log(\"debug\")` break a `StdioServerTransport` MCP server?", zh: "为什么 `console.log(\"debug\")` 会破坏基于 `StdioServerTransport` 的 MCP 服务器？" },
      opts: [{ hu: "Mert a `stdout` kizárólag JSON-RPC üzenetekre van fenntartva; debug loghoz `console.error` (`stderr`) kell", en: "Because `stdout` is reserved exclusively for JSON-RPC frames; logs must go to `stderr` (`console.error`)", zh: "因为 `stdout` 专用于传输 JSON-RPC 协议帧，日志必须输出到 `stderr`" }, { hu: "Mert a Node letiltja a `console.log`-ot", en: "Node disables `console.log`", zh: "Node 禁用了 `console.log`" }, { hu: "Mert túl lassú", en: "Too slow", zh: "速度太慢" }],
      ans: 0,
      exp: { hu: "A tiszta `stdout` csatorna a leggyakoribb buktatón való túllépés kulcsa saját MCP szerver írásakor!", en: "Keeping `stdout` strictly JSON-RPC is the #1 rule for reliable stdio MCP servers!", zh: "保持 `stdout` 纯净仅输出 JSON-RPC 是编写稳定 stdio MCP 服务器的第一法则！" }
    }
  },
  {
    id: "agentic-abort-queues", num: 48, track: "agentic", tier: "free",
    title: { hu: "Többágensű Async Queue & `AbortController` kvóták", en: "Multi-Agent Async Queues & `AbortController` Budgets", zh: "多智能体异步队列与 `AbortController` 预算" },
    summary: {
      hu: "Koordinálj párhuzamos alágenseket közös `AbortSignal.timeout()` kerettel és `Promise.allSettled` összesítéssel.",
      en: "Coordinate concurrent sub-agents with shared `AbortSignal.timeout()` budgets and `Promise.allSettled`.",
      zh: "用共享 `AbortSignal.timeout()` 预算与 `Promise.allSettled` 协调多智能体并发执行。"
    },
    agenticNote: {
      hu: "Az `AbortSignal.any([userSignal, AbortSignal.timeout(5000)])` egyszerre támogat felhasználói megszakítást és kemény SLA időkorlátot!",
      en: "`AbortSignal.any([userSignal, AbortSignal.timeout(5000)])` combines manual cancel and hard SLA timeouts!",
      zh: "`AbortSignal.any([userSignal, AbortSignal.timeout(5000)])` 同时支持手动取消与硬超时 SLA！"
    },
    code: `async function worker(id: string, signal: AbortSignal): Promise<string> {\n  if (signal.aborted) throw new Error("aborted");\n  return \`\${id}:ok\`;\n}\nconst ctrl = new AbortController();\nconst results = await Promise.allSettled([\n  worker("lint-agent", ctrl.signal),\n  worker("test-agent", ctrl.signal),\n]);\nconsole.log(results.map((r) => (r.status === "fulfilled" ? r.value : "err")).join(" | "));`,
    steps: [
      { line: 4, state: [{ k: "ctrl", v: "AbortController (shared budget)" }], out: [], explain: { hu: "Egyetlen `AbortController` jelzi az összes alágensnek, ha lejár az idő vagy megszakítja a felhasználó.", en: "One `AbortController` propagates cancellation across every spawned sub-agent.", zh: "一个 `AbortController` 将取消信号统一传播给所有并发子智能体。" } },
      { line: 5, state: [{ k: "settled", v: "2 fulfilled" }], out: [], explain: { hu: "A `Promise.allSettled` minden alágens eredményét megőrzi akkor is, ha egyikük hibázik.", en: "`Promise.allSettled` collects every worker result even if one fails or aborts.", zh: "`Promise.allSettled` 即使个别子任务失败也能保留其余结果。" } },
      { line: 9, state: [{ k: "stdout", v: "lint-agent:ok | test-agent:ok" }], out: ["lint-agent:ok | test-agent:ok"], explain: { hu: "Mindkét alágens tisztán, erőforrás-szivárgás nélkül lefutott.", en: "Both sub-agents completed cleanly with zero resource leaks.", zh: "两个子智能体顺利完成，零资源泄漏。" } }
    ],
    quiz: {
      q: { hu: "Mire jó az `AbortSignal.any([sigA, sigB])`?", en: "What does `AbortSignal.any([sigA, sigB])` do?", zh: "`AbortSignal.any([sigA, sigB])` 的作用是什么？" },
      opts: [{ hu: "Kombinált jelet ad, amely megszakad, amint bármelyik bemeneti jel (pl. felhasználói stop vagy timeout) aktiválódik", en: "Creates a composite signal that aborts as soon as ANY input signal triggers", zh: "合成一个组合信号，只要任意输入信号（如手动停止或超时）触发即立刻中止" }, { hu: "Megvárja, míg mindkettő lejár", en: "Waits for both", zh: "等待全部触发" }, { hu: "Letiltja a timeoutot", en: "Disables timeouts", zh: "禁用超时" }],
      ans: 0,
      exp: { hu: "Ideális minta a felhasználói „Stop” gomb és a szerveroldali időkorlát egyesítésére.", en: "Ideal for combining a user cancel button with a hard server timeout budget.", zh: "非常适合将用户“停止”按钮与服务端超时预算合二为一。" }
    }
  },
  {
    id: "agentic-tsc-loop", num: 49, track: "agentic", tier: "free",
    title: { hu: "Fordító-vezérelt Önjavítás (`tsc --noEmit` + Vitest)", en: "Compiler-in-the-Loop (`tsc --noEmit` + Vitest)", zh: "编译器闭环自修复（`tsc --noEmit` + Vitest）" },
    summary: {
      hu: "Köss vissza determinisztikus `tsc --noEmit` és Vitest visszajelzéseket egy önjavító kódoló ágens hurokba.",
      en: "Wire deterministic `tsc --noEmit` diagnostics and Vitest assertions into an autonomous self-healing coding agent.",
      zh: "将确定性的 `tsc --noEmit` 诊断与 Vitest 断言接入自主编码智能体的自修复闭环。"
    },
    agenticNote: {
      hu: "A `tsc --noEmit --pretty false` pontos `file.ts(line,col): error TS2322` sorokat ad — ez a legjobb kontextus az ágens önjavításához!",
      en: "`tsc --noEmit --pretty false` outputs crisp `file.ts(line,col): error TS2322` lines — the gold standard for agent repair!",
      zh: "`tsc --noEmit --pretty false` 输出精确的 `file.ts(line,col): error TS2322`，是智能体自修复的黄金反馈！"
    },
    code: `type Gate = { name: "tsc" | "vitest"; passed: boolean; error?: string };\nconst gates: Gate[] = [\n  { name: "tsc", passed: true },\n  { name: "vitest", passed: true },\n];\nconst allGreen = gates.every((g) => g.passed);\nconsole.log(allGreen ? "SELF_HEAL_COMPLETE ✓" : "RETRY_WITH_DIAGNOSTICS");`,
    steps: [
      { line: 1, state: [{ k: "gate 1", v: "tsc --noEmit ✓" }], out: [], explain: { hu: "Először mindig a `tsc --noEmit` fut: ha típus-hiba van, felesleges elindítani a teszteket.", en: "`tsc --noEmit` always runs first — fail fast on type errors before executing tests.", zh: "总是优先运行 `tsc --noEmit`：若有类型错误无需启动测试即可快速失败。" } },
      { line: 3, state: [{ k: "gate 2", v: "vitest run ✓" }], out: [], explain: { hu: "Zöld típusok után a Vitest ellenőrzi a futásidejű viselkedést.", en: "Once types pass, Vitest verifies runtime behavior and regressions.", zh: "类型检查通过后，Vitest 验证运行时逻辑与回归。" } },
      { line: 6, state: [{ k: "status", v: "SELF_HEAL_COMPLETE ✓" }], out: ["SELF_HEAL_COMPLETE ✓"], explain: { hu: "Az ágens csak akkor jelenti késznek a feladatot, ha mindkét kapu zöld!", en: "The agent only reports done once every deterministic gate passes!", zh: "只有全部确定性门禁通过后，智能体才宣告任务完成！" } }
    ],
    quiz: {
      q: { hu: "Mit TILOS tennie egy önjavító kódoló ágensnek a `tsc` hibák „eltüntetésére”?", en: "What must a self-healing coding agent NEVER do to silence `tsc` errors?", zh: "自修复编码智能体绝不允许用什么手段“消除” `tsc` 报错？" },
      opts: [{ hu: "`@ts-ignore` vagy `as any` beszúrása a valódi típushiba kijavítása helyett", en: "Inserting `@ts-ignore` or `as any` instead of fixing the actual type bug", zh: "插入 `@ts-ignore` 或 `as any` 掩盖错误，而不是修复真正的类型缺陷" }, { hu: "Narrowing vagy Zod séma hozzáadása", en: "Adding narrowing or Zod validation", zh: "补充类型收窄或 Zod 校验" }, { hu: "Egységteszt írása", en: "Writing unit tests", zh: "编写单元测试" }],
      ans: 0,
      exp: { hu: "Rögzítsd az `AGENTS.md`-ben: tilos a `@ts-ignore` és az `as any`!", en: "Put an explicit ban on `@ts-ignore` and `as any` in your `AGENTS.md`!", zh: "务必在 `AGENTS.md` 中明确禁止 `@ts-ignore` 与 `as any`！" }
    }
  },
  {
    id: "agentic-local-rag", num: 50, track: "agentic", tier: "pro",
    title: { hu: "Helyi Vektor RAG & Koszinusz Memória TS-ben", en: "Local Vector RAG & Cosine Memory in TS", zh: "TypeScript 本地向量 RAG 与余弦记忆" },
    summary: {
      hu: "Építs zéró-infrastruktúrás `Float32Array` koszinusz-hasonlósági keresőt és forrás-hivatkozott RAG kontextust (Pro Lab).",
      en: "Build a zero-infra `Float32Array` cosine similarity retriever and citation-preserving RAG memory (Pro Lab).",
      zh: "用紧凑 `Float32Array` 实现零外部依赖的余弦相似度检索与带引用 RAG 记忆（Pro 实验）。"
    },
    agenticNote: {
      hu: "A `Float32Array` 4 bájton tárol egy dimenziót (fele akkora, mint a 64-bites JS `number[]`), és kiválóan gyorsítótárazható lokális ágens memóriához.",
      en: "`Float32Array` uses 4 bytes per dimension (half of JS `number[]`), making local in-process RAG blazingly fast.",
      zh: "`Float32Array` 每维仅占 4 字节（比普通 `number[]` 省一半内存），让本地进程内 RAG 飞快。"
    },
    code: `function cosine(a: Float32Array, b: Float32Array): number {\n  let dot = 0, na = 0, nb = 0;\n  for (let i = 0; i < a.length; i++) {\n    const x = a[i] ?? 0, y = b[i] ?? 0;\n    dot += x * y; na += x * x; nb += y * y;\n  }\n  return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);\n}\nconst score = cosine(new Float32Array([1, 0.5]), new Float32Array([0.9, 0.45]));\nconsole.log("cosine:", score.toFixed(4));`,
    steps: [
      { line: 0, state: [{ k: "vectors", v: "Float32Array (packed 32-bit)" }], out: [], explain: { hu: "A `Float32Array` folytonos memóriapufferben tárolja az embedding vektorokat.", en: "`Float32Array` stores embedding vectors contiguously in typed memory.", zh: "`Float32Array` 在连续类型化内存中紧凑存储向量。" } },
      { line: 4, state: [{ k: "dot / norms", v: "accumulated safely with ?? 0" }], out: [], explain: { hu: "A `?? 0` teljesíti a `noUncheckedIndexedAccess` szigorú szabályát is.", en: "`?? 0` keeps the tight loop compliant with `noUncheckedIndexedAccess`.", zh: "`?? 0` 让紧致循环完全兼容 `noUncheckedIndexedAccess` 严格规则。" } },
      { line: 9, state: [{ k: "score", v: "1.0000" }], out: ["cosine: 1.0000"], explain: { hu: "Az azonos irányú vektorok pontosan 1.0000 hasonlóságot adnak.", en: "Collinear vectors yield exact cosine similarity 1.0000.", zh: "同向向量得到精确余弦相似度 1.0000。" } }
    ],
    quiz: {
      q: { hu: "Miért előnyös a `Float32Array` nagy embedding vektorok tárolásához sima `number[]` helyett?", en: "Why prefer `Float32Array` over plain `number[]` for storing embeddings?", zh: "为什么存储向量嵌入时推荐用 `Float32Array` 而不是普通 `number[]`？" },
      opts: [{ hu: "Folytonos, kompakt 32 bites memória-elrendezés — kisebb RAM és gyorsabb dot-product ciklus", en: "Contiguous 32-bit memory layout with half the footprint and faster tight dot-product loops", zh: "连续紧凑的 32 位内存布局，内存减半且点积循环更快" }, { hu: "Csak szöveget tárol", en: "Stores text only", zh: "只存文本" }, { hu: "Automatikusan hívja az OpenAI-t", en: "Calls OpenAI automatically", zh: "自动调用 OpenAI" }],
      ans: 0,
      exp: { hu: "10 000 db 1536 dimenziós vektor kb. 60 MB `Float32Array`-ben — egyetlen Node folyamatban is könnyedén elfér!", en: "10,000 × 1536-dim embeddings fit in ~60 MB of `Float32Array`, easily searchable in-process!", zh: "1 万条 1536 维向量在 `Float32Array` 中仅占约 60 MB，单进程即可极速检索！" }
    }
  },
  {
    id: "agentic-vm-sandbox", num: 51, track: "agentic", tier: "pro",
    title: { hu: "Sandboxed VM / WebContainer Tool Futtatás", en: "Sandboxed VM / WebContainer Tool Execution", zh: "沙箱 VM / WebContainer 工具执行" },
    summary: {
      hu: "Futtass ágens által írt kód-kifejezéseket izolált kontextusban, tiltott `eval`-lal és kemény CPU időkorláttal (Pro Lab).",
      en: "Execute agent-generated snippets inside a restricted context with disabled codegen and hard CPU timeouts (Pro Lab).",
      zh: "在禁用动态代码生成与强制 CPU 超时的隔离上下文中安全运行智能体脚本（Pro 实验）。"
    },
    agenticNote: {
      hu: "A `node:vm` jó gyors kiértékeléshez, de ellenséges/multi-tenant kódhoz mindig használj WebContainert, V8 Isolate-ot vagy microVM-et!",
      en: "`node:vm` is great for trusted expression helpers, while untrusted multi-tenant code belongs in V8 Isolates, WebContainers, or microVMs!",
      zh: "`node:vm` 适合轻量受控求值，而多租户不可信代码务必隔离在 V8 Isolate、WebContainer 或 microVM 中！"
    },
    code: `type SandboxPolicy = { allowFs: false; allowNet: false; timeoutMs: number; allowlist: readonly string[] };\nconst policy: SandboxPolicy = { allowFs: false, allowNet: false, timeoutMs: 150, allowlist: ["Math", "log"] };\nconsole.log(\`sandbox timeout=\${policy.timeoutMs}ms caps=\${policy.allowlist.join(",")}\`);`,
    steps: [
      { line: 0, state: [{ k: "policy", v: "allowFs: false, allowNet: false" }], out: [], explain: { hu: "A típus-szintű `false` literálok kizárják, hogy bárki véletlenül fájl- vagy hálózati jogot adjon a sandboxnak!", en: "Literal `false` types make granting `fs` or `net` access to the sandbox a compile error!", zh: "字面量 `false` 类型在编译期就禁止给沙箱误授文件或网络权限！" } },
      { line: 2, state: [{ k: "stdout", v: "sandbox timeout=150ms caps=Math,log" }], out: ["sandbox timeout=150ms caps=Math,log"], explain: { hu: "Minimális jogosultság (least-privilege) + 150ms kemény CPU korlát.", en: "Least-privilege capability allowlist + hard 150ms CPU cap.", zh: "最小权限白名单 + 150ms 硬超时保护。" } }
    ],
    quiz: {
      q: { hu: "Miért nem elég önmagában a `node:vm` ellenséges, multi-tenant kód izolálására?", en: "Why is `node:vm` alone NOT a security boundary for hostile multi-tenant code?", zh: "为什么单靠 `node:vm` 不足以作为多租户恶意代码的安全边界？" },
      opts: [{ hu: "Mert a Node dokumentációja szerint is ugyanabban a folyamatban fut; valódi izolációhoz V8 Isolate, WebContainer vagy konténer/microVM kell", en: "Node's docs explicitly warn `node:vm` is not a security sandbox; use V8 Isolates, WebContainers, or microVMs", zh: "Node 官方文档明确指出 `node:vm` 非安全沙箱，需用 V8 Isolate、WebContainer 或微虚拟机" }, { hu: "Mert nem támogatja a számokat", en: "No number support", zh: "不支持数字" }, { hu: "Mert csak CSS-t futtat", en: "Only runs CSS", zh: "只运行 CSS" }],
      ans: 0,
      exp: { hu: "Mindig válaszd meg a fenyegetési modellnek megfelelő izolációs szintet (VM vs Isolate vs microVM)!", en: "Always match isolation depth (VM vs V8 Isolate vs microVM) to your threat model!", zh: "务必按威胁模型选择匹配的隔离深度（VM vs Isolate vs microVM）！" }
    }
  },
  // === TRACK 7: INDUSTRIAL PRO EXTENSIONS (Lessons 52–54) ===
  {
    id: "ext-trpc-openapi", num: 52, track: "extensions", tier: "pro",
    title: { hu: "Végponttól végpontig típusbiztonság (tRPC / OpenAPI)", en: "End-to-End Type Safety (tRPC / OpenAPI)", zh: "端到端类型安全（tRPC / OpenAPI）" },
    summary: {
      hu: "Ossz meg API szerződéseket backend és frontend között kézi duplikáció nélkül tRPC routerrel vagy OpenAPI generálással (Pro Lab).",
      en: "Share API contracts seamlessly between server and client using tRPC routers or generated OpenAPI types (Pro Lab).",
      zh: "用 tRPC 路由或 OpenAPI 类型生成在前后端间零重复共享 API 契约（Pro 实验）。"
    },
    agenticNote: {
      hu: "Amikor egy ágens megváltoztat egy backend mezőt, a teljes full-stack monorepóban `tsc --noEmit` azonnal jelzi az összes érintett UI hívást!",
      en: "When an agent renames a backend field, `tsc --noEmit` immediately flags every affected frontend caller across the monorepo!",
      zh: "当智能体重命名后端字段时，`tsc --noEmit` 会瞬间标出整个 Monorepo 中受影响的前端调用处！"
    },
    code: `type AppRouter = {\n  "weather.latest": { input: { station: "Hill" | "Park" }; output: { tempC: number | null } };\n};\nasync function rpc<K extends keyof AppRouter>(proc: K, input: AppRouter[K]["input"]): Promise<AppRouter[K]["output"]> {\n  console.log(\`RPC \${proc} ->\`, JSON.stringify(input));\n  return { tempC: 21 };\n}\nconst res = await rpc("weather.latest", { station: "Hill" });\nconsole.log("tempC:", res.tempC);`,
    steps: [
      { line: 0, state: [{ k: "AppRouter", v: "shared server-client type contract" }], out: [], explain: { hu: "Az `AppRouter` típusa `import type`-pal kerül át a frontendre — 0 bájt futásidejű szerverkód!", en: "Export `type AppRouter` to the client via `import type` — 0 bytes of server bundle leaked!", zh: "通过 `import type` 将 `AppRouter` 导出给前端——零字节服务端代码泄漏！" } },
      { line: 3, state: [{ k: "rpc<K>", v: "links input & output via AppRouter[K]" }], out: [], explain: { hu: "A generikus `K extends keyof AppRouter` összeköti az útvonalat, bemenetet és visszatérési típust.", en: "`K extends keyof AppRouter` binds procedure name, input args, and output shape together.", zh: "`K extends keyof AppRouter` 将接口名、入参与出参类型牢牢绑定。" } },
      { line: 8, state: [{ k: "res", v: "{ tempC: number | null }" }], out: ['RPC weather.latest -> {"station":"Hill"}', "tempC: 21"], explain: { hu: "Teljes végponttól végpontig típusbiztonság kódkiegészítéssel!", en: "Full end-to-end type safety with instant IDE autocomplete!", zh: "完整的端到端类型安全与即时 IDE 自动补全！" } }
    ],
    quiz: {
      q: { hu: "Mikor érdemes OpenAPI-t választani tRPC helyett?", en: "When should you choose OpenAPI schema generation over tRPC?", zh: "什么时候应该选择 OpenAPI 类型生成而不是 tRPC？" },
      opts: [{ hu: "Ha publikus API-t vagy többnyelvű (Rust/Python/Swift) klienseket is kiszolgálsz; tRPC pedig TS monorepókban ragyog", en: "When serving public APIs or polyglot (Rust/Python/Swift) clients; tRPC shines in TS monorepos", zh: "需对外公开 API 或支持多语言客户端时选 OpenAPI；纯 TS Monorepo 则首选 tRPC" }, { hu: "Soha", en: "Never", zh: "从不" }, { hu: "OpenAPI nem támogat JSON-t", en: "OpenAPI lacks JSON", zh: "OpenAPI 不支持 JSON" }],
      ans: 0,
      exp: { hu: "Mindkét minta kiküszöböli a kézi kliens-típus karbantartást — a választást a kliensek nyelve dönti el.", en: "Both eliminate manual DTO drift; choose based on whether your consumers are TS-only or polyglot.", zh: "两种方案都能消除手写 DTO 漂移，按消费端语言生态选择即可。" }
    }
  },
  {
    id: "ext-state-machines", num: 53, track: "extensions", tier: "pro",
    title: { hu: "Típusszintű Állapotgépek", en: "Type-Level State Machines", zh: "类型级状态机" },
    summary: {
      hu: "Tedd lehetetlenné az érvénytelen állapotátmeneteket (pl. publikálás jóváhagyás nélkül) diszkriminált típusokkal (Pro Lab).",
      en: "Make illegal state transitions unrepresentable (e.g. deploying before approval) using typed state machines (Pro Lab).",
      zh: "用强类型状态机让非法状态转换（如未经审批直接发布）在编译期根本无法表达（Pro 实验）。"
    },
    agenticNote: {
      hu: "Típusszintű állapotgéppel a fordító bizonyítja, hogy az ágens csak `Verified` állapotból léphet `Published` állapotba!",
      en: "With a typed state machine, `tsc` proves an agent can only transition to `Published` from a `Verified` state!",
      zh: "通过类型级状态机，编译器直接证明智能体只能从 `Verified` 状态流转到 `Published`！"
    },
    code: `type Draft = { state: "draft"; diff: string };\ntype Verified = { state: "verified"; diff: string; checksPassed: true };\ntype Published = { state: "published"; prUrl: string };\nfunction verify(d: Draft): Verified { return { state: "verified", diff: d.diff, checksPassed: true }; }\nfunction publish(v: Verified): Published { return { state: "published", prUrl: "https://github.com/pr/42" }; }\nconst pr = publish(verify({ state: "draft", diff: "+strict" }));\nconsole.log(pr.state, pr.prUrl);`,
    steps: [
      { line: 3, state: [{ k: "verify", v: "Draft -> Verified" }], out: [], explain: { hu: "A `verify` függvény csak `Draft` állapotot fogad és `Verified` tanúsított állapotot ad vissza.", en: "`verify` transitions strictly from `Draft` to `Verified`.", zh: "`verify` 严格完成从 `Draft` 到 `Verified` 的状态转换。" } },
      { line: 4, state: [{ k: "publish", v: "Verified -> Published (Draft rejected!)" }], out: [], explain: { hu: "A `publish(draft)` hívás azonnal `tsc` fordítási hibát okoz — lehetetlen kihagyni az ellenőrzést!", en: "Calling `publish(draft)` directly fails `tsc` — skipping verification is literally uncompilable!", zh: "直接调用 `publish(draft)` 会编译报错——从根本上杜绝跳过验证！" } },
      { line: 6, state: [{ k: "pr", v: "Published" }], out: ["published https://github.com/pr/42"], explain: { hu: "Biztonságos, fordítási időben bizonyított munkafolyamat.", en: "Compile-time proven workflow transition.", zh: "编译期可证明的安全状态流转。" } }
    ],
    quiz: {
      q: { hu: "Mit jelent a „Make illegal states unrepresentable” elv TypeScriptben?", en: "What does \"Make illegal states unrepresentable\" mean in TypeScript?", zh: "TypeScript 中的“让非法状态不可表达”是什么意思？" },
      opts: [{ hu: "Úgy tervezzük a típusokat, hogy érvénytelen kombináció vagy kihagyott lépés le se forduljon", en: "Design types so invalid field combinations or skipped steps cannot even compile", zh: "通过精确设计联合与状态类型，使非法组合或跳步操作连编译都无法通过" }, { hu: "Csak `any` típust használunk", en: "Use only `any`", zh: "只使用 `any`" }, { hu: "Kivesszük a `try/catch`-et", en: "Remove `try/catch`", zh: "删除 `try/catch`" }],
      ans: 0,
      exp: { hu: "A típusszintű állapotgépek egész hibakategóriákat tüntetnek el futtatás előtt.", en: "Type-level state machines eliminate entire classes of workflow bugs before runtime.", zh: "类型级状态机能在运行前彻底消灭一整类业务流转缺陷。" }
    }
  },
  {
    id: "capstone-ts-auditor", num: 54, track: "extensions", tier: "pro",
    title: { hu: "Záróprojekt: Autonóm TS Repo Auditor Ágens", en: "Capstone: Autonomous TS Repo Auditor Agent", zh: "终极综合项目：自主 TS 仓库审计智能体" },
    summary: {
      hu: "Teljes végponttól végpontig ágens architektúra: MCP szerver + Zod sémák + `tsc --noEmit` + Vitest + JSON audit riport (Pro Záróprojekt).",
      en: "Combine MCP tools, Zod schemas, `AbortController` budgets, and `tsc --noEmit` into a production TS Repo Auditor Agent.",
      zh: "融合 MCP 工具、Zod Schema、`AbortController` 预算与 `tsc --noEmit`，打造生产级自主 TS 仓库审计智能体。"
    },
    agenticNote: {
      hu: "Teljesítsd ezt a záróprojektet, és töltsd le a személyre szabott **TypeScript Academy Pro Tanúsítványodat**!",
      en: "Complete this capstone to unlock your personalized **TypeScript Academy Pro Certificate**!",
      zh: "完成本终极项目，即可生成你的专属 **TypeScript Academy Pro 结业证书**！"
    },
    code: `interface AuditReport {\n  anyCount: number;\n  tsIgnoreCount: number;\n  tscClean: boolean;\n  vitestClean: boolean;\n}\nfunction grade(r: AuditReport): "A+ PRODUCTION READY" | "NEEDS REMEDIATION" {\n  return r.tscClean && r.vitestClean && r.anyCount === 0 && r.tsIgnoreCount === 0\n    ? "A+ PRODUCTION READY"\n    : "NEEDS REMEDIATION";\n}\nconst report: AuditReport = { anyCount: 0, tsIgnoreCount: 0, tscClean: true, vitestClean: true };\nconsole.log("TypeScript Academy Audit ->", grade(report));`,
    steps: [
      { line: 7, state: [{ k: "policy", v: "0 any, 0 @ts-ignore, tsc+vitest green" }], out: [], explain: { hu: "Az autonóm auditor szigorúan ellenőrzi a zéró `any`, zéró `@ts-ignore` és zöld `tsc`/Vitest kapukat.", en: "The autonomous auditor enforces zero `any`, zero `@ts-ignore`, and green `tsc` + Vitest gates.", zh: "审计智能体严格核验零 `any`、零 `@ts-ignore` 与全绿的 `tsc`/Vitest 门禁。" } },
      { line: 12, state: [{ k: "grade", v: "A+ PRODUCTION READY" }], out: ["TypeScript Academy Audit -> A+ PRODUCTION READY"], explain: { hu: "Gratulálunk! Eljutottál az első `console.log`-tól a produkciós autonóm TypeScript ágensig!", en: "Congratulations! You went from your first `console.log` to a production Autonomous TypeScript Agent!", zh: "恭喜通关！你已从第一行 `console.log` 成长为生产级智能体 TypeScript 工程师！" } }
    ],
    quiz: {
      q: { hu: "Miért tiltja a Repo Auditor mind az `any` típust, mind a `@ts-ignore` direktívát?", en: "Why does the Repo Auditor flag both explicit `any` and `@ts-ignore`?", zh: "为什么仓库审计智能体同时禁止显式 `any` 与 `@ts-ignore`？" },
      opts: [{ hu: "Mert mindkettő csendben kikapcsolja a típusellenőrzést, és átengedi a futásidejű hibákat a produkcióba", en: "Both silently disable type checking and allow runtime bugs to slip straight into production", zh: "两者都会静默关闭类型检查，让运行时缺陷直接流向生产环境" }, { hu: "Mert növelik a fájlméretet", en: "Larger file size", zh: "增大文件体积" }, { hu: "Mert nem támogatja a Node", en: "Unsupported by Node", zh: "Node 不支持" }],
      ans: 0,
      exp: { hu: "A `strict` + `noUncheckedIndexedAccess` + Zod kombináció teszi a TypeScript kódokat és AI ágenseket atombiztossá!", en: "Combining `strict`, `noUncheckedIndexedAccess`, and Zod makes TypeScript services and AI agents rock-solid!", zh: "`strict` + `noUncheckedIndexedAccess` + Zod 的组合让 TypeScript 服务与智能体坚如磐石！" }
    }
  }
];

window.TS_ACADEMY_LESSONS = [
  ...window.TS_ACADEMY_LESSONS_PART1,
  ...window.TS_ACADEMY_LESSONS_PART2
];
