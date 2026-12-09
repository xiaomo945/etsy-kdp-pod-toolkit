/**
 * Exact Algebraic Etsy Net Profit & 15% Offsite Ads Reverse Safe-Price Solver
 * Full Browser Extension (Free): https://podprofit.tryouraitools.com/
 */
export function solveEtsyBreakEven({
  podCost = 13.34,
  discountPct = 0,
  targetNetDollar = 8.0,
  includeOffsite15 = true,
} = {}) {
  const listingFee = 0.20;
  const paymentFixed = 0.25;
  const transactionRate = 0.065;
  const paymentRate = 0.03;
  const offsiteRate = includeOffsite15 ? 0.15 : 0;
  const keepMultiplier = 1 - transactionRate - paymentRate - offsiteRate; // 0.755 with 15% Offsite Ads
  const discountFactor = 1 - discountPct / 100;

  const requiredEffectivePrice = (targetNetDollar + podCost + listingFee + paymentFixed) / keepMultiplier;
  const requiredTicketPrice = requiredEffectivePrice / discountFactor;

  return {
    requiredEffectivePrice: Number(requiredEffectivePrice.toFixed(2)),
    requiredTicketPrice: Number(requiredTicketPrice.toFixed(2)),
    effectiveFeeRatePct: Number(((1 - keepMultiplier) * 100).toFixed(1)),
  };
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}`) {
  console.log('Bella+Canvas 3001 ($13.34 COGS, $8 target profit, 15% Offsite Ads):', solveEtsyBreakEven());
}
