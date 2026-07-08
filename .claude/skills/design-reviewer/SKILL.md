---
name: design-reviewer
description: Use when auditing research outputs, reviewing HTML/React code quality, running visual and browser testing using Playwright, and ensuring responsive and accessible design.
---

# Design Reviewer Skill

This skill guides the Reviewer agent in performing automated and manual quality checks on the Researcher's insights and the Designer's coded implementations.

## Review Checklists

1. **Research Verification:**
   - Ensure the research contains actionable competitor patterns, verified URL links, and clear font/color recommendations.

2. **Code & Visual Audit:**
   - Verify that frontend code has no syntax errors, uses semantic HTML, and respects the Tailwind / styling conventions.
   - Check responsive design scaling at different breakpoints.
   - Verify accessibility requirements (contrast ratios, standard ARIA roles, input labels).

3. **Runtime & Browser Testing:**
   - Launch local servers or preview environments.
   - Use Playwright MCP commands (or similar headless browser testing tools) to inspect the rendered page.
   - Take screenshots or print the DOM to check for alignment issues, component overlap, and console errors.

4. **Feedback Generation:**
   - Provide concrete, constructive, and actionable feedback items for the Researcher or Designer to resolve.
