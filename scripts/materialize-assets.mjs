import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = [
  "wordmark.png",
  "canva-banner.png",
  "x-banner-model3.jpg",
  "x-banner-cybertruck.jpg",
  "thumbs/li-advocate-evs.jpg",
  "thumbs/newsday-dangerous-roads.jpg",
  "thumbs/spotify-electrify-expo.jpg",
  "thumbs/youtube-creator-interview.jpg",
  "thumbs/youtube-ev101.jpg",
  "thumbs/news12-ev-parade-50000.jpg",
  "thumbs/braver-angels-ev-politics.jpg",
  "thumbs/newsday-used-tesla-prices.jpg",
];

for (const rel of manifest) {
  const b64Path = join(root, "assets-b64", `${rel}.b64`);
  const outPath = join(root, "public", rel);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, Buffer.from(readFileSync(b64Path, "utf8"), "base64"));
  console.log(`materialized ${rel}`);
}
