+++
title = "MyLMS Downloader"
description = "A Chrome extension for Eduvos MyLMS that automates downloading and organizing course materials into structured folders."
template = "project.html"
weight = 3
aliases = ["pdfdownloadmylms.html", "mylms.html", "mylms-downloader.html", "mylms-downloader", "mylms-downloader/"]

[taxonomies]
tags = ["JavaScript", "Chrome Extension", "Moodle"]

[extra]
kind = "project"
tech = [
    { name = "JavaScript", url = "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name = "Chrome Extension", url = "https://developer.chrome.com/docs/extensions/" }
]
links = [
    { label = "GitHub", url = "https://github.com/LukeKappa/pdfdownloadmylms" },
    { label = "Video Guide", url = "https://youtu.be/HpzUhBMyyl4" }
]
+++

![MyLMS Downloader Manifest V3 architecture diagram](/images/mylms-architecture.svg)

## Problem
Navigating Eduvos MyLMS to locate and download course materials is repetitive and slow. Files are scattered across weekly modules, requiring tedious clicking through nested pages, and multi-chapter books lack single-document export options.

## Solution
MyLMS Downloader is a Manifest v3 Chrome extension that injects lightweight controls directly into the course interface. It enables single-click and background bulk downloads of lecture slides, documents, archives, and books. All files are automatically saved and organized into a clean folder hierarchy on disk (`Downloads/MyLMS/[Course]/[Section]/`).

## Features

### Inline Activity Badges
- Direct Action Badges &mdash; Injected next to every downloadable resource on course pages for immediate, single-click downloads.
- Multi-Format Support &mdash; Handles PDF slides, Word documents, PowerPoint presentations, Excel sheets, and ZIP archives.
- Clean File Naming &mdash; Derives clean, structured filenames from the page DOM without redirect pages.

### Bulk Downloads
- Active Section Download &mdash; Downloads all resources inside the currently opened module tile with one click.
- Entire Course Download &mdash; Queues every resource across the entire course page and processes them sequentially in the background.
- Service Worker Queue &mdash; Staggers downloads to prevent overwhelming browser download managers.

### Book-to-PDF Export
- Headless PDF Printing &mdash; Exports multi-chapter Moodle books as a single, paginated PDF via `chrome.debugger` headless printing.
- Clean Formatting &mdash; Automatically inserts page breaks at chapter boundaries.

### Local-First Architecture
- Zero External Requests &mdash; All logic runs entirely in the browser; no telemetry, no tracking, and no external servers.
