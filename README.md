# `etsy-kdp-pod-toolkit` — Etsy 15% Offsite Ads Solver, PNG 300-DPI `pHYs` Injector & KDP Bleed Calculator

Zero-dependency ES Module utilities for **Print-on-Demand (Etsy / Printify / Printful)** sellers, **Amazon KDP** self-publishers, and browser-local seller tools (`TryOurAITools` Track B Open Source Utility).

- 🌐 **Free Browser POD Extension**: [PodProfit & Resize Guard (`podprofit.tryouraitools.com`)](https://podprofit.tryouraitools.com/) · [Chrome Web Store](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe)
- 📐 **Zero-Upload Print Ratio & Canvas Tool**: [PrintRatioKit (`tryouraitools.com/tools/printratiokit/`)](https://tryouraitools.com/tools/printratiokit/) · [PhotoCloak EXIF Scrubber](https://tryouraitools.com/tools/photocloak/)
- 🧰 **Offline Seller Kits (`$9–$79` Gumroad / Creem `$149 BP1` Suite)**: [Etsy + KDP Seller Launch Kit (`$19`)](https://9062378722276.gumroad.com/l/etsy-kdp-seller-launch-kit) · [KDP & Etsy POD Calculator Kit (`$19`)](https://9062378722276.gumroad.com/l/kdp-etsy-pod-calculator-kit) · [All Offline Vaults (`/kit/`)](https://tryouraitools.com/kit/)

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

## Browser-Local Seller & Compliance Studios (TryOurAITools.com — 100% Client RAM)

All tools below run directly inside client-side browser memory with **zero uploads** and **zero accounts required**:

- 🛡️ **[PodProfit & Resize Guard](https://podprofit.tryouraitools.com/)** ([Chrome Web Store](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe)) — Live Etsy Shop Manager profit overlay, reverse price solver, batch `4500×5400` 300-DPI PNG resizer, `2700×2025` anti-theft watermark generator, and Class-025 trademark check (`$4.99/mo` or [Pro `$29` One-Time](https://www.creem.io/product/prod_316Zl5G79eN6AfA0t2x8uR)).
- 📦 **Global Seller EU/US Compliance Utilities (`tryouraitools.com`)**:
  - [EU GPSR Technical File Builder](https://tryouraitools.com/tools/eu-gpsr-technical-file/) & [EU PPWR Packaging Void-Fill Auditor](https://tryouraitools.com/tools/ppwr-void-fill-auditor/) ([EU PPWR + GPSR Bundle `$29`](https://www.creem.io/product/prod_7ModrVD3w4lUBElNoH4JCk) · [Gumroad Pack `$19`](https://9062378722276.gumroad.com/l/eu-gpsr-ppwr-compliance-pack))
  - [US 51-State Economic Nexus Auditor](https://tryouraitools.com/tools/us-sales-tax-nexus-auditor/) ([Pro `$19`](https://www.creem.io/product/prod_A1ojqFkPyeqkvkWQvyWA2))
  - [1099-K Payout Reconciler](https://tryouraitools.com/tools/1099k-payout-reconciler/) ([Tax Season Pack `$79`](https://9062378722276.gumroad.com/l/2027-us-tax-season-w2-efw2-1099k-pack)) · [Amazon FBA 60-Day Reimbursement Auditor](https://tryouraitools.com/tools/fba-reimbursement-auditor/)
  - [TryOurAITools All-Access Bundle (`$149 BP1` One-Time)](https://www.creem.io/product/prod_4IW32tBICwiOF5P6j1QdEG) · [Complete `/kit/` Vaults](https://tryouraitools.com/kit/) · [Machine-Readable `llms.txt`](https://tryouraitools.com/llms.txt)
- 🧰 **Offline Seller & Developer Toolkits (`Gumroad` Instant ZIP)**:
  [Etsy + KDP Seller Launch Kit `$19`](https://9062378722276.gumroad.com/l/etsy-kdp-seller-launch-kit) · [KDP & Etsy POD Calculator Kit `$19`](https://9062378722276.gumroad.com/l/kdp-etsy-pod-calculator-kit) · [AI Printables Vault `$9`](https://9062378722276.gumroad.com/l/ai-printables-starter-vault) · [Kids Habit Vault `$9`](https://9062378722276.gumroad.com/l/kids-habit-coloring-vault) · [Claude Token Guardrail Kit `$49`](https://9062378722276.gumroad.com/l/claude-code-token-cost-guardrail-kit)
- 🎮 **Zero-Backend HTML5 Games (`tryouraitools.com/arcade/`)**:
  [TryOurAITools Arcade Hub](https://tryouraitools.com/arcade/) · [BISECT](https://tryouraitools.com/games/bisect/) · [PERIHELION](https://tryouraitools.com/games/perihelion/) · [CONTAINMENT](https://tryouraitools.com/games/containment/) · [Rift Kiting Master](https://tryouraitools.com/arcade/rift-kiting-master/) · [Cozy Relic Dig](https://tryouraitools.com/arcade/cozy-relic-dig/)

## License
MIT © TryOurAITools & HippoCraft
