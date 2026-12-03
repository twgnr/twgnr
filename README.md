<!-- =======================================================================
     GitHub profile README for @twgnr
     Lives in a PUBLIC repo named exactly "twgnr" (README.md at the root).
     GitHub then renders this on https://github.com/twgnr
     ======================================================================= -->

<div align="center">

<a href="https://twgnr.de"><img src="assets/header.svg" width="100%" alt="Tobias Wagner — Software Engineer, Oracle Database Specialist, Audio &amp; DSP Developer, EDM Producer as L0wFl0w" /></a>

<a href="https://twgnr.de"><img src="assets/link-web.svg" height="36" alt="twgnr.de" /></a>&nbsp;
<a href="https://open.spotify.com/artist/6NUR2aSD2hOttjaN5IuReg"><img src="assets/link-music.svg" height="36" alt="L0wFl0w on Spotify" /></a>&nbsp;
<a href="https://github.com/sponsors/twgnr"><img src="assets/link-sponsor.svg" height="36" alt="Sponsor twgnr on GitHub" /></a>&nbsp;
<img src="assets/link-location.svg" height="36" alt="Andernach / Cologne, Germany" />

</div>

---

<img src="assets/ch-01-about.svg" width="440" alt="01 / About" />

### Two worlds, one keyboard.

I build software across the whole spectrum — from **enterprise Oracle systems** that quietly run a business, to **real-time audio plugins** where every microsecond counts, to **self-hosted web apps** I actually use every day.

By day: software engineer and Oracle database specialist. By night the same keyboard controls synthesizers — I write DSP in **C++**, produce EDM as **L0wFl0w**, and build the tools I wish existed.

---

<img src="assets/ch-02-tech.svg" width="440" alt="02 / Tech" />

### What I build it with.

<img src="assets/stack.svg" width="100%" alt="Oracle: Oracle DBA, PL/SQL, Oracle APEX, Oracle ORDS. Languages: Python, C++, C#, TypeScript, JavaScript, Java, Kotlin, Perl, Pascal, Delphi. Web: React, Next.js, Node.js, Django, Flask, FastAPI, MongoDB. Desktop &amp; mobile: Qt, .NET, ASP.NET Core, Electron, Jetpack Compose, Windows, Linux. Audio: JUCE, VST3, Web Audio API, Ableton Live, Native Instruments." />

---

<img src="assets/ch-03-projects.svg" width="440" alt="03 / Projects" />

### Things I build.

**At work** — my day job is internal, closed source software, so this stays general. These two are only a small part of it, but they're my favorites:

- **Orchestrator** — Architect and lead developer of an in-house automation platform: a scheduler that keeps recurring data jobs running around the clock, runs them in parallel, handles failures with retries and back-off, and reports centrally on what ran and what did not.
- **API** — Part of the team behind our central internal and public API — building it out and integrating the surrounding systems against it.

