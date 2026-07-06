import { ClaudeSDKClient } from "@anthropic-ai/claude-agent-sdk";


// agent must have, system prompt, skills,tools maybe  and mcp 
// also this have subagents (reseacher,designer and reviewer)
//permission mode must be bypassPermissions
//allowDengerouslyskipPermission must be true no approval


const client = new ClaudeSDKClient({
  model: "claude-sonnet-4-6",
  systemPrompt: "You triage support tickets for a SaaS company. Be concise.",
});