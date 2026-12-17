/**
 * Official Amazon KDP Full-Bleed (+0.125" x 0.25") & Spine Width Calculator
 * Browser POD & KDP Print Sizing Studio: https://tryouraitools.com/tools/printratiokit/
 */
export function calcKdpSpecs({ trimWidthIn = 6, trimHeightIn = 9, pageCount = 120, paper = 'white', bleed = true } = {}) {
  const spinePerPage = paper === 'cream' ? 0.0025 : paper === 'color' ? 0.002347 : 0.002252;
  const gutterIn =
    pageCount <= 150 ? 0.375 :
    pageCount <= 300 ? 0.500 :
    pageCount <= 500 ? 0.625 :
    pageCount <= 700 ? 0.750 : 0.875;

  return {
    interiorPdfWidthIn: Number((trimWidthIn + (bleed ? 0.125 : 0)).toFixed(3)),
    interiorPdfHeightIn: Number((trimHeightIn + (bleed ? 0.25 : 0)).toFixed(3)),
    minInsideGutterIn: gutterIn,
    minOutsideSafeMarginIn: bleed ? 0.375 : 0.25,
    spineWidthIn: Number((pageCount * spinePerPage).toFixed(4)),
    fullWrapCoverWidthIn: Number((trimWidthIn * 2 + pageCount * spinePerPage + 0.25).toFixed(4)),
    fullWrapCoverHeightIn: Number((trimHeightIn + 0.25).toFixed(4)),
  };
}
