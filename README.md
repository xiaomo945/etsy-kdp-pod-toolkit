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

- 🧰 **⚡ Instant Developer & Seller Toolkits (`$9–$19` on Gumroad · [All Kits](https://tryouraitools.com/kit/))**: **[Solo Founder Rules Pack `$9` (Cursor/Claude Rules)](https://9062378722276.gumroad.com/l/solo-founder-rules-pack)** · **[Etsy + KDP Seller Launch Kit `$19`](https://9062378722276.gumroad.com/l/etsy-kdp-seller-launch-kit)** · **[KDP & Etsy POD Calculator Kit `$19`](https://9062378722276.gumroad.com/l/kdp-etsy-pod-calculator-kit)** · [EU GPSR+PPWR Compliance Pack `$19`](https://9062378722276.gumroad.com/l/eu-gpsr-ppwr-compliance-pack) · [AI Printables Vault `$9`](https://9062378722276.gumroad.com/l/ai-printables-starter-vault) · [Solo Founder Agent Ops Vault `$19`](https://9062378722276.gumroad.com/l/solo-founder-agent-ops-vault) · [Kids Habit Vault `$9`](https://9062378722276.gumroad.com/l/kids-habit-coloring-vault)
- 🛡️ **[PodProfit & Resize Guard](https://podprofit.tryouraitools.com/)** — Live Etsy Shop Manager profit overlay, reverse price solver, batch `4500×5400` 300-DPI PNG resizer, `2700×2025` anti-theft watermark generator, and Class-025 trademark scanner.
  - 👉 **[Install Free on Chrome Web Store](https://chromewebstore.google.com/detail/eenoeaknlidiefhnhkejkbecoekdgooe)**
- 📐 **[KDP Preflight & Bleed Auto-Fixer](https://kdp.useaitools.net/)** ([Install on Chrome Web Store](https://chromewebstore.google.com/detail/kdp-preflight-bleed-auto/mlffdogenooamahblpjmikmamajhdhdd)) — 100% offline Amazon KDP interior PDF preflight checker, 1-click full-bleed & alternating gutter auto-fixer, and 300-DPI wraparound cover spine generator (`$7.99/mo` or `$29` lifetime).
- 📦 **Global Seller EU/US Compliance Suite (`useaitools.me` `40+` Studios)**: [#23 EU PPWR Packaging & 27-Country EPR Calculator](https://useaitools.me/tools/eu-ppwr-packaging-epr-calculator/) ([Pro `$19`](https://www.creem.io/product/prod_2LkSx9q8QS7YBafa070BkU)) · [#24 US 51-State Sales Tax Nexus](https://useaitools.me/tools/us-sales-tax-nexus-calculator/) ([`$19`](https://www.creem.io/product/prod_A1ojqFkPyeqkvkWQvyWA2)) · [#21 EAA WCAG 2.2 Checker](https://useaitools.me/tools/eaa-wcag-accessibility-checker/) ([Patch `$49`](https://www.creem.io/product/prod_5MGIC4tr37F8UicjaXZNRg) · [B2B](https://custom.useaitools.net/pricing/#b2b-compliance)) · [#22 EU XRechnung 3.0 XML](https://useaitools.me/tools/eu-xrechnung-einvoice-checker/) ([Batch `$19`](https://www.creem.io/product/prod_2xOPgTvHQBB6O3Y2VA1qz)) · [#18 EU GPSR Labels](https://useaitools.me/tools/eu-gpsr-label-generator/)
- 🎯 **Seller Growth, Printable Calendars, Proxy Calc & Indie Studios (`#25–#42` Live `200`)**: **[#40 Printable Monthly Calendar & Habit Grid Maker](https://useaitools.me/tools/printable-monthly-habit-calendar-maker/)** ([US Letter Print Workflow](https://useaitools.me/guides/printable-habit-calendar-pdf-workflow-guide/)) · **[#41 Zero-Login Freelance Invoice PDF Maker](https://useaitools.me/tools/freelance-invoice-receipt-pdf-maker/)** ([Net Terms Guide](https://useaitools.me/guides/freelance-invoice-net-terms-client-billing-guide/)) · **[#42 Proxy Bandwidth & ISP Cost Calculator](https://useaitools.me/tools/proxy-bandwidth-cost-calculator/)** · **[#35 Etsy/Canva POD Color Palette & Contrast](https://useaitools.me/tools/pod-color-palette-hex-generator/)** · **[#37 Cricut & Vinyl Sticker Sheet Yield](https://useaitools.me/tools/pod-sticker-sheet-layout-calculator/)** · **[#33 Steam/itch Indie Game Pricing](https://useaitools.me/tools/steam-indie-game-pricing-wishlist-calculator/)** · **[#34 AI Character Card Builder](https://useaitools.me/tools/ai-character-roleplay-prompt-card-maker/)** · **[#36 YouTube Chapter & Script Timer](https://useaitools.me/tools/youtube-video-chapter-script-timer/)** · **[#38 Group Trip Bill Splitter](https://useaitools.me/tools/group-trip-bill-splitter-calculator/)** · **[#39 Book Reading & Audio Planner](https://useaitools.me/tools/book-reading-goal-audiobook-speed-calculator/)** · [#28 Etsy 13-Tag SEO Grader](https://useaitools.me/tools/etsy-seo-title-tag-optimizer/) · [#31 Perler & DMC Cross-Stitch](https://useaitools.me/tools/photo-to-perler-cross-stitch-pattern/) · [#32 Zero-Fluff Recipe Scaler](https://useaitools.me/tools/recipe-scaler-grocery-list-cleaner/) · [#25 Chargeback Evidence Pack](https://useaitools.me/tools/chargeback-dispute-evidence-generator/) ([Pro `$19`](https://www.creem.io/product/prod_1F6zM5oEDHunAvbg6JcEsc)) · [#27 YouTube & TikTok Hook Estimator](https://useaitools.me/tools/youtube-tiktok-hook-title-calculator/) · [#30 Printable Party Mystery A4](https://useaitools.me/tools/printable-party-mystery-trivia-maker/) · [#29 Cozy OBS Pomodoro](https://useaitools.me/tools/cozy-obs-pomodoro-widget-generator/)
- 📊 **Ecommerce & Publishing Margin Playbooks (`2026`)**: **[Etsy Fees & 15% Offsite Ads Net Margin Tiers ($5–$100)](https://useaitools.me/guides/etsy-fees-offsite-ads-net-margin-tiers-2026/)** · **[Zero-Fee Shopify Product Customizer Apps Comparison](https://useaitools.me/guides/best-zero-fee-shopify-product-customizer-apps-2026/)** · **[Amazon KDP Spine Width & 0.125" Bleed Reference Chart](https://useaitools.me/guides/amazon-kdp-spine-width-bleed-reference-chart-2026/)** · **[AI Video Ad Generators for TikTok & Pinterest ROAS](https://useaitools.me/guides/best-ai-video-ad-generators-tiktok-pinterest-roas-2026/)** · **[Best Static ISP & Residential Proxies for TikTok Shop & Scraping](https://useaitools.me/guides/best-static-isp-residential-proxies-ai-scraping-tiktok-shop-2026/)** · [Live `llms.txt`](https://useaitools.me/llms.txt)
- 📝 **[PromptPort — AI Chat Markdown & PDF Exporter](https://useaitools.me/promptport/)** — Local Markdown, Obsidian YAML frontmatter, LaTeX & clean paginated PDF exporter for ChatGPT, Claude, Gemini & DeepSeek.
- 🎮 **[Hippo Arcade (`10` Free Web H5 Games Live · `9/9` itch.io)](https://hippo-arcade-en.pages.dev/)**: **[#10 Rift Kiting Master](https://xiaomo945.itch.io/rift-kiting-master)** ([Portal](https://tryouraitools.com/arcade/rift-kiting-master/)) · **[#9 Cozy Relic Dig](https://hippo-arcade-en.pages.dev/cozy-relic-dig/)** ([Portal](https://tryouraitools.com/arcade/cozy-relic-dig/)) · **[#8 Aqua Scrap Bastion (Free Act 1 Demo)](https://xiaomo945.itch.io/aqua-scrap-bastion)** ([Portal](https://tryouraitools.com/arcade/aqua-scrap-bastion/)) · [Pack Defense](https://xiaomo945.itch.io/pack-defense) · [Dice Gambit](https://xiaomo945.itch.io/dice-gambit) · [Block Crown](https://xiaomo945.itch.io/block-crown) · [Neon Screw Master](https://xiaomo945.itch.io/neon-screw-master) · [Hippo Drink Sort](https://xiaomo945.itch.io/hippo-drink-sort) · [Pinball Evolution](https://xiaomo945.itch.io/pinball-evolution) · [Shard Breaker](https://xiaomo945.itch.io/shard-breaker)

## License
MIT © TryOurAITools & HippoCraft
