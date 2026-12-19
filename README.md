# TypeScript Academy — Trilingual Interactive TypeScript & Agentic Engineering (HU / EN / 中文)

> **Master strict TypeScript step by step, with autonomous AI agents** — in **Hungarian (Magyar)**, **English**, and **Simplified Chinese (简体中文)**.
> Built with **54 interactive lessons**, **Agentic TypeScript, MCP & Zod engineering**, **Refero Coder + Cobalt Obsidian Stage UI**, custom dark-studio artwork, and **Stripe-ready Pro/Team paid launch architecture**.

## Highlights

- **Trilingual Native (`HU` / `EN` / `中文`)**: Instant one-click switching across all 54 lessons, interactive step debugger explanations, quizzes, arcade labs, Agentic Blueprints, TS Agent Mentor, and localized pricing (HUF `Ft` / USD `$` / CNY `¥`).
- **Complete 54-Lesson Curriculum across 7 Tracks (49 Free + 5 Pro)**:
  1. **TypeScript Foundations** (Lessons 1–10): Hello TypeScript, Primitives & Inference, Unions & Narrowing, Functions & Overloads, Interfaces & Objects, Type Aliases & Tuples, Arrays & Readonly, `as const` & Literal Unions, Optional Chaining & Nullish (`??`), Discriminated Unions (`Result<T, E>`).
  2. **Advanced Type System** (Lessons 11–18): Generics `<T>`, Generic Constraints (`extends`), `keyof` & Indexed Access, Mapped Types, Conditional Types & `infer`, Utility Types (`Partial`/`Pick`/`Omit`/`Record`), Template Literal Types, Type Predicates & `satisfies`.
  3. **Async & Runtime Tooling** (Lessons 19–25): Promises & `async/await`, Typed Error Handling, ESM & `tsconfig.json`, Strict Mode & `noUncheckedIndexedAccess`, Decorators & Metadata, Node.js / Bun / Deno Tooling, Zod Runtime Validation.
  4. **Production & Weather Report Capstone** (Lessons 26–36 & 40–45): CLI Arguments, `package.json` & pnpm, File I/O (`fs/promises`), JSON & Zod Schemas, Typed `fetch`, Web APIs (Hono/Express), UTF-16 & `Intl`, `Map` & `Set`, Exhaustive `never` Checks, Functional Pipelines, Custom Error Classes + the full 6-part **Weather Report (`number | null`) Capstone**.
  5. **AI & LLM SDKs** (Lessons 37–39): Anthropic TypeScript SDK, Vercel AI SDK (`generateObject` Structured Output), OpenAI Streaming in TypeScript.
  6. **Agentic TypeScript Systems (NEW)** (Lessons 46–51): ReAct & Zod Tool-Calling Loop, Building an MCP Server (`@modelcontextprotocol/sdk`), Multi-Agent Async Queues & `AbortController` Budgets, Compiler-in-the-Loop (`tsc --noEmit` + Vitest), Local Vector RAG & Cosine Memory `[PRO]`, Sandboxed VM / WebContainer Execution `[PRO]`.
  7. **Industrial Pro Extensions (NEW)** (Lessons 52–54): End-to-End Type Safety (tRPC / OpenAPI) `[PRO]`, Type-Level State Machines `[PRO]`, Capstone: Autonomous TS Repo Auditor Agent `[PRO]`.
- **Interactive Browser Engines**:
  - **Step-Through Code Debugger** with TypeScript syntax highlighting, live Type/Runtime State chips, Simulated Terminal, Auto-Play, and Quiz (+XP).
  - **Weather Desk Live Sensor Simulator** (`number | null` cold snap, ties, `0°C` vs `null`, total outage + live TypeScript output).
  - **6 Playable Arcade Labs**: Weather Desk, Code Builder, Output Predictor, Type Checker Arena (`narrowing` / `satisfies` / `never` / Zod), Agent Router Lab, MCP & Zod Schema Lab.
  - **Agentic TypeScript Blueprint Studio**: Copyable `package.json`, `src/index.ts`, `AGENTS.md`, and flow schematics for 5 production agent architectures.
  - **TS Agent Mentor**: Built-in offline trilingual guidance + BYOK OpenAI / LM Studio endpoint support.
- **Design Grounded in Refero & Figma**:
  - Live Figma Design System & Showcase: [TypeScript Academy — Trilingual Design System & UI](https://www.figma.com/design/u0hCbH2yaRZN7tQDjQHA60)
  - Refero Coder + Cobalt Obsidian Stage (`#0d1117`, `#141923`, `#3178c6` / `#38bdf8`, Orbital Teal `#14b8a6`) + Daylight Paper `[data-theme="light"]` toggle.
- **Paid Launch Ready (`/billing`)**:
  - Client entitlement & Founder Preview engine (`js/billing.js`), localized HUF/USD/CNY Monthly/Annual pricing, promo codes (`TSLAUNCH25`, `BUDAPEST2026`, `AGENTIC50`), SVG Certificate export, plus Stripe Checkout & Webhook serverless functions in [`billing/`](./billing/PAID_LAUNCH_PLAYBOOK.md).

## Run Locally

```bash
cd typescript-academy
python3 -m http.server 4192 --bind 127.0.0.1
# Open http://127.0.0.1:4192
```

## License

MIT License — see [`LICENSE`](./LICENSE).
