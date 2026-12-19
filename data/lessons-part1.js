// TypeScript Academy — Complete Trilingual Curriculum Part 1 (Lessons 1–27: Foundations, Type System, Async/Systems & CLI/pnpm)
window.TS_ACADEMY_LESSONS_PART1 = [
  {
    id: "hello", num: 1, track: "foundations", tier: "free",
    title: { hu: "Hello, TypeScript!", en: "Hello, TypeScript!", zh: "你好，TypeScript！" },
    summary: {
      hu: "Kövesd az első típusos TypeScript programodat a típus-ellenőrzéstől a terminál kimenetéig.",
      en: "Follow your first typed TypeScript program from `tsc` checking straight to terminal output.",
      zh: "从 `tsc` 静态检查开始，逐步追踪你的第一个 TypeScript 程序直到终端输出。"
    },
    agenticNote: {
      hu: "A TypeScript fordítási időben ellenőrzi az ágens-szerződéseket, majd tiszta ES-modul JavaScriptre fordul Node, Bun és Deno alá.",
      en: "TypeScript checks every agent contract at compile time, then emits clean ESM JavaScript for Node, Bun, and Deno.",
      zh: "TypeScript 在编译期校验所有智能体契约，再输出适用于 Node、Bun 与 Deno 的纯净 ESM JavaScript。"
    },
    code: `const academy: string = "TypeScript Academy";\nconst edition: number = 5.8;\nconsole.log(\`Hello, \${academy} (TS \${edition})!\`);`,
    steps: [
      { line: 0, state: [{ k: "academy", v: "string = \"TypeScript Academy\"" }], out: [], explain: { hu: "A `: string` annotáció biztosítja, hogy az `academy` mindig szöveg maradjon.", en: "The `: string` annotation guarantees `academy` always holds text.", zh: "`: string` 类型标注确保 `academy` 始终为字符串。" } },
      { line: 1, state: [{ k: "academy", v: "string" }, { k: "edition", v: "number = 5.8" }], out: [], explain: { hu: "Az `edition` típusa `number`; szöveg hozzárendelése azonnal `tsc` hibát adna.", en: "`edition` is typed as `number`; assigning text would fail `tsc` immediately.", zh: "`edition` 被标注为 `number`，若赋值为文本将在编译期报错。" } },
      { line: 2, state: [{ k: "stdout", v: "1 line" }], out: ["Hello, TypeScript Academy (TS 5.8)!"], explain: { hu: "A template literál behelyettesíti mindkét típusos értéket a kimenetbe.", en: "Template interpolation formats both typed values cleanly to stdout.", zh: "模板字符串将两个类型安全的值拼接输出到终端。" } }
    ],
    quiz: {
      q: { hu: "Mikor futnak le a TypeScript típus-ellenőrzések?", en: "When do TypeScript type checks execute?", zh: "TypeScript 类型检查在何时执行？" },
      opts: [{ hu: "Fordítási / szerkesztési időben (`tsc`), még futtatás előtt", en: "At compile/edit time (`tsc`), before code ever runs", zh: "在编译/编辑期（`tsc`），早于代码运行" }, { hu: "Csak a böngészőben", en: "Only inside the browser", zh: "仅在浏览器运行时" }, { hu: "Csak adatbázis-híváskor", en: "Only during database calls", zh: "仅在数据库查询时" }],
      ans: 0,
      exp: { hu: "A `tsc` futtatás előtt kiszűri a típushibákat, futásidőben nulla típus-többletköltséggel.", en: "`tsc` catches type errors before execution with zero runtime type overhead.", zh: "`tsc` 在运行前拦截类型错误，且运行时零类型开销。" }
    }
  },
  {
    id: "primitives-inference", num: 2, track: "foundations", tier: "free",
    title: { hu: "Primitívek és típuskövetkeztetés", en: "Primitives & Type Inference", zh: "原始类型与类型推断" },
    summary: {
      hu: "Mikor írj explicit típust, és mikor hagyatkozz a TypeScript intelligens típuskövetkeztetésére.",
      en: "Learn `string`, `number`, `boolean`, and when to let TypeScript infer types automatically.",
      zh: "掌握 `string`、`number`、`boolean`，并学会何时交给 TypeScript 自动推断。"
    },
    agenticNote: {
      hu: "A `const` kötésekből a fordító pontos literál-típusokat következtet ki (pl. `\"fast\"`), ami tökéletes modell-útválasztáshoz.",
      en: "`const` bindings infer exact literal types (e.g. `\"fast\"`), ideal for strict LLM model routing.",
      zh: "`const` 声明会推断出精确的字面量类型（如 `\"fast\"`），非常适合模型路由配置。"
    },
    code: `const model = "claude-sonnet";\nlet retries = 1;\nconst strictMode = true;\nretries += 2;\nconsole.log(\`\${model} retries=\${retries} strict=\${strictMode}\`);`,
    steps: [
      { line: 0, state: [{ k: "model", v: "\"claude-sonnet\" (literal)" }], out: [], explain: { hu: "Mivel `const`, a `model` típusa pontosan a `\"claude-sonnet\"` literál lesz.", en: "Because it is `const`, `model` is inferred as the literal type `\"claude-sonnet\"`.", zh: "由于是 `const`，`model` 被精确推断为字面量类型 `\"claude-sonnet\"`。" } },
      { line: 1, state: [{ k: "retries", v: "number = 1 (widened)" }], out: [], explain: { hu: "A `let retries = 1` automatikusan `number` típusra tágul, mert később módosítható.", en: "`let retries = 1` widens to `number` because it can be reassigned.", zh: "`let retries = 1` 会拓宽为 `number` 以允许后续重新赋值。" } },
      { line: 3, state: [{ k: "retries", v: "number = 3" }, { k: "strictMode", v: "true" }], out: [], explain: { hu: "A `retries` értéke 3-ra nő; sztring hozzáadását a `tsc` blokkolná.", en: "`retries` increments to 3; adding a mismatched type would fail `tsc`.", zh: "`retries` 安全更新为 3，若赋错误类型会被编译器拦截。" } },
      { line: 4, state: [{ k: "stdout", v: "printed" }], out: ["claude-sonnet retries=3 strict=true"], explain: { hu: "Mindhárom kikövetkeztetett változó hiba nélkül kiíródik.", en: "All three inferred bindings print cleanly.", zh: "三个自动推断的变量正确输出。" } }
    ],
    quiz: {
      q: { hu: "Milyen típust következtet ki a TypeScript a `const mode = \"strict\";` sorból?", en: "What type does TypeScript infer for `const mode = \"strict\";`?", zh: "TypeScript 会把 `const mode = \"strict\";` 推断为什么类型？" },
      opts: [{ hu: "A pontos `\"strict\"` literál típust", en: "The exact literal type `\"strict\"`", zh: "精确的字面量类型 `\"strict\"`" }, { hu: "`any`", en: "`any`", zh: "`any`" }, { hu: "`unknown`", en: "`unknown`", zh: "`unknown`" }],
      ans: 0,
      exp: { hu: "Mivel a `const` nem rendelhető újra, a TypeScript megőrzi a szűkebb `\"strict\"` literált.", en: "Because `const` cannot be reassigned, TypeScript preserves the narrow literal type `\"strict\"`.", zh: "因为 `const` 不可重新赋值，TypeScript 会保留精确的字面量类型。" }
    }
  },
  {
    id: "unions-narrowing", num: 3, track: "foundations", tier: "free",
    title: { hu: "Unió típusok és szűkítés (Narrowing)", en: "Unions & Narrowing", zh: "联合类型与类型收窄" },
    summary: {
      hu: "Kombinálj típusokat `|` operátorral, majd szűkíts biztonságosan `typeof` őrökkel.",
      en: "Combine types with `|` and narrow safely using `typeof` control-flow analysis.",
      zh: "使用 `|` 组合联合类型，并通过 `typeof` 控制流分析实现安全收窄。"
    },
    agenticNote: {
      hu: "Az LLM tool válaszai gyakran több alakúak (szöveg vagy numerikus kód); a narrowing garantálja a biztonságos ágkezelést.",
      en: "LLM tool payloads frequently vary in shape; control-flow narrowing keeps every branch type-safe.",
      zh: "LLM 工具返回的数据形态多变，控制流类型收窄能保证每条分支安全可靠。"
    },
    code: `function formatTokenBudget(input: number | string): string {\n  if (typeof input === "number") {\n    return \`\${input.toFixed(0)} tokens\`;\n  }\n  return input.trim().toUpperCase();\n}\nconsole.log(formatTokenBudget(1024));\nconsole.log(formatTokenBudget("  unlimited "));`,
    steps: [
      { line: 0, state: [{ k: "input", v: "number | string" }], out: [], explain: { hu: "Az `input` lehet `number` vagy `string` — csak a közös metódusok hívhatók szűkítés előtt.", en: "`input` is `number | string`; only shared operations are legal before narrowing.", zh: "`input` 为 `number | string`，收窄前只能调用共有属性。" } },
      { line: 2, state: [{ k: "input (narrowed)", v: "number = 1024" }], out: [], explain: { hu: "A `typeof input === \"number\"` ágban a fordító biztosan tudja, hogy hívható a `.toFixed(0)`.", en: "Inside `typeof input === \"number\"`, TypeScript narrows `input` to `number`, unlocking `.toFixed(0)`.", zh: "在 `typeof input === \"number\"` 分支内，编译器将其收窄为 `number`，可安全调用 `.toFixed(0)`。" } },
      { line: 4, state: [{ k: "input (narrowed)", v: "string = \"  unlimited \"" }], out: ["1024 tokens"], explain: { hu: "A korai `return` miatt az 5. sorra már garantáltan csak `string` juthat el.", en: "Because the `number` branch returned early, line 5 is automatically narrowed to `string`.", zh: "由于数字分支提前 `return`，第 5 行自动收窄为 `string`。" } },
      { line: 7, state: [{ k: "stdout", v: "2 lines" }], out: ["1024 tokens", "UNLIMITED"], explain: { hu: "Mindkét hívás típusbiztosan lefut.", en: "Both union branches format cleanly.", zh: "两种联合类型输入均正确格式化输出。" } }
    ],
    quiz: {
      q: { hu: "Miért hívható a `.trim()` a 5. sorban külön `else` nélkül?", en: "Why is `.trim()` allowed on line 5 without an `else` block?", zh: "为什么第 5 行不写 `else` 也能直接调用 `.trim()`？" },
      opts: [{ hu: "A TypeScript vezérlési folyam-elemzése látja, hogy a `number` ág már visszatért (`return`)", en: "Control-flow analysis knows the `number` branch already returned, leaving only `string`", zh: "控制流分析识别到 `number` 分支已 `return`，剩余分支必为 `string`" }, { hu: "A `number`-nek is van `.trim()` metódusa", en: "`number` also has `.trim()`", zh: "`number` 也有 `.trim()` 方法" }, { hu: "A TypeScript kikapcsolta az ellenőrzést", en: "TypeScript disabled checking", zh: "TypeScript 关闭了检查" }],
      ans: 0,
      exp: { hu: "A vezérlési folyam-elemzés (CFA) automatikusan kizárja a korán visszatérő ágak típusait.", en: "Control-flow analysis automatically eliminates types that exited early.", zh: "控制流分析会自动排除已提前返回的分支类型。" }
    }
  },
  {
    id: "functions-overloads", num: 4, track: "foundations", tier: "free",
    title: { hu: "Függvények és túlterhelés (Overloads)", en: "Functions & Overloads", zh: "函数签名与重载" },
    summary: {
      hu: "Típusos paraméterek, opcionális argumentumok és precíz függvény-túlterhelési szignatúrák.",
      en: "Typed parameters, defaults, and precise function overload signatures.",
      zh: "强类型参数、默认值以及精确的函数重载签名。"
    },
    agenticNote: {
      hu: "A túlterhelések pontos visszatérési típust adnak a hívónak (pl. 1 prompt → `string`, több prompt → `string[]`).",
      en: "Overloads give callers exact return types (single prompt → `string`, batch → `string[]`) without manual casts.",
      zh: "函数重载让调用方无需断言即可获得精确返回类型（单条返回 `string`，批量返回 `string[]`）。"
    },
    code: `function normalize(input: string): string;\nfunction normalize(input: string[]): string[];\nfunction normalize(input: string | string[]): string | string[] {\n  return Array.isArray(input) ? input.map((s) => s.trim()) : input.trim();\n}\nconst single = normalize("  hi ");\nconst batch = normalize([" a ", " b "]);\nconsole.log(single, batch.length);`,
    steps: [
      { line: 0, state: [{ k: "overload 1", v: "(string) => string" }], out: [], explain: { hu: "Az első overload ígérete: egyetlen stringre biztosan `string`-et adunk vissza.", en: "Overload 1 promises that passing a single `string` returns a `string`.", zh: "重载 1 承诺传入单个 `string` 时必然返回 `string`。" } },
      { line: 3, state: [{ k: "impl", v: "Array.isArray(input)" }], out: [], explain: { hu: "Az implementáció lefedi mindkét esetet `Array.isArray` segítségével.", en: "The single implementation handles both shapes using `Array.isArray`.", zh: "底层实现使用 `Array.isArray` 统一处理两种输入。" } },
      { line: 6, state: [{ k: "single", v: "string" }, { k: "batch", v: "string[]" }], out: [], explain: { hu: "A `single` típusa pontosan `string`, a `batch` pedig `string[]` — nincs szükség cast-ra!", en: "`single` is typed as `string` and `batch` as `string[]` — zero casts needed!", zh: "`single` 精确推断为 `string`，`batch` 为 `string[]`，无需类型断言！" } },
      { line: 7, state: [{ k: "stdout", v: "hi 2" }], out: ["hi 2"], explain: { hu: "Mindkét hívás tisztán kiíródik.", en: "Both overload calls execute cleanly.", zh: "两次重载调用均顺利输出。" } }
    ],
    quiz: {
      q: { hu: "Hány futásidejű JS függvénytest keletkezik 2 TypeScript overload szignatúrából?", en: "How many runtime JS function bodies exist for 2 TypeScript overload signatures?", zh: "2 个 TypeScript 重载签名在编译后会生成几个运行时 JS 函数体？" },
      opts: [{ hu: "Csak 1 (az implementációs függvénytest)", en: "Only 1 (the single implementation body)", zh: "只有 1 个（唯一的实现体）" }, { hu: "2 külön függvény", en: "2 separate functions", zh: "2 个独立函数" }, { hu: "3 függvény", en: "3 functions", zh: "3 个函数" }],
      ans: 0,
      exp: { hu: "Az overload szignatúrák tisztán fordítási idejű szerződések; futásidőben csak az egyetlen implementáció marad.", en: "Overload signatures are erased at compile time; only the single implementation exists at runtime.", zh: "重载签名在编译时会被擦除，运行时只保留唯一实现函数。" }
    }
  },
  {
    id: "interfaces-objects", num: 5, track: "foundations", tier: "free",
    title: { hu: "Interfészek és objektum-szerződések", en: "Interfaces & Objects", zh: "接口与对象契约" },
    summary: {
      hu: "Írj strukturális objektum-interfészeket opcionális (`?`) és `readonly` mezőkkel.",
      en: "Define structural object contracts with optional (`?`) and `readonly` fields.",
      zh: "使用可选属性（`?`）与 `readonly` 字段定义结构化对象接口。"
    },
    agenticNote: {
      hu: "A `readonly` interfész-mezők megakadályozzák, hogy az ágens köztes lépései véletlenül átírják a konfigurációt.",
      en: "`readonly` interface properties stop downstream agent middleware from mutating shared config.",
      zh: "`readonly` 接口字段可防止智能体中间件意外修改共享配置对象。"
    },
    code: `interface AgentConfig {\n  readonly id: string;\n  model: string;\n  maxTokens?: number;\n}\nconst cfg: AgentConfig = { id: "auditor-1", model: "gemini-2.5" };\nconsole.log(\`\${cfg.id} -> \${cfg.maxTokens ?? 4096}\`);`,
    steps: [
      { line: 1, state: [{ k: "id", v: "readonly string" }], out: [], explain: { hu: "A `readonly id` létrehozás után már nem írható felül.", en: "`readonly id` cannot be reassigned after object creation.", zh: "`readonly id` 创建后不可重新赋值。" } },
      { line: 3, state: [{ k: "maxTokens", v: "number | undefined" }], out: [], explain: { hu: "A `?` jelzi, hogy a `maxTokens` opcionális mező.", en: "`?` marks `maxTokens` as optional (`number | undefined`).", zh: "`?` 表示 `maxTokens` 为可选字段。" } },
      { line: 6, state: [{ k: "cfg", v: "AgentConfig" }], out: ["auditor-1 -> 4096"], explain: { hu: "A `?? 4096` biztonságos alapértéket ad a hiányzó opcionális mezőhöz.", en: "`?? 4096` supplies a clean fallback when the optional property is omitted.", zh: "`?? 4096` 为省略的可选字段提供安全默认值。" } }
    ],
    quiz: {
      q: { hu: "Mi történik, ha azt írod: `cfg.id = \"other\"`?", en: "What happens if you write `cfg.id = \"other\"`?", zh: "如果执行 `cfg.id = \"other\"` 会发生什么？" },
      opts: [{ hu: "TypeScript fordítási hiba, mert az `id` mező `readonly`", en: "TypeScript compile error because `id` is `readonly`", zh: "TypeScript 编译报错，因为 `id` 是 `readonly`" }, { hu: "Csendben megváltozik", en: "Silently updates", zh: "静默修改" }, { hu: "Törli az objektumot", en: "Deletes the object", zh: "删除对象" }],
      ans: 0,
      exp: { hu: "A `readonly` módosító fordítási időben megakadályozza a mező felülírását.", en: "`readonly` prevents reassignment at compile time.", zh: "`readonly` 在编译期禁止对属性重新赋值。" }
    }
  },
  {
    id: "aliases-tuples", num: 6, track: "foundations", tier: "free",
    title: { hu: "Típus-aliasok és Tuple-ök", en: "Type Aliases & Tuples", zh: "类型别名与元组" },
    summary: {
      hu: "Készíts elnevezett típusokat (`type`) és fix hosszúságú, heterogén tuple-öket.",
      en: "Compose named `type` aliases and fixed-length labeled tuples.",
      zh: "使用 `type` 别名与定长具名元组表达精确数据结构。"
    },
    agenticNote: {
      hu: "Az elnevezett tuple-ök (`[station: string, tempC: number | null]`) tömör, mégis önmagyarázó telemetria-rekordok.",
      en: "Labeled tuples like `[station: string, tempC: number | null]` keep telemetry compact yet self-documenting.",
      zh: "具名元组（如 `[station: string, tempC: number | null]`）兼具紧凑性与可读性。"
    },
    code: `type Coord = readonly [lat: number, lon: number];\nconst budapest: Coord = [47.4979, 19.0402];\nconst [lat, lon] = budapest;\nconsole.log(\`BP: \${lat.toFixed(2)}, \${lon.toFixed(2)}\`);`,
    steps: [
      { line: 0, state: [{ k: "Coord", v: "readonly [number, number]" }], out: [], explain: { hu: "A `Coord` pontosan 2 számot vár, és `readonly`, tehát nem hívható rajta `.push()`.", en: "`Coord` enforces exactly 2 numbers and blocks `.push()` via `readonly`.", zh: "`Coord` 强制恰好包含 2 个数字，且通过 `readonly` 禁止 `.push()`。" } },
      { line: 2, state: [{ k: "lat", v: "47.4979" }, { k: "lon", v: "19.0402" }], out: [], explain: { hu: "A destrukturálás típusbiztosan kiolvassa mindkét koordinátát.", en: "Tuple destructuring extracts both typed numbers cleanly.", zh: "元组解构直接提取出两个强类型坐标。" } },
      { line: 3, state: [{ k: "stdout", v: "BP: 47.50, 19.04" }], out: ["BP: 47.50, 19.04"], explain: { hu: "Formázott kiírás 2 tizedesjegyre.", en: "Formatted output to 2 decimal places.", zh: "保留两位小数输出坐标。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség a `number[]` és a `[number, number]` között?", en: "What is the difference between `number[]` and `[number, number]`?", zh: "`number[]` 与 `[number, number]` 有什么区别？" },
      opts: [{ hu: "A `[number, number]` fixen 2 elemű tuple, míg a `number[]` tetszőleges hosszúságú tömb", en: "`[number, number]` is a fixed 2-element tuple, while `number[]` allows any length", zh: "`[number, number]` 是定长 2 元素元组，而 `number[]` 长度任意" }, { hu: "Nincs különbség", en: "No difference", zh: "没有区别" }, { hu: "A tuple nem tartalmazhat számokat", en: "Tuples cannot hold numbers", zh: "元组不能存放数字" }],
      ans: 0,
      exp: { hu: "A tuple pontos hosszt és pozíciónkénti típust kényszerít ki fordítási időben.", en: "Tuples enforce exact element count and per-position types at compile time.", zh: "元组在编译期强制约束长度与每个位置的类型。" }
    }
  },
  {
    id: "arrays-readonly", num: 7, track: "foundations", tier: "free",
    title: { hu: "Tömbök és `readonly` gyűjtemények", en: "Arrays & `readonly` Collections", zh: "数组与 `readonly` 集合" },
    summary: {
      hu: "Védd meg a tömböket a véletlen helyben-módosítástól `readonly T[]` segítségével.",
      en: "Protect input arrays from accidental in-place mutation using `readonly T[]`.",
      zh: "使用 `readonly T[]` 防止函数内部意外原地修改传入数组。"
    },
    agenticNote: {
      hu: "A `readonly string[]` paraméter biztosítja, hogy egy ágens-eszköz ne rongálja meg a hívó üzenetlistáját.",
      en: "Accepting `readonly Message[]` guarantees a tool cannot corrupt the caller's conversation history.",
      zh: "参数声明为 `readonly Message[]` 可确保工具绝不破坏调用方的对话历史。"
    },
    code: `function countActive(tools: readonly string[]): number {\n  return tools.filter((t) => !t.startsWith("_")).length;\n}\nconst list = ["read_file", "_internal", "run_tsc"] as const;\nconsole.log("active:", countActive(list));`,
    steps: [
      { line: 0, state: [{ k: "tools", v: "readonly string[]" }], out: [], explain: { hu: "A `readonly string[]` tiltja a `.push()`, `.pop()` és `.sort()` mutáló hívásokat.", en: "`readonly string[]` forbids mutating calls like `.push()` or `.sort()`.", zh: "`readonly string[]` 禁止 `.push()`、`.sort()` 等破坏性方法。" } },
      { line: 1, state: [{ k: "filtered", v: "[\"read_file\", \"run_tsc\"]" }], out: [], explain: { hu: "A `.filter()` nem módosít, új tömböt ad vissza — így engedélyezett.", en: "`.filter()` is non-mutating and returns a fresh array, so it is allowed.", zh: "`.filter()` 不会修改原数组，因此允许调用。" } },
      { line: 4, state: [{ k: "count", v: "2" }], out: ["active: 2"], explain: { hu: "A `readonly` paraméter a sima és az `as const` tömböket is elfogadja.", en: "A `readonly` parameter accepts both mutable arrays and `as const` tuples.", zh: "`readonly` 参数同时兼容普通数组和 `as const` 只读元组。" } }
    ],
    quiz: {
      q: { hu: "Átadható-e egy sima `string[]` tömb egy `readonly string[]` paraméternek?", en: "Can a regular `string[]` be passed to a `readonly string[]` parameter?", zh: "普通 `string[]` 数组能传给 `readonly string[]` 参数吗？" },
      opts: [{ hu: "Igen! A függvény csak annyit ígér, hogy nem fogja módosítani", en: "Yes! The function simply promises not to mutate it", zh: "可以！这只是函数承诺不会修改它" }, { hu: "Nem, mindig hiba", en: "No, always a compile error", zh: "不可以，必然报错" }, { hu: "Csak `as any`-vel", en: "Only with `as any`", zh: "只能用 `as any`" }],
      ans: 0,
      exp: { hu: "A `string[]` altípusa a `readonly string[]`-nek — ezért érdemes mindig `readonly`-t kérni bemenetként.", en: "`string[]` is assignable to `readonly string[]`, making readonly inputs universally compatible.", zh: "`string[]` 是 `readonly string[]` 的子类型，因此输入参数推荐优先用 `readonly`。" }
    }
  },
  {
    id: "as-const-literals", num: 8, track: "foundations", tier: "free",
    title: { hu: "`as const` és literál uniók", en: "`as const` & Literal Unions", zh: "`as const` 与字面量联合" },
    summary: {
      hu: "Készíts típus-biztos enumerációkat futásidejű `enum` többletköltség nélkül `as const`-tal.",
      en: "Derive type-safe literal unions directly from runtime arrays with `as const`.",
      zh: "用 `as const` 从运行时数组直接派生零开销的字面量联合类型。"
    },
    agenticNote: {
      hu: "Egyetlen `const ROLES = [...] as const` tömb egyszerre hajtja a Zod `z.enum(ROLES)` validációt és a TS típust.",
      en: "One `as const` tuple feeds both runtime `z.enum(ROLES)` validation and compile-time TS types.",
      zh: "一个 `as const` 元组可同时驱动运行时 `z.enum(ROLES)` 校验与编译期联合类型。"
    },
    code: `const ROLES = ["system", "user", "assistant", "tool"] as const;\ntype Role = (typeof ROLES)[number];\nconst current: Role = "tool";\nconsole.log(ROLES.length, current);`,
    steps: [
      { line: 0, state: [{ k: "ROLES", v: "readonly [\"system\", \"user\", \"assistant\", \"tool\"]" }], out: [], explain: { hu: "Az `as const` mélyen readonly-vá teszi a tömböt és megőrzi a pontos sztring-literálokat.", en: "`as const` freezes the tuple deeply and preserves exact string literals.", zh: "`as const` 将数组深度变为只读并保留每个精确字面量。" } },
      { line: 1, state: [{ k: "Role", v: "\"system\" | \"user\" | \"assistant\" | \"tool\"" }], out: [], explain: { hu: "A `(typeof ROLES)[number]` kiolvassa az összes elem unióját egyetlen sorban.", en: "`(typeof ROLES)[number]` derives the exact union of all elements in one line.", zh: "`(typeof ROLES)[number]` 一行提取出所有元素的联合类型。" } },
      { line: 3, state: [{ k: "current", v: "\"tool\"" }], out: ["4 tool"], explain: { hu: "Elgépelés (pl. `\"tools\"`) esetén a fordító azonnal riaszt.", en: "A typo like `\"tools\"` is rejected instantly by `tsc`.", zh: "一旦拼写错误（如 `\"tools\"`），编译器立刻报错。" } }
    ],
    quiz: {
      q: { hu: "Mit eredményez a `(typeof ROLES)[number]` kifejezés?", en: "What does `(typeof ROLES)[number]` evaluate to?", zh: "`(typeof ROLES)[number]` 会推导出什么类型？" },
      opts: [{ hu: "A tömb elemeinek pontos literál unióját (`\"system\" | \"user\" | ...`)", en: "The exact literal union of the tuple's elements (`\"system\" | \"user\" | ...`)", zh: "元组所有元素的精确字面量联合类型" }, { hu: "`number` típust", en: "The type `number`", zh: "`number` 类型" }, { hu: "Üres objektumot", en: "An empty object", zh: "空对象类型" }],
      ans: 0,
      exp: { hu: "A `[number]` index-hozzáférés egy `as const` tuple minden pozícióját unióba fűzi.", en: "Indexing a tuple type by `[number]` produces the union of all its element types.", zh: "用 `[number]` 索引元组类型可得到其所有元素类型的联合。" }
    }
  },
  {
    id: "optional-nullish", num: 9, track: "foundations", tier: "free",
    title: { hu: "Opcionális láncolás (`?.`) és Nullish (`??`)", en: "Optional Chaining (`?.`) & Nullish (`??`)", zh: "可选链（`?.`）与空值合并（`??`）" },
    summary: {
      hu: "Kezeld biztonságosan a hiányzó adatokat úgy, hogy a `0` és az `\"\"` értékek ne vesszenek el!",
      en: "Navigate nullable graphs safely without losing legitimate `0`, `false`, or `\"\"` values.",
      zh: "安全访问深层可空属性，同时保留合法的 `0`、`false` 与空字符串。"
    },
    agenticNote: {
      hu: "Szenzor- és token-metrikáknál a `0` valódi érték; a `??` operátor megelőzi a `||` okozta csendes telemetria-hibákat.",
      en: "In telemetry and weather sensors, `0` is real data — `??` avoids the silent falsy bug of `||`.",
      zh: "在遥测与传感器数据中 `0` 是有效读数，`??` 可彻底避免 `||` 带来的假值陷阱。"
    },
    code: `type Telemetry = { sensor?: { tempC: number | null } };\nconst packet: Telemetry = { sensor: { tempC: 0 } };\nconst safeTemp = packet.sensor?.tempC ?? -99;\nconsole.log(\`safeTemp=\${safeTemp}°C\`);`,
    steps: [
      { line: 1, state: [{ k: "packet.sensor.tempC", v: "0 (valid zero!)" }], out: [], explain: { hu: "A szenzor pontosan `0°C`-ot mér — ez nem hiányzó adat!", en: "The sensor reports exactly `0°C` — a real reading, not missing data!", zh: "传感器测得精确的 `0°C`，这是有效读数而非缺失！" } },
      { line: 2, state: [{ k: "safeTemp", v: "number = 0" }], out: [], explain: { hu: "A `?.` biztonságosan navigál, a `??` pedig megtartja a `0`-t (mert csak `null`/`undefined`-nál lép életbe).", en: "`?.` navigates safely and `??` preserves `0` because it only triggers on `null` or `undefined`.", zh: "`?.` 安全取值，`??` 仅在 `null`/`undefined` 时生效，因此保留了 `0`。" } },
      { line: 3, state: [{ k: "stdout", v: "safeTemp=0°C" }], out: ["safeTemp=0°C"], explain: { hu: "Ha `|| -99`-et írtunk volna, hibásan `-99°C` jelent volna meg!", en: "Writing `|| -99` would have wrongly printed `-99°C`!", zh: "若误写为 `|| -99`，就会错误输出 `-99°C`！" } }
    ],
    quiz: {
      q: { hu: "Mely értékek esetén választja a `a ?? b` kifejezés a `b` ágat?", en: "For which values of `a` does `a ?? b` return `b`?", zh: "当 `a` 为哪些值时，`a ?? b` 会返回 `b`？" },
      opts: [{ hu: "Kizárólag `null` és `undefined` esetén", en: "Only `null` and `undefined`", zh: "仅当 `a` 为 `null` 或 `undefined`" }, { hu: "`0`, `\"\"`, `false`, `null`, `undefined` esetén", en: "`0`, `\"\"`, `false`, `null`, `undefined`", zh: "所有假值（含 `0`、`\"\"`、`false`）" }, { hu: "Csak negatív számoknál", en: "Only negative numbers", zh: "仅负数时" }],
      ans: 0,
      exp: { hu: "A nullish coalescing (`??`) kizárólag `null` vagy `undefined` esetén adja vissza a jobb oldalt.", en: "Nullish coalescing (`??`) only falls back when the left side is `null` or `undefined`.", zh: "空值合并运算符 `??` 只在左侧为 `null` 或 `undefined` 时才返回右侧。" }
    }
  },
  {
    id: "discriminated-result", num: 10, track: "foundations", tier: "free",
    title: { hu: "Diszkriminált uniók (`Result<T, E>`)", en: "Discriminated Unions (`Result<T, E>`)", zh: "可辨识联合（`Result<T, E>`）" },
    summary: {
      hu: "Modellezz sikeres és hibás eredményeket kivétel-dobás nélkül, közös `ok` diszkriminátor mezővel.",
      en: "Model success and failure explicitly with a shared `ok` literal tag instead of untyped throws.",
      zh: "用共享的 `ok` 字面量标签显式建模成功与失败，替代无类型异常抛出。"
    },
    agenticNote: {
      hu: "Az ágens tool handlerek `Result<T, E>` visszatérési értékkel strukturáltan kezelik a hibákat összeomlás nélkül.",
      en: "Returning `Result<T, E>` from agent tools guarantees structured error recovery without uncaught throws.",
      zh: "智能体工具返回 `Result<T, E>` 可保证所有错误都被结构化恢复，绝不意外崩盘。"
    },
    code: `type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };\nfunction parsePort(raw: string): Result<number> {\n  const n = Number(raw);\n  return Number.isInteger(n) && n > 0 ? { ok: true, value: n } : { ok: false, error: "Invalid port" };\n}\nconst r = parsePort("3000");\nconsole.log(r.ok ? \`Port \${r.value}\` : \`Err: \${r.error}\`);`,
    steps: [
      { line: 0, state: [{ k: "Result<T, E>", v: "discriminated by `ok`" }], out: [], explain: { hu: "A `ok: true` és `ok: false` mezők alapján a fordító pontosan szétválasztja a `value` és az `error` ágat.", en: "The literal `ok` tag lets TypeScript distinguish `value` from `error` cleanly.", zh: "字面量标签 `ok` 让编译器精准区分 `value` 与 `error` 分支。" } },
      { line: 5, state: [{ k: "r", v: "{ ok: true, value: 3000 }" }], out: [], explain: { hu: "A `parsePort(\"3000\")` sikeres ágat ad vissza.", en: "`parsePort(\"3000\")` returns the `{ ok: true, value: 3000 }` variant.", zh: "`parsePort(\"3000\")` 返回成功分支 `{ ok: true, value: 3000 }`。" } },
      { line: 6, state: [{ k: "stdout", v: "Port 3000" }], out: ["Port 3000"], explain: { hu: "A `r.ok ? r.value : r.error` mindkét oldalát a fordító ellenőrzi.", en: "Both sides of `r.ok ? r.value : r.error` are strictly narrowed by `tsc`.", zh: "三元表达式的两侧都被 `tsc` 精确收窄，不会误访问不存在的字段。" } }
    ],
    quiz: {
      q: { hu: "Miért hívjuk ezt diszkriminált (tagged) uniónak?", en: "Why is `Result<T, E>` called a discriminated union?", zh: "为什么 `Result<T, E>` 被称为可辨识联合？" },
      opts: [{ hu: "Mert minden ág osztozik egy közös literál mezőn (`ok: true` vs `ok: false`), amely alapján `tsc` szűkít", en: "Every variant shares a literal tag (`ok: true` vs `ok: false`) that `tsc` uses to narrow", zh: "每个分支共享同一个字面量标签（`ok: true` / `ok: false`）供编译器收窄" }, { hu: "Mert csak 1 mezője lehet", en: "Because it can only have 1 field", zh: "因为只能有一个字段" }, { hu: "Mert osztályöröklést használ", en: "Because it uses class inheritance", zh: "因为它使用类继承" }],
      ans: 0,
      exp: { hu: "A közös literál diszkriminátor (`ok`, `kind`, `type`) teszi lehetővé a 100%-os fordítási idejű szűkítést.", en: "The shared literal tag (`ok`, `kind`, or `type`) enables exhaustive compile-time narrowing.", zh: "共享字面量标签使编译器能够在编译期实现完备的分支收窄。" }
    }
  },
  {
    id: "generics", num: 11, track: "types", tier: "free",
    title: { hu: "Generikusok `<T>`", en: "Generics `<T>`", zh: "泛型 `<T>`" },
    summary: {
      hu: "Írj újrafelhasználható függvényeket és tárolókat, amelyek megőrzik a bemenet pontos típusát.",
      en: "Write reusable functions and containers that preserve exact caller types without `any`.",
      zh: "编写可复用函数与容器，在不退化为 `any` 的前提下保留调用方的精确类型。"
    },
    agenticNote: {
      hu: "A generikus `Envelope<T>` minden MCP és LLM válaszhoz megőrzi a payload típusát egyetlen közös borítékban.",
      en: "A generic `Envelope<T>` wraps any MCP or LLM response while preserving full payload typing.",
      zh: "泛型 `Envelope<T>` 可为任意 MCP 或 LLM 响应提供统一封装且不丢失负载类型。"
    },
    code: `interface Envelope<T> {\n  traceId: string;\n  data: T;\n}\nfunction wrap<T>(traceId: string, data: T): Envelope<T> {\n  return { traceId, data };\n}\nconst res = wrap("tr-99", { score: 98 });\nconsole.log(res.traceId, res.data.score);`,
    steps: [
      { line: 4, state: [{ k: "T (inferred)", v: "{ score: number }" }], out: [], explain: { hu: "A `wrap` függvény automatikusan kikövetkezteti a `T` típusparamétert a hívásból.", en: "`wrap` infers `T` automatically from the argument passed at the call site.", zh: "`wrap` 根据调用处传入的参数自动推断类型参数 `T`。" } },
      { line: 7, state: [{ k: "res", v: "Envelope<{ score: number }>" }], out: [], explain: { hu: "A `res.data.score` teljes kódkiegészítést és típus-ellenőrzést kap.", en: "`res.data.score` retains full autocomplete and type checking.", zh: "`res.data.score` 保留完整的自动补全与类型检查。" } },
      { line: 8, state: [{ k: "stdout", v: "tr-99 98" }], out: ["tr-99 98"], explain: { hu: "Nincs `any`, nincs típusvesztés!", en: "Zero `any`, zero lost type information!", zh: "零 `any`，零类型信息损失！" } }
    ],
    quiz: {
      q: { hu: "Miért jobb a `function id<T>(x: T): T` a `function id(x: any): any`-nél?", en: "Why is `function id<T>(x: T): T` superior to `function id(x: any): any`?", zh: "为什么 `function id<T>(x: T): T` 优于 `function id(x: any): any`？" },
      opts: [{ hu: "Megőrzi a bemenet konkrét típusát a visszatérési értéken is", en: "It preserves the caller's exact input type on the return value", zh: "它能在返回值上完整保留输入参数的精确类型" }, { hu: "Rövidebb futási idő", en: "Faster runtime", zh: "运行时更快" }, { hu: "Csak számokra működik", en: "Only works for numbers", zh: "仅支持数字" }],
      ans: 0,
      exp: { hu: "A generikus `<T>` összekapcsolja a bemeneti és kimeneti típusokat anélkül, hogy eldobná a típusbiztonságot.", en: "Generics link input and output types together instead of erasing type safety with `any`.", zh: "泛型将输入与输出类型关联起来，而不是用 `any` 丢弃类型安全。" }
    }
  },
  {
    id: "generic-constraints", num: 12, track: "types", tier: "free",
    title: { hu: "Generikus megszorítások (`extends`)", en: "Generic Constraints (`extends`)", zh: "泛型约束（`extends`）" },
    summary: {
      hu: "Korlátozd a `<T extends ...>` típusparamétert úgy, hogy csak a szükséges tulajdonságokkal rendelkező típusokat fogadja el.",
      en: "Constrain `<T extends ...>` so generic helpers safely access required properties.",
      zh: "用 `<T extends ...>` 约束泛型参数，使通用函数能安全访问必需属性。"
    },
    agenticNote: {
      hu: "A `T extends { id: string }` biztosítja, hogy bármely ágens-feladat naplózható és indexelhető legyen.",
      en: "`T extends { id: string }` lets any agent task plug into your logger while keeping extra fields intact.",
      zh: "`T extends { id: string }` 让任意智能体任务都能接入日志器，同时保留各自的扩展字段。"
    },
    code: `function indexById<T extends { id: string }>(items: readonly T[]): Map<string, T> {\n  return new Map(items.map((item) => [item.id, item]));\n}\nconst map = indexById([{ id: "mcp-1", active: true }]);\nconsole.log(map.get("mcp-1")?.active);`,
    steps: [
      { line: 0, state: [{ k: "constraint", v: "T extends { id: string }" }], out: [], explain: { hu: "Az `extends { id: string }` garantálja, hogy `item.id` mindig létezik.", en: "`extends { id: string }` guarantees `item.id` exists inside the generic body.", zh: "`extends { id: string }` 保证函数体内一定可以访问 `item.id`。" } },
      { line: 3, state: [{ k: "map", v: "Map<string, { id: string; active: boolean }>" }], out: [], explain: { hu: "A `map` megőrzi az `active: boolean` mezőt is, nem csak az `id`-t!", en: "`map` preserves the full item type including `active: boolean`!", zh: "`map` 完整保留了 `active: boolean` 字段，而不只保留 `id`！" } },
      { line: 4, state: [{ k: "stdout", v: "true" }], out: ["true"], explain: { hu: "Típusbiztos kiolvasás opcionális láncolással.", en: "Type-safe lookup with optional chaining.", zh: "使用可选链安全读取属性。" } }
    ],
    quiz: {
      q: { hu: "Mi történik, ha az `indexById([{ name: \"x\" }])` hívást írod `id` mező nélkül?", en: "What happens if you call `indexById([{ name: \"x\" }])` without an `id` field?", zh: "如果不传 `id` 字段直接调用 `indexById([{ name: \"x\" }])` 会怎样？" },
      opts: [{ hu: "Fordítási hiba: a típus nem teljesíti az `{ id: string }` megszorítást", en: "Compile error: argument does not satisfy `{ id: string }`", zh: "编译报错：实参不满足 `{ id: string }` 约束" }, { hu: "Automatikusan generál egy id-t", en: "Generates an id automatically", zh: "自动生成 id" }, { hu: "Üres Map-et ad vissza hiba nélkül", en: "Returns empty Map silently", zh: "静默返回空 Map" }],
      ans: 0,
      exp: { hu: "A generikus megszorítás a hívás helyén ellenőrzi a szükséges struktúrát.", en: "Generic constraints enforce required structure right at the call site.", zh: "泛型约束会在调用处强制校验对象结构。" }
    }
  },
  {
    id: "keyof-indexed", num: 13, track: "types", tier: "free",
    title: { hu: "`keyof` és indexelt típus-hozzáférés", en: "`keyof` & Indexed Access Types", zh: "`keyof` 与索引访问类型" },
    summary: {
      hu: "Hivatkozz biztonságosan egy objektum kulcsaira `K extends keyof T` és `T[K]` segítségével.",
      en: "Reference object keys safely with `K extends keyof T` and indexed access `T[K]`.",
      zh: "用 `K extends keyof T` 与 `T[K]` 实现零拼写错误的属性读取。"
    },
    agenticNote: {
      hu: "A `keyof` megakadályozza, hogy egy konfiguráció-olvasó ágens nem létező kulcsot kérjen le.",
      en: "`keyof` prevents configuration helpers and agents from reading non-existent keys.",
      zh: "`keyof` 可防止配置读取函数与智能体访问不存在的键名。"
    },
    code: `interface Pricing { monthly: number; annual: number; currency: string }\nfunction pickField<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst p: Pricing = { monthly: 19, annual: 12, currency: "USD" };\nconsole.log(pickField(p, "annual"), pickField(p, "currency"));`,
    steps: [
      { line: 1, state: [{ k: "K", v: "\"monthly\" | \"annual\" | \"currency\"" }], out: [], explain: { hu: "A `keyof Pricing` automatikusan előállítja az érvényes kulcsok unióját.", en: "`keyof Pricing` produces the union of valid property keys automatically.", zh: "`keyof Pricing` 自动生成所有合法属性名的联合类型。" } },
      { line: 2, state: [{ k: "return", v: "T[K]" }], out: [], explain: { hu: "A `T[K]` pontosan az adott kulcshoz tartozó értéktípust adja vissza (`number` vagy `string`).", en: "`T[K]` resolves to the exact property type for `key` (`number` vs `string`).", zh: "`T[K]` 精确解析为该键对应的值类型（`number` 或 `string`）。" } },
      { line: 5, state: [{ k: "stdout", v: "12 USD" }], out: ["12 USD"], explain: { hu: "Elgépelt kulcs esetén a fordító azonnal megállít.", en: "Any misspelled key is rejected immediately by `tsc`.", zh: "任何拼错的属性名都会被编译器立刻拦截。" } }
    ],
    quiz: {
      q: { hu: "Mi lesz a `Pricing[\"currency\"]` indexelt hozzáférés eredménye?", en: "What does the indexed access type `Pricing[\"currency\"]` resolve to?", zh: "索引访问类型 `Pricing[\"currency\"]` 的结果是什么？" },
      opts: [{ hu: "`string`", en: "`string`", zh: "`string`" }, { hu: "`\"currency\"`", en: "`\"currency\"`", zh: "`\"currency\"`" }, { hu: "`number`", en: "`number`", zh: "`number`" }],
      ans: 0,
      exp: { hu: "A `T[K]` kikeresi a `K` mező értékének típusát a `T` típusból.", en: "`T[K]` looks up the value type of property `K` on type `T`.", zh: "`T[K]` 用于查询类型 `T` 上属性 `K` 对应的值类型。" }
    }
  },
  {
    id: "mapped-types", num: 14, track: "types", tier: "free",
    title: { hu: "Mapped típusok (`[K in keyof T]`)", en: "Mapped Types (`[K in keyof T]`)", zh: "映射类型（`[K in keyof T]`）" },
    summary: {
      hu: "Transzformálj meglévő objektum-típusokat mezőnként új szerződésekké (pl. flag-ek vagy validátorok).",
      en: "Transform existing object shapes property-by-property into new derived types.",
      zh: "按属性遍历现有对象类型，批量派生出标志位、只读版本或校验器类型。"
    },
    agenticNote: {
      hu: "Egyetlen `FeatureFlags<T>` mapped típusból automatikusan származtathatod az összes ágens-eszköz engedélyező kapcsolóját.",
      en: "Derive per-tool permission toggles automatically from your tool registry using a mapped type.",
      zh: "用映射类型从工具注册表自动派生每个智能体工具的权限开关类型。"
    },
    code: `type Tools = { readFile: string; runTsc: boolean };\ntype Permissions<T> = { readonly [K in keyof T]: "allow" | "ask" | "deny" };\nconst policy: Permissions<Tools> = { readFile: "allow", runTsc: "ask" };\nconsole.log(policy.readFile, policy.runTsc);`,
    steps: [
      { line: 1, state: [{ k: "mapped", v: "[K in keyof T]" }], out: [], explain: { hu: "A mapped típus végigiterál a `Tools` minden kulcsán (`readFile`, `runTsc`), és engedély-típust rendel hozzájuk.", en: "The mapped type iterates over every key of `Tools` and maps each to `\"allow\" | \"ask\" | \"deny\"`.", zh: "映射类型遍历 `Tools` 的每个键，并将值统一映射为权限联合类型。" } },
      { line: 2, state: [{ k: "policy", v: "Permissions<Tools>" }], out: [], explain: { hu: "Ha új eszközt adsz a `Tools`-hoz, a `policy` azonnal jelzi a hiányzó jogosultságot!", en: "Adding a new tool to `Tools` forces `policy` to declare its permission at compile time!", zh: "只要往 `Tools` 新增工具，编译器就会强制要求在 `policy` 中补充对应权限！" } },
      { line: 3, state: [{ k: "stdout", v: "allow ask" }], out: ["allow ask"], explain: { hu: "Szinkronban maradó szabályzat nulla duplikációval.", en: "Zero drift between tools and permission policies.", zh: "工具清单与权限策略永不脱节。" } }
    ],
    quiz: {
      q: { hu: "Mit ad hozzá a `-readonly` módosító egy mapped típusban?", en: "What does the `-readonly` modifier do in a mapped type?", zh: "映射类型中的 `-readonly` 修饰符有什么作用？" },
      opts: [{ hu: "Eltávolítja a `readonly` korlátozást minden leképezett mezőről", en: "Removes the `readonly` modifier from every mapped property", zh: "移除每个映射属性上的 `readonly` 限制" }, { hu: "Törli a mezőket", en: "Deletes the properties", zh: "删除这些属性" }, { hu: "Negatív számokat vár", en: "Requires negative numbers", zh: "要求负数" }],
      ans: 0,
      exp: { hu: "A `+` és `-` prefixekkel mapped típusokban hozzáadhatsz vagy eltávolíthatsz `readonly` és `?` módosítókat.", en: "`+` and `-` prefixes add or strip `readonly` and `?` modifiers across mapped properties.", zh: "使用 `+` 和 `-` 前缀可在映射类型中批量添加或移除 `readonly` 与 `?` 修饰符。" }
    }
  },
  {
    id: "conditional-infer", num: 15, track: "types", tier: "free",
    title: { hu: "Feltételes típusok és `infer`", en: "Conditional Types & `infer`", zh: "条件类型与 `infer`" },
    summary: {
      hu: "Kérdezz le és csomagolj ki beágyazott típusokat fordítási időben `T extends U ? X : Y` és `infer` segítségével.",
      en: "Branch at the type level with `T extends U ? X : Y` and extract inner types with `infer`.",
      zh: "用 `T extends U ? X : Y` 实现类型级分支，并用 `infer` 提取内部嵌套类型。"
    },
    agenticNote: {
      hu: "A `ToolReturn<F>` automatikusan kicsomagolja egy `async` ágens-eszköz `Promise<T>` visszatérési típusát.",
      en: "`UnwrapPromise<T>` extracts the resolved payload type of any async agent handler automatically.",
      zh: "`UnwrapPromise<T>` 可自动提取任意异步智能体工具函数的最终解析类型。"
    },
    code: `type Unwrap<T> = T extends Promise<infer U> ? U : T;\ntype OutputA = Unwrap<Promise<string>>;\ntype OutputB = Unwrap<number>;\nconst a: OutputA = "verified";\nconst b: OutputB = 200;\nconsole.log(a, b);`,
    steps: [
      { line: 0, state: [{ k: "Unwrap<T>", v: "extracts U from Promise<U>" }], out: [], explain: { hu: "Ha `T` egy `Promise`, az `infer U` elkapja a belső típust; különben visszaadja `T`-t.", en: "If `T` matches `Promise<U>`, `infer U` captures the inner type; otherwise it keeps `T`.", zh: "若 `T` 匹配 `Promise<U>`，则 `infer U` 提取内部类型，否则原样返回 `T`。" } },
      { line: 1, state: [{ k: "OutputA", v: "string" }, { k: "OutputB", v: "number" }], out: [], explain: { hu: "Az `OutputA` típusa `string`, az `OutputB` pedig `number` lesz.", en: "`OutputA` evaluates to `string` and `OutputB` evaluates to `number`.", zh: "`OutputA` 求出 `string`，`OutputB` 求出 `number`。" } },
      { line: 5, state: [{ k: "stdout", v: "verified 200" }], out: ["verified 200"], explain: { hu: "Mindkét változó pontosan a kicsomagolt típust kapja.", en: "Both bindings match their extracted compile-time types.", zh: "两个变量均精确匹配推导出的类型。" } }
    ],
    quiz: {
      q: { hu: "Hol használható az `infer` kulcsszó TypeScriptben?", en: "Where is the `infer` keyword valid in TypeScript?", zh: "`infer` 关键字只能在 TypeScript 的哪里使用？" },
      opts: [{ hu: "Feltételes típusok `extends` záradékában", en: "Inside the `extends` clause of a conditional type", zh: "条件类型的 `extends` 子句内部" }, { hu: "Bármely `if` utasításban futásidőben", en: "Inside any runtime `if` statement", zh: "任意运行时 `if` 语句中" }, { hu: "`for` ciklusokban", en: "Inside `for` loops", zh: "`for` 循环中" }],
      ans: 0,
      exp: { hu: "Az `infer` kizárólag típus-szintű mintillesztéshez használható feltételes típusok `extends` részében.", en: "`infer` introduces a type variable exclusively within the `extends` clause of a conditional type.", zh: "`infer` 专用于在条件类型的 `extends` 子句中声明待推断的类型变量。" }
    }
  },
  {
    id: "utility-types", num: 16, track: "types", tier: "free",
    title: { hu: "Beépített Utility típusok (`Partial`/`Pick`/`Omit`/`Record`)", en: "Utility Types (`Partial`/`Pick`/`Omit`/`Record`)", zh: "内置工具类型（`Partial`/`Pick`/`Omit`/`Record`）" },
    summary: {
      hu: "Használd a TypeScript szabványos típus-transzformátorait tiszta DTO-k és patch-objektumok építéséhez.",
      en: "Master TypeScript's standard type transformers for clean DTOs, patches, and lookup tables.",
      zh: "熟练运用 TypeScript 内置工具类型构建优雅的 DTO、补丁对象与字典映射。"
    },
    agenticNote: {
      hu: "Az `Omit<User, \"secretKey\">` fordítási időben garantálja, hogy titkos mezők sose kerüljenek LLM prompt kontextusba!",
      en: "`Omit<User, \"apiKey\">` guarantees secret credentials are stripped before serializing context to an LLM!",
      zh: "`Omit<User, \"apiKey\">` 在编译期确保密钥字段绝不会被序列化发送给大语言模型！"
    },
    code: `interface User { id: string; name: string; apiKey: string }\ntype PublicUser = Omit<User, "apiKey">;\ntype UserPatch = Partial<Pick<User, "name">>;\nconst pub: PublicUser = { id: "u1", name: "Ada" };\nconst patch: UserPatch = { name: "Ada Lovelace" };\nconsole.log(pub.id, patch.name);`,
    steps: [
      { line: 1, state: [{ k: "PublicUser", v: "{ id: string; name: string }" }], out: [], explain: { hu: "Az `Omit` eltávolítja az `apiKey` mezőt a publikus típusból.", en: "`Omit` removes `apiKey` from the public contract.", zh: "`Omit` 从公开契约中剥离敏感字段 `apiKey`。" } },
      { line: 2, state: [{ k: "UserPatch", v: "{ name?: string }" }], out: [], explain: { hu: "A `Partial<Pick<...>>` csak a `name` mezőt engedi opcionálisan frissíteni.", en: "`Partial<Pick<...>>` allows optionally updating only `name`.", zh: "`Partial<Pick<...>>` 仅允许可选地更新 `name` 字段。" } },
      { line: 5, state: [{ k: "stdout", v: "u1 Ada Lovelace" }], out: ["u1 Ada Lovelace"], explain: { hu: "Egyetlen `User` forrásból származtatott, mindig szinkron típusok.", en: "All derived contracts stay synchronized with the single `User` source.", zh: "所有派生类型都与唯一源头 `User` 保持同步。" } }
    ],
    quiz: {
      q: { hu: "Melyik utility típus készít kulcs-érték szótárt adott kulcs-unióhoz?", en: "Which utility type creates a dictionary mapping a union of keys to a value type?", zh: "哪个内置工具类型用于将一组键联合映射到指定值类型？" },
      opts: [{ hu: "`Record<K, V>`", en: "`Record<K, V>`", zh: "`Record<K, V>`" }, { hu: "`Omit<K, V>`", en: "`Omit<K, V>`", zh: "`Omit<K, V>`" }, { hu: "`ReturnType<K>`", en: "`ReturnType<K>`", zh: "`ReturnType<K>`" }],
      ans: 0,
      exp: { hu: "A `Record<K, V>` garantálja, hogy a `K` unió minden eleme szerepeljen kulcsként `V` értékkel.", en: "`Record<K, V>` requires every key in `K` to map to type `V`.", zh: "`Record<K, V>` 强制键联合 `K` 中的每一项都映射到类型 `V`。" }
    }
  },
  {
    id: "template-literals", num: 17, track: "types", tier: "free",
    title: { hu: "Template literál típusok", en: "Template Literal Types", zh: "模板字面量类型" },
    summary: {
      hu: "Készíts típus-szintű sztring-mintákat eseménynevekhez, route-okhoz és MCP eszköz-azonosítókhoz.",
      en: "Build compile-time string patterns for routes, event names, and namespaced tool IDs.",
      zh: "用模板字面量类型在编译期约束路由路径、事件名与命名空间工具 ID。"
    },
    agenticNote: {
      hu: "A `` `${Domain}:${Action}` `` sablon kizárja a hibás MCP névtér-neveket (pl. `\"git:diff\"` érvényes, `\"git/diff\"` hiba).",
      en: "`` `${Domain}:${Action}` `` catches malformed MCP tool names like `\"git/diff\"` before deployment.",
      zh: "`` `${Domain}:${Action}` `` 能在部署前拦截格式错误的 MCP 工具名称（如误写斜杠）。"
    },
    code: `type Domain = "git" | "fs";\ntype Action = "read" | "audit";\ntype ToolName = \`\${Domain}:\${Action}\`;\nconst cmd: ToolName = "git:audit";\nconsole.log("dispatch:", cmd);`,
    steps: [
      { line: 2, state: [{ k: "ToolName", v: "\"git:read\" | \"git:audit\" | \"fs:read\" | \"fs:audit\"" }], out: [], explain: { hu: "A TypeScript automatikusan előállítja mind a 4 érvényes kombinációt.", en: "TypeScript expands the Cartesian product into all 4 valid literal strings.", zh: "TypeScript 自动展开笛卡尔积，生成全部 4 种合法字面量组合。" } },
      { line: 3, state: [{ k: "cmd", v: "\"git:audit\"" }], out: [], explain: { hu: "A `\"git:audit\"` illeszkedik; a `\"git:delete\"` azonnal fordítási hibát adna.", en: "`\"git:audit\"` matches; `\"git:delete\"` would be rejected immediately.", zh: "`\"git:audit\"` 校验通过，而 `\"git:delete\"` 会被编译器直接拒绝。" } },
      { line: 4, state: [{ k: "stdout", v: "dispatch: git:audit" }], out: ["dispatch: git:audit"], explain: { hu: "Sztring-formátum szerződés zéró regex költséggel!", en: "String-format contracts with zero runtime regex overhead!", zh: "零运行时正则开销的字符串格式契约！" } }
    ],
    quiz: {
      q: { hu: "Hány lehetséges sztring tartozik a `` `${\"a\" | \"b\"}_${1 | 2 | 3}` `` típusba?", en: "How many literal strings belong to `` `${\"a\" | \"b\"}_${1 | 2 | 3}` ``?", zh: "模板字面量类型 `` `${\"a\" | \"b\"}_${1 | 2 | 3}` `` 包含多少种合法字符串？" },
      opts: [{ hu: "6 kombináció (2 × 3)", en: "6 combinations (2 × 3)", zh: "6 种组合（2 × 3）" }, { hu: "2 kombináció", en: "2 combinations", zh: "2 种组合" }, { hu: "Végtelen sok", en: "Infinitely many", zh: "无限多种" }],
      ans: 0,
      exp: { hu: "A template literál típusok kiszámítják a behelyettesített uniók Descartes-szorzatát (2 × 3 = 6).", en: "Template literal types distribute over unions to form their Cartesian product (2 × 3 = 6).", zh: "模板字面量类型对联合类型求笛卡尔积，共 2 × 3 = 6 种。" }
    }
  },
  {
    id: "predicates-satisfies", num: 18, track: "types", tier: "free",
    title: { hu: "Típus-predikátumok (`x is T`) és `satisfies`", en: "Type Predicates (`x is T`) & `satisfies`", zh: "类型谓词（`x is T`）与 `satisfies`" },
    summary: {
      hu: "Írj saját type guard függvényeket, és ellenőrizz konfigurációkat `satisfies`-szel a szűk típusok elvesztése nélkül.",
      en: "Author custom type guards and validate config objects with `satisfies` without widening types.",
      zh: "编写自定义类型守卫，并用 `satisfies` 在不拓宽类型的前提下校验配置对象。"
    },
    agenticNote: {
      hu: "A `satisfies Record<string, ToolMeta>` ellenőrzi a tool-regiszter minden mezőjét, miközben megőrzi az automatikus kulcs-kiegészítést!",
      en: "`satisfies Record<string, ToolMeta>` validates every tool entry while keeping exact key autocomplete!",
      zh: "`satisfies Record<string, ToolMeta>` 既校验所有工具定义，又保留精确的键名自动补全！"
    },
    code: `const models = {\n  fast: { maxTokens: 8192 },\n  deep: { maxTokens: 64000 },\n} satisfies Record<string, { maxTokens: number }>;\nfunction isNumber(v: unknown): v is number { return typeof v === "number"; }\nconst maybe: unknown = models.fast.maxTokens;\nif (isNumber(maybe)) console.log(maybe + 100);`,
    steps: [
      { line: 3, state: [{ k: "models.fast", v: "{ maxTokens: number } (exact key kept!)" }], out: [], explain: { hu: "A `satisfies` validálja a struktúrát, mégis megtartja a pontos `fast` és `deep` kulcsokat.", en: "`satisfies` checks the shape while preserving exact keys `fast` and `deep`.", zh: "`satisfies` 校验结构契约的同时完整保留精确键名 `fast` 与 `deep`。" } },
      { line: 4, state: [{ k: "guard", v: "v is number" }], out: [], explain: { hu: "A `v is number` predikátum közli a fordítóval: ha `true`, akkor `v` biztosan `number`.", en: "`v is number` tells `tsc` that returning `true` narrows the argument to `number`.", zh: "`v is number` 告诉编译器：当返回 `true` 时，入参收窄为 `number`。" } },
      { line: 6, state: [{ k: "maybe (narrowed)", v: "number = 8192" }], out: ["8292"], explain: { hu: "A predikátum után biztonságosan összeadhatjuk a számot.", en: "After the guard, `maybe + 100` compiles cleanly.", zh: "通过类型守卫后，`maybe + 100` 安全执行。" } }
    ],
    quiz: {
      q: { hu: "Mi a fő előnye a `satisfies`-nak a `: Record<string, ...>` annotációval szemben?", en: "What is the key advantage of `satisfies` over `: Record<string, ...>`?", zh: "`satisfies` 相比 `: Record<string, ...>` 的最大优势是什么？" },
      opts: [{ hu: "Ellenőrzi a szerződést anélkül, hogy elfelejtené a konkrét kulcsokat és szűk érték-típusokat", en: "Validates the contract without losing specific inferred keys and narrower value types", zh: "既校验类型契约，又不丢失精确的键名与更窄的值类型" }, { hu: "Kikapcsolja a `strict` módot", en: "Turns off strict mode", zh: "关闭严格模式" }, { hu: "Futásidejű JSON validációt végez", en: "Performs runtime JSON validation", zh: "执行运行时 JSON 校验" }],
      ans: 0,
      exp: { hu: "A `: Record<string, ...>` felhígítaná a kulcsokat `string`-re; a `satisfies` megőrzi a pontos `\"fast\" | \"deep\"` kulcsokat!", en: "A `: Record<string, ...>` annotation widens keys to `string`, whereas `satisfies` preserves exact literal keys!", zh: "显式标注 `: Record<string, ...>` 会把键拓宽为 `string`，而 `satisfies` 会保留精确字面量键！" }
    }
  },
  {
    id: "async-await", num: 19, track: "systems", tier: "free",
    title: { hu: "Promise-ok és `async/await`", en: "Promises & `async/await`", zh: "Promise 与 `async/await`" },
    summary: {
      hu: "Írj típusos aszinkron függvényeket (`Promise<T>`) és párhuzamosítsd őket `Promise.all`-lal.",
      en: "Author typed `Promise<T>` async workflows and fan out concurrently with `Promise.all`.",
      zh: "编写强类型 `Promise<T>` 异步函数，并用 `Promise.all` 实现安全并发。"
    },
    agenticNote: {
      hu: "A `Promise.all` tuple-típusokat őriz meg: `[a, b]` pontosan a két különböző eszköz eredménytípusát kapja!",
      en: "`Promise.all` preserves heterogeneous tuple types: `[a, b]` keeps each concurrent tool's exact return type!",
      zh: "`Promise.all` 完整保留异构元组类型：`[a, b]` 各自保留对应并发工具的精确返回类型！"
    },
    code: `async function fetchTemp(city: string): Promise<number> {\n  return city === "Budapest" ? 21 : 16;\n}\nasync function main() {\n  const [bp, sh] = await Promise.all([fetchTemp("Budapest"), fetchTemp("Shanghai")]);\n  console.log(\`BP=\${bp}C SH=\${sh}C\`);\n}\nvoid main();`,
    steps: [
      { line: 0, state: [{ k: "return", v: "Promise<number>" }], out: [], explain: { hu: "Minden `async` függvény automatikusan `Promise<T>`-t ad vissza.", en: "Every `async` function returns a `Promise<T>` wrapping its resolved value.", zh: "每个 `async` 函数都会自动返回包裹结果的 `Promise<T>`。" } },
      { line: 4, state: [{ k: "bp", v: "number = 21" }, { k: "sh", v: "number = 16" }], out: [], explain: { hu: "A `Promise.all` párhuzamosan indítja mindkét hívást és típusos tuple-ként adja vissza őket.", en: "`Promise.all` runs both calls concurrently and resolves to a typed `[number, number]` tuple.", zh: "`Promise.all` 并行执行两个请求，并解析为强类型 `[number, number]` 元组。" } },
      { line: 5, state: [{ k: "stdout", v: "BP=21C SH=16C" }], out: ["BP=21C SH=16C"], explain: { hu: "Mindkét érték egyidejűleg megérkezett és kiíródott.", en: "Both concurrent results resolve and print together.", zh: "两个并发结果同时就绪并输出。" } }
    ],
    quiz: {
      q: { hu: "Mikor célszerű `Promise.allSettled` helyett `Promise.all`-t, és mikor fordítva?", en: "When should you prefer `Promise.allSettled` over `Promise.all`?", zh: "什么时候应该用 `Promise.allSettled` 替代 `Promise.all`？" },
      opts: [{ hu: "`Promise.allSettled`, ha részleges sikereket is meg akarunk tartani egy hiba ellenére", en: "Use `Promise.allSettled` when you want all outcomes even if one task rejects", zh: "当某个子任务失败时仍需收集其他任务结果时，使用 `Promise.allSettled`" }, { hu: "`Promise.allSettled` nem aszinkron", en: "`Promise.allSettled` is synchronous", zh: "`Promise.allSettled` 是同步的" }, { hu: "Mindkettő azonnal eldob minden eredményt hiba esetén", en: "Both discard all results on one error", zh: "两者遇错都会丢弃全部结果" }],
      ans: 0,
      exp: { hu: "Többágensű futtatáskor a `Promise.allSettled` megakadályozza, hogy egy elbukó alágens eldobja a többi eredményét.", en: "In multi-agent pipelines, `Promise.allSettled` ensures one failed sub-agent never discards sibling results.", zh: "在多智能体编排中，`Promise.allSettled` 确保单个子任务失败不会丢失其他分支成果。" }
    }
  },
  {
    id: "typed-errors", num: 20, track: "systems", tier: "free",
    title: { hu: "Típusos hibakezelés (`catch (err: unknown)`)", en: "Typed Error Handling (`catch (err: unknown)`)", zh: "类型安全错误处理（`catch (err: unknown)`）" },
    summary: {
      hu: "Kezeld biztonságosan a `catch` blokk `unknown` kivételeit `instanceof Error` szűkítéssel.",
      en: "Handle `unknown` caught exceptions cleanly using `instanceof Error` and typed error helpers.",
      zh: "用 `instanceof Error` 安全收窄 `catch` 块中默认的 `unknown` 异常对象。"
    },
    agenticNote: {
      hu: "A `useUnknownInCatchVariables: true` megakadályozza, hogy egy nem-Error kivétel miatt elhasaljon a hibanaplózó ágens.",
      en: "`useUnknownInCatchVariables: true` stops error loggers from crashing when third-party code throws non-Error values.",
      zh: "`useUnknownInCatchVariables: true` 可防止第三方库抛出非 Error 值时导致日志器二次崩溃。"
    },
    code: `function errorMessage(err: unknown): string {\n  if (err instanceof Error) return err.message;\n  return String(err);\n}\ntry {\n  throw new Error("Rate limit 429");\n} catch (err: unknown) {\n  console.log("Handled:", errorMessage(err));\n}`,
    steps: [
      { line: 5, state: [{ k: "thrown", v: "Error(\"Rate limit 429\")" }], out: [], explain: { hu: "A `try` blokk kivételt dob egy szimulált 429-es API korlátnál.", en: "The `try` block throws a simulated 429 rate-limit error.", zh: "`try` 块抛出一个模拟的 429 限流异常。" } },
      { line: 1, state: [{ k: "err (narrowed)", v: "Error" }], out: [], explain: { hu: "Az `instanceof Error` szűkíti az `unknown` értéket, így az `err.message` biztonságosan olvasható.", en: "`instanceof Error` narrows `unknown` so `err.message` is completely type-safe.", zh: "`instanceof Error` 将 `unknown` 收窄为 `Error`，可安全读取 `err.message`。" } },
      { line: 7, state: [{ k: "stdout", v: "Handled: Rate limit 429" }], out: ["Handled: Rate limit 429"], explain: { hu: "A hiba üzenete biztonságosan kiíródott, akármit is dobtak el.", en: "The error message logs cleanly regardless of what was thrown.", zh: "无论抛出何种值，都能安全提取并打印错误信息。" } }
    ],
    quiz: {
      q: { hu: "Miért `unknown` a `catch (err)` alapértelmezett típusa szigorú módban?", en: "Why is `catch (err)` typed as `unknown` under strict mode?", zh: "为什么严格模式下 `catch (err)` 的默认类型是 `unknown`？" },
      opts: [{ hu: "Mert JavaScriptben bármi (akár egy string vagy szám is) eldobható `throw`-val", en: "Because JavaScript allows throwing any value, not only `Error` instances", zh: "因为 JavaScript 允许 `throw` 任意值，而不仅是 `Error` 实例" }, { hu: "Mert a `catch` sosem fut le", en: "Because `catch` never runs", zh: "因为 `catch` 永不执行" }, { hu: "Mert nincs `Error` osztály TS-ben", en: "Because `Error` does not exist in TS", zh: "因为 TS 中没有 `Error` 类" }],
      ans: 0,
      exp: { hu: "Az `unknown` rákényszeríti a fejlesztőt az `instanceof Error` ellenőrzésre, elkerülve a másodlagos hibákat.", en: "`unknown` forces explicit narrowing before accessing `.message` or `.stack`.", zh: "`unknown` 强制开发者在读取 `.message` 前显式校验，避免二次异常。" }
    }
  },
  {
    id: "esm-tsconfig", num: 21, track: "systems", tier: "free",
    title: { hu: "ESM modulok és `tsconfig.json`", en: "ESM Modules & `tsconfig.json`", zh: "ESM 模块与 `tsconfig.json` 配置" },
    summary: {
      hu: "Konfiguráld helyesen a modern `NodeNext` / `Bundler` modul-feloldást és az `import type` szintaxist.",
      en: "Configure modern ESM (`\"type\": \"module\"`), `moduleResolution`, and zero-cost `import type`.",
      zh: "正确配置现代 ESM、`moduleResolution` 与零运行时开销的 `import type`。"
    },
    agenticNote: {
      hu: "A `verbatimModuleSyntax: true` + `import type` megakadályozza a körkörös futásidejű importokat nagy MCP monorepókban.",
      en: "`verbatimModuleSyntax: true` with `import type` prevents circular runtime imports in large MCP monorepos.",
      zh: "`verbatimModuleSyntax: true` 配合 `import type` 可彻底杜绝大型 MCP Monorepo 中的循环导入。"
    },
    code: `// tsconfig.json -> "strict": true, "verbatimModuleSyntax": true\nimport type { IncomingMessage } from "node:http";\nexport interface RouteMeta { path: string; method: "GET" | "POST" }\nexport const healthRoute: RouteMeta = { path: "/health", method: "GET" };\nconsole.log(healthRoute.method, healthRoute.path);`,
    steps: [
      { line: 1, state: [{ k: "import type", v: "erased from JS output" }], out: [], explain: { hu: "Az `import type` kizárólag a fordítónak szól — 0 bájt futásidejű import marad utána.", en: "`import type` is 100% erased at emit time, leaving zero runtime dependency.", zh: "`import type` 在编译输出时完全擦除，零运行时依赖。" } },
      { line: 3, state: [{ k: "healthRoute", v: "RouteMeta (exported ESM)" }], out: [], explain: { hu: "A szabványos ESM `export const` zökkenőmentesen működik Node, Bun, Deno és böngészőkben is.", en: "Standard ESM `export const` works identically across Node, Bun, Deno, and browsers.", zh: "标准 ESM `export const` 在 Node、Bun、Deno 与浏览器间无缝通用。" } },
      { line: 4, state: [{ k: "stdout", v: "GET /health" }], out: ["GET /health"], explain: { hu: "Tiszta ESM export és típusbiztos kiírás.", en: "Clean ESM module execution.", zh: "纯净 ESM 模块正常执行。" } }
    ],
    quiz: {
      q: { hu: "Mit kényszerít ki a `verbatimModuleSyntax: true` beállítás?", en: "What does `verbatimModuleSyntax: true` enforce?", zh: "`verbatimModuleSyntax: true` 强制要求什么？" },
      opts: [{ hu: "A csak-típus importokat kötelező `import type`-pal jelölni, elkerülve a rejtett futásidejű importokat", en: "Type-only imports must use `import type`, preventing accidental runtime imports", zh: "仅用于类型的导入必须显式使用 `import type`，避免隐式运行时副作用" }, { hu: "CommonJS-re fordít", en: "Forces CommonJS output", zh: "强制编译为 CommonJS" }, { hu: "Tiltja az exportot", en: "Disables exports", zh: "禁止导出" }],
      ans: 0,
      exp: { hu: "Így a `tsx`, `esbuild`, `swc` és `tsc` pontosan ugyanazt a futásidejű JS importlistát állítja elő.", en: "It keeps `tsc`, `esbuild`, `tsx`, and Bun 100% aligned on which imports survive to runtime.", zh: "这保证了 `tsc`、`esbuild`、`tsx` 与 Bun 对保留哪些导入完全一致。" }
    }
  },
  {
    id: "strict-indexed", num: 22, track: "systems", tier: "free",
    title: { hu: "Szigorú mód és `noUncheckedIndexedAccess`", en: "Strict Mode & `noUncheckedIndexedAccess`", zh: "严格模式与 `noUncheckedIndexedAccess`" },
    summary: {
      hu: "Kapcsold be a legfontosabb rejtett TypeScript biztonsági kapcsolót a tömb- és kulcs-indexelésekhez.",
      en: "Enable the single highest-ROI strict flag to catch out-of-bounds array and dictionary lookups.",
      zh: "开启投入产出比最高的严格编译选项，在编译期捕获数组与字典越界访问。"
    },
    agenticNote: {
      hu: "Ágensek gyakran indexelnek üres keresési találatokat (`hits[0]`); `noUncheckedIndexedAccess` nélkül ez futásidejű `TypeError`!",
      en: "Agents frequently index empty search results (`hits[0]`); without `noUncheckedIndexedAccess`, that crashes at runtime!",
      zh: "智能体常索引空检索结果（`hits[0]`），开启 `noUncheckedIndexedAccess` 可从源头杜绝崩溃！"
    },
    code: `// tsconfig.json -> "noUncheckedIndexedAccess": true\nconst hits: string[] = ["docs/mcp.md"];\nconst topHit = hits[0]; // inferred: string | undefined\nconst label = topHit ? topHit.toUpperCase() : "NO_MATCH";\nconsole.log(label);`,
    steps: [
      { line: 2, state: [{ k: "topHit", v: "string | undefined" }], out: [], explain: { hu: "Bekapcsolt `noUncheckedIndexedAccess` mellett a `hits[0]` típusa `string | undefined`!", en: "With `noUncheckedIndexedAccess`, `hits[0]` is typed as `string | undefined`!", zh: "开启 `noUncheckedIndexedAccess` 后，`hits[0]` 自动推断为 `string | undefined`！" } },
      { line: 3, state: [{ k: "label", v: "\"DOCS/MCP.MD\"" }], out: [], explain: { hu: "A `topHit ? ... : \"NO_MATCH\"` őr kötelezővé teszi az üres tömb kezelését.", en: "The guard forces handling empty arrays cleanly instead of crashing on `.toUpperCase()`.", zh: "三元守卫强制处理空数组情况，杜绝 `.toUpperCase()` 空指针异常。" } },
      { line: 4, state: [{ k: "stdout", v: "DOCS/MCP.MD" }], out: ["DOCS/MCP.MD"], explain: { hu: "Biztonságos, pánikmentes eredmény.", en: "Safe, crash-free result.", zh: "安全无崩溃的结果输出。" } }
    ],
    quiz: {
      q: { hu: "Benne van-e a `noUncheckedIndexedAccess` alapból a `\"strict\": true` csomagban?", en: "Is `noUncheckedIndexedAccess` included automatically inside `\"strict\": true`?", zh: "`noUncheckedIndexedAccess` 默认包含在 `\"strict\": true` 中吗？" },
      opts: [{ hu: "Nem — külön kell bekapcsolni a `tsconfig.json`-ban, és minden új projektben ajánlott!", en: "No — you must enable it explicitly in `tsconfig.json`, and every modern project should!", zh: "不包含——必须在 `tsconfig.json` 中显式开启，强烈建议所有新项目启用！" }, { hu: "Igen, mindig be van kapcsolva", en: "Yes, always enabled", zh: "是的，默认开启" }, { hu: "Csak JavaScript fájlokra hat", en: "Only affects JS files", zh: "仅影响 JS 文件" }],
      ans: 0,
      exp: { hu: "A `\"strict\": true` nem kapcsolja be automatikusan, ezért mindig add hozzá kézzel a `tsconfig.json`-hoz!", en: "`\"strict\": true` leaves it off for legacy compatibility — always opt in explicitly!", zh: "出于兼容考虑 `strict: true` 未默认包含它，务必手动开启！" }
    }
  },
  {
    id: "decorators-metadata", num: 23, track: "systems", tier: "free",
    title: { hu: "Szabványos dekorátorok és metaadatok", en: "ECMAScript Decorators & Metadata", zh: "标准装饰器与元数据" },
    summary: {
      hu: "Használd a TypeScript 5+ szabványos Stage-3 dekorátorait naplózáshoz, méréshez és jogosultság-ellenőrzéshez.",
      en: "Use TypeScript 5+ standard Stage-3 decorators for clean telemetry, timing, and guards.",
      zh: "运用 TypeScript 5+ 标准 Stage-3 装饰器实现优雅的遥测、计时与权限拦截。"
    },
    agenticNote: {
      hu: "A `@traced` dekorátor egyetlen sorral mérheti minden ágens-eszköz késleltetését és sikerarányát.",
      en: "A `@traced` decorator instruments every agent tool method with latency telemetry in one line.",
      zh: "一行 `@traced` 装饰器即可为所有智能体工具方法注入延迟遥测。"
    },
    code: `function traced<This, Args extends unknown[], Ret>(\n  fn: (this: This, ...args: Args) => Ret,\n  ctx: ClassMethodDecoratorContext\n) {\n  return function (this: This, ...args: Args): Ret {\n    console.log(\`[trace] \${String(ctx.name)}\`);\n    return fn.apply(this, args);\n  };\n}\nclass Runner {\n  @traced run(task: string) { return \`done:\${task}\`; }\n}\nconsole.log(new Runner().run("lint"));`,
    steps: [
      { line: 0, state: [{ k: "decorator", v: "Stage-3 TS 5+ (no experimental flag)" }], out: [], explain: { hu: "A TypeScript 5+ dekorátorok `ClassMethodDecoratorContext`-et kapnak és teljesen típusbiztosak.", en: "TS 5+ standard decorators receive `ClassMethodDecoratorContext` with full generic type safety.", zh: "TS 5+ 标准装饰器接收 `ClassMethodDecoratorContext`，具备完整泛型类型安全。" } },
      { line: 10, state: [{ k: "method", v: "@traced run(task: string)" }], out: [], explain: { hu: "A `@traced` becsomagolja a `run` metódust anélkül, hogy megváltoztatná a szignatúráját.", en: "`@traced` wraps `run` while preserving its exact parameter and return types.", zh: "`@traced` 包装了 `run` 方法且完整保留其参数与返回类型。" } },
      { line: 12, state: [{ k: "stdout", v: "traced + result" }], out: ["[trace] run", "done:lint"], explain: { hu: "Híváskor előbb a nyomkövető napló fut le, majd az eredeti eredmény tér vissza.", en: "Calling `.run(\"lint\")` logs the trace and returns the original result.", zh: "调用 `.run(\"lint\")` 先打印追踪日志，再返回原始执行结果。" } }
    ],
    quiz: {
      q: { hu: "Szükséges-e az `experimentalDecorators` kapcsoló a TypeScript 5+ szabványos dekorátoraihoz?", en: "Do TypeScript 5+ standard ECMAScript decorators require `experimentalDecorators`?", zh: "TypeScript 5+ 标准装饰器需要开启 `experimentalDecorators` 吗？" },
      opts: [{ hu: "Nem — a Stage-3 szabványos dekorátorok alapértelmezetten működnek nélküle", en: "No — Stage-3 standard decorators work out of the box without it", zh: "不需要——标准 Stage-3 装饰器开箱即用" }, { hu: "Igen, mindig kötelező", en: "Yes, always required", zh: "必须开启" }, { hu: "Csak böngészőben működnek", en: "Only work in browsers", zh: "仅在浏览器可用" }],
      ans: 0,
      exp: { hu: "A TypeScript 5+ natívan támogatja a szabványos ECMAScript dekorátorokat extra flag nélkül.", en: "TypeScript 5+ supports standard ECMAScript decorators natively without legacy flags.", zh: "TypeScript 5+ 原生支持标准 ECMAScript 装饰器，无需旧实验开关。" }
    }
  },
  {
    id: "runtimes-tooling", num: 24, track: "systems", tier: "free",
    title: { hu: "Node.js / Bun / Deno TypeScript futtatás", en: "Node.js / Bun / Deno Tooling", zh: "Node.js / Bun / Deno 运行时工具链" },
    summary: {
      hu: "Futtass `.ts` fájlokat közvetlenül Node 22.6+ type-strippinggel, Bunnal vagy Denóval — és tudd, mikor kell `tsc`!",
      en: "Run `.ts` files natively in Node 22.6+ type-stripping, Bun, or Deno — while keeping `tsc --noEmit` for checking.",
      zh: "使用 Node 22.6+ 原生类型剥离、Bun 或 Deno 直接运行 `.ts`，并用 `tsc --noEmit` 把关类型安全。"
    },
    agenticNote: {
      hu: "A Node `--experimental-strip-types`, a `tsx` és a Bun villámgyorsan futtatnak, de csak a `tsc --noEmit` ellenőrzi valóban a típusokat!",
      en: "Node type-stripping, `tsx`, and Bun execute instantly, but ONLY `tsc --noEmit` actually type-checks your code!",
      zh: "Node 类型剥离、`tsx` 与 Bun 启动极快，但只有 `tsc --noEmit` 才会真正执行类型检查！"
    },
    code: `// Run: node src/index.ts  |  bun src/index.ts  |  deno run src/index.ts\n// Check: pnpm exec tsc --noEmit\nconst runtime = typeof Bun !== "undefined" ? "Bun" : "Node/Web";\nconst erasableOnly: string = "no-enum-runtime-emit";\nconsole.log(\`runtime=\${runtime} mode=\${erasableOnly}\`);`,
    steps: [
      { line: 0, state: [{ k: "execution", v: "Node 22.6+ / Bun / Deno" }], out: [], explain: { hu: "A modern futtatókörnyezetek build lépés nélkül eltávolítják a típus-annotációkat.", en: "Modern runtimes strip erasable TypeScript syntax directly with zero build step.", zh: "现代运行时可直接剥离可擦除类型语法，免去构建步骤。" } },
      { line: 1, state: [{ k: "typecheck", v: "tsc --noEmit (mandatory in CI)" }], out: [], explain: { hu: "A CI-ban és ágens-ellenőrzésben mindig futtasd a `tsc --noEmit`-et, mert a type-stripping nem ellenőriz típusokat!", en: "Always pair runtime execution with `tsc --noEmit` in CI because type-stripping skips type checking!", zh: "CI 与智能体验证中务必配合 `tsc --noEmit`，因为类型剥离不做类型检查！" } },
      { line: 4, state: [{ k: "stdout", v: "runtime=Node/Web mode=no-enum-runtime-emit" }], out: ["runtime=Node/Web mode=no-enum-runtime-emit"], explain: { hu: "Az `erasableSyntaxOnly` kompatibilis kód minden modern futtatóban azonnal fut.", en: "`erasableSyntaxOnly`-compatible code runs anywhere seamlessly.", zh: "遵循 `erasableSyntaxOnly` 的代码可在所有现代运行时无缝启动。" } }
    ],
    quiz: {
      q: { hu: "Ellenőrzi-e a típusokat a Node.js natív type-stripping futtatása?", en: "Does Node.js native type-stripping perform full TypeScript type checking?", zh: "Node.js 原生类型剥离运行会执行完整的 TypeScript 类型检查吗？" },
      opts: [{ hu: "Nem — csak eltávolítja a típusokat; a valódi ellenőrzéshez mindig kell `tsc --noEmit`", en: "No — it only strips syntax; you still run `tsc --noEmit` to verify types", zh: "不会——它只剥离语法，真正校验类型仍需运行 `tsc --noEmit`" }, { hu: "Igen, kiváltja a `tsc`-t", en: "Yes, it replaces `tsc`", zh: "会，完全替代 `tsc`" }, { hu: "Csak fájl-írásnál ellenőrzi", en: "Only on file writes", zh: "仅在写文件时检查" }],
      ans: 0,
      exp: { hu: "A futtatók a sebességért csak törlik a típusokat; a típusbiztonságot a `tsc --noEmit` adja.", en: "Runtimes strip types for instant startup; `tsc --noEmit` remains the source of truth for type safety.", zh: "运行时为极致启动速度仅做剥离，类型安全的权威守门人仍是 `tsc --noEmit`。" }
    }
  },
  {
    id: "zod-validation", num: 25, track: "systems", tier: "free",
    title: { hu: "Zod futásidejű séma-validáció", en: "Zod Runtime Validation", zh: "Zod 运行时 Schema 校验" },
    summary: {
      hu: "Hidalj át a fordítási és a futásidejű világ között: validálj külső bemeneteket Zod-dal és `z.infer`-rel.",
      en: "Bridge compile-time types and untrusted runtime payloads using Zod and `z.infer`.",
      zh: "用 Zod 与 `z.infer` 打通编译期类型与不可信运行时数据的安全边界。"
    },
    agenticNote: {
      hu: "A Zod a TypeScript AI ökoszisztéma alapköve: a Vercel AI SDK, az MCP SDK és az OpenAI Structured Outputs mind erre épül.",
      en: "Zod is the backbone of Agentic TypeScript — powering MCP SDK, Vercel AI SDK, and OpenAI Structured Outputs.",
      zh: "Zod 是智能体 TypeScript 的基石，同时驱动 MCP SDK、Vercel AI SDK 与结构化输出。"
    },
    code: `import { z } from "zod";\nconst ToolCallSchema = z.object({\n  tool: z.enum(["read_file", "run_tsc"]),\n  timeoutMs: z.number().int().positive().max(30000),\n}).strict();\ntype ToolCall = z.infer<typeof ToolCallSchema>;\nconst parsed: ToolCall = ToolCallSchema.parse({ tool: "run_tsc", timeoutMs: 5000 });\nconsole.log(parsed.tool, parsed.timeoutMs);`,
    steps: [
      { line: 1, state: [{ k: "schema", v: "strict Zod object" }], out: [], explain: { hu: "A `.strict()` visszautasít minden extra, hallucinált kulcsot futásidőben.", en: "`.strict()` rejects any unexpected or hallucinated fields at runtime.", zh: "`.strict()` 会在运行时拒绝任何多余或模型幻觉生成的字段。" } },
      { line: 5, state: [{ k: "ToolCall", v: "{ tool: \"read_file\" | \"run_tsc\"; timeoutMs: number }" }], out: [], explain: { hu: "A `z.infer` automatikusan kinyeri a pontos TypeScript típust a Zod sémából.", en: "`z.infer` extracts the exact static TypeScript type directly from the schema.", zh: "`z.infer` 直接从 Zod Schema 自动派生静态 TypeScript 类型。" } },
      { line: 7, state: [{ k: "stdout", v: "run_tsc 5000" }], out: ["run_tsc 5000"], explain: { hu: "Validált bemenet + 100%-os statikus típus egyetlen definícióból.", en: "Validated runtime data + 100% static type safety from one definition.", zh: "一份定义同时获得运行时校验与静态类型安全。" } }
    ],
    quiz: {
      q: { hu: "Mi a különbség a `schema.parse(x)` és a `schema.safeParse(x)` között?", en: "What is the difference between `schema.parse(x)` and `schema.safeParse(x)`?", zh: "`schema.parse(x)` 与 `schema.safeParse(x)` 有什么区别？" },
      opts: [{ hu: "A `parse` hibát dob, míg a `safeParse` `{ success: true, data } | { success: false, error }` uniót ad vissza", en: "`parse` throws on failure, whereas `safeParse` returns a discriminated `{ success, data | error }` union", zh: "`parse` 校验失败会抛异常，而 `safeParse` 返回可辨识联合 `{ success, data | error }`" }, { hu: "A `safeParse` nem ellenőrzi a mezőket", en: "`safeParse` skips validation", zh: "`safeParse` 不做校验" }, { hu: "Csak szinkron/aszinkron különbség", en: "Only sync vs async", zh: "仅同步与异步区别" }],
      ans: 0,
      exp: { hu: "Ágens tool handlerekben a `safeParse` ideális, mert kivétel nélkül ad olvasható hibalistát az LLM-nek.", en: "In agent tools, `safeParse` lets you return clean validation errors to the LLM without crashing.", zh: "在智能体工具中，`safeParse` 可无异常地把清晰校验错误反馈给 LLM。" }
    }
  },
  {
    id: "cli-args", num: 26, track: "production", tier: "free",
    title: { hu: "CLI argumentumok (`node:util` `parseArgs`)", en: "CLI Arguments (`node:util` `parseArgs`)", zh: "CLI 命令行参数解析（`parseArgs`）" },
    summary: {
      hu: "Építs zéró-függőségű, típusos TypeScript CLI eszközöket a beépített `node:util` `parseArgs` API-val.",
      en: "Build zero-dependency typed TypeScript CLIs using Node's built-in `parseArgs`.",
      zh: "用 Node 内置 `node:util` 的 `parseArgs` 构建零依赖强类型 TypeScript CLI 工具。"
    },
    agenticNote: {
      hu: "A determinisztikus CLI zászlók (`--strict`, `--json`) teszik a TypeScript eszközöket tökéletesen hívhatóvá shell ágensek számára.",
      en: "Deterministic CLI flags (`--strict`, `--json`) make TypeScript scripts effortless for coding agents to invoke.",
      zh: "确定性的命令行参数（`--strict`、`--json`）让编码智能体能稳定调用你的脚本。"
    },
    code: `import { parseArgs } from "node:util";\nconst { values } = parseArgs({\n  args: ["--mode", "audit", "--strict"],\n  options: {\n    mode: { type: "string", default: "check" },\n    strict: { type: "boolean", default: false },\n  },\n});\nconsole.log(\`mode=\${values.mode} strict=\${values.strict}\`);`,
    steps: [
      { line: 1, state: [{ k: "options", v: "{ mode: string, strict: boolean }" }], out: [], explain: { hu: "A `parseArgs` a deklarált `options` alapján automatikusan típusozza a `values` mezőket.", en: "`parseArgs` infers exact types for `values.mode` and `values.strict` from `options`.", zh: "`parseArgs` 根据 `options` 定义自动推断 `values` 各字段的类型。" } },
      { line: 8, state: [{ k: "values", v: "{ mode: \"audit\", strict: true }" }], out: ["mode=audit strict=true"], explain: { hu: "Külső csomag nélkül, tisztán feldolgozott CLI paraméterek.", en: "Zero external dependencies, cleanly parsed CLI flags.", zh: "零第三方依赖完成强类型命令行参数解析。" } }
    ],
    quiz: {
      q: { hu: "Miért előnyös a `--json` kimeneti zászló egy CLI-ben, amit AI ágensek is használnak?", en: "Why add a `--json` flag to CLIs invoked by AI agents?", zh: "为什么供 AI 智能体调用的 CLI 工具应提供 `--json` 输出选项？" },
      opts: [{ hu: "Mert a gépi JSON kimenet determinisztikusan parse-olható ANSI színezés és törékeny regex nélkül", en: "Structured JSON parses deterministically without ANSI color codes or brittle regexes", zh: "结构化 JSON 可被确定性解析，免去 ANSI 颜色码与脆弱正则" }, { hu: "Mert kisebb a bináris", en: "Smaller binary", zh: "体积更小" }, { hu: "Mert letiltja a Node-ot", en: "Disables Node", zh: "禁用 Node" }],
      ans: 0,
      exp: { hu: "A strukturált `--json` kimenet jelentősen növeli az ágensek megbízhatóságát.", en: "Machine-readable `--json` output dramatically boosts agent tool reliability.", zh: "机器可读的 `--json` 输出可显著提升智能体调用的可靠性。" }
    }
  },
  {
    id: "package-pnpm", num: 27, track: "production", tier: "free",
    title: { hu: "`package.json` és `pnpm` munkaterületek", en: "`package.json` & pnpm Workspaces", zh: "`package.json` 与 pnpm 工作区" },
    summary: {
      hu: "Szervezz többcsomagos TypeScript monorepókat szigorú `pnpm` lockfile-lal és típusos `exports` térképpel.",
      en: "Structure multi-package TypeScript monorepos with strict `pnpm` workspaces and `exports` maps.",
      zh: "使用严格的 `pnpm` 工作区与 `exports` 映射组织多包 TypeScript Monorepo。"
    },
    agenticNote: {
      hu: "A `pnpm` szigorú `node_modules` szerkezete megakadályozza a fantom-függőségeket, amelyeket az AI ágensek véletlenül importálnának.",
      en: "`pnpm`'s strict `node_modules` blocks phantom dependencies that AI agents might accidentally import.",
      zh: "`pnpm` 的严格 `node_modules` 隔离机制能拦截智能体误引入幽灵依赖。"
    },
    code: `const pkg = {\n  name: "@academy/agent-core",\n  type: "module",\n  exports: { ".": { types: "./dist/index.d.ts", import: "./dist/index.js" } },\n  scripts: { typecheck: "tsc --noEmit", test: "vitest run" },\n} as const;\nconsole.log(pkg.name, pkg.scripts.typecheck);`,
    steps: [
      { line: 2, state: [{ k: "type", v: "\"module\" (ESM)" }], out: [], explain: { hu: "A `\"type\": \"module\"` natív ES-modulokra állítja a csomagot.", en: "`\"type\": \"module\"` opts the package into native ESM.", zh: "`\"type\": \"module\"` 将包启用为原生 ES 模块。" } },
      { line: 3, state: [{ k: "exports", v: "types + import entrypoints" }], out: [], explain: { hu: "A `types` feltétel mindig első helyen áll az `exports` objektumban, hogy `tsc` megtalálja a `.d.ts` fájlokat.", en: "Place `types` first inside `exports` so `tsc` resolves `.d.ts` declarations reliably.", zh: "将 `types` 放在 `exports` 首位，确保 `tsc` 准确解析 `.d.ts` 声明文件。" } },
      { line: 6, state: [{ k: "stdout", v: "@academy/agent-core tsc --noEmit" }], out: ["@academy/agent-core tsc --noEmit"], explain: { hu: "Tisztán definiált csomagszerződés és ellenőrző scriptek.", en: "Clean package contract and verification scripts.", zh: "清晰规范的包契约与类型检查脚本。" } }
    ],
    quiz: {
      q: { hu: "Miért blokkolja a `pnpm` a fantom-függőségeket?", en: "Why does `pnpm` prevent phantom dependencies?", zh: "为什么 `pnpm` 能防止幽灵依赖？" },
      opts: [{ hu: "Csak a `package.json`-ban ténylegesen deklarált csomagok láthatók közvetlenül a `node_modules` gyökerében", en: "Only packages explicitly listed in `package.json` are exposed at the top level of `node_modules`", zh: "只有显式写在 `package.json` 中的依赖才暴露在顶层 `node_modules`" }, { hu: "Mert nem használ JSON-t", en: "Because it avoids JSON", zh: "因为它不用 JSON" }, { hu: "Mert törli a típusokat", en: "Because it deletes types", zh: "因为它删除类型" }],
      ans: 0,
      exp: { hu: "A szigorú függőségi gráf garantálja a reprodukálható buildeket helyben és CI-ban is.", en: "A strict dependency graph guarantees reproducible builds locally and in CI.", zh: "严格的依赖图确保本地与 CI 构建 100% 可复现。" }
    }
  }
];
