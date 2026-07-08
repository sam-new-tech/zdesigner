---
name: tailwindcss-layout-patterns
description: Use when building, designing, or editing front-end layouts using TailwindCSS. Includes copy-pasteable CSS patterns, design tokens, and aesthetic templates.
---

# TailwindCSS Layout Patterns Skill

This skill contains pre-defined TailwindCSS utility combinations for layout patterns, colors, shadows, and interactive states to maintain design consistency.

## 1. Aesthetic Design Tokens

### Sleek Dark Mode Background
- Root container: `bg-slate-950 text-slate-100 min-h-screen antialiased`
- Section cards: `bg-slate-900/60 border border-slate-800/80 backdrop-blur-md rounded-2xl p-6`

### Glassmorphic Blur Card
```html
<div class="bg-white/10 dark:bg-slate-950/20 backdrop-blur-lg border border-white/20 dark:border-slate-800/50 shadow-xl rounded-2xl p-8">
  <!-- Content -->
</div>
```

### Premium Gradients
- **Ocean Calm:** `bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600`
- **Sunset Glow:** `bg-gradient-to-r from-rose-500 via-red-500 to-orange-500`
- **Mystic Purple:** `bg-gradient-to-r from-violet-600 to-indigo-600`

## 2. Micro-Animations

For smooth, dynamic transitions, always include `transition-all duration-300 ease-in-out` on elements.
- **Card Hover:** `hover:-translate-y-1 hover:shadow-2xl hover:border-cyan-500/50`
- **CTA Button Pulse:** `hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20`

## 3. Responsive Navigation Template
```html
<nav class="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-850 px-6 py-4 flex justify-between items-center">
  <div class="text-xl font-bold tracking-wider bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Zdesigner</div>
  <div class="hidden md:flex space-x-6 items-center">
    <a href="#" class="text-slate-300 hover:text-white transition-colors">Features</a>
    <a href="#" class="text-slate-300 hover:text-white transition-colors">Showcase</a>
    <button class="bg-cyan-500 hover:bg-cyan-600 text-slate-950 px-4 py-2 rounded-lg font-semibold transition-all shadow-md shadow-cyan-500/10">Get Started</button>
  </div>
</nav>
```
