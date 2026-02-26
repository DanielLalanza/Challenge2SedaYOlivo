import { readdirSync, writeFileSync } from "fs";
import { join } from "path";

const FRAMES_DIR = join(process.cwd(), "public", "frames");
const OUTPUT = join(FRAMES_DIR, "manifest.json");
const EXTENSIONS = /\.(jpe?g|png|webp)$/i;

const files = readdirSync(FRAMES_DIR)
    .filter((f) => EXTENSIONS.test(f))
    .sort((a, b) => {
        const numA = parseInt((a.match(/(\d+)/) || ["0", "0"])[1], 10);
        const numB = parseInt((b.match(/(\d+)/) || ["0", "0"])[1], 10);
        return numA - numB || a.localeCompare(b);
    })
    .map((f) => `/frames/${f}`);

writeFileSync(OUTPUT, JSON.stringify(files, null, 2));
console.log(`✅ Manifest written: ${files.length} frames → ${OUTPUT}`);
