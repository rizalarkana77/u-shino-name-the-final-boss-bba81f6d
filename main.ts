import * as fs from "node:fs";
import * as path from "node:path";

const BOSS_NAME = "Malachar, Eater of Endings";

function checkLength1to60(name: string): void {
  if (name.length < 1 || name.length > 60) {
    throw new Error(`gate length 1-60 failed: ${name.length}`);
  }
}

function checkNotOnlyWhitespace(name: string): void {
  if (name.trim().length === 0) {
    throw new Error("gate not-only-whitespace failed");
  }
}

function checkAsciiBytesEqualsChars(name: string): void {
  const bytes = Buffer.byteLength(name, "utf8");
  if (bytes !== name.length) {
    throw new Error(`gate ascii bytes=chars failed: bytes=${bytes} chars=${name.length}`);
  }
  for (let i = 0; i < name.length; i++) {
    const code = name.charCodeAt(i);
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`gate ascii printable failed at ${i}: ${code}`);
    }
  }
}

function checkSingleLine(name: string): void {
  if (name.includes("\n") || name.includes("\r")) {
    throw new Error("gate single-line failed: newline present");
  }
}

function checkNoLeadingTrailingWhitespace(name: string): void {
  if (name !== name.trim()) {
    throw new Error("gate no-leading-trailing-whitespace failed");
  }
  if (/^\s|\s$/.test(name)) {
    throw new Error("gate no-leading-trailing-whitespace (regex) failed");
  }
}

function checkNameOnlyNoTrailingPeriod(name: string): void {
  if (name.endsWith(".")) {
    throw new Error("gate name-only-no-trailing-period failed");
  }
  if (/[.!?]$/.test(name)) {
    throw new Error("gate name-only-no-sentence-punctuation failed");
  }
}

function checkByteReadBack(outPath: string, expected: string): void {
  const buf = fs.readFileSync(outPath);
  if (buf.length !== Buffer.byteLength(expected, "utf8")) {
    throw new Error(`gate byte-read-back length failed: ${buf.length}`);
  }
  if (buf.length === 0) {
    throw new Error("gate byte-read-back empty failed");
  }
  const lastByte = buf[buf.length - 1];
  if (lastByte === 0x0a || lastByte === 0x0d) {
    throw new Error("gate byte-read-back last-byte-not-newline failed");
  }
  const text = buf.toString("utf8");
  if (text !== expected) {
    throw new Error("gate byte-read-back content mismatch");
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR not set");
  }
  checkLength1to60(BOSS_NAME);
  checkNotOnlyWhitespace(BOSS_NAME);
  checkAsciiBytesEqualsChars(BOSS_NAME);
  checkSingleLine(BOSS_NAME);
  checkNoLeadingTrailingWhitespace(BOSS_NAME);
  checkNameOnlyNoTrailingPeriod(BOSS_NAME);

  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "entry.txt");
  fs.writeFileSync(outPath, BOSS_NAME, "utf8");
  checkByteReadBack(outPath, BOSS_NAME);
  console.log(`wrote ${outPath}: ${BOSS_NAME} (${BOSS_NAME.length} chars)`);
  console.log("all gates passed: length-1-60, not-only-whitespace, ascii-bytes=chars, single-line, no-leading-trailing-whitespace, name-only-no-trailing-period, byte-read-back-last-byte-not-newline");
}

main();
