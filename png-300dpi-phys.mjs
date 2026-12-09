/**
 * Zero-dependency Binary PNG 300-DPI (pHYs chunk = 11,811 px/meter) Injector & Reader
 * Solves HTML5 Canvas 72-DPI export rejections on Printify, Printful, Merch by Amazon & KDP.
 * Full Offline Batch POD Resizer Extension: https://podprofit.tryouraitools.com/
 */

const PNG_SIG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function injectPngDpi(pngBytes, dpi = 300) {
  const src = pngBytes instanceof Uint8Array ? pngBytes : new Uint8Array(pngBytes);
  for (let i = 0; i < 8; i++) {
    if (src[i] !== PNG_SIG[i]) throw new Error('Invalid PNG signature');
  }

  const ppm = Math.round(dpi / 0.0254); // 300 DPI -> 11811 pixels per meter
  const physChunk = new Uint8Array(4 + 4 + 9 + 4);
  const dv = new DataView(physChunk.buffer);
  dv.setUint32(0, 9, false); // length = 9
  physChunk.set([0x70, 0x48, 0x59, 0x73], 4); // "pHYs"
  dv.setUint32(8, ppm, false); // X pixels per unit
  dv.setUint32(12, ppm, false); // Y pixels per unit
  physChunk[16] = 1; // unit = meter
  dv.setUint32(17, crc32(physChunk.subarray(4, 17)), false);

  // Strip any existing pHYs chunk and insert fresh pHYs right after IHDR
  const chunks = [src.subarray(0, 8)];
  let offset = 8;
  let inserted = false;

  while (offset + 8 <= src.length) {
    const view = new DataView(src.buffer, src.byteOffset + offset, 8);
    const len = view.getUint32(0, false);
    const type = String.fromCharCode(src[offset + 4], src[offset + 5], src[offset + 6], src[offset + 7]);
    const total = 12 + len;
    if (type !== 'pHYs') {
      chunks.push(src.subarray(offset, offset + total));
    }
    if (type === 'IHDR' && !inserted) {
      chunks.push(physChunk);
      inserted = true;
    }
    offset += total;
    if (type === 'IEND') break;
  }

  const totalLen = chunks.reduce((s, b) => s + b.length, 0);
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const b of chunks) {
    out.set(b, pos);
    pos += b.length;
  }
  return out;
}

export function readPngDpi(pngBytes) {
  const src = pngBytes instanceof Uint8Array ? pngBytes : new Uint8Array(pngBytes);
  let offset = 8;
  while (offset + 8 <= src.length) {
    const view = new DataView(src.buffer, src.byteOffset + offset);
    const len = view.getUint32(0, false);
    const type = String.fromCharCode(src[offset + 4], src[offset + 5], src[offset + 6], src[offset + 7]);
    if (type === 'pHYs' && len === 9 && src[offset + 16] === 1) {
      const ppm = view.getUint32(8, false);
      return Math.round(ppm * 0.0254);
    }
    offset += 12 + len;
    if (type === 'IEND') break;
  }
  return 72;
}
