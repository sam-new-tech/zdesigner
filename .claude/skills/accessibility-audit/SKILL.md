---
name: accessibility-audit
description: Use when checking web interfaces for WCAG 2.1 compliance, reviewing markup accessibility, verifying contrast ratios, and planning screen-reader support.
---

# Accessibility (a11y) Audit Skill

This skill provides step-by-step auditing instructions to verify that design implementations meet universal accessibility requirements.

## 1. Automated Checks (Playwright)
When running browser-based visual reviews:
- Verify text nodes have sufficient color contrast against background elements (minimum 4.5:1 ratio for body text, 3:1 for large text).
- Check that interactive elements (`<button>`, `<a>`, `<input>`) have descriptive label attributes or screen-reader text (`sr-only`).
- Ensure DOM nodes follow a logical heading hierarchy (`h1` -> `h2` -> `h3`...). Do not skip heading levels.

## 2. Keyboard Navigation Check
Verify that a user can fully navigate the interface using only keyboard commands:
- **Tab Focus:** Interactive components must display clear visual outlines when focused (`focus:outline-none focus:ring-2 focus:ring-cyan-500`).
- **Focus Order:** Navigation order must follow a natural reading order (left to right, top to bottom).
- **Escape Key:** Modals, dropdown lists, and slideouts must close when pressing `Escape`.

## 3. Semantic Validation Checklist
Ensure compliance with semantic HTML elements:
- Images have alt text (`alt="..."` or `alt=""` for purely decorative items).
- Forms use actual `<label>` tags with matching `htmlFor` properties.
- Dynamic visual states use correct ARIA properties (`aria-expanded`, `aria-hidden`, `aria-live`).
