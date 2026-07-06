  import { query } from "@anthropic-ai/claude-agent-sdk";
  
// agent must have, system prompt, skills,tools maybe  and mcp
//permission mode must be bypassPermissions
//allowDengerouslyskipPermission must be true no approval

  const Reseacher = query({
    prompt: "Summarise yesterday's support tickets and flag anything urgent.",
    options: {
      model: "claude-sonnet-4-6",
      allowedTools: ["mcp__crm__list_tickets", "mcp__slack__post_message"],
      maxTurns: 8,
    },
  })