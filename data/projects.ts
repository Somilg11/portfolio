export type ProjectCategory = "product" | "backend" | "systems" | "ai";

export type ProjectShot = {
  src: string;
  caption: string;
};

export type ProjectHighlight = {
  title: string;
  body: string;
};

export type Project = {
  /** Stable id; also the folder under /public/projects that holds the shots. */
  slug: string;
  title: string;
  /** One line for cards, lists and Spotlight. */
  tagline: string;
  /** A short paragraph for the detail view. */
  summary: string;
  /** Explaining cards: how it works and what is interesting about it. */
  highlights: ProjectHighlight[];
  stack: string[];
  categories: ProjectCategory[];
  year: number;
  repo: string;
  live?: string;
  docs?: string;
  cover: string;
  gallery?: ProjectShot[];
};

export const categoryLabels: Record<ProjectCategory, string> = {
  product: "Product",
  backend: "Backend",
  systems: "Systems",
  ai: "AI",
};

const shot = (slug: string, file: string) => `/projects/${slug}/${file}`;

/** Newest first. */
export const projects: Project[] = [
  {
    slug: "hallway",
    title: "hallway",
    tagline: "A shared 2D workspace with nearby voice, chat, and custom worlds.",
    summary:
      "A virtual workspace for small teams and communities. Design a furnished pixel world, invite people with a code, and start conversations by walking nearby. A custom Canvas engine handles movement and collisions while WebRTC carries presence, voice, and ephemeral chat.",
    highlights: [
      { title: "Build a place together", body: "Paint floors, place furniture, trace custom floor plans, and save revision-protected worlds in Postgres." },
      { title: "Conversations with a sense of place", body: "Opt-in audio and nearby text chat travel over WebRTC. Rooms support up to 12 participants with interpolated remote movement." },
      { title: "A custom real-time engine", body: "Canvas 2D renders layered tile maps, collisions, camera tracking, interactive objects, and customizable pixel characters." },
    ],
    stack: ["React", "TypeScript", "Canvas 2D", "WebRTC", "Node.js", "PostgreSQL", "Prisma"],
    categories: ["product", "systems"],
    year: 2026,
    repo: "https://github.com/Somilg11/hallway",
    cover: shot("hallway", "landing.png"),
    gallery: [
      { src: shot("hallway", "landing.png"), caption: "Landing page and workspace preview" },
      { src: shot("hallway", "dashboard.png"), caption: "Workspace dashboard (demo data)" },
      { src: shot("hallway", "map-editor.png"), caption: "Visual world editor" },
      { src: shot("hallway", "studio-room.png"), caption: "Studio room (local demo fixtures)" },
    ],
  },
  {
    slug: "storm",
    title: "storm",
    tagline: "Map dependencies and explore unfamiliar JavaScript and TypeScript repos.",
    summary:
      "Paste a public GitHub repository to map imports, find entry points, and trace what depends on a file. Storm reads commit-pinned source without installing or running the repository. Optional AI explanations link back to exact source lines.",
    highlights: [
      { title: "Source to dependency map", body: "The TypeScript compiler API parses imports into an interactive React Flow graph, with incoming links and multi-hop impact tracing." },
      { title: "Answers backed by source", body: "Explanations use bounded public excerpts and validated file-and-line citations. Repeated questions can reuse answers for the same revision." },
      { title: "Bounded scans", body: "Scans support up to 180 source files and 5 MiB of source. Partial results are marked explicitly, with saved repositories scoped to each account." },
    ],
    stack: ["Next.js", "TypeScript", "React Flow", "Supabase", "Clerk"],
    categories: ["product", "ai"],
    year: 2026,
    repo: "https://github.com/Somilg11/storm",
    live: "https://stormxyz.vercel.app/",
    cover: shot("storm", "hero-live.png"),
    gallery: [
      { src: shot("storm", "hero-live.png"), caption: "Landing page" },
      { src: shot("storm", "workspace.jpg"), caption: "Dependency map (built-in forecast demo)" },
      { src: shot("storm", "explain.jpg"), caption: "Source-backed file explanations" },
    ],
  },
  {
    slug: "mini-revenant",
    title: "revenant mini",
    tagline: "Autonomous revenue recovery control plane for payments.",
    summary:
      "Revenant watches a payment stream, decides which failures are worth money, proves why, and refuses to act when acting loses. One loop over the event stream: detect, diagnose, quantify, decide, gate, act, verify, learn.",
    highlights: [
      {
        title: "Finds the failure the dashboard hides",
        body: "Splits acceptance by dimension, so an 8-hour collapse in international cards (8.8% to 29.6% failures) shows up instead of being averaged into a few points.",
      },
      {
        title: "Acts only when it pays",
        body: "Each failed payment gets a rupee value, and a policy gate must approve a fix before it runs. Retries are idempotent, so nothing is charged twice.",
      },
      {
        title: "Measured, not claimed",
        body: "₹17.2L incremental revenue over blind retries with fewer interventions, and international acceptance from 67.9% to 84.8%, on held-out data.",
      },
      {
        title: "Postgres does the heavy lifting",
        body: "Outbox with SKIP LOCKED, partial unique indexes as business rules and LISTEN/NOTIFY inside the writing transaction. 336 unit and 98 integration tests.",
      },
    ],
    stack: ["Bun", "TypeScript", "Hono", "PostgreSQL", "Next.js", "AI SDK", "Zod"],
    categories: ["backend", "ai"],
    year: 2026,
    repo: "https://github.com/Somilg11/mini-revenant",
    cover: shot("mini-revenant", "cover.jpg"),
    gallery: [
      { src: shot("mini-revenant", "cover.jpg"), caption: "Command center" },
      { src: shot("mini-revenant", "incident.jpg"), caption: "Incident diagnosis" },
      { src: shot("mini-revenant", "recovery.jpg"), caption: "Recovery and verification" },
    ],
  },
  {
    slug: "slowfw",
    title: "slowfw",
    tagline: "SlowAPI: one Python handler, served over WSGI and ASGI.",
    summary:
      "A Python web framework that is a WSGI application and an ASGI application at the same time. Express ergonomics, FastAPI typing and NestJS structure, with zero required runtime dependencies. Write the handler that fits the work and pick the server later.",
    highlights: [
      {
        title: "No sync-vs-async lock-in",
        body: "The same file runs under gunicorn and uvicorn. Sync handlers work on ASGI, async handlers work on WSGI, with no shim or rewrite.",
      },
      {
        title: "Picks the cheapest path per route",
        body: "At registration it checks whether a route's whole chain (middleware, guards, pipes, dependencies) is synchronous. A fully sync WSGI request never creates an event loop.",
      },
      {
        title: "One long-lived loop per process",
        body: "Async connection pools and locks survive across requests on a gunicorn worker, instead of an asyncio.run per request.",
      },
    ],
    stack: ["Python", "WSGI", "ASGI", "OpenAPI"],
    categories: ["systems"],
    year: 2026,
    repo: "https://github.com/Somilg11/slowfw",
    docs: "https://somilg11.github.io/slowfw/",
    cover: shot("slowfw", "cover.jpg"),
  },
  {
    slug: "lithos",
    title: "lithos",
    tagline: "LSM-tree key-value storage engine in C++17, served through Rust.",
    summary:
      "An embeddable key-value database built around a Log-Structured Merge Tree. The engine is C++17, exposed through a Rust cxx FFI bridge and an Axum REST API, and monitored from a Next.js telemetry dashboard.",
    highlights: [
      {
        title: "Write path",
        body: "Every write hits a write-ahead log, then a skip-list memtable. Full memtables flush to sorted string tables at L0.",
      },
      {
        title: "Background compaction",
        body: "SSTables merge down through L0, L1 and L2, keeping reads bounded as data grows. Blocks are compressed on disk.",
      },
      {
        title: "Bloom filters on reads",
        body: "Each table carries a Bloom filter, so lookups skip files that cannot hold the key.",
      },
      {
        title: "Rust around C++",
        body: "A zero-cost cxx bridge exposes the engine to Rust safely; Axum serves it and the dashboard shows the engine live.",
      },
    ],
    stack: ["C++", "Rust", "Axum", "Next.js", "TypeScript"],
    categories: ["systems"],
    year: 2026,
    repo: "https://github.com/Somilg11/lithos",
    cover: shot("lithos", "cover.jpg"),
    gallery: [
      { src: shot("lithos", "cover.jpg"), caption: "Telemetry dashboard" },
      { src: shot("lithos", "visualizer.jpg"), caption: "Storage engine visualizer" },
      { src: shot("lithos", "simulation.jpg"), caption: "LSM tree simulation" },
    ],
  },
  {
    slug: "guts",
    title: "guts",
    tagline: "Schema validation for Node.js, compiled to native Rust.",
    summary:
      "A structural schema validation library with a fluent, Zod-like JavaScript API and a native Rust engine behind it. Schemas compile once into Rust enum blueprints, so hot paths skip JavaScript parsing entirely. Published on npm as guts-validator.",
    highlights: [
      {
        title: "Compile once, validate fast",
        body: "Schema shapes become optimised Rust variants at instantiation, avoiding the V8 JIT bailouts and GC churn of tree-walking validators.",
      },
      {
        title: "Streaming AI output",
        body: "Validates incomplete JSON chunks from LLM streams, repairing missing closing syntax on the fly instead of crashing mid-stream.",
      },
      {
        title: "Coercion and precise errors",
        body: "Coerces stringified numbers and booleans inside native loops, and reports nested paths like routing.table.0.gateway.",
      },
    ],
    stack: ["Rust", "NAPI-RS", "Node.js", "TypeScript"],
    categories: ["systems"],
    year: 2026,
    repo: "https://github.com/Somilg11/guts",
    live: "https://guts-validator.vercel.app/",
    cover: shot("guts", "hero-live.png"),
  },
  {
    slug: "quote",
    title: "quote",
    tagline: "Minimal Notion-style workspace with a built-in MCP server.",
    summary:
      "A self-hosted document workspace: nested pages, a block editor, real-time collaboration, workspaces and invites, and public share links. It exposes its own MCP server, so Claude, ChatGPT, Gemini, Cursor and VS Code can search, read and write pages directly.",
    highlights: [
      {
        title: "Collaboration without a realtime server",
        body: "Documents are Yjs CRDTs. Clients append updates to a log in Postgres and poll adaptively (1.2s active, 30s hidden), trading a second of latency for zero realtime infrastructure.",
      },
      {
        title: "Local-first editing",
        body: "Pages render from IndexedDB before the network answers, and queued edits replay after a dropped connection.",
      },
      {
        title: "MCP for your assistants",
        body: "JSON-RPC over streamable HTTP with tools to list, search, read, create, update and share pages. Tokens are hashed at rest and revocable.",
      },
    ],
    stack: ["Next.js", "TypeScript", "TipTap", "Yjs", "PostgreSQL", "Prisma"],
    categories: ["product", "ai"],
    year: 2026,
    repo: "https://github.com/Somilg11/quote",
    live: "https://quotemini.vercel.app/",
    cover: shot("quote", "hero-live.png"),
  },
  {
    slug: "ledger-api",
    title: "ledger api",
    tagline: "Double-entry banking ledger API with idempotent transfers.",
    summary:
      "A production-style banking ledger in TypeScript. Every rupee that moves produces a balanced pair of journal entries, and the system can prove at any moment that total debits equal total credits. Ships with a React simulation console.",
    highlights: [
      {
        title: "Double-entry by default",
        body: "Transfers run in MongoDB multi-document transactions and always write two balanced journal legs; an admin check proves the books balance.",
      },
      {
        title: "Idempotent transfers",
        body: "Replaying a request with the same key returns the same transaction and moves the balance once, backed by Redis.",
      },
      {
        title: "Holds",
        body: "A hold reduces available balance while settled balance and the journal stay untouched until it is captured.",
      },
    ],
    stack: ["TypeScript", "Express", "MongoDB", "Redis", "React", "Docker"],
    categories: ["backend"],
    year: 2026,
    repo: "https://github.com/Somilg11/ledger_api",
    cover: shot("ledger-api", "dashboard.png"),
    gallery: [
      { src: shot("ledger-api", "dashboard.png"), caption: "Dashboard" },
      { src: shot("ledger-api", "replay.png"), caption: "Idempotent replay" },
      { src: shot("ledger-api", "journal.png"), caption: "Journal" },
    ],
  },
  {
    slug: "nautilus",
    title: "nautilus",
    tagline: "Open-source canvas to design, simulate and explain architecture.",
    summary:
      "A browser-only system design tool where a diagram is a real directed graph, so it can be simulated, load-tested, reviewed by AI and diffed as JSON. No accounts, no backend, no lock-in.",
    highlights: [
      {
        title: "Flow simulation",
        body: "Watch requests traverse the architecture step by step; cycles, dangling edges and isolated nodes are reported instead of failing silently.",
      },
      {
        title: "Load, capacity and cost",
        body: "Give nodes capacity, latency and price, push traffic through and see p95 latency, bottlenecks, replica sizing and the monthly bill.",
      },
      {
        title: "Failure injection and AI review",
        body: "Take a node out and see what survives. A bring-your-own-key assistant can design, extend or review the canvas.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "React Flow", "Tailwindcss"],
    categories: ["product", "ai"],
    year: 2025,
    repo: "https://github.com/Somilg11/nautilus",
    live: "https://nautilusss.vercel.app/",
    cover: shot("nautilus", "landing-live.png"),
    gallery: [
      { src: shot("nautilus", "landing-live.png"), caption: "Live landing page" },
      { src: shot("nautilus", "canvas.png"), caption: "Architecture canvas" },
      { src: shot("nautilus", "load.png"), caption: "Load playground (scenario-specific results)" },
    ],
  },
  {
    slug: "impulse",
    title: "impulse",
    tagline: "Browser API client for REST and WebSocket, built for teams.",
    summary:
      "Test REST and WebSocket APIs in the browser, share collections with your team, switch environments in a keystroke, and still reach the server running on your laptop.",
    highlights: [
      {
        title: "Browser first, proxy fallback",
        body: "Requests go from the browser first and fall back to a server proxy only on transport failure, so both localhost and CORS-less APIs are reachable.",
      },
      {
        title: "Hardened proxy",
        body: "The proxy is authenticated, rate limited and size capped, and every target and redirect hop is checked against private ranges after DNS resolution.",
      },
      {
        title: "Team workflow",
        body: "Shared workspaces with roles, environments with variable substitution, Postman v2.1 import and export, and a collection runner.",
      },
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zustand", "Monaco", "Socket"],
    categories: ["product"],
    year: 2025,
    repo: "https://github.com/Somilg11/impulse",
    live: "https://impulse-api.vercel.app/",
    cover: shot("impulse", "hero-live.png"),
    gallery: [
      { src: shot("impulse", "hero-live.png"), caption: "Workspace" },
      { src: shot("impulse", "environments.png"), caption: "Environments" },
      { src: shot("impulse", "runner.png"), caption: "Collection runner" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

/** Prefer the application, then documentation, then its source repository. */
export const getProjectUrl = (project: Project) => project.live ?? project.docs ?? project.repo;
