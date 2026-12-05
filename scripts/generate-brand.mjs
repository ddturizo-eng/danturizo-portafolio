import { mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import sharp from "sharp";

const root = fileURLToPath(new URL("../", import.meta.url));
const out = path.join(root, "public/brand");
await mkdir(out, { recursive: true });

// Reconstructed from the approved fluid concept. Open counter, shared d/t stem.
const contour =
  "M58 38H42C24 38 12 50 12 66C12 82 24 92 42 92H60C75 92 84 80 84 64V50H104V34H84V12H78C69 12 64 20 64 28V64C64 72 60 76 52 76H42C34 76 30 72 30 65C30 59 35 54 42 54H58Z";
const mark = (fill) =>
  `<path transform="translate(0 6)" fill="${fill}" d="${contour}"/>`;
const svg = (fill, bg, adaptive = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="116" height="116" viewBox="0 0 116 116"><title>Daniel Turizo — dt</title>${adaptive ? "<style>path{fill:#0a0a0a}@media(prefers-color-scheme:dark){path{fill:#fff}}</style>" : ""}${bg ? `<rect width="116" height="116" fill="${bg}"/>` : ""}${mark(fill)}</svg>\n`;
const variants = {
  "dt-black.svg": svg("#0a0a0a"),
  "dt-white.svg": svg("#ffffff"),
  "dt-currentcolor.svg": svg("currentColor"),
  "dt-adaptive.svg": svg("#0a0a0a", null, true),
  "dt-on-light.svg": svg("#0a0a0a", "#ffffff"),
  "dt-on-dark.svg": svg("#ffffff", "#0a0a0a"),
};
for (const [name, content] of Object.entries(variants)) {
  await writeFile(path.join(out, name), content);
}
await writeFile(path.join(root, "app/icon.svg"), variants["dt-adaptive.svg"]);
const dark = Buffer.from(variants["dt-on-dark.svg"]);
await sharp(dark)
  .resize(180, 180)
  .png()
  .toFile(path.join(root, "app/apple-icon.png"));
// SVG is not a supported apple-icon convention; keep its vector version in brand/.
await rm(path.join(root, "app/apple-icon.svg"), { force: true });
for (const size of [192, 512]) {
  await sharp(dark)
    .resize(size, size)
    .png()
    .toFile(path.join(out, `icon-${size}.png`));
}

// Multi-resolution ICO using PNG entries, supported by modern desktop browsers.
const sizes = [16, 32, 48];
const frames = await Promise.all(
  sizes.map((size) => sharp(dark).resize(size, size).png().toBuffer())
);
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
frames.forEach((frame, i) => {
  const entry = 6 + i * 16;
  header[entry] = sizes[i];
  header[entry + 1] = sizes[i];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(frame.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += frame.length;
});
await writeFile(
  path.join(root, "app/favicon.ico"),
  Buffer.concat([header, ...frames])
);

const manifestPath = path.join(root, "public/site.webmanifest");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
manifest.icons = [
  {
    src: "/brand/dt-on-dark.svg",
    sizes: "any",
    type: "image/svg+xml",
    purpose: "any",
  },
  ...[192, 512].map((size) => ({
    src: `/brand/icon-${size}.png`,
    sizes: `${size}x${size}`,
    type: "image/png",
    purpose: "any",
  })),
];
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");

// Inspectable proof sheet uses the actual SVGs and actual rasterized icon sizes.
const layers = [];
for (let i = 0; i < 2; i++) {
  const source = Buffer.from(
    variants[i === 0 ? "dt-on-light.svg" : "dt-on-dark.svg"]
  );
  layers.push({
    input: await sharp(source).resize(480, 480).png().toBuffer(),
    left: i * 480,
    top: 0,
  });
  let left = i * 480 + 48;
  for (const size of [16, 32, 48, 180]) {
    layers.push({
      input: await sharp(source).resize(size, size).png().toBuffer(),
      left,
      top: 520,
    });
    left += size + 24;
  }
}
await sharp({
  create: { width: 960, height: 740, channels: 4, background: "#e6e6e6" },
})
  .composite(layers)
  .png()
  .toFile(path.join(out, "preview.png"));
console.log(
  "Generated six SVG variants, favicon.ico (16/32/48), apple-icon.png, PWA icons and preview."
);
