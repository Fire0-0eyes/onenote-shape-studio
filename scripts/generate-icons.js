const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const OUT_DIR = path.join(__dirname, '..', 'src', 'assets');
const SIZES = [16, 32, 64, 80];

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function createIconPng(size) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // Bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const rowStride = 1 + size * 4;
  const raw = Buffer.alloc(rowStride * size);
  const pad = Math.max(1, Math.floor(size * 0.1));
  const rCorner = Math.max(2, Math.floor(size * 0.18));

  for (let y = 0; y < size; y++) {
    const rowOffset = y * rowStride;
    raw[rowOffset] = 0; // Filter: None
    for (let x = 0; x < size; x++) {
      const px = rowOffset + 1 + x * 4;
      const inBox = x >= pad && x < size - pad && y >= pad && y < size - pad;

      if (!inBox) {
        raw[px + 3] = 0;
        continue;
      }

      // Rounded corner check
      const dx = Math.max(pad + rCorner - x, 0, x - (size - pad - 1 - rCorner));
      const dy = Math.max(pad + rCorner - y, 0, y - (size - pad - 1 - rCorner));
      if (dx * dx + dy * dy > rCorner * rCorner) {
        raw[px + 3] = 0;
        continue;
      }

      // Fluent Purple/Blue brand tile (#5B2D90 -> #0078D4 gradient)
      const t = (x + y) / (2 * size);
      let r = Math.round(119 * (1 - t) + 0 * t);
      let g = Math.round(25 * (1 - t) + 120 * t);
      let b = Math.round(170 * (1 - t) + 212 * t);

      // Draw crisp white geometric cube/diamond emblem in center
      const nx = (x - size / 2) / (size * 0.28);
      const ny = (y - size / 2) / (size * 0.28);
      const diamond = Math.abs(nx) + Math.abs(ny);
      if (diamond <= 1.0 && diamond >= 0.72) {
        r = 255;
        g = 255;
        b = 255;
      }

      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = 255;
    }
  }

  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const compressed = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const size of SIZES) {
  const filePath = path.join(OUT_DIR, `icon-${size}.png`);
  fs.writeFileSync(filePath, createIconPng(size));
  console.log(`Generated ${filePath}`);
}
