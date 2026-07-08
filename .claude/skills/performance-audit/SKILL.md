---
name: performance-audit
description: Use when auditing performance, optimizing frontend assets, minimizing bundle sizes, and reducing layout shifts (CLS).
---

# Performance Audit Skill

This skill outlines guidelines for analyzing and optimizing page speed and responsiveness.

## 1. Asset & Media Optimization
- **Image Compression:** Convert images to modern formats (WebP/AVIF). Set explicit width/height dimensions to prevent layout shifts.
- **SVG Optimization:** Run SVGs through cleaner tools to strip unnecessary metadata and XML comments.
- **Font Optimization:** Use modern font formats (WOFF2) and apply `font-display: swap` to prevent invisible text renders.

## 2. Code Optimization & Layout Shifts
- **CSS Delivery:** Remove unused CSS selectors. Place critical CSS inline if necessary.
- **Minimizing Layout Shifts (CLS):** Always reserve space for dynamic content, skeletal structures, or ads before they load.
- **Lazy Loading:** Apply `loading="lazy"` on below-the-fold images and iframe elements.

## 3. Playwright performance checks
- Check the console logs for performance warnings or long-task warnings.
- Measure DOMContentLoaded and load event timing using browser execution hooks.
