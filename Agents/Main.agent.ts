import type { Options } from "@anthropic-ai/claude-agent-sdk";
import { uxResearcher } from "./Reseacher.agent";
import { uiDesigner } from "./Designer.agent";
import { designReviewer } from "./Reviewer.agent";
import { main } from "../Prompts/Main.prompt";

const {
  MAIN_AGENT_MODEL_ID,
  RESEACH_AGENT_MODEL_ID,
  DESIGNER_AGENT_MODEL_ID,
  REVIEWER_AGENT_MODEL_ID,
  CWD,
} = process.env;

export const agents = {
  "ux-researcher": uxResearcher,
  "ui-designer": uiDesigner,
  "design-reviewer": designReviewer,
} as const satisfies Record<string, import("@anthropic-ai/claude-agent-sdk").AgentDefinition>;

export const options: Options = {
  model: MAIN_AGENT_MODEL_ID || undefined,
  agents,
  cwd: CWD || undefined,
  systemPrompt: {
    type: "preset",
    preset: "claude_code",
    append: main,
  },
  permissionMode: "bypassPermissions",
  allowDangerouslySkipPermissions: true,
  allowedTools: [
    "Read",
    "Write",
    "Edit",
    "Bash",
    "Glob",
    "Grep",
    "WebSearch",
    "WebFetch",
    "Agent",
  ],
  mcpServers: {
    playwright: {
      command: "npx",
      args: ["@playwright/mcp@latest"],
    },
  },
  skills: "all",
  settingSources: ["user", "project", "local"],
  includePartialMessages: true,
  agentProgressSummaries: true,
  forwardSubagentText: true,
  effort: "high",
};
