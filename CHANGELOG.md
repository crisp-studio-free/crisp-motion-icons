# Changelog

## 1.0.0 — 2026-12-26

First release.

- 60 animated line icons (15 free, 45 Pro) across 6 categories × 10: Analytics & Charts, Billing & Payments, Auth & Security, Cloud & DevOps, AI & Automation, Team & Collaboration.
- Every icon has its own CSS `@keyframes` motion keyed to what it means — bell rings, lock snaps shut, receipt feeds out, bars rise in sequence.
- 60 self-contained SVG files (24×24, 1.5px round stroke, `currentColor`, hover trigger, `data-motion="loop"`, `prefers-reduced-motion`).
- 60 React TSX components (`size`, `strokeWidth`, `trigger`, `className`, full SVG props) and 60 Vue 3 SFC components.
- shadcn-compatible registry: `registry/registry.json` + 60 item JSON files with embedded component source.
- CLI: `crisp-motion list · search · add <name> --react | --vue | --svg`.
- Local stdio MCP server (`mcp/server.mjs`, zero runtime deps): `search_motion_icons`, `get_motion_icon`, `list_categories`, `get_shadcn_install`; Polar license keys (`CMIC-…`, 5 devices, 24h revalidation cache, 7-day offline grace).
- Self-contained interactive demo page (`demo/index.html`) and product card.
