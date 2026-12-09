import assert from 'node:assert/strict';
import { solveEtsyBreakEven, calcKdpSpecs, injectPngDpi, readPngDpi } from './index.mjs';

// 1. Test Etsy 15% Offsite Ads Reverse Safe-Price Solver
const etsy = solveEtsyBreakEven({ podCost: 13.34, discountPct: 0, targetNetDollar: 8.0, includeOffsite15: true });
assert.equal(etsy.effectiveFeeRatePct, 24.5);
assert.ok(etsy.requiredTicketPrice >= 28.8 && etsy.requiredTicketPrice <= 29.0);

// 2. Test Amazon KDP 6x9 Full-Bleed & Spine Calculation
const kdp = calcKdpSpecs({ trimWidthIn: 6, trimHeightIn: 9, pageCount: 200, paper: 'white', bleed: true });
assert.equal(kdp.interiorPdfWidthIn, 6.125);
assert.equal(kdp.interiorPdfHeightIn, 9.25);
assert.equal(kdp.minInsideGutterIn, 0.5);
assert.equal(kdp.spineWidthIn, 0.4504);

// 3. Test Binary PNG 300-DPI pHYs Chunk Injector
const minimal1x1Png = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64'
);
assert.equal(readPngDpi(minimal1x1Png), 72);
const hiResPng = injectPngDpi(minimal1x1Png, 300);
assert.equal(readPngDpi(hiResPng), 300);

console.log('✅ etsy-kdp-pod-toolkit: All 3 core engines (Etsy 15% Offsite Ads + KDP Bleed/Spine + PNG 300-DPI pHYs) PASSED!');
