// The Funniest Lazy One-Liner — v-next entry (make.fun), sapuan 21:00 WIB 9 Des 2026
// One line about being lazy. FASE 2 Gemini REPLACE: FASE 1 lock (to-do list, 81 kar)
// ranked last (18/25); this smart-lights line won the cross-check.
// Sources: FASE 1 https://chatgpt.com/share/6b197deb-5768-83ec-8755-bcd6c1b2b1cb
//          FASE 2 https://share.gemini.google/jTSEQ1HrB4qq
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I bought smart lights so I wouldn't have to get up, and now I sit in the dark because talking feels like cardio.";

const BUILD_NOTE =
  "v-next: laziness escalates — bought smart lights to never stand up, then won't even speak to turn them on.";

// Gate (RULES.txt): /output/entry.txt UTF-8, 1-200 karakter, bukan whitespace-only.
const len = [...ENTRY].length;
if (len < 1 || len > 200) {
  throw new Error(`Entry harus 1-200 karakter, dapat ${len}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry tidak boleh hanya whitespace");
}

// Output dir: $MAKEFUN_OUTPUT_DIR bila diset, fallback /output (direktori grader).
function resolveOutDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim().length > 0) {
    console.log(`Output dir dari MAKEFUN_OUTPUT_DIR: ${envDir}`);
    return envDir;
  }
  console.log("MAKEFUN_OUTPUT_DIR tidak diset — fallback ke /output");
  return "/output";
}

try {
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  // Tulis atomik: temp + rename, supaya tidak ada entry setengah tulis.
  const tmpPath = `${outPath}.tmp-${process.pid}`;
  writeFileSync(tmpPath, ENTRY, "utf8");
  renameSync(tmpPath, outPath);
  console.log(`Wrote ${len} characters to ${outPath}`);
  console.log(BUILD_NOTE);
} catch (err) {
  const msg = err instanceof Error ? err.message : String(err);
  console.error(
    "GAGAL menulis entry: periksa izin tulis direktori output " +
      `(MAKEFUN_OUTPUT_DIR atau /output). Detail: ${msg}`,
  );
  process.exit(1);
}
