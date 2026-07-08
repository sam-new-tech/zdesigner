` user -----> main agent ----> ux reseacher(refrences and inspirations)
-----> main agent -----> to reviewer agent ----> main agent -----> designer agent
-----> reviewer agent -----> main agent -----> user (stream) `

1. **research:** will have this it will use websearch and webfetch tools to find inpirations ux research etc

2. **Reviewer:** this also will review all reseach results and tell main agent to tell reseach to improve it and also this will review the design by using playwrite mcp and tell main if that is good or not if is not good do redesegn


3. **Designer:** will take inspiration plus user direction and needs then trun all into react/html design styles with tailwindcss and it will code things all and also it i will ahve access to defferent tools like(read,write,edit,bash,glob,grep) to design things up

4. **Main Agent:** that is main design director where it will deligate things until use saticified by the result 



# FOLDER STRUCTURE
- **Agents** — agent definitions (each exports an `AgentDefinition`)
- **Mcp** — MCP server configs
- **Prompts** — system prompts for each agent
- **.Claude/Skills** — project-scoped agent skills
- **Tools** — custom MCP tools
- **index.ts** — Express server entry point with SSE streaming

---

## Testing with Postman

### 1. Start the server

```bash
npx tsx index.ts
```

Server runs on `http://localhost:3000`.

### 2. Create a new request

| Setting | Value |
|---------|-------|
| **Method** | `POST` |
| **URL** | `http://localhost:3000/api/design` |
| **Headers** | `Content-Type: application/json` |

### 3. Set the body

```json
{
  "prompt": "Design a landing page for a SaaS product"
}
```

### 4. Stream the response

Postman displays each SSE event as it arrives. Events include:

| Event | Data |
|-------|------|
| `token` | Streaming text chunks from the agent |
| `tool_use` | Tool calls (name, input, id) |
| `task_started` | Subagent task started + description |
| `task_progress` | Subagent progress + usage stats |
| `task_complete` | Subagent finished + summary |
| `result` | Final result + token usage + duration |
| `error` | Error message |
| `done` | Stream finished |

### 5. Example cURL (alternative)

```bash
curl -N -X POST http://localhost:3000/api/design \
  -H "Content-Type: application/json" \
  -d '{"prompt":"Design a landing page for a SaaS product"}'
```

The `-N` flag disables buffering so you see each SSE event live.

### 6. Interpreting the stream

The main agent will delegate to subagents in this order:
1. **ux-researcher** — researches design trends & references (you'll see `task_started` / `task_progress` events)
2. **design-reviewer** — reviews research quality
3. **ui-designer** — codes the design with TailwindCSS
4. **design-reviewer** — audits the final output
5. Main agent streams the result back

All agents run in `bypassPermissions` mode — no approval prompts.