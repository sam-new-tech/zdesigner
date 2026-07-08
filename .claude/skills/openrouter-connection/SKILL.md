# Connect OpenRouter to Claude Agent SDK

Route the Claude Agent SDK's API calls through OpenRouter instead of Anthropic's direct API. This lets you use any model available on OpenRouter (including free models like `tencent/hy3:free`) and get provider failover, budget controls, and consolidated billing.

---

## How it works

The Claude Agent SDK spawns a `claude` CLI binary subprocess. That binary talks to the Anthropic Messages API (`/v1/messages`). OpenRouter exposes a wire-compatible Anthropic Messages endpoint at `https://openrouter.ai/api/v1/messages` — the "Anthropic Skin." By setting `ANTHROPIC_BASE_URL`, you redirect the binary to OpenRouter instead.

## Setup

### 1. Environment variables

Add these to your `.env` file:

```env
ANTHROPIC_API_KEY=sk-or-v1-<your-openrouter-key>
ANTHROPIC_BASE_URL=https://openrouter.ai/api
```

**Critical:** `ANTHROPIC_BASE_URL` must be `https://openrouter.ai/api` (no `/v1` suffix). The `claude` binary appends `/v1/messages` internally, so `https://openrouter.ai/api/v1` would produce a double path: `/api/v1/v1/messages`.

### 2. Load env vars at entrypoint

In your app's entrypoint (e.g. `index.ts`), load `.env` with `dotenv`:

```ts
import "dotenv/config";
```

This sets `ANTHROPIC_API_KEY` and `ANTHROPIC_BASE_URL` on `process.env`.

### 3. Pass model IDs from env to Options

Set the model via `Options.model` and per-agent models from env vars:

```ts
// Main.agent.ts
const {
  MAIN_AGENT_MODEL_ID,
  RESEACH_AGENT_MODEL_ID,
  // ...
} = process.env;

export const options: Options = {
  model: MAIN_AGENT_MODEL_ID || undefined,
  agents: {
    "my-agent": {
      // ...
      model: process.env.MY_AGENT_MODEL_ID || undefined,
    },
  },
  // ...
};
```

### 4. Do NOT set `env` in Options

```ts
// ❌ WRONG — the SDK's Voe() filter strips PATH, HOME, etc.
env: { ...process.env, ANTHROPIC_API_KEY, ANTHROPIC_BASE_URL },

// ✅ CORRECT — omit `env` entirely; subprocess inherits process.env naturally
// (Options without the `env` field)
```

When `env` is omitted from `Options`, the subprocess inherits `process.env` (which already has your vars via `dotenv`). When `env` IS set, the SDK applies a `Voe()` filter that **only allows recognized env var names through**, stripping critical vars like `PATH`, `HOME`, `USER`, etc., which breaks the subprocess.

## Model naming

Use **any model ID that OpenRouter recognizes** — including OpenRouter-prefixed names:

```env
MAIN_AGENT_MODEL_ID=tencent/hy3:free
DESIGNER_AGENT_MODEL_ID=anthropic/claude-sonnet-4
RESEACH_AGENT_MODEL_ID=anthropic/claude-haiku-4-5
```

The OpenRouter Anthropic Skin maps model names transparently — no need for native Anthropic model IDs.

## Verification

Check that requests go through OpenRouter by inspecting the server startup logs:

```
ANTHROPIC_BASE_URL: https://openrouter.ai/api    ← should be OpenRouter
ANTHROPIC_API_KEY set: yes                        ← key is loaded
MAIN_AGENT_MODEL_ID: tencent/hy3:free             ← your model
```

You can also test the `/v1/messages` endpoint directly:

```bash
curl -s https://openrouter.ai/api/v1/messages \
  -H "Authorization: Bearer $ANTHROPIC_API_KEY" \
  -H "Content-Type: application/json" \
  -H "anthropic-version: 2023-06-01" \
  -d '{"model":"tencent/hy3:free","messages":[{"role":"user","content":"hi"}],"max_tokens":10}'
```

## Troubleshooting

| Symptom | Cause | Fix |
|---------|-------|-----|
| `There's an issue with the selected model` | Double path `/api/v1/v1/messages` | Set `ANTHROPIC_BASE_URL` to `https://openrouter.ai/api` (no `/v1`) |
| Subprocess fails silently / hangs | `env` in Options strips `PATH`/`HOME` | Remove the `env` field from `Options`; let subprocess inherit `process.env` |
| Model not found / access denied | Model not available on OpenRouter | Check `https://openrouter.ai/models` for availability |
| Auth errors | Wrong or missing API key | Verify `ANTHROPIC_API_KEY` starts with `sk-or-v1-` |
