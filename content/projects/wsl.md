+++
title = "WSL Raycast Extension"
description = "Open-source Raycast extension merged into the official raycast/extensions repo to control and manage Windows Subsystem for Linux distributions."
template = "project.html"
weight = 1
aliases = ["wsl.html", "wsl", "wsl/"]

[taxonomies]
tags = ["TypeScript", "React", "Raycast", "WSL"]

[extra]
kind = "project"
tech = [
    { name = "TypeScript", url = "https://www.typescriptlang.org/" },
    { name = "React", url = "https://react.dev/" },
    { name = "Node.js", url = "https://nodejs.org/" }
]
links = [
    { label = "GitHub", url = "https://github.com/raycast/extensions/tree/main/extensions/wsl-manager" },
    { label = "Raycast Store", url = "https://www.raycast.com/luke_esterhuizen/wsl-manager" }
]
+++

![WSL Raycast Extension architecture diagram](/images/wsl-architecture.svg)

## Problem
Switching between Windows and WSL often involves opening a terminal, checking running distributions, navigating Linux filesystem paths, and manually typing commands. This context switching breaks flow when managing instances or opening projects in a remote editor.

## Solution
Published on the Raycast Store and merged into the official `raycast/extensions` repository after upstream code review, **WSL Manager** integrates Windows Subsystem for Linux directly into Raycast. It lets you inspect distributions, install or manage instances, and jump straight into WSL projects in your editor with a single keystroke.

## Features

### Distro Management (`list-distros`)
- Instant Status &mdash; View all installed WSL distributions and their live running state at a glance.
- Power Control &mdash; Silently start distributions in the background, stop/terminate instances to free resources, or set your default distro.
- Online Registry Install &amp; Removal &mdash; Browse the online WSL registry to install new distributions or uninstall unused ones.
- Direct Terminal Launch &mdash; Open a terminal window directly inside any running distribution.

### Smart Project Opener (`open-project`)
- Multi-Distro Scanning &mdash; Automatically discovers projects in `~/` across active distributions (Ubuntu, Debian, CachyOS, and more).
- Zero-Config Editor Support &mdash; Intelligently detects installed editors and opens WSL projects directly in VS Code Remote, Cursor, Sublime Text, or your configured preference.

### Technical Stack
- TypeScript &amp; React &mdash; Built on Raycast's extension API with responsive list filtering and keyboard actions.
- Node.js Runtime &mdash; Uses Node child processes to interface with `wsl.exe`, parse UTF-16 CLI output, and handle process/error states cleanly.
