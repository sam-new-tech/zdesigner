import type { AgentDefinition } from "@anthropic-ai/claude-agent-sdk";
import { reviewer } from "../Prompts/Reviewer.prompt";

const model = process.env.REVIEWER_AGENT_MODEL_ID || undefined;

export const designReviewer: AgentDefinition = {
  description:
    "Quality Control and Design Reviewer Specialist. Use this agent to audit research quality, verify frontend code against standards, run Playwright browser tests for visual/functional regression, and validate accessibility (WCAG) and performance compliance.",
  prompt: reviewer,
  tools: ["Read", "Glob", "Grep", "Bash"],
  skills: ["design-reviewer", "accessibility-audit", "performance-audit"],
  mcpServers: ["playwright"],
  model,
  memory: "project",
  effort: "high",
  maxTurns: 30,
};
