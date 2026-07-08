---
name: web-scraping-and-extraction
description: Use when fetching or scraping web pages, extracting structure or raw text, cleaning up DOM content, and analyzing pages for inspiration or reference.
---

# Web Scraping & Content Extraction Skill

This skill provides best practices for pulling structural and stylistic data from remote sites.

## 1. Request Optimization
- When fetching pages, strip out unnecessary assets (images, fonts, stylesheets) if you only need the layout structure, copy, or meta tags.
- Identify semantic wrappers: `<header>`, `<main>`, `<article>`, `<nav>`, `<footer>` to filter noise.

## 2. Text & Code Extraction Workflow
1. **Raw HTML Retrieval:** Use HTTP fetching tools.
2. **Metadata Extraction:** Extract `<title>`, `<meta name="description">`, `<meta property="og:image">` to understand the page focus.
3. **Typography & Styling Scraping:**
   - Look for standard style or link tags targeting stylesheets to extract custom fonts.
   - Inspect CSS classes for color codes, layout grids, or framework names (e.g. searching for tailwind classes like `flex`, `grid`, `sm:`, `md:`).
4. **Structured Output:** Convert extracted layouts to simplified markdown or JSON schema representations.

## 3. Handling Anti-Scraping & Limits
- Use human-like user agent strings where applicable.
- Respect rate limiting by introducing small delays between requests.
- Fail gracefully: if a URL is blocked or returns a CAPTCHA, search for alternative public blog posts, portfolios, or documentation of the target site.
