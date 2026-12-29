// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte (CR, BOM, NUL, ...) stays
// inside its line untouched because the work is done on raw bytes and
// the text is never decoded. A trailing LF terminates the last line and
// does not create an extra empty line; a last line without an LF gains
// one in the output. An empty input produces empty output.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function reverseLines(data: Buffer): Buffer {
  if (data.length === 0) return Buffer.alloc(0);

  // Start offset of every line. A new line starts after each LF, unless
  // that LF is the file's last byte (then it only terminates its line).
  const starts: number[] = [0];
  let at = data.indexOf(0x0a);
  while (at !== -1) {
    if (at + 1 < data.length) starts.push(at + 1);
    at = data.indexOf(0x0a, at + 1);
  }

  // Output is the input's size, plus one LF when the last line had none.
  const hasFinalLf = data[data.length - 1] === 0x0a;
  const out = Buffer.alloc(data.length + (hasFinalLf ? 0 : 1));

  // Copy lines back to front into the preallocated buffer, each
  // followed by a single LF. Line i spans [starts[i], end) where end
  // excludes its terminating LF.
  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    let end: number;
    if (i + 1 < starts.length) end = starts[i + 1] - 1;
    else end = hasFinalLf ? data.length - 1 : data.length;
    data.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 0x0a;
  }
  return out;
}

// Brief mode: input path as first argument, result to standard output.
// Grader mode (no argument): read the only file in the input directory
// (MAKEFUN_INPUT_DIR, else /input) and write the answer beside the same
// id in the output directory (MAKEFUN_OUTPUT_DIR, else /output), always
// creating the output file, even for an empty input. writeFileSync
// returns only once the bytes are written, so nothing is lost at exit.
const argPath = process.argv[2];
if (argPath) {
  writeFileSync(1, reverseLines(readFileSync(argPath)));
} else {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = readdirSync(inputDir).find((n) => n.endsWith(".in"));
  if (!name) throw new Error(`no .in file in ${inputDir}`);
  const id = name.slice(0, -3);
  const answer = reverseLines(readFileSync(join(inputDir, name)));
  writeFileSync(join(outputDir, `${id}.out`), answer);
}
