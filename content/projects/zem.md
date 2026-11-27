+++
title = "Zem"
description = "A fast, minimalist email client written in Rust, focused on native performance, low memory overhead, and keyboard-first workflows."
template = "project.html"
weight = 2
aliases = ["zem.html", "zem", "zem/"]

[taxonomies]
tags = ["Rust", "Email Client", "Systems"]

[extra]
kind = "project"
status = "In Progress"
tech = [
    { name = "Rust", url = "https://www.rust-lang.org/" }
]
links = [
    { label = "GitHub", url = "https://github.com/LukeKappa/zem" }
]
+++

![Zem Rust email client high-level design overview](/images/zem-architecture.svg)

## Problem
Modern desktop email clients often wrap webviews in heavy Electron runtimes, consuming hundreds of megabytes of RAM just to read and triage plain messages. On Linux and developer workstations, email should launch instantaneously, stay responsive under large mailboxes, and respect system resources.

## Approach
**Zem** is an email client I am actively building in **Rust** to replace bloated browser-backed mail apps with a native, memory-safe, systems-level alternative.

## Goals & Focus Areas

### Native Performance & Low Footprint
- Compiled Rust Core &mdash; Eliminates garbage-collection pauses and bundled browser runtime overhead for fast cold starts and minimal memory usage.
- Responsive UI &mdash; Designed around snappy message rendering and keyboard-driven navigation rather than mouse-heavy menus.

### Reliable Local-First Mail Handling
- Background Synchronization &mdash; Keeps network I/O decoupled from the interface so reading and searching mail stays instant.
- Memory Safety &mdash; Uses Rust's ownership model and strong type system to handle untrusted email parsing and concurrent state safely.

> [!NOTE]
> Zem is currently under active development. Follow progress and source commits on [GitHub](https://github.com/LukeKappa/zem).
