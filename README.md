# Zdesigner

Multi-agent design assistant built on the [Claude Agent SDK](https://github.com/anthropics/claude-agent-sdk). Orchestrates three specialized AI agents (Researcher, Designer, Reviewer) to research, build, and audit web UI designs — all from a single prompt.

![Zdesigner UI](index.html)

## Architecture

```
User prompt → Main Agent (coordinator)
                ├── ux-researcher   → web searches, inspiration, color/typography research
                ├── ui-designer     → writes HTML/React/TailwindCSS code
                └── design-reviewer → audits code, runs Playwright browser checks
```

- **Main Agent** (Main.agent.ts) — coordinates the pipeline
- **Researcher** (Reseacher.agent.ts) — fetches design inspiration and UX patterns
- **Designer** (Designer.agent.ts) — implements the UI in code
- **Reviewer** (Reviewer.agent.ts) — verifies output via headless browser (Playwright MCP)

All agents use `memory: "project"` for conversation persistence across sessions.

## Prerequisites

- [Node.js](https://nodejs.org/) >= 18
- [npm](https://npmjs.com/)
- An API key from [OpenRouter](https://openrouter.ai/) (or any Anthropic API-compatible provider)

## Quick Start

```bash
git clone https://github.com/sam-new-tech/zdesigner.git
cd zdesigner
chmod +x install.sh
./install.sh
```

The installer will:
1. Prompt for your OpenRouter API key and model preferences
2. Create a `.env` file with your configuration
3. Run `npm install` to install dependencies
4. Install Playwright's Chromium browser (used by the design reviewer)
5. Symlink the `zdesigner` command to `/usr/local/bin`

### Start

```bash
zdesigner
```

Open **http://localhost:1357/index.html** in your browser.

## Manual Setup

```bash
git clone https://github.com/sam-new-tech/zdesigner.git
cd zdesigner
npm install
npx playwright install chromium
```

Create a `.env` file:

```env
ANTHROPIC_API_KEY=sk-or-v1-your-key-here
ANTHROPIC_BASE_URL=https://openrouter.ai/api

RESEACH_AGENT_MODEL_ID=tencent/hy3:free
DESIGNER_AGENT_MODEL_ID=tencent/hy3:free
REVIEWER_AGENT_MODEL_ID=tencent/hy3:free
MAIN_AGENT_MODEL_ID=tencent/hy3:free

CWD=
```

Run:

```bash
npx tsx index.ts
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | — | OpenRouter or Anthropic API key |
| `ANTHROPIC_BASE_URL` | `https://openrouter.ai/api` | API base URL (no `/v1` suffix — appended internally) |
| `MAIN_AGENT_MODEL_ID` | — | Model for the main coordinator agent |
| `RESEACH_AGENT_MODEL_ID` | — | Model for the research agent |
| `DESIGNER_AGENT_MODEL_ID` | — | Model for the design agent |
| `REVIEWER_AGENT_MODEL_ID` | — | Model for the review agent |
| `PORT` | `1357` | HTTP server port |
| `CWD` | `$PWD` | Working directory for agent file operations |

## API

### `POST /api/design`

Sends a design prompt to the agent pipeline. Returns a Server-Sent Events (SSE) stream.

**Request:**

```json
{ "prompt": "Build a landing page for a coffee shop" }
```

**Events:**

| Event | Data | Description |
|---|---|---|
| `token` | `{ text }` | Streamed text response |
| `tool_use` | `{ name, input, id }` | Agent is using a tool |
| `task_started` | `{ task_id, description }` | Subagent task started |
| `task_progress` | `{ task_id, description, subagent_type, summary, usage }` | Subagent progress update |
| `task_complete` | `{ task_id, status, summary }` | Subagent task finished |
| `result` | `{ result, usage, duration_ms }` | Final result with token usage |
| `error` | `{ error }` | Error message |
| `done` | `{}` | Stream ended |

## UI

The web interface (`index.html`) provides:
- Real-time agent activity feed showing which subagent is active
- Streamed response with Markdown rendering (`marked` + `highlight.js`)
- Tool call cards with expandable JSON payloads
- Apple-style dark theme with brand accent (`#D1FE17`)

## Project Structure

```
├── Agents/
│   ├── Main.agent.ts        — Coordinator agent configuration
│   ├── Reseacher.agent.ts   — UX research agent
│   ├── Designer.agent.ts    — UI design agent
│   └── Reviewer.agent.ts    — Design review agent
├── Prompts/
│   ├── Main.prompt.ts       — System prompt for coordinator
│   ├── Reseacher.prompt.ts  — System prompt for researcher
│   ├── Designer.prompt.ts   — System prompt for designer
│   └── Reviewer.prompt.ts   — System prompt for reviewer
├── bin/
│   └── zdesigner.sh         — CLI entry point
├── index.ts                 — Express server and SSE stream handler
├── index.html               — Web UI
├── install.sh               — One-command setup script
└── .claude/skills/          — Skills for agent development
```

## Notes

- The `ANTHROPIC_BASE_URL` must **not** include `/v1` — the Claude Agent SDK appends `/v1/messages` internally.
- Setting `Options.env` in agent config causes the SDK to filter out critical variables (`PATH`, `HOME`). The config intentionally omits `env` so the subprocess inherits the shell environment.
- The project uses `bypassPermissions` + `allowDangerouslySkipPermissions` for development. Adjust for production use.
