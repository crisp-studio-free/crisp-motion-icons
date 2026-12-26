# Crisp Motion Icons

**60 rounded line icons that move like they mean it — pure CSS keyframes on a 24×24 grid.**

Every icon carries its own micro-motion matched to what it means: the bell rings, the lock snaps shut, the receipt feeds out, the chart bars rise one by one. No JavaScript, no animation library, no external stylesheet — just one scoped `@keyframes` block inside each SVG, with `prefers-reduced-motion` support built in.

This repository ships the **15 free icons** as animated SVG files, React TSX components, Vue 3 SFC components, a shadcn-compatible registry and a **free-edition local stdio MCP server** for Claude Desktop, Claude Code, Cursor or VS Code. The other 45 icons, the CLI and the full MCP server are in the Pro pack.

- **Live demo (all 60 icons):** https://crisp-studio-hub.pages.dev/crisp-motion-icons/demo/
- **Free:** 15 icons in this repository, in the live demo and through the free-edition MCP server.
- **Pro / Lifetime:** all 60 icons and every format — **US$29 once**, not a subscription → [buy on Polar](https://buy.polar.sh/polar_cl_m8ya2rNaCjQx3Ea5XBSicPXIcGk4Rm2aCkbKd2TaVHF)
- **Store page:** https://crisp-studio-hub.pages.dev/p/crisp-motion-icons/
- **Version:** 1.0.0 · **Icons:** 60 (15 free · 45 Pro) · **Categories:** 6 × 10 · **Runtime dependencies:** 0

---

## Contents

1. [What's in this repository](#whats-in-this-repository)
2. [Quick start — SVG](#quick-start--svg)
3. [React components](#react-components)
4. [Vue components](#vue-components)
5. [shadcn registry](#shadcn-registry)
6. [MCP server — free edition](#mcp-server--free-edition)
7. [Free vs Pro](#free-vs-pro)
8. [Icon catalog (60)](#icon-catalog-60)
9. [Design specification](#design-specification)
10. [Verification](#verification)
11. [License](#license)
12. [Support](#support)

---

## What's in this repository

```
crisp-motion-icons/            this repository — the 15 free icons
├── icons/svg/                 15 animated SVG files
├── src/react/                 15 TSX components + index.ts
├── src/vue/                   15 Vue 3 SFC components + index.ts
├── registry/
│   ├── registry.json          shadcn registry index (15 free items)
│   └── <name>.json            15 registry item JSON files (component source embedded)
├── mcp/server.mjs             free-edition local stdio MCP server (single file, zero deps)
├── examples/                  Claude Code · Claude Desktop · Cursor · VS Code configs
├── README.md · CHANGELOG.md · LICENSE
```

The Pro pack (`crisp-motion-icons-1.0.0.zip`, US$29 once, from Polar) adds the other 45 icons and the files this repository does not include:

```
crisp-motion-icons-1.0.0/
├── icons/svg/                 60 animated SVG files
├── src/react/                 60 TSX components + index.ts
├── src/vue/                   60 Vue 3 SFC components + index.ts
├── registry/                  registry.json (60 items) + 60 item JSON files
├── bin/crisp-motion.mjs       CLI — list · search · add
├── mcp/server.mjs             full MCP server — all 60 icons, Polar license keys (CMIC-…)
├── demo/index.html            the 60-icon demo page (self-contained)
├── examples/ · data/catalog.json · verify.mjs
└── README.md · CHANGELOG.md · LICENSE
```

---

## Quick start — SVG

Paste an icon inline. It plays its motion **on hover** by default; add `data-motion="loop"` to play it continuously. Color comes from CSS `color` (`currentColor`), so it fits any theme.

```html
<!-- icons/svg/bell-badge.svg — paste as-is (hover plays, data-motion="loop" loops) -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
     stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
     class="cmi cmi-bell-badge" data-motion="hover" role="img" aria-label="Bell Badge animated icon">
  <style> …scoped .cmi-bell-badge rules + @keyframes cmi-bell-badge-* … </style>
  <path class="cmi-s0" d="…"/>
  <path class="cmi-s1" d="…"/>
  <circle class="cmi-s2" cx="18.9" cy="5.1" r="2.3"/>
</svg>
```

- Size: set `width` / `height` (the `viewBox` scales cleanly; 16, 20, 24, 32, 48 px all look right).
- Stroke: change `stroke-width="1.5"` on the root `<svg>`.
- Loop: `<svg class="cmi cmi-bell-badge" data-motion="loop">`.
- Reduced motion: every file ends with `@media (prefers-reduced-motion:reduce){.cmi-<slug> *{animation:none!important}}`, so the icon stays static for people who asked for less motion.
- The scoped class `.cmi-<slug>` keeps keyframe names unique, so you can inline all 60 icons on one page without collisions (the demo page does exactly that).

## React components

Each component is self-contained: typed props, its CSS in a template string inside the component, and the same `cmi-*` class scoping.

```tsx
import { MotionBellBadge } from './components/motion-icons/bell-badge';

<MotionBellBadge />                                   // 24px, 1.5 stroke, hover to play
<MotionBellBadge size={32} strokeWidth={1.75} />
<MotionBellBadge trigger="loop" className="text-zinc-200" />
<MotionBellBadge size={20} aria-label="Notifications" />   // aria-label switches aria-hidden off
```

| Prop | Type | Default | What it does |
|---|---|---|---|
| `size` | `number \| string` | `24` | Width and height |
| `strokeWidth` | `number` | `1.5` | Stroke width on the 24×24 grid |
| `trigger` | `'hover' \| 'loop'` | `'hover'` | `hover` plays while hovered; `loop` plays continuously (`data-motion`) |
| `className` | `string` | — | Appended after `cmi cmi-<slug>` |
| `…props` | `SVGProps<SVGSVGElement>` | — | `color`, `style`, `aria-*`, event handlers, etc. |

`src/react/index.ts` exports the 15 free components in this repository:

```ts
import { MotionBarChart, MotionShieldCheck, MotionLightningBolt } from './src/react';
```

## Vue components

Vue 3 SFC with `<script setup lang="ts">`, the same props, and a top-level `<style>` block scoped by the `.cmi-<slug>` class.

```vue
<script setup lang="ts">
import MotionBellBadge from './components/motion-icons/bell-badge.vue';
</script>

<template>
  <MotionBellBadge />
  <MotionBellBadge :size="32" :stroke-width="1.75" trigger="loop" />
</template>
```

## shadcn registry

Each `registry/<name>.json` is one `registry:ui` item with the React component embedded in `files[0].content` and a `target` of `components/motion-icons/<name>.tsx`. `registry/registry.json` is the index.

This repository has the 15 free items (`registry/bell-badge.json`, `registry/bar-chart.json`, …). The full 60-item registry is served at the same layout:

```sh
npx shadcn@latest add https://crisp-studio-hub.pages.dev/crisp-motion-icons/registry/bell-badge.json
```

From a clone of this repository, point the CLI at the local item file, e.g.
`npx shadcn@latest add ./registry/bell-badge.json`, or save `files[0].content` to `components/motion-icons/<name>.tsx` — the component is self-contained and needs nothing besides React.

## MCP server — free edition

`mcp/server.mjs` is a local stdio [Model Context Protocol](https://modelcontextprotocol.io) server in one bundled file (Model Context Protocol SDK and Zod included), Node 18+, no dependencies to install. It embeds the library metadata for all 60 icons and the code for the 15 free icons, reads no files and makes no network request.

### Connect

**Claude Code — one line**

```sh
claude mcp add crisp-motion-icons -- node /absolute/path/crisp-motion-icons/mcp/server.mjs
```

**Claude Desktop** (`claude_desktop_config.json`) · **Cursor** (`~/.cursor/mcp.json`) · **VS Code** (`.vscode/mcp.json`) — ready-to-copy examples are in `examples/`.

```json
{
  "mcpServers": {
    "crisp-motion-icons": {
      "command": "node",
      "args": ["/Users/you/crisp-motion-icons/mcp/server.mjs"]
    }
  }
}
```

### Tools

| Tool | Arguments | Returns | Free edition | Pro pack |
|---|---|---|---|---|
| `search_motion_icons` | `query?`, `category?`, `limit?` | Ranked icons with `name`, `component`, `tier`, `description`, `motion`, `tags`, `keyframes`; for free, only the 15 free icons plus `locked_matches` and the upgrade link | 15 icons | 60 icons |
| `get_motion_icon` | `name`, `format?` (`svg` · `react` · `vue` · `html`) | Ready-to-paste code for the icon in that format, plus filename and usage hints | 15 icons | 60 icons |
| `list_categories` | — | 6 categories with icon counts, free/Pro split and every icon name (`locked` flags for free) | ✓ | ✓ |
| `get_shadcn_install` | `name?` | shadcn registry item JSON (with component source) + install snippet; without `name`, the registry manifest | 15 icons | 60 icons |

A Pro icon requested on the free edition returns `{"ok":false,"error":"pro_required", …}` with the checkout link and price — so an agent knows exactly what to tell you. The Pro pack's `mcp/server.mjs` validates a Polar license key (`CMIC-…`, 5 devices per key, 24 h revalidation, 7-day offline grace) and unlocks all 60 icons with every format.

### Example session

```jsonc
// → search_motion_icons  { "query": "bell", "limit": 5 }
// ← { "ok": true, "tier": "free", "total_matches": 1, "locked_matches": 0, "returned": 1,
//     "icons": [ { "name": "bell-badge", "title": "Bell Badge", "component": "MotionBellBadge",
//                  "category": "team-collab", "tier": "free", "locked": false,
//                  "motion": "The bell rings on its crown, the clapper swings and the badge pops.",
//                  "tags": ["bell", "badge", "notification", …] } ] }

// → get_motion_icon  { "name": "bell-badge", "format": "react" }
// ← { "ok": true, "name": "bell-badge", "format": "react", "filename": "bell-badge.tsx",
//     "code": "import type { SVGProps } from 'react'; …", "note": "Free icon — Pro ($29 one-time) unlocks the other 45 icons." }

// → get_motion_icon  { "name": "pie-chart", "format": "svg" }        (Pro icon, free edition)
// ← { "ok": false, "error": "pro_required", "tier": "free",
//     "message": "\"Pie Chart\" (pie-chart) is a Pro icon. …",
//     "pro": { "name": "Crisp Motion Icons — 60 Animated Icons + MCP (Lifetime)",
//              "price": "US$29 one-time · lifetime · not a subscription",
//              "checkout_url": "https://buy.polar.sh/polar_cl_m8ya2rNaCjQx3Ea5XBSicPXIcGk4Rm2aCkbKd2TaVHF", … } }
```

---

## Free vs Pro

| | Free — this repository | Pro — US$29 once |
|---|---|---|
| Animated icons in the live demo | 15 | 60 |
| SVG files, React, Vue, shadcn registry | 15 each | 60 each |
| MCP `search_motion_icons` / `get_motion_icon` / `get_shadcn_install` | 15 icons (free-edition server) | 60 icons (full server, license key) |
| MCP `list_categories` | ✓ | ✓ |
| CLI — `list` · `search` · `add <name> --react\|--vue\|--svg` | — | ✓ |
| Devices per license key | — | 5 (self-serve release) |
| Updates | — | Lifetime |

**Get Pro:** [https://buy.polar.sh/polar_cl_m8ya2rNaCjQx3Ea5XBSicPXIcGk4Rm2aCkbKd2TaVHF](https://buy.polar.sh/polar_cl_m8ya2rNaCjQx3Ea5XBSicPXIcGk4Rm2aCkbKd2TaVHF) · Store: [https://crisp-studio-hub.pages.dev/](https://crisp-studio-hub.pages.dev/)

---

## Icon catalog (60)

### Analytics & Charts — 10 icons (3 free · 7 Pro)

Charts, dashboards and performance indicators.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 01 | `bar-chart` | `MotionBarChart` | Free | Three bars rise from the baseline one after another and settle. |
| 02 | `line-chart` | `MotionLineChart` | Pro | The axes draw in, then the trend line traces across and lifts. |
| 03 | `pie-chart` | `MotionPieChart` | Pro | The ring draws and the three slices swing around the centre and settle. |
| 04 | `trending-up` | `MotionTrendingUp` | Free | The zigzag line draws left to right and the arrowhead kicks upward. |
| 05 | `trending-down` | `MotionTrendingDown` | Pro | The line draws and the arrowhead dips with a small beat. |
| 06 | `activity-pulse` | `MotionActivityPulse` | Free | The heartbeat trace sweeps across the line, then the pulse hits twice. |
| 07 | `funnel` | `MotionFunnel` | Pro | The funnel draws, then squeezes down as if draining through. |
| 08 | `gauge-meter` | `MotionGaugeMeter` | Pro | The needle sweeps across the dial from low to high and settles. |
| 09 | `report-board` | `MotionReportBoard` | Pro | The board pops in, its title draws and the mini bars grow one at a time. |
| 10 | `scatter-plot` | `MotionScatterPlot` | Pro | Data points bounce in one by one, drift toward the trend and return. |

### Billing & Payments — 10 icons (3 free · 7 Pro)

Cards, wallets, invoices and money movement.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 11 | `credit-card` | `MotionCreditCard` | Free | The card dips, springs back and a highlight sweeps along its stripe. |
| 12 | `wallet` | `MotionWallet` | Free | The card pocket slides out of the wallet and the clasp pops. |
| 13 | `invoice` | `MotionInvoice` | Pro | The page is drawn, then its three lines are written one by one. |
| 14 | `receipt` | `MotionReceipt` | Pro | The receipt feeds out of the printer with a rattle while the lines appear. |
| 15 | `coupon-tag` | `MotionCouponTag` | Pro | The price tag swings on its hole like a pendulum and settles. |
| 16 | `coins-stack` | `MotionCoinsStack` | Free | The back coin drops into place and the front coin flips on its edge. |
| 17 | `refund-cycle` | `MotionRefundCycle` | Pro | The return arrow loops around the dollar sign and the sign ticks. |
| 18 | `subscription-repeat` | `MotionSubscriptionRepeat` | Pro | The renewal arrows trade places around the frame in two half turns. |
| 19 | `bank-building` | `MotionBankBuilding` | Pro | The roof lowers onto columns that rise one after another. |
| 20 | `currency-dollar` | `MotionCurrencyDollar` | Pro | The dollar sign flips like a coin while its ring pulses. |

### Auth & Security — 10 icons (3 free · 7 Pro)

Shields, locks, keys and verification.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 21 | `shield-check` | `MotionShieldCheck` | Free | The shield draws, pulses for protection and the check mark lands inside. |
| 22 | `lock` | `MotionLock` | Free | The shackle snaps down into the body and the keyhole blinks. |
| 23 | `unlock` | `MotionUnlock` | Pro | The open shackle lifts and swings free of the body. |
| 24 | `key` | `MotionKey` | Free | The key turns on its bow as if opening a lock and springs back. |
| 25 | `fingerprint` | `MotionFingerprint` | Pro | The ridges scan in from the outer line to the core, one after another. |
| 26 | `eye-off` | `MotionEyeOff` | Pro | The eye blinks, then the slash sweeps across it from corner to corner. |
| 27 | `two-factor-phone` | `MotionTwoFactorPhone` | Pro | The phone buzzes with an incoming code and the padlock hops. |
| 28 | `firewall` | `MotionFirewall` | Pro | Bricks lay themselves in alternating rows and the wall locks with a bump. |
| 29 | `user-shield` | `MotionUserShield` | Pro | The shield pops up in front of the user and breathes while the head nods. |
| 30 | `badge-verified` | `MotionBadgeVerified` | Pro | The badge stamps down from above and the check mark draws inside. |

### Cloud & DevOps — 10 icons (2 free · 8 Pro)

Cloud transfer, servers, terminals and version control.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 31 | `cloud-upload` | `MotionCloudUpload` | Free | The arrow lifts up out of the cloud, fades, and starts again. |
| 32 | `cloud-download` | `MotionCloudDownload` | Pro | The arrow drops out of the cloud, lands, and fades to repeat. |
| 33 | `server-rack` | `MotionServerRack` | Pro | The rack units breathe apart while their status lights blink out of phase. |
| 34 | `database` | `MotionDatabase` | Pro | A cylinder row scrolls down through the stack while the top disc pulses. |
| 35 | `terminal` | `MotionTerminal` | Free | The window draws in, the prompt is typed and the cursor blinks. |
| 36 | `git-branch` | `MotionGitBranch` | Pro | The branch draws in and the commit nodes light up as it passes them. |
| 37 | `git-merge` | `MotionGitMerge` | Pro | A signal runs down the merge line and pops the branch point. |
| 38 | `container-box` | `MotionContainerBox` | Pro | The cube assembles edge by edge, then rocks on its centre. |
| 39 | `webhook` | `MotionWebhook` | Pro | A signal hops from the top node to the right node, then the left one. |
| 40 | `cpu-chip` | `MotionCpuChip` | Pro | Clock pulses ripple around the pins from top to left while the core beats. |

### AI & Automation — 10 icons (2 free · 8 Pro)

AI assistants, prompts, workflows and magic.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 41 | `sparkles` | `MotionSparkles` | Free | The four sparkles twinkle at different beats, largest first. |
| 42 | `bot-head` | `MotionBotHead` | Pro | The bot blinks twice, its antenna ball bounces and the mouth widens. |
| 43 | `workflow-nodes` | `MotionWorkflowNodes` | Pro | A task slides down the connector from the first node to the second. |
| 44 | `lightning-bolt` | `MotionLightningBolt` | Free | The bolt strikes with a fast flicker and a recoil. |
| 45 | `prompt-chat` | `MotionPromptChat` | Pro | The chat bubble pops in, the prompt blinks and the response line types out. |
| 46 | `wand-magic` | `MotionWandMagic` | Pro | The wand waves from its tip and the three stars pop out in turn. |
| 47 | `circuit-brain` | `MotionCircuitBrain` | Pro | The hemispheres breathe apart while the neural nodes fire left, then right. |
| 48 | `loop-auto` | `MotionLoopAuto` | Pro | The auto-loop arrows chase each other around the circle while play pulses. |
| 49 | `magic-filter` | `MotionMagicFilter` | Pro | The filter lines narrow from the right in turn while the sparkles shimmer. |
| 50 | `target-ai` | `MotionTargetAi` | Pro | The target rings ripple inward, the bullseye beats and the sparkle fires. |

### Team & Collaboration — 10 icons (2 free · 8 Pro)

People, messages, calendar, inbox and milestones.

| # | Icon | Component | Tier | Motion |
|---|---|---|---|---|
| 51 | `users-group` | `MotionUsersGroup` | Pro | Three heads pop in a wave and the shoulders follow one beat later. |
| 52 | `user-plus` | `MotionUserPlus` | Pro | The new user pops in and the plus sign stamps down beside them. |
| 53 | `message-square` | `MotionMessageSquare` | Free | The bubble floats in with a bounce and its two lines are written. |
| 54 | `inbox-tray` | `MotionInboxTray` | Pro | The tray dips as a message lands in it and its slot narrows. |
| 55 | `calendar-check` | `MotionCalendarCheck` | Pro | The calendar nudges down, its binder rings pop and the check draws in. |
| 56 | `kanban-board` | `MotionKanbanBoard` | Pro | The three kanban columns fill downward to different heights in sequence. |
| 57 | `paperclip` | `MotionPaperclip` | Pro | The paperclip springs from its top loop and clips itself into place. |
| 58 | `share-nodes` | `MotionShareNodes` | Pro | The share signal fans out from the hub and lights both nodes. |
| 59 | `bell-badge` | `MotionBellBadge` | Free | The bell rings on its crown, the clapper swings and the badge pops. |
| 60 | `trophy-goal` | `MotionTrophyGoal` | Pro | The trophy jumps for joy, squashes on landing and settles. |

---

## Design specification

| Spec | Value |
|---|---|
| Grid | `viewBox="0 0 24 24"` · `width="24" height="24"` |
| Style | Rounded line — stroke only, no fills |
| Stroke | `currentColor` · `1.5` · `stroke-linecap="round"` · `stroke-linejoin="round"` |
| Motion | Pure CSS `@keyframes` inside each file; names `cmi-<slug>-<name>`; shapes classed `cmi-s0…` |
| Triggers | `:hover` on the icon, or `[data-motion="loop"]` on the `<svg>` |
| Reduced motion | `@media (prefers-reduced-motion:reduce)` disables every animation |
| Themes | Follows CSS `color` — works on dark and light backgrounds |
| Safety | No scripts, no ids, no external references, no `<image>`/`<use>` |

---

## Verification

Quick checks for the free edition:

```sh
node mcp/server.mjs --version
node mcp/server.mjs --status     # tier free · 60 icons · 15 unlocked
```

The Pro pack ships `verify.mjs`, which checks every SVG's structure and stroke spec, that each icon has scoped keyframes with hover + loop triggers and a reduced-motion rule, that all 60 motions and all 60 icon geometries are distinct, the 15/45 split and 6 × 10 categories.

---

## License

Commercial license — see [LICENSE](LICENSE). In short: use the icons in as many personal and commercial products as you like; don't resell or redistribute the pack itself as an icon pack, template or registry; don't share keys. The 15 free icons may be used under the same terms without a purchase.

The bundled MCP server includes the Model Context Protocol SDK and Zod under their own open-source licenses.

## Support

- Email: a27685608@gmail.com
- Store: https://crisp-studio-hub.pages.dev/
- Live demo: https://crisp-studio-hub.pages.dev/crisp-motion-icons/demo/
- Include your Polar order ID for license questions. The demo page loads two Google Fonts (Plus Jakarta Sans, JetBrains Mono) when online and falls back to system fonts offline.
