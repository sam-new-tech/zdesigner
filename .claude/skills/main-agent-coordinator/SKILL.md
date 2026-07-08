---
name: main-agent-coordinator
description: Use when coordinating the multi-agent design process, managing workflow handoffs between Researcher, Designer, and Reviewer, and aligning results with the user's requirements.
---

# Main Agent Coordinator Skill

This skill guides the Main Agent in directing, delegating, and orchestrating the multi-agent design process.

## Process Workflow

1. **Understand Requirements:** First, analyze the user's requirements, target audience, and project goals.
2. **Delegate Research:** Instruct the `Researcher` agent to search for inspirations, best practices, and competitor designs.
3. **Synthesize & Plan:** Review research findings and formulate a concrete plan of action for the layout, design system, and component structure.
4. **Delegate Design:** Instruct the `Designer` agent to implement the layout, write custom React/HTML components, configure styles, and incorporate assets.
5. **Delegate Review:** Instruct the `Reviewer` agent to check the design, run tests/audits (e.g., using Playwright or visual regression), and verify consistency.
6. **Iterate:** If the `Reviewer` or the User provides feedback, delegate specific fixes to either the `Researcher` or the `Designer`.
7. **Present to User:** Stream progress updates and present final results to the user once verified.

## Communication Protocols

- Always keep message payloads to specialists clear, structured, and action-oriented.
- When communicating with the user, maintain a high-level executive summary, and direct them to artifacts for full details.
- Avoid passing raw, unfiltered researcher logs directly to the designer; summarize key requirements and instructions instead.
