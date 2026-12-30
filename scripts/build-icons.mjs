// Builds every icon size from src/assets/icon-source.png (48x48 pixel art).
import { writeFileSync } from "node:fs";
import sharp from "sharp";

const source = "src/assets/icon-source.png";
const corner = await sharp(source).extract({ left: 0, top: 0, width: 1, height: 1 }).removeAlpha().raw().toBuffer();
const background = { r: corner[0], g: corner[1], b: corner[2] };

// Large sizes: scale by a whole number so pixels stay square, then pad with the background color.
for (const [name, size, scale] of [["apple-touch-icon", 180, 3], ["icon-192", 192, 4], ["icon-512", 512, 10]]) {
	const pad = (size - 48 * scale) / 2;
	await sharp(source).resize(48 * scale, 48 * scale, { kernel: "nearest" }).extend({ top: pad, bottom: pad, left: pad, right: pad, background }).png().toFile(`public/${name}.png`);
}

// favicon.ico: PNG images behind an ICO header.
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map((s) => sharp(source).resize(s, s).png().toBuffer()));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
	const at = 6 + 16 * i;
	header.writeUInt8(s, at);
	header.writeUInt8(s, at + 1);
	header.writeUInt16LE(1, at + 4);
	header.writeUInt16LE(32, at + 6);
	header.writeUInt32LE(images[i].length, at + 8);
	header.writeUInt32LE(offset, at + 12);
	offset += images[i].length;
});
writeFileSync("public/favicon.ico", Buffer.concat([header, ...images]));
console.log("Wrote icons to public/");
