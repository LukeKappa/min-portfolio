+++
title = "Minimalist Portfolio"
description = "A minimal, performance-focused personal portfolio and blog built with Zola SSG and vanilla CSS."
template = "project.html"
weight = 4
aliases = ["portfolio.html", "portfolio", "portfolio/"]

[taxonomies]
tags = ["Zola", "Tera", "Duckquill", "SCSS"]

[extra]
kind = "project"
tech = [
    { name = "Zola", url = "https://www.getzola.org/" },
    { name = "Duckquill", url = "https://codeberg.org/daudix/duckquill" }
]
links = [
    { label = "GitHub", url = "https://github.com/LukeKappa/min-portfolio" }
]
+++

## Problem
Many personal portfolios rely on bloated JavaScript frameworks for simple static content, resulting in heavy asset bundles, hydration latency, and unnecessary maintenance overhead. A portfolio and blog should be immediate, lightweight, and accessible, prioritizing content over complex client-side runtimes.

## Solution
This project uses the [Zola](https://www.getzola.org/) static site generator paired with the [Duckquill](https://codeberg.org/daudix/duckquill) theme to deliver an instant, lightweight reading experience. Content is authored in Markdown, while HTML minification, asset cache-busting, reading times, and sitemaps are precomputed at build time. The site deploys continuously to Cloudflare Pages edge cache.

## Features

### Static Site Generation
- Markdown-First Authoring &mdash; Write projects and technical articles in clean Markdown with TOML frontmatter.
- Tera Templating &mdash; Reusable layout templates eliminate duplicated HTML boilerplate across pages.
- Minimal Client-Side JavaScript &mdash; Table of Contents, reading times, and metadata are rendered at build time; Fuse.js search is lazy-loaded only on demand, and the CRT ASCII donut pauses automatically when off-screen or backgrounded.

### Design System &amp; Accessibility
- Duckquill Theme Architecture &mdash; SCSS design system featuring zero-flash light/dark mode, monochrome OLED styling, and accessible contrast ratios.
- Scannable Grouped Skills &mdash; Clean, static skill categories organized by Languages, Frameworks &amp; Web, and Tools &amp; Systems.
- Keyboard Navigation &mdash; `Ctrl+K` / `⌘K` search with arrow-key navigation, clear `:focus-visible` focus rings, and WCAG AA-compliant contrast ratios.

### Performance &amp; Infrastructure
- Edge Caching &amp; Security Headers &mdash; Minified HTML, Zola SHA-256 cache-busted assets, and Cloudflare Pages `_headers` for immutable asset caching and strict security headers.
- Backward-Compatible URLs &mdash; Automated alias redirects preserve existing links and bookmarks.
- Sub-200ms Builds &mdash; Built with Zola SSG for near-instant local development and CI/CD pipelines.
