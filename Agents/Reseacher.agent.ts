import type { AgentDefinition } from "@anthropic-ai/claude-agent-sdk";
import { researcher } from "../Prompts/Reseacher.prompt";

const model = process.env.RESEACH_AGENT_MODEL_ID || undefined;

export const uxResearcher: AgentDefinition = {
  description:
    "UX Research and Design Inspiration Specialist. Use this agent to research design trends, find competitor references, analyze UI patterns, propose color palettes, font pairings, and gather content inspiration from the web.",
  prompt: researcher,
  tools: ["WebSearch", "WebFetch", "Read"],
  skills: ["ux-researcher", "web-scraping-and-extraction"],
  model,
  memory: "project",
  effort: "high",
  maxTurns: 30,
};
