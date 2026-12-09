# `etsy-kdp-pod-toolkit` — Etsy 15% Offsite Ads Solver, PNG 300-DPI `pHYs` Injector & KDP Bleed Calculator

Zero-dependency ES Module utilities for **Print-on-Demand (Etsy / Printify / Printful)** sellers, **Amazon KDP** self-publishers, and browser-based creative tool builders.

---

## Included Zero-Dependency Modules

1. **`solveEtsyBreakEven` (`etsy-offsite-ads-solver.mjs`)**
   Algebraically solves the exact ticket price needed to hit your target dollar profit after Etsy's `6.5%` transaction fee, `3% + $0.25` payment processing, `$0.20` listing fee, daily shop sale discounts, and **`15%` Offsite Ads** attribution.
2. **`injectPngDpi` & `readPngDpi` (`png-300dpi-phys.mjs`)**
   Fixes HTML5 `<canvas>` 72-DPI exports by injecting a spec-compliant binary PNG `pHYs` chunk (`11,811 pixels/meter = 300 DPI`) with valid IEEE CRC32—preventing low-DPI warnings on Printify, Printful, and Merch by Amazon without re-encoding pixels.
3. **`calcKdpSpecs` (`kdp-bleed-gutter-calc.mjs`)**
   Computes exact Amazon KDP full-bleed interior PDF dimensions (`+0.125"` width × `+0.25"` height), tiered alternating inside gutter margins (`24–828` pages), and wraparound paperback cover spine widths (White / Cream / Color paper).

## Quick Start

```javascript
import { solveEtsyBreakEven, calcKdpSpecs, injectPngDpi } from './index.mjs';

// 1. Solve safe Etsy price for a Bella+Canvas 3001 tee ($13.34 COGS) keeping $8.00 net even after 15% Offsite Ads
console.log(solveEtsyBreakEven({ podCost: 13.34, discountPct: 25, targetNetDollar: 8.0, includeOffsite15: true }));

// 2. Compute 6"x9" 200-page KDP full-bleed PDF & spine specs
console.log(calcKdpSpecs({ trimWidthIn: 6, trimHeightIn: 9, pageCount: 200, paper: 'white', bleed: true }));
```

Run tests locally (Node.js 18+):
```bash
npm test
```

---

## Official Browser Extensions & Offline Web Studios (100% Local Privacy)

Prefer a visual browser extension with zero command line required?

- 🛡️ **[PodProfit & Resize Guard](https://podprofit.tryouraitools.com/)** — Live Etsy Shop Manager profit overlay, reverse price solver, batch `4500×5400` 300-DPI PNG resizer, `2700×2025` anti-theft watermark generator, and Class-025 trademark scanner.
  - 👉 **[Install Free on Chrome Web Store](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe)**
- 📐 **[KDP Preflight & Bleed Auto-Fixer](https://kdp.useaitools.net/)** — 100% offline Amazon KDP interior PDF preflight checker, 1-click full-bleed & alternating gutter auto-fixer, and 300-DPI wraparound cover spine generator.
- 📝 **[PromptPort — AI Chat Markdown & PDF Exporter](https://useaitools.me/promptport/)** — Local Markdown, Obsidian YAML frontmatter, LaTeX & clean paginated PDF exporter for ChatGPT, Claude, Gemini & DeepSeek.

## License
MIT © TryOurAITools & HippoCraft
