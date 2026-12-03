import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// snollygoster wins because it sounds strange and funny on first hearing,
// paints a vivid picture of a sly operator in a single breath, and needs
// no explanation to land — it stands alone.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), "snollygoster\n", "utf8");
// The four-syllable tumble is the charm here — strange sound first, meaning second.
// It stands alone with no explanation needed.
// A snollygoster is a shrewd, unprincipled person — the meaning is the sting behind the joke.
