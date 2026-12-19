# TypeScript Academy — Paid Launch Playbook (Stripe + Entitlements)

This repository is architected so **all 45 core TypeScript lessons + 4 Agentic foundation lessons (49 free lessons)** remain permanently free, while advanced **Pro Builder** and **Team / Academy** features are cleanly gated behind `window.TS_ACADEMY_BILLING.hasProAccess()`.

## What Is Already Gated & Ready
1. **Pro Agentic & Type-System Labs** (`Lessons 50–54`): Local Vector RAG & Cosine Memory in TS, Sandboxed VM / WebContainer Tool Execution, End-to-End Type Safety (tRPC / OpenAPI), Type-Level State Machines, and Autonomous TS Repo Auditor Capstone.
2. **Pro Agentic Blueprint Kits**: Full `package.json` + `src/index.ts` + `AGENTS.md` templates for Local Vector RAG and Isolated VM Sandbox.
3. **Verified Trilingual Certificate Export** (SVG / Print).
4. **Founder Preview Mode**: Toggle locally in `#pricing` to inspect every gated feature before going live.
5. **Localized Pricing Display**: HUF (`Ft`) in Hungarian, USD (`$`) in English, CNY (`¥`) in Chinese, with Monthly/Annual (-35%) toggle and promo code validation (`TSLAUNCH25`, `BUDAPEST2026`, `AGENTIC50`).

## 5-Minute Paid Launch Checklist
1. Create two recurring Products in **Stripe Dashboard**: `TypeScript Academy Pro Builder` and `TypeScript Academy Team / Academy` (Monthly & Annual prices).
2. Option A (Zero-Backend Fastest Launch): Create **Stripe Payment Links** and paste them into `js/billing.js` -> `CONFIG.paymentLinks`, then switch `CONFIG.mode = "stripe"`.
3. Option B (Full SaaS with Webhooks): Deploy `billing/netlify-create-checkout.ts` and `billing/netlify-stripe-webhook.ts` on Netlify/Vercel/Cloudflare, set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, and `STRIPE_PRICE_*` env vars, and connect Supabase/Postgres user entitlements.
4. Connect a cloud proxy for the **TS Agent Mentor** (replacing BYOK with server-side rate-limited Gemini / Claude / OpenAI keys for Pro subscribers).
5. Launch with promo code `TSLAUNCH25`!
