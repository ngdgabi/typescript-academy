// Agentic TypeScript Blueprint Studio — 5 production-ready agentic architectures (HU / EN / 中文)
window.TS_AGENTIC_BLUEPRINTS = [
  {
    id: "mcp-server",
    tier: "free",
    tag: "MCP · ZOD SDK",
    title: {
      hu: "Típusbiztos MCP Szerver (@modelcontextprotocol/sdk)",
      en: "Type-Safe MCP Server (@modelcontextprotocol/sdk)",
      zh: "类型安全 MCP 服务器（@modelcontextprotocol/sdk）"
    },
    summary: {
      hu: "Készíts Model Context Protocol (MCP) szervert stdio / Streamable HTTP felett Zod validációval, amely determinisztikus TypeScript eszközöket ad Antigravity, Claude vagy Cursor ágenseknek.",
      en: "Build a Model Context Protocol (MCP) server over stdio with Zod validation that exposes schema-enforced TypeScript tools to Antigravity, Claude, or Cursor agents.",
      zh: "使用官方 `@modelcontextprotocol/sdk` 与 Zod 构建 stdio MCP 服务器，向 Antigravity、Claude 或 Cursor 智能体安全暴露强类型工具。"
    },
    packageJson: `{
  "name": "ts-academy-mcp-server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "typecheck": "tsc --noEmit",
    "start": "tsx src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.12.0",
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.8.0"
  }
}`,
    code: `import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "ts-academy-mcp",
  version: "1.0.0",
});

const AuditPolicySchema = {
  packageName: z.string().min(1),
  strictNullChecks: z.boolean(),
};

server.tool(
  "audit_ts_policy",
  "Audit TypeScript strictness policy for a workspace package",
  AuditPolicySchema,
  async ({ packageName, strictNullChecks }) => {
    const status = strictNullChecks ? "verified_strict" : "remediation_needed";
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({
            package: packageName,
            status,
            compiler: "tsc --strict --noUncheckedIndexedAccess",
          }),
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
await server.connect(transport);`,
    agentsMd: `# AGENTS.md — TypeScript MCP Server Contract
- Validate all MCP tool arguments via strict Zod schemas (never accept \`any\`).
- Return structured \`{ isError: true, content: [...] }\` on recoverable failures instead of crashing stdio.
- Before claiming any edit complete, run:
  1. \`pnpm exec tsc --noEmit\`
  2. \`pnpm test\`
  3. \`pnpm lint\``,
    flow: {
      hu: [
        "1. Kliens (Antigravity / Claude) küldi: tools/call",
        "2. Zod szigorú futásidejű séma-validálás (hallucinált mezők blokkolva)",
        "3. Típusos TypeScript handler determinisztikus végrehajtása",
        "4. Strukturált MCP JSON-RPC válasz visszaadása az ágens ciklusnak"
      ],
      en: [
        "1. Host Agent sends JSON-RPC tools/call",
        "2. Zod strictly validates arguments (blocks hallucinated fields)",
        "3. Typed TypeScript handler executes cleanly over ESM",
        "4. Structured MCP response returns to the reasoning loop"
      ],
      zh: [
        "1. 宿主智能体发送 JSON-RPC tools/call 请求",
        "2. Zod 严格校验参数 Schema（拦截模型幻觉字段）",
        "3. 强类型 ESM TypeScript 处理函数确定性执行",
        "4. 返回结构化 MCP 响应供智能体继续推理"
      ]
    }
  },
  {
    id: "tsc-loop",
    tier: "free",
    tag: "SELF-HEALING · TSC",
    title: {
      hu: "Fordító-vezérelt Önjavító Harness (`tsc --noEmit` + Vitest)",
      en: "`tsc --noEmit` + Vitest Self-Healing Harness",
      zh: "`tsc --noEmit` + Vitest 编译器闭环自修复引擎"
    },
    summary: {
      hu: "Csatold vissza a `tsc --noEmit` diagnosztikát és a Vitest JSON riportot az LLM javító hurkába, hogy az ágens önállóan javítsa a típus- és teszthibákat.",
      en: "Feed structured `tsc --noEmit` compiler diagnostics and Vitest test results straight back into an LLM repair loop with strict max-attempt budgets.",
      zh: "将 `tsc --noEmit` 诊断信息与 Vitest 测试报告直接回传给 LLM 修复闭环，并附带最大重试预算。"
    },
    packageJson: `{
  "name": "ts-self-healing-harness",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "verify": "tsc --noEmit && vitest run --reporter=json",
    "start": "tsx src/index.ts"
  },
  "dependencies": {
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.8.0",
    "vitest": "^3.0.0"
  }
}`,
    code: `import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

type GateResult =
  | { ok: true; gate: "tsc" | "vitest" }
  | { ok: false; gate: "tsc" | "vitest"; diagnostics: string };

async function runGate(gate: "tsc" | "vitest", args: string[]): Promise<GateResult> {
  try {
    await execFileAsync("pnpm", ["exec", gate, ...args], { timeout: 15_000 });
    return { ok: true, gate };
  } catch (err) {
    const out = (err as { stdout?: string; stderr?: string });
    return { ok: false, gate, diagnostics: \`\${out.stdout ?? ""}\\n\${out.stderr ?? ""}\`.trim() };
  }
}

export async function verifyPatch(maxAttempts = 3): Promise<string> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const tsc = await runGate("tsc", ["--noEmit", "--pretty", "false"]);
    if (!tsc.ok) {
      console.log(\`[attempt \${attempt}] feeding tsc errors to LLM:\`, tsc.diagnostics.slice(0, 140));
      continue;
    }
    const tests = await runGate("vitest", ["run"]);
    if (tests.ok) return \`VERIFIED_GREEN on attempt \${attempt}\`;
    console.log(\`[attempt \${attempt}] feeding Vitest failure to LLM\`);
  }
  return "ESCALATE_TO_HUMAN: budget exhausted";
}`,
    agentsMd: `# AGENTS.md — Compiler-in-the-Loop Repair Rules
- Never silence errors with \`@ts-ignore\`, \`@ts-expect-error\`, or \`as any\`.
- Run \`tsc --noEmit\` before \`vitest run\` so structural type bugs fail fast.
- Hard-cap self-healing retries at 3 attempts to prevent runaway token spend.`,
    flow: {
      hu: [
        "1. Ágens javaslatot ír (TypeScript patch)",
        "2. `tsc --noEmit --pretty false` pontos fájl+sor hibát ad",
        "3. Ha a típusok zöldek, a `vitest run` ellenőrzi a viselkedést",
        "4. Hiba esetén célzott javítás max. 3 kísérletig, különben eszkaláció"
      ],
      en: [
        "1. Agent generates a candidate TypeScript patch",
        "2. `tsc --noEmit --pretty false` extracts exact file/line errors",
        "3. Once type-clean, `vitest run` verifies runtime behavior",
        "4. Loop repairs up to 3 attempts or escalates cleanly to human"
      ],
      zh: [
        "1. 智能体生成候选 TypeScript 补丁",
        "2. `tsc --noEmit --pretty false` 捕获精确的文件与行号错误",
        "3. 类型通过后由 `vitest run` 验证运行时逻辑",
        "4. 最多自修复 3 轮，超限则优雅升级交由人工接管"
      ]
    }
  },
  {
    id: "abort-pipeline",
    tier: "free",
    tag: "CONCURRENCY · ABORT",
    title: {
      hu: "Többágensű `AbortController` & Async Queue Pipeline",
      en: "Multi-Agent `AbortController` & Async Queue Pipeline",
      zh: "多智能体 `AbortController` 与并发队列管线"
    },
    summary: {
      hu: "Korlátozott párhuzamosságú munkás-sor (worker pool) szigorú idő- és token-kvótával, amely `AbortSignal` segítségével megszakítja az elakadt alágenseket.",
      en: "Bounded-concurrency worker pipeline with strict latency budgets and `AbortSignal.any()` cancellation so stalled sub-agents never leak resources.",
      zh: "带并发上限与延迟预算的多智能体异步队列，利用 `AbortSignal.any()` 自动取消超时子任务。"
    },
    packageJson: `{
  "name": "ts-multi-agent-queue",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "typecheck": "tsc --noEmit",
    "start": "tsx src/index.ts"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.8.0"
  }
}`,
    code: `type TaskResult =
  | { id: string; status: "ok"; summary: string }
  | { id: string; status: "aborted" | "error"; reason: string };

async function runSubAgent(id: string, signal: AbortSignal): Promise<TaskResult> {
  if (signal.aborted) {
    return { id, status: "aborted", reason: "Budget already exceeded" };
  }
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 120);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new Error("Timed out"));
    }, { once: true });
  });
  return { id, status: "ok", summary: \`Agent \${id} finished cleanly\` };
}

export async function runSupervisor(ids: string[], budgetMs = 2000): Promise<TaskResult[]> {
  const signal = AbortSignal.timeout(budgetMs);
  const settled = await Promise.allSettled(ids.map((id) => runSubAgent(id, signal)));
  return settled.map((res, i) =>
    res.status === "fulfilled"
      ? res.value
      : { id: ids[i] ?? "unknown", status: "aborted", reason: String(res.reason) }
  );
}`,
    agentsMd: `# AGENTS.md — Multi-Agent Budget & Cancellation Rules
- Propagate an \`AbortSignal\` into every \`fetch\`, SDK call, and child process.
- Use \`Promise.allSettled\` at supervisor boundaries so one failing sub-agent never crashes sibling telemetry.
- Enforce bounded concurrency (e.g., max 4 workers) to respect LLM API rate limits.`,
    flow: {
      hu: [
        "1. Supervisor létrehozza az `AbortSignal.timeout(2000)` keretet",
        "2. Több alágens párhuzamosan indul közös jelzéssel",
        "3. `Promise.allSettled` összegyűjti a sikeres és megszakított ágakat",
        "4. Nincs árva időzítő vagy beragadt HTTP kapcsolat"
      ],
      en: [
        "1. Supervisor allocates a shared `AbortSignal.timeout(2000)` budget",
        "2. Sub-agents execute concurrently with cooperative cancellation",
        "3. `Promise.allSettled` aggregates partial successes & aborts safely",
        "4. Zero leaked timers or dangling HTTP sockets"
      ],
      zh: [
        "1. 监督器创建统一的 `AbortSignal.timeout(2000)` 预算信号",
        "2. 多个子智能体携带同一取消信号并发运行",
        "3. `Promise.allSettled` 安全汇总成功与中止结果",
        "4. 自动清理定时器与连接，杜绝资源泄漏"
      ]
    }
  },
  {
    id: "local-rag",
    tier: "pro",
    tag: "PRO · LOCAL RAG",
    title: {
      hu: "Helyi Vektor RAG & Koszinusz Memória TypeScriptben",
      en: "Local Vector RAG & Cosine Memory in TypeScript",
      zh: "TypeScript 本地向量 RAG 与余弦记忆库"
    },
    summary: {
      hu: "Külső adatbázis nélküli, Float32Array-alapú koszinusz-hasonlósági keresőmotor, Zod-validált metaadat-szűréssel és token-keretes kontextus-összeállítással.",
      en: "Zero-infrastructure `Float32Array` cosine similarity engine with typed metadata filters and token-budgeted context packing for offline TS agents.",
      zh: "零外部依赖的 `Float32Array` 余弦相似度检索引擎，支持强类型元数据过滤与 Token 预算上下文打包。"
    },
    packageJson: `{
  "name": "ts-local-vector-rag",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.8.0"
  }
}`,
    code: `export interface MemoryChunk {
  readonly id: string;
  readonly text: string;
  readonly tags: readonly string[];
  readonly vector: Float32Array;
}

export function cosineSimilarity(a: Float32Array, b: Float32Array): number {
  let dot = 0, normA = 0, normB = 0;
  const len = Math.min(a.length, b.length);
  for (let i = 0; i < len; i++) {
    const va = a[i] ?? 0;
    const vb = b[i] ?? 0;
    dot += va * vb;
    normA += va * va;
    normB += vb * vb;
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom === 0 ? 0 : dot / denom;
}

export function topK(chunks: readonly MemoryChunk[], query: Float32Array, k = 3) {
  return chunks
    .map((chunk) => ({ chunk, score: cosineSimilarity(chunk.vector, query) }))
    .toSorted((a, b) => b.score - a.score)
    .slice(0, k);
}`,
    agentsMd: `# AGENTS.md — Local Vector RAG Kit (Pro)
- Store dense embeddings in \`Float32Array\` (4 bytes/dim) rather than boxed JS \`number[]\`.
- Always return chunk IDs + scores so downstream LLM citations are auditable.
- Cap retrieved context by character/token budget before injecting into prompts.`,
    flow: {
      hu: [
        "1. Dokumentumok darabolása + `Float32Array` vektorizálás",
        "2. Lekérdezés vektorának koszinusz-hasonlóság számítása",
        "3. Immutábilis `.toSorted()` rangsorolás Top-K találatra",
        "4. Forrás-azonosítóval ellátott kontextus átadása az ágensnek"
      ],
      en: [
        "1. Chunk workspace docs and embed into `Float32Array` buffers",
        "2. Compute exact cosine similarity against the query vector",
        "3. Rank immutably with `.toSorted()` and slice Top-K",
        "4. Inject cited snippets into the agent prompt within token budget"
      ],
      zh: [
        "1. 文档切块并编码为紧凑的 `Float32Array` 向量",
        "2. 与查询向量计算精确余弦相似度",
        "3. 使用不可变 `.toSorted()` 排序并截取 Top-K",
        "4. 按 Token 预算注入带引用 ID 的上下文片段"
      ]
    }
  },
  {
    id: "vm-sandbox",
    tier: "pro",
    tag: "PRO · VM SANDBOX",
    title: {
      hu: "Izolált VM / WebContainer Tool Futtató Sandbox",
      en: "Isolated VM / WebContainer Tool Execution Sandbox",
      zh: "隔离 VM / WebContainer 智能体沙箱执行器"
    },
    summary: {
      hu: "Futtass LLM által generált TypeScript/JavaScript kódrészleteket korlátozott kontextusban, szigorú CPU időkorláttal és engedélylistázott host eszközökkel.",
      en: "Execute untrusted agent-generated expressions inside a locked-down VM context with hard CPU timeouts, zero `process`/`fs` access, and allowlisted capabilities.",
      zh: "在受限 VM 上下文中执行智能体生成的代码片段，强制 CPU 超时限制，阻断 `process`/`fs` 并仅暴露白名单能力。"
    },
    packageJson: `{
  "name": "ts-agent-vm-sandbox",
  "version": "1.0.0",
  "type": "module",
  "dependencies": {
    "zod": "^3.24.2"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.8.0"
  }
}`,
    code: `import vm from "node:vm";

export type SandboxOutcome =
  | { ok: true; result: unknown; logs: string[] }
  | { ok: false; error: string };

export function runSandboxedSnippet(code: string, timeoutMs = 150): SandboxOutcome {
  const logs: string[] = [];
  const sandbox = Object.create(null) as Record<string, unknown>;
  sandbox.log = (msg: unknown) => logs.push(String(msg).slice(0, 200));
  sandbox.Math = Math;

  const context = vm.createContext(sandbox, {
    codeGeneration: { strings: false, wasm: false },
  });

  try {
    const script = new vm.Script(\`"use strict";\\n\${code}\`);
    const result = script.runInContext(context, { timeout: timeoutMs });
    return { ok: true, result, logs };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}`,
    agentsMd: `# AGENTS.md — Zero-Trust Sandbox Policy (Pro)
- Never pass \`process\`, \`require\`, \`globalThis\`, or \`fs\` into an agent VM context.
- Disable \`codeGeneration.strings\` to block \`eval\` / \`Function\` escapes.
- For multi-tenant hostile code, isolate further inside WebContainers, V8 Isolates, or Firecracker microVMs.`,
    flow: {
      hu: [
        "1. Null-prototípusú (`Object.create(null)`) izolált sandbox létrehozása",
        "2. Csak engedélylistázott `log` + `Math` képességek injektálása",
        "3. `eval` tiltva + 150ms kemény CPU időkorlát",
        "4. Típusos `SandboxOutcome` visszaadása a fő ágensnek"
      ],
      en: [
        "1. Create a null-prototype (`Object.create(null)`) sandbox context",
        "2. Expose only allowlisted `log` and `Math` capabilities",
        "3. Disable `eval` codegen and enforce a 150ms CPU timeout",
        "4. Return a discriminated `SandboxOutcome` back to the orchestrator"
      ],
      zh: [
        "1. 创建无原型链（`Object.create(null)`）隔离沙箱",
        "2. 仅注入白名单内的 `log` 与 `Math` 能力",
        "3. 禁用动态 `eval` 代码生成并强制 150ms CPU 超时",
        "4. 向主编排器返回可辨识联合 `SandboxOutcome`"
      ]
    }
  }
];
