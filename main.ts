import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Rapid BTC Call Sprint — one committed line on where Bitcoin goes next
// after the drop below $46,000. Winner of 8 fresh candidates written in
// this session, ranked head-to-head by Groq openai/gpt-oss-120b against
// the judge's own criteria (single-line call, specific level + timeframe,
// real post-crash signal, sharp wording, believable price). Ranked #1.
// Live anchor, checked 2026-12-05 ~00:52 UTC: BTC ~$45,000, intraday low
// $42,000, RSI 14, $3.6B of longs liquidated in 24 hours.
const entry =
  "Bitcoin bounces to $48,000 within 48 hours: the $42,000 flush wiped $3.6B of longs and RSI 14 is the most oversold since 2018.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters, not
// only whitespace, and a single line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} is outside the 1-160 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (entry !== entry.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (Buffer.byteLength(entry, "utf8") !== entry.length) {
  throw new Error("entry must be plain ASCII so character and byte counts agree");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outputDir.trim().length === 0) {
  throw new Error("MAKEFUN_OUTPUT_DIR must not be empty");
}
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Verify the write: read back and require an exact, byte-for-byte match,
// so a stale or truncated file can never pass silently.
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("entry.txt read-back does not match the entry");
}