**Open source** — public repositories, dig in:

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/wuw.jpg"><img src="assets/projects/wuw.jpg" width="160" alt="" /></a> | **[What's Up World](https://github.com/twgnr/WuW)** | Live 3D picture of the world in the browser — a globe with flights, satellites, earthquakes, natural events and ships from public sources, plus a solar-system view with asteroids and comets. Runs without a single API key. `Next.js` · `React` · `CesiumJS` |
| <a href="assets/projects-full/sshit-commander.png"><img src="assets/projects/sshit-commander.png" width="160" alt="" /></a> | **[SSHIT-Commander](https://github.com/twgnr/SSHIT-Commander2)** | Dual-pane SSH/SFTP file manager with a real terminal (ConPTY locally, PTY over SSH). `C++20` · `Qt 6` · `libssh2` |
| <a href="assets/projects-full/web-vulnerability-scanner.png"><img src="assets/projects/web-vulnerability-scanner.png" width="160" alt="" /></a> | **[Web Vulnerability Scanner](https://github.com/twgnr/web-vulnerability-scanner)** | Non-destructive scanner for **authorized** security testing — strictly defensive by design. `Python` · `Flask` |
| <a href="assets/projects-full/ai-stock-analyzer.png"><img src="assets/projects/ai-stock-analyzer.png" width="160" alt="" /></a> | **[AI Stock Analyzer](https://github.com/twgnr/ai-stock-analyzer)** | Self-hosted, AI-assisted equity research & portfolio PWA with a multi-provider LLM backend. `Next.js` · `React` · `MongoDB` |
| <img src="assets/projects/stream-deck-tool.svg" width="160" alt="" /> | **[Stream Deck Tool UI](https://github.com/twgnr/Stream-Deck-Tool-UI)** | Open-source config tool for Elgato Stream Deck — dynamic keys, live metrics, macros. `Python` · `Tkinter` |
| <a href="assets/projects-full/netfett.png"><img src="assets/projects/netfett.png" width="160" alt="" /></a> | **[NetFett](https://github.com/twgnr/NetFett)** | Network monitor and protocol analyzer in pure Python — raw sockets, no Npcap, and a dissector stack with zero third-party dependencies. `Python` · `PySide6` |
| <a href="assets/projects-full/chainer.png"><img src="assets/projects/chainer.png" width="160" alt="" /></a> | **[Chainer](https://github.com/twgnr/Chainer)** | Crypto tracing across eight chains from **free** data sources — taint analysis (Haircut/FIFO/Poison), wallet clustering, sanctions and abuse lists, checksummed evidence log. Web app **and** a dependency-free native Windows client. `Next.js` · `React` · `C++17` · `Win32` |

**Private highlights** — closed source, but this is what they are. Grouped by what they do; click a group to open it.

<details open>
<summary><b>Audio &amp; DSP</b> &nbsp;·&nbsp; 6 projects &nbsp;·&nbsp; <i>plugins and instruments in C++ / JUCE</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/wavesix.png"><img src="assets/projects/wavesix.png" width="160" alt="" /></a> | **WaveSix** `active dev` | 6-oscillator wavetable synthesizer — Serum-format import, per-voice 16-slot mod matrix, band-limited wavetables. VST3 & standalone. `C++17` · `JUCE 8` · `VST3` |
| <a href="assets/projects-full/dj.png"><img src="assets/projects/dj.png" width="160" alt="" /></a> | **DJ** | Four-deck DJ system: club-style mixer, beatgrid sync, phase-vocoder keylock, Automix and a click-free custom playback engine. `C++` · `JUCE` · `DSP` |
| <a href="assets/projects-full/voice.png"><img src="assets/projects/voice.png" width="160" alt="" /></a> | **Voice** | Vocal channel strip: scale-aware pitch correction, harmonizer, formant shifting and a note editor for after-the-fact correction. `C++` · `JUCE` · `DSP` |
| <a href="assets/projects-full/drums.png"><img src="assets/projects/drums.png" width="160" alt="" /></a> | **Drums** | TR-808-style rhythm composer — eleven fully synthesized instruments, no samples, with a channel strip each and a step sequencer. `C++` · `JUCE` · `Synthesis` |
| <a href="assets/projects-full/guitar.png"><img src="assets/projects/guitar.png" width="160" alt="" /></a> | **Guitar** | Amp and effects simulation: tube-stage modelling with oversampling, cabinet IRs with mic positioning, drag-and-drop effect chain. `C++` · `JUCE` · `Amp Modelling` |
| <a href="assets/projects-full/loops.png"><img src="assets/projects/loops.png" width="160" alt="" /></a> | **Loops** | Ten-track loop station with overdub, shared undo and phase-locked sync — memory fully pre-allocated so the audio thread never allocates. `C++` · `JUCE` |

</details>

<details>
<summary><b>Oracle</b> &nbsp;·&nbsp; 2 projects &nbsp;·&nbsp; <i>add-ons for Autonomous Database</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <img src="assets/projects/plmask.svg" width="160" alt="" /> | **PLMask** | Oracle ADB Add-On - In development |
| <a href="assets/projects-full/plpress.png"><img src="assets/projects/plpress.png" width="160" alt="" /></a> | **PLPress** | Oracle ADB Add-On - In development |

</details>

<details>
<summary><b>Web &amp; SaaS</b> &nbsp;·&nbsp; 9 projects &nbsp;·&nbsp; <i>self-hosted products, most of them multi-tenant</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/boards.png"><img src="assets/projects/boards.png" width="160" alt="" /></a> | **Boards** | Multi-tenant Kanban platform — a database per tenant, encrypted storage, white-labeling and a customizable board UI. Self-hosted and running in production. `Next.js` · `Express` · `MongoDB` |
| <img src="assets/projects/forums.svg" width="160" alt="" /> | **Forums** | Sister product to Boards: multi-tenant forum hosting with encryption at rest, spam detection, audit logs and automated moderation tooling. `Next.js` · `Express` · `MongoDB` |
| <a href="assets/projects-full/shopping.png"><img src="assets/projects/shopping.png" width="160" alt="" /></a> | **Shopping** | Multi-tenant e-commerce SaaS, deployed per customer — trilingual storefront, product variants, coupons, reviews, Stripe/Mollie/PayPal checkout, and a fully theme-able design panel with no code required. `Next.js` · `React` · `MongoDB` |
| <a href="assets/projects-full/seitenwerk.png"><img src="assets/projects/seitenwerk.png" width="160" alt="" /></a> | **Seitenwerk** | Website builder as a subscription service for small businesses — a free-form drag-and-drop editor with its own mobile layouts, ten templates, blog, contact forms, cookie-free visitor stats, custom domains with automatic SSL, a legal-text assistant and optional AI text help. `Next.js` · `React` · `MongoDB` |
| <img src="assets/projects/finance.svg" width="160" alt="" /> | **Finance** | Accounting that books itself — a self-hosted business suite for small firms. Real double-entry on SKR03/SKR04 (or cash-basis EÜR), quotes through dunning, EN 16931 e-invoicing, FinTS bank sync, time tracking, and a DATEV batch the tax advisor imports directly. `Next.js` · `React` · `MongoDB` |
| <a href="assets/projects-full/buck-o-mo.png"><img src="assets/projects/buck-o-mo.png" width="160" alt="" /></a> | **Buck-O-Mo** | Budget app that reads receipts and invoices — OCR runs **on-device**, only the extracted figures ever reach the database. `Next.js` · `React` · `MongoDB` |
| <a href="assets/projects-full/chatter.png"><img src="assets/projects/chatter.png" width="160" alt="" /></a> | **Chatter** | Teams-style workspace chat: rooms, DMs and group chats with threads and polls, a shared wiki and whiteboard, and video calls with screen sharing over a mediasoup SFU. Multi-workspace, with a database per workspace, roles and an audit log. `Electron` · `Node.js` · `Socket.IO` · `mediasoup` · `MongoDB` |
| <a href="assets/projects-full/mediashare.png"><img src="assets/projects/mediashare.png" width="160" alt="" /></a> | **MediaShare** | Shares chosen folders from a Windows PC and serves a web UI for browsing and downloading your films and music on the phone, at home or on the road. Multi-user for family and friends, with per-library access. `.NET 9` · `ASP.NET Core` · `WinForms` |
| <a href="assets/projects-full/hausverwaltung.png"><img src="assets/projects/hausverwaltung.png" width="160" alt="" /></a> | **Hausverwaltung** | Property management for a small firm, running locally on Windows — double-entry books per property, bank import via CSV, FinTS and EBICS 3.0 (own implementation), owner statements and operating-cost settlements, court cases, assemblies, a tenant and owner portal, and a built-in AI assistant. `Next.js` · `SQLite` · `EBICS` · `FinTS` |

</details>

<details>
<summary><b>Security &amp; remote access</b> &nbsp;·&nbsp; 2 projects &nbsp;·&nbsp; <i>zero-knowledge and peer-to-peer by design</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/pwd-manager.png"><img src="assets/projects/pwd-manager.png" width="160" alt="" /></a> | **Password** | Zero-knowledge vault across web, desktop & mobile — Argon2id, per-entry AES-256-GCM, passkeys (WebAuthn); the server only ever sees ciphertext. `Next.js` · `Node.js` · `Electron` · `Capacitor` |
| <a href="assets/projects-full/viewler.png"><img src="assets/projects/viewler.png" width="160" alt="" /></a> | **Viewler** | Lightweight remote support, TeamViewer-style but always consensual. Screen and input travel P2P over WebRTC, so the signaling server never sees the picture. SRP-authenticated sessions, optional TOTP, password rotation, unattended access and a LAN mode that needs no server at all. `Electron` · `WebRTC` · `Node.js` |

</details>

<details>
<summary><b>AI &amp; developer tooling</b> &nbsp;·&nbsp; 3 projects &nbsp;·&nbsp; <i>tools around Claude and AI-assisted work</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/codograph.png"><img src="assets/projects/codograph.png" width="160" alt="" /></a> | **Codograph** | Turns a codebase with its docs, PDFs and images into a queryable knowledge graph that AI coding assistants read instead of grepping the repo — Tree-sitter for 20 languages plus its own Oracle PL/SQL parser, with a report roughly 50–150× smaller than the source. MCP server, Claude Code hook and skills. `Python` · `Tree-sitter` · `MCP` |
| <a href="assets/projects-full/tarnkappe.png"><img src="assets/projects/tarnkappe.png" width="160" alt="" /></a> | **Tarnkappe** | Local proxy that swaps sensitive data — names, e-mails, IBANs, IPs — for pseudonyms before it reaches Claude, and translates the answers back. Files are never modified, a local UI shows what was found and why, and there are no third-party dependencies. `Node.js` · `Proxy` |
| <a href="assets/projects-full/adjutant.png"><img src="assets/projects/adjutant.png" width="160" alt="" /></a> | **Adjutant** | Personal chief of staff: reads mailboxes and calendars, sorts mail, drafts replies, turns invoices and promises into tasks and plans the day with Claude. The Android phone is the front desk, a web UI answers free questions about mail, tasks and contracts, and nothing goes out without a tap. `Node.js` · `MongoDB` · `React` · `Android` |

</details>

<details>
<summary><b>Android</b> &nbsp;·&nbsp; 5 projects &nbsp;·&nbsp; <i>native apps in Kotlin / Jetpack Compose</i></summary>
<br/>

| | Project | What it is |
| :-- | :-- | :-- |
| <a href="assets/projects-full/deploynaut.png"><img src="assets/projects/deploynaut.png" width="160" alt="" /></a> | **Deploynaut** | A full Linux dev environment on Android: Alpine or Ubuntu via proot, its own terminal emulator, GitHub cloning, a code editor with syntax highlighting, a Git UI, and dev servers that keep running in the background. `Kotlin` · `Jetpack Compose` · `proot` |
| <a href="assets/projects-full/hardkeys.png"><img src="assets/projects/hardkeys.png" width="160" alt="" /></a> | **HardKeys** | Remaps Android hardware keys, **even with the screen off**, where accessibility-based apps go blind. It claims the volume keys through its own remote-volume MediaSession, so key presses are intercepted, not just observed. `Kotlin` · `Android` |
| <a href="assets/projects-full/calvista.png"><img src="assets/projects/calvista.png" width="160" alt="" /></a> | **Calvista** | Calendar, mail, tasks, notes and contacts in one Android app, all linked to each other. Google, Microsoft and CalDAV/CardDAV accounts, IMAP push, widgets, voice entry, a Wear OS companion, eight languages. `Kotlin` · `Jetpack Compose` · `Wear OS` |
| <a href="assets/projects-full/drivelay.png"><img src="assets/projects/drivelay.png" width="160" alt="" /></a> | **Drivelay** | Driving mode that replaces the retired "Android Auto for phones": Google Maps stays fullscreen, with draggable overlays for now playing, media keys, a dock of playlists and destinations, and a floating YouTube player on top. `Kotlin` · `Jetpack Compose` · `Android` |
| <a href="assets/projects-full/ar-measure.png"><img src="assets/projects/ar-measure.png" width="160" alt="" /></a> | **AR-Measure** | Measures real objects through the camera: distances, paths, areas and heights from a depth-averaged crosshair, plus an object mode that separates an item by depth and edges and returns W × H × D and volume. Uses LiDAR/ToF or depth estimation when the phone has it. `Kotlin` · `Jetpack Compose` · `ARCore` · `SceneView` |

</details>

---

<img src="assets/ch-04-github.svg" width="440" alt="04 / GitHub" />

### By the numbers.

<img src="assets/activity.svg" width="100%" alt="Contribution activity over the last twelve months, drawn as a waveform" />

<p>
<img src="assets/stats.svg" width="49%" alt="GitHub stats" />
<img src="assets/top-langs.svg" width="49%" alt="Top languages" />
</p>

<img src="assets/footer.svg" width="100%" alt="" />
