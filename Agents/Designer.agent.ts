import type { AgentDefinition } from "@anthropic-ai/claude-agent-sdk";
import { designer } from "../Prompts/Designer.prompt";

const model = process.env.DESIGNER_AGENT_MODEL_ID || undefined;

export const uiDesigner: AgentDefinition = {
  description:
    "UI Designer and Frontend Developer Specialist. Use this agent to translate UX research, wireframes, and design specs into production-ready, responsive, and visually stunning React/HTML code styled with TailwindCSS.",
  prompt: designer,
  tools: ["Read", "Write", "Edit", "Bash", "Glob", "Grep"],
  skills: ["ui-designer", "tailwindcss-layout-patterns"],
  model,
  memory: "project",
  effort: "xhigh",
  maxTurns: 100,
};
